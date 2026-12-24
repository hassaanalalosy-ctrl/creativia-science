from bl import *
R=random.Random(11); K='#2B1A20'
# wet road
bpy.ops.mesh.primitive_plane_add(size=60,location=(0,0,0)); g=bpy.context.object; m=D.materials.new('road'); m.use_nodes=True; t=m.node_tree; N=t.nodes.new; L=t.links.new; p=t.nodes['Principled BSDF']; tc=N('ShaderNodeTexCoord'); n=N('ShaderNodeTexNoise'); n.inputs['Scale'].default_value=.55; L(tc.outputs['Object'],n.inputs[0]); r=N('ShaderNodeValToRGB'); r.color_ramp.elements[0].position=.44; r.color_ramp.elements[1].position=.56; r.color_ramp.elements[0].color=(.03,)*3+(1,); r.color_ramp.elements[1].color=(.38,)*3+(1,); L(n.outputs[0],r.inputs[0]); L(r.outputs[0],p.inputs['Roughness']); p.inputs['Base Color'].default_value=lin('#454C66'); f=N('ShaderNodeTexNoise'); f.inputs['Scale'].default_value=60; L(tc.outputs['Object'],f.inputs[0]); b=N('ShaderNodeBump'); b.inputs['Strength'].default_value=.12; L(f.outputs[0],b.inputs['Height']); L(b.outputs[0],p.inputs['Normal']); g.data.materials.append(m)
for x in (-4.2,-1.4,1.4,4.2): box(x,-1.35,.006,1.5,.14,.01,mat('#F6F2E4',.4),0)
box(0,3.6,.1,30,2.4,.2,mat('#B8A79A',.5),.04)
for i in range(-9,10): box(i*.8,2.36,.11,.78,.12,.23,mat('#F2C230' if i%2 else '#2A2A34',.5),.02)
# shops
cols=['#E8A06A','#F0CF94','#C9785E','#9FC2B8','#E6B8A0','#D99A5A']; x=-7
for i in range(8):
    w=2.0; h=[4.2,5.4,3.8,6.0,4.6,5.2,4.0,5.6][i]; c=cols[i%6]; box(x,5.6,h/2,w-.04,2,h,mat(c,.8,bump=.15,bs=25),.04); box(x,4.55,h+.02,w+.08,2.2,.14,mat('#F6E4C8',.7),.03)
    box(x,4.56,.95,1.6,.1,1.5,mat('#FFD48A',.5,em=2.2),.02); box(x,4.5,.95,.06,.1,1.5,mat('#6A4030',.5),0); a=['#D8483E','#2F8F8A','#7A4BD0','#E8A62E'][i%4]
    for k in range(6): box(x-.75+k*.3,4.2,1.92,.3,.75,.06,mat(a if k%2 else '#FFF6E6',.6),.01,(.45,0,0))
    zz=2.75
    while zz<h-.5:
        for dx in (-.5,.5): lit=R.random()>.4; box(x+dx,4.58,zz,.55,.08,.75,mat('#FFCF7A',.4,em=2.0) if lit else mat('#33406A',.15),.02); box(x+dx,4.52,zz-.42,.7,.16,.07,mat('#F6E4C8',.7),.01)
        zz+=1.2
    x+=w
card('kreti',-1,4.05,2.35,.62,.8)
def palm(x,y,h):
    tk=mat('#8A5A3A',.8)
    for k in range(int(h/.22)): cyl(x+.04*math.sin(k*.4),y,.2+k*.22,.13,.24,tk,0,r2=.17,v=20)
    gr=[mat('#3F9A5A',.5),mat('#56B368',.5)]
    for k in range(13):
        a=k/13*6.283+.2
        for q in range(7): u=q/7; rr=.12+1.35*u; z=h+.28+.5*u-1.35*u*u; o=box(x+math.cos(a)*rr,y+math.sin(a)*rr,z,.30,.30*(1-u*.75)+.04,.035,gr[k%2],.01,(0,-(.37-2*u*1.35/1.35*.75),a))
