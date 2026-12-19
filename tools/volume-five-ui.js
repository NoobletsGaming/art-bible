const el = id => document.getElementById(id)
const {scenes,records,roles,secret,excerpts,manifest,notes} = JSON.parse(el('data').textContent)
function options(id, entries) {
  el(id).replaceChildren(...entries.map(([value,label])=>new Option(label,value)))
}
options('scene',scenes.map(s=>[s.id,s.id+' · '+s.title]))
options('role',roles.map((r,i)=>[i,r.split('\n')[0].slice(3)]))
function choose() {
  options('asset',manifest[el('scene').value].map(id=>[id,id+' · '+records[id].name]))
  update()
}
function update() {
  const id=el('scene').value, i=scenes.findIndex(s=>s.id===id)
  const s=scenes[i], a=records[el('asset').value], [known,control,plan]=notes[id]
  const n=id==='card'?'15':id
  const author=el('role').value==='0'||el('author').checked
  el('notice').textContent=author?'Internal only · includes the full homecoming reveal.':'Reveal excluded. For timing, ending, recovery or map continuity include the author record before internal review.'
  const instruction={
    reusable:'Reuse after confirming fit. No commission.',
    missing:'Recheck the live library. If absent, propose one shared production task after readiness.',
    revise:'Preserve the original. Name the smallest revision and affected consumers.',
    review:'Inspect the candidate before proposing a production task.'
  }[a.status]
  el('packet').value=[
    'DRAFT · Read-only planning · '+(author?'INTERNAL SPOILERS':'Limited context'),
    'Issue / base revisions / recipient / return location: '+(el('context').value.trim()||'[complete before dispatch]'),
    'Question: '+(el('question').value.trim()||'[one decision required]'),
    roles[el('role').value],
    'Scene '+id+' · '+s.title,
    'Incoming: '+(scenes[i-1]?.beat||'Already in transit.'),
    'Beat: '+s.beat,
    'Player knows: '+known,
    'Input: '+control,
    'Check: '+s.check,
    'Outgoing: '+(scenes[i+1]?.beat||'End of review build.'),
    'Read in art-bible: act-1/volume-1/'+n+'.md, act-1/volume-2/'+n+'.md, act-1/volume-3/'+plan+'.md, act-1/volume-4/continuity.md, act-1/volume-4/manifests.json and reconciliation.json. Attach the relevant excerpts and approved images if checkout access is absent.',
    'Scene plate (staging only): '+s.image,
    a.id+' · '+a.name+' · '+a.owner+' · consumers '+a.scenes,
    'Production '+a.status+' · concept '+a.concept+' · isolation '+a.isolation,
    instruction+' No asset generation, repository changes or publication in this review.',
    'States: '+a.variants,'Spec: '+a.spec,'Acceptance: '+a.check,'Evidence: '+a.evidence,
    'Sources (art = art-bible, source = source-art, game = strawberry-hollow):\n'+a.source.split('|').join('\n'),
    'Keep performances wordless. Preserve the approved audit over older artwork. At small scale Chibi is 5 cm and Pip 4 cm. State which inputs you could inspect. Separate observations, proposals and owner decisions.',
    el('excerpt').checked?excerpts[id]:'',
    author?secret:''
  ].join('\n\n').trim()
  el('feedback').textContent=''
}
el('scene').onchange=choose
for(const name of ['asset','role','excerpt','author','context','question'])el(name).oninput=update
el('copy').onclick=async()=>{
  try{await navigator.clipboard.writeText(el('packet').value);el('feedback').textContent='Copied locally.'}
  catch{el('packet').select();el('feedback').textContent='Text selected. Copy with your device controls.'}
}
choose()
