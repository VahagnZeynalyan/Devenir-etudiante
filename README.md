# Grade calculator

A small web app for UFAR students. All marks are out of 20 and the pass mark is 10.

It has three tools:

1. **Simple average**: every mark counts the same.
2. **Weighted average**: each subject has a coefficient. A subject with coefficient 4 counts twice as much as one with coefficient 2.
3. **What do I need in the final?**: enter your current average and the coefficients, and the app finds the mark you need in the final exam.

The app is available in **English, French, Russian and Armenian**.

## How to run it

No installation is needed.

- **On your computer:** download the repository (green **Code** button, then **Download ZIP**), unzip it and open `index.html` in a browser.
- **Online:** the app can be published with GitHub Pages (Settings, then Pages, then choose the `main` branch and the `/ (root)` folder).

## Files

| File | What it does |
|---|---|
| `index.html` | The page structure: header, the three tools and the About section |
| `style.css` | All the design: colours, layout, the 0 to 20 scale bar |
| `i18n.js` | Translations in 4 languages and language switching |
| `utils.js` | Shared helpers: reading numbers, formatting, drawing the result box |
| `average.js` | Tool 1, simple average |
| `weighted.js` | Tool 2, weighted average |
| `final.js` | Tool 3, the mark needed in the final |
| `app.js` | Connects the language buttons and starts the app |

## The formula for the final exam

```
needed = (target × (done + final) − current × done) ÷ final
```

- `current`: your average so far
- `done`: total coefficients of the work already marked
- `final`: coefficient of the final exam
- `target`: the average you want (10 by default)

Example: current average 8, done = 2, final = 2, target 10.
needed = (10 × 4 − 8 × 2) ÷ 2 = (40 − 16) ÷ 2 = **12/20**.

## Team

| Member | Part |
|---|---|
| Vahagn Zeynalyan | Project setup, README, faster page loading |
| Mari Barsegyan | Bug fixes in number reading and the final-exam tool |
| Maria Aghajanyan | Design: dark mode, print style, colours |
| Narine Manukyan | Keyboard use and highlighting wrong inputs |
| Arina Bunatyan | Saving your marks in the browser |

## Privacy

Everything runs in your browser. Nothing is sent to any server.
