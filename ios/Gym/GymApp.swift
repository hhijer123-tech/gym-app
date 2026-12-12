import SwiftUI

@main
struct GymApp: App {
    var body: some Scene {
        WindowGroup {
            WebAppView()
                .ignoresSafeArea()
                .background(Color(red: 0.08, green: 0.08, blue: 0.09).ignoresSafeArea())
                .onAppear {
                    // Keep the screen awake while training.
                    UIApplication.shared.isIdleTimerDisabled = true
                }
        }
    }
}
