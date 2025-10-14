import React, { useEffect, useState } from 'react';

const Todoapp = () => {
    // 1. State for the input field value (for adding/editing a task)
    const [task, setTask] = useState('');
    
    // 2. State for the list of todos 
    const [todos, setTodos] = useState([]);

    // 3. State for handling the editing mode
    const [isEditing, setIsEditing] = useState(false);
    const [currentTodoIndex, setCurrentTodoIndex] = useState(null);

    // 4. Loading Added tasks from the local storage on mount
    useEffect(() => {
        const storedTodos = JSON.parse(localStorage.getItem('todos'));
        if (storedTodos) {
            setTodos(storedTodos);
        }
    }, []);

    // 5. Updating local storage whenever the todos state changes
    useEffect(() => {
        localStorage.setItem('todos', JSON.stringify(todos));
    }, [todos]); 

    // 6. Function to add a new todo
    const addTodo = () => {
        const taskText = task.trim();
        
        if (taskText !== '') {
            const newTodo = {
                text: taskText,
                completed: false, 
            };
            
            // Updating state with new items
            setTodos([...todos, newTodo]);
            
            // Clear the input field after adding
            setTask('');
        } else {
            window.alert("Please enter a text for your task.");
        }
    };
    
    // 7. Function to remove a todo
    const handleRemoveTodo = (indexToRemove) => {
        // Filter out the todo at the specified index
        const newTodos = todos.filter((_, index) => index !== indexToRemove);
        setTodos(newTodos);
        // Reset editing state
        if (indexToRemove === currentTodoIndex) {
            setIsEditing(false);
            setCurrentTodoIndex(null);
            setTask('');
        }
    };

    // 8. Function to handle the "Edit" button click
    const handleEditClick = (index) => {
        setIsEditing(true); 
        setCurrentTodoIndex(index); 
        setTask(todos[index].text); 
    };

    // 9. Function to save the edited todo
    const handleSaveEdit = () => {
        const editedText = task.trim();
        if (editedText !== '') {
            const updatedTodos = todos.map((todo, index) => {
                if (index === currentTodoIndex) {
                    return { ...todo, text: editedText }; // Update the text
                }
                return todo;
            });

            setTodos(updatedTodos);
            // Reset editing state
            setIsEditing(false);
            setCurrentTodoIndex(null);
            setTask('');
        } else {
            window.alert("Please enter a text for your task.");
        }
    };

    // 10. Component's rendered output (JSX)
    return (
        <div className="max-w-xl mx-auto p-4 bg-gray-50 rounded-lg shadow-xl mt-10">
            <h1 className="text-3xl font-bold text-center mb-6 text-indigo-600">
                To Do App 
            </h1>
            
            {/* Input and Add/Save Button Container */}
            <div className='flex gap-2 mb-8'>
                <input 
                    type="text"
                    placeholder={isEditing ? 'Edit your task' : 'Add a new task'}
                    value={task}
                    onChange={(e) => setTask(e.target.value)}
                    className="flex-grow p-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-indigo-500"
                />
                
                {/*  condtion to  editing an dsave changes  */}
                {isEditing ? (
                    <button 
                        onClick={handleSaveEdit}
                        className="bg-green-500 hover:bg-green-600 text-white font-semibold py-2 px-4 rounded-lg transition duration-200"
                    >
                        Save Edit
                    </button>
                ) : (
                    <button 
                        onClick={addTodo}
                        className="bg-indigo-500 hover:bg-indigo-600 text-white font-semibold py-2 px-4 rounded-lg transition duration-200"
                    >
                        Add
                    </button>
                )}
            </div>
            
            {/* List to display todos */}
            <ul className='space-y-3'>
                {todos.map((todo, index) => (
                    <li 
                        key={index} 
                        className={`flex justify-between items-center p-3 rounded-lg shadow-md ${index === currentTodoIndex && isEditing ? 'bg-green-100 border-l-4 border-yellow-500' : 'bg-white'}`}
                    >
                        {/* Task Text */}
                        <span className="text-gray-800 flex-grow">
                            {index === currentTodoIndex && isEditing ? 
                                <strong className="text-yellow-700">{todo.text} (Editing...)</strong> : 
                                todo.text
                            }
                        </span> 
                        
                        {/* Buttons Container */}
                        <div className="flex space-x-2 ml-4">
                            {/* Edit Button */}
                            <button 
                                onClick={() => handleEditClick(index)}
                                className="text-xs bg-green-500 hover:bg-yellow-600 text-white font-medium py-1 px-3 rounded transition duration-200 disabled:opacity-50"
                                // Disable edit button if another task is already being edited
                                disabled={isEditing && index !== currentTodoIndex} 
                            >
                                Edit
                            </button>

                            {/* Remove Button */}
                            <button 
                                onClick={() => handleRemoveTodo(index)}
                                className="text-xs bg-red-500 hover:bg-red-600 text-white font-medium py-1 px-3 rounded transition duration-200"
                            >
                                Remove
                            </button>

                            {/* delete  */}

                             {/* Remove Button */}
                            <button 
                                onClick={() => handleRemoveTodo(index)}
                                className="text-xs bg-red-500 hover:bg-red-600 text-white font-medium py-1 px-3 rounded transition duration-200"
                            >
                                Delete 
                            </button>
                        </div>
                    </li>
                ))}
            </ul>
        </div>
    );
};

export default Todoapp;