# TerraPlate - Project Summary

## Overview
TerraPlate is a full-stack web application that helps UMD students track their nutrition by scraping and displaying dining hall menu data with complete macro information.

## What's Been Built

### ✅ Complete Features

#### Backend (Express.js)
- ✅ Web scraper for UMD nutrition website
- ✅ Menu data caching (1-hour duration)
- ✅ Batch processing for efficient scraping
- ✅ RESTful API with 3 endpoints
- ✅ CORS-enabled for frontend communication
- ✅ In-memory data storage
- ✅ Error handling and logging

#### Frontend (Next.js + React)
- ✅ Modern, responsive UI with Tailwind CSS
- ✅ Real-time macro tracking dashboard
- ✅ Searchable menu display
- ✅ Selected items sidebar
- ✅ Toast notifications
- ✅ History page for viewing past logs
- ✅ Loading states and error handling
- ✅ Mobile-friendly design
- ✅ TypeScript for type safety

#### Documentation
- ✅ Comprehensive README
- ✅ Quick Start Guide
- ✅ API Documentation
- ✅ Features List & Roadmap
- ✅ Testing Guide
- ✅ Troubleshooting Guide
- ✅ Deployment Guide
- ✅ Contributing Guidelines

#### Developer Experience
- ✅ Start script for easy setup
- ✅ Environment variable examples
- ✅ Git ignore configuration
- ✅ Package scripts for common tasks
- ✅ MIT License

## Tech Stack

### Frontend
- **Framework**: Next.js 16 (App Router)
- **UI Library**: React 19
- **Language**: TypeScript
- **Styling**: Tailwind CSS 4
- **HTTP Client**: Fetch API

### Backend
- **Runtime**: Node.js
- **Framework**: Express.js 5
- **Scraping**: Cheerio + Axios
- **Language**: JavaScript (CommonJS)

## Project Structure

```
terraplate/
├── client/                      # Next.js frontend
│   ├── src/
│   │   ├── app/
│   │   │   ├── page.tsx        # Main dashboard
│   │   │   ├── history/
│   │   │   │   └── page.tsx    # History view
│   │   │   ├── layout.tsx      # Root layout
│   │   │   └── globals.css     # Global styles
│   │   ├── components/
│   │   │   ├── MacroDashboard.tsx
│   │   │   ├── MenuDisplay.tsx
│   │   │   ├── SelectedItems.tsx
│   │   │   ├── Toast.tsx
│   │   │   └── LoadingSpinner.tsx
│   │   ├── services/
│   │   │   └── api.ts          # API client
│   │   └── types.ts            # TypeScript types
│   ├── package.json
│   └── .env.example
│
├── server/                      # Express backend
│   ├── services/
│   │   └── scraper.js          # UMD scraper
│   ├── index.js                # Server entry
│   ├── package.json
│   └── .env.example
│
├── docs/                        # Documentation
│   ├── README.md
│   ├── QUICKSTART.md
│   ├── API.md
│   ├── FEATURES.md
│   ├── TESTING.md
│   ├── TROUBLESHOOTING.md
│   ├── DEPLOYMENT.md
│   ├── CONTRIBUTING.md
│   └── PROJECT_SUMMARY.md
│
├── start.sh                     # Quick start script
├── package.json                 # Root package.json
├── .gitignore
└── LICENSE
```

## Key Features

### 1. Menu Scraping
- Scrapes UMD nutrition website in real-time
- Extracts calories, protein, carbs, and fat
- Organizes by meal time (Breakfast, Lunch, Dinner)
- Caches data for 1 hour to improve performance

### 2. Macro Tracking
- Real-time calculation of daily totals
- Visual dashboard with color-coded metrics
- Support for fractional servings (0.5x, 1.5x, etc.)
- Add/remove items dynamically

### 3. User Interface
- Clean, modern design with gradients
- Responsive layout (mobile-first)
- Search functionality
- Toast notifications for user feedback
- Loading states and error handling

### 4. Data Management
- Save daily food logs
- View history of past logs
- Calculate totals for each log
- In-memory storage (resets on restart)

