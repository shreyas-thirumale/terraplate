# Adding Images to Landmark Explorer

## How to Add Landmark Images

The app expects images with the following names in `Assets.xcassets`:

### Required Image Names:
1. `turtlerock` - Turtle Rock (Joshua Tree)
2. `silversalmoncreek` - Silver Salmon Creek
3. `chilkoottrail` - Chilkoot Trail
4. `stmarylake` - St. Mary Lake
5. `twinlake` - Twin Lake
6. `lakemcdonald` - Lake McDonald
7. `charleyrivers` - Charley Rivers
8. `icybay` - Icy Bay
9. `rainbowlake` - Rainbow Lake
10. `hiddenlake` - Hidden Lake
11. `chincoteague` - Chincoteague
12. `umbagog` - Lake Umbagog

## Steps to Add Images in Xcode:

### Method 1: Using Xcode (Recommended)
1. Open the project in Xcode
2. In the Project Navigator, click on `Assets.xcassets`
3. Click the `+` button at the bottom
4. Select "Image Set"
5. Name it exactly as shown above (e.g., `turtlerock`)
6. Drag your image file into the 1x, 2x, or 3x slot
7. Repeat for all 12 landmarks

### Method 2: Manual File System
1. For each image, create a folder: `LandmarkExplorer/Assets.xcassets/[imagename].imageset/`
2. Add your image file (e.g., `turtlerock.jpg`)
3. Create a `Contents.json` file in that folder:

```json
{
  "images" : [
    {
      "filename" : "turtlerock.jpg",
      "idiom" : "universal",
      "scale" : "1x"
    },
    {
      "idiom" : "universal",
      "scale" : "2x"
    },
    {
      "idiom" : "universal",
      "scale" : "3x"
    }
  ],
  "info" : {
    "author" : "xcode",
    "version" : 1
  }
}
```

## Image Specifications:
- **Format**: JPG or PNG
- **Recommended Size**: 1000x750 pixels (landscape orientation)
- **Aspect Ratio**: 4:3 or 16:9 works best
- **File Size**: Keep under 2MB for optimal performance

## Fallback Behavior:
If an image is not found, the app will display:
- A gradient background with the landmark's category color
- A photo icon placeholder
- This ensures the app works even without images

## Finding Images:
You can find free landscape images from:
- **Unsplash** (unsplash.com) - Free high-quality photos
- **Pexels** (pexels.com) - Free stock photos
- **Pixabay** (pixabay.com) - Free images
- **National Park Service** (nps.gov) - Public domain park photos

Search for the landmark names or similar locations to find appropriate images.

## Testing:
After adding images:
1. Build and run the app (⌘R)
2. Check the Discover tab for featured destinations
3. Browse the Search tab to see all landmarks
4. Tap on a landmark to see the full-size hero image

The `LandmarkImage` component will automatically:
- Load the image if it exists
- Show a beautiful gradient fallback if it doesn't
- Handle all aspect ratios and sizing
