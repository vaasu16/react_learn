import React from 'react'

function usercard(props) {
  return (
    <div>
        <p>{props.name}</p>
        <img src="path/to/image.jpg" alt="Vaasu Goyal" />
        <p>{props.job}</p>
    </div>
  )
}

export default usercard