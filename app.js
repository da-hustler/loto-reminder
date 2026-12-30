"use strict";

/* ---------- 1. The starting steps ---------- */
/* Learning summaries only. A site's official procedure always comes first. */

const ORIGINAL_STEPS = [
  {
    title: "Prepare",
    text: "Find the official procedure for this exact machine. Learn every type of energy it uses, the hazards, and how each one is controlled. Gather the locks, tags, and other devices the procedure calls for. Affected people are told before the lockout begins."
  },
  {
    title: "Shut down",
    text: "The machine is turned off using its normal stopping procedure. Turning it off is not the same as locking it out."
  },
  {
    title: "Isolate",
    text: "Every energy source is cut off at its isolating device, such as a disconnect switch or a valve. Push buttons and selector switches are not isolating devices."
  },
  {
    title: "Lock and tag",
    text: "Only authorized employees apply locks and tags. They follow the machine-specific procedure, which says which devices to use, where they go, and who applies them. Locks hold each isolating device in the safe or off position."
  },
  {
    title: "Release stored energy",
    text: "Energy can remain after shutdown. Think of pressure, springs, raised parts, capacitors, and heat. Hazardous stored energy must be relieved, disconnected, restrained, or otherwise made safe, as the official procedure says. If it can build back up, checking continues."
  },
  {
    title: "Verify isolation",
    text: "Before any work starts, an authorized employee verifies that the machine is isolated and that hazardous stored energy is controlled, using the method in the official procedure."
  }
];

/* ---------- 2. Saving on this device ---------- */

const STORAGE_KEY = "loto-reminder-v2";
const REMINDER_CHOICES = [1, 5, 10, 15, 30, 60]; // minutes, same as index.html

function newState() {
  return {
    current: 0,
    steps: ORIGINAL_STEPS.map((step) => ({ ...step, done: false })),
    reminderOn: false,
    reminderMinutes: 15,
    vibrateOn: false
  };
}

// Read saved data. Anything missing or damaged falls back to the default.
function loadState() {
  const state = newState();
  let saved = null;
  try {
    saved = JSON.parse(localStorage.getItem(STORAGE_KEY));
  } catch (error) {
    return state;
  }
  if (!saved || typeof saved !== "object") return state;

  state.steps.forEach((step, index) => {
    const old = Array.isArray(saved.steps) ? saved.steps[index] : null;
    if (!old) return;
    if (typeof old.title === "string" && old.title.trim()) step.title = old.title;
    if (typeof old.text === "string" && old.text.trim()) step.text = old.text;
    step.done = old.done === true;
  });
  if (Number.isInteger(saved.current) && state.steps[saved.current]) state.current = saved.current;
  if (REMINDER_CHOICES.includes(saved.reminderMinutes)) state.reminderMinutes = saved.reminderMinutes;
  state.reminderOn = saved.reminderOn === true;
  state.vibrateOn = saved.vibrateOn === true;
  return state;
}

// Save wording only for steps the person has edited. Everyone else then gets
// any later corrections to the original wording.
function dataToSave() {
  const steps = state.steps.map((step, index) => {
    const original = ORIGINAL_STEPS[index];
    const edited = step.title !== original.title || step.text !== original.text;
    return edited ? step : { done: step.done };
  });
  return { ...state, steps };
}

function saveState() {
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(dataToSave()));
    get("storage-message").hidden = true;
  } catch (error) {
    get("storage-message").hidden = false;
  }
}

function get(id) {
  return document.getElementById(id);
}

const state = loadState();

/* ---------- 3. Showing the current step ---------- */

// Make one numbered button for each step.
state.steps.forEach((step, index) => {
  const item = document.createElement("li");
  const button = document.createElement("button");
  button.type = "button";
  button.addEventListener("click", () => goToStep(index));
  item.append(button);
  get("step-list").append(item);
});

function showStep() {
  const step = state.steps[state.current];
  const total = state.steps.length;
  const doneCount = state.steps.filter((item) => item.done).length;

  get("step-count").textContent = `Step ${state.current + 1} of ${total}`;
  get("step-title").textContent = step.title;
  get("step-text").textContent = step.text;
  get("step-done").checked = step.done;
  get("progress-text").textContent = `${doneCount} of ${total} steps reviewed`;
  get("finished-message").hidden = doneCount !== total;

  get("step-list").querySelectorAll("button").forEach((button, index) => {
    const item = state.steps[index];
    button.textContent = item.done ? "✓" : index + 1;
    button.classList.toggle("done", item.done);
    button.setAttribute("aria-label", `Step ${index + 1}, ${item.title}${item.done ? ", reviewed" : ""}`);
    if (index === state.current) button.setAttribute("aria-current", "step");
    else button.removeAttribute("aria-current");
  });

  get("back-button").disabled = state.current === 0;
  get("next-button").disabled = state.current === total - 1;
}

