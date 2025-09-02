import React, { useRef } from "react";

function ScrollToSection() {
  const sectionRef = useRef(null);

  const handleScroll = () => {
sectionRef.current.scrollIntoView();
  };

  const contents = [
    " nội dung số 1",
    " nội dung số 2",
    " nội dung số 3",
    " nội dung số 4",
    " nội dung số 5"
  ];

  const randomContent = contents[Math.floor(Math.random() * contents.length)];

  return (
    <div style={{ padding: "20px" }}>
      <h1>Cuộn tới nội dung</h1>
      <button onClick={handleScroll}>Đi tới phần nội dung</button>
      <div style={{ height: "600px", background: "#464242ff", margin: "20px 0" }}>
        <p>Đây là phần nội dung kéo dài để tạo khoảng cách cuộn trang.....</p>
      </div>

      <div
        ref={sectionRef}
        style={{
          height: "200px",
          background: "#353535ff",
          border: "1px solid #1b1c1dff",
          padding: "20px"
        }}
      >
        <h2>Nội dung ngẫu nhiên</h2>
        <p>{randomContent}</p>
      </div>
    </div>
  );
}

export default ScrollToSection;
