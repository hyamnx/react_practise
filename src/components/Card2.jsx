function Card2(props) {
    return (

        <div>

            {/* // card */}
            <div className="text-white bg-gray-900 
                w-80 
        
               rounded-2xl
               m-2  p-2
               shadow-xl 
               hover:scale-105 
               transition duration-300 ">

                {/* container  */}
                <div className="flex gap-6 items-center  m-2">

                    {/* //image */}
                    <div className="img ">

                        <img src={props.dp} alt="profile"
                            className="border border-emerald-500
                    rounded-full w-32 h-32 p-1
                    "
                        />
                    </div>

                    {/* //user deatils */}
                    <div className="userDetails">
                        <h1 className="font-bold text-2xl">{props.userName}</h1>
                        <h2 className="text-gray-400 text-sm italic">{props.age} year old</h2>
                        <p className="text-gray-300 ">{props.prof}</p>
                    </div>

                </div>



            </div>

            {/* //button */}
            <div className="button m-2 p-2">
                <button className="border border-white
                 w-full rounded-lg text-amber-100
                hover:text-black hover:bg-white transition cursor-pointer p-4">Add Friend</button>
            </div>
        </div>

    );
}

export default Card2;