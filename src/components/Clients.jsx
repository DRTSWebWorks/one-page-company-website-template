import { capabilities } from '../constants'

const Clients = () => {
  const repeated = [...capabilities, ...capabilities]

  return (
    <section className='overflow-hidden border-y border-line bg-surface py-8' aria-label='Capabilities'>
      <div className='ticker-track flex items-center' aria-hidden='true'>
        {repeated.map((item, index) => (
          <div key={`${item}-${index}`} className='flex items-center'>
            <span className='mx-8 whitespace-nowrap font-display text-xl font-medium tracking-[-0.035em] text-white sm:mx-12 sm:text-2xl'>{item}</span>
            <span className='text-secondary'>✦</span>
          </div>
        ))}
      </div>
      <span className='sr-only'>{capabilities.join(', ')}</span>
    </section>
  )
}

export default Clients
