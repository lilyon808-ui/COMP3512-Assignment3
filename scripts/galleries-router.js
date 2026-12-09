/* Module for handling requests/routes for galleries data */
const { count } = require('node:console');
const provider = require('./data-provider.js');
const galleries = provider.galleries;

/* Calling helper module that writes error message */
const {jsonMessage} = require('./json-msg-helper.js');

/* Returns JSON for all galleries */
const handleAllGalleries = (app) => {
    app.get('/api/galleries', (req, resp) => {
        resp.json(galleries);
    });
};

/* Returns JSON for all galleries from the specified country (case insensitive) */
const handleAllGalleriesCountry = (app) => {
    app.get('/api/galleries/:country', (req, resp) => {
        const countryToFind = req.params.country.toLowerCase();
        const matches = galleries.filter(a => a.GalleryCountry.toLowerCase() === countryToFind);
        if (matches.length > 0) {
            resp.json(matches);
        } else {
            resp.json(jsonMessage(`No galleries found for country ${countryToFind}`));
        }
    });
};

module.exports = {
    handleAllGalleries,
    handleAllGalleriesCountry
};