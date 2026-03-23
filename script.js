// DRAG BOX
let box = document.getElementById("dragBox");
let isDragging = false;

box.addEventListener("mousedown", () => {
  isDragging = true;
});

document.addEventListener("mouseup", () => {
  isDragging = false;
});

document.addEventListener("mousemove", (e) => {
  if (isDragging) {
    box.style.position = "absolute";
    box.style.left = (e.pageX - 40) + "px";
    box.style.top = (e.pageY - 40) + "px";
  }
});

// MOUSE POSITION
document.addEventListener("mousemove", (e) => {
  document.getElementById("pos").innerText =
    `X: ${e.clientX}, Y: ${e.clientY}`;
});

// RIGHT CLICK
let rightBox = document.getElementById("rightClickBox");
rightBox.addEventListener("contextmenu", (e) => {
  e.preventDefault();
  rightBox.style.background = "green";
});

// RIPPLE
let btn = document.getElementById("btn");
btn.addEventListener("click", function (e) {
  let ripple = document.createElement("span");
  ripple.classList.add("ripple");

  let rect = this.getBoundingClientRect();
  ripple.style.left = (e.clientX - rect.left) + "px";
  ripple.style.top = (e.clientY - rect.top) + "px";

  this.appendChild(ripple);

  setTimeout(() => ripple.remove(), 600);
});

// CANVAS DRAW
let canvas = document.getElementById("canvas");
let ctx = canvas.getContext("2d");

let drawing = false;

canvas.addEventListener("mousedown", () => drawing = true);

canvas.addEventListener("mouseup", () => {
  drawing = false;
  ctx.beginPath();
});

canvas.addEventListener("mouseleave", () => drawing = false);

canvas.addEventListener("mousemove", (e) => {
  if (!drawing) return;

  ctx.lineWidth = 2;
  ctx.lineCap = "round";

  ctx.lineTo(e.offsetX, e.offsetY);
  ctx.stroke();
  ctx.beginPath();
  ctx.moveTo(e.offsetX, e.offsetY);
});

// GALLERY
let preview = document.getElementById("preview");

document.querySelectorAll(".gallery img").forEach(img => {
  img.addEventListener("mouseover", () => {
    preview.src = img.src;
  });
});

// CUSTOM MENU
let menu = document.getElementById("menu");

document.addEventListener("contextmenu", (e) => {
  e.preventDefault();
  menu.style.display = "block";
  menu.style.left = e.pageX + "px";
  menu.style.top = e.pageY + "px";
});

document.addEventListener("click", () => {
  menu.style.display = "none";
});