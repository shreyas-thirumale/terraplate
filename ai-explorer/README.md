# Landmark Explorer - AI-Powered Travel Companion

A sophisticated iOS travel companion application built entirely in SwiftUI that transforms the basic Apple Landmarks tutorial into a production-ready, feature-rich platform for discovering and planning visits to natural landmarks and national parks across the United States.

## Features

### 🔍 Discover Tab
- Personalized welcome with user stats
- Featured destinations carousel
- AI-powered recommendations with confidence scores
- Category explorer (Mountains, Lakes, Rivers)
- Recent activity feed

### 🔎 Search Tab
- Full-text search across all landmark data
- Advanced multi-criteria filtering:
  - Categories, States, Difficulty levels
  - Activities, Price range, Crowd levels
  - Minimum rating, Distance radius
- Multiple sort options (Relevance, Rating, Name, Distance)
- Active filter chips with quick removal

### 🗺️ My Trips Tab
- Create and manage trip plans
- Multi-destination itineraries
- Budget tracking (estimated vs actual)
- Trip status management (Planning → Confirmed → In Progress → Completed → Cancelled)
- Packing lists and detailed itinerary items

### ❤️ Favorites Tab
- Quick access to favorited landmarks
- One-tap navigation to detailed views
- Same rich landmark cards as search results

### 👤 Profile Tab
- Personal information management
- Travel preferences configuration
- Travel statistics dashboard
- Activity history tracking
- Preference-based AI learning

### 📍 Landmark Detail View
Four comprehensive tabs:
1. **Overview**: Description, activities, amenities, visitor tips, map
2. **Reviews**: User reviews with ratings and helpful votes
3. **Weather**: Current conditions, 7-day forecast, weather alerts
4. **Planning**: Add to trip, mark as visited, practical information

## AI Recommendation Engine

The sophisticated recommendation algorithm considers 15+ factors:
- User preference matching (activities, categories, difficulty)
- Historical behavior (visits, favorites, searches)
- Location-based scoring
- Seasonal optimization
- Budget alignment
- Accessibility matching
- Crowd level preferences
- Social proof (ratings, reviews)
- Diversity encouragement
- Weather considerations

Each recommendation includes:
- Confidence score (0-100%)
- Recommendation type (Perfect Match, Discovery, Trending, Similar, Nearby, Revisit)
- Specific reasons (up to 5 personalized explanations)
- Visual indicators with color-coded badges

## Data Models

### Landmark (30+ properties)
- Basic info: name, location, park, coordinates, description
- Difficulty levels: Easy, Moderate, Challenging, Expert
- Activities: Hiking, Photography, Fishing, Camping, Rock Climbing, Wildlife Viewing, etc.
- Amenities: Parking, Restrooms, Trail Maps, Visitor Centers, Camping facilities
- Practical details: Entry fees, duration, accessibility, crowd levels
- User-generated: Ratings, review counts, visitor tips
- Best visiting seasons and tags

### UserProfile
- Personal information and preferences
- Travel statistics and history
- Search and interaction tracking
- AI learning data

### Review
- Multi-dimensional ratings
- Category-specific scores
- Social features (helpful votes)

### TripPlan
- Itinerary management
- Budget tracking
- Packing lists
- Status workflow

### WeatherData
- Current conditions
- 7-day forecasts
- Weather alerts

## Included Landmarks

12 landmarks across multiple states:
- **California**: Turtle Rock (Joshua Tree National Park)
- **Alaska**: Silver Salmon Creek, Chilkoot Trail, Twin Lake, Charley Rivers, Icy Bay, Rainbow Lake
- **Montana**: St. Mary Lake, Lake McDonald (Glacier National Park)
- **Washington**: Hidden Lake (North Cascades)
- **Virginia**: Chincoteague (Wildlife Refuge)
- **New Hampshire**: Lake Umbagog

## Technical Stack

- **Framework**: SwiftUI (iOS 17+)
- **State Management**: Observable objects with @Published properties
- **Location**: Core Location for distance calculations
- **Maps**: MapKit for interactive maps
- **Persistence**: UserDefaults for profile storage
- **Architecture**: MVVM with service layer
- **Data**: JSON-based landmark data

## Project Structure

```
LandmarkExplorer/
├── Models/
│   ├── Landmark.swift
│   ├── UserProfile.swift
│   ├── Review.swift
│   ├── TripPlan.swift
│   ├── WeatherData.swift
│   ├── ModelData.swift
│   └── LandmarkData.swift
├── Views/
│   ├── ContentView.swift
│   ├── DiscoverView.swift
│   ├── SearchView.swift
│   ├── LandmarkDetailView.swift
│   ├── MyTripsView.swift
│   ├── FavoritesView.swift
│   └── ProfileView.swift
├── Services/
│   ├── RecommendationEngine.swift
│   └── WeatherService.swift
└── LandmarkExplorerApp.swift
```

## Getting Started

1. Open the project in Xcode 15 or later
2. (Optional) Add landmark images to Assets.xcassets - see [IMAGES_GUIDE.md](IMAGES_GUIDE.md)
3. Select a simulator or device running iOS 17+
4. Build and run (⌘R)

### Adding Images

The app includes a smart `LandmarkImage` component that:
- Displays your images if they exist in Assets.xcassets
- Shows beautiful gradient fallbacks if images are missing
- Handles all sizing and aspect ratios automatically

See [IMAGES_GUIDE.md](IMAGES_GUIDE.md) for detailed instructions on adding images, or use the included script:

```bash
./add_image.sh turtlerock ~/Downloads/turtle-rock-photo.jpg
```

## Key Features for Portfolio

This app demonstrates:
- ✅ Advanced iOS development with SwiftUI
- ✅ AI/ML concepts (recommendation algorithms, scoring systems)
- ✅ Complex data architecture (6 interconnected models)
- ✅ User experience design (intuitive navigation, comprehensive information architecture)
- ✅ State management (Observable objects, environment objects)
- ✅ Search & filtering (multi-criteria with real-time results)
- ✅ Social features (reviews, ratings, user-generated content)
- ✅ Trip planning (complex itinerary management)
- ✅ Weather integration (API-ready structure)
- ✅ Analytics (user behavior tracking)
- ✅ Scalable architecture (modular design)

## Future Enhancements

- Real weather API integration
- Photo upload for landmarks
- Social sharing and collaboration
- Offline mode with local caching
- AR features for on-site exploration
- Integration with calendar and reminders
- Export trip itineraries to PDF
- Integration with mapping apps for navigation

## License

This project is created for educational and portfolio purposes.

## Author

Built with SwiftUI as a comprehensive demonstration of iOS development skills.
