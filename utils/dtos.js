// utils/dtos.js

/**
 * Transforms a raw Mongoose user document into a public-facing DTO.
 * @param {object} user - The Mongoose user document.
 * @returns {object} The user DTO.
 */
const userToDTO = (user) => {
  return {
    id: user._id,           // Mapping MongoDB's _id to a clean 'id'
    username: user.username,
    email: user.email,
    role: user.role
    // Notice that 'password' and '__v' are deliberately left out!
  };
};

module.exports = { userToDTO };