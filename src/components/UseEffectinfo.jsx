import React, { useEffect } from 'react'

const UseEffectinfo = () => {
    const[count,setcount] = useState(0);
    const onIncreament =()=>{
        setcount(count++);
    }
    useEffect(()=>{
        console.log(`Counter=${count}`);

    });
  return (
    <div></div>
  )
}

export default UseEffectinfo