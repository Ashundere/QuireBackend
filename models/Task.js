const { Schema, model } = require('mongoose');

const taskSchema = new Schema({
  title: {
    type: String,
    required: true,
    trim: true
  },
  description: {
    type: String
  },
  dueDate:{
    type: Date,
    required: true
  },
    priority: {
    type: String,
    required: true,
    enum: ['Low', 'Medium', 'High'], 
    default: 'Low'
  },
  status: {
    type: String,
    required: true,
    enum: ['To Do', 'In Progress', 'Completed'], 
    default: 'To Do'
  },
  project: {
    type: Schema.Types.ObjectId,
    ref: 'Project', 
    required: true
  },
    user: { type: Schema.Types.ObjectId, ref: 'User', required: true }
}, { timestamps: true });

const Task = model('Task', taskSchema);
 
module.exports = Task;