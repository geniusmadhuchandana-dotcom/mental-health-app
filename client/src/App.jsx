import { useState } from 'react'

function App() {
  const games = [
    { title: 'Memory Match', path: '../games/memory.html', desc: 'Train attention with a calm memory card game.' },
    { title: 'Breathing Exercise', path: '../games/breathing.html', desc: 'A guided breathing exercise to relax and reset.' },
    { title: 'Journaling Prompt', path: '../games/journal.html', desc: 'Write short, private journal entries to reflect and release.' },
    { title: 'Mood Tracker', path: '../games/mood.html', desc: 'Log your mood quickly and see recent trends.' },
    { title: 'Gratitude Journal', path: '../games/gratitude.html', desc: 'Daily practice of noting things you\'re grateful for.' },
    { title: 'Progressive Relaxation', path: '../games/relax.html', desc: 'Guided muscle tension and release to reduce stress.' },
    { title: 'Mindful Coloring', path: '../games/coloring.html', desc: 'Click to color shapes and focus on the present moment.' },
    { title: 'Positive Affirmations', path: '../games/affirmations.html', desc: 'Read and save uplifting affirmations for yourself.' },
    { title: 'Anger Management', path: '../games/anger.html', desc: 'Evidence-based techniques to manage and reduce anger.' },
  ]

  return (
    <div className="app">
      <header className="site-header">
        <div className="container">
          <h1>Mental Health Games</h1>
          <p className="tag">Short, supportive games and exercises for mental wellbeing.</p>
        </div>
      </header>

      <main className="container">
        <section className="intro">
          <p>Choose a quick activity to relax, focus, or play. These small practices can help with grounding and stress relief.</p>
        </section>

        <section className="games-grid">
          {games.map((g, i) => (
            <article className="card" key={i}>
              <h2>{g.title}</h2>
              <p>{g.desc}</p>
              <a className="btn" href={g.path}>Open</a>
            </article>
          ))}
          <article className="card">
            <h2>More coming</h2>
            <p>We'll add mindful puzzles, soundscapes, and guided journaling soon.</p>
            <button className="btn" disabled>Coming soon</button>
          </article>
        </section>

        <footer className="footnote">
          <p>This site is for supportive, non-clinical activities. If you're in crisis, please contact local emergency services or a crisis line.</p>
        </footer>
      </main>
    </div>
  )
}

export default App
