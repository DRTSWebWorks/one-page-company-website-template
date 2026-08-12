import styles from '../style'

const ProjectVisual = () => (
  <div className='work-preview relative min-h-[31rem] border border-line bg-panel p-5 sm:min-h-[37rem] sm:p-8'>
    <div className='absolute inset-5 border border-line bg-primary sm:inset-8' />
    <div className='work-preview__layer absolute bottom-5 left-12 right-5 top-12 overflow-hidden border border-secondary/40 bg-surface shadow-panel sm:bottom-8 sm:left-20 sm:right-8 sm:top-20'>
      <div className='flex h-10 items-center justify-between border-b border-line px-4 font-mono text-[8px] uppercase tracking-widest text-muted'>
        <span>Live project / Responsive</span><span className='text-secondary'>●</span>
      </div>
      <div className='blueprint-grid relative flex h-[calc(100%-2.5rem)] flex-col justify-between overflow-hidden p-6 sm:p-9'>
        <div className='flex justify-between font-mono text-[8px] uppercase tracking-widest text-muted'><span>Project 014</span><span>Web system</span></div>
        <p className='font-display text-[clamp(3.4rem,8vw,6.8rem)] font-medium leading-[0.82] tracking-[-0.08em] text-white'>LESS<br /><span className='text-secondary'>NOISE.</span></p>
        <div className='grid grid-cols-[1fr_auto] items-end gap-6 border-t border-line pt-5'>
          <p className='max-w-[16rem] text-[11px] leading-5 text-muted'>A clearer offer. A shorter path. A website people can understand.</p>
          <span className='grid h-10 w-10 place-items-center bg-secondary text-primary' aria-hidden='true'>↗</span>
        </div>
      </div>
    </div>
    <span className='absolute left-3 top-24 font-mono text-[8px] text-secondary [writing-mode:vertical-rl] sm:left-5'>BEFORE / AFTER</span>
  </div>
)

const Billing = () => (
  <section id='work' className='grid items-center gap-14 border-t border-line py-24 md:grid-cols-[1.08fr_.92fr] md:gap-24 md:py-36'>
    <ProjectVisual />
    <div>
      <span className='eyebrow'>Selected direction</span>
      <h2 className={`${styles.heading2} mt-6`}>Make the complicated easy to choose.</h2>
      <p className={`${styles.paragraph} mt-6 max-w-[500px]`}>For a growing service business, we turned a dense list of capabilities into one clear story, a flexible page system and a direct route to enquiry.</p>
      <div className='mt-10 grid grid-cols-2 border-y border-line'>
        <div className='py-6 pr-4'><p className='font-mono text-[9px] uppercase tracking-widest text-muted'>Scope</p><p className='mt-2 text-sm font-medium text-white'>Strategy + website</p></div>
        <div className='border-l border-line py-6 pl-6'><p className='font-mono text-[9px] uppercase tracking-widest text-muted'>Built for</p><p className='mt-2 text-sm font-medium text-white'>Speed + growth</p></div>
      </div>
      <a href='#contact' className='secondary-button mt-7'>Discuss your website <span className='arrow-icon' aria-hidden='true'>↗</span></a>
    </div>
  </section>
)

export default Billing
