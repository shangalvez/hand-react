# Interactive Particle Hand-Control Web App

An interactive web-based experience where particles respond to hand gestures in real time, creating dynamic and visually engaging designs.

## Overview

This project is a browser-based interactive system that allows users to control particle behavior using hand gestures:

* Closed hand → particles compress into a compact form
* Open hand → particles disperse outward
* Cycle mode → each open/close action triggers a new design pattern

It blends motion tracking with generative visuals to create an immersive, responsive art experience.

---

## Features

### Gesture-Based Interaction

* Detects open and closed hand gestures
* Real-time response to user movement
* Smooth transitions between particle states

### Dynamic Particle System

* Adjustable particle count (intensity)
* Customizable size
* Tunable dispersion behavior
* Fluid animations and transitions

### Customization Options

* Change particle colors
* Control density and spread
* Experiment with different visual styles

### Cycle Mode

* Automatically switches design patterns after each gesture cycle
* Encourages exploration of multiple visual configurations

---

## Tech Stack

* Frontend: HTML, CSS, JavaScript
* Graphics: Canvas / WebGL (depending on your implementation)
* Hand Tracking: (e.g. MediaPipe / TensorFlow.js — update this based on your actual setup)

---

## How It Works

1. The app uses your device camera to detect hand gestures.
2. Gesture recognition determines whether your hand is open or closed.
3. Particle behavior updates accordingly:

   * Closed → particles cluster
   * Open → particles disperse
4. In cycle mode, each interaction shifts the design to a new variation.

---

## Installation

```bash id="lxf5yw"
git clone https://github.com/shangalvez/your-repo-name.git
cd your-repo-name
```

Then open `index.html` in your browser, or run a local server:

```bash id="mbv91g"
# Example using VS Code Live Server or:
npx serve
```

---

## Usage

* Allow camera access when prompted
* Position your hand clearly in front of the camera
* Open and close your hand to interact with the particles
* Adjust settings (color, size, intensity) via the UI controls

---

## Future Improvements

* Multi-hand interaction
* Gesture variations (pinch, swipe, etc.)
* Preset visual themes
* Mobile optimization
* Audio-reactive particles

---

## Contributing

Contributions are welcome. Feel free to fork the repo and submit a pull request.

---

## License

This project is licensed under the MIT License.

---

## Inspiration

This project explores the intersection of:

* Human-computer interaction
* Generative art
* Real-time motion tracking

---

## Author

shangalvez
GitHub: https://github.com/shangalvez
