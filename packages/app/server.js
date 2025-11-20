require('dotenv').config();
const express = require('express');
const fileUpload = require('express-fileupload');
const bodyParser = require('body-parser');
const path = require('path');
const exphbs = require('express-handlebars');
const adminRoutes = require('./routes/admin');
const productRoutes = require('./routes/products');

const app = express();
const PORT = process.env.PORT || 5000;

// Configure Handlebars
const hbs = exphbs.create({
  extname: '.hbs',
  defaultLayout: 'main',
  layoutsDir: path.join(__dirname, 'views', 'layouts'),
  partialsDir: path.join(process.cwd(), 'packages', 'app', 'views', 'partials')
});

app.engine('hbs', hbs.engine);
app.set('view engine', 'hbs');
app.set('views', path.join(__dirname, 'views'));

// Static files
app.use(express.static(path.join(__dirname, 'public')));

// Body parser middleware - MUST be before routes
app.use(bodyParser.json());
app.use(bodyParser.urlencoded({ extended: true }));

// File upload middleware - after body parser, before routes
app.use(fileUpload({
  limits: { fileSize: 50 * 1024 * 1024 },
  createParentPath: true
}));

// Routes - registered after all parsing middleware
app.use('/api/admin', adminRoutes);
app.use('/api/products', productRoutes);

// Home route
app.get('/', (req, res) => {
  res.render('home', { title: 'Admin Dashboard' });
});

app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});

