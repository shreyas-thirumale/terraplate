// Test script to verify scraper works for specific dates
const { scrapeMenuForDate } = require('./services/scraper');

// Test date - change this to whatever date you want to test
const TEST_DATE = '12/03/2025';

console.log(`
╔════════════════════════════════════════╗
║     🧪 Scraper Test Script 🧪          ║
╚════════════════════════════════════════╝

Testing date: ${TEST_DATE}
URL will be: https://nutrition.umd.edu?locationNum=19&dtdate=${TEST_DATE}

Starting scrape...
`);

async function testScraper() {
    try {
        const startTime = Date.now();
        const menu = await scrapeMenuForDate(TEST_DATE);
        const endTime = Date.now();
        const duration = ((endTime - startTime) / 1000).toFixed(2);

        if (!menu) {
            console.error('❌ Failed to scrape menu - returned null');
            console.error('Possible reasons:');
            console.error('  - UMD website is down');
            console.error('  - Date has no menu available');
            console.error('  - Network connection issue');
            return;
        }

        console.log(`\n✅ Scrape completed in ${duration} seconds\n`);
        console.log('═══════════════════════════════════════');
        console.log('📊 RESULTS:');
        console.log('═══════════════════════════════════════\n');

        const totalItems = Object.values(menu.meals).reduce((sum, items) => sum + items.length, 0);
        
        console.log(`📅 Date: ${menu.date}`);
        console.log(`🍽️  Total Items: ${totalItems}\n`);

        // Breakdown by meal
        for (const [mealName, items] of Object.entries(menu.meals)) {
            console.log(`${getMealEmoji(mealName)} ${mealName}: ${items.length} items`);
            
            if (items.length > 0) {
                console.log('   Sample items:');
                items.slice(0, 3).forEach(item => {
                    console.log(`   - ${item.name}`);
                    console.log(`     Cal: ${item.calories} | P: ${item.protein}g | C: ${item.carbs}g | F: ${item.fat}g`);
                });
                if (items.length > 3) {
                    console.log(`   ... and ${items.length - 3} more items`);
                }
            } else {
                console.log('   ⚠️  No items found for this meal');
            }
            console.log('');
        }

        // Check for items with missing nutrition data
        const itemsWithNoData = [];
        for (const [mealName, items] of Object.entries(menu.meals)) {
            items.forEach(item => {
                if (item.calories === 0 && item.protein === 0 && item.carbs === 0 && item.fat === 0) {
                    itemsWithNoData.push({ meal: mealName, name: item.name });
                }
            });
        }

        if (itemsWithNoData.length > 0) {
            console.log('⚠️  WARNING: Some items have no nutrition data:');
            itemsWithNoData.slice(0, 5).forEach(item => {
                console.log(`   - ${item.meal}: ${item.name}`);
            });
            if (itemsWithNoData.length > 5) {
                console.log(`   ... and ${itemsWithNoData.length - 5} more`);
            }
            console.log('');
        }

        console.log('═══════════════════════════════════════');
        console.log('✅ Test completed successfully!');
        console.log('═══════════════════════════════════════\n');

    } catch (error) {
        console.error('\n❌ ERROR during scraping:');
        console.error(error);
        console.error('\nStack trace:');
        console.error(error.stack);
    }
}

function getMealEmoji(mealName) {
    const emojis = {
        'Breakfast': '🌅',
        'Lunch': '☀️',
        'Dinner': '🌙'
    };
    return emojis[mealName] || '🍽️';
}

// Run the test
testScraper();
