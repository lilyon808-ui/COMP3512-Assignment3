/* Module for handling requests/routes for paintings data */
const provider = require('./data-provider.js');
const paintings = provider.paintings;

/* Calling helper module that writes error message */
const {jsonMessage} = require('./json-msg-helper.js');

/* Returns JSON for all paintings */
const handleAllPaintings = (app) => {
    app.get('/api/paintings', (req, resp) => {
        resp.json(paintings);
    });
};

/* Returns JSON for the single painting whose id matches the provided id */
const handleSinglePainting = (app) => {
    app.get('/api/painting/:id', (req, resp) => {
        const idToFind = Number(req.params.id);
        const match = paintings.find(a => a.paintingID === idToFind);
        if (match) {
            resp.json(match);
        } else {
            resp.json(jsonMessage(`Painting ID ${idToFind} cannot be found`));
        }
    });
};

/* Returns JSON for the paintings whose gallery id matches the provided gallery id */
const handleAllPaintingsGalleryID = (app) => {
    app.get('/api/painting/gallery/:id', (req, resp) => {
        const idToFind = Number(req.params.id);
        const matches = paintings.filter(a => a.gallery.galleryID === idToFind);
        if (matches.length > 0) {
            resp.json(matches);
        } else {
            resp.json(jsonMessage(`Gallery ID ${idToFind} cannot be found`));
        }
    });
};

/* Returns JSON for the paintings whose artist id matches the provided artist id */
const handleAllPaintingsArtistID = (app) => {
    app.get('/api/painting/artist/:id', (req, resp) => {
        const idToFind = Number(req.params.id);
        const matches = paintings.filter(a => a.artist.artistID === idToFind);
        if (matches.length > 0) {
            resp.json(matches);
        } else {
            resp.json(jsonMessage(`Artist ID ${idToFind} cannot be found`));
        }
    });
};

/* Returns all paintings whose yearOfWork field is between the two supplied values */
const handleAllPaintingsYearOfWork = (app) => {
    app.get('/api/painting/year/:min/:max', (req, resp) => {
        const min = Number(req.params.min);
        const max = Number(req.params.max);
        if (min > max) {
            resp.json(jsonMessage(`Please ensure the min value ${min} is smaller than the max value ${max}`));
        }
        const matches = paintings.filter(a => a.yearOfWork >= min && a.yearOfWork <= max);
        if (matches.length > 0) {
            resp.json(matches);
        } else {
            resp.json(jsonMessage(`No paintings found between the years ${min} and ${max}`));
        }
    });
};

/* Returns JSON for the paintings whose title contains (somewhere) the provided text (case insensitive) */
const handlerAllPaintingsTitle = (app) => {
    app.get('/api/painting/title/:text', (req, resp) => {
        const containsTitle = req.params.text.toLowerCase();
        const matches = paintings.filter(a => a.title.toLowerCase().includes(containsTitle));
        if (matches.length > 0) {
            resp.json(matches);
        } else {
            resp.json(jsonMessage(`No paintings found containing the title ${containsTitle}`));
        }
    });
};

module.exports = {
    handleAllPaintings,
    handleSinglePainting,
    handleAllPaintingsGalleryID,
    handleAllPaintingsArtistID,
    handleAllPaintingsYearOfWork,
    handlerAllPaintingsTitle
}