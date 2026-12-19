(() => {
 const reveal=()=>{
   if(!location.hash)return;
   let id;try{id=decodeURIComponent(location.hash.slice(1))}catch{return}
   const target=document.getElementById(id); if(!target)return;
   let opened=false;
   for(let p=target.parentElement;p;p=p.parentElement)if(p.tagName==='DETAILS'&&!p.open){p.open=true;opened=true}
   if(opened)requestAnimationFrame(()=>target.scrollIntoView());
 };
 addEventListener('hashchange',reveal);reveal();
 const menu=document.querySelector('.sara-bar details');
 if(menu){
 document.addEventListener('keydown',e=>{if(e.key==='Escape'&&menu.open){menu.open=false;menu.querySelector('summary').focus()}});
 document.addEventListener('click',e=>{if(!menu.contains(e.target)||e.target.closest('a'))menu.open=false});
 menu.addEventListener('focusout',e=>{if(e.relatedTarget&&!menu.contains(e.relatedTarget))menu.open=false});
 }
 const filter=document.querySelector('.sx-controls');
 if(filter){
 filter.hidden=false;
 const buttons=[...filter.querySelectorAll('button')],cards=[...document.querySelectorAll('.sx-card[data-topics]')];
 function select(btn){
 buttons.forEach(b=>b.setAttribute('aria-pressed',String(b===btn)));
 cards.forEach(c=>c.hidden=btn!==buttons[0]&&!c.dataset.topics.split('|').includes(btn.textContent));
 filter.querySelector('[role=status]').textContent=cards.filter(c=>!c.hidden).length+' projects';
 }
 buttons.forEach(btn=>btn.addEventListener('click',()=>select(btn)));
 select(new URLSearchParams(location.search).get("topic")==="content-design"?buttons[3]:buttons[0]);
 }
 const context=new URLSearchParams(location.search).get('from');
 if(context==='work'||context==='ibm'||context==='docs'||context==='cohere'){
 const [title,href]={work:['Selected work','work.html'],ibm:['IBM portfolio','ibm.html'],docs:['Technical writing','technical-writing/'],cohere:['Developer Marketing','cohere.html']}[context];
 document.querySelectorAll('[data-sx-return]').forEach(a=>{a.textContent='Back to '+title;a.href='/content-design/'+href});
 }
})();
const routes={
 cohere:['rerank','technical-writing/ai','technical-writing/marqeta-launch'],
 work:['technical-writing/ai','technical-writing/marqeta-launch','rerank','mortgage','gpu','content-systems','technical-writing/ibm-api','content-operations'],
 ibm:['technical-writing/ibm-docs','technical-writing/ibm-api','technical-writing/ai','ibm-docs','ibm-detectors','ibm-monitoring','technical-writing/confluent'],
 docs:['technical-writing/confluent','technical-writing/ibm-api','technical-writing/marqeta-launch','technical-writing/ai','technical-writing/ibm-docs','technical-writing/team','technical-writing/cohere','technical-writing/samples']
};
const originView=new URLSearchParams(location.search).get('from'),pathList=routes[originView],pager=document.querySelector('.sx-pager');
if(pager&&Array.isArray(pathList)){
 const pos=pathList.indexOf(location.pathname.split('/content-design/').pop().replace(/\.html$/,''));
 if(pos>=0)for(const n of [-1,1]){
 const link=pager.querySelector(n<0?'a:first-child':'a:last-child'),idx=(pos+n+pathList.length)%pathList.length;
 link.href='/content-design/'+pathList[idx]+'.html?from='+originView;
 link.textContent=n<0?'← Previous project':'Next project →';
 }
}