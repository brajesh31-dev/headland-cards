const escape = value => value.replace(/[.*+?^$${}()|[\]\\]/g,'\\$&');
export function emphasize(text, strong=[], italic=[]){
  const styles=new Map();
  for(const [list,tag] of [[italic,'em'],[strong,'strong']])for(const value of list)if(value.trim())styles.set(value.trim().toLocaleLowerCase(),tag);
  const phrases=[...styles.keys()].sort((a,b)=>b.length-a.length).map(escape);
  if(!phrases.length)return [[null,text]];
  const pattern=new RegExp('(?<![\\p{L}\\p{N}])(?:'+phrases.join('|')+')(?![\\p{L}\\p{N}])','giu');
  const parts=[];
  let cursor=0;
  for(const match of text.matchAll(pattern)){
    if(match.index>cursor)parts.push([null,text.slice(cursor,match.index)]);
    parts.push([styles.get(match[0].toLocaleLowerCase())??null,match[0]]);
    cursor=match.index+match[0].length;
  }
  if(cursor<text.length)parts.push([null,text.slice(cursor)]);
  return parts;
}
let id=0;
export class QuayNotes extends (globalThis.HTMLElement??class {}){
 #rows=[];#abort;#observer;#timeout;#active=-1;#visible=false;#manual=false;
 get selectedIndex(){return this.#active}
 set selectedIndex(value){if(Number.isInteger(value)&&value>=-1&&value<this.#rows.length)this.#select(value,'api')}
 connectedCallback(){
   if(this.#abort)return;
   this.#rows=[...this.querySelectorAll(':scope > [data-row]')].map(row=>({row,button:row.querySelector('button'),panel:row.querySelector('[data-answer]')})).filter(x=>x.button&&x.panel);
   if(!this.#rows.length)return;
   this.#abort=new AbortController();
   const {signal}=this.#abort;
   const parentId=++id;
   for(const [i,{button,panel}] of this.#rows.entries()){
     const answer=panel.querySelector('p[data-text]');
     if(answer&&!answer.dataset.styled){
       const terms=key=>answer.dataset[key]?.split(',')??[];
       const nodes=[];
       for(const [tag,part] of emphasize(answer.textContent,terms('strong'),terms('em'))){
         if(tag){const e=document.createElement(tag);e.textContent=part;nodes.push(e)}
         else nodes.push(document.createTextNode(part));
       }
       answer.replaceChildren(...nodes);answer.dataset.styled='true';
     }
     panel.id||='quay-answer-'+parentId+'-'+i;
     button.setAttribute('aria-controls',panel.id);
     button.addEventListener('click',()=>{this.setTour(false);this.#select(i===this.#active?-1:i,'click')},{signal});
     button.addEventListener('keydown',e=>{
       const last=this.#rows.length-1;
       const next={ArrowDown:(i+1)%(last+1),ArrowUp:(i+last)%(last+1),Home:0,End:last};
       if(Object.hasOwn(next,e.key)){e.preventDefault();this.#rows[next[e.key]].button.focus();}
     },{signal});
   }
   this.#select(this.#active,'initial');
   this.addEventListener('focusin',()=>this.setTour(false),{signal});
   this.ownerDocument.addEventListener('visibilitychange',()=>this.#queue(),{signal});
   this.#observer=new IntersectionObserver(([e])=>{this.#visible=e.isIntersecting;this.#queue()},{threshold:.55});
   this.#observer.observe(this);
 }
 disconnectedCallback(){clearTimeout(this.#timeout);this.#observer?.disconnect();this.#abort?.abort();this.#abort=undefined;}
 setTour(running){this.#manual=!running;this.#queue()}
 #queue(){
   clearTimeout(this.#timeout);
   if(!this.hasAttribute('autoplay')||!this.#visible||this.#manual||this.ownerDocument.hidden||matchMedia('(prefers-reduced-motion: reduce)').matches)return;
   this.#timeout=setTimeout(()=>{this.#select(this.#active===this.#rows.length-1?-1:this.#active+1,'tour');this.#queue()},this.#active<0?2350:4600);
 }
 #select(index,source){
   if(index===this.#active&&source!=='initial')return;
   this.#active=index;
   for(const [i,{row,button,panel}] of this.#rows.entries()){
     const active=i===index;
     row.toggleAttribute('data-open',active);button.setAttribute('aria-expanded',String(active));
     panel.inert=!active; panel.setAttribute('aria-hidden',String(!active));
   }
   if(source!=='initial')this.dispatchEvent(new CustomEvent('quaynoteschange',{bubbles:true,composed:true,detail:Object.freeze({index,source})}));
 }
}
if(globalThis.customElements&&!customElements.get('quay-notes'))customElements.define('quay-notes',QuayNotes);
