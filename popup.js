document.addEventListener('DOMContentLoaded', function() {
    const button = document.getElementById('clickMe');
    const clickCount = document.getElementById('clickCount');
    let clicks = 0;

    // Load saved click count from storage
    chrome.storage.local.get(['clickCount'], function(result) {
        if (result.clickCount) {
            clicks = result.clickCount;
            clickCount.textContent = `Clicks: ${clicks}`;
        }
    });

    button.addEventListener('click', function() {
        clicks++;
        clickCount.textContent = `Clicks: ${clicks}`;
        
        // Save click count to storage
        chrome.storage.local.set({clickCount: clicks});
        
        // Add a little animation
        button.style.transform = 'scale(0.95)';
        setTimeout(() => {
            button.style.transform = 'scale(1)';
        }, 100);
    });
}); 