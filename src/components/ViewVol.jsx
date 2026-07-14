import axios from 'axios'
import React, { useEffect, useState } from 'react'
import Navigation from './Navigation'

const ViewVol = () => {


const[data,changeData] = useState([])

        const fetchData = () => {

            axios.post("http://localhost:3000/view-vols").then(

                (response) => {

                    changeData(response.data)


                }

            ).catch()

        }

        useEffect(


            () => {


                fetchData()

            }, []

        )


 return (
  <div>
<Navigation/>
<div className="container-fluid px-2 mt-4">
               <h1 className="text-center mb-4 text-info">Volunteer details</h1>

      <div className="row">
        <div className="col-12">

            <div className="table-responsive">
          <table className="table table-info table-striped">
            <thead>
          <tr>
            <th>Volunteer ID</th>
            <th>Full Name</th>
            <th>Email</th>
            <th>Phone</th>
            <th>DOB</th>
            <th>Gender</th>
            <th>Blood Group</th>
            <th>Department</th>
            <th>Year of Study</th>
            <th>Camp Name</th>
            <th>Hours completed</th>
            <th>Address</th>
            <th>Unit No</th>
          </tr>
        </thead>

        <tbody>
          {data.map((value) => (
            <tr>
              <td>{value.vol_id}</td>
              <td>{value.full_name}</td>
              <td>{value.email}</td>
              <td>{value.phone}</td>
              <td>{value.dob}</td>
              <td>{value.gender}</td>
              <td>{value.blood_group}</td>
              <td>{value.dept}</td>
              <td>{value.year_of_study}</td>
              <td>{value.camp_name}</td>
              <td>{value.hours_completed}</td>
              <td>{value.address}</td>
              <td>{value.reg_date}</td>
              <td>{value.unit_no}</td>
            </tr>
          ))}
        </tbody>
                </table>
                </div>

        </div>
      </div>
    </div>
  </div>
  )
}

export default ViewVol