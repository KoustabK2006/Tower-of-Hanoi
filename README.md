# 🗼 Tower of Hanoi

**A Tower of Hanoi puzzle with a twist: six wooden disks start scattered across three towers, and you must stack them all on any one of them.**

---

## ✨ Features

- 🎲 **Random start**: disks are dealt randomly across the three towers, always in a legal order
- 🏁 **Any tower wins**: build the full stack wherever your strategy takes you
- 🖱️ **Two ways to move**: click or tap to lift and place, or drag and drop
- ⌨️ **Keyboard controls**: play, undo and reset without a mouse
- ↩️ **Unlimited undo**: step back through your moves with `Z`
- 💡 **Visual hints**: valid targets glow green and illegal moves shake the tower
- 📊 **Results screen**: shows the winning tower, move count and time taken
- 🪵 **Wooden look with glass UI**: turned-wood disks, a walnut base and frosted panels
- 📱 **Responsive layout**: adapts to desktops, tablets and phones
- 🪷 **Animated Lotus logo**: blooms on its own and reveals social links when clicked

---

## 🎯 How to Play

The six disks are numbered by size here, from **1** (smallest) to **6** (largest).

### Objective

Move all six disks onto **a single tower**, with the largest at the bottom and the smallest on top.

### 📏 Rules

| Rule | Description |
|------|-------------|
| ☝️ One at a time | Only one disk can be moved in each turn |
| 🔝 Top disk only | You can lift only the top disk of a tower |
| 🚫 No big on small | A disk can go on an empty tower or on a larger disk |
| 🏁 Goal | All six disks stacked on any one tower |

The timer starts with your first move and stops when the puzzle is solved.

---

## 🚀 Getting Started

1. **Clone the repository**
   ```bash
   git clone https://github.com/KoustabK2006/Tower-of-Hanoi.git
   ```
2. **Open the project folder**
   ```bash
   cd Tower-of-Hanoi
   ```
3. **Run the game**: open `index.html` in any modern browser, or use the VS Code *Live Server* extension.

No installation or build step is needed. An internet connection is required to load the icons and fonts.

---

## 🧩 Usage

### 🖱️ Mouse and Touch

| Action | Result |
|--------|--------|
| Click or tap a tower | Lifts its top disk |
| Click or tap another tower | Places the lifted disk there |
| Click or tap the same tower | Puts the disk back |
| Drag a top disk onto a tower | Moves it directly |
| 🔄 button (top right) | Deals a new puzzle |
| **Play Again** | Starts a new round after winning |

### ⌨️ Keyboard

| Key | Action |
|-----|--------|
| `1` `2` `3` | Lift from or place on that tower |
| `Tab` then `Enter` / `Space` | Select a tower and act on it |
| `Esc` | Cancel the current selection |
| `Z` | Undo the last move |
| `R` | Reset with a new puzzle |

---

## 🧠 How It Works

- **State**: each tower is an array used as a stack, stored bottom to top (`towers = [[], [], []]`).
- **Dealing**: `dealRandomAscending()` places disks from largest to smallest on random towers, so every starting stack is legal. It deals again if the puzzle starts already solved.
- **Move check**: `canPlace()` allows a move only onto an empty tower or a larger disk.
- **Rendering**: `render()` rebuilds the towers from the state after each change.
- **Undo**: every move is saved in a `history` array, and `undoMove()` reverses the latest one.
- **Win check**: `checkWin()` looks for a tower holding all disks in the correct order.
- **Drag and drop**: built with Pointer Events, so the same code handles mouse and touch.

---

## 🎨 Customization

| What | Where | Example |
|------|-------|---------|
| Number of disks (3 to 6) | `DISK_COUNT` in `main.js` | `const DISK_COUNT = 4;` |
| Disk widths and colours | `.disk-1` to `.disk-6` in `game-style.css` | `width` and `background-image` |
| Tower stick colour | `.tower-stick` in `game-style.css` | gradient stops |
| Base colour | `.wood-base` in `game-style.css` | gradient stops |
| Glass panel tint | `--glass-bg` in `game-style.css` | `rgba(255, 255, 255, 0.16)` |
| Page background | `body` in `body-style.css` | `assets/background.jpg` |
| Logo size | `transform` on `.logo` in `logo-style.css` | `scale(0.4)` |
| Logo bloom timing | `BLOOM_MS`, `UNBLOOM_MS` in `index.html` | `7500`, `2500` |

---

## 📁 Project Structure

```
Tower-of-Hanoi/
├── assets/
│   ├── screenshots/      # Images used in this README
│   ├── background.jpg
│   └── icon-512x512.png
├── index.html            # Page layout and logo animation script
├── body-style.css        # Page, header and reset button styling
├── game-style.css        # Board, towers, disks and win screen
├── logo-style.css        # Animated Lotus logo
├── main.js               # Game state, moves, controls and win logic
├── LICENSE
└── README.md
```

---

## 🛠️ Built With

- **HTML5**: structure
- **CSS3**: gradients, animations and backdrop blur
- **Vanilla JavaScript**: game logic, no frameworks
- **Font Awesome**: icons
- **Google Fonts**: Kanit, Raleway, Josefin Sans, Varela Round

---

## 📸 Preview

### 🎮 Gameplay

![Gameplay screen with disks spread across three towers](assets/preview.png)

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