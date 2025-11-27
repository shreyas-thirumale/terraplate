# API Documentation

Base URL: `http://localhost:8080/api`

## Endpoints

### GET /menu/today

Fetch today's menu with nutrition information, or a specific date's menu.

**Query Parameters:**
- `date` (optional): Date in MM/DD/YYYY format (e.g., "11/27/2025")

**Response:**
```json
{
  "date": "11/27/2025",
  "meals": {
    "Breakfast": [
      {
        "id": 123456,
        "name": "Scrambled Eggs",
        "serving_size": "1 serving",
        "calories": 180,
        "protein": 12.5,
        "carbs": 2.3,
        "fat": 13.2
      }
    ],
    "Lunch": [...],
    "Dinner": [...]
  }
}
```

**Status Codes:**
- `200 OK` - Success
- `400 Bad Request` - Invalid date format
- `500 Internal Server Error` - Failed to fetch menu

**Caching:**
- Data is cached for 1 hour per date
- Cache is date-specific (different dates have separate caches)
- Subsequent requests within the hour return cached data

**Examples:**
```bash
# Get today's menu
curl http://localhost:8080/api/menu/today

# Get menu for specific date
curl "http://localhost:8080/api/menu/today?date=11/27/2025"
```

---

### POST /user-selection

Save a user's daily food selection.

**Request Body:**
```json
{
  "items": [
    {
      "id": 123456,
      "name": "Scrambled Eggs",
      "serving_size": "1 serving",
      "calories": 180,
      "protein": 12.5,
      "carbs": 2.3,
      "fat": 13.2,
      "quantity": 1.5
    }
  ]
}
```

**Response:**
```json
{
  "message": "Selection saved successfully",
  "data": {
    "items": [...],
    "timestamp": "2024-11-27T10:30:00.000Z"
  }
}
```

**Status Codes:**
- `201 Created` - Selection saved successfully
- `400 Bad Request` - Invalid request body
- `500 Internal Server Error` - Failed to save

**Example:**
```bash
curl -X POST http://localhost:8080/api/user-selection \
  -H "Content-Type: application/json" \
  -d '{
    "items": [
      {
        "id": 1,
        "name": "Test Item",
        "calories": 100,
        "protein": 10,
        "carbs": 20,
        "fat": 5,
        "serving_size": "1 serving",
        "quantity": 1
      }
    ]
  }'
```

---

### GET /user-selection

Retrieve all saved user selections.

**Response:**
```json
[
  {
    "items": [...],
    "timestamp": "2024-11-27T10:30:00.000Z"
  },
  {
    "items": [...],
    "timestamp": "2024-11-27T15:45:00.000Z"
  }
]
```

**Status Codes:**
- `200 OK` - Success

**Example:**
```bash
curl http://localhost:8080/api/user-selection
```

---

## Data Models

### FoodItem
```typescript
interface FoodItem {
  id: number;              // Unique identifier
  name: string;            // Item name
  serving_size: string;    // e.g., "1 serving", "2 slices"
  calories: number;        // Calories per serving
  protein: number;         // Protein in grams
  carbs: number;          // Carbohydrates in grams
  fat: number;            // Fat in grams
}
```

### UserSelectionItem
```typescript
interface UserSelectionItem extends FoodItem {
  quantity: number;        // Number of servings (e.g., 1.5)
}
```

### MenuData
```typescript
interface MenuData {
  date: string;           // ISO date string (YYYY-MM-DD)
  meals: {
    [key: string]: FoodItem[];  // "Breakfast", "Lunch", "Dinner"
  };
}
```

### UserSelection
```typescript
interface UserSelection {
  items: UserSelectionItem[];
  timestamp?: string;     // ISO timestamp (added by server)
}
```

---

## Error Responses

All errors follow this format:

```json
{
  "error": "Error message description"
}
```

### Common Errors

**400 Bad Request**
```json
{
  "error": "Invalid selection data"
}
```

