import React from "react";
import { LuBot } from "react-icons/lu";

const WelcomeScreen=({messageHistory})=>{
    
    return (
       messageHistory.length==0 && <div className="welcomescreen">
             <LuBot size={30}  style={{ 
                padding: '18px 18px 0px 0px', 
                boxSizing: 'content-box' 
              }}/>
              <h2>How can i help you today</h2>
              <p>Ask me anything. I'm here to help</p>
              <div>Explain a complex topic simply</div>
              <div>Help me write some code</div>
              
        </div>
    )
}
export default WelcomeScreen