import './JournalItem.css';

function JournalItem({title, date, text}) {
    // function JournalItem(props) {

    // const title = 'Подготовка к обновлению курсов';
	// const date = new Date();
	// const text = 'Горные походы открывают удивительные природные ландшафты.';

    const formatedDate = new Intl.DateTimeFormat('ru-RU').format(date)

	return (
		<>
		{/* <div className="journal-item"> */}
			<h3 className='journal-item__hedaer'>
				{title}
			</h3>
			<div className="journal-item__body">
				<div className="journal-item__date">
					{formatedDate}
				</div>
				<div className="journal-item__text">
					{text}
				</div>
			</div>
			{/* </div> */}
		</>
	);
}

export default JournalItem;
