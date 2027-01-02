# Style 2 sets, rendered once and reused. python3 plates.py <name> [--lo]; writes plates/<name>.jpg
import sys; from bl import *; import bmesh; from mathutils import noise
R=random.Random(7); N=sys.argv[1]; Rm={}
def bump_plane(x,y,z,w,d,m,amp=.03,f=2,n=120):
    bpy.ops.mesh.primitive_grid_add(x_subdivisions=n,y_subdivisions=n,size=1,location=(x,y,z)); o=bpy.context.object; o.scale=(w,d,1); bpy.ops.object.transform_apply(location=False,rotation=False)
    for v in o.data.vertices: v.co.z+=amp*noise.noise(V((v.co.x*f,v.co.y*f,z)))
    return fin(m)
def frame(x,y,z,w,h,c,fr='#8A5A3A'): box(x,y,z,w+.1,.05,h+.1,mat(fr,.5),.015); box(x,y-.03,z,w,.02,h,mat(c,.7),.005)
def books(x,y,z,n,s=1):
    for k in range(n): h=R.uniform(.2,.3)*s; w=R.uniform(.04,.07)*s; box(x+w/2,y,z+h/2,w-.004,.16,h,mat(R.choice(['#C8503E','#E8A62E','#3F7FA8','#4E9A6E','#8A55E6','#F0E2C4','#2F4A7A']),.6),.006); x+=w
    return x
def lamp(x,y,z,e=60,c='#FFD08A',sh='#FFE2B0'): cyl(x,y,z+.02,.09,.03,mat('#D9A24A',.3,.7)); cyl(x,y,z+.17,.015,.3,mat('#D9A24A',.3,.7),0); cyl(x,y,z+.4,.17,.22,mat(sh,.6,em=2.2),.01,r2=.1); light('POINT',x,y-.02,z+.42,e,c,.12)
def plant(x,y,z,s=1):
    cyl(x,y,z+.16*s,.13*s,.32*s,mat('#E07A4A',.6),.02,r2=.17*s)
    for k in range(11): a=k*2.4; t=R.uniform(.2,.7); L=R.uniform(.45,.75)*s; d=V((math.cos(a)*t,math.sin(a)*t,1)).normalized(); q=d.to_track_quat('Z','Y').to_euler(); o=sph(x+d.x*L*.6,y+d.y*L*.6,z+.3*s+d.z*L*.6,.1*s,mat(R.choice(['#3F9A5A','#56B368','#2F8450']),.5),(.9,.25,L*4.2)); o.rotation_euler=q
wood=mat('#A8683E',.5,bump=.12,bs=12); cream=mat('#F6E8CE',.6)
if N=='bed': # straight down on a bed at night
    for i in range(-9,10): box(i*.42,0,-.55,.41,9,.05,mat(R.choice(['#7A4A34','#84523A','#70432E']),.45),.006)
    bump_plane(.1,-.6,-.5,4.3,4.6,mat('#7A5BB0',.95,bump=.6,bs=90),.02,3); bump_plane(.1,-.6,-.485,3.7,4.0,mat('#9A7AD0',.95,bump=.6,bs=90),.02,3)
    box(0,.1,-.2,2.0,3.35,.35,mat('#8A5232',.5,bump=.12,bs=9),.05); box(0,1.86,.1,2.2,.16,.9,mat('#9A5E3A',.45,bump=.12,bs=9),.07); box(0,.1,.05,1.84,3.2,.28,mat('#EDE6F6',.8,bump=.08,bs=30),.12)
    p=sph(0,1.2,.27,.6,mat('#FFF8EE',.8,bump=.06,bs=20),(1.2,.62,.26))
    for x in (-1.5,1.5): box(x,1.45,-.15,.75,.62,.6,mat('#9A5E3A',.45,bump=.12,bs=9),.05)
    lamp_o=cyl(1.5,1.55,.35,.2,.25,mat('#FFE2B0',.6,em=.5),.01,r2=.12); box(-1.55,1.35,.17,.17,.32,.02,mat('#191A24',.2,coat=1),.02); box(-1.55,1.35,.183,.15,.29,.005,mat('#7FB6FF',.3,em=1.4),.01); cyl(-1.32,1.6,.24,.06,.16,mat('#CFE6FF',.05,tr=.8),.005)
    box(1.42,1.28,.19,.24,.3,.05,mat('#C8503E',.6),.01,(0,0,.2))
    for x,r in ((-1.45,.2),(-1.2,.05)): sph(x,-.6,-.45,.16,mat('#E8A62E',.8),(.62,1.35,.5)).rotation_euler=(0,0,r)
    # moonlight through a window grid
    for x in (-.62,0,.62): box(-3.2+x,-1.2,4.2,.05,2.2,.04,mat('#000000'),0)
    for y in (-1.1,0,1.1): box(-3.2,-1.2+y,4.2,1.3,.05,.04,mat('#000000'),0)
    light('AREA',-6.2,-1.6,8.6,900,'#A8C0FF',.5,(0,-.1,0)); light('AREA',0,-1,7,130,'#B8A8FF',4,(0,0,0)); light('POINT',1.5,1.2,.95,45,'#FFC27A',.15); world('#5A60B0',.75); cam((0,-.05,7.4),(0,0,0),43); s.camera.rotation_euler=(0,0,0)
if N=='brain': # the control room inside the head
    bpy.ops.mesh.primitive_uv_sphere_add(segments=128,ring_count=64,radius=4,location=(0,1,1.6)); o=bpy.context.object; o.scale=(1,1.15,1)
    for v in o.data.vertices: c=v.co.normalized(); v.co*=1+.07*math.sin(9*c.x+4*noise.noise(c*2.2))*.7+.05*noise.noise(c*3)
    fin(mat('#FFB4BC',.6,bump=.1,bs=5)); fl=cyl(0,1,-.12,4.4,.2,mat('#7A4BB8',.35,coat=.4),.03); cyl(0,1.4,.02,2.2,.1,mat('#9A6AE0',.35,coat=.4),.03)
    box(0,3.6,2.65,3.0,.25,1.95,mat('#3A2A5E',.4),.12); box(0,3.46,2.65,2.7,.05,1.66,mat('#1C1636',.8),.04)
    for x in (-1.2,1.2): cyl(x,3.7,1.0,.09,1.6,mat('#5A4488',.4,.3))
    box(-1.05,2.2,.55,1.5,.7,1.0,mat('#E9DCF8',.4),.1); box(-1.05,1.95,1.08,1.4,.6,.1,mat('#4A3878',.35),.04,(.35,0,0))
    for i in range(6):
        for j in range(2): sph(-1.6+i*.22,1.86+j*.17,1.12+j*.06,.055,mat(R.choice(['#FF5D6C','#FFC83E','#5ED08A','#5AB0FF']),.3,em=1.6))
    box(1.0,2.1,.62,.7,.45,1.25,mat('#E9DCF8',.4),.08); box(1.0,1.86,.75,.42,.03,.85,mat('#3A2A5E',.4),.03)
    for x,z,c in ((-1.62,3.2,'#5AB0FF'),(-1.62,2.75,'#FF7A8A'),(1.62,3.2,'#FFC83E'),(1.62,2.75,'#5ED08A')):
        cv=D.curves.new('c','CURVE'); cv.dimensions='3D'; cv.bevel_depth=.065; sp=cv.splines.new('BEZIER'); sp.bezier_points.add(1); a,b=sp.bezier_points; q=1 if x>0 else -1; e=q*(2.0+(z-2.7)*.9); a.co=(x*.93,3.6,z); a.handle_right=(x+q*.55,3.55,z+.1); a.handle_left=(x*.8,3.6,z); b.co=(e,3.3,-.1); b.handle_left=(e,3.4,1.6); b.handle_right=(e,3.3,-.6); o=D.objects.new('c',cv); s.collection.objects.link(o); cv.materials.append(mat(c,.35,coat=.5))
    light('AREA',0,-1.5,4.6,330,'#FFE4F0',2.5,(0,2,.8)); light('POINT',0,3.0,2.7,45,'#A890FF',.6); light('AREA',-2.6,-.5,2.6,130,'#FFD0D8',1.5,(0,2,1)); light('AREA',2.6,-.5,2.6,120,'#E0D0FF',1.5,(0,2,1)); world('#FFC4CC',.35); cam((0,-3.6,1.65),(0,2,1.72),33,5.6,2.6)
