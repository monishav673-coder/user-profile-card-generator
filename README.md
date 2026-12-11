# User Profile Card Generator
#Live Websie
https://user-profile-card-generator-x113.onrender.com
## Project Description
A simple web application that allows users to create a profile card by entering their name, bio, and image URL.

The form sends data to a Flask backend using a POST request. The backend validates the input and returns JSON. The frontend displays a formatted profile card.

## Technologies Used
- HTML
- CSS
- JavaScript
- Python
- Flask

## Features
- User name input
- Bio input
- Image URL input
- Server-side validation
- JSON POST request
- Profile card generation
- Safe display of HTML input as text
- Clear error messages

## Setup Instructions

1. Install Python.
2. Install Flask:

   pip install flask

3. Clone the repository:

   git clone YOUR_GITHUB_REPOSITORY_URL

4. Open the project folder.
5. Run the application:

   python app.py

6. Open in your browser:

   http://127.0.0.1:5000

## Validation
- All fields are required.
- Bio maximum length is 200 characters.
- Image URL must start with https://.
- Invalid input returns HTTP 400.

## Screenshots

### Valid Submission
![Valid Profile](screenshots/valid.png)

### Invalid Submission
![Invalid Submission](screenshots/invalid.png)
