import React from 'react'
import Container from './Container'
import HeroBg from "../assets/hero-bg.jpg"
function Hero() {
    return (
        <section 
            style={{ 'backgroundImage': `url(${HeroBg})` }}
            className={`main-hero py-14 w-full min-h-screen`}
        >
            <Container>
                <h1>Hero Title</h1>
            </Container>
        </section>
    )
}

export default Hero
