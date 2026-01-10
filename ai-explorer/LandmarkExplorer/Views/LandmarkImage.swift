//
//  LandmarkImage.swift
//  LandmarkExplorer
//

import SwiftUI

struct LandmarkImage: View {
    let imageName: String
    var width: CGFloat? = nil
    var height: CGFloat? = nil
    
    var body: some View {
        Group {
            // Try multiple ways to load the image
            if let _ = UIImage(named: imageName) {
                Image(imageName)
                    .resizable()
                    .aspectRatio(contentMode: .fill)
            } else if let _ = UIImage(named: imageName.lowercased()) {
                Image(imageName.lowercased())
                    .resizable()
                    .aspectRatio(contentMode: .fill)
            } else {
                // Fallback gradient when image is not found
                LinearGradient(
                    colors: [Color.blue.opacity(0.4), Color.purple.opacity(0.3)],
                    startPoint: .topLeading,
                    endPoint: .bottomTrailing
                )
                .overlay {
                    VStack(spacing: 8) {
                        Image(systemName: "photo")
                            .font(.largeTitle)
                            .foregroundStyle(.white.opacity(0.5))
                        Text(imageName)
                            .font(.caption2)
                            .foregroundStyle(.white.opacity(0.3))
                    }
                }
            }
        }
        .frame(width: width, height: height)
        .clipped()
    }
}

#Preview {
    LandmarkImage(imageName: "turtlerock", width: 200, height: 200)
        .cornerRadius(12)
}
