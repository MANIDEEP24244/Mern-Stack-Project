import axios from 'axios'
import { useState } from 'react'
import toast from 'react-hot-toast'
import { Link, useNavigate } from 'react-router-dom'
// import api from "../lib/axios";

const CreatePage = () => {

  const [title, setTitle] = useState("")
  const [content, setContent] = useState("")
  const [loading, setLoading] = useState(false)


  const handleTitleChange = (e) => {
    setTitle(e.target.value)

  }


  const navigate = useNavigate()
  const handleSubmit = async (e) => {
    e.preventDefault()
    if (!title.trim() || !content.trim()) {
      toast.error("Please fill all the fields")
      return
    }

    setLoading(true)
    try {
      await axios.post("http://localhost:3001/api/notes", { title, content })
      toast.success("Note created successfully")
      navigate("/")

      setTitle("")
      setContent("")
    } catch (error) {
      console.log("Error is", error)
      toast.error("Failed to create note!")
    }
    finally {
      setLoading(false)
    }






  }



  return (
    <div className='min-h-screen bg-base-200'>

      <div className='container mx-auto px-4 py-8'>

        <div className='max-w-2xl mx-auto'>
          <Link to={"/"} className='btn btn-ghost mb-6'>
            Back to Home
          </Link>


          <div className='card bg-base-100 shadow-xl p-6'>
            <div className='card-body'>
              <h1 className='text-2xl font-bold'>Create New Note</h1>
              <form onSubmit={handleSubmit} className='mt-4 space-y-4'>


                <div className='form-control mb-4'>
                  <label className="label">
                    <span className="label-text">Title</span>
                  </label>
                  <input type="text" value={title} onChange={(e) => setTitle(e.target.value)} placeholder="Enter note title" className="input input-bordered w-full" />

                </div>


                <div className='form-control mb-4'>
                  <label className="label">
                    <span className="label-text">Content</span>
                  </label>
                  <input type="text" value={content} onChange={(e) => setContent(e.target.value)} placeholder="Enter note title" className="input input-bordered w-full" />

                </div>


                <div className='card-actions justify-end'>
                  <button type='submit' className="btn btn-primary" disabled={loading}>
                    {loading ? "Saving..." : "Save Note"}
                  </button>


                </div>




              </form>














            </div>

          </div>

        </div>

      </div>





    </div>
  )
}

export default CreatePage