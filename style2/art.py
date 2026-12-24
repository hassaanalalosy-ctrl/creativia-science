# 2D cut-outs (thick brown outline, flat colour, one shadow tone) -> transparent PNG
import subprocess,os
os.chdir(os.path.join(os.path.dirname(os.path.abspath(__file__)),'art'))
K='#2B1A20'
def tube(d,c,w=40,o=13,sh=None):
    s=f'<path d="{d}" fill="none" stroke="{K}" stroke-width="{w+2*o}" stroke-linecap="round" stroke-linejoin="round"/><path d="{d}" fill="none" stroke="{c}" stroke-width="{w}" stroke-linecap="round" stroke-linejoin="round"/>'
    return s
def P(d,f,w=13,x=''): return f'<path d="{d}" fill="{f}" stroke="{K}" stroke-width="{w}" stroke-linejoin="round" stroke-linecap="round" {x}/>'
def C(x,y,r,f,w=13,ry=None): return f'<ellipse cx="{x}" cy="{y}" rx="{r}" ry="{ry or r}" fill="{f}" stroke="{K}" stroke-width="{w}"/>'
def L(d,w=13,c=K): return f'<path d="{d}" fill="none" stroke="{c}" stroke-width="{w}" stroke-linecap="round" stroke-linejoin="round"/>'
SK,SKS='#EDB183','#D8926A'
def uni(lines,w,c,o=12,extra=''): # several tubes joined into one shape with one outline
    a=''.join(f'<path d="{d}" fill="none" stroke="{K}" stroke-width="{(ww or w)+2*o}" stroke-linecap="round" stroke-linejoin="round"/>' for d,ww in lines); b=''.join(f'<path d="{d}" fill="none" stroke="{c}" stroke-width="{ww or w}" stroke-linecap="round" stroke-linejoin="round"/>' for d,ww in lines); return a+b+extra
def hand(x,y,r=0,s=1,pose='open',flip=1,cuff=True): # classic cartoon hand, one drawn shape: a thumb and three fingers; the wrist is at the bottom
    O=12
    if pose=='open':
        g=P('M-25 58 C-30 44 -46 38 -62 26 C-84 10 -96 -10 -82 -23 C-68 -34 -54 -18 -39 -8 C-41 -30 -57 -60 -55 -82 C-52 -102 -26 -103 -20 -83 C-15 -66 -12 -48 -7 -34 C-8 -56 -11 -80 -7 -100 C-3 -120 26 -120 29 -99 C31 -80 27 -54 25 -33 C32 -48 41 -68 50 -81 C64 -98 88 -84 81 -61 C74 -38 61 -14 55 8 C50 34 36 44 27 58Z',SK,O)
        g+=L('M-34 0 C-26 8 -22 18 -24 30',6,SKS)+L('M4 -14 C14 -8 26 -8 36 -14',6,SKS)
    elif pose=='point':
        g=P('M-24 58 C-42 46 -50 28 -48 6 C-46 -10 -44 -20 -42 -34 L-42 -98 C-42 -122 -8 -122 -8 -98 L-8 -36 C-4 -50 22 -50 26 -32 C34 -44 58 -38 56 -16 C58 20 46 44 26 58Z',SK,O)+L('M-8 -34 L-8 -8 M26 -30 L27 -6',9)
        g+=P('M-46 18 C-40 0 -14 -4 14 -4 C36 -4 38 22 18 26 C0 28 -14 28 -24 36',SK,10)
    elif pose=='grip':
        g=P('M-24 -42 C-48 -44 -54 -20 -42 -15 C-58 -12 -58 12 -43 15 C-55 20 -50 46 -28 44 L8 46 L26 58 C50 44 60 22 57 -6 C54 -34 36 -46 10 -46Z',SK,O)+L('M-42 -15 C-26 -18 -10 -17 2 -13 M-43 15 C-28 13 -12 13 0 15',9)
        g+=P('M42 -30 C36 -60 2 -76 -22 -68 C-44 -60 -38 -36 -18 -39 C-2 -41 10 -36 18 -20',SK,10)
    else:
        g=P('M-24 58 C-46 48 -54 28 -50 4 C-48 -16 -40 -30 -36 -48 C-34 -66 -36 -84 -30 -98 C-22 -114 4 -108 6 -86 C8 -66 2 -52 0 -40 L38 -42 C62 -42 64 -18 50 -14 C68 -10 66 14 50 16 C62 22 58 44 38 44 L26 58Z',SK,O)+L('M50 -14 C36 -17 22 -16 10 -13 M50 16 C36 13 22 13 10 15',9)+L('M0 -40 C-8 -30 -10 -18 -4 -8',8)
    if cuff: g=g+P('M-36 52 C-18 44 18 44 36 52 L35 78 C16 71 -16 71 -35 78Z',PUS,O)
    return f'<g transform="translate({x} {y}) rotate({r}) scale({s*flip} {s})">{g}</g>'
