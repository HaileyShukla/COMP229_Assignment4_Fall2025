const express = require('express');
const router = express.Router();

// HOME — note the submitted flag from query string
router.get('/', (req, res) => {
  res.render('home', { title: 'Home', submitted: req.query.submitted === '1' });
});

// OTHER PAGES
router.get('/about',    (req, res) => res.render('about',    { title: 'About Me' }));
router.get('/projects', (req, res) => res.render('projects', { title: 'Projects' }));
router.get('/services', (req, res) => res.render('services', { title: 'Services' }));
router.get('/contact',  (req, res) => res.render('contact',  { title: 'Contact' }));

// CONTACT POST — redirect adds ?submitted=1 so Home can show the success alert
router.post('/contact', (req, res) => {
  const { firstName, lastName, phone, email, message } = req.body;
  console.log('Contact submission:', { firstName, lastName, phone, email, message });
  res.redirect('/?submitted=1');
});

module.exports = router;
