const adminRoutesModule = require('../../app/routes/admin');

const getAdminConfig = () => {
  // Circular dependency: admin.js -> auth.js -> session.js -> admin.js (config) -> admin.js (routes)
  // When this executes, admin.js is still initializing, so express isn't attached to exports yet
  const routes = adminRoutesModule.getAdminRoutes();
  
  // This will fail: adminRoutesModule.express is undefined during circular dependency load
  const express = adminRoutesModule.express;
  const testRouter = express.Router();
  
  return {
    masterToken: process.env.ADMIN_TOKEN || 'dev-token-123',
    allowedRoutes: routes || []
  };
};

module.exports = { getAdminConfig };

