const achievements = {
    generosity: {
        id: "a-generosity",
        name: "Generosity",
        description: "Give a gift to a friend.",
        completed: false
    },
    blackout: {
        id: "a-blackout",
        name: "Total Blackout",
        description: "Turn off the lights in the house.",
        completed: false
    },
    often: {
        id: "a-often",
        name: "You come here often?",
        description: "Visit the achievements page 10 times!",
        completed: false
    }
}

function setAchievement(achievement) {
    if (!achievement.completed) {
        achievement.completed = true;
        localStorage.setItem(achievement.id, true);
        showAchievement(achievement.id);
    }
}

function showAchievement(id) {
    const achievementElement = document.getElementById(id);
    achievementElement.classList.remove("locked");
    achievementElement.classList.add("active");
    achievementElement.querySelector(".achievement-icon").classList.remove("hidden");
    achievementElement.querySelector(".lock-icon").classList.add("hidden");
}

function initializeAchievements() {
    Object.keys(achievements).forEach(id => {
        if (localStorage.getItem(achievements[id].id)) {
            setAchievement(achievements[id]);
        }
    });
}

initializeAchievements();

/*Specific Achievement functions*/
function toggleBlackScreen() {
    const blackScreen = document.querySelector('.black-screen');
    if (blackScreen.classList.contains('hidden')) {
        blackScreen.classList.remove('hidden');
    } else {
        blackScreen.classList.add('hidden');
    }
}