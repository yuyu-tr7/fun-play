const roles = [
  ['Converge AI', 'UI/UX Designer · Shanghai', 'Jul 2025 – Present'],
  ['OpusClip', 'Product Designer', 'May 2024 – Jul 2025'],
  ['Orthogonal', 'UI/UX Designer', 'Nov 2023 – May 2024'],
  ['Because Tech', 'UI/UX Designer', 'May 2021 – Jul 2023'],
];

const education = [
  ['Columbia University', 'M.A. in Instructional Technology & Media', 'New York, 2020–2021'],
  ['HAW Hamburg', 'Exchange program in Media & Film', 'Hamburg'],
  ['University of Shanghai for Science and Technology', 'M.A. in Communication', 'Shanghai, 2015–2019'],
];

const disciplines = [
  ['Design', 'Interfaces and systems for complex creative workflows', 'Figma'],
  ['Code', 'Interactive prototypes and creative coding that bring ideas to life', 'Cursor, Codex & CC'],
  ['Motion', 'Interactions, transitions & visual expression', 'GSAP, Rive, Jitter, AE'],
];

export function About() {
  return <article className="about-studio">
    <header className="about-heading">
      <div><span>Yue Yang® Portfolio</span><span>Creative Tools &amp; Interfaces</span><span>Selected work (2024–26)</span></div>
      <div className="about-title">
        <h1>Design, Code &amp; Motion<br/>for Creative Tools</h1>
      </div>
    </header>
    <section className="about-profile">
      <div>
        <h2>Yue Yang</h2>
        <a href="/">Selected projects ↗</a>
      </div>
      <p>I like making things, taking them apart, and figuring out how they could work better. Usually somewhere between design, code, and motion.</p>
    </section>
    <div className="about-practice">
      {disciplines.map(([name, description, tools]) => <section key={name}>
        <h2>{name}</h2><p>{description}</p><p>{tools}</p>
      </section>)}
    </div>
    <div className="about-resume">
      <div>
        <h2>Skills</h2>
        <p>Figma, Photoshop, Illustrator, Framer, Unity, ComfyUI</p>
        <p>Codex, Cursor, HTML, CSS, JavaScript, React, TypeScript, Next.js</p>
        <p>GSAP, Rive, Jitter, After Effects</p>
        <h2>Courses &amp; labs</h2>
        <p>Udemy Front-End Development Bootcamp<br/>Dribbble Product Designer Bootcamp<br/>Snow Day Learning Lab<br/>Game Research Lab</p>
      </div>
      {([['Employment', roles], ['Education', education]] as const).map(([heading, rows]) =>
        <section key={heading}>
          <h2>{heading}</h2>
          {rows.map(([name, description, date]) => <div key={name}>
            <h3>{name}</h3>
            <p>{description}</p><small>{date}</small>
          </div>)}
        </section>
      )}
    </div>
  </article>;
}
