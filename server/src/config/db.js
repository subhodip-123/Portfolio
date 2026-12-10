const mongoose = require('mongoose');
const path = require('path');
const fs = require('fs');

module.exports = async function connect() {
  let uri = process.env.MONGODB_URI;
  if (!uri) {
    // Dev convenience: embedded MongoDB with data persisted in ./data/db
    const { MongoMemoryServer } = require('mongodb-memory-server');
    const dbPath = path.join(__dirname, '..', '..', 'data', 'db');
    fs.mkdirSync(dbPath, { recursive: true });
    const mongod = await MongoMemoryServer.create({
      instance: { dbPath, storageEngine: 'wiredTiger', port: 27018 },
    });
    uri = mongod.getUri('portfolio');
    console.log('[db] using embedded MongoDB (set MONGODB_URI for a real database)');
  }
  await mongoose.connect(uri);
  console.log('[db] connected');
};
