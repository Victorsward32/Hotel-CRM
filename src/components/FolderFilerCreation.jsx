import React, { useState } from 'react'

const FolderFilerCreation = ({type}) => {
    const [value,setValue]=useState('');
  return (
    <div>
       <div>Creating a new {type}</div>
       <div  className="folder-item">
      <span className="icon">{type == 'folder' ? "📁" : "📄"}</span>
      <input className="" value={value}  onChange={(e)=>setValue(e.target.value)} />

      </div>
    </div>
  )
}

export default FolderFilerCreation
