// Job Application AutoFiller - Content Script

// Listen for messages from the popup script
chrome.runtime.onMessage.addListener((request, sender, sendResponse) => {
  if (request.action === 'autofillForm') {
    try {
      const userData = request.userData;
      const filledFields = fillJobApplicationForm(userData);
      
      sendResponse({
        success: true,
        filledFields: filledFields,
        message: `Successfully filled ${filledFields} field(s)`
      });
    } catch (error) {
      console.error('Error autofilling form:', error);
      sendResponse({
        success: false,
        error: error.message
      });
    }
    return true; // Keep the message channel open for async response
  }
});

function fillJobApplicationForm(userData) {
  let filledCount = 0;
  
  // Find all input fields on the page
  const inputFields = document.querySelectorAll('input[type="text"], input[type="email"], input[type="tel"], input[type="number"], textarea');
  
  inputFields.forEach(field => {
    const fieldType = getFieldType(field);
    
    if (fieldType === 'name' && userData.fullName) {
      if (fillField(field, userData.fullName)) filledCount++;
    } else if (fieldType === 'email' && userData.email) {
      if (fillField(field, userData.email)) filledCount++;
    } else if (fieldType === 'phone' && userData.phone) {
      if (fillField(field, userData.phone)) filledCount++;
    } else if (fieldType === 'skills' && userData.skills) {
      if (fillField(field, userData.skills)) filledCount++;
    }
  });
  
  return filledCount;
}

function getFieldType(field) {
  const label = getFieldLabel(field);
  const placeholder = (field.placeholder || '').toLowerCase();
  const name = (field.name || '').toLowerCase();
  const id = (field.id || '').toLowerCase();
  const ariaLabel = (field.getAttribute('aria-label') || '').toLowerCase();
  
  const text = `${label} ${placeholder} ${name} ${id} ${ariaLabel}`;
  
  // Email field detection
  if (field.type === 'email' || 
      text.includes('email') || 
      text.includes('e-mail') ||
      text.includes('mail address')) {
    return 'email';
  }
  
  // Phone field detection
  if (field.type === 'tel' || 
      text.includes('phone') || 
      text.includes('telephone') || 
      text.includes('mobile') ||
      text.includes('cell') ||
      text.includes('contact number')) {
    return 'phone';
  }
  
  // Name field detection
  if (text.includes('name') || 
      text.includes('full name') || 
      text.includes('first name') ||
      text.includes('last name') ||
      text.includes('fullname')) {
    return 'name';
  }
  
  // Skills/Experience field detection
  if (text.includes('skill') || 
      text.includes('experience') || 
      text.includes('background') ||
      text.includes('summary') ||
      text.includes('about') ||
      field.tagName === 'TEXTAREA') {
    return 'skills';
  }
  
  return 'unknown';
}

function getFieldLabel(field) {
  // Try to find associated label
  let labelText = '';
  
  // Method 1: Label element associated with the field
  const label = document.querySelector(`label[for="${field.id}"]`);
  if (label) {
    labelText = label.textContent || label.innerText || '';
  }
  
  // Method 2: Parent label element
  if (!labelText) {
    const parentLabel = field.closest('label');
    if (parentLabel) {
      labelText = parentLabel.textContent || parentLabel.innerText || '';
    }
  }
  
  // Method 3: Look for nearby text that might be a label
  if (!labelText) {
    const previousSibling = field.previousElementSibling;
    if (previousSibling && (previousSibling.tagName === 'SPAN' || previousSibling.tagName === 'DIV')) {
      labelText = previousSibling.textContent || previousSibling.innerText || '';
    }
  }
  
  return labelText.toLowerCase().trim();
}

function fillField(field, value) {
  try {
    // Focus on the field first
    field.focus();
    
    // Clear existing value
    field.value = '';
    
    // Set the new value
    field.value = value;
    
    // Trigger events to ensure the field recognizes the change
    field.dispatchEvent(new Event('input', { bubbles: true }));
    field.dispatchEvent(new Event('change', { bubbles: true }));
    field.dispatchEvent(new Event('blur', { bubbles: true }));
    
    // Also try setting via setAttribute for better compatibility
    field.setAttribute('value', value);
    
    return true;
  } catch (error) {
    console.error('Error filling field:', error);
    return false;
  }
}

// Add visual feedback when form is being filled
function addVisualFeedback() {
  const style = document.createElement('style');
  style.textContent = `
    .autofill-highlight {
      background-color: #e8f5e8 !important;
      border: 2px solid #4CAF50 !important;
      transition: all 0.3s ease !important;
    }
  `;
  document.head.appendChild(style);
}

// Call addVisualFeedback when script loads
addVisualFeedback();