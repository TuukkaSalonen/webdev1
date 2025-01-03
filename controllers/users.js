const { getCurrentUser } = require('../auth/auth.js');
const responseUtils = require('../utils/responseUtils.js');
const User = require('../models/user.js');
const { acceptsJson, isJson, parseBodyJson } = require('../utils/requestUtils');

/**
 * Send all users as JSON
 *
 * @param {http.ServerResponse} response
 */
const getAllUsers = async (request, response) => {
  // TODO: 10.2 Implement this
  const currentUser = await getCurrentUser(request);
    if (currentUser) {
      if (currentUser.role === 'admin') {
        responseUtils.sendJson(response, await User.find({}));
      } else {
        // Unauthorized access
       responseUtils.forbidden(response);
      }
    } else {
      responseUtils.basicAuthChallenge(response); // Send Basic Auth Challenge
    }
};

/**
 * Delete user and send deleted user as JSON
 *
 * @param {http.ServerResponse} response
 * @param {string} userId
 * @param {Object} currentUser (mongoose document object)
 */
const deleteUser = async(response, userId) => {
  // TODO: 10.2 Implement this
  try {
    const user = await User.findById(userId);
    if (!user) {
      responseUtils.sendJson(response, { message: "Bad request" }, 404);
    }
    if (user._id === userId) {
      responseUtils.sendJson(response, { message: "Bad request" }, 404);
    }
    const deleted = await User.findOneAndDelete({ _id: userId });
    if (deleted) {
      responseUtils.sendJson(response, deleted);
    } else {
      responseUtils.sendJson(response, { message: "User not found" }, 404);
    }
  } catch (error) {
    responseUtils.sendJson(response, { message: "Error deleting user" }, 500);
  }
};

/**
 * Update user and send updated user as JSON
 *
 * @param {http.ServerResponse} response
 * @param {string} userId
 * @param {Object} currentUser (mongoose document object)
 * @param {Object} userData JSON data from request body
 */
const updateUser = async(request, response, userId) => {
  // TODO: 10.2 Implement this
  const body = await parseBodyJson(request); // Parse request body
      
  try {
    const user = await User.findById(userId);
    if (!user) {
      responseUtils.sendJson(response, { message: "Bad request" }, 404);
    }
    if (user._id === userId) {
      responseUtils.sendJson(response, { message: "Bad request" }, 404);
    }
    if (user) {
      user.role = body.role;
      await user.save();
      responseUtils.sendJson(response, user);
    } else {
      responseUtils.sendJson(response, { message: "User not found" }, 404);
    }
  } catch (error) {
    responseUtils.badRequest(response, error);
  }
};

/**
 * Send user data as JSON
 *
 * @param {http.ServerResponse} response
 * @param {string} userId
 * @param {Object} currentUser (mongoose document object)
 */
const viewUser = async (response, userId) => {
  // TODO: 10.2 Implement this
  try {
    const user = await User.findById(userId);
    if (user) {
      responseUtils.sendJson(response, user);
    } else {
      responseUtils.sendJson(response, { message: "User not found" }, 404);
    }
  } catch (error) {
    responseUtils.sendJson(response, { message: "Error getting user" }, 500);
  }
};

/**
 * Register new user and send created user back as JSON
 *
 * @param {http.ServerResponse} response
 * @param {Object} userData JSON data from request body
 */
const registerUser = async(request, response) => {
  // TODO: 10.2 Implement this
  const newUser = await parseBodyJson(request);
  newUser.role = "customer";

  try {
    const user = new User(newUser);
    await user.save();
    responseUtils.createdResource(response, user);
  } catch (error) {
    responseUtils.badRequest(response, "User creation failed");
  }
};

module.exports = { getAllUsers, registerUser, deleteUser, viewUser, updateUser };