# Filme video.html image par image en 8 segments (ffmpeg requis).
# Usage : python3 seg.py 0 1 2 3 4 5 6 7   puis voir README (assemblage + musique)
import asyncio,sys,subprocess,os
from pathlib import Path
os.chdir(Path(__file__).resolve().parent)
from playwright.async_api import async_playwright
SEGS=[(0,4.6),(4.6,9.0),(9.0,14.5),(14.5,19.5),(19.5,24.5),(24.5,29.5),(29.5,33.8),(33.8,40.0)]
async def main(ids):
    async with async_playwright() as p:
        b=await p.chromium.launch(); pg=await b.new_page(viewport={'width':1080,'height':1920})
        await pg.goto((Path('video.html').resolve()).as_uri()); await pg.wait_for_timeout(600)
        for i in ids:
            a,z=SEGS[i]; f0,f1=round(a*30),round(z*30)
            tmp=f'seg{i}.tmp.mp4'
            ff=subprocess.Popen(['ffmpeg','-y','-loglevel','error','-f','image2pipe','-framerate','30','-c:v','mjpeg','-i','-','-c:v','libx264','-crf','18','-preset','veryfast','-pix_fmt','yuv420p','-r','30',tmp],stdin=subprocess.PIPE)
            for n in range(f0,f1):
                await pg.evaluate(f"render({n/30})")
                ff.stdin.write(await pg.screenshot(type='jpeg',quality=92))
            ff.stdin.close(); rc=ff.wait()
            if rc==0: os.replace(tmp,f'seg{i}.mp4'); print('seg',i,'ok',f1-f0,flush=True)
        await b.close()
asyncio.run(main([int(x) for x in sys.argv[1:]]))
