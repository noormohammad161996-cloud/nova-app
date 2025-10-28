🚀 Nova App — Dockerized Full Stack Project
📘 Overview

Nova App is a simple full-stack web application built with:

🧠 Flask (Python) for the backend

⚡ Node.js (Express) for the frontend

🐳 Fully containerized using Docker and Docker Compose

It demonstrates how to connect a frontend and backend running in separate containers.

🧱 Project Structure
NOVA-APP/
│
├── backend/
│   ├── app.py
│   ├── Dockerfile
│   └── requirements.txt
│
├── frontend/
│   ├── app.js
│   ├── Dockerfile
│   └── package.json
│
├── docker-compose.yaml
└── .gitignore


⚙️ How to Run the Project

Clone the repository

git clone https://github.com/noormohammad161996-cloud/nova-app.git
cd nova-app


Build and start containers

docker compose up --build


Access the app

🌐 Frontend → http://localhost:3000

⚙️ Backend → http://localhost:5000


🧩 Features

Node.js frontend connected to Flask backend

Dockerized for easy setup

Automatic build with docker-compose

.gitignore included to exclude unnecessary files

🛠️ Tech Stack

Frontend: Node.js

Backend: Flask (Python)

Containerization: Docker, Docker Compose


🧑‍💻 Developer

Noor Mohammad
💼 Ex-Mainframe Developer | Transitioning into DevOps
🌐 GitHub Profile:- noormohammad161996-cloud