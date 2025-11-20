const { validateAdminSession } = require('../utils/session');

const requireAuth = (req, res, next) => {
  const token = req.headers.authorization || req.query.token;
  
  if (!token) {
    return res.status(401).json({ error: 'Authentication required' });
  }

  const admin = validateAdminSession(token);
  if (!admin) {
    return res.status(403).json({ error: 'Invalid or expired session' });
  }

  req.admin = admin;
  next();
};

module.exports = { requireAuth };


