/* Chase & Quoin: Register Chase. Original SVG/CSS, MIT. */
(() => {
if(customElements.get('register-chase'))return;
const template=document.createElement('template');
template.innerHTML=`
<style>
:host{display:block;max-width:820px;color:#323531;font:14px system-ui;--red:#8e3530}
*{box-sizing:border-box}.rig{display:grid;grid-template-columns:minmax(0,1.65fr) minmax(125px,.76fr);gap:clamp(12px,3.2vw,32px);padding:clamp(10px,3.4vw,31px);align-items:center;border:1px solid #7c8077;border-radius:10px;background:repeating-linear-gradient(2deg,#0000 0 4px,#29332913 5px 6px),linear-gradient(152deg,#e3e6da,#a8b2a5 66%,#c3c7b7);box-shadow:0 13px 20px #34383131,inset 0 2px 1px #f6f3e4,inset 0 -3px 1px #848e807a}
.bed{display:block;min-width:0;width:100%;aspect-ratio:1.38;position:relative;touch-action:none;cursor:grab;user-select:none;overflow:hidden;border:9px solid #505651;border-radius:6px;background:repeating-linear-gradient(90deg,#92978d20 0 1px,transparent 1px 18px),repeating-linear-gradient(#92978d22 0 1px,transparent 1px 18px),linear-gradient(160deg,#272e2b,#485149 70%);box-shadow:inset 0 0 24px #151b16,0 7px 8px #20251c67,0 0 0 1px #686c62}
.bed:before,.bed:after{content:'';position:absolute;z-index:3;left:50%;top:50%;pointer-events:none}.bed:before{width:1px;height:100%;transform:translateY(-50%);background:#edbe956e}.bed:after{width:100%;height:1px;transform:translateX(-50%);background:#edbe956e}
.bed[data-held]{cursor:grabbing}.bed[data-disabled]{cursor:default;opacity:.7}
.screw{pointer-events:none;position:absolute;z-index:4;width:13px;height:13px;border:1px solid #585b50;border-radius:50%;background:linear-gradient(138deg,#d3d8ba 42%,#575d51 45% 55%,#a1a98b 58%);box-shadow:1px 2px 3px #181d17}.screw:nth-child(1){top:5px;left:5px}.screw:nth-child(2){top:5px;right:5px}.screw:nth-child(3){bottom:5px;left:5px}.screw:nth-child(4){bottom:5px;right:5px}
.sheet{position:absolute;z-index:2;width:52%;aspect-ratio:1.2;top:50%;left:50%;transform:translate(calc(-50% + var(--dx,0px)),calc(-50% + var(--dy,0px))) rotate(-3deg);box-shadow:2px 6px 8px #0d170ea8,0 0 0 1px #c0b891;background:#f1e8cd;display:grid;place-items:center;pointer-events:none;transition:transform .17s cubic-bezier(.19,.75,.25,1.12)}
.bed[data-held] .sheet{transform:translate(calc(-50% + var(--dx,0px)),calc(-50% + var(--dy,0px))) rotate(-3deg) scale(1.02);transition:none}
.sheet svg{width:100%;height:100%;display:block}.readout{min-width:0;padding:10px 12px;border-radius:4px;border:1px solid #a49d83;background:repeating-linear-gradient(#fff0 0 19px,#7c6c4c12 20px),#f3ebce;box-shadow:0 5px 5px #403b2c45}
.heading{margin:0 0 6px;font:700 10px/1.4 ui-monospace,monospace;text-transform:uppercase;letter-spacing:.12em;color:#594d35}
.axis{display:grid;align-items:center;grid-template-columns:1fr auto;margin:4px 0 7px;font:650 10px ui-monospace,monospace;gap:2px}.axis input{grid-column:1/-1;width:100%;height:30px;min-width:0;margin:0;accent-color:#8e3530}.axis input:focus-visible{outline:2px solid #2a576d;outline-offset:1px}.axis output{font-variant-numeric:tabular-nums;color:#85332c}
small{display:block;color:#565343;font-size:10px;line-height:1.4}
@media(max-width:530px){.rig{gap:9px;padding:10px;grid-template-columns:minmax(0,1fr)}.bed{border-width:6px}.readout{display:grid;grid-template-columns:1fr 1fr;gap:4px 11px}.heading,small{grid-column:1/-1}.axis{margin:2px 0}.axis input{height:32px}}
@media(prefers-reduced-motion:reduce){.sheet{transition:none}}
</style>
<div class="rig">
<div class="bed" aria-hidden="true"><i class="screw"></i><i class="screw"></i><i class="screw"></i><i class="screw"></i>
<div class="sheet"><svg viewBox="0 0 160 130">
<path d="M12 19V10h10m116 0h10v9M12 110v10h10m116 0h10v-10" fill="none" stroke="#85332c" stroke-width="1"/>
<rect x="25" y="25" width="110" height="80" rx="2" fill="#eee6cd" stroke="#536055" stroke-width="1"/>
<path d="M32 91h96M32 42h96" stroke="#526454" stroke-width=".8"/><path d="M48 57l11 17 8-17m-11 13h7m8-13 9 17 10-17m-9 13h7m9-13 9 17 9-17m-9 13h6" fill="none" stroke="#333e34" stroke-width="2.1"/>
<path d="M32 28h13m-13 3h26m-26 3h19" stroke="#687068" stroke-width=".8"/>
<circle cx="121" cy="91" r="2" fill="#8e3530"/><text x="80" y="101" fill="#637063" font-size="6" font-family="monospace" text-anchor="middle" letter-spacing="1.2">REGISTER / 01</text>
</svg></div></div>
<section class="readout" aria-label="Paper registration">
<p class="heading">Proof offset · points</p>
<label class="axis">Horizontal <output></output><input type="range" min="-6" max="6" step="1" value="0" aria-label="Horizontal registration"></label>
<label class="axis">Vertical <output></output><input type="range" min="-6" max="6" step="1" value="0" aria-label="Vertical registration"></label>
<small>Slide the proof on the bed, or adjust each axis with the arrow keys.</small>
</section></div>`;
const cut=n=>Math.max(-6,Math.min(6,Math.round(n)));
class RegisterChase extends HTMLElement{
 static formAssociated=true;static observedAttributes=['disabled'];#int=this.attachInternals();#r;#inputs;#bed;#drag=null;#v=[0,0];#disabled=false;#observer;
 constructor(){
 super();this.#r=this.attachShadow({mode:'open'});this.#r.append(template.content.cloneNode(true));this.#bed=this.#r.querySelector('.bed');this.#inputs=[...this.#r.querySelectorAll('input')];
 for(const [i,x]of this.#inputs.entries())for(const type of ['input','change'])x.addEventListener(type,e=>{e.stopPropagation();const v=[...this.#v];v[i]=Number(x.value);this.#apply(v);this.#emit(type);});
 this.#bed.addEventListener('pointerdown',e=>this.#start(e));this.#bed.addEventListener('pointermove',e=>this.#move(e));this.#bed.addEventListener('pointerup',e=>this.#finish(e,false));for(const k of ['pointercancel','lostpointercapture'])this.#bed.addEventListener(k,e=>this.#finish(e,true));
 this.#observer=new ResizeObserver(()=>this.#apply(this.#v));
 }
 connectedCallback(){this.#observer.observe(this.#bed);this.#apply(this.#v);}
 disconnectedCallback(){this.#observer.disconnect();}
 get value(){return [...this.#v];}
 set value(v){if(Array.isArray(v)&&v.length===2&&v.every(Number.isFinite))this.#apply(v);}
 formResetCallback(){if(this.#drag)this.#finish({pointerId:this.#drag.id},true);this.value=[0,0];}
 attributeChangedCallback(){this.#syncDisabled();}
 formDisabledCallback(off){this.#disabled=off;this.#syncDisabled();}
 get #off(){return this.#disabled||this.hasAttribute('disabled');}
 #syncDisabled(){if(this.#off&&this.#drag)this.#finish({pointerId:this.#drag.id},true);for(const x of this.#inputs)x.disabled=this.#off;this.#bed.toggleAttribute('data-disabled',this.#off);this.#apply(this.#v);}
 #apply(v){
 this.#v=v.map(cut);const d=this.#bed.clientWidth*.032;
 this.#bed.style.setProperty('--dx',d*this.#v[0]+'px');this.#bed.style.setProperty('--dy',d*this.#v[1]+'px');
 this.#v.forEach((x,i)=>{this.#inputs[i].value=x;this.#inputs[i].parentNode.querySelector('output').value=(x>0?'+':'')+x;});
 this.#int.setFormValue(this.#off?null:this.#v.join(','));
 }
 #start(e){if(this.#off||this.#drag||!e.isPrimary||(e.pointerType==='mouse'&&e.button!==0))return;this.#drag={id:e.pointerId,x:e.clientX,y:e.clientY,base:this.value};this.#bed.setPointerCapture(e.pointerId);this.#bed.toggleAttribute('data-held',true);}
 #move(e){const d=this.#drag;if(!d||e.pointerId!==d.id)return;const scale=this.#bed.clientWidth*.032||10;const v=[cut(d.base[0]+(e.clientX-d.x)/scale),cut(d.base[1]+(e.clientY-d.y)/scale)];if(v.some((x,i)=>x!==this.#v[i])){this.#apply(v);this.#emit('input');}}
 #finish(e,cancel){const d=this.#drag;if(!d||e.pointerId!==d.id)return;this.#drag=null;this.#bed.removeAttribute('data-held');if(this.#bed.hasPointerCapture(d.id))this.#bed.releasePointerCapture(d.id);
 if(this.#v.some((x,i)=>x!==d.base[i])){if(cancel){this.#apply(d.base);this.#emit('input');}else this.#emit('change');}}
 #emit(type){this.dispatchEvent(new CustomEvent(type,{bubbles:true,composed:true,detail:{value:this.value}}));}
}
customElements.define('register-chase',RegisterChase);
})();
