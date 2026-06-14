import React from 'react'

type ContainerProps = {
    children: React.ReactNode
}

function Container({ children} : ContainerProps) {
  return (
    <div className='container max-sm:px-10 md:w-7xl mx-auto'>
        {children}
    </div>
  )
}

export default Container
