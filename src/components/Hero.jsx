import Button from './Button'

const Viewfinder = () => (
  <div className='blueprint-grid relative mt-14 grid min-h-[21rem] overflow-hidden border border-line bg-surface md:grid-cols-[1fr_4rem] md:min-h-[25rem]'>
    <div className='relative min-w-0 overflow-hidden p-5 sm:p-8 md:p-10'>
      <div className='flex items-center justify-between border-b border-line pb-4 font-mono text-[9px] uppercase tracking-[0.16em] text-muted'>
        <span>Viewport / 1440 × 900</span>
        <span className='flex items-center gap-2'><i className='h-1.5 w-1.5 rounded-full bg-secondary' /> Building live</span>
      </div>
      <div className='mt-8 grid items-end gap-8 sm:grid-cols-[1fr_auto]'>
        <div>
          <p className='font-mono text-[9px] uppercase tracking-[0.18em] text-secondary'>The useful website</p>
          <p className='mt-4 max-w-[48rem] font-display text-[clamp(2.8rem,7vw,6.8rem)] font-medium leading-[0.86] tracking-[-0.075em] text-white'>MAKE IT<br /><span className='outline-word'>CLEAR.</span></p>
        </div>
        <div className='hidden w-48 border-l border-line pl-5 pb-2 text-[11px] leading-6 text-muted sm:block'>
          <p>One message.</p>
          <p>One next step.</p>
          <p className='text-secondary'>Zero clutter.</p>
        </div>
      </div>
      <div className='scan-line absolute left-0 right-0 top-20 h-px bg-secondary/50' />
      <div className='cursor-mark absolute bottom-16 right-12 hidden md:block' aria-hidden='true'>
        <svg width='26' height='32' viewBox='0 0 26 32' fill='none'><path d='M2 2L23 18H13L8 29L2 2Z' fill='#00dce6' stroke='#00040f' strokeWidth='2'/></svg>
        <span className='ml-5 bg-secondary px-2 py-1 font-mono text-[8px] text-primary'>DRTS</span>
      </div>
      <div className='absolute bottom-4 left-5 right-5 flex items-center justify-between font-mono text-[8px] uppercase tracking-widest text-muted sm:left-8 sm:right-8 md:left-10 md:right-10'>
        <span>Structure → Story → Action</span><span>01 / 01</span>
      </div>
    </div>
    <div className='hero-code-rail flex items-center justify-center border-t border-line bg-panel px-4 py-3 font-mono text-[8px] uppercase tracking-[0.22em] text-muted md:border-l md:border-t-0'>
      &lt;designed /&gt;&nbsp;&nbsp; &lt;built /&gt;&nbsp;&nbsp; &lt;tested /&gt;
    </div>
  </div>
)

const Hero = () => (
  <section id='home' className='pb-14 pt-16 md:pb-20 md:pt-24'>
    <div className='grid items-end gap-10 md:grid-cols-[1fr_22rem] md:gap-16'>
      <div className='min-w-0'>
        <span className='eyebrow'>Independent web design studio</span>
        <h1 className='mt-7 max-w-[66rem] font-display text-[clamp(3.6rem,9.4vw,9rem)] font-medium leading-[0.83] tracking-[-0.085em] text-white'>Websites with a <span className='text-secondary'>point of view.</span></h1>
      </div>
      <div className='pb-2 md:pb-3'>
        <p className='max-w-[23rem] text-[16px] leading-[1.7] text-muted'>DRTSWebWorks designs and builds sharp, fast websites for businesses that have outgrown the ordinary.</p>
        <div className='mt-7 flex flex-wrap gap-3'><Button /><a href='#work' className='secondary-button'>View work <span aria-hidden='true'>↓</span></a></div>
      </div>
    </div>
    <Viewfinder />
  </section>
)

export default Hero
