import React, { useState } from 'react'

const App = () => {

  const [tasks, setTasks] = useState([]);

  const submitHandler = (e) => {
    if (title || details) {
      const copyTask = [...tasks];
      copyTask.push({ title, details });
      setTasks(copyTask);
    }
    setDetails("");
    setTitle("");
    e.preventDefault();
  }

  const [title, setTitle] = useState("");
  const titleHandler = (e) => {
    setTitle(e.target.value);
  }

  const [details, setDetails] = useState("");
  const textAreaH = (e) => {
    setDetails(e.target.value);
  }

  const deleteHandler = (idx) =>{
    const copytask = [...tasks];
    copytask.splice(idx, 1);
    setTasks(copytask);
  }

  return (
    <div className='h-screen bg-gray-900 lg:flex text-white'>
      <form onSubmit={(e) => {
        submitHandler(e);
      }} action="" className='flex lg:w-1/2 lg:h-105 justify-between items-start p-10 text-xl flex-col gap-4'>
        <h1 className='text-4xl font-bold'>Add Notes: </h1>
        <input
          type="text"
          className='px-5 py-2 w-full border-2 rounded outline-none'
          placeholder='Enter Notes Heading'
          value={title}
          onChange={(e) => {
            titleHandler(e);
          }}
        />
        <textarea
          type="text"
          className='px-5 py-2 w-full h-40 flex items-start flex-row border-2 rounded outline-none resize-none'
          placeholder='Write Details'
          value={details}
          onChange={(e) => {
            textAreaH(e);
          }}
        />
        <button className='bg-white active:bg-gray-400 active:scale-95 text-black w-full rounded outline-none px-5 py-2'>Add Note</button>
      </form>
      <div className='p-10 lg:w-1/2 overflow-auto lg:border-l-2'>
        <h1 className='font-bold text-4xl'>Your Notes: </h1>
        <div className='flex flex-wrap items-start justify-start gap-5 mt-5'>
          {tasks.map(function (elem, idx) {
            return <div key={idx} className='h-60 w-52 flex flex-col justify-between relative bg-cover p-6 bg-[url("https://static.vecteezy.com/system/resources/previews/037/152/677/non_2x/sticky-note-paper-background-free-png.png")] rounded-2xl text-black text-wrap'>
              <div>
                <h2 className='text-xl font-bold break-words'>{elem.title}</h2>
                <p className='mt-5 w-full text-gray-500 break-words font-medium max-h-24 overflow-y-auto overflow-x-hidden no-scrollbar'>{elem.details}</p>
              </div>
              <button onClick={() => {
                deleteHandler(idx);
              }}
                className='bg-red-500 py-0.5 cursor-pointer text-bold active:scale-95 w-full text-white rounded-2xl'
              >Delete</button>
            </div>
          })}
        </div>
      </div>
    </div>
  )
}

export default App
