import os,sys,re,glob,json
from PIL import Image,ImageOps
from concurrent.futures import ThreadPoolExecutor
src,out=sys.argv[1],sys.argv[2]
os.makedirs(out,exist_ok=True);jobs=[]
slug=lambda s:re.sub(r'[^a-z0-9]+','-',s.lower()).strip('-')
for f in glob.glob(src+'/product-images/*'): jobs.append((f,'p-'+slug(os.path.basename(f).split('_')[0]),1200))
for f in glob.glob(src+'/partner_images/*'): jobs.append((f,'partner-'+slug(os.path.basename(f).split('.')[0]),500))
for a,b in {'Static-images/Hero2.jpg':'tubes','Static-images/Hero3.jpg':'worker','Static-images/contact.jpg':'hall','Static-images/h1_hero.jpg':'press','Static-images/handshake.jpg':'line','Static-images/news.jpg':'plate','static-images/about-img.jpg':'aerial','static-images/esg.jpg':'esg','videos/allproducts.jpg':'coils','news-images/news_6519324fea6f9.jpeg':'news-esg'}.items(): jobs.append((src+'/'+a,b,1920))
def go(j):
    f,n,m=j;im=Image.open(f);im.draft('RGB',(m*2,m*2));im=ImageOps.exif_transpose(im)
    if im.mode!='RGB':
        im=im.convert('RGBA');bg=Image.new('RGBA',im.size,'#fff');bg.alpha_composite(im);im=bg.convert('RGB')
    im.thumbnail((m,m),Image.LANCZOS);im.save(f'{out}/{n}.webp',quality=82,method=5);return n,im.size
with ThreadPoolExecutor(6) as e: r=dict(e.map(go,jobs))
json.dump(r,open(os.path.dirname(os.path.abspath(__file__))+'/sizes.json','w'),indent=0)
print(len(r))
