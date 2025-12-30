const express = require("express");
const router = express.Router();




router.get("/", (req, res) => {
    res.render("index");
});

router.get("/about", (req, res) => {
    res.render("about");
});

router.get("/project", (req, res) => {
    res.render("project");
});



router.get("/contact", (req, res) => {
    res.render("contact");
});

router.get("/join-smeninterntional", (req, res) => {
    res.render("signup");
});

router.get("/job-application", (req, res) => {
    res.render("apply");
});

router.get("/job-details", (req, res) => {
    res.render("single-job");
});





module.exports = router;