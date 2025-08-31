// import React from 'react'; <React.Fragment> ... </React.Fragment>
import './App.css';
import Button from './components/Button/Button';
import CardButton from './components/CardButton/CardButton';
import JournalItem from './components/JournalItem/JournalItem';

function App() {
	// return React.createElement('div', {}, 'Project')

	const data = [
		{
			title: 'Подготовка к обновлению курсов',
			date: new Date(),
			text: 'Горные походы открывают удивительные природные ландшафты.'
		},
		{
			title: 'Поход в годы',
			date: new Date(),
			text: 'У горных походов свои секреты, единомышленников и профессионалов.'
		}
	];

	return (
		<>
			<h1>Progect Title</h1>

			<p>Lorem ipsum dolor sit amet consectetur adipisicing elit. Ex excepturi consectetur aliquam officiis, odit placeat eius iste similique sed reprehenderit, illum numquam veniam suscipit deleniti libero cumque quos aliquid autem?</p>

			<Button/>

			<CardButton></CardButton>

			<CardButton>
				<JournalItem
				title={data[0].title}
				date={data[0].date}
				text={data[0].text}
			/>
			</CardButton>

			<CardButton>
				<JournalItem
				title={data[1].title}
				date={data[1].date}
				text={data[1].text}
			/>
			</CardButton>

		</>
	);
}

export default App;
