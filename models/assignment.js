const mongoose = require('mongoose');

// DEfines the Schema for the assingment object
const assignmentSchema = new mongoose.Schema({
    title: {
        type: String,
        required: true
    },
    course: {
        type: String,
        required: true
    },
    dueDate: {
        type: String,
        required: true
    },
    status: {
        type: String,
        default: 'Incomplete' // e.g., Complete, or Incomplete
    }
});

module.exports = mongoose.model('Assignment', assignmentSchema);