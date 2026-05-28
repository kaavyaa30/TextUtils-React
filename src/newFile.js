import { handleClick } from './App';
import Navbar from './components/Navbar';

// In the return statement of the App component, add a button that calls the handleClick function when clicked
return (
  <>
    <Navbar title="TextUtils" aboutText="About TextUtils" />
    <button onClick={handleClick}>Click Me</button>
  </>
);
