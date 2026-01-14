import {Link} from "react-router-dom"

function Menu() {
  return (
    <div>
      <Link to="/">  
        <img className="pilt" src="https://media.wired.com/photos/6423826d7f6ce88e606d7b55/3:2/w_2560%2Cc_limit/Lamborghini-Revuelto-Featured-Gear.jpg" alt="" />
      </Link>

      <Link to="/esindused">
        <button>Esindused</button>
      </Link>

      <Link to="/osta-kinkekaart">
        <button>Kinkekaardid</button>
      </Link>

      <Link to="/lisa-toode">
        <button>Lisa toode</button>
      </Link>

      <Link to="/ostukorv">
        <button>Ostukorv</button>
      </Link>

      <Link to="/seaded">
        <button>Seaded</button>
      </Link>
    </div>
  )
}

export default Menu