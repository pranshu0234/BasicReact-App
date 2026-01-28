import { useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from '/vite.svg'
import './App.css'

function App() {
  const [title ,setTitle] =useState("Hellow Pranshu jii")
function handleUpdate(){
  setTitle(" hellow pranshu ji"+Math.random())
}
  return (
    <>
        <button onClick={handleUpdate}>Upadte title</button>
         <Headers title={title}></Headers>
         <Headers title="hello Ritu"></Headers>
    </>
  )
}


function Headers ({title}){
return <div>
  {title}
</div>
}

export default App
