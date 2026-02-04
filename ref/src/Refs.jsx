import React, { useRef } from 'react'

export const Refs = () => {
    let ref=useRef()

    let change=()=>{
        ref.current.style.color="red"
    }
  return (
    <>
    <h1 onClick={change} ref={ref}>React Js</h1>
    </>
  )
}


// import React, { useRef, useState } from 'react'

// export const Refs = () => {
//     let [state,setstate]=useState(true)
//     let img = useRef()

//     let change=()=>{
//         if(state)
//             img.current.style.borderRadius="50%"
//         else
//             img.current.style.borderRadius="0"
//         setstate(!state)
//     }
//   return (
//     <>
//     <img ref={img} src="https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTULIaMPpNgMZGGJp0CDCOzAewTStSzCBjzNA&s" height={"200px"} width={"200px"} onClick={change} style={{objectFit:'cover'}}/>
//     </>
//   )
// }

// import React from 'react'

// export const Refs = () => {
//   return (
//     <>
//     <video src='C:\Users\odars\Downloads\Chhaava (2025) Hindi 720p WEBRip x264 AAC ESub.mkv'  controls></video>
//     <button>play</button>
//     <button>pause</button>
//     <button>Change</button>
//     </>
//   )
// }
