/* Bento Docs Hub — dữ liệu, trạng thái, lịch học và UI.
 * Không có thư viện bên ngoài; giữ tương thích cấu trúc backup của tracker gốc. */
(() => {
'use strict';
const {QUARTERS, MONTHS, WEEKS_META, READING_CATALOG, WEEKLY_DETAILS} = window.ROADMAP_DATA;
const STORAGE_KEY = 'sys_db_roadmap_tracker_v1';
const $ = (s, base=document) => base.querySelector(s);
const $$ = (s, base=document) => [...base.querySelectorAll(s)];
const pad = n => String(n).padStart(2,'0');
const esc = v => String(v ?? '').replace(/[&<>"']/g, c => ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const norm = v => String(v ?? '').toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g,'').replace(/đ/g,'d');
const url = v => { try { const u = new URL(v); return ['https:','http:'].includes(u.protocol) ? esc(u.href) : ''; } catch { return ''; } };
const archetypes = [['Lý thuyết',120],['Thiết kế / SQL',120],['Lab 1',150],['Edge Cases',120],['Tối ưu / Test',120],['Mini-Lab',180],['Tổng kết',90]];
const DAYS = WEEKS_META.flatMap(w => WEEKLY_DETAILS[w.w].days.map((d,i) => {
  const id='W'+pad(w.w)+'-D'+(i+1), detail=WEEKLY_DETAILS[w.w];
  return {...d,id,week:w.w,dayIndex:i+1,month:w.m,quarter:w.q,stack:w.stack,type:archetypes[i][0],estMinutes:archetypes[i][1],codeHint:detail.codeHint,
    readings:[...detail.readings.map((r,j)=>({id:id+'_r'+j,title:r[0],url:r[1]||''})),{id:id+'_r_extra',title:'Ghi chú & Lab thực hành tuần W'+pad(w.w)+' ('+w.stack+')',url:''}]};
}));
const BY_ID = Object.fromEntries(DAYS.map(d=>[d.id,d]));
const ID_SET = new Set(DAYS.map(d=>d.id));
const labels = {overview:'Tổng quan',quarters:'5 quý',projects:'14 dự án tháng',weeks:'60 tuần',days:'420 ngày học',calendar:'Lịch học',resources:'Tài liệu',settings:'Cài đặt & sao lưu'};
const statusLabels = {todo:'Chưa học',doing:'Đang học',done:'Hoàn thành',skipped:'Bỏ qua'};
const defaultConfig = () => ({startDate:'2026-11-02',studyDays:[1,2,3,4,5,6,0],pace:'normal',blackoutDates:[],rescheduleAnchor:null,customDateOverrides:{}});
const defaultState = () => ({theme:'dark',dayStatus:{},dayMinutes:{},dayDoneAt:{},dayNotes:{},readingChecks:{},mpChecks:{},qChecks:{},dayEdits:{},scheduleConfig:defaultConfig(),collapsedWeeks:{}});
const parseDate = s => {const [y,m,d]=s.split('-').map(Number);return new Date(y,m-1,d,12)};
const ymd = d => d.getFullYear()+'-'+pad(d.getMonth()+1)+'-'+pad(d.getDate());
const validDate = s => typeof s==='string' && /^\d{4}-\d{2}-\d{2}$/.test(s) && ymd(parseDate(s))===s;
const dateVN = s => validDate(s)?s.split('-').reverse().join('/'):'—';
const today = () => ymd(new Date());
const isObj = x => x!==null && typeof x==='object' && !Array.isArray(x);
const pct = (n,t) => t ? Math.round(n/t*1000)/10 : 0;
const clip = (s,n=200) => String(s??'').slice(0,n);
const record = (src,validate) => Object.fromEntries(Object.entries(isObj(src)?src:{}).filter(([k,v])=>!['__proto__','prototype','constructor'].includes(k)&&validate(k,v)));
function sanitize(raw,strict=false) {
  if(!isObj(raw)) throw Error('Backup không đúng định dạng.');
  if(strict && !['dayStatus','dayNotes','scheduleConfig','mpChecks','qChecks','readingChecks'].some(k=>Object.hasOwn(raw,k))) throw Error('Không tìm thấy dữ liệu tracker hợp lệ.');
  const st=defaultState(), r=isObj(raw.scheduleConfig)?raw.scheduleConfig:{}, cfg=defaultConfig();
  st.theme=raw.theme==='light'?'light':'dark';
  st.dayStatus=record(raw.dayStatus,(k,v)=>ID_SET.has(k)&&Object.hasOwn(statusLabels,v));
  st.dayMinutes=record(raw.dayMinutes,(k,v)=>ID_SET.has(k)&&Number.isFinite(Number(v))&&Number(v)>=0&&Number(v)<=100000);
  st.dayDoneAt=record(raw.dayDoneAt,(k,v)=>ID_SET.has(k)&&validDate(v));
  st.dayNotes=record(raw.dayNotes,(k,v)=>ID_SET.has(k)&&typeof v==='string');
  for(const key of ['readingChecks','mpChecks','qChecks','collapsedWeeks']) st[key]=record(raw[key],(k,v)=>typeof v==='boolean');
  st.dayEdits=Object.fromEntries(Object.entries(record(raw.dayEdits,(k,v)=>ID_SET.has(k)&&isObj(v))).map(([k,v])=>{
    const edit={};for(const f of ['title','objective','exercise','codeHint']) if(typeof v[f]==='string')edit[f]=v[f];
    if(Array.isArray(v.readings))edit.readings=v.readings.filter(x=>isObj(x)&&typeof x.title==='string').slice(0,100).map((x,i)=>({id:typeof x.id==='string'&&x.id.startsWith(k+'_')?x.id:k+'_edit'+i,title:x.title,url:typeof x.url==='string'?x.url:''}));
    return [k,edit];
  }));
  if(validDate(r.startDate))cfg.startDate=r.startDate;
  if(Array.isArray(r.studyDays)){const ds=[...new Set(r.studyDays.filter(n=>Number.isInteger(n)&&n>=0&&n<=6))]; if(ds.length)cfg.studyDays=ds}
  if(['normal','relaxed','intensive'].includes(r.pace))cfg.pace=r.pace;
  if(Array.isArray(r.blackoutDates))cfg.blackoutDates=[...new Set(r.blackoutDates.filter(validDate))].sort();
  if(isObj(r.rescheduleAnchor)&&ID_SET.has(r.rescheduleAnchor.dayId)&&validDate(r.rescheduleAnchor.date))cfg.rescheduleAnchor={dayId:r.rescheduleAnchor.dayId,date:r.rescheduleAnchor.date};
  cfg.customDateOverrides=record(r.customDateOverrides,(k,v)=>ID_SET.has(k)&&validDate(v));
  st.scheduleConfig=cfg;return st;
}
function load(){try{return sanitize(JSON.parse(localStorage.getItem(STORAGE_KEY)||'{}'))}catch{return defaultState()}}
let state=load(), route='overview', selectedDay=null, editing=false, returnFocus=null, pageIndex=1, calendarMonth=null, calendarInitialized=false, toastTimer;
let dayFilters={quarter:'ALL',month:'ALL',week:'ALL',status:'ALL',query:''};
let weekFilters={quarter:'ALL',query:''}, projectFilter='ALL', resourceQuery='';
const stateStatus=id=>state.dayStatus[id]||'todo';
const effective=d=>({...d,...(state.dayEdits[d.id]||{})});
const doneCount=ds=>ds.filter(d=>stateStatus(d.id)==='done').length;
const paceFactor=()=>({normal:1,relaxed:1.35,intensive:.75}[state.scheduleConfig.pace]||1);
const est=d=>Math.round(d.estMinutes*paceFactor());
function save(){try{localStorage.setItem(STORAGE_KEY,JSON.stringify(state));return true}catch{toast('Không thể lưu cục bộ. Hãy xuất bản sao lưu JSON.');return false}}
function toast(msg){const el=$('#toast');el.textContent=msg;el.hidden=false;clearTimeout(toastTimer);toastTimer=setTimeout(()=>el.hidden=true,3500)}
function nextStudyDate(d,cfg,blackouts){let t=new Date(d);let guard=0;while(!cfg.studyDays.includes(t.getDay())||blackouts.has(ymd(t))){t.setDate(t.getDate()+1);if(++guard>100000)throw Error('Không tìm được ngày học hợp lệ.')}return t}
function computeSchedule(){
  const cfg=state.scheduleConfig, blackouts=new Set(cfg.blackoutDates), map={};
  let cursor=nextStudyDate(parseDate(cfg.startDate),cfg,blackouts), anchored=false;
  for(const d of DAYS){
    if(cfg.rescheduleAnchor?.dayId===d.id){cursor=nextStudyDate(parseDate(cfg.rescheduleAnchor.date),cfg,blackouts);anchored=true}
    const ov=cfg.customDateOverrides[d.id];
    if(ov){map[d.id]=ov;if(anchored)continue;cursor=parseDate(ov)}else map[d.id]=ymd(cursor);
    cursor.setDate(cursor.getDate()+1);cursor=nextStudyDate(cursor,cfg,blackouts);
  }return map;
}
let sched=computeSchedule();
const stats=()=>({
 done:doneCount(DAYS),doing:DAYS.filter(d=>stateStatus(d.id)==='doing').length,skipped:DAYS.filter(d=>stateStatus(d.id)==='skipped').length,
 weeks:WEEKS_META.filter(w=>DAYS.filter(d=>d.week===w.w).every(d=>stateStatus(d.id)==='done')).length,
 projects:MONTHS.filter(m=>m.deliverables.every((_,i)=>state.mpChecks[m.id+'_'+i])).length,
 gates:QUARTERS.reduce((sum,q)=>sum+q.assessments.filter(a=>state.qChecks[a.id]).length,0),
 gatesTotal:QUARTERS.reduce((sum,q)=>sum+q.assessments.length,0),
 actual:Math.round(DAYS.reduce((sum,d)=>sum+Number(state.dayMinutes[d.id]||0),0)/6)/10,
 planned:Math.round(DAYS.reduce((sum,d)=>sum+est(d),0)/60)
});
const progress=(n,t)=>'<div class="progress" role="progressbar" aria-label="Tiến độ" aria-valuemin="0" aria-valuemax="100" aria-valuenow="'+pct(n,t)+'"><span style="width:'+pct(n,t)+'%"></span></div>';
const progressBlock=(n,t,label)=>'<div class="progress-caption"><span>'+esc(label)+'</span><strong>'+n+'/'+t+' · '+pct(n,t)+'%</strong></div>'+progress(n,t);
const statusPill=id=>'<span class="status '+stateStatus(id)+'">'+statusLabels[stateStatus(id)]+'</span>';
const pill=s=>'<span class="pill">'+esc(s)+'</span>';
const openBtn=(id,txt='Mở bài học →',cls='primary')=>'<button class="'+cls+'" data-day="'+esc(id)+'">'+esc(txt)+'</button>';
const head=(title,desc,action='')=>'<div class="page-head"><div><h1>'+esc(title)+'</h1><p>'+esc(desc)+'</p></div>'+action+'</div>';
const sectionHead=(title,link='',label='Xem tất cả →')=>'<div class="section-head"><h2>'+esc(title)+'</h2>'+(link?'<a href="'+esc(link)+'">'+esc(label)+'</a>':'')+'</div>';
const listCheck=(group,key,label)=>'<label><input type="checkbox" data-check="'+group+'" data-key="'+esc(key)+'" '+(state[group][key]?'checked':'')+'><span>'+esc(label)+'</span></label>';
const match=(d,q)=>!q||norm([d.id,d.title,d.objective,d.exercise,d.stack,d.quarter,d.month,...(d.readings||[]).map(x=>x.title)].join(' ')).includes(norm(q));
const readLink=r=>url(r.url)?'<a href="'+url(r.url)+'" target="_blank" rel="noopener noreferrer">'+esc(r.title)+' ↗</a>':esc(r.title);
const options=(values,selected)=>values.map(([v,l])=>'<option value="'+esc(v)+'" '+(String(v)===String(selected)?'selected':'')+'>'+esc(l)+'</option>').join('');
const quarterOptions=()=>[['ALL','Tất cả quý'],...QUARTERS.map(q=>[q.id,q.label])];
const monthOptions=()=>[['ALL','Tất cả tháng'],...MONTHS.map(m=>[m.id,m.id+' · '+m.title])];
const weekOptions=()=>[['ALL','Tất cả tuần'],...WEEKS_META.map(w=>[w.w,'W'+pad(w.w)+' · '+w.title])];
function sideProgress(){const s=stats();$('#sideProgress').innerHTML='<div class="row-between"><small>Tiến độ học tập</small><strong class="mono">'+pct(s.done,DAYS.length)+'%</strong></div>'+progress(s.done,DAYS.length)+'<small>'+s.done+' / '+DAYS.length+' ngày hoàn thành</small>'}
function metric(name,n,sub,icon){return '<article class="card metric span-3"><div class="card-head"><h3>'+esc(name)+'</h3><span class="mini-icon" aria-hidden="true">'+icon+'</span></div><strong>'+esc(n)+'</strong><p class="sub">'+esc(sub)+'</p></article>'}
function overview(){
  const s=stats(), next=DAYS.find(d=>stateStatus(d.id)==='doing')||DAYS.find(d=>stateStatus(d.id)==='todo'), n=next&&effective(next);
  const qrows=QUARTERS.map(q=>{const ds=DAYS.filter(d=>d.quarter===q.id);return '<div class="quarter-row"><span class="pill">'+q.id+'</span><a href="#quarters/'+q.id+'">'+esc(q.title)+'</a>'+progress(doneCount(ds),ds.length)+'<span>'+pct(doneCount(ds),ds.length)+'%</span></div>'}).join('');
  let heat=''; for(let day=1;day<=7;day++)for(let w=1;w<=60;w++){const d=BY_ID['W'+pad(w)+'-D'+day];heat+='<button class="'+stateStatus(d.id)+'" data-day="'+d.id+'" title="'+esc(d.id+' · '+effective(d).title)+'" aria-label="'+esc(d.id+' '+statusLabels[stateStatus(d.id)])+'"></button>'}
  return head('Lộ trình học tập','System & Database Engineering · 60 tuần · 14 tháng · 5 quý')+
  '<div class="bento"><article class="card hero span-8"><div class="eyebrow">Tiếp tục học</div><div><h2>'+esc(n?n.title:'Bạn đã xử lý toàn bộ ngày học!')+'</h2><p style="margin-top:8px">'+esc(n?n.objective:'Xem lại các tiêu chí đánh giá và những dự án chưa nghiệm thu.')+'</p></div><div class="row-between"><div class="tags">'+(n?pill(n.id)+pill(dateVN(sched[n.id]))+pill(est(n)+' phút'):pill(s.done+' ngày hoàn thành'))+'</div>'+(n?openBtn(n.id,'Tiếp tục →'):'<a class="primary" href="#quarters">Xem đánh giá →</a>')+'</div></article>'+
  '<article class="card span-4"><div class="card-head"><h3>Tiến độ toàn khóa</h3><span class="mini-icon">◉</span></div><div class="row-between"><div><h2>'+s.done+' / 420</h2><p class="muted" style="font-size:13px">Ngày hoàn thành</p><small>'+s.doing+' đang học · '+s.skipped+' bỏ qua</small></div><div class="ring" style="--pct:'+pct(s.done,420)+'%"><div>'+pct(s.done,420)+'%</div></div></div><p class="sub muted" style="margin-top:12px;font-size:12px">'+dateVN(sched[DAYS[0].id])+' → '+dateVN(sched[DAYS.at(-1).id])+'</p></article>'+
  metric('Tuần hoàn thành',s.weeks+'/60','Đủ 7 ngày hoàn thành','▥')+metric('Dự án nghiệm thu',s.projects+'/14','Đủ checklist bàn giao','▤')+metric('Tiêu chí quý',s.gates+'/'+s.gatesTotal,'Đã tự xác nhận','◈')+metric('Thời gian đã học',s.actual+'h','Dự kiến '+s.planned+' giờ','◷')+
  '<article class="card span-12"><div class="row-between"><div><h2>Hoạt động học tập</h2><small>Mỗi ô là một ngày học · từ tuần 01 đến tuần 60</small></div><a href="#calendar">Lịch học →</a></div><div class="heatmap">'+heat+'</div><div class="legend"><span><i></i>Chưa học</span><span><i class="doing"></i>Đang học</span><span><i class="done"></i>Hoàn thành</span><span><i class="skipped"></i>Bỏ qua</span></div></article>'+
  '<article class="card span-7"><div class="row-between"><h2>5 chặng đường</h2><a href="#quarters">Chi tiết →</a></div>'+qrows+'</article><article class="card span-5"><div class="row-between"><h2>Dự án tiếp theo</h2><a href="#projects">14 dự án →</a></div>'+(()=>{const m=MONTHS.find(m=>!m.deliverables.every((_,i)=>state.mpChecks[m.id+'_'+i]));return m?'<div class="project-preview" style="margin-top:18px"><div class="tags">'+pill(m.id)+pill(m.weeks)+'</div><h3>'+esc(m.mp)+'</h3><p>'+esc(m.title)+'</p>'+progressBlock(m.deliverables.filter((_,i)=>state.mpChecks[m.id+'_'+i]).length,m.deliverables.length,'Bàn giao')+'<a class="secondary" href="#projects/'+m.id+'">Mở checklist dự án →</a></div>':'<p class="muted">Đã nghiệm thu tất cả dự án.</p>'})()+'</article></div>';
}
function quarterPage(){return head('Lộ trình 5 quý','Theo dõi từng giai đoạn, tài liệu và tiêu chí nghiệm thu.')+'<div class="bento">'+QUARTERS.map(q=>{const ds=DAYS.filter(d=>d.quarter===q.id);return '<article class="card detail-card span-6" id="'+q.id+'"><div class="tags">'+pill(q.id)+pill(q.weeks)+'</div><h2>'+esc(q.title)+'</h2><p class="muted">'+esc(q.desc)+'</p>'+progressBlock(doneCount(ds),ds.length,'Ngày học')+'<h3>Tiêu chí đánh giá</h3><div class="checklist">'+q.assessments.map(a=>listCheck('qChecks',a.id,a.label)).join('')+'</div><p><strong>Tài liệu:</strong> '+esc(q.refs)+'</p><div class="block-note">'+esc(q.gate)+'</div><button class="secondary" data-quarter-weeks="'+q.id+'">Xem các tuần của '+q.id+' →</button></article>'}).join('')+'</div>'}
function projectPage(){const list=MONTHS.filter(m=>projectFilter==='ALL'||m.quarter.includes(projectFilter));return head('14 dự án tháng','Mini Projects · theo dõi sản phẩm bàn giao và Definition of Done.')+'<div class="filters"><select id="projectFilter" aria-label="Lọc quý">'+options(quarterOptions(),projectFilter)+'</select></div><div class="bento">'+list.map(m=>{const ds=DAYS.filter(d=>d.month===m.id), checks=m.deliverables.filter((_,i)=>state.mpChecks[m.id+'_'+i]).length;return '<article class="card detail-card span-6" id="'+m.id+'"><div class="tags">'+pill(m.id)+pill(m.quarter)+pill(m.weeks)+'</div><h2>'+esc(m.mp)+'</h2><p class="muted">'+esc(m.title)+'</p><small>'+dateVN(sched[ds[0].id])+' – '+dateVN(sched[ds.at(-1).id])+'</small>'+progressBlock(doneCount(ds),ds.length,'Ngày học')+progressBlock(checks,m.deliverables.length,'Sản phẩm bàn giao')+'<div class="checklist">'+m.deliverables.map((t,i)=>listCheck('mpChecks',m.id+'_'+i,t)).join('')+'</div><p><strong>Tài liệu:</strong> '+esc(m.refs)+'</p><div class="block-note">'+esc(m.dod)+'</div><button class="secondary" data-month-days="'+m.id+'">Xem bài học tháng →</button></article>'}).join('')+'</div>'}
function dayRow(d){const e=effective(d);return '<button class="day-row" data-day="'+d.id+'"><span class="mono muted">'+d.id+'</span><div><h3>'+esc(e.title)+'</h3><p>'+esc(e.type)+' · '+est(d)+' phút · '+esc(e.stack)+'</p></div><span class="date">'+dateVN(sched[d.id])+'</span>'+statusPill(d.id)+'</button>'}
function weekPage(){const list=WEEKS_META.filter(w=>(weekFilters.quarter==='ALL'||w.q===weekFilters.quarter)&&(!weekFilters.query||norm(w.title+' W'+pad(w.w)+' '+w.stack).includes(norm(weekFilters.query))||DAYS.some(d=>d.week===w.w&&match(effective(d),weekFilters.query))));return head('60 tuần học','Mở từng tuần để xem 7 ngày học, tài liệu và code hint.')+'<div class="filters"><select id="weekQuarter" aria-label="Lọc theo quý">'+options(quarterOptions(),weekFilters.quarter)+'</select><input id="weekQuery" aria-label="Tìm tuần" placeholder="Tìm tuần, chủ đề..." value="'+esc(weekFilters.query)+'"><small>'+list.length+' tuần</small></div><div class="row-list">'+(list.map(w=>{const ds=DAYS.filter(d=>d.week===w.w), n=doneCount(ds), detail=WEEKLY_DETAILS[w.w];return '<details class="week-card" data-week="'+w.w+'" '+(state.collapsedWeeks[w.w]===false?'open':'')+'><summary><span class="pill">W'+pad(w.w)+'</span><div><h3>'+esc(w.title)+'</h3><small>'+esc(w.q+' · '+w.m+' · '+w.stack)+'</small></div><div><small>'+n+'/7 ngày</small>'+progress(n,7)+'</div></summary><div class="week-body"><div>'+detail.readings.map(r=>'<div>'+readLink({title:r[0],url:r[1]})+'</div>').join('')+'</div>'+ds.map(dayRow).join('')+'</div></details>'}).join('')||'<div class="empty">Không có tuần phù hợp.</div>')+'</div>'}
function dayPage(){const list=DAYS.filter(d=>(dayFilters.quarter==='ALL'||d.quarter===dayFilters.quarter)&&(dayFilters.month==='ALL'||d.month===dayFilters.month)&&(dayFilters.week==='ALL'||String(d.week)===String(dayFilters.week))&&(dayFilters.status==='ALL'||stateStatus(d.id)===dayFilters.status)&&match(effective(d),dayFilters.query));const per=28,total=Math.max(1,Math.ceil(list.length/per));pageIndex=Math.min(pageIndex,total);return head('420 ngày học','Lọc theo quý, tháng, tuần hoặc trạng thái. Mở mỗi bài để học và ghi chú.','<a class="secondary" href="#calendar">Xem lịch tháng →</a>')+'<div class="filters"><select id="dayQuarter" aria-label="Quý">'+options(quarterOptions(),dayFilters.quarter)+'</select><select id="dayMonth" aria-label="Tháng">'+options(monthOptions(),dayFilters.month)+'</select><select id="dayWeek" aria-label="Tuần">'+options(weekOptions(),dayFilters.week)+'</select><select id="dayStatusFilter" aria-label="Trạng thái">'+options([['ALL','Mọi trạng thái'],...Object.entries(statusLabels)],dayFilters.status)+'</select><input id="dayQuery" aria-label="Tìm bài học" placeholder="Tìm nội dung..." value="'+esc(dayFilters.query)+'"><button class="secondary" id="clearFilters">Xóa lọc</button></div><div class="row-between" style="margin-bottom:12px"><small>'+list.length+' kết quả</small><small>Trang '+pageIndex+'/'+total+'</small></div><div class="row-list">'+(list.slice((pageIndex-1)*per,pageIndex*per).map(dayRow).join('')||'<div class="empty">Không tìm thấy bài học phù hợp.</div>')+'</div><div class="pager"><button class="secondary" data-page-step="-1" '+(pageIndex<=1?'disabled':'')+'>← Trước</button><span>'+pageIndex+' / '+total+'</span><button class="secondary" data-page-step="1" '+(pageIndex>=total?'disabled':'')+'>Sau →</button></div>'}
function calendarPage(){if(!calendarInitialized){const next=DAYS.find(d=>stateStatus(d.id)==='doing')||DAYS.find(d=>stateStatus(d.id)==='todo')||DAYS[0];calendarMonth=sched[next.id].slice(0,7);calendarInitialized=true}const [y,m]=calendarMonth.split('-').map(Number), start=(new Date(y,m-1,1,12).getDay()+6)%7,count=new Date(y,m,0,12).getDate(), map={};for(const d of DAYS){(map[sched[d.id]]??=[]).push(d)}const cells=Array.from({length:start},()=>'<div class="cal-cell blank"></div>');for(let i=1;i<=count;i++){const dt=y+'-'+pad(m)+'-'+pad(i);cells.push('<div class="cal-cell '+(dt===today()?'today ':'')+(state.scheduleConfig.blackoutDates.includes(dt)?'blackout':'')+'"><strong>'+i+'</strong>'+(map[dt]||[]).map(d=>'<button class="cal-event '+stateStatus(d.id)+'" data-day="'+d.id+'" title="'+esc(effective(d).title)+'">'+d.id+' '+esc(effective(d).title)+'</button>').join('')+'</div>')}return head('Lịch học','Lịch được tính từ ngày bắt đầu, ngày học trong tuần, ngày nghỉ và điều chỉnh riêng.','<a class="secondary" href="#settings">Tùy chỉnh lịch →</a>')+'<div class="card"><div class="row-between" style="margin-bottom:18px"><button class="secondary" data-cal-step="-1">←</button><h2>Tháng '+m+' / '+y+'</h2><button class="secondary" data-cal-step="1">→</button></div><div class="calendar">'+['T2','T3','T4','T5','T6','T7','CN'].map(d=>'<div class="cal-label">'+d+'</div>').join('')+cells.join('')+'</div><div class="legend"><span><i></i>Chưa học</span><span><i class="doing"></i>Đang học</span><span><i class="done"></i>Hoàn thành</span></div><button class="secondary" data-cal-today style="margin-top:12px">Tháng hiện tại</button></div>'}
function resourcePage(){const all=Object.values(READING_CATALOG), weeklyMap=new Map();for(const w of WEEKS_META)for(const [title,u] of WEEKLY_DETAILS[w.w].readings){const key=title+'\0'+u;if(!weeklyMap.has(key))weeklyMap.set(key,{title,url:u,weeks:[]});weeklyMap.get(key).weeks.push(w.w)}const filter=r=>norm(r.title).includes(norm(resourceQuery));return head('Thư viện tài liệu','Danh mục nguồn của tracker gốc và tài liệu đọc chi tiết được gắn với từng tuần.')+'<div class="filters"><input id="resourceQuery" aria-label="Tìm tài liệu" placeholder="Tìm PostgreSQL, DDIA, SQL..." value="'+esc(resourceQuery)+'"></div><div class="bento"><article class="card span-5"><h2>Danh mục chính · '+all.length+'</h2><div class="resource-list">'+(all.filter(filter).map(r=>'<div class="resource-item"><div>'+readLink(r)+'</div></div>').join('')||'<div class="empty">Không tìm thấy tài liệu.</div>')+'</div></article><article class="card span-7"><h2>Tài liệu theo tuần</h2><div class="resource-list">'+([...weeklyMap.values()].filter(filter).map(r=>'<div class="resource-item"><div>'+readLink(r)+'<div class="muted mono">'+r.weeks.map(w=>'W'+pad(w)).join(' · ')+'</div></div></div>').join('')||'<div class="empty">Không tìm thấy tài liệu.</div>')+'</div></article></div>'}
function settingsPage(){const c=state.scheduleConfig;return head('Cài đặt & sao lưu','Điều chỉnh lịch học cá nhân và bảo toàn dữ liệu khi đổi trình duyệt hoặc thiết bị.')+'<div class="bento"><article class="card settings-card span-7"><h2>Lịch học</h2><form id="scheduleForm" class="settings-card"><div class="form-grid"><label class="field">Ngày bắt đầu<input name="startDate" type="date" required value="'+esc(c.startDate)+'"></label><label class="field">Nhịp học<select name="pace">'+options([['normal','Tiêu chuẩn (100%)'],['relaxed','Thư thả (135% thời lượng)'],['intensive','Tăng tốc (75% thời lượng)']],c.pace)+'</select></label></div><div class="field">Ngày học trong tuần<div class="weekday-picker">'+[[1,'T2'],[2,'T3'],[3,'T4'],[4,'T5'],[5,'T6'],[6,'T7'],[0,'CN']].map(([n,l])=>'<label><input type="checkbox" name="studyDay" value="'+n+'" '+(c.studyDays.includes(n)?'checked':'')+'>'+l+'</label>').join('')+'</div></div><label class="field">Ngày nghỉ (YYYY-MM-DD, mỗi dòng một ngày)<textarea name="blackout" placeholder="2027-01-01">'+esc(c.blackoutDates.join('\n'))+'</textarea></label><button class="primary" type="submit">Lưu lịch học</button></form><div class="block-note">Dự kiến: '+dateVN(sched[DAYS[0].id])+' đến '+dateVN(sched[DAYS.at(-1).id])+'. Nhịp học chỉ thay đổi số phút ước tính.</div></article>'+
  '<article class="card settings-card span-5"><h2>Dời lịch từ một bài học</h2><form id="anchorForm" class="settings-card"><label class="field">Bài học<select name="dayId">'+options(DAYS.map(d=>[d.id,d.id+' · '+clip(effective(d).title,60)]),c.rescheduleAnchor?.dayId||DAYS[0].id)+'</select></label><label class="field">Ngày lập lịch mới<input type="date" name="date" required value="'+esc(c.rescheduleAnchor?.date||today())+'"></label><button type="submit" class="primary">Dời lịch từ bài này</button></form><button class="secondary" id="clearAnchor" '+(!c.rescheduleAnchor?'disabled':'')+'>Xóa mốc dời lịch</button><p class="footer-note">'+(c.rescheduleAnchor?'Đang áp dụng: '+c.rescheduleAnchor.dayId+' ngày '+dateVN(c.rescheduleAnchor.date):'Chưa có mốc dời lịch.')+'</p><p class="footer-note">Điều chỉnh ngày riêng ở từng bài học. Hiện có '+Object.keys(c.customDateOverrides).length+' ngày điều chỉnh.</p><button class="secondary" id="clearOverrides" '+(!Object.keys(c.customDateOverrides).length?'disabled':'')+'>Xóa toàn bộ ngày riêng</button></article>'+
  '<article class="card settings-card span-7"><h2>Sao lưu và khôi phục</h2><p class="muted">Tiến độ, ghi chú, checklist, lịch và chỉnh sửa được lưu trên trình duyệt. Không tự động đồng bộ qua GitHub Pages. Xuất file trước khi đổi thiết bị.</p><div class="tags"><button class="primary" id="exportBackup">Xuất JSON</button><button class="secondary" id="importBackup">Nhập JSON</button><input type="file" id="importFile" accept=".json,application/json" hidden></div><p class="footer-note">Có thể nhập backup của tracker gốc (cùng cấu trúc trạng thái). Nhập sẽ thay thế tiến độ cục bộ hiện tại sau khi xác nhận.</p></article><article class="card settings-card span-5"><h2>Đặt lại</h2><p class="muted">Xóa toàn bộ tiến độ và lịch cá nhân trong trình duyệt, không thay đổi dữ liệu lộ trình gốc.</p><button class="danger" id="resetAll">Đặt lại dữ liệu</button></article></div>'}
function render(){
  sched=computeSchedule();
  const pages={overview,quarters:quarterPage,projects:projectPage,weeks:weekPage,days:dayPage,calendar:calendarPage,resources:resourcePage,settings:settingsPage};
  $('#main').innerHTML=pages[route]();
  $('#breadcrumb').textContent=labels[route];document.title=labels[route]+' · Bento Docs Hub';
  $$('[data-page]').forEach(a=>{const active=a.dataset.page===route;a.classList.toggle('active',active);if(active)a.setAttribute('aria-current','page');else a.removeAttribute('aria-current')});
  sideProgress();
}
function applyTheme(){document.documentElement.dataset.theme=state.theme;$('#themeToggle').textContent=state.theme==='dark'?'☼':'☾';$('#themeToggle').title=state.theme==='dark'?'Giao diện sáng':'Giao diện tối'}
function closeMobile(){const el=$('#sidebar');el.classList.remove('open');$('#mobileOverlay').hidden=true;$('#menuToggle').setAttribute('aria-expanded','false')}
function navigate(){const [p,target]=location.hash.slice(1).split('/');route=Object.hasOwn(labels,p)?p:'overview';if(target&&route==='projects')projectFilter='ALL';render();closeMobile();window.scrollTo(0,0);if(target&&/^[QM]\d{1,2}$/.test(target))requestAnimationFrame(()=>document.getElementById(target)?.scrollIntoView({block:'start'}))}
function go(p){if(location.hash==='#'+p){navigate()}else location.hash=p}
function rerenderWithFocus(id){const el=document.getElementById(id), pos=el?.selectionStart;render();const newEl=document.getElementById(id);if(newEl){newEl.focus();if(typeof pos==='number')newEl.setSelectionRange(pos,pos)}}
function setStatus(id,status){if(!Object.hasOwn(statusLabels,status))return;state.dayStatus[id]=status;if(status==='done')state.dayDoneAt[id]=state.dayDoneAt[id]||today();else delete state.dayDoneAt[id];save();render();renderDay()}
function openDay(id){if(!ID_SET.has(id))return;const dialog=$('#dayDialog');if(!dialog.open){returnFocus=document.activeElement;dialog.showModal()}selectedDay=id;editing=false;renderDay();$('#dayContent').scrollTop=0}
function closeDay(){const dialog=$('#dayDialog');if(dialog.open)dialog.close()}
function renderDay(){
  if(!selectedDay||!$('#dayDialog').open)return;
  const base=BY_ID[selectedDay],d=effective(base),s=stateStatus(d.id);
  $('#dayMeta').textContent=d.id+' · '+d.quarter+' · '+d.month+' · '+dateVN(sched[d.id]);
  $('#dayTitle').textContent=d.title;
  const editForm='<form id="editDayForm" class="settings-card"><label class="field">Tiêu đề<input required name="title" value="'+esc(d.title)+'"></label><label class="field">Mục tiêu<textarea name="objective">'+esc(d.objective)+'</textarea></label><label class="field">Bài tập<textarea name="exercise" rows="7">'+esc(d.exercise)+'</textarea></label><label class="field">Code hint<textarea name="codeHint" rows="7" class="mono">'+esc(d.codeHint)+'</textarea></label><label class="field">Tài liệu (mỗi dòng: tiêu đề | URL)<textarea name="readings" rows="6">'+esc(d.readings.map(r=>r.title+(r.url?' | '+r.url:'')).join('\n'))+'</textarea></label><div class="tags"><button type="submit" class="primary">Lưu chỉnh sửa</button><button type="button" class="secondary" id="cancelEdit">Hủy</button><button type="button" class="danger" id="resetDayEdit">Khôi phục gốc</button></div></form>';
  $('#dayContent').innerHTML=editing?editForm:
  '<div class="row-between"><div class="tags">'+statusPill(d.id)+pill(d.type)+pill(est(base)+' phút')+pill(d.stack)+'</div><button class="secondary" id="editDay">Chỉnh sửa</button></div>'+
  '<section><h3>Mục tiêu</h3><p>'+esc(d.objective)+'</p></section>'+
  '<section><h3>Tài liệu đọc</h3><div class="checklist" style="margin:0">'+d.readings.map(r=>'<label><input type="checkbox" data-check="readingChecks" data-key="'+esc(r.id)+'" '+(state.readingChecks[r.id]?'checked':'')+'><span>'+readLink(r)+'</span></label>').join('')+'</div></section>'+
  '<section><h3>Bài tập &amp; Definition of Done</h3><div class="block-note preline">'+esc(d.exercise)+'</div></section>'+
  '<section><div class="row-between"><h3>Code hint · W'+pad(d.week)+'</h3><button class="secondary" id="copyCode">Sao chép</button></div><pre><code>'+esc(d.codeHint||'Không có code hint.')+'</code></pre></section>'+
  '<section><h3>Tiến độ cá nhân</h3><div class="form-grid"><label class="field">Trạng thái<select id="drawerStatus">'+options(Object.entries(statusLabels),s)+'</select></label><label class="field">Số phút đã học<input id="drawerMinutes" type="number" min="0" max="100000" value="'+esc(state.dayMinutes[d.id]??'')+'" placeholder="Chưa ghi nhận"></label><label class="field">Ngày hoàn thành<input id="drawerDoneAt" type="date" value="'+esc(state.dayDoneAt[d.id]||'')+'"></label><label class="field">Ngày học riêng<input id="drawerOverride" type="date" value="'+esc(state.scheduleConfig.customDateOverrides[d.id]||'')+'"></label></div><label class="field">Ghi chú học tập / điểm cần cải thiện<textarea id="drawerNotes" placeholder="Ghi lại kết quả thực hành, câu hỏi còn vướng…">'+esc(state.dayNotes[d.id]||'')+'</textarea></label><small>Tiến độ và ghi chú tự lưu trên thiết bị.</small></section>';
  const idx=DAYS.findIndex(x=>x.id===d.id);
  $('#dayFooter').innerHTML='<div class="tags"><button class="secondary" data-adjacent="-1" '+(idx===0?'disabled':'')+'>← Trước</button><button class="secondary" data-adjacent="1" '+(idx===DAYS.length-1?'disabled':'')+'>Sau →</button></div><button class="primary" id="markDone" '+(editing?'disabled':'')+'>'+(s==='done'?'Đánh dấu chưa học':'✓ Đánh dấu hoàn thành')+'</button>';
}
function moveDay(delta){if(editing&&!confirm('Bỏ những chỉnh sửa chưa lưu?'))return;const i=DAYS.findIndex(d=>d.id===selectedDay)+delta;if(i>=0&&i<DAYS.length)openDay(DAYS[i].id)}
function openSearch(){const d=$('#searchDialog');if(!d.open){d.showModal();$('#searchInput').value='';renderSearch();$('#searchInput').focus()}}
function renderSearch(){
  const q=$('#searchInput').value.trim(), el=$('#searchResults');
  if(!q){el.innerHTML='<div class="search-group">Điều hướng nhanh</div>'+Object.entries(labels).map(([k,l])=>'<button class="search-result" data-search-route="'+k+'">'+esc(l)+'</button>').join('')+'<div class="search-group">Gợi ý</div><small style="padding:12px;display:block">Nhập từ khóa như PostgreSQL, Kafka hoặc W01-D1.</small>';return}
  const ds=DAYS.filter(d=>match(effective(d),q)), resources=Object.values(READING_CATALOG).filter(r=>norm(r.title).includes(norm(q)));
  const qs=QUARTERS.filter(x=>norm(x.title+' '+x.id+' '+x.desc).includes(norm(q)));
  const ms=MONTHS.filter(x=>norm(x.title+' '+x.id+' '+x.mp).includes(norm(q)));
  const result=(title,desc,attrs)=>'<button class="search-result" '+attrs+'><strong>'+esc(title)+'</strong><small>'+esc(desc)+'</small></button>';
  el.innerHTML=(ds.length?'<div class="search-group">Bài học · '+ds.length+' kết quả (tối đa 30)</div>'+ds.slice(0,30).map(d=>result(effective(d).title,d.id+' · '+d.stack,'data-search-day="'+d.id+'"')).join(''):'')+
  (qs.length?'<div class="search-group">Quý</div>'+qs.map(x=>result(x.title,x.id+' · '+x.weeks,'data-search-route="quarters/'+x.id+'"')).join(''):'')+
  (ms.length?'<div class="search-group">Mini Projects</div>'+ms.map(x=>result(x.mp,x.id+' · '+x.weeks,'data-search-route="projects/'+x.id+'"')).join(''):'')+
  (resources.length?'<div class="search-group">Tài liệu</div>'+resources.map(r=>'<div class="search-result">'+readLink(r)+'</div>').join(''):'')||
  '<div class="empty">Không tìm thấy kết quả.</div>';
}
async function copyText(t){try{await navigator.clipboard.writeText(t);toast('Đã sao chép code.')}catch{const a=document.createElement('textarea');a.value=t;$('#dayDialog').append(a);a.select();let ok=false;try{ok=document.execCommand('copy')}catch{}a.remove();toast(ok?'Đã sao chép code.':'Không thể sao chép tự động. Hãy chọn và sao chép khối code.')}}
function exportBackup(){const blob=new Blob([JSON.stringify(state,null,2)],{type:'application/json'}), u=URL.createObjectURL(blob), a=document.createElement('a');a.href=u;a.download='sys_db_roadmap_backup_'+today()+'.json';a.click();setTimeout(()=>URL.revokeObjectURL(u),1000);toast('Đã xuất bản sao lưu.')}
function syncSchedule(){calendarInitialized=false;save();render();if(selectedDay)renderDay()}
document.addEventListener('click',e=>{
  const b=e.target.closest('button');if(!b||b.disabled)return;const id=b.id, data=b.dataset;
  if(data.day){openDay(data.day);return}
  if(data.searchDay){$('#searchDialog').close();openDay(data.searchDay);return}
  if(data.searchRoute){$('#searchDialog').close();if(data.searchRoute==='projects')projectFilter='ALL';go(data.searchRoute);return}
  if(data.quarterWeeks){weekFilters.quarter=data.quarterWeeks;weekFilters.query='';go('weeks');return}
  if(data.monthDays){dayFilters={quarter:'ALL',month:data.monthDays,week:'ALL',status:'ALL',query:''};pageIndex=1;go('days');return}
  if(data.pageStep){pageIndex+=Number(data.pageStep);render();window.scrollTo(0,0);return}
  if(data.calStep){const [y,m]=calendarMonth.split('-').map(Number);calendarMonth=ymd(new Date(y,m-1+Number(data.calStep),1,12)).slice(0,7);render();return}
  if(Object.hasOwn(data,'calToday')){calendarMonth=today().slice(0,7);render();return}
  if(data.adjacent){moveDay(Number(data.adjacent));return}
  switch(id){
    case 'themeToggle':state.theme=state.theme==='dark'?'light':'dark';save();applyTheme();break;
    case 'menuToggle':$('#sidebar').classList.add('open');$('#mobileOverlay').hidden=false;b.setAttribute('aria-expanded','true');break;
    case 'mobileOverlay':closeMobile();break;
    case 'openSearch':openSearch();break;
    case 'closeSearch':$('#searchDialog').close();break;
    case 'closeDay':if(!editing||confirm('Bỏ chỉnh sửa chưa lưu?'))closeDay();break;
    case 'editDay':editing=true;renderDay();break;
    case 'cancelEdit':editing=false;renderDay();break;
    case 'resetDayEdit':if(confirm('Khôi phục nội dung bài học gốc?')){delete state.dayEdits[selectedDay];save();editing=false;render();renderDay()}break;
    case 'markDone':setStatus(selectedDay,stateStatus(selectedDay)==='done'?'todo':'done');break;
    case 'copyCode':copyText(effective(BY_ID[selectedDay]).codeHint);break;
    case 'clearFilters':dayFilters={quarter:'ALL',month:'ALL',week:'ALL',status:'ALL',query:''};pageIndex=1;render();break;
    case 'clearAnchor':state.scheduleConfig.rescheduleAnchor=null;syncSchedule();break;
    case 'clearOverrides':if(confirm('Xóa tất cả ngày học điều chỉnh riêng?')){state.scheduleConfig.customDateOverrides={};syncSchedule()}break;
    case 'exportBackup':exportBackup();break;
    case 'importBackup':$('#importFile').click();break;
    case 'resetAll':if(confirm('Bạn đã sao lưu chưa? Thao tác này xóa toàn bộ tiến độ và lịch cá nhân.')){state=defaultState();calendarInitialized=false;save();applyTheme();render();toast('Đã đặt lại tracker.')}break;
  }
});
$('#dayDialog').addEventListener('close',()=>{selectedDay=null;editing=false;returnFocus?.focus?.();returnFocus=null});
$('#dayDialog').addEventListener('cancel',e=>{if(editing&&!confirm('Bỏ chỉnh sửa chưa lưu?'))e.preventDefault()});
$('#searchDialog').addEventListener('click',e=>{if(e.target===$('#searchDialog'))$('#searchDialog').close()});
document.addEventListener('keydown',e=>{if((e.ctrlKey||e.metaKey)&&e.key.toLowerCase()==='k'){e.preventDefault();if(!$('#dayDialog').open)openSearch()}if($('#dayDialog').open&&!['INPUT','TEXTAREA','SELECT'].includes(document.activeElement.tagName)){if(e.key==='ArrowLeft')moveDay(-1);if(e.key==='ArrowRight')moveDay(1)}});
document.addEventListener('input',e=>{
  const t=e.target;
  switch(t.id){
    case 'searchInput':renderSearch();break;
    case 'dayQuery':dayFilters.query=t.value;pageIndex=1;rerenderWithFocus(t.id);break;
    case 'weekQuery':weekFilters.query=t.value;rerenderWithFocus(t.id);break;
    case 'resourceQuery':resourceQuery=t.value;rerenderWithFocus(t.id);break;
    case 'drawerNotes':state.dayNotes[selectedDay]=t.value;save();break;
  }
});
document.addEventListener('change',async e=>{
  const t=e.target;
  if(t.dataset.check&&['qChecks','mpChecks','readingChecks'].includes(t.dataset.check)){
    state[t.dataset.check][t.dataset.key]=t.checked;save();
    if(t.dataset.check!=='readingChecks'){const scroll=window.scrollY;render();window.scrollTo(0,scroll);$$('[data-check]').find(el=>el.dataset.check===t.dataset.check&&el.dataset.key===t.dataset.key)?.focus()}
    return;
  }
  const filterFields={dayQuarter:'quarter',dayMonth:'month',dayWeek:'week',dayStatusFilter:'status'};
  if(filterFields[t.id]){dayFilters[filterFields[t.id]]=t.value;pageIndex=1;render();return}
  switch(t.id){
    case 'weekQuarter':weekFilters.quarter=t.value;render();break;
    case 'projectFilter':projectFilter=t.value;render();break;
    case 'drawerStatus':setStatus(selectedDay,t.value);break;
    case 'drawerMinutes':if(t.value==='')delete state.dayMinutes[selectedDay];else if(Number(t.value)>=0&&Number(t.value)<=100000)state.dayMinutes[selectedDay]=Number(t.value);else{toast('Số phút không hợp lệ.');return}save();render();break;
    case 'drawerDoneAt':if(t.value&&validDate(t.value)){state.dayDoneAt[selectedDay]=t.value;state.dayStatus[selectedDay]='done';save();render();renderDay()}else if(!t.value){delete state.dayDoneAt[selectedDay];save()}break;
    case 'drawerOverride':if(t.value&&validDate(t.value))state.scheduleConfig.customDateOverrides[selectedDay]=t.value;else delete state.scheduleConfig.customDateOverrides[selectedDay];syncSchedule();break;
    case 'importFile':{
      const file=t.files[0];if(!file)return;
      try{if(file.size>15*1024*1024)throw Error('File lớn hơn 15 MB.');const raw=JSON.parse(await file.text()),next=sanitize(raw,true);if(!confirm('Nhập backup và THAY THẾ dữ liệu hiện tại?')){t.value='';return}state=next;save();calendarInitialized=false;applyTheme();render();toast('Đã nhập bản sao lưu.')}catch(err){toast('Không thể nhập: '+err.message);t.value=''}break;
    }
  }
});
document.addEventListener('submit',e=>{
  const form=e.target, fd=new FormData(form);if(!['scheduleForm','anchorForm','editDayForm'].includes(form.id))return;e.preventDefault();
  if(form.id==='scheduleForm'){
    const studyDays=fd.getAll('studyDay').map(Number),blackout=String(fd.get('blackout')).split(/[\s,;]+/).filter(Boolean);
    if(!studyDays.length){toast('Chọn ít nhất một ngày học trong tuần.');return}
    if(!validDate(fd.get('startDate'))||blackout.some(x=>!validDate(x))){toast('Kiểm tra định dạng ngày YYYY-MM-DD.');return}
    Object.assign(state.scheduleConfig,{startDate:fd.get('startDate'),studyDays,pace:fd.get('pace'),blackoutDates:[...new Set(blackout)].sort()});syncSchedule();toast('Đã cập nhật lịch.');
  }else if(form.id==='anchorForm'){
    if(!validDate(fd.get('date'))||!ID_SET.has(fd.get('dayId'))){toast('Ngày hoặc bài học không hợp lệ.');return}
    state.scheduleConfig.rescheduleAnchor={dayId:fd.get('dayId'),date:fd.get('date')};syncSchedule();toast('Đã dời lịch.');
  }else if(form.id==='editDayForm'){
    const d=effective(BY_ID[selectedDay]),readings=String(fd.get('readings')).split('\n').map(x=>x.trim()).filter(Boolean).map((line,i)=>{const [title,...parts]=line.split(' | '),u=parts.join(' | ').trim(), prior=d.readings.find(r=>r.title===title&&r.url===u);return {id:prior?.id||selectedDay+'_edit'+Date.now()+'_'+i,title:title.trim(),url:u}});
    state.dayEdits[selectedDay]={title:String(fd.get('title')).trim()||d.title,objective:String(fd.get('objective')),exercise:String(fd.get('exercise')),codeHint:String(fd.get('codeHint')),readings};
    save();editing=false;render();renderDay();toast('Đã lưu nội dung bài học.');
  }
});
document.addEventListener('toggle',e=>{const t=e.target;if(t.matches?.('details[data-week]')){state.collapsedWeeks[t.dataset.week]=!t.open;save()}},true);
window.addEventListener('hashchange',navigate);
applyTheme();navigate();
})();
