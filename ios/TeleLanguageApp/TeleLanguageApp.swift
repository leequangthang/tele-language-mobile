import SwiftUI
import UIKit
import AVFoundation
import MediaPlayer
import UserNotifications

@main
struct TeleLanguageMainApp: App {
    @UIApplicationDelegateAdaptor(TeleAppDelegate.self) var appDelegate
    @StateObject private var router = TeleDeepLinkRouter.shared

    var body: some Scene {
        WindowGroup {
            TeleStudioRootView()
                .environmentObject(router)
                .ignoresSafeArea(.all)
                .onOpenURL { url in
                    router.dispatchDeepLink(url)
                }
        }
    }
}

final class TeleDeepLinkRouter: ObservableObject {
    static let shared = TeleDeepLinkRouter()
    @Published var pendingDeepLink: String? = nil

    func dispatchDeepLink(_ url: URL) {
        pendingDeepLink = url.absoluteString
        NotificationCenter.default.post(
            name: Notification.Name("TeleOpenDeepLinkNotification"),
            object: nil,
            userInfo: ["url": url.absoluteString]
        )
    }
}

final class TeleAppDelegate: NSObject, UIApplicationDelegate, UNUserNotificationCenterDelegate {
    func application(
        _ application: UIApplication,
        didFinishLaunchingWithOptions launchOptions: [UIApplication.LaunchOptionsKey: Any]? = nil
    ) -> Bool {
        configureBackgroundAudioAndNowPlaying()
        configureNotificationCenter()
        observeLowPowerMode()
        return true
    }

    /// Configures AVAudioSession (.playback) + MPNowPlayingInfoCenter + MPRemoteCommandCenter
    /// so 24kHz TTS Studio, Bilingual Audiobooks, and Smart Study Browser audio play seamlessly when screen is locked
    func configureBackgroundAudioAndNowPlaying() {
        do {
            let audioSession = AVAudioSession.sharedInstance()
            try audioSession.setCategory(.playback, mode: .spokenAudio, options: [.allowBluetooth, .allowAirPlay])
            try audioSession.setActive(true)
        } catch {
            NSLog("[TeleAudio] AVAudioSession configuration warning: \(error.localizedDescription)")
        }

        UIApplication.shared.beginReceivingRemoteControlEvents()
        let cmd = MPRemoteCommandCenter.shared()
        cmd.playCommand.isEnabled = true
        cmd.pauseCommand.isEnabled = true
        cmd.togglePlayPauseCommand.isEnabled = true

        MPNowPlayingInfoCenter.default().nowPlayingInfo = [
            MPMediaItemPropertyTitle: "Tele Language Studio v1.2",
            MPMediaItemPropertyArtist: "Phòng thu Neural TTS 24kHz",
            MPNowPlayingInfoPropertyPlaybackRate: 1.0
        ]
    }

    private func configureNotificationCenter() {
        let center = UNUserNotificationCenter.current()
        center.delegate = self
        center.requestAuthorization(options: [.alert, .sound, .badge]) { _, _ in }
    }

    private func observeLowPowerMode() {
        NotificationCenter.default.addObserver(
            forName: .NSProcessInfoPowerStateDidChange,
            object: nil,
            queue: .main
        ) { _ in
            NotificationCenter.default.post(
                name: Notification.Name("TeleLowPowerStateChanged"),
                object: nil,
                userInfo: ["lowPower": ProcessInfo.processInfo.isLowPowerModeEnabled]
            )
        }
    }

    func userNotificationCenter(
        _ center: UNUserNotificationCenter,
        willPresent notification: UNNotification,
        withCompletionHandler completionHandler: @escaping (UNNotificationPresentationOptions) -> Void
    ) {
        completionHandler([.banner, .sound, .list])
    }
}
