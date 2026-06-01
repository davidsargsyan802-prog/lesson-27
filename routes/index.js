var express = require('express');
const { authcontroller } = require('../controller/AuthController');
var router = express.Router();
const upload = require('../middlewares/AvatarConfig');
const ConvertToWebP = require('../middlewares/ConvertToWebP');

/* GET home page. */
router.get('/', authcontroller.GetHomePage);

/* GET register page. */
router.get('/register', authcontroller.GetRegPage);
/* POST register info. */
router.post('/register', upload, ConvertToWebP, authcontroller.PostRegInfo);

/* GET login page. */
router.get('/login', authcontroller.GetLoginBage);
/* POST login info. */
router.post('/login', authcontroller.PostLoginInfo);

/* POST logout info. */
router.post('/logout', authcontroller.PostLogoutInfo);

module.exports = router;