**500 Internal Server Error**
```json
{
  "error": "Failed to load menu data"
}
```

---

## Rate Limiting

Currently no rate limiting is implemented.

**Planned:**
- 100 requests per minute per IP
- 1000 requests per hour per IP

---

## CORS

CORS is enabled for all origins in development.

**Production:**
- Should be restricted to specific domains
- Configure in `server/index.js`

---

## Authentication

Currently no authentication is required.

**Planned:**
- JWT-based authentication
- User-specific data storage
- API keys for external access

---

## Scraping Details

### Source
- UMD Nutrition Website: `https://nutrition.umd.edu`
- Default location: 19 (South Campus Dining Hall)
- URL format: `https://nutrition.umd.edu?locationNum=19&dtdate=MM/DD/YYYY`

### Process
1. Build URL with current date (or specified date)
2. Fetch main menu page for that date
3. Extract food item links from meal panes (#pane-1, #pane-2, #pane-3)
4. Scrape nutrition details for each item
5. Process in batches of 5 to avoid overwhelming the server
6. Cache results for 1 hour per date

### Date Handling
- Automatically uses current date if not specified
- Supports custom dates via query parameter
- Date format: MM/DD/YYYY (e.g., 11/27/2025)
- Cache is date-specific

### Limitations
- Scraping takes 30-60 seconds on first load
- Some items may have incomplete data
- Website structure changes may break scraper
- Only supports one dining hall at a time (configurable via LOCATION_NUM env var)

---

## Environment Variables

### Server
```bash
PORT=8080                    # Server port
LOCATION_NUM=19              # UMD dining hall location (19 = South Campus)
NODE_ENV=development         # Environment

# Other UMD Dining Hall Location Numbers:
# 16 = North Campus Dining Hall
# 19 = South Campus Dining Hall (default)
# 51 = The Diner
# Check UMD's nutrition site for other locations

# Note: Date is automatically handled by the system using current date
# Format: MM/DD/YYYY (e.g., 11/27/2025)
```

### Client
```bash
NEXT_PUBLIC_API_URL=http://localhost:8080/api
```

---

## Testing the API

### Using cURL

**Get menu:**
```bash
curl http://localhost:8080/api/menu/today
```

**Save selection:**
```bash
curl -X POST http://localhost:8080/api/user-selection \
  -H "Content-Type: application/json" \
  -d '{"items":[...]}'
```

**Get selections:**
```bash
curl http://localhost:8080/api/user-selection
```

### Using Postman

1. Import the endpoints
2. Set base URL to `http://localhost:8080/api`
3. Test each endpoint

### Using JavaScript

```javascript
// Get menu
const menu = await fetch('http://localhost:8080/api/menu/today')
  .then(res => res.json());

// Save selection
await fetch('http://localhost:8080/api/user-selection', {
  method: 'POST',
  headers: { 'Content-Type': 'application/json' },
  body: JSON.stringify({ items: [...] })
});

// Get selections
const selections = await fetch('http://localhost:8080/api/user-selection')
  .then(res => res.json());
```

---

## Future API Endpoints

### Planned
- `GET /menu/:date` - Get menu for specific date
- `GET /dining-halls` - List all dining halls
- `GET /menu/:hall/:date` - Get menu for specific hall and date
- `POST /auth/register` - User registration
- `POST /auth/login` - User login
- `GET /user/profile` - Get user profile
- `GET /user/history` - Get user's food history
- `GET /user/stats` - Get user's nutrition statistics

---

## Changelog

### v1.0.0 (Current)
- Initial API release
- Basic menu fetching
- User selection storage
- In-memory data storage

### Planned v1.1.0
- Database integration
- User authentication
- Multiple dining halls
- Historical data

---

## Support

For API issues or questions:
- Open an issue on GitHub
- Check [TROUBLESHOOTING.md](TROUBLESHOOTING.md)
- Review this documentation
