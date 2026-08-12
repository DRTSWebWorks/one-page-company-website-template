import styles from '../style'
import Button from './Button'

const CTA = () => (
  <section id='contact' className='blueprint-grid relative my-20 overflow-hidden border border-secondary/40 bg-panel px-6 py-16 sm:px-12 sm:py-20 md:my-28 md:px-20 md:py-24'>
    <div className='absolute -right-20 -top-24 h-72 w-72 rounded-full border border-secondary/20' />
    <div className='absolute right-2 top-3 h-44 w-44 rounded-full border border-secondary/20' />
    <div className='relative z-10 grid items-end gap-10 md:grid-cols-[1fr_auto]'>
      <div>
        <span className='font-mono text-[10px] uppercase tracking-[0.18em] text-secondary'>Have a website in mind?</span>
        <h2 className={`${styles.heading2} mt-6 max-w-[840px]`}>Let’s make something people remember for the right reasons.</h2>
        <p className='mt-6 max-w-[560px] text-[16px] leading-7 text-muted'>Tell us what needs to change, where the business is going and what a better website should do.</p>
      </div>
      <Button href='mailto:hello@drtswebworks.com'>hello@drtswebworks.com</Button>
    </div>
  </section>
)

export default CTA
