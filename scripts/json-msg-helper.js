/* Helper module to write error message in JSON format for brevity when creating all three APIs */
const jsonMessage = (msg) => {
    return {ERROR: msg};
};

module.exports = {
    jsonMessage
};