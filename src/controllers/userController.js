const { registerUser } = require('../services/userService');

async function createUser(req, res) {
  try {
    const user = await registerUser(req.body);
    res.status(201).json(user);
  } catch (error) {
    res.status(400).json({ error: error.message });
  }
}
module.exports = { createUser };