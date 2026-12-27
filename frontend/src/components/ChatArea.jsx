import React, { useEffect } from "react";
import ChatHeader from "./ChatHeader";
import WelcomeScreen from "./WelcomeScreen";
import MessageInput from "./MessageInput";
import { useState } from "react";
import ConversationArea from "./ConversationArea";


const ChatArea = () => {
    const [inputMessage, setInputMessage] = useState("")
    const [send, setSend] = useState(false)
    const [messageHistory, setMessageHistory] = useState([])

    const sendButtonHandler = (toggle) => {
        setSend(toggle)
    }
    const sendMessageHandler = (inputmessage, outputMessage) => {
        postMessagesHandler()
        setInputMessage('')


    }
    const postMessagesHandler = async () => {
        const data = await fetch('http://127.0.0.1:8000/chat',
            {
                method: 'post',
                headers: {
                    'content-type': 'application/json'
                },
                body: JSON.stringify({
                    received_message: inputMessage
                })
            }

        );
        const data1 = await data.json();
        console.log('data1', data1)
        const out = data1 && data1.reply
        console.log('out', out)

        setMessageHistory((prevMessages) => [...prevMessages, { inputMessage: inputMessage, outputMessage: out }])


    }


    return (
        <div className="chat-area">
            <ChatHeader />
            <WelcomeScreen messageHistory={messageHistory} />
            <ConversationArea messageHistory={messageHistory} send={send} />
            <MessageInput messageHistory={messageHistory} inputMessage={inputMessage} setInputMessage={setInputMessage} sendMessageHandler={sendMessageHandler}
                send={send} setSend={setSend} sendButtonHandler={sendButtonHandler} />
            {/* <MessageInput sendMessageHandler={sendMessageHandler} 
             sendButtonHandler={sendButtonHandler}/> */}
        </div>
    )
}

export default ChatArea