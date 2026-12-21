import * as THREE from 'three';
import { Lensflare, LensflareElement } from 'three/addons/objects/Lensflare.js';
import { bodyToModel, quatToThree, v3ToThree, groundToThree } from './coords.js';
import { createAircraft, disposeObject } from './aircraft.js';
import { TerrainTiles } from './terrain.js';
import { buildAirports, buildCities } from './airports.js';
import { Sky, atmosphereUniforms } from './atmosphere.js';
import { WaterSurfaces } from './water.js';
import { CloudLayer } from './clouds.js';
import { glowUniforms, createGlowMaterial } from './glow.js';
import { sceneryUniforms } from './materials.js';
import { getFlareTextures } from './textures.js';
import { airportLayouts, LAKES } from '../world/world-data.js';
import { getTerrain } from '../world/terrain-height.js';
import { isLarge, getAircraft } from '../sim/aircraft/index.js';
import { Explosion } from './explosion.js';
import { clamp, DEG, hash2, smoothstep } from '../core/math.js';
import { deviceClass } from '../core/device.js';

/** Steps of the dynamic resolution (fraction of the pixel budget). */
const RESOLUTION_LEVELS = [1, 0.85, 0.72, 0.6];

const VIEWS = ['cockpit', 'chase', 'orbit', 'tower', 'flyby'];
const nextFrame = () => new Promise((resolve) => setTimeout(resolve, 0));

// Fixed device budgets keep drawing cost predictable without changing saved quality.
// Desktop medium/high retain their existing detail and resolution limits. `device` is
// 'desktop', 'phone' or 'tablet' (a boolean keeps the old meaning: true = phone).
export function getRenderProfile(quality = 'medium', device = 'desktop') {
  const level = ['low', 'medium', 'high'].includes(quality) ? quality : 'medium';
  const kind = device === true ? 'phone' : ['phone', 'iphone', 'tablet'].includes(device) ? device : 'desktop';
  const rich = level !== 'low';
  const common = {
    quality: level,
    device: kind,
    cloudCount: level === 'low' ? 40 : level === 'high' ? 240 : 180,
    rainCount: level === 'low' ? 100 : 500,
    shadowMapSize: level === 'high' ? 2048 : 1024,
  };
  if (kind === 'tablet') {
    // iPad-class GPUs resolve MSAA on chip at almost no cost and have the fill rate for a
    // sharper image and 60 fps; dynamic resolution protects older models.
    return {
      ...common,
      antialias: rich,
      pixelRatioMax: level === 'low' ? 1 : level === 'high' ? 2 : 1.5,
      maxBufferPixels: level === 'low' ? 1_500_000 : level === 'high' ? 5_000_000 : 3_200_000,
      shadows: rich,
      landingLight: rich,
      maxFps: rich ? 60 : 30,
      dynamicResolution: true,
    };
  }
  if (kind === 'iphone') {
    // 3× screens look soft at 1× CSS resolution; Apple phone GPUs manage 2× with MSAA
    // (resolved on chip) at 60 fps, and dynamic resolution covers older models.
    return {
      ...common,
      antialias: rich,
      pixelRatioMax: level === 'low' ? 1 : level === 'high' ? 3 : 2,
      maxBufferPixels: level === 'low' ? 1_000_000 : level === 'high' ? 3_100_000 : 1_800_000,
      shadows: rich,
      landingLight: rich,
      maxFps: rich ? 60 : 30,
      dynamicResolution: true,
    };
  }
  const touch = kind === 'phone';
  return {
    ...common,
    antialias: !touch && rich,
    pixelRatioMax: touch || level === 'low' ? 1 : level === 'high' ? 2 : 1.5,
    maxBufferPixels: touch ? (level === 'low' ? 1_000_000 : level === 'high' ? 2_000_000 : 1_500_000) : level === 'low' ? 1_500_000 : Infinity,
    shadows: !touch && rich,
    landingLight: !touch && rich,
    maxFps: touch ? 30 : Infinity,
    dynamicResolution: touch,
  };
}

// Also cap the total drawing buffer on large high-density touch screens.
export function getRenderPixelRatio(profile, width, height, devicePixelRatio = 1) {
  const area = Math.max(1, width) * Math.max(1, height);
  const ratio = Number.isFinite(devicePixelRatio) && devicePixelRatio > 0 ? devicePixelRatio : 1;
  return Math.min(ratio, profile.pixelRatioMax, Math.sqrt(profile.maxBufferPixels / area));
}

