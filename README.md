<!DOCTYPE html>
<html lang="en">
<head>
<meta charset="UTF-8">
<meta name="viewport" content="width=device-width, initial-scale=1.0">
<meta name="theme-color" content="#123f32">
<title>Jamii Heritage | Kenya's Living Heritage</title>
<meta name="description" content="A Kenyan community archive for stories, traditions, languages, food, places and living heritage.">
<style>
:root{
  --green:#174f3d;--green-dark:#0e352a;--green-soft:#eaf1eb;
  --red:#a52a32;--black:#202522;--gold:#c79b50;--cream:#f7f5ef;
  --paper:#fffefa;--muted:#68736c;--line:#e5e5dc;--shadow:0 14px 38px rgba(24,47,36,.09);
}
*{box-sizing:border-box;margin:0;padding:0}
html{scroll-behavior:smooth;scroll-padding-top:88px}
body{font-family:Inter,Arial,Helvetica,sans-serif;background:var(--cream);color:var(--black);line-height:1.65}
button,input,textarea,select{font:inherit}button{cursor:pointer}a{text-decoration:none;color:inherit}
img{display:block;max-width:100%}
.topline{height:5px;background:linear-gradient(90deg,#111 0 33.33%,#b52b35 33.33% 66.66%,#17613f 66.66%)}
header{position:sticky;top:0;z-index:100;background:rgba(255,254,250,.97);backdrop-filter:blur(12px);border-bottom:1px solid var(--line)}
.nav{max-width:1220px;margin:auto;padding:13px 24px;display:flex;align-items:center;justify-content:space-between;gap:24px}
.brand{display:flex;align-items:center;gap:11px;color:var(--green);font-weight:900;letter-spacing:.06em;font-size:17px}
.brand-mark{width:43px;height:43px;border-radius:13px;background:var(--green);color:#fff;display:grid;place-items:center;font-family:Georgia,serif;font-size:25px;border:3px solid #e4c78e;outline:1px solid var(--green)}
.brand small{display:block;font-size:9px;letter-spacing:.19em;color:var(--muted);font-weight:700;margin-top:-3px}
.nav-links{display:flex;align-items:center;gap:24px;font-size:13px;font-weight:700;color:#39453e}
.nav-links a:hover{color:var(--red)}
.btn{border:0;border-radius:8px;padding:12px 18px;font-weight:800;display:inline-flex;align-items:center;justify-content:center;gap:8px;transition:.2s}
.btn-green{background:var(--green);color:white}.btn-green:hover{background:var(--green-dark);transform:translateY(-1px)}
.btn-gold{background:var(--gold);color:#211d15}.btn-light{background:#fff;color:var(--green);border:1px solid #fff}
.btn-outline{background:transparent;border:1px solid var(--green);color:var(--green)}
.menu-btn{display:none;border:0;background:none;font-size:25px;color:var(--green)}
.hero{min-height:610px;position:relative;display:flex;align-items:center;color:#fff;background:
linear-gradient(90deg,rgba(8,35,27,.91) 0%,rgba(8,35,27,.75) 48%,rgba(8,35,27,.22) 100%),
url('https://d33wubrfki0l68.cloudfront.net/d05da4f53756acccce91afe053f011c2fa3e2393/bb87b/images/posts/kenya/imani-manyara-jmz-utimlu0-unsplash.jpg') center 42%/cover}
.hero:after{content:"";position:absolute;inset:auto 0 0;height:8px;background:linear-gradient(90deg,#111 0 33.33%,#b52b35 33.33% 66.66%,#17613f 66.66%)}
.hero-inner{max-width:1220px;width:100%;margin:auto;padding:85px 25px 105px;position:relative;z-index:1}
.kicker{font-size:11px;letter-spacing:.2em;text-transform:uppercase;font-weight:900;color:#e7c27d}
.hero h1{font-family:Georgia,'Times New Roman',serif;font-size:clamp(43px,6vw,76px);line-height:1.04;max-width:760px;margin:18px 0}
.hero h1 em{font-style:normal;color:#e6c27d}
.hero p{max-width:610px;color:#e8eee9;font-size:16px;margin-bottom:27px}
.hero-actions{display:flex;gap:12px;flex-wrap:wrap}
.hero-note{margin-top:42px;display:flex;align-items:center;gap:12px;color:#e8eee9;font-size:12px}
.hero-note span{display:block;width:38px;height:1px;background:#d9b56e}
.stats-wrap{max-width:1040px;margin:-39px auto 0;padding:0 18px;position:relative;z-index:2}
.stats{background:var(--paper);border:1px solid var(--line);box-shadow:var(--shadow);border-radius:14px;display:grid;grid-template-columns:repeat(3,1fr);padding:23px}
.stat{text-align:center;border-right:1px solid var(--line)}.stat:last-child{border:0}
.stat strong{display:block;color:var(--green);font:700 31px Georgia,serif}.stat span{font-size:12px;color:var(--muted)}
.container{max-width:1220px;margin:auto;padding:76px 24px}
.section-head{display:flex;justify-content:space-between;align-items:end;gap:20px;margin-bottom:28px}
.section-label{font-size:10px;letter-spacing:.2em;text-transform:uppercase;color:var(--red);font-weight:900}
.section-head h2,.about-copy h2{font:700 clamp(29px,3.5vw,40px) Georgia,serif;color:var(--green-dark);line-height:1.15;margin:7px 0}
.section-head p{color:var(--muted);font-size:14px}
.county-strip{background:var(--green-dark);color:#fff;padding:20px 24px}
.county-inner{max-width:1170px;margin:auto;display:flex;align-items:center;justify-content:space-between;gap:18px;flex-wrap:wrap}
.county-inner strong{font:700 18px Georgia,serif}.county-inner p{font-size:12px;color:#d5e2d9}
.county-pills{display:flex;gap:8px;flex-wrap:wrap}.county-pills span{font-size:10px;border:1px solid #ffffff4a;border-radius:30px;padding:5px 10px;color:#f1e2c4}
.categories{display:grid;grid-template-columns:repeat(4,1fr);gap:15px}
.category{background:var(--paper);border:1px solid var(--line);border-radius:12px;padding:21px;min-height:156px;cursor:pointer;transition:.2s}
.category:hover,.category.active{border-color:var(--green);background:#edf3ed;transform:translateY(-3px)}
.category-icon{width:42px;height:42px;border-radius:12px;background:#f1eadb;display:grid;place-items:center;font-size:23px}
.category h3{font:700 17px Georgia,serif;color:var(--green-dark);margin:12px 0 4px}.category p{font-size:12px;color:var(--muted)}
.stories-section{background:#eeefe8}
.toolbar{display:flex;gap:10px;flex-wrap:wrap;margin-bottom:24px}
.toolbar input,.toolbar select{background:#fff;border:1px solid var(--line);border-radius:8px;padding:12px 14px;outline:none;color:var(--black)}
.toolbar input{flex:1;min-width:220px}.toolbar select{min-width:180px}
.toolbar input:focus,.toolbar select:focus,.form-group input:focus,.form-group textarea:focus,.form-group select:focus{border-color:var(--green);box-shadow:0 0 0 3px #174f3d15}
.story-grid{display:grid;grid-template-columns:repeat(3,1fr);gap:20px}
.story-card{background:var(--paper);border:1px solid var(--line);border-radius:13px;overflow:hidden;transition:.2s}
.story-card:hover{transform:translateY(-4px);box-shadow:var(--shadow)}
.story-card img{width:100%;height:218px;object-fit:cover;background:#ddd}
.story-body{padding:19px}
.tag{display:inline-block;background:#e8f0e9;color:var(--green);border-radius:30px;padding:4px 10px;font-size:10px;font-weight:900;letter-spacing:.04em}
.story-body h3{font:700 20px Georgia,serif;color:var(--green-dark);line-height:1.25;margin:11px 0 8px}
.story-body p{font-size:13px;color:var(--muted)}
.story-meta{display:flex;align-items:center;justify-content:space-between;gap:8px;border-top:1px solid var(--line);padding-top:13px;margin-top:16px;font-size:11px;color:var(--muted)}
.text-btn{background:none;border:0;color:var(--red);font-size:12px;font-weight:900}
.empty{grid-column:1/-1;text-align:center;padding:45px 15px;color:var(--muted);background:#fff;border-radius:12px}
.feature-band{display:grid;grid-template-columns:1.1fr .9fr;min-height:360px;border-radius:16px;overflow:hidden;background:var(--green-dark);color:#fff}
.feature-photo{min-height:300px;background:url('https://publish.eastleighvoice.co.ke/mugera_lock/uploads/2024/10/IMG_8419-1.jpeg') center/cover}
.feature-copy{padding:42px;align-self:center}.feature-copy .section-label{color:#e6c27d}
.feature-copy h2{font:700 34px Georgia,serif;line-height:1.13;margin:10px 0 14px}
.feature-copy p{color:#d6e2da;font-size:14px;margin-bottom:22px}
.gallery{display:grid;grid-template-columns:1.25fr 1fr 1fr;grid-template-rows:190px 190px;gap:13px}
.gallery figure{position:relative;overflow:hidden;border-radius:11px;background:#ddd}
.gallery figure:first-child{grid-row:span 2}
.gallery img{width:100%;height:100%;object-fit:cover;transition:.35s}
.gallery figure:hover img{transform:scale(1.05)}
.gallery figcaption{position:absolute;left:0;right:0;bottom:0;padding:25px 14px 12px;background:linear-gradient(transparent,rgba(0,0,0,.75));color:white;font-size:12px;font-weight:800}
.contribute{background:#f0e8d8;border:1px solid #e7dcc8;border-radius:16px;padding:42px;display:flex;align-items:center;justify-content:space-between;gap:25px}
.contribute h2{font:700 32px Georgia,serif;color:var(--green-dark);margin:7px 0}
.contribute p{font-size:14px;color:#59665e;max-width:650px}
.about-grid{display:grid;grid-template-columns:1fr 1fr;gap:44px;align-items:center}
.about-photo{height:390px;border-radius:14px;overflow:hidden;position:relative}
.about-photo img{width:100%;height:100%;object-fit:cover}
.about-photo:after{content:"";position:absolute;inset:auto 0 0;height:8px;background:linear-gradient(90deg,#111 0 33.33%,#b52b35 33.33% 66.66%,#17613f 66.66%)}
.about-copy p{font-size:14px;color:var(--muted);margin:12px 0}
.values{display:grid;grid-template-columns:1fr 1fr;gap:12px;margin:20px 0}
.value{padding:13px;border-left:3px solid var(--gold);background:#fff;font-size:12px;color:#4c5b52}
.value strong{display:block;color:var(--green);font-size:13px}
footer{background:#102e25;color:#fff;padding:45px 24px 20px}
.footer-inner{max-width:1170px;margin:auto;display:grid;grid-template-columns:2fr 1fr 1fr;gap:35px}
footer h3{font:700 19px Georgia,serif;margin-bottom:12px}footer p,footer a{font-size:12px;color:#c8d6ce}footer a{display:block;margin:7px 0}footer a:hover{color:#e7c27d}
.footer-brand{font-weight:900;letter-spacing:.1em;color:#fff;margin-bottom:9px}
.copyright{max-width:1170px;margin:30px auto 0;padding-top:16px;border-top:1px solid #ffffff24;text-align:center;font-size:11px;color:#aebfb5}
.modal{display:none;position:fixed;inset:0;background:#071b15bd;z-index:300;padding:18px;overflow:auto}
.modal.show{display:flex;align-items:center;justify-content:center}
.modal-box{position:relative;background:var(--paper);width:100%;max-width:650px;border-radius:15px;padding:30px;margin:auto;max-height:94vh;overflow:auto;box-shadow:0 20px 70px #0004}
.close{position:absolute;right:17px;top:10px;border:0;background:none;font-size:29px;color:#5b665f}
.modal-box h2{font:700 28px Georgia,serif;color:var(--green);margin:0 34px 8px 0}
.modal-intro{font-size:13px;color:var(--muted);margin-bottom:20px}
.form-group{margin-bottom:14px}.form-group label{display:block;font-size:12px;font-weight:800;margin-bottom:6px;color:#39453e}
.form-group input,.form-group textarea,.form-group select{width:100%;border:1px solid #d9ded8;background:#fff;padding:11px 12px;border-radius:7px;outline:none}
.form-group textarea{min-height:115px;resize:vertical}
.form-row{display:grid;grid-template-columns:1fr 1fr;gap:12px}
.form-note{font-size:11px;color:var(--muted);margin-top:12px}
.detail-image{width:100%;height:240px;object-fit:cover;border-radius:9px;margin:5px 0 16px}
.comment{background:#f0f2ed;padding:11px 13px;margin:9px 0;border-radius:8px;font-size:12px}
#toast{position:fixed;right:22px;bottom:22px;z-index:500;background:var(--green-dark);color:#fff;padding:13px 18px;border-radius:8px;box-shadow:var(--shadow);display:none;font-size:13px}
@media(max-width:900px){
 .nav-links{gap:14px}.categories{grid-template-columns:repeat(2,1fr)}.story-grid{grid-template-columns:repeat(2,1fr)}
 .feature-band{grid-template-columns:1fr 1fr}.about-grid{gap:25px}
}
@media(max-width:700px){
 .menu-btn{display:block}.nav-links{display:none;position:absolute;top:70px;left:0;right:0;background:var(--paper);padding:22px 25px 26px;flex-direction:column;align-items:stretch;border-bottom:1px solid var(--line);box-shadow:var(--shadow)}
 .nav-links.open{display:flex}.nav-links a{padding:5px 0}.nav-links .btn{width:100%}
 .hero{min-height:560px;background-position:58% center}.hero-inner{padding:70px 22px 90px}
 .feature-band{grid-template-columns:1fr}.feature-photo{min-height:230px}.feature-copy{padding:28px}
 .about-grid{grid-template-columns:1fr}.about-photo{height:290px}
 .gallery{grid-template-columns:1fr 1fr;grid-template-rows:180px 160px 160px}.gallery figure:first-child{grid-row:span 2}
 .contribute{align-items:flex-start;flex-direction:column;padding:30px}
}
@media(max-width:540px){
 .nav{padding:11px 16px}.brand{font-size:14px}.brand-mark{width:39px;height:39px}
 .stats{grid-template-columns:1fr;padding:10px}.stat{border-right:0;border-bottom:1px solid var(--line);padding:9px}.stat:last-child{border:0}
 .container{padding:54px 17px}.section-head{align-items:flex-start;flex-direction:column}
 .categories,.story-grid{grid-template-columns:1fr}.category{min-height:unset}
 .gallery{grid-template-columns:1fr 1fr;grid-template-rows:160px 130px 130px}
 .footer-inner{grid-template-columns:1fr}.form-row{grid-template-columns:1fr}
 .modal-box{padding:24px 18px}.hero h1{font-size:44px}
}
</style>
</head>
<body>
<div class="topline"></div>
<header>
<nav class="nav">
<a class="brand" href="#home"><span class="brand-mark">J</span><span>JAMII HERITAGE<small>KENYA • OUR LIVING CULTURE</small></span></a>
<div class="nav-links" id="navLinks">
<a href="#home">Home</a><a href="#categories">Explore</a><a href="#stories">Stories</a><a href="#gallery">Gallery</a><a href="#about">Our Mission</a>
<button class="btn btn-green" onclick="openForm()">Share your story +</button>
</div>
<button class="menu-btn" aria-label="Open navigation" onclick="toggleMenu()">☰</button>
</nav>
</header>

<main>
<section class="hero" id="home">
<div class="hero-inner">
<div class="kicker">Karibu • Welcome to Kenya's heritage archive</div>
<h1>Our roots.<br>Our people.<br><em>Our stories.</em></h1>
<p>From the shores of Lamu to the shores of Lake Victoria, from the highlands to the northern frontier — discover, document and celebrate the cultures that make Kenya home.</p>
<div class="hero-actions"><a class="btn btn-gold" href="#stories">Explore the stories ↓</a><button class="btn btn-light" onclick="openForm()">Contribute your heritage</button></div>
<div class="hero-note"><span></span> A community archive for the generations to come</div>
</div>
</section>

<div class="stats-wrap"><div class="stats">
<div class="stat"><strong id="storyCount">6</strong><span>Stories in the community archive</span></div>
<div class="stat"><strong>8</strong><span>Heritage themes to explore</span></div>
<div class="stat"><strong>47</strong><span>Counties represented in Kenya</span></div>
</div></div>

<div class="county-strip"><div class="county-inner">
<div><strong>Kenya ni yetu.</strong><p>One nation, many communities, countless stories.</p></div>
<div class="county-pills"><span>Coast</span><span>North Eastern</span><span>Eastern</span><span>Central</span><span>Rift Valley</span><span>Western</span><span>Nyanza</span><span>Nairobi</span></div>
</div></div>

<section class="container" id="categories">
<div class="section-head"><div><div class="section-label">Explore by theme</div><h2>The many threads of our heritage</h2><p>Choose a theme and explore the traditions, knowledge and memories behind it.</p></div></div>
<div class="categories" id="categoryGrid">
<div class="category" onclick="filterCategory('Traditions',this)"><div class="category-icon">🥁</div><h3>Traditions & Customs</h3><p>Ceremonies, rites of passage and community practices.</p></div>
<div class="category" onclick="filterCategory('Food',this)"><div class="category-icon">🍲</div><h3>Food & Cuisine</h3><p>From ugali and mukimo to pilau, omena and coastal dishes.</p></div>
<div class="category" onclick="filterCategory('Music',this)"><div class="category-icon">🎶</div><h3>Music & Dance</h3><p>Isukuti, ohangla, taarab, folk songs and dance.</p></div>
<div class="category" onclick="filterCategory('Languages',this)"><div class="category-icon">🗣️</div><h3>Languages & Orature</h3><p>Kiswahili, indigenous languages, proverbs and stories.</p></div>
<div class="category" onclick="filterCategory('History',this)"><div class="category-icon">🏛️</div><h3>People & History</h3><p>Community histories, heroes and shared memories.</p></div>
<div class="category" onclick="filterCategory('Places',this)"><div class="category-icon">🧭</div><h3>Heritage Places</h3><p>Historic towns, monuments, landscapes and sacred sites.</p></div>
<div class="category" onclick="filterCategory('Knowledge',this)"><div class="category-icon">🌿</div><h3>Indigenous Knowledge</h3><p>Ecology, farming, healing knowledge and stewardship.</p></div>
<div class="category" onclick="filterCategory('Crafts',this)"><div class="category-icon">🧵</div><h3>Arts & Craftsmanship</h3><p>Beadwork, kiondo weaving, woodcarving and pottery.</p></div>
</div>
</section>

<section class="stories-section" id="stories"><div class="container">
<div class="section-head"><div><div class="section-label">Voices from our communities</div><h2>Stories from across Kenya</h2><p>Explore community memories and add a story from your own county.</p></div><button class="btn btn-green" onclick="openForm()">＋ Add a story</button></div>
<div class="toolbar">
<input id="searchInput" type="search" placeholder="Search a story, community, county or tradition..." oninput="renderStories()">
<select id="categoryFilter" onchange="renderStories()"><option value="All">All heritage themes</option><option>Traditions</option><option>Food</option><option>Music</option><option>Languages</option><option>History</option><option>Places</option><option>Knowledge</option><option>Crafts</option></select>
</div>
<div class="story-grid" id="storyGrid"></div>
</div></section>

<section class="container">
<div class="feature-band">
<div class="feature-photo" role="img" aria-label="Swahili cultural festival participants in Lamu"></div>
<div class="feature-copy"><div class="section-label">Heritage spotlight • Coast region</div><h2>Lamu: where Swahili heritage lives on</h2><p>Explore the architecture, craftsmanship, poetry, cuisine and maritime traditions of the Swahili coast. Lamu Old Town is recognised as a UNESCO World Heritage Site.</p><a class="btn btn-gold" href="https://whc.unesco.org/en/list/1055" target="_blank" rel="noopener">Discover Lamu's heritage ↗</a></div>
</div>
</section>

<section class="container" id="gallery">
<div class="section-head"><div><div class="section-label">A visual journey</div><h2>Kenya through our heritage</h2><p>People, places and everyday culture that tell the story of our home.</p></div></div>
<div class="gallery">
<figure><img src="https://d33wubrfki0l68.cloudfront.net/d05da4f53756acccce91afe053f011c2fa3e2393/bb87b/images/posts/kenya/imani-manyara-jmz-utimlu0-unsplash.jpg" alt="Maasai women wearing traditional red clothing and beadwork" loading="lazy"><figcaption>Maasai beadwork & identity</figcaption></figure>
<figure><img src="https://dynamic-media-cdn.tripadvisor.com/media/photo-o/01/54/4f/e3/lamu.jpg?h=500&s=1&w=900" alt="Historic Lamu Old Town architecture" loading="lazy"><figcaption>Lamu Old Town</figcaption></figure>
<figure><img src="https://charlies-travels.com/wp-content/uploads/2024/10/UgaliKenya-1-2.jpg" alt="Ugali, sukuma wiki and grilled meat" loading="lazy"><figcaption>Kenyan food traditions</figcaption></figure>
<figure><img src="https://publish.eastleighvoice.co.ke/mugera_lock/uploads/2024/10/IMG_8419-1.jpeg" alt="Participants at a Lamu cultural festival" loading="lazy"><figcaption>Lamu cultural celebrations</figcaption></figure>
<figure><img src="https://images.unsplash.com/photo-1516026672322-bc52d61a55d5?auto=format&fit=crop&w=900&q=85" alt="East African savannah landscape" loading="lazy"><figcaption>Our landscapes, our home</figcaption></figure>
</div>
<p class="form-note" style="margin-top:12px">Photography is loaded from external image hosts. Replace image URLs with locally owned or licensed photographs before public or commercial use.</p>
</section>

<section class="container" id="contribute"><div class="contribute">
<div><div class="section-label">Hifadhi urithi wetu • Preserve our heritage</div><h2>Your story belongs in our history.</h2><p>Do you have a family memory, an old photograph, a traditional recipe, a local name, a song or knowledge passed down through generations? Share it and help keep Kenya's living heritage accessible.</p></div>
<button class="btn btn-green" onclick="openForm()">Contribute to the archive →</button>
</div></section>

<section class="container" id="about"><div class="about-grid">
<div class="about-photo"><img src="https://blog.laminasyaceros.com/hs-fs/hubfs/MASAI/LAMINAS%20Y%20ACEROS%20MASAI.jpg?height=508&name=LAMINAS+Y+ACEROS+MASAI.jpg&width=876" alt="Maasai women in traditional beadwork and clothing" loading="lazy"></div>
<div class="about-copy"><div class="section-label">About Jamii Heritage</div><h2>Many communities. One shared home.</h2>
<p>Jamii Heritage is a Kenyan community-oriented digital platform designed to collect, organise, preserve and share cultural knowledge. It recognises that heritage is not only found in monuments and museums; it also lives in languages, family histories, food, songs, skills and everyday community practices.</p>
<p>The platform encourages people to document their experiences and contribute knowledge from their counties and communities, supporting intergenerational learning and cultural preservation.</p>
<div class="values"><div class="value"><strong>Community-led</strong>People are contributors and custodians of their stories.</div><div class="value"><strong>Inclusive</strong>Celebrating Kenya's cultural diversity with respect.</div><div class="value"><strong>Preservation</strong>Making memories and knowledge easier to access.</div><div class="value"><strong>Learning</strong>Connecting generations through shared knowledge.</div></div>
<button class="btn btn-green" onclick="openForm()">Be a heritage contributor</button>
</div>
</div></section>
</main>

<footer><div class="footer-inner">
<div><div class="footer-brand">JAMII HERITAGE</div><p>Preserving our past, celebrating our identity and sharing Kenya's living heritage with future generations.</p></div>
<div><h3>Explore</h3><a href="#categories">Heritage themes</a><a href="#stories">Community stories</a><a href="#gallery">Photo gallery</a></div>
<div><h3>Community</h3><a href="#contribute">Contribute a story</a><a href="#about">About the project</a><a href="#home">Back to top ↑</a></div>
</div><div class="copyright">© 2026 Jamii Heritage • CIS 3403 Social Computing and Informatics<br>Academic prototype for Kenyan community heritage preservation.</div></footer>

<div class="modal" id="formModal"><div class="modal-box">
<button class="close" onclick="closeForm()" aria-label="Close">×</button>
<h2>Share your heritage story</h2><p class="modal-intro">Every community has knowledge worth preserving. Tell us a story from your home, family or county.</p>
<form id="storyForm">
<div class="form-row">
<div class="form-group"><label>Your name</label><input name="author" required maxlength="80" placeholder="Your name"></div>
<div class="form-group"><label>County</label><select name="location" required id="countySelect"><option value="">Select county</option></select></div>
</div>
<div class="form-group"><label>Story title</label><input name="title" required maxlength="120" placeholder="Give your story a title"></div>
<div class="form-group"><label>Heritage theme</label><select name="category" required><option value="">Select a theme</option><option>Traditions</option><option>Food</option><option>Music</option><option>Languages</option><option>History</option><option>Places</option><option>Knowledge</option><option>Crafts</option></select></div>
<div class="form-group"><label>Community / locality (optional)</label><input name="community" maxlength="100" placeholder="e.g. Luhya, Dholuo, Mijikenda, village or town"></div>
<div class="form-group"><label>Your story</label><textarea name="description" required minlength="20" maxlength="3000" placeholder="Share the story, its meaning and how it is remembered..."></textarea></div>
<div class="form-group"><label>Image URL (optional)</label><input name="image" type="url" placeholder="https://..."></div>
<label style="font-size:12px;display:flex;gap:9px;align-items:flex-start;margin:12px 0 17px"><input type="checkbox" required style="margin-top:4px"> I confirm that I have the right and permission to share this information and any image provided.</label>
<button class="btn btn-green" type="submit" style="width:100%">Submit heritage story</button>
<p class="form-note">This frontend demonstration saves contributions in this browser only. For shared public submissions, moderation and permanent storage, connect the form to the Jamii Heritage Cloudflare Worker and Neon database.</p>
</form>
</div></div>

<div class="modal" id="detailModal"><div class="modal-box" id="detailContent"><button class="close" onclick="closeDetail()">×</button></div></div>
<div id="toast" role="status" aria-live="polite"></div>

<script>
const counties=[
"Mombasa","Kwale","Kilifi","Tana River","Lamu","Taita-Taveta","Garissa","Wajir","Mandera","Marsabit","Isiolo","Meru","Tharaka-Nithi","Embu","Kitui","Machakos","Makueni","Nyandarua","Nyeri","Kirinyaga","Murang'a","Kiambu","Turkana","West Pokot","Samburu","Trans Nzoia","Uasin Gishu","Elgeyo-Marakwet","Nandi","Baringo","Laikipia","Nakuru","Narok","Kajiado","Kericho","Bomet","Kakamega","Vihiga","Bungoma","Busia","Siaya","Kisumu","Homa Bay","Migori","Kisii","Nyamira","Nairobi"
];
const countySelect=document.getElementById("countySelect");
counties.forEach(c=>{const o=document.createElement("option");o.value=c+" County";o.textContent=c+" County";countySelect.appendChild(o)});

const fallbackImage="https://images.unsplash.com/photo-1516026672322-bc52d61a55d5?auto=format&fit=crop&w=900&q=85";
const defaultStories=[
{id:1,title:"The Meaning and Craft of Maasai Beadwork",category:"Crafts",location:"Kajiado County",community:"Maasai",author:"Heritage Archive",description:"Maasai beadwork is an important cultural art form. Colours, patterns and designs communicate beauty, identity and social meaning. Necklaces, bracelets and other ornaments are created through skilled craftsmanship and knowledge passed between generations.",image:"https://d33wubrfki0l68.cloudfront.net/d05da4f53756acccce91afe053f011c2fa3e2393/bb87b/images/posts/kenya/imani-manyara-jmz-utimlu0-unsplash.jpg",comments:[]},
{id:2,title:"Ugali, Sukuma Wiki and the Kenyan Table",category:"Food",location:"Across Kenya",community:"Many Kenyan communities",author:"Heritage Archive",description:"Ugali and sukuma wiki are familiar parts of everyday meals in many Kenyan homes. Across the country, families also enjoy dishes such as mukimo, githeri, nyama choma, omena, pilau and coastal coconut-based foods. Food carries memories of home, hospitality and community.",image:"https://charlies-travels.com/wp-content/uploads/2024/10/UgaliKenya-1-2.jpg",comments:[]},
{id:3,title:"Oral Traditions: Knowledge Passed by Word of Mouth",category:"Languages",location:"Across Kenya",community:"Kenyan communities",author:"Heritage Archive",description:"Proverbs, riddles, folktales, songs and family histories have helped communities pass knowledge and values between generations. Oral traditions preserve language, explain the past and offer lessons about relationships, responsibility and the natural world.",image:"https://blog.laminasyaceros.com/hs-fs/hubfs/MASAI/LAMINAS%20Y%20ACEROS%20MASAI.jpg?height=508&name=LAMINAS+Y+ACEROS+MASAI.jpg&width=876",comments:[]},
{id:4,title:"Lamu's Swahili Cultural Heritage",category:"Places",location:"Lamu County",community:"Swahili",author:"Heritage Archive",description:"Lamu Old Town is known for its coral-stone buildings, carved wooden doors, narrow streets, dhow culture, craftsmanship and Swahili traditions. Its built environment reflects centuries of cultural exchange along the East African coast.",image:"https://dynamic-media-cdn.tripadvisor.com/media/photo-o/01/54/4f/e3/lamu.jpg?h=500&s=1&w=900",comments:[]},
{id:5,title:"Music, Dance and Community Celebration",category:"Music",location:"Western Kenya",community:"Luhya",author:"Heritage Archive",description:"Music and dance are important parts of social and cultural life. Isukuti performances among Luhya communities are associated with celebrations and communal occasions, bringing together drumming, movement and shared participation.",image:"https://publish.eastleighvoice.co.ke/mugera_lock/uploads/2024/10/IMG_8419-1.jpeg",comments:[]},
{id:6,title:"Indigenous Knowledge and Care for the Environment",category:"Knowledge",location:"Northern Kenya",community:"Pastoralist communities",author:"Heritage Archive",description:"Community knowledge of seasonal change, livestock, pasture, water sources, medicinal plants and local ecosystems has supported livelihoods across generations. This knowledge remains an important part of understanding relationships between people and the environment.",image:fallbackImage,comments:[]}
];
function loadStories(){try{const saved=localStorage.getItem("jamiiHeritageStories");return saved?JSON.parse(saved):defaultStories}catch(e){return defaultStories}}
let stories=loadStories();
function saveStories(){try{localStorage.setItem("jamiiHeritageStories",JSON.stringify(stories))}catch(e){showToast("Browser storage is unavailable. Please check your browser settings.")}}
function escapeHTML(v){return String(v??"").replace(/[&<>"']/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c]))}
function renderStories(){
 const search=document.getElementById("searchInput").value.trim().toLowerCase();
 const selected=document.getElementById("categoryFilter").value;
 const filtered=stories.filter(s=>(selected==="All"||s.category===selected)&&[s.title,s.description,s.location,s.category,s.community,s.author].join(" ").toLowerCase().includes(search));
 document.getElementById("storyCount").textContent=stories.length;
 const grid=document.getElementById("storyGrid");
 if(!filtered.length){grid.innerHTML='<div class="empty">No stories found. Try another search or heritage theme.</div>';return}
 grid.innerHTML=filtered.map(s=>`<article class="story-card">
 <img src="${escapeHTML(s.image||fallbackImage)}" alt="${escapeHTML(s.title)}" loading="lazy" onerror="this.onerror=null;this.src='${fallbackImage}'">
 <div class="story-body"><span class="tag">${escapeHTML(s.category)}</span><h3>${escapeHTML(s.title)}</h3>
 <p>${escapeHTML(s.description.slice(0,132))}${s.description.length>132?"…":""}</p>
 <div class="story-meta"><span>📍 ${escapeHTML(s.location)}</span><button class="text-btn" onclick="showDetail(${Number(s.id)})">Read story →</button></div></div></article>`).join("");
}
function filterCategory(category,element){document.getElementById("categoryFilter").value=category;document.querySelectorAll(".category").forEach(c=>c.classList.remove("active"));if(element)element.classList.add("active");document.getElementById("stories").scrollIntoView({behavior:"smooth"});renderStories()}
function openForm(){document.getElementById("formModal").classList.add("show")}
function closeForm(){document.getElementById("formModal").classList.remove("show")}
document.getElementById("storyForm").addEventListener("submit",function(e){
 e.preventDefault();const f=new FormData(this);
 const story={id:Date.now(),author:f.get("author").trim(),title:f.get("title").trim(),category:f.get("category"),location:f.get("location"),community:f.get("community").trim(),description:f.get("description").trim(),image:f.get("image").trim()||fallbackImage,comments:[]};
 stories.unshift(story);saveStories();renderStories();this.reset();closeForm();showToast("Asante! Your story has been saved in this browser.");document.getElementById("stories").scrollIntoView({behavior:"smooth"});
});
function showDetail(id){
 const s=stories.find(x=>Number(x.id)===Number(id));if(!s)return;const comments=s.comments||[];
 document.getElementById("detailContent").innerHTML=`<button class="close" onclick="closeDetail()">×</button>
 <img class="detail-image" src="${escapeHTML(s.image||fallbackImage)}" alt="${escapeHTML(s.title)}" onerror="this.onerror=null;this.src='${fallbackImage}'">
 <span class="tag">${escapeHTML(s.category)}</span><h2 style="margin-top:12px">${escapeHTML(s.title)}</h2>
 <p style="font-size:12px;color:#68736c;margin:7px 0 15px">📍 ${escapeHTML(s.location)} ${s.community?" • "+escapeHTML(s.community):""} • Shared by ${escapeHTML(s.author)}</p>
 <p style="font-size:14px">${escapeHTML(s.description)}</p><hr style="margin:20px 0;border:0;border-top:1px solid #e5e5dc">
 <h3 style="font:700 19px Georgia,serif;color:#174f3d">Community discussion (${comments.length})</h3>
 <div>${comments.length?comments.map(c=>`<div class="comment"><strong>${escapeHTML(c.name)}</strong><br>${escapeHTML(c.text)}</div>`).join(""):'<p style="font-size:12px;color:#68736c;margin:10px 0">No comments yet. Start a respectful conversation.</p>'}</div>
 <form onsubmit="addComment(event,${Number(s.id)})"><div class="form-group" style="margin-top:15px"><label>Your name</label><input name="commentName" required maxlength="80" placeholder="Enter your name"></div>
 <div class="form-group"><label>Your comment</label><textarea name="commentText" required maxlength="1000" placeholder="Share your thoughts..."></textarea></div><button class="btn btn-green" type="submit">Post comment</button></form>`;
 document.getElementById("detailModal").classList.add("show");
}
function addComment(e,id){e.preventDefault();const s=stories.find(x=>Number(x.id)===Number(id));if(!s)return;const f=new FormData(e.target);s.comments=s.comments||[];s.comments.push({name:f.get("commentName").trim(),text:f.get("commentText").trim()});saveStories();showDetail(id);showToast("Comment added successfully.")}
function closeDetail(){document.getElementById("detailModal").classList.remove("show")}
function toggleMenu(){document.getElementById("navLinks").classList.toggle("open")}
document.querySelectorAll(".nav-links a").forEach(a=>a.addEventListener("click",()=>document.getElementById("navLinks").classList.remove("open")));
window.addEventListener("click",e=>{if(e.target.classList.contains("modal"))e.target.classList.remove("show")});
window.addEventListener("keydown",e=>{if(e.key==="Escape"){closeForm();closeDetail()}});
function showToast(message){const t=document.getElementById("toast");t.textContent=message;t.style.display="block";clearTimeout(window.toastTimer);window.toastTimer=setTimeout(()=>t.style.display="none",3200)}
renderStories();
</script>
</body>
</html>
