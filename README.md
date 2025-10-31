🧩 Account Registration — Full Stack Web Development (Task 1)
📘 Overview

This project is a secure user registration system built using HTML, CSS, JavaScript, Node.js, Express.js, and MongoDB.
It allows users to create an account with proper field validation and securely store their information in a database.
The goal of this task is to demonstrate full-stack integration — connecting a frontend form to a backend API with database connectivity.

**🚀 Features**

🧠 Interactive registration form
✅ Input validation for name, email, phone number, and password
🔒 Password confirmation check
🗃️ Data storage using MongoDB
⚙️ API integration between frontend and backend
🧾 Real-time response messages after registration

**🧰 Technologies Used**

**Frontend:**
    > HTML5
    > CSS3 (custom modern UI)
    > JavaScript (Form validation and API call)

**Backend:**
    > Node.js
    > Express.js
    > MongoDB (Mongoose ORM)
    > Body Parser & CORS

📁 **Folder Structure**
fullstack-task1/
│
├── frontend/
│   ├── index.html
│   ├── style.css
│   └── script.js
│
├── backend/
│   ├── server.js
|
└── .gitignore

**⚙️ Setup Instructions**
1️⃣ Clone the Repository
          >>>git clone https://github.com/<your-username>/fullstack-task1.git
          >>>cd fullstack-task1
2️⃣ Install Backend Dependenciescd backend
          >>> cd backend
          >>>npm install
3️⃣ Start MongoDB
   Make sure MongoDB is installed and running locally:    
          >>>mangod
4️⃣ Start the Backend Server    
          >>> node server.js
5️⃣ Run the Frontend
Open frontend/index.html in your browser.

**💾 Database**
>The project connects to a MongoDB database named userDB.
>You can view the stored users using the MongoDB shell:
          >>> use userDB
          >>>db.users.find().pretty()

**🧑‍💻 Developer **
Name: Sriveni Bingi
Role: MCA Student | Full Stack Developer Intern
Task: Task 1 — Secure Registration Form (Full Stack Development Internship)

**🏁 Outcome**
This project successfully demonstrates the integration between frontend and backend,focusing on secure user registration and real-time feedback,
forming the foundation for Task2(Login and Dashboard system).


    
