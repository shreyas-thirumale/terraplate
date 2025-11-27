const axios = require('axios');
const cheerio = require('cheerio');

const LOCATION_NUM = process.env.LOCATION_NUM || '19'; // South Campus Dining Hall

// USDA FoodData Central API (free, no key required for basic search)
const USDA_API_BASE = 'https://api.nal.usda.gov/fdc/v1';
const USDA_API_KEY = process.env.USDA_API_KEY || 'DEMO_KEY'; // Get free key at https://fdc.nal.usda.gov/api-key-signup.html

// Common food fallback values (per 100g or typical serving)
const FALLBACK_NUTRITION = {
    'butter': { calories: 717, protein: 0.9, carbs: 0.1, fat: 81, serving_size: '1 tbsp (14g)' },
    'margarine': { calories: 717, protein: 0.2, carbs: 0.9, fat: 80, serving_size: '1 tbsp (14g)' },
    'diced ham': { calories: 145, protein: 21, carbs: 1.5, fat: 6, serving_size: '3 oz (85g)' },
    'bacon bits': { calories: 476, protein: 33, carbs: 3.6, fat: 35, serving_size: '1 tbsp (7g)' },
    'shredded cheddar cheese': { calories: 403, protein: 25, carbs: 1.3, fat: 33, serving_size: '1 oz (28g)' },
    'sour cream': { calories: 193, protein: 2.4, carbs: 4.6, fat: 19, serving_size: '2 tbsp (30g)' },
    'cream cheese': { calories: 342, protein: 6, carbs: 5.5, fat: 34, serving_size: '2 tbsp (29g)' },
    'maple syrup': { calories: 260, protein: 0, carbs: 67, fat: 0.2, serving_size: '1/4 cup (60ml)' },
    'olive oil': { calories: 884, protein: 0, carbs: 0, fat: 100, serving_size: '1 tbsp (14g)' },
    'ranch dressing': { calories: 458, protein: 1.4, carbs: 6.7, fat: 48, serving_size: '2 tbsp (30g)' },
    'caesar dressing': { calories: 467, protein: 2.3, carbs: 5.3, fat: 49, serving_size: '2 tbsp (30g)' },
    'balsamic vinegar': { calories: 88, protein: 0.5, carbs: 17, fat: 0, serving_size: '1 tbsp (15ml)' },
    'hot sauce': { calories: 12, protein: 0.5, carbs: 2.7, fat: 0.2, serving_size: '1 tsp (5ml)' },
    'salsa': { calories: 36, protein: 1.5, carbs: 8, fat: 0.2, serving_size: '2 tbsp (32g)' },
    'guacamole': { calories: 160, protein: 2, carbs: 9, fat: 15, serving_size: '2 tbsp (30g)' },
    'whipped cream': { calories: 257, protein: 2.2, carbs: 13, fat: 22, serving_size: '2 tbsp (15g)' },
};

// In-memory cache
let menuCache = {
    data: null,
    timestamp: 0,
    date: null
};

const CACHE_DURATION = 1000 * 60 * 60; // 1 hour

// Format date as MM/DD/YYYY for UMD's API
const formatDate = (date) => {
    const month = String(date.getMonth() + 1).padStart(2, '0');
    const day = String(date.getDate()).padStart(2, '0');
    const year = date.getFullYear();
    return `${month}/${day}/${year}`;
};

// Get today's date in UMD format
const getTodayFormatted = () => {
    return formatDate(new Date());
};

// Build URL with date
const buildMenuURL = (date) => {
    return `https://nutrition.umd.edu?locationNum=${LOCATION_NUM}&dtdate=${date}`;
};

const fetchHTML = async (url) => {
    try {
        const { data } = await axios.get(url, {
            headers: {
                'User-Agent': 'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36'
            }
        });
        return cheerio.load(data);
    } catch (error) {
        console.error(`Error fetching ${url}:`, error.message);
        return null;
    }
};

const parseNutrientValue = (text) => {
    // Extract number from text like "Calories 241.9kcal" or "Protein 10.5g"
    const match = text.match(/[\d\.]+/);
    return match ? parseFloat(match[0]) : 0;
};

// Check if item has missing nutrition data
const hasMissingData = (item) => {
    return item.calories === 0 && item.protein === 0 && item.carbs === 0 && item.fat === 0;
};

// Get fallback nutrition from common foods database
const getFallbackNutrition = (itemName) => {
    const nameLower = itemName.toLowerCase();
    
    // Check exact matches first
    for (const [key, value] of Object.entries(FALLBACK_NUTRITION)) {
        if (nameLower.includes(key)) {
            console.log(`   ✓ Using fallback data for "${itemName}"`);
            return value;
        }
    }
    
    // Return minimal default if no match
    return null;
};

