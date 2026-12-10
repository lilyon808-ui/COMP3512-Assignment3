/* Module to read artists, galleries, and paintings JSON files from the data folder and exports them */
const path = require("path");
const fs = require("fs");

/* Function to read JSON file */
function parseJSON(filename) {
    const jsonPath = path.join(__dirname, '../data', filename);
    const jsonData = fs.readFileSync(jsonPath, 'utf8');
    return JSON.parse(jsonData);
}

const artists = parseJSON("artists.json");
const galleries = parseJSON("galleries.json");
const paintings = parseJSON("paintings-nested.json");

module.exports = {
    artists, 
    galleries, 
    paintings
};