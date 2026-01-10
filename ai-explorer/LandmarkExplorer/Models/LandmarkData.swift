//
//  LandmarkData.swift
//  LandmarkExplorer
//

import Foundation

extension ModelData {
    func createTurtleRock() -> Landmark {
        Landmark(
            id: 1001,
            name: "Turtle Rock",
            category: .mountains,
            city: "Twentynine Palms",
            state: "California",
            park: "Joshua Tree National Park",
            coordinates: Coordinates(latitude: 34.011_286, longitude: -116.166_868),
            description: "A stunning rock formation resembling a turtle, offering panoramic views of the desert landscape. Perfect for sunset photography and moderate hiking.",
            imageName: "turtlerock",
            isFeatured: true,
            difficulty: .moderate,
            activities: [.hiking, .photography, .rockClimbing],
            amenities: [.parking, .restrooms, .trailMaps],
            entryFee: 30,
            estimatedDuration: 4,
            accessibility: .partial,
            crowdLevel: .moderate,
            bestSeasons: [.spring, .fall, .winter],
            tags: ["desert", "rock formation", "scenic views", "photography"],
            averageRating: 4.7,
            reviewCount: 156,
            visitorTips: ["Bring plenty of water", "Best visited during cooler months", "Arrive early to avoid crowds"]
        )
    }
    
    func createSilverSalmonCreek() -> Landmark {
        Landmark(
            id: 1002,
            name: "Silver Salmon Creek",
            category: .rivers,
            city: "Port Alsworth",
            state: "Alaska",
            park: "Lake Clark National Park",
            coordinates: Coordinates(latitude: 59.980_167, longitude: -152.251_831),
            description: "A pristine creek known for exceptional salmon fishing and bear watching opportunities. Remote wilderness experience with stunning mountain backdrops.",
            imageName: "silversalmoncreek",
            isFeatured: true,
            difficulty: .challenging,
            activities: [.fishing, .wildlifeViewing, .photography, .camping],
            amenities: [.campingFacilities],
            entryFee: 0,
            estimatedDuration: 8,
            accessibility: .limited,
            crowdLevel: .low,
            bestSeasons: [.summer, .fall],
            tags: ["fishing", "wildlife", "bears", "remote", "wilderness"],
            averageRating: 4.9,
            reviewCount: 89,
            visitorTips: ["Bear safety essential", "Fly-in access only", "Book guides in advance"]
        )
    }
    
    func createChilkootTrail() -> Landmark {
        Landmark(
            id: 1003,
            name: "Chilkoot Trail",
            category: .mountains,
            city: "Skagway",
            state: "Alaska",
            park: "Klondike Gold Rush National Historical Park",
            coordinates: Coordinates(latitude: 59.560_551, longitude: -135.334_571),
            description: "Historic 33-mile trail following the path of gold rush stampeders. Challenging multi-day trek through diverse terrain and stunning alpine scenery.",
            imageName: "chilkoottrail",
            isFeatured: false,
            difficulty: .expert,
            activities: [.hiking, .camping, .photography],
            amenities: [.trailMaps, .campingFacilities],
            entryFee: 0,
            estimatedDuration: 72,
            accessibility: .limited,
            crowdLevel: .low,
            bestSeasons: [.summer],
            tags: ["backpacking", "historic", "multi-day", "alpine"],
            averageRating: 4.8,
            reviewCount: 124,
            visitorTips: ["Permit required", "3-5 day trek", "Weather can change rapidly"]
        )
    }
    
    func createStMaryLake() -> Landmark {
        Landmark(
            id: 1004,
            name: "St. Mary Lake",
            category: .lakes,
            city: "Browning",
            state: "Montana",
            park: "Glacier National Park",
            coordinates: Coordinates(latitude: 48.682_982, longitude: -113.434_321),
            description: "Glacier National Park's second-largest lake, surrounded by dramatic mountain peaks. Crystal-clear waters perfect for kayaking and photography.",
            imageName: "stmarylake",
            isFeatured: true,
            difficulty: .easy,
            activities: [.kayaking, .photography, .fishing, .hiking],
            amenities: [.parking, .restrooms, .visitorCenter, .picnicAreas],
            entryFee: 35,
            estimatedDuration: 4,
            accessibility: .full,
            crowdLevel: .high,
            bestSeasons: [.summer, .fall],
            tags: ["scenic", "mountains", "kayaking", "family-friendly"],
            averageRating: 4.6,
            reviewCount: 203,
            visitorTips: ["Going-to-the-Sun Road access", "Sunrise is spectacular", "Can be windy"]
        )
    }
    
