const MealPlan = require('../models/MealPlan');
const Profile = require('../models/Profile');
const spoonacularService = require('../services/spoonacularService');
const mlService = require('../services/mlService');

// @desc    Generate and save a new meal plan
// @route   POST /api/mealplan/generate
// @access  Private
exports.generateUserMealPlan = async (req, res) => {
    try {
        const profile = await Profile.findOne({ userId: req.user._id });
        if (!profile) {
            return res.status(404).json({ message: 'Profile not found. Please complete profile first.' });
        }

        // 1. Get ML Recommendations
        const mlData = {
            age: profile.age,
            bmi: profile.weight / Math.pow(profile.height / 100, 2),
            activity_level: profile.activityLevel,
            goal: profile.fitnessGoal === 'loss' ? 0 : profile.fitnessGoal === 'maintain' ? 1 : 2,
            target_calories: profile.targetCalories
        };

        let mlRecs;
        try {
            mlRecs = await mlService.getMacroRecommendation(mlData);

            // Update profile with ML suggestions
            profile.macroRatio = {
                protein: mlRecs.macros.percentages.protein,
                carbs: mlRecs.macros.percentages.carbs,
                fats: mlRecs.macros.percentages.fat
            };
            await profile.save();
        } catch (err) {
            console.error('Failed to get ML prediction, falling back to base target');
            mlRecs = { target_calories: profile.targetCalories };
        }

        // 2. Build personalized meal plan with user preferences
        const mealPreferences = {
            cuisine: profile.cuisinePreference || 'indian-north',
            diet: profile.dietaryPreferences && profile.dietaryPreferences.length > 0 ? profile.dietaryPreferences[0] : '',
            exclude: profile.allergies ? profile.allergies.join(',') : '',
            dislikedFoods: profile.dislikedFoods || [],
            mealCount: 3
        };

        const customMealPlan = await spoonacularService.buildCustomMealPlan(
            mlRecs.target_calories,
            mealPreferences
        );

        // 3. Save to MongoDB
        const newMealPlan = await MealPlan.create({
            userId: req.user._id,
            targetCalories: mlRecs.target_calories,
            cuisine: profile.cuisinePreference || 'indian-north',
            meals: customMealPlan.meals,
            nutrients: {
                calories: customMealPlan.totalCalories,
                protein: customMealPlan.totalProtein,
                fat: customMealPlan.totalFat,
                carbohydrates: customMealPlan.totalCarbs
            }
        });

        res.status(201).json({
            mealPlan: newMealPlan,
            mlRecommendations: mlRecs,
            personalization: {
                cuisinePreference: profile.cuisinePreference,
                dietaryPreferences: profile.dietaryPreferences,
                spiceLevel: profile.spiceLevel,
                dislikedFoods: profile.dislikedFoods
            }
        });
    } catch (error) {
        res.status(500).json({ message: 'Server Error', error: error.message });
    }
};

// @desc    Get user's meal plans
// @route   GET /api/mealplan
// @access  Private
exports.getMealPlans = async (req, res) => {
    try {
        const plans = await MealPlan.find({ userId: req.user._id }).sort({ date: -1 }).limit(7);
        res.json(plans);
    } catch (error) {
        res.status(500).json({ message: 'Server Error', error: error.message });
    }
};
