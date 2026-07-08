# Swetha S M - Personal Portfolio Website

A full-stack personal portfolio website showcasing projects, skills, and professional experience.

## Tech Stack

### Frontend
- React.js
- TailwindCSS
- shadcn/ui components
- Lucide icons

### Backend
- Node.js
- Express.js
- MongoDB (Mongoose)

### Deployment
- Frontend: Vercel
- Backend: Render/Heroku
- Database: MongoDB Atlas

## Project Structure

```
personal-portfolio/
├── frontend/          # React frontend application
├── backend/           # Express.js backend API
├── README.md          # Project documentation
└── .gitignore         # Git ignore rules
```

## Setup Instructions

### Frontend Setup
```bash
cd frontend
npm install
npm run dev
```

### Backend Setup
```bash
cd backend
npm install
# Create .env file with MONGODB_URI and PORT
npm run dev
```

## Features

- Responsive design for all devices
- Dynamic project showcase with database integration
- Skills and education timeline
- Contact information
- Interactive UI components
- RESTful API for data management

## Environment Variables

### Backend (.env)
```
MONGODB_URI=mongodb+srv://your-connection-string
PORT=5000
```

## Deployment

### Frontend (Vercel)
1. Connect GitHub repository
2. Set root directory to `frontend`
3. Deploy

### Backend (Render/Heroku)
1. Connect GitHub repository
2. Set root directory to `backend`
3. Add environment variables
4. Deploy