export class SceneRenderer {
  constructor(canvas, { quality = 'medium' } = {}) {
    this.canvas = canvas;
    this.device = deviceClass();
    this.touch = this.device !== 'desktop';
    this.profile = getRenderProfile(quality, this.device);
    this.scene = new THREE.Scene();
    this.scene.background = new THREE.Color(0x92bed4);
    this.scene.fog = new THREE.FogExp2(0x92bed4, 0.000035);
    this.webgl = new THREE.WebGLRenderer({ canvas, antialias: this.profile.antialias, powerPreference: 'high-performance' });
    this.webgl.outputColorSpace = THREE.SRGBColorSpace;
    this.webgl.toneMapping = THREE.ACESFilmicToneMapping;
    this.webgl.toneMappingExposure = 1.05;
    this.webgl.shadowMap.type = THREE.PCFSoftShadowMap;
    this.webgl.shadowMap.enabled = this.profile.shadows;
    this.camera = new THREE.PerspectiveCamera(72, 16 / 9, 0.15, 130000);
    this.width = 1280;
    this.height = 720;
    this.panelFraction = 0;
    this.view = 'cockpit';
    this.yaw = 0;
    this.tilt = 0;
    this.zoomFactor = 1;
    this.sideShift = 0;
    this.markerKey = '';
    this.markers = new THREE.Group();
    this.scene.add(this.markers);
    this.position = new THREE.Vector3();
    this.orientation = new THREE.Quaternion();
    this.offset = new THREE.Vector3();
    this.target = new THREE.Vector3();
    this.headingQuaternion = new THREE.Quaternion();
    this.headQuaternion = new THREE.Quaternion();
    this.ambient = new THREE.Color();
    this.groundAmbient = new THREE.Color();
    this._tmpColor = new THREE.Color();
    this._tmpVec = new THREE.Vector3();
    this.terrain = new TerrainTiles(this.scene, quality);
    this.terrain.setShadows(this.profile.shadows);
    this.setQuality(quality);
    this._warmupToken = 0;
    this.elapsed = 0;
    this.envState = null;
    this.envTimer = 0;
    // Dynamic resolution (touch devices): fraction of the budgeted pixel ratio in use.
    this.resolutionScale = 1;
    this.dynamicResolution = true;
    this._frames = { last: 0, ema: 0, changed: 0, good: 0 };
  }

  async init(onProgress = () => {}) {
    onProgress(0.05, 'Preparazione del cielo…');
    this.sky = new Sky(this.scene);
    this.hemi = new THREE.HemisphereLight(0xcfeaff, 0x626a41, 1.6);
    this.sun = new THREE.DirectionalLight(0xffedcc, 3);
    this.sun.castShadow = this.profile.shadows;
    this.sun.shadow.mapSize.set(this.profile.shadowMapSize, this.profile.shadowMapSize);
    this.sun.shadow.camera = new THREE.OrthographicCamera(-20, 20, 20, -20, 1, 6000);
    this.sun.shadow.bias = -0.0004;
    this.sun.shadow.radius = 2.5;
    this.scene.add(this.hemi, this.sun, this.sun.target);
    this.sun.position.set(-30000, 40000, 10000);
    // Landing/taxi light: always present so toggling it never recompiles the shaders.
    if (this.profile.landingLight) {
      this.landingLight = new THREE.SpotLight(0xfff1dc, 0, 1400, 0.2, 0.55, 1);
      this.scene.add(this.landingLight, this.landingLight.target);
    }
    this.water = new WaterSurfaces(this.scene, { zenith: this.sky.uniforms.uZenith, lakes: LAKES, groundToThree });
    onProgress(0.2, 'Costruzione degli aeroporti…');
    await nextFrame();
    this.airports = buildAirports(this.scene);
    this.cities = buildCities(this.scene);
    onProgress(0.6, 'Preparazione delle nubi…');
    this.cloudLayer = new CloudLayer(this.scene, this.profile.cloudCount);
    this.cloudLayer.setDetail(this.profile.quality !== 'low');
    this.createRain();
    this.createLensflare();
    this.pmrem = new THREE.PMREMGenerator(this.webgl);
    await nextFrame();
    onProgress(1, 'Mondo pronto');
  }

  createRain() {
    const vertices = new Float32Array(500 * 6);
    for (let j = 0; j < 500; j++) {
      const x = (hash2(j, 11) - 0.5) * 180;
      const z = (hash2(j, 53) - 0.5) * 180;
      const y = hash2(j, 37) * 120;
      vertices.set([x, y, z, x - 0.4, y - 5, z], j * 6);
    }
    const geometry = new THREE.BufferGeometry();
    geometry.setAttribute('position', new THREE.BufferAttribute(vertices, 3));
    geometry.setDrawRange(0, this.profile.rainCount * 2);
    this.rain = new THREE.LineSegments(geometry, new THREE.LineBasicMaterial({ color: 0xb3c9d2, transparent: true, opacity: 0.35 }));
    this.rain.frustumCulled = false;
    this.rain.visible = false;
    this.rain.renderOrder = 11;
    this.scene.add(this.rain);
  }

  /** Sun glare and aperture ghosts (medium/high), occluded by terrain and aircraft. */
  createLensflare() {
    const { glare, ghost } = getFlareTextures();
    this.lensflare = new Lensflare();
    this.flareElements = [
      [glare, 460, 0, 0xfff0d6], [ghost, 60, 0.32, 0x34445a], [ghost, 110, 0.52, 0x4a412c],
      [ghost, 42, 0.68, 0x2f4a38], [ghost, 150, 0.95, 0x2c3244],
    ].map(([texture, size, distance, colour]) => {
      const element = new LensflareElement(texture, size, distance, new THREE.Color(colour));
      this.lensflare.addElement(element);
      return { element, base: element.color.clone() };
    });
    this.lensflare.renderOrder = 50;
    this.lensflare.visible = false;
    this.scene.add(this.lensflare);
  }

