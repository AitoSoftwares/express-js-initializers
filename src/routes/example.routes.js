// example.routes.js
const router = require('express').Router();
const ExampleController = require('../controllers/example.controller');

router.route('/test')
    .get((req, res) => ExampleController.test(req, res));

module.exports = router;