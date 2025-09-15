const mySQl = require('mysql2');
const dotenv = require('dotenv');
dotenv.config();

const db = mySQl.createPool({
    host:process.env.DB_HOST,
    user:process.env.DB_USER,
    password:process.env.DB_PASSWORD,
    database:process.env.DB_NAME
})

db.getConnection((err,connection)=>{
   if (err) {
    console.error("MySQL connection failed:", err.message);
  } else {
    console.log("MySQL connected successfully!");
    connection.release();
  }
})

module.exports = db