if N=='dining': # after lunch: the table in front, the sitting room behind
    box(0,4.2,4,12,.1,9,mat('#E99A7A',.85,bump=.08,bs=60),0); box(0,4.13,.35,9,.06,.7,cream,.02); 
    for i in range(-8,9): box(i*.6,2,-.03,.59,8,.05,mat(R.choice(['#C98E5E','#D39A6A','#BE8354']),.4),.005)
    box(-1.55,4.1,2.0,1.7,.1,1.6,cream,.04); box(-1.55,4.05,2.0,1.45,.03,1.35,mat('#BFE4FF',.2,em=1.7),.01); box(-1.55,4.0,2.0,.06,.06,1.35,cream,0); box(-1.55,4.005,2.0,1.45,.06,.062,cream,0)
    for sx in (-2.45,-.65):
        for k in range(6): cyl(sx+(k-2.5)*.09,3.92,1.85,.065,2.1,mat('#2F8F8A',.8),0)
    cyl(-1.55,3.92,2.93,.03,2.5,mat('#D9A24A',.3,.7),.01,(0,math.pi/2,0))
    S=mat('#6A58C8',.85,bump=.15,bs=60); S2=mat('#8372DC',.85,bump=.15,bs=60); box(.9,3.45,.45,2.7,.9,.5,S,.12); box(.9,3.8,.95,2.7,.32,.85,S,.14)
    for x in (.25,1.55): box(x,3.35,.75,1.2,.75,.22,S2,.1)
    for x in (-.55,2.35): box(x,3.4,.68,.32,.95,.6,S,.13)
    box(.15,3.4,1.05,.5,.18,.5,mat('#FFC83E',.8),.12,(-.2,.12,0)); box(1.75,3.4,1.05,.5,.18,.5,mat('#FF7A5A',.8),.12,(-.2,-.15,0))
    frame(.55,4.1,2.2,.62,.8,'#FFF3DC'); frame(1.6,4.1,2.25,.8,.6,'#2F6A78'); card('kreti',.55,4.03,2.2,.42,.5); lamp(2.75,3.6,.95,35); box(2.75,3.6,.47,.6,.5,.95,wood,.03); plant(-2.75,3.6,0,1.7)
    box(0,.35,.93,4.2,1.7,.1,mat('#B06A3C',.32,bump=.1,bs=10,coat=.4),.04); [cyl(x,.9,.45,.06,.9,wood) for x in (-1.8,1.8)]
    cyl(-.02,.25,.985,.95,.012,mat('#F4E6D0',.8,bump=.2,bs=80),.003)
    light('AREA',-4,-.5,3.6,330,'#FFF0D8',2,(0,2,.9)); light('AREA',-1.4,3.7,2.6,45,'#CFEAFF',1.4,(0,0,1)); light('AREA',3.5,-2,3.4,90,'#FFD2B8',2,(0,2,1)); world('#F0DCD0',.5); cam((0,-3.5,1.95),(0,2,1.62),35,5.4,2.2)
if N=='gut': # the gut: a soft tunnel with a lit doorway to the blood
    bpy.ops.mesh.primitive_cylinder_add(vertices=160,radius=2.3,depth=14,location=(0,4,0),rotation=(math.pi/2,0,0),end_fill_type='NOTHING'); o=bpy.context.object; bpy.ops.object.transform_apply(rotation=True); bm=bmesh.new(); bm.from_mesh(o.data); bmesh.ops.subdivide_edges(bm,edges=[e for e in bm.edges if abs(e.verts[0].co.y-e.verts[1].co.y)>1],cuts=180)
    for v in bm.verts: a=math.atan2(v.co.z,v.co.x); r=2.3+.16*math.sin(v.co.y*3.1+.6*math.sin(a*2))+.18*noise.noise(V((math.cos(a),v.co.y*.5,math.sin(a)))); v.co.x=math.cos(a)*r*.95; v.co.z=max(math.sin(a)*r*1.25,-1.45+.05*noise.noise(V((v.co.x*2,v.co.y*2,0))))
    bm.normal_update(); bm.to_mesh(o.data); fin(mat('#F6A08C',.45,bump=.12,bs=6,coat=.3)); vm=[mat('#FFB9A4',.45,coat=.3),mat('#F78F86',.45,coat=.3)]
    for k in range(230):
        a=R.uniform(-.55,3.7); y=R.uniform(-1.2,7.2); r=2.25; x,z=math.cos(a)*r*.95,math.sin(a)*r*1.25
        if z<-1.3: continue
        L=R.uniform(.35,.6); d=V((-x,R.uniform(-.4,.4),-z*.8)).normalized(); q=d.to_track_quat('Z','Y').to_euler(); o=sph(x+d.x*L*.35,y,z+d.z*L*.35,.13,vm[k%2],(1,1,L*3.6)); o.rotation_euler=q
    box(0,7.3,0,6,.3,7,mat('#D9707A',.5,bump=.1,bs=6),0); box(0,7.12,-.15,1.75,.12,2.7,mat('#FFD9A0',.4),.3); box(0,7.04,-.2,1.45,.1,2.45,mat('#FF4A4A',.5,em=1.6),.25)
    for k in range(9): sph(R.uniform(-.5,.5),6.95,R.uniform(-1.2,.85),.13,mat('#C8202E',.4,coat=.4),(1,.4,1))
    light('AREA',0,-1.6,2.0,170,'#FFE8D8',2,(0,3,-.4)); light('POINT',0,6.2,.3,90,'#FF8A7A',.5); light('POINT',-1.2,2.5,1.3,45,'#FFD0A0',.4); light('POINT',1.3,3.8,1.0,35,'#FFA8C8',.4); world('#FFD8CC',.45); cam((0,-4.2,.3),(0,3,.02),33,6.5,2.4)
if N=='living': # evening, sofa straight on
    box(0,3.2,4,12,.1,9,mat('#5E8F9A',.85,bump=.08,bs=60),0); box(0,3.12,.3,9,.06,.6,cream,.02)
    for i in range(-8,9): box(i*.6,1,-.03,.59,8,.05,mat(R.choice(['#A8683E','#B0724A','#9C5E38']),.4),.005)
    cyl(0,.9,.01,2.3,.03,mat('#F0C88A',.95,bump=.6,bs=90),.01); cyl(0,.9,.02,1.9,.03,mat('#E07A5A',.95,bump=.6,bs=90),.01); cyl(0,.9,.03,1.4,.03,mat('#F6E3C0',.95,bump=.6,bs=90),.01)
    S=mat('#F0A83A',.85,bump=.15,bs=60); S2=mat('#F8BC58',.85,bump=.15,bs=60); box(0,2.3,.42,3.5,1.0,.5,S,.13); box(0,2.7,1.0,3.5,.34,1.0,S,.16)
    for x in (-.86,.86): box(x,2.15,.74,1.62,.85,.24,S2,.11); box(x,2.52,1.12,1.6,.2,.72,S2,.12)
    for x in (-1.88,1.88): box(x,2.25,.68,.34,1.05,.72,S,.14)
    frame(-1.2,3.1,2.05,.62,.62,'#F6E3C0'); frame(0,3.1,2.1,.7,.55,'#7A4BD0'); frame(1.2,3.1,2.05,.55,.62,'#E8705A'); card('kreti',0,3.03,2.1,.34,.6)
    lamp(-2.45,2.7,.72,70); box(-2.45,2.7,.36,.6,.55,.72,wood,.03); plant(2.5,2.6,0,1.5); box(0,3.02,1.95,2.6,.26,.05,wood,.01) if 0 else None
    light('AREA',-3,-2,4,190,'#FFDDB0',2.2,(0,2,.8)); light('AREA',3.4,-1,3,70,'#A8B8FF',2,(0,2,1)); light('AREA',0,1.5,4.2,40,'#FFE0B8',1.5,(0,2.8,1)); world('#B8B0C8',.42); cam((0,-4.6,1.65),(0,2,1.58),38,6.6,2.4)
if N=='stage': # a plain set for the infographic moments
    bpy.ops.mesh.primitive_plane_add(size=1,location=(0,0,0)); o=bpy.context.object; o.scale=(20,20,1); fin(mat('#8A6AE0',.6)); box(0,6,6,24,.2,14,mat('#8A6AE0',.6),0); cyl(0,2.2,.12,1.75,.24,mat('#B89CF6',.4,coat=.3),.05); cyl(0,2.2,.3,1.4,.14,mat('#F6EEFF',.4,coat=.3),.04)
    for x,z,r,c in ((-2.0,3.6,.34,'#FFC83E'),(2.1,4.2,.24,'#5ED0C0'),(1.9,1.5,.2,'#FF8A7A'),(-1.95,1.2,.16,'#FFFFFF')): sph(x,3.6,z,r,mat(c,.35,coat=.5))
    light('AREA',-3.5,-2.5,5.5,420,'#FFF0E0',3,(0,2,.8)); light('AREA',4,-1,4,170,'#C8B0FF',3,(0,2,1)); world('#A890F0',.6); cam((0,-5.6,1.9),(0,2,1.85),38,7.8,4)
def tiles(x0,x1,z0,z1,y,s,cs):
    a=x0
    while a<x1:
        z=z0
        while z<z1: box(a+s/2,y,z+s/2,s-.03,.06,s-.03,mat(R.choice(cs),.25,coat=.5),.015); z+=s
        a+=s
if N=='bath': # a bath at night: the tub in front, tiles and a round window behind
    box(0,3.2,4,12,.1,9,mat('#6FB7B0',.8),0); tiles(-3.2,3.2,-.1,3.1,3.1,.4,['#BFE3DC','#CDEBE4','#B2DAD3']); box(0,3.02,3.16,8,.12,.1,mat('#F6E8CE',.5),.02)
    for i in range(-8,9): box(i*.6,1,-.03,.59,8,.05,mat(R.choice(['#E8E2D6','#DCD5C6']),.3,coat=.4),.005)
    cyl(-1.7,2.9,2.9,.035,2.2,mat('#E8C060',.25,.9),0); cyl(-1.7,2.5,4.0,.035,.8,mat('#E8C060',.25,.9),0,(math.pi/2,0,0)); cyl(-1.7,2.1,3.93,.28,.08,mat('#E8C060',.25,.9),.02)
    W=mat('#FBF6EE',.18,coat=1); o=box(0,.9,.62,3.7,1.7,1.15,W,.42); box(0,.9,1.17,3.86,1.86,.14,W,.07); box(0,.9,1.2,3.3,1.3,.12,mat('#8FD8F0',.1,coat=1),.05)
    for x in (-1.5,1.5): sph(x,.1,.1,.17,mat('#E8C060',.25,.9))
    box(2.55,1.9,.35,.7,.6,.7,mat('#A8683E',.5,bump=.12,bs=9),.04); lamp(2.6,1.9,.72,38); plant(-2.6,2.3,0,1.35); card('kreti',.75,-.005,.85,.34,.7)
    light('AREA',-3,-2.5,4.2,230,'#FFE6C4',2.2,(0,2,1)); light('AREA',3.2,-1,4,110,'#A8C8FF',2,(0,2,1.2)); world('#B8D0D8',.5); cam((0,-4.6,1.95),(0,2,1.72),36,6,2.6)
