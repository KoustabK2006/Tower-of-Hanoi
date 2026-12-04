# 🧱 Sort the Blocks Puzzle

**A Tower of Hanoi twist: the blocks start in random order across three sticks, and you must sort them into one perfect tower in as few moves and as little time as possible.**

---

## ✨ Features

- 🎲 **Randomized start**: every shuffle scatters 6 blocks across 3 sticks, so no two games are the same
- 🧠 **Tower of Hanoi logic**: lift one block at a time, place it on any stick
- 🔢 **Live stack display**: each stick shows its block order (bottom → top) in real time
- 📊 **Score on completion**: total **moves** and **time** are shown when you solve it
- 🟢 **Win highlight**: the solved stick's display turns green
- 🔄 **One-click reshuffle**: restart with a fresh random layout anytime
- 🪷 **Animated Lotus logo** with social links, built in pure CSS

---

## 🎯 How to Play

1. Press **START** to begin the timer.
2. Press the **⏫ button** under a stick to **lift** its top block.
3. Press the **⏬ button** under any stick to **place** the block there.
4. Repeat until one stick reads **`1 2 3 4 5 6`** (largest at the bottom, smallest on top).

### 📏 Rules

| Rule | Description |
|------|-------------|
| ☝️ One at a time | Lift one block, then place it before lifting another |
| 🚫 No big on small | A larger block must never sit on top of a smaller one |
| 🏁 Goal | Build the stack `1 → 6` (bottom → top) on any stick |

> Block **1** is the widest and block **6** is the narrowest. The display under each stick lists blocks from bottom to top.

---

## 🚀 Getting Started

1. **Clone the repository**
   ```bash
   git clone https://github.com/KoustabK2006/<repo-name>.git
   ```
2. **Open the project folder**
   ```bash
   cd <repo-name>
   ```
3. **Run the game**: open `index.html` in any modern browser (or use the VS Code *Live Server* extension).

No installs, no build step, no dependencies.

---

## 🧩 Usage

| Control | Action |
|---------|--------|
| `START` | Starts the timer and enables the stick buttons |
| ⏫ (under a stick) | Lifts the top block of that stick |
| ⏬ (under a stick) | Places the held block on that stick |
| 🔄 (top right) | Reshuffles blocks and resets the game |

---

## 🧠 How It Works

- The board is a 3 × 6 matrix (`block[stick][position]`), where `0` means empty and `1–6` is the block size.
- `randomSeries()` drops blocks 1–6 onto random sticks.
- `grabUp()` removes the top block of a stick and holds it above that stick.
- `grabDown()` writes the held block onto the chosen stick and increments the move counter.
- `refreshBlock()` and `refreshDisplay()` sync the matrix to the DOM and check whether any stick equals `1 2 3 4 5 6`.

---

## 🎨 Customization

| What | Where | Example |
|------|-------|---------|
| Stick colour | `--lightColor` in `game-style.css` | `#d59b72` |
| Base plate colour | `--darkColor` in `game-style.css` | `#663819` |
| Block widths | `.block1` to `.block6` in `game-style.css` | `width: 16vw` |
| Block colours | `.block1, ... .block6` gradient in `game-style.css` | `#985527 → #a6704e` |
| Page background | `body` in `body-style.css` | `assets/background.jpg` |
| Logo size | `.logo` transform in `logo-style.css` | `scale(0.4)` |

---

## 📁 Project Structure

```
Sort-the-Blocks-Puzzle/
├── assets/
│   ├── background.jpg
│   └── icon-512x512.png
├── index.html        # Page layout and block markup
├── body-style.css    # Page, header and button styling
├── game-style.css    # Sticks, plates and block styling
├── logo-style.css    # Animated Lotus logo
├── main.js           # Game state, shuffle and move logic
├── LICENSE
└── README.md
```

---

## 🛠️ Built With

- **HTML5**: structure
- **CSS3**: layout, gradients, transitions
- **Vanilla JavaScript**: game logic, no frameworks
- **Font Awesome**: icons
- **Google Fonts**: Kanit, Raleway, Josefin Sans, Varela Round

---

## 📄 License

This project is licensed under the [MIT License](LICENSE).

```
Copyright (c) 2024-2026 Koustab Koley
```

---

## 👤 Author

**Koustab Koley**

- GitHub: [@KoustabK2006](https://github.com/KoustabK2006/)
- LinkedIn: [Koustab Koley](https://www.linkedin.com/in/koustab-koley/)

⭐ If you enjoyed the game, consider giving the repo a star!