//
//  WeatherService.swift
//  LandmarkExplorer
//

import Foundation

class WeatherService {
    
    static func getMockWeather(for landmark: Landmark) -> WeatherData {
        let current = WeatherData.CurrentWeather(
            temperature: Double.random(in: 45...75),
            feelsLike: Double.random(in: 45...75),
            condition: ["Sunny", "Partly Cloudy", "Cloudy", "Clear"].randomElement()!,
            conditionIcon: "sun.max.fill",
            humidity: Int.random(in: 30...70),
            windSpeed: Double.random(in: 5...15),
            windDirection: ["N", "NE", "E", "SE", "S", "SW", "W", "NW"].randomElement()!,
            uvIndex: Int.random(in: 1...8),
            visibility: Double.random(in: 5...10),
            sunrise: Calendar.current.date(bySettingHour: 6, minute: 30, second: 0, of: Date())!,
            sunset: Calendar.current.date(bySettingHour: 19, minute: 45, second: 0, of: Date())!
        )
        
        var forecast: [WeatherData.DailyForecast] = []
        for i in 0..<7 {
            if let date = Calendar.current.date(byAdding: .day, value: i, to: Date()) {
                forecast.append(WeatherData.DailyForecast(
                    date: date,
                    highTemp: Double.random(in: 60...80),
                    lowTemp: Double.random(in: 40...55),
                    precipitationChance: Int.random(in: 0...40),
                    condition: ["Sunny", "Partly Cloudy", "Cloudy"].randomElement()!
                ))
            }
        }
        
        return WeatherData(current: current, forecast: forecast, alerts: [])
    }
}
