//increment or decrement a number using useState hook.

import { useState } from "react";


function App1() {
    const [num, setNum] = useState(0);
    return (
        <div>
            <h1 className="text-5xl font-extrabold text-gray-900 leading-tight">The Number Is: {num}</h1>
            <button className="border-2 border-blue-500 rounded-md px-4 py-2 hover:border-green-500" onClick={
                () => {
                    setNum(num + 1)
                }
            }>Increment</button>

            <button className="border-2  border-blue-500 rounded-md px-4 py-2 hover:border-red-500" onClick={
                () => {
                    setNum(num - 1)
                }
            }>Decrement</button>
        </div>
    );
}

export default App1;