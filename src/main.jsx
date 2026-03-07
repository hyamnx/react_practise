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


const user = [
    {
        "id": 1,
        "name": "Aman Sharma",
        "age": 22,
        "profession": "Frontend Developer",
        "avatar": "https://i.pravatar.cc/150?img=1"
    },
    {
        "id": 2,
        "name": "Riya Patel",
        "age": 24,
        "profession": "UI/UX Designer",
        "avatar": "https://i.pravatar.cc/150?img=5"
    },
    {
        "id": 3,
        "name": "Rahul Verma",
        "age": 27,
        "profession": "Backend Developer",
        "avatar": "https://i.pravatar.cc/150?img=8"
    },
    {
        "id": 4,
        "name": "Sneha Kapoor",
        "age": 23,
        "profession": "Graphic Designer",
        "avatar": "https://i.pravatar.cc/150?img=12"
    },
    {
        "id": 5,
        "name": "Arjun Singh",
        "age": 29,
        "profession": "Software Engineer",
        "avatar": "https://i.pravatar.cc/150?img=15"
    },
    {
        "id": 6,
        "name": "Priya Nair",
        "age": 26,
        "profession": "Product Manager",
        "avatar": "https://i.pravatar.cc/150?img=20"
    },
    {
        "id": 7,
        "name": "Kabir Khan",
        "age": 25,
        "profession": "Data Analyst",
        "avatar": "https://i.pravatar.cc/150?img=30"
    },
    {
        "id": 8,
        "name": "Ananya Gupta",
        "age": 21,
        "profession": "Student",
        "avatar": "https://i.pravatar.cc/150?img=32"
    },
    {
        "id": 9,
        "name": "Vikram Mehta",
        "age": 31,
        "profession": "DevOps Engineer",
        "avatar": "https://i.pravatar.cc/150?img=45"
    },
    {
        "id": 10,
        "name": "Neha Joshi",
        "age": 28,
        "profession": "Content Writer",
        "avatar": "https://i.pravatar.cc/150?img=48"
    }
]

reactDom.createRoot(document.getElementById('root')).render(
    <div className='flex flex-col min-h-screen bg-[#222]'>
        {/* <h1 className='text-white '>mai hu header</h1> */}
        <Header />
        {/* <NavBar /> */}
        {/* <main className="grow text-white flex justify-center items-center ">
            Content
        </main> */}
        <div className='grow flex flex-wrap justify-center gap-6 p-4'>
            {/* <Card2 userName="Monu" age={13} prof="student" dp="https://i.pravatar.cc/150?img=1" /> */}
            {user.map(function (params) {
                return <Card2 userName={params.name} dp={params.avatar} age={params.age} prof={params.profession}/>
            })}
           


        </div>
        <Footer />
    </div>
)
