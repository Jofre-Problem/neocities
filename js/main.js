function toggleServerBrowser(tab) {
    const overlay = document.getElementById('serverBrowserOverlay');
    
    if (!tab) {
        overlay.classList.remove('active');
        return;
    }
    
    const tabContent = document.getElementById(tab + '-tab');
    const tabBtn = document.getElementById(tab + '-btn');
    
    // Remove active classes
    const allTabBtns = document.querySelectorAll('.server-browser-tab');
    allTabBtns.forEach(btn => btn.classList.remove('active'));
    
    // Add active class to tthe correct button
    if (tabBtn) {
        tabBtn.classList.add('active');
    }
    
    if (overlay.classList.contains('active')) {
        // dont hide it, just switch the tabs
        const allTabs = document.querySelectorAll('.neocity-list');
        allTabs.forEach(t => t.classList.add('hidden'));
        tabContent.classList.remove('hidden');
    } else {
        overlay.classList.add('active');
        
        // Hide all tabs first
        const allTabs = document.querySelectorAll('.neocity-list');
        allTabs.forEach(t => t.classList.add('hidden'));
        
        tabContent.classList.remove('hidden');
    }
}

function toggleExitModal(){
    const exit = document.getElementById('exit-modal');
    exit.classList.toggle('hidden');
}