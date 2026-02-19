import { useState } from 'react'
import './App.css'
function ChatInput({chatMessages, setChatMessages}){
          const[inputText, setInputText]=useState('');
          
          
        function saveInputText(event){
            setInputText(event.target.value);
        }
          
        function sendMessage(){
          const newChatMessages = [
             ...chatMessages,
            {
              message: inputText,
              sender:'user',
              id:crypto.randomUUID()
            }
          ]
            setChatMessages(newChatMessages);

            const reponse = Chatbot.getResponse(inputText);
            setChatMessages([
              ...newChatMessages,
            {
                message: reponse,
                sender:'robot',
                id:crypto.randomUUID()
              }
            ]);
            setInputText('');
          }
         return(
          <div className="chat-input-container">
           <input 
              placeholder="Send a message to Chatbot" 
              size="30"
              onChange={saveInputText}
              value={inputText}
              className="chat-input"
            />
           <button
             onClick={sendMessage}
             className = "send-button"
           >Send</button>  
          </div>
         );
        }

        function ChatMessage({message, sender}){

          return(
            <div className={
              sender==='user' 
                ? 'chat-message-user' 
                : 'chat-message-robot'
            }>
              {sender === 'robot' && (
                <img src="images/robot.png" 
                className="chat-message-profile"
                 />
              )}
              <div className="chat-message-text">
              {message}
              </div>
              {sender === 'user' && (
                <img src="images/user.png" 
                className="chat-message-profile"
                 />
              )}
            </div>
          );
        }

        function ChatMessages( {chatMessages} ){
          const chatMessageRef = useRef(null);
          useEffect(()=>{
              const conatainerElem = chatMessageRef.current;
              if(conatainerElem){
                conatainerElem.scrollTop = conatainerElem.scrollHeight;
              }
          },[chatMessages]);
          return(
            <div className="chat-messages-container"
                  ref={chatMessageRef}
            >
                 
               {chatMessages.map((chatMessage) =>{
                    return(
                      <ChatMessage
                                message={chatMessage.message}
                                sender={chatMessage.sender}
                                key={chatMessage.id}
                       />
                    );
                     
                 })}
                </div>
        );
        }


function App(){
          const [chatMessages, setChatMessages] = useState([{
            message: 'hello chatbot',
            sender: 'user',
            id:'id1'
          },{
            message:'Hello! How can I help you?',
            sender:'robot',
            id:'id2'
          },{
            message:'can you get me todays date',
            sender:'user',
            id:'id3'
          },{
            message:'Sure! Today date is June 10,2024',
            sender:'robot',
            id:'id4'
          }]
          );
         //const [chatMessages, setChatMessages] = array;
         //const chatMessages = array[0];
         //const setChatMessages = array[1];
          
          return(
             <div className="app-container">
              
               <ChatMessages
                 chatMessages={chatMessages}
               />
                <ChatInput
                 chatMessages={chatMessages}
                 setChatMessages={setChatMessages}
               />
             </div>
          );
          
        }

export default App
