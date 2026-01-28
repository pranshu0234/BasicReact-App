import { useState } from 'react'
import Card from './components/card'
import './App.css'
import image from "../public/ritu.jpg"
import image1 from "../public/pran.jpg"
function App() {
  const [title ,setTitle] =useState("Hellow Pranshu jii")
function handleUpdate(){
  setTitle(" hellow pranshu ji"+Math.random())
}
  return (
    <>
      <Card user="Ritu sharma" img={image} />
      <Card user="Pransu sharma  " img={image1}/>
    </>
  )
}


function Headers ({title}){
return <div>
  {title}
</div>
}

export default App
