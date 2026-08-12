import styles from '../style'

const steps = [
  { number: '01', title: 'Find the point', copy: 'We get clear on the audience, the business goal and the one idea the website should leave behind.' },
  { number: '02', title: 'Make it visible', copy: 'We turn the direction into a responsive prototype with real content, interaction and a distinct visual language.' },
  { number: '03', title: 'Build it properly', copy: 'We develop, test and launch the site with performance, accessibility and maintainability built in.' },
]

const CardDeal = () => (
  <section id='approach' className='border-t border-line py-24 md:py-36'>
    <div className='grid gap-10 md:grid-cols-[1.1fr_.9fr] md:gap-20'>
      <div>
        <span className='eyebrow'>Our approach</span>
        <h2 className={`${styles.heading2} mt-6 max-w-[780px]`}>Fewer layers. Better conversations. Stronger work.</h2>
      </div>
      <p className={`${styles.paragraph} max-w-[500px] md:pt-12`}>You work directly with the people making the website. Decisions happen quickly, feedback stays useful and nothing important gets lost in translation.</p>
    </div>
    <div className='mt-16 grid md:grid-cols-3 md:mt-24'>
      {steps.map((step, index) => (
        <article key={step.number} className={`group relative min-h-[19rem] border-t border-line py-8 md:min-h-[23rem] md:px-9 ${index > 0 ? 'md:border-l' : ''} ${index === 2 ? 'border-b md:border-b-0' : ''}`}>
          <span className='font-mono text-[10px] text-secondary'>{step.number}</span>
          <div className='absolute bottom-8 left-0 right-0 md:left-9 md:right-9'>
            <h3 className='font-display text-3xl font-medium tracking-[-0.045em] text-white transition-colors group-hover:text-secondary'>{step.title}</h3>
            <p className='mt-4 max-w-[330px] text-[14px] leading-7 text-muted'>{step.copy}</p>
          </div>
        </article>
      ))}
    </div>
  </section>
)

export default CardDeal
