"use client";
import { useEffect, useState } from "react";
import { api } from "@/lib/api";

export default function MessagesPage() {
  const [inbox, setInbox] = useState<any[]>([]);
  const [activeChat, setActiveChat] = useState<any>(null);
  const [messages, setMessages] = useState<any[]>([]);
  const [newMessage, setNewMessage] = useState("");

  // 1. جلب قائمة المحادثات (Inbox)
  useEffect(() => {
    api.get("/messages/inbox").then((res) => setInbox(res.data.data));
  }, []);

  // 2. إرسال رسالة
  const handleSendMessage = async () => {
    if (!activeChat || !newMessage.trim()) return;
    
    await api.post("/messages", {
      receiver_id: activeChat.sender_id,
      content: newMessage
    });
    setNewMessage("");
   
  };

  return (
    <div className="p-6 lg:p-8 flex flex-col gap-4 w-full max-w-[1600px] mx-auto h-[calc(100vh-90px)]">
      
      {/* Header */}
      <div className="shrink-0">
        <h1 className="text-3xl font-bold text-[#141033] mb-1">Messages</h1>
        <p className="text-gray-500 text-sm">Connect and communicate with your learning community.</p>
      </div>

      <div className="flex-1 flex flex-col xl:flex-row gap-6 min-h-0 mt-2">
        
        {/* Column 1: Chat List (Dynamic) */}
        <div className="w-full xl:w-[340px] bg-white rounded-2xl shadow-sm border border-gray-100 flex flex-col overflow-hidden">
          <div className="flex-1 overflow-y-auto p-2 flex flex-col gap-1">
            {inbox.map((msg) => (
              <div 
                key={msg.id} 
                onClick={() => setActiveChat(msg)}
                className={`flex gap-3 p-3 rounded-xl cursor-pointer ${activeChat?.id === msg.id ? 'bg-[#F8F5FF]' : 'hover:bg-gray-50'}`}
              >
                <div className="w-10 h-10 rounded-full bg-purple-600 flex items-center justify-center text-white font-bold text-xs">
                  {msg.sender.name.charAt(0)}
                </div>
                <div className="flex-1 min-w-0">
                  <h4 className="text-sm font-bold truncate">{msg.sender.name}</h4>
                  <p className="text-xs text-gray-500 truncate">{msg.content}</p>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Column 2: Chat Area (Dynamic Content) */}
        <div className="flex-1 bg-white rounded-2xl shadow-sm border border-gray-100 flex flex-col min-w-0 overflow-hidden">
          {activeChat ? (
            <>
              {/* Chat Messages */}
              <div className="flex-1 overflow-y-auto p-6 flex flex-col gap-4">
                 <div className="bg-white border p-3 rounded-lg text-xs self-start">{activeChat.content}</div>
              </div>
              
              {/* Input Area */}
              <div className="p-4 border-t flex gap-3">
                <input 
                  value={newMessage}
                  onChange={(e) => setNewMessage(e.target.value)}
                  className="flex-1 h-[45px] rounded-full bg-gray-50 border px-5 outline-none"
                  placeholder="Type a message..."
                />
                <button onClick={handleSendMessage} className="w-[45px] h-[45px] rounded-full bg-[#602AEA] text-white">
                  <i className="fa-regular fa-paper-plane"></i>
                </button>
              </div>
            </>
          ) : (
            <div className="flex-1 flex items-center justify-center text-gray-400">Select a chat to start</div>
          )}
        </div>
      </div>
    </div>
  );
}