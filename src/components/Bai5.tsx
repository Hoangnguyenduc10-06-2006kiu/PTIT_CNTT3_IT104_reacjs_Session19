import React, { useState } from "react";

export default function RandomQuote() {
  const quotes: string[] = [
    "Học, học nữa, học mãi.",
    "Thất bại là mẹ thành công.",
    "Không gì là không thể.",
    "Kiến tha lâu đầy tổ.",
    "Muốn đi nhanh hãy đi một mình, muốn đi xa hãy đi cùng nhau.",
  ];
  const [indexQuote, setIndexQuote] = useState<number>(0);

  const randomQuote = () => {
    const indexRandom = Math.round(Math.random() * (quotes.length - 1));
    console.log(indexRandom);
    setIndexQuote(indexRandom);
  };

  return (
    <div className="Exercise05">
      <h2>
        <h2>Câu nói tryền cảm hứng hôm nay :</h2>
        <div>
          <i>"{quotes[indexQuote]}"</i>
        </div>
        <button onClick={randomQuote}>Lấy câu nói mới</button>
      </h2>
    </div>
  );
}