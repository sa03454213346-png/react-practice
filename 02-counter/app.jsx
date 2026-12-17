import { useState } from "react";

function App(){
    const [count,setcounter]=useState(0)
    function increment() {
        setcounter(count+1)
    }
    function decrement() {
        setcounter(count-1)
    }
    return(
    <div>
        <h1>my first counter</h1>
        <p>count value:{count}</p>
        <button
        onClick={increment}
        >increment</button>
        <button
        onClick={decrement}
        >decrement</button>
    </div>)
}

export default App