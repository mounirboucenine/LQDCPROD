import { icon } from "./icons.js";
import { BRIGADE_MEMBERS, CATEGORIES, QUIZZES } from "./quizzes.js";
import {
  clearQuizProgress,
  loadState,
  loginLocalAccount,
  logoutLocalAccount,
  recordQuizCompletion,
  registerLocalAccount,
  resetAllProgress,
  saveQuizProgress
} from "./storage.js";

const OPTION_LETTERS = ["A", "B", "C", "D"];

const appState = loadState();

let activeCategoryFilter = "all";
let searchQuery = "";
let currentSession = null;
let timerInterval = null;
let resetConfirmArmed = false;

// =========================================
// DOM REFERENCES
// =========================================
const views = {
  home: document.getElementById("view-home"),
  play: document.getElementById("view-play"),
  results: document.getElementById("view-results"),
  scores: document.getElementById("view-scores"),
  auth: document.getElementById("view-auth"),
  legal: document.getElementById("view-legal")
};

const navLinks = {
  home: document.getElementById("nav-home"),
  scores: document.getElementById("nav-scores"),
  auth: document.getElementById("nav-auth")
};

// =========================================
// HELPERS
// =========================================
function hydrateStaticIcons() {
  document.querySelectorAll("[data-icon]").forEach((el) => {
    const name = el.getAttribute("data-icon");
    if (name) {
      el.outerHTML = icon(name);
    }
  });
}

function escapeHtml(text) {
  return String(text)
    .replaceAll("&", "&amp;")
    .replaceAll("<", "&lt;")
    .replaceAll(">", "&gt;")
    .replaceAll('"', "&quot;")
    .replaceAll("'", "&#39;");
}

function formatDuration(totalSeconds) {
  const mins = Math.floor(totalSeconds / 60);
  const secs = totalSeconds % 60;
  return `${String(mins).padStart(2, "0")}:${String(secs).padStart(2, "0")}`;
}

function formatDateFr(isoString) {
  try {
    return new Intl.DateTimeFormat("fr-FR", {
      day: "2-digit",
      month: "short",
      hour: "2-digit",
      minute: "2-digit"
    }).format(new Date(isoString));
  } catch {
    return "";
  }
}

function getCategoryById(categoryId) {
  return CATEGORIES.find((c) => c.id === categoryId) || CATEGORIES[0];
}

function getQuizById(quizId) {
  return QUIZZES.find((q) => q.id === quizId) || null;
}

function getChefRankFromRatio(ratio) {
  if (ratio >= 0.9) return { label: "Chef Étoilé", iconName: "crown", badgeClass: "completed", subtitle: "Une maîtrise digne des plus grandes tables !" };
  if (ratio >= 0.7) return { label: "Sous-Chef", iconName: "trophy", badgeClass: "completed", subtitle: "Très belle performance, la brigade applaudit !" };
  if (ratio >= 0.5) return { label: "Chef de Partie", iconName: "medal", badgeClass: "completed", subtitle: "Bon résultat ! Encore un peu d'entraînement pour l'étoile." };
  return { label: "Apprenti Commis", iconName: "spoon", badgeClass: "in-progress", subtitle: "C'est en cuisinant qu'on devient chef — tentez une revanche !" };
}

function getGlobalChefRank(completedCount, accuracy) {
  if (completedCount >= 10 && accuracy >= 80) return "Chef Étoilé";
  if (completedCount >= 6 && accuracy >= 70) return "Sous-Chef";
  if (completedCount >= 3) return "Chef de Partie";
  if (completedCount >= 1) return "Cuisinier";
  return "Commis";
}

function computeStats() {
  const completedEntries = Object.values(appState.completed);
  const completedCount = completedEntries.length;
  const totalBestCorrect = completedEntries.reduce((sum, item) => sum + item.bestScore, 0);
  const totalBestQuestions = completedEntries.reduce((sum, item) => sum + item.total, 0);
  const accuracy = totalBestQuestions > 0 ? Math.round((totalBestCorrect / totalBestQuestions) * 100) : null;
  const totalAttempts = appState.history.length;
  const rank = getGlobalChefRank(completedCount, accuracy ?? 0);

  return {
    completedCount,
    totalQuizzes: QUIZZES.length,
    totalBestCorrect,
    accuracy,
    totalAttempts,
    rank
  };
}

