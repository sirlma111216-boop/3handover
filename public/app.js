'use strict';
const $=s=>document.querySelector(s);
const paths={
book:'M12 6Q7 3 2 5v14q5-2 10 1 5-3 10-1V5q-5-2-10 1v14',
calendar:'M4 5h16q1 0 1 2v13H3V7q0-2 1-2M7 3v4m10-4v4M3 10h18M7 14h2m3 0h1m3 0h1M7 17h2m3 0h1',
hat:'m2 9 10-5 10 5-10 5zM6 11v6q6 5 12 0v-6m4-2v8',
bus:'M5 18h14q1 0 1-2V6q0-3-8-3T4 6v10q0 2 1 2ZM4 7h16M4 13h16M7 15.5h1m8 0h1M6 19v2m12-2v2',
layers:'m2 7 10-5 10 5-10 5zM2 12l10 5 10-5M2 17l10 5 10-5',
camera:'M3 7h4l2-3h6l2 3h4v13H3zM16 13a4 4 0 1 1-8 0 4 4 0 0 1 8 0',
wallet:'M20 8V5H5a2 2 0 0 0 0 4h16v11H5q-2 0-2-2V7m18 6h-6v4h6',
pin:'M20 10c0 5-8 12-8 12S4 15 4 10a8 8 0 1 1 16 0M15 10a3 3 0 1 1-6 0 3 3 0 0 1 6 0',
box:'M3 6h7l2 2h9v12H3z',
save:'M6 3h12v18l-6-4-6 4z',search:'M17 10a7 7 0 1 1-14 0 7 7 0 1 1 14 0m-2 5 6 6',
print:'M6 8V3h12v5M6 17H3V8h18v9h-3M6 14h12v7H6zM17 11h1',
help:'M22 12a10 10 0 1 1-20 0 10 10 0 0 1 20 0M9 9q0-3 3-3t3 3q0 2-3 3v2m0 3v.3',
down:'m6 9 6 6 6-6',check:'m5 12 4 4L19 6',copy:'M9 9h11v12H9zM5 16H3V3h11v2',
menu:'M3 6h18M3 12h18M3 18h18',info:'M22 12a10 10 0 1 1-20 0 10 10 0 0 1 20 0M12 11v6M12 7v.2',list:'M9 6h12M9 12h12M9 18h12M3 6h1M3 12h1M3 18h1',
file:'M5 3h9l5 5v13H5zM14 3v6h5M9 13h6m-6 4h6',close:'M5 5l14 14M19 5 5 19'};
const icon=k=>'<svg width="19" height="19" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="'+paths[k]+'"/></svg>';
const labels=['월별 일정','고등학교 입학','소규모테마교육여행','학교급 전환기','졸업앨범','예산 관리','독서인증제','현장체험학습','기타 업무','북마크','공문 찾기'];
const icons=['calendar','hat','bus','layers','camera','wallet','book','pin','box','save','file'];
const brief=['','기본계획부터 학교추천위원회, 나이스 성적 확정과 배정까지','전년도 동의 조사부터 답사, 계약, 안전지도와 정산까지','교과별 프로젝트와 진로 활동을 학년말 시간표에 연결합니다.','촬영부터 교정, 구입 희망 조사와 납품까지','예산 화면에 표시된 사업과 비목을 실제 품의 사례와 대조하세요.','필독서 다섯 권의 윤독부터 진로독서의 날까지','학급테마체험, 롯데월드, 대학로 연극 관람','학년회의, 장학금, 사정회와 졸업식 준비','이 브라우저에서 북마크한 업무를 모았습니다.','공문 번호나 제목으로 교내 원본을 찾으세요.'];
const budgets=[
['3학년부운영','교육운영비','학년 운영 간식비','250,000','학년 행사 간식'],
['3학년부운영','교육운영비','학년 운영 물품구입비','250,000','학년 행사 물품'],
['3학년부운영','교육운영비','학급임원 간식비 / 물품구입비','각 0','편성 변경 확인'],
['행정실운영','여비','3학년 졸업여행 답사비','415,000','답사 출장 협의'],
['행정실운영','여비','3학년 졸업여행 인솔교사 여비','4,410,000','학생 경비와 분리'],
['교무학사운영','교육운영비','졸업식 상품·졸업식 행사 물품구입비','4,040,000','학교 공통 · 가운 대여, 생화 구입'],
['기초학력책임지도운영비','교육운영비','3학년 학생간식비 및 물품구입비','180,000','기초학력 사업 한정'],
['기초학력책임지도운영비','목적사업업무추진비','3학년 협의회비','150,000','책임지도 협의회'],
['기초학력책임지도운영비','운영수당','3학년 수학협력강사비','7,000,000','강사 담당과 확인'],
['(구청)교사 인센티브 지원비','교육운영비','3학년 연구도서·재료비','250,000','연구 도서·재료'],
['(구청)교사 인센티브 지원비','목적사업업무추진비','3학년 식사비·간식비','250,000','인센티브 사업 한정'],
['독서활동','교육운영비','3학년 독서의 날 운영 물품구입비 등','250,000','세부 항목 원본 대조'],
['독서활동','교육운영비','3학년 독서활동 물품구입비','0','도서 구입 전 재원 확인'],
['독서활동','교육운영비','독서의 날 통합 물품 및 상품','400,000','학교 공통'],
['독서활동','교육운영비','독서인문교육사업 운영비','1,000,000','학교 공통'],
['독서활동','교육운영비','독서인문여행','800,000','학교 공통'],
['독서활동','교육운영비','독서일기 우수자 상품비','170,000','학교 공통'],
['독서활동','교육운영비','전입생 독서일기 제작비','400,000','학교 공통'],
['안정지원 추가(독서교육)','교육운영비','3학년 도서구입·재료비','0','배정 확인'],
['학교 안 교원학습공동체 · 3학년 융합레시피','교육운영비','수업물품·도서 구입 등','195,000','통합교부사업'],
['학교 안 교원학습공동체 · 3학년 융합레시피','일반업무추진비','협의회비(식사비·간식비)','180,000','타 공동체와 분리']];
const books=['셰이커','소년이 온다','라마와의 랑데부','역사를 질문하는 역사','박사가 사랑한 수식'];
const table=(heads,rows)=>'<div class="scroll"><table><thead><tr>'+heads.map(h=>'<th>'+h+'</th>').join('')+'</tr></thead><tbody>'+rows.map(row=>'<tr>'+row.map(c=>'<td>'+c+'</td>').join('')+'</tr>').join('')+'</tbody></table></div>';
const rotation=()=>'<h3>필독서 윤독표</h3>'+table(['학급','3/20~5/8','5/9~6/19','6/20~7/18','7/21~9/7','9/8~11/3'],books.map((_,i)=>[(i+1)+'반',...books.map((_,j)=>books[(i+j)%5])]))+'<small>윤독일정.xlsx 기준 · 교체 예정일 5/9, 6/20, 7/21, 9/8, 11/4. 실제 등교일과 대조하세요.</small>';
const budgetTable=(rows=budgets)=>'<h3>예산 항목 대조표</h3><p>제공된 예산 화면의 첫 금액 열을 옮겼습니다. 현재 잔액이나 부장 전용 한도가 아닙니다. 품의 전 행정실에 사업 목적과 가용액을 확인하세요.</p>'+table(['세부사업','비목','항목','화면 금액(원)','비고'],rows);
const guide=(id,m,title,ref,prep,talk,report,end)=>({id,m,title,ref,prep,talk,report,end});
const tasks=records.sort((a,b)=>a.slice(0,4).localeCompare(b.slice(0,4))).map(row=>{
 const [date,c,title,refs,prep,talk,report,end]=row.split('|');
 const docs=/^[\d ]+$/.test(refs)?refs.split(' ').map(k=>({kind:+k<208?'받은 공문':'작성 공문',no:source[k][0],name:source[k][1]})):[{kind:'참고',no:'',name:refs}];
 const obj=guide(date+'-'+c+(title.startsWith('특성화고 일반 결과')?'-b':''),+date.slice(0,2),title,docs,prep,talk,report,end);
 obj.cat=+c;obj.date=date;obj.plan=['1016','1124','0104','0127','0220','0302','0310','0420','1120'].includes(date);
 return obj;
});
const unique=new Map(tasks.map(t=>[t.id,t]));
const tags=['','고입 진학 입학','수학여행 졸업여행','학교급전환기 교육과정','사진','지출 품의 예산','독서 윤독 필독서','소풍 현장체험',''];
const money={'0116':[5],'0203':[3,4],'0306':[3],'0415':[0,1,2],'0511':[4],'0513':[0,1],'0615':[9,10,19,20],'1218':[6,7,8,9,10,19,20],'1224':[11,12,13,16],'0317':[12,18]};
const special={'0116':['가운·후드 대여 수량 확정 및 반납일 예약','생화(장미) 주문 수량과 납품 시각 확정','품의 결재 후 인수·배부·가운 반납 확인'],'1112':['교과 성적 및 일일·월 출결 마감','학생부 반영·검증 및 오류 보완','반별마감 후 학교 전체마감'],'1204':['반별 검증·마감 확인','학교 마감과 결재용 대장 확인','전송 결과와 접수번호 대조']};
const graduation='<h3>졸업식 예산 사용 예시</h3><p>교무학사운영 → 교육운영비 → 졸업식 상품·졸업식 행사 물품구입비에서 <b>졸업 가운 대여와 생화 구입</b>을 함께 준비합니다. 학교 공통 예산이므로 다른 졸업식 지출을 먼저 확인하세요.</p>'+table(['2026년 2월 6일 졸업식','산출 근거','금액'],[['가운·후드 대여','8,000원 × 128벌','1,024,000원'],['생화(장미) 구입','5,000원 × 138개','690,000원'],['합계','2025학년도 제63회','1,714,000원']])+'<p>가운과 생화 수량이 달랐습니다. 올해 졸업생 수, 추가 배부처와 여분을 각각 확인하고 견적을 갱신하세요.</p>';
const safe=s=>String(s).replaceAll('&','&amp;').replaceAll('<','&lt;').replaceAll('>','&gt;').replaceAll('"','&quot;');
let state={};try{state=JSON.parse(localStorage.getItem('kh-grade3-v1'))||{}}catch{}
let tab=0,mo=3,filter='all',expanded=new Set(), q='', current=[],timer;
const toast=s=>{$('#toast').textContent=s;$('#toast').classList.add('show');clearTimeout(timer);timer=setTimeout(()=>$('#toast').classList.remove('show'),2600)};
function persist(){try{localStorage.setItem('kh-grade3-v1',JSON.stringify(state))}catch{toast('브라우저 저장이 차단되어 창을 닫으면 초기화됩니다.')} }
const checks=t=>special[t.date]||[t.end];
const done=t=>checks(t).every((_,i)=>state[t.id+i]);
const saved=t=>!!state['s'+t.id];
const norm=s=>s.toLowerCase().replace(/\s|[·.\-]/g,'');
const refs=t=>t.ref.map(r=>'<div class="source"><b>'+r.kind+(r.no?' · '+r.no:'')+'</b> '+safe(r.name)+'</div>').join('');
const pill=t=>'<span class="pill c'+t.cat+'">'+labels[t.cat]+'</span>';
function nav(){
 let btn=i=>'<button class="nav '+(tab===i&&!q?'active':'')+'" data-tab="'+i+'">'+icon(icons[i])+labels[i]+(i===9?'<span>'+tasks.filter(saved).length+'</span>':'')+'</button>';
 $('#side').innerHTML='<div class="brand"><span>'+icon('book')+'</span><div>3학년부 업무수첩<small>경희여자중학교</small></div><button id="shut" aria-label="메뉴 닫기">'+icon('close')+'</button></div><nav>'+btn(0)+btn(9)+btn(10)+'<h4>업무별 안내</h4>'+icons.slice(1,9).map((_,i)=>btn(i+1)).join('')+'</nav><button class="how" id="how">'+icon('help')+'수첩 사용법</button>';
}
function message(t){return '선생님들, '+t.title+' 관련 안내드립니다.\n'+t.talk+'\n[회신 기한]까지 [회신 방법]으로 부탁드립니다. 감사합니다.'}
function draft(t){return practical(t)|| '제목  [학년도] 3학년 '+t.title+'\n1. 관련: [근거 공문 번호와 시행일 또는 학교 교육계획]\n2. [목적]을 위해 다음과 같이 [실시·보고·제출]하고자 합니다.\n  가. 대상: [확정 인원 및 범위]\n  나. 일시: [기준일 또는 운영 기간]\n  다. 주요 내용: ['+t.end+' 관련 실제 처리 내용]\n  라. [예산이 있는 경우 비목·산출 근거·총액]\n붙임  [최종 파일명] 1부.  끝.'}
function details(t){
 const step=(i,title,html)=>'<div class="step"><b>'+i+'</b><div><h3>'+title+'</h3>'+html+'</div></div>';
 const copy=(key,txt)=>'<button class="copy" data-copy="'+key+'" data-id="'+t.id+'">'+icon('copy')+txt+'</button>';
 return '<div class="detail">'+copy('link','이 업무 링크 복사')+(t.plan?'<p class="tip">권장 준비일입니다. 실제 일정은 올해 학사일정과 계약·접수 기한에 맞추세요.</p>':'')+step(1,'먼저 확인할 자료',refs(t)+'<p>'+t.prep+'</p>'+(prior[t.id]?'<aside-note><b>2025년 보완 자료 · '+prior[t.id].file+'</b><br>'+prior[t.id].note+'</aside-note>':''))+
 step(2,'담임과 협의하기','<div class="quote">'+t.talk+copy('talk','안내문 복사')+'</div>')+
 step(3,'처리 및 보고','<p>'+t.report+'</p>'+(t.date==='0116'?graduation:'')+(money[t.date]?budgetTable(money[t.date].map(i=>budgets[i])):'')+(t.date==='0320'&&tab!==6?rotation():'')+'<details><summary>기안이 필요한 경우 · 작성 틀</summary><pre>'+draft(t)+'</pre>'+copy('draft','기안 틀 복사')+'</details>')+
 step(4,'완료 확인',checks(t).map((x,i)=>'<label class="verify"><input type="checkbox" data-key="'+t.id+i+'" '+(state[t.id+i]?'checked':'')+'>'+x+'</label>').join('')+(!special[t.date]?'':'<p>'+t.end+'</p>'))+
 '<small>2026년 사례를 바탕으로 정리한 업무 안내입니다. 문서번호는 교내 검색용이며, 안내문과 기안 틀은 올해 기준에 맞게 수정하세요.</small></div>';
}
function row(t){
 const open=expanded.has(t.id);
 return '<article id="item-'+t.id+'" class="'+(open?'open ':'')+(done(t)?'done':'')+'"><div class="row"><button class="toggle" aria-expanded="'+open+'" data-toggle="'+t.id+'"><span class="date">'+t.date.slice(0,2)+'.'+t.date.slice(2)+(t.date==="0321"?"<small>2025 사례</small>":t.plan?'<small>준비 권장</small>':'')+'</span>'+pill(t)+'<strong>'+t.title+(done(t)?'<em>완료</em>':'')+'</strong>'+icon('down')+'</button><button class="mark '+(saved(t)?'on':'')+'" aria-label="'+t.title+' 북마크" aria-pressed="'+saved(t)+'" data-save="'+t.id+'">'+icon('save')+'</button></div>'+(open?details(t):'')+'</article>';
}
function render(){
 nav();
 let selected=tab===0?mo+'월 업무':labels[tab];
 $('#crumb').innerHTML=icon(icons[tab])+' '+(q?'통합 검색':labels[tab]);
 $('#hero').hidden=tab!==0||!!q;
 const isMonth=!q&&tab===0;
 let html=isMonth?'<div class="months">'+Array.from({length:12},(_,j)=>'<button data-month="'+(j+1)+'" aria-pressed="'+(mo===j+1)+'">'+(j+1)+'월</button>').join('')+'</div>':'';
 const words=q.trim().split(/\s+/).map(norm);
 const match=x=>words.every(w=>norm(x).includes(w));
 let all=tasks.filter(t=>q?match([prior[t.id]?.file,prior[t.id]?.note,t.prep.includes('나이스')||t.report.includes('나이스')?'NEIS 나이스':'',t.title,t.prep,t.talk,t.report,t.end,tags[t.cat],labels[t.cat],t.m+'월',t.date,...t.ref.flatMap(r=>[r.name,r.no]),...(t.cat===6?books:[]),...(money[t.date]||[]).map(i=>budgets[i].join(' '))].join(' ')):tab===0?t.m===mo:tab===9?saved(t):tab===10?t.ref.some(r=>r.no):tab===t.cat);
 if(!q&&tab>0)html+='<div class="intro"><small>3학년부 업무수첩 &nbsp; / &nbsp; '+(tab<9?'업무별 안내':'자료 모음')+'</small><h1>'+labels[tab]+'</h1><p>'+brief[tab]+'</p></div>';
 if(isMonth)html+='<details class="start"><summary>'+icon('book')+'처음 맡았다면 먼저 확인할 6가지 '+icon('down')+'</summary><div>'+firstSteps.map(([id,k,v])=>'<button data-goto="'+id+'"><b>'+k+'</b>'+v+'</button>').join('')+'</div></details>';
 if(!q&&starts[tab-1])html+='<p class="tip">'+starts[tab-1]+'</p>';
 if(!q&&tab===8)html+='<button class="jumpBudget" data-goto="0116-8">졸업식 가운·생화 예산과 품의 보기 →</button>';
 if(!q&&tab===5)html+='<button class="jumpBudget" data-goto="0116-8">졸업 가운·생화 품의와 체크리스트 열기 →</button>'+'<details class="extra" open><summary>사업별 예산과 졸업식 집행 사례</summary>'+graduation+budgetTable()+'</details>';
 if(!q&&tab===6)html+='<details class="extra" open><summary>3학년 필독서 5권과 반별 교체 일정</summary>'+rotation()+'</details>';
 if(!q&&tab===1)html+='<div class="jumps">'+[['전체',''],['학교추천위원회','추천위원회'],['나이스','나이스'],['특성화고','특성화고'],['후기고','후기고'],['거주사실','거주사실']].map(([n,w])=>'<button data-jump="'+w+'">'+n+'</button>').join('')+'</div>';
 if(q&&match(budgets.flat().join(' ')))html+='<details class="extra"><summary>관련 예산 항목 보기</summary>'+budgetTable(budgets.filter(r=>match(r.join(' '))).length?budgets.filter(r=>match(r.join(' '))):budgets)+'</details>';
 current=all.filter(t=>filter==='all'||(filter==='done')===done(t));
 const count=all.filter(done).length;
 html+='<div class="head"><h2>'+(q?'검색 결과':isMonth?selected:'업무 순서')+' <span>'+current.length+'건</span></h2><div class="tools"><select aria-label="완료 상태" id="filter"><option value="all">전체 상태</option><option value="todo">미완료</option><option value="done">완료</option></select><button id="expand">'+(current.length&&current.every(t=>expanded.has(t.id))?'모두 접기':'모두 펼치기')+'</button></div></div>';
 if(all.length)html+='<div class="status"><progress max="'+all.length+'" value="'+count+'"></progress>'+count+' / '+all.length+' 완료</div>';
 if(!q&&tab===10){
 const docs=new Map();
 current.forEach(t=>t.ref.filter(r=>r.no).forEach(r=>docs.set(r.no+r.name,{...r,t})));
 html=html.replace('업무 순서','관련 업무')+'<p class="tip">2026 받은 공문 또는 2026 작성 공문 폴더에서 번호를 검색하세요. 아래 제목을 누르면 처리 방법으로 연결됩니다.</p><details class="extra" open><summary>관련 문서 '+docs.size+'개</summary>'+Array.from(docs.values()).sort((a,b)=>a.no-b.no).map(r=>'<button class="doc" data-goto="'+r.t.id+'"><b>'+r.kind+' · '+r.no+'</b> '+safe(r.name)+'</button>').join('')+'</details>';
 }
 if(!q&&tab===0&&[1,2,12].includes(mo))html+='<p class="tip">'+(mo===12?'다음 해 1~2월에는 고입 결과와 배정, 졸업식 준비가 이어집니다.':'직전 학년도 마무리와 새 학년도 준비를 함께 확인하세요.')+'</p>';
 let prev=0;
 for(const t of current){
  if(!isMonth&&prev!==t.m){prev=t.m;html+='<h3 class="monthLabel">'+prev+'월</h3>'}
  html+=row(t);
 }
 if(!current.length)html+='<div class="empty">'+(filter!=='all'?'조건에 맞는 업무가 없습니다.':q?'검색 결과가 없습니다. 다른 키워드를 입력해 보세요.':'업무 오른쪽 북마크를 누르면 이곳에 모입니다.')+'<br><button data-tab="0">월별 일정 보기</button></div>';
 if(isMonth)html+='<div class="pager"><button data-month="'+(mo===1?12:mo-1)+'">← 이전 달</button><button data-month="'+(mo%12+1)+'">다음 달 →</button></div>';
 $('#content').innerHTML=html;
 $('#filter').value=filter;
}
function linkedTask(){
 const t=unique.get(location.hash.slice(6));
 if(!t||!location.hash.startsWith('#item-'))return;
 tab=0;mo=t.m;expanded=new Set([t.id]);q='';$('#query').value='';filter='all';render();
 document.getElementById('item-'+t.id).scrollIntoView();
}
window.addEventListener('hashchange',linkedTask);
function closeMenu(){document.body.classList.remove('menu')}
function start(){if(location.hash&&location.protocol!=='file:')history.replaceState(null,'',location.pathname);expanded.clear();filter='all';closeMenu();window.scrollTo(0,0);render()}
function change(n,m=mo){tab=n;mo=m;q='';$('#query').value='';start()}
$('#menu').innerHTML=icon('menu');
$('#find span').innerHTML=icon('search');
$('#print').insertAdjacentHTML('afterbegin',icon('print'));
$('#notice').innerHTML=icon('info')+'<span>2026년 처리 사례입니다. 올해 공문에서 <b>기한·서식·전형 기준</b>을 다시 확인하세요.</span>';
$('#query').oninput=e=>{q=e.target.value.trim();start()};
document.addEventListener('keydown',e=>{
 if(e.key==='/'&&document.activeElement!==$('#query')&&!$('#help').open){e.preventDefault();$('#query').focus()}
 if(e.key==='Escape')closeMenu();
});
function refresh(id){
 const el=document.getElementById('item-'+id),y=el?.getBoundingClientRect().top;
 render();const next=document.getElementById('item-'+id);
 if(next&&el)window.scrollBy(0,next.getBoundingClientRect().top-y)
}
document.addEventListener('change',e=>{
 let k=e.target.dataset.key;
 if(k){state[k]=e.target.checked;persist();refresh(k.slice(0,-1))}
 if(e.target.id==='filter'){filter=e.target.value;render()}
});
document.addEventListener('click',async e=>{
 let b=e.target.closest('button,#shade');if(!b)return;
 let d=b.dataset;
 if(d.tab!==undefined)return change(+d.tab);
 if(d.month)return change(0,+d.month);
 if(d.jump!==undefined){
  if(!d.jump)return change(1);
  $('#query').value=q=d.jump;start();return;
 }
 if(d.goto){
 const t=unique.get(d.goto);change(0,t.m);expanded.add(t.id);render();document.getElementById('item-'+d.goto).scrollIntoView();return;
 }
 if(d.toggle){
  const id=d.toggle;if(expanded.has(id))expanded.delete(id);else expanded.add(id);
  document.getElementById('item-'+id).outerHTML=row(unique.get(id));
  $('#expand').textContent=current.every(t=>expanded.has(t.id))?'모두 접기':'모두 펼치기';
  document.querySelector('[data-toggle="'+id+'"]').focus({preventScroll:true});
  return;
 }
 if(d.save){let k='s'+d.save;state[k]=!state[k];persist();refresh(d.save);return}
 if(d.copy){
  const t=unique.get(d.id),str=d.copy==='link'?location.href.split('#')[0]+'#item-'+t.id:d.copy==='talk'?message(t):draft(t);
  try{await navigator.clipboard.writeText(str);toast(d.copy==='link'?'업무 링크를 복사했습니다.':'복사했습니다. 대괄호 내용을 채워 주세요.')}catch{
   $('#help').innerHTML='<h2>직접 복사</h2><textarea readonly>'+safe(str)+'</textarea><button id="dismiss">닫기</button>';$('#help').showModal();$('#help textarea').select()
  }return
 }
 switch(b.id){
 case 'expand':expanded=current.every(t=>expanded.has(t.id))?new Set():new Set(current.map(t=>t.id));render();break;
 case 'menu':document.body.classList.add('menu');break;
 case 'shade':case 'shut':closeMenu();break;
 case 'print':window.print();break;
 case 'how':closeMenu();$('#help').innerHTML='<h2>수첩 사용법</h2><p>새 담당자는 1~2월 준비 업무부터 확인하세요. 2025년 보완 사례는 별도 표기했습니다. 나머지 날짜는 2026년 공문 접수·결재일 또는 활동일입니다. 준비 권장은 인수인계를 위해 제안한 시점입니다.</p><p>고입의 2027학년도는 2026년에 진행한 전형입니다. 올해 공문이 우선이며, 학교별 일정과 나이스 메뉴는 달라질 수 있습니다.</p><p>업무를 열어 자료 → 담임 협의 → 처리·보고 → 완료 순으로 따라가세요. 받은 공문과 작성 공문은 학교 폴더에서 번호로 찾습니다. 안내문은 복사 후 괄호를 수정하세요.</p><p>검색은 전체 업무 대상입니다. 체크와 북마크는 기기별로 따로 저장됩니다. 인쇄하면 현재 목록의 세부 단계가 모두 펼쳐집니다.</p><button id="dismiss">확인</button>';$('#help').showModal();break;
 case 'dismiss':$('#help').close();
 }
});
let restore;
window.addEventListener('beforeprint',()=>{restore=expanded;expanded=new Set(current.map(t=>t.id));render()});
window.addEventListener('afterprint',()=>{if(restore){expanded=restore;restore=null;render()}});
render();
linkedTask();