if N=='sink': # the kitchen counter with a sink, seen from the other side
    box(0,4.2,4,12,.1,9,mat('#F0C070',.85,bump=.08,bs=60),0); tiles(-3.6,3.6,1.0,2.3,4.1,.32,['#FFF6E6','#F6EAD4'])
    for i in range(-8,9): box(i*.6,2,-.03,.59,8,.05,mat(R.choice(['#C98E5E','#D39A6A']),.4),.005)
    G=mat('#2F8F8A',.45); box(0,3.75,.5,7,.7,1.0,G,.03); box(0,3.7,1.03,7.1,.85,.08,mat('#B06A3C',.3,coat=.4),.03)
    for x in (-1.75,1.75):
        box(x,3.95,3.35,1.5,.45,1.1,G,.04); box(x,3.71,3.35,1.3,.04,.9,mat('#37A39D',.4),.03); sph(x-(.5 if x>0 else -.5),3.66,3.0,.05,mat('#E8C060',.25,.9))
    box(0,4.12,2.95,1.6,.1,1.5,cream,.04); box(0,4.06,2.95,1.36,.03,1.26,mat('#CFEBFF',.2,em=1.7),.01); box(0,4.02,2.95,.05,.05,1.3,cream,0)
    for k,c in enumerate(['#E8705A','#FFC83E','#3F9A5A']): cyl(-2.1+k*.36,3.75,1.24,.13,.34,mat(c,.4,coat=.4),.03); cyl(-2.1+k*.36,3.75,1.44,.135,.07,mat('#A8683E',.5),.02)
    plant(2.0,3.7,1.05,.8); box(0,3.9,1.28,.01,.01,.01,cream,0)
    box(-1.62,.45,.95,1.9,1.7,.12,mat('#F6EEDF',.3,bump=.05,bs=12,coat=.5),.04); box(1.62,.45,.95,1.9,1.7,.12,mat('#F6EEDF',.3,bump=.05,bs=12,coat=.5),.04); box(0,1.13,.95,1.5,.34,.12,mat('#F6EEDF',.3,coat=.5),.03); box(0,-.27,.95,1.5,.26,.12,mat('#F6EEDF',.3,coat=.5),.03); box(0,.45,.45,5.2,1.5,.86,mat('#E8705A',.5),.04)
    M=mat('#C9D3DE',.25,.8); box(0,.42,.98,1.44,1.14,.05,M,.03); box(0,.42,1.0,1.26,.96,.04,mat('#7C8898',.3,.7),.03); cyl(0,.42,1.025,.07,.02,mat('#2B303C',.4),0)
    light('AREA',-3.6,-2,4.2,300,'#FFF0D8',2.2,(0,2,1)); light('AREA',0,3.6,2.9,40,'#CFEAFF',1.3,(0,0,1)); light('AREA',3.5,-1.5,3.4,110,'#FFD2B8',2,(0,2,1)); world('#F0E0D0',.5); cam((0,-3.7,2.25),(0,2,1.66),35,5.6,2.2)
if N=='roof': # New Year's Eve on a Baghdad roof
    PW=mat('#D9A877',.8,bump=.2,bs=22); box(0,.6,.55,9,.35,1.1,PW,.03); box(0,.6,1.13,9.2,.5,.1,mat('#F0CFA0',.7),.03)
    for x in range(-6,7): box(x*.62,.41,.6,.3,.03,.5,mat('#B98452',.8),.02)
    box(0,-1.5,.0,12,4,.1,mat('#B98A60',.85,bump=.15,bs=14),0)
    cs=['#C98E5E','#D9A877','#B9785A','#E0B88A','#A87A68']
    for row,(y,n,h0) in enumerate([(5,9,1.0),(8,12,1.7),(12,15,2.6)]):
        for k in range(n):
            x=(k-(n-1)/2)*(1.55+row*.12)+R.uniform(-.2,.2); h=h0+R.uniform(0,1.5); w=R.uniform(1.1,1.5); box(x,y,h/2,w,1.4,h,mat(R.choice(cs),.85),.02)
            z=.8
            while z<h-.3:
                for dx in (-.33,.1,.42):
                    if abs(dx)<w/2-.12: box(x+dx,y-.71,z,.2,.03,.28,mat('#FFD27A',.4,em=2.4) if R.random()>.45 else mat('#2A2F5A',.3),.01)
                z+=.55
            if k%3==0: cyl(x+.2,y-.2,h+.22,.2,.42,mat('#8FA3B8',.4,.4),.02)
    mx=2.35; cyl(mx,9.5,2.6,.2,5.2,mat('#E8D2A8',.7),.02); cyl(mx,9.5,4.4,.34,.14,mat('#E8D2A8',.7),.03); sph(mx,9.5,5.4,.3,mat('#2FA8A0',.3,coat=.6),(1,1,1.25)); mm=sph(-3.0,9.8,2.8,1.05,mat('#2FA8A0',.3,coat=.6),(1,1,.95))
    for k in range(110): x=R.uniform(-13,13); z=R.uniform(5,19); sph(x,24,z,R.uniform(.02,.055),mat('#FFFFFF',.4,em=5))
    sph(-3.6,23,14.2,.95,mat('#FFF1C4',.5,em=2.2),(1,.3,1))
    # a string of party bulbs
    for k in range(13): x=-3+k*.5; sph(x,.35,3.05-.35*math.sin((k%6)/6*math.pi)*1.0,.07,mat(['#FF6B6B','#FFD23E','#5ED0FF','#7DE89A'][k%4],.3,em=5))
    card('kreti',-1.05,.375,.62,.36,.7)
    light('AREA',-3,-3,4,150,'#FFD8A8',2,(0,1,1)); light('AREA',4,-1,6,160,'#8FA8FF',3,(0,2,1)); light('AREA',0,3.5,3.4,60,'#FFB070',3,(0,8,1)); world('#26306E',1.0); cam((0,-4.9,2.1),(0,2,2.35),33,6,3.2)
if N=='car': # looking in through the windscreen of a parked car on a cold morning
    s0=mat('#3B4C78',.85,bump=.15,bs=60); s1=mat('#4A5E92',.85,bump=.15,bs=60)
    for x in (-.82,.82): box(x,1.5,1.35,1.15,.32,1.55,s0,.15); box(x,1.34,1.3,.78,.14,1.25,s1,.1); box(x,1.5,2.42,.62,.24,.42,s0,.12)
    box(0,2.8,2.35,3.3,.05,1.0,mat('#CFE6F6',.3,em=1.1),.05); box(0,2.6,1.3,4,.3,1.2,mat('#2E3A5E',.8),.1)
    F=mat('#E8705A',.25,coat=1); I=mat('#2A2C3A',.6)
    box(0,.35,3.02,3.7,1.3,.16,F,.07); [box(q*1.86,.25,2.05,.17,.3,2.2,F,.06,(0,q*.10,0)) for q in (-1,1)]
    box(0,.2,.95,3.6,.75,.2,I,.08); box(0,-.25,.72,4.3,.7,.5,F,.16); box(0,-1.1,.35,4.4,1.6,.75,F,.28); box(0,-1.0,.74,.7,1.2,.03,mat('#D65C48',.25,coat=1),.02)
    for x in (-1.0,0,1.0): box(x,.12,1.07,.5,.2,.06,mat('#14151E',.5),.02)
    cyl(0,.75,2.78,.02,.2,I,0); box(0,.7,2.66,.62,.05,.2,I,.05); None
    [sph(q*1.55,-1.85,.42,.27,mat('#FFF3C4',.2,em=3),(1,.4,1)) for q in (-1,1)]
    bump_plane(0,2,-.05,30,30,mat('#DDE8F4',.9,bump=.2,bs=10),.05,1); 
    for x,y,h in ((-4.2,7,4.4),(-2.2,8,3.4),(2.6,7.5,4.8),(4.6,8,3.8),(.3,9,3.0)): box(x,y,h/2,1.9,1.5,h,mat(R.choice(['#C9A0A8','#A8B8D8','#D8B8A0']),.85),.03)
    light('AREA',-3.5,-4,5,420,'#FFF0E0',3,(0,1,1.5)); light('AREA',4,-2,4,200,'#BFD8FF',3,(0,1,1.5)); light('AREA',0,.3,2.9,28,'#FFE8D0',1.2,(0,1.4,1.4)); world('#BFD6F0',.9); cam((0,-5.6,2.0),(0,1,1.72),38,6.6,4)
# ---- places added 25 Dec 2026 (owner: every scene in a real place of the story, never the same studio)
W3=lambda c,b=.08: mat(c,.85,bump=b,bs=60)
def room3(wall,floor,skirt='#F6E8CE',y=4.2):
    box(0,y,4,12,.1,9,W3(wall),0); box(0,y-.07,.35,9,.06,.7,mat(skirt,.6),.02)
    for i in range(-8,9): box(i*.6,2,-.03,.59,8,.05,mat(R.choice(floor),.4),.005)
