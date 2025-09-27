import React, { useState } from "react";
import './FolderStructure.css'
import FolderFilerCreation from "./FolderFilerCreation";

function FolderStructure({ list }) {
  return (
    <div className="folder-structure">
      {list?.map((item, index) => (
        <FolderItem key={index} item={item} />
      ))}
    </div>
  );
}

function FolderItem({ item }) {
  const [isOpen, setIsOpen] = useState(false);
  const [isOptions ,setIsOptions]=useState(false);
  const [selectedType,setSelectedType]=useState('')
  const type = item.hasOwnProperty("nodes");

  const handleButtonClick =(e,type)=>{

    e.stopPropagation();
    setIsOptions(!isOptions)
    setSelectedType(type)
    // alert('button clicked')

  }
  return (
    <div className="folder-item">
      <div className="folder-label" onClick={() => setIsOpen(!isOpen)}>
        {type && item.nodes.length > 0 && (
          <span className="arrow">{isOpen ? "▼" : "▶"}</span>
        )}
        <span className="icon">{type ? "📁" : "📄"}</span>
        <span className="name">{item?.name}</span>
        {type && (
          <span className="actions">
            <button className="action-btn" onClick={(e)=>{handleButtonClick(e,"folder")}}>+ Folder</button>
            <button className="action-btn" onClick={(e)=>{handleButtonClick(e,"file")}}>+ File</button>
          </span>
        )}
      </div>
      {isOptions && 
      <FolderFilerCreation type={selectedType} />
      }
      {isOpen && type && item.nodes.length > 0 && (
        <FolderStructure list={item.nodes} />
      )}
    </div>
  );
}export default FolderStructure;
