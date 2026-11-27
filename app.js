let problems = [];

const grid = document.querySelector("#problem-grid");
const count = document.querySelector("#result-count");
const emptyState = document.querySelector("#empty-state");
const dialog = document.querySelector("#solution-dialog");
const dialogContent = document.querySelector("#dialog-content");

function renderProblems() {
  count.textContent = String(problems.filter((problem) => problem.video).length);
  emptyState.hidden = problems.length !== 0;
  grid.replaceChildren(...problems.map(createDirectoryRow));
}

function createDirectoryRow(problem) {
  const row = document.createElement("div");
  row.className = "directory-row";

  const problemCell = document.createElement("div");
  problemCell.className = "directory-problem";
  const problemButton = document.createElement("button");
  problemButton.className = "directory-link problem-name";
  problemButton.type = "button";
  problemButton.textContent = `${problem.year} ${problem.session} Problem ${problem.number}`;
  problemButton.addEventListener("click", () => openProblem(problem));
  const topic = document.createElement("span");
  topic.className = "directory-subtitle";
  topic.textContent = problem.topic;
  problemCell.append(problemButton, topic);

  const videoCell = document.createElement("div");
  videoCell.className = "directory-cell";
  if (problem.video) {
    const videoButton = document.createElement("button");
    videoButton.className = "directory-link video-link";
    videoButton.type = "button";
    videoButton.textContent = `Watch Problem ${problem.number} Video`;
    videoButton.addEventListener("click", () => openVideo(problem));
    videoCell.append(videoButton);
  } else {
    const unavailable = document.createElement("span");
    unavailable.className = "directory-coming-soon";
    unavailable.textContent = "Video coming soon";
    videoCell.append(unavailable);
  }

  row.append(problemCell, videoCell);
  return row;
}

function createDialogHeading(problem, label) {
  const eyebrow = document.createElement("p");
  eyebrow.className = "dialog-eyebrow";
  eyebrow.textContent = `${problem.year} · ${problem.session} · Problem ${problem.number} · ${label}`;
  const title = document.createElement("h2");
  title.className = "dialog-title";
  title.id = "dialog-title";
  title.textContent = problem.title;
  return [eyebrow, title];
}

function openProblem(problem) {
  dialogContent.replaceChildren(...createDialogHeading(problem, "Problem"));
  const statement = document.createElement("div");
  statement.className = "problem-statement";
  statement.textContent = problem.statement;
  dialogContent.append(statement);
  dialog.showModal();
}

function openVideo(problem) {
  dialogContent.replaceChildren(...createDialogHeading(problem, "Video solution"));
  const video = document.createElement("video");
  video.className = "solution-video";
  video.controls = true;
  video.preload = "metadata";
  video.playsInline = true;
  video.src = problem.video;

  const note = document.createElement("p");
  note.className = "video-note";
  note.textContent = "Narrated video solution.";
  dialogContent.append(video, note);
  dialog.showModal();
}

async function loadProblems() {
  emptyState.hidden = false;
  emptyState.textContent = "Loading the 2025 AIME I archive…";
  try {
    const response = await fetch("./problems.json");
    if (!response.ok) {
      throw new Error(`Archive request failed with status ${response.status}`);
    }

    const archive = await response.json();
    if (!Array.isArray(archive)) {
      throw new Error("The archive data must be a JSON array.");
    }
    problems = archive;
    renderProblems();
  } catch (error) {
    console.error("Could not load the AIME archive:", error);
    grid.replaceChildren();
    count.textContent = "0";
    emptyState.hidden = false;
    emptyState.textContent = "The archive could not be loaded. Check problems.json and refresh the page.";
  }
}

dialog.addEventListener("close", () => {
  const video = dialog.querySelector("video");
  if (video) {
    video.pause();
    video.removeAttribute("src");
    video.load();
  }
});

loadProblems();
