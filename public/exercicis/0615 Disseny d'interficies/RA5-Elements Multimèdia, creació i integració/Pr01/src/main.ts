const IMAGES = ['imagen_perro.png', 'imagen_convertida.jpg', 'imagen_convertida.webp']

const gallery = document.getElementById('gallery')!

for (const filename of IMAGES) {


  const card = document.createElement('div')
  card.className = 'card'

  const img = document.createElement('img')
  img.src = filename
  img.alt = filename
  img.width = 300
  card.appendChild(img)

  const table = document.createElement('table')
  table.innerHTML = `
    <tr><th>Fitxer</th>         <td>${filename}</td></tr>
    <tr><th>Dimensions</th>     <td id="dim-${filename}">—</td></tr>
    <tr><th>Orientació</th>     <td id="ori-${filename}">—</td></tr>
    <tr><th>Mida</th>           <td id="size-${filename}">—</td></tr>
    <tr><th>Tipus</th>          <td id="type-${filename}">—</td></tr>
    <tr><th>Temps càrrega</th>  <td id="time-${filename}">—</td></tr>
  `
  card.appendChild(table)
  gallery.appendChild(card)

  img.onload = async () => {
    const w = img.naturalWidth
    const h = img.naturalHeight

    document.getElementById(`dim-${filename}`)!.textContent = `${w} x ${h} px`
    document.getElementById(`ori-${filename}`)!.textContent = w > h ? 'Landscape' : w < h ? 'Portrait' : 'Square'

    const entries = performance.getEntriesByName(img.src) as PerformanceResourceTiming[]
    const entry = entries.at(-1)
    if (entry) {
      document.getElementById(`time-${filename}`)!.textContent = `${entry.duration.toFixed(2)} ms`
    }
    const res = await fetch(img.src, { method: 'HEAD' })
    const bytes = Number(res.headers.get('Content-Length'))
    const mime = res.headers.get('Content-Type') ?? '—'
    document.getElementById(`size-${filename}`)!.textContent = bytes ? `${(bytes / 1024).toFixed(1)} KB` : '—'
    document.getElementById(`type-${filename}`)!.textContent = mime.split(';')[0]
  }
}