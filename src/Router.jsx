import { BrowserRouter, Routes, Route } from 'react-router-dom'
import MainPage from './pages/MainPage/MainPage';
import Login from './components/LoginRegister/Login';
import Register from './components/LoginRegister/Register';
import GamePage from './pages/GamePage/GamePage';
import RoomPage from './pages/RoomPage/RoomPage';
import RulesPage from './pages/Documentation/RulesPage/RulesPage';
import AboutUsPage from './pages/AboutUsPage/AboutUsPage';
import GuidePage from './pages/Documentation/GuidePage/GuidePage';


function Router(){
  return (
    <BrowserRouter>
      <Routes>
        {/* Ruta de las vistas */}
        <Route path={'/'} element={ <MainPage /> } />
        <Route path={'/mainpage'} element={ <MainPage /> } />
        <Route path={'/login'} element={ <Login /> } />
        <Route path={'/register'} element={ <Register /> } />
        <Route path={'/game'} element={ <GamePage /> } />
        <Route path={'/room'} element={ <RoomPage /> } />
        <Route path={'/rules'} element={ <RulesPage /> } />
        <Route path={'/guide'} element={ <GuidePage /> } />
        <Route path="/nosotros" element={<AboutUsPage />} />
      </Routes>
    </BrowserRouter>
  )
}

export default Router;