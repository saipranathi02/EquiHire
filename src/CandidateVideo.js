import React, { useRef, useEffect } from "react";

const CandidateVideo = () => {
  const videoRef = useRef();

  useEffect(() => {
    navigator.mediaDevices
      .getUserMedia({ video: true, audio: false })
      .then((stream) => {
        if (videoRef.current) {
          videoRef.current.srcObject = stream;
        }
      })
      .catch((err) => console.error("Camera access error:", err));
  }, []);

  return (
    <video
      ref={videoRef}
      autoPlay
      muted
      style={{
        width: "250px",
        height: "250px",
        borderRadius: "50%",
        objectFit: "cover",
        border: "4px solid #1f3c88",
      }}
    />
  );
};

export default CandidateVideo;
