import "./Sidebar.css";

import React, { useContext, useState } from "react";
import { assets } from "../../assets/assets";
import { Context } from "../../context/Context";

const Sidebar = () => {
  const { prevPrompts,newChat,onSent} = useContext(Context);

  const [extended, setExtended] = useState(true);

  return (
    <div>
      <div className="sidebar">
        <div className="topbar">
          <div onClick={() => setExtended((prev) => !prev)} className="menu">
            <img src={assets.menu_icon} alt="" />
          </div>
          <div onClick={()=>newChat()} className="newchat">
            <img src={assets.plus_icon} alt="" />
            {extended && <p>New Chat</p>}
          </div>
          {extended && (
            <div className="recent">
              <p>Recent</p>
              {prevPrompts?.map((item, idx) => {
                return (
                  <div key={idx} className="recentchat"  onClick={() => onSent(item)}>
                    <img src={assets.message_icon} alt="" />
                    <p className="">{item}...</p>
                  </div>
                );
              })}
            </div>
          )}
        </div>
        <div className="buttombar">
          <div className="recentchat">
            <img src={assets.question_icon} alt="" />
            {extended && <p>Help</p>}
          </div>
          <div className="recentchat">
            <img src={assets.history_icon} alt="" />
            {extended && <p>Activity</p>}
          </div>
          <div className="recentchat">
            <img src={assets.setting_icon} alt="" />
            {extended && <p>Settings</p>}
          </div>
        </div>
      </div>
    </div>
  );
};

export default Sidebar;