def front(top,body,coat=.4): # a counter right in front of us; its back edge is at y 1232 of the picture, so people stand behind it with S.over(name, S.COUNTER)
    box(0,.35,.93,5.2,1.7,.1,mat(top,.32,bump=.08,bs=10,coat=coat),.03); box(0,.38,.42,5.0,1.5,.92,mat(body,.6),.03)
def eye(l1='#FFF0D8',l2='#FFD2B8',w='#F0DCD0',e=1): light('AREA',-4,-.5,3.6,330*e,l1,2,(0,2,.9)); light('AREA',3.5,-2,3.4,110*e,l2,2,(0,2,1)); world(w,.5*e); cam((0,-3.5,1.95),(0,2,1.62),35,5.4,2.4)
def window(x,z,w,h,y,c='#BFE4FF',em=1.7,fr='#F6E8CE'): box(x,y,z,w+.24,.1,h+.24,mat(fr,.5),.04); box(x,y-.05,z,w,.03,h,mat(c,.2,em=em),.01); box(x,y-.09,z,.05,.05,h,mat(fr,.5),0); box(x,y-.085,z,w,.05,.052,mat(fr,.5),0)
def shelf(x,y,z,w,c='#A8683E'): box(x,y,z,w,.32,.06,mat(c,.5,bump=.12,bs=9),.015)
def flask(x,y,z,c,s=1): sph(x,y,z+.13*s,.13*s,mat(c,.12,coat=1,em=.25)); cyl(x,y,z+.3*s,.045*s,.2*s,mat('#E4F4FF',.1,coat=1),.01); cyl(x,y,z+.41*s,.06*s,.03*s,mat('#E4F4FF',.1,coat=1),.01)
if N=='alley': # a street at night, party lights across it
    box(0,8,-.05,3.4,26,.1,mat('#4A4660',.8,bump=.25,bs=30),0); [box(q*2.5,8,.03,1.7,26,.16,mat('#8A7A90',.8,bump=.15,bs=20),.03) for q in (-1,1)]
    for k in range(6): box(0,-1+k*3,.005,.12,1.3,.01,mat('#F6E8CE',.7),0)
    cs=['#C9704E','#D9A05E','#8A5A8E','#4E7A9A','#B8586A','#D98A5A']
    for q in (-1,1):
        for k in range(6):
            h=R.uniform(4.2,7); y=1.2+k*3.0; box(q*4.3,y,h/2,2.2,2.94,h,mat(cs[(k+(q>0)*3)%6],.85,bump=.1,bs=30),.03)
            for z in (2.7,4.0,5.2):
                for dy in (-.75,.6):
                    if z<h-.5: box(q*3.2,y+dy,z,.06,.62,.75,mat('#FFD27A',.4,em=2.2) if R.random()>.4 else mat('#2A2F5A',.3),.02); box(q*3.18,y+dy,z-.42,.16,.72,.06,mat('#F0CFA0',.7),.01)
            box(q*3.2,y,.95,.08,1.5,1.7,mat(R.choice(['#2F8F8A','#5A4488','#A8683E']),.5),.03); o=box(q*2.85,y,2.0,.8,2.0,.06,mat(['#E8503E','#FFC83E','#3FA7A0'][k%3],.7),.02,(0,q*.35,0))
    box(0,19,1.9,3.0,.5,3.8,mat('#7A4A7A',.9),.05); sph(0,19.2,3.9,1.25,mat('#2FA8A0',.3,coat=.6),(1,1,1.05)); [box(x,18.7,z,.4,.05,.6,mat('#FFD27A',.4,em=2.2),.02) for x in (-.9,0,.9) for z in (1.2,2.4)]; 
    for r in range(4):
        y=1.6+r*2.6
        for k in range(15): u=k/14; sph(-3.1+6.2*u,y,3.75-.75*math.sin(u*math.pi)+.1*r,.075,mat(['#FF6B6B','#FFD23E','#5ED0FF','#7DE89A'][(k+r)%4],.3,em=6))
    B=mat('#3F7FD8',.25,coat=1); box(-1.95,5.2,.5,1.35,2.9,.55,B,.16); box(-1.95,5.4,1.0,1.15,1.6,.6,mat('#BFE4FF',.15,coat=1),.18); box(-1.95,5.4,1.32,1.1,1.4,.08,B,.05); [sph(-1.95+q*.45,3.72,.55,.13,mat('#FFF3C4',.2,em=5),(1,.4,1)) for q in (-1,1)]; [cyl(-1.95+q*.62,4.3,.28,.28,.2,mat('#1C1C28',.6),.04,(0,math.pi/2,0)) for q in (-1,1)]
    for k in range(60): sph(R.uniform(-9,9),24,R.uniform(6,18),R.uniform(.03,.06),mat('#FFFFFF',.4,em=5))
    card('kreti',2.95,3.1,1.35,.5,.8,(math.pi/2,0,-.9)); light('AREA',-2,-2.5,4.5,170,'#FFC88A',2,(0,2,1)); light('AREA',3,-1,4,130,'#9A8AFF',2.5,(0,3,1)); light('POINT',0,5,3.2,260,'#FFB070',1); light('POINT',0,10,3.4,320,'#FF9A8A',1); world('#2A2A78',1.0); cam((0,-3.6,1.55),(0,6,2.05),31,6,2.8)
if N=='terrace': # somebody's own roof: washing line, water tank, stairs room, a small tea table
    for i in range(-7,8):
        for j in range(-3,6): box(i*.7,j*.7,-.03,.68,.68,.05,mat(R.choice(['#C98A62','#D39A70','#BC7E58']),.7,bump=.08,bs=20),.008)
    PW=mat('#E8C08A',.85,bump=.2,bs=22); box(0,3.6,.5,12,.3,1.0,PW,.03); box(0,3.6,1.04,12,.42,.09,mat('#F6DDB4',.7),.03)
    box(-2.05,3.2,1.35,1.7,1.5,2.7,mat('#D9986A',.85,bump=.15,bs=22),.03); box(-2.05,3.1,2.76,1.95,1.8,.12,mat('#F6DDB4',.7),.03); box(-1.95,2.42,1.0,.85,.06,1.95,mat('#2F8F8A',.5),.03); sph(-1.66,2.36,1.0,.045,mat('#E8C060',.25,.9)); sph(-1.95,2.36,2.3,.1,mat('#FFE2A0',.4,em=9)); light('POINT',-1.95,2.0,2.25,70,'#FFC27A',.15)
    for dx in (-.42,.42): cyl(2.2+dx,3.3,.55,.05,1.1,mat('#6A7488',.4,.6))
    cyl(2.2,3.3,1.65,.62,1.15,mat('#3F8FD0',.35,coat=.5),.06); [cyl(2.2,3.3,1.3+k*.24,.635,.05,mat('#2F72B0',.4),.01) for k in range(4)]; cyl(2.2,3.3,2.27,.25,.12,mat('#2F72B0',.4),.03)
    cyl(1.05,3.55,1.4,.03,.8,mat('#8A93A8',.4,.6)); o=sph(1.05,3.45,1.95,.42,mat('#E8EEF6',.4),(1,.28,1)); o.rotation_euler=(.35,0,.3); cyl(1.0,3.2,1.98,.02,.4,mat('#8A93A8',.4,.6),0,(1.3,0,.2))
    for x in (-1.0,2.9): cyl(x,2.3,1.35,.04,2.7,mat('#8A5A3A',.6))
    cyl(.95,2.3,2.62,.012,3.9,mat('#F6E8CE',.6),0,(0,math.pi/2,0))
    for x,w,h,c in ((-.55,.5,.62,'#FF7A6B'),(.12,.62,.5,'#FFF3DC'),(.85,.46,.7,'#5AC8D8'),(1.5,.55,.56,'#FFC83E'),(2.2,.5,.66,'#A97BF0')): box(x,2.3,2.6-h/2,w,.03,h,mat(c,.9,bump=.3,bs=8),.02,(R.uniform(-.06,.06),0,R.uniform(-.05,.05))); [box(x+q*w*.36,2.27,2.62,.03,.05,.1,mat('#A8683E',.6),.005) for q in (-1,1)]
    cs=['#8A5A7A','#B9785A','#7A6AA8','#C98E5E']
    for y,n in ((9,9),(14,13)):
        for k in range(n):
            x=(k-(n-1)/2)*1.9+R.uniform(-.3,.3); h=R.uniform(1.2,2.8)+(y-9)*.2; box(x,y,h/2,1.5,1.4,h,mat(R.choice(cs),.85),.02)
            for z in (h-.45,h-1.0):
                for dx in (-.4,0,.4): box(x+dx,y-.71,z,.2,.03,.26,mat('#FFD27A',.4,em=2.4) if R.random()>.4 else mat('#2A2F5A',.3),.01)
    for k in range(90): sph(R.uniform(-12,12),24,R.uniform(4.5,18),R.uniform(.02,.055),mat('#FFFFFF',.4,em=5))
    sph(4.2,23,15.6,.9,mat('#FFF1C4',.5,em=2.2),(1,.3,1))
    cyl(.62,.15,.8,.52,.06,mat('#F6E8CE',.35,coat=.5),.02); cyl(.62,.15,.4,.05,.8,mat('#8A5A3A',.5)); cyl(.62,.15,.03,.3,.05,mat('#8A5A3A',.5),.02); card('kreti',-1.95,2.38,1.45,.3,.5)
    light('AREA',-3,-2.5,4,150,'#FFD0A0',2,(0,1.5,1)); light('AREA',4,-1,5,170,'#8FA8FF',3,(0,2,1)); world('#2C2A80',1.0); cam((0,-3.9,1.75),(0,2,1.78),33,5.4,3)
