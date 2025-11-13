# 🌍 Family Travel Tracker

A **Family Travel Tracker** web application built using **EJS, Express.js, Node.js, HTML, CSS, and PostgreSQL**.  
It allows users to track which countries each family member has visited, with personalized colors for each user.

---

## 🚀 Features
- Add and switch between multiple users  
- Assign each user a unique color  
- Add and view visited countries  
- Data stored securely in PostgreSQL  
- EJS templates for clean UI rendering  

---

## 🛠️ Tech Stack
- **Frontend:** EJS, HTML, CSS  
- **Backend:** Node.js, Express.js  
- **Database:** PostgreSQL  
- **Environment Variables:** dotenv  

---

## ⚙️ Installation and Setup

To run this project on your local system:

1. **Clone the repository**
   ```bash
   git clone https://github.com/yourusername/family-travel-tracker.git

2. **Open the project folder**
cd family-travel-tracker

3. **Install all dependencies**
npm install


4. **Create a .env file in the root directory and add your PostgreSQL configuration as follows:**

DB_USER=postgres
DB_HOST=localhost
DB_NAME=world
DB_PASSWORD=yourpassword
DB_PORT=5432


**Database Setup**

Table 1: users

CREATE TABLE users (
  id SERIAL PRIMARY KEY,
  name TEXT,
  color TEXT
);


Table 2: visited_countries

CREATE TABLE visited_countries (
  id SERIAL PRIMARY KEY,
  country_code VARCHAR(2),
  user_id INTEGER REFERENCES users(id)
);


**Project Structure**

family-travel-tracker/
├── public/              # Static files (CSS, images)
├── views/               # EJS templates
├── index.js             # Main server file
├── package.json
├── .env                 # Environment variables (not uploaded)
├── .gitignore           # Files to ignore
└── README.md


**Author**

Shaiju Raju
Built with ❤️ using Node.js, Express.js, EJS, and PostgreSQL.