//
//  LandmarkDetailView.swift
//  LandmarkExplorer
//

import SwiftUI
import MapKit

struct LandmarkDetailView: View {
    @EnvironmentObject var modelData: ModelData
    let landmark: Landmark
    @State private var selectedTab: DetailTab = .overview
    @State private var showShareSheet = false
    @State private var showAddToTrip = false
    @State private var weather: WeatherData?
    
    enum DetailTab: String, CaseIterable {
        case overview = "Overview"
        case reviews = "Reviews"
        case weather = "Weather"
        case planning = "Planning"
    }
    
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
        ScrollView {
            VStack(spacing: 0) {
                // Hero Image
                ZStack(alignment: .bottomTrailing) {
                    LandmarkImage(imageName: landmark.imageName, height: 300)
                        .overlay {
                            LinearGradient(
                                colors: [.clear, .black.opacity(0.3)],
                                startPoint: .top,
                                endPoint: .bottom
                            )
                        }
                    
                    Button {
                        modelData.toggleFavorite(landmark)
                    } label: {
                        Image(systemName: modelData.favorites.contains(landmark.id) ? "heart.fill" : "heart")
                            .font(.title2)
                            .foregroundStyle(.white)
                            .padding(12)
                            .background(.ultraThinMaterial)
                            .clipShape(Circle())
                    }
                    .padding()
                }
                
                // Header Info
                VStack(alignment: .leading, spacing: 12) {
                    HStack {
                        VStack(alignment: .leading, spacing: 4) {
                            Text(landmark.name)
                                .font(.title)
                                .fontWeight(.bold)
                            Text("\(landmark.city), \(landmark.state)")
                                .font(.subheadline)
                                .foregroundStyle(.secondary)
                            Text(landmark.park)
                                .font(.caption)
                                .foregroundStyle(.secondary)
                        }
                        
                        Spacer()
                        
                        if modelData.userProfile.visitedLandmarks.contains(landmark.id) {
                            Image(systemName: "checkmark.circle.fill")
                                .font(.title)
                                .foregroundStyle(.green)
                        }
                    }
                    
                    HStack(spacing: 12) {
                        HStack(spacing: 4) {
                            Image(systemName: "star.fill")
                                .foregroundStyle(.yellow)
                            Text(String(format: "%.1f", landmark.averageRating))
                                .fontWeight(.semibold)
                            Text("(\(landmark.reviewCount) reviews)")
                                .foregroundStyle(.secondary)
                        }
                        .font(.subheadline)
                        
                        DifficultyBadge(difficulty: landmark.difficulty)
                        
                        Text(landmark.crowdLevel.rawValue)
                            .font(.caption)
                            .padding(.horizontal, 8)
                            .padding(.vertical, 4)
                            .background(landmark.crowdLevel.color.opacity(0.2))
                            .foregroundStyle(landmark.crowdLevel.color)
                            .cornerRadius(6)
                    }
                    
                    // Quick Info Chips
                    ScrollView(.horizontal, showsIndicators: false) {
                        HStack(spacing: 8) {
                            InfoChip(icon: "clock", text: "\(landmark.estimatedDuration)h")
                            InfoChip(icon: "dollarsign.circle", text: landmark.entryFee == 0 ? "Free" : "$\(Int(landmark.entryFee))")
                            InfoChip(icon: "figure.walk", text: landmark.accessibility.rawValue)
                            if let topActivity = landmark.activities.first {
                                InfoChip(icon: "figure.hiking", text: topActivity.rawValue)
                            }
                        }
                    }
                }
                .padding()
                
                // Tab Selector
                Picker("Tab", selection: $selectedTab) {
                    ForEach(DetailTab.allCases, id: \.self) { tab in
                        Text(tab.rawValue).tag(tab)
                    }
                }
                .pickerStyle(.segmented)
                .padding(.horizontal)
                
                // Tab Content
                Group {
                    switch selectedTab {
                    case .overview:
                        OverviewTab(landmark: landmark)
                    case .reviews:
                        ReviewsTab(landmark: landmark)
                    case .weather:
                        WeatherTab(landmark: landmark, weather: $weather)
                    case .planning:
                        PlanningTab(landmark: landmark)
                    }
                }
                .padding()
            }
        }
        .navigationBarTitleDisplayMode(.inline)
        .toolbar {
            ToolbarItem(placement: .primaryAction) {
                Menu {
                    Button {
                        showShareSheet = true
                    } label: {
                        Label("Share", systemImage: "square.and.arrow.up")
                    }
                    
                    Button {
                        showAddToTrip = true
                    } label: {
                        Label("Add to Trip", systemImage: "plus.circle")
                    }
                    
                    Button {
                        modelData.toggleFavorite(landmark)
                    } label: {
                        Label(
                            modelData.favorites.contains(landmark.id) ? "Remove from Favorites" : "Add to Favorites",
                            systemImage: modelData.favorites.contains(landmark.id) ? "heart.slash" : "heart"
                        )
                    }
                } label: {
                    Image(systemName: "ellipsis.circle")
                }
            }
        }
        .onAppear {
            modelData.trackInteraction(landmarkId: landmark.id, type: .viewed)
            weather = WeatherService.getMockWeather(for: landmark)
        }
    }
}

