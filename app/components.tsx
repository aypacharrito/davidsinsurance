import Link from "next/link";

export function Header(){
  return <header className="site-header">
    <div className="shell nav">
      <Link href="/" aria-label="David's Insurance home">
        <picture>
          <source srcSet="/davids-insurance-logo-dark.svg" media="(prefers-color-scheme: dark)"/>
          <img src="/davids-insurance-logo.svg" alt="David's Insurance" width={220} height={55}/>
        </picture>
      </Link>
      <nav aria-label="Main navigation">
        <Link href="/#services">Insurance</Link>
        <Link href="/contact">Contact</Link>
      </nav>
      <a className="nav-call" href="tel:+18005424242">1-800-542-4242</a>
    </div>
  </header>
}

export function Footer(){
  return <footer>
    <div className="shell footer-grid">
      <div>
        <img src="/davids-insurance-logo.svg" alt="David's Insurance" width={220} height={55} loading="lazy"/>
        <p>Real help finding coverage that fits your needs and your budget.</p>
      </div>
      <div>
        <h3>Contact</h3>
        <a href="tel:+18005424242">1-800-542-4242</a>
        <a href="mailto:davidscarinsurance@gmail.com">davidscarinsurance@gmail.com</a>
        <p>14445 Victory Blvd.<br/>Van Nuys, CA 91401</p>
      </div>
      <div>
        <h3>Information</h3>
        <Link href="/sms">SMS Opt-In</Link>
        <Link href="/privacy">Privacy Policy</Link>
        <Link href="/terms">Terms & Conditions</Link>
      </div>
    </div>
    <div className="shell footer-bottom">
      <span>© 2026 David's Insurance. All rights reserved.</span>
      <span>Auto, Home and Life</span>
    </div>
  </footer>
}
