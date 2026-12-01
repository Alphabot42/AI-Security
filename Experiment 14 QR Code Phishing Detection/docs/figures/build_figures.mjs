// Experiment 14 overview figures. Author: Alphabot42 (Natacha).
// Run with Node.js from any directory. Uses only Node built-in modules.
// Source CSVs are read without changing study evidence or learned models.
import { readFileSync, writeFileSync } from "node:fs";
import { fileURLToPath } from "node:url";
import { dirname, resolve, join } from "node:path";
const here = dirname(fileURLToPath(import.meta.url));
const root = resolve(here, "../..");
function parseCSV(path) {
  // The aggregate source tables contain simple, unquoted fields.
  const lines = readFileSync(path, "utf8").trim().split(/\r?\n/);
  const keys = lines.shift().split(",");
  return lines.map(line => Object.fromEntries(line.split(",").map((v, i) => [keys[i], v])));
}
const rows = parseCSV(join(root, "14c_quishing_transfer_and_bert/evidence/run/final_test_results.csv"));
const names = ["bert_tiny_seed42", "v1_R2_refit", "normalized_character_lr", "resnet18_small_stem_seed242", "V1_R2_frozen_external"];
const models = names.map(name => {
  const row = rows.find(r => r.model === name && ["URL_5pct", "V1_exact_exported"].includes(r.operating_point));
  if (!row) throw new Error("Missing model: " + name);
  const result = Object.fromEntries(Object.entries(row).map(([k, v], i) => [k, i > 2 ? Number(v) : v]));
  if (result.tp + result.fn !== 71686 || result.fp + result.tn !== 42619 ||
      Math.abs(result.recall - result.tp / (result.tp + result.fn)) > 1e-12 ||
      Math.abs(result.URL_fpr - result.fp / (result.fp + result.tn)) > 1e-12)
    throw new Error("Unexpected test counts or rates: " + name);
  return result;
});
const attacks = parseCSV(join(root, "14c_quishing_transfer_and_bert/evidence/run/pixel_attack_summary.csv"))
  .map(row => Object.fromEntries(Object.entries(row).map(([k, v]) => [k, k === "model" ? v : Number(v)])));
if (attacks.length !== 4 || attacks.some(r => r.eligible_sources !== 123 || r.preserved_payloads !== 123 ||
    Math.abs(r.conditional_evasion_rate - r.valid_evasions / 123) > 1e-12))
  throw new Error("Unexpected attack denominator, payload count or rate");

