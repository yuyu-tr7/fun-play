import json,math,struct
from pathlib import Path
import sys
land=json.loads((Path(__file__).parent/'data/earth-land.json').read_text());rings=[]
for f in land['features']:
 g=f['geometry'];polys=g['coordinates'] if g['type']=='MultiPolygon' else [g['coordinates']]
 for poly in polys:
  ring=poly[0];xs=[v[0] for v in ring];ys=[v[1] for v in ring];rings.append((min(xs),max(xs),min(ys),max(ys),ring))
def is_land(x,y):
 for lo,hi,bot,top,ring in rings:
  if not(lo<=x<=hi and bot<=y<=top):continue
  inside=False;j=len(ring)-1
  for i in range(len(ring)):
   a,b=ring[i],ring[j]
   if (a[1]>y)!=(b[1]>y) and x<(b[0]-a[0])*(y-a[1])/(b[1]-a[1])+a[0]:inside=not inside
   j=i
  if inside:return True
 return False
positions=[];normals=[];colors=[]
def point(lon,lat,r):
 a=math.radians(lon);b=math.radians(lat);return (r*math.cos(b)*math.sin(a),r*math.sin(b),r*math.cos(b)*math.cos(a))
for lat in range(-90,90,2):
 for lon in range(-180,180,2):
  solid=is_land(lon+1,lat+1);r=1.015 if solid else 1
  if "--particles" in sys.argv and not solid: continue
  color=(.76,.65,.49) if solid else (.72,.72,.77)
  q=[point(lon,lat,r),point(lon+2,lat,r),point(lon+2,lat+2,r),point(lon,lat+2,r)]
  for k in [0,1,2,0,2,3]:positions.extend(q[k]);normals.extend(v/r for v in q[k]);colors.extend(color)
arrays=[positions,normals,colors];data=b'';views=[];access=[]
for arr in arrays:
 blob=struct.pack('<%sf'%len(arr),*arr);views.append({'buffer':0,'byteOffset':len(data),'byteLength':len(blob),'target':34962});data+=blob
 access.append({'bufferView':len(views)-1,'componentType':5126,'count':len(arr)//3,'type':'VEC3'})
access[0].update(min=[-1.015]*3,max=[1.015]*3)
g={'asset':{'version':'2.0','generator':'Fun & Play / Natural Earth public-domain land polygons'},'scene':0,'scenes':[{'nodes':[0]}],'nodes':[{'mesh':0}],'meshes':[{'primitives':[{'attributes':{'POSITION':0,'NORMAL':1,'COLOR_0':2},'material':0}]}],'materials':[{'doubleSided':True,'pbrMetallicRoughness':{'metallicFactor':0,'roughnessFactor':.8}}],'buffers':[{'byteLength':len(data)}],'bufferViews':views,'accessors':access}
j=json.dumps(g,separators=(',',':')).encode();j+=b' '*((-len(j))%4);data+=b'\0'*((-len(data))%4)
Path('public/particle-globe.glb' if '--particles' in sys.argv else 'public/globe.glb').write_bytes(struct.pack('<III',0x46546c67,2,28+len(j)+len(data))+struct.pack('<II',len(j),0x4e4f534a)+j+struct.pack('<II',len(data),0x004e4942)+data)
