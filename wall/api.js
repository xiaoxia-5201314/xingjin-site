/* 校园墙静态数据（虚构）。答案/暗号只作为帖子文本，不含口令明文。 */
(function(g){
'use strict';
var IMG='../assets/img/';
var POSTS=[
 {id:'p1',name:'匿名',anon:true,color:'#c8c8c8',grade:'',time:'2 小时前',title:'有人看到 017 号卷宗的借出记录吗？',
  content:'档案室整理旧物，编号 017 那本又没还回来。谁知道去向？我记得索书号好像写在借出登记表的角上，夜里阅览室那边应该有。',tags:['档案'],img:{src:IMG+'odd-detail-archive.jpg',label:'档案馆一角'},likes:12,comments:4,favs:2},
 {id:'p2',name:'天文社',anon:false,color:'#3F7FB0',grade:'',time:'5 小时前',title:'顶楼那台老仪器又开了，谁 02:14 还在？',
  content:'气象观测站的夜班表是不是该更新了。1974 年那页日志的签名被撕掉，页脚只剩一行字和工单号。值过夜班的来说说。',tags:['天文','观测站'],img:{src:IMG+'observatory.jpg',label:'观测站'},likes:26,comments:9,favs:7},
 {id:'p3',name:'匿名',anon:true,color:'#c8c8c8',grade:'',time:'昨天',title:'我的工单号 404，审批了三年还没人点',
  content:'教务系统又卡住了。我那张调阅 017 原件的权限申请，审批栏一直空着。有没有同款遭遇的。',tags:['教务'],img:{src:IMG+'odd-detail-notice.jpg',label:'公告栏一角'},likes:31,comments:12,favs:5},
 {id:'p4',name:'林知夏',anon:false,color:'#576B95',grade:'初二',time:'3 小时前',title:'月考后我把错题本改薄了',
  content:'以前抄整题，抄完再也不看。现在只写三行：当时怎么想的、卡在哪、下次先干嘛。薄了一半，反而翻得动了。',tags:['学习方法'],likes:88,comments:32,favs:45},
 {id:'p5',name:'匿名',anon:true,color:'#c8c8c8',grade:'',time:'4 小时前',title:'食堂捡到一串钥匙',
  content:'中午在食堂靠窗那排捡到的，钥匙上挂着一枚小小的木牌。放到失物招领处了，失主去认领。',tags:['失物招领'],likes:9,comments:3,favs:1},
 {id:'p6',name:'陈屿',anon:false,color:'#8A8FA8',grade:'初一',time:'6 小时前',title:'乒乓球馆周五开放',
  content:'周五课后乒乓球馆开放，校队轮值陪练，零基础也能来，拍子可以借。记得穿运动鞋。',tags:['社团'],likes:56,comments:19,favs:21},
 {id:'p7',name:'苏念',anon:false,color:'#6B7A8F',grade:'初三',time:'昨天',title:'冬季长跑月，有人一起吗',
  content:'操场早上 6:50 开放，打算每天跑两圈再上早读。评论区打个卡，互相监督。',tags:['运动'],likes:43,comments:27,favs:11},
 {id:'p8',name:'匿名',anon:true,color:'#c8c8c8',grade:'',time:'2 天前',title:'图书馆夜间阅览室延长开放了',
  content:'试用到 21:30，凭校园卡进。二层靠窗的位置最安静，适合一个人待着。',tags:['图书馆'],likes:64,comments:15,favs:33},
 {id:'p9',name:'何清书',anon:false,color:'#2F9E8F',grade:'初三',time:'2 天前',title:'摄影社小展下周开始',
  content:'走廊展板会贴出这一学期的照片，有校门的黄昏，也有夜里的操场。欢迎大家来看。',tags:['摄影'],likes:77,comments:21,favs:40}
];
var K='xingjin.wall.v1';
function load(){try{var s=g.localStorage.getItem(K);if(s)return JSON.parse(s)}catch(e){}return null}
function save(d){try{g.localStorage.setItem(K,JSON.stringify(d))}catch(e){}}
var DB=load()||{posts:JSON.parse(JSON.stringify(POSTS)),comments:{},likes:{},favs:{},guide:false};
function fmtTime(i){return (POSTS[i]||{}).time||'刚刚'}
var Api={
 db:DB,
 authorView:function(p){return {name:p.anon?'匿名的星槿同学':p.name,anon:!!p.anon,grade:p.grade||'',color:p.color}},
 maskSensitive:function(t){return {text:String(t||''),masked:false}},
 getFeed:function(o){o=o||{};var list=DB.posts.slice();if(o.keyword){var k=String(o.keyword).toLowerCase();list=list.filter(function(p){return (p.title+p.content+p.tags.join('')).toLowerCase().indexOf(k)>=0})}if(o.sort==='new')list.reverse();return Promise.resolve(list)},
 getPostDetail:function(id){var p=DB.posts.filter(function(x){return x.id===id})[0];if(!p)return Promise.resolve(null);var d=JSON.parse(JSON.stringify(p));d.liked=!!DB.likes[id];d.favorited=!!DB.favs[id];d.likes=p.likes+(DB.likes[id]?1:0);d.comments_list=(DB.comments[id]||[]).slice();return Promise.resolve(d)},
 toggleLike:function(id){DB.likes[id]=!DB.likes[id];save(DB);return Promise.resolve({ok:true,liked:DB.likes[id]})},
 toggleFavorite:function(id){DB.favs[id]=!DB.favs[id];save(DB);return Promise.resolve({ok:true,favorited:DB.favs[id]})},
 addComment:function(id,text){var c=DB.comments[id]||(DB.comments[id]=[]);c.push({who:'我',text:text,time:'刚刚'});save(DB);return Promise.resolve({ok:true})},
 publishPost:function(o){var p={id:'u'+Date.now(),name:o.anonymous?'匿名':'我',anon:!!o.anonymous,color:o.anonymous?'#c8c8c8':'#576B95',grade:o.grade||'',time:'刚刚',title:'',content:o.content,tags:(o.tags||[]).slice(0,2),img:null,likes:0,comments:0,favs:0};DB.posts.unshift(p);save(DB);return Promise.resolve({ok:true,post:p})},
 aiModerate:function(t){var bad=['傻逼','去死','加微信','代购'];return bad.some(function(w){return String(t).indexOf(w)>=0})?[{label:'社区规范',tip:'请友善表达，勿发布广告'}]:[]},
 guideSeen:function(){return !!DB.guide},
 markGuideSeen:function(){DB.guide=true;save(DB)},
 toast:function(m){var el=document.getElementById('cw-toast');if(!el){el=document.createElement('div');el.id='cw-toast';el.className='cw-toast';document.body.appendChild(el)}el.textContent=m;el.classList.add('show');clearTimeout(el._t);el._t=setTimeout(function(){el.classList.remove('show')},2000)},
 haptic:function(ms){try{if(navigator.vibrate)navigator.vibrate(ms||10)}catch(e){}}
};
// 滑动/点击区分：位移>10px 抑制随后 350ms click
var tx=0,ty=0,swiped=0;
document.addEventListener('touchstart',function(e){var t=e.touches[0];tx=t.clientX;ty=t.clientY},{passive:true,capture:true});
document.addEventListener('touchend',function(e){var t=e.changedTouches[0];if(Math.abs(t.clientX-tx)>10||Math.abs(t.clientY-ty)>10)swiped=Date.now()},{passive:true,capture:true});
document.addEventListener('click',function(e){if(Date.now()-swiped<350){e.preventDefault();e.stopPropagation()}},true);
g.Api=Api;
})(window);
