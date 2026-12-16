let id=0;
export class SurveySteps extends (globalThis.HTMLElement??class {}){
 #steps=[];#images=[];#active=0;#abort;#observer;#timer;#visible=false;#manual=false;
 get selectedIndex(){return this.#active}
 set selectedIndex(value){if(Number.isInteger(value)&&value>=0&&value<this.#steps.length)this.#select(value,'api')}
 connectedCallback(){
   if(this.#abort)return;
   this.#steps=[...this.querySelectorAll('[data-step]')].map(row=>({row,button:row.querySelector('button'),panel:row.querySelector('[data-step-note]')})).filter(step=>step.button&&step.panel);
   this.#images=[...this.querySelectorAll('[data-figure]')];
   if(!this.#steps.length)return;
   this.#abort=new AbortController();
   const {signal}=this.#abort, instance=++id;
   this.#steps.forEach(({button,panel},i)=>{
     panel.id||='survey-steps-'+instance+'-'+i;button.setAttribute('aria-controls',panel.id);
     button.addEventListener('click',()=>{this.setTour(false);this.#select(i,'click')},{signal});
     button.addEventListener('keydown',e=>{
       const last=this.#steps.length-1;
       const next={ArrowUp:(i+last)%(last+1),ArrowDown:(i+1)%(last+1),Home:0,End:last};
       if(!Object.hasOwn(next,e.key))return;
       e.preventDefault();this.setTour(false);this.#select(next[e.key],'keyboard');this.#steps[next[e.key]].button.focus();
     },{signal});
   });
   this.addEventListener('focusin',()=>this.setTour(false),{signal});
   this.ownerDocument.addEventListener('visibilitychange',()=>this.#queue(),{signal});
   this.#observer=new IntersectionObserver(([e])=>{this.#visible=e.isIntersecting;this.#queue()},{threshold:.5});
   this.#observer.observe(this);this.#select(this.#active,'initial');
 }
 disconnectedCallback(){clearTimeout(this.#timer);this.#abort?.abort();this.#abort=undefined;this.#observer?.disconnect()}
 setTour(running){this.#manual=!running;this.#queue()}
 #queue(){
   clearTimeout(this.#timer);
   if(!this.hasAttribute('autoplay')||!this.#visible||this.#manual||this.ownerDocument.hidden||matchMedia('(prefers-reduced-motion: reduce)').matches)return;
   this.#timer=setTimeout(()=>{this.#select((this.#active+1)%this.#steps.length,'tour');this.#queue()},5100);
 }
 #select(index,source){
   const old=this.#active;
   if(old===index&&source!=='initial')return;
   this.#active=index;
   this.toggleAttribute('data-backward',index<old);
   this.#steps.forEach(({row,button,panel},i)=>{
     const on=i===index;row.toggleAttribute('data-active',on);button.setAttribute('aria-expanded',String(on));
     panel.inert=!on;panel.setAttribute('aria-hidden',String(!on));
   });
   this.#images.forEach((figure,i)=>{
     figure.toggleAttribute('data-active',i===index);
     figure.toggleAttribute('data-before',i===old&&old!==index);
     figure.setAttribute('aria-hidden',String(i!==index));
   });
   if(source!=='initial')this.dispatchEvent(new CustomEvent('surveystepchange',{bubbles:true,composed:true,detail:Object.freeze({index,source})}));
 }
}
if(globalThis.customElements&&!customElements.get('survey-steps'))customElements.define('survey-steps',SurveySteps);
