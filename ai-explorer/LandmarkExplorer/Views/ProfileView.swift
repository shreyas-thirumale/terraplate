//
//  ProfileView.swift
//  LandmarkExplorer
//

import SwiftUI

struct ProfileView: View {
    @EnvironmentObject var modelData: ModelData
    @State private var showEditProfile = false
    
    var body: some View {
        NavigationStack {
            ScrollView {
                VStack(spacing: 24) {
                    // Profile Header
                    VStack(spacing: 12) {
                        ZStack {
                            Circle()
                                .fill(
                                    LinearGradient(
                                        colors: [.blue.opacity(0.6), .purple.opacity(0.6)],
                                        startPoint: .topLeading,
                                        endPoint: .bottomTrailing
                                    )
                                )
                            
                            Text(String(modelData.userProfile.name.prefix(1)))
                                .font(.system(size: 40, weight: .bold))
                                .foregroundStyle(.white)
                        }
                        .frame(width: 100, height: 100)
                        
                        Text(modelData.userProfile.name)
                            .font(.title2)
                            .fontWeight(.bold)
                        
                        Text(modelData.userProfile.email)
                            .font(.subheadline)
                            .foregroundStyle(.secondary)
                        
                        Text("Member since \(modelData.userProfile.joinDate.formatted(date: .abbreviated, time: .omitted))")
                            .font(.caption)
                            .foregroundStyle(.secondary)
                        
                        Button {
                            showEditProfile = true
                        } label: {
                            Text("Edit Profile")
                                .font(.subheadline)
                                .fontWeight(.semibold)
                                .padding(.horizontal, 20)
                                .padding(.vertical, 8)
                                .background(Color.blue)
                                .foregroundStyle(.white)
                                .cornerRadius(8)
                        }
                    }
                    .padding()
                    
                    // Travel Statistics
                    VStack(alignment: .leading, spacing: 16) {
                        Text("Travel Statistics")
                            .font(.headline)
                            .padding(.horizontal)
                        
                        LazyVGrid(columns: [GridItem(.flexible()), GridItem(.flexible())], spacing: 12) {
                            StatisticCard(title: "Landmarks Visited", value: "\(modelData.userProfile.visitedLandmarks.count)", icon: "checkmark.circle.fill", color: .green)
                            StatisticCard(title: "Parks Explored", value: "\(modelData.userProfile.totalParksExplored)", icon: "tree.fill", color: .green)
                            StatisticCard(title: "Miles Hiked", value: String(format: "%.1f", modelData.userProfile.totalMilesHiked), icon: "figure.walk", color: .blue)
                            StatisticCard(title: "Favorites", value: "\(modelData.favorites.count)", icon: "heart.fill", color: .red)
                        }
                        .padding(.horizontal)
                    }
                    
                    // Travel Preferences
                    VStack(alignment: .leading, spacing: 16) {
                        Text("Travel Preferences")
                            .font(.headline)
                            .padding(.horizontal)
                        
                        VStack(spacing: 12) {
                            PreferenceRow(icon: "figure.hiking", title: "Preferred Activities", value: "\(modelData.userProfile.preferredActivities.count) selected")
                            PreferenceRow(icon: "chart.bar", title: "Difficulty Levels", value: modelData.userProfile.preferredDifficulty.map { $0.rawValue }.joined(separator: ", "))
                            PreferenceRow(icon: "person.3", title: "Crowd Tolerance", value: modelData.userProfile.crowdTolerance.rawValue)
                            PreferenceRow(icon: "location", title: "Max Travel Distance", value: "\(Int(modelData.userProfile.maxTravelDistance)) miles")
                            PreferenceRow(icon: "dollarsign.circle", title: "Budget Range", value: "$\(Int(modelData.userProfile.budgetRange.lowerBound))-$\(Int(modelData.userProfile.budgetRange.upperBound))")
                        }
                        .padding(.horizontal)
                    }
                    
                    // Recent Activity
                    VStack(alignment: .leading, spacing: 16) {
                        Text("Recent Activity")
                            .font(.headline)
                            .padding(.horizontal)
                        
                        if modelData.userProfile.interactionHistory.isEmpty {
                            Text("No activity yet")
                                .foregroundStyle(.secondary)
                                .padding()
                        } else {
                            ForEach(modelData.userProfile.interactionHistory.suffix(5).reversed()) { interaction in
                                if let landmark = modelData.landmarks.first(where: { $0.id == interaction.landmarkId }) {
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
                                }
                            }
                            .padding(.horizontal)
                        }
                    }
                }
                .padding(.vertical)
            }
            .navigationTitle("Profile")
            .sheet(isPresented: $showEditProfile) {
                EditProfileView()
            }
        }
    }
}

struct StatisticCard: View {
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
                .multilineTextAlignment(.center)
        }
        .frame(maxWidth: .infinity)
        .padding()
        .background(Color(.systemGray6))
        .cornerRadius(12)
    }
}

struct PreferenceRow: View {
    let icon: String
    let title: String
    let value: String
    
