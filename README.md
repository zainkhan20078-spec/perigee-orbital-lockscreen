# Perigee

**A countdown lock screen styled like a mission-control display.** An orbital dial tracks progress toward a deadline while milestones resolve one by one. It is plain HTML, CSS and JavaScript with no build step.

![HTML5](https://img.shields.io/badge/HTML5-e34f26)
![CSS3](https://img.shields.io/badge/CSS3-1572b6)
![Vanilla JavaScript](https://img.shields.io/badge/JavaScript-vanilla-f7df1e)

![Perigee demo: scrubbing the timeline, then switching themes and presets](docs/media/demo.gif)

## Features

- **Live countdown** driven by `requestAnimationFrame` and the system clock, so it does not drift
- **Milestones** that move from pending to active to resolved as time passes
- **Time scrubber** to preview any point on the timeline, then jump back to live
- **Three themes:** amber, cyan and crimson
- **Three presets** plus a form for your own deadline
- **Responsive layout** that keeps clear of the phone's clock and notch

## Screenshots

| Amber | Cyan |
| --- | --- |
| ![Amber theme](docs/media/lockscreen.png) | ![Cyan theme](docs/media/theme-cryo-cyan.png) |
| **Crimson** | **Custom deadline** |
| ![Crimson theme](docs/media/theme-crimson.png) | ![Custom deadline form](docs/media/configure.png) |

<p align="center"><img src="docs/media/mobile.png" alt="Perigee on a phone-sized screen" width="280"></p>

## Run it

```bash
git clone https://github.com/zainkhan20078-spec/perigee-orbital-lockscreen.git
```

Open `index.html` in a browser. An internet connection is needed because Tailwind CSS and the fonts load from a CDN.

## Project structure

```
index.html       Markup
src/styles.css   Design tokens, layout and themes
src/app.js       Countdown engine, milestones, particle canvas and controls
```

## Limitations

- This is a web prototype. It does not replace a phone's real lock screen.
- Preset deadlines are set relative to page load, and custom deadlines are not saved after a reload.
- The missions shown are fictional sample data.

## License

- **Individuals:** free to use, change and share for personal, non-commercial purposes under the [PolyForm Noncommercial 1.0.0](LICENSE).
- **Businesses:** ask for permission or buy a commercial license before using it. See [business use](COMMERCIAL-LICENSE.md).
