const jwt = require('jsonwebtoken');

const isAuth = (req, res, next) => {

    try {
        
  
    // Get token from headers
const authHeader = req.get('Authorization');
    if (!authHeader) {
        return res.status(401).json({ message: 'Not authenticated. No token provided.' });
    }

    const token = authHeader.split(' ')[1];

    if (!token) {
        return res.status(401).json({ message: 'Not authenticated. No token provided.' });
    }
    // Check if token is present
    const decodedToken = jwt.verify(token, 'your_jwt_secret_key');
    if (!decodedToken) {
        return res.status(401).json({ message: 'Not authenticated. Invalid token.' });
    }

    // Token is valid, proceed to next middleware/controller
    req.userId = decodedToken.userId; // you can store user info in req object

    next();
      } catch (error) {
    return res.status(401).json({ message: 'Not authenticated. Invalid token.' });     
    }
}

module.exports = isAuth;

