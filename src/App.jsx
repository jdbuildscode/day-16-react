import './App.css'
import Card from './Card'

function App() {
  return (
    <div className="app">

      <nav className="navbar">
        <h2 className="logo">JD Builds</h2>
        <p className="status">🟢 Open to work</p>
      </nav>

      <section className="hero">
        <h1>Frontend Developer</h1>
        <p>Building from zero to remote. Day 16 of 180.</p>
        <button className="btn">View My Work</button>
      </section>

      <section className="cards">
        <Card title="HTML" description="Structure of the web" />
        <Card title="CSS" description="Style and layout" />
        <Card title="JavaScript" description="Logic and behaviour" />
        <Card title="React" description="Currently learning" />
      </section>

    </div>
  )
}

export default App