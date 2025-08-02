const tasks = [
    "Organize your digital paperclips.",
    "Dust off your Wi-Fi signals.",
    "Arrange your browser tabs by emotional impact.",
    "Count how many pixels your screen has.",
    "Polish your mouse pointer.",
    "Rename your files to movie character names.",
    "Sort your apps alphabetically by fun factor.",
    "Create a to-do list for your to-do list.",
    "Design a business plan for your pet rock.",
    "Calculate the square root of your playlist."
];

const achievements = [
    "🏅 Master of Fake Productivity!",
    "🎉 Level Up: Procrastinator Supreme!",
    "🥳 You’ve unlocked: Task Avoidance Ninja!",
    "🏆 Legendary Time-Waster Achieved!",
    "🔓 New Title: Chief Procrastinator Officer (CPO)!"
];

let taskClickCount = 0;

const taskButton = document.getElementById('taskButton');
const taskDisplay = document.getElementById('taskDisplay');
const loadingSpinner = document.getElementById('loadingSpinner');
const achievementPopup = document.getElementById('achievementPopup');

taskButton.addEventListener('click', () => {
    // Show loading spinner
    loadingSpinner.classList.remove('hidden');
    taskDisplay.textContent = "";

    // After 2 seconds, show a random task
    setTimeout(() => {
        loadingSpinner.classList.add('hidden');
        const randomTask = tasks[Math.floor(Math.random() * tasks.length)];
        taskDisplay.textContent = randomTask;

        // Productivity meter always stays 0%
        document.getElementById('meterValue').textContent = "0%";

        // Count clicks and trigger achievement
        taskClickCount++;
        if (taskClickCount % 3 === 0) { // Every 3 tasks
            const randomAchievement = achievements[Math.floor(Math.random() * achievements.length)];
            showAchievement(randomAchievement);
        }

    }, 2000);
});

function showAchievement(message) {
    achievementPopup.textContent = message;
    achievementPopup.classList.remove('hidden');
    setTimeout(() => {
        achievementPopup.classList.add('hidden');
    }, 2500);
}
