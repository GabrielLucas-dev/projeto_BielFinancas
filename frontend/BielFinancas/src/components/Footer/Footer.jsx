import './Footer.css'
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome"
import { faFacebookF, faInstagram, faTwitter } from "@fortawesome/free-brands-svg-icons";

function Footer() {
    return(
        <section className='container-footer'>
            <div className='footer-text'>
                <p>Feito por <a href="https://github.com/GabrielLucas-dev">GabrielLucas-dev</a></p>
            </div>
            <div className='inner-icons'>
                <a href=""><FontAwesomeIcon icon={faFacebookF} /></a>
                <a href=""><FontAwesomeIcon icon={faInstagram} /></a>
                <a href=""><FontAwesomeIcon icon={faTwitter} /></a>
            </div>
        </section>
    )
}

export default Footer