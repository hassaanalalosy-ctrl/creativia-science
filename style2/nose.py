from bl import *
from mathutils import noise
R=random.Random(5); fl=mat('#F7A3A6',.42,bump=.25,bs=7,coat=.25,sss=0)
import bmesh
bpy.ops.mesh.primitive_cylinder_add(vertices=160,radius=2,depth=16,location=(0,5,0),rotation=(math.pi/2,0,0),end_fill_type='NOTHING'); o=bpy.context.object; bpy.ops.object.transform_apply(rotation=True)
bm=bmesh.new(); bm.from_mesh(o.data); bmesh.ops.subdivide_edges(bm,edges=[e for e in bm.edges if abs(e.verts[0].co.y-e.verts[1].co.y)>1],cuts=200)
for v in bm.verts:
    a=math.atan2(v.co.z,v.co.x); y=v.co.y; r=2+.20*math.sin(y*2.6+.5*math.sin(a*2))+.34*noise.noise(V((math.cos(a)*1.1,y*.5,math.sin(a)*1.1)))+.05*noise.noise(V((math.cos(a)*5,y*2,math.sin(a)*5))); r*=1-.05*(y+8)/2*.6; v.co.x=math.cos(a)*r+.035*(y+4)**2*.25; v.co.z=math.sin(a)*r*1.25
bm.normal_update(); bm.to_mesh(o.data); fin(fl)
# little hairs from the walls
hr=mat('#A8485C',.5)
for k in range(0):
    a=R.uniform(0,6.28); y=R.uniform(-2.2,3.2)
    if 4.0<a<5.4: continue
    x,z=math.cos(a)*1.85,math.sin(a)*2.25; L=R.uniform(.35,.6); d=(V((-x*.75,.9,-z*.6))).normalized(); q=d.to_track_quat('Z','Y').to_euler(); cyl(x+d.x*L/2,y+d.y*L/2,z+d.z*L/2,.05,L,hr,0,q,r2=.02,v=12)
for k in range(26): a=R.uniform(3.5,5.9); y=R.uniform(-2,4); sph(math.cos(a)*1.75,y,math.sin(a)*2.05,R.uniform(.05,.16),mat('#FFD9DC',.05,tr=.7,coat=1),(1,1,.5))
card('germ1',-.62,0.2,.32,1.25,.85,(math.pi/2,-.28,0)); card('germ2',.78,1.6,-.35,1.35,.85,(math.pi/2,.2,0)); card('germ3',.85,.9,1.35,.8,.85,(math.pi/2,.35,0)); card('germ2',-.55,4.2,1.0,.9,.85); card('germ1',.6,5.5,.5,.8,.85); card('germ3',-.9,2.6,-1.0,.85,.85,(math.pi/2,.3,0))
card('wind',.35,-.6,-.75,1.9,.9,(math.pi/2,.25,0),False); card('wind',-.3,1.3,1.1,1.8,.9,(math.pi/2,-.12,0),False)
for k in range(34): sph(R.uniform(-1.3,1.3),R.uniform(-1.5,5),R.uniform(-1.4,1.7),R.uniform(.02,.06),mat(R.choice(['#E8C48A','#D8A868','#F6E6C0']),.7))
light('AREA',.6,9.5,.4,420,'#FFE9C8',1.8,(0,0,0)); light('POINT',-.9,-2.2,1.2,60,'#FFDCE4',.6); light('POINT',1.1,1.6,1.3,50,'#FF9A6A',.4); light('POINT',-1,3.6,-.8,60,'#C78AFF',.4)
world('#FFE9D6',.5); box(0,12.8,0,9,.1,9,mat('#FFF1D8',.5,em=2.2),0); cam((0,-4.7,.1),(.05,1,.12),34,4.9,1.6); go('nose',24)