  setQuality(quality) {
    const before = this.profile;
    this.profile = getRenderProfile(quality, this.device);
    this.quality = this.profile.quality;
    if (this.rain) this.rain.geometry.setDrawRange(0, this.profile.rainCount * 2);
    this.terrain.setQuality(this.quality);
    this.cloudLayer?.setBudget(this.profile.cloudCount);
    this.cloudLayer?.setDetail(this.profile.quality !== 'low');
    if (before && before.shadows !== this.profile.shadows) {
      this.webgl.shadowMap.enabled = this.profile.shadows;
      this.terrain.setShadows(this.profile.shadows);
      if (this.sun) this.sun.castShadow = this.profile.shadows;
      // Shadow receivers need their shaders rebuilt with or without the shadow map.
      this.scene.traverse((object) => {
        for (const material of Array.isArray(object.material) ? object.material : object.material ? [object.material] : []) material.needsUpdate = true;
      });
    }
    if (this.sun && before && before.shadowMapSize !== this.profile.shadowMapSize) {
      this.sun.shadow.mapSize.set(this.profile.shadowMapSize, this.profile.shadowMapSize);
      this.sun.shadow.map?.dispose();
      this.sun.shadow.map = null;
    }
    this.resize(this.width, this.height);
  }

  resize(width, height) {
    width = Math.max(1, width);
    height = Math.max(1, height);
    const ratio = getRenderPixelRatio(this.profile, width, height, window.devicePixelRatio || 1);
    if (!this.profile.dynamicResolution) this.resolutionScale = 1;
    // Re-assigning a canvas size clears it even when nothing changed (iOS fires resize
    // for toolbar and keyboard changes): only reallocate on a real change, and do it just
    // before the next frame is drawn so no empty frame reaches the screen.
    const changed = width !== this.width || height !== this.height || ratio !== this.baseRatio || this._sizedOnce !== true;
    this.width = width;
    this.height = height;
    this.baseRatio = ratio;
    if (changed) {
      this._sizedOnce = true;
      this._resizePending = true;
      // The first sizing happens at once so the canvas is never drawn at its default size.
      if (!this._renderedOnce) this.applyResolution();
    }
    this.camera.aspect = this.width / this.height;
    this.updateProjection();
  }

  updateProjection() {
    this.camera.fov = (this.def?.camera.fov || 72) / (this.view === 'cockpit' ? this.zoomFactor : 1);
    this.camera.setViewOffset(this.width, this.height, -this.sideShift, this.view === 'cockpit' ? this.height * this.panelFraction / 2 : 0, this.width, this.height);
    this.camera.updateProjectionMatrix();
  }

  setPanelFraction(fraction) {
    const f = clamp(fraction, 0, 0.75);
    if (f === this.panelFraction) return;
    this.panelFraction = f;
    this.updateProjection();
  }

  /** Moves the picture centre to the right (CSS px), e.g. to clear a panel on the left. */
  setSideShift(px) {
    if (px === this.sideShift) return;
    this.sideShift = px;
    this.updateProjection();
  }

  /** Ends the crash effect of a previous flight and restores the aircraft model. */
  clearCrash() {
    if (this.explosion) {
      this.explosion.dispose();
      this.explosion = null;
    }
    if (this.wrecked && this.aircraft) {
      this.aircraft.visible = true;
      for (const [material, color] of this.wrecked) material.color?.copy(color);
    }
    this.wrecked = null;
    this.webgl.toneMappingExposure = 1.05;
  }

  /** Impact: fireball and debris; a fast impact destroys the model, a slow one leaves a charred wreck. */
  _startCrash(sim) {
    const fm = sim.fm, terrain = getTerrain();
    const velocity = v3ToThree(fm.vel, new THREE.Vector3());
    const groundY = (x, z) => {
      const n = -z, e = x;
      const h = Math.max(0, terrain.height(n, e));
      const lake = terrain.lakeLevel?.(n, e);
      return lake !== null && lake !== undefined ? Math.max(h, lake) : h;
    };
    const n = fm.pos.x, e = fm.pos.y;
    const lake = terrain.lakeLevel?.(n, e);
    const water = terrain.height(n, e) <= 0.3 || (lake !== null && lake !== undefined && terrain.height(n, e) < lake);
    const fuel = Math.min(1, (fm.systems.fuelTotal || 0) / Math.max(1, this.def.fuel.capacity));
    const paint = this.aircraft.userData.materials.find((m) => m.color && !m.transparent)?.color || new THREE.Color(0x9aa3aa);
    this.explosion = new Explosion(this.scene, { position: this.position, velocity, groundY, scale: Math.min(3.5, Math.max(0.6, this.def.wing.span / 11)), fuel, water, paint });
    const violent = velocity.length() > 30 || water;
    this.wrecked = [];
    if (violent) this.aircraft.visible = false;
    else for (const m of this.aircraft.userData.materials) {
      if (!m.color) continue;
      this.wrecked.push([m, m.color.clone()]);
      m.color.multiplyScalar(0.18);
    }
  }

