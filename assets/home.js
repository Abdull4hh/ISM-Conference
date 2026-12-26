/* Draws the home page lists from conferences.js: upcoming first, then the archive. */
(function(){
  var all=window.ISM_CONFERENCES||[];
  function esc(s){return String(s).replace(/[&<>"]/g,function(m){return {'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[m];});}
  function t(o){return '<span data-lang="ar">'+esc(o.ar)+'</span><span data-lang="en">'+esc(o.en)+'</span>';}
  var LABEL={
    open:{ar:'استلام البحوث مفتوح',en:'Call for papers is open'},
    closed:{ar:'قريباً، وأُغلق استلام البحوث',en:'Upcoming, submissions closed'},
    ended:{ar:'اختتم بنجاح',en:'Concluded successfully'}
  };
  function btn(href,label,kind,ext){
    return '<a class="btn btn-'+kind+'" href="'+esc(href)+'"'+(ext?' target="_blank" rel="noopener"':'')+'>'+t(label)+'</a>';
  }
  function card(c){
    var phase=window.ismPhase(c),base=c.slug+'/',ended=phase==='ended';
    var h='<article class="conf-card" id="'+esc(c.slug)+'">';
    h+='<a class="conf-img" href="'+base+'" tabindex="-1" aria-hidden="true">'+
       (c.image?'<img src="'+esc(c.image)+'" alt="" loading="lazy">':'<img class="conf-logo" src="assets/logo.png" alt="">')+'</a>';
    h+='<div class="conf-body"><span class="conf-state conf-'+phase+'">'+t(LABEL[phase])+'</span>';
    h+='<h3><a href="'+base+'">'+t(c.name)+'</a></h3><p class="conf-theme">'+t(c.theme)+'</p>';
    h+='<p class="conf-meta">'+t(c.date)+'<i></i>'+t(c.venue)+'</p>';
    if(ended){
      if(c.result)h+='<p class="conf-result">'+t(c.result)+'</p>';
      if(c.stats&&c.stats.length)h+='<div class="conf-stats">'+c.stats.map(function(s){return '<div><b>'+esc(s.n)+'</b>'+t(s)+'</div>';}).join('')+'</div>';
    }
    h+='<div class="conf-btns">'+btn(base,{ar:'تفاصيل المؤتمر',en:'Conference details'},'primary');
    if(ended)(c.links||[]).forEach(function(l){h+=btn(base+l.page,l,'secondary');});
    if(phase==='open'&&c.submitUrl)h+=btn(c.submitUrl,{ar:'تقديم بحث',en:'Submit a paper'},'secondary',true);
    return h+'</div></div></article>';
  }
  var next=all.filter(function(c){return window.ismPhase(c)!=='ended';}).sort(function(a,b){return a.start<b.start?-1:1;});
  var past=all.filter(function(c){return window.ismPhase(c)==='ended';}).sort(function(a,b){return a.end<b.end?1:-1;});
  if(next.length)document.getElementById('upcoming-list').innerHTML=next.map(card).join('');
  document.getElementById('archive-list').innerHTML=past.map(card).join('');
  document.getElementById('archive').hidden=!past.length;
})();
