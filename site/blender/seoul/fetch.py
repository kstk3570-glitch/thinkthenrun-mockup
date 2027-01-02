"""Overture Maps와 지형 자료를 받는다. 사용: python3 fetch.py <저장 폴더> <종류> ..."""
import concurrent.futures as cf,math,os,sys,time,urllib.request,pyarrow.dataset as ds, pyarrow.compute as pc, pyarrow.fs as fs, pyarrow.parquet as pq
R='2026-12-16.0'; W,S,E,N=126.76,37.42,127.19,37.705
f=fs.S3FileSystem(anonymous=True,region='us-west-2',proxy_options=os.environ.get('HTTPS_PROXY'),request_timeout=120,connect_timeout=30)
T={'building':('buildings',['id','names','class','subtype','height','num_floors','has_parts','bbox','geometry']),
'segment':('transportation',['class','subclass','subtype','names','road_flags','access_restrictions','bbox','geometry']),
'place':('places',['names','basic_category','confidence','bbox','geometry']),
'water':('base',['class','subtype','names','bbox','geometry']),
'land_use':('base',['class','subtype','names','bbox','geometry']),
'land':('base',['class','subtype','names','height','bbox','geometry']),
'land_cover':('base',['subtype','bbox','geometry']),
}
for t in sys.argv[2:]:
    th,cols=T[t]; t0=time.time()
    d=ds.dataset(f'overturemaps-us-west-2/release/{R}/theme={th}/type={t}/',filesystem=f,format='parquet')
    cols=[c for c in cols if c in d.schema.names]
    b=lambda k:pc.field('bbox',k)
    q=(b('xmin')<E)&(b('xmax')>W)&(b('ymin')<N)&(b('ymax')>S)
    tb=d.to_table(columns=cols,filter=q); pq.write_table(tb,f'{sys.argv[1]}/raw/{t}.parquet'); print(t,tb.num_rows,round(time.time()-t0),cols,flush=True)
z=12
fx=lambda l:int((l+180)/360*2**z); fy=lambda a:int((1-math.asinh(math.tan(math.radians(a)))/math.pi)/2*2**z)
def tile(t):
    url='https://s3.amazonaws.com/elevation-tiles-prod/terrarium/%d/%d/%d.png'%(z,*t)
    open(f'{sys.argv[1]}/dem/{t[0]}_{t[1]}.png','wb').write(urllib.request.urlopen(url).read())
list(cf.ThreadPoolExecutor(8).map(tile,[(x,y) for x in range(fx(126.74),fx(127.21)+1) for y in range(fy(37.72),fy(37.40)+1)]))
