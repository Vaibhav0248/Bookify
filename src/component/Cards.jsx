import React from 'react'
import Button from 'react-bootstrap/Button';
import Card from 'react-bootstrap/Card';
import { useNavigate } from "react-router-dom"
const Cards = (props) => {
  const navigate = useNavigate()
  return (

    <div style={{padding: "10px"}}>
      <Card style={{ width: '18rem' }}>
      <Card.Img variant="top" src={props.imageUrl} alt={props.name} />
        <Card.Body>
          <Card.Title>{props.name}</Card.Title>
          <Card.Text>
            This book has title {props.name} and this book costs Rs.{props.price}
          </Card.Text>
          <div style={{display:'flex', gap:15 }}><Button onClick={(e) => navigate(props.link)} variant="primary">View</Button>
          
          </div>
        </Card.Body>
      </Card>
    </div>
  )
}

export default Cards
