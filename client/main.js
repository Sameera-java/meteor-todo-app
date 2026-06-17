import { Template } from 'meteor/templating';
import { TasksCollection } from '/imports/api/tasks';
import Sortable from 'sortablejs';
import './main.html';

// Fetch and display tasks from MongoDB
Template.body.helpers({
  tasks() {
    return TasksCollection.find({}, { sort: { order: 1, createdAt: -1 } });
  },
});

// Handle creation of new tasks
Template.body.events({
  'submit .new-task'(event) {
    event.preventDefault();

    const text = event.target.text.value.trim();
    const category = event.target.category.value;

    if (text === '') return;

    const count = TasksCollection.find().count();

    TasksCollection.insert({
      text,
      category,
      checked: false,
      order: count,
      createdAt: new Date(),
    });

    event.target.text.value = '';
  },
});

// Handle task completion and deletion
Template.task.events({
  'click .delete'() {
    TasksCollection.remove(this._id);
  },

  'change input[type=checkbox]'(event) {
    TasksCollection.update(this._id, {
      $set: { checked: event.target.checked },
    });
  },
});

// Enable drag-and-drop task reordering
Template.body.onRendered(function () {
  Meteor.defer(() => {
    const el = document.getElementById('task-list');

    if (!el) return;

    Sortable.create(el, {
      animation: 150,
    });
  });
});