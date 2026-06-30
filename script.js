/*
File: script.js
Priscila Machado, UMass Lowell Computer Science, priscila_machado@student.uml.edu
Copyright (c) 2026 by Priscila Machado. All rights reserved.
  Created: Jun, 29th, 2026. Hw5
  Description: Handles the Scrabble game logic, including creating the
               tile bag, dealing random tiles, drag-and-drop,
               score calculation, and game updates.

  Sources:
    Scrabble_Pieces_AssociativeArray_Jesse.js
    Jesse M. Heines, UMass Lowell
    https://jqueryui.com/draggable/
    https://jqueryui.com/droppable/
*/

// Stores every tile still available in the bag
let tileBag = [];

// Stores the player's current seven tiles
let playerTiles = [];

// Stores the tiles that have been placed on the board
let boardTiles = {};

// Bonus squares for the one-row Scrabble board
const boardBonuses = [
    "TW", "", "", "DL", "", "", "",
    "DW",
    "", "", "", "DL", "", "", "TW"
];

// Game information
let currentWord = "";
let currentWordScore = 0;
let totalScore = 0;
let wordsPlayed = 0;


$(document).ready(function () {

    createBoard();
    createTileBag();
    enableDroppableSquares();
    $("#submitBtn").click(submitWord);
    $("#newTilesBtn").click(newTiles);
    $("#resetBtn").click(restartGame);


});


// Creates the Scrabble tile bag using the professor's data.
function createTileBag() {

    tileBag = [];

    for (let letter in ScrabbleTiles) {

        let tile = ScrabbleTiles[letter];

        for (let i = 0; i < tile["original-distribution"]; i++) {

            tileBag.push({
                letter: letter,
                value: tile.value
            });

        }

    }

    shuffleTiles();

}


// Randomly shuffles all of the tiles.
function shuffleTiles() {

    for (let i = tileBag.length - 1; i > 0; i--) {

        let randomIndex = Math.floor(Math.random() * (i + 1));

        let temp = tileBag[i];
        tileBag[i] = tileBag[randomIndex];
        tileBag[randomIndex] = temp;

    }

    dealTiles();

}


// Deals seven random tiles to the player.
function dealTiles() {

    playerTiles = [];

    for (let i = 0; i < 7; i++) {

        if (tileBag.length > 0) {

            playerTiles.push(tileBag.pop());

        }

    }

    displayTiles();
    updateGameInfo();

}


// Displays the player's tiles on the rack.
function displayTiles() {

    $("#tileRack").empty();

    playerTiles.forEach(function (tile, index) {

        let imageName;

        if (tile.letter === "_") {

            imageName = "Scrabble_Tile_Blank.jpg";

        } else {

            imageName = "Scrabble_Tile_" + tile.letter + ".jpg";

        }

        let tileImage = $("<img>");

        tileImage.attr(
            "src",
            "graphics_data/Scrabble_Tiles/" + imageName
        );

        tileImage.attr(
            "alt",
            tile.letter
        );

        tileImage.attr(
            "id",
            "tile" + index
        );

        tileImage.addClass("tile");

        tileImage.draggable({

            revert: "invalid",
            containment: "document"

        });

        $("#tileRack").append(tileImage);

    });

}



// Updates the game information displayed on the page.
function updateGameInfo() {

    $("#currentWord").text(currentWord);
    $("#wordScore").text(currentWordScore);
    $("#totalScore").text(totalScore);
    $("#wordsPlayed").text(wordsPlayed);
    $("#tilesLeft").text(tileBag.length);

}


// Creates the 15 board squares.
function createBoard() {

    $("#boardSquares").empty();

    for (let i = 0; i < 15; i++) {

        let square = $("<div>");

        square.addClass("boardSquare");

        square.attr("id", "square" + i);

        square.attr("data-position", i);

        square.attr("data-bonus", boardBonuses[i]);

        $("#boardSquares").append(square);

    }

}
// Makes every board square accept a tile.
function enableDroppableSquares() {

    $(".boardSquare").droppable({

        accept: ".tile",

        drop: function (event, ui) {

            let square = $(this);

            let position = square.data("position");

            if (boardTiles[position]) {
                return;
            }

            let tileId = ui.draggable.attr("id");

            let tileIndex = Number(tileId.replace("tile", ""));

            let tile = playerTiles[tileIndex];

            boardTiles[position] = {

                tile: tile,
                element: ui.draggable

            };

            square.append(ui.draggable);
            
            // Let Flexbox position the tile naturally
            ui.draggable.css({
                position: "relative",
                top: 0,
                left: 0
            });
            ui.draggable.draggable("disable");
            
            updateCurrentWord();
        }

    });

}



