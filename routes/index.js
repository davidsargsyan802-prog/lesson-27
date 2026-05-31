var express = require('express');
const { authcontroller } = require('../controller/AuthController');
var router = express.Router();

/* GET home page. */
router.get('/', authcontroller.GetHomePage);

/* GET register page. */
router.get('/register', authcontroller.GetRegPage);

/* GET login page. */
router.get('/login', authcontroller.GetLoginBage);



module.exports = router;
