# Troubleshooting Images in Landmark Explorer

## Why Images Aren't Loading

Images in iOS apps must be in the **Assets.xcassets** folder with proper structure. Simply having image files in folders won't work - they need to be properly imported into the Xcode asset catalog.

## ✅ Correct Way to Add Images

### Method 1: Using Xcode (Recommended)

1. **Open the project in Xcode**
   ```bash
   open LandmarkExplorer.xcodeproj
   ```

2. **Navigate to Assets**
   - In the left sidebar (Project Navigator), click on `Assets.xcassets`
   - You should see AppIcon and AccentColor

3. **Add an Image Set**
   - Click the **+** button at the bottom of the asset list
   - Select **"Image Set"**
   - A new item called "Image" will appear

4. **Rename the Image Set**
   - Click on "Image" to select it
   - In the right sidebar (Attributes Inspector), change the name to match exactly:
     - `turtlerock` (for Turtle Rock)
     - `lakemcdonald` (for Lake McDonald)
     - etc. (see image-names.txt for all names)
   - **Important**: Names must be lowercase, no spaces, exactly as shown

5. **Add Your Image File**
   - You'll see three slots: 1x, 2x, 3x
   - Drag your image file into the **1x** slot
   - Or click the slot and select your file
   - Xcode will automatically handle the rest

6. **Verify**
   - The image should appear in the slot
   - The name should match the landmark's imageName property

7. **Repeat** for all 12 landmarks

### Method 2: Using the Script (After Manual Setup)

Once you understand the structure, you can use:
```bash
./add_image.sh turtlerock ~/Downloads/turtle-rock.jpg
```

But this only works if the Assets.xcassets structure is already set up correctly.

## 🔍 Checking If Images Are Loaded

### Option 1: Use the Debug View

I've created a debug view to help you see which images are loading:

1. In `ContentView.swift`, temporarily add a debug tab:

```swift
// Add this to the TabView in ContentView.swift
ImageDebugView()
    .tabItem {
        Label("Debug", systemImage: "ladybug")
    }
    .tag(Tab.debug)
```

2. Run the app and tap the Debug tab
3. You'll see a list showing which images are found (✓) or missing (✗)

### Option 2: Check in Xcode

1. Open Assets.xcassets
2. Look for image sets named exactly:
   - turtlerock
   - silversalmoncreek
   - chilkoottrail
   - stmarylake
   - twinlake
   - lakemcdonald
   - charleyrivers
   - icybay
   - rainbowlake
   - hiddenlake
   - chincoteague
   - umbagog

3. Each should have an image in at least the 1x slot

## ❌ Common Mistakes

### 1. Images in Wrong Location
**Wrong**: Putting images in `LandmarkExplorer/Images/` folder
**Right**: Adding them to `Assets.xcassets` through Xcode

### 2. Wrong Names
**Wrong**: `Turtle Rock.jpg`, `TurtleRock`, `turtle_rock`
**Right**: `turtlerock` (exactly as specified)

### 3. Not Using Xcode
**Wrong**: Manually creating folders and JSON files
**Right**: Using Xcode's interface to add images

### 4. Images Not in Asset Catalog
**Wrong**: Having image files anywhere in the project
**Right**: Images must be in Assets.xcassets with proper structure

## 🎨 Image Requirements

- **Format**: JPG or PNG (JPG recommended for photos)
- **Size**: 1000x750 pixels or larger (will be scaled down)
- **Aspect Ratio**: 4:3 or 16:9 works best
- **File Size**: Under 2MB per image

## 📝 Step-by-Step Example: Adding Turtle Rock

1. Find or download an image of Turtle Rock (Joshua Tree)
2. Open `LandmarkExplorer.xcodeproj` in Xcode
3. Click `Assets.xcassets` in the left sidebar
4. Click the + button → Image Set
5. Name it: `turtlerock` (all lowercase, no spaces)
6. Drag your image file into the 1x slot
7. Build and run (⌘R)
8. Go to Discover or Search tab
9. You should see the image!

## 🔧 Verifying the Setup

### Check 1: Asset Catalog Structure
```
Assets.xcassets/
├── AppIcon.appiconset/
├── AccentColor.colorset/
├── turtlerock.imageset/
│   ├── turtlerock.jpg
│   └── Contents.json
├── lakemcdonald.imageset/
│   ├── lakemcdonald.jpg
│   └── Contents.json
└── ... (other images)
```

### Check 2: Contents.json Format
Each imageset should have a Contents.json like this:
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

### Check 3: Build the Project
After adding images:
1. Clean build folder: Product → Clean Build Folder (⌘⇧K)
2. Build: ⌘B
3. Run: ⌘R

## 🎯 Quick Test

Add just ONE image first to test:

1. Download any landscape photo
2. Add it as `turtlerock` in Assets.xcassets
3. Run the app
4. Look for Turtle Rock in the Discover or Search tab
5. If you see the image, you did it right!
6. Repeat for the other 11 landmarks

## 💡 Alternative: Use Placeholder Images

If you don't have real images yet, the app works perfectly with the gradient fallbacks. The fallbacks are actually quite beautiful and show:
- Category-specific colors
- Icon overlays
- The landmark name

You can add real images later without changing any code!

## 🆘 Still Not Working?

1. **Clean and rebuild**:
   ```
   Product → Clean Build Folder (⌘⇧K)
   Product → Build (⌘B)
   ```

2. **Check the exact name**:
   - In Assets.xcassets, click the image set
   - Look at the name in the Attributes Inspector (right sidebar)
   - It must match exactly (case-sensitive)

3. **Verify the image file**:
   - Make sure the image file actually exists in the imageset folder
   - Try opening it to confirm it's not corrupted

4. **Check Xcode version**:
   - You need Xcode 15+ for iOS 17 features
   - Run: `xcodebuild -version`

5. **Try a different image**:
   - Sometimes image files can be corrupted
   - Try a different photo

## 📧 Debug Output

The `LandmarkImage` component now shows the image name in the fallback view, so you can see exactly what name it's looking for.

---

**Remember**: Images must be in Assets.xcassets, added through Xcode, with exact names matching the landmark's imageName property!
