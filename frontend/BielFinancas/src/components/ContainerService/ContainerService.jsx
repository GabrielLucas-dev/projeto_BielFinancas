import "./ContainerService.css"
import ServiceLeft from '../ServiceLeft/ServiceLeft'
import ServiceRight from '../ServiceRight/ServiceRight'

function ContainerService() {
    return(
        <section className="container-service">
            <div className="inner-service">
                <ServiceLeft />
            </div>
            <div className="inner-service">
                <ServiceRight />
            </div>
        </section>
    )
}

export default ContainerService