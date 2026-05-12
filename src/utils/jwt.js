const jwt = require('jsonwebtoken')

const JWT_SECRET = process.env.JWT_SECRET || 'secret_key_123'
const JWT_REFRESH_SECRET = process.env.JWT_REFRESH_SECRET || 'refresh_secret_123'

const signAccessToken = (payload) =>
  jwt.sign(payload, JWT_SECRET, { expiresIn: '10d' })

const signRefreshToken = (payload) =>
  jwt.sign(payload, JWT_REFRESH_SECRET, { expiresIn: '7d' })

const verifyAccessToken = (token) =>
  jwt.verify(token, JWT_SECRET)

const verifyRefreshToken = (token) =>
  jwt.verify(token, JWT_REFRESH_SECRET)

module.exports = { signAccessToken, signRefreshToken, verifyAccessToken, verifyRefreshToken }
