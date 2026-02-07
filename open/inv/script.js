const question = document.getElementById("question");
const yesBtn = document.getElementById("yesBtn");
const noBtn = document.getElementById("noBtn");
const buttonsDiv = document.getElementById("buttons");

if (question && yesBtn && noBtn && buttonsDiv) {

  const noMessages = [
    "Are you sure? Try again 😏",
    "Really sure? 🤨",
    "Nope, try again 😌",
    "I don’t think so… 💅",
    "Wrong answer, sweetie 💖",
    "C’mon… you know you want to 😘"
  ];

  let noCount = 0;

  noBtn.addEventListener("click", () => {
    question.textContent = noMessages[noCount % noMessages.length];
    noCount++;

    if (noCount >= 4) {
      noBtn.disabled = true;
      noBtn.textContent = "Nice try 😌";
      noBtn.style.opacity = "0.6";
      question.textContent = "Only one correct answer left 💖";
    }
  });

  yesBtn.addEventListener("click", () => {
    question.innerHTML = `
      Yay!! 💖 You’re my Valentine! <br/><br/>
      <span class="confetti">🎉💘🎉💘🎉</span>
    `;

    // remove Yes / No buttons
    buttonsDiv.innerHTML = "";

  });

}
