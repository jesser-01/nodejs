import Header from '../components/Header'
import Footer from '../components/Footer'
import styles from '../styles/Home.module.css'

export default function About() {
  return (
    <div className={styles.container}>
      <Header />
      <main className={styles.main}>
        <h1>About Me</h1>
        <p>I am a developer who enjoys building web apps with Next.js and React.</p>
      </main>
      <Footer />
    </div>
  )
}
