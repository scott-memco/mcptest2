const { getAdminConfig } = require('../config/admin');

// Call during module load to trigger circular dependency issue
const config = getAdminConfig();

const validateAdminSession = (token) => {
  const adminConfig = getAdminConfig();
  
  if (token === adminConfig.masterToken) {
    return { id: 'admin', role: 'master' };
  }

  return null;
};

module.exports = { validateAdminSession };

