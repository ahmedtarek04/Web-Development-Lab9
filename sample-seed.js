require('dotenv').config();
const mongoose = require('mongoose');
const Course = require('./models/Course');

const MONGO_URI = process.env.MONGO_URI || 'mongodb://localhost:27017/course_api';

async function run() {
  await mongoose.connect(MONGO_URI);
  await Course.deleteMany({});

  const data = [
    { title: 'Node Basics', description: 'Intro to Node', instructor: 'Ahmed', price: 49.99, category: 'Web Development' },
    { title: 'Design Principles', description: 'UI/UX Essentials', instructor: 'Sara', price: 39.0, category: 'Design' },
    { title: 'Digital Marketing 101', description: 'Fundamentals', instructor: 'Omar', price: 29.99, category: 'Marketing' }
  ];

  await Course.insertMany(data);
  console.log('Seeded', data.length, 'courses');
  await mongoose.disconnect();
}

run().catch((e) => { console.error(e); process.exit(1); });
