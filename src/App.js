import React, {  useCallback, useRef, useState, } from "react";

function App() {
  const [length, setLength] = useState(8);
  const [number, setNumber] = useState(false);
  const [character, setCharacter] = useState(false);
  const [password, setPassword] = useState("")
  const passwordRef = useRef(null)
  const passwordGenerator = useCallback(() => {
    let pass = ""
    let str = "ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz"
    if (number) str += "0123456789"
    if (character) str += "!@#$%^&*(){}[]~"
    for(let i = 1; i <= length ; i++){
    
      let character = Math.floor(Math.random() * str.length);
      pass += str.charAt(character)
    }
    setPassword(pass)

  }, [length, number, character]) 
  const resetPassword = useCallback(() => {
    setLength(8);
    setNumber(false);
    setCharacter(false);
    setPassword("");
  }, []);
  const copyPasswordToClipboard = useCallback(() => {
    passwordRef.current?.select();
    passwordRef.current?.setSelectionRange(0, password.length)
  
    window.navigator.clipboard.writeText(password)
  }, [password])
  

  return (
    <div className="w-full max-w-md mx-auto shadow-md rounded-lg px-4 text-orange-500 bg-gray-800 px-4 py-3 my-8">
      <h1 className="text-white text-center my-3">Password Generator</h1>
      <div className="flex shadow rounded-lg overflow-hidden mb-4">
        <input
          type="text"
          value={password}
          className="outline-none w-full py-1 px-3"
          placeholder="password"
          readOnly
          ref={passwordRef}
        />
        <button
          onClick={copyPasswordToClipboard}
          className="outline-none bg-blue-700 text-white px-3 py-1 shrink-0 hover:bg-blue-900 cursor-pointer"
        >
          Copy
        </button>
      </div>
      <div className="flex text-sm gap-x-2">
        <div className="flex items-center gap-x-1">
          <input
            type="range"
            min={8}
            max={45}
            value={length}
            className="cursor-pointer"
            onChange={(e) => {
              setLength(Number(e.target.value));
            }}
          />
          <label>Length: {length}</label>
        </div>
        <div className="flex items-center gap-x-1">
          <input
            type="checkbox"
            checked={number}
            id="numberInput"
            onChange={() => {
              setNumber((prev) => !prev);
            }}
          />
          <label htmlFor="numberInput">Numbers</label>
        </div>
        <div className="flex items-center gap-x-1">
          <input
            type="checkbox"
            checked={character}
            id="characterInput"
            onChange={() => {
              setCharacter((prev) => !prev);
            }}
          />
          <label htmlFor="characterInput">Characters</label>
        </div>
      </div>
      <div className="flex justify-center mt-6 mb-6 gap-4">
        <button
          onClick={passwordGenerator}
          className="bg-green-600 text-white px-3 py-1 rounded hover:bg-green-800"
        >
          Generate New Password
        </button>
        <button 
        onClick={resetPassword}
        
        className="bg-red-600 text-white px-3 py-1 rounded hover:bg-red-800">Reset</button>
      </div>
    </div>
  );
}

export default App;
