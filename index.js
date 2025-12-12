const express = require("express");
const fs = require("fs");
const path = require("path");

const app = express();
app.use(express.urlencoded({ extended: true }));

app.get('/', function (req, res) {
    res.send("hello it is my first express application");
});

app.get('/about', function (req, res) {
    res.send("This is basic express application");
});

app.get('/users/:userId/books/:bookId', function (req, res) {
    res.send(req.params);
});

app.get('/GetStudents', function (req, res) {
    fs.readFile(path.join(__dirname, "student.json"), 'utf8', function (err, data) {
        if (err) {
            return res.status(500).json({
                status: false,
                Status_Code: 500,
                message: "Error reading file"
            });
        }
        const students = JSON.parse(data);
        res.json({
            status: true,
            Status_Code: 200,
            requested_at: new Date().toISOString(),
            requrl: req.url,
            request_method: req.method,
            studentdata: students
        });
    });
});

app.get('/studentinfo', function (req, res) {
    res.sendFile("StudentInfo.html", { root: __dirname });
});

app.post('/submit-data', function (req, res) {
    // safely read qualification whether it's undefined, a string or an array
    let qual = req.body.Qual;
    if (typeof qual === 'undefined') {
        qual = [];
    } else if (!Array.isArray(qual)) {
        qual = [qual];
    }

    const submittedData = {
        firstName: req.body.firstName || "",
        lastName: req.body.lastName || "",
        email: req.body.email || "",
        age: req.body.myAge || "",
        gender: req.body.gender || "",
        qualification: qual
    };

    res.send(submittedData);
});

app.listen(5000, function () {
    console.log("server is running on port 5000");
});
