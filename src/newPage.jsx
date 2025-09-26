import { useEffect, useState } from "react";
import './Design.css';
import { Link, useParams } from "react-router-dom";

function Page() {

  const [name, setName] = useState("");

  const [read, setRead] = useState([]);

  const { objectId } = useParams();

  

  console.log(objectId);


  function add() {

    const newName = {

      name: name,
      listId: objectId,
      active: true,

    }

    const options = {

      headers: {

        "X-Parse-Application-Id" : "DafCQHthgsiClHheavId9VjgzgMcZjBwY9JJdF6A",

        "X-Parse-REST-API-Key" : "oCKGGQ60vl2uACZbpCYJK1kjHCHBILfftenMACIE",

        "Content-Type" : "application/json",
      },

      method: "Post",
      body: JSON.stringify(newName),

    }

    fetch("https://parseapi.back4app.com/classes/Todos", options)
      .then(addins => addins.json())
      .then((s) => { setName(""); readList()})

  }

  function readList() {

    const options = {

      headers: {

        "X-Parse-Application-Id" : "DafCQHthgsiClHheavId9VjgzgMcZjBwY9JJdF6A",

        "X-Parse-REST-API-Key" : "oCKGGQ60vl2uACZbpCYJK1kjHCHBILfftenMACIE",

      },

      method: "GET",
    }

    fetch(`https://parseapi.back4app.com/classes/Todos?where={"listId":"${objectId}"}`, options)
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

    fetch(`https://parseapi.back4app.com/classes/Todos/${objectId}`, options)
      .then((r) => { alert(r); readList()})

  }

  function updateList(todo) {

    console.log(todo);

    delete todo.createdAt;
    delete todo.updatedAt;
    
    if (todo.active == false) {
      todo.active = true;
    } else {
      todo.active = false;
    }

    const options = {

      headers: {

        "X-Parse-Application-Id" : "DafCQHthgsiClHheavId9VjgzgMcZjBwY9JJdF6A",

        "X-Parse-REST-API-Key" : "oCKGGQ60vl2uACZbpCYJK1kjHCHBILfftenMACIE",

        "Content-Type" : "application/json",

      },

      method: "PUT",
      body: JSON.stringify(todo),

    }

    fetch(`https://parseapi.back4app.com/classes/Todos/${objectId}`, options)
      .then(addins => addins.json())
      .then((L) => alert("Es hat geklappt!"))

  }

  return (

    <div className="windows">

      <div className="m-4">

        <div>

          {read.results?.map((todolist, index) => <li key={index}>{todolist.name} &nbsp; <label><input onClick={() => updateList(todolist)} type="checkbox"></input></label> <button onClick={() => deletListe(todolist.objectId)}>Delete</button></li>)}

          <br />

          <input type="Text" onChange={(e) => setName(e.target.value)} value={name} />

          <button onClick={add}>Add</button>

        </div>

        <br />

        <Link className="alink" to='/'>Back</Link>

      </div>

    </div>
  );
}

export default Page;