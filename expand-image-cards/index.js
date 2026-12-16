const clampIndex = (value, length) => {
  if (typeof value !== 'number' || !Number.isInteger(value) || length < 1) return -1;
  return ((value % length) + length) % length;
};
export function adjacentCard(current, key, length, vertical = false) {
  if (length < 1) return -1;
  if (key === 'Home') return 0;
  if (key === 'End') return length - 1;
  if (key === (vertical ? 'ArrowDown' : 'ArrowRight')) return clampIndex(current + 1, length);
  if (key === (vertical ? 'ArrowUp' : 'ArrowLeft')) return clampIndex(current - 1, length);
  return -1;
}
let serial = 0;
export class ExpandImageCards extends (globalThis.HTMLElement ?? class {}) {
  #cards = []; #controls = []; #panels = []; #index = -1; #abort; #timer; #user = false; #visible = false; #observer;
  get selectedIndex() { return this.#index; }
  set selectedIndex(value) { if (Number.isInteger(value) && value >= 0 && value < this.#cards.length) this.#select(value, 'api'); }
  connectedCallback() {
    if (this.#abort) return;
    this.#cards = [...this.children].filter(el => el.matches('[data-card]'));
    if (!this.#cards.length) return;
    this.#controls = this.#cards.map(el => el.querySelector('button[data-select]'));
    this.#panels = this.#cards.map(el => el.querySelector('[data-detail]'));
    if ([...this.#controls,...this.#panels].some(el => !el)) return;
    this.#abort = new AbortController();
    const options = {signal:this.#abort.signal};
    const id = 'headland-card-'+(++serial)+'-';
    this.#controls.forEach((control,i) => {
      this.#panels[i].id ||= id+i;
      control.setAttribute('aria-controls',this.#panels[i].id);
      control.addEventListener('click', () => {
        this.#stopForUser();
        this.#select(i,'click');
      }, options);
      control.addEventListener('keydown',event => {
        const next = adjacentCard(i,event.key,this.#cards.length,this.clientWidth<660);
        if(next === -1) return;
        event.preventDefault();
        this.#stopForUser();
        this.#select(next,'keyboard');
        this.#controls[next].focus();
      },options);
    });
    this.addEventListener('focusin', () => this.#stopForUser(), options);
    this.addEventListener('pointerdown', () => this.#stopForUser(), options);
    this.addEventListener('pointerenter', () => this.#clear(), options);
    this.addEventListener('pointerleave', () => this.#queue(), options);
    this.addEventListener('headlandtour', event => this.setTour(!event.detail?.paused), options);
    this.ownerDocument.addEventListener('visibilitychange', () => this.#queue(), options);
    this.#select(this.#index >= 0 ? this.#index : 0, 'initial');
    this.#observer = new IntersectionObserver(([entry]) => {
      this.#visible = entry.isIntersecting;
      this.#queue();
    },{threshold:.55});
    this.#observer.observe(this);
  }
  disconnectedCallback() {this.#clear();this.#observer?.disconnect();this.#abort?.abort();this.#abort=undefined;}
  setTour(running) { this.#user=!running;this.#queue(); }
  #clear(){ clearTimeout(this.#timer); }
  #stopForUser(){ this.#user=true;this.#clear(); }
  #queue(){
    this.#clear();
    if (!this.hasAttribute('autoplay') || !this.#visible || this.#user || this.ownerDocument.hidden ||
      this.matches(':hover') || matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    this.#timer=setTimeout(() => {this.#select(clampIndex(this.#index+1,this.#cards.length),'tour');this.#queue();},5700);
  }
  #select(index,source) {
    if(index === this.#index && source!=='initial') return;
    this.#index=index;
    this.#cards.forEach((card,i)=>{
      const active = i===index;
      card.toggleAttribute('data-active',active);
      this.#controls[i].setAttribute('aria-expanded',String(active));
      this.#panels[i].inert=!active;
      this.#panels[i].setAttribute('aria-hidden',String(!active));
    });
    if(source!=='initial') this.dispatchEvent(new CustomEvent('headlandchange',{bubbles:true,composed:true,detail:Object.freeze({index,source})}));
  }
}
if(globalThis.customElements && !customElements.get('expand-image-cards')) customElements.define('expand-image-cards',ExpandImageCards);
