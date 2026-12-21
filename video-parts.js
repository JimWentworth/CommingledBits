// Rejoin byte ranges only when the visitor opens a film.
export async function playParts(video, file) {
  const count = {'energy-nexus.mp4':3,'notebooklm-research.mp4':2,'revolutions.mp4':3,'thousand-brains.mp4':2,'learning-debate.mp4':3}[file]
  if (!count) throw new Error('Unknown film')
  const controller = new AbortController()
  let url
  const observer = new MutationObserver(() => {
    if (video.isConnected) return
    controller.abort()
    if (url) URL.revokeObjectURL(url)
    observer.disconnect()
  })
  if (!video.isConnected) return
  observer.observe(document.body,{childList:true,subtree:true})
  const status = document.createElement('span')
  status.setAttribute('role','status')
  status.textContent = 'Loading video…'
  status.style.cssText='position:absolute;top:45%;left:50%;transform:translateX(-50%);color:white;background:#111;padding:8px;z-index:4'
  video.after(status)
  try {
    const parts = await Promise.all(Array.from({length:count},async (_,i)=>{
      const response = await fetch('import/'+file+'.part0'+i,{signal:controller.signal})
      if (!response.ok) throw new Error('Missing video part')
      return response.blob()
    }))
    if (!video.isConnected) return
    status.remove()
    url = URL.createObjectURL(new Blob(parts,{type:'video/mp4'}))
    video.src = url
    video.play().catch(()=>video.focus())
  } catch(e) {
    if (video.isConnected) status.textContent='Video unavailable. Close and reopen to retry.'
  }
}