// Reads the tiles on the board and builds the current word.
function updateCurrentWord() {

    currentWord = "";

    for (let i = 0; i < 15; i++) {

        if (boardTiles[i]) {

            currentWord += boardTiles[i].tile.letter;

        }

    }

    $("#currentWord").text(currentWord);

    calculateWordScore();

}

// Checks that the tiles form one continuous word.
function isWordConnected() {

    let firstTile = -1;
    let lastTile = -1;

    for (let i = 0; i < 15; i++) {

        if (boardTiles[i]) {

            if (firstTile === -1) {

                firstTile = i;

            }

            lastTile = i;

        }

    }

    if (firstTile === -1) {

        return false;

    }

    for (let i = firstTile; i <= lastTile; i++) {

        if (!boardTiles[i]) {

            return false;

        }

    }

    return true;

}

// Calculates the score of the current word.
function calculateWordScore() {

    let score = 0;

    let wordMultiplier = 1;

    for (let i = 0; i < 15; i++) {

        if (!boardTiles[i]) {
            continue;
        }

        let tileScore = boardTiles[i].tile.value;

        let bonus = boardBonuses[i];

        if (bonus === "DL") {

            tileScore *= 2;

        }
        else if (bonus === "TL") {

            tileScore *= 3;

        }
        else if (bonus === "DW") {

            wordMultiplier *= 2;

        }
        else if (bonus === "TW") {

            wordMultiplier *= 3;

        }

        score += tileScore;

    }

    currentWordScore = score * wordMultiplier;

    $("#wordScore").text(currentWordScore);

}
function submitWord() {

    console.log("1 - Submit clicked");

    if (currentWord.length === 0) {
        console.log("2 - Empty word");
        showMessage("Please place at least one tile.");
        return;
    }

    console.log("3 - Word is:", currentWord);

    if (!isWordConnected()) {
        console.log("4 - Word not connected");
        showMessage("The tiles must form one continuous word.");
        return;
    }

    console.log("5 - Connected");

    console.log("6 - Dictionary check:", typeof isValidWord);

    if (typeof isValidWord === "function") {

        if (!isValidWord(currentWord)) {

            console.log("7 - Invalid word");

            showMessage("That is not a valid dictionary word.");
            return;
        }

    } else {

        console.log("8 - isValidWord not found");

    }

    console.log("9 - Scoring");

    totalScore += currentWordScore;

    wordsPlayed++;

    $("#totalScore").text(totalScore);
    $("#wordsPlayed").text(wordsPlayed);

    clearMessage();

    clearBoard();

    refillRack();

    console.log("10 - Finished");

}

// Removes all tiles from the board.
function clearBoard() {

    let playedTiles = [];

    for (let position in boardTiles) {

        boardTiles[position].element.remove();

        playedTiles.push(boardTiles[position].tile);

    }

    playerTiles = playerTiles.filter(function (tile) {

        return !playedTiles.includes(tile);

    });

    boardTiles = {};

    currentWord = "";
    currentWordScore = 0;

    updateGameInfo();

}

// Refills the rack back to seven tiles.
function refillRack() {

    while (playerTiles.length < 7 && tileBag.length > 0) {

        playerTiles.push(tileBag.pop());

    }

    displayTiles();

    updateGameInfo();

}

// Replaces all tiles currently on the rack.
function newTiles() {
    clearMessage();

    // Return current rack tiles to the bag
    playerTiles.forEach(function (tile) {

        tileBag.push(tile);

    });

    shuffleTiles();

}

// Starts a brand new game.
function restartGame() {
    
    clearMessage();

    $(".boardSquare img").remove();

    currentWord = "";
    currentWordScore = 0;
    totalScore = 0;
    wordsPlayed = 0;

    playerTiles = [];
    boardTiles = {};

    createTileBag();

    updateGameInfo();

}

// Displays a message to the player.
function showMessage(message) {

    $("#message").text(message);

}


// Clears the current message.
function clearMessage() {

    $("#message").text("");

}

// Temporary dictionary check
function isValidWord(word) {

    const dictionary = {

        "A": true,
        "AN": true,
        "AND": true,
        "ARE": true,
        "AT": true,
        "CAT": true,
        "DOG": true,
        "HELLO": true,
        "HOUSE": true,
        "JAVA": true,
        "JAVASCRIPT": true,
        "CODE": true,
        "GAME": true,
        "SCRABBLE": true,
        "WORD": true,
        "TREE": true,
        "APPLE": true,
        "BOOK": true,
        "DOT": true

    };

    return dictionary[word.toUpperCase()] === true;

}