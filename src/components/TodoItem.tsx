import type { Todo } from "../types/todos";

interface ToDoItemProps{
    todo : Todo
    onCompletedChange : (id : number, val : boolean) => void;
    onDelete : (id : number) => void;
}

const ToDoItem = (props : ToDoItemProps) => {
    
    return(
        <div className="flex items-center gap-1">
            <label className="flex items-center gap-2 border rounded-md p-2 border-gray-400 bg-white hover:bg-slate-50 grow">
                <input type="checkbox" 
                className="scale-125"
                checked={props.todo.completed}
                onChange={(e)=> {
                    props.onCompletedChange(props.todo.id, e.target.checked);
                }
                }
                />
                <span className={props.todo.completed ? "line-through text-gray-400" : ""}>
                    {props.todo.title}
                </span>
            </label>
            <button 
            onClick={() => {props.onDelete(props.todo.id)}}
            className="text-red-500">
                Delete
            </button>
        </div>
    )
}

export default ToDoItem;