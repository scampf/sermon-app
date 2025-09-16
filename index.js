// index.js - main logic for Sermon Organizer app

document.addEventListener("DOMContentLoaded", () => {
  const sermonList = document.getElementById("sermon-list");
  const addSermonBtn = document.getElementById("add-sermon");
  const sermonTitleInput = document.getElementById("sermon-title");
  const focusModeBtn = document.getElementById("focus-mode");
  const focusContainer = document.getElementById("focus-container");
  const focusText = document.getElementById("focus-text");
  const timerDisplay = document.getElementById("timer");

  let sermons = JSON.parse(localStorage.getItem("sermons")) || [];
  let focusIndex = 0;
  let timer;

  // Save sermons to localStorage
  function saveSermons() {
    localStorage.setItem("sermons", JSON.stringify(sermons));
  }

  // Render sermons list
  function renderSermons() {
    sermonList.innerHTML = "";
    sermons.forEach((sermon, index) => {
      const li = document.createElement("li");
      li.textContent = sermon;
      li.classList.add("sermon-item");

      // Edit button
      const editBtn = document.createElement("button");
      editBtn.textContent = "Edit";
      editBtn.onclick = () => {
        const newTitle = prompt("Edit sermon title:", sermon);
        if (newTitle) {
          sermons[index] = newTitle;
          saveSermons();
          renderSermons();
        }
      };

      // Delete button
      const deleteBtn = document.createElement("button");
      deleteBtn.textContent = "Delete";
      deleteBtn.onclick = () => {
        sermons.splice(index, 1);
        saveSermons();
        renderSermons();
      };

      li.appendChild(editBtn);
      li.appendChild(deleteBtn);
      sermonList.appendChild(li);
    });
  }

  // Add a new sermon
  addSermonBtn.addEventListener("click", () => {
    const title = sermonTitleInput.value.trim();
    if (title) {
      sermons.push(title);
      sermonTitleInput.value = "";
      saveSermons();
      renderSermons();
    }
  });

  // Start Focus Mode
  focusModeBtn.addEventListener("click", () => {
    if (sermons.length === 0) {
      alert("No sermons available. Please add one first.");
      return;
    }

    focusIndex = 0;
    focusText.textContent = sermons[focusIndex];
    focusContainer.style.display = "block";
    startTimer();
  });

  // Timer logic (10 min per sermon section)
  function startTimer() {
    let seconds = 600;
    timerDisplay.textContent = formatTime(seconds);

    clearInterval(timer);
    timer = setInterval(() => {
      seconds--;
      timerDisplay.textContent = formatTime(seconds);

      if (seconds <= 0) {
        clearInterval(timer);
        nextSermon();
      }
    }, 1000);
  }

  // Move to next sermon
  function nextSermon() {
    focusIndex++;
    if (focusIndex < sermons.length) {
      focusText.textContent = sermons[focusIndex];
      startTimer();
    } else {
      alert("All sermons finished!");
      focusContainer.style.display = "none";
    }
  }

  // Format seconds as mm:ss
  function formatTime(sec) {
    const m = Math.floor(sec / 60).toString().padStart(2, "0");
    const s = (sec % 60).toString().padStart(2, "0");
    return `${m}:${s}`;
  }

  // Load sermons on startup
  renderSermons();
});