def head(mood='panic'):
    g=C(-172,20,34,SK,13,44)+L('M-182 6 C-166 14 -168 32 -180 38',8,SKS)
    g+=P('M-168 -60 C-172 -190 -80 -232 20 -228 C130 -224 184 -150 180 -20 C178 110 130 176 10 178 C-110 180 -162 110 -168 -60Z',SK)
    g+=f'<path d="M-160 -20 C-158 100 -104 170 8 171 C70 171 110 152 138 118 C60 150 -80 130 -118 -30Z" fill="{SKS}" opacity=".55"/>'
    # hair: a thick swept quiff
    g+=P('M-182 -30 C-206 -170 -130 -262 -10 -262 C30 -300 130 -290 150 -236 C196 -220 206 -160 184 -112 C150 -150 96 -160 40 -150 C-20 -140 -80 -150 -116 -128 C-128 -96 -128 -60 -140 -24 C-152 -14 -170 -14 -182 -30Z','#2F2030')
    g+=L('M-90 -214 C-50 -240 0 -236 30 -226 M40 -262 C80 -262 108 -244 116 -220',9,'#5A4258')
    if mood=='panic':
        g+=C(-34,-36,50,'#fff',12,56)+C(98,-36,46,'#fff',12,54)+f'<circle cx="-18" cy="-28" r="13" fill="{K}"/><circle cx="106" cy="-28" r="13" fill="{K}"/>'
        g+=L('M-92 -118 C-70 -142 -30 -140 -6 -122 M62 -126 C90 -146 124 -138 142 -112',20,'#2F2030')
        g+=P('M-30 92 C-24 60 96 56 104 88 C110 134 80 158 36 158 C-10 158 -34 130 -30 92Z','#7A1E2C')+'<path d="M-14 134 C10 112 70 112 88 130 C76 150 56 152 36 152 C14 152 -4 148 -14 134Z" fill="#F0707A"/><path d="M-22 84 C10 70 70 68 97 84 L95 96 C60 86 10 88 -22 98Z" fill="#fff"/>'
        g+=P('M36 44 C14 28 -34 34 -56 66 C-24 72 8 72 36 62 C64 72 96 70 128 62 C106 32 60 28 36 44Z','#2F2030',8)
        g+=P('M28 -10 C54 -4 66 22 48 36 C34 44 12 40 10 26',SK,11)
        g+=P('M-150 -110 C-176 -70 -170 -44 -148 -44 C-126 -44 -124 -72 -150 -110Z','#9FDCFF',9)
    return g
def svg(n,w,h,b,vb=None):
    open(n+'.svg','w').write(f'<svg xmlns="http://www.w3.org/2000/svg" width="{w}" height="{h}" viewBox="{vb or f"0 0 {w} {h}"}">{b}</svg>')
    open(n+'.html','w').write(f'<body style="margin:0;background:transparent"><svg xmlns="http://www.w3.org/2000/svg" width="{w}" height="{h}" viewBox="{vb or f"0 0 {w} {h}"}">{b}</svg>')
    subprocess.run(['google-chrome','--headless=new','--no-sandbox','--disable-gpu','--hide-scrollbars',f'--screenshot={n}.png',f'--window-size={w},{h}','--default-background-color=00000000',n+'.html'],capture_output=True)
