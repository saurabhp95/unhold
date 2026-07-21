import { actions } from 'astro:actions';

export default function MessageForm() {
  
  const handleSubmit = async (event) => {
    event.preventDefault();
    
    // Grab the data directly from the DOM event
    const formData = new FormData(event.target);
    const data = Object.fromEntries(formData.entries());
    //console.log("Payload being sent:", data);
    // Now call the Astro Action
    const { error } = await actions.submitMessage(data);
    
    if (error) {
      console.error("The mission failed:", error);
      alert("Submission failed, check logs ${error.message}");
      if (error.issues) {
        console.table(error.issues);
      }

    } else {
      alert("Message sent, slay!");
      event.target.reset(); // Clear the form natively
    }
  };

  return (
    <form onSubmit={handleSubmit} className="flex flex-col gap-4">
      {/* Note: I added 'name' attributes—crucial for FormData! */}
      <input 
        name="name" 
        placeholder="Hi ! My name is ..." 
        required
        className="border p-3 rounded"
      />
      <input 
        name="email" 
        placeholder="abc@email.com" 
        required
        className="border p-2 rounded"
      />
      <input 
        name="message" 
        placeholder="Type your message here..." 
        required
        className="border p-2 rounded"
      />
      <button type="submit" className="bg-blue-500 text-white p-2 rounded">
        Send Message
      </button>
    </form>
  );
}