// -------------------------variables-------------------------------------------
let spinInterval;
let puzzleSolved = false;
let arrowUnlocked = false;
let dialReleased = true;
let clickyImages = document.querySelectorAll(".clicky");
let arrow = document.getElementById("arrow");
var click = document.getElementById("click");
var spin = document.getElementById("spin");
note = "imgs/real/hint-note.png";
// -------------------------modal JS--------------------------------------------
function showModal(modalID) {
  if ((arrowUnlocked = false)) {
  }
  var currentModal = document.getElementById(`${modalID}`);
  currentModal.style.display = "flex";
}
function hideModal(modalID) {
  var currentModal = document.getElementById(`${modalID}`);
  currentModal.style.display = "none";
}
function changeNote() {
  let crump = document.getElementById("crump");
  crump.src = note;
}
//---------------------------------music and sounds----------------------------
let backgroundMusic = document.getElementById("backgroundMusic");
function playBGMusic() {
  backgroundMusic.volume = 0.3;
  backgroundMusic.play();
}

function playAudio(audioPath) {
  let audio = new Audio(audioPath);
  audio.play();
}
// --------------------------------dialogue JS----------------------------------
let introDialogue = [
  "I need to get out of here!!!!",
  "Maybe I should check the cameras to find a way out...",
];
let camDialogue = [
  "Arrange the arrows in the correct order to unlock the next objective",
  "The answer may be more obvious than it seems...",
];
let andyDialogue = ["HEY!!!!", "WHAT ARE YOU DOING HERE??!?!"];
let lockDialogue = [
  "There's a lock on the door out!!!!",
  "Before you continue, here's a little lock cracking 101:",
  "Turn the dial and listen for the clicks: Each correct digit gives off a noticeably sharper, louder click than the normal ticks as you pass it.",
  "When you finish, type in the digits you found into the input boxes",
];
let storyText = document.getElementById("storyText");
let storyIndicator = document.getElementById("storyIndicator");
let dialogueIndex = 0;
let dialogue = [];

function dialogueInstructions() {
  if (backgroundMusic.paused) {
    playBGMusic();
  }
  if (dialogueIndex >= dialogue.length) {
    hideModal("storyModal");
    if (dialogue === andyDialogue) {
      startQTE();
    }
  } else {
    storyText.textContent = dialogue[dialogueIndex];
    storyIndicator.textContent = `${dialogueIndex + 1} / ${dialogue.length}`;
    dialogueIndex++;
  }
}
function startDialogue(dialogueArray) {
  dialogue = dialogueArray;
  dialogueIndex = 0;
  storyText.textContent = dialogue[dialogueIndex];
  storyIndicator.textContent = `1 / ${dialogue.length}`;
  dialogueIndex++;
  showModal("storyModal");
}
startDialogue(introDialogue);
// -------------------------puzzle 1(rotation match)----------------------------
let rtns = { TL: 0, TR: 0, BL: 0, BR: 0 };
let images = ["TL", "TR", "BL", "BR"];

function rotateImage(imageID) {
  if (puzzleSolved === true) {
    return;
  }
  let myImage = document.getElementById(imageID);
  rtns[imageID] = rtns[imageID] + 90;
  myImage.style.transform = `rotate(${rtns[imageID]}deg)`;
  checkRotations();
}
//degrees: TL: 180, TR: 270, BL: 90, BR: 270
function checkRotations() {
  if (rtns.TL === 180 && rtns.TR === 270 && rtns.BL === 90 && rtns.BR === 270) {
    puzzleSolved = true;
    console.log("Puzzle solved!");
    images.forEach(function (imageID) {
      let image = document.getElementById(imageID);
      image.classList.remove("clicky");
    });
    arrow.classList.add("clickable");
    arrow.classList.remove("hidden");
  }
}
function restartPuzzle() {
  if (puzzleSolved === true) {
    return;
  }
  rtns = { TL: 0, TR: 0, BL: 0, BR: 0 };
  images.forEach(function (imageID) {
    let image = document.getElementById(imageID);
    image.style.transform = "rotate(0deg)";
    image.classList.add("clicky");
  });
  arrow.classList.remove("clickable");
  arrow.classList.add("hidden");
  console.log("Puzzle restarted!");
}
// -------------------------puzzle 2(andy quick-time)---------------------------
let qteActive = false;
let andyDefeated = false;
let qteIndex = 1;
let timerInterval;
let timeLeft = 6000;
let andyDown = document.getElementById("andy-d");
let timerBar = document.getElementById("timerBar");

