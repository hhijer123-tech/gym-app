import SwiftUI

@main
struct GymApp: App {
    var body: some Scene {
        WindowGroup {
            WebAppView()
                .ignoresSafeArea()
                .background(Color(uiColor: .systemBackground).ignoresSafeArea())
                .onAppear {
                    // Keep the screen awake while training.
                    UIApplication.shared.isIdleTimerDisabled = true
                }
        }
    }
}
