// import React from 'react'
import { BrowserRouter, Routes, Route, Link } from 'react-router-dom';
import './App.css';

import Home from './pages/Home';
import About from './pages/About';
import Contact from './pages/Contact';
// import Events from './pages/Events';
import Props from './pages/Props';
import List from './pages/List';
import Forms from './pages/Forms';


export default function App() {
  return (
    <>
    <BrowserRouter>
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/aboute" element={<About />} />
          <Route path="/contact" element={<Contact />} />
          <Route path="/props" element={<Props />} />
          {/* <Route path="/events" element={<Events />} /> */}
          <Route path="/list" element={<List />} />
          {/* <Route path="/forms" element={<Forms />} /> */}
          {/* <Route path="/displaydata" element={<DisplayDataApi />} /> */}
        </Routes>
      </BrowserRouter>
    </>
  )
}


