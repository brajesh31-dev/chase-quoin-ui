/* Chase & Quoin: Ink Knife. Original vector artwork, MIT. */
(()=>{
if(customElements.get('ink-knife'))return;
const t=document.createElement('template');t.innerHTML=`
<style>
:host{display:block;max-width:820px;color:#39483a;font:14px system-ui}*{box-sizing:border-box}
.station{padding:clamp(12px,4vw,30px);border:1px solid #a4a18b;border-radius:10px;display:grid;grid-template-columns:1fr .62fr;gap:16px;align-items:center;background:repeating-linear-gradient(2deg,#fff0 0 5px,#8a775020 6px),linear-gradient(135deg,#f1e1bd,#d1be98);box-shadow:0 9px 14px #33231930}
.slab{position:relative;overflow:hidden;border:2px solid #66776e;border-radius:7px;height:138px;background:repeating-linear-gradient(0deg,#fff0 0 4px,#fff3 5px),linear-gradient(151deg,#a9b7a5,#e7e8ce 51%,#869b89);box-shadow:inset 0 3px 7px #3552475c,0 5px 6px #42382540;isolation:isolate}
.ink{position:absolute;left:10%;top:51%;height:30px;width:76%;transform:scaleX(var(--ink,.4)) skewX(-10deg);transform-origin:left;background:repeating-linear-gradient(0deg,#202d28 0 2px,#2d4135 3px 4px);border-radius:57% 34% 42% 28%;opacity:.91;box-shadow:0 2px 4px #192d2390;transition:transform .16s}
.knife{position:absolute;z-index:2;top:35%;left:calc(7% + var(--ink,.4) * 63%);transform:rotate(-26deg);width:34%;height:47px;transition:left .16s}
.blade{position:absolute;inset:6px 32% 7px 0;clip-path:polygon(0 12%,100% 0,100% 100%,0 83%);background:linear-gradient(#6a8175,#f5edce 43%,#748b7f 48%,#b7c6aa 71%,#6d7c66);border:1px solid #697f72}
.grip{position:absolute;inset:10px 1px 8px 56%;border-radius:2px 45% 45% 2px;border:1px solid #60503a;background:repeating-linear-gradient(#c78e63 0 6px,#986543 7px 8px);box-shadow:2px 3px 3px #51473877}
.caption{min-width:0;padding:9px 11px;border:1px solid #aea280;border-radius:4px;background:#f8eed0;color:#534b39}.caption label{display:block;font:700 10px ui-monospace,monospace;letter-spacing:.12em;text-transform:uppercase}.caption output{font:normal 28px Georgia,serif;color:#8a3f31}.caption input{display:block;width:100%;height:39px;margin:0;accent-color:#863b31}.caption input:focus-visible{outline:3px solid #1e536d}.caption small{font-size:10px;display:block}
@media(max-width:480px){.station{grid-template-columns:1fr;gap:10px}.slab{height:107px}.caption{display:grid;grid-template-columns:1fr auto;align-items:center}.caption input,.caption small{grid-column:1/-1}}
@media(prefers-reduced-motion:reduce){.ink,.knife{transition:none}}
</style>
<div class="station"><div class="slab" aria-hidden="true"><b class="ink"></b><div class="knife"><b class="blade"></b><b class="grip"></b></div></div>
<div class="caption"><label for="charge">Ink coverage</label><output></output><input id="charge" type="range" min="0" max="100" value="40" step="5"><small>Spread the simulated ink on the slab.</small></div></div>`;
class InkKnife extends HTMLElement{
 static formAssociated=true;static observedAttributes=['disabled'];#int=this.attachInternals();#r;#x;#off=false;
 constructor(){super();this.#r=this.attachShadow({mode:'open'});this.#r.append(t.content.cloneNode(true));this.#x=this.#r.querySelector('input');for(const type of ['input','change'])this.#x.addEventListener(type,e=>{e.stopPropagation();this.#paint();this.dispatchEvent(new CustomEvent(type,{bubbles:true,composed:true,detail:{value:this.value}}));});}
 connectedCallback(){this.#paint();}
 get value(){return this.#x.valueAsNumber;}
 set value(n){if(typeof n==='number'&&Number.isFinite(n)){this.#x.value=Math.min(100,Math.max(0,Math.round(n/5)*5));this.#paint();}}
 attributeChangedCallback(){this.#state();}
 formDisabledCallback(off){this.#off=off;this.#state();}
 formResetCallback(){this.value=40;}
 #state(){this.#x.disabled=this.#off||this.hasAttribute('disabled');this.#paint();}
 #paint(){this.#r.querySelector('.slab').style.setProperty('--ink',this.value/100);this.#r.querySelector('output').value=this.value+'%';this.#int.setFormValue(this.#x.disabled?null:String(this.value));}
}
customElements.define('ink-knife',InkKnife);
})();
