import './Banner.css'

function Banner({image}) {
    return(
        <section className='container-banner' 
        style={{ backgroundImage: `url('./images/img-${image}.jpg')` }}
        >  
            <div className='inner-banner'>        
                <h2>Controle as suas finanças<br/> com Biel<span>Finanças</span></h2>
                <p>Lorem ipsum dolor sit amet consectetur adipisicing elit. Perspiciatis et ex suscipit, rerum omnis cum nemo debitis ducimus.</p>
            </div>
        </section>
    )
}

export default Banner