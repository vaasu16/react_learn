import React from 'react'
import Usercard from './component/usercard'
import Counter from './component/Counter'
function App() {
  return (
    // <div>
    <>
      <Usercard name="vg1"  job="sde1"/>
      <Usercard name="vg2"  job="swe1"/>
      <Usercard name="vg3"  job="software engineer"/>
      <Counter/>
    </> 
    // </div>
  )
}

export default App