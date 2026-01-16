import React, { useEffect, useState } from 'react'
import { getDatabase, ref, set, push, onValue, remove, update } from "firebase/database";

const App = () => {
  let [task, setTask] = useState("");
  let [taskList, setTaskList] = useState([]);
  let [editModal, setEditModal] = useState(false);

  let [editTask, setEditTask] = useState('');
  let [editId,setEditId]=useState();
  let [editData,setEditData]=useState("");

  const db = getDatabase();

  const handleEditModal = (id,data) => {
    setEditId(id)
    setEditData(data)
    setEditModal(!editModal)

  }
  let handleChange = (e) => {
    setTask(e.target.value)
  }
  let handleSubmit = () => {
    set(push(ref(db, 'todolist/')), {
      item: task,
    }).then(() => {


    }).catch((err) => {
      console.log(err)
    })
  }
  const handleDeleteTask = (id) => {
    remove(ref(db, 'todolist/' + id))
  }
  const handleUpdateTask = () => {
    update(ref(db, 'todolist/' + editId), {
      item: editTask,
    }).then(()=>{
      setEditModal(false)
    }).catch((err)=>{
      alert(err)
    })

  }

  useEffect(() => {
    const starCountRef = ref(db, 'todolist/');
    onValue(starCountRef, (snapshot) => {
      let array = []
      snapshot.forEach((item) => {
        array.push({ ...item.val(), id: item.key })
      })
      setTaskList(array)

    });
  }, [])

  return (
    <div>
      <div className="w-full h-screen bg-gray-100 pt-8">
        <div className="bg-white p-3 max-w-md mx-auto">
          <div className="text-center">
            <h1 className="text-3xl font-bold">ToDo App</h1>
            <div className="mt-4 flex">
              <input
                onChange={handleChange}
                className="w-80 border-b-2 border-gray-500 text-black"
                type="text"                              
                placeholder="Enter your task here"
              />
              <button onClick={handleSubmit} className="ml-2 border-2 border-green-500 p-2 text-green-500 hover:text-white hover:bg-green-500 rounded-lg flex">
                <svg
                  className="h-6 w-6"
                  width={24}
                  height={24}
                  viewBox="0 0 24 24"
                  strokeWidth={2}
                  stroke="currentColor"
                  fill="none"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                >
                  {" "}
                  <path stroke="none" d="M0 0h24v24H0z" />{" "}
                  <circle cx={12} cy={12} r={9} />{" "}
                  <line x1={9} y1={12} x2={15} y2={12} />{" "}
                  <line x1={12} y1={9} x2={12} y2={15} />
                </svg>
                <span>Add</span>
              </button>
            </div>
          </div>
          {/* ul for shoing  task list */}
          <div className="mt-8">
            <ul>
              {taskList.map((lItem) => (

                <li className="p-2 rounded-lg">
                  <div className="flex align-middle flex-row justify-between">
                    <div className="p-2">
                      <p className="text-lg  text-gray-400">
                        {lItem.item}
                      </p>
                    </div>
                    <button onClick={() => handleEditModal(lItem.id,lItem.item)} className="flex items-center px-5 border border-amber-500 rounded text-red border-red hover:text-white hover:bg-green-500">
                      Edit</button>
                    <button onClick={() => handleDeleteTask(lItem.id)} className="flex hover:bg-red-500 hover:text-white text-red-500 border-2 border-red-500 p-2 rounded-lg">

                      <span>Remove</span>
                    </button>
                  </div>
                  <hr className="mt-2" />
                </li>
              ))}

            </ul>
          </div>


        </div>
      </div>
      {editModal &&

        <div className='w-full h-screen  bg-gray-500/85 flex items-center justify-center absolute top-0 left-0'>

          <div className='w-100 h-20 rounded bg-white relative flex items-center justify-center'>

            <button onClick={() => setEditModal(false)} className='bg-red-500 px-1 absolute top-0 right-0'>X</button>

            <input placeholder={editData} onChange={(e) => setEditTask(e.target.value)} className='border rounded p-2' type="text"  />

            <button onClick={handleUpdateTask} className='p-2.5 ml-3 border rounded hover:bg-green-500 hover:text-white'>Update</button>

          </div>

        </div>


      }

    </div>
  )
}

export default App