const mongoose = require('mongoose');

const foodLogSchema = new mongoose.Schema({
    userId: {
        type: mongoose.Schema.Types.ObjectId,
        ref: 'User',
        required: true
    },
    date: { type: Date, default: Date.now },
    mealType: { type: String, enum: ['Breakfast', 'Lunch', 'Dinner', 'Snack'] },
    foodItem: { type: String, required: true },
    calories: { type: Number, required: true },
    macros: {
        protein: { type: Number, default: 0 },
        carbs: { type: Number, default: 0 },
        fats: { type: Number, default: 0 }
    },
    createdAt: { type: Date, default: Date.now }
});

const FoodLog = mongoose.model('FoodLog', foodLogSchema);
module.exports = FoodLog;
