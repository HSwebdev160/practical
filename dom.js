
const title = document.getElementById("title");
const changeBtn = document.getElementById("changeBtn");
const msg = document.getElementById("msg");
const nameInput = document.getElementById("nameInput");
const greetBtn = document.getElementById("greetBtn");


changeBtn.addEventListener("click", function () {
  title.textContent = "Welcome to Web Development";
  title.style.color = "blue";
  msg.textContent = "Button clicked!";
});


greetBtn.addEventListener("click", function () {
  const name = nameInput.value;
  msg.textContent = `Hello, ${name}!`;
});
