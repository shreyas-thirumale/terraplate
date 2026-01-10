#!/bin/bash

# Script to add an image to Assets.xcassets
# Usage: ./add_image.sh <image_name> <image_file_path>

if [ "$#" -ne 2 ]; then
    echo "Usage: ./add_image.sh <image_name> <image_file_path>"
    echo "Example: ./add_image.sh turtlerock ~/Downloads/turtle-rock.jpg"
    exit 1
fi

IMAGE_NAME=$1
IMAGE_FILE=$2
ASSETS_DIR="LandmarkExplorer/Assets.xcassets"
IMAGESET_DIR="$ASSETS_DIR/${IMAGE_NAME}.imageset"

# Check if image file exists
if [ ! -f "$IMAGE_FILE" ]; then
    echo "Error: Image file not found: $IMAGE_FILE"
    exit 1
fi

# Get file extension
EXT="${IMAGE_FILE##*.}"
FILENAME="${IMAGE_NAME}.${EXT}"

# Create imageset directory
mkdir -p "$IMAGESET_DIR"

# Copy image file
cp "$IMAGE_FILE" "$IMAGESET_DIR/$FILENAME"

# Create Contents.json
cat > "$IMAGESET_DIR/Contents.json" << EOF
{
  "images" : [
    {
      "filename" : "$FILENAME",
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
EOF

echo "✅ Successfully added $IMAGE_NAME to Assets.xcassets"
echo "   Location: $IMAGESET_DIR"
echo "   File: $FILENAME"
