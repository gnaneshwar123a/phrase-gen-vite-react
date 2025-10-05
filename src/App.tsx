
import StreamTap from './components/StreamTap'
import DirectLookup from './components/DirectLookup'

export default function App(){
  return (
    <div className="app">
      <header className="toolbar" aria-label="Header">
        <h1 style={{margin:0, fontSize:'1.1rem'}}>phrase gen — Generator-driven stream</h1>
      </header>

      <StreamTap />
      <DirectLookup />

      <footer className="footer">
        

      </footer>
    </div>
  )
}