  setAircraft(def) {
    this.clearCrash();
    if (this.def?.id === def.id && this.aircraft) return;
    if (this.aircraft) {
      this.scene.remove(this.aircraft);
      disposeObject(this.aircraft);
    }
    this.def = def;
    this.aircraft = createAircraft(def);
    this.aircraft.traverse((object) => {
      // Blurred propeller and rotor discs are translucent: they must not cast a solid shadow.
      if (object.isMesh) object.castShadow = !object.material.transparent;
    });
    this.hiddenAircraft = null;
    this.shadowExtent = Math.max(def.wing.span, 12) * 0.62 + 2;
    this.scene.add(this.aircraft);
    this.updateProjection();
  }

  setView(view) {
    this.view = VIEWS.includes(view) ? view : 'cockpit';
    this.resetView();
  }

  nextView(direction = 1) {
    this.setView(VIEWS[(VIEWS.indexOf(this.view) + direction + VIEWS.length) % VIEWS.length]);
    return this.view;
  }

  look(dx, dy) {
    this.yaw -= dx * 0.004;
    this.tilt = clamp(this.tilt + dy * 0.003, -1.25, 1.25);
  }

  zoom(delta) {
    this.zoomFactor = clamp(this.zoomFactor * Math.exp(-delta * 0.001), 0.5, 2.5);
    this.updateProjection();
  }

  resetView() {
    this.yaw = this.view === 'orbit' ? 0.7 : 0;
    this.tilt = this.view === 'orbit' ? -0.15 : 0;
    this.zoomFactor = 1;
    this.flybyPosition = null;
    this.updateProjection();
  }

  async warmup(sim, onProgress = () => {}) {
    const token = ++this._warmupToken;
    this.terrain.plan(sim.fm.pos.x, sim.fm.pos.y);
    const total = Math.max(1, this.terrain.busy);
    // During loading the worker and this thread build tiles side by side.
    while (this.terrain.busy && token === this._warmupToken) {
      const start = performance.now();
      this.terrain.stream(3);
      while (this.terrain.queue.length && performance.now() - start < 18) this.terrain.buildOne();
      onProgress(Math.min(1, 1 - this.terrain.busy / total));
      await nextFrame();
    }
    if (token !== this._warmupToken) return;
    this.envState = null;
    this.update(sim, 0);
    this.render();
    onProgress(1);
  }

  /** Intercept target: a real aircraft model flying along the mission's track. */
  _updateTarget(marker) {
    if (!marker) {
      if (this.targetModel) this.targetModel.visible = false;
      return;
    }
    if (!this.targetModel || this.targetModel.userData.modelId !== marker.model) {
      if (this.targetModel) {
        this.scene.remove(this.targetModel);
        disposeObject(this.targetModel);
      }
      const model = createAircraft(getAircraft(marker.model));
      model.userData.gear.visible = false;
      model.userData.modelId = marker.model;
      // A bright beacon keeps the target visible from several miles away.
      const glow = createGlowMaterial({ worldSize: 26, minPx: 7, maxPx: 60 });
      const geometry = new THREE.BufferGeometry();
      geometry.setAttribute('position', new THREE.Float32BufferAttribute([0, 0, 0], 3));
      geometry.setAttribute('color', new THREE.Float32BufferAttribute([1, 0.35, 0.2], 3));
      geometry.setAttribute('aPhase', new THREE.Float32BufferAttribute([0], 1));
      const beacon = new THREE.Points(geometry, glow);
      beacon.frustumCulled = false;
      beacon.renderOrder = 12;
      model.add(beacon);
      this.targetModel = model;
      this.scene.add(model);
    }
    const model = this.targetModel;
    model.visible = true;
    groundToThree(marker.n, marker.e, marker.alt, model.position);
    model.rotation.set(0, -(marker.heading || 0) * DEG, 0);
  }

  setMarkers(markers = []) {
    this._updateTarget(markers.find((m) => m.type === 'target' && !m.done));
    markers = markers.filter((m) => m.type !== 'target');
    const key = JSON.stringify(markers);
    if (key === this.markerKey) return;
    this.markerKey = key;
    for (const child of [...this.markers.children]) {
      this.markers.remove(child);
      disposeObject(child);
    }
    for (const marker of markers) {
      if (marker.done) continue;
      if (marker.type === 'pad') {
        // Landing pad: a flat glowing ring with an H, lying on the ground (or the sea).
        const ground = Math.max(0, getTerrain().height(marker.n, marker.e));
        const pad = new THREE.Group();
        const ringMat = new THREE.MeshBasicMaterial({ color: marker.active ? 0xffce5e : 0x78cfd2, transparent: true, opacity: 0.9, side: THREE.DoubleSide, depthWrite: false });
        const ring = new THREE.Mesh(new THREE.RingGeometry(marker.radius * 0.86, marker.radius, 48), ringMat);
        ring.rotation.x = -Math.PI / 2;
        pad.add(ring);
        const s = marker.radius * 0.45;
        for (const [w, d, x] of [[s * 0.18, s * 1.1, -s * 0.38], [s * 0.18, s * 1.1, s * 0.38], [s * 0.76, s * 0.18, 0]]) {
          const bar = new THREE.Mesh(new THREE.PlaneGeometry(w, d), ringMat);
          bar.rotation.x = -Math.PI / 2;
          bar.position.x = x;
          pad.add(bar);
        }
        groundToThree(marker.n, marker.e, ground + 0.25, pad.position);
        pad.renderOrder = 5;
        this.markers.add(pad);
        continue;
      }
      const radius = marker.radius || 100;
      const mesh = new THREE.Mesh(new THREE.TorusGeometry(radius, Math.max(2, radius * 0.025), 6, 40), new THREE.MeshBasicMaterial({ color: marker.active ? 0xffce5e : 0x78cfd2, transparent: true, opacity: marker.active ? 0.95 : 0.5 }));
      groundToThree(marker.n, marker.e, marker.alt ?? getTerrain().height(marker.n, marker.e) + 200, mesh.position);
      mesh.rotation.y = -(marker.heading || 0) * DEG;
      mesh.renderOrder = 5;
      this.markers.add(mesh);
    }
  }

