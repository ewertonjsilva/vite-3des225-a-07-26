/**
 * @file   src\App.jsx
 * @author Ewerton
 * @date   2026-07-30
 * @desc   [Home do meu site]
 */

import styles from './App.module.css'

function App() {
  return (
    <div className='container'>
      <h1>Home</h1>
      <p>Exemplo parágrafo</p>
      <h2 className={styles.titulo2}>Exemplo h2</h2>
      <h3>Exemplo h3</h3>
      <label htmlFor="">Exemplo label</label>
    </div>
  )
}

export default App
