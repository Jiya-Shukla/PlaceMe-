import { useEffect, useState } from 'react'
import Companies from './Companies.jsx'
import Dashboard from './Dashboard.jsx'

const API = 'http://localhost:8081/api/student'
const empty = { studentname: '', studentaddress: '', mobile: '', branch: '', cgpa: '', skills: '', resume: '' }
const fields = [['studentname', 'Student Name'], ['studentaddress', 'Student Address'], ['mobile', 'Mobile'],
  ['branch', 'Branch'], ['cgpa', 'CGPA'], ['skills', 'Skills (Java, React)'],
  ['resume', 'Resume link']]

export default function App() {
  const [form, setForm] = useState(empty)
  const [students, setStudents] = useState([])
  const [search, setSearch] = useState('')
  const [tab, setTab] = useState('Dashboard')
  const [open, setOpen] = useState(false)

  async function request(path, method = 'GET', body) {
    const res = await fetch(API + path, {
      method,
      headers: { 'Content-Type': 'application/json' },
      body: body && JSON.stringify(body),
    })
    if (!res.ok) throw new Error('Server error ' + res.status)
    return res
  }

  const load = () => request('/getAll').then(r => r.json()).then(setStudents).catch(e => alert(e.message))
  useEffect(() => { load() }, [])

  async function run(path, method, body, message) {
    try {
      await request(path, method, body)
      alert(message)
      setForm(empty)
      setOpen(false)
      load()
    } catch (e) {
      alert(e.message)
    }
  }

  const register = () => {
    const { id, ...data } = form
    run('/save', 'POST', data, 'Student Registered Successfully')
  }
  const update = () => form.id
    ? run('/edit/' + form.id, 'PUT', form, 'Student Updated Successfully')
    : alert('Pehle Edit button dabayein')
  const remove = id => confirm('Delete this student?') &&
    run('/delete/' + id, 'DELETE', undefined, 'Student Deleted Successfully')

  const setStatus = async (student, status) => {
    try {
      await request('/edit/' + student.id, 'PUT', { ...student, status })
      load()
    } catch (e) {
      alert(e.message)
    }
  }

  const shown = students.filter(s =>
    `${s.studentname} ${s.studentaddress} ${s.mobile}`.toLowerCase().includes(search.toLowerCase()))

  return (
    <>
      <nav className="topbar">
        <div className="inner">
          <div className="brand">🎓 PlaceMe<small>Campus Placement Tracker</small></div>
          <div className="tabs">
            {['Dashboard', 'Students', 'Companies'].map(t => (
              <button key={t} className={tab === t ? 'active' : ''} onClick={() => setTab(t)}>{t}</button>
            ))}
          </div>
        </div>
      </nav>
      <main>
      {tab === 'Dashboard' && <Dashboard students={students} />}
      {tab === 'Companies' && <Companies />}
      {tab === 'Students' && <>
      {!open && <button className="btn btn-primary mb-3" onClick={() => { setForm(empty); setOpen(true) }}>+ Add Student</button>}
      {open && <div className="card mb-4">
        <div className="card-header">{form.id ? 'Edit Student' : 'Add Student'}</div>
        <div className="card-body row">
          {fields.map(([key, label]) => (
            <div className="col-md-4 mb-3" key={key}>
              <label className="form-label fw-semibold">{label}</label>
              <input className="form-control" value={form[key] ?? ''}
                onChange={e => setForm({ ...form, [key]: e.target.value })} />
            </div>
          ))}
          <div>
            <button className="btn btn-primary me-2" onClick={form.id ? update : register}>{form.id ? 'Update' : 'Register'}</button>
            <button className="btn btn-outline-secondary" onClick={() => { setForm(empty); setOpen(false) }}>Cancel</button>
          </div>
        </div>
      </div>}
      <div className="card">
        <div className="card-header">Student List</div>
        <div className="card-body table-responsive">
          <input className="form-control mb-3" placeholder="🔍 Search by name, address or mobile"
            value={search} onChange={e => setSearch(e.target.value)} />
          <table className="table table-hover">
            <thead><tr><th>Name</th><th>Address</th><th>Mobile</th><th>Branch</th><th>CGPA</th><th>Skills</th><th>Resume</th><th>Status</th><th>Actions</th></tr></thead>
            <tbody>
              {shown.map(s => (
                <tr key={s.id}>
                  <td>{s.studentname}</td><td>{s.studentaddress}</td><td>{s.mobile}</td>
                  <td>{s.branch}</td><td>{s.cgpa}</td><td>{s.skills}</td>
                  <td>{/^https?:\/\//i.test(s.resume || '') && <a href={s.resume} target="_blank" rel="noreferrer">View</a>}</td>
                  <td>
                    <select className="form-select form-select-sm" style={{ minWidth: 130 }}
                      value={s.status || 'Applied'} onChange={e => setStatus(s, e.target.value)}>
                      <option>Applied</option><option>Shortlisted</option><option>Placed</option>
                    </select>
                  </td>
                  <td>
                    <button className="btn btn-sm btn-warning me-2" onClick={() => { setForm(s); setOpen(true); window.scrollTo(0, 0) }}>Edit</button>
                    <button className="btn btn-sm btn-danger" onClick={() => remove(s.id)}>Delete</button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
      </>}
      </main>
    </>
  )
}
