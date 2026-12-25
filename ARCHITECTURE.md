# Krikbuzz Live – System Architecture

## 1. Project Overview

Krikbuzz Live is a real-time cricket match centre developed using the MERN stack. It provides live cricket scores, ball-by-ball updates, user authentication and an admin dashboard.

The application uses WebSocket communication to deliver live match updates to connected users and MongoDB Atlas for persistent data storage.

## 2. Technology Architecture

| Layer | Technology |
|---|---|
| Frontend | React.js, HTML, CSS, JavaScript |
| Backend | Node.js, Express.js |
| Database | MongoDB Atlas |
| ODM | Mongoose |
| Real-time communication | WebSocket |
| Authentication | JWT |
| Password security | bcrypt.js |
| Development | VS Code, Postman, GitHub |

## 3. System Architecture Diagram

```mermaid
flowchart TD
    A[User / Admin] --> B[React Frontend]
    B --> C[Express REST API]
    B <--> D[WebSocket Connection]
    C --> E[Authentication Middleware]
    E --> F[Backend Services]
    F --> G[(MongoDB Atlas)]
    H[Ball Simulator] --> F
    F --> D
    D --> B
    I[AI Service - Planned] --> F
```

### Architecture Explanation

1. Users access the application through the React frontend.
2. The frontend communicates with the backend through REST APIs.
3. JWT middleware verifies authenticated requests.
4. Express handles application logic and database operations.
5. MongoDB Atlas stores user and match-related information.
6. The ball simulator generates demo match deliveries.
7. WebSocket distributes live updates to connected users.
8. An AI service can provide commentary, match questions and moderation when integrated.

## 4. Main Modules

### 4.1 User Module
- User registration.
- User login.
- Password hashing.
- JWT authentication.

### 4.2 Live Match Module
- Displays India vs Australia demo match.
- Shows current score and overs.
- Displays ball-by-ball updates.
- Receives live updates through WebSocket.

### 4.3 Ball Simulator Module
- Generates automatic cricket deliveries.
- Updates match scores.
- Stores ball information in MongoDB.
- Broadcasts updates to connected clients.

### 4.4 Admin Module
- Admin authentication and authorization.
- Dashboard statistics.
- Total registered users.
- Total recorded deliveries.
- User management.

### 4.5 AI Module – Planned
- AI-generated commentary.
- Ask the Match question-answering feature.
- Fan chat moderation.
- Match insights and predictions.

## 5. Database Design

The application uses MongoDB Atlas as its database.

### User Collection

| Field | Description |
|---|---|
| _id | Unique user ID |
| name | User name |
| email | User email |
| password | Hashed password |
| role | User or admin |

### Ball Collection

| Field | Description |
|---|---|
| _id | Unique ball record ID |
| matchId | Match identifier |
| over | Over information |
| runs | Runs scored |
| createdAt | Delivery creation timestamp |

The exact field names should match the Mongoose schemas in the implementation.

### Future Collections

- Predictions
- Chat messages
- Leaderboard records

These collections should be added when their corresponding features are implemented.

## 6. API Architecture

The Express backend provides REST API endpoints.

| Module | Responsibility |
|---|---|
| Authentication | Registration and login |
| Match | Match information |
| Admin | Dashboard and user management |
| Health Check | Backend status |

Authentication uses JWT tokens. Protected routes verify the token before allowing access.

Refer to the backend route files for the exact endpoint paths and HTTP methods.

## 7. WebSocket Communication Flow

1. A user opens the live match page.
2. The frontend establishes a WebSocket connection.
3. The backend simulator generates a new delivery.
4. The delivery is stored in MongoDB.
5. The backend broadcasts the update to connected clients.
6. React updates the scoreboard and ball-by-ball feed.
7. If a user disconnects, the frontend reconnects and should retrieve missed deliveries through a backend API.

## 8. Data Flow

```mermaid
flowchart TD
    A[Ball Simulator] --> B[Generate Delivery]
    B --> C[Update Match Data]
    C --> D[Save to MongoDB]
    D --> E[WebSocket Broadcast]
    E --> F[Connected Users]
    F --> G[Update Live Scoreboard]
```

## 9. Security

- Passwords are hashed using bcrypt.js.
- JWT provides authentication.
- Protected routes restrict unauthorized access.
- Admin-only middleware protects administrative operations.
- Environment variables store database credentials and secret keys.
- Sensitive environment files are excluded from GitHub.

## 10. Technical Decisions and Trade-offs

### React.js
Used to create reusable UI components and update the scoreboard dynamically.

### Express.js
Used to build REST APIs and handle backend requests.

### MongoDB Atlas
Provides cloud-based document storage for application data.

### WebSocket
Used for real-time communication instead of repeatedly polling the server.

### JWT
Provides stateless authentication for protected API requests.

### Trade-offs
- WebSocket requires reconnection handling when network connectivity is lost.
- MongoDB requires appropriate indexing as match data grows.
- A demo simulator provides continuous sample data but is not a replacement for a real cricket data provider.
- AI integration requires an external model provider and introduces API cost and latency.

## 11. Future Enhancements

- AI-powered commentary and match Q&A.
- Real cricket data API integration.
- Match predictions and leaderboard.
- Real-time fan chat.
- AI-based chat moderation.
- Multiple simultaneous matches.
- Improved reconnect and missed-ball recovery.

## 12. Conclusion

Krikbuzz Live combines React, Node.js, Express.js, MongoDB and WebSocket technology to create a real-time cricket match centre. The architecture supports live match updates, authentication, persistent storage and future AI-powered features.