// Fetch nutrition from USDA API as fallback
const fetchUSDANutrition = async (itemName) => {
    try {
        const response = await axios.get(`${USDA_API_BASE}/foods/search`, {
            params: {
                api_key: USDA_API_KEY,
                query: itemName,
                pageSize: 1,
                dataType: ['Foundation', 'SR Legacy'] // Most reliable data
            },
            timeout: 3000
        });

        if (response.data.foods && response.data.foods.length > 0) {
            const food = response.data.foods[0];
            const nutrients = {};
            
            food.foodNutrients.forEach(nutrient => {
                if (nutrient.nutrientName === 'Energy') {
                    nutrients.calories = nutrient.value || 0;
                } else if (nutrient.nutrientName === 'Protein') {
                    nutrients.protein = nutrient.value || 0;
                } else if (nutrient.nutrientName === 'Carbohydrate, by difference') {
                    nutrients.carbs = nutrient.value || 0;
                } else if (nutrient.nutrientName === 'Total lipid (fat)') {
                    nutrients.fat = nutrient.value || 0;
                }
            });

            if (nutrients.calories || nutrients.protein) {
                console.log(`   ✓ Found USDA data for "${itemName}"`);
                return {
                    calories: nutrients.calories || 0,
                    protein: nutrients.protein || 0,
                    carbs: nutrients.carbs || 0,
                    fat: nutrients.fat || 0,
                    serving_size: '100g (USDA avg)'
                };
            }
        }
    } catch (error) {
        // Silently fail - USDA API is just a fallback
    }
    return null;
};

const scrapeItem = async (url, itemName = '') => {
    const $ = await fetchHTML(url);
    if (!$) return null;

    let calories = 0, protein = 0, carbs = 0, fat = 0;
    let servingSize = "1 serving";

    // Try to find nutrition facts in various possible structures
    // Look for the nutrition label container
    $('.nutfactstopnutrient, .nfcal, .nfamt').each((i, el) => {
        const text = $(el).text().trim();
        
        if (text.includes('Calories')) {
            calories = parseNutrientValue(text);
        } else if (text.includes('Protein')) {
            protein = parseNutrientValue(text);
        } else if (text.includes('Carbohydrate') || text.includes('Total Carb')) {
            carbs = parseNutrientValue(text);
        } else if (text.includes('Total Fat') || (text.includes('Fat') && !text.includes('Saturated'))) {
            fat = parseNutrientValue(text);
        } else if (text.includes('Serving Size')) {
            servingSize = text.replace('Serving Size', '').replace(/\s+/g, ' ').trim();
        }
    });

    // Alternative: Look in table rows
    $('tr').each((i, row) => {
        const $row = $(row);
        const label = $row.find('td').first().text().trim();
        const value = $row.find('td').last().text().trim();
        
        if (label.includes('Calories')) {
            calories = parseNutrientValue(value);
        } else if (label.includes('Protein')) {
            protein = parseNutrientValue(value);
        } else if (label.includes('Carbohydrate') || label.includes('Total Carb')) {
            carbs = parseNutrientValue(value);
        } else if (label.includes('Total Fat')) {
            fat = parseNutrientValue(value);
        }
    });

    const result = {
        calories,
        protein,
        carbs,
        fat,
        serving_size: servingSize || "1 serving"
    };

    // If data is missing, try fallback sources
    if (hasMissingData(result) && itemName) {
        // Try local fallback first (instant)
        const fallback = getFallbackNutrition(itemName);
        if (fallback) {
            return fallback;
        }
        
        // Try USDA API (slower, but more comprehensive)
        const usdaData = await fetchUSDANutrition(itemName);
        if (usdaData) {
            return usdaData;
        }
    }

    return result;
};

