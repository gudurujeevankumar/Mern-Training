import { useNavigate } from "react-router-dom";

function Home() {
const navigate = useNavigate();

return ( <div className="home"> <h1>Welcome to JeevaShop</h1>


  <p>Find your favorite products at affordable prices.</p>

  <div>
    <button onClick={() => navigate("/products")}>
      View Products
    </button>

    <button onClick={() => navigate("/contact")}>
      Contact Us
    </button>
  </div>
</div>


);
}

export default Home;
