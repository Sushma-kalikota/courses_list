# CourseConnect

A React application that allows users to browse available courses and submit enquiries for a specific course.

## Features
- Browse a list of courses fetched from a JSON Server backend
- View course details via dynamic routing (React Router, useParams)
- Submit an enquiry form (name, email, message) linked to a specific course
- Real-time form handling using React Hooks (useState, useEffect)

## Tech Stack
- React.js
- React Router (useNavigate, useParams)
- Axios
- JSON Server (mock backend)
- CSS

## Setup Instructions
1. Clone the repo
2. Run `npm install`
3. Start the mock backend: `npx json-server --watch db.json`
4. Start the React app: `npm start`

## Future Improvements
- Add form validation
- Add loading/error states for API calls
- Deploy live demo
  
