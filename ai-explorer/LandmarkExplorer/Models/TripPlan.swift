//
//  TripPlan.swift
//  LandmarkExplorer
//

import Foundation

struct TripPlan: Identifiable, Codable {
    let id: UUID
    var name: String
    var description: String
    var startDate: Date
    var endDate: Date
    var landmarks: [Int] // landmark IDs
    var status: TripStatus
    var estimatedBudget: Double
    var actualSpending: Double
    var packingList: [PackingItem]
    var itinerary: [ItineraryItem]
    let createdAt: Date
    var updatedAt: Date
    
    enum TripStatus: String, Codable, CaseIterable {
        case planning = "Planning"
        case confirmed = "Confirmed"
        case inProgress = "In Progress"
        case completed = "Completed"
        case cancelled = "Cancelled"
        
        var color: String {
            switch self {
            case .planning: return "blue"
            case .confirmed: return "green"
            case .inProgress: return "orange"
            case .completed: return "gray"
            case .cancelled: return "red"
            }
        }
    }
    
    init(name: String, description: String, startDate: Date, endDate: Date) {
        self.id = UUID()
        self.name = name
        self.description = description
        self.startDate = startDate
        self.endDate = endDate
        self.landmarks = []
        self.status = .planning
        self.estimatedBudget = 0
        self.actualSpending = 0
        self.packingList = []
        self.itinerary = []
        self.createdAt = Date()
        self.updatedAt = Date()
    }
}

struct PackingItem: Identifiable, Codable {
    let id: UUID
    var name: String
    var category: String
    var isPacked: Bool
    
    init(name: String, category: String) {
        self.id = UUID()
        self.name = name
        self.category = category
        self.isPacked = false
    }
}

struct ItineraryItem: Identifiable, Codable {
    let id: UUID
    var landmarkId: Int
    var plannedDate: Date
    var duration: Int // in hours
    var notes: String
    
    init(landmarkId: Int, plannedDate: Date, duration: Int, notes: String = "") {
        self.id = UUID()
        self.landmarkId = landmarkId
        self.plannedDate = plannedDate
        self.duration = duration
        self.notes = notes
    }
}
