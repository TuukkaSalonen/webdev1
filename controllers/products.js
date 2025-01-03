const { getCurrentUser } = require('../auth/auth.js');
const responseUtils = require('../utils/responseUtils.js');

// read products at startup
const data = {
  products: require('../products.json').map(product => ({...product })),
};
/**
 * Send all products as JSON
 *
 * @param {http.ServerResponse} response
 */
const getAllProducts = async (request, response) => {
  // TODO: 10.2 Implement this
  const currentUser = await getCurrentUser(request);

    if (currentUser) {
      if (currentUser.role === 'admin' || currentUser.role === 'customer') {
         responseUtils.sendJson(response, data.products);
      } else {
         responseUtils.forbidden(response);
      }
    } else {
      responseUtils.basicAuthChallenge(response);
    }
};

module.exports = { getAllProducts };