struct InfoChip: View {
    let icon: String
    let text: String
    
    var body: some View {
        HStack(spacing: 4) {
            Image(systemName: icon)
                .font(.caption)
            Text(text)
                .font(.caption)
        }
        .padding(.horizontal, 10)
        .padding(.vertical, 6)
        .background(Color(.systemGray6))
        .cornerRadius(8)
    }
}

struct OverviewTab: View {
    let landmark: Landmark
    
    var body: some View {
        VStack(alignment: .leading, spacing: 20) {
            // Description
            VStack(alignment: .leading, spacing: 8) {
                Text("About")
                    .font(.headline)
                Text(landmark.description)
                    .font(.body)
            }
            
            // Best Time to Visit
            VStack(alignment: .leading, spacing: 8) {
                Text("Best Time to Visit")
                    .font(.headline)
                ScrollView(.horizontal, showsIndicators: false) {
                    HStack(spacing: 8) {
                        ForEach(landmark.bestSeasons, id: \.self) { season in
                            Text(season.rawValue)
                                .font(.subheadline)
                                .padding(.horizontal, 12)
                                .padding(.vertical, 6)
                                .background(Color.blue.opacity(0.2))
                                .foregroundStyle(.blue)
                                .cornerRadius(8)
                        }
                    }
                }
            }
            
            // Activities
            VStack(alignment: .leading, spacing: 8) {
                Text("Activities")
                    .font(.headline)
                LazyVGrid(columns: [GridItem(.flexible()), GridItem(.flexible())], spacing: 8) {
                    ForEach(landmark.activities, id: \.self) { activity in
                        HStack {
                            Image(systemName: "checkmark.circle.fill")
                                .foregroundStyle(.green)
                                .font(.caption)
                            Text(activity.rawValue)
                                .font(.subheadline)
                            Spacer()
                        }
                        .padding(8)
                        .background(Color(.systemGray6))
                        .cornerRadius(6)
                    }
                }
            }
            
            // Amenities
            if !landmark.amenities.isEmpty {
                VStack(alignment: .leading, spacing: 8) {
                    Text("Amenities")
                        .font(.headline)
                    LazyVGrid(columns: [GridItem(.flexible()), GridItem(.flexible())], spacing: 8) {
                        ForEach(landmark.amenities, id: \.self) { amenity in
                            HStack {
                                Image(systemName: "checkmark.circle.fill")
                                    .foregroundStyle(.blue)
                                    .font(.caption)
                                Text(amenity.rawValue)
                                    .font(.subheadline)
                                Spacer()
                            }
                            .padding(8)
                            .background(Color(.systemGray6))
                            .cornerRadius(6)
                        }
                    }
                }
            }
            
            // Visitor Tips
            if !landmark.visitorTips.isEmpty {
                VStack(alignment: .leading, spacing: 8) {
                    Text("Visitor Tips")
                        .font(.headline)
                    ForEach(landmark.visitorTips, id: \.self) { tip in
                        HStack(alignment: .top, spacing: 8) {
                            Image(systemName: "lightbulb.fill")
                                .foregroundStyle(.yellow)
                                .font(.caption)
                            Text(tip)
                                .font(.subheadline)
                        }
                        .padding(8)
                        .background(Color(.systemGray6))
                        .cornerRadius(6)
                    }
                }
            }
            
            // Map
            VStack(alignment: .leading, spacing: 8) {
                Text("Location")
                    .font(.headline)
                Map(initialPosition: .region(MKCoordinateRegion(
                    center: landmark.locationCoordinate,
                    span: MKCoordinateSpan(latitudeDelta: 0.2, longitudeDelta: 0.2)
                ))) {
                    Marker(landmark.name, coordinate: landmark.locationCoordinate)
                }
                .frame(height: 200)
                .cornerRadius(12)
            }
        }
    }
}

