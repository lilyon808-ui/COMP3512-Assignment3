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
    app.get('/api/paintings/:id', (req, resp) => {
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
    app.get('/api/paintings/gallery/:id', (req, resp) => {
        const idToFind = Number(req.params.id);
        const matches = paintings.filter(a => a.galleryId === )
    })
}

/* Returns JSON for the paintings whose artist id matches the provided artist id */


/* Returns all paintings whose yearOfWork field is between the two supplied values */


/* Returns JSON for the paintings whose title contains (somewhere) the provided text (case insensitive) */



module.exports = {
    handleAllPaintings
}