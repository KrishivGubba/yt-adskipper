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

    // Get stats from background script
    chrome.runtime.sendMessage({action: 'getStats'}, function(response) {
        if (response) {
            console.log('Stats received:', response);
            // You could display these stats in the popup
        }
    });

    // Test function to send message to content script
    function testContentScriptMessage() {
        chrome.tabs.query({active: true, currentWindow: true}, function(tabs) {
            if (tabs[0]) {
                chrome.tabs.sendMessage(tabs[0].id, {action: 'test'}, function(response) {
                    console.log('Test message response:', response);
                });
            }
        });
    }

    // Test the content script communication
    setTimeout(testContentScriptMessage, 1000);

    button.addEventListener('click', function() {
        clicks++;
        clickCount.textContent = `Clicks: ${clicks}`;
        
        // Save click count to storage
        chrome.storage.local.set({clickCount: clicks});
        
        // Update background script stats
        chrome.runtime.sendMessage({
            action: 'updateStats',
            clicks: 1
        });
        
        // Add a little animation
        button.style.transform = 'scale(0.95)';
        setTimeout(() => {
            button.style.transform = 'scale(1)';
        }, 100);
    });
}); 