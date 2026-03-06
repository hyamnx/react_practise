function NavBar() {
    return (
        //this is navbar but using normal css its styling.
        // <nav className="navbar">
        //     <div className="container">

        //         <div class="logo">Aman</div>

        //         <ul className="nav-links">
        //             <li>Home</li>
        //             <li>About</li>
        //             <li>Contact</li>
        //             <li>Profile</li>
        //         </ul>

        //     </div >
        // </nav >

        //now this navbar with using tauilwind css its styling.
        <nav className="bg-black text-white">
            <div className="max-w-1200 w-full flex mx-auto items-center justify-between p-5">

                <div className="logo text-2xl font-bold tracking-wide">Aman</div>

                <ul className="nav-links flex gap-8 list-none">
                    <li className="hover:text-cyan-400 cursor-pointer">Home</li>
                    <li className="hover:text-cyan-400 cursor-pointer">About</li>
                    <li className="hover:text-cyan-400 cursor-pointer">Contact</li>
                    <li className="hover:text-cyan-400 cursor-pointer">Profile</li>
                </ul>

            </div >
        </nav >


    );
}

export default NavBar;