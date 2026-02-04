import React from 'react'
import data from './context'
import { DepartmentA } from './DepartmentA'
import { DepartmentB } from './DepartmentB'
export const HospitalManagement = () => {
    let Hospital={
        hospitalName:"CityCare Hospital",
        emergencynumber:"6745674554",
        department:["Cradiology","Neurology","Orthopedics","Pediatrics"]
    }
  return (
    <>
    <h1>HospitalManagement</h1>
        <data.Provider value={Hospital}>
            <DepartmentA/>
            <DepartmentB/>
        </data.Provider>
    </>
  )
}
