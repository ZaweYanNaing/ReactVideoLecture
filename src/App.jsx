import React, { useEffect, useLayoutEffect, useState } from 'react';


function App() {
  const [color, setColor] = useState('');


  useEffect(() => {
    console.log("UseEffect");
    const timer = setTimeout(() => {
      setColor('yellow');
    }, 2000);

    return () => clearTimeout(timer); // Clean up the timer
  }, []);

  useLayoutEffect(() => {
    setColor('black');
    console.log("useLayoutEffect");
  }, []);



  return (
    <div>
      
      <p style={{ backgroundColor: color, color: 'white', padding: '10px' }}>
        Hello
      </p>
    </div>
  );
}

export default App;