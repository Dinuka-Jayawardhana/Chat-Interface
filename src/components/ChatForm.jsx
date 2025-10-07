import React, { useRef } from 'react'

export default function ChatForm() {

    const inputRef = useRef();

    const handleFormSubmit =(e)=>{
        e.preventDefault();
        const userMesage = inputRef.current.value.trim();
        if(!userMesage) return;
        console.log(userMesage);
        inputRef.current.value="";
    }
  return (
    <div>
      <form action="#" className='chat-form' onSubmit={handleFormSubmit}>
        <input ref={inputRef} type='text' placeholder='Message...' className='message-input' required/>
        <button className="material-symbols-outlined">arrow_upward</button>
      </form>
    </div>
  )
}
