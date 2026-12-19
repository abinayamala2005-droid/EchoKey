# EchoKey

EchoKey is a Blind-Friendly Typing Assistant designed to help visually impaired users improve typing accuracy and independence through real-time audio feedback.

## Features

- Real-time audio feedback for every keystroke
- Spelling correction and word suggestions
- Stereo audio alerts for correct and incorrect typing
- Voice feedback for typed characters and words
- Standalone web application
- Chrome extension support for web applications

## Technologies Used

- HTML
- CSS
- JavaScript
- Web Speech API
- Web Audio API
- Dictionary API
- LocalStorage
- Chrome Extension (Manifest V3)

## How It Works

- User types using a keyboard without depending on visual feedback.
- Each key press is converted into audio feedback.
- Completed words are checked for spelling accuracy.
- Correct and incorrect words are identified using audio and stereo alerts.

## Testing

The application was tested using Google Chrome and Microsoft Edge with stereo headphones to validate:
- Character and word feedback
- Spelling detection
- Audio alerts
- Browser extension functionality

## Project Structure

EchoKey/
│
├── browser_extension/
│   ├── background.js
│   ├── content.js
│   ├── icon128.png
│   ├── icon16.png
│   ├── icon48.png
│   ├── manifest.json
│   ├── popup.html
│   └── popup.js
│
├── standalone-app/
│   ├── index.html
│   ├── script.js
│   └── style.css
│
└── README.md
