import {
  Billing,
  Business,
  CardDeal,
  Clients,
  CTA,
  Footer,
  Hero,
  Navbar,
  Stats,
  Testimonials,
} from './components'
import styles from './style'

const App = () => (
  <div className='min-h-screen overflow-hidden bg-primary text-white'>
    <a href='#main-content' className='skip-link'>Skip to content</a>
    <header className={`${styles.paddingX} relative z-40 bg-primary`}>
      <div className={styles.boxWidth}>
        <Navbar />
      </div>
    </header>
    <main id='main-content'>
      <div className={styles.paddingX}>
        <div className={styles.boxWidth}>
          <Hero />
          <Stats />
          <Business />
          <Billing />
          <CardDeal />
          <Testimonials />
          <Clients />
          <CTA />
        </div>
      </div>
    </main>
    <footer className={styles.paddingX}>
      <div className={styles.boxWidth}>
        <Footer />
      </div>
    </footer>
  </div>
)

export default App
