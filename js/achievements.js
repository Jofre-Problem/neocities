// Currently only for the visit achievement :D

document.addEventListener('DOMContentLoaded', function() {
    let visitCount = localStorage.getItem('ach_visits') || 0;
    visitCount = parseInt(visitCount) + 1;
    localStorage.setItem('ach_visits', visitCount);
    
    if (visitCount >= 10 && achievements && achievements.often) {
        setAchievement(achievements.often);
    }
});
