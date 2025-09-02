import React, { useState } from "react";

function LoginForm() {
  const [status, setStatus] = useState<string>("");
  const [username, setUsername] = useState<string>("");
  const [password, setPassword] = useState<string>("");

  const handleChangeInput = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.name === "username") {
      setUsername(e.target.value);
    } else if (e.target.name === "password") {
      setPassword(e.target.value);
    }
  };

  const handleLogin = (e: React.FormEvent) => {
    e.preventDefault();
    setStatus("loading");

    setTimeout(() => {
      if (username === "admin" && password === "123") {
        setStatus("success");
      } else {
        setStatus("error");
      }
    }, 1500);
  };

  return (
    <div
      style={{
        maxWidth: "300px",
        margin: "50px auto",
        padding: "20px",
        border: "1px solid #ccc",
        borderRadius: "8px",
      }}
    >
      <h2>đăng nhập</h2>
      <form onSubmit={handleLogin}>
        <div>
          <label>tên người dùng</label>
          <input
            type="text"
            name="username"
            value={username}
            onChange={handleChangeInput}
            placeholder="nhập tên..."
          />
        </div>
        <div>
          <label>mật khẩu</label>
          <input
            type="password"
            name="password"
            value={password}
            onChange={handleChangeInput}
            placeholder="nhập mật khẩu..."
          />
        </div>
        <button type="submit" disabled={status === "loading"}>
          đăng nhập
        </button>
      </form>

      {status === "loading" && <p>đang đăng nhập...</p>}
      {status === "success" && <p style={{ color: "green" }}>đăng nhập thành công</p>}
      {status === "error" && <p style={{ color: "red" }}>tên hoặc mật khẩu sai!</p>}
    </div>
  );
}

export default LoginForm;
