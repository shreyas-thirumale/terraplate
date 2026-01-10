//
//  FavoritesView.swift
//  LandmarkExplorer
//

import SwiftUI

struct FavoritesView: View {
    @EnvironmentObject var modelData: ModelData
    
    var favoriteLandmarks: [Landmark] {
        modelData.landmarks.filter { modelData.favorites.contains($0.id) }
    }
    
    var body: some View {
        NavigationStack {
            Group {
                if favoriteLandmarks.isEmpty {
                    VStack(spacing: 16) {
                        Image(systemName: "heart.slash")
                            .font(.system(size: 60))
                            .foregroundStyle(.secondary)
                        Text("No Favorites Yet")
                            .font(.title2)
                            .fontWeight(.semibold)
                        Text("Start exploring and add landmarks to your favorites!")
                            .font(.subheadline)
                            .foregroundStyle(.secondary)
                            .multilineTextAlignment(.center)
                            .padding(.horizontal)
                    }
                } else {
                    ScrollView {
                        LazyVStack(spacing: 12) {
                            ForEach(favoriteLandmarks) { landmark in
                                NavigationLink(destination: LandmarkDetailView(landmark: landmark)) {
                                    LandmarkSearchCard(landmark: landmark)
                                }
                                .buttonStyle(.plain)
                            }
                        }
                        .padding()
                    }
                }
            }
            .navigationTitle("Favorites")
        }
    }
}

#Preview {
    FavoritesView()
        .environmentObject(ModelData())
}
