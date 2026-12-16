let instanceSequence=0;
export class TideArchive extends (globalThis.HTMLElement ?? class {}) {
  #plates=[]; #active=0; #abort; #timer; #observer; #visible=false; #manual=false;
  get selectedIndex(){return this.#active}
  set selectedIndex(index){if(Number.isInteger(index)&&index>=0&&index<this.#plates.length) this.#choose(index,'api')}
  connectedCallback(){
    if(this.#abort)return;
    this.#plates=Array.from(this.querySelectorAll('button[data-plate]'));
    if(!this.#plates.length)return;
    this.#abort=new AbortController();
    const {signal}=this.#abort;
    const engage=(index,source)=>{this.#manual=true;this.#queue();this.#choose(index,source)};
    const instance=++instanceSequence;
    this.#plates.forEach((plate,index)=>{
      const note=plate.querySelector('[data-note]');
      if(note) note.id ||= 'tide-note-'+instance+'-'+index;
      plate.addEventListener('pointerenter',e=>{if(e.pointerType==='mouse') engage(index,'hover')},{signal});
      plate.addEventListener('click',()=>engage(index,'click'),{signal});
      plate.addEventListener('focus',()=>engage(index,'focus'),{signal});
      plate.addEventListener('keydown',e=>{
        const last=this.#plates.length-1;
        const map={ArrowRight:(index+1)%(last+1),ArrowLeft:(index+last)%(last+1),Home:0,End:last};
        if(!Object.hasOwn(map,e.key))return;
        e.preventDefault();this.#plates[map[e.key]].focus();
      },{signal});
    });
    this.ownerDocument.addEventListener('visibilitychange',()=>this.#queue(),{signal});
    this.#observer=new IntersectionObserver(([e])=>{this.#visible=e.isIntersecting;this.#queue()},{threshold:.5});
    this.#observer.observe(this);
    this.#choose(this.#active,'initial');
  }
  disconnectedCallback(){
    clearTimeout(this.#timer);
    this.#abort?.abort();this.#abort=undefined;this.#observer?.disconnect();
  }
  setTour(running){this.#manual=!running;this.#queue()}
  #queue(){
    clearTimeout(this.#timer);
    if(!this.hasAttribute('autoplay')||!this.#visible||this.#manual||this.ownerDocument.hidden||matchMedia('(prefers-reduced-motion: reduce)').matches)return;
    this.#timer=setTimeout(()=>{this.#choose((this.#active+1)%this.#plates.length,'tour');this.#queue()},5900);
  }
  #choose(index,source){
    if(index===this.#active&&source!=='initial')return;
    this.#active=index;
    this.#plates.forEach((el,i)=>{
      const on=i===index;el.toggleAttribute('data-active',on);el.setAttribute('aria-pressed',String(on));
      const note=el.querySelector('[data-note]');
      if(note){
        note.setAttribute('aria-hidden',String(!on));
        if(on)el.setAttribute('aria-describedby',note.id);
        else el.removeAttribute('aria-describedby');
      }
    });
    if(source!=='initial')this.dispatchEvent(new CustomEvent('tidearchivechange',{detail:Object.freeze({index,source}),bubbles:true,composed:true}));
  }
}
if(globalThis.customElements&&!customElements.get('tide-archive'))customElements.define('tide-archive',TideArchive);
