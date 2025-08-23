require('dotenv').config();

if (process.env.NODE_ENV === 'prod') {
    console.log('production mode!');
}
