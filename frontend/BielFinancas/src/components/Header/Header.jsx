import './Header.css'
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome'
import { faBars } from "@fortawesome/free-solid-svg-icons"
import { useState } from 'react'
import { Link } from 'react-router'

function Header() {

    const [ showMenu, setShowMenu ] = useState(false)

    const toggleMenu = () => {
        //esta setando a função do menu como o contrario do estado atual, ou seja, se esta true vai para false e viceversa
        setShowMenu(!showMenu)
    }

    return(
        <>
        <section className='container-header'> 
            <div className='div-width'>
                <div className='div-logo'>
                    <Link to="/" className='link-logo'><h2>Biel<span>Finanças</span></h2></Link>
                </div>
                <div className='div-links'>
                    <ul>
                        <Link to="/about" className='link-header'>Sobre</Link>
                        <Link to="/releases" className='link-header'>Lançamento</Link>
                        <Link to="/wallet" className='link-header'>Carteira</Link>
                    </ul>
                </div>
                    <div className='menu-button'>
                        <button onClick={toggleMenu}><FontAwesomeIcon icon={faBars}/></button>
                    </div>
            </div>
            
        </section>
        
        {/* menu mobile */}
        {/* se o showMenu for true, ele renderiza o componente
        se ele for true e for clicado novamente, passa a ser false
        esse é a logica por traz desse menu sandwich */}
        {showMenu && (<section className='container-mobileMenu'>
            <div className='inner-mobileMenu'>
                <a href="">Sobre</a>
                <a href="">Lançamento</a>
                <a href="">Carteira</a>
            </div>
        </section>) }
        
        </>
    )
}

export default Header