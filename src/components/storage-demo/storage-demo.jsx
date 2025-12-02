import { useEffect, useState } from "react";

export function StorageDemo() {
  const [user, setUser] = useState("");
  function handleIdChange(e) {
    setUser(e.target.value);
  }

  function handleLogin() {
    sessionStorage.setItem("userId", user);
    alert("Your ID saved");
  }
  function removeSession() {
    alert("Your session expired..");
    sessionStorage.removeItem("userId");
    window.location.reload();
  }

  useEffect(() => {
    setTimeout(removeSession, 10000);
  }, []);

  return (
    <div>
      <h2>Storage</h2>
      <input onChange={handleIdChange} type="text" placeholder="UserId" />
      <button onClick={handleLogin}>Login</button>
      <p className="fw-bold mt-4">
        {sessionStorage.getItem("userId")} logged in
      </p>
    </div>
  );
}
