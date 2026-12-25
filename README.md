# 🏏 Krikbuzz Live – Real-Time Cricket Match Centre

## 📌 Project Overview

Krikbuzz Live is a MERN Stack-based real-time cricket match centre that allows cricket fans to follow live match scores, ball-by-ball commentary and match updates.

The application provides user authentication, a live scoreboard, an admin dashboard and real-time communication using WebSockets. It is designed to provide an engaging cricket experience with scope for AI-powered commentary, predictions, fan chat and match-related questions.

## 🚀 Key Features

- Live cricket match scoreboard
- Automatic ball-by-ball updates
- Real-time updates using WebSocket
- Demo cricket match simulator
- User registration and login
- JWT-based authentication
- Password hashing using bcrypt
- Protected user and admin routes
- Admin dashboard
- User management
- MongoDB Atlas integration

### Planned / Additional Features

- AI-generated cricket commentary
- Ask the Match (AI-powered Q&A)
- Match predictions
- Fan leaderboard
- Fan chat with AI moderation
- Reconnection and missed-ball recovery

## 🛠️ Technology Stack

### Frontend
- React.js
- HTML5
- CSS3
- JavaScript
- Vite

### Backend
- Node.js
- Express.js
- REST APIs
- WebSocket

### Database
- MongoDB Atlas
- Mongoose

### Authentication
- JSON Web Token (JWT)
- bcrypt.js

### Development Tools
- Visual Studio Code
- Postman
- Git and GitHub

## 📂 Project Structure

```text
krikbuzz-live/
│
├── backend/
│   ├── config/
│   ├── middleware/
│   ├── models/
│   ├── routes/
│   ├── simulator/
│   ├── .env.example
│   ├── package.json
│   └── server.js
│
├── frontend/
│   ├── src/
│   │   ├── components/
│   │   ├── pages/
│   │   └── App.jsx
│   ├── package.json
│   └── index.html
│
├── .gitignore
├── README.md
└── ARCHITECTURE.md
```

## ⚙️ Installation and Setup

### 1. Clone the repository

```bash
git clone https://github.com/YOUR_USERNAME/krikbuzz-live.git
cd krikbuzz-live
```

### 2. Backend installation

```bash
cd backend
npm install
```

Create a `.env` file inside the backend folder.

```env
PORT=5000
MONGO_URI=your_mongodb_connection_string
JWT_SECRET=your_jwt_secret
```

Start the backend:

```bash
npm start
```

### 3. Frontend installation

Open another terminal:

```bash
cd frontend
npm install
npm run dev
```

Open the local frontend URL displayed by Vite, usually:

```text
http://localhost:5173
```

## 🔐 Environment Variables

Never commit actual passwords, database credentials or secret keys.

Create `.env.example` in the backend folder:

```env
PORT=5000
MONGO_URI=your_mongodb_connection_string
JWT_SECRET=your_jwt_secret
```

Use your actual environment variables in the private `.env` file.

## 👤 Test Login Credentials

Use the following placeholders after creating test accounts in the application.

| Role | Email | Password |
|---|---|---|
| Admin | [Admin test email] | [Admin test password] |
| User | [User test email] | [User test password] |

Do not publish real personal credentials. Create dedicated demo accounts for evaluation.

## 📊 Feature Status

| Feature | Status |
|---|---|
| React frontend | Implemented |
| Express backend | Implemented |
| MongoDB Atlas | Implemented |
| User authentication | Implemented |
| JWT authorization | Implemented |
| Admin dashboard | Implemented |
| Live scoreboard | Implemented |
| Ball-by-ball feed | Implemented |
| WebSocket updates | Implemented |
| Ball simulator | Implemented |
| AI commentary | Pending integration/verification |
| Ask the Match | Pending integration/verification |
| Predictions | Pending integration/verification |
| Fan leaderboard | Pending integration/verification |
| Fan chat | Pending integration/verification |

Update the status after testing each feature.

## 🧪 Testing

The following areas should be tested before submission:

1. User registration and login.
2. Invalid login credentials.
3. Protected route access.
4. Admin authentication and authorization.
5. Live scoreboard updates.
6. Ball-by-ball data persistence.
7. WebSocket connection and reconnection.
8. MongoDB database connectivity.
9. Mobile responsiveness.
10. Application availability through the deployed URL.

### Test Log

- Local frontend and backend startup: [Pass/Fail]
- MongoDB connection: [Pass/Fail]
- User authentication: [Pass/Fail]
- Live score updates: [Pass/Fail]
- WebSocket testing: [Pass/Fail]
- Deployment testing: [Pass/Fail]

## 🤖 AI Usage Log

AI tools were used as development assistance for:

- Understanding project architecture.
- Debugging and resolving programming errors.
- Learning React, Node.js and MongoDB concepts.
- Reviewing code and improving implementation.
- Preparing project documentation.

AI-assisted code was reviewed and tested as part of the development process.

**AI integration in the application:** Update this section with the actual provider, model and implemented features if Gemini, Groq, OpenRouter or another LLM is integrated.

## 🔮 Future Enhancements

- Integration with live cricket data APIs.
- AI-powered match predictions.
- Intelligent ball-by-ball commentary.
- Real-time fan discussions.
- Player performance analytics.
- Multiple simultaneous cricket matches.
- Improved mobile experience.

## 👩‍💻 Developer

**Mandi Mayuri**

GitHub: https://github.com/mandiMayuri

## 🏆 Competition

**India AI Open – Round 2**

Track: Full Stack Developer – Build

Project: Krikbuzz Live

## 📄 License

Developed for educational and project demonstration purposes.
