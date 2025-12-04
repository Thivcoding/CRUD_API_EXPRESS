import mysql from "mysql2/promise";

export const db = await mysql.createConnection({
  host: "localhost",
  user: "root",
  password: "",
  database: "express_mvc"
});

db.connect((err) => {
  if (err) throw err;
  console.log("MySQL connected...");
});
