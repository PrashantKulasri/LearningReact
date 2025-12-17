import { useState,useEffect } from 'react';
import './App.css'

function App() {

  const [color,setColor] = useState('white');

  const colorGenerator = () => {
    const randomNumber = () => Math.floor(Math.random()*255);

    const red = randomNumber();
    const green = randomNumber();
    const blue = randomNumber();

    return (`rgb(${red},${green},${blue})`);
  }

  const colorChanger = () => {
    const colorValue = colorGenerator();
    setColor(colorValue);
  }

  useEffect( () => {
    document.body.style.backgroundColor = color;
    document.body.style.transition = 'background-color 1s';
  },[color])
  
  return (
    <>
      <button
        onClick={colorChanger}
        style={{
          backgroundColor:color
        }}
        onMouseEnter={(e) => {
          e.currentTarget.style.fontSize = '60px';
          e.currentTarget.style.transition = '1s';
        }
        }
        onMouseLeave={(e) => e.currentTarget.style.fontSize = '30px'}
      >
        Click Me
      </button>
    </>
  )
}

export default App
