# 🥗 Diet Recommendation System

An **AI-powered personalized diet planning and nutrition tracking platform** that combines Machine Learning with real-world meal APIs to deliver intelligent and practical diet recommendations.

---

## 📌 Overview

The **Diet Recommendation System** is a full-stack intelligent application that:

- Predicts personalized macronutrient distribution using ML models
- Generates real meal plans using Spoonacular API
- Tracks daily food intake and nutrition
- Provides insightful analytics through an interactive dashboard

---

## ✨ Features

### 🧠 AI & Machine Learning
- Personalized macro prediction (Protein, Carbs, Fats)
- User clustering based on health and lifestyle
- Calorie target optimization

### 🍽️ Meal Planning
- Real-time meal generation via Spoonacular API
- Diet preferences support (veg, non-veg, etc.)
- Dynamic calorie-based meal plans

### 📊 Nutrition Tracking
- Daily food logging
- Macronutrient tracking (Protein, Carbs, Fats)
- Calorie monitoring

### 📈 Dashboard & Analytics
- Weekly progress visualization
- BMR & TDEE calculations
- Intake vs Target comparison charts

### 🔐 Authentication
- Secure JWT-based authentication
- User registration & login system

---

## 🏗️ System Architecture

```
Frontend (Next.js)
       ↓
Backend (Node.js + Express)
       ↓
ML Service (Flask API)
       ↓
MongoDB Database
```

---

## 🛠️ Tech Stack

### Frontend
- Next.js (React)
- TailwindCSS
- Recharts

### Backend
- Node.js
- Express.js
- MongoDB (Mongoose)

### ML Service
- Python
- Flask
- scikit-learn
- pandas

### External APIs
- Spoonacular API (Meal Generation)

---

## 📂 Project Structure

```
diet-recommendation-system/
│
├── backend/        # Node.js API
├── frontend/       # Next.js frontend
├── ml-service/     # Python ML service
├── tests/          # Test cases
├── README.md
└── .gitignore
```

---

## ⚙️ Installation & Setup

### 🔹 Prerequisites
- Node.js (v18+)
- Python (v3.8+)
- MongoDB (Local or Atlas)

---

### 🧪 1. ML Service Setup

```bash
cd ml-service
python -m venv venv

# Activate Virtual Environment
# Windows
.\venv\Scripts\activate

pip install -r requirements.txt

# Train ML Model
python train_model.py

# Start ML Server
python app.py
```

> 👉 Runs on: `http://localhost:5001`

---

### 🔹 2. Backend Setup

```bash
cd backend
npm install
```

Create `.env` file:

```env
PORT=5000
MONGODB_URI=mongodb://localhost:27017/diet-recommender
SPOONACULAR_API_KEY=your_api_key
JWT_SECRET=your_secret_key
ML_SERVICE_URL=http://localhost:5001
```

Run server:

```bash
npm run start
```

> 👉 Runs on: `http://localhost:5000`

---

### 🌐 3. Frontend Setup

```bash
cd frontend
npm install
npm run dev
```

> 👉 Runs on: `http://localhost:3000`

---

## 🔄 Application Workflow

1. User registers/logs in
2. Completes onboarding (age, weight, goal, activity)
3. ML model predicts:
   - Calories
   - Macronutrients
4. Backend fetches meals from Spoonacular
5. User:
   - Views dashboard
   - Logs food
   - Tracks progress

---

## 📡 API Endpoints

### 🔐 Authentication

| Method | Endpoint | Description |
|--------|----------|-------------|
| `POST` | `/api/auth/register` | Register new user |
| `POST` | `/api/auth/login` | Login user |

### 🍽️ Meal Plan

```
POST /api/mealplan/generate
Authorization: Bearer <token>
```

### 🧠 ML Service — Predict Macros

```
POST /predict/macros
```

**Request Body:**

```json
{
  "age": 28,
  "bmi": 24.5,
  "activity_level": 3,
  "goal": 0,
  "target_calories": 2100
}
```

---

## 📸 Output Screenshots

### 🔐 Authentication Pages
> *(Add your screenshots here)*

### 📊 Dashboard
> *(Add your screenshots here)*

### 🍽️ Meal Plan
> *(Add your screenshots here)*

### 📝 Food Logging
> *(Add your screenshots here)*

---

## 🧪 Testing

```bash
cd tests
npm install
npm run test
```

---

## 🚀 Deployment

| Service | Platform |
|---------|----------|
| Backend | Render / Railway / AWS |
| Frontend | Vercel (Recommended) |
| ML Service | Render / Flask server |

---

## 🔐 Security Considerations

- Store secrets in `.env`
- Use HTTPS in production
- JWT expiration handling
- Input validation & sanitization

---

## ⚡ Future Enhancements

- 🧬 Deep learning-based recommendations
- 📱 Mobile app (React Native)
- 🥦 Indian diet dataset integration
- 📊 Advanced analytics & reports
- 🧑‍⚕️ Doctor/Nutritionist integration

---

## 🤝 Contributing

1. Fork the repository
2. Create a new branch
3. Make changes
4. Submit a pull request

---

## 📄 License

This project is licensed under the **MIT License**.
