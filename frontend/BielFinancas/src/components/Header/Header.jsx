import './Header.css'
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome'
import { faBars } from "@fortawesome/free-solid-svg-icons"
import { useState } from 'react'

function Header() {

    const [ showMenu, setShowMenu ] = useState(false)

    const toggleMenu = () => {
        //esta setando a função do menu como o contrario do estado atual, ou seja, se esta true vai para false e viceversa
        setShowMenu(!showMenu)
        console.log(showMenu)
    }

    return(
        <>
        <section className='container-header'> 
            <div className='div-width'>
                <div className='div-logo'>
                    <h2>Biel<span>Finanças</span></h2>
                </div>
                <div className='div-links'>
                    <ul>
                        <li>Sobre</li>
                        <li>Lançamento</li>
                        <li>Carteira</li>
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