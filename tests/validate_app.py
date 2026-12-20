"""Smoke test logic và HTML render bằng DOM giả. Cần Node.js hoặc JavaScriptCore (macOS)."""
from pathlib import Path
import shutil
import subprocess
import tempfile
p = Path(__file__).resolve().parents[1]
source = (p / 'assets/app.js').read_text(encoding='utf-8')
# Expose test API only in temporary copy; production app remains unchanged.
marker = 'applyTheme();navigate();'
assert marker in source
source = source.replace(marker, marker + '''
window.TEST={DAYS,BY_ID,QUARTERS,MONTHS,WEEKS_META,stats,pct,computeSchedule,defaultState,sanitize,effective,esc,url,match,overview,quarterPage,projectPage,weekPage,dayPage,calendarPage,resourcePage,settingsPage,setState(s){state=s;sched=computeSchedule()},getState(){return state}};
''')
jsc = Path('/System/Library/Frameworks/JavaScriptCore.framework/Versions/A/Helpers/jsc')
node = shutil.which('node')
with tempfile.TemporaryDirectory() as tmp:
    combined = Path(tmp) / 'bento-app-tests.js'
    prefix = (p/'tests/mock-dom.js').read_text(encoding='utf-8')
    data = (p/'assets/roadmap-data.js').read_text(encoding='utf-8')
    suffix = (p/'tests/app-logic.js').read_text(encoding='utf-8')
    if jsc.exists():
        combined.write_text(prefix+'\n'+data+'\n'+source+'\n'+suffix, encoding='utf-8')
        # One script uses globalThis.TEST explicitly to keep the test harness portable.
        subprocess.run([str(jsc), str(combined)], check=True)
    elif node:
        combined.write_text('var print = console.log;\n'+prefix+'\n'+data+'\n'+source+'\n'+suffix, encoding='utf-8')
        subprocess.run([node, str(combined)], check=True)
    else:
        raise SystemExit('Cần Node.js hoặc JavaScriptCore để chạy smoke test.')
