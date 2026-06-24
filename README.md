# Best in Salt

**Best in Salt** is a simple static website for managing a World of Warcraft: The Burning Crusade 1v1 guild championship.

The project was created for the **Best In Slot** guild as a lightweight way to test a fun and competitive duel format.

Powered by **Pezka**.

## Overview

This website is intentionally simple.

There is no backend, no database, no login system, and no Discord authentication. Everything is managed manually by the organizer.

Players join by contacting the organizer on Discord. Matches and results are then published on the website.

## Features

- Display registered players
- Display player classes
- Display the current ranking
- Display official current matches
- Display match history at the bottom of the page
- Automatically calculate wins, losses, and points
- Fully static website
- Works on GitHub Pages
- Built with plain HTML, CSS, and JavaScript

## Project Structure

```txt
best-in-salt/
├── index.html
├── styles.css
├── app.js
└── README.md
```

## How It Works

The championship is managed manually.

1. Players contact the organizer on Discord to register.
2. The organizer adds players inside `app.js`.
3. The organizer publishes official matches inside `app.js`.
4. Players play their 1v1 duels in-game.
5. Players send the result to the organizer.
6. The organizer updates the match result in `app.js`.
7. The website automatically updates the ranking.
8. Old matches can be moved into the match history section.

## Current Rules

The rules are intentionally simple for the first test version:

- Duels are played in 1v1.
- Matches are announced by the organizer.
- Players contact each other to schedule their duel.
- Results must be sent to the organizer after the match.
- Each win gives 3 points.
- Fair-play is required, even when things get salty.

## Ranking System

The ranking is calculated automatically from completed matches.

Each win gives:

```txt
3 points
```

The ranking is sorted by:

1. Points
2. Wins
3. Losses
4. Player name

## Managing Players

Players are stored in `app.js` inside the `players` array.

Example:

```js
const players = [
  {
    id: "pezka",
    name: "Pezka",
    discord: "pezka_",
    class: "Rogue"
  }
];
```

Each player needs:

- `id`: internal unique identifier
- `name`: displayed character name
- `discord`: Discord username or ID
- `class`: character class

## Managing Current Matches

Current official matches are stored in `app.js` inside the `currentMatches` array.

Example of an open match:

```js
{
  id: 1,
  week: 1,
  player1: "bajh",
  player2: "mumu",
  status: "open",
  winner: null,
  score: null
}
```

Example of a completed match:

```js
{
  id: 1,
  week: 1,
  player1: "bajh",
  player2: "mumu",
  status: "completed",
  winner: "bajh",
  score: "2-1"
}
```

## Match History

Old matches can be moved into the `matchHistory` array.

Matches in `matchHistory` are still counted in the ranking, but they are displayed at the bottom of the website.

Example:

```js
const matchHistory = [
  {
    id: 1,
    week: 1,
    player1: "bajh",
    player2: "mumu",
    status: "completed",
    winner: "bajh",
    score: "2-1"
  }
];
```

## Running Locally

You can open `index.html` directly in your browser.

For a cleaner local test, you can run a small local server.

With Python:

```bash
python -m http.server 3000
```

Then open:

```txt
http://localhost:3000
```

## Deploying to GitHub Pages

After editing the files, push the changes to GitHub:

```bash
git add .
git commit -m "Update championship website"
git push
```

Then enable GitHub Pages from the repository settings:

1. Open the GitHub repository.
2. Go to **Settings**.
3. Go to **Pages**.
4. Select **Deploy from a branch**.
5. Select the `main` branch.
6. Select the `/root` folder.
7. Save.

The website will be available at:

```txt
https://loucadimarco.github.io/best-in-salt/
```

## Tech Stack

- HTML
- CSS
- Vanilla JavaScript
- GitHub Pages

## Limitations

This project is fully static.

That means:

- Players cannot register directly on the website.
- Visitors cannot generate official matches.
- Results cannot be submitted directly on the website.
- The organizer must manually update players, matches, and results.
- There is no authentication or admin panel.

This is intentional to keep the project easy to host, easy to edit, and free to run.

## Future Ideas

Possible future improvements:

- Discord login
- Admin panel
- Automatic match generation
- Result submission form
- Result confirmation by both players
- Seasons
- Match statistics
- Class statistics
- Supabase or Firebase integration

## License

This project is free to use and modify for community tournaments.