import MatchMedia from '@/constans/MatchMedia';
const rootSelector = '[data-js-select]';
class Select {
 constructor(root) {
  this.root=root; this.native=root.querySelector('[data-js-select-original-control]');
  this.button=root.querySelector('[data-js-select-button]'); this.list=root.querySelector('[data-js-select-dropdown]');
  this.options=Array.from(root.querySelectorAll('[data-js-select-option]'));
  if(!this.native||!this.button||!this.list||!this.options.length)return;
  this.open=false;this.index=Math.max(0,this.native.selectedIndex);this.render();
  this.mobile=()=>{this.close();const m=MatchMedia.mobile.matches;this.native.tabIndex=m?0:-1;this.native.setAttribute('aria-hidden',String(!m));this.button.tabIndex=m?-1:0;this.button.setAttribute('aria-hidden',String(m));};
  this.mobile();MatchMedia.mobile.addEventListener('change',this.mobile);
  this.native.addEventListener('change',()=>{this.index=Math.max(0,this.native.selectedIndex);this.render()});
  this.native.form?.addEventListener('reset',()=>requestAnimationFrame(()=>{this.index=Math.max(0,this.native.selectedIndex);this.close()}));
  this.button.addEventListener('click',()=>{if(!this.native.disabled)this.open?this.close():this.expand()});
  this.list.addEventListener('click',e=>{const option=e.target.closest('[data-js-select-option]');if(!this.open||!option)return;const i=this.options.indexOf(option);if(i>=0)this.choose(i)});
  document.addEventListener('pointerdown',e=>{if(!root.contains(e.target))this.close()});
  root.addEventListener('focusout',e=>{if(!root.contains(e.relatedTarget))this.close()});
  window.addEventListener('resize',()=>{if(this.open)this.position()});
  window.addEventListener('scroll',()=>{if(this.open)this.position()},{passive:true,capture:true});
  this.button.addEventListener('keydown',e=>this.key(e));
 }
 position(){
  const r=this.button.getBoundingClientRect(),width=document.documentElement.clientWidth;
  const left=r.left+Math.min(300,width-24)<=width-12;
  this.list.classList.toggle('is-on-the-left-side',left);
  this.list.classList.toggle('is-on-the-right-side',!left);
  const below=innerHeight-r.bottom-12,above=r.top-12,up=below<180&&above>below;
  this.list.classList.toggle('is-above',up);
  this.list.style.setProperty('--dropdown-room',Math.max(64,Math.min(280,up?above:below))+'px');
 }
 render(){
  const selected=this.native.selectedIndex;
  this.button.textContent=this.native.options[selected]?.textContent.trim()||'';
  this.button.classList.toggle('is-expanded',this.open);
  this.button.setAttribute('aria-expanded',String(this.open));
  if(this.open)this.button.setAttribute('aria-activedescendant',this.options[this.index].id);else this.button.removeAttribute('aria-activedescendant');
  this.list.classList.toggle('is-expanded',this.open);
  this.list.setAttribute('aria-hidden',String(!this.open));
  this.options.forEach((o,i)=>{o.classList.toggle('is-current',this.open&&i===this.index);o.classList.toggle('is-selected',i===selected);o.setAttribute('aria-selected',String(i===selected))});
 }
 expand(){if(this.native.disabled)return;this.index=Math.max(0,this.native.selectedIndex);this.open=true;this.position();this.render();this.reveal()}
 close(){if(!this.open)return;this.open=false;this.index=Math.max(0,this.native.selectedIndex);this.render()}
 choose(i){const changed=this.native.selectedIndex!==i;this.native.selectedIndex=i;this.index=i;this.close();this.render();if(changed){this.native.dispatchEvent(new Event('input',{bubbles:true}));this.native.dispatchEvent(new Event('change',{bubbles:true}));}this.button.focus({preventScroll:true})}
 reveal(){const el=this.options[this.index];if(!el)return;const top=el.offsetTop,bottom=top+el.offsetHeight;if(top<this.list.scrollTop)this.list.scrollTop=top;else if(bottom>this.list.scrollTop+this.list.clientHeight)this.list.scrollTop=bottom-this.list.clientHeight}
 key(e){if(this.native.disabled||e.key==='Tab'){this.close();return}
  if(e.key==='Escape'){if(this.open){e.preventDefault();this.close()}return}
  if(!['ArrowUp','ArrowDown','Home','End','Enter',' '].includes(e.key))return;e.preventDefault();
  if(!this.open){this.expand();return}
  if(e.key==='Enter'||e.key===' '){this.choose(this.index);return}
  this.index=e.key==='Home'?0:e.key==='End'?this.options.length-1:Math.max(0,Math.min(this.options.length-1,this.index+(e.key==='ArrowDown'?1:-1)));this.render();this.reveal()
 }
}
export default class SelectCollection {constructor(){document.querySelectorAll(rootSelector).forEach(root=>new Select(root))}}
