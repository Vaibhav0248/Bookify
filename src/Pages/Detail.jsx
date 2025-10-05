import React from 'react'
import { useParams } from 'react-router-dom'
import Form from 'react-bootstrap/Form'
import { useEffect, useState } from 'react'
import { Modal, Button } from "react-bootstrap";
import { useFirebase } from '../Context/Firebase'
const BookDetail = () => {
    const firebase = useFirebase()
    const params = useParams()
    
    const [data, setdata] = useState(null)
    const [qyt, setQyt] = useState(null)
    const [showModal, setShowModal] = useState(false);
    const handleButtons = () =>{
      handleBuy(),
      placeOrder()
    }
    const handleBuy = () => {
      setShowModal(true); // Show modal when "Buy" is clicked
    };
  

    useEffect(() =>{
        firebase.getBookByid(params.bookId).then(value => setdata(value.data()))
    })
    const placeOrder = async () =>{
      const result = await firebase.placeOrder(params.bookId, qyt)
      console.log("Order Placed", result)
    }
    
    if(data === null) return <h5>Loading...</h5>
  return (
    <div className="container mt-4">
      <h1>{data.name}</h1>
      <img src={data.imageUrl} alt={data.name} style={{ width: "50%", height: "auto" }} />
      <h2>Book details</h2>
      <p>ISBN: {data.isbnNumber}</p>
      <p>Price: Rs {data.price}</p>
      <Form.Group className="mb-3" controlId="formBasicPassword">
        <Form.Label>Qyt</Form.Label>
        <Form.Control onChange={e => setQyt(e.target.value)}  type="Number" placeholder="Enter Quantity"  defaultValue={1}/>
      </Form.Group>
      <h2>Owner details</h2>
      <p>Name: {data.displayName}</p>
      <p>EmailId: {data.userEmail}</p>
      <Button onClick={ handleButtons}  variant='success'>Buy Now</Button>
      <Modal show={showModal} onHide={() => setShowModal(false)}>
        <Modal.Header closeButton>
          <Modal.Title>Order Placed ✅</Modal.Title>
        </Modal.Header>
        <Modal.Body>
          <p>Your order for <strong>{data.name}</strong> has been placed successfully!</p>
        </Modal.Body>
        <Modal.Footer>
          <Button variant="success" onClick={() => setShowModal(false)}>
            OK
          </Button>
        </Modal.Footer>
      </Modal>
    </div>
  )
}

export default BookDetail
