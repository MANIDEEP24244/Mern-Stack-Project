import Note from "../models/Note.js";

export async function getNotes(req, res) {


    try{
        const notes = await Note.find()
        res.json(notes)

    }catch(error){
        res.json({ message: "Internal error"})

    }

    // res.send("Hello from the notes get route!");
}

export async function createNote(req, res) {

    try{
        const {title,content} = req.body
        console.log(title,content)
        const newNote = new Note({title,content})

        await newNote.save();
        res.json({message:"Note is created"})
    }
    catch(eroor){
    res.json({message:"internal error"});

    }
}





export async function updateNote(req, res) {
    try{
        
        const {title,content} = req.body;
        await Note.findByIdAndUpdate(req.params.id,{title,content})

        res.json({message:"Note update successfully"})



    }catch{
        res.json({message:"Error. not upadted"})
    }
    
}





export function deleteNote(req, res) {
    res.send("Hello from the notes delete route!");
}