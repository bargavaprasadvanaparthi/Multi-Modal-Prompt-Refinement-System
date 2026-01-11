import React, { useState } from "react";
import "./PromptGenerator.css";

function PromptGenerator() {
  const [promptText, setPromptText] = useState("");
  const [file, setFile] = useState(null);
  const [outputText, setOutputText] = useState("");

  const handleSubmit = async (e) => {
    e.preventDefault();

    const formData = new FormData();
    formData.append("prompt", promptText);
    if (file) formData.append("promptFile", file);

    const response = await fetch("http://localhost:5000/api/refine", {
      method: "POST",
      body: formData
    });

    const data = await response.json();

    if (data.alert) {
    alert("Due to Node.js v22 compatibility constraints, automatic PDF text extraction is not supported. Please upload a .txt file.");
  }

  if(data.multipleDomains){
    alert("Multiple product domains detected.generating prompt for only one domain.");
  }


        const formatted = `
    PRODUCT INTENT:
    ${data.product_intent || "Not specified"}

    FUNCTIONAL REQUIREMENTS:
    ${data.functional_requirements ? data.functional_requirements.join(", ") : "Not specified"}

    TECHNICAL REQUIREMENTS:
    ${data.technical_requirements ? data.technical_requirements.join(", ") : "Not specified"}

    ASSUMPTIONS:
    ${data.assumptions ? data.assumptions.join(", ") : "None"}

    MISSING INFORMATION:
    ${data.missing_information ? data.missing_information.join(", ") : "None"}
    `.trim();

        setOutputText(formatted);
      };

  const copyToClipboard = () => {
    navigator.clipboard.writeText(outputText);
    alert("Copied!");
  };

  return (
    <div>
      <h1>Prompt Generator AI</h1>

      {/* INPUT CONTAINER */}
      <form onSubmit={handleSubmit}>
        <div id="container">
          <input
            type="text"
            placeholder="what you wanna build"
            value={promptText}
            onChange={(e) => setPromptText(e.target.value)}
          />

          <input
            type="file"
            accept="image/*,.pdf"
            onChange={(e) => setFile(e.target.files[0])}
          />

          <button type="submit">Send</button>
         
        </div>
      </form>

      {/* OUTPUT CONTAINER – SAME CSS */}
      {outputText && (
        <div id="outPutcontainer" style={{ marginTop: "20px" }}>
          <textarea
            value={outputText}
            readOnly
            style={{
              width: "100%",
              height: "300px",
              resize: "none"
            }}
          /><br />
          <button onClick={copyToClipboard}>Copy</button>
        </div>
      )}
    </div>
  );
}

export default PromptGenerator;