let qteTargets = [
  "imgs/real/cat-head1.png",
  "imgs/real/cat-head2.png",
  "imgs/real/cat-head3.png",
  "imgs/real/cat-head4.png",
  "imgs/real/cat-head5.png",
];
function openCameras() {
  if (andyDefeated === true) {
    showModal("camModal");
    return;
  }
  if (qteActive === true) {
    return;
  }
  showModal("camModal");
  setTimeout(function () {
    hideModal("camModal");
    andy1.classList.remove("hidden");
    startDialogue(andyDialogue);
    playAudio("sounds/JUMP.mp3");
  }, 2000);
}
function startQTE() {
  qteActive = true;
  backgroundMusic.pause();
  qteIndex = 1;
  qteArea.classList.remove("hidden");
  startTimer();
  showTarget();
}
function startTimer() {
  timeLeft = 6000;
  timerInterval = setInterval(function () {
    timeLeft -= 50;
    let percentage = (timeLeft / 6000) * 100;
    timerBar.style.width = percentage + "%";
    if (timeLeft <= 0) {
      clearInterval(timerInterval);
      gameOver();
    }
  }, 50);
}
function showTarget() {
  let target = document.getElementById(`cat${qteIndex}`);
  target.classList.remove("hidden");
}
function hitTarget(targetNumber) {
  if (qteActive === false || targetNumber !== qteIndex) {
    return;
  }
  playAudio("sounds/meow.mp3");
  document.getElementById(`cat${qteIndex}`).classList.add("hidden");
  qteIndex++;
  if (qteIndex > 5) {
    winQTE();
  } else {
    showTarget();
  }
}
function winQTE() {
  qteActive = false;
  clearInterval(timerInterval);
  backgroundMusic.play();
  andyDefeated = true;

  qteArea.classList.add("hidden");
  andy1.classList.add("hidden");

  andyDown.classList.remove("hidden");
  playAudio("sounds/augh.mp3");
}
function gameOver() {
  qteActive = false;
  clearInterval(timerInterval);
  qteArea.classList.add("hidden");
  for (let i = 1; i <= 5; i++) {
    document.getElementById(`cat${i}`).classList.add("hidden");
  }
  showModal("gameOverModal");
}
// -------------------------------reset game-----------------------------------------
function restartGame() {
  hideModal("gameOverModal");

  qteActive = false;
  andyDefeated = false;
  qteIndex = 1;
  timeLeft = 4000;
  clearInterval(timerInterval);
  timerBar.style.width = "100%";

  for (let i = 1; i <= 5; i++) {
    document.getElementById(`cat${i}`).classList.add("hidden");
  }

  andy1.classList.add("hidden");
  andyDown.classList.add("hidden");
  qteArea.classList.add("hidden");

  puzzleSolved = false;
  rtns = { TL: 0, TR: 0, BL: 0, BR: 0 };

  images.forEach(function (imageID) {
    let image = document.getElementById(imageID);
    image.style.transform = "rotate(0deg)";
    image.classList.add("clicky");
  });

  arrow.classList.add("hidden");
  arrow.classList.remove("clickable");

  dialogueIndex = 0;
  dialogue = [];

  startDialogue(introDialogue);
}
// -------------------------puzzle 3(lockpick)----------------------------------
function openLock() {
  showModal("nxtRoom");
  startDialogue(lockDialogue);
}
let currentAngle = 0;

function startSpin() {
  dialReleased = false;
  spin.play();
  spinInterval = setInterval(function () {
    currentAngle += -0.5;
    console.log(currentAngle);
    if (currentAngle == -69 || currentAngle == -145 || currentAngle == -23) {
      playClick();
      console.log("CLICK!!!!!!!!!!!!!!!!!!");
    }
    dial.style.transform = `rotate(${currentAngle + 5}deg)`;
  }, 50);
}
function stopSpin() {
  dialReleased = true;
  clearInterval(spinInterval);
  currentAngle = 0;
  dial.style.transform = `rotate(${currentAngle + 5}deg)`;
  if (dialReleased == true) {
    spin.pause();
  }
}
function playClick() {
  click.play();
}

var input_1 = document.getElementById("ans1");
var input_2 = document.getElementById("ans2");
var input_3 = document.getElementById("ans3");

const correctInput = ["7", "20", "41"];
let playerAnswer = [input_1.value, input_2.value, input_3.value];

function checkInput() {
  if (input_1.value === "" || input_2.value === "" || input_3.value === "") {
    console.log("missing condition");
  } else if (
    input_1.value === "7" &&
    input_2.value === "20" &&
    input_3.value === "41"
  ) {
    console.log("correct!!!");
    window.location.href = "https://its-miss-arii.github.io/Digital-Escape-Room/";
  } else {
    console.log("wrong!!!");
  }
}
