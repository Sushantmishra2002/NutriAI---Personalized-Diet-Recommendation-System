const mongoose = require('mongoose');

const profileSchema = new mongoose.Schema({
    userId: {
        type: mongoose.Schema.Types.ObjectId,
        ref: 'User',
        required: true,
        unique: true
    },
    age: { type: Number, required: true },
    gender: { type: String, enum: ['male', 'female', 'other'], required: true },
    height: { type: Number, required: true }, // in cm
    weight: { type: Number, required: true }, // in kg
    activityLevel: {
        type: Number,
        enum: [1, 2, 3, 4, 5], // 1: Sedentary, 5: Extremely Active
        required: true
    },
    fitnessGoal: {
        type: String,
        enum: ['loss', 'maintain', 'gain'],
        required: true
    },
    allergies: [{ type: String }],
    dietaryPreferences: [{ type: String }], // e.g., 'vegan', 'keto'
    cuisinePreference: {
        type: String,
        enum: ['indian-north', 'indian-south', 'indian-east', 'indian-west', 'italian', 'chinese', 'mexican', 'american', 'asian', 'mediterranean', 'other'],
        default: 'indian-north'
    },
    dislikedFoods: [{ type: String }], // Foods user doesn't like
    favoriteIngredients: [{ type: String }], // Foods user loves
    spiceLevel: {
        type: String,
        enum: ['mild', 'medium', 'spicy', 'very spicy'],
        default: 'medium'
    },

    // Calculated fields
    bmr: { type: Number },
    tdee: { type: Number },
    targetCalories: { type: Number },

    // From ML Model
    macroRatio: {
        protein: { type: Number },
        carbs: { type: Number },
        fats: { type: Number }
    },

    updatedAt: { type: Date, default: Date.now }
});

const Profile = mongoose.model('Profile', profileSchema);
module.exports = Profile;
