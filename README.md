# HRMS Lite

HRMS Lite is a lightweight Human Resource Management System built with a modern full-stack architecture.  
It allows organizations to manage employees, authentication, and core HR operations efficiently.

---

## 🚀 Tech Stack

### Backend
- Python
- FastAPI
- PostgreSQL
- SQLAlchemy
- Pydantic

### Frontend
- React
- Vite
- Axios
- Modern UI Components

### Deployment
- Backend: Render
- Frontend: Netlify
- Database: PostgreSQL (Render)

---

## 📂 Project Structure

hrms-lite/
│
├── backend/ # FastAPI backend
│ ├── app/
│ ├── requirements.txt
│ └── main.py
│
├── frontend/ # React frontend
│ ├── src/
│ ├── package.json
│ └── vite.config.js
│
└── README.md


---

## ⚙️ Local Setup

### 1️⃣ Clone Repository



git clone https://github.com/your-username/hrms-lite.git

cd hrms-lite


---

## 🔹 Backend Setup



cd backend
python -m venv venv
source venv/bin/activate # Linux/Mac
venv\Scripts\activate # Windows

pip install -r requirements.txt
uvicorn main:app --reload


Backend will run on:


http://localhost:8000


---

## 🔹 Frontend Setup



cd frontend
npm install
npm run dev


Frontend will run on:


http://localhost:5173


---

## 🌍 Environment Variables

### Backend (.env)



DATABASE_URL=your_postgres_connection_string
SECRET_KEY=your_secret_key


### Frontend (.env)

For Vite:



VITE_API_BASE_URL=http://localhost:8000


---

## 📡 API Documentation

FastAPI automatically provides:

- Swagger UI:  
  `http://localhost:8000/docs`

- ReDoc:  
  `http://localhost:8000/redoc`

---

## ☁️ Deployment

### Backend (Render)
- Connected to GitHub
- Python runtime specified
- Environment variables configured
- Auto deploy enabled

### Frontend (Netlify)
- Base directory: `frontend`
- Build command: `npm run build`
- Publish directory: `dist`
- Environment variable:


VITE_API_BASE_URL=https://your-backend-url.onrender.com


---

## 🎯 Features

- User authentication
- Employee management
- Secure backend APIs
- Modern responsive UI
- Production-ready deployment setup

---

## 🧠 Future Improvements

- Role-based access control
- Payroll module
- Leave management
- Dashboard analytics
- Email notifications

---

## 👨‍💻 Author

Bhuvnesh Chadha  
FullStack Engineer  

---

## 📜 License

This project is for learning and demonstration purposes.

