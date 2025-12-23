# Job Application AutoFiller - Chrome Extension (Manifest V3)

A Chrome extension that automatically fills job application forms with one click, saving time and reducing repetitive data entry.

## Features

- **One-Click Autofill**: Fill common job application fields instantly
- **Smart Field Detection**: Automatically detects and fills:
  - Full Name
  - Email Address  
  - Phone Number
  - Skills/Experience
- **User-Friendly Interface**: Clean popup with input fields to store your information
- **Data Persistence**: Your information is saved locally and remembered across sessions
- **Manifest V3 Compliant**: Built using the latest Chrome extension standards

## Installation

### Method 1: Load as Unpacked Extension (Development)

1. **Download/Clone** this project to your local machine
2. **Open Chrome** and navigate to `chrome://extensions/`
3. **Enable Developer Mode** (toggle in top-right corner)
4. **Click "Load unpacked"** and select the project folder
5. **Pin the extension** to your toolbar for easy access

### Method 2: Package and Install (Production)

1. **Zip the project folder** (excluding development files like `create_icons.py`)
2. **Go to Chrome Extensions** (`chrome://extensions/`)
3. **Enable Developer Mode**
4. **Click "Pack extension"** and select your zipped file
5. **Install the generated .crx file**

## Usage

### First Time Setup

1. **Click the extension icon** in your Chrome toolbar
2. **Fill in your information** in the popup:
   - Full Name (required)
   - Email Address (required)
   - Phone Number (optional)
   - Skills/Experience (optional)
3. **Click "Autofill Form"** to save your information

### Using the Extension

1. **Navigate to any job application website**
2. **Click the extension icon** to open the popup
3. **Verify your information** is correct
4. **Click "Autofill Form"**
5. **Watch as the extension automatically fills detected form fields**

## Supported Form Elements

The extension can detect and fill:

- **Input fields** of type: `text`, `email`, `tel`, `number`
- **Textarea elements** for longer text fields
- **Fields with various naming conventions**:
  - Name fields: "name", "full name", "first name", "last name"
  - Email fields: "email", "e-mail", "mail address"
  - Phone fields: "phone", "telephone", "mobile", "cell"
  - Skills fields: "skills", "experience", "background", "summary"

## File Structure

```
job-application-autofiller/
├── manifest.json          # Extension configuration (Manifest V3)
├── popup.html            # Extension popup interface
├── popup.js              # Popup functionality and user data handling
├── content.js            # Form detection and filling logic
├── background.js         # Service worker for extension lifecycle
├── icons/                # Extension icons
│   ├── icon16.png        # 16x16 icon for toolbar
│   ├── icon48.png        # 48x48 icon for extensions page
│   └── icon128.png       # 128x128 icon for Chrome Web Store
└── README.md             # This file
```

## Technical Details

### Permissions

- `activeTab`: Access to the currently active tab for form filling
- `storage`: Save user information locally across sessions
- `<all_urls>`: Access to all websites to detect and fill forms

### Architecture

- **Manifest V3**: Latest Chrome extension standard
- **Service Worker**: Background script for extension management
- **Content Scripts**: DOM manipulation for form filling
- **Popup Interface**: User-friendly form for data input

## Testing

### Manual Testing Steps

1. **Load the extension** following installation instructions
2. **Test popup functionality**:
   - Click extension icon
   - Enter test data in all fields
   - Verify data is saved
3. **Test form detection**:
   - Navigate to a job application site
   - Look for common form fields (name, email, phone)
   - Click "Autofill Form" button
4. **Verify autofill**:
   - Check that fields are filled correctly
   - Test on multiple job sites
5. **Test edge cases**:
   - Try on sites without forms
   - Test with incomplete data

### Test Sites

The extension works best on sites with standard form fields:
- Company career pages
- Job boards (LinkedIn, Indeed, etc.)
- Application tracking systems
- Generic contact forms

## Troubleshooting

### Common Issues

**Extension not filling forms:**
- Ensure you're on a job application page with form fields
- Check that your name and email are filled in the popup
- Verify the extension has permissions for the site

**Fields not detected:**
- Try refreshing the page and clicking autofill again
- Some sites use custom form structures that may not be detected
- Ensure form fields are standard HTML input elements

**Popup not opening:**
- Check if the extension is enabled in `chrome://extensions/`
- Try disabling and re-enabling the extension
- Restart Chrome if needed

### Debug Information

To debug extension issues:

1. **Open Chrome DevTools** on any page
2. **Go to Extensions tab** (more tools > extensions)
3. **Find "Job Application AutoFiller"**
4. **Click "background page"** to see service worker logs
5. **Check console for errors**

## Privacy & Security

- **Local Storage Only**: Your data is stored locally in your browser
- **No External Servers**: No data is sent to external servers
- **No Tracking**: The extension does not track your usage
- **Secure**: Follows Chrome extension security best practices

## Future Enhancements

Potential improvements for future versions:
- Multiple user profiles
- Custom field mapping
- Export/import functionality
- Support for more field types
- Integration with resume parsers

## Development

### Prerequisites
- Chrome browser
- Basic knowledge of JavaScript and HTML

### Building
1. No build process required - pure HTML/CSS/JavaScript
2. All dependencies are included
3. Ready to load as unpacked extension

### Contributing
1. Fork the repository
2. Make your changes
3. Test thoroughly
4. Submit a pull request

## License

This project is open source and available under the MIT License.

## Support

For issues, questions, or contributions:
- Check the troubleshooting section
- Review the code comments for technical details
- Test on different job application sites

---

**Note**: This extension is designed to work with standard HTML form elements. Some websites may use custom form implementations that could affect compatibility.