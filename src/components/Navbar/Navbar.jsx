import './Navbar.css';

const Navbar = () => {
    return (
        <nav className='navbar'>
            <a className='nav-circle' href="#home"><h4>HOME</h4></a>
            <a className='nav-circle' href="#about"><h4 >ABOUT</h4></a>
            <a className='nav-circle' href="#projects"><h4>PROJECTS</h4></a>
            <a className='nav-circle' href="#contact"><h4>CONTACT</h4></a>
        </nav>
    );
};

export default Navbar;