import { useState } from 'react';
import DatePickerWithSVG from '../shared/ui/DatePicker/DatePicker';
import './App.css';

function App() {
  const [date, setDate] = useState<Date>(null);
  return (
    <>
      <DatePickerWithSVG
        label='Дата рождения'
        selected={date}
        onChange={setDate}
      />
      <br />
      <p>Дата рождения: {date ? date.toLocaleDateString() : 'Не выбрана'}</p>
    </>
  );
}

export default App;
