import { createContext, useState } from "react";
import main from "../config/gemini";
import { use } from "react";

export const Context = createContext();

const ContextProvider = (props) => {
  const [input, setInput] = useState("");
  const [recentPrompt, setRecentPrompt] = useState("");
  const [prevPrompts, setPrevPrompts] = useState([]);
  const [showResult, setShowResult] = useState(false);
  const [loading, setLoading] = useState(false);
  const [resultData, setResultData] = useState("");
  const [error,setError]=useState(null)

  const delayPara = (nextWord, idx) => {
    setTimeout(() => setResultData((prev) => prev + " " + nextWord), 75 * idx);
  };

  const newChat = () => {
    setLoading(false);
    setShowResult(false);
  };

  const onSent = async (prompt) => {
    if (loading) return; // Prevent multiple requests
    const query=prompt ||input
    setResultData("");
    setLoading(true);
    setShowResult(true);
    setRecentPrompt(query);
    setPrevPrompts((prev) => [query,...prev]);
    setInput("");
    try {
       const res = await main(query);
    let responseArray = res.split("**");
    let newRes = "";
    for (let i = 0; i < responseArray.length; i++) {
      if (i === 0 || i % 2 !== 1) {
        newRes += responseArray[i];
      } else {
        newRes += "<strong>" + responseArray[i] + "</strong>";
      }
    }
    let finalRes = newRes.split("*").join("</br>");

    const words = finalRes.split(" ");

    words.forEach(delayPara);
      
    } catch (error) {
      setError(error)
      console.log(error)
    }
   finally{setLoading(false);}

    
  };

  const contextValue = {
    input,
    setInput,
    onSent,
    showResult,
    recentPrompt,
    resultData,
    loading,
    prevPrompts,
    newChat,
    error,
  };
  return (
    <Context.Provider value={contextValue}>{props.children}</Context.Provider>
  );
};
export default ContextProvider;
