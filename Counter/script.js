let count = 0;
const counterValue = document.querySelector("#counter");

let incrementBtn = document.querySelector("#increase");
let decrementBtn = document.querySelector("#decrease");
let resetBtn = document.querySelector("#reset");

incrementBtn.addEventListener("click", () => {
  count++;
  counterValue.textContent = count;
});

decrementBtn.addEventListener("click", () => {
  count--;
  counterValue.textContent = count;
});

resetBtn.addEventListener("click", () => {
  count = 0;
  counterValue.textContent = count;
});