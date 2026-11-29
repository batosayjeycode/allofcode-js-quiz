import { icons } from './icons.js';

const TIMER_LABELS = { preparation: 'Preparation', quiz: 'Time left' };

/** Countdown pill. Its text is refreshed in place every tick (see app.js) without a full re-render. */
export function renderTimer(phase) {
  const label = TIMER_LABELS[phase];
  if (!label) return '';
  return `
    <div class="timer timer--${phase}" role="timer" data-testid="timer" data-phase="${phase}">
      <span class="timer__label">${label}</span>
      <span class="timer__value" data-timer-value>--:--</span>
    </div>`;
}

function renderProgress(summary) {
  const progress = summary.totalQuestions ? (summary.completed / summary.totalQuestions) * 100 : 0;
  return `
    <div class="topbar__progress" aria-label="Progress">
      <div class="progress-text">
        <span><strong data-testid="progress-count">${summary.completed}</strong> / ${summary.totalQuestions} completed</span>
        <span class="muted" data-testid="header-score">${summary.earnedPoints} / ${summary.totalPoints} pts</span>
      </div>
      <div class="progress-track" role="progressbar" aria-valuemin="0" aria-valuemax="${summary.totalQuestions}" aria-valuenow="${summary.completed}">
        <div class="progress-fill" style="width:${progress.toFixed(1)}%"></div>
      </div>
    </div>`;
}

/**
 * Link to the tool's page on allofcode.com. Only shown while nothing is timed (intro and
 * result): opening it during preparation or the quiz would count as a tab switch.
 */
const ABOUT_LINK = `<a class="topbar__about" href="https://allofcode.com/tools/js-quiz/" target="_blank" rel="noopener" data-testid="about-link" title="How JS Quiz works, on AllOfCode (opens in a new tab)">About</a>`;

export function renderHeader({ summary, phase, confirmRestart }) {
  return `
    <div class="topbar__brand">
      <span class="brand-mark" aria-hidden="true">{&nbsp;}</span>
      <span class="brand-name">JS Quiz</span>
    </div>
    ${phase === 'intro' ? '<div class="topbar__progress" aria-hidden="true"></div>' : renderProgress(summary)}
    <div class="topbar__actions">
      ${phase === 'intro' || phase === 'result' ? ABOUT_LINK : ''}
      ${renderTimer(phase)}
      ${
        phase !== 'result'
          ? ''
          : confirmRestart
            ? `<button class="btn btn--danger" data-action="restart" data-testid="confirm-restart">${icons.restart()} Confirm restart</button>`
            : `<button class="btn btn--ghost btn--icon" data-action="restart" data-testid="restart" title="Restart interview" aria-label="Restart interview">${icons.restart()}</button>`
      }
    </div>`;
}
