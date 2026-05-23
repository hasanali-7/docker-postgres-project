const express = require('express');
const { Client } = require('pg');
require('dotenv').config();

const app = express();

const client = new Client({
    host: process.env.DB_HOST,
    user: process.env.DB_USER,
    password: process.env.DB_PASSWORD,
    database: process.env.DB_NAME,
    port: process.env.DB_PORT
});

client.connect()
.then(() => console.log("Postgres Connected"))
.catch(err => console.log(err));

app.get('/', (req, res) => {
    res.send("Backend Running with Docker + Postgres");
});

app.listen(5000, () => {
    console.log("Server running on port 5000");
});
