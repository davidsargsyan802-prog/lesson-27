class AuthController {
    async GetHomePage(req, res) {
      try {
        const user = await req.app.locals.services.auth.GetHomePage()
        
        if (!user || user.length === 0 || user.isActive === false) {
            return res.redirect('/register');
        }
        res.render('index', { user });
      } catch (error) {
        res.status(400).json({ error : error.message });
      }
    }

    async GetRegPage(req, res) {
        try {
            res.render('register');
        } catch (error) {
            res.status(400).json({ error : error.message });
        }
    }

    async GetLoginBage(req, res) {
        try {
            res.render('login');
        } catch (error) {
            res.status(400).json({ error : error.message })
        }
    }
}

module.exports.authcontroller = new AuthController();