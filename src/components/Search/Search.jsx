import { useState } from 'react';
import './Search.css';

function Search({placeholder, name, className}) {
	const cl = 'search' + (className ? ' ' + className : '');

	const [inputData, setInputData] = useState('');

	const inputChange = (e) => {
		setInputData(e.target.value);
	};

	return (
		<input type='text' name={name} value={inputData} placeholder={placeholder} className={cl} onChange={inputChange} />
	);
}

export default Search;