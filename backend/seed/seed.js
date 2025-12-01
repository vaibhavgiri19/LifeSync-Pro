require('dotenv').config();
const mongoose = require('mongoose');
const bcrypt = require('bcrypt');
const User = require('../src/models/User');
const Note = require('../src/models/Note');
const Task = require('../src/models/Task');
const Habit = require('../src/models/Habit');

async function main(){
  if (!process.env.MONGO_URI) { console.error('Set MONGO_URI'); process.exit(1); }
  await mongoose.connect(process.env.MONGO_URI);
  console.log('connected');

  await User.deleteMany({});
  await Note.deleteMany({});
  await Task.deleteMany({});
  await Habit.deleteMany({});

  const passwordHash = await bcrypt.hash('password123', 10);
  const user = new User({ name: 'Demo User', email: 'demo@local', passwordHash });
  await user.save();

  await Note.create({ userId: user._id, title: 'Welcome', content: 'This is a sample note. Use AI to summarize it.' });
  await Task.create({ userId: user._id, title: 'Finish portfolio', priority: 'high' });
  await Habit.create({ userId: user._id, habitName: 'Read 20 pages' });

  console.log('seed complete. Demo user email=demo@local password=password123');
  process.exit(0);
}

main().catch(e=>{ console.error(e); process.exit(1); });
