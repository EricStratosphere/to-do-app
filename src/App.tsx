import { useState, useEffect } from 'react'
// import reactLogo from './assets/react.svg'
// import viteLogo from '/vite.svg'
// import './App.css'

import AddTodoForm from './components/AddTodoForm';
import { dummyData } from "./data/todos"
import TodoList from './components/TodoList';
import TodoSummary from './components/TodoSummary';
import type {Todo} from './types/todos'
function App() {
  const x : number = 4;
  const [todos, setTodos] = useState(() : Todo[] =>  {
    const savedTodos : Todo[] = JSON.parse(localStorage.getItem("todos") || "[]")
    return savedTodos.length > 0 ? savedTodos : dummyData
  })
  //To initialize the dummy data if localstorage is empty, otherwise, it fetches the 
  //JSONs inside the localStorage
  const [num, setNum] = useState(x);

  useEffect(() => {
    localStorage.setItem("todos", JSON.stringify(todos));
  },
  [todos]
  )


  function setTodoCompleted(id : number, completed : boolean){
    alert(`Todo with id ${id} is now ${completed ? "completed" : "Incomplete"}`)
  //   setTodos((prevTodo) => 
  //     prevTodo.map((todo) => {
  //       return (todo.id === id ? {...todo, completed} : todo)
  //   }
  //   //Note, it's okay to pass the prevTodo as parameter because setTodo will immediately
  //   //assume that the value being passed is the previous values of the array.
  // )
  // )
  const updatedTodo = JSON.parse(JSON.stringify(todos));
  for(let i = 0; i < updatedTodo.length; i++){
    if(updatedTodo[i].id === id)
      updatedTodo[i].completed = completed
  }
  //Another way to do it instead of using the map function. Pero the map function is more efficient.
  setTodos(updatedTodo)
  setNum((prevNum) => (prevNum + 1))
  console.log(num + 1);
  }




  const addTodo = (input : string) : void => {
    setTodos((prevTodos) => (
      [
         ...prevTodos,
        {
          id : Date.now(),
          title : input,
          completed : false,
        }
      ]
    ))
  }

  const deleteTodo = (id : number) : void => {
    setTodos((prevTodos) => {
      return prevTodos.filter((todo) => (todo.id !== id))
    })
  }

  const deleteAllCompleted = () : void => {
    setTodos( (prevTodos) => {
      return prevTodos.filter( (todo) => (todo.completed === false))
    } )
  }
  return (
    <>
      <main className='py-10 h-screen'>
        <h1 className="font-bold text-3xl text-center mb-10">
          Your Todos
        </h1>
        
        <div className="max-w-lg mx-auto bg-slate-100 rounded-md p-5">
          <AddTodoForm onSubmit = {addTodo}></AddTodoForm>
          <TodoList 
          todos={todos} 
          onCompletedChange={setTodoCompleted}
          onDelete={deleteTodo}
          ></TodoList>
        </div>
        <TodoSummary
        todos={todos}
        deleteAllCompleted={deleteAllCompleted}></TodoSummary>
      </main>
    </>
  )
}

export default App
