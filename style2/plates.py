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
    box(-1.55,4.1,2.25,1.7,.1,1.9,cream,.04); box(-1.55,4.05,2.25,1.45,.03,1.65,mat('#BFE4FF',.2,em=1.7),.01); box(-1.55,4.0,2.25,.06,.06,1.65,cream,0); box(-1.55,4.0,2.25,1.45,.06,.06,cream,0)
    for sx in (-2.45,-.65):
        for k in range(6): cyl(sx+(k-2.5)*.09,3.92,2.15,.065,2.5,mat('#2F8F8A',.8),0)
    cyl(-1.55,3.92,3.42,.03,2.5,mat('#D9A24A',.3,.7),.01,(0,math.pi/2,0))
    S=mat('#6A58C8',.85,bump=.15,bs=60); S2=mat('#8372DC',.85,bump=.15,bs=60); box(.9,3.45,.45,2.7,.9,.5,S,.12); box(.9,3.8,.95,2.7,.32,.85,S,.14)
    for x in (.25,1.55): box(x,3.35,.75,1.2,.75,.22,S2,.1)
    for x in (-.55,2.35): box(x,3.4,.68,.32,.95,.6,S,.13)
    box(.15,3.4,1.05,.5,.18,.5,mat('#FFC83E',.8),.12,(-.2,.12,0)); box(1.75,3.4,1.05,.5,.18,.5,mat('#FF7A5A',.8),.12,(-.2,-.15,0))
    frame(.55,4.1,2.45,.62,.8,'#FFF3DC'); frame(1.6,4.1,2.55,.8,.6,'#2F6A78'); card('kreti',.55,4.03,2.45,.42,.5); lamp(2.75,3.6,.95,35); box(2.75,3.6,.47,.6,.5,.95,wood,.03); plant(-2.75,3.6,0,1.7)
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
    frame(-.95,3.1,2.55,.75,.95,'#F6E3C0'); frame(.1,3.1,2.7,.85,.62,'#7A4BD0'); frame(1.1,3.1,2.5,.6,.8,'#E8705A'); card('kreti',.1,3.03,2.7,.42,.6)
    lamp(-2.45,2.7,.72,70); box(-2.45,2.7,.36,.6,.55,.72,wood,.03); plant(2.5,2.6,0,1.5); box(0,3.02,1.95,2.6,.26,.05,wood,.01) if 0 else None
    light('AREA',-3,-2,4,190,'#FFDDB0',2.2,(0,2,.8)); light('AREA',3.4,-1,3,70,'#A8B8FF',2,(0,2,1)); light('AREA',0,1.5,4.2,40,'#FFE0B8',1.5,(0,2.8,1)); world('#B8B0C8',.42); cam((0,-4.6,1.65),(0,2,1.58),38,6.6,2.4)
if N=='stage': # a plain set for the infographic moments
    bpy.ops.mesh.primitive_plane_add(size=1,location=(0,0,0)); o=bpy.context.object; o.scale=(20,20,1); fin(mat('#8A6AE0',.6)); box(0,6,6,24,.2,14,mat('#8A6AE0',.6),0); cyl(0,2.2,.12,1.75,.24,mat('#B89CF6',.4,coat=.3),.05); cyl(0,2.2,.3,1.4,.14,mat('#F6EEFF',.4,coat=.3),.04)
    for x,z,r,c in ((-2.0,3.6,.34,'#FFC83E'),(2.1,4.2,.24,'#5ED0C0'),(1.9,1.5,.2,'#FF8A7A'),(-1.95,1.2,.16,'#FFFFFF')): sph(x,3.6,z,r,mat(c,.35,coat=.5))
    light('AREA',-3.5,-2.5,5.5,420,'#FFF0E0',3,(0,2,.8)); light('AREA',4,-1,4,170,'#C8B0FF',3,(0,2,1)); world('#A890F0',.6); cam((0,-5.6,1.9),(0,2,1.85),38,7.8,4)
go('_'+N,int(sys.argv[2]) if len(sys.argv)>2 and sys.argv[2].isdigit() else 24)
if '--lo' not in sys.argv: from PIL import Image; Image.open(f'{HERE}/_{N}_r.png').convert('RGB').save(f'{HERE}/plates/{N}.jpg',quality=93)
