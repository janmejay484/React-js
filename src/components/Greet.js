import React from 'react'

// const Greet = ( {name, heroname}) => {
  const Greet = props =>{
  const {name, heroname} = props
  return (
    <div>
      <h1>hello {name} a.k.a {heroname}</h1>
      {/* {props.children} */}
    </div>
  )
}

export default Greet
