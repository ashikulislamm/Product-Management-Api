import dotenv from 'dotenv';
dotenv.config({quiet: true});

const config = {
  port: process.env.PORT || 3000,
  dbUrl: process.env.MONGO_URI,
};

export default config;
