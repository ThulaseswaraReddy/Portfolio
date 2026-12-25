import { motion } from 'framer-motion'
export const Section = ({ id, title, children }) => (
  <motion.section id={id} className="mx-auto max-w-5xl px-5 py-16" initial={{opacity:0,y:24}} whileInView={{opacity:1,y:0}} viewport={{once:true,amount:.1}}>
    <h2 className="mb-8 text-3xl font-extrabold">{title}</h2>{children}
  </motion.section>
)
export const Ext = ({ href, className = 'btn', children }) => <a className={className} href={href} target="_blank" rel="noreferrer">{children}</a>
