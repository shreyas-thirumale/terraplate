# Testing Guide for TerraPlate

## Manual Testing Checklist

### Backend Testing

1. **Start the server**
   ```bash
   cd server
   node index.js
   ```
   - Server should start on port 8080
   - No errors in console

2. **Test Menu Endpoint**
   ```bash
   curl http://localhost:8080/api/menu/today
   ```
   - Should return JSON with menu data
   - Check for breakfast, lunch, and dinner items
   - Verify nutrition data is populated

3. **Test Save Selection Endpoint**
   ```bash
   curl -X POST http://localhost:8080/api/user-selection \
     -H "Content-Type: application/json" \
     -d '{"items":[{"id":1,"name":"Test","calories":100,"protein":10,"carbs":20,"fat":5,"serving_size":"1 serving","quantity":1}]}'
   ```
   - Should return 201 status
   - Check saved data with: `curl http://localhost:8080/api/user-selection`

### Frontend Testing

1. **Start the client**
   ```bash
   cd client
   npm run dev
   ```
   - Should start on port 3000
   - No build errors

2. **UI Testing**
   - [ ] Page loads without errors
   - [ ] Menu items display correctly
   - [ ] Search functionality works
   - [ ] Can add items with different quantities
   - [ ] Selected items appear in sidebar
   - [ ] Macro totals update correctly
   - [ ] Can remove items from selection
   - [ ] Save button works
   - [ ] Responsive design works on mobile

3. **Edge Cases**
   - [ ] Empty menu handling
   - [ ] Network error handling
   - [ ] Invalid quantity inputs
   - [ ] Saving with no items selected (should be disabled)

## Known Issues

1. **Scraping Limitations**
   - UMD's nutrition site structure may change
   - Some items may have missing nutrition data
   - Scraping is slow for large menus (uses batching)

2. **Data Persistence**
   - Currently uses in-memory storage
   - Data is lost on server restart
   - No user authentication

## Future Testing Needs

- Unit tests for scraper functions
- Integration tests for API endpoints
- E2E tests with Playwright or Cypress
- Performance testing for large menus
- Accessibility testing
