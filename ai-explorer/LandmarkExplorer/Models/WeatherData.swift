//
//  WeatherData.swift
//  LandmarkExplorer
//

import Foundation

struct WeatherData: Codable {
    let current: CurrentWeather
    let forecast: [DailyForecast]
    let alerts: [WeatherAlert]
    
    struct CurrentWeather: Codable {
        let temperature: Double
        let feelsLike: Double
        let condition: String
        let conditionIcon: String
        let humidity: Int
        let windSpeed: Double
        let windDirection: String
        let uvIndex: Int
        let visibility: Double // in miles
        let sunrise: Date
        let sunset: Date
    }
    
    struct DailyForecast: Identifiable, Codable {
        let id: UUID
        let date: Date
        let dayOfWeek: String
        let weatherIcon: String
        let highTemp: Double
        let lowTemp: Double
        let precipitationChance: Int
        let condition: String
        
        init(date: Date, highTemp: Double, lowTemp: Double, precipitationChance: Int, condition: String) {
            self.id = UUID()
            self.date = date
            self.dayOfWeek = date.formatted(.dateTime.weekday(.abbreviated))
            self.weatherIcon = condition
            self.highTemp = highTemp
            self.lowTemp = lowTemp
            self.precipitationChance = precipitationChance
            self.condition = condition
        }
    }
    
    struct WeatherAlert: Identifiable, Codable {
        let id: UUID
        let title: String
        let description: String
        let severity: Severity
        let startDate: Date
        let endDate: Date
        
        enum Severity: String, Codable {
            case minor = "Minor"
            case moderate = "Moderate"
            case severe = "Severe"
            case extreme = "Extreme"
        }
    }
}
