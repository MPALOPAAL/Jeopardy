# New Year's Eve Jeopardy · Jeopardy de Nochevieja

A bilingual (English + Spanish) Jeopardy-style party game for a living-room TV. It is plain HTML, CSS, and JavaScript — no build step.

## Play locally

Open `index.html` in a browser, or serve the folder:

```bash
python3 -m http.server 8000
```

Then visit `http://localhost:8000`.

## Host on GitHub Pages

1. Push this repository to GitHub (the site files live at the repository root).
2. On GitHub, open **Settings → Pages**.
3. Under **Build and deployment**, set **Source** to **Deploy from a branch**.
4. Choose branch **`main`** and folder **`/ (root)`**, then save.
5. After GitHub publishes the site, open the Pages URL it shows (usually `https://<user>.github.io/<repo>/`).

The game loads `questions.js` with a normal script tag, so it works on GitHub Pages and when opening `index.html` directly from disk.

## How to play

- Choose **1–10 teams** (default 3) and optionally rename them, then **Start / Comenzar**.
- Click a gold point value to open a clue. English and Spanish appear together.
- **Spacebar** reveals or hides the correct response in both languages.
- **Escape** or **Continue** returns to the board and marks the tile as answered.
- Click an answered tile to reopen it.
- Team **+** / **−** add or subtract the clue value on the question screen, or **100** on the board.
- Click a team name to rename it during the game.
- **F** or the Fullscreen button toggles fullscreen.
- **Reset Game** asks for confirmation, then clears scores, names, and answered tiles.

Scores, team names, answered tiles, and in-app question edits are stored in `localStorage`, so a refresh does not wipe the game.

## Edit questions

All 5 categories and 25 clues live in [`questions.js`](questions.js). Each clue looks like this:

```js
{
  value: 100,
  question: {
    en: "English clue",
    es: "Pista en español"
  },
  answer: {
    en: "English answer",
    es: "Respuesta en español"
  }
}
```

Edit that file, save, and refresh the page.

You can also use **Edit Questions / Editar preguntas** in the app to change category names, clues, and answers. Those edits stay in the browser. Use **Export questions.js** if you want a file you can commit in place of the original. **Reset to defaults** restores the original bank in that browser.

If a browser still shows old in-app edits after you change `questions.js`, open **Edit Questions** and choose **Reset to defaults**.

## Jõulu-Jeopardy (Estonian)

A second, Estonian-language Christmas board lives at [`joulud.html`](joulud.html). Open that page, or visit `joulud.html` on the same GitHub Pages site.

- Start-screen switcher links connect the two games.
- Christmas scores and question edits use a separate `localStorage` key, so they do not overwrite the New Year's Eve game.
- Categories, clues, and answers are in [`questions-joulud.js`](questions-joulud.js). Use **Muuda küsimusi** in the app to edit them in the browser.
