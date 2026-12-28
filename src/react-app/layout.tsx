import {Link, Outlet} from "react-router";

export function Layout() {
    return (
        <main>
            <nav>
                <ul>
                    <li><Link to="/">Main</Link></li>
                    <li><Link to="/about">About</Link></li>
                </ul>
            </nav>
            <section>
                <Outlet />
            </section>
        </main>
    );
}
