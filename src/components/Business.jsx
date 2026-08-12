import { features } from '../constants'
import styles from '../style'
import Button from './Button'

const FeatureRow = ({ number, title, content }) => (
  <article className='group grid gap-4 border-t border-line py-7 sm:grid-cols-[3rem_.8fr_1.15fr_auto] sm:items-start sm:gap-6 last:border-b'>
    <span className='pt-1 font-mono text-[10px] tracking-widest text-secondary'>{number}</span>
    <h3 className='font-display text-xl font-medium tracking-[-0.035em] text-white'>{title}</h3>
    <p className='max-w-[34rem] text-[14px] leading-7 text-muted'>{content}</p>
    <span className='hidden text-xl text-line transition-all duration-300 group-hover:translate-x-1 group-hover:text-secondary sm:block' aria-hidden='true'>→</span>
  </article>
)

const Business = () => (
  <section id='services' className='grid gap-14 py-24 md:grid-cols-[.68fr_1.32fr] md:gap-24 md:py-36'>
    <div className='md:sticky md:top-28 md:self-start'>
      <span className='eyebrow'>What we do</span>
      <h2 className={`${styles.heading2} mt-6`}>One studio from first thought to final build.</h2>
      <p className={`${styles.paragraph} mt-6 max-w-[430px]`}>No hand-off gap between design and development. The idea survives all the way to the browser.</p>
      <Button styles='mt-8'>Tell us what you need</Button>
    </div>
    <div>
      <p className='mb-10 max-w-[700px] font-display text-2xl font-normal leading-[1.45] tracking-[-0.03em] text-white sm:text-3xl'>A website is part message, part interface and part working system. We treat all three with equal care.</p>
      {features.map((feature) => <FeatureRow key={feature.id} {...feature} />)}
    </div>
  </section>
)

export default Business
