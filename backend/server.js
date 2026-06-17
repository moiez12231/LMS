const express=require ('express');          //import packages
const dotenv=require('dotenv');
const cors=require('cors');  
const mongoose=require('mongoose');//not forget to add this for health check
const authRoutes = require('./src/routes/authRoutes'); //import auth routes
const courseRoutes = require('./src/routes/courseRoutes');//import course routes
const enrollmentRoutes = require('./src/routes/enrollmentRoutes');//import enrollment routes
const assignmentRoutes = require('./src/routes/assignmentRoutes');//import assignment routes
const adminRoutes = require('./src/routes/adminRoutes');//import admin routes


const uploadRoutes = require('./src/routes/uploadRoutes');
const path = require('path');

//socket imports
const http = require('http');
const { initSocket } = require('./src/socket');


//import database connection function
const connectDB=require('./src/config/database');




//load environment variables from env file
dotenv.config();


//create express app
const app=express();

//get port from .env file
const PORT=process.env.PORT || 5000;



//middleware - functions that can run on every request before the route handler

app.use(cors());   //allow frontend to access backend
app.use(express.json()); // automatically parse json data from requests



//now here , connect to database first 
connectDB();


                             //ROutes
//authRoutes
app.use('/api/auth', authRoutes);

//course routes
app.use('/api/courses', courseRoutes);

//enrollment routes
app.use('/api', enrollmentRoutes);

//assignment routes
app.use('/api/assignments', assignmentRoutes);


//ADMIN routes
app.use('/api/admin', adminRoutes);



//upload routes 

app.use('/uploads', express.static(path.join(__dirname, 'uploads')));

// Add upload routes
app.use('/api/upload', uploadRoutes);





//simple test route
//when you visit http://localhost:5000/ in the browser, this runs
app.get('/',(req,res)=>{
    res.json({
    message : "LMS Backend is running",
    status : "success",
    timestamp : new Date().toISOString()
});

});


//health check route useful for testing if the server is up and running
//when you visit http://localhost:5000/health in browser , this runs
app.get('/health',(req,res)=>
{
    res.json({
        status : "ok",
        uptime : process.uptime(),
        timestamp : new Date().toISOString(),
        database : mongoose.connection.readyState === 1 ? "connected" : "disconnected" ,
    });
}
);




// Error handling middleware - MUST be last (MOVED HERE - BEFORE app.listen)
app.use((err, req, res, next) => {
    console.log('ERROR CAUGHT:', err.message);
    console.log('Full error:', err);
    res.status(500).json({ success: false, message: err.message });
});


//now server start kese hoga
// app.listen(PORT,()=>{
//     console.log(`Server is running on port  ${PORT}`);
// })before socket

//after sockets
const server = http.createServer(app);
initSocket(server);

server.listen(PORT, () => {
    console.log(`Server running on port ${PORT}`);
});