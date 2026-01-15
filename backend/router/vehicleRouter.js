let express = require('express');
const { insertVehicle, viewVehicle, deleteVehicle, updateVehicle, viewSingleVehicle } = require('../controllers/vehicleController');
let vehicleRouter = express.Router();

vehicleRouter.post('/insert',insertVehicle);
vehicleRouter.get('/view',viewVehicle);
vehicleRouter.delete('/delete/:id',deleteVehicle);
vehicleRouter.put('/update/:id',updateVehicle);
vehicleRouter.get('/view/:id',viewSingleVehicle);

module.exports=vehicleRouter;