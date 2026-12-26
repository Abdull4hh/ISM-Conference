/*
  Works out where each conference stands from its dates in conferences.js:
  open -> closed -> ended. On a conference's own pages it writes the result to
  <html data-phase>, and styles.css shows or hides [data-show] blocks by it.
  Add ?phase=open, ?phase=closed or ?phase=ended to a page address to preview.
*/
(function(){
  function dayEnd(d){return new Date(d+'T23:59:59+03:00');}
  window.ismPhase=function(c,now){
    now=now||new Date();
    if(now>dayEnd(c.end))return 'ended';
    if(now>dayEnd(c.submissionDeadline))return 'closed';
    return 'open';
  };
  var root=document.documentElement,slug=root.getAttribute('data-conference');
  if(!slug)return;
  var c=(window.ISM_CONFERENCES||[]).filter(function(x){return x.slug===slug;})[0];
  var preview=/[?&]phase=(open|closed|ended)\b/.exec(location.search);
  if(preview)root.setAttribute('data-phase',preview[1]);
  else if(c)root.setAttribute('data-phase',window.ismPhase(c));
})();