    func createTwinLake() -> Landmark {
        Landmark(
            id: 1005,
            name: "Twin Lake",
            category: .lakes,
            city: "Twin Lakes",
            state: "Alaska",
            park: "Lake Clark National Park",
            coordinates: Coordinates(latitude: 60.802_881, longitude: -153.382_103),
            description: "Remote twin lakes offering world-class fishing and wildlife viewing. Pristine wilderness accessible only by floatplane.",
            imageName: "twinlake",
            isFeatured: false,
            difficulty: .moderate,
            activities: [.fishing, .camping, .wildlifeViewing, .kayaking],
            amenities: [.campingFacilities],
            entryFee: 0,
            estimatedDuration: 24,
            accessibility: .limited,
            crowdLevel: .low,
            bestSeasons: [.summer],
            tags: ["remote", "fishing", "wilderness", "floatplane"],
            averageRating: 4.7,
            reviewCount: 67,
            visitorTips: ["Floatplane access only", "Excellent fishing", "Bring all supplies"]
        )
    }
    
    func createLakeMcDonald() -> Landmark {
        Landmark(
            id: 1006,
            name: "Lake McDonald",
            category: .lakes,
            city: "West Glacier",
            state: "Montana",
            park: "Glacier National Park",
            coordinates: Coordinates(latitude: 48.569_553, longitude: -113.934_831),
            description: "Glacier's largest lake, famous for colorful rocks visible through crystal-clear water. Surrounded by ancient cedars and stunning mountain vistas.",
            imageName: "lakemcdonald",
            isFeatured: true,
            difficulty: .easy,
            activities: [.kayaking, .photography, .hiking, .fishing],
            amenities: [.parking, .restrooms, .visitorCenter, .campingFacilities, .picnicAreas],
            entryFee: 35,
            estimatedDuration: 4,
            accessibility: .full,
            crowdLevel: .veryHigh,
            bestSeasons: [.summer, .fall],
            tags: ["iconic", "colorful rocks", "family-friendly", "scenic"],
            averageRating: 4.8,
            reviewCount: 312,
            visitorTips: ["Arrive early for parking", "Rent kayaks at the lodge", "Walk the shoreline trail"]
        )
    }
    
    func createCharleyRivers() -> Landmark {
        Landmark(
            id: 1007,
            name: "Charley Rivers",
            category: .rivers,
            city: "Eagle",
            state: "Alaska",
            park: "Yukon-Charley Rivers National Preserve",
            coordinates: Coordinates(latitude: 65.109_915, longitude: -143.122_586),
            description: "Wild and scenic river system offering exceptional paddling through untouched wilderness. Rich in gold rush history and wildlife.",
            imageName: "charleyrivers",
            isFeatured: false,
            difficulty: .expert,
            activities: [.kayaking, .camping, .fishing, .wildlifeViewing],
            amenities: [],
            entryFee: 0,
            estimatedDuration: 48,
            accessibility: .limited,
            crowdLevel: .low,
            bestSeasons: [.summer],
            tags: ["paddling", "wilderness", "multi-day", "remote"],
            averageRating: 4.9,
            reviewCount: 43,
            visitorTips: ["Expert paddling skills required", "Self-sufficient trip", "Wildlife abundant"]
        )
    }
    
    func createIcyBay() -> Landmark {
        Landmark(
            id: 1008,
            name: "Icy Bay",
            category: .lakes,
            city: "Yakutat",
            state: "Alaska",
            park: "Wrangell-St. Elias National Park",
            coordinates: Coordinates(latitude: 59.974_912, longitude: -141.662_054),
            description: "Dramatic glacial bay with towering icebergs and active tidewater glaciers. Exceptional for kayaking among ice formations.",
            imageName: "icybay",
            isFeatured: false,
            difficulty: .challenging,
            activities: [.kayaking, .photography, .wildlifeViewing],
            amenities: [],
            entryFee: 0,
            estimatedDuration: 12,
            accessibility: .limited,
            crowdLevel: .low,
            bestSeasons: [.summer],
            tags: ["glaciers", "icebergs", "kayaking", "remote"],
            averageRating: 4.8,
            reviewCount: 56,
            visitorTips: ["Guided tours recommended", "Cold weather gear essential", "Incredible photography"]
        )
    }
    
