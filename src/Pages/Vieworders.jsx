import React, { useState } from 'react'
import { useFirebase } from '../Context/Firebase'
import Cards from '../component/Cards'
import { useEffect } from 'react'
const Vieworders = () => {
    const firebase = useFirebase()
    const [books, setBooks] = useState([])
    useEffect(() => {
        if(firebase.isLoggedIn)
        firebase.fetchmyBooks(firebase.user.uid).then(books => setBooks(books.docs))
    }, [firebase])
    console.log(books)
    if(!firebase.isLoggedIn) return <h4>Please log in</h4>
  return (
    <div>
      {
        books.map(book => <Cards link={`/books/orders/${book.id}`} key={book.id} id={book.id} {...book.data()} />)
      }
    </div>
  )
}

export default Vieworders
