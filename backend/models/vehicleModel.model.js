let mongoose = require('mongoose');
let Schema = mongoose.Schema;

let vehicleSchema = new Schema({
    vid:{
        type:String,
        required:true,
        unique:true
    },
    model:{
        type:String,
        required:true
    },
    status:{
        type:String,
        required:true
    },
    mileage:{
        type:Number,
        required:true
    },
    lastOilChange:{
        type:Date,
        required:true
    },
    driver:{
        type:String,
        required:true
    }
})

let vehicleModel = mongoose.model('vehicleData',vehicleSchema);
module.exports=vehicleModel;