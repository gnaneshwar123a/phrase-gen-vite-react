
import { useState } from 'react'
import { fetchSpecific, defaultFormat } from '../lib/verseStream'

export default function DirectLookup(){
  const [fixedQuery, setFixedQuery] = useState<string>('John 3:16')
  const [line, setLine] = useState<string>('')

  const onSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    const v = await fetchSpecific(fixedQuery)
    if(!v){ setLine('!! network error'); return }
    setLine(`>> ${defaultFormat(v)}`)
  }

  return (
    <section>
      <form className="toolbar" onSubmit={onSubmit}>
        <input
          className="input"
          aria-label="Verse reference"
          placeholder="Book ch:vs e.g. John 3:16"
          value={fixedQuery}
          onChange={e => setFixedQuery(e.target.value)}
        />
        <button className="btn" type="submit">Lookup</button>
      </form>
      <div className="panel" role="status" aria-live="polite">
        {line ? (
          <div className={`row${line.startsWith('!!') ? ' err' : ''}`}>
            <div className="lh">SPEC</div>
            <div>{line}</div>
          </div>
        ) : (
          <div className="row">
            <div className="lh">SPEC</div>
            <div>type a reference and press Enter</div>
          </div>
        )}
      </div>
    </section>
  )
}
