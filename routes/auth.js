const express = require("express");
const router = express.Router();



const mongoose = require("mongoose");
const Admin = require("../model/Admin");
const EmailList = require("../model/email-list");
const JobList = require("../model/job-list");




const fs = require('fs');
const path = require('path')
const multer = require('multer');



const bcrypt = require("bcrypt");
const saltRounds = 10;


const session = require("express-session");
const passport = require("passport");
const LocalStrategy = require("passport-local").Strategy;

router.use(session({
    secret: "TOP_SECRET",
    resave: false,
    saveUninitialized: true
}));

router.use(passport.initialize());
router.use(passport.session());



// MULTER CONFIGURATION
const storage = multer.diskStorage({
    destination: function (req, file, cb) {
        cb(null, 'public/media/uploads/jobs/')
    },
    filename: function (req, file, cb) {
        cb(null, Date.now() + '-' + file.originalname)
    },
})
const upload = multer({ storage })   // dest: 'uploads/';






router.post("/admin-signup", (req, res) => {
    bcrypt.hash(req.body.password, saltRounds, function (err, hash) {
        const newUser = new Admin({
            username: req.body.username,
            password: hash
        });
        newUser.save()
        .then(() => res.redirect("/admin-login"))
        .catch(err => console.error('Error saving user:', err));
    });
});

router.post("/sign-in", passport.authenticate('local', {
    successRedirect: "/admin-dashboard",
    failureRedirect: "/admin-login"
}));


router.get("/logout", (req, res, next) => {
    req.logout((err) => {
        if (err) {
            return next(err);
        }
        res.redirect("/admin-login");
    });
});






router.get("/admin-dashboard", (req, res) => {
    if(req.isAuthenticated()){
        Admin.find({}).then(function (foundAdmin) {
            EmailList.find({}).then(function (foundEmailList) {
                JobList.find({}).then(function (foundJobList) {
                    res.render("dashboard/admin/dashboard", {adminList: foundAdmin, emailList: foundEmailList, JobList: foundJobList });
                });
            });

        });
    }else{
        res.redirect("/admin-login");
    }
});

router.get("/admin-jobs-dashboard", (req, res) => {
       if(req.isAuthenticated()){
        Admin.find({}).then(function (foundAdmin) {
            JobList.find({}).then(function (foundJobList) {
                res.render("dashboard/admin/job", {adminList: foundAdmin, JobList: foundJobList });
            });

        });
        // res.render("dashboard/admin/job");
    }else{
        res.redirect("/admin-login");
    }
});

router.get("/career", (req, res) => {
    JobList.find({}).then(function (foundJobList) {
        res.render("career", { JobList: foundJobList });
    });
});

router.get("/admin-add-job", (req, res) => {
    if(req.isAuthenticated()){
        res.render("dashboard/admin/add-job");
    }else{
        res.redirect("/admin-login");
    }
});
router.post("/admin-add-job",upload.single("jobcover"), (req, res) => {
    console.log(req.body);

    const newJobList = new JobList({
        job_title: req.body.job_title,
        job_description: req.body.job_description,
        job_responsibility: req.body.job_responsibility,
        job_requirements: req.body.job_requirements,
        job_type: req.body.job_type,
        job_industry: req.body.job_industry,
        job_salary: req.body.job_salary,
        job_qualification: req.body.job_qualification,
        job_deadline: req.body.job_deadline,
        job_experience: req.body.job_experience,
        vacancies: req.body.vacancies,
        priority: req.body.priority,
        gender_req: req.body.gender_req,
        job_lang: req.body.job_lang,
        job_country: req.body.job_country,
        job_city: req.body.job_city,
        jobcover: req.file.filename
    });
    newJobList.save()
    .then(() => res.redirect("/admin-add-job"))
    
});

router.get("/admin-blog-dashboard", (req, res) => {
       if(req.isAuthenticated()){
        res.render("dashboard/admin/admin-blog");
    }else{
        res.redirect("/admin-login");
    }
});

router.get("/admin-project-dashboard", (req, res) => {
    if(req.isAuthenticated()){
        res.render("dashboard/admin/admin-project");
    }else{
        res.redirect("/admin-login");
    }
});


router.get("/approve-deposits", (req, res) => {
    if(req.isAuthenticated()){
        res.render("dashboard/admin/approve-deposits");
    }else{
        res.redirect("/admin-login");
    }
});

router.get("/manage-loans", (req, res) => {
    if(req.isAuthenticated()){
        res.render("dashboard/admin/manage-loan");
    }else{
        res.redirect("/admin-login");
    }
});

router.get("/manage-subscribers", (req, res) => {
    if(req.isAuthenticated()){
        Admin.find({}).then(function (foundAdmin) {
            EmailList.find({}).then(function (foundEmailList) {
                res.render("dashboard/admin/manage-subscribers", {adminList: foundAdmin, emailList: foundEmailList });
            });

        });
        // res.render("dashboard/admin/manage-subscribers");
    }else{
        res.redirect("/admin-login");
    }
});

// ROUTING THE DELETE SUBSCRIBERS FROM HERE 
router.get("/delete-subscriber/:id", (req, res) => {
    EmailList.findByIdAndDelete(req.params.id)
    .then(foundEmailList =>{
        res.redirect("/manage-subscribers");
        console.log('user successfully deleted');
        
    })
    .catch(err => console.log(err))
    
});
router.get("/delete-postedJob/:id", (req, res) => {
    JobList.findByIdAndDelete(req.params.id)
    .then(foundJobList =>{
        res.redirect("/admin-jobs-dashboard");
        console.log('Job successfully deleted');
        
    })
    .catch(err => console.log(err))
    
});

router.get("/manage-investors", (req, res) => {
    if(req.isAuthenticated()){
        res.render("dashboard/admin/manage-investors");
    }else{
        res.redirect("/admin-login");
    }
});

router.get("/admin-profile", (req, res) => {
    if(req.isAuthenticated()){
        res.render("dashboard/admin/edit-profile");
    }else{
        res.redirect("/admin-login");
    }
});

router.get("/admin-login", (req, res) => {
    res.render("dashboard/admin/admin-login");
});

router.get("/admin-signup", (req, res) => {
    res.render("dashboard/admin/admin-signup");
});


router.post('/subscribe-list', (req, res) => {
    console.log(req.body);
    const newEmailList = new EmailList({
        subscriber_list: req.body.subscriber_list
    });
    newEmailList.save()
    .then(() => res.redirect("/"))
    
    // if(req.isAuthenticated()){
    //     res.render("dashboard/admin/subscribe-list");
    // }else{
    //     res.redirect("/admin-login");
    // }
});









passport.use(new LocalStrategy(function verify(username, password, done) {
    Admin.findOne({username: username}).then(function (foundUser) {
        if(foundUser){
            bcrypt.compare(password, foundUser.password, function(err, result) {
                if(result){
                    return done(null, foundUser);
                }else{
                    return done(null, false, {message: "Incorrect password"});
                    alert("Incorrect password");
                }
            });
            
        }
    });
}))

passport.serializeUser((user, done) =>{
    done(null, user);
})

passport.deserializeUser((user, done) =>{
    done(null, user);
})


module.exports = router;
