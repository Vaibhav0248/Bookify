import React, { useState, useEffect} from 'react'
import { useNavigate } from 'react-router-dom';
import Button from 'react-bootstrap/Button';
import Form from 'react-bootstrap/Form';
import { useFirebase } from '../Context/Firebase';


const RegisterPage = () => {

  const navigate = useNavigate()
  const [email, setemail] = useState("")
  const [password, setpassword] = useState("")
  const firebase = useFirebase()
  
  
  useEffect(() =>{
     if(firebase.isLoggedIn){
      navigate("/")
     }
    }, [firebase, navigate])

  const handleSubmit = async (e) =>{
    e.preventDefault()
    console.log("Signin up user...")
    const result = await firebase.Signup(email, password)
    console.log("Success", result)
  }

  return (
    <div className='container mt-5'>
       <Form onSubmit={handleSubmit}>
      <Form.Group className="mb-3" controlId="formBasicEmail">
        <Form.Label>Email address</Form.Label>
        <Form.Control onChange={e => setemail(e.target.value)} value={email} type="email" placeholder="Enter email" />
      </Form.Group>

      <Form.Group className="mb-3" controlId="formBasicPassword">
        <Form.Label>Password</Form.Label>
        <Form.Control onChange={e => setpassword(e.target.value)} value={password} type="password" placeholder="Password" />
      </Form.Group>
      <Button variant="primary" type="submit">
        Create Account
      </Button>
     
    </Form>
    </div>
  )
}

export default RegisterPage
