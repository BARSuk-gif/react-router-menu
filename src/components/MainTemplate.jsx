import { Outlet } from "react-router";
import Menu from "./Menu";

export const MainTemplate = () => {
  return (
		<div className="page">
			<header>
				<Menu />
			</header>
			<main>
				<Outlet />
			</main>
		</div>
	)
}