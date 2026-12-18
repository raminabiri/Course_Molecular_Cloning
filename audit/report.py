"""Run from repository root after check_urls.py. Keep raw results for reproducibility."""
import csv, json, re
from collections import Counter
from pathlib import Path
from urllib.parse import urlparse

base=Path('audit')
results=json.loads((base/'responses.json').read_text())
files=[Path('FOUNDATIONS.md'),*sorted(Path('modules').glob('phase-*.md'))]
def save(name,header,rows):
    with (base/(name+'.csv')).open('w',encoding='utf-8-sig',newline='') as f:
        writer=csv.writer(f,lineterminator='\n')
        writer.writerow(header.split())
        writer.writerows(rows)

def video(url):
    return bool(re.search(r'youtu\.be|youtube\.com|video-library|/videos?/|how-rnai-works|jove.com/(science-education/)?v/|vimeo.com|khanacademy.org/.*/v/|ibiology.org|multimedia-library|ocw.mit.edu|ndl.iitkgp|snapgene.com/series',url))
lessons=[]
refs=[]
figs=[]
summary=[]
for phase,p in enumerate(files):
    s=p.read_text()
    for label,url in re.findall(r'!\[(.*?)\]\((.*?)\)',s.split('## درس ')[0]): figs.append([str(phase)+'-intro',label,url])
    parts=re.split(r'^## درس ',s,flags=re.M)[1:]
    sizes=[]
    for part in parts:
        body=part.split('\n## ')[0]
        title=body.splitlines()[0]
        code=title.split()[0]
        main,_,sources=body.partition('**منابع همین درس**')
        lead=re.split(r'^\*\*(تمرین|خودسنجی)|^### (کارگاه|تصویر|شکل) ',main,flags=re.M)[0]
        size=len(re.findall(r'[آ-یa-zA-Z]+(?:‌[آ-ی]+)*',lead.split('\n',1)[1]))
        sizes.append(size)
        urls=set()
        for label,url in re.findall(r'\[([^\]\n]+)\]\((https?://(?:[^()\s]|\([^()]*\))+)\)',sources):
            if url in urls: continue
            urls.add(url)
            status,name=results.get(url,['unchecked',''])
            kind='video' if video(url) else 'article' if re.search('doi.org|pubmed.ncbi',url) else 'other'
            refs.append([code,kind,label,url,status,name,'pending'])
        flags=['هدف قابل سنجش','تمرین','پاسخ','خودسنجی درس']
        lessons.append([code,p.name,title,size,*[int(k in main) for k in flags],len(urls),sum(map(video,urls)),sum(results.get(u,[0])[0]!=200 for u in urls),main.count('![')])
        for label,url in re.findall(r'!\[(.*?)\]\((.*?)\)',main): figs.append([code,label,str(p.parent/url)])
    summary.append([phase,len(parts),min(sizes),max(sizes),sum(x<150 for x in sizes)])
save('LESSON_AUDIT','id file title opening_words objective exercise answer self_check urls video_candidates unresolved images',lessons)
save('REFERENCE_AUDIT','lesson kind label url status metadata_title content_review',refs)
save('VIDEO_AUDIT','lesson kind label url status metadata_title playback_review',[r for r in refs if r[1]=='video'])
save('FIGURE_INDEX','lesson caption path',figs)
save('PHASE_SUMMARY','phase lessons shortest_opening longest_opening openings_under_150',summary)
print(len(lessons),len(refs),len(figs),sum(r[-1] for r in summary),Counter(r[1] for r in refs),Counter(v[0] for v in results.values()))
print('video candidates',len(set(r[3] for r in refs if r[1]=='video')))
