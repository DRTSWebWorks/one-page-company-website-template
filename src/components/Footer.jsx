import { footerLinks } from '../constants'

const Footer = () => (
  <div className='pb-8'>
    <div className='grid gap-14 py-16 md:grid-cols-[1.1fr_1.9fr] md:py-20'>
      <div>
        <a href='#home' className='inline-flex items-center gap-3' aria-label='DRTSWebWorks home'>
          <span className='relative grid h-11 w-11 place-items-center border border-secondary text-[12px] font-bold text-secondary' aria-hidden='true'>DW<span className='absolute -bottom-[3px] -right-[3px] h-2 w-2 bg-secondary' /></span>
          <span className='font-display text-xl font-bold tracking-[-0.045em] text-white'>DRTS<span className='font-normal text-secondary'>WebWorks</span></span>
        </a>
        <p className='mt-6 max-w-[350px] text-sm leading-7 text-muted'>Distinctive websites, designed and built with purpose.</p>
        <a href='mailto:hello@drtswebworks.com' className='mt-7 inline-block border-b border-secondary pb-1 text-sm font-medium text-white transition-colors hover:text-secondary'>hello@drtswebworks.com</a>
      </div>
      <div className='grid grid-cols-2 gap-10 sm:grid-cols-3'>
        {footerLinks.map((group) => (
          <div key={group.title}>
            <h3 className='font-mono text-[9px] uppercase tracking-[0.18em] text-muted'>{group.title}</h3>
            <ul className='mt-6 space-y-4'>
              {group.links.map((item) => <li key={item.name}><a className='text-sm font-medium text-white transition-colors hover:text-secondary' href={item.link}>{item.name}</a></li>)}
            </ul>
          </div>
        ))}
      </div>
    </div>
    <div className='grid gap-4 border-t border-line pt-6 text-[10px] font-medium text-muted sm:grid-cols-2 sm:items-center'>
      <p>© 2026 DRTSWebWorks. All rights reserved.</p>
      <p className='sm:text-right'>Designed and developed by DRTSWebWorks.</p>
    </div>
  </div>
)

export default Footer
