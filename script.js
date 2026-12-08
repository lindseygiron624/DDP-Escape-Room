// ----------------------------variables-----------------------------------------
let spinInterval;
let puzzleSolved = false;
let arrowUnlocked = false;
let dialReleased = true;
let clickyImages = document.querySelectorAll(".clicky");
let arrow = document.getElementById("arrow");
var click = document.getElementById("click");
var spin = document.getElementById("spin");
var andy1 = document.getElementById("andy1");
// ---------------------------------modal---------------------------------------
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
// ---------------------------------dialogue------------------------------------
let introDialogue = [
  "I need to get out of here!!!!",
  "Maybe I should check the cameras to find a way out...",
];
let andyDialogue = ["HEY!!!!", "WHAT ARE YOU DOING HERE??!?!"];
let lockDialogue = [
  "Before you continue, here's a little lock cracking 101:",
  "Turn the dial and listen for the clicks: Each correct digit gives off a noticeably sharper, louder click than the normal ticks as you pass it.",
  "When you finish, type in the digits you found into the input boxes",
];
let storyText = document.getElementById("storyText");
let storyIndicator = document.getElementById("storyIndicator");
let dialogueIndex = 0;
let dialogue = [];

function dialogueInstructions() {
  if (dialogueIndex >= dialogue.length) {
    hideModal("storyModal");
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
function rotateImage(imageID) {
  if (puzzleSolved === true) {
    return;
  }
  var myImage = document.getElementById(`${imageID}`);
  rtns[imageID] = rtns[imageID] + 90;
  myImage.style.transform = `rotate(${rtns[imageID]}deg)`;
  checkRotations();
}
// degrees for each image [TL: 180, TR: 270, BL: 90, BR: 270]
function checkRotations() {
  if (rtns.TL === 180 && rtns.TR === 270 && rtns.BL === 90 && rtns.BR === 270) {
    puzzleSolved = true;
    console.log("Puzzle solved!");
    clickyImages.forEach(function (clickyImages) {
      clickyImages.classList.remove("clicky");
      arrow.classList.add("clickable");
      arrow.classList.remove("hidden");
    });
  }
}
// -------------------------puzzle 2(andy quick-time)---------------------------
qteActive = false;
andyDefeated = false;

function openCameras() {
  showModal("camModal");

  setTimeout(function () {
    hideModal("camModal");
    andy1.classList.remove("hidden");
    startDialogue(andyDialogue);
  }, 2000);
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
    currentAngle += -1;
    console.log(currentAngle);
    if (
      currentAngle == -69 ||
      currentAngle == -145 ||
      currentAngle == -23 //||
      //currentAngle == -265
    ) {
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
    window.location.href = "https://rfwql6.csb.app/";
  } else {
    console.log("wrong!!!");
  }
}
