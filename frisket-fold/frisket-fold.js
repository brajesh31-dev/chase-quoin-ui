/* Chase & Quoin: Frisket Fold. Original CSS/SVG, MIT. */
(()=>{
if(customElements.get('frisket-fold'))return;
const t=document.createElement('template');t.innerHTML=`
<style>
:host{display:block;max-width:820px;color:#405346;font:14px system-ui}*{box-sizing:border-box}.base{padding:clamp(12px,4vw,28px);border:1px solid #8c9786;border-radius:11px;background:repeating-linear-gradient(1deg,#0000 0 4px,#536c5816 5px),linear-gradient(150deg,#e6ead8,#c0ceb8);box-shadow:0 9px 15px #24372b2a}
details{position:relative}.hinge{position:relative;display:flex;align-items:center;justify-content:space-between;gap:10px;min-height:50px;list-style:none;cursor:pointer;border:1px solid #616e62;border-radius:5px;background:linear-gradient(#91a08b,#64796a);color:#fff6d9;box-shadow:0 4px 4px #334a3869;padding:7px 10px 7px 13px}
.hinge::-webkit-details-marker{display:none}.hinge:focus-visible{outline:3px solid #214f6d;outline-offset:3px}.hinge .label{font:650 10px ui-monospace,monospace;letter-spacing:.12em;text-transform:uppercase}.latch{display:grid;place-items:center;width:53px;height:29px;border:1px solid #714534;border-radius:2px;background:linear-gradient(#b76645,#8d4030);box-shadow:2px 3px 1px #354337;transition:transform .18s;color:#fff2d9;font:700 9px ui-monospace,monospace}
details[open] .latch{transform:translateY(-3px) rotate(4deg)}.blank,.revealed{color:#554e39}.blank{margin:9px 0 0;padding:10px;border:1px dashed #95a899;font-size:11px}details[open] + .blank{display:none}
.revealed{padding:10px 13px;border:1px solid #b1ab91;background:linear-gradient(90deg,#afa67e4a,transparent 10%,transparent 90%,#afa67e4a),#f6ebce;box-shadow:inset 0 3px 5px #8f816336;transform-origin:50% 0;animation:lift .24s ease-out both}
.revealed svg{display:block;width:100%;max-height:128px}.revealed p{margin:7px 0 1px;font:650 10px ui-monospace,monospace;letter-spacing:.08em}
@keyframes lift{from{transform:rotateX(-40deg) translateY(-6px);opacity:.4}to{transform:none;opacity:1}}
@media(prefers-reduced-motion:reduce){.latch{transition:none}.revealed{animation:none}}
</style>
<div class="base"><details><summary class="hinge"><span class="label">Frisket frame · lift to inspect</span><span class="latch" aria-hidden="true">LIFT</span></summary>
<div class="revealed"><svg viewBox="0 0 390 107" aria-hidden="true"><rect x="8" y="7" width="374" height="92" fill="#e6dec6" stroke="#647969" stroke-width="3"/><rect x="24" y="21" width="342" height="64" fill="#f4eacb" stroke="#9a9c7c"/><path d="M52 66q25-43 58 1m-8-30 18 29m21-24 5 24m28-29v31m18-2 13-27 14 27m-29-6h24m33-19 14 27 15-27m20 3 9 23m15-27v23" fill="none" stroke="#4b6652" stroke-width="3.5" stroke-linecap="round"/><path d="M24 24h11m-9-3v12m335-12v12m-8-9h12" fill="none" stroke="#963f32"/></svg><p>TYPE WINDOW · STOCK CLEAR</p></div></details><p class="blank">The frame covers the proof while it is closed.</p></div>`;
class FrisketFold extends HTMLElement{
 #d;
 constructor(){super();const r=this.attachShadow({mode:'open'});r.append(t.content.cloneNode(true));this.#d=r.querySelector('details');this.#d.addEventListener('toggle',()=>{r.querySelector('.latch').textContent=this.open?'LOWER':'LIFT';this.dispatchEvent(new CustomEvent('change',{bubbles:true,composed:true,detail:{open:this.open}}));});}
 get open(){return this.#d.open;}
 set open(x){this.#d.open=Boolean(x);}
}
customElements.define('frisket-fold',FrisketFold);
})();
