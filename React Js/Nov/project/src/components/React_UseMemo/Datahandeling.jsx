import React, { useState } from 'react'

function Datahandeling() {
  const [likes,setLikes] = useState(0);
  const [disLikes,setDisLikes] = useState(0);

  let squareHandeling = ()=>{
    let i = 0;
    while(i<20000000000) i++;
    return likes * likes
  }

  let square = squareHandeling();
  return (
    <>


      <h1>Likes {likes}</h1>
      <button onClick={()=> setLikes(likes + 1)}>Like</button>
      <h2>Sqare == {square}</h2>

      <h1>Dislikes {disLikes}</h1>
      <button onClick={() => setDisLikes(disLikes + 1)}>Dislike</button>
    </>
  )
}

export default Datahandeling
