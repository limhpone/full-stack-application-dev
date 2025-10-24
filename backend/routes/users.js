var express = require('express');
var router = express.Router();

/* GET users listing. */
router.get('/', function(req, res, next) {
  var users = [
    {id: '1', name: 'yolanda', password: 'password123'}, 
    {id: '2', name: 'alice', password: 'qwerty'}
  ];
    
  res.json(users);
});


router.post('/login', function (req, res, next) {
  //db query to check user credentials
  var users = [
    {id: '1', name: 'yolanda', password: 'password123'}, 
    {id: '2', name: 'alice', password: 'qwerty'}
  ];

  const {name, password} = req.body;

  for (let user of users){
    if (user.name === name && user.password === password){
      return res.status(200).json({message: 'Login successful', userId: user.id});
    }
  }
  
  res.status(401).json({message: 'Invalid credentials'});
});

module.exports = router;
