import { BrowserRouter, Routes, Route } from 'react-router-dom'
import MainPage from './components/MainPage/MainPage';
import Login from './components/LoginRegister/Login';


function Router(){
  return (
    <BrowserRouter>
      <Routes>
        {/* Ruta de las vistas */}
        <Route path={'/'} element={ <MainPage /> } />
        <Route path={'/mainpage'} element={ <MainPage /> } />
        <Route path={'/login'} element={ <Login /> } />
      </Routes>
    </BrowserRouter>
  )
}

export default Router;