import React, { useEffect, useState } from 'react';
import axios from 'axios';

const url = 'https://to-dos-api.softclub.tj/api/to-dos';
const imageUrlBase = 'https://to-dos-api.softclub.tj/images/';

export default function Users() {
  const [todos, setTodos] = useState([]);
  const [openAdd, setOpenAdd] = useState(false);
  const [openEdit, setOpenEdit] = useState(false);
  const [openInfo, setOpenInfo] = useState(false);
  
  const [selectedTodo, setSelectedTodo] = useState(null);
  const [name, setName] = useState('');
  const [description, setDescription] = useState('');
  const [idx, setIdx] = useState(null);

  // 1. GET TODOS
  async function getTodos() {
    try {
      const { data } = await axios.get(url);
      setTodos(data.data || []);
    } catch (error) {
      console.error('Error fetching todos:', error);
    }
  }

  // 2. DELETE TODO
  async function deleteTodo(id) {
    try {
      await axios.delete(`${url}?id=${id}`);
      getTodos();
    } catch (error) {
      console.error('Error deleting todo:', error);
    }
  }

  // 3. POST NEW TODO
  async function handleSubmit(e) {
    e.preventDefault();
    let formData = new FormData();
    if (e.target.Images.files[0]) {
      formData.append('Images', e.target.Images.files[0]);
    }
    formData.append('Name', e.target.Name.value);
    formData.append('Description', e.target.Description.value);

    try {
      await axios.post(url, formData, {
        headers: { 'Content-Type': 'multipart/form-data' }
      });
      getTodos();
      setOpenAdd(false);
      e.target.reset();
    } catch (error) {
      console.error('Error adding todo:', error);
    }
  }

  // Open Edit Modal
  function editUser(todo) {
    setIdx(todo.id);
    setName(todo.name);
    setDescription(todo.description);
    setSelectedTodo(todo);
    setOpenEdit(true);
  }

  // 4. PUT TODO
  async function putUser() {
    try {
      await axios.put(url, { id: idx, name, description });
      getTodos();
      setOpenEdit(false);
    } catch (error) {
      console.error('Error updating todo:', error);
    }
  }

  // 5. POST IMAGE TO EXISTING
  async function handleAddImage(e, todoId) {
    const file = e.target.files[0];
    if (!file) return;

    let formData = new FormData();
    formData.append('id', todoId);
    formData.append('Images', file);

    try {
      await axios.post(`${url}/add-image`, formData, {
        headers: { 'Content-Type': 'multipart/form-data' }
      });
      getTodos();
      setOpenEdit(false); // Барои навсозӣ модалро мепӯшем
    } catch (error) {
      console.error('Error uploading image:', error);
    }
  }

  // 6. DELETE IMAGE
  async function handleDeleteImage(todoId, imageId) {
    try {
      await axios.delete(`${url}/delete-image?todoId=${todoId}&imageId=${imageId}`);
      getTodos();
      setOpenEdit(false); // Барои навсозӣ модалро мепӯшем
    } catch (error) {
      console.error('Error deleting image:', error);
    }
  }

  function showInfo(todo) {
    setSelectedTodo(todo);
    setOpenInfo(true);
  }

  useEffect(() => {
    getTodos();
  }, []);

  return (
    <div className="p-6 max-w-7xl mx-auto font-sans bg-gradient-to-b from-white to-neutral-50 min-h-screen text-neutral-800">
      
      <div className="flex justify-between items-center mb-12 bg-gradient-to-r from-neutral-900 to-neutral-800 p-8 rounded-[32px] shadow-lg text-white">
        <div>
          <h1 className="text-3xl font-black tracking-tight">To-Do Dashboard</h1>
          <p className="text-sm text-neutral-300 font-medium mt-1">Manage tasks, images and info</p>
        </div>
        <button 
          onClick={() => setOpenAdd(true)}
          className="bg-[#fefe03] text-neutral-900 font-black text-sm px-7 py-3.5 rounded-full hover:bg-yellow-300 shadow-lg hover:shadow-xl transition-all duration-300 hover:scale-105"
        >
          + Add To-Do
        </button>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
        {todos.length > 0 ? (
          todos.map((todo, idx) => {
            const colors = ["#FFE5CC", "#D4E6F1", "#D5F4E6", "#FCE4EC"];
            const bgColor = colors[idx % colors.length];
            return (
              <div key={todo.id} className="rounded-[32px] overflow-hidden shadow-md hover:shadow-2xl transition-all duration-300 hover:scale-105 hover:-translate-y-2 flex flex-col justify-between group" style={{ backgroundColor: bgColor }}>
                
                <div className="relative h-56 w-full bg-gradient-to-br from-neutral-200 to-neutral-300 overflow-hidden">
                  {todo.images && todo.images.length > 0 ? (
                    <img 
                      src={`${imageUrlBase}${todo.images[0].imageName}`} 
                      alt={todo.name} 
                      className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
                    />
                  ) : (
                    <div className="w-full h-full flex items-center justify-center text-neutral-500 text-sm font-bold">
                      No Image
                    </div>
                  )}
                  <span className={`absolute top-4 right-4 text-[11px] font-extrabold px-3.5 py-1.5 rounded-full z-10 shadow-md ${todo.isCompleted ? 'bg-emerald-500 text-white' : 'bg-amber-500 text-white'}`}>
                    {todo.isCompleted ? '✓ Done' : '⏱ Pending'}
                  </span>
                </div>

                <div className="p-6 flex-1 flex flex-col justify-between">
                  <div>
                    <h3 onClick={() => showInfo(todo)} className="text-[18px] font-black text-neutral-900 mb-2 hover:text-blue-700 cursor-pointer line-clamp-1 transition-colors duration-300">
                      {todo.name}
                    </h3>
                    <p className="text-sm text-neutral-700 font-medium leading-relaxed mb-4 line-clamp-2 min-h-[40px]">
                      {todo.description}
                    </p>
                  </div>

                  <div className="flex gap-3 border-t-2 border-white/40 pt-4">
                    <button onClick={() => showInfo(todo)} className="flex-1 bg-white/80 hover:bg-white text-neutral-800 font-bold text-xs py-2.5 rounded-full cursor-pointer shadow-sm hover:shadow-md transition-all duration-300 hover:scale-105">
                      ℹ️ Info
                    </button>
                    <button onClick={() => editUser(todo)} className="flex-1 bg-blue-500/80 hover:bg-blue-500 text-white font-bold text-xs py-2.5 rounded-full cursor-pointer shadow-sm hover:shadow-md transition-all duration-300 hover:scale-105">
                      ✎ Edit
                    </button>
                    <button onClick={() => deleteTodo(todo.id)} className="flex-1 bg-red-500/80 hover:bg-red-500 text-white font-bold text-xs py-2.5 rounded-full cursor-pointer shadow-sm hover:shadow-md transition-all duration-300 hover:scale-105">
                      🗑 Del
                    </button>
                  </div>
                </div>

              </div>
            );
          })
        ) : (
          <div className="col-span-full text-center py-20 text-neutral-400">
            <p className="text-lg font-bold">No items found.</p>
            <p className="text-sm">Create your first task to get started!</p>
          </div>
        )}
      </div>

      {openAdd && (
        <div className="fixed inset-0 bg-black/60 backdrop-blur-sm flex items-center justify-center z-50 p-4 animate-fade-in">
          <div className="bg-gradient-to-b from-white to-neutral-50 rounded-[36px] w-full max-w-md p-8 shadow-2xl border border-white">
            <div className="flex justify-between items-center mb-6">
              <h2 className="text-2xl font-black text-neutral-900">Add New To-Do</h2>
              <button onClick={() => setOpenAdd(false)} className="text-neutral-400 hover:text-neutral-600 text-2xl font-bold transition-colors duration-300">✕</button>
            </div>
            <form onSubmit={handleSubmit} className="flex flex-col gap-5">
              <div className="flex flex-col gap-2">
                <label className="text-xs font-black text-neutral-600 uppercase tracking-wide">📷 Image</label>
                <input type="file" name="Images" className="w-full text-sm text-neutral-500 file:mr-4 file:py-2.5 file:px-4 file:rounded-full file:border-0 file:text-sm file:font-bold file:bg-neutral-200 file:text-neutral-700 hover:file:bg-neutral-300 file:cursor-pointer transition-all" />
              </div>
              <div className="flex flex-col gap-2">
                <label className="text-xs font-black text-neutral-600 uppercase tracking-wide">📝 Name</label>
                <input required type="text" name="Name" className="w-full bg-white border-2 border-neutral-200 rounded-[18px] p-3 text-sm font-medium outline-none hover:border-neutral-300 focus:border-blue-500 focus:shadow-lg transition-all duration-300" placeholder="Enter task name..." />
              </div>
              <div className="flex flex-col gap-2">
                <label className="text-xs font-black text-neutral-600 uppercase tracking-wide">📄 Description</label>
                <textarea required name="Description" rows="3" className="w-full bg-white border-2 border-neutral-200 rounded-[18px] p-3 text-sm font-medium outline-none hover:border-neutral-300 focus:border-blue-500 focus:shadow-lg transition-all duration-300 resize-none" placeholder="Enter task description..." />
              </div>
              <button type="submit" className="w-full bg-gradient-to-r from-neutral-900 to-neutral-800 text-white font-black text-sm py-3.5 rounded-full hover:shadow-lg transition-all duration-300 hover:scale-105 active:scale-95">
                💾 Save Task
              </button>
            </form>
          </div>
        </div>
      )}

      {openEdit && (
        <div className="fixed inset-0 bg-black/60 backdrop-blur-sm flex items-center justify-center z-50 p-4 animate-fade-in">
          <div className="bg-gradient-to-b from-white to-neutral-50 rounded-[36px] w-full max-w-lg p-8 shadow-2xl max-h-[90vh] overflow-y-auto border border-white">
            <div className="flex justify-between items-center mb-6">
              <h2 className="text-2xl font-black text-neutral-900">Edit Task Details</h2>
              <button onClick={() => setOpenEdit(false)} className="text-neutral-400 hover:text-neutral-600 text-2xl font-bold transition-colors duration-300">✕</button>
            </div>
            
            <div className="flex flex-col gap-5">
              <div className="flex flex-col gap-2">
                <label className="text-xs font-black text-neutral-600 uppercase tracking-wide">📝 Name</label>
                <input type="text" value={name} onChange={(e) => setName(e.target.value)} className="w-full bg-white border-2 border-neutral-200 rounded-[18px] p-3 text-sm font-medium outline-none hover:border-neutral-300 focus:border-blue-500 focus:shadow-lg transition-all duration-300" />
              </div>
              <div className="flex flex-col gap-2">
                <label className="text-xs font-black text-neutral-600 uppercase tracking-wide">📄 Description</label>
                <textarea value={description} onChange={(e) => setDescription(e.target.value)} rows="3" className="w-full bg-white border-2 border-neutral-200 rounded-[18px] p-3 text-sm font-medium outline-none hover:border-neutral-300 focus:border-blue-500 focus:shadow-lg transition-all duration-300 resize-none" />
              </div>

              <div className="border-t-2 border-neutral-200 pt-5">
                <h4 className="text-xs font-black text-neutral-600 uppercase tracking-wide mb-3">🖼️ Images</h4>
                <div className="grid grid-cols-4 gap-3 mb-4">
                  {selectedTodo?.images?.map((img) => (
                    <div key={img.id} className="relative aspect-square border-2 border-neutral-200 rounded-[16px] overflow-hidden group hover:border-red-500 transition-all duration-300">
                      <img src={`${imageUrlBase}${img.imageName}`} alt="todo" className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-300" />
                      <button 
                        type="button"
                        onClick={() => handleDeleteImage(selectedTodo.id, img.id)}
                        className="absolute inset-0 bg-black/60 text-white font-bold text-xs flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity cursor-pointer backdrop-blur-sm"
                      >
                        🗑 Delete
                      </button>
                    </div>
                  ))}
                </div>
                <label className="text-sm font-bold text-blue-600 cursor-pointer hover:text-blue-700 transition-colors duration-300 flex items-center gap-1">
                  + Add image to this todo
                  <input type="file" onChange={(e) => handleAddImage(e, selectedTodo.id)} className="hidden" accept="image/*" />
                </label>
              </div>

              <button onClick={putUser} className="w-full bg-gradient-to-r from-blue-600 to-blue-700 text-white font-black text-sm py-3.5 rounded-full hover:shadow-lg transition-all duration-300 hover:scale-105 active:scale-95">
                💾 Save Changes
              </button>
            </div>
          </div>
        </div>
      )}

      {openInfo && selectedTodo && (
        <div className="fixed inset-0 bg-black/60 backdrop-blur-sm flex items-center justify-center z-50 p-4 animate-fade-in">
          <div className="bg-gradient-to-b from-white to-neutral-50 rounded-[36px] w-full max-w-md p-8 shadow-2xl border border-white">
            <div className="flex justify-between items-center mb-6">
              <h2 className="text-2xl font-black text-neutral-900">Task Information</h2>
              <button onClick={() => setOpenInfo(false)} className="text-neutral-400 hover:text-neutral-600 text-2xl font-bold transition-colors duration-300">✕</button>
            </div>
            <div className="flex flex-col gap-5">
              <div className="h-48 w-full bg-gradient-to-br from-neutral-200 to-neutral-300 rounded-[24px] overflow-hidden shadow-lg">
                {selectedTodo.images && selectedTodo.images.length > 0 ? (
                  <img src={`${imageUrlBase}${selectedTodo.images[0].imageName}`} alt="info" className="w-full h-full object-cover hover:scale-110 transition-transform duration-300" />
                ) : (
                  <div className="w-full h-full flex items-center justify-center text-neutral-500 font-bold">No Image</div>
                )}
              </div>
              <div>
                <h3 className="text-xl font-black text-neutral-900">{selectedTodo.name}</h3>
                <p className="text-sm text-neutral-600 font-medium mt-3 leading-relaxed">{selectedTodo.description}</p>
              </div>
              <button onClick={() => setOpenInfo(false)} className="w-full bg-gradient-to-r from-neutral-900 to-neutral-800 text-white font-black text-sm py-3 rounded-full hover:shadow-lg transition-all duration-300 hover:scale-105 active:scale-95">
                ✓ Close
              </button>
            </div>
          </div>
        </div>
      )}

    </div>
  );
}