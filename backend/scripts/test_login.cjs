const axios = require('axios');
(async () => {
  try {
    const res = await axios.post('http://localhost:5000/api/auth/login', { username: 'sania', password: 'secret123' });
    console.log(JSON.stringify(res.data, null, 2));
  } catch (err) {
    if (err.response) console.log(JSON.stringify(err.response.data, null, 2));
    else console.log(err.message);
  }
})();