  update(sim, dt) {
    if (!sim.fm || !this.aircraft) return;
    this.elapsed += dt;
    const fm = sim.fm;
    v3ToThree(fm.pos, this.position);
    quatToThree(fm.q, this.orientation);
    this.aircraft.position.copy(this.position);
    this.aircraft.quaternion.copy(this.orientation);
    // From the cockpit the model writes neither colour nor depth, but it still casts its
    // shadow (the shadow pass uses its own depth materials), so it shows on the runway.
    this.aircraft.visible = true;
    const hidden = this.view === 'cockpit';
    if (hidden !== this.hiddenAircraft) {
      this.hiddenAircraft = hidden;
      for (const material of this.aircraft.userData.materials) {
        material.colorWrite = !hidden;
        material.depthWrite = !hidden && !material.transparent;
      }
    }
    const { gear, propeller, propDisc, lights, controls } = this.aircraft.userData;
    gear.scale.y = Math.max(0.02, fm.systems.gearPos);
    gear.visible = fm.systems.gearPos > 0.02;
    // Each propeller follows its own engine (twins, four-engine turboprops).
    const props = this.aircraft.userData.propellers || (propeller ? [{ propeller, propDisc, engine: 0 }] : []);
    for (const prop of props) {
      const rpm = fm.engines[prop.engine]?.rpm || 0;
      prop.propeller.rotation.z += (prop.spin || 1) * rpm * dt * Math.PI / 30;
      // Fast propellers blur into a translucent disc instead of strobing.
      const blur = smoothstep(500, 1100, rpm);
      if (prop.propDisc) {
        prop.propDisc.visible = blur > 0.02;
        prop.propDisc.material.opacity = 0.32 * blur;
      }
      prop.propeller.userData.blades.visible = blur < 0.98;
    }
    // Helicopter rotors: spin with the rotor speed, blur into a disc, main disc tilts with
    // the flapping (cyclic and blow-back).
    for (const r of this.aircraft.userData.rotors || []) {
      const omega = fm.rotor?.omega || 0;
      r.spin.rotation.y += (fm.rotor?.turn ?? 1) * omega * r.ratio * dt;
      const blur = smoothstep(0.35, 0.8, omega / (fm.rotor?.omega0 || 1));
      r.disc.material.opacity = (r.main ? 0.22 : 0.3) * blur;
      r.disc.visible = blur > 0.02;
      r.blades.visible = blur < 0.97;
      if (r.main && fm.rotor) {
        r.tilt.rotation.x = clamp(fm.rotor.a1, -0.25, 0.25);
        r.tilt.rotation.z = -clamp(fm.rotor.b1, -0.25, 0.25);
      }
    }
    // Afterburner flames and heat haze scale with each engine's reheat stage.
    for (const flame of this.aircraft.userData.flames || []) {
      const e = fm.engines[flame.engine];
      const ab = e?.afterburner || 0, core = e?.running ? clamp((e.n1 - 60) / 40, 0, 1) : 0;
      const k = ab > 0.02 ? 0.55 + 0.45 * ab : 0;
      flame.mesh.visible = k > 0 || core > 0.5;
      flame.mesh.scale.set(0.6 + 0.4 * k, 0.6 + 0.4 * k, 0.3 + k * (1.0 + 0.15 * Math.sin(this.elapsed * 47 + flame.engine)));
      flame.mesh.material.opacity = Math.max(k * 0.85, core * 0.12);
    }
    for (const control of controls) control.pivot.rotation.x = control.factor * (control.name === 'flaps' ? fm.systems.flaps : fm.defl[control.name] || 0);
    for (const light of lights) {
      const strobe = light.name.startsWith('strobe');
      const control = strobe ? 'strobe' : light.name.startsWith('nav') || light.name === 'tail' ? 'nav' : light.name;
      light.mesh.visible = !!fm.systems.lights[control] && (!strobe || this.elapsed % 1 < 0.12) && (control !== 'beacon' || this.elapsed % 1.2 < 0.22);
    }
    this.terrain.plan(fm.pos.x, fm.pos.y);
    // Streaming runs in a worker (or one tile per frame without one); loading uses warmup.
    this.terrain.stream();
    if (sim.crashed && !this.explosion) this._startCrash(sim);
    if (this.wrecked && !this.wrecked.length && this.explosion) this.aircraft.visible = false;
    this.updateCamera(sim);
    this.updateEnvironment(sim, dt);
    if (this.explosion) {
      this.explosion.update(dt, sceneryUniforms.uNight.value);
      // Shake the camera, more when close, and flash the whole picture.
      const a = this.explosion.shake(this.camera.position.distanceTo(this.explosion.origin));
      if (a > 0.01) {
        const t = this.elapsed;
        this.camera.position.x += a * Math.sin(t * 53.1) * 0.6;
        this.camera.position.y += a * Math.sin(t * 61.7 + 1.3) * 0.6;
        this.camera.position.z += a * Math.sin(t * 47.3 + 2.1) * 0.6;
        this.camera.rotateZ(a * 0.004 * Math.sin(t * 40));
      }
      this.webgl.toneMappingExposure = 1.05 * this.explosion.flash();
    }
  }

