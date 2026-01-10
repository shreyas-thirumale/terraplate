//
//  MyTripsView.swift
//  LandmarkExplorer
//

import SwiftUI

struct MyTripsView: View {
    @EnvironmentObject var modelData: ModelData
    @State private var showCreateTrip = false
    
    var body: some View {
        NavigationStack {
            Group {
                if modelData.tripPlans.isEmpty {
                    VStack(spacing: 16) {
                        Image(systemName: "map")
                            .font(.system(size: 60))
                            .foregroundStyle(.secondary)
                        Text("No Trips Planned")
                            .font(.title2)
                            .fontWeight(.semibold)
                        Text("Create your first trip to start planning your adventure!")
                            .font(.subheadline)
                            .foregroundStyle(.secondary)
                            .multilineTextAlignment(.center)
                            .padding(.horizontal)
                        
                        Button {
                            showCreateTrip = true
                        } label: {
                            Text("Create Trip")
                                .fontWeight(.semibold)
                                .padding(.horizontal, 24)
                                .padding(.vertical, 12)
                                .background(Color.blue)
                                .foregroundStyle(.white)
                                .cornerRadius(10)
                        }
                    }
                } else {
                    ScrollView {
                        LazyVStack(spacing: 12) {
                            ForEach(modelData.tripPlans) { trip in
                                NavigationLink(destination: TripDetailView(trip: trip)) {
                                    TripCard(trip: trip)
                                }
                                .buttonStyle(.plain)
                            }
                        }
                        .padding()
                    }
                }
            }
            .navigationTitle("My Trips")
            .toolbar {
                ToolbarItem(placement: .primaryAction) {
                    Button {
                        showCreateTrip = true
                    } label: {
                        Image(systemName: "plus")
                    }
                }
            }
            .sheet(isPresented: $showCreateTrip) {
                CreateTripView()
            }
        }
    }
}

struct TripCard: View {
    let trip: TripPlan
    
    var body: some View {
        VStack(alignment: .leading, spacing: 12) {
            HStack {
                VStack(alignment: .leading, spacing: 4) {
                    Text(trip.name)
                        .font(.headline)
                    Text("\(trip.startDate.formatted(date: .abbreviated, time: .omitted)) - \(trip.endDate.formatted(date: .abbreviated, time: .omitted))")
                        .font(.caption)
                        .foregroundStyle(.secondary)
                }
                
                Spacer()
                
                Text(trip.status.rawValue)
                    .font(.caption)
                    .fontWeight(.semibold)
                    .padding(.horizontal, 8)
                    .padding(.vertical, 4)
                    .background(Color(trip.status.color).opacity(0.2))
                    .foregroundStyle(Color(trip.status.color))
                    .cornerRadius(6)
            }
            
            if !trip.description.isEmpty {
                Text(trip.description)
                    .font(.subheadline)
                    .foregroundStyle(.secondary)
                    .lineLimit(2)
            }
            
            HStack(spacing: 16) {
                Label("\(trip.landmarks.count) stops", systemImage: "mappin.and.ellipse")
                    .font(.caption)
                Label("$\(Int(trip.estimatedBudget))", systemImage: "dollarsign.circle")
                    .font(.caption)
            }
            .foregroundStyle(.secondary)
        }
        .padding()
        .background(Color(.systemGray6))
        .cornerRadius(12)
    }
}

struct CreateTripView: View {
    @Environment(\.dismiss) var dismiss
    @EnvironmentObject var modelData: ModelData
    @State private var name = ""
    @State private var description = ""
    @State private var startDate = Date()
    @State private var endDate = Date().addingTimeInterval(86400 * 3)
    
    var body: some View {
        NavigationStack {
            Form {
                Section("Trip Details") {
                    TextField("Trip Name", text: $name)
                    TextField("Description", text: $description, axis: .vertical)
                        .lineLimit(3...6)
                }
                
                Section("Dates") {
                    DatePicker("Start Date", selection: $startDate, displayedComponents: .date)
                    DatePicker("End Date", selection: $endDate, displayedComponents: .date)
                }
            }
            .navigationTitle("Create Trip")
            .navigationBarTitleDisplayMode(.inline)
            .toolbar {
                ToolbarItem(placement: .cancellationAction) {
                    Button("Cancel") {
                        dismiss()
                    }
                }
                
                ToolbarItem(placement: .confirmationAction) {
                    Button("Create") {
                        let trip = TripPlan(name: name, description: description, startDate: startDate, endDate: endDate)
                        modelData.tripPlans.append(trip)
                        dismiss()
                    }
                    .disabled(name.isEmpty)
                }
            }
        }
    }
}

struct TripDetailView: View {
    let trip: TripPlan
    @EnvironmentObject var modelData: ModelData
    
    var tripLandmarks: [Landmark] {
        trip.landmarks.compactMap { id in
            modelData.landmarks.first { $0.id == id }
        }
    }
    
    var body: some View {
        ScrollView {
            VStack(alignment: .leading, spacing: 20) {
                // Trip Header
                VStack(alignment: .leading, spacing: 8) {
                    Text(trip.name)
                        .font(.title)
                        .fontWeight(.bold)
                    
                    Text("\(trip.startDate.formatted(date: .long, time: .omitted)) - \(trip.endDate.formatted(date: .long, time: .omitted))")
                        .font(.subheadline)
                        .foregroundStyle(.secondary)
                    
                    if !trip.description.isEmpty {
                        Text(trip.description)
                            .font(.body)
                    }
                    
                    Text(trip.status.rawValue)
                        .font(.subheadline)
                        .fontWeight(.semibold)
                        .padding(.horizontal, 12)
                        .padding(.vertical, 6)
                        .background(Color(trip.status.color).opacity(0.2))
                        .foregroundStyle(Color(trip.status.color))
                        .cornerRadius(8)
                }
                .padding()
                
                // Budget
                VStack(alignment: .leading, spacing: 12) {
                    Text("Budget")
                        .font(.headline)
                    
                    HStack {
                        VStack(alignment: .leading) {
                            Text("Estimated")
                                .font(.caption)
                                .foregroundStyle(.secondary)
                            Text("$\(Int(trip.estimatedBudget))")
                                .font(.title3)
                                .fontWeight(.semibold)
                        }
                        
                        Spacer()
                        
                        VStack(alignment: .trailing) {
                            Text("Actual")
                                .font(.caption)
                                .foregroundStyle(.secondary)
                            Text("$\(Int(trip.actualSpending))")
                                .font(.title3)
                                .fontWeight(.semibold)
                                .foregroundStyle(trip.actualSpending > trip.estimatedBudget ? .red : .green)
                        }
                    }
                    .padding()
                    .background(Color(.systemGray6))
                    .cornerRadius(12)
                }
                .padding(.horizontal)
                
                // Destinations
                VStack(alignment: .leading, spacing: 12) {
                    Text("Destinations (\(tripLandmarks.count))")
                        .font(.headline)
                        .padding(.horizontal)
                    
                    if tripLandmarks.isEmpty {
                        Text("No destinations added yet")
                            .foregroundStyle(.secondary)
                            .padding()
                    } else {
                        ForEach(tripLandmarks) { landmark in
                            NavigationLink(destination: LandmarkDetailView(landmark: landmark)) {
                                LandmarkSearchCard(landmark: landmark)
                            }
                            .buttonStyle(.plain)
                            .padding(.horizontal)
                        }
                    }
                }
            }
            .padding(.vertical)
        }
        .navigationBarTitleDisplayMode(.inline)
    }
}

#Preview {
    MyTripsView()
        .environmentObject(ModelData())
}
