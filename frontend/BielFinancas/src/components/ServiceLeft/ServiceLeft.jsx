import './ServiceLeft.css'
import imgEquipe from '../../../public/images/img-equipe.jpg'

function ServiceLeft() {
    return(
        <section className='container-serviceLeft'>
            <div>
                <img src={imgEquipe} alt="" />
            </div>
        </section>
    )
}

export default ServiceLeft