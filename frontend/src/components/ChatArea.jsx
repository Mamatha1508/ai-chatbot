import React, { useEffect } from "react";
import ChatHeader from "./ChatHeader";
import WelcomeScreen from "./WelcomeScreen";
import MessageInput from "./MessageInput";
import { useState } from "react";
import ConversationArea from "./ConversationArea";


const ChatArea =()=>{
    const [inputMessage,setInputMessage]=useState("")
    const [send,setSend]=useState(false)
    const [messageHistory,setMessageHistory]=useState([])
    const sendButtonHandler=(toggle)=>
    {
        setSend(toggle)
    }
    const sendMessageHandler=()=>
    {
        setInputMessage(inputMessage)
    }
    const postMessagesHandler=async ()=>{
        const data=await  fetch('http://127.0.0.1:8000/chat',
          {
                method:'post',
                headers:{
                    'content-type':'application/json'
                },
                body:JSON.stringify({
                    received_message : 'Explain React'
                })
            }
      
        );
        const data1= await data.json();
        console.log('data1',data1)


    }
    useEffect(()=>{
        postMessagesHandler()
    },[inputMessage])
    return (
        <div className="chat-area">
            <ChatHeader/>
            <WelcomeScreen />
            <ConversationArea inputMessage={inputMessage} send={send}/>
            <MessageInput inputMessage={inputMessage} setInputMessage={setInputMessage} sendMessageHandler={sendMessageHandler} 
            send={send} setSend={setSend} sendButtonHandler={sendButtonHandler}/>
            {/* <MessageInput sendMessageHandler={sendMessageHandler} 
             sendButtonHandler={sendButtonHandler}/> */}
        </div>
    )
}

export default ChatArea