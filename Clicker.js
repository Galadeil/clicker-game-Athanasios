
document.addEventListener("DOMContentLoaded", () => {
  let score = 0;

  const scoreEl = document.getElementById("score");
  const clickBtn = document.getElementById("clickBtn");
  const resetBtn = document.getElementById("resetBtn");

  clickBtn.addEventListener("click", () => {
    score++;
    scoreEl.textContent = score;
  });

  resetBtn.addEventListener("click", () => {
    score = 0;
    scoreEl.textContent = score;
  });
});

