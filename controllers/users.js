const User = require("../models/user.js");

module.exports.renderSignupForm = (req, res) => {
    res.render("users/signup.ejs");
};

// The 'next' parameter is added here to handle potential errors from req.login
module.exports.signup = async (req, res, next) => { 
    try {
        let { username, email, password } = req.body;
        let newUser = new User({ email, username });
        const registerUser = await User.register(newUser, password);
        console.log(registerUser);
        
        // req.login is used to automatically log in the newly registered user
        req.login(registerUser, (err) => {
            if (err) {
                // If login fails, pass the error to the next middleware
                return next(err);
            }
            req.flash("success", "Welcome To Airbnb Clone!");
            res.redirect("/listings");
        });
    } catch (e) {
        // This block catches errors from User.register (e.g., duplicate username)
        req.flash("error", e.message);
        res.redirect("/signup");
    }
};

module.exports.renderLoginForm = (req, res) => {
    res.render("users/login.ejs");
};

// The login function is updated to correctly use the saved redirectUrl
module.exports.login = (req, res) => {
    req.flash("success", "Welcome Back to Airbnb Clone!");
    // Use the saved redirectUrl after login, or default to /listings
    const redirectUrl = res.locals.redirectUrl || "/listings";
    res.redirect(redirectUrl);
};

module.exports.logout = (req, res, next) => {
    req.logout((err) => {
        if (err) {
            return next(err);
        }
        req.flash("success", "You are logged out.");
        res.redirect("/listings");
    });
};