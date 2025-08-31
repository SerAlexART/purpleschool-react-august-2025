import CardButton from '../CardButton/CardButton';
import './JournalAddButton.css';

function JournalAddButton() {

	return (
		<CardButton className="journal-add-button">
			<img className='journal-add-button__icon' src="/plus.svg" alt="+" width="20" height="20" />

			Новое воспоминание
		</CardButton>
	);
}

export default JournalAddButton;

