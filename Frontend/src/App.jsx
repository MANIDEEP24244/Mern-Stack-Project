import { useState } from 'react'
import './App.css'
// import {Routes,Route} from  "react-router-dom";
import { Routes, Route } from 'react-router-dom';
import HomePage from './Pages/HomePage';
import CreatePage from './Pages/CreatePage';
import NoteDetailPage from './Pages/NoteDetailPage';
import toast, { Toaster } from 'react-hot-toast';

function App() {
  const [count, setCount] = useState(0)

  return (
    <div>
      {/* <div class="aura aura-rainbow">
          <div class="card bg-base-300">
            <div class="card-body">
              <p>This card has rainbow aura</p>
            </div>
          </div>
        </div> */}

      {/* <button onClick={() => toast.success("done")} className='bg-blue-500 text-white px-4 py-2 rounded aura aura-glow-20'>Click Me!</button> */}

      <Routes>
        <Route path="/" element={<HomePage />} />
        <Route path="/create" element={<CreatePage />} />
        <Route path="/note/:id" element={<NoteDetailPage />} />
      </Routes>





    </div>

  )
}

export default App
