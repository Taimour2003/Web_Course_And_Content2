var express = require("express");

var app = express();
var mysql = require("mysql");
var bodyParser = require("body-parser");
app.use(bodyParser.urlencoded({ extended: true }));
app.use(bodyParser.json());
app.set("view engine", "ejs");

var conn = mysql.createConnection({
  host: "localhost",
  user: "root",
  password: "",
  database: "mydatabase",
});

conn.connect(function (err) {
  if (err) throw err;
  console.log("Connection Sucessful");
});

app.get("/", function (req, res) {
  res.render("insert");
});
app.post("/insert", function (req, res) {
  var firstname = req.body.firstname;
  var lastname = req.body.lastname;
  var password = req.body.password;
  var confirmPassword = req.body.confirmPassword;
  var email = req.body.email;
  var phone = req.body.phone;
  var answer = req.body.answer;
  var gender = req.body.gender;

  if (password !== confirmPassword) {
    res.status(400).send('Passwords do not match');
    return;
  }

  var sql = `INSERT INTO student (firstname, lastname, password, email, phone, answer, gender) VALUES (?, ?, ?, ?, ?, ?, ?)`;
  conn.query(sql, [firstname, lastname, password, email, phone, answer, gender], function (err, results) {
    if (err) throw err;

    res.send("<h1>Data Inserted.</h1>");
  });
});


app.get("/getdata/:id", function (req, res) {
  var id = req.params.id;
  if (!id) {
    res.status(400).send('Invalid request: missing ID parameter');
    return;
  }
  var sql = 'SELECT * FROM student WHERE id = ?';
  conn.query(sql, [id], function (err, results) {
    if (err) throw err;
    if (results.length > 0) {
      var firstname = results[0].firstname;
      var lastname = results[0].lastname;
      var password = results[0].password;
      var confirmPassword = results[0].confirmPassword;
      var email = results[0].email;
      var phone = results[0].phone;
      var answer = results[0].answer;
      var gender = results[0].gender;

      res.json({
        firstname: firstname,
        lastname: lastname,
        password: password,
        confirmPassword: confirmPassword,
        email: email,
        phone: phone,
        answer: answer,
        gender: gender
      });
    } else {
      res.status(404).send('No student found with the given ID');
    }
  });
});
app.post("/updateData", function (req, res) {
  var id = req.body.id;
  var firstname = req.body.firstname;
  var lastname = req.body.lastname;
  var password = req.body.password;
  var email = req.body.email;
  var phone = req.body.phone;
  var answer = req.body.answer;
  var gender = req.body.gender;

  var sql = 'UPDATE student SET firstname = ?, lastname = ?, password = ?, email = ?, phone = ?, answer = ?, gender = ? WHERE id = ?';
  conn.query(sql, [firstname, lastname, password, email, phone, answer, gender, id], function (err, results) {
    if (err) throw err;

    res.send("<h1>Data updated successfully.</h1>");
  });
});



var server = app.listen(4000, function () {
  console.log("App running on port 4000");
});