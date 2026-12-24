import bpy,math,random,sys,os
HERE=os.path.dirname(os.path.abspath(__file__))
from mathutils import Vector as V
bpy.ops.wm.read_factory_settings(use_empty=True); s=bpy.context.scene; D=bpy.data
s.render.resolution_x=1080; s.render.resolution_y=1920
lin=lambda h:tuple(((int(h[i:i+2],16)/255)/12.92 if int(h[i:i+2],16)<11 else ((int(h[i:i+2],16)/255+.055)/1.055)**2.4) for i in (1,3,5))+(1,)
MC={}
def mat(c,r=.6,m=0,bump=0,bs=30,em=0,tr=0,coat=0,sss=0):
    k=(c,r,m,bump,bs,em,tr,coat,sss)
    if k in MC: return MC[k]
    x=D.materials.new('m'); x.use_nodes=True; p=x.node_tree.nodes['Principled BSDF']; p.inputs['Base Color'].default_value=lin(c); p.inputs['Roughness'].default_value=r; p.inputs['Metallic'].default_value=m; p.inputs['Transmission Weight'].default_value=tr; p.inputs['Coat Weight'].default_value=coat; p.inputs['Subsurface Weight'].default_value=sss; p.inputs['Subsurface Radius'].default_value=(.3,.1,.06)
    if em: p.inputs['Emission Color'].default_value=lin(c); p.inputs['Emission Strength'].default_value=em
    if bump: n=x.node_tree.nodes.new('ShaderNodeTexNoise'); n.inputs['Scale'].default_value=bs; n.inputs['Detail'].default_value=6; b=x.node_tree.nodes.new('ShaderNodeBump'); b.inputs['Strength'].default_value=bump; tc=x.node_tree.nodes.new('ShaderNodeTexCoord'); x.node_tree.links.new(tc.outputs['Object'],n.inputs['Vector']); x.node_tree.links.new(n.outputs[0],b.inputs['Height']); x.node_tree.links.new(b.outputs[0],p.inputs['Normal'])
    MC[k]=x; return x
def fin(m,bev=0,seg=3,smooth=True):
    o=bpy.context.object; o.data.materials.append(m)
    if bev: b=o.modifiers.new('b','BEVEL'); b.width=bev; b.segments=seg; b.limit_method='ANGLE'
    if smooth: [setattr(p,'use_smooth',True) for p in o.data.polygons]; bpy.ops.object.shade_auto_smooth(angle=.7) if hasattr(bpy.ops.object,'shade_auto_smooth') else None
    return o
def box(x,y,z,w,d,h,m,bev=.02,rot=(0,0,0)): bpy.ops.mesh.primitive_cube_add(size=1,location=(x,y,z),rotation=rot); o=bpy.context.object; o.scale=(w,d,h); bpy.ops.object.transform_apply(location=False,rotation=False); return fin(m,bev)
def cyl(x,y,z,r,h,m,bev=.01,rot=(0,0,0),r2=None,v=48): bpy.ops.mesh.primitive_cone_add(vertices=v,radius1=r,radius2=r if r2 is None else r2,depth=h,location=(x,y,z),rotation=rot); return fin(m,bev)
def sph(x,y,z,r,m,sc=(1,1,1)): bpy.ops.mesh.primitive_uv_sphere_add(segments=48,ring_count=24,radius=r,location=(x,y,z)); o=bpy.context.object; o.scale=sc; return fin(m)
def card(img,x,y,z,w,em=.35,rot=(math.pi/2,0,0),shadow=True): # a 2D cut-out standing in the 3D set
    im=D.images.load(f'{HERE}/art/{img}.png',check_existing=True); h=w*im.size[1]/im.size[0]; bpy.ops.mesh.primitive_plane_add(size=1,location=(x,y,z),rotation=rot); o=bpy.context.object; o.scale=(w,h,1)
    m=D.materials.new(img); m.use_nodes=True; t=m.node_tree; N=t.nodes.new; L=t.links.new; [t.nodes.remove(n) for n in list(t.nodes)]; i=N('ShaderNodeTexImage'); i.image=im; i.extension='CLIP'; d=N('ShaderNodeBsdfDiffuse'); e=N('ShaderNodeEmission'); mx=N('ShaderNodeMixShader'); mx.inputs[0].default_value=em; tr=N('ShaderNodeBsdfTransparent'); al=N('ShaderNodeMixShader'); ou=N('ShaderNodeOutputMaterial')
    L(i.outputs[0],d.inputs[0]); L(i.outputs[0],e.inputs[0]); L(d.outputs[0],mx.inputs[1]); L(e.outputs[0],mx.inputs[2]); L(i.outputs[1],al.inputs[0]); L(tr.outputs[0],al.inputs[1]); L(mx.outputs[0],al.inputs[2]); L(al.outputs[0],ou.inputs[0]); o.data.materials.append(m); o.visible_shadow=shadow; return o
def light(k,x,y,z,e,c='#FFFFFF',sz=1,at=None):
    l=D.lights.new('l',k); l.energy=e; l.color=lin(c)[:3]
    if k=='AREA': l.size=sz
    elif k=='SUN': l.angle=sz
    else: l.shadow_soft_size=sz
    o=D.objects.new('l',l); s.collection.objects.link(o); o.location=(x,y,z)
    if at: o.rotation_euler=(V(at)-V((x,y,z))).to_track_quat('-Z','Y').to_euler()
    return o
def world(c,e=1): w=D.worlds.new('w'); s.world=w; w.use_nodes=True; b=w.node_tree.nodes['Background']; b.inputs[0].default_value=lin(c); b.inputs[1].default_value=e
def cam(p,at,lens=35,focus=None,f=2.8):
    c=D.objects.new('c',D.cameras.new('c')); s.collection.objects.link(c); s.camera=c; c.location=p; c.rotation_euler=(V(at)-V(p)).to_track_quat('-Z','Y').to_euler(); c.data.lens=lens; c.data.sensor_fit='VERTICAL'; c.data.sensor_height=36
    if focus: c.data.dof.use_dof=True; c.data.dof.focus_distance=focus; c.data.dof.aperture_fstop=f
def go(n,spp=48,exp=0):
    q='--lo' in sys.argv; s.render.engine='CYCLES'; s.cycles.samples=16 if q else spp; s.cycles.adaptive_threshold=.04; s.cycles.use_denoising=True; s.cycles.max_bounces=6; s.cycles.transparent_max_bounces=24; s.cycles.sample_clamp_indirect=4; s.view_settings.view_transform='AgX'; s.view_settings.look='AgX - Medium High Contrast'; s.view_settings.exposure=exp; s.render.resolution_x=1080; s.render.resolution_y=1920; s.render.resolution_percentage=40 if q else int(__import__('os').environ.get('PC','100')); s.render.filepath=f'{HERE}/{n}_r.png'; bpy.ops.render.render(write_still=True)
