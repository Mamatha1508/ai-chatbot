import React from "react";
import { FcDataConfiguration } from "react-icons/fc";
import './ChatArea.css'

const ChatHeader=()=>{
    return (
        <div className="chat-header">
            <h3>AI Chatbot</h3>
            <div>
                <select>
                <option>Gemini</option>
                <option>Open Router</option>
                <option>Local Model</option>
            </select>
            <FcDataConfiguration/>

            </div>
            
        </div>
    )
}

export default ChatHeader