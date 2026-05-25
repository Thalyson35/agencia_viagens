import styles from '../css/Escocia.module.css'
import ComponenteProps from './ComponenteProps'
import Bandeira_escocia from '../assets/imagens/escocia.png'

function Escocia(){
    return(

        <section className={styles.fundo_escocia}>

        <h1> Venha conhecer a Escócia! </h1>
        <ComponenteProps 
            lugar="Escócia"
            texto="Esse páis fantástico, com seus encantos e seus castelos medievias, te aguarda para um roteiro inisquecível, com boa comida, ótimas instalações e um clima agradavél!" 
            bandeira={Bandeira_escocia}/>

        </section>





    )
}
export default Escocia