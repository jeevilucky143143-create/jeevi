// Dynamic skills list
const skills = ["HTML", "CSS", "JavaScript", "Python", "Flask", "MySQL", "Machine Learning", "Git & GitHub"];

const skillsList = document.getElementById("skills-list");

skills.forEach(skill => {
  const li = document.createElement("li");
  li.textContent = skill;
  skillsList.appendChild(li);
});

// Dark/Light Mode Toggle
const toggleButton = document.getElementById("mode-toggle");
toggleButton.addEventListener("click", () => {
  document.body.classList.toggle("dark");
  if (document.body.classList.contains("dark")) {
    toggleButton.textContent = "☀️ Light Mode";
    toggleButton.style.background = "#444";
    toggleButton.style.color = "white";
  } else {
    toggleButton.textContent = "🌙 Dark Mode";
    toggleButton.style.background = "#ffdd57";
    toggleButton.style.color = "black";
  }
});
