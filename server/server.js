const express = require('express');
const mongoose = require('mongoose');
const app = express();
const cors = require('cors');
require('dotenv').config();
const port = process.env.PORT;

const corsOptions = {
    origin: process.env.CLIENT_URL,
    credentials: true
};

app.use(express.static('public'));
app.use(express.json());
app.use(cors(corsOptions));

app.get('/', (req, res) => res.send('Chat Demo!'));

app.use('/api/auth', require('./routes/authRoute'));

mongoose.connect(process.env.MONGODB_URI)
    .then(() => app.listen(port, () => console.log(`Chat app listening on port ${port}!`)))
    .catch(err => console.log(err));
