// src/app/App.tsx
import { useState } from 'react';
//import { Filters } from '../components/Filters/Filters';
import './App.css';

function App() {

  const [skillType, setSkillType] = useState('all');
  const [gender, setGender] = useState('all');
  const [city, setCity] = useState('');
  const [date, setDate] = useState<Date>(null);

  return (
    <div className="app">
      <aside className="sidebar">
        <Filters
          skillType={skillType}
          onSkillTypeChange={setSkillType}
          gender={gender}
          onGenderChange={setGender}
          city={city}
          onCityChange={setCity}
        />
      </aside>
      <main className="content">
        <h2>Результаты фильтрации</h2>
        <p>Тип навыка: {skillType}</p>
        <p>Пол: {gender}</p>
        <p>Город: {city || 'Любой'}</p>
      </main>
    </div>
  );
}

export default App;