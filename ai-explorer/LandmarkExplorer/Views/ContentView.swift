//
//  ContentView.swift
//  LandmarkExplorer
//

import SwiftUI

struct ContentView: View {
    @State private var selection: Tab = .discover
    
    enum Tab {
        case discover
        case search
        case trips
        case favorites
        case profile
    }
    
    var body: some View {
        TabView(selection: $selection) {
            DiscoverView()
                .tabItem {
                    Label("Discover", systemImage: "sparkles")
                }
                .tag(Tab.discover)
            
            SearchView()
                .tabItem {
                    Label("Search", systemImage: "magnifyingglass")
                }
                .tag(Tab.search)
            
            MyTripsView()
                .tabItem {
                    Label("My Trips", systemImage: "map")
                }
                .tag(Tab.trips)
            
            FavoritesView()
                .tabItem {
                    Label("Favorites", systemImage: "heart.fill")
                }
                .tag(Tab.favorites)
            
            ProfileView()
                .tabItem {
                    Label("Profile", systemImage: "person.fill")
                }
                .tag(Tab.profile)
        }
    }
}

#Preview {
    ContentView()
        .environmentObject(ModelData())
}
