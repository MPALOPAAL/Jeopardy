(function () {
  "use strict";

  var STATE_KEY = "joulud-jeopardy-v1";
  var QUESTIONS_KEY = "joulud-jeopardy-questions-v1";
  var BOARD_ADJUST = 100;

  var questions = loadQuestions();
  var state = loadState();
  var renameIndex = null;
  var confirmAction = null;

  var els = {
    startScreen: document.getElementById("start-screen"),
    boardScreen: document.getElementById("board-screen"),
    questionScreen: document.getElementById("question-screen"),
    teamCount: document.getElementById("team-count"),
    teamNameFields: document.getElementById("team-name-fields"),
    btnStart: document.getElementById("btn-start"),
    btnContinue: document.getElementById("btn-continue"),
    board: document.getElementById("board"),
    boardScores: document.getElementById("board-scores"),
    questionScores: document.getElementById("question-scores"),
    clueMeta: document.getElementById("clue-meta"),
    questionEt: document.getElementById("question-et"),
    answerEt: document.getElementById("answer-et"),
    answerBlock: document.getElementById("answer-block"),
    questionFit: document.getElementById("question-fit"),
    btnReveal: document.getElementById("btn-reveal"),
    menuModal: document.getElementById("menu-modal"),
    renameModal: document.getElementById("rename-modal"),
    renameInput: document.getElementById("rename-input"),
    confirmModal: document.getElementById("confirm-modal"),
    editModal: document.getElementById("edit-modal"),
    editForm: document.getElementById("edit-form")
  };

  function clone(value) {
    return JSON.parse(JSON.stringify(value));
  }

  function defaultTeamName(index) {
    return "Tiim " + (index + 1);
  }

  function teamCountLabel(count) {
    return count === 1 ? "1 tiim" : count + " tiimi";
  }

  function emptyState() {
    return {
      started: false,
      view: "start",
      teams: makeTeams(3),
      answered: {},
      current: null,
      revealed: false
    };
  }

  function makeTeams(count, previous) {
    var teams = [];
    var i;
    previous = previous || [];
    for (i = 0; i < count; i += 1) {
      teams.push({
        name: previous[i] && previous[i].name ? previous[i].name : defaultTeamName(i),
        score: previous[i] && typeof previous[i].score === "number" ? previous[i].score : 0
      });
    }
    return teams;
  }

  function loadQuestions() {
    try {
      var raw = localStorage.getItem(QUESTIONS_KEY);
      if (raw) {
        var parsed = JSON.parse(raw);
        if (isValidQuestionBank(parsed)) {
          return parsed;
        }
      }
    } catch (err) {
      /* ignore corrupt overrides */
    }
    return clone(window.DEFAULT_QUESTIONS);
  }

  function isValidQuestionBank(bank) {
    return Boolean(
      bank &&
        bank.categories &&
        bank.categories.length === 5 &&
        bank.categories.every(function (category) {
          return (
            category &&
            typeof category.name === "string" &&
            category.name &&
            category.clues &&
            category.clues.length === 5 &&
            category.clues.every(function (clue) {
              return (
                clue &&
                typeof clue.value === "number" &&
                typeof clue.question === "string" &&
                typeof clue.answer === "string"
              );
            })
          );
        })
    );
  }

  function loadState() {
    try {
      var raw = localStorage.getItem(STATE_KEY);
      if (raw) {
        var parsed = JSON.parse(raw);
        if (parsed && Array.isArray(parsed.teams) && parsed.teams.length >= 1 && parsed.teams.length <= 10) {
          parsed.answered = parsed.answered || {};
          parsed.view = parsed.view || (parsed.started ? "board" : "start");
          return parsed;
        }
      }
    } catch (err) {
      /* ignore corrupt state */
    }
    return emptyState();
  }

  function saveState() {
    localStorage.setItem(STATE_KEY, JSON.stringify(state));
  }

  function saveQuestions() {
    localStorage.setItem(QUESTIONS_KEY, JSON.stringify(questions));
  }

  function tileKey(cat, row) {
    return cat + "-" + row;
  }

  function currentClue() {
    if (!state.current) {
      return null;
    }
    return questions.categories[state.current.cat].clues[state.current.row];
  }

  function currentValue() {
    var clue = currentClue();
    return clue ? clue.value : BOARD_ADJUST;
  }

  function escapeHtml(text) {
    return String(text)
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;");
  }

  function showScreen(name) {
    els.startScreen.classList.toggle("hidden", name !== "start");
    els.boardScreen.classList.toggle("hidden", name !== "board");
    els.questionScreen.classList.toggle("hidden", name !== "question");
    state.view = name;
    saveState();
  }

  function fillTeamCountSelect() {
    var html = "";
    var i;
    for (i = 1; i <= 10; i += 1) {
      html +=
        '<option value="' +
        i +
        '"' +
        (i === state.teams.length ? " selected" : "") +
        ">" +
        teamCountLabel(i) +
        "</option>";
    }
    els.teamCount.innerHTML = html;
  }

  function renderTeamNameFields() {
    var count = Number(els.teamCount.value) || 3;
    var html = "";
    var i;
    var existing = state.teams;
    for (i = 0; i < count; i += 1) {
      html +=
        '<label class="field"><span class="field-label">Tiim ' +
        (i + 1) +
        '</span><input type="text" maxlength="24" data-team-index="' +
        i +
        '" value="' +
        escapeHtml((existing[i] && existing[i].name) || defaultTeamName(i)) +
        '" /></label>';
    }
    els.teamNameFields.innerHTML = html;
  }

  function collectStartTeamNames() {
    var inputs = els.teamNameFields.querySelectorAll("input");
    var names = [];
    inputs.forEach(function (input, index) {
      var value = input.value.trim();
      names.push(value || defaultTeamName(index));
    });
    return names;
  }

  function renderStart() {
    fillTeamCountSelect();
    renderTeamNameFields();
    els.btnContinue.classList.toggle("hidden", !state.started);
    showScreen("start");
  }

  function renderBoard() {
    var html = "";
    var cat;
    var row;
    questions.categories.forEach(function (category) {
      html +=
        '<div class="category" role="columnheader"><div class="category-name">' +
        escapeHtml(category.name) +
        "</div></div>";
    });
    for (row = 0; row < 5; row += 1) {
      for (cat = 0; cat < 5; cat += 1) {
        var clue = questions.categories[cat].clues[row];
        var answered = Boolean(state.answered[tileKey(cat, row)]);
        html +=
          '<button type="button" class="tile' +
          (answered ? " answered" : "") +
          '" data-cat="' +
          cat +
          '" data-row="' +
          row +
          '" aria-label="' +
          escapeHtml(questions.categories[cat].name + ", " + clue.value) +
          '">' +
          clue.value +
          "</button>";
      }
    }
    els.board.innerHTML = html;
    renderScores(els.boardScores, BOARD_ADJUST);
    showScreen("board");
  }

  function renderScores(container, amount) {
    container.dataset.teams = String(state.teams.length);
    container.innerHTML = state.teams
      .map(function (team, index) {
        return (
          '<article class="scorecard">' +
          '<button type="button" class="team-name" data-rename="' +
          index +
          '" title="Muuda nime">' +
          escapeHtml(team.name) +
          "</button>" +
          '<div class="score-value">' +
          team.score +
          "</div>" +
          '<div class="score-actions">' +
          '<button type="button" class="score-btn plus" data-score="' +
          index +
          '" data-delta="' +
          amount +
          '" aria-label="Lisa punkte">+</button>' +
          '<button type="button" class="score-btn minus" data-score="' +
          index +
          '" data-delta="' +
          -amount +
          '" aria-label="Lahuta punkte">−</button>' +
          "</div></article>"
        );
      })
      .join("");
  }

  function renderQuestion() {
    var clue = currentClue();
    var category;
    if (!clue || !state.current) {
      renderBoard();
      return;
    }
    category = questions.categories[state.current.cat];
    els.clueMeta.textContent = category.name + " · " + clue.value;
    els.questionEt.textContent = clue.question;
    els.answerEt.textContent = clue.answer;
    els.answerBlock.classList.toggle("hidden", !state.revealed);
    els.questionScreen.classList.toggle("is-revealed", Boolean(state.revealed));
    els.btnReveal.innerHTML = state.revealed
      ? "Peida vastus <kbd>Tühik</kbd>"
      : "Näita õiget vastust <kbd>Tühik</kbd>";
    renderScores(els.questionScores, clue.value);
    showScreen("question");
    fitQuestionText();
  }

  function fitQuestionText() {
    var body = document.querySelector(".question-body");
    var fit = els.questionFit;
    var size;
    var minSize;
    if (!body || !fit) {
      return;
    }
    fit.style.fontSize = "";
    body.classList.remove("is-overflowing");
    body.scrollTop = 0;
    size = parseFloat(window.getComputedStyle(fit).fontSize) || 24;
    minSize = Math.max(13, size * 0.48);
    while (fit.scrollHeight > body.clientHeight && size > minSize) {
      size -= 1;
      fit.style.fontSize = size + "px";
    }
    if (fit.scrollHeight > body.clientHeight + 1) {
      body.classList.add("is-overflowing");
    }
  }

  function startGame(fromContinue) {
    if (!fromContinue) {
      var count = Number(els.teamCount.value) || 3;
      var names = collectStartTeamNames();
      state.teams = names.map(function (name) {
        return { name: name, score: 0 };
      });
      if (state.teams.length !== count) {
        state.teams = makeTeams(count);
      }
      state.answered = {};
      state.current = null;
      state.revealed = false;
    }
    state.started = true;
    saveState();
    if (fromContinue && state.current) {
      renderQuestion();
    } else {
      renderBoard();
    }
  }

  function openClue(cat, row) {
    state.current = { cat: cat, row: row };
    state.revealed = false;
    saveState();
    renderQuestion();
  }

  function closeClue() {
    if (state.current) {
      state.answered[tileKey(state.current.cat, state.current.row)] = true;
    }
    state.current = null;
    state.revealed = false;
    saveState();
    renderBoard();
  }

  function toggleReveal() {
    if (state.view !== "question") {
      return;
    }
    state.revealed = !state.revealed;
    saveState();
    renderQuestion();
  }

  function adjustScore(index, delta) {
    if (!state.teams[index]) {
      return;
    }
    state.teams[index].score += delta;
    saveState();
    if (state.view === "question") {
      renderScores(els.questionScores, currentValue());
    } else {
      renderScores(els.boardScores, BOARD_ADJUST);
    }
  }

  function toggleFullscreen() {
    if (!document.fullscreenElement) {
      var root = document.documentElement;
      if (root.requestFullscreen) {
        root.requestFullscreen().catch(function () {});
      }
    } else if (document.exitFullscreen) {
      document.exitFullscreen().catch(function () {});
    }
  }

  function openModal(modal) {
    modal.classList.remove("hidden");
  }

  function closeModal(modal) {
    modal.classList.add("hidden");
  }

  function anyModalOpen() {
    return [els.menuModal, els.renameModal, els.confirmModal, els.editModal].some(function (modal) {
      return !modal.classList.contains("hidden");
    });
  }

  function askReset() {
    confirmAction = resetGame;
    document.getElementById("confirm-title").textContent = "Alustada uuesti?";
    document.getElementById("confirm-message").textContent =
      "See kustutab punktid, tiimide nimed ja vastatud ruudud. Küsimuste muudatused jäävad alles.";
    openModal(els.confirmModal);
  }

  function resetGame() {
    var keptCount = state.teams.length || 3;
    state = emptyState();
    state.teams = makeTeams(keptCount);
    saveState();
    closeModal(els.confirmModal);
    closeModal(els.menuModal);
    renderStart();
  }

  function openRename(index) {
    renameIndex = index;
    els.renameInput.value = state.teams[index].name;
    openModal(els.renameModal);
    els.renameInput.focus();
    els.renameInput.select();
  }

  function saveRename() {
    if (renameIndex === null) {
      return;
    }
    var value = els.renameInput.value.trim();
    state.teams[renameIndex].name = value || defaultTeamName(renameIndex);
    saveState();
    closeModal(els.renameModal);
    renameIndex = null;
    if (state.view === "question") {
      renderScores(els.questionScores, currentValue());
    } else if (state.view === "board") {
      renderScores(els.boardScores, BOARD_ADJUST);
    }
  }

  function renderEditForm() {
    els.editForm.innerHTML = questions.categories
      .map(function (category, catIndex) {
        var clues = category.clues
          .map(function (clue, rowIndex) {
            return (
              '<div class="edit-clue">' +
              "<h4>" +
              clue.value +
              "</h4>" +
              field("Küsimus", "q-" + catIndex + "-" + rowIndex, clue.question, true) +
              field("Vastus", "a-" + catIndex + "-" + rowIndex, clue.answer, false) +
              "</div>"
            );
          })
          .join("");
        return (
          '<section class="edit-category">' +
          "<h3>Kategooria " +
          (catIndex + 1) +
          "</h3>" +
          field("Kategooria nimi", "c-" + catIndex, category.name, false) +
          clues +
          "</section>"
        );
      })
      .join("");
  }

  function field(label, id, value, multiline) {
    var control = multiline
      ? '<textarea id="' + id + '">' + escapeHtml(value) + "</textarea>"
      : '<input type="text" id="' + id + '" value="' + escapeHtml(value) + '" />';
    return '<label class="field"><span class="field-label">' + label + "</span>" + control + "</label>";
  }

  function readEditForm() {
    var next = clone(questions);
    next.categories.forEach(function (category, catIndex) {
      category.name = document.getElementById("c-" + catIndex).value.trim();
      category.clues.forEach(function (clue, rowIndex) {
        clue.question = document.getElementById("q-" + catIndex + "-" + rowIndex).value.trim();
        clue.answer = document.getElementById("a-" + catIndex + "-" + rowIndex).value.trim();
      });
    });
    return next;
  }

  function downloadFile(filename, text, type) {
    var blob = new Blob([text], { type: type });
    var url = URL.createObjectURL(blob);
    var link = document.createElement("a");
    link.href = url;
    link.download = filename;
    document.body.appendChild(link);
    link.click();
    link.remove();
    URL.revokeObjectURL(url);
  }

  function exportQuestionsJs() {
    var payload = "window.DEFAULT_QUESTIONS = " + JSON.stringify(questions, null, 2) + ";\n";
    downloadFile("questions-joulud.js", payload, "text/javascript");
  }

  function exportQuestionsJson() {
    downloadFile("questions-joulud.json", JSON.stringify(questions, null, 2) + "\n", "application/json");
  }

  function bindEvents() {
    els.teamCount.addEventListener("change", function () {
      var count = Number(els.teamCount.value) || 3;
      var names = collectStartTeamNames();
      state.teams = makeTeams(
        count,
        names.map(function (name, index) {
          return { name: name, score: (state.teams[index] && state.teams[index].score) || 0 };
        })
      );
      renderTeamNameFields();
    });

    els.btnStart.addEventListener("click", function () {
      startGame(false);
    });
    els.btnContinue.addEventListener("click", function () {
      startGame(true);
    });

    document.getElementById("btn-edit-start").addEventListener("click", openEditor);
    document.getElementById("btn-fullscreen-start").addEventListener("click", toggleFullscreen);
    document.getElementById("btn-reset-start").addEventListener("click", askReset);
    document.getElementById("btn-fullscreen-board").addEventListener("click", toggleFullscreen);
    document.getElementById("btn-reset-board").addEventListener("click", askReset);
    document.getElementById("btn-menu").addEventListener("click", function () {
      openModal(els.menuModal);
    });
    document.getElementById("btn-close-menu").addEventListener("click", function () {
      closeModal(els.menuModal);
    });
    document.getElementById("btn-edit-menu").addEventListener("click", function () {
      closeModal(els.menuModal);
      openEditor();
    });
    document.getElementById("btn-fullscreen-menu").addEventListener("click", toggleFullscreen);
    document.getElementById("btn-home-menu").addEventListener("click", function () {
      closeModal(els.menuModal);
      renderStart();
    });
    document.getElementById("btn-reset-menu").addEventListener("click", function () {
      closeModal(els.menuModal);
      askReset();
    });

    document.getElementById("btn-continue-clue").addEventListener("click", closeClue);
    els.btnReveal.addEventListener("click", toggleReveal);

    els.board.addEventListener("click", function (event) {
      var tile = event.target.closest(".tile");
      if (!tile) {
        return;
      }
      openClue(Number(tile.dataset.cat), Number(tile.dataset.row));
    });

    function onScoreDockClick(event) {
      var rename = event.target.closest("[data-rename]");
      var scoreBtn = event.target.closest("[data-score]");
      if (rename) {
        openRename(Number(rename.dataset.rename));
        return;
      }
      if (scoreBtn) {
        adjustScore(Number(scoreBtn.dataset.score), Number(scoreBtn.dataset.delta));
      }
    }

    els.boardScores.addEventListener("click", onScoreDockClick);
    els.questionScores.addEventListener("click", onScoreDockClick);

    document.getElementById("btn-rename-cancel").addEventListener("click", function () {
      closeModal(els.renameModal);
    });
    document.getElementById("btn-rename-save").addEventListener("click", saveRename);
    els.renameInput.addEventListener("keydown", function (event) {
      if (event.key === "Enter") {
        event.preventDefault();
        saveRename();
      }
    });

    document.getElementById("btn-confirm-cancel").addEventListener("click", function () {
      closeModal(els.confirmModal);
      confirmAction = null;
    });
    document.getElementById("btn-confirm-ok").addEventListener("click", function () {
      if (confirmAction) {
        confirmAction();
      }
      confirmAction = null;
    });

    document.getElementById("btn-edit-close").addEventListener("click", function () {
      closeModal(els.editModal);
    });
    document.getElementById("btn-edit-save").addEventListener("click", function () {
      questions = readEditForm();
      saveQuestions();
      closeModal(els.editModal);
      if (state.view === "board") {
        renderBoard();
      } else if (state.view === "question") {
        renderQuestion();
      }
    });
    document.getElementById("btn-export-js").addEventListener("click", function () {
      questions = readEditForm();
      exportQuestionsJs();
    });
    document.getElementById("btn-export-json").addEventListener("click", function () {
      questions = readEditForm();
      exportQuestionsJson();
    });
    document.getElementById("btn-edit-reset").addEventListener("click", function () {
      confirmAction = function () {
        questions = clone(window.DEFAULT_QUESTIONS);
        localStorage.removeItem(QUESTIONS_KEY);
        closeModal(els.confirmModal);
        renderEditForm();
        if (state.view === "board") {
          renderBoard();
        }
      };
      document.getElementById("confirm-title").textContent = "Taastada algküsimused?";
      document.getElementById("confirm-message").textContent =
        "See taastab selles brauseris faili questions-joulud.js algse sisu.";
      openModal(els.confirmModal);
    });

    document.addEventListener("keydown", function (event) {
      var tag = (event.target && event.target.tagName) || "";
      var typing = tag === "INPUT" || tag === "TEXTAREA" || tag === "SELECT";

      if (event.key === "Escape") {
        if (!els.editModal.classList.contains("hidden")) {
          closeModal(els.editModal);
          return;
        }
        if (!els.renameModal.classList.contains("hidden")) {
          closeModal(els.renameModal);
          return;
        }
        if (!els.confirmModal.classList.contains("hidden")) {
          closeModal(els.confirmModal);
          return;
        }
        if (!els.menuModal.classList.contains("hidden")) {
          closeModal(els.menuModal);
          return;
        }
        if (state.view === "question") {
          closeClue();
        }
        return;
      }

      if (typing || anyModalOpen()) {
        return;
      }

      if (event.key === " " || event.code === "Space") {
        if (state.view === "question") {
          event.preventDefault();
          toggleReveal();
        }
      }

      if (event.key === "f" || event.key === "F") {
        event.preventDefault();
        toggleFullscreen();
      }
    });

    window.addEventListener("resize", function () {
      if (state.view === "question") {
        fitQuestionText();
      }
    });
  }

  function openEditor() {
    renderEditForm();
    openModal(els.editModal);
  }

  function boot() {
    if (!window.DEFAULT_QUESTIONS || !isValidQuestionBank(window.DEFAULT_QUESTIONS)) {
      document.body.innerHTML =
        "<p style='padding:2rem;font-size:1.4rem'>questions-joulud.js ei laadinud.</p>";
      return;
    }
    bindEvents();
    if (state.started && state.view === "question" && state.current) {
      renderQuestion();
    } else if (state.started && state.view === "board") {
      renderBoard();
    } else if (state.started) {
      renderBoard();
    } else {
      renderStart();
    }
  }

  boot();
})();
