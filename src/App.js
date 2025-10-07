import logo from './logo.svg';
import './App.css';
import ChatBotIcon from './components/ChatBotIcon';
import ChatForm from './components/ChatForm';
import { useState } from 'react';

function App() {

  return (
    <div className='container'>
      <div className='chatbot-popup'>
        {/*Chatbot Header*/}
        <div className='chat-header'>
          <div className='header-info'>
            <ChatBotIcon/>
            <h2 className='logo-text'>chatbot</h2>
          </div>
            <button className="material-symbols-outlined">keyboard_arrow_down</button>
        </div>

        {/*Chatbot Body*/}
        <div className='chat-body'>
          <div className='message bot-message'>
            <ChatBotIcon />
            <p className='message-text'>
              Hi... <br/> How can I help you?
            </p>
          </div>

          <div className='message user-message'>
            <p className='message-text'>
              Hi... <br/> How can I help you?
            </p>
          </div>
        </div>


          {/*Chatbot Footer*/}
          <div className='chat-footer'>
            <ChatForm setChatHistory={setChatHistory}/>
          </div>


          

        

      </div>
      
    </div>
  );
}

export default App;
