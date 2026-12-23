# Gym — iPhone app

A native iPhone app version of the Gym web app. It runs offline, keeps your data inside the app, and keeps the screen awake while you train.

## Install on your iPhone (free, with a Mac)

1. On the Mac, install **Xcode** from the Mac App Store.
2. Download this project: on github.com/hhijer123-tech/gym-app tap **Code → Download ZIP**, then unzip it.
3. Open `ios/Gym.xcodeproj` (double-click it).
4. Xcode → **Settings → Accounts → +** → sign in with your Apple ID.
5. In the left sidebar click **Gym** (blue icon) → **Signing & Capabilities** → **Team**: pick your name (Personal Team).
   - If it says the bundle identifier is taken, change `com.hhijer123tech.gym` to something unique, e.g. add your initials.
6. Plug your iPhone into the Mac with a cable. On the iPhone tap **Trust**.
7. On the iPhone: **Settings → Privacy & Security → Developer Mode → On**, then restart when asked.
8. In Xcode's top bar, pick your iPhone as the destination, then press **▶ (Run)**.
9. First time only, on the iPhone: **Settings → General → VPN & Device Management** → your Apple ID → **Trust**.
10. Open **Gym** from your home screen.

With a free Apple ID the app stops opening after 7 days. Plug in and press ▶ again to renew; your data stays.

## Updating the app

The app's web files are copied into `ios/Gym/`. After changing any of them in the main folder, run `tools/sync-ios.sh`, then press ▶ again in Xcode.