  updateCamera(sim) {
    const fm = sim.fm;
    this.camera.up.set(0, 1, 0);
    if (this.view === 'cockpit') {
      bodyToModel(...this.def.camera.eye, this.offset).applyQuaternion(this.orientation);
      this.camera.position.copy(this.position).add(this.offset);
      this.headQuaternion.setFromEuler(new THREE.Euler(-this.tilt, this.yaw, 0, 'YXZ'));
      this.camera.quaternion.copy(this.orientation).multiply(this.headQuaternion);
    } else if (this.view === 'tower') {
      const nearest = airportLayouts().reduce((best, item) => Math.hypot(item.airport.n - fm.pos.x, item.airport.e - fm.pos.y) < Math.hypot(best.airport.n - fm.pos.x, best.airport.e - fm.pos.y) ? item : best);
      // Eye height inside the glazed cab.
      groundToThree(nearest.tower.n, nearest.tower.e, nearest.airport.elev + nearest.tower.height + 1.7, this.camera.position);
      this.camera.lookAt(this.position);
    } else if (this.view === 'flyby') {
      if (!this.flybyPosition || this.flybyPosition.distanceTo(this.position) > 2500) {
        this.flybyPosition = this.position.clone();
        this.flybyPosition.x += Math.sin(fm.heading * DEG) * 700 + 140;
        this.flybyPosition.z -= Math.cos(fm.heading * DEG) * 700;
        this.flybyPosition.y += 35;
        const ground = getTerrain().groundInfo(-this.flybyPosition.z, this.flybyPosition.x).h;
        this.flybyPosition.y = Math.max(this.flybyPosition.y, ground + 3);
      }
      this.camera.position.copy(this.flybyPosition);
      this.camera.lookAt(this.position);
    } else {
      const distance = this.def.camera.chaseDist * (this.view === 'orbit' ? 2.8 : 1.6) / this.zoomFactor;
      const heading = this.view === 'chase' ? -fm.heading * DEG + this.yaw : this.yaw;
      this.offset.set(Math.sin(heading) * distance, this.def.camera.chaseHeight - Math.sin(this.tilt) * distance, Math.cos(heading) * distance);
      this.camera.position.copy(this.position).add(this.offset);
      const ground = getTerrain().groundInfo(-this.camera.position.z, this.camera.position.x).h;
      this.camera.position.y = Math.max(this.camera.position.y, ground + 2);
      this.target.copy(this.position);
      this.target.y += isLarge(this.def) ? 1.0 : 0.4;
      this.camera.lookAt(this.target);
    }
  }

  /** Cloud deck above the camera (0..1): greys the sky and dims the sunlight. */
  overcastAt(sim, altitude) {
    let overcast = 0;
    for (const c of sim.atm.weather.clouds || []) {
      const base = c.baseFt * 0.3048, top = base + c.thickFt * 0.3048;
      if (altitude > top) continue;
      const cover = smoothstep(0.45, 0.95, c.coverage) * (c.type === 'stratus' ? 1 : 0.85);
      overcast = Math.max(overcast, cover * (altitude < base ? 1 : 1 - smoothstep(base, top, altitude)));
    }
    return Math.max(overcast, clamp(sim.atm.precip * 0.9, 0, 1));
  }

