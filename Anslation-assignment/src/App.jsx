import React, { useState } from "react";
import "./App.css"
import Selector from "./components/Selector";
import Exporter from "./components/Exporter";

const App = () => {
  const [selector, setSelector] = useState("");
  const [data, setData] = useState([]);
  const [status, setStatus] = useState("Waiting for input...");

  const handleExtract = () => {
    if (window.chrome?.scripting) {
      try {
        chrome.scripting.executeScript(
          {
            target: { tabId: window.tabId || 0 },
            func: (sel) => {
              const els = Array.from(document.querySelectorAll(sel));
              return els.map((el) => el.innerText.trim()).filter(Boolean);
            },
            args: [selector],
          },
          (injectionResults) => {
            try {
              const result = injectionResults?.[0]?.result || [];
              setData(result);
              setStatus(
                result.length
                  ? ` Found ${result.length} items`
                  : "No items found"
              );
            } catch (err) {
              setStatus(" Extraction failed");
              console.error(err);
            }
          }
        );
      } catch (err) {
        console.error(err);
        setStatus(" Extraction error");
      }
    } else {
      // Dev mode fallback
      setData(["Demo Title", "Sample Heading", "Placeholder text"]);
      setStatus("⚡ Mock data (dev mode)");
    }
  };

  return (
    <div className="card">
      <div className="header">
        <h1 className="title"> Data Scraper</h1>
        <p className="sub">Select elements → Extract → Export CSV</p>
      </div>

      <div className="body">
        <Selector setSelector={setSelector} initial={selector} />

        <button className="btn primary" onClick={handleExtract}>
          Extract Data
        </button>

        <div className="status">{status}</div>

        {data.length > 0 && (
          <div className="results">
            <h3>Extracted Data</h3>
            <ul>
              {data.map((d, i) => (
                <li key={i}>{d}</li>
              ))}
            </ul>
            <Exporter data={data} />
          </div>
        )}
      </div>

      <div className="footer">
        <small>Built with React + Chrome Extension</small>
      </div>
    </div>
  );
};

export default App;
