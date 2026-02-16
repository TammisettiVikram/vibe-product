# ✨ Vibe Dashboard

A modern full-stack mini dashboard that connects a FastAPI backend with a polished Next.js frontend.  
Built to demonstrate clean architecture, responsive UI, and fast search experience — aligned with the "Vibe Coding" philosophy.

---

## 🧠 Overview

The Vibe Dashboard allows users to explore a curated list of tools with real-time search filtering.  
The project focuses on delivering a smooth user experience with subtle animations, clean layout, and a simple but scalable backend.

---

## 🏗 Architecture

User → Vercel (Next.js Frontend)
↓ API requests
Backend (FastAPI)

- Frontend handles UI and interactions
- Backend handles search filtering and data delivery

---

## 🛠 Tech Stack

### Frontend
- Next.js
- React
- Tailwind CSS
- Lucide Icons

### Backend
- FastAPI
- Uvicorn
- Python

---

## 🔎 Features

- 🔍 Real-time search filtering
- 🎨 Modern glassmorphism UI
- ⚡ Fast API responses
- 📱 Fully responsive layout
- ✨ Smooth hover animations
- 📊 Result count indicator
- 🧩 Clean component structure
- 📖 Auto-generated API docs

---

## 📂 Project Structure

vibe-product/
├── vibeproduct-backend/
│ ├── app/
│ ├── requirements.txt
│ └── Dockerfile (optional)
│
├── vibeproduct-frontend/
│ ├── app/
│ ├── components/
│ └── package.json
│
└── README.md

---

## ⚙️ Running Locally

### 1️⃣ Clone repository

```bash
git clone https://github.com/TammisettiVikram/vibe-product.git
cd vibe-product
```
## Backend setup
cd vibeproduct-backend
pip install -r requirements.txt
uvicorn app.main:app --reload
(or)
python -m uvicorn app.main:app --host 127.0.0.1 --port 8000 --reload


### API available at:

http://localhost:8000/docs

## Frontend setup
cd vibeproduct-frontend
npm install
npm run dev


### Open:

http://localhost:3000

## 🔌 API Endpoint
GET /api/items

Supports search query:

/api/items?q=searchTerm


### Filters across:

- Name
- Description
- Category
- Tag

### 🧪 Example Response
[
  {
    "id": 1,
    "name": "ChatGPT",
    "description": "AI assistant for conversations",
    "category": "AI",
    "tag": "productivity"
  }
]

## 🎯 Design Decisions

- Used FastAPI for rapid development and automatic API documentation
- Kept backend lightweight with in-memory data for simplicity
- Focused frontend on UX polish and responsiveness
- Separated frontend and backend for scalability


## 🚀 Future Improvements

- Add database persistence
- Implement authentication
- Add pagination
- Improve search relevance
- Add item detail view
- Add caching
- Add CI/CD pipeline


## 💡 Why This Project

- The goal was to demonstrate the ability to:
- Build a full-stack feature quickly
- Maintain clean architecture
- Deliver polished UI
- Think in terms of product experience

## 👨‍💻 Author

Tammisetti Vikram