// import React from 'react'; <React.Fragment> ... </React.Fragment>
import './App.css';

import LeftPanel from './layouts/LeftPanel/LeftPanel';
import BodyPanel from './layouts/BodyPanel/BodyPanel';

import Header from './components/Header/Header';
import Button from './components/Button/Button';
import CardButton from './components/CardButton/CardButton';
import JournalAddButton from './components/JournalAddButton/JournalAddButton';
import JournalList from './components/JournalList/JournalList';
import JournalItem from './components/JournalItem/JournalItem';
import JournalForm from './components/JournalForm/JournalForm';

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
		<div className='app'>
			<LeftPanel>
				<Header/>

				<JournalAddButton />

				<JournalList>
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

				</JournalList>
			</LeftPanel>

			<BodyPanel>
				<JournalForm/>

			</BodyPanel>

			<Button/>

			<CardButton>
			</CardButton>
		</div>
	);
}

export default App;
