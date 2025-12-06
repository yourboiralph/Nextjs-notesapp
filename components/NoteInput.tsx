"use client"

import { useNotes } from "@/context/NotesContext"
import { useState } from "react"

export default function NoteInput() {
    const [noteText, setNoteText] = useState<string>("")
    const {addNote} = useNotes()

    function handleSubmit(e: React.FormEvent) {
        e.preventDefault()

        if(noteText.trim()){
            addNote(noteText.trim())
        }

        setNoteText("")
    }
    return(
        <div className="mb-8">
            <form className="space-y-4" onSubmit={handleSubmit}>
                <div>
                    <label htmlFor="note" className="block text-sm font-medium mb-2">Add a new note:</label>
                    <textarea id="note" placeholder="Write your note here..." rows={3} className="w-full p-3 border border-gray-300 rounded-lg focus:ring-2 
                    focus:ring-blue-500 focus:border-transparent resize-none" onChange={(e) => setNoteText(e.target.value)} value={noteText}/>
                </div>

                <button type="submit" className="px-4 py-2 bg-blue-500 text-white rounded-lg hover:bg-blue-600 
                disabled:bg-gray-300 disabled:cursor-not-allowed">Add Note</button>
            </form>
        </div>
    )
}