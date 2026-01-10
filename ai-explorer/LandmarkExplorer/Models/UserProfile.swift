//
//  UserProfile.swift
//  LandmarkExplorer
//

import Foundation

struct UserProfile: Codable {
    var name: String
    var email: String
    var joinDate: Date
    var profileImageName: String?
    
    // Travel preferences
    var preferredActivities: [Landmark.Activity]
    var preferredDifficulty: [Landmark.Difficulty]
    var crowdTolerance: Landmark.CrowdLevel
    var maxTravelDistance: Double // in miles
    var budgetRange: ClosedRange<Double>
    var accessibilityNeeds: Landmark.AccessibilityLevel?
    
    // Statistics
    var visitedLandmarks: Set<Int>
    var totalParksExplored: Int
    var totalMilesHiked: Double
    
    // History
    var searchHistory: [SearchHistoryItem]
    var interactionHistory: [InteractionHistoryItem]
    
    init() {
        self.name = "Explorer"
        self.email = "explorer@example.com"
        self.joinDate = Date()
        self.preferredActivities = []
        self.preferredDifficulty = [.easy, .moderate]
        self.crowdTolerance = .moderate
        self.maxTravelDistance = 100
        self.budgetRange = 0...50
        self.visitedLandmarks = []
        self.totalParksExplored = 0
        self.totalMilesHiked = 0
        self.searchHistory = []
        self.interactionHistory = []
    }
}

struct SearchHistoryItem: Codable, Identifiable {
    let id: UUID
    let query: String
    let filters: SearchFilters
    let timestamp: Date
    
    init(query: String, filters: SearchFilters) {
        self.id = UUID()
        self.query = query
        self.filters = filters
        self.timestamp = Date()
    }
}

struct SearchFilters: Codable {
    var categories: [Landmark.Category]
    var states: [String]
    var difficulties: [Landmark.Difficulty]
    var activities: [Landmark.Activity]
    var priceRange: ClosedRange<Double>
    var crowdLevels: [Landmark.CrowdLevel]
    var minimumRating: Double
    var maxDistance: Double?
    
    init() {
        self.categories = []
        self.states = []
        self.difficulties = []
        self.activities = []
        self.priceRange = 0...1000
        self.crowdLevels = []
        self.minimumRating = 0
        self.maxDistance = nil
    }
}

struct InteractionHistoryItem: Codable, Identifiable {
    let id: UUID
    let landmarkId: Int
    let type: InteractionType
    let timestamp: Date
    let duration: TimeInterval?
    
    enum InteractionType: String, Codable {
        case viewed = "Viewed"
        case favorited = "Favorited"
        case unfavorited = "Unfavorited"
        case shared = "Shared"
        case reviewed = "Reviewed"
        case visited = "Visited"
        case addedToTrip = "Added to Trip"
    }
    
    init(landmarkId: Int, type: InteractionType, duration: TimeInterval? = nil) {
        self.id = UUID()
        self.landmarkId = landmarkId
        self.type = type
        self.timestamp = Date()
        self.duration = duration
    }
}
