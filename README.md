# Math Quiz App

A simple web application for testing students' understanding of math topics, specifically percentages.

## Features

- Student name entry and quiz start
- 10 multiple-choice questions on percentages
- Automatic marking with instant feedback
- Score display with corrections and explanations
- Data tracking using local storage
- Basic adaptive difficulty (random selection for MVP)
- Mobile-friendly interface

## File Structure

```
math-quiz-app/
├── index.html      # Main HTML file
├── styles.css      # CSS styling
├── script.js       # JavaScript logic and questions data
└── README.md       # This file
```

## How to Run Locally

1. Download or clone this project to your computer.
2. Open the `math-quiz-app` folder.
3. Double-click `index.html` to open in your web browser.
4. Alternatively, right-click `index.html` and select "Open with" your preferred browser.

The app will run directly in the browser without needing a server.

## How to Deploy for Free

### Using Vercel (Recommended)

1. Go to [vercel.com](https://vercel.com) and sign up for a free account.
2. Click "New Project" and import your GitHub repository (or upload the folder).
3. Vercel will automatically detect it as a static site and deploy it.
4. Your app will be live at a URL like `https://your-app-name.vercel.app`.

### Using GitHub Pages

1. Upload the `math-quiz-app` folder to a GitHub repository.
2. Go to repository Settings > Pages.
3. Select "Deploy from a branch" and choose `main` branch.
4. The app will be available at `https://yourusername.github.io/repository-name/`.

## Data Storage

Results are stored locally in the browser using localStorage. To view stored results:

- Open browser Developer Tools (F12)
- Go to Application/Storage > Local Storage
- Look for `quizResults` key

For production, consider integrating with Google Sheets or a simple backend.

## Future Improvements

- Add more topics (algebra, geometry, etc.)
- User authentication and teacher dashboard
- Question bank management
- Analytics and progress tracking
- Export results to CSV/PDF
- Multi-language support
- Offline capability with service workers

## Educational Notes

Questions are designed for middle school level (grades 6-8). All math is accurate and includes practical explanations.

## Technologies Used

- HTML5
- CSS3
- Vanilla JavaScript (ES6+)

No frameworks or build tools required for MVP.