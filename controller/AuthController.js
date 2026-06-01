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

    async PostRegInfo(req, res) {
        try {
            const newUser = await req.app.locals.services.auth.PostRegInfo(req.body, req.file);
            res.redirect('/');
        } catch (error) {
            res.status(400).json({ error : error.message });
        }
    }

    async PostLoginInfo(req, res) {
        try {
            const user = await req.app.locals.services.auth.PostLoginInfo(req.body);
            res.redirect('/');
        } catch (error) {
            res.status(400).json({ error : error.message });
        }
    }

    async PostLogoutInfo(req, res) {
        try {
            const user = await req.app.locals.services.auth.PostLogoutInfo();
            res.redirect('/register');
        } catch (error) {
            res.status(400).json({ error : error.message });
        }
    }
}

module.exports.authcontroller = new AuthController();