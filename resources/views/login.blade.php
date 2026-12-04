<!doctype html>
<html lang="id">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>Masuk — BUMDes Superapp</title>
<link rel="stylesheet" href="/app.css?v=2">
<style>body{display:grid;place-items:center;min-height:100vh;background:linear-gradient(135deg,#0b4a2e,#0d9488)}.box{width:min(380px,92vw);background:var(--sf);border-radius:22px;padding:26px;box-shadow:0 20px 60px rgba(0,0,0,.35);animation:in .6s both;text-align:center}#lgi{display:none;width:96px;height:96px;object-fit:contain;animation:pulse 2.2s ease-in-out infinite}.big{font-size:70px}</style>
</head>
<body>
<div class="box">
<img id="lgi" alt="">
<div id="lgf" class="big">🏛️</div>
<h2>BUMDes Superapp</h2>
<p class="mu">Masuk untuk mengelola pembukuan</p>
<form method="POST" action="/login">
@csrf
<p><input type="email" name="email" value="{{ old('email') }}" placeholder="Email" style="width:100%" required autofocus></p>
<p><input type="password" name="password" placeholder="Kata sandi" style="width:100%" required></p>
@error('email')<p class="er">{{ $message }}</p>@enderror
<button class="p" type="submit" style="width:100%;padding:10px">Masuk</button>
</form>
</div>
<script>
try{var l=localStorage.getItem('bd_logo');if(l){var i=document.getElementById('lgi');i.src=l;i.style.display='inline-block';document.getElementById('lgf').style.display='none'}}catch(e){}
</script>
</body>
</html>