if N=='hospital': # the emergency desk at night
    room3('#8FD0C8',['#DDE8EC','#CFDDE4'],'#FFFFFF'); box(0,4.12,1.05,9,.05,.16,mat('#3FA7A0',.5),.01)
    for q in (-1,1): box(q*.52,4.05,1.15,.98,.08,2.3,mat('#F4FAFC',.4),.03); box(q*.52,3.99,1.65,.42,.04,.7,mat('#BFE4FF',.2,em=1.1),.05); box(q*.12,3.97,1.05,.05,.06,.5,mat('#C9D3DE',.3,.8),.02)
    box(0,4.02,3.02,2.75,.12,.95,mat('#20253C',.4),.06); box(0,3.95,3.02,2.6,.03,.8,mat('#0E1122',.5),.04)
    box(-1.75,4.05,2.45,.7,.1,.7,mat('#FF4A55',.4,em=1.6),.08); box(-1.75,3.98,2.45,.42,.04,.14,mat('#FFFFFF',.4,em=2),.02); box(-1.75,3.98,2.45,.14,.04,.42,mat('#FFFFFF',.4,em=2),.02)
    box(1.75,3.5,.55,1.0,.7,.12,mat('#FFFFFF',.7),.05); box(1.75,3.5,.42,1.05,.72,.08,mat('#7FA8C8',.4,.5),.02); box(1.75,3.75,.95,.9,.1,.75,mat('#7FA8C8',.4,.5),.04); cyl(2.1,3.3,1.5,.02,2.0,mat('#C9D3DE',.3,.8)); box(2.1,3.28,2.35,.26,.08,.38,mat('#CDEBFF',.2,coat=1),.08)
    for x in (-2.1,-1.6): box(x,3.7,.5,.44,.45,.08,mat('#F0A83A',.6),.04); box(x,3.9,.85,.44,.07,.55,mat('#F0A83A',.6),.04)
    front('#F4FAFC','#3FA7A0'); box(-1.05,.5,1.13,.62,.05,.42,mat('#2A2F48',.4),.03,(-.12,0,.15)); box(-1.05,.6,1.0,.16,.16,.06,mat('#2A2F48',.4),.02); card('kreti',.5,-.44,.3,.3,.5); eye('#F4FAFF','#BFE0FF','#CFE6EE')
if N=='garage': # a car seen from the front with its bonnet open: the engine sits in the bay (S.over('garage', S.BAY))
    box(0,5.2,4,14,.1,9,W3('#6A7FA8'),0); box(0,3,-.05,14,14,.1,mat('#7C8698',.6,bump=.2,bs=14),0)
    for k in range(4): cyl(-2.35,4.6,.18+k*.32,.48,.3,mat('#23232F',.7),.09)
    box(2.3,4.7,.8,1.0,.6,1.6,mat('#E8503E',.35,coat=.6),.04); [box(2.3,4.38,.35+k*.32,.88,.04,.26,mat('#C8402E',.35,coat=.6),.02) for k in range(4)]
    F=mat('#FFC23E',.22,coat=1); FD=mat('#E0A020',.3,coat=.6); DK=mat('#23283C',.7); MT=mat('#C9D3DE',.25,.8)
    box(0,2.5,1.62,2.3,.1,.9,mat('#BFE4FF',.15,coat=1,em=.35),.1,(-.5,0,0)); box(0,2.95,2.1,2.35,1.2,.12,F,.06)
    [box(q*1.32,.95,.72,.34,2.1,.62,F,.14) for q in (-1,1)]; box(0,.95,.35,2.5,1.9,.1,DK,0); box(0,1.95,.75,2.5,.1,.75,DK,.02); [box(q*1.13,.95,.72,.06,1.9,.5,DK,.01) for q in (-1,1)]
    h=box(0,1.72,2.02,2.62,.1,1.95,F,.07,(.2,0,0)); h2=box(0,1.65,2.02,2.4,.06,1.72,FD,.05,(.2,0,0)); [box(q*.62,1.6,2.02,.08,.05,1.5,mat('#C08818',.4),.02,(.2,0,q*.0)) for q in (-1,1)]; box(0,1.6,2.55,1.3,.05,.08,mat('#C08818',.4),.02,(.2,0,0)); cyl(1.1,1.35,1.5,.025,1.25,MT,0,(.55,0,0))
    box(0,-.05,.62,2.96,.42,.52,F,.16); box(0,-.24,.6,1.25,.1,.3,DK,.05); [box(0,-.3,.5+k*.07,1.18,.03,.025,MT,.008) for k in range(4)]; box(0,-.12,.24,3.05,.5,.24,mat('#E8EEF6',.25,.6),.1)
    [ (cyl(q*1.05,-.24,.64,.2,.12,MT,.03,(math.pi/2,0,0)), sph(q*1.05,-.28,.64,.165,mat('#FFF9E0',.15,em=1.5),(1,.4,1))) for q in (-1,1)]; [cyl(q*1.28,.35,.2,.36,.26,mat('#1C1C28',.7),.08,(0,math.pi/2,0)) for q in (-1,1)]; card('kreti',0,-.385,.245,.17,.5)
    light('AREA',-3.5,-3.5,4.5,380,'#FFF0DC',2.5,(0,1,.9)); light('AREA',3.8,-2,3.5,150,'#BFD0FF',2.5,(0,1,1)); light('AREA',0,1.2,4.6,120,'#FFF6E0',1.6,(0,.9,.6)); world('#C8D0E4',.5); cam((0,-5.2,1.95),(0,1,1.42),36,5.6,3.4)
if N=='dash': # the dashboard from the driver's seat: a round dial on the left, a big button on the right, drawn later
    for k in range(6): x=(k-2.5)*2.3; box(x,12,2.4+(k%3)*.9,1.9,1.5,5+(k%3)*1.8,mat(['#C9A0A8','#A8B8D8','#D8B8A0'][k%3],.85),.03)
    box(0,8,-.4,30,20,.1,mat('#DDE8F4',.9),0); D0=mat('#3A4468',.75,bump=.12,bs=80); D1=mat('#4C5A88',.7,bump=.12,bs=80); DK=mat('#20253C',.6); MT=mat('#C9D3DE',.25,.8)
    [box(q*1.02,.5,1.95,.13,.16,1.7,D0,.05,(.35,q*.28,0)) for q in (-1,1)]; box(0,.75,2.62,2.6,.5,.2,D0,.08); box(0,.52,2.42,.46,.05,.15,DK,.05); cyl(0,.55,2.53,.015,.14,DK,0)
    box(0,.35,1.36,3.0,.75,.16,D1,.08); box(0,.12,1.02,3.0,.4,.6,D0,.1); box(0,.02,.55,3.0,.4,.5,D1,.1)
    for x,z,r in ((-.27,1.06,.235),(.3,1.06,.2)): cyl(x,-.1,z,r+.03,.08,MT,.02,(math.pi/2,0,0)); cyl(x,-.14,z,r,.05,mat('#F4EEE0',.5) if x<0 else DK,.01,(math.pi/2,0,0))
    for x in (-.32,0,.32): box(x,-.18,.62,.26,.05,.14,DK,.03); [box(x,-.21,.575+k*.03,.23,.02,.008,MT,.002) for k in range(4)]
    card('kreti',.02,-.085,1.27,.09,.6); light('AREA',-2,-2.5,3.2,95,'#FFF0E0',1.6,(0,.2,1)); light('AREA',2.2,-1.5,2.6,45,'#BFD8FF',1.6,(0,.2,1)); light('AREA',0,3,4.5,160,'#E4F0FF',3,(0,.4,1)); world('#BFD6F0',.9); cam((0,-1.95,1.42),(0,.3,1.27),36,1.9,6)
if N=='shop': # a phone repair shop
    room3('#3E4C8A',['#8A7AB0','#7C6CA4']); box(0,4.1,1.85,3.3,.06,1.9,mat('#4F60A8',.7),.03)
    for r,z in enumerate((1.12,1.68,2.24)):
        shelf(0,3.9,z,3.2,'#F0B45A')
        for k in range(8): x=-1.4+k*.4; c=R.choice(['#FF7A6B','#5AC8D8','#FFD23E','#7DE89A','#F4F0FF','#C98AF0']); box(x,3.85,z+.24,.2,.05,.4,mat('#20253C',.3),.03,(-.1,0,0)); box(x,3.82,z+.245,.165,.02,.34,mat(c,.3,em=.7),.015,(-.1,0,0))
    box(-.0,4.0,3.0,1.5,.1,.42,mat('#FF6B8A',.4,em=1.1),.2); box(0,3.94,3.0,.2,.05,.36,mat('#FFFFFF',.4,em=2),.04); box(0,3.9,3.01,.15,.03,.26,mat('#FF6B8A',.4,em=1.1),.02)
    for x,c in ((-2.1,'#FFC83E'),(2.1,'#5ED0C0')): cyl(x*.85,3.0,3.35,.012,1.6,mat('#20253C',.5),0); cyl(x*.85,3.0,2.62,.26,.24,mat(c,.4,coat=.6),.02,r2=.08); sph(x*.85,3.0,2.5,.1,mat('#FFF3C4',.4,em=8)); light('POINT',x*.85,2.8,2.35,45,'#FFD8A0',.15)
    front('#F0B45A','#5A4488'); cyl(-1.12,.75,1.05,.13,.16,mat('#5ED0C0',.4,coat=.5),.02); [cyl(-1.12+k*.05-.07,.75,1.22,.015,.34,mat(c,.4),0,(0,.18*(k-1.5),0)) for k,c in enumerate(['#E8503E','#C9D3DE','#FFC83E','#5A6478'])]; card('kreti',1.05,.9,1.13,.24,.5); eye('#FFE8D0','#B8B0FF','#8A90D0')
