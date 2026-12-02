
function Navbar() {
  return (
    <header className="topbar">
      <a className="brand" href="/" aria-label="Pennywise home">
        <span className="brand-mark" aria-hidden="true">$</span>
        <span>pennywise</span>
      </a>
      <span className="topbar-label">
        <span className="online-dot" />
        Personal finance
      </span>
    </header>
  )
}

export default Navbar