struct ReviewsTab: View {
    @EnvironmentObject var modelData: ModelData
    let landmark: Landmark
    
    var landmarkReviews: [Review] {
        modelData.reviews.filter { $0.landmarkId == landmark.id }
    }
    
    var body: some View {
        VStack(alignment: .leading, spacing: 16) {
            Button {
                // Write review action
            } label: {
                HStack {
                    Image(systemName: "square.and.pencil")
                    Text("Write a Review")
                }
                .frame(maxWidth: .infinity)
                .padding()
                .background(Color.blue)
                .foregroundStyle(.white)
                .cornerRadius(10)
            }
            
            if landmarkReviews.isEmpty {
                VStack(spacing: 12) {
                    Image(systemName: "star.bubble")
                        .font(.largeTitle)
                        .foregroundStyle(.secondary)
                    Text("No reviews yet")
                        .font(.headline)
                    Text("Be the first to share your experience!")
                        .font(.subheadline)
                        .foregroundStyle(.secondary)
                }
                .frame(maxWidth: .infinity)
                .padding(.vertical, 40)
            } else {
                ForEach(landmarkReviews.prefix(3)) { review in
                    ReviewCard(review: review)
                }
                
                if landmarkReviews.count > 3 {
                    Button("View All \(landmarkReviews.count) Reviews") {
                        // View all reviews
                    }
                    .frame(maxWidth: .infinity)
                }
            }
        }
    }
}

struct ReviewCard: View {
    let review: Review
    
    var body: some View {
        VStack(alignment: .leading, spacing: 8) {
            HStack {
                ZStack {
                    Circle()
                        .fill(Color.blue.opacity(0.3))
                    Image(systemName: "person.fill")
                        .foregroundStyle(.white)
                }
                .frame(width: 40, height: 40)
                
                VStack(alignment: .leading, spacing: 2) {
                    Text(review.userName)
                        .font(.subheadline)
                        .fontWeight(.semibold)
                    Text(review.visitDate, style: .date)
                        .font(.caption)
                        .foregroundStyle(.secondary)
                }
                
                Spacer()
                
                HStack(spacing: 2) {
                    ForEach(0..<5) { index in
                        Image(systemName: index < Int(review.overallRating) ? "star.fill" : "star")
                            .font(.caption)
                            .foregroundStyle(.yellow)
                    }
                }
            }
            
            Text(review.title)
                .font(.headline)
            
            Text(review.content)
                .font(.subheadline)
                .foregroundStyle(.secondary)
        }
        .padding()
        .background(Color(.systemGray6))
        .cornerRadius(12)
    }
}

struct WeatherTab: View {
    let landmark: Landmark
    @Binding var weather: WeatherData?
    
    var body: some View {
        VStack(alignment: .leading, spacing: 20) {
            if let weather = weather {
                // Current Weather
                VStack(alignment: .leading, spacing: 12) {
                    Text("Current Conditions")
                        .font(.headline)
                    
                    HStack {
                        VStack(alignment: .leading, spacing: 4) {
                            HStack(spacing: 8) {
                                Image(systemName: weather.current.conditionIcon)
                                    .font(.largeTitle)
                                    .foregroundStyle(.blue)
                                Text("\(Int(weather.current.temperature))°")
                                    .font(.system(size: 48, weight: .bold))
                            }
                            Text(weather.current.condition)
                                .font(.title3)
                            Text("Feels like \(Int(weather.current.feelsLike))°")
                                .font(.subheadline)
                                .foregroundStyle(.secondary)
                        }
                        
                        Spacer()
                    }
                    .padding()
                    .background(Color(.systemGray6))
                    .cornerRadius(12)
                }
                
                // Weather Details
                LazyVGrid(columns: [GridItem(.flexible()), GridItem(.flexible())], spacing: 12) {
                    WeatherDetailCard(icon: "humidity", title: "Humidity", value: "\(weather.current.humidity)%")
                    WeatherDetailCard(icon: "wind", title: "Wind", value: "\(Int(weather.current.windSpeed)) mph \(weather.current.windDirection)")
                    WeatherDetailCard(icon: "sun.max", title: "UV Index", value: "\(weather.current.uvIndex)")
                    WeatherDetailCard(icon: "eye", title: "Visibility", value: "\(Int(weather.current.visibility)) mi")
                }
                
                // 7-Day Forecast
                VStack(alignment: .leading, spacing: 12) {
                    Text("7-Day Forecast")
                        .font(.headline)
                    
                    ForEach(weather.forecast) { day in
                        HStack {
                            Text(day.dayOfWeek)
                                .frame(width: 50, alignment: .leading)
                            Image(systemName: "sun.max.fill")
                                .foregroundStyle(.yellow)
                            Spacer()
                            Text("\(Int(day.precipitationChance))%")
                                .foregroundStyle(.blue)
                            Text("\(Int(day.highTemp))°")
                                .fontWeight(.semibold)
                            Text("\(Int(day.lowTemp))°")
                                .foregroundStyle(.secondary)
                        }
                        .padding(.vertical, 4)
                    }
                }
                .padding()
                .background(Color(.systemGray6))
                .cornerRadius(12)
            }
        }
    }
}

