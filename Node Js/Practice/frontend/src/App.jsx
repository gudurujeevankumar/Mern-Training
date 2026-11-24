import React from 'react'
import Login from './components/Login'
import { ToastContainer } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";

function App() {
  return (
    <>
    <Login />
    <ToastContainer position="top-center" autoClose={3000} theme="dark" />
    </>
  )
}

export default App
