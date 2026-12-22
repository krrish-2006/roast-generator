import { useState, useEffect } from "react";
import "./App.css";
import "./RoastForm"
import RoastForm from "./RoastForm";
import roastTemplates from "./roastTemplates.js";


function App() {
  const [name, setName] = useState("");
  const [roasts, setRoasts] = useState(() => { 
    const savedData = localStorage.getItem("roasts");
    if (savedData !== null) {
      return JSON.parse(savedData);
    }
    return [];
   });
  useEffect(() => {
    // Save roasts to localStorage here
    localStorage.setItem("roasts", JSON.stringify(roasts));
  }, [roasts]);


  function handleRoast(){
    if(name == ""){
      alert("Please enter your name!");
      return;
    }
      let randomIndex = Math.floor(Math.random() * roastTemplates.length);
      let chosenTemplate = roastTemplates[randomIndex];
      let roastText = chosenTemplate.replace("{name}", name);
      const newRoast = {
        id: Date.now(),
        text: roastText
      };
      setRoasts([...roasts, newRoast]);
      setName("");
  }
  return (
    <>
      <h1>Compliment Generator🤍</h1>
      <RoastForm name={name} setName={setName} handleRoast={handleRoast} />
      <div>
        {roasts.map((roast) => (
          <p key={roast.id}>{roast.text}</p>
        ))}
      </div>
    </>
  );
}
export default App;