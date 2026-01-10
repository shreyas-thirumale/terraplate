//
//  LandmarkExplorerApp.swift
//  LandmarkExplorer
//

import SwiftUI

@main
struct LandmarkExplorerApp: App {
    @StateObject private var modelData = ModelData()
    
    var body: some Scene {
        WindowGroup {
            ContentView()
                .environmentObject(modelData)
        }
    }
}
