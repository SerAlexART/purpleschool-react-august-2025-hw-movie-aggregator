import './Header.css';

function Header() {

	return (
		<header className='header'>
			<img src="/public/logo.svg" width='40' height='40' alt="" />
			<nav>
				<ul>
					<li>
						<a href="#">Поиск фильмов</a>
					</li>
					<li>
						<a href="#">Мои фильмы</a>
					</li>
					<li>
						<a href="#">Войти</a>
					</li>
				</ul>
			</nav>
		</header>
	);
}

export default Header;