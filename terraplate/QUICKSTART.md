# Quick Start Guide

Get TerraPlate running in 5 minutes!

## Step 1: Clone the Repository

```bash
git clone <your-repo-url>
cd terraplate
```

## Step 2: Install Dependencies

### Option A: Use the start script (Recommended)
```bash
chmod +x start.sh
./start.sh
```

This will automatically:
- Install all dependencies
- Start the backend server
- Start the frontend

### Option B: Manual installation

**Backend:**
```bash
cd server
npm install
```

**Frontend:**
```bash
cd client
npm install
```

## Step 3: Start the Servers

### Terminal 1 - Backend
```bash
cd server
node index.js
```

You should see:
```
Server running on http://localhost:8080
```

### Terminal 2 - Frontend
```bash
cd client
npm run dev
```

You should see:
```
▲ Next.js 16.0.3
- Local:        http://localhost:3000
```

## Step 4: Open the App

Open your browser and go to:
```
http://localhost:3000
```

## Step 5: Start Tracking!

1. **Browse the menu** - See today's breakfast, lunch, and dinner options
2. **Search for items** - Use the search bar to find specific foods
3. **Add items** - Select quantity and click "Add"
4. **Watch your macros** - See real-time totals in the dashboard
5. **Save your log** - Click "Save Daily Log" when done

## What You Should See

### On First Load
- The app will scrape UMD's nutrition website
- This takes 30-60 seconds for the first load
- Subsequent loads use cached data (1 hour cache)

### Menu Display
- Items organized by meal time
- Nutrition info for each item
- Search functionality
- Add to selection buttons

### Macro Dashboard
- Real-time calorie count
- Protein, carbs, and fat totals
- Color-coded for easy reading

### Selected Items
- List of items you've added
- Remove items if needed
- Save button to log your day

## Quick Tips

- **Quantities**: You can use 0.5, 1, 1.5, 2, etc.
- **Search**: Type any part of the food name
- **History**: Click "View History" to see past logs
- **Cache**: Menu data is cached for 1 hour

## Troubleshooting

### "Failed to load menu"
- Make sure the backend is running on port 8080
- Check if UMD's nutrition site is accessible
- See [TROUBLESHOOTING.md](TROUBLESHOOTING.md) for more help

### Port already in use
```bash
# Kill process on port 8080
lsof -i :8080
kill -9 <PID>

# Kill process on port 3000
lsof -i :3000
kill -9 <PID>
```

### Dependencies won't install
```bash
# Clear npm cache
npm cache clean --force

# Try again
cd server && npm install
cd ../client && npm install
```

## Next Steps

- Read [FEATURES.md](FEATURES.md) to see all features
- Check [TESTING.md](TESTING.md) to test the app
- See [DEPLOYMENT.md](DEPLOYMENT.md) to deploy to production

## Need Help?

- Check [TROUBLESHOOTING.md](TROUBLESHOOTING.md)
- Open an issue on GitHub
- Review the documentation

---

Happy tracking! 🍽️
