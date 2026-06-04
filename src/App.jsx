import { useState } from 'react'
import './App.css'




    function ChatInput() {
        return (
            <div>
                <input placeholder="Type your message..." />
                <button>send</button>
            </div>
        );

        }

       


 function ChatMessage({ message, sender }) {
  return(
  <div>
    {sender === 'Bot' && <img src="robbot-profile.png" width="40"/>}
     {message}
    {sender === 'User' && <img src="user-profile.png" width="40" />}
  </div>
  )
 }




function ChatMessages() {
  const [ChatMessages, setChatMessages] = useState([
    {
      message: 'Hello',
      sender: 'User',
      id: "id-1"
    },
    {
      message: 'Hello Vera, how can I help you?',
      sender: 'Bot',
      id: "id-2"
    },
    {
      message: 'What is todays date?',
      sender: 'User',
      id: "id-3"
    },
    {
      message: "Today's date is 5th, May 2026",
      sender: 'Bot',
      id: "id-4"
    }
  ]);

  function sendMessage() {
    setChatMessages([
        ...ChatMessages,
           {
            message: "Thank you!",
            sender: "User",
            id: cryptorandomUUID()
           }
    ])
  }

  const ChatMessageComponents = ChatMessages.map((chatMessage) => {
    return (
      <ChatMessage
        key={chatMessage.id}
        message={chatMessage.message}
        sender={chatMessage.sender}
      />
    );
  });

  return (
    <>
      {ChatMessageComponents}
    </>
  );
}




function App() {

    return (
        <>
            <ChatInput />
            <ChatMessages />
        </>
    );
}


export default App
