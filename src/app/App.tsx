import { useState } from 'react';
import DatePickerWithSVG from '../shared/ui/DatePicker/DatePicker';
import './App.css';

function App() {
  const [startDate, setStartDate] = useState(null);
  return (
    <>
      <DatePickerWithSVG label='Дата рождения' selected={startDate} onChange={setStartDate} />
    </>
  );
}

export default App;
