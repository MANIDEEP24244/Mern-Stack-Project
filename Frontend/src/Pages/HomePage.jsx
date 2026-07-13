import React, { useState, useEffect } from 'react'
import Navbar from '../components/Navbar'
import RateLimited from '../components/RateLimited'
import axios from 'axios'
import NoteCard from '../components/NoteCard'


const HomePage = () => {

  const [rateLimit, setRateLimit] = useState(true)
  const [notes, setNotes] = useState([])
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    const fetchNotes = async () => {
      try {
        const response = await axios.get("http://localhost:3001/api/notes")
        console.log(response.data)
        setNotes(response.data)
        setLoading(false)
      } catch (error) {
        console.log(error)
        setLoading(false)
      }
    }
    fetchNotes()
  }, [])


  return (
    <div className='min-h-screen'>
      <Navbar />


      {/* {rateLimit && <RateLimited />} */}


      <div className='max-w-6xl mx-auto p-4 mt-6'>
        {loading && <div className='text-center text-primary py-10'>Loading Notes.......</div>}


        <div className='grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6'>
          {notes?.map((note) => (
            // <div className="glass card bg-base-200 shadow-sm p-4" key={note._id}>
            //   <h3 className="text-lg font-semibold mb-2">{note.title}</h3>
            //   <p className="text-gray-600">{note.content}</p>
            // </div>

            <NoteCard key={note._id} note={note} />


          ))}
        </div>


      </div>





    </div>
  )
}

export default HomePage