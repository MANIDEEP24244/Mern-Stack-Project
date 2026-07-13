import { PenSquareIcon } from 'lucide-react'
import React from 'react'
import { Link } from "react-router-dom"
import toast from 'react-hot-toast'
import axios from 'axios'

const NoteCard = ({ note }) => {

    const handleDelete = async (e, id) => {
        e.preventDefault()
        // e.stopPropagation()

        if (window.confirm("Are you sure you want to delete this note?")) return

        try {

            await axios.delete(`http://localhost:3001/api/notes/${id}`)
            toast.success("Note deleted successfully")
            window.location.reload()
        } catch (error) {
            console.log("Error is", error)
            toast.error("Failed to delete note!")

        }

    }

    return (
        <Link to={`/note/${note._id}`} className="card bg-base-100 hover:shadow-lg hover:-translate-y-1 transition-all duration-300 cursor-pointer border-t-4 border-solid " >
            <div className="card-body bg-slate-800">
                <h3 className="text-lg font-semibold mb-2">{note.title}</h3>
                <p className="text-gray-600">{note.content}</p>


                <div className='card-actions justify-end'>

                    {/* <span className='text-sm text-base-content/60'> {note.createdAt}</span> */}

                    <div className='flex items-center gap-2'>
                        {/* <PenSquareIcon className='size-4' /> */}




                        <button className='btn btn-primary'>Edit</button>
                        <button className='btn btn-error' onClick={(e) => handleDelete(e, note._id)}>Delete</button>
                    </div>
                </div>


            </div>

        </Link>
    )
}

export default NoteCard