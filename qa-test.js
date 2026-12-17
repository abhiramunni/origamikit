const fs=require('fs');
const {JSDOM,VirtualConsole}=require('/home/hatch/workspace/goals/ship-one-helpful-web-app-every-day/hidden_files/qa-modules/node_modules/jsdom');
const html=fs.readFileSync(__dirname+'/index.html','utf8');
const errors=[];const vc=new VirtualConsole();
vc.on('jsdomError',e=>{const m=e.detail&&e.detail.stack?e.detail.stack.split('\n')[0]:e.message;if(/Could not load|getContext|Not implemented|scrollIntoView/.test(m))return;errors.push(m)});
vc.on('error',e=>errors.push(e&&e.message));
let pass=0,fail=0;const fails=[];
function ok(c,n){if(c)pass++;else{fail++;fails.push(n)}}
const dom=new JSDOM(html,{url:'https://abhiramunni.github.io/origamikit/',runScripts:'dangerously',pretendToBeVisual:true,virtualConsole:vc});
const w=dom.window,d=w.document,$=s=>d.querySelector(s),$$=s=>Array.from(d.querySelectorAll(s));
const click=el=>el.dispatchEvent(new w.MouseEvent('click',{bubbles:true}));
const txt=s=>$(s).textContent;
const set=(s,v)=>{$(s).value=v;$(s).dispatchEvent(new w.Event('input',{bubbles:true}));$(s).dispatchEvent(new w.Event('change',{bubbles:true}))};
setTimeout(()=>{click($('#intro'));},100);
setTimeout(()=>{
 try{
  ok(txt('#introTitle')==='OrigamiKit','intro title');
  ok($('#intro').classList.contains('hide'),'intro tap-to-skip');
  ok($('.heroImg').getAttribute('src')==='origamikit-hero.webp','hero image');
  ok($('.flatImg').getAttribute('src')==='origamikit-flatlay.webp','flatlay image');
  ok(txt('#statFolded')==='0 / 12','folded starts zero');
  ok(txt('#statCranes')==='0','cranes start zero');
  // finder defaults: me + 8min -> frog (6) vs kabuto/fox/box (8): closest is 8-min models; who=me pool includes kabuto,box,fox,frog,butterfly? butterfly who decor/gift/kid no. mins<=10. closest to 8 -> kabuto first in MODELS order among |diff|0? sort stable: kabuto before box/fox. Check name is one of them and Go opens it.
  ok(['Samurai Helmet','Masu Box','Paper Fox','Jumping Frog'].includes(txt('#findName')),'finder default sensible: '+txt('#findName'));
  click($('[data-who="kid"]'));click($('[data-time="3"]'));
  ok(['Dart Plane','Drinking Cup'].includes(txt('#findName')),'finder kid+3min: '+txt('#findName'));
  click($('[data-who="gift"]'));click($('[data-time="20"]'));
  ok(txt('#findName').length>2,'finder gift+20: '+txt('#findName'));
  click($('#findGo'));
  ok($('#modelSel').value.length>0,'findGo opens model');
  // studio crane
  w.OrigamiKit.openModel('crane',false);
  ok(txt('#metaDiff')==='Hard','crane diff');
  ok(txt('#metaPaper')==='15 cm','crane paper');
  ok(txt('#metaSteps')==='7','crane steps');
  ok(txt('#stepCount').indexOf('Step 1 of 7')===0,'step count 1');
  ok($$('#stepDots i').length===7,'7 dots');
  ok($('#creaseSvg').innerHTML.indexOf('Valley fold')>=0,'crease label valley');
  click($('#stepNext'));ok(txt('#stepCount').indexOf('Step 2')===0,'next step');
  click($('#stepNext'));ok($('#creaseSvg').innerHTML.indexOf('Mountain fold')>=0,'crease label mountain step3');
  click($('#stepPrev'));ok(txt('#stepCount').indexOf('Step 2')===0,'prev step');
  for(let i=0;i<6;i++)click($('#stepNext')); // step2 ->3,4,5,6,7,wrap1
  ok(txt('#stepCount').indexOf('Step 1 of 7')===0,'next wraps to 1 after last');
  click($('#stepDone'));
  ok(txt('#statFolded')==='1 / 12','folded logged');
  ok(txt('#statFolds')==='1','folds logged');
  ok($('#logList').children.length===1,'log list 1');
  ok(txt('#foldedMsg').indexOf('logged')>0,'folded msg');
  // timer
  ok(txt('#timerFace')==='0:00','timer zero');
  click($('#timerBtn'));ok(txt('#timerBtn')==='Pause','timer starts');
  click($('#timerBtn'));click($('#timerReset'));ok(txt('#timerFace')==='0:00','timer reset');
  // grid + filters
  ok($$('#modelGrid .model').length===12,'12 model cards');
  click($('[data-filter="easy"]'));ok($$('#modelGrid .model').length===4,'4 easy');
  click($('[data-filter="hard"]'));ok($$('#modelGrid .model').length===2,'2 hard');
  click($('[data-filter="todo"]'));ok($$('#modelGrid .model').length===11,'11 todo after crane');
  click($('[data-filter="all"]'));
  const favBtn=$('[data-fav="heart"]');click(favBtn);
  click($('[data-filter="fav"]'));ok($$('#modelGrid .model').length===1,'1 starred');
  click($('[data-filter="all"]'));
  click($('[data-open="frog"]'));ok($('#modelSel').value==='frog','open frog from card');
  ok(txt('#metaSteps')==='6','frog steps');
  // lab hand-checks: crane 15cm -> 13.5; target 27 -> need 30, standard 30; 20 sheets pack100 price199 -> cost round(20/100*199)=40, spare 80
  set('#labModel','crane');set('#labPaper','15');set('#labTarget','13.5');set('#labCount','20');set('#labPack','100');set('#labPrice','199');
  ok(txt('#labFinished')==='13.5 cm','lab crane finished '+txt('#labFinished'));
  ok(txt('#labNeed')==='15.0 cm','lab need 15 '+txt('#labNeed'));
  ok(txt('#labStandard')==='15 cm','lab standard 15');
  ok(txt('#labCost')==='₹40','lab cost 40 '+txt('#labCost'));
  ok(txt('#labSpare')==='80','lab spare 80');
  set('#labTarget','27');
  ok(txt('#labNeed')==='30.0 cm','lab need 30 '+txt('#labNeed'));
  ok(txt('#labStandard')==='30 cm','lab standard 30');
  set('#labModel','box');set('#labPaper','20');
  ok(txt('#labFinished')==='7.0 cm','lab box 20cm->7 '+txt('#labFinished'));
  set('#labCount','150');
  ok(txt('#labPacks').indexOf('2 packs')===0,'lab packs 2 '+txt('#labPacks'));
  ok(txt('#labSpare')==='50','lab spare 50');
  // creases + guides
  ok($$('#creaseGrid .crease').length===6,'6 creases');
  ok($$('#guideGrid details').length===6,'6 guides');
  // senbazuru
  click($('[data-crane="10"]'));click($('[data-crane="1"]'));
  ok(txt('#craneNum')==='11','cranes 11');
  ok(txt('#cranePct').indexOf('1.1%')===0,'crane pct '+txt('#cranePct'));
  set('#craneRate','5');
  ok(txt('#craneEta').indexOf('989 cranes to go')===0,'crane eta left '+txt('#craneEta'));
  ok(txt('#craneEta').indexOf('198 days')>0,'crane eta days ceil(989/5)=198');
  click($('[data-crane="-1"]'));ok(txt('#craneNum')==='10','crane undo');
  // quiz: answer all correctly using known answers [0,2,1,1,1,1,0,1]
  const answers=[0,2,1,1,1,1,0,1];
  for(let q=0;q<8;q++){
    const opts=$$('#quizOpts button');ok(opts.length===3,'quiz opts q'+q);
    click(opts[answers[q]]);
    ok(txt('#quizWhy').indexOf('Correct')===0,'quiz correct q'+q);
    click($('#quizNext'));
  }
  ok(txt('#quizQ').indexOf('8 of 8')>0,'quiz final score');
  ok(txt('#statBest')==='8 / 8','quiz best saved');
  click($('#quizRestart'));ok(txt('#quizScore').indexOf('Score 0')===0,'quiz restart');
  // coach may or may not show (done>0 suppresses); just ensure buttons don't throw
  click($('#coachNext'));click($('#coachSkip'));ok(true,'coach buttons safe');
  // erase two-tap
  click($('#eraseBtn'));ok(txt('#eraseBtn').indexOf('Tap again')===0,'erase armed');
  click($('#eraseBtn'));
  ok(txt('#statFolded')==='0 / 12','erase folded');
  ok(txt('#craneNum')==='0','erase cranes');
  ok(w.OrigamiKit.state.log.length===0,'erase state reference fresh');
  ok(errors.length===0,'zero uncaught errors: '+errors.join(' | '));
 }catch(e){fail++;fails.push('EXCEPTION '+e.stack)}
 console.log('PASS '+pass+' FAIL '+fail);
 fails.forEach(f=>console.log('  FAIL: '+f));
 process.exit(fail?1:0);
},700);
