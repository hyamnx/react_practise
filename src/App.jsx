// function App(){
//   return "hello"
// }
// export default App

import { useState } from "react";

const App = () => {
  let user = "aman";
  //the problem is that the value of user is not changing in the UI because react does not know that the value of user has changed and it does not re-render the component. To solve this problem we can use useState hook to manage the state of the component.
  //first imporet useState from react or directly use it as React.useState

  const [userName, setUserName] = useState("Aman")

  const abc = () => {
    console.log(userName);
    // user = "monu";
    setUserName("Monu");
    // console.log(userName);
  }
  console.log(userName);


  return (<div>
    <h1>Hello {userName}</h1>

    <button onClick={abc}>Change</button>
  </div>)
}

export default App