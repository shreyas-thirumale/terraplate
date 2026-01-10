//
//  Landmark.swift
//  LandmarkExplorer
//

import Foundation
import CoreLocation
import SwiftUI

struct Landmark: Identifiable, Codable, Hashable {
    let id: Int
    let name: String
    let category: Category
    let city: String
    let state: String
    let park: String
    let coordinates: Coordinates
    let description: String
    let imageName: String
    let isFeatured: Bool
    
    // Enhanced metadata
    let difficulty: Difficulty
    let activities: [Activity]
    let amenities: [Amenity]
    let entryFee: Double
    let estimatedDuration: Int // in hours
    let accessibility: AccessibilityLevel
    let crowdLevel: CrowdLevel
    let bestSeasons: [Season]
    let tags: [String]
    
    // User-generated content
    let averageRating: Double
    let reviewCount: Int
    let visitorTips: [String]
    
    var locationCoordinate: CLLocationCoordinate2D {
        CLLocationCoordinate2D(latitude: coordinates.latitude, longitude: coordinates.longitude)
    }
    
    enum Category: String, Codable, CaseIterable {
        case mountains = "Mountains"
        case lakes = "Lakes"
        case rivers = "Rivers"
    }
    
    enum Difficulty: String, Codable, CaseIterable {
        case easy = "Easy"
        case moderate = "Moderate"
        case challenging = "Challenging"
        case expert = "Expert"
        
        var color: Color {
            switch self {
            case .easy: return .green
            case .moderate: return .yellow
            case .challenging: return .orange
            case .expert: return .red
            }
        }
    }
    
    enum Activity: String, Codable, CaseIterable {
        case hiking = "Hiking"
        case photography = "Photography"
        case fishing = "Fishing"
        case camping = "Camping"
        case rockClimbing = "Rock Climbing"
        case wildlifeViewing = "Wildlife Viewing"
        case kayaking = "Kayaking"
        case birdWatching = "Bird Watching"
    }
    
    enum Amenity: String, Codable, CaseIterable {
        case parking = "Parking"
        case restrooms = "Restrooms"
        case trailMaps = "Trail Maps"
        case visitorCenter = "Visitor Center"
        case campingFacilities = "Camping Facilities"
        case picnicAreas = "Picnic Areas"
    }
    
    enum AccessibilityLevel: String, Codable {
        case full = "Fully Accessible"
        case partial = "Partially Accessible"
        case limited = "Limited Accessibility"
    }
    
    enum CrowdLevel: String, Codable {
        case low = "Low"
        case moderate = "Moderate"
        case high = "High"
        case veryHigh = "Very High"
        
        var color: Color {
            switch self {
            case .low: return .green
            case .moderate: return .yellow
            case .high: return .orange
            case .veryHigh: return .red
            }
        }
    }
    
    enum Season: String, Codable, CaseIterable {
        case spring = "Spring"
        case summer = "Summer"
        case fall = "Fall"
        case winter = "Winter"
    }
}

struct Coordinates: Codable, Hashable {
    let latitude: Double
    let longitude: Double
}
