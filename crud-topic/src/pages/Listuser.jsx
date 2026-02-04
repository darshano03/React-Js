import React from 'react'

const Listuser = ({users , deleteUser}) => {  
  return (
    <section id='itemContainer'>
        {
           users.map((i)=>{
            return(
              <aside id='item'>
              <img src={i.img}/>
              <p>Name : {i.username}</p>
              <p>Age : {i.age}</p>
              <p>Phone Number : {i.phoneno}</p>
         
              <div className="button">
              <button onClick={()=>{deleteUser(i.id)}}> Delete </button>&nbsp;&nbsp;&nbsp;<button> Edit </button>
              </div>
              </aside>
            )

           })
        }
    </section>
  )
}

export default Listuser