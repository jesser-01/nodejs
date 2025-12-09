import Header from '../components/Header'
import Footer from '../components/Footer'
import styles from '../styles/Home.module.css'
import Image from 'next/image'

const projectData = [
  { id: 'project-1', title: 'Project One', description: 'A cool project', image: '/images/project1.svg' },
  { id: 'project-2', title: 'Project Two', description: 'Another cool project', image: '/images/project2.svg' }
]

export default function Projects() {
  return (
    <div className={styles.container}>
      <Header />
      <main className={styles.main}>
        <h1>Projects</h1>
        <div className={styles.grid}>
          {projectData.map(p => (
            <div key={p.id} className={styles.card}>
              <Image src={p.image} alt={p.title} width={300} height={180} />
              <h3>{p.title}</h3>
              <p>{p.description}</p>
            </div>
          ))}
        </div>
      </main>
      <Footer />
    </div>
  )
}
