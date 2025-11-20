const request = require('supertest');
const express = require('express');
const adminRoutes = require('../routes/admin');

const app = express();
app.use(express.json());
app.use('/api/admin', adminRoutes);

describe('Admin Routes', () => {
  test('POST /api/admin/add-product should require auth', async () => {
    const response = await request(app)
      .post('/api/admin/add-product')
      .send({ name: 'Test Product', price: 99.99 });
    
    expect(response.status).toBe(401);
  });

  test('POST /api/admin/add-product with auth should work', async () => {
    const response = await request(app)
      .post('/api/admin/add-product')
      .set('Authorization', 'dev-token-123')
      .send({ name: 'Test Product', price: 99.99 });
    
    expect(response.status).toBe(200);
    expect(response.body.success).toBe(true);
  });
});