  updateEnvironment(sim, dt = 0) {
    const camera = this.camera;
    const cloudDensity = sim.fm.cloudDensity || 0;
    const visibility = sim.atm.visibility;
    const overcast = this.overcastAt(sim, camera.position.y);
    const mist = 1 - smoothstep(1500, 9000, visibility);
    const sky = this.sky;
    sky.update(sim.timeOfDay, { overcast, haze: mist, inCloud: cloudDensity, gloom: clamp(sim.atm.precip, 0, 1), time: this.elapsed, pixelRatio: this.webgl.getPixelRatio() });
    sky.follow(camera);
    const daylight = sky.daylight;
    this.scene.background.copy(sky.horizon);
    this.scene.fog.color.copy(sky.horizon);
    this.scene.fog.density = 1.8 / Math.max(300, visibility * (1 - cloudDensity * 0.93));
    // Haze thins out with altitude on clear days; thick fog and cloud stay uniform.
    const ground = getTerrain().height(-camera.position.z, camera.position.x);
    atmosphereUniforms.fogHeight.value.set(Math.max(0, ground), visibility >= 8000 && cloudDensity < 0.05 ? 1 / 2200 : 0, 0.05);
    // Fade the scenery into the horizon haze before the streamed terrain ends.
    const range = this.terrain.visibleRange;
    atmosphereUniforms.fogRange.value.set(range * 0.22, range * 0.97);
    // Sky light (hemisphere): a desaturated mix of zenith and horizon, never fully black.
    const ambient = this.ambient.copy(sky.zenith).lerp(sky.horizon, 0.65);
    const lum = ambient.r * 0.2126 + ambient.g * 0.7152 + ambient.b * 0.0722;
    ambient.lerp(this._tmpColor.setRGB(lum, lum, lum), 0.4).multiplyScalar(2.3);
    ambient.r = Math.max(ambient.r, 0.02);
    ambient.g = Math.max(ambient.g, 0.028);
    ambient.b = Math.max(ambient.b, 0.055);
    this.hemi.color.copy(ambient);
    this.hemi.groundColor.setRGB(0.36, 0.32, 0.22).multiplyScalar(0.15 + lum * 1.6);
    this.hemi.intensity = 1.55;
    this.sun.color.copy(sky.lightColor);
    this.sun.intensity = sky.lightIntensity * (1 - cloudDensity * 0.7);
    this.updateShadow(sky);
    this.updateLandingLight(sim, daylight);
    const lightAmbient = this._tmpColor.copy(ambient).multiplyScalar(this.hemi.intensity * 0.55);
    this.water.update(camera, sky, this.elapsed, lightAmbient);
    const layer = sim.atm.weather.clouds?.find((c) => c.coverage > 0) || null;
    this.cloudLayer.update(layer, camera, dt, { dir: sky.lightDir, color: sky.lightColor, intensity: this.sun.intensity / 3.1, ambient: lightAmbient });
    // Broken cloud shades the landscape in daylight (medium/high); a full deck already dims the sun.
    const shade = layer && this.profile.quality !== 'low' ? clamp(layer.coverage * 5, 0, 1) * (1 - overcast) * smoothstep(0.04, 0.3, sky.sunDir.y) : 0;
    atmosphereUniforms.cloudShadow.value.set(0.45 * shade, 0.8 - 0.55 * (layer?.coverage || 0), (layer?.baseFt || 0) * 0.3048);
    this.updateEnvironmentMap(sim.timeOfDay, overcast + cloudDensity);
    const flare = this.profile.quality === 'low' ? 0
      : smoothstep(-0.02, 0.08, sky.sunDir.y) * (1 - overcast) * (1 - cloudDensity) * (1 - mist);
    this.lensflare.visible = flare > 0.02;
    if (this.lensflare.visible) {
      this.lensflare.position.copy(camera.position).addScaledVector(sky.sunDir, 90000);
      for (const { element, base } of this.flareElements) element.color.copy(base).multiplyScalar(flare);
    }
    this.rain.visible = sim.atm.precip > 0.05;
    if (this.rain.visible) {
      this.rain.position.copy(camera.position);
      this.rain.position.y -= (this.elapsed * 65) % 120;
      this.rain.material.opacity = sim.atm.precip * 0.5;
      this.rain.material.color.setRGB(0.5, 0.56, 0.6).multiplyScalar(0.3 + daylight * 0.7);
    }
    // Night lighting: airport lights also come on in poor visibility.
    const dusk = 1 - smoothstep(0.25, 0.8, daylight);
    const lowVis = visibility < 5000 ? 0.85 : 0;
    const airportGlow = Math.max(dusk, lowVis);
    for (const lights of this.airports.nightLights) lights.visible = airportGlow > 0.01;
    for (const [name, material] of Object.entries(this.airports.glow)) {
      material.uniforms.uIntensity.value = name === 'papi' ? 0.8 + 0.4 * airportGlow : airportGlow * (name === 'flood' ? 0.8 : 1);
    }
    const cityGlow = 1 - smoothstep(0.12, 0.55, daylight);
    for (const lights of this.cities.lights) lights.visible = cityGlow > 0.01;
    this.cities.lightMaterial.uniforms.uIntensity.value = cityGlow * 0.9;
    sceneryUniforms.uNight.value = cityGlow;
    glowUniforms.uPixelScale.value = this.webgl.domElement.height / (2 * Math.tan(this.camera.fov * DEG / 2));
    glowUniforms.uPixelRatio.value = this.webgl.getPixelRatio();
    glowUniforms.uTime.value = this.elapsed % 1000;
    if (this.aircraft.userData.glow) this.aircraft.userData.glow.uniforms.uIntensity.value = 0.55 + 0.45 * (1 - daylight);
    for (const { lights, end } of this.airports.papiGuides) {
      const along = -((sim.fm.pos.x - end.thrN) * end.dirN + (sim.fm.pos.y - end.thrE) * end.dirE) + 300;
      lights.visible = along > 0 && along < 12000;
      if (!lights.visible) continue;
      const angle = Math.atan2(sim.fm.alt - end.elev, along) / DEG;
      const colors = lights.geometry.attributes.color;
      for (let j = 0; j < 4; j++) {
        const white = angle > 2.5 + j / 3;
        colors.setXYZ(j, 1, white ? 0.95 : 0.06, white ? 0.82 : 0.03);
      }
      colors.needsUpdate = true;
    }
    for (const { sock, cloth } of this.airports.windsocks) {
      sock.rotation.y = -(sim.atm.weather.windDir || 0) * DEG - Math.PI / 2;
      cloth.rotation.z = clamp((sim.atm.weather.windSpeedKt || 0) / 15, 0, 1) * Math.PI / 2;
    }
  }

