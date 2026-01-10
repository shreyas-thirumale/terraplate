//
//  DiscoverView.swift
//  LandmarkExplorer
//

import SwiftUI

struct DiscoverView: View {
    @EnvironmentObject var modelData: ModelData
    @State private var recommendations: [Recommendation] = []
    
    var body: some View {
        NavigationStack {
            ScrollView {
                VStack(alignment: .leading, spacing: 20) {
                    // Welcome Header
                    VStack(alignment: .leading, spacing: 8) {
                        Text("Welcome back, \(modelData.userProfile.name)!")
                            .font(.title)
                            .fontWeight(.bold)
                        Text("Ready for your next adventure?")
                            .font(.subheadline)
                            .foregroundStyle(.secondary)
                    }
                    .padding(.horizontal)
                    
                    // Quick Stats
                    QuickStatsView()
                    
                    // Featured Destinations
                    FeaturedDestinationsSection()
                    
                    // AI Recommendations
                    AIRecommendationsSection(recommendations: $recommendations)
                    
                    // Category Explorer
                    CategoryExplorerSection()
                    
                    // Recent Activity
                    RecentActivitySection()
                }
                .padding(.vertical)
            }
            .navigationTitle("Discover")
            .refreshable {
                generateRecommendations()
            }
            .onAppear {
                generateRecommendations()
            }
        }
    }
    
    private func generateRecommendations() {
        recommendations = RecommendationEngine.generateRecommendations(
            for: modelData.userProfile,
            landmarks: modelData.landmarks,
            favorites: modelData.favorites,
            limit: 20
        )
    }
}

struct QuickStatsView: View {
    @EnvironmentObject var modelData: ModelData
    
    var body: some View {
        HStack(spacing: 15) {
            StatCard(title: "Visited", value: "\(modelData.userProfile.visitedLandmarks.count)", icon: "checkmark.circle.fill", color: .green)
            StatCard(title: "Favorites", value: "\(modelData.favorites.count)", icon: "heart.fill", color: .red)
            StatCard(title: "Trips", value: "\(modelData.tripPlans.count)", icon: "map.fill", color: .blue)
        }
        .padding(.horizontal)
    }
}

struct StatCard: View {
    let title: String
    let value: String
    let icon: String
    let color: Color
    
    var body: some View {
        VStack(spacing: 8) {
            Image(systemName: icon)
                .font(.title2)
                .foregroundStyle(color)
            Text(value)
                .font(.title2)
                .fontWeight(.bold)
            Text(title)
                .font(.caption)
                .foregroundStyle(.secondary)
        }
        .frame(maxWidth: .infinity)
        .padding()
        .background(Color(.systemGray6))
        .cornerRadius(12)
    }
}

struct FeaturedDestinationsSection: View {
    @EnvironmentObject var modelData: ModelData
    
    var featuredLandmarks: [Landmark] {
        modelData.landmarks.filter { $0.isFeatured }
    }
    
    var body: some View {
        VStack(alignment: .leading, spacing: 12) {
            Text("Featured Destinations")
                .font(.title2)
                .fontWeight(.bold)
                .padding(.horizontal)
            
            ScrollView(.horizontal, showsIndicators: false) {
                HStack(spacing: 15) {
                    ForEach(featuredLandmarks) { landmark in
                        NavigationLink(destination: LandmarkDetailView(landmark: landmark)) {
                            FeaturedCard(landmark: landmark)
                        }
                        .buttonStyle(.plain)
                    }
                }
                .padding(.horizontal)
            }
        }
    }
}

struct FeaturedCard: View {
    let landmark: Landmark
    
    var categoryIcon: String {
        switch landmark.category {
        case .mountains: return "mountain.2.fill"
        case .lakes: return "drop.fill"
        case .rivers: return "water.waves"
        }
    }
    
    var categoryColor: Color {
        switch landmark.category {
        case .mountains: return .brown
        case .lakes: return .blue
        case .rivers: return .cyan
        }
    }
    
    var body: some View {
        VStack(alignment: .leading, spacing: 0) {
            ZStack(alignment: .topTrailing) {
                LandmarkImage(imageName: landmark.imageName, width: 280, height: 180)
                
                VStack(alignment: .trailing, spacing: 4) {
                    HStack(spacing: 4) {
                        Image(systemName: "star.fill")
                            .font(.caption)
                        Text(String(format: "%.1f", landmark.averageRating))
                            .font(.caption)
                            .fontWeight(.semibold)
                    }
                    .padding(.horizontal, 8)
                    .padding(.vertical, 4)
                    .background(.ultraThinMaterial)
                    .cornerRadius(8)
                }
                .padding(8)
            }
            
            VStack(alignment: .leading, spacing: 4) {
                Text(landmark.name)
                    .font(.headline)
                    .lineLimit(1)
                Text("\(landmark.city), \(landmark.state)")
                    .font(.caption)
                    .foregroundStyle(.secondary)
                    .lineLimit(1)
            }
            .padding(12)
            .frame(width: 280, alignment: .leading)
        }
        .background(Color(.systemBackground))
        .cornerRadius(12)
        .shadow(radius: 4)
    }
}

struct AIRecommendationsSection: View {
    @EnvironmentObject var modelData: ModelData
    @Binding var recommendations: [Recommendation]
    
