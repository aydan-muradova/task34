let imgs = document.querySelectorAll("img");

imgs.forEach(img => {
  img.addEventListener("click", () => {
    imgs.forEach(i => i.classList.remove("big"));

    img.classList.add("big");
  });
});
