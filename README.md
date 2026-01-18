# Minecraft Commands Web UI

A modern, responsive web application that lists curated Minecraft commands grouped by version and generates `/give written_book` commands for in-game reference.

## Features

✨ **Easy Navigation**
- Version selector sidebar (1.8 → 1.21)
- Real-time search filtering across all command data
- Responsive design for desktop and mobile

📋 **Command Management**
- Copy individual commands with one click
- View command examples, descriptions, and compatibility notes
- Clean, organized card-based layout

📖 **Book Command Generator**
- Generate a single `/give written_book` command containing all commands
- Compatible with Minecraft 1.13+ (modern NBT syntax)
- Automatically formats commands across book pages
- Copy-to-clipboard functionality

🎨 **Modern Design**
- Dark, professional theme with accent colors
- Smooth animations and transitions
- Web-safe fonts and accessibility-first approach

## Files

- **index.html** — Main HTML structure with modals and layout
- **styles.css** — Modern dark theme with responsive design
- **app.js** — Application logic: version selection, search, copy functions, book generation
- **commands.json** — Curated Minecraft commands by version (1.8–1.21)
- **README.md** — This file

## How to Run

### Locally
1. Clone or download this repository
2. Open `index.html` in a modern web browser
3. No server or dependencies required — fully client-side!

```bash
# If you have Python 3.x installed, you can run a simple server:
python3 -m http.server 8000
# Then visit http://localhost:8000
```

## How to Use

### Browse Commands
1. Select a Minecraft version from the left sidebar
2. View all commands for that version
3. Use the search box to filter by command name, example, or description

### Copy a Command
- Click the 📋 button next to any command example to copy it to clipboard

### Copy All Commands
- Click **"📋 Copy All (Plain Text)"** to copy all commands from all versions as plain text

### Generate In-Game Book Command
1. Click **"Generate /give Book Command"** at the top
2. A modal will appear with the generated command
3. Click **"📋 Copy Command"** to copy the `/give` command
4. Paste in Minecraft chat (creative mode) or server console
5. You'll receive a written book with all commands listed

**Example output:**
```
/give @s written_book{display:{Name:'[{"text":"Minecraft Commands"}]'},title:"Minecraft Commands",author:"Command Guide",pages:[...]}
```

## Minecraft Compatibility

### Modern Syntax (1.13+)
- The written_book generator uses modern NBT syntax: `minecraft:written_book{...}`
- Works on all modern servers and singleplayer worlds (1.13–1.21)
- Books display with custom title and author

### Legacy Syntax (1.8–1.12)
For older Minecraft versions, the syntax differs slightly:
```
/give @s written_book 1 0 {title:"Title",author:"Author",pages:["page1","page2"]}
```

If you need to use an older version, you may need to adjust the NBT format manually or use a legacy `/give` syntax converter.

## Commands Data Structure

The `commands.json` file is organized by version:

```json
{
  "1.8": [
    {
      "command": "command_name",
      "example": "/command @s argument",
      "description": "Brief explanation of what this command does",
      "notes": "Optional additional info (compatibility, tips, etc.)"
    }
  ]
}
```

Each command includes:
- **command** — The command name/type
- **example** — A working example with typical arguments
- **description** — What the command does
- **notes** — Optional tips, compatibility info, or warnings

## Browser Support

Works on all modern browsers:
- ✅ Chrome/Chromium (90+)
- ✅ Firefox (88+)
- ✅ Safari (14+)
- ✅ Edge (90+)
- ✅ Mobile browsers (iOS Safari, Chrome Mobile)

## Accessibility

- Keyboard navigation support (Tab, Enter, Escape)
- Semantic HTML structure
- Color contrast meets WCAG AA standards
- Focus indicators on all interactive elements

## Tips & Tricks

🎯 **Search Tips**
- Search is case-insensitive
- Search across command name, example, description, and notes
- Use partial text (e.g., "enchant" finds `/enchant` and enchantment-related commands)

📱 **On Mobile**
- Versions sidebar becomes a horizontal scrollable list
- Commands stack in a single column
- Modal is optimized for smaller screens

⚡ **Advanced Use**
- The generated book works perfectly in multiplayer
- Each page of the book holds ~256 characters
- Pages are automatically split based on content length

## Contributing

Found a missing command? Want to update descriptions? 

The `commands.json` file can be easily modified to add, remove, or update commands. Follow the same structure and submit a pull request!

## Notes

- This is a **static site** — no backend required
- All data is stored locally in `commands.json`
- Clipboard copy uses modern Clipboard API with fallback
- Fully responsive and mobile-friendly

## License

This project is open source. Feel free to use, modify, and distribute it.

---

**Made for Minecraft players and command enthusiasts! 🎮**