  /** Small orthographic shadow frustum that follows the aircraft along the light direction. */
  updateShadow(sky) {
    if (!this.profile.shadows) return;
    const s = this.shadowExtent || 20;
    const cam = this.sun.shadow.camera;
    if (cam.right !== s) {
      cam.left = cam.bottom = -s;
      cam.right = cam.top = s;
      cam.updateProjectionMatrix();
    }
    this.sun.target.position.copy(this.position);
    // castShadow stays on: toggling it would recompile every shader at dusk.
    this.sun.position.copy(this.position).addScaledVector(sky.lightDir, 1500);
  }

  updateLandingLight(sim, daylight) {
    if (!this.landingLight) return;
    const on = !!sim.fm.systems.lights.landing || !!sim.fm.systems.lights.taxi;
    this.landingLight.intensity = on ? 900 * (1 - smoothstep(0.2, 0.7, daylight)) : 0;
    if (!this.landingLight.intensity) return;
    bodyToModel(this.def.camera.eye[0] + 1, 0, 0.5, this._tmpVec).applyQuaternion(this.orientation);
    this.landingLight.position.copy(this.position).add(this._tmpVec);
    bodyToModel(120, 0, 9, this._tmpVec).applyQuaternion(this.orientation);
    this.landingLight.target.position.copy(this.landingLight.position).add(this._tmpVec);
  }

  /** Re-render the reflection environment when the sky changed noticeably (throttled). */
  updateEnvironmentMap(hour, cloudiness) {
    if (!this.pmrem) return;
    const state = { hour, cloudiness };
    const prev = this.envState;
    const now = performance.now();
    if (prev) {
      let dh = Math.abs(hour - prev.hour) % 24;
      dh = Math.min(dh, 24 - dh);
      if ((dh < 0.15 && Math.abs(cloudiness - prev.cloudiness) < 0.15) || now - this.envTimer < 3000) return;
    }
    this.envState = state;
    this.envTimer = now;
    this.sky.uniforms.uGround.value.copy(this.ambient).multiplyScalar(0.12).add(this._tmpColor.set(0x4f5a3a).multiplyScalar(this.sun.intensity * 0.06));
    const target = this.pmrem.fromScene(this.sky.envScene, 0, 0.1, 1000, { size: 128 });
    this.envTarget?.dispose();
    this.envTarget = target;
    this.scene.environment = target.texture;
  }

  render() {
    this.applyResolution();
    this._renderedOnce = true;
    this.webgl.render(this.scene, this.camera);
    this.adaptResolution(performance.now());
  }

  /**
   * Keeps the frame rate on tablets and phones by trading resolution: when frames take
   * clearly longer than the target the drawing buffer drops one step (85, 72, 60 % of the
   * budget); after several seconds of comfortable frames it climbs back one step. If a
   * step up is followed straight away by a step down, the lower step is kept for minutes
   * so the picture does not keep changing. Pauses, loading and background tabs (gaps over
   * 250 ms) are ignored. The new size is applied before the next frame is drawn: resizing
   * a canvas clears it, and doing that after drawing would show an empty frame (flicker).
   */
  adaptResolution(now) {
    const f = this._frames;
    const interval = now - f.last;
    f.last = now;
    if (!this.profile.dynamicResolution || !this.dynamicResolution || !(interval > 0) || interval > 250) return;
    f.ema = f.ema ? f.ema + (interval - f.ema) * 0.1 : interval;
    const target = 1000 / Math.min(this.profile.maxFps, 60);
    if (now - f.changed < 1500) return;
    const levels = RESOLUTION_LEVELS;
    let level = levels.findIndex((v) => v <= this.resolutionScale + 1e-6);
    if (level < 0) level = levels.length - 1;
    if (f.ema > target * 1.22 && level < levels.length - 1) {
      level++;
      f.good = 0;
      if (now - (f.grown || -Infinity) < 8000) {
        // The step up was too much: stay lower, a little longer at every retry.
        f.holdFor = Math.min((f.holdFor || 90000) * 2, 600000);
        f.hold = now + f.holdFor;
      }
    } else if (f.ema < target * 1.04 && level > 0 && now > (f.hold || 0)) {
      f.good += interval;
      if (f.good < 6000) return;
      level--;
      f.good = 0;
      f.grown = now;
    } else {
      if (f.ema >= target * 1.04) f.good = 0;
      return;
    }
    this.resolutionScale = levels[level];
    f.changed = now;
    this._resizePending = true;
  }

  /** Applies a resolution change decided by adaptResolution, before drawing. */
  applyResolution() {
    if (!this._resizePending) return;
    this._resizePending = false;
    this.webgl.setPixelRatio(this.baseRatio * this.resolutionScale);
    this.webgl.setSize(this.width, this.height, false);
  }

  getStats() {
    return { triangles: this.webgl.info.render.triangles, calls: this.webgl.info.render.calls, chunks: this.terrain.tiles.size };
  }

  dispose() {
    this._warmupToken++;
    this.terrain.dispose();
    this.cloudLayer?.dispose();
    this.envTarget?.dispose();
    this.pmrem?.dispose();
    disposeObject(this.scene);
    this.webgl.dispose();
  }
}
