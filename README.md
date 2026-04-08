# Diet Recommendation System

A complete AI-powered personalized diet planner and nutrition tracking system.

## Features
- **Machine Learning Integration**: Analyzes user data to classify ideal macro distributions and clusters users.
- **Spoonacular API**: Generates real, delicious meal plans based on AI-recommended caloric targets and dietary preferences.
- **Nutrition Tracking**: Custom daily food logs with macronutrient tracking.
- **Interactive Dashboard**: Visualizes weekly progress and caloric intake.
- **Authentication**: Secure JWT-based registration and login system.

## Tech Stack
- **Frontend**: Next.js (React), TailwindCSS, Recharts
- **Backend**: Node.js, Express, MongoDB
- **ML Service**: Python, Flask, scikit-learn, pandas

## Project Setup

### 1. MongoDB
- Ensure MongoDB is running locally (`mongodb://localhost:27017`) or provide a connection URI in `.env`.

### 2. ML Service (Python)
```bash
cd ml-service
python -m venv venv

# Windows
.\venv\Scripts\activate

pip install -r requirements.txt

# Train models and generate synthetic data
python train_model.py

# Start Flask API
python app.py
```

### 3. Backend (Node.js)
```bash
cd backend
npm install

# Create a .env file with your Spoonacular API key
# PORT=5000
# MONGODB_URI=mongodb://localhost:27017/diet-recommender
# SPOONACULAR_API_KEY=your_key_here
# JWT_SECRET=supersecret_jwt_key_for_development
# ML_SERVICE_URL=http://localhost:5001

npm run start
```

### 4. Frontend (Next.js)
```bash
cd frontend
npm install
npm run dev
```

## Usage Flow
1. **Register** a new account on the frontend.
2. Complete the **Onboarding Profile** (age, weight, activity level, goal).
3. View the **Dashboard** for BMR, TDEE, and ML-recommended macros.
4. Navigate to **Meal Plans** and click "Generate New Plan" to fetch a Spoonacular diet.
5. Use **Log Food** to manually enter meals and track against your targets.

## Sample API Requests

### Backend

**1. Register User**
```http
POST http://localhost:5000/api/auth/register
Content-Type: application/json

{
  "email": "test@example.com",
  "password": "password123"
}
```

**2. Generate Meal Plan**
```http
POST http://localhost:5000/api/mealplan/generate
Authorization: Bearer <your_token>
```

### ML Service

**1. Predict Macros**
```http
POST http://localhost:5001/predict/macros
Content-Type: application/json

{
  "age": 28,
  "bmi": 24.5,
  "activity_level": 3,
  "goal": 0,
  "target_calories": 2100
}
```
