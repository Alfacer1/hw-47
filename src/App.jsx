import SignupForm from './components/SignupForm';
import './index.css';

function App() {
  return (
    <div className="App" style={{ textAlign: 'center' }}>
      <h1>Створення та валідація форм</h1>
      <SignupForm />
    </div>
  );
}

export default App;