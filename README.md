# Block Escape - Sliding Puzzle Game 🎯

A challenging sliding block puzzle game with 120 carefully designed levels. Built with pure HTML/CSS/JavaScript for easy deployment and portability worldwide.

## ✨ Features

- 🎮 **120 Levels** - From easy to expert difficulty
- 📱 **Responsive Design** - Perfect for mobile, tablet, and desktop
- 🖱️ **Smooth Controls** - Supports mouse drag and touch gestures
- 💾 **Progress Saving** - Auto-save using LocalStorage
- 📊 **Best Records** - Track your best moves for each level
- ↩️ **Undo Function** - Undo your last move
- 🎨 **Modern UI** - Beautiful gradient design
- 🏆 **Achievement System** - Level completion tracking and best records

## 🎯 How to Play

The goal is simple:

**Move the RED TARGET block to the EXIT at the bottom center**

### Block Types

- 🔴 **TARGET** (2×2) - Red block with glow effect, this is what you need to move to the exit
- 🔵 **LARGE** (2×1 or 1×2) - Blue rectangular blocks
- 🟣 **SMALL** (1×1) - Purple small blocks

### Controls

- **Desktop**: Drag blocks with mouse
- **Mobile**: Touch and drag blocks with finger
- **Rule**: Blocks can only move into empty spaces and cannot overlap

## 🚀 Quick Start

### Play Locally

Simply open `index.html` in your web browser!

### Run Local Server

```bash
# Using the provided script
./start-server.sh

# Or using Python 3
python3 -m http.server 8000

# Or using Python 2
python -m SimpleHTTPServer 8000

# Or using Node.js
npx http-server

# Or using PHP
php -S localhost:8000
```

Then visit `http://localhost:8000`

## 📁 Project Structure

```
block-escape-game/
│
├── index.html      # Main HTML file with game interface
├── style.css       # All UI styles and animations
├── game.js         # Core game logic
├── levels.js       # 120 level configurations
├── README.md       # Project documentation
├── DEPLOY.md       # Deployment guide
└── start-server.sh # Local server startup script
```

## 🎮 Game Features

### Level System

- **120 Levels** across 4 difficulty tiers:
  - Beginner (Levels 1-20): Learn the basics
  - Intermediate (Levels 21-60): Increasing challenge
  - Advanced (Levels 61-90): Difficult puzzles
  - Expert (Levels 91-120): Master challenges

### Visual Guidance

- **Target Indicator**: Red block glows to show what needs to move
- **Exit Marker**: Green arrow and "EXIT" label show the goal
- **Objective Text**: Clear instructions at the top of game board
- **Animated Hints**: Pulsing icons and bouncing arrows

### Control Features

- **Restart** - Reset current level
- **Previous/Next** - Navigate between levels
- **Undo** - Undo last move
- **Select Level** - Quick jump to any unlocked level
- **Reset Progress** - Clear all game progress

### Statistics

- Current move counter
- Best record for each level
- Level completion status
- New record notifications

## 🛠️ Technology Stack

- **HTML5** - Page structure
- **CSS3** - Styles and animations (gradients, transitions, flexbox)
- **Vanilla JavaScript** - Game logic (ES6+)
- **LocalStorage** - Data persistence

### Core Implementations

#### Drag System

Unified handling for mouse and touch events:
- `mousedown/touchstart` - Start drag
- `mousemove/touchmove` - During drag
- `mouseup/touchend` - End drag

#### Collision Detection

AABB (Axis-Aligned Bounding Box) algorithm prevents blocks from overlapping.

#### Level Data

Each level contains:
- Level number
- Level name
- Difficulty rating
- Block layout array

#### State Management

- Game state save/restore (for undo feature)
- Progress data persistence
- Best record tracking

## 📱 Compatibility

- ✅ Chrome/Edge (Latest)
- ✅ Firefox (Latest)
- ✅ Safari (iOS 10+)
- ✅ Chrome for Android
- ✅ WeChat Browser
- ✅ All modern mobile browsers

## 🎨 Customization

### Modify Levels

In `levels.js`, you can add, modify, or remove levels:

```javascript
{
    level: 121,
    name: "Custom Level",
    difficulty: "Hard",
    blocks: [
        {x: 1, y: 0, width: 2, height: 2, type: 'target', name: 'TARGET'},
        // ... more blocks
    ]
}
```

### Customize Styles

In `style.css`, you can customize:
- Color themes
- Block styles
- Animation effects
- Button styles

### Adjust Board Size

Modify the `resizeBoard()` method in `game.js` to adjust the board dimensions.

## 📝 Development Guide

### Level Design Principles

1. **Board Size**: 4 columns × 5 rows
2. **Goal Position**: Target block reaches (x:1, y:3)
3. **Coordinate System**: Top-left is (0,0)
4. **Block Types**:
   - Target: 2×2 (required)
   - Large: 2×1 or 1×2 (optional)
   - Small: 1×1 (optional)

### Adding New Levels

Simply add a new level object to the LEVELS array in `levels.js`.

### Debug Mode

In the browser console:

```javascript
// Jump to specific level
game.loadLevel(10);

// View current state
console.log(game.blocks);

// View progress
console.log(game.getProgress());
```

## 🔧 Deploy to Cloud

### GitHub Pages (Free)

1. Create a GitHub repository
2. Upload project files
3. Enable GitHub Pages in repository settings
4. Visit `https://yourusername.github.io/repository-name/`

### Netlify (Free)

1. Visit [netlify.com](https://netlify.com)
2. Drag and drop project folder
3. Done!

### Vercel (Free)

```bash
npm i -g vercel
vercel
```

### Cloudflare Pages (Free)

1. Connect GitHub repository
2. Deploy automatically

See `DEPLOY.md` for detailed deployment instructions.

## 📄 License

This project is licensed under the MIT License - free to use, modify, and distribute.

## 🤝 Contributing

Issues and Pull Requests are welcome!

## 🎉 Credits

Thanks to all puzzle game enthusiasts!

---

**Enjoy the challenge!** 🎮✨

## 🌍 Language Support

Currently available in English. The game uses universal visual cues making it accessible to players worldwide regardless of language.

## 💡 Tips

- Start with Level 1 to learn the mechanics
- Use the Undo button when stuck
- Try to beat your best score on each level
- The glowing red block is always your target
- Move other blocks to create a clear path to the exit
