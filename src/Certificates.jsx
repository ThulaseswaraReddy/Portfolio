import { useEffect, useState } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import { Award, X } from 'lucide-react'
import { certs } from './data'
export default function Certificates() {
  const [img, setImg] = useState(null)
  useEffect(() => {
    const key = e => e.key === 'Escape' && setImg(null)
    addEventListener('keydown', key); return () => removeEventListener('keydown', key)
  }, [])
  return <>
    <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
      {certs.map(([title, org, file]) => {
        const url = '/certificates/' + file
        const body = <><Award className="shrink-0 text-teal-300"/><span><b className="block text-white">{title}</b><small>{org}</small></span></>
        const cls = 'card flex gap-3 text-left hover:border-teal-300 cursor-pointer'
        return file.endsWith('.pdf')
          ? <a key={file} className={cls} href={url} target="_blank" rel="noreferrer">{body}</a>
          : <button key={file} className={cls} onClick={() => setImg({url, title})}>{body}</button>
      })}
    </div>
    <AnimatePresence>{img &&
      <motion.div role="dialog" aria-modal="true" aria-label={img.title} className="fixed inset-0 z-50 flex items-center justify-center bg-black/90 p-4" initial={{opacity:0}} animate={{opacity:1}} exit={{opacity:0}} onClick={() => setImg(null)}>
        <button autoFocus className="btn absolute right-4 top-4 bg-black" aria-label="Close"><X/></button>
        <motion.img src={img.url} alt={img.title} className="max-h-full max-w-full" initial={{scale:.9}} animate={{scale:1}} exit={{scale:.9}}/>
      </motion.div>}
    </AnimatePresence>
  </>
}
