function Header() {
    return ( <nav className="bg-[#111] text-white">
            <div className="max-w-1200 w-full flex mx-auto items-center justify-between p-2">

                <div className="logo text-2xl font-bold tracking-wide cursor-default">Aman</div>

                <ul className="nav-links flex gap-8 list-none">
                    <li className="hover:text-cyan-400 cursor-pointer hover:scale-105 transition duration-300">Home</li>
                    <li className="hover:text-cyan-400 cursor-pointer hover:scale-105 transition duration-300">About</li>
                    <li className="hover:text-cyan-400 cursor-pointer hover:scale-105 transition duration-300">Contact</li>
                    <li className="hover:text-cyan-400 cursor-pointer hover:scale-105 transition duration-300">Profile</li>
                </ul>

            </div >
        </nav > );
}

export default Header;