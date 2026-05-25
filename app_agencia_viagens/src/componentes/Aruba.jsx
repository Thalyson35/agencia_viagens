import styles from '../css/Aruba.module.css'
import ComponenteProps from './ComponenteProps'
import Bandeira_aruba from '../assets/imagens/aruba.png'

function Aruba(){
    return(

        <section className={styles.fundo_aruba}>

        <h1> Venha conhecer a Aruba! </h1>
            <ComponenteProps 
            lugar= "Aruba"
            texto= "Aruba é uma ilha caribenha de águas cristalinas e areia branca, localizada ao largo da costa da Venezuela. Pertencente ao Reino dos Países Baixos, o lugar mistura a influência europeia com o calor e a vibração latina, resultando em uma cultura acolhedora e multilíngue"
            bandeira= {Bandeira_aruba}
            />
        </section>


    )
}
export default Aruba