function renderOverview(data){
 const esc=s=>String(s).replaceAll("&","&amp;").replaceAll("<","&lt;").replaceAll(">","&gt;").replaceAll('"',"&quot;");
 const text=(x,y,s,size=20,color="#20334a",extra="")=>`<text x="${x}" y="${y}" font-family="Arial, Helvetica, sans-serif" font-size="${size}" fill="${color}" ${extra}>${esc(s)}</text>`;
 const rect=(x,y,w,h,fill,rx=12,stroke="none")=>`<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="${rx}" fill="${fill}" stroke="${stroke}"/>`;
 const start=(w,h,title,desc)=>`<svg xmlns="http://www.w3.org/2000/svg" width="${w}" height="${h}" viewBox="0 0 ${w} ${h}" role="img" aria-labelledby="title desc"><title id="title">${esc(title)}</title><desc id="desc">${esc(desc)}</desc>${rect(0,0,w,h,"#ffffff",0)}`;
 let journey=start(1240,805,"Experiment 14: the research journey","Three linked studies: 14a detection, attacks and defenses; 14b CIC-Trap4Phish; 14c V1 transfer and BERT. Decoded URLs and QR images are evaluated separately, and valid attacks are checked after storage.");
 journey+=text(42,53,"ONE SECURITY QUESTION. THREE CONNECTED STUDIES.",16,"#52657d",'font-weight="700" letter-spacing="1.5"')+text(42,102,"What should a QR phishing detector learn?",34,"#13283f",'font-weight="700"')+text(42,142,"Compare pixels and decoded URLs, challenge the models, then check what transfers.",21);
 const cards=[
 {x:42,color:"#096a91",tag:"14a  /  NOTEBOOKS 01-04",title:"Build, attack, defend",lines:["Original QR study","CNNs, URL features and fusion","Pixel and representation attacks","Normalization and decoder limits","Frozen export + independent replay"],result:["Outcome","A corrected URL pipeline,","with explicit failure boundaries."]},
 {x:442,color:"#177a66",tag:"14b  /  NOTEBOOK 05",title:"Change the dataset",lines:["CIC-Trap4Phish QR archives","1,005,738 source images audited","Explicit CSV-to-image mapping","Grouped partitions and calibration","URL models vs image models"],result:["Outcome","URL LR outperforms ResNet","on the recorded 14b test."]},
 {x:842,color:"#7351a6",tag:"14c  /  NOTEBOOK 06",title:"Measure transfer + BERT",lines:["Complete V1 exposure inventory","Unchanged V1 model vs R2 refit","BERT-Tiny, URL LR and ResNet","Shared retained test cohort","Payload-checked robustness tests"],result:["Outcome","Transfer causes more false alarms;","BERT adds a modest recall gain."]}];
 for(const c of cards){
 journey+=rect(c.x,182,356,425,"#f7f9fc",16,"#dce4ee")+rect(c.x,182,356,7,c.color,0)+text(c.x+22,222,c.tag,16,c.color,'font-weight="700"')+text(c.x+22,264,c.title,24,"#13283f",'font-weight="700"');
 c.lines.forEach((s,i)=>journey+=text(c.x+22,310+i*34,s,18));
 journey+=rect(c.x+16,486,324,103,"#ffffff",10)+text(c.x+30,513,c.result[0],14,c.color,'font-weight="700"')+text(c.x+30,541,c.result[1],17)+text(c.x+30,566,c.result[2],17);
 }
 journey+=`<path d="M402 392 H432 M424 385 L432 392 L424 399 M802 392 H832 M824 385 L832 392 L824 399" fill="none" stroke="#71839a" stroke-width="2.5"/>`;
 journey+=rect(42,637,1156,115,"#edf3fa",14)+text(66,672,"COMMON METHOD",15,"#45617e",'font-weight="700" letter-spacing="1"')+text(66,707,"Audit inputs  /  isolate groups  /  freeze thresholds  /  verify stored payloads  /  export evidence",21)+text(42,783,"14c is an exploratory continuation. Different study cohorts must not be treated as one benchmark.",17,"#52657d")+"</svg>";
 const labels=["BERT-Tiny (seed 42)","V1 R2 refit on CIC","Normalized character LR","ResNet18 (seed 242)","Original V1 R2 (unchanged)"];
 let comparison=start(1240,765,"14c: detection and false alarms on the same test cohort","Five models evaluated on 114,305 test records. BERT recall 97.99 percent and false-positive rate 5.60 percent. Original V1 at its original threshold has recall 85.28 percent and false-positive rate 32.89 percent. Error bars show 95 percent confidence intervals, drawn below each bar.");
 comparison+=text(42,52,"14c  /  SAME TEST COHORT, DIFFERENT OPERATING POLICIES",16,"#52657d",'font-weight="700" letter-spacing="1"')+text(42,98,"Detection gains and the cost of false alarms",32,"#13283f",'font-weight="700"')+text(42,138,"114,305 records = 71,686 assigned malicious + 42,619 assigned benign",21);
 const panels=[{x:370,w:330,value_x:790,max:100,key:"recall",lo:"recall_low",hi:"recall_high",title:"Recall (%)",ticks:[0,25,50,75,100]},{x:835,w:270,value_x:1195,max:40,key:"URL_fpr",lo:"fpr_low",hi:"fpr_high",title:"False-positive rate (%)",ticks:[0,10,20,30,40]}];
 comparison+=rect(25,198,1190,350,"#f3f8fc",12)+rect(25,550,1190,100,"#f0f1f3",12);
 for(const p of panels){
 comparison+=text(p.x,186,p.title,21,"#20334a",'font-weight="700"');
 for(const tick of p.ticks){let x=p.x+p.w*tick/p.max;comparison+=`<line x1="${x}" y1="210" x2="${x}" y2="630" stroke="#dce4ed"/>`+text(x,660,String(tick),16,"#52657d",'text-anchor="middle"');}
 data.models.forEach((r,i)=>{
 const y=236+i*86+(i===4?12:0),val=r[p.key]*100,lo=r[p.lo]*100,hi=r[p.hi]*100;
 const color=i===4?"#77828f":p.key==="recall"?"#096a91":"#c26b24";
 comparison+=rect(p.x,y,p.w*val/p.max,26,color,4);
 const xl=p.x+p.w*lo/p.max,xh=p.x+p.w*hi/p.max;
 comparison+=`<path d="M${xl} ${y+42} H${xh} M${xl} ${y+37} V${y+47} M${xh} ${y+37} V${y+47}" fill="none" stroke="#10273d" stroke-width="1.5"/>`;
 comparison+=text(p.value_x,y+20,val.toFixed(2),18,"#13283f",'font-weight="700" text-anchor="end"');
 });
 }
 data.models.forEach((r,i)=>{const y=236+i*86+(i===4?12:0);comparison+=text(42,y+19,labels[i],19,"#13283f",'font-weight="700"')+text(42,y+43,i===4?"Original exported threshold":"Calibrated for a 5% URL FPR target",14,"#52657d");});
 comparison+=text(42,704,"Thin lines below bars: 95% confidence intervals (fixed-model group bootstrap).",17,"#52657d")+text(42,735,"The 5% calibration target is not an exact test FPR. Original V1 uses its original threshold.",17,"#52657d")+"</svg>";
 let attack=start(1240,660,"14c: valid image-model evasions with the original QR payload preserved","PGD evades the ResNet model on 58 of 123 eligible sources at epsilon .025, 116 at .05, and all 123 at .1 and .2. All 123 attack outputs retain the original decoded payload at each budget. Eligibility excludes 6 adapter payload failures and 71 initial misses from 200 examined selection sources.");
 attack+=text(42,52,"14c  /  STORED-IMAGE PGD ON THE RESNET FINALIST",16,"#52657d",'font-weight="700" letter-spacing="1"')+text(42,98,"A readable QR can still evade the image classifier",31,"#13283f",'font-weight="700"')+text(42,139,"Conditional evasion rate on 123 initially detected, payload-valid resized sources",21);
 const x=230,w=790;
 for(const tick of [0,25,50,75,100]){const xx=x+w*tick/100;attack+=`<line x1="${xx}" y1="190" x2="${xx}" y2="477" stroke="#dce4ed"/>`+text(xx,505,String(tick)+"%",17,"#52657d",'text-anchor="middle"');}
 data.attacks.forEach((r,i)=>{let y=207+i*70;attack+=text(42,y+23,"epsilon "+r.epsilon,20,"#13283f",'font-weight="700"')+rect(x,y,w,31,"#e8eef5",5)+rect(x,y,w*r.conditional_evasion_rate,31,"#7351a6",5)+text(x+w*r.conditional_evasion_rate+12,y+23,(100*r.conditional_evasion_rate).toFixed(2)+"%",19,"#13283f",'font-weight="700"')+text(x,y+53,`${r.valid_evasions}/${r.eligible_sources} valid evasions | ${r.preserved_payloads}/${r.eligible_sources} original payloads preserved`,16,"#52657d");});
 attack+=rect(42,536,1156,80,"#edf3fa",12)+text(62,567,"200 examined sources - 6 adapter payload failures - 71 initial misses = 123 eligible sources",19)+text(62,596,"Selection-set attack evaluation. Digital resized inputs; these rates do not describe camera robustness.",17,"#52657d")+"</svg>";
 return {"research_journey.svg":journey,"14c_detection_comparison_v3.svg":comparison,"14c_payload_preserving_pgd.svg":attack};
}

for (const [filename, svg] of Object.entries(renderOverview({models, attacks}))) {
  writeFileSync(join(here, filename), svg + "\n", "utf8");
  console.log("Generated " + filename);
}
