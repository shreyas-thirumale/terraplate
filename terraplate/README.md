# 🍽️ TerraPlate

A web application for tracking calories and macros from UMD dining hall menus. Built with Next.js and Express.

## Features

- 📊 Real-time macro tracking (calories, protein, carbs, fat)
- 🔍 Search functionality for menu items
- 📅 Daily menu from UMD dining halls
- 💾 Save daily food logs
- 🎨 Modern, responsive UI

## Tech Stack

**Frontend:**
- Next.js 16
- React 19
- TypeScript
- Tailwind CSS

**Backend:**
- Express.js
- Cheerio (web scraping)
- Axios

## Getting Started

### Prerequisites
- Node.js 18+ installed
- npm or yarn

### Installation

1. Clone the repository
```bash
git clone <your-repo-url>
cd terraplate
```

2. Install server dependencies
```bash
cd server
npm install
```

3. Install client dependencies
```bash
cd ../client
npm install
```

### Running the Application

1. Start the backend server (from the `server` directory):
```bash
cd server
node index.js
```
The server will run on `http://localhost:8080`

2. Start the frontend (from the `client` directory):
```bash
cd client
npm run dev
```
The app will run on `http://localhost:3000`

3. Open your browser and navigate to `http://localhost:3000`

## Usage

1. Browse today's menu organized by meal (Breakfast, Lunch, Dinner)
2. Use the search bar to find specific items
3. Select quantity and add items to your daily log
4. View real-time macro totals in the dashboard
5. Remove items if needed
6. Save your daily log when done

## Project Structure

```
terraplate/
├── client/                 # Next.js frontend
│   ├── src/
│   │   ├── app/           # Next.js app directory
│   │   ├── components/    # React components
│   │   ├── services/      # API services
│   │   └── types.ts       # TypeScript types
│   └── package.json
├── server/                # Express backend
│   ├── services/
│   │   └── scraper.js    # UMD nutrition site scraper
│   ├── index.js          # Server entry point
│   └── package.json
└── README.md
```

## API Endpoints

- `GET /api/menu/today` - Fetch today's menu with nutrition data
- `POST /api/user-selection` - Save user's daily food selection
- `GET /api/user-selection` - Retrieve saved selections

## Documentation

- 🚀 [Quick Start](QUICKSTART.md) - Get started in 5 minutes
- 📋 [Features](FEATURES.md) - Complete feature list and roadmap
- 🔌 [API Documentation](API.md) - API endpoints and usage
- 🧪 [Testing Guide](TESTING.md) - How to test the application
- 🔧 [Troubleshooting](TROUBLESHOOTING.md) - Common issues and solutions
- 🚀 [Deployment Guide](DEPLOYMENT.md) - How to deploy to production
- 🤝 [Contributing](CONTRIBUTING.md) - How to contribute to the project

## Screenshots

### Main Dashboard
- Real-time macro tracking
- Searchable menu display
- Selected items sidebar

### History View
- View past daily logs
- Analyze macro trends
- Detailed item breakdowns

## Contributing

Contributions are welcome! Please feel free to submit a Pull Request.

1. Fork the repository
2. Create your feature branch (`git checkout -b feature/AmazingFeature`)
3. Commit your changes (`git commit -m 'Add some AmazingFeature'`)
4. Push to the branch (`git push origin feature/AmazingFeature`)
5. Open a Pull Request

## Known Limitations

- Data is stored in-memory (resets on server restart)
- Scraping can be slow for large menus
- UMD website structure changes may break scraper
- No user authentication yet

## Future Enhancements

See [FEATURES.md](FEATURES.md) for the complete roadmap.

## License

MIT

## Acknowledgments

- UMD Dining Services for providing nutrition information
- Built with Next.js, React, and Express
- Inspired by the need for better nutrition tracking at UMD

## Support

If you find this project helpful, consider:
- ⭐ Starring the repository
- 🐛 Reporting bugs
- 💡 Suggesting new features
- 🤝 Contributing code

---

Made with ❤️ for UMD students
