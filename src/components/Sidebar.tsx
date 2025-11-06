import "../App.css"
import { Link } from "react-router"
function Sidebar() {
  return (
    <aside>
        <ul>
            <li><Link to='/movies'>Фильмы</Link></li>
            <li><Link to='/games'>Игры</Link></li>
            <li><Link to='/books'>Книги</Link></li>
        </ul>
    </aside>
  )
}

export default Sidebar