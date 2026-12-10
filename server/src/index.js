require('dotenv').config();
const connect = require('./config/db');
const app = require('./app');
const { User, Profile } = require('./models');

if (!process.env.JWT_SECRET || process.env.JWT_SECRET.length < 16) {
  console.error('JWT_SECRET must be set (16+ chars). See .env.example');
  process.exit(1);
}

(async () => {
  await connect();
  if (!(await User.exists({}))) {
    await User.create({ name: 'Admin', email: process.env.ADMIN_EMAIL || 'admin@portfolio.local', password: process.env.ADMIN_PASSWORD || 'Admin@12345' });
    console.log('[auth] created initial admin user – change the password after first login');
  }
  if (!(await Profile.exists({}))) {
    console.log('[seed] empty database – seeding demo content');
    await require('./seed')();
  }
  const port = process.env.PORT || 4000;
  app.listen(port, () => console.log(`[server] http://localhost:${port}`));
})().catch((e) => { console.error(e); process.exit(1); });
