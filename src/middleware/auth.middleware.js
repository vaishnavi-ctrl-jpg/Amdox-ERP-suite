
const {verifyAccessToken} = require('../utils/jwt')

console.log("verifyAccessToken type:", typeof verifyAccessToken);  
const {UnauthorisedError} = require('../utils/errors')

const authMiddleware = (req, res, next) => {
    try {
        const token = req.headers.authorization?.split(' ')[1]

        if (!token) {
            throw new UnauthorisedError('No token provided')
        }

        const decoded = verifyAccessToken(token)
        req.user = decoded

        next()
    } catch (err) {
        next(new UnauthorisedError('Invalid or expired token'))
    }
}

module.exports = authMiddleware