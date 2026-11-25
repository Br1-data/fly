// Story mode: the Accademia Aurora course. Chapters and lessons in order, locked until the
// previous lesson is completed; the instructor reads each lesson aloud.
import { h, button, clear, stars } from './dom.js';
import { getShip } from '../sim/ships.js';
import { LESSONS, EPILOGUE, INSTRUCTOR, frontier, isUnlocked, theoryText } from '../missions/story.js';
import { missionBrief } from './missions-screen.js';

export class StoryScreen {
  constructor(app, { back, start }) {
    this.app = app;
    this.start = start;
    let results = {};
    try {
      results = app.deps.loadResults?.() || {};
    } catch {
      results = {};
    }
    this.results = results;
    this.finished = frontier(results) === LESSONS.length;
    const done = LESSONS.filter((l) => results[l.id]).length;
    this.list = h('div.mission-list');
    this.brief = h('div.mission-brief');
    this.el = h(
      'div.screen.missions.story',
      h('div.panel.full',
        h('header.panel-head', button('← Menu', back, 'ghost'), h('h1', 'Storia · Accademia Aurora'), h('div.spacer'), h('span.muted', `${done} / ${LESSONS.length} lezioni`)),
        h('div.missions-grid', this.list, this.brief)),
    );
    this.selected = LESSONS[Math.min(frontier(results), LESSONS.length - 1)].id;
    this.render();
    this.speak();
  }

  /** The instructor's words for the selected lesson (and the chapter, on its first lesson). */
  words(l) {
    if (this.finished && l.index === LESSONS.length - 1) return EPILOGUE;
    return `${l.chapter.lessons[0].id === l.id ? `Capitolo ${l.chapterIndex + 1}: ${l.chapter.title}. ${l.chapter.intro} ` : ''}${l.story} Un po’ di teoria. ${theoryText(l)}`;
  }

  /** On selection: story and theory. «Ascolta»: the whole lesson, step by step. */
  speak(all = false) {
    const l = LESSONS.find((x) => x.id === this.selected);
    const steps = l.mission.objectives.map((o, i) => `Passo ${i + 1}: ${o.text}. ${l.steps[i]}`).join(' ');
    this.app.instructor?.(all ? `${l.story} ${theoryText(l)} ${l.mission.briefing} ${steps}` : this.words(l));
  }

  render() {
    const r = this.results;
    clear(this.list);
    if (this.finished) this.list.appendChild(h('div.story-epilogue', h('b', '🎖 Addestramento completato'), h('p', EPILOGUE)));
    for (const l of LESSONS) {
      if (l.chapter.lessons[0].id === l.id) this.list.appendChild(h('div.ac-group', `Capitolo ${l.chapterIndex + 1} · ${l.chapter.title}`));
      const open = isUnlocked(l, r);
      this.list.appendChild(
        h(
          'button.mission-card' + (l.id === this.selected ? '.active' : '') + (r[l.id] ? '.done' : '') + (open ? '' : '.locked'),
          { type: 'button', onclick: () => {
            this.selected = l.id;
            this.render();
            this.speak();
          }, ondblclick: () => open && this.start(l.mission) },
          h('div.mc-top', h('b', `${l.index + 1}. ${l.mission.title}`), r[l.id] ? stars(r[l.id].stars || 0) : h('span.mc-new', open ? 'da fare' : '🔒')),
          h('div.mc-sub', l.mission.subtitle || ''),
          h('div.mc-meta', h('span', getShip(l.mission.ship).name), h('span', '•'), h('span', l.mission.duration || '')),
        ),
      );
    }
    const l = LESSONS.find((x) => x.id === this.selected);
    const open = isUnlocked(l, r);
    const intro = h(
      'div.story-intro',
      h('div.story-chapter', `Capitolo ${l.chapterIndex + 1} · ${l.chapter.title}`),
      l.chapter.lessons[0].id === l.id ? h('p.muted', l.chapter.intro) : null,
      h('blockquote.story-quote', h('p', `«${l.story}»`), h('cite', `— ${INSTRUCTOR}`)),
      h('div.story-theory', h('h3', '📘 Teoria'), h('dl', l.theory.map(([term, text]) => [h('dt', term), h('dd', text)]))),
      h('div.story-steps', h('h3', '🧭 Passo per passo'), h('ol', l.mission.objectives.map((o, i) => h('li', h('b', o.text), h('p', l.steps[i]))))),
      h('div.story-learn', h('h3', 'In questa lezione impari'), h('ul', l.learn.map((s) => h('li', s)))),
      open ? null : h('p.story-locked', `🔒 Completa prima la lezione ${frontier(r) + 1}, «${LESSONS[frontier(r)].mission.title}».`),
    );
    clear(this.brief).appendChild(missionBrief(l.mission, r[l.id], { start: open ? this.start : null, listen: () => this.speak(true), intro, startLabel: 'Inizia la lezione 🚀' }));
  }

  destroy() {
    this.app.audio?.speech.stop();
  }
}
