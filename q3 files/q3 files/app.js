const express = require('express');
const mysql = require('mysql');
const bodyParser = require('body-parser');
const cors = require('cors');
const app = express();
// Setup Multer

app.use(cors());
app.use(bodyParser.json());

const db = mysql.createConnection({
    host: 'localhost',
    user: 'root',
    password: '',
    database: 'member_db'
});

db.connect((err) => {
    if(err){
        throw err;
    }
    console.log('MySQL connected...');
});

app.post('/insert', (req, res) => {
    let post = {lastName : req.body.lastName, firstName : req.body.firstName,address : req.body.address , email : req.body.email , loanNumber : req.body.loanNumber,lender :req.body.lender,loanAmount : req.body.loanAmount,interestRate : req.body.interestRate,monthlyPayment : req.body.monthlyPayment , monthlyTaxes : req.body.monthlyTaxes};
    let sql = 'INSERT INTO member_profiles SET ?';
    let query = db.query(sql, post, (err, result) => {
        if(err) {
            console.error(err.message);
            console.log(err.message);
            res.send({status: "error", message: err.message});
        }
        else {
            res.send({status: "success", message: "Data inserted"});
        }
    });
});

app.listen('9000', () => {
    console.log('Server started on port 9000');
});
