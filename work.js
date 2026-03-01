const slider = document.querySelector(".slider__input");
const image = document.querySelector(".slider__image");

image.src = "https://picsum.photos/300";

image.style.width = "300px";

function debounce(func, delay) {
  let timeout;

  return function (...args) {
    clearTimeout(timeout);

    timeout = setTimeout(() => {
      func.apply(this, args);
    }, delay);
  };
}

function resizeImage(e) {
  image.style.width = e.target.value + "px";
}

slider.addEventListener("input", debounce(resizeImage, 200));

const box = document.getElementById("box");

function moveBox(e) {
  box.style.left = e.clientX + "px";
  box.style.top = e.clientY + "px";
}

document.addEventListener("mousemove", _.debounce(moveBox, 100));
