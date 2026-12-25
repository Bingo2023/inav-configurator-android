# INAV Configurator for Android

The original [INAV Configurator](https://github.com/iNavFlight/inav-configurator) as an
Android app: unmodified source code, connected to the flight controller via **USB OTG**
(VCP, CP210x, FTDI, CH340).

*Deutsche Fassung: [README.md](README.md).*

## Which version?

⚠️ App **10.x** only for flight controllers running INAV 10.x, app **9.1.1** for INAV 9.x.
10.0.0-rc1 is a release candidate.

## Features

- ✅ All configuration tabs, CLI and Mission Control
- ✅ Back up and restore settings as a file (CLI tab)
- ✅ Map Generator (from 10.0)
- ❌ Firmware flashing (use a PC), SITL, TCP/UDP, Blackbox download

Tablet or landscape orientation recommended. Maps require internet.

## Building

Requirements: Node ≥ 20, Android Studio, Git.

```bash
git clone --recursive https://github.com/Bingo2023/inav-configurator-android.git
cd inav-configurator-android
npm install
npm run sync
cd android && ./gradlew assembleDebug
```

Move to a new upstream version: `./scripts/update-upstream.sh <tag-or-commit>`

## License

GPL-3.0, same as upstream.
