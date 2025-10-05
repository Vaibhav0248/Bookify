import React, { useState } from 'react'
import { toast, ToastContainer } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";
import {Button, Modal} from 'react-bootstrap';
import Form from 'react-bootstrap/Form';
import { useFirebase } from '../Context/Firebase';

const ListingPage = () => {

    const firebase = useFirebase()

    const [name, setname] = useState("")
    const [isbnNumber, setIsbnNumber] = useState("")
    const [price, setprice] = useState("")
    const [file , setFile] = useState("")

    const handleSubmit = async (e) =>{
        e.preventDefault();
        try {
          await firebase.handlecreatingNewListing(name, isbnNumber, price, file);
          toast.success("Book Created Successfully! 🎉"); // Show toast
        } catch (error) {
          console.error("Error creating book:", error);
          toast.error("Failed to create book");
        }
      };
    


  return (
    <div>
      <div className='container mt-5'>
       <Form onSubmit={handleSubmit}>
      <Form.Group className="mb-3" controlId="formBasicEmail">
        <Form.Label>Enter book name</Form.Label>
        <Form.Control onChange={e => setname(e.target.value)} value={name} type="text" placeholder="Book name" />
      </Form.Group>

      <Form.Group className="mb-3" controlId="formBasicPassword">
        <Form.Label>ISBN</Form.Label>
        <Form.Control onChange={e => setIsbnNumber(e.target.value)} value={isbnNumber} type="Number" placeholder="ISBN No." />
      </Form.Group>

      <Form.Group className="mb-3" controlId="formBasicEmail">
        <Form.Label>Enter Price</Form.Label>
        <Form.Control onChange={e => setprice(e.target.value)} value={price} type="Number" placeholder="Book price" />
      </Form.Group>

      <Form.Group className="mb-3" controlId="formBasicPassword">
        <Form.Label></Form.Label>
        <Form.Control  type="file" onChange={(e) => setFile(e.target.files[0])} />
        
      </Form.Group>
      <Button variant="primary" type="submit">
        Create
      </Button>
      
    </Form>
    <ToastContainer position="top-right" autoClose={2000} />
    </div>
    </div>
  )
}

export default ListingPage
