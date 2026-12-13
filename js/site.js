/* 星槿中学官网 · 共享组件与轮播（零依赖） */
(function(g){
'use strict';
var NAV=['首页','学校概况','新闻公告','校园生活','师资队伍','招生校历','校园风光','校园地图','校园墙'];
var NAVH=['index.html','about/index.html','news/index.html','life/index.html','faculty/index.html','admissions/index.html','gallery.html','map.html','wall/index.html'];
function esc(s){return String(s==null?'':s).replace(/[&<>"']/g,function(c){return {'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]})}
function header(active,base){
 var navs=NAV.map(function(t,i){return '<a href="'+base+NAVH[i]+'"'+(t===active?' class="on"':'')+'>'+t+'</a>'}).join('');
 return '<div class="topbar"><div class="wrap"><div class="tb-l"><span>江苏省 · 全日制初级中学</span><span class="sep">|</span><span>2026 年 12 月 13 日 星期日</span></div>'
 +'<div class="tb-r"><a href="'+base+'about/contact.html">联系我们</a><a href="'+base+'wall/index.html">校园墙</a><a href="'+base+'notice.html">虚构声明</a></div></div></div>'
 +'<div class="masthead"><div class="wrap">'
 +'<a class="brand" href="'+base+'index.html"><img src="'+base+'assets/img/school-badge.jpg" alt="星槿中学校徽" onerror="this.style.display=\'none\'"><span><b>星槿中学</b><span>创办于 1998 年 · 星槿路 18 号</span></span></a>'
 +'<div class="motto">校训　<b>明理　笃行　共生</b><br>办学理念　把书读厚，再把书读薄</div>'
 +'<div class="searchbox"><input aria-label="站内搜索" placeholder="输入关键词搜索站内信息"><button type="button" onclick="alert(\'本站为本地演示，检索功能待接入\')">搜索</button></div>'
 +'<div class="quicklink"><a href="'+base+'admissions/index.html">招生问答</a><a href="'+base+'faculty/index.html">师资风采</a></div>'
 +'</div></div><nav class="mainnav"><div class="wrap">'+navs+'</div></nav>';
}
function crumbs(items,base){
 if(!items||!items.length)return '';
 return '<div class="crumb"><div class="wrap"><a href="'+base+'index.html">首页</a>'
 +items.map(function(x){return '<span>›</span>'+(x.h?'<a href="'+base+x.h+'">'+esc(x.t)+'</a>':'<span>'+esc(x.t||x)+'</span>')}).join('')+'</div></div>';
}
function footer(base){
 return '<footer class="footer"><div class="wrap">'
 +'<div class="fmain">'
 +'<div><h4>星槿中学</h4><p>学校地址：星槿路 18 号（邮编 210000）</p><p>联系电话：025-0000 0000（演示号码）</p><p>传真：025-0000 0001　邮箱：xingjin@example.edu（演示）</p><p>创办于 1998 年，全日制初级中学，现有初中三个年级、36 个教学班。</p></div>'
 +'<div><h4>学校机构</h4><a href="'+base+'about/index.html">学校简介</a><a href="'+base+'about/history.html">校史沿革</a><a href="'+base+'faculty/index.html">师资队伍</a><a href="'+base+'faculty/org.html">组织机构</a><a href="'+base+'about/contact.html">联系方式</a></div>'
 +'<div><h4>教育教学</h4><a href="'+base+'news/index.html">新闻公告</a><a href="'+base+'life/index.html">校园生活</a><a href="'+base+'life/clubs.html">学生社团</a><a href="'+base+'gallery.html">校园风光</a><a href="'+base+'map.html">校园地图</a></div>'
 +'<div><h4>学生服务</h4><a href="'+base+'admissions/index.html">招生信息</a><a href="'+base+'admissions/calendar.html">校历</a><a href="'+base+'life/library.html">图书馆</a><a href="'+base+'life/dining.html">食堂与宿舍</a><a href="'+base+'wall/index.html">校园墙</a></div>'
 +'</div><div class="fcta"><span>友情链接：</span><a href="'+base+'about/index.html">市教育局</a><a href="'+base+'about/index.html">市教师发展中心</a><a href="'+base+'life/clubs.html">青少年活动中心</a><a href="'+base+'notice.html">虚构声明</a></div>'
 +'<div class="fbottom">版权所有 © 1998—2026 星槿中学　|　本站为本地演示站点<br>备案号：苏ICP备00000000号（演示占位）　|　<a href="'+base+'notice.html">本作品为虚构</a>　|　<a href="'+base+'selftest.html">站点自检</a></div></footer>';
}
function imgFallback(){
 document.querySelectorAll('img[data-fallback]').forEach(function(im){
  im.addEventListener('error',function(){
   var ph=document.createElement('div');ph.className='ph';
   ph.textContent=(im.getAttribute('data-fallback')||'图片')+'（生成图待接入，占位显示）';
   if(im.parentNode)im.parentNode.replaceChild(ph,im);
  });
 });
}
function carousel(){
 var box=document.querySelector('.carousel');if(!box)return;
 var slides=[].slice.call(box.querySelectorAll('.slide')),dots=[].slice.call(box.querySelectorAll('.dots i'));
 var i=0,timer=null;
 function show(n){i=(n+slides.length)%slides.length;slides.forEach(function(s,k){s.classList.toggle('on',k===i)});dots.forEach(function(d,k){d.classList.toggle('on',k===i)})}
 function play(){stop();timer=setInterval(function(){show(i+1)},4000)}
 function stop(){if(timer){clearInterval(timer);timer=null}}
 dots.forEach(function(d,k){d.addEventListener('click',function(){show(k);play()})});
 var pv=box.querySelector('.prev'),nx=box.querySelector('.next');
 if(pv)pv.addEventListener('click',function(){show(i-1);play()});
 if(nx)nx.addEventListener('click',function(){show(i+1);play()});
 box.addEventListener('mouseenter',stop);box.addEventListener('mouseleave',play);
 show(0);play();
}
function mount(active,items,base){
 base=base||'./';
 var h=document.getElementById('siteHeader'),c=document.getElementById('siteCrumb'),f=document.getElementById('siteFooter');
 if(h)h.innerHTML=header(active,base);
 if(c)c.innerHTML=crumbs(items,base);
 if(f)f.innerHTML=footer(base);
 imgFallback();carousel();
}
g.Site={NAV:NAV,NAVH:NAVH,mount:mount,header:header,footer:footer,crumbs:crumbs,esc:esc,imgFallback:imgFallback,carousel:carousel};
})(window);
