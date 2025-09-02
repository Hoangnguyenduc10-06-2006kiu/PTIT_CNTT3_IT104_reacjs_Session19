import React, { useContext } from 'react';
import { ThemeContext } from './ThemeProvider';

const Content = () => {
  const { theme } = useContext(ThemeContext);

  return (
    <main>
      <p>
        Đây là phần nội dung chính của ứng dụng. Theme hiện tại:{theme}
      </p>
    </main>
  );
};

export default Content;
