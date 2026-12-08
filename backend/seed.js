require('dotenv').config();
const mongoose = require('mongoose');
const Hub = require('./models/Hub');

const hubs = [
  { name: 'Anand Central Hub', city: 'Anand', pincode: '388001', isOperational: true },
  { name: 'Ahmedabad West Hub', city: 'Ahmedabad', pincode: '380015', isOperational: true },
  { name: 'Surat Ring Road Hub', city: 'Surat', pincode: '395002', isOperational: false },
];

async function seedHubs() {
  try {
    await mongoose.connect(process.env.MONGO_URI);
    await Hub.deleteMany({});
    const inserted = await Hub.insertMany(hubs);
    console.log(`Seeded ${inserted.length} hubs successfully.`);
  } catch (err) {
    console.error('Error seeding hubs:', err.message);
    process.exitCode = 1;
  } finally {
    await mongoose.disconnect();
  }
}

seedHubs();
