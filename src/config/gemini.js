// const GEMINI_API_KEY="AIzaSyDnzy2NZ1sc7bDE7Hdb3GwgJ2JrfFh95CE"
// import { GoogleGenAI } from "@google/genai";
// import mime from "mime";

// async function main(prompt) {
//   const ai = new GoogleGenAI({
//     apiKey: "AIzaSyDnzy2NZ1sc7bDE7Hdb3GwgJ2JrfFh95CE",
//   });

//   const config = {
//     responseModalities: ["IMAGE", "TEXT"],
//   };

//   const model = "gemini-2.5-flash-image-preview";

//   const contents = [
//     {
//       role: "user",
//       parts: [{ text: prompt }],
//     },
//   ];

//   const response = await ai.models.generateContentStream({
//     model,
//     config,
//     contents,
//   });

//   let finalText = "";
//   let files = [];
//   let fileIndex = 0;

//   for await (const chunk of response) {
//     if (!chunk.candidates?.[0]?.content?.parts) continue;

//     if (chunk.candidates[0].content.parts[0].inlineData) {
//       const inlineData = chunk.candidates[0].content.parts[0].inlineData;

//       const fileName = `output_${fileIndex++}`;
//       const fileExtension = mime.getExtension(inlineData.mimeType || "") || "png";

//       const byteArray = Uint8Array.from(atob(inlineData.data), (c) =>
//         c.charCodeAt(0)
//       );
//       const blob = new Blob([byteArray], { type: inlineData.mimeType });

//       const url = URL.createObjectURL(blob);
//       const a = document.createElement("a");
//       a.href = url;
//       a.download = `${fileName}.${fileExtension}`;
//       a.click();
//       URL.revokeObjectURL(url);
//     } else {
//       console.log(chunk.text);
//     }
//   }
// }

// export default main;

// import { GoogleGenAI } from "@google/genai";
// import mime from "mime";

// async function main(prompt) {
//   const ai = new GoogleGenAI({
//     // apiKey: "AIzaSyDnzy2NZ1sc7bDE7Hdb3GwgJ2JrfFh95CE",

//     apiKey: "AIzaSyDXyqKr9axKO7t_tGOZuitbu0JC4q72NPk",
//     // ✅ directly use it
//   });

//   const config = { responseModalities: ["IMAGE", "TEXT"] };
//   // const model = "gemini-2.5-flash-image-preview";
//   const model = "gemini-1.5-flash";

//   const contents = [{ role: "user", parts: [{ text: prompt }] }];

//   const response = await ai.models.generateContentStream({
//     model,
//     config,
//     contents,
//   });

//   let finalText = "";
//   let files = [];
//   let fileIndex = 0;

//   for await (const chunk of response) {
//     if (!chunk.candidates?.[0]?.content?.parts) continue;

//     const part = chunk.candidates[0].content.parts[0];

//     if (part.inlineData) {
//       // 🔹 image/binary case
//       const fileExtension =
//         mime.getExtension(part.inlineData.mimeType || "") || "png";
//       const byteArray = Uint8Array.from(atob(part.inlineData.data), (c) =>
//         c.charCodeAt(0)
//       );
//       const blob = new Blob([byteArray], { type: part.inlineData.mimeType });

//       const url = URL.createObjectURL(blob);
//       files.push({
//         url,
//         name: `output_${fileIndex++}.${fileExtension}`,
//       });
//     } else if (part.text) {
//       // 🔹 text case
//       finalText += part.text;
//       console.log(finalText)
//     }
//   }

//   // return { text: finalText, files };
//   return finalText;
// }

// export default main;

import { GoogleGenAI } from "@google/genai";
import mime from "mime";

async function main(prompt) {
  const ai = new GoogleGenAI({
    apiKey: "AIzaSyDXyqKr9axKO7t_tGOZuitbu0JC4q72NPk",
  });

  const config = { responseModalities: ["TEXT"] };
  const model = "gemini-1.5-flash";

  const contents = [{ role: "user", parts: [{ text: prompt }] }];

  const response = await ai.models.generateContentStream({
    model,
    config,
    contents,
  });

  let finalText = "";

  for await (const chunk of response) {
    if (!chunk.candidates?.[0]?.content?.parts) continue;

    const part = chunk.candidates[0].content.parts[0];

    if (part.text) {
      finalText += part.text;
      // console.log(finalText);
    }
  }

  return finalText;
}

export default main;
