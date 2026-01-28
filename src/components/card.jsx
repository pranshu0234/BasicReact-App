import React from 'react';
// import image from "../../public/pran.jpg"
const card = (props) => {
    console.log(props)
  return (
    <div className='card'>

      <img src={props.img} style={{height:200 ,width:200 ,borderRadius:"100px"}}></img>
      <h1>{props.user}</h1>
      <p>Lorem ipsum dolor sit amet consectetur adipisicing elit. Voluptatem voluptas eaque consectetur facilis possimus ducimus </p>
    </div>
  );
}

export default card;
