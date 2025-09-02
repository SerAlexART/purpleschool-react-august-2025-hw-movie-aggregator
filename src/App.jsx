import './reset.css';
import './App.css';

import Header from './layouts/Header/Header';

import Title from './components/Title/Title';
import Paragraph from './components/Paragraph/Paragraph';
import Button from './components/Button/Button';
import Search from './components/Search/Search';

function App() {

	const search = () => {
		console.log('Search');
	};

	const logIn = () => {
		console.log('Log In');
	};

	return (
		<>
			<Header></Header>
			<Title></Title>
			<Paragraph></Paragraph>
			<Button text='Искать' onClick={search}></Button>
			<Button text='Войти в профиль' onClick={logIn}></Button>
			<Search placeholder='Введите название' name='search' className='icon'></Search>
			<Search placeholder='Войти' name='log-in'></Search>
		</>
	);
}

export default App;
