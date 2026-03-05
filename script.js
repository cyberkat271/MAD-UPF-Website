const checkBtn = document.getElementById("checkBtn");
const feedback = document.getElementById("feedback");
const infos = document.getElementById("infos");

const correct = "b"; 

checkBtn.addEventListener("click", () => {
  const chosen = document.querySelector('input[name="q1"]:checked');

  if (!chosen) {
    feedback.hidden = false;
    feedback.textContent = "Bitte wähle eine Antwort :)";
    return;
  }


  feedback.hidden = false;

  if (chosen.value === correct) {
    feedback.textContent = "RICHTIG! :D";
  } else {
    feedback.textContent = "FALSCH! D:";
  }


  infos.hidden = false;


  infos.scrollIntoView({ behavior: "smooth" });


  checkBtn.disabled = true;
});