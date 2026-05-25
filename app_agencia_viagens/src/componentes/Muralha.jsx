import styles from '../css/Muralha.module.css'
import ComponenteProps from './ComponenteProps'
import Bandeira_china from '../assets/imagens/china.png'

function Muralha(){
    return(

        <section className={styles.fundo_muralha}>

        <h1> Venha conhecer a China! </h1>
            <ComponenteProps 
            lugar="China"
            texto="A China é um país de contrastes monumentais, onde uma história milenar se funde a um dos desenvolvimentos tecnológicos mais acelerados do planeta. Localizada no leste da Ásia, é a segunda nação mais populosa do mundo e detém a terceira maior extensão territorial, o que lhe confere uma diversidade geográfica e cultural impressionante." 
            bandeira={Bandeira_china}/>
        </section>

    )
}
export default Muralha