struct WeatherDetailCard: View {
    let icon: String
    let title: String
    let value: String
    
    var body: some View {
        VStack(spacing: 8) {
            Image(systemName: icon)
                .font(.title2)
                .foregroundStyle(.blue)
            Text(title)
                .font(.caption)
                .foregroundStyle(.secondary)
            Text(value)
                .font(.subheadline)
                .fontWeight(.semibold)
        }
        .frame(maxWidth: .infinity)
        .padding()
        .background(Color(.systemGray6))
        .cornerRadius(12)
    }
}

struct PlanningTab: View {
    @EnvironmentObject var modelData: ModelData
    let landmark: Landmark
    
    var body: some View {
        VStack(alignment: .leading, spacing: 16) {
            // Action Buttons
            VStack(spacing: 12) {
                Button {
                    // Add to trip
                } label: {
                    HStack {
                        Image(systemName: "plus.circle.fill")
                        Text("Add to Trip Plan")
                    }
                    .frame(maxWidth: .infinity)
                    .padding()
                    .background(Color.blue)
                    .foregroundStyle(.white)
                    .cornerRadius(10)
                }
                
                Button {
                    var profile = modelData.userProfile
                    profile.visitedLandmarks.insert(landmark.id)
                    modelData.userProfile = profile
                    modelData.trackInteraction(landmarkId: landmark.id, type: .visited)
                    modelData.saveUserProfile()
                } label: {
                    HStack {
                        Image(systemName: "checkmark.circle.fill")
                        Text(modelData.userProfile.visitedLandmarks.contains(landmark.id) ? "Marked as Visited" : "Mark as Visited")
                    }
                    .frame(maxWidth: .infinity)
                    .padding()
                    .background(modelData.userProfile.visitedLandmarks.contains(landmark.id) ? Color.green : Color(.systemGray5))
                    .foregroundStyle(modelData.userProfile.visitedLandmarks.contains(landmark.id) ? .white : .primary)
                    .cornerRadius(10)
                }
            }
            
            // Practical Information
            VStack(alignment: .leading, spacing: 12) {
                Text("Practical Information")
                    .font(.headline)
                
                InfoRow(icon: "dollarsign.circle", title: "Entry Fee", value: landmark.entryFee == 0 ? "Free" : "$\(Int(landmark.entryFee))")
                InfoRow(icon: "clock", title: "Estimated Duration", value: "\(landmark.estimatedDuration) hours")
                InfoRow(icon: "figure.walk", title: "Accessibility", value: landmark.accessibility.rawValue)
                InfoRow(icon: "person.3", title: "Typical Crowd Level", value: landmark.crowdLevel.rawValue)
            }
            .padding()
            .background(Color(.systemGray6))
            .cornerRadius(12)
        }
    }
}

struct InfoRow: View {
    let icon: String
    let title: String
    let value: String
    
    var body: some View {
        HStack {
            Image(systemName: icon)
                .foregroundStyle(.blue)
                .frame(width: 24)
            Text(title)
                .font(.subheadline)
            Spacer()
            Text(value)
                .font(.subheadline)
                .fontWeight(.semibold)
        }
    }
}

#Preview {
    NavigationStack {
        LandmarkDetailView(landmark: ModelData().landmarks[0])
            .environmentObject(ModelData())
    }
}
