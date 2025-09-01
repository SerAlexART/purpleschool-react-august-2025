import Button from '../Button/Button';
import './JournalForm.css';
import { useState } from 'react';

function JournalForm() {
	const [inputData, setInputData] = useState('');

	const inputChange = (e) => {
		setInputData(e.target.value);
	};

	const addJournalItem = (e) => {
		e.preventDefault();

		const formData = new FormData(e.target);
		const formProps = Object.fromEntries(formData);

		console.log(formProps);
	};

	return (
	    // <input type='text' value={inputData} onChange={inputChange} />

		<form className='journal-form' onSubmit={addJournalItem}>
			<input type='text' name='title'/>
			<input type='date' name='date'/>
			<input type='text' name='tag' value={inputData} onChange={inputChange} />
			<textarea name='post' id='' cols='30' rows='10'></textarea>
			<Button text='Сохранить' onClick={() => {console.log('Нажали');}}/>
		</form>
	);
}

export default JournalForm;
