import React from 'react'
import Container from './Container'
import HeroBg from "../assets/hero-bg.jpg"
import Heading from './Heading'
function Hero() {
    return (
        <section 
            style={{ 'backgroundImage': `url(${HeroBg})` }}
            className={`main-hero py-14 w-full min-h-screen`}
        >
            <Container>
                <div className="flex">
                    <div className="flex-1"></div>
                    <div className="flex-1">
                        <Heading type={1}>Heading 1</Heading>
                        <Heading type={2}>Heading 2</Heading>
                        <Heading type={3}>Heading 3</Heading>
                    </div>
                </div>
            </Container>
        </section>
    )
}

export default Hero
