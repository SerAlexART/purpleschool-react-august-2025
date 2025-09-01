// Stateful компоненты обладают внутренним состоянием и часто включают бизнес-логику.

// Stateless (сейчас кнопка такая, не dumb компонент) компоненты не имеют внутреннего состояния и полностью контролируются извне, выполняя простые UI функции.

import './Button.css';

function Button({text, onClick}) {
	return (
		<button className='button accent' onClick={onClick} >
			{text}
		</button>
	);
}

export default Button;
