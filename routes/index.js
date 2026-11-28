
/* GET home page. */
let express = require('express');
let router = express.Router();
let mongoose = require('mongoose');

let Assignment = require('../models/assignment');

/* Route for home */
router.get("/", async(req,res,next)=>{
    res.render("index", {
        title:"Home"
    })
})

/* Create Operation - Render Form*/
router.get('/add', async(req,res,next)=>{
    try{
        res.render('assignment/add',{
            title:'Add Assignment'
        });
    }
    catch(err){
        console.error(err);
        res.render('assignment/add',{
            error:'Error on Server'
        })
    }
})
/* Create Operation - Actually Creating the object*/
router.post('/add', async (req, res, next) => {
    try {
        let newAssignment = new Assignment({
            title: req.body.title,
            course: req.body.course,
            dueDate: req.body.dueDate,
            status: "Incomplete"
        });

        await Assignment.create(newAssignment);
        res.redirect('/list');
    } catch (err) {
        console.error(err);
        res.render('assignment/add', {
            title: 'ERRROR: Add Assignment',
            error: 'Error on Server'
        });
    }
});


/* Read Operation */
router.get('/list',async(req,res,next) => {
    try{

        const assignments = await Assignment.find({});
        res.render('assignment/list', {
            title: 'Assignments',
            assignments: assignments
        });
    }
    catch(err){
        console.log(err);
        res.render('assignment/list',{
            error:'Error on Server'
        })
    }
})

/* Update Opertation */
router.get('/edit/completed/:id', async (req, res, next) => {
  //this updates the status of an assingment though a toggle, allowing this operation to be used as a "mark as complete" and "mark as incomplete"
  try {
        const assignment = await Assignment.findById(req.params.id);

        if (assignment) {
            assignment.status = assignment.status === 'Completed' ? 'Incomplete' : 'Completed';
            await assignment.save();
        }

        res.redirect('/list');
    } catch (err) {
    console.error(err);
    res.redirect('/list');
    }
});
/* Delete Operation */
router.get('/delete/:id', async (req, res, next) => {
    try {
        await Assignment.findByIdAndDelete(req.params.id);
        res.redirect('/list');
    } catch (err) {
        console.error(err);
        res.render('index', {
            title: 'Error',
            assignments: [],
            error: 'Error deleting assignment'
        });
    }
});

module.exports = router;
