// next lesson stuff

require('dotenv').config();

console.log('NODE_ENV: ', process.env.NODE_ENV);
console.log('VIDEO_URL', process.env.VIDEO_URL);


// run this in terminal:
// NODE_ENV=prod VIDEO_URL="https://www.youtube.com/watch?v=X2CYWg9-2N0" node index.js
// you can set the values to whatever you want


// use printenv to see your active env variables (it shows ones you didn't make too)