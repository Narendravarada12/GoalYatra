# 🎯 GoalYatra – Smart Goal Tracking & Productivity Platform

GoalYatra is a full-stack goal management application built using the **MERN Stack (MongoDB, Express.js, React.js, and Node.js)**. It helps users create, organize, and monitor personal or professional goals through a modern, responsive, and user-friendly interface.

The platform enables users to stay focused by tracking progress, managing deadlines, and maintaining productivity in one centralized dashboard.

---

## 🌟 Features

### 👤 User Authentication
- Secure user registration and login
- Password encryption
- Protected routes using JWT Authentication
- User session management

### 🎯 Goal Management
- Create new goals
- Update existing goals
- Delete goals
- Mark goals as completed
- Set target dates and priorities
- Categorize goals

### 📊 Dashboard
- Overview of all goals
- Completed vs Pending goals
- Goal progress tracking
- Personalized dashboard

### 🔍 Search & Filter
- Search goals by title
- Filter by status
- Sort goals based on priority or deadline

### 📱 Responsive Design
- Mobile-friendly interface
- Tablet support
- Desktop optimized

---

# 🛠 Tech Stack

## Frontend
- React.js
- JavaScript (ES6+)
- HTML5
- CSS3
- Bootstrap / Tailwind CSS

## Backend
- Node.js
- Express.js

## Database
- MongoDB
- Mongoose ODM

## Authentication
- JSON Web Token (JWT)
- Bcrypt.js

## Development Tools
- Visual Studio Code
- Git
- GitHub
- Postman
- MongoDB Compass

---

# 📂 Project Structure

```
GoalYatra
│
├── client
│   ├── public
│   ├── src
│   │   ├── components
│   │   ├── pages
│   │   ├── services
│   │   ├── context
│   │   ├── assets
│   │   └── App.js
│   └── package.json
│
├── server
│   ├── config
│   ├── controllers
│   ├── middleware
│   ├── models
│   ├── routes
│   ├── utils
│   ├── server.js
│   └── package.json
│
├── README.md
└── .gitignore
```

---

# 🚀 Getting Started

## 1️⃣ Clone the Repository

```bash
git clone https://github.com/Narendravarada12/GoalYatra.git
```

## 2️⃣ Navigate to the Project

```bash
cd GoalYatra
```

---

## 3️⃣ Install Backend Dependencies

```bash
cd server
npm install
```

---

## 4️⃣ Install Frontend Dependencies

```bash
cd ../client
npm install
```

---

## 5️⃣ Configure Environment Variables

Create a `.env` file inside the **server** folder.

```env
PORT=5000

MONGODB_URI=your_mongodb_connection_string

JWT_SECRET=your_secret_key
```

---

## 6️⃣ Start Backend

```bash
cd server
npm start
```

---

## 7️⃣ Start Frontend

```bash
cd client
npm start
```

---

## 🌐 Application URLs

| Service | URL |
|----------|-----|
| Frontend | http://localhost:3000 |
| Backend | http://localhost:5000 |

---

# 📸 Screenshots

Add screenshots of:

- Home Page
- Login Page
- Registration Page
- Dashboard
- Create Goal
- Goal List
- Profile Page

---

# 📚 Key Learning Outcomes

This project demonstrates practical knowledge of:

- MERN Stack Development
- RESTful API Development
- CRUD Operations
- JWT Authentication
- Password Encryption using Bcrypt
- MongoDB Database Design
- React Components & Hooks
- Express.js Routing
- State Management
- Responsive UI Development
- Git & GitHub Version Control

---

# 🔮 Future Enhancements

- 📅 Calendar Integration
- 🔔 Email Notifications
- 📱 Progressive Web App (PWA)
- 📈 Goal Analytics Dashboard
- 🌙 Dark Mode
- 🤝 Team Goal Collaboration
- 🏆 Achievement Badges
- 📊 Productivity Reports

---

# 🤝 Contributing

Contributions are welcome.

1. Fork the repository
2. Create a new branch

```bash
git checkout -b feature-name
```

3. Commit your changes

```bash
git commit -m "Add new feature"
```

4. Push the branch

```bash
git push origin feature-name
```

5. Open a Pull Request

---

# 👨‍💻 Author

**Narendra Varma**

- GitHub: https://github.com/Narendravarada12

---

# 📄 License

This project is licensed under the MIT License.

---

# ⭐ Support

If you found this project useful, please consider giving it a **⭐ Star** on GitHub.

Your support is greatly appreciated!
