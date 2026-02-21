import { useState, useEffect } from 'react'

const BASE_URL = 'https://botfilter-h5ddh6dye8exb7ha.centralus-01.azurewebsites.net'
const MY_EMAIL = 'roociow@gmail.com'

function App() {
  const [jobs, setJobs] = useState([])
  const [candidate, setCandidate] = useState(null)
  const [repoUrls, setRepoUrls] = useState({})
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState(null)

  useEffect(() => {
    Promise.all([
      fetch(`${BASE_URL}/api/jobs/get-list`).then(res => res.json()),
      fetch(`${BASE_URL}/api/candidate/get-by-email?email=${MY_EMAIL}`).then(res => res.json())
    ])
      .then(([jobsData, candidateData]) => {
        setJobs(jobsData)
        setCandidate(candidateData)
        setLoading(false)
      })
      .catch(() => {
        setError('Error al cargar los datos')
        setLoading(false)
      })
  }, [])

  if (loading) return <p>Cargando...</p>
  if (error) return <p>{error}</p>

  return (
    <div>
      <h1>Posiciones abiertas</h1>
      {jobs.map(job => (
        <div key={job.id}>
          <h2>{job.title}</h2>
          <input
            type="text"
            placeholder="URL de tu repositorio de GitHub"
            value={repoUrls[job.id] || ''}
            onChange={e => setRepoUrls({ ...repoUrls, [job.id]: e.target.value })}
          />
          <button>Submit</button>
        </div>
      ))}
    </div>
  )
}

export default App