if N=='room': # the bedside table at night
    room3('#4E5AA0',['#9A6A4E','#8C5E44']); window(1.05,2.42,1.35,1.4,4.12,'#1E2A78',.8); sph(1.3,3.98,2.62,.2,mat('#FFF1C4',.5,em=2.4),(1,.2,1)); [sph(1.05+R.uniform(-.6,.6),4.0,2.42+R.uniform(-.6,.6),.02,mat('#FFFFFF',.4,em=5)) for k in range(12)]
    for sx in (.12,1.98): [cyl(sx+(k-1.5)*.1,3.9,2.3,.07,2.4,mat('#E8705A',.85),0) for k in range(4)]
    box(-.75,3.7,1.0,3.0,.2,1.7,mat('#C98652',.5,bump=.12,bs=9),.12); box(-.75,2.5,.55,2.8,2.3,.5,mat('#F4F0FF',.85),.18); box(-.75,2.0,.72,2.86,1.7,.34,mat('#3FA7A0',.9,bump=.3,bs=12),.16); [box(-.75+q*.68,3.25,1.0,1.1,.5,.36,mat('#FFF8EE',.85),.16,(-.25,0,0)) for q in (-1,1)]
    [frame(x,4.1,z,.5,.62,c) for x,z,c in ((-1.5,2.4,'#FFD23E'),(-.75,2.5,'#FF7A6B'))]; front('#B8764A','#8A5232'); lamp(-1.12,.8,.98,40); eye('#FFD8A8','#9AA8FF','#5A60B0',.62)
if N=='lab': # a science lab
    room3('#F2D9A8',['#E8E2F0','#DAD2E8'],'#FFFFFF'); window(1.2,2.75,1.3,1.5,4.12)
    for z in (1.5,2.25,3.0):
        shelf(-.95,3.95,z,2.1,'#FFFFFF')
        for k in range(5): flask(-1.75+k*.4,3.9,z+.03,['#FF6B8A','#5AC8FF','#FFD23E','#7DE89A','#A97BF0'][(k*2+int(z*4))%5],R.uniform(.85,1.25))
    box(1.35,3.5,.55,1.5,.6,1.1,mat('#5AA8D8',.5),.04); B=mat('#F4F0FF',.35,coat=.6); box(1.35,3.4,1.15,.5,.4,.08,mat('#39435C',.4),.03); box(1.5,3.5,1.45,.12,.14,.6,B,.05); cyl(1.32,3.4,1.68,.08,.42,B,.02,(0,-.5,0)); cyl(1.2,3.4,1.42,.05,.2,mat('#39435C',.4),.01,(0,-.5,0))
    front('#FFFFFF','#5AA8D8'); [cyl(-1.15+k*.14,.75,1.12,.035,.3,mat(c,.12,coat=1,em=.3),.01) for k,c in enumerate(['#FF6B8A','#FFD23E','#7DE89A'])]; box(-1.01,.75,1.06,.5,.14,.05,mat('#A8683E',.5),.01); card('kreti',.5,-.44,.3,.3,.5); eye('#FFF6E8','#D8E4FF','#EEE6F0')
if N=='cafe': # an old Baghdad tea house
    box(0,4.2,4,12,.1,9,mat('#B8583E',.9,bump=.1,bs=40),0)
    for r in range(26):
        for k in range(-7,8): box(k*.52+(r%2)*.26,4.13,.12+r*.19,.49,.05,.16,mat(R.choice(['#C96A48','#B85A3E','#D27A54','#C06040']),.85),.012)
    for i in range(-8,9):
        for j in range(8): box(i*.5,-.2+j*.5,-.03,.49,.49,.05,mat('#2F6A78' if (i+j)%2 else '#F0DDB8',.4,coat=.3),.005)
    for x in (-1.15,1.15): box(x,4.05,2.2,1.5,.12,2.5,mat('#F0DDB8',.6),.03); cyl(x,4.08,3.45,.75,.12,mat('#F0DDB8',.6),.02,(math.pi/2,0,0)); box(x,3.98,2.1,1.2,.08,2.3,mat('#1F5A60',.5),.02); cyl(x,4.0,3.25,.6,.08,mat('#1F5A60',.5),.02,(math.pi/2,0,0)); [shelf(x,3.8,z,1.15) for z in (1.6,2.4)]
    BR=mat('#E8B23A',.22,.85)
    for x in (-1.15,1.15): cyl(x,3.75,1.85,.2,.42,BR,.05,r2=.14); sph(x,3.75,2.1,.15,BR); cyl(x,3.75,2.28,.04,.12,BR); cyl(x+.24,3.7,1.85,.035,.16,BR,0,(0,1.2,0))
    for x in (-1.5,-1.15,-.8,.8,1.15,1.5): cyl(x,3.75,2.56,.07,.24,mat(R.choice(['#E8503E','#5AC8D8','#FFF3DC']),.4,coat=.6),.02,r2=.05)
    for x,z in ((-1.5,3.5),(0,3.85),(1.5,3.5)): cyl(x,2.6,z+.9,.012,1.6,mat('#5A3A2A',.5),0); sph(x,2.6,z,.2,mat('#FFC86A',.3,em=3.2),(1,1,1.25)); cyl(x,2.6,z+.25,.12,.08,BR,.01); light('POINT',x,2.3,z-.1,45,'#FFB860',.2)
    front('#8A4A2A','#5E3020'); box(0,.35,.985,1.7,1.2,.012,mat('#2F8F8A',.8,bump=.2,bs=60),.003); box(0,.35,.99,1.5,1.0,.012,mat('#F0DDB8',.8),.003); card('kreti',0,4.0,2.9,.36,.6); eye('#FFD8A0','#FF9A7A','#D8A080',.75)
if N=='bus': # a city bus from the front, seats facing us
    box(0,2.5,-.03,3.0,10,.06,mat('#5A6A88',.6),0); [box(q*1.55,2.5,.55,.1,10,1.2,mat('#FFC83E',.5),.02) for q in (-1,1)]; [box(q*1.6,2.5,1.75,.04,10,1.3,mat('#BFE4FF',.2,em=1.5),0) for q in (-1,1)]; [box(q*1.55,-1+k*1.6,1.75,.1,.14,1.3,mat('#F4F0FF',.4),.02) for q in (-1,1) for k in range(6)]
    box(0,2.5,2.95,3.3,10,.12,mat('#F4F0FF',.6),.02); [box(q*1.3,2.5,2.65,.5,10,.5,mat('#F4F0FF',.6),.12,(0,q*.5,0)) for q in (-1,1)]; [box(0,.5+k*1.7,2.87,.5,.9,.05,mat('#FFF6DC',.4,em=3),.02) for k in range(4)]
    box(0,7.3,1.5,3.3,.1,3.2,mat('#FFC83E',.5),0); box(0,7.2,1.95,2.3,.05,1.0,mat('#BFE4FF',.2,em=1.3),.1)
    Y=mat('#FF8A3D',.35,coat=.6); [cyl(q*.95,2.5,2.42,.022,10,Y,0,(math.pi/2,0,0)) for q in (-1,1)]
    for r,y in enumerate((.9,2.6,4.3)):
        for q in (-1,1):
            c,c2=[('#3F6FD8','#5A8AF0'),('#2F8F8A','#46B0A8'),('#7A4BD0','#9A6AE8')][r]; box(q*.86,y,.95,1.08,.2,1.25,mat(c,.8,bump=.1,bs=60),.12); [box(q*.86+d*.26,y-.1,1.0,.46,.1,1.0,mat(c2,.8,bump=.1,bs=60),.07) for d in (-1,1)]; box(q*.86,y-.4,.42,1.08,.75,.2,mat(c2,.8,bump=.1,bs=60),.08)
        cyl(.27,y,1.5,.025,2.9,Y,0)
    card('kreti',0,7.12,2.62,.42,.6); light('AREA',-1.0,-3,2.6,120,'#FFF0DC',1.6,(0,2,1)); light('AREA',1.4,-2.5,2.4,70,'#D0E0FF',1.6,(0,2,1)); world('#D8E6F4',.6); cam((0,-3.4,1.72),(0,3,1.36),32,4.6,3.2)
if N=='class': # a school room with a blackboard
    room3('#F6C9A0',['#C98E5E','#BE8354']); box(0,4.1,2.55,3.5,.1,2.0,mat('#A8683E',.5,bump=.12,bs=9),.04); box(0,4.03,2.55,3.3,.04,1.8,mat('#2F6A5A',.85,bump=.05,bs=40),.01); box(0,3.95,1.56,3.0,.16,.05,mat('#A8683E',.5),.01); [box(-.4+k*.25,3.92,1.6,.14,.04,.04,mat(c,.7),.01) for k,c in enumerate(['#FFFFFF','#FFD23E','#FF8AA0'])]
    front('#D9995E','#A8683E'); books(-1.42,.8,.98,5,.9); cyl(1.02,.75,1.02,.06,.08,mat('#39435C',.4)); sph(1.02,.75,1.24,.2,mat('#5AB0E8',.35,coat=.6)); sph(1.05,.66,1.27,.14,mat('#7DCB6E',.5),(1,.7,1)); card('kreti',.5,-.44,.3,.26,.5); eye()
