import axios from 'axios'
import React, { useState } from 'react'
import Navigation from './Navigation'

const AddVolun = () => {

 const[input,changeInput] = useState(
   {
        "vol_id":"",
        "full_name":"",
        "email":"",
        "phone":"",
        "dob":"",
        "gender":"",
        "blood_grp":"",
        "dept":"",
        "year_of_study":"",
        "camp_name":"",
        "hours_completed":"",
        "address":"",
        "unit_no":""
    }

    )


            const inputHandler = (event) =>{


                    changeInput({...input,[event.target.name]:event.target.value})
            }


            const readValue = () => {

                    console.log(input)

                    axios.post("http://localhost:3000/add-vol",input).then(

                        (response) => {


                            console.log(response.data)

                            alert("Volunteer added succesfully")

                        }

                    ).catch(

                        (error) => {


                            console.error("Error adding volunteer:",error)

                            alert("Failed to add volunteer")


                        }

                    )


            }


  return (
    <div>

        <Navigation/>
<h1 className ="text-info" align="center">Add Volunteer</h1>
<div className="container">
    <div className="row g-3">
        <div className="col col-12 col-sm-12 col-md-12 col-lg-12 col-xl-12 col-xxl-12">

<div className="container">
    <div className="row g-3">
        <div className="col col-12 col-sm-6 col-md-6 col-lg-6 col-xl-6 col-xxl-6">


<label htmlFor="" className="form-label">Volunteer Id</label>
<input type="text" className="form-control" name="vol_id" value={input.vol_id} onChange={inputHandler}/>

        </div>
        <div className="col col-12 col-sm-6 col-md-6 col-lg-6 col-xl-6 col-xxl-6">


<label htmlFor="" className="form-label">Full Name</label>
<input type="text" className="form-control" name="full_name" value={input.full_name} onChange={inputHandler}/>


        </div>
        <div className="col col-12 col-sm-6 col-md-6 col-lg-6 col-xl-6 col-xxl-6">


<label htmlFor="" className="form-label">Email</label>
<input type="email" className="form-control" name="email" value={input.email} onChange={inputHandler}/>

        </div>
        <div className="col col-12 col-sm-6 col-md-6 col-lg-6 col-xl-6 col-xxl-6">

<label htmlFor="" className="form-label">Phone</label>
<input type="tel" className="form-control" name="phone" value={input.phone} onChange={inputHandler}/>


        </div>
        <div className="col col-12 col-sm-6 col-md-6 col-lg-6 col-xl-6 col-xxl-6">

<label htmlFor="" className="form-label">Date of Birth</label>
<input type="date" className="form-control" name="dob" value={input.dob} onChange={inputHandler}/>

        </div>
        <div className="col col-12 col-sm-6 col-md-6 col-lg-6 col-xl-6 col-xxl-6">


<label htmlFor="" className="form-label">Gender</label>
<select className="form-control" name="gender" value={input.gender} onChange={inputHandler}>
    <option value="Male" className="options">Male</option>
    <option value="Female" className="options">Female</option>
    <option value="Other" className="options">Other</option>
    </select>
        </div>
        <div className="col col-12 col-sm-6 col-md-6 col-lg-6 col-xl-6 col-xxl-6">

<label htmlFor="" className="form-label">Bloog Group</label>
<select className="form-control" name="blood_grp" value={input.blood_grp} onChange={inputHandler}>
    <option value="O+" className="options">O+</option>
    <option value="O-" className="options">O-</option>
    <option value="A+" className="options">A+</option>
    <option value="A-" className="options">A-</option>
    <option value="AB+" className="options">AB+</option>
    <option value="AB-" className="options">AB-</option>
    <option value="B+" className="options">B+</option>
    <option value="B-" className="options">B-</option>
    </select>
        </div>
        <div className="col col-12 col-sm-6 col-md-6 col-lg-6 col-xl-6 col-xxl-6">

<label htmlFor="" className="form-label">Department</label>
<input type="text" className="form-control" name="dept" value={input.dept} onChange={inputHandler}/>

        </div>

        <div className="col col-12 col-sm-6 col-md-6 col-lg-6 col-xl-6 col-xxl-6">

<label htmlFor="" className="form-label">Year of Study</label>
<input type="text" className="form-control" name="year_of_study" value={input.year_of_study} onChange={inputHandler}/>

        </div>

        <div className="col col-12 col-sm-6 col-md-6 col-lg-6 col-xl-6 col-xxl-6">

<label htmlFor="" className="form-label">Camp Name</label>
<input type="text" className="form-control" name="camp_name" value={input.camp_name} onChange={inputHandler}/>
        </div>

        <div className="col col-12 col-sm-6 col-md-6 col-lg-6 col-xl-6 col-xxl-6">

<label htmlFor="" className="form-label">Hours Completed</label>
<input type="number" className="form-control" name="hours_completed" value={input.hours_completed} onChange={inputHandler}/>

        </div>

        <div className="col col-12 col-sm-6 col-md-6 col-lg-6 col-xl-6 col-xxl-6">

<label htmlFor="" className="form-label">Address</label>
<textarea name="" id="" className="form-control" name="address" value={input.address} onChange={inputHandler}></textarea>
        </div>

        <div className="col col-12 col-sm-6 col-md-6 col-lg-6 col-xl-6 col-xxl-6">

<label htmlFor="" className="form-label">Unit No</label>
<input type="number" className="form-control" name="unit_no" value={input.unit_no} onChange={inputHandler}/>

        </div>

        <div className="col col-12 col-sm-12 col-md-12 col-lg-12 col-xl-12 col-xxl-12">

<button className="btn btn-info" onClick={readValue}>SUBMIT</button>

        </div>
    </div>
</div>



        </div>
    </div>
</div>

    </div>
  )
}

export default AddVolun