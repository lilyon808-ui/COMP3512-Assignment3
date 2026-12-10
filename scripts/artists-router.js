/* Module for handling requests/routes for artists data */
const provider = require('./data-provider.js');
const artists = provider.artists;

/* Calling helper module that writes error message */
const {jsonMessage} = require('./json-msg-helper.js');

/* Returns JSON for all artists */
const handleAllArtists = (app) => {
    app.get('/api/artists', (req, resp) => {
        resp.json(artists);
    });
};

/* Returns JSON for all artists from the specified country (case insensitive) */
const handleAllArtistsCountry = (app) => {
    app.get('/api/artists/:country', (req, resp) => {
        const countryToFind = req.params.country.toLowerCase();
        const matches = artists.filter(a => a.Nationality.toLowerCase() === countryToFind);
        if (matches.length > 0) {
            resp.json(matches);
        } else {
            resp.json(jsonMessage(`No artists found for country ${countryToFind}`));
        }
    });
};

/* Returns JSON for all artists from the specified country whose years are between the two provided years (case insensitive) */
const handleAllArtistsCountryAndYears = (app) => {
    app.get('/api/artists/year/:country/:min/:max', (req, resp) => {
        const min = Number(req.params.min);
        const max = Number(req.params.max);
        const countryToFind = req.params.country.toLowerCase();
        if (min > max) {
            resp.json(jsonMessage(`Please ensure the min value ${min} is smaller than the max value ${max}`));
        }
        const matches = artists.filter(a => 
            a.Nationality.toLowerCase() === countryToFind && a.YearOfBirth >= min && a.YearOfBirth <= max
        );
        if (matches.length > 0) {
            resp.json(matches);
        } else {
            resp.json(jsonMessage(`No artists found for country ${countryToFind} between ${min} and ${max}`));
        }
    });
};

module.exports = {
    handleAllArtists,
    handleAllArtistsCountry,
    handleAllArtistsCountryAndYears
};