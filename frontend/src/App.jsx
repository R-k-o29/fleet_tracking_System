import { useState,useEffect } from 'react'
import './App.css'
import axios from 'axios';
import {toast,ToastContainer} from 'react-toastify'

function App() {
  const[vehicleList,setvehicleList]=useState([]);

  const[vehicleData,setvehicleData]=useState({
    vid:"",
    model:"",
    status:"",
    mileage:"",
    lastOilChange:"",
    driver:"",
    _id:""
  })

  let insertVehicleData  = (e)=>{
    e.preventDefault();
    if(vehicleData._id){
      axios.put(`http://localhost:3004/api/vehicle/update/${vehicleData._id}`,vehicleData).then(()=>{
        toast.success("Vehicle details Updated");
        getAllVehicles();
        setvehicleData({
          vid:"",
          model:"",
          status:"",
          mileage:"",
          lastOilChange:"",
          driver:"",
          _id:""
        })
      }).catch((err)=>{
        toast.warn("Error updating the data");
        setvehicleData({
          vid:"",
          model:"",
          status:"",
          mileage:"",
          lastOilChange:"",
          driver:"",
          _id:""
        })
      })

    }else{
      axios.post(`http://localhost:3004/api/vehicle/insert`,vehicleData).then((res)=>{
      if(res.data.status===200){
        toast.success("Inserted vehicle details");
        getAllVehicles();
        setvehicleData({
          vid:"",
          model:"",
          status:"",
          mileage:"",
          lastOilChange:"",
          driver:"",
          _id:""
        })
      }else{
        toast.warn("Error inserting the data");
        setvehicleData({
          vid:"",
          model:"",
          status:"",
          mileage:"",
          lastOilChange:"",
          driver:"",
          _id:""
        })
      }
    }).catch(()=>{
      toast.warn("Error inserting the data");
      setvehicleData({
        vid:"",
        model:"",
        status:"",
        mileage:"",
        lastOilChange:"",
        driver:"",
        _id:""
      })
    })
    }

  }

  let getData = (e)=>{
    let {name,value}=e.target;
    setvehicleData({
      ...vehicleData,
      [name]:value
    })
  }

  let getAllVehicles = ()=>{
    axios.get(`http://localhost:3004/api/vehicle/view`).then((res)=>{
      return res.data;
    }).then((data)=>{
      if(data.status==200){
        setvehicleList(data.viewRes);
      }else{
        toast.warn("Error fetching vehicles");
      }
    })
  }

  useEffect(()=>{
    getAllVehicles();
  },[]);

  let getVehicleDetails=(id)=>{
    axios.get(`http://localhost:3004/api/vehicle/view/${id}`).then((res)=>{
      return res.data
    }).then((data)=>{
      if(data.status===200){
        setvehicleData(data.viewRes);
      }
    }).catch((err)=>{
      toast.warn("Error editing");
    })
  }

  let deleteVehicle=(id)=>{
    axios.delete(`http://localhost:3004/api/vehicle/delete/${id}`).then(()=>{
      toast.success("Succesfully deleted data");
      getAllVehicles();
    }).catch(()=>{
      toast.warn("Error while deleting")
    })
  }


  return (
    <>
      <h1 className='text-center m-2 shadow bg-light p-2'>FLEET TRACKING SYSTEM</h1>  
      <div className='d-flex gap-2'>
        <div className='col-md-4 p-2 bg-light shadow rounded'>
          <form onSubmit={insertVehicleData}>
            <h3 className='text-center m-2'>Enter Vehicle Details</h3>
            <label className='form-label'>Enter Vehicle Identification Number:</label>
            <input 
            type="text" 
            name="vid"
            value={vehicleData.vid}
            onChange={getData} 
            className='form-control' />
            <label className='form-label'>Enter Vehicle Model:</label>
            <input 
            type="text" 
            name="model"
            value={vehicleData.model}
            onChange={getData} 
            className='form-control' />
            <label className='form-label'>Status :</label>
            <select 
            name="status" 
            value={vehicleData.status}
            onChange={getData}   
            className='form-control'>
              <option>Select vehicle status</option>
              <option >Available</option>
              <option >In Transit</option>
              <option >Maintenance</option>
            </select>
            <label className='form-label'>Mileage:</label>
            <input 
            type="number" 
            name="mileage"
            value={vehicleData.mileage}
            onChange={getData} 
            className='form-control' />
            <label className='form-label'>Last Oil Change Date:</label>
            <input 
            type="date" 
            name="lastOilChange"
            value={vehicleData.lastOilChange}
            onChange={getData} 
            className='form-control' />
            <label className='form-label'>Driver Assigned:</label>
            <input 
            type="text" 
            name="driver"
            value={vehicleData.driver}
            onChange={getData}  
            className='form-control' />
            <button type="submit" className='form-control mt-2 btn btn-success'>{(vehicleData._id)?"Update Vehicle details":"Add Vehicle Details"}</button>       
          </form>
        </div>
        <div className='col-md-8 p-2 bg-light shadow rounded'>
          <h3 className='text-center m-2'>Vehicle Records</h3>
          <table className='table table-bordered table-striped'>
            <thead>
              <tr>
                <th>SR.No</th>
                <th>Indentification No.</th>
                <th>Model</th>
                <th>Status</th>
                <th>Mileage</th>
                <th>Last Oil change</th>
                <th>Driver</th>
                <th>Actions</th>
              </tr>
            </thead>
            {
              vehicleList.map((item,index)=>{
                return(
                  <>
                  <tbody className='text-center align-middle'>
                    <tr>
                      <td>{index+1}</td>
                      <td>{item.vid}</td>
                      <td>{item.model}</td>
                      <td>{item.status}</td>
                      <td>{item.mileage}</td>
                      <td>{new Date(item.lastOilChange).toLocaleDateString()}</td>
                      <td>{item.driver}</td>
                      <td>
                        <button className='btn btn-warning m-1' onClick={()=>getVehicleDetails(item._id)}>Edit</button>
                        <button className='btn btn-danger m-1' onClick={()=>deleteVehicle(item._id)} >Delete</button>
                      </td>
                    </tr>
                  </tbody>
                  </>
                )
              })
            }
          </table>
        </div>
      </div>
      <ToastContainer/>
    </>
  )
}
export default App
