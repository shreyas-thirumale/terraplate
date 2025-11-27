# Troubleshooting Guide

## Common Issues and Solutions

### Server Won't Start

**Problem:** Server fails to start or crashes immediately

**Solutions:**
1. Check if port 8080 is already in use:
   ```bash
   lsof -i :8080
   # Kill the process if needed
   kill -9 <PID>
   ```

2. Verify dependencies are installed:
   ```bash
   cd server
   npm install
   ```

3. Check Node.js version (requires 18+):
   ```bash
   node --version
   ```

### Client Won't Start

**Problem:** Frontend fails to build or start

**Solutions:**
1. Clear Next.js cache:
   ```bash
   cd client
   rm -rf .next
   npm run dev
   ```

2. Reinstall dependencies:
   ```bash
   cd client
   rm -rf node_modules package-lock.json
   npm install
   ```

### Menu Not Loading

**Problem:** Frontend shows "Failed to load menu"

**Solutions:**
1. Verify backend is running:
   ```bash
   curl http://localhost:8080/api/menu/today
   ```

2. Check CORS settings in `server/index.js`

3. Verify UMD nutrition site is accessible:
   ```bash
   curl https://nutrition.umd.edu?locationNum=19
   ```

4. Check browser console for errors (F12)

### Scraping Issues

**Problem:** Menu items have no nutrition data (all zeros)

**Solutions:**
1. UMD's website structure may have changed
2. Check the scraper selectors in `server/services/scraper.js`
3. Test a single item URL manually:
   ```bash
   curl "https://nutrition.umd.edu/label.aspx?RecNumAndPort=XXXXX"
   ```

### Slow Performance

**Problem:** Menu takes too long to load

**Solutions:**
1. The scraper fetches nutrition data for each item individually
2. Adjust `BATCH_SIZE` in `server/services/scraper.js` (default: 5)
3. Reduce the number of items scraped per meal
4. Use the cache (data is cached for 1 hour)

### Save Not Working

**Problem:** "Save Daily Log" button doesn't work

**Solutions:**
1. Check browser console for errors
2. Verify backend endpoint:
   ```bash
   curl -X POST http://localhost:8080/api/user-selection \
     -H "Content-Type: application/json" \
     -d '{"items":[]}'
   ```
3. Check network tab in browser dev tools

## Getting Help

If you're still having issues:

1. Check the browser console (F12) for error messages
2. Check the server terminal for error logs
3. Verify both servers are running:
   - Backend: http://localhost:8080
   - Frontend: http://localhost:3000

## Environment Issues

### macOS
- Use `lsof -i :PORT` to check port usage
- May need to allow Node.js in firewall settings

### Windows
- Use `netstat -ano | findstr :PORT` to check port usage
- May need to run terminal as administrator

### Linux
- Use `netstat -tulpn | grep PORT` to check port usage
- Check firewall settings with `ufw status`
