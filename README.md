# Chat App (MERN + TS)

A simple real-time chat application built to demonstrate proficiency with the MERN stack, TypeScript, and Redux Toolkit.

## 🛠️ Tech Stack
- **Frontend:** React, TypeScript, Redux Toolkit, Material-UI
- **Backend:** Node.js, Express
- **Database:** MongoDB
- **Real-time:** Socket.io

## 🚀 Features
- User authentication (JWT)
- Real-time messaging
- Responsive design with Material-UI

## 📂 Client Structure
```text
client/
 ├── src/
 │ ├── assets/ # Images and static assets
 │ ├── components/
 │ │ └── auth/ # Authentication-related components
 │ ├── middleware/ # React Router middleware (guards, redirects)
 │ ├── pages/ # Page components mapped to routes │
 ├── redux/
 │ │ ├── slices/ # Redux Toolkit slices
 │ │ │ ├── authSlice.ts
 │ │ │ └── userSlice.ts
 │ │ ├── hooks.ts # Typed Redux hooks (useAppDispatch, etc.)
 │ │ └── store.ts # Redux store configuration
 │ ├── services/ # API calls and server interactions
 │ │ └── api.ts
 │ ├── types/ # TypeScript interfaces and types
 │ ├── App.tsx # Main component with Router Provider
 │ ├── main.tsx # Entry point with Redux Store Provider
 │ └── router.ts # Route definitions
```

## 📂 Server Structure
```text
server/
 ├── controllers/           # API endpoint controllers
 │   └── authController.js
 ├── models/                # MongoDB schema definitions
 │   └── User.js
 ├── routes/                # API endpoint routes
 │   └── authRoute.js
 ├── services/              # Server-side logic and API calls
 │   └── authService.js
 ├── app.js                 # Entry point with Express app configuration
 └── index.js               # Entry point with server startup logic
```
## 🚀 Getting Started

### Prerequisites

Before you begin, ensure you have the following installed:
- **Node.js** - [Download here](https://nodejs.org/)
- **MongoDB** - [Local installation](https://www.mongodb.com/try/download/community) or use [MongoDB Atlas](https://www.mongodb.com/atlas) (cloud)
- **Git** - [Download here](https://git-scm.com/)

### Installation

1. **Clone the repository**
   ```bash
   git clone https://github.com/YOUR_USERNAME/chat-demo.git
   cd chat-demo```
2. **Set up the Server**
    ```bash
    cd server
    npm install
    # Create a .env file in the server folder using the .env.example file as a template
    npm run dev```
3. **Set up Client**
    ```bash
    cd client
    npm install
    # Create a .env file in the server folder using the .env.example file as a template
    npm run dev```