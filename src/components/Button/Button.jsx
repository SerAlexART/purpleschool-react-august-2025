import './Button.css';
import { useState} from 'react';

function Button() {
	// document.querySelector('.button').addEventListener('click', () => {...})

	// Hook useState
	const [text, setText] = useState('Сохранить');
	console.log('1');

	const clicked = () => {
		// setText(text => text + '!');
		setText('Закрыть');
	};

	return (
		<button onClick={clicked} className="button accent" >
			{text}
		</button>
	);
}

export default Button;

// export default function Button() {

// 	return (
// 		<button>Сохранить</button>
// 	);
// }