import React from 'react'
import { Link } from 'react-router-dom'
import { Plus } from 'lucide-react';



const Navbar = () => {
    return (

        <header className='bg-base-300 border-b border-base-200 shadow-lg '>
            <div className='mx-auto max-w-7xl  p-4 '>


                <div className='flex items-center gap-2 justify-between'>
                    <h1 className="font-bold text-primary text-2xl">Board</h1>
                    <div className='flex items-center gap-2'>
                        <Link to={"/create"}>
                            <button className='btn'><Plus className="h-5 w-5" />Create Note</button>

                        </Link>
                    </div>
                </div>


            </div>


        </header>
    )
}

export default Navbar