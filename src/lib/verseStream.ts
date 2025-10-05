
export type VerseRow = {
  bookname: string
  chapter: string
  verse: string
  text: string
}

export type FormatFn = (v: VerseRow) => string

const API = 'https://labs.bible.org/api/?type=json'

export async function fetchRandom(): Promise<VerseRow | null> {
  try{
    const r = await fetch(`${API}&passage=random`)
    if(!r.ok) throw new Error(String(r.status))
    const j = await r.json()
    return (Array.isArray(j) && j.length>0) ? j[0] as VerseRow : null
  }catch{
    return null
  }
}

export async function fetchSpecific(ref: string): Promise<VerseRow | null> {
  try{
    const enc = encodeURIComponent(ref.trim())
    const r = await fetch(`${API}&passage=${enc}`)
    if(!r.ok) throw new Error(String(r.status))
    const j = await r.json()
    return (Array.isArray(j) && j.length>0) ? j[0] as VerseRow : null
  }catch{
    return null
  }
}

export function defaultFormat(v: VerseRow): string {
  return `${v.bookname} ${v.chapter}:${v.verse} — ${v.text}`.trim()
}

export async function* verseStream(format: FormatFn = defaultFormat){
  while(true){
    const v = await fetchRandom()
    if(!v){ yield "!! network error"; continue }
    yield format(v)
  }
}
