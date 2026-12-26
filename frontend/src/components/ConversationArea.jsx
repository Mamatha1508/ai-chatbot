import React from "react";


const ConversationArea=({inputMessage,send})=>{
   return (
       send==true &&   <div>{inputMessage}</div>
    )
}

export default ConversationArea