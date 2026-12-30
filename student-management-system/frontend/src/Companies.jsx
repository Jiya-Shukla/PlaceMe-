import { useEffect, useState } from 'react'

const API = 'http://localhost:8081/api/company'
const empty = { name: '', packageLpa: '', minCgpa: '', skill: '', driveDate: '' }
const fields = [['name', 'Company Name'], ['packageLpa', 'Package (LPA)'], ['minCgpa', 'Minimum CGPA'], ['skill', 'Required Skill'], ['driveDate', 'Drive Date']]

export default function Companies() {
  const [form, setForm] = useState(empty)
  const [companies, setCompanies] = useState([])

  const [result, setResult] = useState(null)

  const check = async company => {
    try {
      const res = await fetch('http://localhost:8081/api/student/getAll')
      if (!res.ok) throw new Error('Server error ' + res.status)
      const split = text => (text || '').toLowerCase().split(',').map(x => x.trim()).filter(Boolean)
      const needed = split(company.skill)
      const list = (await res.json()).filter(s =>
        (s.cgpa ?? 0) >= (company.minCgpa ?? 0) &&
        (!needed.length || split(s.skills).some(x => needed.includes(x))))
      setResult({ company: company.name, list })
    } catch (e) {
      alert(e.message)
    }
  }

  async function call(path, options) {
    const res = await fetch(API + path, options)
    if (!res.ok) throw new Error('Server error ' + res.status)
    return res
  }
  const load = () => call('/getAll').then(r => r.json()).then(setCompanies).catch(e => alert(e.message))
  useEffect(() => { load() }, [])

  const add = () => {
    if (!form.name.trim()) return alert('Company ka naam likhein')
    call('/save', { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify(form) })
      .then(() => { setForm(empty); load() })
      .catch(e => alert(e.message))
  }
  const remove = id => confirm('Delete this company?') &&
    call('/delete/' + id, { method: 'DELETE' }).then(load).catch(e => alert(e.message))

  return (
    <div className="card">
      <div className="card-header">Companies</div>
      <div className="card-body">
        <div className="row">
          {fields.map(([key, label]) => (
            <div className="col-md-3 mb-3" key={key}>
              <label className="form-label fw-semibold">{label}</label>
              <input className="form-control" type={key === 'driveDate' ? 'date' : 'text'} value={form[key]}
                onChange={e => setForm({ ...form, [key]: e.target.value })} />
            </div>
          ))}
        </div>
        <button className="btn btn-primary mb-3" onClick={add}>Add Company</button>
        <div className="table-responsive">
          <table className="table table-hover">
            <thead><tr><th>Company</th><th>Package</th><th>Min CGPA</th><th>Skill</th><th>Drive Date</th><th>Actions</th></tr></thead>
            <tbody>
              {companies.map(c => (
                <tr key={c.id}>
                  <td>{c.name}</td><td>{c.packageLpa}</td><td>{c.minCgpa}</td><td>{c.skill}</td><td>{c.driveDate}</td>
                  <td><button className="btn btn-sm btn-primary me-2" onClick={() => check(c)}>Check Eligible</button>
                    <button className="btn btn-sm btn-danger" onClick={() => remove(c.id)}>Delete</button></td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
        {result && (
          <div className="alert alert-success">
            <strong>{result.company}: {result.list.length} eligible</strong>
            {result.list.map(s => (
              <div key={s.id}>{s.studentname}, {s.branch}, CGPA {s.cgpa}, {s.mobile}</div>
            ))}
          </div>
        )}
      </div>
    </div>
  )
}