const scrapeMenu = async () => {
    const today = getTodayFormatted();
    
    // Check cache - must be same date and within time limit
    if (menuCache.data && 
        menuCache.date === today && 
        (Date.now() - menuCache.timestamp < CACHE_DURATION)) {
        console.log(`Returning cached menu data for ${today}`);
        return menuCache.data;
    }

    const menuURL = buildMenuURL(today);
    console.log(`Scraping menu data for ${today}...`);
    console.log(`URL: ${menuURL}`);
    
    const $ = await fetchHTML(menuURL);
    if (!$) return null;

    const meals = {
        "Breakfast": [],
        "Lunch": [],
        "Dinner": []
    };

    // Map pane IDs to meal names
    const mealPanes = {
        '#pane-1': 'Breakfast',
        '#pane-2': 'Lunch',
        '#pane-3': 'Dinner'
    };

    const allItems = [];

    for (const [paneId, mealName] of Object.entries(mealPanes)) {
        const pane = $(paneId);
        if (pane.length) {
            const links = pane.find('a[href^="label.aspx"]');
            links.each((i, el) => {
                const name = $(el).text().trim();
                if (!name) return; // Skip empty names
                
                const href = $(el).attr('href');
                const fullUrl = `https://nutrition.umd.edu/${href}`;

                // Create a placeholder item
                const item = {
                    id: Math.floor(Math.random() * 1000000),
                    name,
                    url: fullUrl,
                    serving_size: "1 serving",
                    calories: 0,
                    protein: 0,
                    carbs: 0,
                    fat: 0,
                    mealName
                };

                allItems.push(item);
            });
        }
    }

    console.log(`Found ${allItems.length} items total. Scraping nutrition details...`);

    // Scrape details with concurrency limit
    const BATCH_SIZE = 5;
    for (let i = 0; i < allItems.length; i += BATCH_SIZE) {
        const batch = allItems.slice(i, i + BATCH_SIZE);
        await Promise.all(batch.map(async (item) => {
            try {
                console.log(`Scraping ${item.name}...`);
                const details = await scrapeItem(item.url, item.name);
                if (details) {
                    item.calories = details.calories;
                    item.protein = details.protein;
                    item.carbs = details.carbs;
                    item.fat = details.fat;
                    item.serving_size = details.serving_size;
                }
            } catch (err) {
                console.error(`Failed to scrape ${item.name}:`, err.message);
            }
        }));
    }

    // Organize items by meal
    allItems.forEach(item => {
        const mealName = item.mealName;
        delete item.mealName;
        delete item.url;
        meals[mealName].push(item);
    });

    const menuData = {
        date: new Date().toISOString().split('T')[0],
        meals
    };

    // Update cache
    menuCache = {
        data: menuData,
        timestamp: Date.now(),
        date: today
    };

    console.log(`Scraping complete! Total items: ${allItems.length}`);
    return menuData;
};

// Scrape menu for a specific date
const scrapeMenuForDate = async (dateString) => {
    const menuURL = buildMenuURL(dateString);
    console.log(`Scraping menu data for ${dateString}...`);
    console.log(`URL: ${menuURL}`);
    
    const $ = await fetchHTML(menuURL);
    if (!$) return null;

    const meals = {
        "Breakfast": [],
        "Lunch": [],
        "Dinner": []
    };

    const mealPanes = {
        '#pane-1': 'Breakfast',
        '#pane-2': 'Lunch',
        '#pane-3': 'Dinner'
    };

    const allItems = [];

    for (const [paneId, mealName] of Object.entries(mealPanes)) {
        const pane = $(paneId);
        if (pane.length) {
            const links = pane.find('a[href^="label.aspx"]');
            links.each((i, el) => {
                const name = $(el).text().trim();
                if (!name) return;
                
                const href = $(el).attr('href');
                const fullUrl = `https://nutrition.umd.edu/${href}`;

                const item = {
                    id: Math.floor(Math.random() * 1000000),
                    name,
                    url: fullUrl,
                    serving_size: "1 serving",
                    calories: 0,
                    protein: 0,
                    carbs: 0,
                    fat: 0,
                    mealName
                };

                allItems.push(item);
            });
        }
    }

    console.log(`Found ${allItems.length} items total. Scraping nutrition details...`);

    const BATCH_SIZE = 5;
    for (let i = 0; i < allItems.length; i += BATCH_SIZE) {
        const batch = allItems.slice(i, i + BATCH_SIZE);
        await Promise.all(batch.map(async (item) => {
            try {
                console.log(`Scraping ${item.name}...`);
                const details = await scrapeItem(item.url, item.name);
                if (details) {
                    item.calories = details.calories;
                    item.protein = details.protein;
                    item.carbs = details.carbs;
                    item.fat = details.fat;
                    item.serving_size = details.serving_size;
                }
            } catch (err) {
                console.error(`Failed to scrape ${item.name}:`, err.message);
            }
        }));
    }

    allItems.forEach(item => {
        const mealName = item.mealName;
        delete item.mealName;
        delete item.url;
        meals[mealName].push(item);
    });

    const menuData = {
        date: dateString,
        meals
    };

    console.log(`Scraping complete! Total items: ${allItems.length}`);
    return menuData;
};

module.exports = { scrapeMenu, scrapeMenuForDate, formatDate };
