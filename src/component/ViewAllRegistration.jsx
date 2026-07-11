import React, { useEffect, useState } from 'react'
import NavigationBar from './NavigationBar'
import axios from 'axios'

const ViewAllRegistration = () => {

    const [studentData, changeData] = useState([])

    const fetchData = () => {
        axios.get("https://raw.githubusercontent.com/anishpdm/demo-json-api/refs/heads/main/placement.json")
            .then((response) => {
                changeData(response.data)
            })
            .catch((error) => {
                console.log(error)
            })
    }

    useEffect(() => {
        fetchData()
    }, [])

    return (
        <div>
            <NavigationBar />

            <div className="container mt-5">
                <div className="row g-3">

                    {studentData.map((value, index) => {
                        return (
                            <div
                                className="col col-12 col-sm-6 col-md-6 col-lg-4 col-xl-4 col-xxl-4"
                                key={index}
                            >
                                <div className="card h-100">
                                    <div className="card-body">
                                        <h5 className="card-title">
                                            {value.fullName}
                                        </h5>

                                        <p className="card-text">
                                            <b>Registration No:</b> {value.registrationNumber}
                                        </p>

                                        <p className="card-text">
                                            <b>Branch:</b> {value.branch}
                                        </p>

                                        <p className="card-text">
                                            <b>SSLC Mark:</b> {value.sslcMark}
                                        </p>

                                        <p className="card-text">
                                            <b>Plus Two Mark:</b> {value.plusTwoMark}
                                        </p>

                                        <p className="card-text">
                                            <b>UG Mark:</b> {value.ugMark}
                                        </p>

                                        <p className="card-text">
                                            <b>PG Mark:</b> {value.pgMark}
                                        </p>
                                    </div>
                                </div>
                            </div>
                        )
                    })}

                </div>
            </div>
        </div>
    )
}

export default ViewAllRegistration