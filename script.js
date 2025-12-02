// Prompt for creator name
let creatorName = prompt("Enter your name to display as the project creator:");
if(creatorName) {
    document.getElementById("creator-name").textContent = creatorName;
}

// HIV/AIDS facts array
const facts = [
    "HIV cannot be transmitted by hugging, shaking hands, or sharing utensils.",
    "With proper treatment, people living with HIV can live long, healthy lives.",
    "Stigma and discrimination can prevent people from getting tested and treated.",
    "HIV is preventable through safe practices like using condoms and not sharing needles.",
    "Regular testing helps protect both yourself and your loved ones."
];

// Show random fact
const factElement = document.getElementById("fact");
const factBtn = document.getElementById("factBtn");

function showRandomFact() {
    const randomFact = facts[Math.floor(Math.random() * facts.length)];
    factElement.textContent = randomFact;
}
factBtn.addEventListener("click", showRandomFact);

// Rotate facts automatically every 10 seconds
setInterval(showRandomFact, 10000);

// Quiz functionality with confetti
const quizButtons = document.querySelectorAll(".quiz-btn");
quizButtons.forEach(btn => {
    btn.addEventListener("click", () => {
        const answer = btn.getAttribute("data-answer");
        const feedback = document.getElementById("quiz-feedback");
        if(answer === "true") {
            feedback.textContent = "🎉 Correct! HIV is NOT transmitted by sharing water.";
            feedback.style.color = "green";
            // Confetti effect
            confetti({
                particleCount: 100,
                spread: 70,
                origin: { y: 0.6 }
            });
        } else {
            feedback.textContent = "❌ Oops! Actually, HIV is NOT transmitted that way.";
            feedback.style.color = "red";
        }
    });
});

// Supportive messages
document.getElementById("submit-message").addEventListener("click", () => {
    const messageInput = document.getElementById("message-input");
    const message = messageInput.value.trim();
    if(message) {
        const display = document.getElementById("display-messages");
        const newMsg = document.createElement("p");
        newMsg.textContent = `💌 ${message}`;
        display.appendChild(newMsg);
        messageInput.value = "";
    } else {
        alert("Please enter a message before submitting.");
    }
});
