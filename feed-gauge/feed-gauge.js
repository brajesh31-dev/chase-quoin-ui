/* Chase & Quoin: Feed Gauge. Original CSS illustration, MIT. */
(()=>{
if(customElements.get('feed-gauge'))return;
const t=document.createElement('template');t.innerHTML=`
<style>
:host{display:block;max-width:820px;color:#3b4d41;font:14px system-ui}*{box-sizing:border-box}
.table{border:1px solid #8b937f;border-radius:12px;padding:clamp(12px,4vw,30px);background:repeating-linear-gradient(2deg,#0000 0 4px,#7d805a25 5px),linear-gradient(#e4e2c8,#c8ccad);box-shadow:0 10px 16px #3238272b;display:grid;grid-template-columns:1.5fr 1fr;gap:18px;align-items:center}
.feed{height:142px;position:relative;background:linear-gradient(151deg,#8b9b82,#626f60 53%,#748975);border:7px solid #505f51;border-radius:7px;overflow:hidden;box-shadow:inset 0 6px 11px #313c327c}
.stack{position:absolute;left:13%;top:11%;width:55%;height:75%;background:repeating-linear-gradient(#fff0 0 11px,#9b9e753a 12px),#eee4be;border:1px solid #b2ae86;box-shadow:3px 4px 0 #c6bb90,5px 6px 0 #cfc39b,7px 8px 0 #aaa27c;transform:translateX(calc(var(--pos,0) * 22%));transition:transform .21s}
.rail{position:absolute;left:8%;right:7%;bottom:14px;height:13px;background:repeating-linear-gradient(90deg,#dce1c9 0 1px,transparent 1px 12.5%),#465548;border:1px solid #81917b}
.gate{position:absolute;left:calc(63% + var(--pos,0)*19%);top:12%;bottom:12%;width:12px;border-radius:3px;background:linear-gradient(90deg,#613f2d,#b7734e,#8f4637);border:1px solid #6b4731;box-shadow:3px 5px 4px #27352980;transition:left .21s}
.panel{text-align:center;background:#f8eed0;border:1px solid #a9a387;padding:8px;border-radius:5px}.panel p{margin:0 0 6px;font:700 10px ui-monospace,monospace;text-transform:uppercase;letter-spacing:.11em}.step{display:grid;grid-template-columns:44px minmax(0,1fr) 44px;gap:4px;align-items:center}
button{appearance:none;border:1px solid #6f826f;border-radius:4px;min-height:44px;color:#f8f0d9;background:linear-gradient(#6a846e,#476353);font:700 18px system-ui;cursor:pointer}button:active{transform:translateY(2px)}button:disabled{opacity:.48;cursor:default}button:focus-visible,input:focus-visible{outline:3px solid #1f5372;outline-offset:2px}
input{width:100%;min-width:0;text-align:center;border:1px solid #a7a18b;border-radius:4px;background:#faf5e4;color:#3d513f;font:600 19px ui-monospace,monospace;height:42px;appearance:textfield}
input::-webkit-inner-spin-button,input::-webkit-outer-spin-button{appearance:none;margin:0}
small{color:#554c3c;display:block;font-size:10px;margin-top:7px}
@media(max-width:480px){.table{grid-template-columns:1fr;gap:10px}.feed{height:108px}}@media(prefers-reduced-motion:reduce){.stack,.gate{transition:none}}
</style>
<div class="table"><div class="feed" aria-hidden="true"><b class="stack"></b><b class="rail"></b><b class="gate"></b></div>
<div class="panel"><p>Feeder stop</p><div class="step"><button type="button" aria-label="Decrease feed gap">−</button><input aria-label="Feed gap in points" type="number" min="0" max="8" step="1" value="3"><button type="button" aria-label="Increase feed gap">+</button></div><small>Feed gap in points · 0 to 8</small></div></div>`;
const clamp=v=>Math.min(8,Math.max(0,Math.round(v)));
class FeedGauge extends HTMLElement{
 static formAssociated=true;static observedAttributes=['disabled'];#int=this.attachInternals();#r;#x;#buttons;#v=3;#off=false;
 constructor(){super();this.#r=this.attachShadow({mode:'open'});this.#r.append(t.content.cloneNode(true));this.#x=this.#r.querySelector('input');this.#buttons=[...this.#r.querySelectorAll('button')];
 this.#buttons.forEach((b,i)=>b.addEventListener('click',()=>{const old=this.#v;this.value=old+(i?1:-1);if(old!==this.#v){this.#emit('input');this.#emit('change');}}));
 this.#x.addEventListener('input',e=>{e.stopPropagation();if(Number.isFinite(this.#x.valueAsNumber)){this.#v=clamp(this.#x.valueAsNumber);this.#paint(false);this.#emit('input');}});
 this.#x.addEventListener('change',e=>{e.stopPropagation();this.#paint(true);this.#emit('change');});this.#x.addEventListener('blur',()=>this.#paint(true));}
 connectedCallback(){this.#paint(true);}
 get value(){return this.#v;}set value(x){if(typeof x==='number'&&Number.isFinite(x)){this.#v=clamp(x);this.#paint(true);}}
 get #disabled(){return this.#off||this.hasAttribute('disabled');}
 attributeChangedCallback(){this.#paint(true);}
 formDisabledCallback(off){this.#off=off;this.#paint(true);}
 formResetCallback(){this.value=3;}
 #paint(full){if(full)this.#x.value=this.#v;this.#x.disabled=this.#disabled;this.#buttons[0].disabled=this.#disabled||this.#v<=0;this.#buttons[1].disabled=this.#disabled||this.#v>=8;this.#r.querySelector('.feed').style.setProperty('--pos',this.#v/8);this.#int.setFormValue(this.#disabled?null:String(this.#v));}
 #emit(type){this.dispatchEvent(new CustomEvent(type,{bubbles:true,composed:true,detail:{value:this.#v}}));}
}
customElements.define('feed-gauge',FeedGauge);
})();
