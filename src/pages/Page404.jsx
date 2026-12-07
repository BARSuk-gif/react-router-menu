import { Link } from "react-router";
import { HOME_ROUTE } from "../config/routes";

export default function Page404() {
  return (
    <article className="article">
      <h1 className="article__title">404 | Страница не найдена</h1>
      <Link className="menu__item" to={HOME_ROUTE}>На главную</Link>
    </article>
  )
}