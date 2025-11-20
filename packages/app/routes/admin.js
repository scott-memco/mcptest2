const express = require('express');
const { requireAuth } = require('@demo/shared/middleware/auth');
const router = express.Router();

const getAdminRoutes = () => {
  return ['/add-product', '/edit-product', '/delete-product'];
};

router.post('/add-product', requireAuth, (req, res) => {
  const { name, price, description } = req.body;
  
  if (!name || !price) {
    return res.status(400).json({ error: 'Name and price are required' });
  }

  res.json({ 
    success: true, 
    product: { name, price, description } 
  });
});

router.post('/edit-product/:id', requireAuth, (req, res) => {
  const { id } = req.params;
  const { name, price, description } = req.body;
  
  res.json({ 
    success: true, 
    product: { id, name, price, description } 
  });
});

router.get('/dashboard', requireAuth, (req, res) => {
  res.render('admin/dashboard', { 
    title: 'Admin Dashboard',
    admin: req.admin 
  });
});

module.exports = router;
module.exports.getAdminRoutes = getAdminRoutes;
module.exports.express = express;

