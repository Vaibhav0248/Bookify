import React from 'react'
import Cards from '../component/Cards'
import { useEffect, useState } from 'react'
import { useFirebase } from '../Context/Firebase'
import CardGroup from 'react-bootstrap/CardGroup';
const HomePage = () => {
    const firebase = useFirebase()

    const [books, setbooks] = useState([])
    useEffect(() =>{
        firebase.listAllbooks().then((books) => setbooks(books.docs))
    }, [])

  return (
    <div className='container mt-3'>
        <CardGroup>
    {   
        books.map(book => 
        <Cards link={`/book/view/${book.id}`} key={book.id} id={book.id} {...book.data()}/>
    )
    }
    </CardGroup>
    </div>
  )
}

export default HomePage
