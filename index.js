// const http = require('http');
// const fs = require('fs');

require('dotenv').config();
const express = require('express');
const path = require('path');
const app = express();

app.get('/', (req, res) => {
    res.sendFile(path.join(__dirname, 'index.html'))
});

app.get('/about', (req, res) => {
    res.sendFile(path.join(__dirname, 'about.html'))
})

app.get('/contact-me', (req, res) => {
    res.sendFile(path.join(__dirname, 'contact-me.html'));
});

app.use((req, res) => {
    res.status(404).sendFile(path.join(__dirname, '404.html'));
});

// const server = http.createServer((req, res) => {
//     if (req.url === '/') {
//         fs.readFile('index.html', (err, data) => {
//             res.end(data);
//         });
//     } else if (req.url === '/about') {
//         fs.readFile('about.html', (err, data) => {
//             res.end(data);
//         });
//     } else if (req.url === '/contact-me') {
//         fs.readFile('contact-me.html', (err, data) => {
//             res.end(data);
//         });
//     } else {
//         fs.readFile('404.html', (err, data) => {
//             res.end(data);
//         });
//     }
// });

const PORT = process.env.PORT || 3000;
app.listen(PORT, (error) => {
    if (error) {
        throw error;
    }
    console.log(`My first Express app - listening on port ${PORT}!`);
});


// server.listen(8080);