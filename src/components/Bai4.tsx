import React, { useState, useEffect } from 'react';

const Form = () => {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [trueVal, settrueVal] = useState(false);
  const [emailError, setEmailError] = useState('');

  const emailValidate = (email: string) => {
      const regex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    return regex.test(email);
  };

  useEffect(() => {
    if (name && email && emailValidate(email)) {
      settrueVal(true);
      setEmailError('');
    } else {
      settrueVal(false);
      if (email && !emailValidate(email)) {
        setEmailError('Email không hợp lệ');
      } else {
        setEmailError('');
      }
    }
  }, [name, email]);

  const handleSubmit = (event: React.FormEvent) => {
    event.preventDefault();
    if (trueVal) {
      alert('Đăng ký thành công');
    } else {
      alert('Đăng kí thất bại ');
    }
  };

  return (
    <div className="form-container">
      <h2>Đăng ký thông tin</h2>
      <form onSubmit={handleSubmit}>
        <div>
          <label>Họ tên</label>
          <input
            type="text"
            value={name}
            onChange={(e) => setName(e.target.value)}
            placeholder="Nhập họ tên..."
            required
          />
          <br />
          {!name && <small>Trường hợp bắt buộc</small>}
        </div>
        <div>
          <label>Email</label>
          <input
            type="email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            placeholder="example@gmail.com"
            required
          />
          <br />
          {emailError && <small>{emailError}</small>}
        </div>
        <button type="submit" disabled={!trueVal}>
          Gửi
        </button>
      </form>
    </div>
  );
};

export default Form;
