import { useEffect, useState } from "react";
import './Design.css';
import { Link } from "react-router-dom";


function App() {

  const [name, setName] = useState("");

  const [read, setRead] = useState([]); 


  function add() {

    const newName = {

      name: name,

    }

    const options = {

      headers: {

        "X-Parse-Application-Id": "DafCQHthgsiClHheavId9VjgzgMcZjBwY9JJdF6A",

        "X-Parse-REST-API-Key": "oCKGGQ60vl2uACZbpCYJK1kjHCHBILfftenMACIE",

        "Content-Type": "application/json",
      },

      method: "Post",
      body: JSON.stringify(newName),
    }

    fetch("https://parseapi.back4app.com/classes/Lists", options)
      .then(addins => addins.json())
      .then((s) => {setName(""); readList()})

  }  

  function readList() {

    const options = {

      headers: {

        "X-Parse-Application-Id": "DafCQHthgsiClHheavId9VjgzgMcZjBwY9JJdF6A",

        "X-Parse-REST-API-Key": "oCKGGQ60vl2uACZbpCYJK1kjHCHBILfftenMACIE",

      },

      method: "GET",
    }

    fetch("https://parseapi.back4app.com/classes/Lists", options)
      .then(addins => addins.json())
      .then((L) => setRead(L))

  }

  useEffect(readList, []);

  console.log(read);

  function deletListe(objectId) {

    const options = {

      headers: {

        "X-Parse-Application-Id" : "DafCQHthgsiClHheavId9VjgzgMcZjBwY9JJdF6A",

        "X-Parse-REST-API-Key" : "oCKGGQ60vl2uACZbpCYJK1kjHCHBILfftenMACIE",

      },

      method: "DELETE"

    }

    fetch(`https://parseapi.back4app.com/classes/Lists/${objectId}`, options)
      .then((r) => {alert(r); readList()})      

  }

  return (

    <div className="windows">

      <label className="m-4">The List:</label>

      <div className="m-4">

        <div>

          {read.results?.map((todolist, index) => <li key={index}>{todolist.name} &nbsp; <Link className="alink" to={'newPage/' + todolist.objectId}>Open</Link><button onClick={() => deletListe(todolist.objectId)}>Delete</button></li>)}

          <br/>

          <input className="m" type="Text" onChange={(e) => setName(e.target.value)} value={name}/>          

          <button onClick={add}>Add</button>          

        </div>

      </div>      

    </div>
  );
}

export default App;