    var body: some View {
        VStack(alignment: .leading, spacing: 12) {
            HStack {
                Image(systemName: "sparkles")
                    .foregroundStyle(.purple)
                Text("AI Recommendations")
                    .font(.title2)
                    .fontWeight(.bold)
            }
            .padding(.horizontal)
            
            if recommendations.isEmpty {
                Text("Generating personalized recommendations...")
                    .foregroundStyle(.secondary)
                    .padding()
            } else {
                ForEach(recommendations.prefix(5)) { recommendation in
                    NavigationLink(destination: LandmarkDetailView(landmark: recommendation.landmark)) {
                        RecommendationCard(recommendation: recommendation)
                    }
                    .buttonStyle(.plain)
                }
            }
        }
    }
}

struct RecommendationCard: View {
    let recommendation: Recommendation
    
    var body: some View {
        VStack(alignment: .leading, spacing: 12) {
            HStack {
                VStack(alignment: .leading, spacing: 4) {
                    Text(recommendation.landmark.name)
                        .font(.headline)
                    Text("\(recommendation.landmark.city), \(recommendation.landmark.state)")
                        .font(.caption)
                        .foregroundStyle(.secondary)
                }
                
                Spacer()
                
                VStack(alignment: .trailing, spacing: 4) {
                    Text(recommendation.type.rawValue)
                        .font(.caption)
                        .fontWeight(.semibold)
                        .padding(.horizontal, 8)
                        .padding(.vertical, 4)
                        .background(Color(recommendation.type.color).opacity(0.2))
                        .foregroundStyle(Color(recommendation.type.color))
                        .cornerRadius(6)
                    
                    HStack(spacing: 2) {
                        ForEach(0..<5) { index in
                            Image(systemName: index < recommendation.confidenceDots ? "circle.fill" : "circle")
                                .font(.caption2)
                                .foregroundStyle(Color(recommendation.type.color))
                        }
                    }
                }
            }
            
            if !recommendation.reasons.isEmpty {
                VStack(alignment: .leading, spacing: 4) {
                    ForEach(recommendation.reasons.prefix(3), id: \.self) { reason in
                        HStack(spacing: 6) {
                            Image(systemName: "checkmark.circle.fill")
                                .font(.caption)
                                .foregroundStyle(.green)
                            Text(reason)
                                .font(.caption)
                                .foregroundStyle(.secondary)
                        }
                    }
                }
            }
        }
        .padding()
        .background(Color(.systemGray6))
        .cornerRadius(12)
        .padding(.horizontal)
    }
}

struct CategoryExplorerSection: View {
    @EnvironmentObject var modelData: ModelData
    
    var body: some View {
        VStack(alignment: .leading, spacing: 12) {
            Text("Explore by Category")
                .font(.title2)
                .fontWeight(.bold)
                .padding(.horizontal)
            
            LazyVGrid(columns: [GridItem(.flexible()), GridItem(.flexible())], spacing: 15) {
                ForEach(Landmark.Category.allCases, id: \.self) { category in
                    CategoryCard(category: category, count: modelData.landmarks.filter { $0.category == category }.count)
                }
            }
            .padding(.horizontal)
        }
    }
}

struct CategoryCard: View {
    let category: Landmark.Category
    let count: Int
    
    var icon: String {
        switch category {
        case .mountains: return "mountain.2.fill"
        case .lakes: return "drop.fill"
        case .rivers: return "water.waves"
        }
    }
    
    var body: some View {
        VStack(spacing: 8) {
            Image(systemName: icon)
                .font(.largeTitle)
                .foregroundStyle(.blue)
            Text(category.rawValue)
                .font(.headline)
            Text("\(count) locations")
                .font(.caption)
                .foregroundStyle(.secondary)
        }
        .frame(maxWidth: .infinity)
        .padding()
        .background(Color(.systemGray6))
        .cornerRadius(12)
    }
}

struct RecentActivitySection: View {
    @EnvironmentObject var modelData: ModelData
    
    var recentInteractions: [InteractionHistoryItem] {
        Array(modelData.userProfile.interactionHistory.suffix(3).reversed())
    }
    
    var body: some View {
        VStack(alignment: .leading, spacing: 12) {
            Text("Recent Activity")
                .font(.title2)
                .fontWeight(.bold)
                .padding(.horizontal)
            
            if recentInteractions.isEmpty {
                Text("No recent activity")
                    .foregroundStyle(.secondary)
                    .padding()
            } else {
                ForEach(recentInteractions) { interaction in
                    if let landmark = modelData.landmarks.first(where: { $0.id == interaction.landmarkId }) {
                        ActivityRow(landmark: landmark, interaction: interaction)
                    }
                }
            }
        }
    }
}

struct ActivityRow: View {
    let landmark: Landmark
    let interaction: InteractionHistoryItem
    
    var body: some View {
        HStack {
            VStack(alignment: .leading, spacing: 4) {
                Text(landmark.name)
                    .font(.subheadline)
                    .fontWeight(.medium)
                Text(interaction.type.rawValue)
                    .font(.caption)
                    .foregroundStyle(.secondary)
            }
            
            Spacer()
            
            Text(interaction.timestamp, style: .relative)
                .font(.caption)
                .foregroundStyle(.secondary)
        }
        .padding()
        .background(Color(.systemGray6))
        .cornerRadius(8)
        .padding(.horizontal)
    }
}

#Preview {
    DiscoverView()
        .environmentObject(ModelData())
}