    var body: some View {
        HStack {
            Image(systemName: icon)
                .foregroundStyle(.blue)
                .frame(width: 24)
            
            VStack(alignment: .leading, spacing: 2) {
                Text(title)
                    .font(.subheadline)
                    .fontWeight(.medium)
                Text(value)
                    .font(.caption)
                    .foregroundStyle(.secondary)
            }
            
            Spacer()
            
            Image(systemName: "chevron.right")
                .font(.caption)
                .foregroundStyle(.secondary)
        }
        .padding()
        .background(Color(.systemGray6))
        .cornerRadius(8)
    }
}

struct EditProfileView: View {
    @Environment(\.dismiss) var dismiss
    @EnvironmentObject var modelData: ModelData
    @State private var name: String = ""
    @State private var email: String = ""
    @State private var selectedActivities: Set<Landmark.Activity> = []
    @State private var selectedDifficulties: Set<Landmark.Difficulty> = []
    @State private var crowdTolerance: Landmark.CrowdLevel = .moderate
    @State private var maxDistance: Double = 100
    @State private var budgetMin: Double = 0
    @State private var budgetMax: Double = 100
    
    var body: some View {
        NavigationStack {
            Form {
                Section("Personal Information") {
                    TextField("Name", text: $name)
                    TextField("Email", text: $email)
                        .keyboardType(.emailAddress)
                        .textInputAutocapitalization(.never)
                }
                
                Section("Preferred Activities") {
                    ForEach(Landmark.Activity.allCases, id: \.self) { activity in
                        Toggle(activity.rawValue, isOn: Binding(
                            get: { selectedActivities.contains(activity) },
                            set: { isOn in
                                if isOn {
                                    selectedActivities.insert(activity)
                                } else {
                                    selectedActivities.remove(activity)
                                }
                            }
                        ))
                    }
                }
                
                Section("Difficulty Preferences") {
                    ForEach(Landmark.Difficulty.allCases, id: \.self) { difficulty in
                        Toggle(difficulty.rawValue, isOn: Binding(
                            get: { selectedDifficulties.contains(difficulty) },
                            set: { isOn in
                                if isOn {
                                    selectedDifficulties.insert(difficulty)
                                } else {
                                    selectedDifficulties.remove(difficulty)
                                }
                            }
                        ))
                    }
                }
                
                Section("Crowd Tolerance") {
                    Picker("Crowd Level", selection: $crowdTolerance) {
                        ForEach([Landmark.CrowdLevel.low, .moderate, .high, .veryHigh], id: \.self) { level in
                            Text(level.rawValue).tag(level)
                        }
                    }
                }
                
                Section("Travel Distance") {
                    HStack {
                        Text("Max Distance")
                        Spacer()
                        Text("\(Int(maxDistance)) miles")
                            .foregroundStyle(.secondary)
                    }
                    Slider(value: $maxDistance, in: 10...500, step: 10)
                }
                
                Section("Budget Range") {
                    HStack {
                        Text("Min")
                        Spacer()
                        Text("$\(Int(budgetMin))")
                            .foregroundStyle(.secondary)
                    }
                    Slider(value: $budgetMin, in: 0...500, step: 10)
                    
                    HStack {
                        Text("Max")
                        Spacer()
                        Text("$\(Int(budgetMax))")
                            .foregroundStyle(.secondary)
                    }
                    Slider(value: $budgetMax, in: 0...1000, step: 10)
                }
            }
            .navigationTitle("Edit Profile")
            .navigationBarTitleDisplayMode(.inline)
            .toolbar {
                ToolbarItem(placement: .cancellationAction) {
                    Button("Cancel") {
                        dismiss()
                    }
                }
                
                ToolbarItem(placement: .confirmationAction) {
                    Button("Save") {
                        saveProfile()
                        dismiss()
                    }
                }
            }
            .onAppear {
                loadCurrentProfile()
            }
        }
    }
    
    private func loadCurrentProfile() {
        name = modelData.userProfile.name
        email = modelData.userProfile.email
        selectedActivities = Set(modelData.userProfile.preferredActivities)
        selectedDifficulties = Set(modelData.userProfile.preferredDifficulty)
        crowdTolerance = modelData.userProfile.crowdTolerance
        maxDistance = modelData.userProfile.maxTravelDistance
        budgetMin = modelData.userProfile.budgetRange.lowerBound
        budgetMax = modelData.userProfile.budgetRange.upperBound
    }
    
    private func saveProfile() {
        modelData.userProfile.name = name
        modelData.userProfile.email = email
        modelData.userProfile.preferredActivities = Array(selectedActivities)
        modelData.userProfile.preferredDifficulty = Array(selectedDifficulties)
        modelData.userProfile.crowdTolerance = crowdTolerance
        modelData.userProfile.maxTravelDistance = maxDistance
        modelData.userProfile.budgetRange = budgetMin...budgetMax
        modelData.saveUserProfile()
    }
}

#Preview {
    ProfileView()
        .environmentObject(ModelData())
}
