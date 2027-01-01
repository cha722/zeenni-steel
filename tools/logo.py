"""The existing Zeenni Steel logo, rebuilt as exact vectors from measurements of the original PNG."""
import os,json
ROOT=os.path.dirname(os.path.dirname(os.path.abspath(__file__)));RED,INK,WHITE='#C3262E','#14171A','#FFFFFF'
# emblem: three pieces, outer radius 180, inner radius 131.5
E=['M17.6 257.6A180 180 0 0 1 52.9 52.6A180 180 0 0 1 326.9 74.7L103.4 157.8L101.2 108L234.2 59.6A131.5 131.5 0 0 0 64.2 242.2Z',
 'M253.8 132.6L104.3 184.6L106 228L255.6 175.8Z',
 'M296.4 117.4L342.6 101.7A180 180 0 0 1 307.5 307.2A180 180 0 0 1 31.2 280L258.7 198.8L260.9 248.6L124 298.4A131.5 131.5 0 0 0 296.4 117.4Z']
def poly(p):return 'M'+'L'.join(f'{x:g} {y:g}' for x,y in p)+'Z'
t,b=82.6,274.6
def Eb(x,w,h,y0,y1,s,m0,m1):return [(x,y0),(x+w,y0),(x+w,y0+h),(x+s,y0+h),(x+s,m0),(x+w-(0),m0),(x+w,m1),(x+s,m1),(x+s,y1-h),(x+w,y1-h),(x+w,y1),(x,y1)]
Nn=lambda x:[(x,t),(x+45,t),(x+160.5,210.5),(x+160.5,t),(x+205.2,t),(x+205.2,b),(x+160.3,b),(x+45,146),(x+45,b),(x,b)]
W=[poly([(385.6,t),(587.2,t),(587.2,127),(459.2,229.8),(591.7,229.8),(591.7,b),(385.6,b),(385.6,229.4),(515.4,127.6),(385.6,127.6)]),
 poly(Eb(613.6,211.9,45,t,b,45,156,201)),poly(Eb(860.5,212,45,t,b,45,156,201)),poly(Nn(1101.1)),poly(Nn(1335.1)),poly([(1571.2,t),(1615.7,t),(1615.7,b),(1571.2,b)])]
def se(x,w):return [(x,320.8),(x+w-.9,320.8),(x+w-.9,332),(x+12.6,332),(x+12.6,345),(x+w-5.5,345),(x+w-5.5,356.2),(x+12.6,356.2),(x+12.6,370),(x+w,370),(x+w,381.5),(x,381.5)]
Ss=json.load(open(ROOT+'/tools/logo-s.json'))
ST=[Ss,poly([(1383.5,320.8),(1437.6,320.8),(1437.6,332.2),(1416.6,332.2),(1416.6,381.5),(1404,381.5),(1404,332.2),(1383.5,332.2)]),poly(se(1451.2,48)),poly(se(1515.2,48.2)),poly([(1579.3,320.8),(1591.8,320.8),(1591.8,370),(1624.2,370),(1624.2,381.5),(1579.3,381.5)])]
def main():
    os.makedirs(ROOT+'/brand',exist_ok=True)
    p=lambda ds,c:''.join(f'<path fill="{c}" d="{d}"/>' for d in ds)
    def save(n,w,h,body,x=0,y=0):open(f'{ROOT}/brand/{n}.svg','w').write(f'<svg xmlns="http://www.w3.org/2000/svg" viewBox="{x:g} {y:g} {w:g} {h:g}" role="img" aria-label="Zeenni Steel">{body}</svg>\n')
    for n,e,c in(('color',RED,INK),('reverse',RED,WHITE),('black',INK,INK),('white',WHITE,WHITE)):
        save('logo-'+n,1625,383,p(E,e)+p(W+ST,c));save('emblem-'+n,360,360,p(E,e))
        save('wordmark-'+n,1616,360,p(E,e)+p(W,c))
    save('icon',400,400,f'<rect x="-20" y="-20" width="400" height="400" fill="#fff"/>'+p(E,RED),-20,-20)
    json.dump(E,open(ROOT+'/tools/emblem.json','w'))
if __name__=='__main__':main()
