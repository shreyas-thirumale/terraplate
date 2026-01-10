//
//  RecommendationEngine.swift
//  LandmarkExplorer
//

import Foundation
import CoreLocation

struct Recommendation: Identifiable {
    let id = UUID()
    let landmark: Landmark
    let confidence: Double // 0-100
    let type: RecommendationType
    let reasons: [String]
    
    enum RecommendationType: String {
        case perfectMatch = "Perfect Match"
        case trending = "Trending"
        case discovery = "Discovery"
        case similar = "Similar"
        case nearby = "Nearby"
        case revisit = "Revisit"
        
        var color: String {
            switch self {
            case .perfectMatch: return "green"
            case .trending: return "orange"
            case .discovery: return "purple"
            case .similar: return "blue"
            case .nearby: return "teal"
            case .revisit: return "pink"
            }
        }
    }
    
    var confidenceDots: Int {
        Int((confidence / 20).rounded())
    }
}

class RecommendationEngine {
    
    static func generateRecommendations(
        for profile: UserProfile,
        landmarks: [Landmark],
        favorites: Set<Int>,
        userLocation: CLLocation? = nil,
        limit: Int = 20
    ) -> [Recommendation] {
        
        var recommendations: [Recommendation] = []
        let currentSeason = getCurrentSeason()
        
        for landmark in landmarks {
            var score: Double = 0
            var reasons: [String] = []
            var recType: Recommendation.RecommendationType = .discovery
            
            // 1. Activity matching (0-20 points)
            let matchingActivities = Set(landmark.activities).intersection(Set(profile.preferredActivities))
            if !matchingActivities.isEmpty {
                let activityScore = Double(matchingActivities.count) / Double(max(landmark.activities.count, 1)) * 20
                score += activityScore
                if activityScore > 10 {
                    reasons.append("Matches \(matchingActivities.count) of your favorite activities")
                }
            }
            
            // 2. Difficulty matching (0-15 points)
            if profile.preferredDifficulty.contains(landmark.difficulty) {
                score += 15
                reasons.append("Perfect difficulty level for you")
            }
            
            // 3. Budget alignment (0-10 points)
            if profile.budgetRange.contains(landmark.entryFee) {
                score += 10
                if landmark.entryFee == 0 {
                    reasons.append("Free entry!")
                }
            } else {
                score -= 5
            }
            
            // 4. Crowd level preference (0-10 points)
            if landmark.crowdLevel == profile.crowdTolerance {
                score += 10
                reasons.append("Crowd level matches your preference")
            }
            
            // 5. Seasonal optimization (0-10 points)
            if landmark.bestSeasons.contains(currentSeason) {
                score += 10
                reasons.append("Perfect season to visit")
            }
            
            // 6. Rating quality (0-15 points)
            let ratingScore = (landmark.averageRating / 5.0) * 15
            score += ratingScore
            if landmark.averageRating >= 4.5 {
                reasons.append("Highly rated by visitors (\(String(format: "%.1f", landmark.averageRating))★)")
            }
            
            // 7. Social proof (0-5 points)
            if landmark.reviewCount > 10 {
                score += 5
            }
            
            // 8. Featured boost (0-5 points)
            if landmark.isFeatured {
                score += 5
                recType = .trending
            }
            
            // 9. Distance scoring (0-10 points)
            if let userLoc = userLocation {
                let landmarkLoc = CLLocation(latitude: landmark.coordinates.latitude, longitude: landmark.coordinates.longitude)
                let distance = userLoc.distance(from: landmarkLoc) / 1609.34 // Convert to miles
                
                if distance <= profile.maxTravelDistance {
                    let distanceScore = (1 - (distance / profile.maxTravelDistance)) * 10
                    score += distanceScore
                    if distance < 50 {
                        reasons.append("Only \(Int(distance)) miles away")
                        recType = .nearby
                    }
                }
            }
            
            // 10. Accessibility matching (0-5 points)
            if let accessibilityNeed = profile.accessibilityNeeds {
                if landmark.accessibility == accessibilityNeed {
                    score += 5
                    reasons.append("Meets your accessibility needs")
                }
            }
            
            // 11. Favorite category boost
            if favorites.contains(landmark.id) {
                recType = .revisit
                reasons.append("One of your favorites")
            }
            
            // 12. Diversity encouragement
            let visitedCategories = landmarks.filter { profile.visitedLandmarks.contains($0.id) }.map { $0.category }
            if !visitedCategories.contains(landmark.category) {
                score += 5
                reasons.append("Explore a new type of destination")
                if recType == .discovery {
                    recType = .discovery
                }
            }
            
            // Determine recommendation type
            if score >= 80 {
                recType = .perfectMatch
            } else if favorites.contains(where: { favId in
                landmarks.first(where: { $0.id == favId })?.category == landmark.category
            }) {
                recType = .similar
            }
            
            // Normalize score to 0-100
            let normalizedScore = min(max(score, 0), 100)
            
            if normalizedScore > 30 && !reasons.isEmpty {
                recommendations.append(Recommendation(
                    landmark: landmark,
                    confidence: normalizedScore,
                    type: recType,
                    reasons: Array(reasons.prefix(5))
                ))
            }
        }
        
        // Sort by confidence and return top results
        return recommendations
            .sorted { $0.confidence > $1.confidence }
            .prefix(limit)
            .map { $0 }
    }
    
    private static func getCurrentSeason() -> Landmark.Season {
        let month = Calendar.current.component(.month, from: Date())
        switch month {
        case 3...5: return .spring
        case 6...8: return .summer
        case 9...11: return .fall
        default: return .winter
        }
    }
}
