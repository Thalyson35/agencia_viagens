import styles from '../css/Home.module.css'
import Mala from '../assets/imagens/mala.jpg'

function Home(){
    return(
        <section className={styles.container_home}>

            <div className={styles.mala}> </div>
            

            <div className={styles.texto}>
                <h2> Econtre aqui a viagem dos seus sonhos</h2>
                <br/>
                <p>Lorem ipsum dolor sit amet consectetur adipisicing elit. Dignissimos porro expedita laboriosam qui quos consectetur culpa, sequi, id hic recusandae delectus omnis nam et voluptatem quam? Dolore provident tenetur hic?</p>
            </div>
        </section>
    )
}

export default Home