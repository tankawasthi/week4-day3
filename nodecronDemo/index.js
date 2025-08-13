const express = require('express');
const bodyParser = require('body-parser');
const cors = require('cors');
const cron = require('node-cron');
const moment = require('moment');
const nodemailer = require('nodemailer');

require('dotenv').config();

const app = express();

app.use(cors());
app.use(bodyParser.json());

console.log("USER:", process.env.EMAIL_USER );
console.log("PASS:", process.env.EMAIL_PASS);


const transporter = nodemailer.createTransport({
    service: 'gmail',
    auth: {
        user: process.env.EMAIL_USER,
        pass: process.env.EMAIL_PASS
    }
});

cron.schedule('0 * * * *', () => {
    console.log(`[${moment().format('YYYY-MM-DD HH:mm:ss')}] Sending daily email...`);
    const mailOptions = {
        from: process.env.EMAIL_USER,
        to: "tankawasthi4u@gmail.com,santoshupy123@gmail.com",
        subject: 'Daily Reminder',
        text: `This is your daily reminder email! Sent at ${moment().format('YYYY-MM-DD HH:mm:ss')}`
    };
    transporter.sendMail(mailOptions, (error, info) => {
        if (error) {
            return console.log(`Error sending email: ${error}`);
        }
        console.log(`Email sent: ${info.response}`);
    });
});

app.get('/', (req, res) => {
    res.send('Welcome to cron Email API');
});

app.listen(8048, ()=> {
    console.log('Server is running on port http://localhost:8048');
});
