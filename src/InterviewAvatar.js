import React, { useState } from "react";

const InterviewAvatar = ({ question }) => {
  const [isSpeaking, setIsSpeaking] = useState(false);

  const handleAsk = () => {
    if ("speechSynthesis" in window) {
      window.speechSynthesis.cancel();
      const utterance = new SpeechSynthesisUtterance(question);
      utterance.lang = "en-US";
      utterance.rate = 1;
      utterance.pitch = 1;
      setIsSpeaking(true);
      utterance.onend = () => setIsSpeaking(false);
      window.speechSynthesis.speak(utterance);
    }
  };

  return (
    <div style={{ textAlign: "center" }}>
      <video
        src="/avatar.mp4"
        autoPlay
        muted
        loop
        style={{
          width: "250px",
          height: "250px",
          borderRadius: "50%",
          objectFit: "cover",
          border: isSpeaking ? "4px solid #1f3c88" : "4px solid gray",
        }}
      />
      <p style={{ marginTop: "10px", color: "white" }}>
        {isSpeaking ? "👄 Asking question..." : "🙂 Ready"}
      </p>
      <button onClick={handleAsk} className="submit-btn">
        🎤 Ask Question
      </button>
    </div>
  );
};

export default InterviewAvatar;