    func createRainbowLake() -> Landmark {
        Landmark(
            id: 1009,
            name: "Rainbow Lake",
            category: .lakes,
            city: "Willow",
            state: "Alaska",
            park: "State Recreation Area",
            coordinates: Coordinates(latitude: 61.694_035, longitude: -150.086_111),
            description: "Peaceful alpine lake with excellent fishing and camping. Accessible by road with stunning mountain reflections.",
            imageName: "rainbowlake",
            isFeatured: false,
            difficulty: .easy,
            activities: [.fishing, .camping, .kayaking, .photography],
            amenities: [.parking, .campingFacilities, .restrooms],
            entryFee: 5,
            estimatedDuration: 6,
            accessibility: .partial,
            crowdLevel: .moderate,
            bestSeasons: [.summer, .fall],
            tags: ["fishing", "camping", "accessible", "family-friendly"],
            averageRating: 4.5,
            reviewCount: 98,
            visitorTips: ["Great for families", "Good fishing", "Mosquitoes in summer"]
        )
    }
    
    func createHiddenLake() -> Landmark {
        Landmark(
            id: 1010,
            name: "Hidden Lake",
            category: .lakes,
            city: "Marblemount",
            state: "Washington",
            park: "North Cascades National Park",
            coordinates: Coordinates(latitude: 48.495_442, longitude: -121.174_581),
            description: "Secluded alpine lake surrounded by jagged peaks and wildflower meadows. Moderate hike rewards with pristine mountain scenery.",
            imageName: "hiddenlake",
            isFeatured: true,
            difficulty: .moderate,
            activities: [.hiking, .photography, .wildlifeViewing],
            amenities: [.parking, .trailMaps],
            entryFee: 0,
            estimatedDuration: 5,
            accessibility: .limited,
            crowdLevel: .moderate,
            bestSeasons: [.summer, .fall],
            tags: ["alpine", "wildflowers", "scenic", "hiking"],
            averageRating: 4.7,
            reviewCount: 145,
            visitorTips: ["Wildflowers peak in July", "Mountain goats common", "Trail can be steep"]
        )
    }
    
    func createChincoteague() -> Landmark {
        Landmark(
            id: 1011,
            name: "Chincoteague",
            category: .lakes,
            city: "Chincoteague",
            state: "Virginia",
            park: "Chincoteague National Wildlife Refuge",
            coordinates: Coordinates(latitude: 37.943_531, longitude: -75.383_372),
            description: "Coastal wildlife refuge famous for wild ponies and exceptional bird watching. Beautiful beaches and marshland trails.",
            imageName: "chincoteague",
            isFeatured: false,
            difficulty: .easy,
            activities: [.wildlifeViewing, .birdWatching, .photography, .hiking],
            amenities: [.parking, .restrooms, .visitorCenter, .trailMaps],
            entryFee: 10,
            estimatedDuration: 4,
            accessibility: .full,
            crowdLevel: .high,
            bestSeasons: [.spring, .summer, .fall],
            tags: ["wild ponies", "birds", "beach", "family-friendly"],
            averageRating: 4.6,
            reviewCount: 187,
            visitorTips: ["See the wild ponies", "Excellent bird watching", "Beach access available"]
        )
    }
    
    func createLakeUmbagog() -> Landmark {
        Landmark(
            id: 1012,
            name: "Lake Umbagog",
            category: .lakes,
            city: "Errol",
            state: "New Hampshire",
            park: "Lake Umbagog National Wildlife Refuge",
            coordinates: Coordinates(latitude: 44.747_408, longitude: -71.056_816),
            description: "Pristine wilderness lake straddling the NH-Maine border. Excellent for kayaking, fishing, and observing loons and eagles.",
            imageName: "umbagog",
            isFeatured: false,
            difficulty: .easy,
            activities: [.kayaking, .fishing, .camping, .birdWatching, .wildlifeViewing],
            amenities: [.campingFacilities, .parking],
            entryFee: 0,
            estimatedDuration: 6,
            accessibility: .partial,
            crowdLevel: .low,
            bestSeasons: [.summer, .fall],
            tags: ["wilderness", "kayaking", "loons", "peaceful"],
            averageRating: 4.7,
            reviewCount: 76,
            visitorTips: ["Loons nest here", "Remote campsites available", "Bring bug spray"]
        )
    }
}
