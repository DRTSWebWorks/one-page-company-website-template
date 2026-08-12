import { stats } from '../constants'

const Stats = () => (
  <section aria-label='Our process' className='grid border-y border-line sm:grid-cols-3'>
    {stats.map((stat, index) => (
      <article key={stat.id} className={`group grid grid-cols-[3.5rem_1fr] items-center py-6 sm:block sm:px-7 sm:py-8 ${index > 0 ? 'border-t border-line sm:border-l sm:border-t-0' : ''}`}>
        <p className='project-number font-mono text-[11px] text-secondary'>{stat.value}</p>
        <p className='sm:mt-5 text-[13px] font-medium text-muted transition-colors group-hover:text-white'>{stat.title}</p>
      </article>
    ))}
  </section>
)

export default Stats
