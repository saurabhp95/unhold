import { useState } from 'react';
import { actions } from 'astro:actions';

const handleSubmit = async (event) => {
  event.preventDefault();
  const formData = new FormData(event.target)
  
}
export default function MessageForm() {
  const [message, setMessage] = useState('');

  const handleSubmit = (event) => {
    event.preventDefault();
    console.log("Sending message:", message);
    // This is where our fetch to localhost:8000 will go next!
    // try{
    //   const response = await fetch('http://')
    // }
  };

  return (
    <form onSubmit={handleSubmit} className="flex flex-col gap-4">
      <input 
        type="text" 
        value={message}
        onChange={(e) => setMessage(e.target.value)}
        placeholder="Type your message here..." 
        className="border p-2 rounded"
      />
      <button type="submit" className="bg-blue-500 text-white p-2 rounded">
        Send Message
      </button>
    </form>
  );
}