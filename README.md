
<!DOCTYPE html> 
<html lang="en">
<head>
<meta charset="UTF-8">
<meta name="viewport" content="width=device-width, initial-scale=1.0">
<title>Jamii Heritage | Kenyan Community Heritage Hub</title>
<meta name="description" content="Discover, document and preserve Kenya's cultural heritage, community stories, traditions and history.">

<style>
:root {
  --green:#126b52;
  --green2:#0c493b;
  --gold:#d6a64b;
  --cream:#faf8f2;
  --ink:#172820;
  --muted:#68766e;
  --white:#ffffff;
  --border:#e7e8df;
}
*{box-sizing:border-box;margin:0;padding:0}
html{scroll-behavior:smooth}
body{
  font-family:Arial,Helvetica,sans-serif;
  background:var(--cream);
  color:var(--ink);
  line-height:1.6;
}
button,input,textarea,select{font:inherit}
button{cursor:pointer}
a{text-decoration:none;color:inherit}
header{
  background:#fff;
  position:sticky;
  top:0;
  z-index:100;
  border-bottom:1px solid var(--border);
}
.nav{
  max-width:1200px;
  margin:auto;
  padding:15px 22px;
  display:flex;
  align-items:center;
  justify-content:space-between;
  gap:20px;
}
.logo{
  display:flex;
  align-items:center;
  gap:10px;
  font-weight:800;
  font-size:21px;
  color:var(--green);
}
.logo-icon{
  background:var(--green);
  color:white;
  width:42px;height:42px;
  display:grid;place-items:center;
  border-radius:12px;
  font-size:23px;
}
.nav-links{
  display:flex;
  align-items:center;
  gap:24px;
  font-size:14px;
  font-weight:600;
}
.nav-links a:hover{color:var(--green)}
.primary-btn{
  background:var(--green);
  color:white;
  border:0;
  border-radius:8px;
  padding:12px 19px;
  font-weight:700;
}
.primary-btn:hover{background:var(--green2)}
.outline-btn{
  background:transparent;
  border:1px solid var(--green);
  color:var(--green);
  border-radius:8px;
  padding:11px 18px;
  font-weight:700;
}
.menu-btn{
  display:none;
  border:0;
  background:none;
  font-size:25px;
}
.hero{
  min-height:540px;
  display:flex;
  align-items:center;
  background:
  linear-gradient(90deg,rgba(5,36,27,.91),rgba(5,36,27,.55)),
  url('https://images.unsplash.com/photo-1516026672322-bc52d61a55d5?auto=format&fit=crop&w=1800&q=85') center/cover;
  color:white;
}
.hero-content{
  max-width:1200px;
  width:100%;
  margin:auto;
  padding:75px 25px;
}
.eyebrow{
  color:#edc36c;
  text-transform:uppercase;
  letter-spacing:3px;
  font-size:12px;
  font-weight:800;
}
.hero h1{
  font-size:clamp(38px,6vw,68px);
  max-width:750px;
  line-height:1.08;
  margin:20px 0;
}
.hero p{
  max-width:610px;
  font-size:17px;
  color:#e1e9e3;
  margin-bottom:28px;
}
.hero-actions{display:flex;gap:12px;flex-wrap:wrap}
.hero .primary-btn{background:var(--gold);color:#172820}
.hero .outline-btn{border-color:white;color:white}
.stats{
  max-width:1000px;
  margin:-40px auto 0;
  position:relative;
  background:white;
  border-radius:14px;
  box-shadow:0 10px 35px #00000010;
  display:grid;
  grid-template-columns:repeat(3,1fr);
  padding:25px;
}
.stat{text-align:center;border-right:1px solid var(--border)}
.stat:last-child{border:0}
.stat strong{display:block;font-size:29px;color:var(--green)}
.stat span{font-size:13px;color:var(--muted)}
.container{max-width:1200px;margin:auto;padding:75px 24px}
.section-heading{
  display:flex;
  justify-content:space-between;
  align-items:end;
  gap:20px;
  margin-bottom:28px;
}
.section-heading h2{font-size:32px;color:var(--green2)}
.section-heading p{color:var(--muted);font-size:14px}
.categories{
  display:grid;
  grid-template-columns:repeat(4,1fr);
  gap:17px;
}
.category{
  background:white;
  border:1px solid var(--border);
  padding:23px;
  border-radius:12px;
  transition:.2s;
  cursor:pointer;
}
.category:hover{
  transform:translateY(-4px);
  border-color:var(--green);
}
.category .emoji{font-size:30px}
.category h3{margin:12px 0 4px;font-size:17px}
.category p{font-size:13px;color:var(--muted)}
.category.active{border:2px solid var(--green);background:#edf5ef}
.stories-section{background:#f0f2eb}
.toolbar{
  display:flex;
  gap:12px;
  flex-wrap:wrap;
  margin-bottom:28px;
}
.toolbar input,.toolbar select{
  background:white;
  border:1px solid var(--border);
  padding:13px;
  border-radius:8px;
  outline:none;
}
.toolbar input{flex:1;min-width:200px}
.toolbar select{min-width:180px}
.story-grid{
  display:grid;
  grid-template-columns:repeat(3,1fr);
  gap:22px;
}
.story-card{
  background:white;
  border-radius:13px;
  overflow:hidden;
  border:1px solid var(--border);
  transition:.2s;
}
.story-card:hover{transform:translateY(-4px)}
.story-card img{
  width:100%;height:210px;
  object-fit:cover;
}
.story-body{padding:20px}
.tag{
  display:inline-block;
  background:#e9f3ed;
  color:var(--green);
  padding:5px 10px;
  border-radius:30px;
  font-size:11px;
  font-weight:700;
}
.story-body h3{font-size:19px;margin:12px 0 8px}
.story-body p{font-size:14px;color:var(--muted)}
.story-meta{
  display:flex;
  justify-content:space-between;
  align-items:center;
  border-top:1px solid var(--border);
  margin-top:17px;
  padding-top:13px;
  font-size:12px;
  color:var(--muted);
}
.text-btn{
  color:var(--green);
  background:none;
  border:0;
  font-weight:800;
}
.empty{
  text-align:center;
  padding:45px;
  color:var(--muted);
  grid-column:1/-1;
}
.gallery{
  display:grid;
  grid-template-columns:repeat(4,1fr);
  gap:13px;
}
.gallery img{
  width:100%;
  height:220px;
  object-fit:cover;
  border-radius:10px;
  cursor:pointer;
  transition:.2s;
}
.gallery img:hover{transform:scale(1.02)}
.contribute{
  background:var(--green2);
  color:white;
  border-radius:18px;
  padding:50px;
  display:flex;
  align-items:center;
  justify-content:space-between;
  gap:30px;
}
.contribute h2{font-size:31px;margin-bottom:10px}
.contribute p{color:#d3e3d9;max-width:620px}
.contribute .primary-btn{background:var(--gold);color:#172820}
.about-grid{
  display:grid;
  grid-template-columns:1fr 1fr;
  gap:40px;
  align-items:center;
}
.about-grid img{
  width:100%;height:350px;
  object-fit:cover;
  border-radius:15px;
}
.about-grid h2{font-size:32px;color:var(--green2);margin-bottom:15px}
.about-grid p{color:var(--muted);margin-bottom:13px}
footer{
  background:#102c24;
  color:white;
  padding:45px 24px 20px;
}
.footer-inner{
  max-width:1150px;
  margin:auto;
  display:grid;
  grid-template-columns:2fr 1fr 1fr;
  gap:40px;
}
footer h3{margin-bottom:13px}
footer p,footer a{font-size:13px;color:#c6d5cc}
footer a{display:block;margin:7px 0}
.copyright{
  border-top:1px solid #ffffff20;
  margin-top:35px;
  padding-top:18px;
  text-align:center;
  color:#b8c7be;
  font-size:12px;
}
.modal{
  display:none;
  position:fixed;
  inset:0;
  background:#0009;
  z-index:300;
  padding:20px;
  overflow-y:auto;
}
.modal.show{display:flex;align-items:center;justify-content:center}
.modal-box{
  background:white;
  width:100%;
  max-width:620px;
  padding:30px;
  border-radius:15px;
  position:relative;
  margin:auto;
}
.close{
  position:absolute;
  right:18px;top:12px;
  font-size:27px;
  border:0;background:none;
}
.modal-box h2{color:var(--green);margin-bottom:18px}
.form-group{margin-bottom:15px}
.form-group label{display:block;font-size:13px;font-weight:700;margin-bottom:6px}
.form-group input,.form-group textarea,.form-group select{
  width:100%;
  border:1px solid #d9ded8;
  padding:12px;
  border-radius:7px;
}
.form-group textarea{min-height:120px;resize:vertical}
.form-note{font-size:12px;color:var(--muted);margin-top:12px}
.detail-image{width:100%;height:230px;object-fit:cover;border-radius:9px;margin-bottom:17px}
.comment{
  background:#f3f5f0;
  padding:12px;
  margin:9px 0;
  border-radius:8px;
  font-size:13px;
}
#toast{
  position:fixed;
  bottom:25px;
  right:25px;
  background:#123e30;
  color:white;
  padding:14px 22px;
  border-radius:8px;
  display:none;
  z-index:500;
}
@media(max-width:800px){
  .nav-links{
    display:none;
    position:absolute;
    top:72px;left:0;right:0;
    background:white;
    padding:25px;
    flex-direction:column;
    align-items:flex-start;
    border-bottom:1px solid var(--border);
  }
  .nav-links.open{display:flex}
  .menu-btn{display:block}
  .categories{grid-template-columns:repeat(2,1fr)}
  .story-grid{grid-template-columns:repeat(2,1fr)}
  .gallery{grid-template-columns:repeat(2,1fr)}
  .about-grid{grid-template-columns:1fr}
  .contribute{flex-direction:column;align-items:flex-start}
}
@media(max-width:520px){
  .story-grid{grid-template-columns:1fr}
  .stats{margin:0 12px;grid-template-columns:1fr;padding:15px}
  .stat{border-right:0;border-bottom:1px solid var(--border);padding:10px}
  .section-heading{align-items:flex-start;flex-direction:column}
  .footer-inner{grid-template-columns:1fr}
  .contribute{padding:30px 23px}
  .container{padding:50px 17px}
}
</style>
</head>

<body>

<header>
<nav class="nav">
<a href="#" class="logo">
<span class="logo-icon">J</span>
<span>JAMII HERITAGE</span>
</a>

<div class="nav-links" id="navLinks">
<a href="#home">Home</a>
<a href="#categories">Explore Heritage</a>
<a href="#stories">Stories</a>
<a href="#gallery">Gallery</a>
<a href="#about">About</a>
<button class="primary-btn" onclick="openForm()">Share Your Story</button>
</div>
<button class="menu-btn" onclick="toggleMenu()">☰</button>
</nav>
</header>

<main>
<section class="hero" id="home">
<div class="hero-content">
<div class="eyebrow">Kenya's Living Heritage</div>
<h1>Our Heritage.<br>Our Stories. Our Identity.</h1>
<p>
Welcome to Jamii Heritage, a digital community platform dedicated
to preserving Kenya's cultural memories, traditions, historical
knowledge and community experiences for future generations.
</p>
<div class="hero-actions">
<a href="#stories"><button class="primary-btn">Explore Heritage →</button></a>
<button class="outline-btn" onclick="openForm()">Contribute a Story</button>
</div>
</div>
</section>

<div class="stats">
<div class="stat"><strong id="storyCount">6</strong><span>Heritage Stories</span></div>
<div class="stat"><strong>8</strong><span>Heritage Categories</span></div>
<div class="stat"><strong>47</strong><span>Counties to Explore</span></div>
</div>

<section class="container" id="categories">
<div class="section-heading">
<div>
<div class="eyebrow">Discover Kenya</div>
<h2>Explore Our Heritage</h2>
<p>Discover the richness and diversity of Kenyan culture.</p>
</div>
</div>

<div class="categories" id="categoryGrid">
<div class="category" onclick="filterCategory('Traditions',this)">
<div class="emoji">🥁</div><h3>Traditions</h3>
<p>Ceremonies, customs and cultural practices.</p>
</div>
<div class="category" onclick="filterCategory('Food',this)">
<div class="emoji">🍲</div><h3>Traditional Food</h3>
<p>Kenyan cuisines and culinary knowledge.</p>
</div>
<div class="category" onclick="filterCategory('Music',this)">
<div class="emoji">🎶</div><h3>Music & Dance</h3>
<p>Traditional music, dance and instruments.</p>
</div>
<div class="category" onclick="filterCategory('Languages',this)">
<div class="emoji">🗣️</div><h3>Languages</h3>
<p>Indigenous languages and oral traditions.</p>
</div>
<div class="category" onclick="filterCategory('History',this)">
<div class="emoji">🏛️</div><h3>History</h3>
<p>Historical events and community memories.</p>
</div>
<div class="category" onclick="filterCategory('Places',this)">
<div class="emoji">🌍</div><h3>Heritage Sites</h3>
<p>Historical landmarks and cultural places.</p>
</div>
<div class="category" onclick="filterCategory('Knowledge',this)">
<div class="emoji">🌿</div><h3>Indigenous Knowledge</h3>
<p>Traditional knowledge and practices.</p>
</div>
<div class="category" onclick="filterCategory('Crafts',this)">
<div class="emoji">🎨</div><h3>Arts & Crafts</h3>
<p>Beadwork, textiles and traditional art.</p>
</div>
</div>
</section>

<section class="stories-section" id="stories">
<div class="container">
<div class="section-heading">
<div>
<div class="eyebrow">Community Archive</div>
<h2>Heritage Stories</h2>
<p>Explore stories shared by our community.</p>
</div>
<button class="primary-btn" onclick="openForm()">+ Add Story</button>
</div>

<div class="toolbar">
<input id="searchInput" type="search" placeholder="Search stories, places or traditions..." oninput="renderStories()">
<select id="categoryFilter" onchange="renderStories()">
<option value="All">All Categories</option>
<option>Traditions</option>
<option>Food</option>
<option>Music</option>
<option>Languages</option>
<option>History</option>
<option>Places</option>
<option>Knowledge</option>
<option>Crafts</option>
</select>
</div>

<div class="story-grid" id="storyGrid"></div>
</div>
</section>

<section class="container" id="gallery">
<div class="section-heading">
<div>
<div class="eyebrow">Visual Heritage</div>
<h2>Kenyan Heritage Gallery</h2>
<p>Explore images representing Kenya's cultural and natural heritage.</p>
</div>
</div>

<div class="gallery">
<img src="https://images.unsplash.com/photo-1531219432768-9f540ce91ef3?auto=format&fit=crop&w=600&q=80" alt="African cultural heritage">
<img src="https://images.unsplash.com/photo-1516026672322-bc52d61a55d5?auto=format&fit=crop&w=600&q=80" alt="African landscape">
<img src="https://images.unsplash.com/photo-1500530855697-b586d89ba3ee?auto=format&fit=crop&w=600&q=80" alt="African landscape">
<img src="https://images.unsplash.com/photo-1511497584788-876760111969?auto=format&fit=crop&w=600&q=80" alt="Nature and heritage">
</div>
</section>

<section class="container" id="contribute">
<div class="contribute">
<div>
<div class="eyebrow">Your Voice Matters</div>
<h2>Be Part of Preserving Our Heritage</h2>
<p>
Do you have a historical photograph, a traditional story,
a cultural practice or knowledge worth preserving?
Share it with the community and help future generations
understand their identity.
</p>
</div>
<button class="primary-btn" onclick="openForm()">Contribute Now →</button>
</div>
</section>

<section class="container" id="about">
<div class="about-grid">
<img src="https://images.unsplash.com/photo-1523805009345-7448845a9e53?auto=format&fit=crop&w=1000&q=85" alt="African cultural community">
<div>
<div class="eyebrow">About the Project</div>
<h2>Preserving Kenya's Cultural Identity</h2>
<p>
Jamii Heritage is a community-oriented digital heritage platform
designed to collect, organise, preserve and share cultural
information from communities across Kenya.
</p>
<p>
The platform encourages community participation through
storytelling, digital contributions, photographs, discussions
and collaborative knowledge sharing.
</p>
<p>
Our goal is to make cultural knowledge more accessible while
promoting intergenerational learning and preservation.
</p>
<button class="primary-btn" onclick="openForm()">Join the Community</button>
</div>
</div>
</section>
</main>

<footer>
<div class="footer-inner">
<div>
<h3>JAMII HERITAGE</h3>
<p>
Preserving our past, celebrating our identity and sharing
Kenya's cultural heritage with future generations.
</p>
</div>
<div>
<h3>Explore</h3>
<a href="#categories">Heritage Categories</a>
<a href="#stories">Community Stories</a>
<a href="#gallery">Photo Gallery</a>
</div>
<div>
<h3>Community</h3>
<a href="#contribute">Contribute</a>
<a href="#about">About Us</a>
<a href="#home">Back to Top</a>
</div>
</div>
<div class="copyright">
© 2026 Jamii Heritage | CIS 3403 Social Computing and Informatics
<br>Academic prototype for community heritage preservation.
</div>
</footer>

<!-- STORY SUBMISSION MODAL -->
<div class="modal" id="formModal">
<div class="modal-box">
<button class="close" onclick="closeForm()">×</button>
<h2>Share Your Heritage Story</h2>
<p style="font-size:13px;color:#68766e;margin-bottom:20px">
Help preserve Kenyan cultural heritage by contributing your knowledge.
</p>

<form id="storyForm">
<div class="form-group">
<label>Your Name</label>
<input name="author" required placeholder="Enter your name">
</div>
<div class="form-group">
<label>Story Title</label>
<input name="title" required placeholder="Give your story a title">
</div>
<div class="form-group">
<label>Heritage Category</label>
<select name="category" required>
<option value="">Select category</option>
<option>Traditions</option>
<option>Food</option>
<option>Music</option>
<option>Languages</option>
<option>History</option>
<option>Places</option>
<option>Knowledge</option>
<option>Crafts</option>
</select>
</div>
<div class="form-group">
<label>Community / County</label>
<input name="location" required placeholder="e.g. Kisumu County">
</div>
<div class="form-group">
<label>Story Description</label>
<textarea name="description" required placeholder="Share your cultural story or knowledge..."></textarea>
</div>
<div class="form-group">
<label>Image URL (Optional)</label>
<input name="image" type="url" placeholder="Paste an image URL">
</div>
<label style="font-size:13px;display:flex;gap:8px;margin-bottom:16px">
<input type="checkbox" required>
I confirm that I have permission to share this information.
</label>
<button class="primary-btn" type="submit" style="width:100%">Submit Heritage Story</button>
<p class="form-note">Submissions are saved in this browser in this prototype. Public publication and moderation require a connected backend.</p>
</form>
</div>
</div>

<!-- STORY DETAIL MODAL -->
<div class="modal" id="detailModal">
<div class="modal-box" id="detailContent">
<button class="close" onclick="closeDetail()">×</button>
</div>
</div>

<div id="toast"></div>

<script>
const defaultStories = [
{
id:1,
title:"The Significance of Maasai Beadwork",
category:"Crafts",
location:"Kajiado County",
author:"Heritage Archive",
description:"Maasai beadwork is an important cultural art form. Different colours and patterns are used in jewellery and decorations, expressing identity, beauty and cultural significance. The craft continues to be passed between generations.",
image:"https://images.unsplash.com/photo-1531219432768-9f540ce91ef3?auto=format&fit=crop&w=900&q=80",
comments:[]
},
{
id:2,
title:"Traditional Kenyan Foods and Their Origins",
category:"Food",
location:"Western Kenya",
author:"Heritage Archive",
description:"Traditional foods such as ugali, mukimo, irio and various indigenous vegetables form an important part of Kenyan culinary heritage. Food connects communities, family traditions and cultural identity.",
image:"https://images.unsplash.com/photo-1547592180-85f173990554?auto=format&fit=crop&w=900&q=80",
comments:[]
},
{
id:3,
title:"The Role of Oral Traditions",
category:"Languages",
location:"Across Kenya",
author:"Heritage Archive",
description:"Oral traditions have played an important role in passing knowledge, history, values and cultural practices from one generation to another through storytelling, songs, proverbs and community conversations.",
image:"https://images.unsplash.com/photo-1511632765486-a01980e01a18?auto=format&fit=crop&w=900&q=80",
comments:[]
},
{
id:4,
title:"Traditional Music and Dance",
category:"Music",
location:"Coastal Kenya",
author:"Heritage Archive",
description:"Music and dance are important elements of community celebrations, ceremonies and social life. Traditional performances preserve artistic expression, community identity and historical memory.",
image:"https://images.unsplash.com/photo-1501386761578-eac5c94b800a?auto=format&fit=crop&w=900&q=80",
comments:[]
},
{
id:5,
title:"The Historical Importance of Fort Jesus",
category:"Places",
location:"Mombasa County",
author:"Heritage Archive",
description:"Fort Jesus in Mombasa is an important historical monument reflecting the history of coastal trade, cultural encounters and the development of the East African coast.",
image:"https://images.unsplash.com/photo-1518391846015-55a9cc003b25?auto=format&fit=crop&w=900&q=80",
comments:[]
},
{
id:6,
title:"Indigenous Knowledge and Environmental Conservation",
category:"Knowledge",
location:"Northern Kenya",
author:"Heritage Archive",
description:"Indigenous knowledge includes community understanding of local environments, plants, weather patterns and natural resources. Such knowledge can contribute to environmental awareness and sustainable resource management.",
image:"https://images.unsplash.com/photo-1472396961693-142e6e269027?auto=format&fit=crop&w=900&q=80",
comments:[]
}
];

function loadStories(){
try{
const saved=localStorage.getItem("jamiiHeritageStories");
return saved?JSON.parse(saved):defaultStories;
}catch(e){return defaultStories}
}

let stories=loadStories();
let activeCategory="All";

function saveStories(){
localStorage.setItem("jamiiHeritageStories",JSON.stringify(stories));
}

function escapeHTML(value){
return String(value).replace(/[&<>"']/g,function(c){
return {"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c];
});
}

function renderStories(){
const search=document.getElementById("searchInput").value.toLowerCase();
const selected=document.getElementById("categoryFilter").value;

const filtered=stories.filter(s=>{
const matchesCategory=selected==="All"||s.category===selected;
const matchesSearch=(s.title+" "+s.description+" "+s.location+" "+s.category).toLowerCase().includes(search);
return matchesCategory&&matchesSearch;
});

document.getElementById("storyCount").textContent=stories.length;

const grid=document.getElementById("storyGrid");

if(!filtered.length){
grid.innerHTML='<div class="empty">No stories found. Try another search or category.</div>';
return;
}

grid.innerHTML=filtered.map(s=>`
<article class="story-card">
<img src="${escapeHTML(s.image||'https://images.unsplash.com/photo-1516026672322-bc52d61a55d5?auto=format&fit=crop&w=900&q=80')}" alt="${escapeHTML(s.title)}" onerror="this.src='https://images.unsplash.com/photo-1516026672322-bc52d61a55d5?auto=format&fit=crop&w=900&q=80'">
<div class="story-body">
<span class="tag">${escapeHTML(s.category)}</span>
<h3>${escapeHTML(s.title)}</h3>
<p>${escapeHTML(s.description.substring(0,125))}${s.description.length>125?'...':''}</p>
<div class="story-meta">
<span>📍 ${escapeHTML(s.location)}</span>
<button class="text-btn" onclick="showDetail(${Number(s.id)})">Read More →</button>
</div>
</div>
</article>
`).join("");
}

function filterCategory(category,element){
document.getElementById("categoryFilter").value=category;
document.querySelectorAll(".category").forEach(c=>c.classList.remove("active"));
if(element)element.classList.add("active");
document.getElementById("stories").scrollIntoView({behavior:"smooth"});
renderStories();
}

function openForm(){
document.getElementById("formModal").classList.add("show");
}

function closeForm(){
document.getElementById("formModal").classList.remove("show");
}

document.getElementById("storyForm").addEventListener("submit",function(e){
e.preventDefault();
const form=new FormData(this);

const story={
id:Date.now(),
author:form.get("author"),
title:form.get("title"),
category:form.get("category"),
location:form.get("location"),
description:form.get("description"),
image:form.get("image")||"https://images.unsplash.com/photo-1516026672322-bc52d61a55d5?auto=format&fit=crop&w=900&q=80",
comments:[]
};

stories.unshift(story);
saveStories();
renderStories();
this.reset();
closeForm();
showToast("Your story has been saved successfully!");
document.getElementById("stories").scrollIntoView({behavior:"smooth"});
});

function showDetail(id){
const story=stories.find(s=>s.id===id);
if(!story)return;

const comments=story.comments||[];

document.getElementById("detailContent").innerHTML=`
<button class="close" onclick="closeDetail()">×</button>
<img class="detail-image" src="${escapeHTML(story.image)}" alt="${escapeHTML(story.title)}">
<span class="tag">${escapeHTML(story.category)}</span>
<h2 style="margin-top:12px">${escapeHTML(story.title)}</h2>
<p style="font-size:13px;color:#68766e;margin-bottom:15px">
📍 ${escapeHTML(story.location)} · By ${escapeHTML(story.author)}
</p>
<p>${escapeHTML(story.description)}</p>
<hr style="margin:20px 0;border:0;border-top:1px solid #e7e8df">
<h3>Community Discussion (${comments.length})</h3>
<div id="commentList">
${comments.length?comments.map(c=>`
<div class="comment"><strong>${escapeHTML(c.name)}</strong><br>${escapeHTML(c.text)}</div>
`).join(""):'<p style="font-size:13px;color:#68766e;margin:12px 0">No comments yet. Start the conversation.</p>'}
</div>
<form onsubmit="addComment(event,${Number(story.id)})">
<div class="form-group" style="margin-top:15px">
<label>Your Name</label>
<input name="commentName" required placeholder="Enter your name">
</div>
<div class="form-group">
<label>Your Comment</label>
<textarea name="commentText" required placeholder="Share your thoughts..."></textarea>
</div>
<button class="primary-btn" type="submit">Post Comment</button>
</form>
`;
document.getElementById("detailModal").classList.add("show");
}

function addComment(e,id){
e.preventDefault();
const story=stories.find(s=>s.id===id);
if(!story)return;

const form=new FormData(e.target);
if(!story.comments)story.comments=[];

story.comments.push({
name:form.get("commentName"),
text:form.get("commentText")
});

saveStories();
showDetail(id);
showToast("Comment added!");
}

function closeDetail(){
document.getElementById("detailModal").classList.remove("show");
}

function toggleMenu(){
document.getElementById("navLinks").classList.toggle("open");
}

function showToast(message){
const toast=document.getElementById("toast");
toast.textContent=message;
toast.style.display="block";
setTimeout(()=>toast.style.display="none",3000);
}

document.querySelectorAll(".nav-links a").forEach(a=>{
a.addEventListener("click",()=>{
document.getElementById("navLinks").classList.remove("open");
});
});

window.addEventListener("click",function(e){
if(e.target.classList.contains("modal")){
e.target.classList.remove("show");
}
});

renderStories();
</script>
</body>
</html>