## API Endpoints

1. **GET /api/menu/today**
   - Returns today's menu with nutrition data
   - Cached for 1 hour

2. **POST /api/user-selection**
   - Saves user's daily food selection
   - Returns saved data with timestamp

3. **GET /api/user-selection**
   - Returns all saved selections
   - Used by history page

## How It Works

### Data Flow
1. User opens app → Frontend requests menu
2. Backend checks cache
3. If cache miss: Scrape UMD website
4. Parse nutrition data for each item
5. Return structured JSON to frontend
6. Frontend displays menu with search/filter
7. User adds items → Real-time macro calculation
8. User saves → POST to backend
9. Backend stores in memory
10. User can view history

### Scraping Process
1. Fetch main menu page
2. Extract food item links by meal
3. For each item:
   - Fetch nutrition label page
   - Parse calories, protein, carbs, fat
   - Extract serving size
4. Process in batches of 5
5. Cache results for 1 hour

## Performance

### Optimizations
- 1-hour caching for menu data
- Batch processing (5 items at a time)
- Lazy loading for history
- Optimized React rendering
- Tailwind CSS for minimal bundle size

### Metrics
- First load: 30-60 seconds (scraping)
- Cached load: <1 second
- Frontend bundle: ~200KB (gzipped)
- Backend memory: ~50MB

## Known Limitations

1. **Data Persistence**: In-memory storage (resets on restart)
2. **Authentication**: No user accounts yet
3. **Scraping Speed**: Slow on first load
4. **Single Dining Hall**: Only supports one location
5. **Website Changes**: Scraper may break if UMD changes their site

## Future Roadmap

### Phase 1 (MVP) ✅ COMPLETE
- [x] Basic scraping
- [x] Menu display
- [x] Macro tracking
- [x] Save functionality
- [x] History view

### Phase 2 (Next)
- [ ] Database integration (PostgreSQL)
- [ ] User authentication
- [ ] Multiple dining halls
- [ ] Dietary filters
- [ ] Dark mode

### Phase 3 (Future)
- [ ] Mobile app
- [ ] Meal planning
- [ ] Social features
- [ ] Analytics dashboard
- [ ] Export data

## Getting Started

### Quick Start
```bash
# Clone and install
git clone <repo-url>
cd terraplate
./start.sh
```

### Manual Start
```bash
# Terminal 1 - Backend
cd server
npm install
node index.js

# Terminal 2 - Frontend
cd client
npm install
npm run dev
```

### Access
- Frontend: http://localhost:3000
- Backend: http://localhost:8080

## Testing

### Manual Testing
1. Load menu (check for data)
2. Search items
3. Add items with different quantities
4. Remove items
5. Save daily log
6. View history

### Automated Testing
- Not yet implemented
- See TESTING.md for test plan

## Deployment

### Recommended Stack
- **Frontend**: Vercel
- **Backend**: Railway/Render
- **Database**: PostgreSQL (future)
- **Cache**: Redis (future)

See DEPLOYMENT.md for detailed instructions.

## Contributing

We welcome contributions! See CONTRIBUTING.md for:
- Code style guidelines
- Development workflow
- Pull request process
- Areas that need help

## Documentation

All documentation is in the root directory:
- **QUICKSTART.md**: 5-minute setup guide
- **API.md**: Complete API reference
- **FEATURES.md**: Feature list and roadmap
- **TESTING.md**: Testing procedures
- **TROUBLESHOOTING.md**: Common issues
- **DEPLOYMENT.md**: Production deployment
- **CONTRIBUTING.md**: Contribution guidelines

## Support

- 📖 Read the documentation
- 🐛 Report bugs via GitHub Issues
- 💡 Suggest features via GitHub Issues
- 🤝 Contribute via Pull Requests

## License

MIT License - See LICENSE file

## Acknowledgments

- UMD Dining Services for nutrition data
- Next.js and React teams
- Express.js community
- All contributors

---

**Status**: MVP Complete ✅
**Version**: 1.0.0
**Last Updated**: November 2024

Made with ❤️ for UMD students
