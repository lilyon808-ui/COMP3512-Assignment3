/* Main server that runs the APIs, registers all routers, and starts listening on the configured port 8080 */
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
const paintingsRouter = require('./scripts/paintings-router.js');
// Returns JSON for all paintings
paintingsRouter.handleAllPaintings(app);
// Returns JSON for the single painting whose id matches the provided id
paintingsRouter.handleSinglePainting(app);
// Returns JSON for the paintings whose gallery id matches the provided gallery id
paintingsRouter.handleAllPaintingsGalleryID(app);
// Returns JSON for the paintings whose artist id matches the provided artist id
paintingsRouter.handleAllPaintingsArtistID(app);
// Returns all paintings whose yearOfWork field is between the two supplied values
paintingsRouter.handleAllPaintingsYearOfWork(app);
// Returns JSON for the paintings whose title contains (somewhere) the provided text
paintingsRouter.handlerAllPaintingsTitle(app);

/* Listen to port via environment file */
let port = process.env.PORT;
app.listen(port, () => {
    console.log("Server running at port = " + port);
});