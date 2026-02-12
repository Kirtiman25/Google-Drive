const express = require('express');
const cookieParser = require('cookie-parser');
const path = require('path');
require('dotenv').config();
const connectDB = require('./config/db');

const app = express();
connectDB();

app.use(express.json());
app.use(express.urlencoded({ extended: true }));
app.use(cookieParser());

app.set('view engine', 'ejs');

app.use('/user', require('./routes/user.routes'));
app.use('/', require('./routes/index.routes'));

app.listen(3000, () => console.log("Server is running at: http://localhost:3000"));