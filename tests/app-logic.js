const t=globalThis.TEST;
function check(c,m){if(!c)throw new Error(m); print('PASS '+m)}
check(t.DAYS.length===420,'420 ngày');
check(t.stats().done===0 && t.stats().projects===0,'trạng thái ban đầu');
for(const f of ['overview','quarterPage','projectPage','weekPage','dayPage','calendarPage','resourcePage','settingsPage']){const html=t[f]();check(typeof html==='string' && html.length>400,f+' render HTML')}
check((t.overview().match(/class="todo" data-day=/g)||[]).length===420,'heatmap 420 ô');
let s=t.defaultState();s.dayStatus['W01-D1']='done';s.dayMinutes['W01-D1']=120;s.qChecks.q1_a1=true;s.mpChecks.M01_0=true;s.dayNotes['W01-D1']='test';t.setState(t.sanitize(s,true));
check(t.stats().done===1 && t.stats().actual===2 && t.stats().gates===1,'thống kê tiến độ và thời gian');
for(let n=1;n<=7;n++)s.dayStatus['W01-D'+n]='done';
for(let i=0;i<3;i++)s.mpChecks['M01_'+i]=true;
t.setState(t.sanitize(s,true));check(t.stats().weeks===1&&t.stats().projects===1,'nghiệm thu tuần và dự án');
s.scheduleConfig.startDate='2026-11-02';s.scheduleConfig.studyDays=[1,3,5];s.scheduleConfig.blackoutDates=['2026-11-04'];t.setState(t.sanitize(s,true));let map=t.computeSchedule();check(map['W01-D1']==='2026-11-02'&&map['W01-D2']==='2026-11-06','ngày nghỉ và thứ học');
s.scheduleConfig.rescheduleAnchor={dayId:'W01-D2',date:'2026-11-09'};t.setState(t.sanitize(s,true));map=t.computeSchedule();check(map['W01-D2']==='2026-11-09','dời lịch');
check(t.url('javascript:alert(1)')===''&&t.esc('<script>')==='&lt;script&gt;','lọc URL và HTML');
check(t.match(t.BY_ID['W01-D1'],'cai dat'),'tìm kiếm không dấu');
let rejected=false;try{t.sanitize({anything:true},true)}catch(e){rejected=true}check(rejected,'khước từ backup không hợp lệ');
print('ALL PASS');
