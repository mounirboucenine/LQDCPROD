const STORAGE_KEY = "lqdc_state_v1";

function getDefaultState() {
  return {
    user: null,
    accounts: [],
    inProgress: {},
    completed: {},
    history: []
  };
}

export function loadState() {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (!raw) return getDefaultState();
    const parsed = JSON.parse(raw);
    return {
      ...getDefaultState(),
      ...parsed
    };
  } catch {
    return getDefaultState();
  }
}

export function saveState(state) {
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
  } catch {
    // Storage quota or private browsing fallback
  }
}

export function saveQuizProgress(state, quizId, progressData) {
  state.inProgress[quizId] = progressData;
  saveState(state);
}

export function clearQuizProgress(state, quizId) {
  delete state.inProgress[quizId];
  saveState(state);
}

export function recordQuizCompletion(state, quiz, score, total, durationSeconds) {
  delete state.inProgress[quiz.id];

  const prev = state.completed[quiz.id];
  const bestScore = prev ? Math.max(prev.bestScore, score) : score;
  const attempts = prev ? prev.attempts + 1 : 1;

  state.completed[quiz.id] = {
    bestScore,
    lastScore: score,
    total,
    attempts,
    lastPlayedAt: new Date().toISOString()
  };

  state.history.unshift({
    quizId: quiz.id,
    quizTitle: quiz.title,
    categoryId: quiz.categoryId,
    score,
    total,
    durationSeconds,
    playedAt: new Date().toISOString()
  });

  if (state.history.length > 30) {
    state.history = state.history.slice(0, 30);
  }

  saveState(state);
}

export function resetAllProgress(state) {
  state.inProgress = {};
  state.completed = {};
  state.history = [];
  saveState(state);
}

export function registerLocalAccount(state, { pseudo, email, password, role }) {
  const normalizedPseudo = pseudo.trim();
  const normalizedEmail = email.trim().toLowerCase();

  const exists = state.accounts.some(
    (acc) =>
      acc.email.toLowerCase() === normalizedEmail ||
      acc.pseudo.toLowerCase() === normalizedPseudo.toLowerCase()
  );

  if (exists) {
    return { ok: false, error: "Ce pseudo ou cet email est déjà utilisé sur cet appareil." };
  }

  const newAccount = {
    pseudo: normalizedPseudo,
    email: normalizedEmail,
    password,
    role: role === "premium" ? "premium" : "simple",
    createdAt: new Date().toISOString()
  };

  state.accounts.push(newAccount);
  state.user = {
    pseudo: newAccount.pseudo,
    email: newAccount.email,
    role: newAccount.role
  };
  saveState(state);

  return { ok: true, user: state.user };
}

export function loginLocalAccount(state, identifier, password) {
  const id = identifier.trim().toLowerCase();

  // Built-in demo chef account for quick testing
  if ((id === "chefquiz" || id === "chef@lequizduchef.fr") && password === "password") {
    state.user = {
      pseudo: "ChefQuiz",
      email: "chef@lequizduchef.fr",
      role: "premium"
    };
    saveState(state);
    return { ok: true, user: state.user };
  }

  const found = state.accounts.find(
    (acc) =>
      (acc.email.toLowerCase() === id || acc.pseudo.toLowerCase() === id) &&
      acc.password === password
  );

  if (!found) {
    return { ok: false, error: "Identifiant ou mot de passe incorrect. Créez un compte à droite ou utilisez ChefQuiz / password." };
  }

  state.user = {
    pseudo: found.pseudo,
    email: found.email,
    role: found.role
  };
  saveState(state);
  return { ok: true, user: state.user };
}

export function logoutLocalAccount(state) {
  state.user = null;
  saveState(state);
}