function goToStep(index) {
  if (!state.steps[index]) return;
  state.current = index;
  get("reminder").hidden = true; // It may name the previous step.
  saveState();
  showStep();
  // Move focus to the heading, so screen readers announce the new step.
  get("step-title").focus();
}

get("back-button").addEventListener("click", () => goToStep(state.current - 1));
get("next-button").addEventListener("click", () => goToStep(state.current + 1));

get("step-done").addEventListener("change", (event) => {
  state.steps[state.current].done = event.target.checked;
  saveState();
  showStep();
});

get("reset-button").addEventListener("click", () => {
  if (!confirm("Clear all check marks and go back to step 1? Your edited wording will be kept.")) return;
  state.steps.forEach((step) => { step.done = false; });
  goToStep(0);
});

/* ---------- 4. Editing a step ---------- */

// While editing, everything that could change the step is hidden.
function setEditing(editing) {
  get("edit-form").hidden = !editing;
  get("step-view").hidden = editing;
  get("step-buttons").hidden = editing;
  get("reset-button").hidden = editing;
  get("step-list").hidden = editing;
  if (editing) get("finished-message").hidden = true; // showStep() brings it back.
  get("edit-error").textContent = "";
}

function closeEditor() {
  setEditing(false);
  showStep();
  get("edit-button").focus();
}

get("edit-button").addEventListener("click", () => {
  const step = state.steps[state.current];
  get("edit-heading").textContent = `Edit step ${state.current + 1}`;
  get("edit-title").value = step.title;
  get("edit-text").value = step.text;
  setEditing(true);
  get("edit-title").focus();
});

get("edit-form").addEventListener("submit", (event) => {
  event.preventDefault();
  const title = get("edit-title").value.trim();
  const text = get("edit-text").value.trim();
  if (!title || !text) {
    get("edit-error").textContent = "Please fill in both boxes.";
    return;
  }
  const step = state.steps[state.current];
  // New wording has not been reviewed yet, so clear the check mark.
  if (title !== step.title || text !== step.text) step.done = false;
  step.title = title;
  step.text = text;
  saveState();
  closeEditor();
});

get("cancel-edit").addEventListener("click", closeEditor);

// Fills in the form only. Nothing changes until Save is pressed.
get("restore-button").addEventListener("click", () => {
  get("edit-title").value = ORIGINAL_STEPS[state.current].title;
  get("edit-text").value = ORIGINAL_STEPS[state.current].text;
  get("edit-error").textContent = "";
});

/* ---------- 5. Gentle reminders ---------- */

const canVibrate = typeof navigator.vibrate === "function";
let reminderTimer = null;

function showReminder() {
  const step = state.steps[state.current];
  get("reminder-text").textContent = `When you have a moment, look over step ${state.current + 1}: ${step.title}.`;
  get("reminder").hidden = false;
  if (canVibrate && state.vibrateOn) navigator.vibrate(200);
}

// Start waiting again from now, or stop if reminders are off.
function restartReminders() {
  clearInterval(reminderTimer);
  if (!state.reminderOn) return;
  reminderTimer = setInterval(() => {
    // Stay quiet while the app is in the background.
    if (!document.hidden) showReminder();
  }, state.reminderMinutes * 60 * 1000);
}

get("reminder-on").addEventListener("change", (event) => {
  state.reminderOn = event.target.checked;
  if (!state.reminderOn) get("reminder").hidden = true;
  saveState();
  restartReminders();
});

get("reminder-minutes").addEventListener("change", (event) => {
  state.reminderMinutes = Number(event.target.value);
  saveState();
  restartReminders();
});

get("vibrate-on").addEventListener("change", (event) => {
  state.vibrateOn = event.target.checked;
  saveState();
});

get("try-reminder").addEventListener("click", showReminder);
get("close-reminder").addEventListener("click", () => { get("reminder").hidden = true; });

/* ---------- 6. Offline use ---------- */

function setUpOffline() {
  const status = get("offline-status");
  if (!("serviceWorker" in navigator) || !location.protocol.startsWith("http")) {
    status.textContent = "Offline use is not available here. The app still works while this page is open.";
    return;
  }
  navigator.serviceWorker.register("sw.js")
    .then(() => navigator.serviceWorker.ready)
    .then(() => { status.textContent = "Ready to use offline."; })
    .catch(() => {
      status.textContent = "Offline use could not be set up. The app still works while this page is open.";
    });
}

/* ---------- 7. Start ---------- */

get("reminder-on").checked = state.reminderOn;
get("reminder-minutes").value = state.reminderMinutes;
get("vibrate-on").checked = canVibrate && state.vibrateOn;
get("vibrate-on").disabled = !canVibrate;
get("vibrate-note").textContent = canVibrate
  ? "Works only on devices that can vibrate."
  : "This browser does not support vibration. You will still see reminders on screen.";

showStep();
saveState(); // Also checks that saving works.
restartReminders();
setUpOffline();
