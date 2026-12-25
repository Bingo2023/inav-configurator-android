# INAV Configurator für Android

Der originale [INAV Configurator](https://github.com/iNavFlight/inav-configurator) als
Android-App: unveränderter Quellcode, verbunden mit dem Flugcontroller per **USB-OTG**
(VCP, CP210x, FTDI, CH340).

*Read this in [English](README.en.md).*

## Welche Version?

- **App 10.x:** für Flugcontroller mit INAV 10.x (10.0.0-rc1 ist ein Release Candidate)
- **App 9.1.1:** für Flugcontroller mit INAV 9.x

## Funktionen

Vollständige Konfiguration von INAV direkt am Handy oder Tablet: Einstellungen, CLI,
Missionsplanung, Backup usw.

## Bauen

Voraussetzungen: Node ≥ 20, Android Studio, Git.

```bash
git clone --recursive https://github.com/Bingo2023/inav-configurator-android.git
cd inav-configurator-android
npm install
npm run sync
cd android && ./gradlew assembleDebug
```

Neue Upstream-Version übernehmen: `./scripts/update-upstream.sh <tag-oder-commit>`

## Lizenz

GPL-3.0, wie der Upstream.
