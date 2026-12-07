import sys,subprocess,numpy as np,re,os,json
from PIL import Image
from concurrent.futures import ProcessPoolExecutor
n=sys.argv[1]; W,H,Y=1080,220,1330
raw=subprocess.run(['ffmpeg','-v','error','-i',f'{n}/original.mp4','-vf',f'fps=10,crop={W}:{H}:0:{Y}','-f','rawvideo','-pix_fmt','rgb24','-'],capture_output=True).stdout
fr=np.frombuffer(raw,np.uint8).reshape(-1,H,W,3)
os.makedirs(f'{n}/ocr',exist_ok=True)
def ocr(i):
    m=(fr[i].min(axis=2)>200)
    if m.sum()<300: return i,''
    img=Image.fromarray(np.where(m,0,255).astype(np.uint8)); p=f'{n}/ocr/{i:04d}.png'; img.save(p)
    t=subprocess.run(['tesseract',p,'stdout','-l','spa','--psm','7'],capture_output=True,text=True,env={**os.environ,'OMP_THREAD_LIMIT':'1'}).stdout
    return i,re.sub(r'\s+',' ',t).strip()
with ProcessPoolExecutor(4) as ex: res=dict(ex.map(ocr,range(len(fr))))
out=[];prev=None
for i in range(len(fr)):
    if res[i]!=prev: out.append([round(i/10,1),res[i]]); prev=res[i]
json.dump(out,open(f'{n}/caps.json','w'),ensure_ascii=False)
