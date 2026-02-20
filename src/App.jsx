
import { useState } from 'react'
import './App.css'
import Movie from './Movie'
import Header from './Header'


function App() {
 
  return (
    <>

  <div className='bg-black min-vh-100'>
      <Header/>
    <Movie/>
  </div>
    
    </>
  )
}

export default App
