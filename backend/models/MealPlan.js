const mongoose = require('mongoose');

const mealPlanSchema = new mongoose.Schema({
    userId: {
        type: mongoose.Schema.Types.ObjectId,
        ref: 'User',
        required: true
    },
    date: { type: Date, default: Date.now },
    targetCalories: { type: Number },
    cuisine: { type: String, default: 'indian' },
    meals: [
        {
            id: Number,
            imageType: String,
            title: String,
            readyInMinutes: Number,
            servings: Number,
            sourceUrl: String,
            cuisines: [String],
            nutrition: {
                calories: Number,
                protein: Number,
                fat: Number,
                carbs: Number
            }
        }
    ],
    nutrients: {
        calories: Number,
        protein: Number,
        fat: Number,
        carbohydrates: Number
    },
    createdAt: { type: Date, default: Date.now }
});

const MealPlan = mongoose.model('MealPlan', mealPlanSchema);
module.exports = MealPlan;
