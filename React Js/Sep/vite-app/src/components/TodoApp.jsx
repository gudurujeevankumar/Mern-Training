import { useState } from "react"
import DisplayTasks from "./DisplayTasks"
import FormDisplay from "./FormDisplay"
import Navbar from "./Navbar"
import Stats from "./Stats"


function TodoApp() {

  let Listitems = [
  { id: 101,createdOn: "10/10/2026 12:00 PM", inputtext: "Task1", dis: "Lorem ipsum dolor sit amet.", ischecked: false },
  { id: 102,createdOn: "10/10/2026 12:00 PM", inputtext: "Task2", dis: "Lorem ipsum dolor sit amet.", ischecked: true },
  { id: 103,createdOn: "10/10/2026 12:00 PM", inputtext: "Task3", dis: "Lorem ipsum dolor sit amet.", ischecked: false }]
  const [item, setItem] = useState(Listitems)

  function handlinginput(data) {
    setItem(prevItems => [
      ...prevItems,
      {
        id: Math.trunc(Math.random()*1000),
        inputtext: data.inputtext,
        dis: data.dis,
        ischecked: false
      }
    ]);
  }

  function onToggle(id){
    console.log(id);
    setItem(prev => prev.map(ele => ele.id === id ? { ...ele, ischecked: !ele.ischecked } : ele ) )
  }

  function onDelete(id){
    console.log(id);
    setItem(prev => prev.filter(ele => ele.id !== id));
  }

  return (
    <>
      <Navbar count={item.length} />
      <FormDisplay display={handlinginput} />
      <DisplayTasks tasks={item} onToggle = {onToggle} onDelete={onDelete}/>
      <Stats count = {item.length}/>
    </>
  )
}

export default TodoApp
