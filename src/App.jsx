import { useState } from "react";
import "./App.css";

export default function App() {
  const [display, setDisplay] = useState("ENTER CODE");
  const [savedPin, setSavedPin] = useState("1234");
  
  // "idle" = normal mode
  // "verify_old" = waiting for user to enter current PIN
  // "enter_new" = waiting for user to enter the new PIN
  const [pinChangeStage, setPinChangeStage] = useState("idle");

  const handleClick = (value) => {
    const systemMessages = [
      "ENTER CODE",
      "Jose Miguel Garcia",
      "C-PEITEL3",
      "PIN CORRECT",
      "PIN INCORRECT",
      "ENTER NEW PIN",
      "ENTER CURRENT PIN",
      "PIN SAVED",
      "INVALID PIN",
      "INVALID LENGTH"
    ];

    switch (value) {
      case "RESET":
        setDisplay("ENTER CODE");
        setPinChangeStage("idle");
        break;

      case "NAME":
        setDisplay("Jose Miguel Garcia");
        setPinChangeStage("idle");
        break;

      case "SUBJ":
        setDisplay("C-PEITEL3");
        setPinChangeStage("idle");
        break;

      case "PIN":
        // Step 1: Start the process by asking for the OLD pin
        setPinChangeStage("verify_old");
        setDisplay("ENTER CURRENT PIN");
        break;

      case "ENTER":
        if (pinChangeStage === "verify_old") {
          // Step 2: Validate the old PIN
          if (display === savedPin) {
            setPinChangeStage("enter_new");
            setDisplay("ENTER NEW PIN");
          } else {
            setDisplay("INVALID PIN");
            setPinChangeStage("idle"); // Reset if they got it wrong
          }
        } 
        else if (pinChangeStage === "enter_new") {
          // Step 3: Save the NEW PIN with Validation (4-8 digits)
          
          // Check if user is trying to submit a system message or empty text
          if (systemMessages.includes(display)) {
             setDisplay("INVALID INPUT");
             setPinChangeStage("idle");
             return;
          }

          // Check for Length (Must be 4 to 8 digits)
          if (display.length < 4 || display.length > 8) {
            setDisplay("INVALID LENGTH");
            setPinChangeStage("idle");
            return;
          }

          // If valid:
          setSavedPin(display);
          setDisplay("PIN SAVED");
          setPinChangeStage("idle");
        } 
        else {
          // Normal Mode: Check if PIN is correct to unlock
          if (display === savedPin) {
            setDisplay("PIN CORRECT");
          } else {
            setDisplay("PIN INCORRECT");
          }
        }
        break;

      default:
        // Handle typing numbers (0-9)
        // If the current display shows a system message, clear it first
        if (systemMessages.includes(display)) {
          setDisplay(value); 
        } else {
          // Prevent typing more than 8 digits visibly (optional, but good UX)
          if (display.length < 8) {
            setDisplay(display + value);
          }
        }
        break;
    }
  };

  return (
    <div className="container">
      <div className="keypad">
        <div id= "title"><h2>Security System</h2></div>
        <div className="display-screen">
          <span className="display-text">{display}</span>
        </div>

        <div className="row">
          <button onClick={() => handleClick("7")}>7</button>
          <button onClick={() => handleClick("8")}>8</button>
          <button onClick={() => handleClick("9")}>9</button>
        </div>

        <div className="row">
          <button onClick={() => handleClick("4")}>4</button>
          <button onClick={() => handleClick("5")}>5</button>
          <button onClick={() => handleClick("6")}>6</button>
        </div>

        <div className="row">
          <button onClick={() => handleClick("1")}>1</button>
          <button onClick={() => handleClick("2")}>2</button>
          <button onClick={() => handleClick("3")}>3</button>
        </div>

        <div className="row">
          <button className="action-btn" onClick={() => handleClick("RESET")}>RESET</button>
          <button onClick={() => handleClick("0")}>0</button>
          <button className="action-btn" onClick={() => handleClick("ENTER")}>ENTER</button>
        </div>

        <div className="row">
          <button className="action-btn" onClick={() => handleClick("NAME")}>NAME</button>
          <button className="action-btn" onClick={() => handleClick("SUBJ")}>SUBJ</button>
          <button className="action-btn" onClick={() => handleClick("PIN")}>PIN</button>
        </div>
      </div>
    </div>
  );
}