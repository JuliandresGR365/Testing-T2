const userRepository = require('../repositories/userRepository');
const emailService = require('../utils/emailService');

async function registerUser(userData) {

  if (!userData.email) {
    throw new Error("Email requerido");
  }

  const user = await userRepository.save(userData);

  await emailService.sendWelcomeEmail(user.email);

  return user;
}

module.exports = { registerUser };