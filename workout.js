document.addEventListener("DOMContentLoaded", () => {
  const splitSelect = document.getElementById("splitSelect");
  const workoutDisplay = document.getElementById("workoutDisplay");

  // Populate dropdown from workoutConstants.js
  Object.keys(workoutPlans).forEach((splitName) => {
    const option = document.createElement("option");
    option.value = splitName;
    option.textContent = splitName;
    splitSelect.appendChild(option);
  });

  function renderWorkout() {
    workoutDisplay.innerHTML = "";

    const selectedSplit = splitSelect.value;
    const today = new Date().toLocaleDateString("en-US", { weekday: "long" });
    const todaysWorkout = workoutPlans[selectedSplit][today];

    if (!todaysWorkout || todaysWorkout === "Rest") {
      workoutDisplay.innerHTML = `<h2>${today}: Rest Day 🛌</h2>`;
      return;
    }

    workoutDisplay.innerHTML = `<h2>${today}</h2>`;

    todaysWorkout.forEach(({ exercise, videoDemo, sets, reps }) => {
      const exDiv = document.createElement("div");
      exDiv.classList.add("exercise");

      exDiv.innerHTML = `
        <h3>${exercise} (${sets}×${reps})</h3>
        <iframe width="560" height="315"
          src="${videoDemo}"
          title="${exercise} demonstration"
          frameborder="0"
          allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
          referrerpolicy="strict-origin-when-cross-origin"
          allowfullscreen>
        </iframe>
      `;

      workoutDisplay.appendChild(exDiv);
    });
  }

  // Listen for dropdown change
  splitSelect.addEventListener("change", renderWorkout);

  // Load default on page load
  splitSelect.value = Object.keys(workoutPlans)[0];
  renderWorkout();
});