PU,PUS='#8A55E6','#6A39C0'
# --- the cook: arms grow out of the shoulders, one silhouette with the body
def cook():
    T='M392 1110 C380 960 380 860 408 790 C424 742 470 716 530 712 L660 712 C720 716 766 742 782 790 C810 860 810 960 798 1110Z'
    AL='M452 782 C356 806 310 650 314 474'; AR='M738 782 C846 806 920 690 889 566'
    b=''.join(f'<path d="{d}" fill="none" stroke="{K}" stroke-width="92" stroke-linecap="round"/>' for d in (AL,AR))+f'<path d="{T}" fill="{PU}" stroke="{K}" stroke-width="26" stroke-linejoin="round"/>'
    b+=''.join(f'<path d="{d}" fill="none" stroke="{PU}" stroke-width="66" stroke-linecap="round"/>' for d in (AL,AR))+f'<path d="{T}" fill="{PU}"/>'
    b+=f'<path d="M400 1110 C388 980 386 900 404 836 C420 900 440 1000 446 1110Z" fill="{PUS}"/>'+L('M408 838 C420 830 432 820 440 806 M782 838 C770 830 758 820 750 806',11)
    b+=P('M446 1110 L470 872 L720 872 L744 1110Z','#FFF3DC')+L('M472 874 C484 820 500 770 516 718 M718 874 C706 820 690 770 674 718',16)+L('M536 960 L654 960 L650 1036 C620 1050 570 1050 540 1036Z',9)
    hx,hy,r=246,430,-46
    jug=f'<defs><clipPath id="j"><path d="M-212 -96 L-54 -106 L-62 96 C-88 110 -168 110 -194 96Z"/></clipPath></defs><g transform="translate({hx} {hy}) rotate({r})">'+tube('M-62 -72 C62 -96 62 96 -66 70','#CFE6FB',20,11)+P('M-212 -96 L-240 -112 L-54 -106 L-62 96 C-88 110 -168 110 -194 96Z','#E4F3FF')+f'<g clip-path="url(#j)"><g transform="rotate({-r})"><rect x="-400" y="96" width="800" height="400" fill="#4FA8F5"/><rect x="-400" y="96" width="800" height="12" fill="#BFE3FF"/></g></g>'+P('M-212 -96 L-240 -112 L-54 -106 L-62 96 C-88 110 -168 110 -194 96Z','none')+L('M-84 -70 L-90 30',12,'#fff')+'</g>'
    sx,sy=hx-247,hy+95
    st=tube(f'M{sx+6} {sy+2} C{sx-34} {sy+20} {sx-40} {sy+90} {sx-40} {sy+300}','#4FA8F5',26,10)+L(f'M{sx-34} {sy+70} L{sx-38} {sy+260}',7,'#D6EEFF')
    return b+'<g transform="translate(590 540)">'+head()+'</g>'+st+jug+hand(hx+18,hy-18,r,1.0,'grip')+hand(900,476,8,1.05,'open')
