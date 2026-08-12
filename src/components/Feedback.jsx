const Feedback = ({ number, title, content, featured = false }) => (
  <article className={`${featured ? 'bg-secondary text-primary md:col-span-2' : 'bg-panel text-white'} flex min-h-[19rem] flex-col justify-between p-7 sm:p-9`}>
    <div className='flex items-start justify-between'>
      <span className={`font-mono text-[10px] ${featured ? 'text-primary/60' : 'text-secondary'}`}>{number}</span>
      <span className={`h-2 w-2 ${featured ? 'bg-primary' : 'bg-secondary'}`} aria-hidden='true' />
    </div>
    <div>
      <h3 className={`${featured ? 'max-w-[50rem] text-3xl sm:text-5xl' : 'text-2xl'} font-display font-medium leading-[1.03] tracking-[-0.05em]`}>{title}</h3>
      <p className={`${featured ? 'max-w-[42rem] text-primary/70' : 'text-muted'} mt-5 max-w-[30rem] text-[14px] leading-7`}>{content}</p>
    </div>
  </article>
)

export default Feedback
