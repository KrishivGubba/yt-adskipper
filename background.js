// Background script that runs in the background
console.log('Hello World Extension: Background script loaded!');




chrome.tabs.onActivated.addListener((activeInfo) => {
    console.log('tab activated', activeInfo.tabId);
    chrome.tabs.get(activeInfo.tabId, function(tab) {
        if (tab.url && tab.url.includes('https://www.youtube.com/watch?v=')) {
            console.log('youtube video playing some change was made');
            // Send message to content script in the active tab
            chrome.tabs.sendMessage(activeInfo.tabId, { action: 'yVidChange' }, function(response) {
                if (chrome.runtime.lastError) {
                    console.log('Error sending message to content script:', chrome.runtime.lastError);
                } else {
                    console.log('Message sent successfully to content script:', response);
                }
            });
        }
    });
});

chrome.tabs.onUpdated.addListener((tabId, changeInfo, tab) => {
    // Check if the URL has changed in the current update
    if (changeInfo.url) {
        console.log(`URL changed in tab ${tabId}: ${changeInfo.url}`);
        // You can perform actions here based on the new URL
        // For example, inject a content script or send a message to a content script
        if (changeInfo.url.includes('https://www.youtube.com/watch?v=')) {
            console.log('youtube video playing some change was detected', changeInfo.url);
            // Send message to content script in the specific tab
            chrome.tabs.sendMessage(tabId, { action: 'yVid' }, function(response) {
                if (chrome.runtime.lastError) {
                    console.log('Error sending message to content script:', chrome.runtime.lastError);
                } else {
                    console.log('Message sent successfully to content script:', response);
                }
            });
        }
    }
});


