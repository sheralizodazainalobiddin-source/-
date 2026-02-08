// server.js - Backend Server
const express = require('express');
const mongoose = require('mongoose');
const cors = require('cors');
const crypto = require('crypto');
require('dotenv').config();

const app = express();

// Middleware
app.use(cors());
app.use(express.json());
app.use(express.static('public'));

// MongoDB Connection
mongoose.connect(process.env.MONGODB_URI || 'mongodb://localhost:27017/health-tracker', {
    useNewUrlParser: true,
    useUnifiedTopology: true
}).then(() => console.log('✅ MongoDB Connected'))
  .catch(err => console.error('❌ MongoDB Error:', err));

// ==================== MODELS ====================

// User Model
const userSchema = new mongoose.Schema({
    telegramId: { type: String, required: true, unique: true },
    firstName: String,
    lastName: String,
    username: String,
    photoUrl: String,
    createdAt: { type: Date, default: Date.now },
    lastActive: { type: Date, default: Date.now }
});

const User = mongoose.model('User', userSchema);

// Vitals Model
const vitalsSchema = new mongoose.Schema({
    userId: { type: mongoose.Schema.Types.ObjectId, ref: 'User', required: true },
    pressureSys: { type: Number, required: true },
    pressureDia: { type: Number, required: true },
    pulse: { type: Number, required: true },
    oxygen: { type: Number, required: true },
    breathing: { type: Number, required: true },
    notes: String,
    createdAt: { type: Date, default: Date.now }
});

const Vitals = mongoose.model('Vitals', vitalsSchema);

// Meal Model
const mealSchema = new mongoose.Schema({
    userId: { type: mongoose.Schema.Types.ObjectId, ref: 'User', required: true },
    time: { type: String, required: true },
    description: { type: String, required: true },
    calories: { type: Number, required: true },
    date: { type: Date, default: Date.now }
});

const Meal = mongoose.model('Meal', mealSchema);

// Medicine Model
const medicineSchema = new mongoose.Schema({
    userId: { type: mongoose.Schema.Types.ObjectId, ref: 'User', required: true },
    name: { type: String, required: true },
    dose: { type: String, required: true },
    time: { type: String, required: true },
    notes: String,
    date: { type: Date, default: Date.now }
});

const Medicine = mongoose.model('Medicine', medicineSchema);

// ==================== MIDDLEWARE ====================

// Telegram Auth Verification
function verifyTelegramAuth(initData) {
    const BOT_TOKEN = process.env.BOT_TOKEN;
    
    try {
        const urlParams = new URLSearchParams(initData);
        const hash = urlParams.get('hash');
        urlParams.delete('hash');
        
        const dataCheckString = Array.from(urlParams.entries())
            .sort(([a], [b]) => a.localeCompare(b))
            .map(([key, value]) => `${key}=${value}`)
            .join('\n');
        
        const secretKey = crypto.createHmac('sha256', 'WebAppData')
            .update(BOT_TOKEN)
            .digest();
        
        const calculatedHash = crypto.createHmac('sha256', secretKey)
            .update(dataCheckString)
            .digest('hex');
        
        return calculatedHash === hash;
    } catch (error) {
        console.error('Auth verification error:', error);
        return false;
    }
}

// Auth Middleware
async function authenticateUser(req, res, next) {
    const initData = req.headers['x-telegram-init-data'];
    
    if (!initData) {
        return res.status(401).json({ error: 'No authentication data' });
    }
    
    // В production раскомментируйте это:
    // if (!verifyTelegramAuth(initData)) {
    //     return res.status(401).json({ error: 'Invalid authentication' });
    // }
    
    try {
        const urlParams = new URLSearchParams(initData);
        const userJson = urlParams.get('user');
        
        if (!userJson) {
            return res.status(401).json({ error: 'No user data' });
        }
        
        const userData = JSON.parse(userJson);
        
        let user = await User.findOne({ telegramId: userData.id.toString() });
        
        if (!user) {
            user = new User({
                telegramId: userData.id.toString(),
                firstName: userData.first_name,
                lastName: userData.last_name,
                username: userData.username,
                photoUrl: userData.photo_url
            });
            await user.save();
        } else {
            user.lastActive = new Date();
            await user.save();
        }
        
        req.user = user;
        next();
    } catch (error) {
        console.error('Auth error:', error);
        res.status(401).json({ error: 'Authentication failed' });
    }
}

// ==================== ROUTES ====================

// User Routes
app.get('/api/user/profile', authenticateUser, async (req, res) => {
    try {
        res.json({
            success: true,
            user: {
                id: req.user._id,
                telegramId: req.user.telegramId,
                firstName: req.user.firstName,
                lastName: req.user.lastName,
                username: req.user.username,
                photoUrl: req.user.photoUrl,
                createdAt: req.user.createdAt
            }
        });
    } catch (error) {
        res.status(500).json({ error: error.message });
    }
});

// Vitals Routes
app.post('/api/vitals', authenticateUser, async (req, res) => {
    try {
        const { pressureSys, pressureDia, pulse, oxygen, breathing, notes } = req.body;
        
        const vital = new Vitals({
            userId: req.user._id,
            pressureSys,
            pressureDia,
            pulse,
            oxygen,
            breathing,
            notes
        });
        
        await vital.save();
        
        res.json({ success: true, data: vital });
    } catch (error) {
        res.status(500).json({ error: error.message });
    }
});

