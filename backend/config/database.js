const mysql = require('mysql2/promise');

// Database configuration
const dbConfig = {
  host: process.env.DB_HOST || 'localhost',
  port: process.env.DB_PORT || 3306,
  user: process.env.DB_USER || 'todoapp_user',
  password: process.env.DB_PASSWORD || 'todoapp_pass',
  database: process.env.DB_NAME || 'todoapp',
  waitForConnections: true,
  connectionLimit: 10,
  queueLimit: 0,
  timezone: '+07:00', // Thailand timezone
  charset: 'utf8mb4'
};

// Create connection pool
let pool = null;

const createConnection = () => {
  if (!pool) {
    pool = mysql.createPool(dbConfig);
    console.log('✅ Database connection pool created');
  }
  return pool;
};

const getConnection = () => {
  if (!pool) {
    createConnection();
  }
  return pool;
};

const testConnection = async () => {
  try {
    const connection = await getConnection().getConnection();
    console.log('✅ Database connection test successful');
    connection.release();
    return true;
  } catch (error) {
    console.error('❌ Database connection test failed:', error.message);
    return false;
  }
};

const closeConnection = async () => {
  if (pool) {
    await pool.end();
    pool = null;
    console.log('✅ Database connection pool closed');
  }
};

module.exports = {
  createConnection,
  getConnection,
  testConnection,
  closeConnection
};
