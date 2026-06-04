import { useEffect, useState } from "react";
import io from "socket.io-client";

const socket = io("http://localhost:3000");

const Chat = ({ user }) => {
  const [message, setMessage] = useState("");
  const [messages, setMessages] = useState([]);

  const sendMessage = (e) => {
    e.preventDefault();

    if (!message.trim()) return;

    socket.emit("message", {
      message,
      name: user.name,
      profilePic: user.profilePic,
    });

    setMessage("");
  };

  useEffect(() => {
    socket.on("welcome", (data) => {
      setMessages((prev) => [...prev, data]);
    });

    return () => {
      socket.off("welcome");
    };
  }, []);

  return (
    <div className="h-screen bg-[#ece5dd] flex justify-center items-center">
      <div className="w-full max-w-5xl h-[95vh] bg-white shadow-xl rounded-lg flex flex-col">

        {/* Header */}
        <div className="bg-green-600 text-white p-4 flex items-center gap-3">
          <img
            src={user.profilePic}
            alt=""
            className="w-12 h-12 rounded-full object-cover"
          />

          <div>
            <h1 className="font-bold text-lg">{user.name}</h1>
            <p className="text-sm">Online</p>
          </div>
        </div>

        {/* Messages */}
        <div className="flex-1 overflow-y-auto p-4 space-y-4 bg-[#efeae2]">

          {messages.map((msg, index) => {
            const myMessage = msg.sender === socket.id;

            return (
              <div
                key={index}
                className={`flex ${
                  myMessage
                    ? "justify-end"
                    : "justify-start"
                }`}
              >
                <div className="flex items-end gap-2">

                  {!myMessage && (
                    <img
                      src={msg.profilePic}
                      alt=""
                      className="w-10 h-10 rounded-full object-cover"
                    />
                  )}

                  <div
                    className={`max-w-xs px-4 py-2 rounded-xl shadow ${
                      myMessage
                        ? "bg-green-300"
                        : "bg-white"
                    }`}
                  >
                    <p className="font-bold text-sm">
                      {msg.name}
                    </p>

                    <p>{msg.message}</p>
                  </div>

                  {myMessage && (
                    <img
                      src={msg.profilePic}
                      alt=""
                      className="w-10 h-10 rounded-full object-cover"
                    />
                  )}
                </div>
              </div>
            );
          })}
        </div>

        {/* Input */}
        <form
          onSubmit={sendMessage}
          className="border-t bg-white p-4 flex gap-3"
        >
          <input
            type="text"
            placeholder="Type a message..."
            value={message}
            onChange={(e) => setMessage(e.target.value)}
            className="flex-1 border p-3 rounded-full outline-none"
          />

          <button
            type="submit"
            className="bg-green-500 text-white px-8 rounded-full"
          >
            Send
          </button>
        </form>
      </div>
    </div>
  );
};

export default Chat;