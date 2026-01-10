//
//  SearchView.swift
//  LandmarkExplorer
//

import SwiftUI

struct SearchView: View {
    @EnvironmentObject var modelData: ModelData
    @State private var searchText = ""
    @State private var filters = SearchFilters()
    @State private var showFilters = false
    @State private var sortOption: SortOption = .relevance
    
    enum SortOption: String, CaseIterable {
        case relevance = "Relevance"
        case rating = "Rating"
        case name = "Name"
        case distance = "Distance"
    }
    
    var filteredLandmarks: [Landmark] {
        var results = modelData.landmarks
        
        // Text search
        if !searchText.isEmpty {
            results = results.filter { landmark in
                landmark.name.localizedCaseInsensitiveContains(searchText) ||
                landmark.description.localizedCaseInsensitiveContains(searchText) ||
                landmark.city.localizedCaseInsensitiveContains(searchText) ||
                landmark.state.localizedCaseInsensitiveContains(searchText) ||
                landmark.park.localizedCaseInsensitiveContains(searchText) ||
                landmark.tags.contains { $0.localizedCaseInsensitiveContains(searchText) }
            }
        }
        
        // Apply filters
        if !filters.categories.isEmpty {
            results = results.filter { filters.categories.contains($0.category) }
        }
        
        if !filters.states.isEmpty {
            results = results.filter { filters.states.contains($0.state) }
        }
        
        if !filters.difficulties.isEmpty {
            results = results.filter { filters.difficulties.contains($0.difficulty) }
        }
        
        if !filters.activities.isEmpty {
            results = results.filter { landmark in
                !Set(landmark.activities).intersection(Set(filters.activities)).isEmpty
            }
        }
        
        results = results.filter { filters.priceRange.contains($0.entryFee) }
        
        if !filters.crowdLevels.isEmpty {
            results = results.filter { filters.crowdLevels.contains($0.crowdLevel) }
        }
        
        results = results.filter { $0.averageRating >= filters.minimumRating }
        
        // Sort
        switch sortOption {
        case .relevance:
            break
        case .rating:
            results.sort { $0.averageRating > $1.averageRating }
        case .name:
            results.sort { $0.name < $1.name }
        case .distance:
            break
        }
        
        return results
    }
    
    var activeFilterCount: Int {
        var count = 0
        count += filters.categories.count
        count += filters.states.count
        count += filters.difficulties.count
        count += filters.activities.count
        count += filters.crowdLevels.count
        if filters.minimumRating > 0 { count += 1 }
        if filters.priceRange != 0...1000 { count += 1 }
        return count
    }
    
    var body: some View {
        NavigationStack {
            VStack(spacing: 0) {
                // Search bar and filter button
                HStack {
                    HStack {
                        Image(systemName: "magnifyingglass")
                            .foregroundStyle(.secondary)
                        TextField("Search landmarks...", text: $searchText)
                    }
                    .padding(10)
                    .background(Color(.systemGray6))
                    .cornerRadius(10)
                    
                    Button {
                        showFilters.toggle()
                    } label: {
                        ZStack(alignment: .topTrailing) {
                            Image(systemName: "slider.horizontal.3")
                                .font(.title3)
                                .padding(10)
                                .background(Color(.systemGray6))
                                .cornerRadius(10)
                            
                            if activeFilterCount > 0 {
                                Text("\(activeFilterCount)")
                                    .font(.caption2)
                                    .fontWeight(.bold)
                                    .foregroundStyle(.white)
                                    .padding(4)
                                    .background(Color.red)
                                    .clipShape(Circle())
                                    .offset(x: 8, y: -8)
                            }
                        }
                    }
                }
                .padding()
                
                // Sort options
                ScrollView(.horizontal, showsIndicators: false) {
                    HStack(spacing: 10) {
                        ForEach(SortOption.allCases, id: \.self) { option in
                            Button {
                                sortOption = option
                            } label: {
                                Text(option.rawValue)
                                    .font(.subheadline)
                                    .padding(.horizontal, 12)
                                    .padding(.vertical, 6)
                                    .background(sortOption == option ? Color.blue : Color(.systemGray6))
                                    .foregroundStyle(sortOption == option ? .white : .primary)
                                    .cornerRadius(8)
                            }
                        }
                    }
                    .padding(.horizontal)
                }
                .padding(.bottom, 8)
                
                // Results
                ScrollView {
                    LazyVStack(spacing: 12) {
                        ForEach(filteredLandmarks) { landmark in
                            NavigationLink(destination: LandmarkDetailView(landmark: landmark)) {
                                LandmarkSearchCard(landmark: landmark)
                            }
                            .buttonStyle(.plain)
                        }
                    }
                    .padding()
                }
            }
            .navigationTitle("Search")
            .sheet(isPresented: $showFilters) {
                FilterSheet(filters: $filters)
            }
        }
    }
}

