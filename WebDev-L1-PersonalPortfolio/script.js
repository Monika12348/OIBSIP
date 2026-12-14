
const skillForm = document.getElementById("skillForm");
const skillInput = document.getElementById("skillInput");
const skillsGrid = document.getElementById("skillsGrid");
const skillMessage = document.getElementById("skillMessage");
const showSkillForm = document.getElementById("showSkillForm");

// Show or hide the input when + is clicked
showSkillForm.addEventListener("click", function () {
    skillForm.hidden = !skillForm.hidden;

    if (!skillForm.hidden) {
        skillInput.focus();
    }
});

// Function to add skill card
function addSkillCard(skillName) {
    const skillCard = document.createElement("div");

    skillCard.className = "skill-card";
    skillCard.textContent = skillName;

    // Keep the + box at the end
    skillsGrid.insertBefore(skillCard, showSkillForm);
}

// Load saved skills
let savedSkills = [];

try {
    savedSkills = JSON.parse(
        localStorage.getItem("portfolioSkills")
    ) || [];

    if (!Array.isArray(savedSkills)) {
        savedSkills = [];
    }
} catch (error) {
    savedSkills = [];
}

savedSkills.forEach(function (skill) {
    if (typeof skill === "string" && skill.trim() !== "") {
        addSkillCard(skill);
    }
});

// Add new skill
skillForm.addEventListener("submit", function (event) {
    event.preventDefault();

    const newSkill = skillInput.value.trim();

    if (newSkill === "") {
        skillMessage.textContent = "Please enter a skill.";
        return;
    }

    const existingSkills = Array.from(
        skillsGrid.querySelectorAll(".skill-card")
    ).map(function (card) {
        return card.textContent.trim().toLowerCase();
    });

    if (existingSkills.includes(newSkill.toLowerCase())) {
        skillMessage.textContent = "This skill already exists.";
        return;
    }

    addSkillCard(newSkill);
    savedSkills.push(newSkill);

    try {
        localStorage.setItem(
            "portfolioSkills",
            JSON.stringify(savedSkills)
        );
        skillMessage.textContent = "Skill added successfully!";
    } catch (error) {
        skillMessage.textContent =
            "Added for this session, but could not be saved.";
    }

    skillInput.value = "";
    skillForm.hidden = true;
});
