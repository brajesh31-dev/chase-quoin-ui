import fs from 'node:fs';
const specs=[
 ['register-chase','Register Chase','Move and align a paper proof on two independent axes.'],
 ['ink-knife','Ink Knife','Spread a measured charge across the ink slab.'],
 ['feed-gauge','Feed Gauge','Change the feeder stop one point at a time.'],
 ['frisket-fold','Frisket Fold','Lift a hinged press frame to inspect the type window.'],
 ['proof-flip','Proof Flip','Flip the cover to compare offset and aligned impressions.']
];
const check=process.argv.includes('--check');
function out(p,x){const s=JSON.stringify(x,null,2)+'\n';if(check){if(fs.readFileSync(p,'utf8')!==s)throw Error('Stale registry: '+p);}else fs.writeFileSync(p,s);}
const items=specs.map(([name,title,description])=>{
 const path=name+'/'+name+'.js',item={name,type:'registry:file',title,description,author:'Brajesh Kumar',files:[{path,type:'registry:file',target:'~/public/chase/'+name+'.js'}]};
 out('r/'+name+'.json',{$schema:'https://ui.shadcn.com/schema/registry-item.json',...item,files:[{...item.files[0],content:fs.readFileSync(path,'utf8')}]});return item;
});
out('registry.json',{$schema:'https://ui.shadcn.com/schema/registry.json',name:'chase-quoin-ui',homepage:'https://brajesh31-dev.github.io/chase-quoin-ui/',items});
