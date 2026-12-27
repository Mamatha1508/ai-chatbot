import React, { useEffect, useState } from "react";
import { FaPlus } from "react-icons/fa";
import { LuPaperclip, LuArrowUp } from "react-icons/lu";


const MessageInput=({messageHistory, inputMessage,setInputMessage,sendMessageHandler,send,setSend,sendButtonHandler})=>{
   
    const handleChange=(e)=>
    {
        setInputMessage(e.target.value)
    }
   
    return (
       <div className="message-input">
            <textarea placeholder="Message AI Chatbot..."  value={inputMessage} onChange={(e)=>handleChange(e)}>
            </textarea>
            <div className="message-actions">
                <FaPlus size={18} />
                <LuPaperclip size={18} />
               <button onClick={()=>sendMessageHandler(inputMessage)}><LuArrowUp size={20} onClick={()=>sendButtonHandler(true)}/></button> 
            </div>
            
        </div>
    )
}

export default MessageInput;