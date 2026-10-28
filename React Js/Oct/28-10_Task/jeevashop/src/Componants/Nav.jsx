import { Link } from "react-router-dom";

function Nav() {
return ( <nav className="navbar"> <h2>JeevaShop</h2>


  <div>
    <Link to="/">Home</Link>
    <Link to="/products">Products</Link>
    <Link to="/contact">Contact</Link>
  </div>
</nav>


);
}

export default Nav;
