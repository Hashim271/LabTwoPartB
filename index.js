/*
Muhammad Hashim Ali
CPAN 212 - Modern Web Technologies LAB 2 Part B
2025-09-14
*/

const http = require('http');
const fs = require('fs');

const server = http.createServer((req, res) => {
  console.log(req.url); // Log the URL

  let file = '';
  if (req.url === '/' || req.url === '/index.html') { //homepage
    file = 'index.html';
  } else if (req.url === '/about') { //about me page
    file = 'about.html';
  } else if (req.url === '/contact') { //contact us page
    file = 'contact.html';
  } else {
    file = '404.html'; //else error 404 page
    res.statusCode = 404;
  }

  res.setHeader('Content-Type', 'text/html'); // res.setHeader()
  fs.readFile(file, (err, data) => {
    if (err) {
      res.end('Error loading page');
      return;
    }
    res.end(data);
  });
});

server.listen(3000, () => {
  console.log('Server running on http://localhost:3000'); //To ne able to see on localhost:3000 -> can try by changing url to localhost:3000/about,.. etc
});