app.get('/api/vitals', authenticateUser, async (req, res) => {
    try {
        const limit = parseInt(req.query.limit) || 20;
        const skip = parseInt(req.query.skip) || 0;
        
        const vitals = await Vitals.find({ userId: req.user._id })
            .sort({ createdAt: -1 })
            .limit(limit)
            .skip(skip);
        
        const total = await Vitals.countDocuments({ userId: req.user._id });
        
        res.json({ success: true, data: vitals, total });
    } catch (error) {
        res.status(500).json({ error: error.message });
    }
});

app.delete('/api/vitals/:id', authenticateUser, async (req, res) => {
    try {
        await Vitals.findOneAndDelete({ 
            _id: req.params.id, 
            userId: req.user._id 
        });
        
        res.json({ success: true });
    } catch (error) {
        res.status(500).json({ error: error.message });
    }
});

// Meal Routes
app.post('/api/meals', authenticateUser, async (req, res) => {
    try {
        const { time, description, calories } = req.body;
        
        const meal = new Meal({
            userId: req.user._id,
            time,
            description,
            calories
        });
        
        await meal.save();
        
        res.json({ success: true, data: meal });
    } catch (error) {
        res.status(500).json({ error: error.message });
    }
});

app.get('/api/meals', authenticateUser, async (req, res) => {
    try {
        const date = req.query.date ? new Date(req.query.date) : new Date();
        const startOfDay = new Date(date.setHours(0, 0, 0, 0));
        const endOfDay = new Date(date.setHours(23, 59, 59, 999));
        
        const meals = await Meal.find({
            userId: req.user._id,
            date: { $gte: startOfDay, $lte: endOfDay }
        }).sort({ time: 1 });
        
        const totalCalories = meals.reduce((sum, meal) => sum + meal.calories, 0);
        
        res.json({ success: true, data: meals, totalCalories });
    } catch (error) {
        res.status(500).json({ error: error.message });
    }
});

app.delete('/api/meals/:id', authenticateUser, async (req, res) => {
    try {
        await Meal.findOneAndDelete({ 
            _id: req.params.id, 
            userId: req.user._id 
        });
        
        res.json({ success: true });
    } catch (error) {
        res.status(500).json({ error: error.message });
    }
});

// Medicine Routes
app.post('/api/medicines', authenticateUser, async (req, res) => {
    try {
        const { name, dose, time, notes } = req.body;
        
        const medicine = new Medicine({
            userId: req.user._id,
            name,
            dose,
            time,
            notes
        });
        
        await medicine.save();
        
        res.json({ success: true, data: medicine });
    } catch (error) {
        res.status(500).json({ error: error.message });
    }
});

app.get('/api/medicines', authenticateUser, async (req, res) => {
    try {
        const limit = parseInt(req.query.limit) || 20;
        
        const medicines = await Medicine.find({ userId: req.user._id })
            .sort({ date: -1 })
            .limit(limit);
        
        res.json({ success: true, data: medicines });
    } catch (error) {
        res.status(500).json({ error: error.message });
    }
});

app.delete('/api/medicines/:id', authenticateUser, async (req, res) => {
    try {
        await Medicine.findOneAndDelete({ 
            _id: req.params.id, 
            userId: req.user._id 
        });
        
        res.json({ success: true });
    } catch (error) {
        res.status(500).json({ error: error.message });
    }
});

// Statistics Routes
app.get('/api/stats', authenticateUser, async (req, res) => {
    try {
        const thirtyDaysAgo = new Date();
        thirtyDaysAgo.setDate(thirtyDaysAgo.getDate() - 30);
        
        const vitalsCount = await Vitals.countDocuments({ 
            userId: req.user._id,
            createdAt: { $gte: thirtyDaysAgo }
        });
        
        const mealsCount = await Meal.countDocuments({ 
            userId: req.user._id,
            date: { $gte: thirtyDaysAgo }
        });
        
        const medicinesCount = await Medicine.countDocuments({ 
            userId: req.user._id,
            date: { $gte: thirtyDaysAgo }
        });
        
        // Средние показатели за последние 7 дней
        const sevenDaysAgo = new Date();
        sevenDaysAgo.setDate(sevenDaysAgo.getDate() - 7);
        
        const recentVitals = await Vitals.find({
            userId: req.user._id,
            createdAt: { $gte: sevenDaysAgo }
        });
        
        const avgPressureSys = recentVitals.length > 0 
            ? Math.round(recentVitals.reduce((sum, v) => sum + v.pressureSys, 0) / recentVitals.length)
            : 0;
        
        const avgPulse = recentVitals.length > 0
            ? Math.round(recentVitals.reduce((sum, v) => sum + v.pulse, 0) / recentVitals.length)
            : 0;
        
        res.json({
            success: true,
            stats: {
                vitalsCount,
                mealsCount,
                medicinesCount,
                avgPressureSys,
                avgPulse
            }
        });
    } catch (error) {
        res.status(500).json({ error: error.message });
    }
});

// Health check
app.get('/api/health', (req, res) => {
    res.json({ status: 'OK', timestamp: new Date() });
});

// ==================== SERVER START ====================

const PORT = process.env.PORT || 3000;

app.listen(PORT, () => {
    console.log(`🚀 Server running on port ${PORT}`);
    console.log(`📱 API: http://localhost:${PORT}/api`);
});

module.exports = app;
