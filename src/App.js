import React, { useState } from "react";
import "./App.css";
import TextToSpeech from "./TextToSpeech";
import InterviewAvatar from "./InterviewAvatar";
import CandidateVideo from "./CandidateVideo";


function App() {
  const [activeTab, setActiveTab] = useState("translator");

  const jobDescription = `We are seeking a Software Engineer with strong problem-solving skills, 
  experience in backend systems, and a passion for accessibility.`;

  const interviewQuestion = "Tell me about a time when you solved a problem creatively.";
  const workplaceSummary =
    "This company has a strong inclusion policy and positive reviews about accessibility accommodations.";

  return (
    <div className="App">
      <h1 className="title">EquiHire – AI Career Coach</h1>

      {/* Tabs */}
      <div className="tabs">
        <button
          className={activeTab === "translator" ? "active" : ""}
          onClick={() => setActiveTab("translator")}
        >
          Inclusivity Translator
        </button>
        <button
          className={activeTab === "simulator" ? "active" : ""}
          onClick={() => setActiveTab("simulator")}
        >
          Interview Simulator
        </button>
        <button
          className={activeTab === "matcher" ? "active" : ""}
          onClick={() => setActiveTab("matcher")}
        >
          Workplace Matcher
        </button>
      </div>

      {/* Tab content */}
      <div className="content">
        {activeTab === "translator" && (
          <div>
            <h2>Inclusivity Translator</h2>
            <p>{jobDescription}</p>
            <TextToSpeech text={jobDescription} />
            <p className="note">
              ✨ Converts complex job descriptions into clear, literal language.
            </p>
          </div>
        )}

        {activeTab === "simulator" && (
          <div>
            <h2>Mock Interview</h2>
            <div className="video-call-ui">
              <InterviewAvatar question={interviewQuestion} />
              <div className="user-video-placeholder">
                <CandidateVideo />
                <p style={{ color: "white", marginTop: "10px" }}>You (Candidate)</p>
              </div>
            </div>
          </div>
        )}

        {activeTab === "matcher" && (
          <div>
            <h2>Workplace Culture Matcher</h2>
            <p>{workplaceSummary}</p>
            <div className="score">
              Supportiveness Score: <strong>8.5 / 10</strong>
            </div>
            <p className="note">
              💡 Analyzes company data for inclusivity and accessibility fit.
            </p>
          </div>
        )}
      </div>
    </div>
  );
}

export default App;
