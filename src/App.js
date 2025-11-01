import './App.css';
import { BrowserRouter,Routes,Route } from 'react-router-dom';
import CourseList from './components/CourseList';
import Enquire from './components/Enquire';

function App() {
  return (
    <BrowserRouter>
    <Routes>
      <Route path="/" element={<CourseList/>}/>
      <Route path="/enquire/:id" element={<Enquire/>}/>
    </Routes>
    </BrowserRouter>
  );
}

export default App;
