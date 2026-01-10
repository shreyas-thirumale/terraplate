//
//  ModelData.swift
//  LandmarkExplorer
//

import Foundation
import Combine

@MainActor
class ModelData: ObservableObject {
    @Published var landmarks: [Landmark] = []
    @Published var userProfile: UserProfile = UserProfile()
    @Published var reviews: [Review] = []
    @Published var tripPlans: [TripPlan] = []
    @Published var favorites: Set<Int> = []
    
    init() {
        loadLandmarks()
        loadUserProfile()
        generateMockReviews()
    }
    
    func loadLandmarks() {
        landmarks = [
            createTurtleRock(),
            createSilverSalmonCreek(),
            createChilkootTrail(),
            createStMaryLake(),
            createTwinLake(),
            createLakeMcDonald(),
            createCharleyRivers(),
            createIcyBay(),
            createRainbowLake(),
            createHiddenLake(),
            createChincoteague(),
            createLakeUmbagog()
        ]
    }
    
    func loadUserProfile() {
        if let data = UserDefaults.standard.data(forKey: "userProfile"),
           let profile = try? JSONDecoder().decode(UserProfile.self, from: data) {
            userProfile = profile
        }
        
        if let favData = UserDefaults.standard.data(forKey: "favorites"),
           let favs = try? JSONDecoder().decode(Set<Int>.self, from: favData) {
            favorites = favs
        }
    }
    
    func saveUserProfile() {
        if let data = try? JSONEncoder().encode(userProfile) {
            UserDefaults.standard.set(data, forKey: "userProfile")
        }
        
        if let favData = try? JSONEncoder().encode(favorites) {
            UserDefaults.standard.set(favData, forKey: "favorites")
        }
    }
    
    func toggleFavorite(_ landmark: Landmark) {
        if favorites.contains(landmark.id) {
            favorites.remove(landmark.id)
            trackInteraction(landmarkId: landmark.id, type: .unfavorited)
        } else {
            favorites.insert(landmark.id)
            trackInteraction(landmarkId: landmark.id, type: .favorited)
        }
        saveUserProfile()
    }
    
    func trackInteraction(landmarkId: Int, type: InteractionHistoryItem.InteractionType, duration: TimeInterval? = nil) {
        let interaction = InteractionHistoryItem(landmarkId: landmarkId, type: type, duration: duration)
        userProfile.interactionHistory.append(interaction)
        saveUserProfile()
    }
    
    func addSearchHistory(query: String, filters: SearchFilters) {
        let item = SearchHistoryItem(query: query, filters: filters)
        userProfile.searchHistory.insert(item, at: 0)
        if userProfile.searchHistory.count > 20 {
            userProfile.searchHistory.removeLast()
        }
        saveUserProfile()
    }
    
    func generateMockReviews() {
        let reviewTexts = [
            ("Absolutely Stunning!", "The views were breathtaking and well worth the hike. Highly recommend visiting during sunrise."),
            ("Great Experience", "Beautiful location with well-maintained trails. Perfect for families."),
            ("Challenging but Rewarding", "Tough climb but the scenery at the top made it all worthwhile."),
            ("Hidden Gem", "Not too crowded and absolutely gorgeous. Will definitely return!")
        ]
        
        for landmark in landmarks {
            let reviewCount = Int.random(in: 2...5)
            for i in 0..<reviewCount {
                let (title, content) = reviewTexts[i % reviewTexts.count]
                let review = Review(
                    landmarkId: landmark.id,
                    userName: "Traveler \(i + 1)",
                    overallRating: Double.random(in: 3.5...5.0),
                    title: title,
                    content: content
                )
                reviews.append(review)
            }
        }
    }
}
