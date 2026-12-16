const http = require('http');
const fs = require('fs');
const path = require('path');

const PORT = process.env.PORT || 3000;
const LOG_FILE = path.join(__dirname, 'submissions.txt');

const html = `<!DOCTYPE html>
<html lang="en">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>Login</title>
<style>
  * { box-sizing: border-box; }
  body { margin: 0; background: #fafafa; color: #262626;
         font-family: -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, Helvetica, Arial, sans-serif; }
  .wrap { max-width: 350px; margin: 0 auto; padding: 28px 0 60px; }
  .brand { text-align: center; font-family: "Snell Roundhand", "Brush Script MT", cursive;
           font-size: 46px; margin: 12px 0 36px; letter-spacing: .5px; }
  .card { background: #fff; border: 1px solid #dbdbdb; padding: 28px 24px 20px; margin-bottom: 12px; }
  label { display: block; font-size: 12px; font-weight: 600; margin: 0 0 6px; }
  input { width: 100%; height: 38px; padding: 9px 10px; margin: 0 0 14px;
          border: 1px solid #dbdbdb; border-radius: 3px; background: #fafafa; font-size: 14px; }
  input:focus { outline: none; border-color: #a8a8a8; }
  button { width: 100%; height: 34px; background: #0095f6; color: #fff; border: 0;
           border-radius: 6px; font-weight: 600; font-size: 14px; cursor: pointer; }
  button:disabled { background: #b2dffc; cursor: default; }
  .forgot { text-align: center; font-size: 12px; margin: 14px 0 22px; }
  .forgot a, .fb { color: #0095f6; text-decoration: none; }
  .divider { display: flex; align-items: center; color: #737373; font-size: 12px; margin-bottom: 22px; }
  .divider::before, .divider::after { content: ""; flex: 1; height: 1px; background: #dbdbdb; }
  .divider span { padding: 0 14px; font-weight: 600; }
  .fb { display: block; text-align: center; font-size: 14px; font-weight: 600; }
  .signup { text-align: center; background: #fff; border: 1px solid #dbdbdb; padding: 20px; font-size: 14px; }
  .signup a { color: #0095f6; text-decoration: none; font-weight: 600; }
  .reveal { display: none; background: #fff; border: 1px solid #dbdbdb; padding: 26px 24px; }
  .reveal h1 { font-size: 20px; margin: 0 0 12px; }
  .reveal p { font-size: 14px; line-height: 1.5; }
  .reveal ul { font-size: 14px; line-height: 1.6; padding-left: 20px; }
  .love { color: #0095f6; font-weight: 600; }
</style>
</head>
<body>
<div class="wrap">
  <div class="brand">Instagram</div>

  <div id="login">
    <form class="card" id="form">
      <label for="username">Username</label>
      <input id="username" name="username" autocomplete="username" required>
      <label for="password">Password</label>
      <input id="password" name="password" type="password" autocomplete="current-password" required>
      <button type="submit">Log in</button>
      <div class="forgot"><a href="#">Forgot password?</a></div>
      <div class="divider"><span>OR</span></div>
      <a class="fb" href="#">Log in with Facebook</a>
    </form>
    <div class="signup">Don't have an account? <a href="#">Sign up</a></div>
  </div>

  <div class="reveal" id="reveal">
    <h1>SYBAU. This was a security awareness simulation. And AI made it haha</h1>
    <p class="love">We love you — but please don't enter your password on pages you don't trust.</p>
    <p>That login form was a fake. Anything typed here was recorded locally for this training exercise. In a real attack, those credentials would be stolen.</p>
    <ul>
      <li>Check the URL and domain before signing in.</li>
      <li>Look for HTTPS and a valid certificate.</li>
      <li>Use a password manager — it won't autofill on lookalike sites.</li>
      <li>Turn on two-factor authentication.</li>
    </ul>
  </div>
</div>
<script>
  document.getElementById('form').addEventListener('submit', async (e) => {
    e.preventDefault();
    const btn = e.target.querySelector('button');
    btn.disabled = true;
    const data = new URLSearchParams(new FormData(e.target));
    try { await fetch('/submit', { method: 'POST', body: data }); } catch (_) {}
    document.getElementById('login').style.display = 'none';
    document.getElementById('reveal').style.display = 'block';
  });
</script>
</body>
</html>`;

http.createServer((req, res) => {
  if (req.method === 'GET' && (req.url === '/' || req.url === '/index.html')) {
    res.writeHead(200, { 'Content-Type': 'text/html; charset=utf-8' });
    res.end(html);
    return;
  }

  if (req.method === 'POST' && req.url === '/submit') {
    let body = '';
    req.on('data', chunk => {
      body += chunk;
      if (body.length > 8192) req.destroy();
    });
    req.on('end', () => {
      const data = new URLSearchParams(body);
      const username = data.get('username') || '';
      const password = data.get('password') || '';
      const line = `${new Date().toISOString()}\t${username}\t${password}\n`;
      fs.appendFile(LOG_FILE, line, err => {
        if (err) console.error('Could not save submission:', err.message);
      });
      res.writeHead(200, { 'Content-Type': 'application/json' });
      res.end('{"ok":true}');
    });
    return;
  }

  res.writeHead(404);
  res.end('Not found');
}).listen(PORT, () => console.log(`Training page running at http://localhost:${PORT}`));
