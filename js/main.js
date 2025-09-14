let image = document.querySelectorAll(".col-md-4 img");
let lightContainer = document.querySelector(".light-container");
let closeMark = document.getElementById("closeMark");
let index = 0;

for (let i = 0; i < image.length; i++) {
  image[i].addEventListener("click", function (e) {
    lightContainer.classList.replace("d-none", "d-flex");
    let imgSrc = e.target.getAttribute("src");
    lightContainer.firstElementChild.style.cssText = `background-image : url(${imgSrc})`;
    index = Array.from(image).indexOf(image[i]);
  });
}
closeMark.addEventListener("click", function () {
  lightContainer.classList.replace("d-flex", "d-none");
});

function slide(step) {
  index = index + step;
  if (index == image.length) {
    index = 0;
  }
  if (index < 0) {
    index = image.length - 1;
  }
  let currentImgSrc = image[index].getAttribute("src");
  lightContainer.firstElementChild.style.cssText = `background-image : url(${currentImgSrc})`;
}

closeMark.nextElementSibling.addEventListener("click", function () {
  slide(1);
});
closeMark.previousElementSibling.addEventListener("click", function () {
  slide(-1);
});

document.addEventListener("keydown", function (e) {
  if (e.key === "ArrowRight") {
    slide(1);
  }
  if (e.key === "ArrowLeft") {
    slide(-1);
  }

  if (e.key === "Escape") {
    lightContainer.classList.replace("d-flex", "d-none");
  }
});

lightContainer.addEventListener("click", function (e) {
  if (e.target == this) {
    lightContainer.classList.replace("d-flex", "d-none");
  }
});
