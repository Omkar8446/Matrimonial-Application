import React from 'react'
import Login from './pages/Login'
import Register from './pages/Register';
import Home from './pages/Home'
import Navbar from './components/NavBar';
import { BrowserRouter, Route, Routes } from 'react-router-dom';
import ProfileForm from './pages/ProfileForm';
import SearchResultsPage from './pages/SearchResultPage';

function App() {
  return (
    <>
      <Navbar />
      <Routes>
        <Route path="/login" element={<Login />} />
        <Route path="/register" element={<Register />} />
        <Route path="/home" element={<Home />} />
        <Route path="/profile" element={<ProfileForm/>} />
        <Route path="/search" element={<SearchResultsPage/>} />

      </Routes>

    </>
  )
}

export default App;