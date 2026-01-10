# Quick Start Guide - Landmark Explorer

## 🚀 Get Running in 3 Steps

### 1. Open the Project
```bash
open LandmarkExplorer.xcodeproj
```
Or double-click `LandmarkExplorer.xcodeproj` in Finder

### 2. Select a Simulator
In Xcode:
- Click the device selector (top left, next to the play button)
- Choose any iPhone simulator (iPhone 15 Pro recommended)
- Or select your physical device if connected

### 3. Build and Run
- Press ⌘R (or click the Play button)
- Wait for the build to complete (~30 seconds first time)
- The app will launch in the simulator!

## ✨ What You'll See

The app opens to the **Discover Tab** with:
- Welcome message with your name
- Quick stats (0 visited, 0 favorites, 0 trips initially)
- Featured destinations carousel
- AI-powered recommendations
- Category explorer
- Recent activity feed

## 🎯 Try These Features

### 1. Browse Landmarks
- Tap the **Search** tab
- Scroll through 12 beautiful landmarks
- Tap any landmark to see full details

### 2. View Details
- See the hero image (or gradient fallback)
- Swipe through 4 tabs: Overview, Reviews, Weather, Planning
- Tap the heart icon to favorite
- Tap "Mark as Visited" to track your visits

### 3. Add to Favorites
- Tap the heart icon on any landmark
- Go to the **Favorites** tab to see your collection
- Favorites persist between app launches

### 4. Create a Trip
- Go to the **My Trips** tab
- Tap the + button
- Enter trip name, description, and dates
- Create your first trip plan!

### 5. Customize Your Profile
- Go to the **Profile** tab
- Tap "Edit Profile"
- Select your preferred activities
- Choose difficulty levels
- Set your crowd tolerance and budget
- Save and see personalized recommendations!

### 6. Search and Filter
- Go to **Search** tab
- Type in the search bar (try "lake" or "alaska")
- Tap the filter icon (slider icon)
- Select categories, difficulties, activities
- See real-time filtered results

## 📸 Adding Images (Optional)

The app works great without images, but you can add them:

### Quick Method
```bash
./add_image.sh turtlerock ~/Downloads/your-image.jpg
```

### In Xcode
1. Click `Assets.xcassets` in the project navigator
2. Click the + button → Image Set
3. Name it exactly: `turtlerock` (see image-names.txt for all names)
4. Drag your image into the 1x slot
5. Rebuild the app (⌘R)

See `IMAGES_GUIDE.md` for detailed instructions.

## 🎨 Without Images

Don't have images? No problem! The app shows:
- Beautiful gradient backgrounds
- Category-specific colors (mountains=brown, lakes=blue, rivers=cyan)
- Icon overlays
- All functionality works perfectly

## 🐛 Troubleshooting

### Xcode Won't Open
```bash
# Clean derived data
rm -rf ~/Library/Developer/Xcode/DerivedData/*

# Try opening from terminal
xed LandmarkExplorer.xcodeproj
```

### Build Errors
1. Make sure you're using Xcode 15+
2. Select iOS 17+ simulator
3. Clean build folder: Product → Clean Build Folder (⌘⇧K)
4. Rebuild: ⌘R

### Simulator Issues
- Restart simulator: Device → Restart
- Try a different simulator (iPhone 15, iPhone 14 Pro, etc.)

## 📱 Testing on Device

1. Connect your iPhone (iOS 17+)
2. Select your device in Xcode
3. You may need to:
   - Trust your Mac on the iPhone
   - Enable Developer Mode (Settings → Privacy & Security)
   - Sign the app with your Apple ID (Signing & Capabilities tab)

## 🎓 Learning the Code

### Start Here
1. `LandmarkExplorerApp.swift` - App entry point
2. `ContentView.swift` - Main tab navigation
3. `DiscoverView.swift` - Home screen with recommendations
4. `Models/Landmark.swift` - Core data model

### Key Concepts
- **@EnvironmentObject**: Shared data across views
- **@State**: Local view state
- **NavigationStack**: Modern navigation
- **Observable**: Reactive data updates

### Explore Features
- AI Recommendations: `Services/RecommendationEngine.swift`
- Image Handling: `Views/LandmarkImage.swift`
- Search & Filter: `Views/SearchView.swift`
- Trip Planning: `Views/MyTripsView.swift`

## 📚 Documentation

- `README.md` - Full project overview
- `PROJECT_STATUS.md` - Complete feature list
- `IMAGES_GUIDE.md` - Image setup instructions
- `image-names.txt` - Required image names

## 🎉 You're Ready!

The app is fully functional and ready to explore. Have fun discovering landmarks, creating trips, and customizing your experience!

---

**Need Help?** Check the other documentation files or review the code comments.