if N=='majlis': # another family's sitting room, evening, sofa straight on (same frame as 'living')
    box(0,3.2,4,12,.1,9,W3('#C8604E'),0); box(0,3.12,.3,9,.06,.6,cream,.02)
    for i in range(-8,9): box(i*.6,1,-.03,.59,8,.05,mat(R.choice(['#E0C49A','#D6B88C','#E8CEA6']),.4),.005)
    box(0,.95,.01,4.0,2.4,.03,mat('#2F4A8A',.95,bump=.6,bs=90),.01); box(0,.95,.02,3.5,1.95,.03,mat('#F0DDB8',.95,bump=.6,bs=90),.01); box(0,.95,.03,3.1,1.6,.03,mat('#B83E4E',.95,bump=.6,bs=90),.01); [cyl(k*.75,.95,.045,.2,.02,mat('#FFC83E',.95),.01,(0,0,0),v=4) for k in (-1,0,1)]
    S=mat('#2F8F8A',.85,bump=.15,bs=60); S2=mat('#46ABA4',.85,bump=.15,bs=60); box(0,2.3,.42,3.5,1.0,.5,S,.08); box(0,2.7,1.0,3.5,.34,1.0,S,.1)
    for x in (-.86,.86): box(x,2.15,.74,1.62,.85,.24,S2,.08); box(x,2.5,1.1,.62,.2,.6,mat('#FFC83E' if x<0 else '#F0DDB8',.85),.12,(-.15,0,.2*x))
    for x in (-1.88,1.88): box(x,2.25,.68,.34,1.05,.72,S,.1)
    [frame(x,3.1,2.25,w,.5,c) for x,w,c in ((-1.25,.5,'#FFC83E'),(0,1.0,'#3FA7A0'),(1.25,.5,'#F0DDB8'))]; [cyl(q*.72,3.05,2.35,.08,.16,mat('#FFE2A0',.4,em=5),.02,r2=.12) for q in (-1,1)]
    lamp(2.5,2.7,.72,60); box(2.5,2.7,.36,.6,.55,.72,wood,.03); plant(-2.5,2.6,0,1.4); card('kreti',-1.88,1.71,.75,.24,.5)
    light('AREA',-3,-2,4,190,'#FFDDB0',2.2,(0,2,.8)); light('AREA',3.4,-1,3,80,'#A8B8FF',2,(0,2,1)); world('#C8B0B0',.42); cam((0,-4.6,1.65),(0,2,1.58),38,6.6,2.4)
if N=='patio': # lunch outside, by day (same table edge as 'dining')
    box(0,14,-.05,40,24,.1,mat('#8CCB6A',.9,bump=.3,bs=30),0); box(0,3.9,.75,14,.2,1.5,mat('#F0D0A0',.85,bump=.2,bs=22),.03); box(0,3.9,1.54,14,.34,.1,mat('#FFF0D0',.7),.03)
    for i in range(-7,8):
        for j in range(5): box(i*.7,.3+j*.7,-.02,.68,.68,.05,mat(R.choice(['#E8C8A0','#DDB98E']),.7),.01)
    for x,h in ((-2.0,3.9),(1.75,4.6)):
        for k in range(14): cyl(x+.03*math.sin(k),5.6,k*h/14,.17-.003*k,h/11,mat('#A8764A' if k%2 else '#94663E',.8),.02,r2=.2)
        for k in range(22): a=k*2.4; d=V((math.cos(a),math.sin(a)*.6,R.uniform(-.15,.75))).normalized(); q=d.to_track_quat('Z','Y').to_euler(); o=sph(x+d.x*.85,5.6+d.y*.85,h+d.z*.75,.2,mat(R.choice(['#3F9A4A','#56B358','#2F8440']),.5),(.62,.14,4.4)); o.rotation_euler=q
        [sph(x+R.uniform(-.3,.3),5.35,h-.2+R.uniform(-.25,.1),.09,mat('#C8703A',.4)) for _ in range(9)]
    [ (box(x,3.7,1.85,.5,.3,.3,mat('#E07A4A',.6),.04), [sph(x+R.uniform(-.25,.25),3.65,2.1+R.uniform(0,.22),.1,mat(R.choice(['#FF6B8A','#FFD23E','#FFFFFF','#4E9F42']),.6)) for _ in range(12)]) for x in (-.75,.55)]
    front('#FFF3DC','#3FA7A0'); box(0,.35,.984,5.2,.5,.01,mat('#5AC8D8',.7),.002); card('kreti',.5,-.44,.3,.3,.5); light('SUN',-4,-5,8,3.2,'#FFF0D0',.05,(0,2,0)); light('AREA',3.5,-2,3.4,90,'#CFE4FF',2,(0,2,1)); world('#8FD0F8',1.0); cam((0,-3.5,1.95),(0,2,1.62),35,5.4,2.6)
# ---- 25 Dec 2026, "skin cannot feel water"
if N=='hall': # the corridor by the bathroom door, seen from near the floor, with a puddle on the tiles
    box(0,5.2,3,12,.1,7,W3('#E8B06A'),0); box(0,5.1,.28,12,.08,.56,mat('#FFF3DC',.5),.02)
    for i in range(-7,8):
        for j in range(-5,9): box(i*.62,j*.62,-.04,.6,.6,.08,mat('#F4EFE2' if (i+j)%2 else '#3F8F9A',.18,coat=.6),.012)
    box(1.35,5.0,1.45,1.75,.14,2.95,mat('#FFF3DC',.5),.04); box(1.35,4.94,1.42,1.45,.1,2.72,mat('#C8503E',.45,coat=.3),.04)
    for z in (.85,2.05): box(1.35,4.88,z,1.05,.05,.9,mat('#DE6A54',.45,coat=.3),.05)
    sph(.82,4.8,1.4,.09,mat('#E8C060',.25,.9)); plant(-1.75,4.4,0,2.1)
    box(1.35,3.75,.03,1.7,1.0,.07,mat('#5A7AD8',.95,bump=.7,bs=70),.03); [box(1.35,3.35+q*.8,.05,1.7,.07,.07,mat('#FFD23E',.9),.02) for q in (0,1)]
    w=mat('#A8DCF8',.02,coat=1); [sph(x,y,.005,r,w,(1.25,.8,.035)) for x,y,r in ((0,.55,1.0),(.75,.75,.55),(-.8,.35,.5),(.35,.05,.45),(-1.45,.75,.14),(1.45,.3,.13))]
    light('AREA',-4,-1,4,420,'#FFF0D8',2.4,(0,2,.2)); light('AREA',3.6,.5,4,190,'#CFE4FF',2,(0,3,.6)); world('#F6E4CC',.6); cam((0,-3.7,1.35),(0,2,1.12),34,4.9,2.6)
if N=='skin': # a slice of skin: the surface on top, and five little rooms inside it (four in a row, one below)
    box(0,9,4,30,.1,20,W3('#8FD0DC',.02),0)
    bump_plane(0,1.0,1.42,9,4.4,mat('#F0B98C',.6,bump=.25,bs=14,coat=.15),.07,1.6)
    box(0,1.0,1.16,9,4.0,.36,mat('#F0B98C',.6,bump=.2,bs=14),.05); box(0,1.02,.92,9,4.05,.24,mat('#E58A78',.5,bump=.2,bs=10),.05)
    box(0,1.04,-1.3,9,4.0,4.4,mat('#F29A9A',.55,bump=.25,bs=5,coat=.2),.05)
    for k in range(60): sph(R.uniform(-2.4,2.4),-.93,R.uniform(-3.1,.6),R.uniform(.03,.09),mat(R.choice(['#F7B0A8','#E8807E','#FFC4B4']),.45,coat=.3),(1,.35,1))
    def cave(x,z,r,c): cyl(x,-.96,z,r+.07,.16,mat('#FFD0C0',.4,coat=.5),.06,(math.pi/2,0,0)); cyl(x,-1.03,z,r,.06,mat(c,.7,bump=.15,bs=12),.02,(math.pi/2,0,0))
    for x,c in ((-.78,'#A83E4E'),(-.26,'#4A5AA8'),(.26,'#8A6A2E'),(.78,'#7A4AA0')): cave(x,.42,.205,c)
    cave(0,-.42,.33,'#3A6A80')
    for x in (-.78,-.26,.26,.78):
        cv=D.curves.new('c','CURVE'); cv.dimensions='3D'; cv.bevel_depth=.035; sp=cv.splines.new('BEZIER'); sp.bezier_points.add(1); a,b=sp.bezier_points; q=1 if x>0 else -1; a.co=(x,-.97,.2); a.handle_right=(x,-.97,-.1); a.handle_left=(x,-.97,.3); b.co=(q*(.62+.2*(abs(x)>.5)),-.97,-2.2); b.handle_left=(q*(.5+.25*(abs(x)>.5)),-.97,-.5); b.handle_right=b.co; o=D.objects.new('c',cv); s.collection.objects.link(o); cv.materials.append(mat('#FFE08A',.35,coat=.6))
    card('kreti',.86,-1.1,-1.02,.24,.5)
    light('AREA',-3,-5,4,420,'#FFF4E8',2.5,(0,0,0)); light('AREA',3,-5,0,200,'#FFD8E0',3,(0,0,-1)); world('#CFECF2',.7); cam((0,-7.6,.95),(0,0,.6),60)
