require("dotenv").config();
const db = require('./db');

async function testConnection() {
  try {
    const [rows] = await db.query('SELECT NOW() AS now');
    console.log('DB Connected! Time is:', rows[0].now);
  } catch (err) {
    console.error('DB Connection failed:', err.message);
  }
}

testConnection();
