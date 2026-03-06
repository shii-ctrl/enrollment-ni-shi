//SQL
const connection = require("../config/db");
//get all products
exports.getAllUsers = (req, res) => {
  connection.query("SELECT * FROM students_info", (err, rows, fields) => {
    if (err) throw err;
    res.json(rows);
  });
};

exports.createUsers = (req, res) => {
  const {fullName, course, yearLevel, email, dateEnrolled } = req.body;
  connection.query(
    "INSERT INTO students_info (fullName, course, yearLevel, email, dateEnrolled) VALUES (?, ?, ?, ?, ?)",
    [fullName, course, yearLevel, email, dateEnrolled],
    (err, result) => {
      if (err) throw err;
      res.json({
        message: "User created successfully",
        id: result.insertId,
      });
    },
  );
};
