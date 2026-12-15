import numpy as np, wave
SR=44100; D=40.0; N=int(SR*D); out=np.zeros((N,2))
bpm=112; beat=60/bpm
def note(f): return 440*2**((f-69)/12)
chords=[[60,64,67],[55,59,62,67],[57,60,64],[53,57,60,65]]  # C G Am F
bass=[36,43,45,41]
t_all=np.arange(N)/SR
def add(sig,start,pan=0.0,gain=1.0):
    i=int(start*SR); j=min(N,i+len(sig)); 
    if i>=N: return
    s=sig[:j-i]*gain; out[i:j,0]+=s*(1-pan)/1; out[i:j,1]+=s*(1+pan)/1
def pluck(f,dur=0.5):
    t=np.arange(int(dur*SR))/SR
    env=np.exp(-t*7)*(1-np.exp(-t*400))
    return (np.sin(2*np.pi*f*t)+0.3*np.sin(4*np.pi*f*t)+0.12*np.sin(6*np.pi*f*t))*env
def pad(fs,dur):
    t=np.arange(int(dur*SR))/SR
    env=np.minimum(1,t/0.8)*np.minimum(1,(dur-t)/0.6)
    s=sum(np.sin(2*np.pi*f*t)+0.5*np.sin(2*np.pi*f*1.003*t) for f in fs)
    return s*env/len(fs)
def kick():
    t=np.arange(int(0.35*SR))/SR; f=50+90*np.exp(-t*30)
    return np.sin(2*np.pi*np.cumsum(f)/SR)*np.exp(-t*9)
def hat():
    t=np.arange(int(0.06*SR))/SR; n=np.random.default_rng(1).standard_normal(len(t))
    n=np.diff(n,prepend=0); return n*np.exp(-t*70)
bar=4*beat; nbars=int(D/bar)+1
for b in range(nbars):
    st=b*bar; c=chords[b%4]
    if st>=D: break
    add(pad([note(x) for x in c],bar+0.3),st,gain=0.16)
    add(pluck(note(bass[b%4]),bar*0.9)*0.9,st,gain=0.22)
    arp=[c[0],c[1],c[2],c[1]+12 if len(c)<4 else c[3],c[2]+12,c[1]+12,c[2],c[1]]
    for k in range(8):
        tt=st+k*beat/2
        if tt>=2.2: add(pluck(note(arp[k]+12),0.45),tt,pan=0.25*(1 if k%2 else -1),gain=0.10)
    for k in range(4):
        tt=st+k*beat
        if 4.6<=tt<38.5: add(kick(),tt,gain=0.30)
        if 9.0<=tt<38.5: add(hat(),tt+beat/2,pan=0.3,gain=0.06)
# whoosh at scene changes
for tc in [4.6,9.0,14.5,19.5,24.5,29.5,33.8]:
    t=np.arange(int(0.5*SR))/SR; n=np.random.default_rng(int(tc*10)).standard_normal(len(t))
    n=np.convolve(n,np.ones(30)/30,mode='same'); env=np.sin(np.pi*t/0.5)**2
    add(n*env,tc-0.25,gain=0.35)
# chime on correct answer
for i,f in enumerate([76,79,84]): add(pluck(note(f),0.6),21.2+i*0.08,gain=0.12)
fade=np.ones(N); fi=int(1.0*SR); fo=int(2.5*SR)
fade[:fi]=np.linspace(0,1,fi); fade[-fo:]=np.linspace(1,0,fo)
out*=fade[:,None]
out/=np.max(np.abs(out))/0.6
w=wave.open('music.wav','wb'); w.setnchannels(2); w.setsampwidth(2); w.setframerate(SR)
w.writeframes((out*32767).astype(np.int16).tobytes()); w.close(); print("ok")
