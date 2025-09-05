MERN Screen Recorder App
This is a full-stack screen recording web application built using the MERN stack (MongoDB, Express, React, Node.js) and deployed with Vercel for the frontend and Render for the backend.
The app allows users to record their screen using the MediaRecorder API, view a live timer during recording, upload the recorded video to a backend server, and play it back through a responsive and accessible interface. 
Uploaded videos are stored in cloud storage (e.g., Cloudinary), and their URLs are saved in a SQL database for retrieval. 
The frontend is built with React 19 and Vite, while the backend uses Express with Multer for handling file uploads. The project is tested using Thunder Client and RapidAPI Client, and supports local development with simple setup commands.

To run locally, clone the repository, install dependencies in both the frontend and backend folders, and start the servers using npm run dev and node server.js respectively. Environment variables such as VITE_API_URL, CLOUDINARY_URL, and DATABASE_URL should be configured appropriately
The full source code is available at https://github.com/Dhivyabj/mern-screen-recorder, and the project is licensed under MIT.


 Features
- Record screen using MediaRecorder API
- Live timer during recording
- Upload recorded video to backend
- Store video URL in SQL database
- Playback uploaded recordings
- Responsive UI with accessibility support





