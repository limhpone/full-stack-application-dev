var express = require('express');
var router = express.Router();

/* GET home page. */
router.get('/', function(req, res, next) {
    var projects = [
        {id: 1, name: 'Project A', description: 'Description for Project A'},
        {id: 2, name: 'Project B', description: 'Description for Project B'},
        {id: 3, name: 'Project C', description: 'Description for Project C'}
    ];
    res.render('index', { title: 'Express', projects: projects });
});

module.exports = router;
