import "./Main.css";
import { assets } from "../../assets/assets";
import React, { useContext } from "react";
import { Context } from "../../context/Context";

const Main = () => {
  const {
    input,
    setInput,
    onSent,
    showResult,
    recentPrompt,
    resultData,
    loading,
    error,
  } = useContext(Context);
  return (
    <div className="main">
      <nav>
        <p>Gemini</p>
        <img src={assets.user_icon} alt="" />
      </nav>
      <div className="main-container">
        {!showResult ? (
          <>
            <div className="greet">
              <p>
                <span>Hello Dear,</span>
              </p>
              <p>How can I help you?</p>
            </div>
            <div className="cards" onClick={(e) => onSent(e.target.innerText)}>
              <div className="card">
                <p>First five line of Indian national anthem.</p>
                <img src={assets.compass_icon} alt="" />
              </div>
              <div className="card">
                <p>Give me a surprising facts about octopuses.</p>
                <img src={assets.bulb_icon} alt="" />
              </div>
              <div className="card">
                <p>What is the capital of Japan?</p>
                <img src={assets.message_icon} alt="" />
              </div>
              <div className="card">
                <p>Tell me a surprising science fact.</p>
                <img src={assets.code_icon} alt="" />
              </div>
            </div>
          </>
        ) : (
          <div className="result">
            <div className="result-title">
              <img src={assets.user_icon} alt="" />
              <p>{recentPrompt}</p>
            </div>
            <div className="result-data">
              <img src={assets.gemini_icon} alt="" />
              {loading ? (
                <div className="loader">
                  <hr />
                  <hr />
                  <hr />
                </div>
              ) : error ? (
                <p className="error">
                  You exceeded your current quota, please check your plan and billing details.
                </p>
              ) : (
                <p dangerouslySetInnerHTML={{ __html: resultData }} />
              )}
            </div>
          </div>
        )}

        <div className="main-buttom">
          <div className="search-box">
            <input
              onChange={(e) => setInput(e.target.value)}
              value={input}
              type="text"
              placeholder="Ask anything"
              onKeyDown={(e) => {
                if (input.trim() && e.key === "Enter") {
                  onSent(input);
                }
              }}
            />
            <div>
              <img src={assets.gallery_icon} alt="" />
              <img src={assets.mic_icon} alt="" />
              {input.trim() && (
                <img onClick={() => onSent()} src={assets.send_icon} alt="" />
              )}
            </div>
          </div>
          <div className="buttom-info">
            Gemini is Google’s most advanced family of AI models, designed for
            reasoning, text generation, and multimodal tasks.
          </div>
        </div>
      </div>
    </div>
  );
};

export default Main;
