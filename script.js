const studyForm = document.getElementById("studyForm");
const studentName = document.getElementById("studentName");
const studentEmail = document.getElementById("studentEmail");
const subject = document.getElementById("subject");
const studyNotes = document.getElementById("studyNotes");

const nameError = document.getElementById("nameError");
const emailError = document.getElementById("emailError");
const subjectError = document.getElementById("subjectError");
const notesError = document.getElementById("notesError");
const statusMsg = document.getElementById("statusMsg");

const tipBtn = document.getElementById("tipBtn");
const tipBox = document.getElementById("tipBox");

function showError(input, errorSpan, msg) {
  input.classList.add("error-input");
  errorSpan.textContent = msg;
}

function clearError(input, errorSpan) {
  input.classList.remove("error-input");
  errorSpan.textContent = "";
}

// Clear errors as soon as the user starts typing or picking an option
studentName.addEventListener("input", function () {
  clearError(studentName, nameError);
  statusMsg.textContent = "";
});

studentEmail.addEventListener("input", function () {
  clearError(studentEmail, emailError);
  statusMsg.textContent = "";
});

subject.addEventListener("change", function () {
  clearError(subject, subjectError);
  statusMsg.textContent = "";
});

studyNotes.addEventListener("input", function () {
  clearError(studyNotes, notesError);
  statusMsg.textContent = "";
});

studyForm.addEventListener("submit", function (event) {
  event.preventDefault();

  let valid = true;
  statusMsg.style.color = "red";

  const nameText = studentName.value.trim();
  const emailText = studentEmail.value.trim();
  const subjectText = subject.value;
  const notesText = studyNotes.value.trim();

  if (nameText === "") {
    showError(studentName, nameError, "Please enter your name.");
    valid = false;
  }

  if (emailText === "") {
    showError(studentEmail, emailError, "Please enter your email.");
    valid = false;
  } else if (!emailText.includes("@")) {
    showError(studentEmail, emailError, "Email needs to include @.");
    valid = false;
  }

  if (subjectText === "") {
    showError(subject, subjectError, "Please pick a class or subject.");
    valid = false;
  }

  if (notesText === "") {
    showError(studyNotes, notesError, "Tell us what you are studying.");
    valid = false;
  }

  if (!valid) {
    statusMsg.textContent = "Fix the errors above first.";
    return;
  }

  statusMsg.style.color = "green";
  statusMsg.textContent =
    "Signed up! " + nameText + " added to " + subjectText + " (" + emailText + ").";
  studyForm.reset();
});

tipBtn.addEventListener("click", function () {
  tipBox.textContent = "Loading...";

  fetch("https://api.adviceslip.com/advice")
    .then(function (res) {
      if (!res.ok) {
        throw new Error("Bad response: " + res.status);
      }
      return res.json();
    })
    .then(function (data) {
      tipBox.textContent = '"' + data.slip.advice + '"';
    })
    .catch(function (err) {
      tipBox.textContent = "Could not load advice (" + err.message + ").";
    });
});
