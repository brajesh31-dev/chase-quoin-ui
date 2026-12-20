/* Chase & Quoin: Proof Flip. Original SVG/CSS, MIT. */
(()=>{
if(customElements.get('proof-flip'))return;
const mark='<path d="M33 44l19 30 13-30m8 0 15 30 17-30m12 0 14 30 17-30" fill="none" stroke-width="4.5" stroke-linejoin="round"/><path d="M24 86h134M24 26h134" stroke-width="1"/>';
const t=document.createElement('template');t.innerHTML=`
<style>
:host{display:block;max-width:820px;color:#425246;font:14px system-ui}*{box-sizing:border-box}
.layout{display:grid;grid-template-columns:1fr .65fr;min-height:210px;gap:15px;align-items:center;padding:clamp(12px,4vw,26px);border:1px solid #888f7c;border-radius:12px;background:repeating-linear-gradient(0deg,#0000 0 6px,#b29f5914 7px 8px),linear-gradient(140deg,#d4d9bc,#a4ad91);box-shadow:0 9px 13px #2f3c292d}
.press{padding:7px;border:1px solid #536051;background:linear-gradient(155deg,#454f40,#768570);border-radius:6px;box-shadow:0 5px 8px #33413277;perspective:630px}
button{display:grid;place-items:center;position:relative;isolation:isolate;width:100%;min-height:140px;border:1px solid #aa9c82;border-radius:4px;background:#eee7c9;overflow:hidden;cursor:pointer;padding:0;color:#425944;transform-style:preserve-3d}
button:focus-visible{outline:3px solid #246082;outline-offset:3px}button:disabled{opacity:.6;cursor:default}
.face{display:grid;place-items:center;width:100%;position:absolute;inset:0;backface-visibility:hidden;transition:transform .36s cubic-bezier(.2,.7,.23,1.04);background:repeating-linear-gradient(#0000 0 6px,#97835316 7px),#f3e9cc}
.face.front{transform:rotateX(0deg)}.face.back{transform:rotateX(-180deg);background-color:#f9efcf}
button[aria-pressed=true] .face.front{transform:rotateX(180deg)}button[aria-pressed=true] .face.back{transform:rotateX(0deg)}
svg{width:min(88%,255px);height:auto}.cheek{position:absolute;z-index:2;left:auto;right:6px;bottom:5px;padding:4px;border:1px solid #a57762;background:#8b4335;color:#fff4d4;pointer-events:none;font:650 9px ui-monospace,monospace}
.note{padding:9px 11px;border:1px solid #9f9a7b;background:#f4ebcd;border-radius:4px;box-shadow:0 4px 6px #3a402c45}.note p{margin:0;font:650 10px ui-monospace,monospace;letter-spacing:.12em;text-transform:uppercase}.note output{display:block;margin:3px 0;font:normal clamp(17px,4vw,26px) Georgia,serif;color:#873a30}.note small{color:#585d45;font-size:10px}
@media(max-width:480px){.layout{grid-template-columns:1fr;gap:9px}.note{display:grid;grid-template-columns:1fr 1fr;gap:3px}.note small{grid-column:1/-1}}
@media(prefers-reduced-motion:reduce){.face{transition:none}.face.front,.face.back{transform:none!important;visibility:hidden}button[aria-pressed=false] .front,button[aria-pressed=true] .back{visibility:visible}}
</style>
<div class="layout"><div class="press"><button aria-label="Show aligned proof" type="button" aria-pressed="false">
<span class="face front" aria-hidden="true"><svg viewBox="0 0 182 107"><g stroke="#a44f38" transform="translate(4 -4)">${mark}</g><g stroke="#253d2e">${mark}</g></svg></span>
<span class="face back" aria-hidden="true"><svg viewBox="0 0 182 107"><g stroke="#375746">${mark}</g><circle cx="161" cy="85" r="3" fill="#a44f38"/></svg></span><span class="cheek" aria-hidden="true">FLIP</span></button></div>
<div class="note" aria-hidden="true"><p>Contact proof</p><output></output><small>Flip the card to compare the two impressions.</small></div></div>`;
class ProofFlip extends HTMLElement{
 static formAssociated=true;static observedAttributes=['disabled'];#int=this.attachInternals();#r;#btn;#checked=false;#off=false;
 constructor(){super();this.#r=this.attachShadow({mode:'open'});this.#r.append(t.content.cloneNode(true));this.#btn=this.#r.querySelector('button');this.#btn.addEventListener('click',()=>{this.checked=!this.checked;this.dispatchEvent(new CustomEvent('change',{bubbles:true,composed:true,detail:{checked:this.checked,value:this.value}}));});}
 connectedCallback(){this.#paint();}
 get checked(){return this.#checked;}set checked(v){this.#checked=Boolean(v);this.#paint();}
 get value(){return this.#checked?'aligned':'offset';}
 attributeChangedCallback(){this.#paint();}
 formDisabledCallback(off){this.#off=off;this.#paint();}
 formResetCallback(){this.checked=false;}
 #paint(){this.#btn.disabled=this.#off||this.hasAttribute('disabled');this.#btn.setAttribute('aria-pressed',String(this.#checked));this.#r.querySelector('output').value=this.#checked?'Aligned':'Offset';this.#int.setFormValue(this.#btn.disabled?null:this.value);}
}
customElements.define('proof-flip',ProofFlip);
})();
