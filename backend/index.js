let express = require('express');
let cors = require('cors');
let mongoose = require('mongoose');
const vehicleRouter = require('./router/vehicleRouter');
require('dotenv').config();

let app=express();
app.use(cors());
app.use(express.json());

mongoose.connect(process.env.DBURL).then(()=>{
    console.log("Connected to database");
    app.listen(process.env.PORT,()=>{
        console.log("Server is running");
    })
}).catch((err)=>{
    console.log("Error connecting to database",err);
})

app.use('/api/vehicle',vehicleRouter);
//http://localhost:3004/api/vehicle/insert