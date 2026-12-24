from bl import *
R=random.Random(3); wd=mat('#A8623A',.5,bump=.15,bs=14); cream=mat('#F3E3C6',.5); teal=mat('#3E9C98',.45); tealD=mat('#2F7F7E',.45); steel=mat('#C9CED6',.28,.9); blk=mat('#22242C',.4)
box(0,3.2,2,9,.1,5,mat('#F2C98A',.8,bump=.1,bs=60),0)
for i in range(-14,15):
    for j in range(5): box(i*.3,3.12,1.25+j*.3,.285,.05,.285,mat(R.choice(['#F8F1E2','#F3E8D2','#FBF6EA']),.18,coat=.4),.012)
for i,x in enumerate([-2.4,-1.25,1.35,2.5]): box(x,2.95,3.45,1.08,.55,1.2,teal,.03); box(x,2.66,3.45,.86,.04,.96,tealD,.03); sph(x+(.33 if i%2 else -.33),2.6,3.05,.04,mat('#E8B04A',.3,.8))
box(.05,2.95,3.3,1.2,.8,.5,steel,.04); box(.05,3,4.1,.6,.5,1.3,steel,.03); card('kreti',.05,2.53,3.3,.3,.3)
box(0,2.85,.55,9,.75,1.1,cream,.02); box(0,2.8,1.13,9,.9,.08,wd,.02)
for x,c,h in [(-1.9,'#D8503E',.34),(-1.6,'#E8B23A',.42),(-1.3,'#6A9A4A',.3)]: cyl(x,2.75,1.17+h/2,.11,h,mat(c,.5)); cyl(x,2.75,1.2+h,.115,.06,wd)
cyl(1.5,2.75,1.3,.1,.26,mat('#E9E4DA',.4),r2=.13)
for k in range(5): cyl(1.5+R.uniform(-.06,.06),2.75,1.55,.014,.5,wd,0,(R.uniform(-.25,.25),R.uniform(-.25,.25),0)); 
cyl(2.1,2.75,1.29,.16,.24,mat('#D8784A',.6),r2=.2)
for k in range(26): a=R.uniform(0,6.28); o=sph(2.1+math.cos(a)*R.uniform(0,.2),2.75+math.sin(a)*.15,1.5+R.uniform(0,.3),.09,mat(R.choice(['#4F9A4A','#6DB354','#3F8442']),.6),(1,.5,1.4))
# the island with the hob
box(0,.15,.95,5,1.3,.1,mat('#B9713F',.35,bump=.12,bs=10,coat=.3),.03); box(0,.2,.4,4.7,1.1,1.05,cream,.02)
for x in (-1.5,-.5,.5,1.5): box(x,-.37,.42,.9,.05,.8,mat('#EAD5AE',.5),.03)
[box(x,-.42,.70,.34,.05,.035,mat('#E8B04A',.3,.8),.012) for x in (-1.5,-.5,.5,1.5)]; box(.5,-.455,.52,.3,.03,.42,mat('#F6F0E4',.9),.012); [box(.5,-.475,z,.3,.012,.035,mat('#D8483E',.9),0) for z in (.36,.42,.62)]; box(-.42,.1,1.01,1.15,.95,.03,blk,.03)
for a in range(4): box(-.42,.1,1.06,.62,.03,.03,mat('#101116',.5),.01,(0,0,a*math.pi/4))
cyl(-.42,.1,1.14,.36,.12,mat('#2A2D38',.3,.6),.02,r2=.42); cyl(-.42,.1,1.185,.375,.05,mat('#F0B02A',.12,coat=1),.005); bpy.ops.mesh.primitive_torus_add(major_radius=.42,minor_radius=.022,location=(-.42,.1,1.2)); fin(mat('#3A3E4C',.3,.7)); box(-.98,-.12,1.19,.62,.09,.05,mat('#1A1B22',.5),.02,(0,0,.38))
for x in (-.05,.12): cyl(x-.72,-.44,.985,.035,.05,steel)
box(1.45,-.05,1.02,.7,.42,.045,wd,.02,(0,0,-.2))
for x,y,c in [(1.3,-.05,'#E0402E'),(1.55,.02,'#E0402E'),(1.68,-.18,'#F3E4C0')]: sph(x,y,1.13,.1,mat(c,.25,coat=.5),(1,1,.9)); cyl(x,y,1.23,.012,.05,mat('#4F8A3A'),0)
A=card('fire',-.42,.12,1.62,.80,1.7,shadow=False); B=card('cook',.39,.92,1.72,1.68,1.15); C=card('drops',-.40,.3,2.10,.26,1)
light('POINT',-.42,-.15,1.7,60,'#FF8A3A',.25); light('POINT',-.42,.5,2.0,45,'#FF7A2A',.3)
light('AREA',-3,-2.5,4.6,300,'#FFE6C4',2.5,(0,.6,1.5)); light('AREA',3.2,-1.5,3.4,60,'#B9C8FF',2,(0,.6,1.5)); light('AREA',0,1.7,4.4,50,'#FFD9A0',1.5,(0,2.6,1))
world('#C8B4A8',.35); cam((.05,-4.6,2.15),(.02,.5,1.90),42,4.9,2.6); 
import json; from bpy_extras.object_utils import world_to_camera_view as w2c
bpy.context.view_layer.update(); out={}
for n,o in (('fire',A),('cook',B),('drops',C)):
    o.visible_camera=False; P=[w2c(s,s.camera,o.matrix_world@V((x,y,0))) for x,y in ((-.5,.5),(.5,-.5))]; out[n]=[P[0].x*1080,(1-P[0].y)*1920,P[1].x*1080,(1-P[1].y)*1920]
p=w2c(s,s.camera,V((0,.82,1.0))); out['cut']=(1-p.y)*1920; json.dump(out,open(HERE+'/kitchen.json','w')); print(out)
go('kitchen',40)