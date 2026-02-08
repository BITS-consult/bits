"use client"
import { useState } from 'react';
import './chat.css'

export default function ChatBot() {
    const [messages, setMessages] = useState([]);
    const [input, setInput] = useState('');
    const [botOpen, setBotOpen] = useState(false);

    const sendMessage = async () => {
        if (!input.trim()) return;

        const newMessage = { sender: 'user', text: input };
        setMessages((prev) => [...prev, newMessage]);

        try {
            setInput('');
            const response = await fetch('/api/chatbot', {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify({ question: input }),
            });
            const data = await response.json();
            const botMessage = { sender: 'bot', text: data.botReply || "Sorry, I couldn't understand that." };
            setMessages((prev) => [...prev, botMessage]);
        } catch (error) {
            const errorMessage = { sender: 'bot', text: 'Something went wrong. Please try again later.' };
            setMessages((prev) => [...prev, errorMessage]);
        }
        setInput('');
    };

    const handleInputChange = (e) => {
        setInput(e.target.value);
    };

    const handleKeyPress = (e) => {
        if (e.key === 'Enter') {
            sendMessage();
        }
    };

    return (
        <div className='chatbot-wrapper fixed bottom-[170px] right-2 md:right-8 z-50'>
            {botOpen && (
                <div className={`bot-content`}>
                    <div className="header-bot">
                        <h3><div className='img-bot' style={{ backgroundImage: 'url(/user-robot.jpg)' }}></div> BITS Boston Information Technology 👋</h3>
                    </div>
                    <div className='bot-inner-content'>
                        <div className='message'>
                            <div className='img-bot' style={{ backgroundImage: 'url(/user-robot.jpg)' }}></div>
                            <p>Welcome to BITS Boston Information Technology — AWS and web development services. How can we help you today?</p>
                        </div>
                        {messages.map((msg, index) => (
                            <div className={`message${msg.sender === 'user' ? ' user-msg' : ''}`} key={index}>
                                {msg.sender === 'user' ? null : <div className='img-bot' style={{ backgroundImage: 'url(/user-robot.jpg)' }}></div>}
                                <p>{msg.text}</p>
                            </div>
                        ))}
                    </div>
                    <input type="text" value={input} onChange={handleInputChange} onKeyPress={handleKeyPress} placeholder="Type your question..." />
                    <button onClick={sendMessage} className='send-btn'><svg className="w-6 h-6 text-gray-800 dark:text-white" aria-hidden="true" xmlns="http://www.w3.org/2000/svg" width="24" height="24" fill="currentColor" viewBox="0 0 24 24"><path fillRule="evenodd" d="M12 2a1 1 0 0 1 .932.638l7 18a1 1 0 0 1-1.326 1.281L13 19.517V13a1 1 0 1 0-2 0v6.517l-5.606 2.402a1 1 0 0 1-1.326-1.281l7-18A1 1 0 0 1 12 2Z" clipRule="evenodd" /></svg></button>
                </div>
            )}
            <div className='chatboot-btn-wrap' onClick={() => (setBotOpen(!botOpen))}>
                {botOpen ? <div className='close-bot'><svg className="w-6 h-6 text-gray-800 dark:text-white" aria-hidden="true" xmlns="http://www.w3.org/2000/svg" width="24" height="24" fill="none" viewBox="0 0 24 24"><path stroke="currentColor" strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M6 18 17.94 6M18 18 6.06 6" /></svg></div>
                    : (
                        <>
                            <div className='animate-border'></div>
                            <div className='chatbot-button' style={{ backgroundImage: 'url(/user-robot.jpg)' }}></div>
                        </>
                    )}
            </div>
        </div>
    );
}
