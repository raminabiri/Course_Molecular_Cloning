"""Public URL availability only. No lesson text, credentials or student data sent."""
from concurrent.futures import ThreadPoolExecutor
from pathlib import Path
import json, re, urllib.request, urllib.parse
from urllib.error import HTTPError

def probe(url):
    target=url
    if 'youtube.com/' in url or 'youtu.be/' in url:
        target='https://www.youtube.com/oembed?format=json&url='+urllib.parse.quote(url,safe='')
    elif url.startswith('https://doi.org/'):
        target=url.replace('doi.org/', 'api.crossref.org/works/')
    try:
        with urllib.request.urlopen(urllib.request.Request(target,headers={'User-Agent':'CourseReferenceCheck/1.0'}),timeout=10) as res:
            title=''
            if target!=url:
                data=json.load(res)
                title=data['title'] if 'oembed' in target else data['message']['title'][0]
            return url,[res.status,title]
    except HTTPError as e:
        return url,[e.code,'']
    except Exception as e:
        return url,[type(e).__name__,'']

if __name__=='__main__':
    files=[Path('FOUNDATIONS.md'),*sorted(Path('modules').glob('phase-*.md'))]
    urls=sorted(set(re.findall(r'\]\((https?://(?:[^()\s]|\([^()]*\))+)', '\n'.join(p.read_text() for p in files))))
    with ThreadPoolExecutor(5) as pool:
        results=dict(pool.map(probe,urls))
    Path('audit/responses.json').write_text(json.dumps(results,ensure_ascii=False,indent=2)+'\n')
