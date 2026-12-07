const { Pool } = require("pg");

const pool = new Pool({
  user: "postgres",
  password: "postgres123",
  host: "localhost",
  port: 5432,
  database: "attendance_database",
});

pool.connect(() => {
  console.log("database connected");
});
module.exports = pool;
