import "./SupportChart.css";
import { MdHeadset, MdHeadsetMic } from "react-icons/md";
import { FaWhatsapp } from "react-icons/fa";
import {  useEffect, useRef, useState } from "react";

export function SupportChat() {
  const [open, setOpen] = useState(false);
  const [messages, setMessages] = useState<{ sender: string; text: string; time: Date }[]>([]);
  const [input, setInput] = useState("");
  const messageEndRef = useRef<HTMLDivElement>(null);

  const sendMessage = () => {
    if (!input.trim()) return;

    setMessages((prev)=>[
      ...prev, 
      {
        sender: "user", 
        text: input,
        time:new Date()
      }

    ]);
    setInput("");
  };

  useEffect(() => {
    messageEndRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [messages]);

  return (
    <>
      {/* Floating chat button */}
      
        <button
          className="chat-fab"
          onClick={() => setOpen(prev=>!prev)}
        >
          <FaWhatsapp className="whatsapp-icon" size={30} />
        </button>
    

      {/* Chat box */}
      {open && (
        <div className="support-chat">
          <div className="support-header">
            <div className="header-left">
              <div className="avatar">
                <MdHeadsetMic size={9} />
              </div>
              <div>
            <span className="title">Support</span>
            <p className="subheading">Typically replies within 5 minutes</p>
            </div>
            </div>
            <button
              className="close-btn"
              onClick={() => setOpen(false)}
            >
              ×
            </button>
          </div>

          <div className="support-body">
            <div className="intro-message">
              <p>Hello!  👋</p>
              <br/>
              <p>What can we do for you?</p>
              
              

              <div className="intro-time">
                {new Date().toLocaleTimeString([], {
                  hour: '2-digit', 
                  minute:'2-digit',
                  })}
              </div>
            
            </div>
            {messages.map((msg, i) => (
              <div
                key={i}
                className={`message ${msg.sender}`}
              >
                {msg.sender === "support" && (
                  <div className="support-label">Support</div>
                )}
                <div className="message-text">{msg.text}</div>
                {msg.sender === "support" && (
                  <small>{msg.time.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}</small>
                )}
              </div>
            ))}
            <div ref={messageEndRef} />
          </div>

          <div className="support-footer">
            <input 
            type="text" 
            placeholder="Type a message" 
            value={input}
            onChange={(e) => setInput(e.target.value)}
            onKeyDown={(e)=>
              e.key === "Enter" && sendMessage()
            }
            />
            <button 
            className="send-btn"
            onClick={sendMessage}
            >
              Send
              </button>
          </div>
        </div>
      )}
    </>
  );
}

function trim() {
  throw new Error("Function not implemented.");
}
