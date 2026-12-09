import { useState } from "react";
import { useNavigate } from "react-router-dom";

function NewBlog() {
    const [name, setName] = useState("");
    const [title, setTitle] = useState("");
    const [age, setAge] = useState(0);
    const [message, setMessage] = useState("");
    const navigate = useNavigate();

    function submitHandler(event) {
        event.preventDefault(); 
        const data = JSON.stringify({ title: title, author: name, body: message });

        fetch('http://localhost:4000/data', {
            method: 'POST',
            body: data,
            headers: { 'Content-Type': 'application/json' }
        }).then(() => {
            navigate('/');
        });
    }

    return (
        <form onSubmit={submitHandler}>
            <div>
                <label>Name: </label>
                <input 
                    type="text" 
                    value={name} 
                    onChange={(e) => setName(e.target.value)} 
                />
            </div>

            <div>
                <label>Title: </label>
                <input 
                    type="text" 
                    value={title} 
                    onChange={(e) => setTitle(e.target.value)} 
                />
            </div>

            <div>
                <label>Message: </label>
                <input 
                    type="text" 
                    value={message} 
                    onChange={(e) => setMessage(e.target.value)} 
                />
            </div>

            <button type="submit">Add blog</button>
        </form>
    );
}

export default NewBlog;