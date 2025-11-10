let money = 0;
const moneyDisplay = document.getElementById("money-display");

document.body.addEventListener("click", (event) => {
  money += +1;
  moneyDisplay.textContent = `$${money}`;

  const float = document.createElement("div");
  float.textContent = "+$1";
  float.classList.add("float-text");
  float.style.left = event.clientX + "px";
  float.style.top = event.clientY + "px";
  document.body.appendChild(float);

  setTimeout(() => {
    float.remove();
  }, 1000);
});
