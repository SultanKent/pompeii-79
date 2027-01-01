from pathlib import Path
import shutil, subprocess, sys, tempfile
here=Path(__file__).resolve().parent
with tempfile.TemporaryDirectory() as temp:
    base=Path(temp)
    for p in (here/'build').iterdir():
        if p.is_file(): shutil.copyfile(p,base/p.name)
    shutil.copytree(here/'public',base/'trial74')
    shutil.copytree(here/'build'/'original',base/'trial74',dirs_exist_ok=True)
    subprocess.run([sys.executable,'-B','build75.py','--verify'],cwd=base,check=True)
    subprocess.run([sys.executable,'-B',here/'start.py','--test'],cwd=here,check=True)
