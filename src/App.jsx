import Navbar from './components/Navbar'
import { useState, useEffect, useRef } from 'react'
import { v4 as uuidv4 } from 'uuid';
import { FaRegEdit } from "react-icons/fa";
import { MdDelete } from "react-icons/md";


function App() {
  const [todo, setTodo] = useState("")
  const [todos, setTodos] = useState([])
  const [showFinished, setshowFinished] = useState(true)

  const isFirstRender = useRef(true);

  useEffect(() => {
    let todoString = localStorage.getItem("todos");
    if (todoString) {
      setTodos(JSON.parse(todoString));
    }
  }, []);

  useEffect(() => {
    if (isFirstRender.current) {
      isFirstRender.current = false;
      return;
    }
    localStorage.setItem("todos", JSON.stringify(todos));
  }, [todos]);

  const toggleFinished = (e) => {
    setshowFinished(!showFinished)

  }


  const handleAdd = () => {
    if (todo.trim() === "") {
      alert("Todo cannot be empty");
      return;
    }
    setTodos([...todos, { id: uuidv4(), todo, isCompleted: false }])
    setTodo("")
    console.log(todos);
  }
  const handleChange = (e) => {
    setTodo(e.target.value)
  }

  const handleEdit = (e) => {
    let id = e.target.name;
    let editTodos = todos.filter(item =>
      item.id == id
    );
    setTodo(editTodos[0].todo)
    let newTodos = todos.filter(item => item.id !== id);
    setTodos(newTodos)
  }
  const handleDelete = (e) => {
    let id = e.target.name;
    let newTodos = todos.filter(item => item.id !== id);
    setTodos(newTodos);
  }
  const handleCheckbox = (e) => {
    let id = e.target.name;
    console.log(`The id is :${id}`);
    let index = todos.findIndex(item => {
      return item.id === id;
    })
    let newTodos = [...todos];
    newTodos[index].isCompleted = !newTodos[index].isCompleted
    setTodos(newTodos)
  }

  return (
    <>
      <Navbar />
      <div className='md:container mx-4  md:mx-auto bg-violet-200 my-5 rounded-xl p-5 min-h-[80vh] md:w-1/2'>
      <div className="font-extrabold text-center text-2xl">iTask - Manage all your Todos at one place</div>
        <div className="addtodo flex flex-col gap-4">
          <h2 className='text-lg font-bold'>Add a Todo</h2>
          <input onChange={handleChange} value={todo} className='w-full rounded-3xl px-3' type="text" name="" id="" />
          <button onClick={handleAdd} disabled={todo.trim() === ""} className='bg-[#ae33f8] px-3 rounded-full hover:bg-purple-500 text-white mx-6'>Add</button>
        </div>
        <input onChange={toggleFinished} type="checkbox" checked={showFinished} name="" id="" /> Show Finished
        <h2 className='text-xl font-bold'>
          Your Todos
        </h2>
        <div className="todos">
          {todos.length === 0 && <div>No Todos to display</div>}
          {todos.map(item => {


            return (showFinished || !item.isCompleted) && <div key={item.id} className="todo flex justify-between items-center w-full my-2">
              <input onChange={handleCheckbox} checked={item.isCompleted} value={item.isCompleted} type="checkbox" name={item.id} id="" />
              <div className={`break-words w-2/3 ${item.isCompleted ? "line-through" : ""}`}>{item.todo}</div>
              <div className="buttons flex">
                <button onClick={handleEdit} name={item.id} className='bg-[#ae33f8] px-2 py-1 rounded-lg hover:bg-purple-500 text-white mx-1'><FaRegEdit /></button>
                <button onClick={handleDelete} name={item.id} className='bg-[#ae33f8] px-2 py-1 rounded-lg hover:bg-purple-500 text-white mx-1'><MdDelete /></button>
              </div>
            </div>
          })}
        </div>
      </div>
    </>
  )
}

export default App
