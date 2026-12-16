export class ShorelineFaq extends (globalThis.HTMLElement??class {}){
 #entries=[];#observer;#abort;#timer;#visible=false;#cursor=-1;#manual=false;#touring=false;
 get expandedIndexes(){return this.#entries.flatMap((entry,index)=>entry.open?[index]:[])}
 connectedCallback(){
   if(this.#abort)return;
   this.#entries=[...this.querySelectorAll(':scope > details')];
   if(!this.#entries.length)return;
   this.#abort=new AbortController();
   const {signal}=this.#abort;
   this.addEventListener('focusin',()=>this.setTour(false),{signal});
   this.addEventListener('pointerdown',()=>this.setTour(false),{signal});
   this.ownerDocument.addEventListener('visibilitychange',()=>this.#queue(),{signal});
   this.#entries.forEach((entry,index)=>{
     entry.addEventListener('toggle',()=>{
       this.dispatchEvent(new CustomEvent('shorelinechange',{bubbles:true,composed:true,detail:Object.freeze({index,expanded:entry.open})}));
     },{signal});
   });
   this.#observer=new IntersectionObserver(([e])=>{this.#visible=e.isIntersecting;this.#queue()},{threshold:.58});
   this.#observer.observe(this);
 }
 disconnectedCallback(){clearTimeout(this.#timer);this.#observer?.disconnect();this.#abort?.abort();this.#abort=undefined}
 setTour(running){this.#manual=!running;this.#queue()}
 #queue(){
   clearTimeout(this.#timer);
   if(!this.hasAttribute('autoplay')||!this.#visible||this.#manual||this.ownerDocument.hidden||matchMedia('(prefers-reduced-motion: reduce)').matches)return;
   this.#timer=setTimeout(()=>{
      this.#cursor=this.#cursor>=this.#entries.length-1?-1:this.#cursor+1;
      this.#entries.forEach((item,i)=>{item.open=i===this.#cursor});
      this.#touring=true;this.#queue()
   },this.#touring?3900:2550)
 }
}
if(globalThis.customElements&&!customElements.get('shoreline-faq'))customElements.define('shoreline-faq',ShorelineFaq);
