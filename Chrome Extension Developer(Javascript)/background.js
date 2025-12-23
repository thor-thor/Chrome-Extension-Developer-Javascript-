// Job Application AutoFiller - Background Service Worker

// Handle extension installation
chrome.runtime.onInstalled.addListener((details) => {
  if (details.reason === 'install') {
    console.log('Job Application AutoFiller extension installed');
    
    // Set default values in storage
    chrome.storage.sync.set({
      fullName: '',
      email: '',
      phone: '',
      skills: ''
    });
    
    // Open welcome page or show notification
    chrome.action.setBadgeText({ text: 'NEW' });
    setTimeout(() => {
      chrome.action.setBadgeText({ text: '' });
    }, 3000);
  } else if (details.reason === 'update') {
    console.log('Job Application AutoFiller extension updated');
  }
});

// Handle messages from content scripts or popup
chrome.runtime.onMessage.addListener((request, sender, sendResponse) => {
  if (request.action === 'getTabInfo') {
    // Get current tab information
    chrome.tabs.query({ active: true, currentWindow: true }, (tabs) => {
      if (tabs.length > 0) {
        sendResponse({
          url: tabs[0].url,
          title: tabs[0].title
        });
      }
    });
    return true; // Keep message channel open for async response
  }
  
  if (request.action === 'openOptions') {
    // Open options page if needed in the future
    chrome.tabs.create({ url: chrome.runtime.getURL('chromeoptions.html') });
  }
});

// Handle.runtime.getURL(' extension icon clicks
chrome.action.onClicked.addListener((tab) => {
  // This will only be called if there's no popup
  // Since we have a popup, this won't be used, but keeping for future expansion
  console.log('Extension icon clicked on:', tab.url);
});

// Periodic cleanup and maintenance
setInterval(() => {
  // Clean up any expired data or perform maintenance tasks
  chrome.storage.local.get(null, (items) => {
    // Remove any old temporary data if needed
    const now = Date.now();
    const expirationTime = 24 * 60 * 60 * 1000; // 24 hours
    
    Object.keys(items).forEach(key => {
      if (key.startsWith('temp_') && items[key].timestamp) {
        if (now - items[key].timestamp > expirationTime) {
          chrome.storage.local.remove(key);
        }
      }
    });
  });
}, 60 * 60 * 1000); // Check every hour

// Handle context menu if needed (can be added later)
chrome.runtime.onStartup.addListener(() => {
  console.log('Job Application AutoFiller extension started');
});