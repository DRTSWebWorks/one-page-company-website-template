const Button = ({ styles = '', href = '#contact', children = 'Start a project' }) => (
  <a href={href} className={`primary-button ${styles}`}>
    <span>{children}</span>
    <span className='arrow-icon' aria-hidden='true'>↗</span>
  </a>
)

export default Button
