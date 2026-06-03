(async () => {
  try {
    const res = await fetch('http://localhost:5000/api/auth/login', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ username: 'sania', password: 'secret123' })
    });
    const data = await res.json();
    console.log(JSON.stringify({status: res.status, data}, null, 2));
  } catch (err) {
    console.error(err.message);
  }
})();
