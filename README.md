# Lahore Dash

Run across Lahore with Abdullah, dodge oncoming trains and follow the coins up truck ramps. Jump between train roofs, duck under signs and take a jetpack over the bazaar.

## Play

Download the repository and open `index.html` in a current browser. This file includes the game, music and soundboard, so it works offline. For a local development server, run `python3 -m http.server 8000 --directory game` and open [the game](http://localhost:8000).

| Action | Keyboard | Touch |
|---|---|---|
| Change lane | Left / Right or A / D | Swipe sideways |
| Jump or kickflip | Up, W or Space | Swipe up or tap |
| Slide or dive | Down or S | Swipe down |
| Skateboard | B | Tap Skateboard |
| Pause or resume | P or Esc | Tap pause or Resume |

The board absorbs one impact. Grab a magnet to pull nearby coins toward you. A line of raised coins between two roofs marks a gap you need to jump.

## Store and soundboard

Open the store before a run or while paused. The two tabs have 21 runners and 31 skateboards. Each tab starts with three unlocked options. You also start with 100 coins. Coins earned on a run go straight to your balance. Purchases use game coins only. The browser and Android app keep separate local saves.

Open **Soundboard** to hear any of 111 recordings. **All voices** starts with Asif Ali Zardari, Nawaz Sharif and Bilawal Bhutto Zardari. It then plays three memes before rotating speakers. **Memes only** plays nine spoken reactions. **Politicians** rotates among the three new speakers and Imran Khan. The **Reactions** switch lets you keep gameplay sounds on without speech. See [recording credits](CREDITS.md) for sources. Public redistribution rights for third-party recordings have not been verified.

The Android 1.3 build installs as a separate app alongside 1.2. Each has its own saved game.

## Difficulty

Speed rises continuously from 11 m/s toward 27 m/s. The course changes at 220, 480, 850, 1,300 and 1,900 metres. Later sections combine paired oncoming trains, jump and slide sequences, alternate ramps and roof gaps. Coin trails signal the next available route.

## Development

- Edit the web sources under `game/`. Run `python3 bundle.py` from the repository root to regenerate the single-file `index.html`.
- Run `node tests/run.cjs` with a recent Node.js release. The headless checks cover the catalog, wallet, audio pools, controls, quality changes and twenty simulated 5 km runs. Rendering uses a mock canvas in these tests.
- For Android, use a JDK, Python 3, Bash, zip and Android SDK platform 35 with build tools 35.0.0. Set `ANDROID_HOME` and run `bash android/build.sh`. This builds an unsigned APK under `build/` for Android 8 or newer. To sign your own build, set `DASH_KEYSTORE` to a local keystore path and enter its password when prompted. Keep private signing materials outside the repository.
- The Android activity loads the same bundled page in a WebView. It does not need network access.
