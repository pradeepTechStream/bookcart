import './App.css';
import BookForm from './component/BookForm';
import LoginPage from './component/LoginPage';
import { BrowserRouter,Routes,Route } from 'react-router-dom';
import PrivateRoute from './component/privateRoute';

function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path='/' element={<LoginPage/>}></Route>
            <Route path='/books' element={<PrivateRoute><BookForm/></PrivateRoute>}></Route>
      </Routes>
    </BrowserRouter>
  );
}

export default App;
