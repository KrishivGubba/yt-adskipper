// Content script that runs on web pages
console.log('Hello World Extension: Content script loaded!');
console.log('Current page URL:', window.location.href);

const TIMEOUT_TIME_IN_MILLISECONDS = 1000;
const DIV_CLASS_NAME_OF_AD = ".ytp-ad-avatar-lockup-card";

// Function to find a div with a specific class name
function isYouTubeAdShowing(divClassName) {
    const adElement = document.querySelector(divClassName);
    return adElement !== null;
  }  

// Listen for messages from the background script
chrome.runtime.onMessage.addListener((request, sender, sendResponse) => {
    console.log('Content script received message:', request);
    console.log('Message sender:', sender);

    if (request.action === 'yVid') {
        console.log('YouTube video detected - yVid action');
        checker();
    } else if (request.action === 'yVidChange') {
        console.log('YouTube URL change was detected');
        checker();
    } else if (request.action === 'test') {
        console.log('Test message received in content script');
    }

    // Send a single response back regardless of action
    sendResponse({ received: true, action: request.action });
});

let originalRate = 1.0;
let adSpeedInterval = null;

function trySkipAd() {
  const skipBtn = document.querySelector('.ytp-skip-ad-button');
  if (skipBtn && skipBtn.offsetParent !== null) {
    skipBtn.click();
    console.log("👉 Skipped the ad!");
  }
}

function checker(){
    if (window.location.href.includes('youtube.com/watch?v=')) {
        const video = document.querySelector('video');
        const adShowing = isYouTubeAdShowing(DIV_CLASS_NAME_OF_AD);
    
        if (adShowing) {
          console.log("💥 Ad is showing");
    
          // Save original playbackRate once
          if (video && adSpeedInterval === null) {
            originalRate = video.playbackRate;
            video.playbackRate = 5.0;
            console.log("⚡ Set to 5x");
    
            adSpeedInterval = setInterval(() => {
              trySkipAd();
    
              const stillAd = isYouTubeAdShowing(DIV_CLASS_NAME_OF_AD);
              if (!stillAd && video) {
                clearInterval(adSpeedInterval);
                adSpeedInterval = null;
                video.playbackRate = originalRate;
                console.log("✅ Ad over. Restored to", originalRate, "x");
              }
            }, 700);
          }
        }
      }
}

setInterval(() => {
  if (window.location.href.includes('youtube.com/watch?v=')) {
    const video = document.querySelector('video');
    const adShowing = isYouTubeAdShowing(DIV_CLASS_NAME_OF_AD);

    if (adShowing) {
      console.log("💥 Ad is showing");

      // Save original playbackRate once
      if (video && adSpeedInterval === null) {
        originalRate = video.playbackRate;
        video.playbackRate = 5.0;
        console.log("⚡ Set to 5x");

        adSpeedInterval = setInterval(() => {
          trySkipAd();

          const stillAd = isYouTubeAdShowing(DIV_CLASS_NAME_OF_AD);
          if (!stillAd && video) {
            clearInterval(adSpeedInterval);
            adSpeedInterval = null;
            video.playbackRate = originalRate;
            console.log("✅ Ad over. Restored to", originalRate, "x");
          }
        }, 700);
      }
    }
  }
}, TIMEOUT_TIME_IN_MILLISECONDS);