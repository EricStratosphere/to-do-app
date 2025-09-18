import React, { useState} from 'react'

interface AddTodoFormProps{
    onSubmit : (title : string) => void;
}
const AddTodoForm = ({onSubmit} : AddTodoFormProps) => {
    const [input, setInput] = useState("");
    
    const handleSubmit = (e : React.FormEvent<HTMLFormElement>) => {
        e.preventDefault();

        if(!input.trim()){
            return;
        }
        onSubmit(input);
        setInput("");
    }
    return(
        <form className="flex mb-10" onSubmit={handleSubmit}>
            <input type="text" 
            value={input}
            onChange={(e) => {setInput(e.target.value)}} // Controlled input.
            placeholder="What needs to be done?" 
            className="rounded-s-md grow border-gray-400 p-2"/>
            <button type="submit" className="w-16 rounded-e-md bg-slate-900 text-white hover:bg-slate-800"> Add </button>
        </form>
    )
}
/*Controlled vs Uncontrolled Inputs:

Controlled Inputs : Inputs that are backed by a State in React. Every change made to an 
input's value makes a signal to a hook and update the state.

Uncontrolled input : Changes to a component's value are made at the last second by some trigger

*/
export default AddTodoForm;