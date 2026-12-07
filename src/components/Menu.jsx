import { NavLink } from "react-router"
import { HOME_ROUTE, DRIFT_ROUTE, TIMEATTACK_ROUTE, FORZA_ROUTE } from "../config/routes"

export default function Menu () {
	const linkClass = ({ isActive }) => isActive ? "menu__item menu__item-active" : "menu__item";

  return(
		<div className="menu">

			<NavLink
				className={linkClass}
				end to={HOME_ROUTE}
			>
				Главная
			</NavLink>

			<NavLink
				className={linkClass}
				to={DRIFT_ROUTE}
			>
				Дрифт-такси
			</NavLink>

			<NavLink
				className={linkClass}
				to={TIMEATTACK_ROUTE}
			>
				Time Attack
			</NavLink>

			<NavLink
				className={linkClass}
				to={FORZA_ROUTE}
			>
				Forza Karting
			</NavLink>

		</div>
	)
}