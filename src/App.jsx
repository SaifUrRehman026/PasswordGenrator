import { useState,useCallback, useEffect, useRef } from 'react'



function App() {
  const [length, setLength] = useState(8);
  const [numberAllowed, setNumberAllowed] = useState(false);
  const [charAllowed, setCharAllowed] = useState(false);
  const [password, setPassword] = useState("");

  // useRef hook
  const passwordRef=useRef(null);

  const passwordGenerator =useCallback(()=>{
    let pass="";
    let str="abcdefghijklmnopqretuvwxyzABCDEFGHIJKLMNOPQRSTUVWXYZ";

    if(numberAllowed){
  str +="0123456789";
}

if(charAllowed){
  str +="!@#$%&()_";
} 
  for(let i=1; i<=length; i++){
let char= Math.floor(Math.random() * str.length+1 );
pass += str.charAt(char);
  }
  setPassword(pass);
  } , [length, numberAllowed, charAllowed, setPassword]) 

useEffect( ()=>{
  passwordGenerator()
}, [length, charAllowed,numberAllowed, passwordGenerator])


const copyPasswordToClipboard=useCallback(()=>{
  passwordRef.current?.select();
  window.navigator.clipboard.writeText(password);
}, [password])
  return (
    <>
      <div className='w-full max-w-md mx-auto shadow-md  rounded-lg px-4 my-8 text-orange-500 bg-gray-700'>
       <h1 className='text-white text-[22px] text-center py-5'>Password Generator</h1>

       <div className='flex  shadow  rounded-lg overflow-hidden mb-4'>
        <input
         type="text"
         value={password}
         className='outline-none w-full bg-white text-gray-700 py-1 px-3'
         placeholder='Password'
         readOnly 
         ref={passwordRef}
         />
         <button 
         onClick={copyPasswordToClipboard}
         className='outline-none cursor-pointer bg-blue-700 text-white px-3 py-0.5 shrink-0'
         >Copy</button>
      </div>
      <div className='flex text-sm  gap-x-2'>
        <div className='flex items-center gap-x-1 my-2'>
          <input
           type="range"
           min={6}
           max={100}
           value={length}
           className='cursor-pointer'
           onChange={(e)=>{setLength(e.target.value)}}
           />
           <label>Length: {length}</label>
        </div>
        <div className='flex items-center gap-x-1'>
          <input type="checkbox"
          defaultChecked={numberAllowed}
          id='numberInput'
          onChange={()=>{
            setNumberAllowed((prev)=> !prev)
          }
        }
          />
           <label>Number</label>
        </div>
      <div className='flex items-center gap-x-1'>
          <input type="checkbox"
          defaultChecked={charAllowed}
          id='numberInput'
          onChange={()=>{
            setCharAllowed((prev)=> !prev)
          }
        }
          />
           <label>Characters </label>
        </div>

      </div>
      </div>
    </> 
  )
}

export default App
