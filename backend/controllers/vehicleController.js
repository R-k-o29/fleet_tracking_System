let vehicleModel = require('../models/vehicleModel.model');

let insertVehicle = (req,res)=>{
    let {vid,model,status,mileage,lastOilChange,driver} = req.body;
    let insertObj = new vehicleModel({vid,model,status,mileage,lastOilChange,driver});
    insertObj.save().then(()=>{
        res.send({
            status:200,
            msg:"Inserted vehicle details",
            insertObj
        })
    }).catch((err)=>{
        res.send({
            status:404,
            msg:"Insertion failed",
            err
        })
    })
}

let viewVehicle = async(req,res)=>{
    try{
        let viewRes = await vehicleModel.find();
        res.send({
            status:200,
            msg:"Vehicle details",
            viewRes
        })
    }catch(err){
        res.send({
            status:404,
            msg:"Viewing failed",
            err
        })
    }
}

let deleteVehicle = async(req,res)=>{
    try{
        let id=req.params.id;
        let delRes=await vehicleModel.deleteOne({_id:id});
        res.send({
            status:200,
            msg:"Vehicle details deleted",
            delRes
        })
    }catch(err){
        res.send({
            status:404,
            msg:"Deletion failed",
            err
        })
    }
}

let updateVehicle = async(req,res)=>{
    try{
        let id=req.params.id;
        let {vid,model,status,mileage,lastOilChange,driver} = req.body;
        let updateObj = {vid,model,status,mileage,lastOilChange,driver};
        let updateRes=await vehicleModel.updateOne({_id:id},updateObj);
        res.send({
            status:200,
            msg:"Vehicle details updated",
            updateRes
        })
    }catch(err){
        res.send({
            status:404,
            msg:"Updating details failed",
            err
        })
    }
}

let viewSingleVehicle = async(req,res)=>{
    let id = req.params.id;
    try{
        let viewRes= await vehicleModel.findOne({_id:id});
        res.send({
            status:200,
            msg:"Vehicle details",
            viewRes
        })
    }catch(err){
        res.send({
            status:404,
            msg:"Viewing failed",
            err
        })
    }
}

module.exports = {insertVehicle,viewVehicle,deleteVehicle,updateVehicle,viewSingleVehicle};