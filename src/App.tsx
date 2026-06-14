import Hero from './components/Hero'
import Container from './components/Container'
import Logo from "../src/assets/logo.png"

type LinksType = {
    id: number;
    title: string;
    url: string;
}

function App() {
    const linksData: LinksType[] = [
        { id: 1, title: 'Home', url: '/' },
        { id: 2, title: 'Shop', url: '/' },
        { id: 3, title: 'About', url: '/' },
        { id: 4, title: 'Contact', url: '/' },
    ]

    return (
        <>
        <section className="main-header py-5">
            <Container>
                <div className="flex items-center">
                    <div className="logo-container md:w-1/5">
                        <img 
                            src={Logo} 
                            className='w-40'
                        />
                    </div>

                    <div className="nav-container md:w-3/5">
                        <nav className='list-none flex justify-center gap-11 font-poppins font-medium text-sm'>
                            {
                                linksData?.map(link => {
                                    return <li className="transition-colors duration-150 hover:text-gray-500">
                                                <a href={link.url}>{link.title}</a>
                                            </li>
                                })
                            }
                        </nav>
                    </div>

                    <div className="header-action-btns md:w-1/5">

                    </div>
                </div>
            </Container>
        </section>
        <Hero />

        {/* <div>
            <h1 className="text-6xl font-bold">Todos</h1>

            <ul>
                {
                    todos &&
                        todos.map(todo =>
                            <li key={todo.id}>
                                <Todo
                                    todo={todo}
                                />
                            </li>
                        )
                }
            </ul>

        </div> */}
        </>
    )
}

export default App
