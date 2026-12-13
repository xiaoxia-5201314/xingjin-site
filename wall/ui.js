(function(g){'use strict';
function esc(s){return String(s==null?'':s).replace(/[&<>"']/g,function(c){return {'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]})}
var ICON={home:'<path d="M3 11 12 4l9 7v9H3z"/>',topic:'<path d="M9 4 7 20M17 4l-2 16M4 9h16"/>',plus:'<path d="M12 5v14M5 12h14"/>',user:'<circle cx="12" cy="8" r="3.5"/><path d="M5 20c1.5-3.5 4-5 7-5s5.5 1.5 7 5"/>'};
function icon(n){return '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8">'+ICON[n]+'</svg>'}
function navbar(title,back,act){return '<div class="navbar">'+(back?'<button class="back" data-action="back">‹</button>':'<span style="width:44px"></span>')+'<h1>'+esc(title)+'</h1>'+(act?'<button class="act" data-action="'+act.a+'">'+act.t+'</button>':'<span style="width:44px"></span>')+'</div>'}
function tabbar(on){var a=[['plaza','广场','index.html','home'],['discover','发现','discover.html','topic'],['publish','发布','publish.html','plus'],['mine','我的','mine.html','user']];return '<nav class="tabbar">'+a.map(function(x){return '<a class="tab '+(on===x[0]?'on':'')+'" href="'+x[2]+'">'+icon(x[3])+'<span>'+x[1]+'</span></a>'}).join('')+'</nav>'}
function photo(im){if(!im)return '';return '<div class="ph" data-fallback="'+esc(im.label||'图片')+'"><img loading="lazy" src="'+esc(im.src)+'" alt="'+esc(im.label||'')+'" onerror="this.remove()"></div>'}
function card(p){var a=Api.authorView(p),m=Api.maskSensitive(p.content),long=m.text.length>70;
 return '<article class="post-card" data-action="open" data-id="'+p.id+'"><div class="pc-head"><span class="avatar '+(a.anon?'anon':'')+'" style="background:'+a.color+'">'+(a.anon?'匿':esc(a.name.slice(0,1)))+'</span><span class="pc-name">'+esc(a.name)+'</span>'+(a.anon?'<span class="anon-mark">匿名</span>':'')+'<span class="pc-time">'+esc(p.time)+'</span></div>'
 +(p.title?'<h3 class="pc-title">'+esc(p.title)+'</h3>':'')
 +'<p class="pc-content clamp3">'+esc(m.text).replace(/\n/g,'<br>')+'</p>'+(long?'<button class="expand-btn" data-action="expand">展开</button>':'')
 +(p.tags&&p.tags.length?'<div class="pc-meta">'+p.tags.map(esc).join(' · ')+'</div>':'')
 +(p.img?photo(p.img):'')
 +'<div class="pc-stats"><span>赞 '+p.likes+'</span><span class="sep">·</span><span>评论 '+p.comments+'</span><span class="sep">·</span><span>收藏 '+p.favs+'</span></div></article>'}
g.UI={esc:esc,navbar:navbar,tabbar:tabbar,card:card,photo:photo,icon:icon};
})(window);