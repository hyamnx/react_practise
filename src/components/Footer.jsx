function Footer() {

    const startYear= 2024;
    const currentYear = new Date().getFullYear();
    const rangeYear= startYear === currentYear ? `${startYear}` : `${startYear}-${currentYear}`;

    return (
        <footer className="w-full  bg-amber-950 text-white py-2" >

            <div className="max-w-7xl mx-auto text-center">
                {/* <h2 className="text-lg font-semibold">mai hu footer</h2> */}
                {/* <h2>Aman</h2> */}
                <p className="text-sm text-gray-300">© {rangeYear} Aman. All rights reserved.</p>
            </div>

        </footer>
    );
}

export default Footer;