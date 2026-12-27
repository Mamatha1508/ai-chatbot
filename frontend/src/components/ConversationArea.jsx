import React from "react";


const ConversationArea=({messageHistory,send})=>{
    console.log('history',messageHistory)
   return (
       send==true &&   <div style={{display:"flex",flexDirection:"column"}}>{
        messageHistory.length>0 && 
            messageHistory.map((ele,index)=> <div key={index} style={{display:"flex",flexDirection:"column"}}>
                <div style={{alignSelf:"flex-end",marginRight:"100px",padding:"5px 50px ",background:"blue",borderRadius:"5px",overflowWrap:"anywhere"}}>{ele.inputMessage}</div>
                <div style={{alignSelf:"flex-start",marginLeft:"100px",overflowWrap:"anywhere"}}>{ele.outputMessage}</div>
                </div>)
            }
        </div>
    )
}

export default ConversationArea