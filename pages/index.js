import Head from 'next/head'
import Image from 'next/image'
import Header from '../components/Header'
import Footer from '../components/Footer'
import styles from '../styles/Home.module.css'

export default function Home() {
  return (
    <div className={styles.container}>
      <Head>
        <title>Portfolio</title>
        <meta name="description" content="My portfolio site" />
      </Head>

      <Header />

      <main className={styles.main}>
        <section className={styles.hero}>
          <div className={styles.profile}>
            <Image src="/images/profile.svg" alt="Profile" width={140} height={140} />
          </div>
          <h1 className={styles.title}>Hi, I'm Jesse — a Developer</h1>
          <p className={styles.description}>I build web apps using React and Next.js.</p>
        </section>

        <section className={styles.projects}>
          <h2>Featured Projects</h2>
          <div className={styles.grid}>
            <a className={styles.card} href="/projects/project-1">
              <Image src="/images/project1.svg" alt="Project 1" width={300} height={180} />
              <h3>Project One</h3>
              <p>Small description of project one.</p>
            </a>

            <a className={styles.card} href="/projects/project-2">
              <Image src="/images/project2.svg" alt="Project 2" width={300} height={180} />
              <h3>Project Two</h3>
              <p>Small description of project two.</p>
            </a>
          </div>
        </section>
      </main>

      <Footer />
    </div>
  )
}
