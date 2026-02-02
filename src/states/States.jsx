import { useState } from "react";


function Counter() {

  let [counter, setCounter] = useState(0)
  const increase = ()=> {
    setCounter(counter +1);
  }
  const decrease = ()=> {
    setCounter(counter -1)
  };

  return (
    <div className=" m-3">
      <span className="text-black text-3xl ml-8 ">
        {counter}
      </span> <br />
      <button 
      className="bg-red-600 cursor-pointer text-black p-2"
      onClick={increase}

      >Inc</button>
      <button
      className="bg-red-600 cursor-pointer ml-2 text-black p-2"
      onClick={decrease}
      >Dec</button>
    </div>
  )
}

export default Counter;