import React from 'react';
import { Routes, Route } from 'react-router-dom';
import Home from './pages/Home';
import AddProfile from './pages/Addprofile';
import EditProfile from './pages/Editprofile';
import Navbar from './components/Navbar';

function App() {
  return (
    <>
      <Navbar />
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/add" element={<AddProfile />} />
        <Route path="/edit/:id" element={<EditProfile />} />
      </Routes>
    </>
  );
}

export default App;
