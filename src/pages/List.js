import React from 'react'
import Header from '../components/Header'
import Footer from '../components/Footer'

import Navbar from '../components/Navbar'

export default function List() {
  return (
    <> 
    <Navbar></Navbar>
    <header></header>
    <div>list of Cars:
      <h3>BMW</h3> <br />
      <h3>Audi</h3> <br />
    </div>
    <Footer></Footer>
    
    </>
  )
}
