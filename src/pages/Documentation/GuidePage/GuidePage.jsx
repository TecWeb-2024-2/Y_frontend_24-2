
import './GuidePage.css'
import '../Documentation.css'
import { themeClicked } from '../Functions'

const GuidePage = () => {
  return (
    <div className='docs_div'>
      <h1 className='docs_title'>Guia de uso de página</h1>

      <div className="main_theme_box">
        
        <div id='head_player_account' className="head" onClick={() => themeClicked('player_account')}>
          <h2>Cuenta de jugador</h2>
          <button id='button_player_account' className='head_button'></button>
        </div>

        <div id='player_account' className="content collapsed">

          <div className='text'>

            <p>

              Usted puede registrarse para obtener acceso al juego o iniciar sesión si ya tiene una cuenta.<br/>
              Para esto, debe presionar el botón correspondiente ubicado al inicio de la página, en la parte 
              superior de su pantalla. Luego se mostrará un formulario para rellenar sus datos e iniciar sesión
              con su cuenta nueva o existente.<br/>
              También es posible realizar lo mismo desde la página principal, siempre que usted se encuentre desconectado.<br/>
              <br/>
              Luego de entrar con una cuenta, se reemplazarán los botones por uno para cerrar su sesión y obtendrá acceso al juego.<br/>

            </p>

          </div>

        </div>

      </div>

    </div>
  )
}

export default GuidePage;