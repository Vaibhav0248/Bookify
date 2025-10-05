import React, { useEffect, useState } from 'react'
import { useParams } from 'react-router-dom'
import Button from 'react-bootstrap/esm/Button'
import { useFirebase } from '../Context/Firebase'
const ViewOrderDetails = () => {
    const firebase = useFirebase()
    const params = useParams()
    console.log(params)

    const [orders, setOrders] = useState([])

    useEffect(() =>{
        firebase.getOrders(params.bookId).then(orders => setOrders(orders.docs))
    })
    
  return (
    <div key={orders.id}>
        <h1>Orders</h1>
      {
        orders.map(((order) => {
            const data = order.data()
            return <div className='mt-3' style={{ border: "1px solid" , padding: "10px"}}>
                <h5>Order By: {data.displayName}</h5>
                <h6>Qyt: {data.qyt}</h6>
                <p>Email: {data.userEmail}</p>
                <Button variant='success'style={{margin: "10px"}} >Accept</Button>
                <Button variant='danger'>Reject</Button>
            </div>
        }))
      }
    </div>
  )
}

export default ViewOrderDetails
