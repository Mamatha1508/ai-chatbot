import React from "react";
import { LuBot } from "react-icons/lu";
import { HiOutlinePencilAlt } from "react-icons/hi";
import { LuSearch ,LuX} from "react-icons/lu";
import { GoSidebarCollapse } from "react-icons/go";

import './Sidebar.css'

const Sidebar=()=>{
    return (
        <div className="side-bar">
            <div className="sidebar-logo"> 
                <LuBot size={30}  style={{ 
    padding: '18px 18px 0px 0px', 
    boxSizing: 'content-box' 
  }}/>
                <h3>AI Chatbot</h3>
                <GoSidebarCollapse size={20} style={{ 
    padding: '18px 18px 0px 0px', 
    boxSizing: 'content-box' }}/>
            </div>
           
              
                <button>
                      <HiOutlinePencilAlt size={30}/>
                    New Chat </button>
        
         <LuSearch size={18} className="text-gray-400 mr-2 shrink-0" />
      <input
        type="text"
        placeholder="Search..."
        className="w-full bg-transparent focus:outline-none"
      />
     
            <p>Chat History</p>
            <p>No Chats</p>
            
        </div>
    )
}

export default Sidebar