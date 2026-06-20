import logo from '../../assets/logo-Hound_Express-bg-white.png';

const Header = () => {
  return (
    <header className="main-header">
      <div className="container header-flex">
        <div className="logo">
          <img src={logo} alt="Hound Express Logo" />
        </div>
        <nav className="main-nav">
          <ul>
            <li><a href="#inicio">Inicio</a></li>
            <li><a href="#registro">Registro</a></li>
            <li><a href="#estado">Estado General</a></li>
            <li><a href="#lista">Lista de Guías</a></li>
            <li><a href="#buscar">Buscar</a></li>
          </ul>
        </nav>
      </div>
    </header>
  );
};

export default Header;