svg('cook',1200,1110,cook(),'-150 0 1200 1110')
# --- flames and drops
fl='M20 600 C-40 420 90 380 80 220 C150 260 170 320 176 370 C220 260 190 130 270 20 C300 150 390 190 380 340 C410 310 420 270 418 230 C510 330 560 480 480 600 C360 660 130 660 20 600Z'
svg('fire',540,680,P(fl,'#FF6B2C',15)+'<path d="M80 590 C50 470 140 450 150 370 C200 420 200 460 214 480 C250 420 236 320 280 240 C310 340 360 380 346 460 C380 450 390 420 394 390 C440 460 450 540 420 596 C330 630 170 630 80 590Z" fill="#FFB02E"/><path d="M160 596 C140 520 200 500 214 440 C250 480 256 500 262 520 C290 480 290 440 300 410 C350 480 370 540 340 600 C290 618 200 616 160 596Z" fill="#FFF0A0"/>')
svg('drops',300,360,''.join(P(f'M{x} {y} c{-22*s} {40*s} {-18*s} {62*s} 0 {62*s} c{18*s} 0 {22*s} {-22*s} 0 {-62*s}Z','#6FC0FF',10)+f'<circle cx="{x-5}" cy="{y+40*s}" r="{6*s}" fill="#fff"/>' for x,y,s in [(60,20,1.1),(150,90,1.4),(90,190,1.2),(210,230,1),(240,40,.8)]))
# --- the driver in the car window (window shape clips him)
svg('driver',900,420,f'<defs><clipPath id="c"><path d="M40 380 L150 60 C160 40 180 30 210 30 L640 30 C670 30 690 40 706 60 L860 380Z"/></clipPath></defs><g clip-path="url(#c)"><rect width="900" height="420" fill="#27324F"/><path d="M0 0 H900 V420 H0Z" fill="#3B4C78"/><path d="M60 420 L240 0 L330 0 L150 420Z M380 420 L560 0 L590 0 L410 420Z" fill="#5B70A6"/><rect x="60" y="150" width="150" height="300" rx="50" fill="#6E3B34" stroke="{K}" stroke-width="12"/>'+P('M230 460 C230 360 280 330 340 326 L470 326 C530 336 560 380 566 460Z',PU)+'<g transform="translate(384 218) scale(.66)">'+head()+'</g>'+tube('M520 400 C590 400 620 350 640 300',PU,40)+L('M640 420 C690 360 700 270 670 200',30)+hand(664,268,-10,.86,'grip')+'</g>'+L('M40 380 L150 60 C160 40 180 30 210 30 L640 30 C670 30 690 40 706 60 L860 380Z',18)+L('M596 30 L640 380',16))
svg('splash',900,460,P('M20 440 C40 330 0 260 60 200 C80 250 110 260 130 250 C110 160 160 90 220 40 C226 120 260 170 300 180 C310 110 360 70 420 60 C400 130 430 190 470 210 C500 160 560 140 610 150 C590 200 610 250 640 270 C690 240 740 240 780 260 C750 300 760 330 790 350 C830 350 860 370 890 440Z','#6FBEF7',14)+'<path d="M70 436 C90 360 70 310 90 280 C140 310 170 300 180 260 C180 200 190 160 204 140 C230 220 290 260 330 240 C350 180 360 150 380 130 C390 230 450 280 500 260 C530 230 550 210 570 200 C570 280 620 330 680 320 C700 310 720 300 730 296 C730 360 790 400 830 436Z" fill="#CDEBFF"/>'+C(140,120,16,'#CDEBFF',9)+C(480,70,20,'#CDEBFF',9)+C(690,170,15,'#CDEBFF',9))
# --- germs
def germ(n,c,cs,m):
    import math
    sp=''.join(tube(f'M{250+150*math.cos(a)} {250+150*math.sin(a)} L{250+205*math.cos(a+.08)} {250+205*math.sin(a+.08)}',c,16,9)+C(250+215*math.cos(a+.08),250+215*math.sin(a+.08),17,c,9) for a in [i*math.pi/5+.2 for i in range(10)])
    b=sp+P('M100 250 C90 150 170 90 260 98 C360 100 414 170 404 262 C398 360 330 408 246 404 C156 400 106 340 100 250Z',c,14)+f'<path d="M112 262 C116 340 170 394 246 396 C300 398 340 380 366 350 C290 370 170 350 150 200 C120 220 110 240 112 262Z" fill="{cs}"/>'
    b+=C(205,225,38,'#fff',10,44)+C(305,225,38,'#fff',10,44)
    if m: b+=f'<circle cx="215" cy="236" r="12" fill="{K}"/><circle cx="296" cy="236" r="12" fill="{K}"/>'+L('M160 160 L230 176 M350 160 L284 176',15)+P('M190 306 C220 282 300 282 326 306 C322 350 290 362 256 362 C222 362 194 348 190 306Z','#5A1830',10)+'<path d="M206 304 L222 322 L238 298 L256 318 L274 298 L292 322 L310 304 C280 288 230 288 206 304Z" fill="#fff"/>'
    else: b+=f'<circle cx="205" cy="222" r="11" fill="{K}"/><circle cx="305" cy="222" r="11" fill="{K}"/>'+L('M164 156 C184 146 206 148 220 158 M290 158 C306 146 330 146 346 158',13)+C(256,328,32,'#5A1830',10,40)
    svg(n,500,500,b)
germ('germ1','#9BDB4D','#74B534',0); germ('germ2','#55CFC0','#33A698',1); germ('germ3','#FFC640','#E39F1C',0)
svg('wind',900,300,''.join(f'<path d="{d}" fill="none" stroke="#fff" stroke-width="{w}" stroke-linecap="round" opacity=".9"/>' for d,w in [('M20 90 C260 40 460 130 700 70 C780 50 800 110 750 120',16),('M100 170 C320 130 520 210 860 150',12),('M40 240 C220 210 380 270 560 230 C620 216 640 262 600 268',14)]))

svg('hands',1600,520,''.join(tube(f'M{x} 560 L{x} 420',PU,92,17)+hand(x,270,0,1.75,p) for x,p in [(220,'open'),(610,'point'),(1000,'grip'),(1390,'thumb')]))

for p in ('open','point','grip','thumb'): svg('hand-'+p,320,360,hand(160,210,0,1.5,p))
