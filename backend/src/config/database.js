//import packages
const mongoose=require('mongoose');


//ye function database ko backend se connect ke liye banayi hai

const connectDB=async()=>{
    try{
        //mongodb ke conn.string ko .env file se le rahe hai
        const conn=await mongoose.connect(process.env.MONGODB_URI);
        console.log(`MONGO DB database connected !`);
        console.log(`Connected at host : ${conn.connection.host}
             and database : ${conn.connection.name} and 
             at port : ${conn.connection.port}`);


        return conn;

    }
        catch(error){
            console.log(`Connection FAILED: ${error.message}`);  //error display karne ke liye


            //agar connection fail ho jata hai to server band krna prega
        process.exit(1);

    
        }
    };
    module.exports=connectDB;
