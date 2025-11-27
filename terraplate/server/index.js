const express = require('express');
const cors = require('cors');
const bodyParser = require('body-parser');
const fs = require('fs');
const path = require('path');

const app = express();
const PORT = process.env.PORT || 8080;

app.use(cors());
app.use(bodyParser.json());

// Banner
console.log(`
╔════════════════════════════════════════╗
║                                        ║
║         🍽️  TerraPlate API 🍽️          ║
║                                        ║
║   UMD Dining Hall Macro Tracker        ║
║                                        ║
╚════════════════════════════════════════╝
`);

// Mock Database (In-memory for MVP)
let userSelections = [];

// Load Menu Data
const menuPath = path.join(__dirname, 'data', 'menu.json');
const getMenuData = () => {
    try {
        const data = fs.readFileSync(menuPath, 'utf8');
        return JSON.parse(data);
    } catch (err) {
        console.error("Error reading menu data:", err);
        return null;
    }
};

// Routes

// GET /api/menu/today or /api/menu/today?date=MM/DD/YYYY
const { scrapeMenu, scrapeMenuForDate, formatDate } = require('./services/scraper');

app.get('/api/menu/today', async (req, res) => {
    try {
        const { date } = req.query;
        
        let menu;
        if (date) {
            // Validate date format (MM/DD/YYYY)
            const dateRegex = /^\d{2}\/\d{2}\/\d{4}$/;
            if (!dateRegex.test(date)) {
                return res.status(400).json({ error: "Invalid date format. Use MM/DD/YYYY" });
            }
            menu = await scrapeMenuForDate(date);
        } else {
            menu = await scrapeMenu();
        }
        
        if (menu) {
            res.json(menu);
        } else {
            res.status(500).json({ error: "Failed to load menu data" });
        }
    } catch (error) {
        console.error("Error in /api/menu/today:", error);
        res.status(500).json({ error: "Internal server error" });
    }
});

// POST /api/user-selection
app.post('/api/user-selection', (req, res) => {
    const selection = req.body;

    // Basic validation
    if (!selection || !selection.items || !Array.isArray(selection.items)) {
        return res.status(400).json({ error: "Invalid selection data" });
    }

    // Add timestamp
    const savedSelection = {
        ...selection,
        timestamp: new Date().toISOString()
    };

    userSelections.push(savedSelection);
    console.log("New User Selection Saved:", savedSelection);

    res.status(201).json({ message: "Selection saved successfully", data: savedSelection });
});

// GET /api/user-selection (Optional: for verification)
app.get('/api/user-selection', (req, res) => {
    res.json(userSelections);
});

// GET /api/test-scrape?date=MM/DD/YYYY - Test endpoint to check scraping for any date
app.get('/api/test-scrape', async (req, res) => {
    try {
        const { date } = req.query;
        
        if (!date) {
            return res.status(400).json({ 
                error: "Date parameter required",
                example: "/api/test-scrape?date=12/03/2025"
            });
        }
        
        // Validate date format
        const dateRegex = /^\d{2}\/\d{2}\/\d{4}$/;
        if (!dateRegex.test(date)) {
            return res.status(400).json({ 
                error: "Invalid date format. Use MM/DD/YYYY",
                example: "12/03/2025"
            });
        }
        
        console.log(`\n🧪 TEST SCRAPE for ${date}`);
        const menu = await scrapeMenuForDate(date);
        
        if (menu) {
            const stats = {
                date: menu.date,
                totalItems: Object.values(menu.meals).reduce((sum, items) => sum + items.length, 0),
                breakdown: {
                    breakfast: menu.meals.Breakfast.length,
                    lunch: menu.meals.Lunch.length,
                    dinner: menu.meals.Dinner.length
                },
                sampleItems: {
                    breakfast: menu.meals.Breakfast.slice(0, 2).map(i => i.name),
                    lunch: menu.meals.Lunch.slice(0, 2).map(i => i.name),
                    dinner: menu.meals.Dinner.slice(0, 2).map(i => i.name)
                }
            };
            
            res.json({
                success: true,
                message: `Successfully scraped menu for ${date}`,
                stats,
                fullMenu: menu
            });
        } else {
            res.status(500).json({ 
                error: "Failed to scrape menu",
                date 
            });
        }
    } catch (error) {
        console.error("Error in /api/test-scrape:", error);
        res.status(500).json({ 
            error: "Internal server error",
            message: error.message 
        });
    }
});

app.listen(PORT, () => {
    console.log(`✅ Server running on http://localhost:${PORT}`);
    console.log(`📊 API endpoints:`);
    console.log(`   GET  /api/menu/today`);
    console.log(`   GET  /api/menu/today?date=MM/DD/YYYY`);
    console.log(`   POST /api/user-selection`);
    console.log(`   GET  /api/user-selection`);
    console.log(`   GET  /api/test-scrape?date=MM/DD/YYYY (testing)`);
    console.log(`\n🚀 Ready to serve!\n`);
});
