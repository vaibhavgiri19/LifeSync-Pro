const jwt = require('jsonwebtoken');

module.exports = (req, res, next) => {
  const token = req.header('x-auth-token') || req.headers.authorization;
  if (!token) return res.status(401).json({ msg: 'No token, authorization denied' });
  try {
    const t = token.startsWith('Bearer ') ? token.split(' ')[1] : token;
    const decoded = jwt.verify(t, process.env.JWT_SECRET);
    req.user = decoded.user;
    next();
  } catch (err) {
    res.status(401).json({ msg: 'Token is not valid' });
  }
};
