import Header from '../components/Header'
import Footer from '../components/Footer'
import styles from '../styles/Home.module.css'

export default function Contact() {
  return (
    <div className={styles.container}>
      <Header />
      <main className={styles.main}>
        <h1>Contact</h1>
        <p>Feel free to reach out via email: <a href="mailto:you@example.com">you@example.com</a></p>
      </main>
      <Footer />
    </div>
  )
}
