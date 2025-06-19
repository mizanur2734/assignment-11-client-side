Historical Artifacts Tracker (Client Side)

This is the client-side codebase for the project "Historical Artifacts Tracker", built using React (Vite), Tailwind CSS, and Firebase Authentication. The application is fully responsive, secure, and follows a clean UI/UX approach.

🌐 Live Site

Live URL: https://historical-artifacts-tra-20193.web.app/

🎯 Project Purpose

The purpose of this application is to create a platform where users can:

Explore and view historical artifacts

Add, update, or delete their own artifact submissions

Like and track favorite artifacts

Manage their artifact contributions

🚀 Key Features

✅ General

Fully responsive (mobile, tablet, desktop)

JWT-based protected routes

Dynamic route-based page title

404 Not Found page

Toast and SweetAlert notifications for feedback

🔐 Authentication

Email/password login

Google login

Form validation with password strength enforcement

Conditional navbar based on login status

📄 Pages Implemented

Home (with Banner, Featured Artifacts, Extra Sections)

All Artifacts Page

Artifact Details Page (Private)

Add Artifact Page (Private)

My Artifacts Page (Private)

Liked Artifacts Page (Private)

Update Artifact Page (Private)

Login & Register Pages

404 Not Found

💡 Special Features

Like button with toggle functionality and real-time DB sync

Search functionality on All Artifacts page (server-side search)

SweetAlert confirmation before deletion

Framer Motion animations

🔧 Technologies Used

React (Vite)

React Router DOM

Tailwind CSS

Firebase Authentication

SweetAlert2

JWT (for private route auth)

Framer Motion

React Helmet (for dynamic titles)

🔒 Environment Configuration

Firebase API keys are stored securely using .env file

Sample .env:

VITE_APIKEY=your_api_key
VITE_AUTHDOMAIN=your_project.firebaseapp.com
VITE_PROJECTID=your_project_id
VITE_STORAGEBUCKET=your_project.appspot.com
VITE_MESSAGINGSENDERID=your_sender_id
VITE_APPID=your_app_id

📦 NPM Packages Used

react-router-dom

firebase

sweetalert2

framer-motion

react-helmet-async

✍️ Commit Guideline

At least 15+ meaningful commits with clear, descriptive messages (e.g., feat: add login form validation, fix: correct like count update bug)

👨‍💻 Developer Notes

Hosted on Firebase (client)

Backend/server hosted on Vercel (see server repo)

Artifact data sourced/generated with dummy info

Designed to be clean, accessible, and recruiter-friendly