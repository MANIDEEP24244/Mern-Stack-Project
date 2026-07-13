import React, { useEffect, useState } from 'react'
import { useParams, useNavigate, Link } from "react-router-dom"
import axios from 'axios'
import toast from 'react-hot-toast'
import { ArrowLeftIcon } from 'lucide-react'

const NoteDetailPage = () => {
  const [note, setNote] = useState(null)
  const [loading, setLoading] = useState(true)
  const [saving, setSaving] = useState(false)




  const navigate = useNavigate()

  const { id } = useParams()

  console.log("the id is ", id)


  useEffect(() => {
    const fetchNote = async () => {
      try {
        const response = await axios.get(`/notes/${id}`)
        setNote(response.data)
        setLoading(false)
      } catch (error) {
        console.log("Error  in fetching note", error)
        toast.error("Failed to fetch notes...")
      } finally {
        setLoading(false)
      }
    }
    fetchNote();
  }, [id])

  const handleDelete = async () => {
    if (!window.confirm("Are you sure you want to delete this note?")) {
      return
    }
    e.preventDefault();
    e.stopPropagation();
    try {
      await axios.delete(`/notes/${id}`)
      toast.success("Note deleted successfully")
      navigate("/")
    } catch (error) {
      console.log(error)
      toast.error("Failed to delete note")
    }
  }

  const handleSave = async () => {
    try {
      setSaving(true)
      await axios.put(`/notes/${id}`, note)
      toast.success("Note updated successfully")
    } catch (error) {
      console.log(error)
      toast.error("Failed to update note")
    } finally {
      setSaving(false)
    }
  }



  console.log({ note })


  if (loading) {
    return (
      <div className='min-h-screen flex items-center justify-center'>
        <span className='animate-spin size-10'>Loading...</span>
      </div>
    )
  }



  return (





    <div className='min-h-screen bg-base-200'>
      <div className='container mx-auto px-4 pt-6'>
        <div className='max-w-2xl mx-auto'>
          <div className='flex items-center justify-between mb-6'>

            <Link to="/" className='btn btn-ghost'>
              <ArrowLeftIcon className='h-5 w-5' />
              Back to Notes
            </Link>


            <button onClick={() => handleDelete(e, note._id)} className='btn btn-error'>
              Delete</button>
          </div>


          <div>
            <button className='btn btn-primary'>Back</button>
          </div>
          <div className='mt-8'>
            <label htmlFor="title" className='label'>Title</label>
            <input type='text' className='w-full input input-bordered' value={note.title} onClick={(e) => setNote(e.target.value)} />
          </div>
          <div className='mt-4'>
            <label htmlFor="content" className='label'>Content</label>
            <textarea className='w-full textarea textarea-bordered' value={note.content} onChange={(e) => setNote(e.target.value)} />

            <div className='card-actions justify-end'>
              <button className='btn btn-primary' disabled={saving} onClick={handleSave}>{saving ? "Saving..." : "Save Changes"}</button>
            </div>





          </div>
        </div>
      </div>
    </div>

  )
}


export default NoteDetailPage