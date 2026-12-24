# Perigee

**A countdown lock screen that draws your deadline as an orbit.** The marker travels once around the dial between the day you start and the moment you are waiting for, passing each milestone on the way.

<p align="center">
  <a href="docs/media/demo.mp4"><img src="docs/media/demo.gif" width="900" alt="Captioned walkthrough of Perigee: previewing the timeline by dragging, switching between three themes and setting a custom deadline"></a>
</p>
<p align="center"><sub>19-second walkthrough. <a href="docs/media/demo.mp4">Watch it in full quality (MP4)</a>.</sub></p>

## Features

- **Set your own deadline** with a name, date and time. It is saved on your device, along with your theme.
- **Milestones** sit on the dial and in a list that says how long is left until each one.
- **Preview** any moment by dragging the slider, then press **Live** to return to now.
- **Three themes:** Night, Dawn and Eclipse.
- **Phone and desktop layouts**, with room left for a phone's clock and notch.

## Screenshots

| Night | Dawn |
| --- | --- |
| ![Night theme](docs/media/night.png) | ![Dawn theme](docs/media/dawn.png) |
| **Eclipse** | **Set a deadline** |
| ![Eclipse theme](docs/media/eclipse.png) | ![Set a deadline](docs/media/set-deadline.png) |

<p align="center"><img src="docs/media/phone.png" alt="Perigee on a phone-sized screen" width="280"></p>

## Run it

```bash
git clone https://github.com/zainkhan20078-spec/perigee-orbital-lockscreen.git
```

Open `index.html` in a browser. There is nothing to install or build.

## How it works

| File | Purpose |
| --- | --- |
| `index.html` | Structure |
| `src/styles.css` | Layout and the three themes |
| `src/app.js` | Countdown, orbit, milestones and saved settings |

The time left is worked out from the system clock on every frame, so the countdown does not drift. The typeface is [B612](https://fonts.google.com/specimen/B612), designed for aircraft cockpit screens. It loads from Google Fonts, and a system font is used offline.

## Limitations

- This is a web page. It does not replace a phone's real lock screen.
- The three built-in countdowns are sample data, set relative to when the page loads.

## License

- **Individuals:** free to use, change and share for personal, non-commercial purposes under the [PolyForm Noncommercial 1.0.0](LICENSE).
- **Businesses:** ask for permission or buy a commercial license before using it. See [business use](COMMERCIAL-LICENSE.md).
