/* Main server that runs the APIs */
const express = require('express');
const app = express();

/* Artists API */
const artistsRouter = require('./scripts/artists-router.js');
// Returns JSON for all artists
artistsRouter.handleAllArtists(app);
// Returns JSON for all artists from the specified country
artistsRouter.handleAllArtistsCountry(app);
// Returns JSON for all artists from the specified country whose years are between the two provided years
artistsRouter.handleAllArtistsCountryAndYears(app);

/* Galleries API */
const galleriesRouter = require('./scripts/galleries-router.js');
// Returns JSON for all galleries
galleriesRouter.handleAllGalleries(app);
// Returns JSON for all galleries from the specified country
galleriesRouter.handleAllGalleriesCountry(app);

/* Paintings API */



/* Listen to port via environment file */
let port = process.env.PORT;
app.listen(port, () => {
    console.log("Server running at port = " + port);
});