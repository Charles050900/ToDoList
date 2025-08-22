import React, { useState } from 'react'
import './App.css'
const App = () => {
    let [toDo, setToDo] = useState("")
    let [toDoList, setToDoList] = useState([])
    let arr = ["HTML", "CSS", "JS", "React", "Java", "Hibernate", "Spring", "SpringBoot", "SQL"]
    let deleteToDo = (index) => {
        let updatedtodo = toDoList.filter((e, i) => {
            return i !== index
        })
        setToDoList(updatedtodo)
    }
    return (
        <div className='outer'>
            <h1>Todo List</h1>
            <div className="search">
                <input type="text" value={toDo} onChange={(e) => { setToDo(e.target.value) }} />
                <button className='searchbutton' onClick={() => { toDo.trim().length > 0 && setToDoList([...toDoList, toDo]); setToDo("") }}>Add</button>
            </div>
            <div className="inner">
                {
                    toDoList.map((ele, ind) => {
                        return (
                            <div key={ind} className="list"> {ele} <button className='delete' onClick={() => deleteToDo(ind)}>Delete</button></div>
                        )
                    })
                }
            </div>
        </div>
    )
}
export default App