function stopTimer() {
  if (timerInterval !== null) {
    clearInterval(timerInterval);
    timerInterval = null;
  }
}

// =========================================
// NAVIGATION & VIEW SWITCHING
// =========================================
function showView(viewName) {
  if (viewName !== "play") {
    stopTimer();
  }

  Object.entries(views).forEach(([key, el]) => {
    if (!el) return;
    el.classList.toggle("hidden", key !== viewName);
    el.classList.toggle("active", key === viewName);
  });

  Object.entries(navLinks).forEach(([key, link]) => {
    if (!link) return;
    link.classList.toggle("active", key === viewName);
  });

  window.scrollTo({ top: 0, behavior: "instant" });
}

function navigateTo(hash) {
  if (window.location.hash !== hash) {
    window.location.hash = hash;
  } else {
    handleRoute();
  }
}

function handleRoute() {
  const rawHash = (window.location.hash || "#accueil").replace(/^#/, "");
  const [route, param] = rawHash.split("/");

  resetConfirmArmed = false;

  if (route === "quiz" && param) {
    const quiz = getQuizById(param);
    if (quiz) {
      startOrResumeQuiz(quiz);
      return;
    }
  }

  if (route === "scores") {
    renderScoresView();
    showView("scores");
    return;
  }

  if (route === "compte") {
    clearAuthAlerts();
    showView("auth");
    return;
  }

  if (route === "mentions" || route === "confidentialite") {
    renderLegalView(route);
    showView("legal");
    return;
  }

  renderHomeView();
  showView("home");
}

// =========================================
// HEADER & SIDEBAR
// =========================================
function renderHeaderAuth() {
  const navAuth = document.getElementById("nav-auth");
  const badge = document.getElementById("header-user-badge");
  const usernameEl = document.getElementById("header-username");
  const roleEl = document.getElementById("header-user-role");

  if (appState.user) {
    navAuth.classList.add("hidden");
    badge.classList.remove("hidden");
    usernameEl.textContent = appState.user.pseudo;

    if (appState.user.role === "premium") {
      roleEl.className = "badge badge-premium";
      roleEl.innerHTML = `${icon("crown")} Premium`;
    } else {
      roleEl.className = "badge badge-simple";
      roleEl.textContent = "Membre";
    }
  } else {
    navAuth.classList.remove("hidden");
    badge.classList.add("hidden");
  }
}

function renderBrigadeSidebar() {
  const listEl = document.getElementById("online-list");
  const countEl = document.getElementById("online-count");

  const members = [...BRIGADE_MEMBERS];
  if (appState.user) {
    const exists = members.some(
      (m) => m.name.toLowerCase() === appState.user.pseudo.toLowerCase()
    );
    if (!exists) {
      members.unshift({
        name: `${appState.user.pseudo} (Vous)`,
        role: appState.user.role
      });
    }
  }

  countEl.textContent = String(members.length);

  listEl.innerHTML = members
    .map((member) => {
      const badgeHtml =
        member.role === "premium"
          ? `<span class="badge badge-premium">${icon("crown")} Premium</span>`
          : '<span class="badge badge-simple">Membre</span>';

      return `
        <li class="online-member">
          <span class="status-indicator" aria-hidden="true"></span>
          <div class="member-info">
            <span class="member-name">${escapeHtml(member.name)}</span>
            ${badgeHtml}
          </div>
        </li>
      `;
    })
    .join("");
}

function renderSidebarStats() {
  const stats = computeStats();
  document.getElementById("stat-completed").textContent = `${stats.completedCount}/${stats.totalQuizzes}`;
  document.getElementById("stat-accuracy").textContent = stats.accuracy !== null ? `${stats.accuracy}%` : "—";
  document.getElementById("stat-points").textContent = String(stats.totalBestCorrect);
  document.getElementById("stat-rank").textContent = stats.rank;
}

// =========================================
// HOME CATALOG VIEW
// =========================================
function renderThemeFilters() {
  const container = document.getElementById("theme-filters");
  const allBtn = `
    <button
      type="button"
      class="filter-pill ${activeCategoryFilter === "all" ? "active" : ""}"
      data-category="all"
      role="tab"
      aria-selected="${activeCategoryFilter === "all"}"
      id="filter-all"
    >
      ${icon("border-all")}
      <span>Tous les thèmes</span>
    </button>
  `;

  const catBtns = CATEGORIES.map((cat) => {
    const isActive = activeCategoryFilter === cat.id;
    return `
      <button
        type="button"
        class="filter-pill ${isActive ? "active" : ""}"
        data-category="${escapeHtml(cat.id)}"
        role="tab"
        aria-selected="${isActive}"
        id="filter-${escapeHtml(cat.id)}"
      >
        ${icon(cat.icon)}
        <span>${escapeHtml(cat.name)}</span>
      </button>
    `;
  }).join("");

  container.innerHTML = allBtn + catBtns;
}

function renderQuizCatalog() {
  const container = document.getElementById("quiz-catalog-container");
  const query = searchQuery.trim().toLowerCase();

  const matchingCategories = CATEGORIES.filter(
    (cat) => activeCategoryFilter === "all" || cat.id === activeCategoryFilter
  );

  const sectionsHtml = matchingCategories
    .map((cat) => {
      const catQuizzes = QUIZZES.filter((quiz) => {
        if (quiz.categoryId !== cat.id) return false;
        if (!query) return true;
        return (
          quiz.title.toLowerCase().includes(query) ||
          quiz.description.toLowerCase().includes(query) ||
          cat.name.toLowerCase().includes(query) ||
          quiz.difficulty.toLowerCase().includes(query)
        );
      });

      if (catQuizzes.length === 0) return "";

      const cardsHtml = catQuizzes
        .map((quiz) => {
          const inProg = appState.inProgress[quiz.id];
          const comp = appState.completed[quiz.id];

          let statusHtml = "";
          let ctaClass = "btn btn-outline";
          let ctaLabel = "Jouer au quiz";
          let ctaIconName = "play";

          if (inProg && inProg.answers && inProg.answers.length > 0) {
            statusHtml = `
              <span class="progress-status in-progress">
                ${icon("hourglass")}
                En cours · ${inProg.answers.length}/${quiz.questions.length}
              </span>
            `;
            ctaClass = "btn btn-chef";
            ctaLabel = "Reprendre le quiz";
            ctaIconName = "forward";
          } else if (comp) {
            statusHtml = `
              <span class="progress-status completed">
                ${icon("check-circle")}
                Terminé · Meilleur : ${comp.bestScore}/${comp.total}
              </span>
            `;
            ctaClass = "btn btn-outline";
            ctaLabel = "Rejouer le quiz";
            ctaIconName = "rotate-right";
          }

          return `
            <article class="quiz-card" id="card-${escapeHtml(quiz.id)}">
              <h3>${escapeHtml(quiz.title)}</h3>
              <p>${escapeHtml(quiz.description)}</p>
              <div class="quiz-meta">
                <span class="quiz-meta-item">
                  ${icon("question-circle")}
                  ${quiz.questions.length} questions
                </span>
                <span class="quiz-meta-item">
                  ${icon("signal")}
                  ${escapeHtml(quiz.difficulty)}
                </span>
              </div>
              ${statusHtml}
              <button
                type="button"
                class="${ctaClass}"
                data-play-quiz="${escapeHtml(quiz.id)}"
                id="btn-play-${escapeHtml(quiz.id)}"
              >
                ${icon(ctaIconName)}
                <span>${ctaLabel}</span>
              </button>
            </article>
          `;
        })
        .join("");

      return `
        <div class="category-block" data-category-block="${escapeHtml(cat.id)}">
          <h2 class="category-title">
            ${icon(cat.icon)}
            <span>${escapeHtml(cat.name)}</span>
            <span class="category-count">${catQuizzes.length} quiz</span>
          </h2>
          <div class="quiz-grid">
            ${cardsHtml}
          </div>
        </div>
      `;
    })
    .filter(Boolean)
    .join("");

  if (!sectionsHtml) {
    container.innerHTML = `
      <div class="empty-state">
        ${icon("search")}
        <p>Aucun quiz ne correspond à « ${escapeHtml(searchQuery)} ».</p>
        <button type="button" class="btn btn-outline btn-sm" id="btn-clear-filters">
          Afficher tous les quiz
        </button>
      </div>
    `;
    const clearBtn = document.getElementById("btn-clear-filters");
    if (clearBtn) {
      clearBtn.addEventListener("click", () => {
        activeCategoryFilter = "all";
        searchQuery = "";
        document.getElementById("quiz-search-input").value = "";
        renderHomeView();
      });
    }
    return;
  }

  container.innerHTML = sectionsHtml;
}

function renderHomeView() {
  renderHeaderAuth();
  renderThemeFilters();
  renderQuizCatalog();
  renderBrigadeSidebar();
  renderSidebarStats();
}

// =========================================
// QUIZ PLAY VIEW
// =========================================
function startOrResumeQuiz(quiz, forceFresh = false) {
  const saved = !forceFresh ? appState.inProgress[quiz.id] : null;

  if (forceFresh) {
    clearQuizProgress(appState, quiz.id);
  }

  const startIndex =
    saved && Array.isArray(saved.answers) && saved.answers.length < quiz.questions.length
      ? saved.answers.length
      : 0;

  currentSession = {
    quiz,
    questionIndex: startIndex,
    answers: saved && startIndex > 0 ? [...saved.answers] : [],
    elapsedSeconds: saved && startIndex > 0 ? saved.elapsedSeconds || 0 : 0,
    answeredCurrent: false
  };

  const category = getCategoryById(quiz.categoryId);
  document.getElementById("play-category-badge").innerHTML = `${icon(category.icon)} ${escapeHtml(category.name)}`;
  document.getElementById("play-difficulty-badge").textContent = quiz.difficulty;
  document.getElementById("play-quiz-title").textContent = quiz.title;
  document.getElementById("play-quiz-desc").textContent = quiz.description;

  showView("play");
  startSessionTimer();
  renderCurrentQuestion();
}

function startSessionTimer() {
  stopTimer();
  document.getElementById("play-timer").textContent = formatDuration(currentSession.elapsedSeconds);
  timerInterval = setInterval(() => {
    if (!currentSession) return;
    currentSession.elapsedSeconds += 1;
    document.getElementById("play-timer").textContent = formatDuration(currentSession.elapsedSeconds);
  }, 1000);
}

function getCurrentScore() {
  if (!currentSession) return 0;
  return currentSession.answers.filter((a) => a.isCorrect).length;
}

function renderCurrentQuestion() {
  if (!currentSession) return;

  const { quiz, questionIndex } = currentSession;
  const total = quiz.questions.length;
  const q = quiz.questions[questionIndex];

  currentSession.answeredCurrent = false;

  const progressPct = Math.round(((questionIndex + 1) / total) * 100);
  document.getElementById("play-score-live").textContent = String(getCurrentScore());
  document.getElementById("play-question-counter").textContent = `Question ${questionIndex + 1} sur ${total}`;
  document.getElementById("play-progress-percent").textContent = `${progressPct}%`;
  document.getElementById("play-progress-fill").style.width = `${progressPct}%`;
  document.getElementById("play-question-text").textContent = q.question;

  const feedbackBox = document.getElementById("play-feedback-box");
  feedbackBox.className = "alert hidden";

  const nextBtn = document.getElementById("btn-next-question");
  nextBtn.classList.add("hidden");
  nextBtn.querySelector("span").textContent =
    questionIndex + 1 === total ? "Voir les résultats" : "Question suivante";

  const optionsList = document.getElementById("play-options-list");
  optionsList.innerHTML = q.options
    .map(
      (opt, idx) => `
      <button
        type="button"
        class="option-label"
        data-option-index="${idx}"
        id="option-btn-${idx}"
        role="radio"
        aria-checked="false"
      >
        <span class="option-badge-num">${OPTION_LETTERS[idx]}</span>
        <span class="option-text">${escapeHtml(opt)}</span>
        <span class="option-status-icon" aria-hidden="true"></span>
      </button>
    `
    )
    .join("");
}

function selectAnswer(optionIndex) {
  if (!currentSession || currentSession.answeredCurrent) return;

  const { quiz, questionIndex } = currentSession;
  const q = quiz.questions[questionIndex];
  const isCorrect = optionIndex === q.correctIndex;

  currentSession.answeredCurrent = true;
  currentSession.answers.push({
    questionIndex,
    selectedIndex: optionIndex,
    correctIndex: q.correctIndex,
    isCorrect
  });

  if (currentSession.answers.length < quiz.questions.length) {
    saveQuizProgress(appState, quiz.id, {
      answers: currentSession.answers,
      elapsedSeconds: currentSession.elapsedSeconds
    });
  }

  document.getElementById("play-score-live").textContent = String(getCurrentScore());

  const buttons = document.querySelectorAll("#play-options-list .option-label");
  buttons.forEach((btn, idx) => {
    btn.disabled = true;
    const iconSpan = btn.querySelector(".option-status-icon");

    if (idx === optionIndex) {
      btn.setAttribute("aria-checked", "true");
    }

    if (idx === q.correctIndex) {
      btn.classList.add("is-correct");
      iconSpan.innerHTML = icon("check-circle");
    } else if (idx === optionIndex && !isCorrect) {
      btn.classList.add("is-wrong");
      iconSpan.innerHTML = icon("xmark-circle");
    } else {
      btn.classList.add("is-dimmed");
    }
  });

  const feedbackBox = document.getElementById("play-feedback-box");
  const feedbackTitle = document.getElementById("play-feedback-title");
  const feedbackText = document.getElementById("play-feedback-explanation");

  feedbackBox.className = `alert ${isCorrect ? "alert-success" : "alert-error"}`;
  feedbackTitle.innerHTML = isCorrect
    ? `${icon("check-circle")} Bonne réponse !`
    : `${icon("xmark-circle")} Pas tout à fait — la bonne réponse était « ${escapeHtml(q.options[q.correctIndex])} »`;
  feedbackText.textContent = q.explanation;

  const nextBtn = document.getElementById("btn-next-question");
  nextBtn.classList.remove("hidden");
  nextBtn.focus();
}

function advanceQuiz() {
  if (!currentSession || !currentSession.answeredCurrent) return;

  const { quiz, questionIndex } = currentSession;
  if (questionIndex + 1 < quiz.questions.length) {
    currentSession.questionIndex += 1;
    renderCurrentQuestion();
  } else {
    finishQuiz();
  }
}

function finishQuiz() {
  stopTimer();
  const { quiz, answers, elapsedSeconds } = currentSession;
  const score = answers.filter((a) => a.isCorrect).length;
  const total = quiz.questions.length;

  recordQuizCompletion(appState, quiz, score, total, elapsedSeconds);
  renderResultsView(quiz, answers, score, total, elapsedSeconds);
  showView("results");
}

// =========================================
// RESULTS VIEW
// =========================================
function renderResultsView(quiz, answers, score, total, elapsedSeconds) {
  const category = getCategoryById(quiz.categoryId);
  const ratio = score / total;
  const percent = Math.round(ratio * 100);
  const rank = getChefRankFromRatio(ratio);
  const best = appState.completed[quiz.id]?.bestScore ?? score;

  document.getElementById("results-category-badge").innerHTML = `${icon(category.icon)} ${escapeHtml(category.name)}`;
  document.getElementById("results-medal").innerHTML = icon(rank.iconName);

  const rankEl = document.getElementById("results-chef-rank");
  rankEl.className = `progress-status ${rank.badgeClass}`;
  rankEl.textContent = rank.label;

  document.getElementById("results-heading").textContent = `${quiz.title} — Terminé !`;
  document.getElementById("results-subtitle").textContent = rank.subtitle;

  document.getElementById("results-score").textContent = `${score} / ${total}`;
  document.getElementById("results-percent").textContent = `${percent}%`;
  document.getElementById("results-time").textContent = formatDuration(elapsedSeconds);
  document.getElementById("results-best").textContent = `${best} / ${total}`;

  const currentIdx = QUIZZES.findIndex((q) => q.id === quiz.id);
  const nextQuiz = QUIZZES[(currentIdx + 1) % QUIZZES.length];
  const nextBtn = document.getElementById("btn-next-quiz");
  nextBtn.dataset.nextQuizId = nextQuiz.id;
  nextBtn.innerHTML = `${icon("forward-step")} <span>Suivant : ${escapeHtml(nextQuiz.title)}</span>`;

  const reviewList = document.getElementById("results-review-list");
  reviewList.innerHTML = quiz.questions
    .map((q, idx) => {
      const ans = answers[idx];
      const isCorrect = ans?.isCorrect;
      const chosenText = ans !== undefined ? q.options[ans.selectedIndex] : "—";
      const badgeHtml = isCorrect
        ? `<span class="progress-status completed" style="margin:0;">${icon("check")} Juste</span>`
        : `<span class="badge badge-admin" style="padding:4px 10px;font-size:0.8rem;">${icon("xmark")} Faux</span>`;

      return `
        <div class="review-item">
          <div class="review-item-header">
            <div class="review-question">${idx + 1}. ${escapeHtml(q.question)}</div>
            ${badgeHtml}
          </div>
          <div class="review-answers">
            <div><strong>Votre réponse :</strong> ${escapeHtml(chosenText)}</div>
            ${!isCorrect ? `<div><strong>Bonne réponse :</strong> ${escapeHtml(q.options[q.correctIndex])}</div>` : ""}
          </div>
          <div class="review-explanation">${escapeHtml(q.explanation)}</div>
        </div>
      `;
    })
    .join("");
}

// =========================================
// SCORES VIEW
// =========================================
function renderScoresView() {
  renderHeaderAuth();
  const stats = computeStats();

  const overviewGrid = document.getElementById("scores-overview-grid");
  overviewGrid.innerHTML = `
    <div class="result-metric-box">
      <span class="result-metric-label">Quiz terminés</span>
      <strong class="result-metric-value">${stats.completedCount} / ${stats.totalQuizzes}</strong>
    </div>
    <div class="result-metric-box">
      <span class="result-metric-label">Précision moyenne</span>
      <strong class="result-metric-value">${stats.accuracy !== null ? `${stats.accuracy}%` : "—"}</strong>
    </div>
    <div class="result-metric-box">
      <span class="result-metric-label">Parties jouées</span>
      <strong class="result-metric-value">${stats.totalAttempts}</strong>
    </div>
    <div class="result-metric-box">
      <span class="result-metric-label">Rang de Brigade</span>
      <strong class="result-metric-value">${escapeHtml(stats.rank)}</strong>
    </div>
  `;

  const themeProgressList = document.getElementById("theme-progress-list");
  themeProgressList.innerHTML = CATEGORIES.map((cat) => {
    const catQuizzes = QUIZZES.filter((q) => q.categoryId === cat.id);
    const done = catQuizzes.filter((q) => Boolean(appState.completed[q.id])).length;
    const pct = Math.round((done / catQuizzes.length) * 100);
    return `
      <div class="theme-progress-item">
        <div class="theme-progress-top">
          <span>${icon(cat.icon)} ${escapeHtml(cat.name)}</span>
          <span>${done}/${catQuizzes.length}</span>
        </div>
        <div class="progress-track">
          <div class="progress-fill" style="width: ${pct}%;"></div>
        </div>
      </div>
    `;
  }).join("");

  const historyList = document.getElementById("recent-attempts-list");
  if (appState.history.length === 0) {
    historyList.innerHTML = `
      <div class="empty-state">
        ${icon("utensils")}
        <p>Vous n'avez pas encore terminé de quiz. Choisissez un thème pour commencer !</p>
        <a href="#accueil" class="btn btn-chef btn-sm">Explorer les quiz</a>
      </div>
    `;
  } else {
    historyList.innerHTML = appState.history
      .map((entry) => {
        const cat = getCategoryById(entry.categoryId);
        const pct = Math.round((entry.score / entry.total) * 100);
        const pillClass = pct >= 60 ? "completed" : "in-progress";
        return `
          <div class="attempt-row">
            <div class="attempt-info">
              <span class="attempt-title">${escapeHtml(entry.quizTitle)}</span>
              <span class="attempt-meta">
                ${icon(cat.icon)} ${escapeHtml(cat.name)}
                · ${formatDuration(entry.durationSeconds)}
                · ${escapeHtml(formatDateFr(entry.playedAt))}
              </span>
            </div>
            <div class="attempt-right">
              <span class="progress-status ${pillClass}" style="margin:0;">${entry.score}/${entry.total} (${pct}%)</span>
              <button type="button" class="btn btn-outline btn-sm" data-play-quiz="${escapeHtml(entry.quizId)}">
                Rejouer
              </button>
            </div>
          </div>
        `;
      })
      .join("");
  }

  const resetBtn = document.getElementById("btn-reset-progress");
  resetBtn.innerHTML = `${icon("trash")} <span>Réinitialiser</span>`;
}

// =========================================
// AUTH VIEW
// =========================================
function clearAuthAlerts() {
  ["login-alert", "register-alert"].forEach((id) => {
    const el = document.getElementById(id);
    if (el) {
      el.className = "alert hidden";
      el.textContent = "";
    }
  });
}

function showFormAlert(elId, type, message) {
  const el = document.getElementById(elId);
  el.className = `alert ${type === "success" ? "alert-success" : "alert-error"}`;
  el.textContent = message;
}

// =========================================
// LEGAL VIEW
// =========================================
function renderLegalView(type) {
  const container = document.getElementById("legal-content");
  if (type === "privacy") {
    container.innerHTML = `
      <h1>${icon("shield")} <span>Politique de confidentialité</span></h1>
      <p>LeQuizDuChef.fr respecte la confidentialité de ses joueurs.</p>
      <h2>Stockage local uniquement</h2>
      <p>Votre progression, vos meilleurs scores et votre profil local sont enregistrés exclusivement dans le navigateur (<code>localStorage</code>) sur votre appareil. Aucune donnée personnelle n'est transmise à un serveur externe.</p>
      <h2>Suppression des données</h2>
      <p>Vous pouvez effacer à tout moment vos scores depuis l'onglet <strong>Mes Scores</strong> ou vider le stockage de votre navigateur.</p>
    `;
  } else {
    container.innerHTML = `
      <h1>${icon("scale")} <span>Mentions légales</span></h1>
      <p>Bienvenue sur <strong>LeQuizDuChef.fr</strong>, plateforme ludique de quiz multi-thèmes.</p>
      <h2>Éditeur du site</h2>
      <p>Projet web interactif conçu selon la charte graphique LeQuizDuChef.fr — La brigade des quiz culturels et gastronomiques.</p>
      <h2>Propriété intellectuelle</h2>
      <p>Les textes des quiz, explications pédagogiques et interfaces visuelles sont proposés à des fins de divertissement et de culture générale.</p>
    `;
  }
}

// =========================================
// EVENT LISTENERS
// =========================================
function bindEvents() {
  window.addEventListener("hashchange", handleRoute);

  const searchInput = document.getElementById("quiz-search-input");
  searchInput.addEventListener("input", (e) => {
    searchQuery = e.target.value;
    renderQuizCatalog();
  });

  document.getElementById("theme-filters").addEventListener("click", (e) => {
    const btn = e.target.closest("[data-category]");
    if (!btn) return;
    activeCategoryFilter = btn.dataset.category;
    renderThemeFilters();
    renderQuizCatalog();
  });

  document.getElementById("btn-random-quiz").addEventListener("click", () => {
    const unplayed = QUIZZES.filter((q) => !appState.completed[q.id]);
    const pool = unplayed.length > 0 ? unplayed : QUIZZES;
    const picked = pool[Math.floor(Math.random() * pool.length)];
    navigateTo(`#quiz/${picked.id}`);
  });

  document.addEventListener("click", (e) => {
    const playBtn = e.target.closest("[data-play-quiz]");
    if (!playBtn) return;
    const quizId = playBtn.dataset.playQuiz;
    const quiz = getQuizById(quizId);
    if (!quiz) return;
    const forceFresh = playBtn.closest("#view-scores") !== null;
    if (forceFresh) {
      startOrResumeQuiz(quiz, true);
      window.history.replaceState(null, "", `#quiz/${quiz.id}`);
    } else {
      navigateTo(`#quiz/${quiz.id}`);
    }
  });

  document.getElementById("play-options-list").addEventListener("click", (e) => {
    const btn = e.target.closest("[data-option-index]");
    if (!btn || btn.disabled) return;
    selectAnswer(Number(btn.dataset.optionIndex));
  });

  document.getElementById("btn-next-question").addEventListener("click", advanceQuiz);

  document.addEventListener("keydown", (e) => {
    if (views.play.classList.contains("hidden") || !currentSession) return;
    if (e.target.matches("input, textarea, select")) return;

    const key = e.key.toLowerCase();
    const map = { "1": 0, "2": 1, "3": 2, "4": 3, a: 0, b: 1, c: 2, d: 3 };
    if (key in map && !currentSession.answeredCurrent) {
      e.preventDefault();
      selectAnswer(map[key]);
    } else if (key === "enter" && currentSession.answeredCurrent) {
      e.preventDefault();
      advanceQuiz();
    }
  });

  document.getElementById("btn-back-to-catalog").addEventListener("click", () => navigateTo("#accueil"));
  document.getElementById("btn-results-back").addEventListener("click", () => navigateTo("#accueil"));
  document.getElementById("btn-results-home").addEventListener("click", () => navigateTo("#accueil"));
  document.getElementById("btn-legal-back").addEventListener("click", () => navigateTo("#accueil"));

  document.getElementById("btn-replay-quiz").addEventListener("click", () => {
    if (currentSession?.quiz) {
      startOrResumeQuiz(currentSession.quiz, true);
    }
  });

  document.getElementById("btn-next-quiz").addEventListener("click", (e) => {
    const nextId = e.currentTarget.dataset.nextQuizId;
    if (nextId) {
      navigateTo(`#quiz/${nextId}`);
    }
  });

  document.getElementById("btn-reset-progress").addEventListener("click", (e) => {
    const btn = e.currentTarget;
    if (!resetConfirmArmed) {
      resetConfirmArmed = true;
      btn.innerHTML = `${icon("warning")} <span>Confirmer la suppression ?</span>`;
      return;
    }
    resetConfirmArmed = false;
    resetAllProgress(appState);
    renderScoresView();
    renderSidebarStats();
  });

  document.getElementById("login-form").addEventListener("submit", (e) => {
    e.preventDefault();
    clearAuthAlerts();
    const identifier = document.getElementById("login-identifier").value;
    const password = document.getElementById("login-password").value;

    if (!identifier.trim() || !password) {
      showFormAlert("login-alert", "error", "Veuillez renseigner votre identifiant et votre mot de passe.");
      return;
    }

    const result = loginLocalAccount(appState, identifier, password);
    if (!result.ok) {
      showFormAlert("login-alert", "error", result.error);
      return;
    }

    e.target.reset();
    renderHeaderAuth();
    navigateTo("#accueil");
  });

  document.getElementById("register-form").addEventListener("submit", (e) => {
    e.preventDefault();
    clearAuthAlerts();
    const pseudo = document.getElementById("register-pseudo").value;
    const email = document.getElementById("register-email").value;
    const password = document.getElementById("register-password").value;
    const role = document.getElementById("register-role").value;

    if (!pseudo.trim() || !email.trim() || password.length < 6) {
      showFormAlert("register-alert", "error", "Veuillez remplir tous les champs (mot de passe de 6 caractères minimum).");
      return;
    }

    const result = registerLocalAccount(appState, { pseudo, email, password, role });
    if (!result.ok) {
      showFormAlert("register-alert", "error", result.error);
      return;
    }

    e.target.reset();
    renderHeaderAuth();
    navigateTo("#accueil");
  });

  document.getElementById("btn-logout").addEventListener("click", () => {
    logoutLocalAccount(appState);
    renderHeaderAuth();
    renderBrigadeSidebar();
  });
}

// =========================================
// INIT
// =========================================
hydrateStaticIcons();
bindEvents();
renderHeaderAuth();
handleRoute();
