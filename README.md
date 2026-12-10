# COMP 3512 Assignment #3

## Overview
This project is an opportunity to create an API using Node.js and Express for querying art gallery data, including artists, galleries, and paintings. It supports filtering by ID, country, year ranges, and title searches, and returns data in JSON format.

## Built With
- **Node.js** — JavaScript runtime
- **Express** — Web server and API routing
- **Render** — For deployment: https://comp3512-assignment3-j003.onrender.com/

## Project Files

| File | Description |
| --- | --- |
| `server.js` | Main server that runs the APIs, registers all routers, and starts listening on the configured port 8080. |
| `scripts/data-provider.js` | Read artists, galleries, and paintings JSON files from the data folder and exports them. |
| `scripts/json-msg-helper.js` | Helper module to write error message in JSON format for brevity when creating all three APIs. |
| `scripts/artists-router.js` | Handles all Artists API routes and filtering logic. |
| `scripts/galleries-router.js` | Handles all Galleries API routes and filtering logic. |
| `scripts/paintings-router.js` | Handles all Paintings API routes and filtering logic. |

## API Endpoints

| Endpoint | Description |
| --- | --- |
| `/api/paintings` | Returns JSON for all paintings |
| `/api/painting/:id` | Returns JSON for the single painting whose id matches the provided id |
| `/api/painting/gallery/:id` | Returns JSON for the paintings whose gallery id matches the provided gallery id |
| `/api/painting/artist/:id` | Returns JSON for the paintings whose artist id matches the provided artist id |
| `/api/painting/year/:min/:max` | Returns all paintings whose yearOfWork field is between the two supplied values |
| `/api/painting/title/:text` | Returns JSON for the paintings whose title contains (somewhere) the provided text (case insensitive) |
| `/api/artists` | Returns JSON for all artists |
| `/api/artists/:country` | Returns JSON for all artists from the specified country (case insensitive) |
| `/api/artists/year/:country/:min/:max` | Returns JSON for all artists from the specified country whose years are between the two provided years (case insensitive) |
| `/api/galleries` | Returns JSON for all galleries |
| `/api/galleries/:country` | Returns JSON for all galleries from the specified country (case insensitive) |

## Test Links

### Paintings
- [https://comp3512-assignment3-j003.onrender.com/api/paintings](https://comp3512-assignment3-j003.onrender.com/api/paintings)
- [https://comp3512-assignment3-j003.onrender.com/api/painting/433](https://comp3512-assignment3-j003.onrender.com/api/painting/433)
- [https://comp3512-assignment3-j003.onrender.com/api/painting/sdfds](https://comp3512-assignment3-j003.onrender.com/api/painting/sdfds)
- [https://comp3512-assignment3-j003.onrender.com/api/painting/43374534856](https://comp3512-assignment3-j003.onrender.com/api/painting/43374534856)
- [https://comp3512-assignment3-j003.onrender.com/api/painting/gallery/7](https://comp3512-assignment3-j003.onrender.com/api/painting/gallery/7)
- [https://comp3512-assignment3-j003.onrender.com/api/painting/gallery/43374534856](https://comp3512-assignment3-j003.onrender.com/api/painting/gallery/43374534856)
- [https://comp3512-assignment3-j003.onrender.com/api/painting/artist/106](https://comp3512-assignment3-j003.onrender.com/api/painting/artist/106)
- [https://comp3512-assignment3-j003.onrender.com/api/painting/artist/43374534856](https://comp3512-assignment3-j003.onrender.com/api/painting/artist/43374534856)
- [https://comp3512-assignment3-j003.onrender.com/api/painting/year/1850/1900](https://comp3512-assignment3-j003.onrender.com/api/painting/year/1850/1900)
- [https://comp3512-assignment3-j003.onrender.com/api/painting/year/1900/1850](https://comp3512-assignment3-j003.onrender.com/api/painting/year/1900/1850)
- [https://comp3512-assignment3-j003.onrender.com/api/painting/year/2200/2400](https://comp3512-assignment3-j003.onrender.com/api/painting/year/2200/2400)
- [https://comp3512-assignment3-j003.onrender.com/api/painting/title/self](https://comp3512-assignment3-j003.onrender.com/api/painting/title/self)
- [https://comp3512-assignment3-j003.onrender.com/api/painting/title/dfjkghdfkgh](https://comp3512-assignment3-j003.onrender.com/api/painting/title/dfjkghdfkgh)

### Artists
- [https://comp3512-assignment3-j003.onrender.com/api/artists](https://comp3512-assignment3-j003.onrender.com/api/artists)
- [https://comp3512-assignment3-j003.onrender.com/api/artists/Netherlands](https://comp3512-assignment3-j003.onrender.com/api/artists/Netherlands)
- [https://comp3512-assignment3-j003.onrender.com/api/artists/sdfjjsdf](https://comp3512-assignment3-j003.onrender.com/api/artists/sdfjjsdf)
- [https://comp3512-assignment3-j003.onrender.com/api/artists/year/France/1800/1900](https://comp3512-assignment3-j003.onrender.com/api/artists/year/France/1800/1900)
- [https://comp3512-assignment3-j003.onrender.com/api/artists/year/dsfdskj/1800/1900](https://comp3512-assignment3-j003.onrender.com/api/artists/year/dsfdskj/1800/1900)
- [https://comp3512-assignment3-j003.onrender.com/api/artists/year/France/1900/1700](https://comp3512-assignment3-j003.onrender.com/api/artists/year/France/1900/1700)

### Galleries
- [https://comp3512-assignment3-j003.onrender.com/api/galleries](https://comp3512-assignment3-j003.onrender.com/api/galleries)
- [https://comp3512-assignment3-j003.onrender.com/api/galleries/france](https://comp3512-assignment3-j003.onrender.com/api/galleries/france)
- [https://comp3512-assignment3-j003.onrender.com/api/galleries/kcvhvxchbkcj](https://comp3512-assignment3-j003.onrender.com/api/galleries/kcvhvxchbkcj)