if N=='yard': # washing day on a winter roof: a table in front, the town behind, pale sky (the rope is drawn by the scene)
    PW=mat('#E8C08A',.85,bump=.2,bs=22); box(0,4.0,.55,14,.3,1.1,PW,.03); box(0,4.0,1.13,14,.42,.1,mat('#FFF0D0',.7),.03)
    for x,y,h,c in ((-3.0,9,2.6,'#E0A080'),(-1.3,10,3.0,'#C98A8A'),(.5,9.4,2.3,'#E8BE8C'),(2.2,10,3.2,'#B08AB0'),(4.0,9,2.5,'#D89A6A')):
        box(x,y,h/2,1.7,1.5,h,mat(c,.85,bump=.1,bs=20),.03); [box(x+dx,y-.76,z,.24,.03,.32,mat('#5A7AA8',.25),.01) for dx in (-.45,0,.45) for z in (h-.5,h-1.1)]
    front('#B8D8E8','#5A6AB0'); card('kreti',.75,-.44,.32,.3,.5)
    cyl(.95,.55,1.1,.34,.26,mat('#E8579A',.4,coat=.4),.03,r2=.42); [sph(.95+R.uniform(-.25,.25),.55+R.uniform(-.2,.2),1.25,.16,mat(R.choice(['#FFF3DC','#5AC8D8','#FFC83E','#A97BF0']),.9),(1,1,.6)) for _ in range(9)]
    light('SUN',-4,-5,7,2.2,'#FFF2E0',.08,(0,2,0)); light('AREA',3.5,-2,3.4,90,'#CFE4FF',2,(0,2,1)); world('#BFDCF4',1.0); cam((0,-3.5,1.95),(0,2,1.62),35,5.4,2.6)
# ---- 30 Dec 2026, burn first aid
if N=='basin': # the bathroom basin: a counter in front (S.over('basin', S.COUNTER)), tiles behind, a toothbrush shelf low on the left
    room3('#7FC8D8',['#E8E2F0','#DAD2E8'],'#FFFFFF'); tiles(-3.6,3.6,.7,1.95,4.1,.3,['#FFFFFF','#E6F4F8'])
    shelf(-1.25,3.95,1.45,1.0,'#FFFFFF'); cyl(-1.45,3.9,1.6,.1,.24,mat('#5AC8D8',.2,coat=.8),.02)
    for k,c in enumerate(['#FF6B8A','#FFD23E','#7DE89A']): cyl(-1.5+k*.05,3.9,1.82,.018,.34,mat(c,.4),0,(0,(k-1)*.22,0))
    o=cyl(-.98,3.9,1.53,.06,.34,mat('#F4F8FF',.3,coat=.5),.02,(0,math.pi/2.3,0))
    box(1.3,4.05,1.75,.08,.08,.9,mat('#C9D3DE',.25,.8),.02); box(1.3,3.95,1.55,.6,.06,.7,mat('#FF8A6B',.9,bump=.3,bs=8),.04)
    front('#F4F8FF','#5A6AB0'); cyl(.7,.55,1.02,.36,.1,mat('#FFFFFF',.2,coat=.8),.04); cyl(.7,.55,1.05,.29,.06,mat('#D8E8F0',.2,coat=.8),.03)
    cyl(.7,.95,1.18,.05,.3,mat('#C9D3DE',.25,.8),.01); cyl(.7,.82,1.32,.035,.26,mat('#C9D3DE',.25,.8),.01,(math.pi/2,0,0))
    plant(-2.3,3.7,0,1.3); cyl(-1.05,.6,1.1,.09,.22,mat('#5AC8D8',.2,coat=.8),.02); card('kreti',.5,-.44,.3,.3,.5); eye('#FFF6EC','#D8ECFF','#DCEFF4')
# ---- 1 Jan 2027, chicken part 2: the poultry shop
if N=='butcher': # a poultry shop: a glass fridge of chicken behind the counter, white tiles, a scale on the right (counter in front: S.over('butcher', S.COUNTER))
    room3('#F2D9A8',['#D8D2C8','#CCC4B8'],'#FFFFFF'); tiles(-3.6,3.6,.7,1.95,4.1,.3,['#FFFFFF','#E2F2F4']); box(0,4.08,2.0,9,.05,.12,mat('#3FA7A0',.5),.01)
    G2=mat('#CFEFFF',.05,coat=1,em=.5); FR=mat('#E8EEF6',.3,.6)
    box(-.55,3.55,.5,2.5,.8,1.0,mat('#3FA7A0',.5,coat=.4),.05); box(-.55,3.55,1.02,2.5,.8,.06,FR,.02); [box(-.55+q*1.22,3.2,1.35,.05,.05,.7,FR,.01) for q in (-1,1)]; box(-.55,3.55,1.7,2.5,.8,.08,FR,.03)
    for k in range(5):
        x=-1.5+k*.48; box(x,3.6,1.1,.42,.5,.06,mat('#FFFFFF',.3),.02); [box(x,3.55,1.1,.44,.02,.5,mat('#2A6A60',.5),.005) for _ in (0,)]
        for j in range(3): sph(x+R.uniform(-.12,.12),3.6+R.uniform(-.12,.12),1.18,R.uniform(.07,.1),mat(R.choice(['#F7C4B0','#F2B39C','#FBD3C0']),.45,coat=.3),(1.3,1,.6))
    light('POINT',-.55,3.4,1.45,40,'#DDF4FF',.2)
    cyl(1.5,3.6,.45,.42,.9,mat('#C8503E',.5),.04); cyl(1.5,3.6,.95,.36,.08,FR,.02); cyl(1.5,3.62,1.35,.26,.05,mat('#F4F4F0',.4),.02,(math.pi/2,0,0)); cyl(1.5,3.58,1.35,.2,.02,mat('#FFFFFF',.3,em=.6),.01,(math.pi/2,0,0)); cyl(1.5,3.6,1.1,.05,.3,FR)
    plant(-2.6,3.7,0,1.2)
    front('#F4F8FA','#C8503E'); box(-1.0,.5,1.0,.9,.55,.05,mat('#E8C08A',.6,bump=.2,bs=20),.03); box(1.05,.55,1.0,.5,.35,.04,mat('#FFFFFF',.3),.02); card('kreti',.3,-.44,.3,.3,.5); eye('#FFF8F0','#D8ECFF','#E8F2F4')
if N=='throat': # a slice of the neck from the side: the throat on top splits into the food pipe (left) and the ringed windpipe (right); the mouth opens up-left
    box(0,9,4,30,.1,20,W3('#8FD0DC',.02),0)
    box(0,1.2,-1.0,9,4.4,7.6,mat('#F29A9A',.55,bump=.25,bs=5,coat=.2),.05)
    for k in range(80):
        x=R.uniform(-2.8,2.8); z=R.uniform(-3.8,1.4)
        if (abs(x+.55)<.55 or abs(x-.6)<.55) and z<1.2: continue
        if abs(x)<1.3 and z>.3: continue
        sph(x,-1.0,z,R.uniform(.03,.08),mat(R.choice(['#F7B0A8','#E8807E','#FFC4B4']),.45,coat=.3),(1,.35,1))
    rim=mat('#FFD0C0',.4,coat=.5); cav=mat('#9E3A52',.7,bump=.15,bs=12)
    box(0,-1.02,.95,2.2,.2,1.05,rim,.4); box(0,-1.1,.95,1.96,.08,.84,cav,.34)
    box(1.9,-1.02,1.2,2.2,.2,.62,rim,.26); box(2.3,-1.185,1.2,2.8,.07,.42,cav,.18)

    sph(1.75,-1.24,1.08,.36,mat('#E8707E',.5,coat=.4),(1.5,.3,.36))
    box(-.55,-1.02,-1.7,.74,.2,4.4,rim,.2); box(-.55,-1.1,-1.68,.54,.08,4.3,mat('#B04A60',.7,bump=.15,bs=12),.16)
    box(.6,-1.02,-1.7,.78,.2,4.4,rim,.2); box(.6,-1.1,-1.68,.56,.08,4.3,mat('#C86A7C',.6,bump=.1,bs=12),.16)
    for k in range(13): cyl(.6,-1.16,.32-k*.3,.055,.6,mat('#FFE6D8',.35,coat=.6),.02,(0,math.pi/2,0))
    box(.38,-1.15,.55,.34,.06,.12,mat('#F4A0A8',.5,coat=.4),.05,(0,-.5,0))
    card('kreti',2.1,-1.1,-2.3,.24,.5)
    light('AREA',-3,-5,4,420,'#FFF4E8',2.5,(0,0,0)); light('AREA',3,-5,0,200,'#FFD8E0',3,(0,0,-1)); world('#CFECF2',.7); cam((0,-7.6,.4),(0,0,.1),50)
go('_'+N,int(sys.argv[2]) if len(sys.argv)>2 and sys.argv[2].isdigit() else 24)
if '--lo' not in sys.argv: from PIL import Image; Image.open(f'{HERE}/_{N}_r.png').convert('RGB').save(f'{HERE}/plates/{N}.jpg',quality=93)