palm(-2.75,3.2,3.9); palm(2.9,3.4,3.3)
for lx in (-4.6,1.35): cyl(lx,2.9,2.2,.045,4.2,mat('#2E3346',.4,.5)); box(lx,2.55,4.3,.1,.8,.07,mat('#2E3346',.4,.5),.02); sph(lx,2.25,4.22,.13,mat('#FFE6B0',.3,em=14)); light('POINT',lx,2.2,4.0,110,'#FFD28A',.15)
# the car: a chunky yellow taxi, side on
Z=.17
def prof(pts,y0,y1,m,bev):
    import bmesh
    me=D.meshes.new('p'); bm=bmesh.new(); vs=[bm.verts.new((a,y0,b)) for a,b in pts]; fc=bm.faces.new(vs); e=bmesh.ops.extrude_face_region(bm,geom=[fc]); [setattr(v.co,'y',y1) for v in e['geom'] if isinstance(v,bmesh.types.BMVert)]; bmesh.ops.recalc_face_normals(bm,faces=bm.faces); bm.to_mesh(me); o=D.objects.new('p',me); s.collection.objects.link(o); bpy.context.view_layer.objects.active=o; o.select_set(True); return fin(m,bev,5)
Y=mat('#FFC22E',.22,coat=.8); cx=-.05
prof([(cx-1.62,Z+.34),(cx-1.66,Z+.86),(cx-1.5,Z+.98),(cx+1.45,Z+.94),(cx+1.64,Z+.8),(cx+1.62,Z+.34)],-.62,.62,Y,.11)
prof([(cx-1.08,Z+.92),(cx-.72,Z+1.52),(cx+.42,Z+1.54),(cx+.98,Z+.92)],-.54,.54,Y,.1)
card('driver',cx-.05,-.665,Z+1.17,1.72,.9)
for wx in (cx-.98,cx+1.0): cyl(wx,-.5,Z+.32,.34,.3,mat('#1E1F28',.6),.05,(math.pi/2,0,0)); cyl(wx,-.67,Z+.32,.2,.04,mat('#E6E9F0',.25,.6),.015,(math.pi/2,0,0)); cyl(wx,.5,Z+.32,.34,.3,mat('#1E1F28',.6),.05,(math.pi/2,0,0))
box(cx,-.63,Z+.42,1.3,.05,.12,mat('#2A2C38',.5),.02); box(cx+1.63,-.35,Z+.7,.07,.3,.16,mat('#FFF3C4',.2,em=14),.03); box(cx-1.65,-.35,Z+.72,.05,.26,.14,mat('#FF3A30',.3,em=6),.02); box(cx-.12,0,Z+1.62,.42,.24,.13,mat('#FFF6DC',.3,em=2),.04); box(cx-.35,-.635,Z+.78,.2,.04,.04,mat('#E6E9F0',.25,.8),.01)
light('SPOT',cx+1.7,-.3,Z+.7,500,'#FFEFC0',.1,(cx+6,-.6,0))
card('splash',cx-1.35,-.86,.42,1.5,.95); card('splash',cx+.72,-.92,.36,1.15,.95)
# a clear film of water under the car
sph(cx,-.2,.0,1,mat('#8FCBFF',.02,tr=.6,coat=1),(2.7,1.1,.085))
rn=mat('#DCEBFF',.3,em=.9)
for k in range(380): y=R.uniform(-2.4,3.2); cyl(R.uniform(-4,4),y,R.uniform(0,6.5),.0045,R.uniform(.18,.42),rn,0,(0,.16,0),v=5)
light('AREA',-3.5,-5,6,420,'#BFD0FF',4,(0,0,.8)); light('AREA',5,1,7,260,'#FFB98A',3,(0,1,1)); light('AREA',0,-3.2,1.2,28,'#FFE0B0',1.5,(0,0,1))
world('#4A4F8E',.75); cam((.35,-7.6,1.8),(.02,.4,1.78),36,7.0,2.4); go('street')
