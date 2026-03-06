import { useState } from "react";

const Form = () => {

    const [inputValue, setInputValue] = useState("");

    const handleSubmit = (e) => {
        e.preventDefault(); //preventDefault() method is used to prevent the default action of the form when it is submitted. 
        console.log(inputValue);
        setInputValue("");
        

        //console.log(e.target.myInput.value); //e.target is the form element and myInput is the name of the input field. So e.target.myInput.value will give us the value of the input field when the form is submitted.



    }

    return (
        <div>
            <form onSubmit={(e) => {
                handleSubmit(e);
            }}>
                <input
                    className="px-4 py-3 text-2xl m-5 rounded-sm text-white bg-gray-800"
                    type="text"

                    //name="myInput"  //name attribute is used to identify the input field when the form is submitted. It is used to access the value of the input field in the handleSubmit function. 

                    value={inputValue}

                    onChange={(e) => {
                        // console.log("onChange")
                        //console.log(e.target.value);

                        setInputValue(e.target.value);
                        // console.log(e.target.value);

                    }} //onChange event is used to update the value of input when user types something in the input field.

                    //value="DeafultValue"  //i can not change the value of input because it is a controlled component.
                    placeholder="Enter your text here!">

                </input>

                <button
                    className="px-4 py-3 text-2xl m-5 text-white font-semibold bg-emerald-300 rounded-sm">
                    Submit
                </button>
            </form>
        </div>
    );
}

export default Form;