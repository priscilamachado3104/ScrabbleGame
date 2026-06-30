https://priscilamachado3104.github.io/ScrabbleGame/
https://github.com/priscilamachado3104/ScrabbleGame.git

HW5 Write-Up
Priscila Machado
COMP 4610 GUI Programming I
Homework 5: Scrabble Game

## Features That Are Fully Working

- Creates a one-row Scrabble board with 15 spaces.
- Deals seven random tiles to the player.
- Uses the professor's `Scrabble_Pieces_AssociativeArray_Jesse.js` file for tile values and distribution.
- Supports drag-and-drop using jQuery UI.
- Updates the current word as tiles are placed.
- Calculates the word score using letter values and bonus squares.
- Displays the current word, word score, total score, words played, and remaining tiles.
- New Tiles replaces the player's rack with new random tiles.
- Restart Game resets the board, scores, and tile bag.

## Features That Are Partially Working

- The Submit Word button verifies that at least one tile has been placed.
- The game checks that the tiles form one continuous word.
- Dictionary validation was implemented using a dictionary generated from `/usr/share/dict/words`. However, there is currently an issue loading the dictionary correctly in the browser, causing valid words to sometimes be rejected.

## Features That Are Not Yet Working

- Dictionary validation is not fully functional because `dictionary.js` is not consistently loading in the browser.
- Since valid words cannot always be submitted, the rack is not always refilled after submitting a word, even though the refill logic has already been implemented.
