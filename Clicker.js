
document.addEventListener("DOMContentLoaded", () => {
  let score = 0;

  const scoreEl = document.getElementById("score");
  const clickBtn = document.getElementById("clickBtn");

  if (!scoreEl || !clickBtn) {
    console.error("Missing HTML elements");
    return;
  }

  clickBtn.addEventListener("click", () => {
    score++;
    scoreEl.textContent = score;
  });
});
