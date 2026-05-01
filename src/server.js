import app from 'app.js';
import connectDB from './config/database.js';
import dotenv from 'dotenv';

dotenv.config({path: './.env'});

const startServer = async() =>{
    try {
        await connectDB();
        app.on('error', (error)=>{
            console.log('launch error!!', error);
            throw error;
        });
        app.listen(process.env.PORT, ()=>{console.log(`listening on localhost:${process.env.port}`)});

    } catch (error) {
        console.log(error);
        process.exit(1);
    }
}
