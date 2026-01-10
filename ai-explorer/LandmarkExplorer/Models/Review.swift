//
//  Review.swift
//  LandmarkExplorer
//

import Foundation

struct Review: Identifiable, Codable {
    let id: UUID
    let landmarkId: Int
    let userName: String
    let userImageName: String?
    let visitDate: Date
    let overallRating: Double
    let title: String
    let content: String
    let categoryRatings: CategoryRatings
    let tags: [String]
    var helpfulVotes: Int
    let createdAt: Date
    
    struct CategoryRatings: Codable {
        let scenery: Double
        let accessibility: Double
        let crowd: Double
        let facilities: Double
    }
    
    init(landmarkId: Int, userName: String, overallRating: Double, title: String, content: String) {
        self.id = UUID()
        self.landmarkId = landmarkId
        self.userName = userName
        self.userImageName = nil
        self.visitDate = Date()
        self.overallRating = overallRating
        self.title = title
        self.content = content
        self.categoryRatings = CategoryRatings(scenery: overallRating, accessibility: overallRating, crowd: overallRating, facilities: overallRating)
        self.tags = []
        self.helpfulVotes = 0
        self.createdAt = Date()
    }
}
