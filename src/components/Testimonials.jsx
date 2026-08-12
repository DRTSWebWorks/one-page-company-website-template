import { principles } from '../constants'
import styles from '../style'
import Feedback from './Feedback'

const Testimonials = () => (
  <section id='studio' className='border-t border-line py-24 md:py-36'>
    <div className='flex flex-col justify-between gap-8 md:flex-row md:items-end'>
      <div>
        <span className='eyebrow'>The studio standard</span>
        <h2 className={`${styles.heading2} mt-6 max-w-[780px]`}>Original work, with practical thinking underneath.</h2>
      </div>
      <p className='max-w-[360px] text-sm leading-7 text-muted'>Good design is not decoration. It makes the business easier to understand and the next action easier to take.</p>
    </div>
    <div className='mt-14 grid gap-2 md:grid-cols-2'>
      {principles.map((principle, index) => <Feedback key={principle.id} {...principle} featured={index === 0} />)}
    </div>
  </section>
)

export default Testimonials
