import { createHashRouter } from "react-router";
import { MainTemplate } from "./components/MainTemplate";
import Home from "./pages/Home";
import Drift from "./pages/Drift";
import TimeAttack from "./pages/TimeAttack";
import Forza from "./pages/Forza";
import Page404 from "./pages/Page404";

export const router = createHashRouter([
  {
		path: "/",
		element: <MainTemplate />,
		children: [
			{
				index: true,
				element: <Home />,
			},
			{
				path: "drift",
				element: <Drift />,
			},
			{
				path: "timeattack",
				element: <TimeAttack />,
			},
			{
				path: "forza",
				element: <Forza />,
			},
			{
				path: "*",
				element: <Page404 />,
			},
		],
	},
]);