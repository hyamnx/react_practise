import React from 'react'
import reactDom from 'react-dom/client'
// import './index.css'
import './style.css'
import App from './App.jsx'
import App1 from './App1.jsx'
import Form from './form.jsx'
import NavBar from './navBar.jsx'
import Header from './components/Header.jsx'
import Footer from './components/Footer.jsx'
import Card from './components/Card.jsx'
import Card2 from './components/Card2.jsx'


reactDom.createRoot(document.getElementById('root')).render(
    <div className='flex flex-col min-h-screen bg-[#222]'>
        {/* <h1 className='text-white '>mai hu header</h1> */}
        <Header />
        {/* <NavBar /> */}
        {/* <main className="grow text-white flex justify-center items-center ">
            Content
        </main> */}
        <div className='grow flex flex-wrap justify-center gap-6 p-4'>
            <Card2 />
            <Card2 />
            <Card2 />
            <Card2 />
            <Card2 />

            
        </div>
        <Footer />
    </div>
)
