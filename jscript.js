const form = document.getElementById("programForm");
const programList = document.getElementById("programList");
const error = document.getElementById("error");
const submitBtn = document.getElementById("submitBtn");

const nameInput = document.getElementById("name");
const descriptionInput = document.getElementById("description");
const durationInput = document.getElementById("duration");
const timeSlotInput = document.getElementById("timeSlot");
const channelInput = document.getElementById("channel");

/* LOAD PROGRAMS FROM LOCAL STORAGE */
let programs =
  JSON.parse(localStorage.getItem("programs")) || [];

/* TRACK EDIT MODE */
let editId = null;

/* SAVE TO LOCAL STORAGE */
function savePrograms() {
  localStorage.setItem(
    "programs",
    JSON.stringify(programs)
  );
}

/* DISPLAY PROGRAMS */
function renderPrograms() {

  if (programs.length === 0) {

    programList.innerHTML = `
      <tr>
        <td colspan="6" class="empty">
          No programs available
        </td>
      </tr>
    `;

    return;
  }

  programList.innerHTML = "";

  programs.forEach((program) => {

    const row = document.createElement("tr");

    row.innerHTML = `
      <td>${program.name}</td>
      <td>${program.description}</td>
      <td>${program.duration} mins</td>
      <td>${program.timeSlot}</td>
      <td>${program.channel}</td>

      <td>
        <button
          class="action-btn edit-btn"
          onclick="editProgram(${program.id})"
        >
          Edit
        </button>

        <button
          class="action-btn delete-btn"
          onclick="deleteProgram(${program.id})"
        >
          Delete
        </button>
      </td>
    `;

    programList.appendChild(row);
  });
}

/* VALIDATE FORM */
function validateForm() {

  let errors = [];

  const programName = nameInput.value.trim();
  const description = descriptionInput.value.trim();
  const duration = Number(durationInput.value);
  const timeSlot = timeSlotInput.value.trim();
  const channel = channelInput.value.trim();

  /* REQUIRED FIELDS */

  if (programName === "") {
    errors.push("Program name is required");
  }

  if (description === "") {
    errors.push("Description is required");
  }

  if (timeSlot === "") {
    errors.push("Time slot is required");
  }

  if (channel === "") {
    errors.push("Channel is required");
  }

  /* DURATION VALIDATION */

  if (durationInput.value.trim() === "") {
    errors.push("Duration is required");
  }
  else if (isNaN(duration)) {
    errors.push("Duration must be a number");
  }
  else if (duration < 1 || duration > 300) {
    errors.push(
      "Duration must be between 1 and 300 minutes"
    );
  }

  /* SHOW ERRORS */

  if (errors.length > 0) {

    error.innerHTML = errors.join("<br>");

    submitBtn.disabled = true;

    return false;
  }

  error.innerHTML = "";

  submitBtn.disabled = false;

  return true;
}

/* LIVE VALIDATION */

nameInput.addEventListener("input", validateForm);
descriptionInput.addEventListener("input", validateForm);
durationInput.addEventListener("input", validateForm);
timeSlotInput.addEventListener("input", validateForm);
channelInput.addEventListener("input", validateForm);

/* FORM SUBMIT */

form.addEventListener("submit", function (e) {

  e.preventDefault();

  if (!validateForm()) return;

  const newProgram = {
    id: editId || Date.now(),
    name: nameInput.value.trim(),
    description: descriptionInput.value.trim(),
    duration: Number(durationInput.value),
    timeSlot: timeSlotInput.value.trim(),
    channel: channelInput.value.trim()
  };

  /* UPDATE EXISTING PROGRAM */

  if (editId) {

    programs = programs.map((program) =>
      program.id === editId
        ? newProgram
        : program
    );

    editId = null;

    submitBtn.textContent = "Add Program";
  }

  /* ADD NEW PROGRAM */

  else {

    programs.push(newProgram);
  }

  /* SAVE + RENDER */

  savePrograms();

  renderPrograms();

  /* RESET FORM */

  form.reset();

  submitBtn.disabled = true;

  alert("Program saved successfully!");
});

/* EDIT PROGRAM */

function editProgram(id) {

  const program =
    programs.find((p) => p.id === id);

  if (!program) return;

  nameInput.value = program.name;
  descriptionInput.value = program.description;
  durationInput.value = program.duration;
  timeSlotInput.value = program.timeSlot;
  channelInput.value = program.channel;

  editId = id;

  submitBtn.textContent = "Update Program";
}

/* DELETE PROGRAM */

function deleteProgram(id) {

  const confirmDelete = confirm(
    "Are you sure you want to delete this program?"
  );

  if (confirmDelete) {

    programs = programs.filter(
      (program) => program.id !== id
    );

    savePrograms();

    renderPrograms();
  }
}

/* INITIAL RENDER */

renderPrograms();


