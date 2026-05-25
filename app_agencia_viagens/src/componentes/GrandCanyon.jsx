import styles from '../css/GrandCanyon.module.css'
import ComponenteProps from './ComponenteProps'
import Bandeira_USA from '../assets/imagens/usa.png'


function GrandCanyon(){
    return(

        <section className={styles.fundo_canyon}>

        <h1> Venha conhecer o GandCanyon! </h1>
         <ComponenteProps 
         lugar= "Estados Unidos"
         texto= "O Grand Canyon, localizado no estado do Arizona, nos Estados Unidos, é uma das maravilhas naturais mais impressionantes do mundo. Esculpido pelo Rio Colorado ao longo de milhões de anos, ele é um imenso desfiladeiro que revela camadas sobrepostas de rocha avermelhada, contando a história geológica da Terra em suas paredes."
         bandeira={Bandeira_USA}/>

        </section>


    )
}
export default GrandCanyon