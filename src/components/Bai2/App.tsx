import React, { useContext, useEffect } from 'react';
import { ThemeProvider } from './ThemeProvider';
import Header from './Header';
import Content from './Content';

const App = () => {
  const { theme } = useContext(ThemeContext);

  useEffect(() => {
    document.body.className = theme;
  }, [theme]);

  return (
    <ThemeProvider>
      <Header />
      <Content />
    </ThemeProvider>
  );
};

export default App;