struct LandmarkSearchCard: View {
    @EnvironmentObject var modelData: ModelData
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
        HStack(spacing: 12) {
            LandmarkImage(imageName: landmark.imageName, width: 100, height: 100)
                .cornerRadius(8)
            
            VStack(alignment: .leading, spacing: 6) {
                Text(landmark.name)
                    .font(.headline)
                    .lineLimit(1)
                
                Text("\(landmark.city), \(landmark.state)")
                    .font(.caption)
                    .foregroundStyle(.secondary)
                
                HStack(spacing: 4) {
                    Image(systemName: "star.fill")
                        .font(.caption)
                        .foregroundStyle(.yellow)
                    Text(String(format: "%.1f", landmark.averageRating))
                        .font(.caption)
                    Text("(\(landmark.reviewCount))")
                        .font(.caption)
                        .foregroundStyle(.secondary)
                }
                
                HStack(spacing: 6) {
                    DifficultyBadge(difficulty: landmark.difficulty)
                    
                    if landmark.entryFee == 0 {
                        Text("Free")
                            .font(.caption2)
                            .padding(.horizontal, 6)
                            .padding(.vertical, 2)
                            .background(Color.green.opacity(0.2))
                            .foregroundStyle(.green)
                            .cornerRadius(4)
                    }
                }
                
                ScrollView(.horizontal, showsIndicators: false) {
                    HStack(spacing: 4) {
                        ForEach(landmark.activities.prefix(3), id: \.self) { activity in
                            Text(activity.rawValue)
                                .font(.caption2)
                                .padding(.horizontal, 6)
                                .padding(.vertical, 2)
                                .background(Color(.systemGray6))
                                .cornerRadius(4)
                        }
                    }
                }
            }
            
            Spacer()
            
            Button {
                modelData.toggleFavorite(landmark)
            } label: {
                Image(systemName: modelData.favorites.contains(landmark.id) ? "heart.fill" : "heart")
                    .foregroundStyle(.red)
            }
        }
        .padding()
        .background(Color(.systemBackground))
        .cornerRadius(12)
        .shadow(radius: 2)
    }
}

struct DifficultyBadge: View {
    let difficulty: Landmark.Difficulty
    
    var body: some View {
        Text(difficulty.rawValue)
            .font(.caption2)
            .fontWeight(.semibold)
            .padding(.horizontal, 6)
            .padding(.vertical, 2)
            .background(difficulty.color.opacity(0.2))
            .foregroundStyle(difficulty.color)
            .cornerRadius(4)
    }
}

struct FilterSheet: View {
    @Environment(\.dismiss) var dismiss
    @Binding var filters: SearchFilters
    
    var body: some View {
        NavigationStack {
            Form {
                Section("Categories") {
                    ForEach(Landmark.Category.allCases, id: \.self) { category in
                        Toggle(category.rawValue, isOn: Binding(
                            get: { filters.categories.contains(category) },
                            set: { isOn in
                                if isOn {
                                    filters.categories.append(category)
                                } else {
                                    filters.categories.removeAll { $0 == category }
                                }
                            }
                        ))
                    }
                }
                
                Section("Difficulty") {
                    ForEach(Landmark.Difficulty.allCases, id: \.self) { difficulty in
                        Toggle(difficulty.rawValue, isOn: Binding(
                            get: { filters.difficulties.contains(difficulty) },
                            set: { isOn in
                                if isOn {
                                    filters.difficulties.append(difficulty)
                                } else {
                                    filters.difficulties.removeAll { $0 == difficulty }
                                }
                            }
                        ))
                    }
                }
                
                Section("Activities") {
                    ForEach(Landmark.Activity.allCases, id: \.self) { activity in
                        Toggle(activity.rawValue, isOn: Binding(
                            get: { filters.activities.contains(activity) },
                            set: { isOn in
                                if isOn {
                                    filters.activities.append(activity)
                                } else {
                                    filters.activities.removeAll { $0 == activity }
                                }
                            }
                        ))
                    }
                }
                
                Section("Minimum Rating") {
                    Picker("Rating", selection: $filters.minimumRating) {
                        Text("Any").tag(0.0)
                        Text("3+ Stars").tag(3.0)
                        Text("4+ Stars").tag(4.0)
                        Text("4.5+ Stars").tag(4.5)
                    }
                }
                
                Section {
                    Button("Clear All Filters") {
                        filters = SearchFilters()
                    }
                    .foregroundStyle(.red)
                }
            }
            .navigationTitle("Filters")
            .navigationBarTitleDisplayMode(.inline)
            .toolbar {
                ToolbarItem(placement: .confirmationAction) {
                    Button("Done") {
                        dismiss()
                    }
                }
            }
        }
    }
}

#Preview {
    SearchView()
        .environmentObject(ModelData())
}
