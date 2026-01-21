// ================= script.js =================
const text = "Welcome to MuleSoft Training";
let index = 0;

function typeText() {
  if (index < text.length) {
    document.getElementById('typingText').textContent += text.charAt(index);
    index++;
    setTimeout(typeText, 100);
  }
}

window.onload = typeText;

function rotateLogo() {
  const logo = document.querySelector('.logo-container');
  logo.classList.add('rotate');

  setTimeout(() => {
    document.getElementById('contentBtn').classList.remove('hidden');
  }, 2000);
}
window.addEventListener("DOMContentLoaded", () => {
  document.getElementById("contentBtn").addEventListener("click", () => {
    document.querySelector(".front-page").style.display = "none";
    document.getElementById("questionsSection").classList.remove("hidden");
  });
});

function toggleAnswer(event, id) {
  event.preventDefault();
  const answer = document.getElementById(id);
  answer.classList.toggle("hidden");
}

function openContentsPage(event) {
  event.preventDefault();

  // Hide front page
  document.querySelector(".front-page").style.display = "none";

  // Hide questions page USING CLASS (IMPORTANT)
  document.getElementById("questionsSection").classList.add("hidden");

  // Show contents page
  document.getElementById("contentsPage").classList.remove("hidden");

  window.scrollTo({ top: 0, behavior: "smooth" });
}


function openVideo(url) {
  window.open(url, '_blank');
} 
function toggleAssessment(id) {
  const el = document.getElementById(id);
  el.classList.toggle("hidden");
}
function goBackToQuestions() {
  document.getElementById("contentsPage").classList.add("hidden");
  document.getElementById("questionsSection").classList.remove("hidden");

  document.querySelector(".front-page").style.display = "none";

  window.scrollTo({ top: 0, behavior: "smooth" });
}




