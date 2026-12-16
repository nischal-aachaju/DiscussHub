// import { Link } from 'react-router-dom'
// import Container from '../layout/Container'
// import Button from '../ui/Button'
// import NotesCard from './NotesCard'
// import { getAllNotes, createNote, updateNote, deleteNote } from '../../api/notes'
// import { useEffect, useState } from 'react'
// import { useDebounce } from '../../hooks/useDebounce'

// const Notes = () => {
//   const [notes, setNotes] = useState([])
//   const [loading, setLoading] = useState(true)
//   useEffect(() => {
//     setLoading(true)
//     async function handleGetNotes() {
//       try {

//         const data = await getAllNotes();
//         setNotes(data.data);
//         // console.log(notes.data);
//       } catch (err) {
//         console.error(err);

//       } finally {
//         setLoading(false)
//       }
//     }
//     handleGetNotes()
//   }, [])


//   return (
//     <Container className=' w-full min-h-screen flex flex-col gap-4 bg-linear-to-br from-primary-background to-[#141a24] m-0 py-6'>
//       <div className='flex justify-between gap-3 w-full'>
//         <h3 className='text-white font-black text-2xl'>Notes</h3>
//         <Link className='text-white font-black text-2xl' to="/Dashboard">Back</Link>
//       </div>
//       {loading && <p>Loading...</p>}
//       {!loading &&
//         notes.map((note) => (
//           <NotesCard
//             key={note.id}
//             title={note.title}
//             desc={note.description}
//           />
//         ))}

//     </Container>
//   )
// }

// export default Notes

import { Link } from 'react-router-dom'
import Container from '../layout/Container'
import NotesCard from './NotesCard'
import { getAllNotes, createNote, updateNote, deleteNote } from '../../api/notes'
import { useEffect, useState } from 'react'

const Notes = () => {
  const [notes, setNotes] = useState([])
  const [loading, setLoading] = useState(true)
  const [saving, setSaving] = useState(false)
  const [form, setForm] = useState({ title: '', description: '' })
  const [editingId, setEditingId] = useState(null)

  async function fetchNotes() {
    try {
      const data = await getAllNotes()
      const list = Array.isArray(data) ? data : data?.data ?? data?.notes ?? []
      setNotes(list)
    } catch (err) {
      console.error(err)
    } finally {
      setLoading(false)
    }
  }

  useEffect(() => {
    fetchNotes()
    console.log(notes);

  }, [])

  const handleChange = (e) =>
    setForm({ ...form, [e.target.name]: e.target.value })


  function handleEdit(note) {
    setEditingId(note.id)
    setForm({ title: note.title, description: note.description })
    window.scrollTo({ top: 0, behavior: 'smooth' })
  }

  async function handleDelete(note) {

    try {
      await deleteNote(note.id)
      await fetchNotes()
    } catch (err) {
      console.error(err)
    }
  }

  async function handleCreate(e) {
    e.preventDefault()
    if (!form.title.trim()) return
    try {
      setSaving(true)
      if (editingId) {
        await updateNote(editingId, form)
      } else {
        await createNote(form)
      }
      setForm({ title: '', description: '' })
      setEditingId(null)
      await fetchNotes()
    } catch (err) {
      console.error(err)
    } finally {
      setSaving(false)
    }
  }



  return (
    <Container className='w-full min-h-screen flex flex-col gap-4 bg-linear-to-br from-primary-background to-[#141a24] m-0 py-6'>
      <div className='flex justify-between gap-3 w-full'>
        <h3 className='text-white font-black text-2xl'>Notes</h3>
        <Link className='text-white font-black text-2xl' to='/Dashboard'>Back</Link>
      </div>

      {/* Create note form */}
      <form onSubmit={handleCreate} className='flex flex-col gap-3 w-full'>
        <input
          name='title'
          value={form.title}
          onChange={handleChange}
          placeholder='Title'
          className='w-full rounded-lg bg-white/10 text-white placeholder-white/50 px-4 py-2 outline-none'
        />
        <textarea
          name='description'
          value={form.description}
          onChange={handleChange}
          placeholder='Write your note...'
          rows={3}
          className='w-full rounded-lg bg-white/10 text-white placeholder-white/50 px-4 py-2 outline-none resize-none'
        />
        <button
          type="submit"
          disabled={saving}
          className="self-end rounded-lg bg-white text-black font-bold px-5 py-2 disabled:opacity-50"
        >
          {saving ? 'Saving...' : editingId ? 'Update note' : 'Add note'}
        </button>
      </form>

      {loading && <p className='text-white'>Loading...</p>}
      {!loading &&
        notes.map((note) => (
          <NotesCard
            key={note.id}
            title={note.title}
            desc={note.description}
            onEdit={() => handleEdit(note)}
            onDelete={() => handleDelete(note)}
          />
        ))}
    </Container>
  )
}

export default Notes