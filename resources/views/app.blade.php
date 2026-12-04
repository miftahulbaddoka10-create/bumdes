<!doctype html>
<html lang="id">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1, viewport-fit=cover">
<meta name="csrf-token" content="{{ csrf_token() }}">
<title>BUMDes Superapp</title>
<link rel="stylesheet" href="/app.css?v=2">
</head>
<body>
<div id="ld">
<img id="ldi" alt="">
<span id="ldf" class="lg">🏛️</span>
<div class="lbar"><i></i></div>
<div class="lm">Memuat data…</div>
</div>
<script>
try{var l=localStorage.getItem('bd_logo');if(l){var i=document.getElementById('ldi');i.src=l;i.style.display='block';document.getElementById('ldf').style.display='none'}}catch(e){}
</script>
<div id="shell">
<nav id="nv"></nav>
<div id="mw">
<header id="top"></header>
<main id="app"></main>
</div>
</div>
<script src="/app.js?v=2"></script>
</body>
</html>
