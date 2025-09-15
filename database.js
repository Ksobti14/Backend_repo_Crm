const mongoose = require('mongoose');

async function connectDB(uri) {
  try {
    await mongoose.connect(uri, {
      useNewUrlParser: true,
      tls: true,
      tlsAllowInvalidCertificates: true 
    });
    console.log('MongoDB connection is successful');
  } catch (err) {
    console.error('MongoDB connection unsuccessful', err.message || err);
    process.exit(1);
  }
}

module.exports = connectDB;
