import { useState } from 'react'

function JobCard({ job, candidate }) {
    const [repoUrl, setRepoUrl] = useState('')
    const [status, setStatus] = useState(null)

    const handleSubmit = () => {
        if (!repoUrl) {
            setStatus('Por favor ingresá la URL del repositorio')
            return
        }

        setStatus('Enviando...')

        fetch('https://botfilter-h5ddh6dye8exb7ha.centralus-01.azurewebsites.net/api/candidate/apply-to-job', {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({
                uuid: candidate.uuid,
                jobId: job.id,
                candidateId: candidate.candidateId,
                applicationId: candidate.applicationId,
                repoUrl: repoUrl
            })
        })
            .then(res => res.json())
            .then(data => {
                if (data.ok) {
                    setStatus('¡Postulación enviada con éxito!')
                } else {
                    setStatus('Error: ' + JSON.stringify(data))
                }
            })
            .catch(() => setStatus('Error de red al enviar la postulación'))
    }

    return (
        <div className="job-card">
            <h2>{job.title}</h2>
            <input
                type="text"
                placeholder="URL de tu repositorio de GitHub"
                value={repoUrl}
                onChange={e => setRepoUrl(e.target.value)}
            />
            <button onClick={handleSubmit}>Submit</button>
            {status && <p className="status">{status}</p>}
        </div>
    )
}

export default JobCard