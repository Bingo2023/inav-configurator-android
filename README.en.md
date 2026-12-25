# INAV Configurator for Android

The original [INAV Configurator](https://github.com/iNavFlight/inav-configurator) as an
Android app: unmodified source code, connected to the flight controller via **USB OTG**
(VCP, CP210x, FTDI, CH340).

*Deutsche Fassung: [README.md](README.md).*

## Which version?

- **App 10.x:** for flight controllers running INAV 10.x (10.0.0-rc1 is a release candidate)
- **App 9.1.1:** for flight controllers running INAV 9.x

## Features

Full INAV configuration right on your phone or tablet: settings, CLI, mission planning,
backup, etc.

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
