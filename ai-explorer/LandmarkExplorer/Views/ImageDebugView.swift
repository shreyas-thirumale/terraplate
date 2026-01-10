//
//  ImageDebugView.swift
//  LandmarkExplorer
//
//  Debug view to help diagnose image loading issues
//

import SwiftUI

struct ImageDebugView: View {
    @EnvironmentObject var modelData: ModelData
    
    var body: some View {
        NavigationStack {
            List {
                Section("Image Loading Test") {
                    ForEach(modelData.landmarks) { landmark in
                        VStack(alignment: .leading, spacing: 8) {
                            Text(landmark.name)
                                .font(.headline)
                            
                            Text("Image name: \(landmark.imageName)")
                                .font(.caption)
                                .foregroundStyle(.secondary)
                            
                            HStack(spacing: 12) {
                                // Test 1: Direct Image
                                VStack {
                                    Image(landmark.imageName)
                                        .resizable()
                                        .aspectRatio(contentMode: .fill)
                                        .frame(width: 60, height: 60)
                                        .clipped()
                                        .cornerRadius(8)
                                        .overlay {
                                            if UIImage(named: landmark.imageName) == nil {
                                                Color.red.opacity(0.3)
                                            }
                                        }
                                    Text("Direct")
                                        .font(.caption2)
                                }
                                
                                // Test 2: UIImage check
                                VStack {
                                    if let uiImage = UIImage(named: landmark.imageName) {
                                        Image(uiImage: uiImage)
                                            .resizable()
                                            .aspectRatio(contentMode: .fill)
                                            .frame(width: 60, height: 60)
                                            .clipped()
                                            .cornerRadius(8)
                                        Text("✓ Found")
                                            .font(.caption2)
                                            .foregroundStyle(.green)
                                    } else {
                                        Rectangle()
                                            .fill(Color.red.opacity(0.3))
                                            .frame(width: 60, height: 60)
                                            .cornerRadius(8)
                                            .overlay {
                                                Image(systemName: "xmark")
                                                    .foregroundStyle(.red)
                                            }
                                        Text("✗ Missing")
                                            .font(.caption2)
                                            .foregroundStyle(.red)
                                    }
                                }
                                
                                // Test 3: LandmarkImage component
                                VStack {
                                    LandmarkImage(imageName: landmark.imageName, width: 60, height: 60)
                                        .cornerRadius(8)
                                    Text("Component")
                                        .font(.caption2)
                                }
                            }
                        }
                        .padding(.vertical, 4)
                    }
                }
                
                Section("Instructions") {
                    Text("Images should appear in the middle column if they're properly added to Assets.xcassets")
                        .font(.caption)
                    
                    Text("To add images:")
                        .font(.caption)
                        .fontWeight(.semibold)
                        .padding(.top, 4)
                    
                    Text("1. In Xcode, click Assets.xcassets in the navigator")
                        .font(.caption)
                    Text("2. Click the + button at the bottom")
                        .font(.caption)
                    Text("3. Select 'Image Set'")
                        .font(.caption)
                    Text("4. Name it exactly as shown above (e.g., 'turtlerock')")
                        .font(.caption)
                    Text("5. Drag your image file into the 1x slot")
                        .font(.caption)
                }
            }
            .navigationTitle("Image Debug")
        }
    }
}

#Preview {
    ImageDebugView()
        .environmentObject(ModelData())
}
