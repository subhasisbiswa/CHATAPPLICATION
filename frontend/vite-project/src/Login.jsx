import { useState } from "react";

const Login = ({ setUser }) => {
  const [name, setName] = useState("");
  const [profilePic, setProfilePic] = useState("");

  const handleImage = (e) => {
    const file = e.target.files[0];

    if (!file) return;

    const reader = new FileReader();

    reader.onloadend = () => {
      setProfilePic(reader.result);
    };

    reader.readAsDataURL(file);
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    setUser({
      name,
      profilePic,
    });
  };

  return (
    <div className="h-screen flex justify-center items-center bg-slate-200">
      <form
        onSubmit={handleSubmit}
        className="bg-white p-8 rounded-xl shadow-lg w-[400px]"
      >
        <h1 className="text-3xl font-bold text-center mb-6">
          Join Chat
        </h1>

        <input
          type="text"
          placeholder="Enter Name"
          value={name}
          onChange={(e) => setName(e.target.value)}
          className="border w-full p-3 rounded mb-4"
        />

        <input
          type="file"
          accept="image/*"
          onChange={handleImage}
          className="w-full mb-4"
        />

        {profilePic && (
          <img
            src={profilePic}
            alt="preview"
            className="w-24 h-24 rounded-full object-cover mx-auto mb-4"
          />
        )}

        <button
          type="submit"
          className="w-full bg-green-500 text-white p-3 rounded"
        >
          Enter Chat
        </button>
      </form>
    </div>
  );
};

export default Login;