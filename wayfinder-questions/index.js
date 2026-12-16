export const queryTokens = text => [...new Set(text.normalize('NFKD').replace(/\p{M}+/gu,'').toLowerCase().match(/[\p{L}\p{N}]+/gu)??[])];
export function matchesQuery(question, query) {
 const words=queryTokens(question);
 const ignored=new Set(['the','a','can','i','do','to','how','is','at','in','are','what','where','when','and','there','take','tell','me','please','of','for','about','any','some']);
 const wanted=queryTokens(query).filter(w=>!ignored.has(w)).map(w=>w.length>4&&w.endsWith('ies')?w.slice(0,-3)+'y':w);
 return !!wanted.length && wanted.every(needle=>words.some(word=>word===needle||(needle.length>=4&&word.startsWith(needle))));
}
let count=0;
export class WayfinderQuestions extends (globalThis.HTMLElement??class {}){
 #abort;#observer;#timer;#visible=false;#manual=false;#rows=[];#form;#field;#counter;#index=-1;#results=[];
 connectedCallback(){
   if(this.#abort)return;
   this.#form=this.querySelector('form'); this.#field=this.#form?.querySelector('input');this.#counter=this.querySelector('output');
   this.#rows=[...this.querySelectorAll('[data-question]')];
   if(!this.#form||!this.#field||!this.#counter||!this.#rows.length)return;
   this.#abort=new AbortController();
   const {signal}=this.#abort;
   const id='wayfinder-'+(++count)+'-';
   for(const [i,row] of this.#rows.entries()){
      const b=row.querySelector('button'), a=row.querySelector('[data-response]');
      if(!b||!a)continue;
      a.id||=id+i;b.setAttribute('aria-controls',a.id);
      b.addEventListener('click',()=>{this.setTour(false);this.#open(this.#index===i?-1:i);},{signal});
   }
   this.#form.addEventListener('submit',e=>{e.preventDefault();this.filter(this.#field.value)},{signal});
   this.#form.addEventListener('reset',()=>{this.filter('');},{signal});
   this.addEventListener('focusin',()=>this.setTour(false),{signal});
   this.ownerDocument.addEventListener('visibilitychange',()=>this.#queue(),{signal});
   this.#observer=new IntersectionObserver(([e])=>{this.#visible=e.isIntersecting;this.#queue();},{threshold:.5});
   this.#observer.observe(this);
   this.#results=this.#rows.map((_,i)=>i); this.#open(-1);
 }
 disconnectedCallback(){clearTimeout(this.#timer);this.#observer?.disconnect();this.#abort?.abort();this.#abort=undefined}
 setTour(running){this.#manual=!running;this.#queue()}
 filter(input){
   const q=String(input??'').trim();
   this.setTour(false);
   this.#results=[];
   for(const [i,row] of this.#rows.entries()){
      const text=row.querySelector('button')?.textContent+' '+row.querySelector('[data-response]')?.textContent+' '+(row.dataset.tags??'');
      const result=!q||matchesQuery(text,q);
      row.hidden=!result;if(result)this.#results.push(i);
   }
   this.#open(q&&this.#results.length===1?this.#results[0]:-1);
   this.#counter.textContent=q?(this.#results.length===0?'No matching field answers. Try another term.':this.#results.length+' matching '+(this.#results.length===1?'answer.':'answers.')):'';
   this.dispatchEvent(new CustomEvent('wayfindersearch',{bubbles:true,composed:true,detail:Object.freeze({count:this.#results.length})}));
 }
 #open(index){
   this.#index=index;
   for(const [i,row] of this.#rows.entries()){
     const on=i===index,button=row.querySelector('button'),answer=row.querySelector('[data-response]');
     row.toggleAttribute('data-open',on);button?.setAttribute('aria-expanded',String(on));
     if(answer){answer.inert=!on;answer.setAttribute('aria-hidden',String(!on));}
   }
 }
 #queue(){
   clearTimeout(this.#timer);
   if(!this.hasAttribute('autoplay')||!this.#visible||this.#manual||this.ownerDocument.hidden||matchMedia('(prefers-reduced-motion: reduce)').matches)return;
   this.#timer=setTimeout(()=>{this.#open((this.#index+1)%this.#rows.length);this.#queue()},this.#index===-1?2500:4800);
 }
}
if(globalThis.customElements&&!customElements.get('wayfinder-questions'))customElements.define('wayfinder-questions',WayfinderQuestions);
