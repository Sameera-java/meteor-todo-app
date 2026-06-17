import { Meteor } from 'meteor/meteor';
import { TasksCollection } from '/imports/api/tasks';

Meteor.startup(async () => {
  if (await TasksCollection.find().countAsync() === 0) {
    await TasksCollection.insertAsync({
      text: 'First task',
      category: 'Work',
      checked: false,
      order: 0,
      createdAt: new Date(),
    });
  }
});