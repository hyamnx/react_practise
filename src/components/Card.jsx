function Card() {
    return (
        <div
            className="
            p-10
            text-white 
            text-center
            h-auto
            w-72
            bg-gray-800
            rounded-2xl
            flex
            flex-col
            justify-center
            items-center
            
            "
        >

            <img
                src="https://i.pravatar.cc/150?img=12"
                alt="this is a profile pic"
                className="
            mx-auto
            border-2
            border-emerald-500
            rounded-full

            w-24
            h-24"

            />

            <h2 className="font-bold text-xl mt-4">name</h2>

            <p className="text-gray-400 mt-8">profession</p>
            <button className="
            mt-8
             border-white 
             border
             hover:border-fuchsia-200
             hover:text-black
             hover:bg-white
             px-4
             py-2
             rounded-lg
            ">
                Add Friend
            </button>
        </div>);
}

export default Card;