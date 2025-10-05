
import { useEffect, useMemo, useRef, useState } from 'react'
import { verseStream } from '../lib/verseStream'

export default function StreamTap(){
  const [bufferLines, setBufferLines] = useState<string[]>([])
  const [cursorBlink, setCursorBlink] = useState<boolean>(false)
  const verseStreamGen = useRef<AsyncGenerator<string> | null>(null)

  // respect prefers-reduced-motion
  const motionOK = useMemo(() => {
    if (typeof window === 'undefined') return false
    return !window.matchMedia('(prefers-reduced-motion: reduce)').matches
  }, [])

  useEffect(() => {
    verseStreamGen.current = verseStream()
    if(motionOK){
      const id = setInterval(() => setCursorBlink(v => !v), 600)
      return () => clearInterval(id)
    }
  }, [motionOK])

  const pullNext = async () => {
    if(!verseStreamGen.current) return
    const { value } = await verseStreamGen.current.next()
    if(typeof value === 'string'){
      setBufferLines(prev => [...prev, value])
    }
  }

  const clear = () => setBufferLines([])

  return (
    <section>
      <div className="toolbar">
        <button className="btn iconbtn" onClick={pullNext} aria-label="Random">
          ▶ Random
        </button>
        <button className="btn iconbtn" onClick={clear} aria-label="Clear">
          <svg width="16" height="16" viewBox="0 0 24 24" aria-hidden="true"><path fill="currentColor" d="M9 3h6l1 2h5v2H3V5h5l1-2Zm1 7v8h2v-8h-2Zm-4 0v8h2v-8H6Zm8 0v8h2v-8h-2Z"/></svg>
          Clear
        </button>
        <span className="footer" style={{marginLeft: 'auto'}}>
          
          <span>Render via <kbd>.map()</kbd></span>
        </span>
      </div>

      <div className="panel" role="log" aria-live="polite">
        {bufferLines.length === 0 && (
          <div className="row">
            <div className="lh">0000</div>
            <div>ready<span className={`caret ${cursorBlink ? 'blink' : ''}`}>&nbsp;</span></div>
          </div>
        )}
        {bufferLines.map((line, idx) => (
          <div className={`row${line.startsWith('!!') ? ' err' : ''}`} key={idx}>
            <div className="lh">{String(idx+1).padStart(4,'0')}</div>
            <div>{line}</div>
          </div>
        ))}
      </div>
    </section>
  )
}
