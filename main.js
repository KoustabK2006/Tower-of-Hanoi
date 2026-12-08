// Tower of Hanoi - Random Ascending Distribution & Classic Size Rule

(() => {
  const DISK_COUNT = 6;
  const towers = [[], [], []];
  let selectedTower = null;
  let moves = 0;
  let seconds = 0;
  let timerId = null;
  let hasStarted = false;
  let hasWon = false;
  let history = [];
  let lastDropped = null; // { tower, disk }

  // DOM References
  const towerZones = Array.from(document.querySelectorAll(".tower-zone"));
  const stackEls = [0, 1, 2].map((i) => document.getElementById(`stack-${i}`));
  const floatEls = [0, 1, 2].map((i) => document.getElementById(`float-${i}`));
  const resetBtn = document.getElementById("reset-btn");
  const winBanner = document.getElementById("win-banner");
  const winDetails = document.getElementById("win-details");
  const playAgainBtn = document.getElementById("play-again-btn");

  function formatTime(totalSeconds) {
    const mins = Math.floor(totalSeconds / 60);
    const secs = totalSeconds % 60;
    return `${String(mins).padStart(2, "0")}:${String(secs).padStart(2, "0")}`;
  }

  function startTimerIfNeeded() {
    if (hasStarted || hasWon) return;
    hasStarted = true;
    timerId = setInterval(() => {
      seconds++;
    }, 1000);
  }

  function stopTimer() {
    if (timerId !== null) {
      clearInterval(timerId);
      timerId = null;
    }
  }

  function canPlace(disk, targetTower) {
    const stack = towers[targetTower];
    return stack.length === 0 || disk < stack[stack.length - 1];
  }

  function isTowerSorted(stack) {
    if (stack.length !== DISK_COUNT) return false;
    for (let idx = 0; idx < DISK_COUNT; idx++) {
      if (stack[idx] !== DISK_COUNT - idx) {
        return false;
      }
    }
    return true;
  }

  function dealRandomAscending() {
    // Distribute largest (DISK_COUNT) down to smallest (1) randomly across the 3 towers.
    // Because larger disks are placed first, every tower starts in valid ascending order (bottom->top: large->small).
    do {
      towers[0] = [];
      towers[1] = [];
      towers[2] = [];

      for (let size = DISK_COUNT; size >= 1; size--) {
        const randomTower = Math.floor(Math.random() * 3);
        towers[randomTower].push(size);
      }
    } while (
      isTowerSorted(towers[0]) ||
      isTowerSorted(towers[1]) ||
      isTowerSorted(towers[2])
    );
  }

  function createDiskElement(size, isTop = false) {
    const el = document.createElement("div");
    el.className = `disk disk-${size}`;
    if (isTop) el.classList.add("top-disk");
    el.dataset.size = String(size);
    return el;
  }

  function render() {
    for (let i = 0; i < 3; i++) {
      const stackEl = stackEls[i];
      const floatEl = floatEls[i];
      const zoneEl = towerZones[i];

      stackEl.innerHTML = "";
      floatEl.innerHTML = "";
      zoneEl.classList.remove("tower-selected", "tower-valid-target");

      const stack = towers[i];
      const isSelected = selectedTower === i;

      if (isSelected && stack.length > 0) {
        zoneEl.classList.add("tower-selected");
        const liftedSize = stack[stack.length - 1];
        const floatDisk = createDiskElement(liftedSize, true);
        floatDisk.dataset.tower = String(i);
        floatEl.appendChild(floatDisk);

        for (let j = 0; j < stack.length - 1; j++) {
          stackEl.appendChild(createDiskElement(stack[j], false));
        }
      } else {
        if (selectedTower !== null && selectedTower !== i) {
          const movingDisk =
            towers[selectedTower][towers[selectedTower].length - 1];
          if (canPlace(movingDisk, i)) {
            zoneEl.classList.add("tower-valid-target");
          }
        }

        for (let j = 0; j < stack.length; j++) {
          const isTop = j === stack.length - 1;
          const diskEl = createDiskElement(stack[j], isTop);
          if (isTop) {
            diskEl.dataset.tower = String(i);
          }
          if (
            lastDropped &&
            lastDropped.tower === i &&
            lastDropped.disk === stack[j] &&
            isTop
          ) {
            diskEl.classList.add("just-dropped");
          }
          stackEl.appendChild(diskEl);
        }
      }
    }

    lastDropped = null;
  }

  function triggerInvalidTower(towerIndex) {
    const zone = towerZones[towerIndex];
    zone.classList.remove("tower-invalid-target");
    void zone.offsetWidth;
    zone.classList.add("tower-invalid-target");
  }

  function executeMove(fromTower, toTower) {
    if (fromTower === toTower) {
      selectedTower = null;
      render();
      return true;
    }

    const movingDisk = towers[fromTower][towers[fromTower].length - 1];
    if (!canPlace(movingDisk, toTower)) {
      triggerInvalidTower(toTower);
      return false;
    }

    startTimerIfNeeded();
    towers[fromTower].pop();
    towers[toTower].push(movingDisk);
    history.push({ from: fromTower, to: toTower });
    moves++;
    selectedTower = null;
    lastDropped = { tower: toTower, disk: movingDisk };

    render();
    checkWin();
    return true;
  }

  function handleTowerAction(towerIndex) {
    if (hasWon) return;

    if (selectedTower === null) {
      if (towers[towerIndex].length === 0) return;
      selectedTower = towerIndex;
      render();
    } else {
      executeMove(selectedTower, towerIndex);
    }
  }

  function checkWin() {
    const winningTower = towers.findIndex((stack) => isTowerSorted(stack));
    if (winningTower !== -1) {
      hasWon = true;
      stopTimer();
      winDetails.textContent = `Sorted on Tower ${
        winningTower + 1
      } in ${moves} moves • ${formatTime(seconds)}`;
      winBanner.classList.add("visible");
      winBanner.setAttribute("aria-hidden", "false");
      render();
    }
  }

  function undoMove() {
    if (history.length === 0 || hasWon) return;
    selectedTower = null;
    const last = history.pop();
    const disk = towers[last.to].pop();
    towers[last.from].push(disk);
    moves = Math.max(0, moves - 1);
    lastDropped = { tower: last.from, disk };
    render();
  }

  function resetGame() {
    stopTimer();
    dealRandomAscending();

    selectedTower = null;
    moves = 0;
    seconds = 0;
    hasStarted = false;
    hasWon = false;
    history = [];
    lastDropped = null;

    winBanner.classList.remove("visible");
    winBanner.setAttribute("aria-hidden", "true");
    render();
  }

  // Pointer Drag & Drop + Click Handling
  let dragState = null;

  function findTowerAtPoint(clientX, clientY) {
    for (let i = 0; i < towerZones.length; i++) {
      const rect = towerZones[i].getBoundingClientRect();
      if (
        clientX >= rect.left &&
        clientX <= rect.right &&
        clientY >= rect.top - 20 &&
        clientY <= rect.bottom + 45
      ) {
        return i;
      }
    }
    return null;
  }

  document.addEventListener("pointerdown", (e) => {
    if (hasWon || e.button !== 0) return;
    const diskEl = e.target.closest(".disk.top-disk");
    if (!diskEl || diskEl.dataset.tower === undefined) return;

    const fromTower = Number(diskEl.dataset.tower);
    const rect = diskEl.getBoundingClientRect();

    dragState = {
      fromTower,
      sourceEl: diskEl,
      startX: e.clientX,
      startY: e.clientY,
      offsetX: e.clientX - rect.left,
      offsetY: e.clientY - rect.top,
      width: rect.width,
      height: rect.height,
      active: false,
      clone: null,
    };
  });

  document.addEventListener("pointermove", (e) => {
    if (!dragState) return;

    const dx = e.clientX - dragState.startX;
    const dy = e.clientY - dragState.startY;

    if (!dragState.active && Math.hypot(dx, dy) > 6) {
      dragState.active = true;
      selectedTower = null;
      const clone = dragState.sourceEl.cloneNode(true);
      clone.classList.add("dragging");
      clone.style.width = `${dragState.width}px`;
      clone.style.height = `${dragState.height}px`;
      document.body.appendChild(clone);
      dragState.clone = clone;
      dragState.sourceEl.classList.add("drag-ghost");
    }

    if (dragState.active && dragState.clone) {
      dragState.clone.style.left = `${e.clientX - dragState.offsetX}px`;
      dragState.clone.style.top = `${e.clientY - dragState.offsetY}px`;

      const hoverTower = findTowerAtPoint(e.clientX, e.clientY);
      const movingDisk =
        towers[dragState.fromTower][towers[dragState.fromTower].length - 1];

      towerZones.forEach((zone, idx) => {
        zone.classList.toggle(
          "tower-valid-target",
          hoverTower === idx &&
            idx !== dragState.fromTower &&
            canPlace(movingDisk, idx)
        );
      });
    }
  });

  document.addEventListener("pointerup", (e) => {
    if (!dragState) return;

    const state = dragState;
    dragState = null;

    if (state.active) {
      state.clone?.remove();
      state.sourceEl.classList.remove("drag-ghost");
      towerZones.forEach((z) => z.classList.remove("tower-valid-target"));

      const targetTower = findTowerAtPoint(e.clientX, e.clientY);
      if (targetTower !== null) {
        executeMove(state.fromTower, targetTower);
      } else {
        render();
      }

      const suppressClick = (clickEvent) => {
        clickEvent.stopPropagation();
      };
      document.addEventListener("click", suppressClick, {
        capture: true,
        once: true,
      });
      setTimeout(
        () =>
          document.removeEventListener("click", suppressClick, {
            capture: true,
          }),
        50
      );
    }
  });

  // Click / Keyboard on Towers
  towerZones.forEach((zone) => {
    zone.addEventListener("click", () => {
      handleTowerAction(Number(zone.dataset.tower));
    });

    zone.addEventListener("keydown", (e) => {
      if (e.key === "Enter" || e.key === " ") {
        e.preventDefault();
        handleTowerAction(Number(zone.dataset.tower));
      }
    });
  });

  // Global Keyboard Shortcuts
  document.addEventListener("keydown", (e) => {
    if (e.key === "1" || e.key === "2" || e.key === "3") {
      handleTowerAction(Number(e.key) - 1);
    } else if (e.key === "Escape" && selectedTower !== null) {
      selectedTower = null;
      render();
    } else if (e.key.toLowerCase() === "z") {
      undoMove();
    } else if (e.key.toLowerCase() === "r") {
      resetGame();
    }
  });

  resetBtn.addEventListener("click", resetGame);
  playAgainBtn.addEventListener("click", resetGame);

  // Initialize
  resetGame();
})();
