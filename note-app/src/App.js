import React,{ useState } from 'react';
import "./App.css";
 function App() {
  const[input,setInput]=useState("");
  const[Notes,setNotes]=useState([]);
  const[editIndex,setEditIndex]=useState(null);

  const addNote=()=>{
    if(input.trim()==="") return;
    setNotes([...Notes,input]);
    setInput("");
  };
  const deleteNote=(index)=>{
    const updatedNotes= Notes.filter((_,i)=>i!==index);
    setNotes(updatedNotes);
    
  };
  const updateNote=()=>{
    const UpdatedNotes = [...Notes];
    UpdatedNotes[editIndex]=input;
    setNotes(UpdatedNotes);
    setEditIndex(null);
    setInput("");
  };
  return (
      <div className="Container">
      <h1>Notes App</h1>
      <div className="input-section">
      <input type="text" value={input} onChange={(e)=>setInput(e.target.value)} placeholder="Enter note here"/>
      <button onClick={editIndex !== null? updateNote:addNote}>
        {editIndex !== null? "Update":"Add"}
      </button>
      </div>
      
      <ul>
        {Notes.map((note,index)=>(
          <li key={index}>{note}
            <div className="note-buttons">
            <button className="delete-btn" onClick={()=>deleteNote(index)}>Delete</button>
            <button className="update-btn" onClick={()=>{setEditIndex(index); setInput(note);}}>Update</button></div></li>
          ))}
      </ul>
    </div>
  );
 }
 export default App;