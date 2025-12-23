// Job Application AutoFiller - Popup Script

document.addEventListener('DOMContentLoaded', function() {
  const autofillBtn = document.getElementById('autofillBtn');
  const statusDiv = document.getElementById('status');
  const fullNameInput = document.getElementById('fullName');
  const emailInput = document.getElementById('email');
  const phoneInput = document.getElementById('phone');
  const skillsInput = document.getElementById('skills');

  // Load saved data from storage
  chrome.storage.sync.get(['fullName', 'email', 'phone', 'skills'], function(result) {
    if (result.fullName) fullNameInput.value = result.fullName;
    if (result.email) emailInput.value = result.email;
    if (result.phone) phoneInput.value = result.phone;
    if (result.skills) skillsInput.value = result.skills;
  });

  // Save data to storage when inputs change
  [fullNameInput, emailInput, phoneInput, skillsInput].forEach(input => {
    input.addEventListener('input', function() {
      const data = {
        fullName: fullNameInput.value,
        email: emailInput.value,
        phone: phoneInput.value,
        skills: skillsInput.value
      };
      chrome.storage.sync.set(data);
    });
  });

  autofillBtn.addEventListener('click', function() {
    const userData = {
      fullName: fullNameInput.value.trim(),
      email: emailInput.value.trim(),
      phone: phoneInput.value.trim(),
      skills: skillsInput.value.trim()
    };

    // Validate required fields
    if (!userData.fullName || !userData.email) {
      showStatus('Please fill in at least your full name and email', 'error');
      return;
    }

    // Get the current active tab
    chrome.tabs.query({ active: true, currentWindow: true }, function(tabs) {
      if (tabs.length === 0) {
        showStatus('No active tab found', 'error');
        return;
      }

      const activeTab = tabs[0];
      
      // Check if we're on a valid page (not chrome:// pages)
      if (activeTab.url.startsWith('chrome://') || activeTab.url.startsWith('chrome-extension://')) {
        showStatus('Cannot autofill on Chrome internal pages', 'error');
        return;
      }

      // Send message to content script to fill the form
      chrome.tabs.sendMessage(activeTab.id, {
        action: 'autofillForm',
        userData: userData
      }, function(response) {
        if (chrome.runtime.lastError) {
          showStatus('Error: ' + chrome.runtime.lastError.message, 'error');
        } else if (response && response.success) {
          showStatus('Form filled successfully!', 'success');
        } else {
          showStatus('No form fields found to fill', 'error');
        }
      });
    });
  });

  function showStatus(message, type) {
    statusDiv.textContent = message;
    statusDiv.className = 'status ' + type;
    statusDiv.style.display = 'block';
    
    // Hide status after 3 seconds
    setTimeout(() => {
      statusDiv.style.display = 'none';
    }, 3000);
  }
});