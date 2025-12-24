# Student Speaking Assessment Report

A functional prototype for displaying student speaking assessment scores with descriptive feedback.

## Features

- Display overall speaking score (out of 9)
- Show skill-wise scores with progress bars:
  - Pronunciation
  - Fluency
  - Vocabulary
  - Grammar
- Programmatic feedback generation based on overall score

## Project Structure

```
project/
├── data/
│   └── scores.json          # Score data storage
├── server/
│   └── index.js             # Express backend API
├── src/
│   ├── App.tsx              # React frontend component
│   ├── main.tsx             # React entry point
│   └── index.css            # Styles
├── package.json
└── README.md
```

## How to Run

### 1. Install Dependencies

```bash
npm install
```

### 2. Start the Backend Server

In one terminal window:

```bash
npm run server
```

The backend will start on `http://localhost:3001`

### 3. Start the Frontend

In another terminal window:

```bash
npm run dev
```

The frontend will start on `http://localhost:5173` (or another port if 5173 is busy)

### 4. View the Application

Open your browser and navigate to the URL shown in the terminal (typically `http://localhost:5173`)

## Where Scores Are Stored

All scores are stored in a local JSON file located at:

```
data/scores.json
```

The JSON structure contains:

```json
{
  "overallScore": 7,
  "pronunciation": 8,
  "fluency": 7,
  "vocabulary": 6,
  "grammar": 7
}
```

All scores must be between 0 and 9.

## How Feedback Logic Works

The feedback is generated programmatically based on the `overallScore` value using the following rules:

### Rule 1: Excellent Performance
- **Condition:** `overallScore >= 8`
- **Feedback:** "Excellent performance with strong control."

### Rule 2: Good Performance
- **Condition:** `overallScore >= 6 AND overallScore <= 7`
- **Feedback:** "Good performance with minor inaccuracies."

### Rule 3: Needs Improvement
- **Condition:** `overallScore < 6`
- **Feedback:** "Needs improvement."

### How It Updates Automatically

1. Edit the `data/scores.json` file to change the `overallScore` value
2. Refresh the browser page
3. The feedback will automatically update based on the new score

The feedback logic is implemented in the `getFeedback()` function in `src/App.tsx` (lines 34-42).

## API Endpoint

The backend provides one endpoint:

- **GET** `/api/scores`
  - Returns the JSON score data
  - URL: `http://localhost:3001/api/scores`

## Technology Stack

- **Frontend:** React with TypeScript, Tailwind CSS
- **Backend:** Node.js with Express
- **Data Storage:** Local JSON file
- **State Management:** React useState and useEffect hooks

## Modifying Scores

To test different scores and feedback:

1. Stop the frontend (Ctrl+C in the terminal)
2. Edit `data/scores.json` with your desired scores
3. Restart the frontend with `npm run dev`
4. The page will display the updated scores and feedback

Example score modifications:

**For "Excellent performance with strong control.":**
```json
{
  "overallScore": 8,
  "pronunciation": 9,
  "fluency": 8,
  "vocabulary": 8,
  "grammar": 8
}
```

**For "Needs improvement.":**
```json
{
  "overallScore": 5,
  "pronunciation": 5,
  "fluency": 5,
  "vocabulary": 4,
  "grammar": 6
}
```
