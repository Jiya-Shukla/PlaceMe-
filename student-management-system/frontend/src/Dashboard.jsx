import { useEffect, useState } from 'react'

export default function Dashboard({ students }) {
  const [selected, setSelected] = useState(null)
  const [companies, setCompanies] = useState([])
  useEffect(() => {
    fetch('http://localhost:8081/api/company/getAll')
      .then(r => r.ok ? r.json() : [])
      .then(setCompanies)
      .catch(() => setCompanies([]))
  }, [])
  const today = new Date().toLocaleDateString('en-CA')
  const drives = companies.filter(c => c.driveDate && c.driveDate >= today)
    .sort((a, b) => a.driveDate.localeCompare(b.driveDate))
  const count = status => students.filter(s => (s.status || 'Applied') === status).length
  const stats = [['Total students', students.length], ['Applied', count('Applied')],
    ['Shortlisted', count('Shortlisted')], ['Placed', count('Placed')]]

  const branches = {}
  students.forEach(s => {
    const name = (s.branch || '').trim().toUpperCase() || 'NOT SET'
    branches[name] ??= { total: 0, placed: 0 }
    branches[name].total++
    if (s.status === 'Placed') branches[name].placed++
  })

  return (
    <div className="card mb-4">
      <div className="card-header">Dashboard</div>
      <div className="card-body">
        <div className="row text-center">
          {stats.map(([label, value]) => (
            <div className="col-6 col-md-3 mb-3" key={label}>
              <button className={'btn w-100 ' + (selected === label ? 'btn-primary' : 'btn-outline-secondary')}
                onClick={() => setSelected(selected === label ? null : label)}>
                <div className="fs-2 fw-bold">{value}</div>
                <div>{label}</div>
              </button>
            </div>
          ))}
        </div>
        {selected && (
          <ul className="list-group mb-3">
            {students.filter(s => selected === 'Total students' || (s.status || 'Applied') === selected).map(s => (
              <li className="list-group-item" key={s.id}>{s.studentname}, {s.branch}, CGPA {s.cgpa}, {s.mobile}</li>
            ))}
            {count(selected) === 0 && selected !== 'Total students' && <li className="list-group-item">No students here yet.</li>}
          </ul>
        )}
        <h6 className="fw-bold">Upcoming drives</h6>
        <ul className="list-group mb-3">
          {drives.map(c => (
            <li className="list-group-item" key={c.id}>{c.driveDate}: {c.name}, {c.packageLpa} LPA</li>
          ))}
          {!drives.length && <li className="list-group-item">No upcoming drives. Add a drive date in Companies.</li>}
        </ul>
        {Object.entries(branches).map(([name, b]) => (
          <div className="mb-2" key={name}>
            <div>{name}: {b.placed} of {b.total} placed</div>
            <div className="progress">
              <div className="progress-bar bg-success" style={{ width: (b.placed / b.total) * 100 + '%' }} />
            </div>
          </div>
        ))}
      </div>
    </div>
  )
}
