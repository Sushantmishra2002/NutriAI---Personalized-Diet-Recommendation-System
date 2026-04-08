const FoodLog = require('../models/FoodLog');
const Profile = require('../models/Profile');

// @desc    Log a new food item
// @route   POST /api/tracking
// @access  Private
exports.logFood = async (req, res) => {
    try {
        const { mealType, foodItem, calories, macros } = req.body;

        const newLog = await FoodLog.create({
            userId: req.user._id,
            mealType,
            foodItem,
            calories,
            macros
        });

        res.status(201).json(newLog);
    } catch (error) {
        res.status(500).json({ message: 'Server Error', error: error.message });
    }
};

// @desc    Get tracking data for a specific date (default: today)
// @route   GET /api/tracking
// @access  Private
exports.getLogsByDate = async (req, res) => {
    try {
        const date = req.query.date ? new Date(req.query.date) : new Date();
        date.setHours(0, 0, 0, 0);
        const endOfDay = new Date(date);
        endOfDay.setHours(23, 59, 59, 999);

        const logs = await FoodLog.find({
            userId: req.user._id,
            date: { $gte: date, $lt: endOfDay }
        });

        // Calculate totals
        const totals = logs.reduce((acc, log) => {
            acc.calories += log.calories;
            if (log.macros) {
                acc.protein += log.macros.protein;
                acc.carbs += log.macros.carbs;
                acc.fats += log.macros.fats;
            }
            return acc;
        }, { calories: 0, protein: 0, carbs: 0, fats: 0 });

        res.json({ logs, totals });
    } catch (error) {
        res.status(500).json({ message: 'Server Error', error: error.message });
    }
};

// @desc    Get dashboard analytics (weekly aggregation)
// @route   GET /api/tracking/dashboard
// @access  Private
exports.getDashboardAnalytics = async (req, res) => {
    try {
        const profile = await Profile.findOne({ userId: req.user._id });
        if (!profile) return res.status(404).json({ message: 'Profile required' });

        const oneWeekAgo = new Date();
        oneWeekAgo.setDate(oneWeekAgo.getDate() - 7);

        const logs = await FoodLog.aggregate([
            {
                $match: {
                    userId: req.user._id,
                    date: { $gte: oneWeekAgo }
                }
            },
            {
                $group: {
                    _id: { $dateToString: { format: "%Y-%m-%d", date: "$date" } },
                    totalCalories: { $sum: "$calories" },
                    totalProtein: { $sum: "$macros.protein" },
                    totalCarbs: { $sum: "$macros.carbs" },
                    totalFats: { $sum: "$macros.fats" }
                }
            },
            { $sort: { "_id": 1 } }
        ]);

        res.json({
            targetCalories: profile.targetCalories,
            macroRatio: profile.macroRatio,
            weeklyProgress: logs
        });
    } catch (error) {
        res.status(500).json({ message: 'Server Error', error: error.message });
    }
};
