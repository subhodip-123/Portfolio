require('dotenv').config();
const mongoose = require('mongoose');
const connect = require('./config/db');
(async () => { await connect(); await require('./seed')({ reset: true }); await mongoose.disconnect(); process.exit(0); })();
