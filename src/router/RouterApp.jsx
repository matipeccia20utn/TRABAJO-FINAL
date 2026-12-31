import {BrowserRouter, Routes, Route} from 'react-router-dom'
import { Home } from  '../views/Home'   
import { AboutMe } from  '../views/AboutMe'
import { Contact } from  '../views/Contact'




const RouterApp = () => {
    return (
        <BrowserRouter>
            <Header />
            <Routes>
                <Route path="/" element={<Home />} />
                <Route path="/sobre-nosotros" element={<AboutMe />} />
                <Route path="/contacto" element={<Contact />} />
            </Routes>
        </BrowserRouter>
    )
}

export { RouterApp }