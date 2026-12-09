/* Main server that runs the APIs */
const express = require('express');
const app = express();

/* Grabbing routers */
const artistsRouter = require('./scripts/artists-router.js');
artistsRouter.handleAllArtists(app);
artistsRouter.handleAllArtistsCountry(app);
artistsRouter.handleAllArtistsCountryAndYears(app);





/* Listen to port via environment file */
let port = process.env.PORT;
app.listen(port, () => {
    console.log("Server running at port = " + port);
});