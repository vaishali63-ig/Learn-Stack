const express = require("express");
const router = express.router();

const {
    authenticate
} = require("../middleware/authenticate")

const authController = require("../controllers/auth.controller")
 
router.post("/signup", authController.signup);

router.post("/login", authController.login);

router.post("/logout",authController.logout);

router.get("/check",authenticate,  authController.check)

module.exports = router;
