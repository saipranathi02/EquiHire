import React from "react";

const TextToSpeech = ({ text }) => {
  const handleSpeak = () => {
    if ("speechSynthesis" in window) {
      window.speechSynthesis.cancel();
      const utterance = new SpeechSynthesisUtterance(text);
      utterance.lang = "en-US";
      utterance.rate = 1;
      utterance.pitch = 1;
      window.speechSynthesis.speak(utterance);
    } else {
      alert("Sorry, your browser does not support text-to-speech.");
    }
  };

  return (
    <button onClick={handleSpeak} className="tts-btn" aria-label="Read Aloud">
      🔊 Read Aloud
    </button>
  );
};

export default TextToSpeech;
