"""旅行者版の診断（9問）を en / ko / zh-cn / zh-tw の <言語>/quiz/ に作る。
python3 _build/shindan/visitor/build.py
質問・理由文: <言語>.js / 画面の文: ui.json（"ja" は ../page.html の元の文。page.html を変えたらここも直す）
zh-tw.js は zh-cn.js を台湾の用語に直したもの。計算は logic.js で共通。"""
import re,os,json,shutil
H=os.path.dirname(os.path.abspath(__file__))+'/';P=H+'../';rd=lambda f:open(f,encoding='utf8').read()
ROOT='https://artslogix.github.io/japan-art-map/';UI=json.loads(rd(H+'ui.json'))
LANGS={'en':'en','ko':'ko','zh-cn':'zh-CN','zh-tw':'zh-TW'}
ALT=f'<link rel="alternate" hreflang="ja" href="{ROOT}shindan/">'+''.join(f'<link rel="alternate" hreflang="{h}" href="{ROOT}{l}/quiz/">' for l,h in LANGS.items())
def build(L):
    U=UI[L];OUT=P+'../../'+L+'/quiz/';s=rd(P+'page.html')
    for a,b in zip(UI['ja'],U['T']):
        assert a in s,a;s=s.replace(a,b)
    s=s.replace("${md(f)}　${f.p}","${md(f)} · ${f.p}").replace("${md(x.f)}　${x.f.p}","${md(x.f)} · ${x.f.p}").replace("outline:0\">${f.n.replace(/(芸術祭|ARTIST|国際陶磁器|現代日本|YCAM)(?=.)/,'$1<wbr>')}","outline:0\">${f.n}")
    s=s.replace("QS","QV").replace("QV.slice(0,5).map(q=>q.o.find(o=>o[0]===k)).find(Boolean)[1]","(QV.map(q=>q.o.find(o=>o[0]===k)).find(Boolean)||[])[1]").replace("f.r[k]]),miss:[]","f.r[k]]).filter(h=>h[0]),miss:[]")
    s=re.sub(r'(?<![A-Za-z$])F\.(map|find|indexOf)',r'FV.\1',s).replace('card,F,','card,F:FV,')
    s=s.replace("BASE='https://artslogix.github.io/japan-art-map/'","ROOT='https://artslogix.github.io/japan-art-map/',BASE=ROOT+'"+L+"/'").replace("BASE+'shindan/'","BASE+'quiz/'").replace("includes('shindan')","includes('/quiz/')")
    s=s.replace('href="https://artslogix.github.io/japan-art-map/" target','href="https://artslogix.github.io/japan-art-map/'+L+'/" target')
    # 行き方をいつも出す
    a="<p class=\"lead\">${f.d}</p>\n <h2";assert s.count(a)==1
    s=s.replace(a,"<p class=\"lead\">${f.d}</p><p class=\"way\"><b>"+U['go']+"</b>${f.way}</p>\n <h2")
    a="<p>${x.f.d}</p>";assert s.count(a)==1
    s=s.replace(a,a+"<p class=\"way\"><b>"+U['go']+"</b>${x.f.way}</p>")
    assert 'mine?9:5' in s;s=s.replace('mine?9:5','mine?12:5')
    s=s.replace('.why{margin','.way{margin-top:14px}.way b{display:block;font-size:14px}.why{margin',1).replace('.hint{','h1{font-size:clamp(30px,3.9vw,44px)!important}.hint{',1).replace('word-break:keep-all;overflow-wrap:anywhere','overflow-wrap:break-word')
    s=re.sub(r'width="996" height="622"','width="680" height="425"',s);s=re.sub(r'width="1211" height="757"','width="676" height="422"',s)
    if L!='en':
        fam=U['font'];s=s.replace('family=Zen+Kaku+Gothic+New:wght@500;700;900','family='+fam.replace(' ','+')+':wght@500;700;900').replace('"Zen Kaku Gothic New","Hiragino Kaku Gothic ProN","Yu Gothic"','"'+fam+'"')
        s=s.replace('.way{margin-top','body{word-break:'+('keep-all' if L=='ko' else 'normal')+';overflow-wrap:anywhere}.way{margin-top',1)
    jl=rd(P+'logic.js')
    base=''.join(l+'\n' for l in jl.split('\n') if re.match(r'const (today|km|band)=|function (inSeason|axes|key|seedOf| add)',l) or l.startswith(" add('") or l.startswith(' return s.map'))
    art=rd(P+'art.js').replace('今年、行くべき芸術祭は',U['card']).replace('芸術祭おすすめ診断 2027　JAPAN ART MAP',U['foot']+' | JAPAN ART MAP').replace("md(f)+'　'+f.p","md(f)+' | '+f.p").replace('"Zen Kaku Gothic New","Hiragino Kaku Gothic ProN","Yu Gothic"','"'+U['font']+'"')
    code=rd(P+'data.js')+rd(H+L+'.js')+base+rd(H+'logic.js')+art
    GA=f"""<script async src="https://www.googletagmanager.com/gtag/js?id=G-PK81WLMXKD"></script>
<script>window.dataLayer=window.dataLayer||[];function gtag(){{dataLayer.push(arguments)}}gtag('js',new Date());gtag('config','G-PK81WLMXKD',{{site_language:'{L}',content_group:'quiz/{L}'}});</script>"""
    def make(path,title,desc,preset,ogp,index):
        url=ROOT+L+'/quiz/'+path;img=f'{ROOT}{L}/quiz/ogp/{ogp}.jpg'
        head=GA+f'''
<meta name="robots" content="{'index,follow,max-image-preview:large' if index else 'noindex,follow'}">
{f'<link rel="canonical" href="{url}">'+ALT if index else ''}
<meta name="theme-color" content="#1d1a18">
<meta property="og:site_name" content="JAPAN ART MAP"><meta property="og:type" content="website"><meta property="og:locale" content="{U['loc']}">
<meta property="og:url" content="{url}"><meta property="og:title" content="{title}"><meta property="og:description" content="{desc}">
<meta property="og:image" content="{img}"><meta property="og:image:width" content="1200"><meta property="og:image:height" content="630">
<meta name="twitter:card" content="summary_large_image"><meta name="twitter:image" content="{img}">'''
        t=s.replace('<meta name="claude:search" content="__DESC__">\n','').replace('__TITLE__',title).replace('__DESC__',desc).replace('__HEAD__',head).replace('__PRESET__',preset).replace('__JP__',rd(P+'jp.json')).replace('__CODE__',code).replace('__IMG__',f'/japan-art-map/{L}/quiz/')
        os.makedirs(OUT+path,exist_ok=True);open(OUT+path+'index.html','w',encoding='utf8').write(t)
    make('',U['title'],U['D'],'null','top',True)
    fs=re.findall(r"^(\w+):\{n:'([^']+)'",rd(H+L+'.js'),re.M);assert len(fs)==19
    for i,n in fs: make(i+'/',f"{n} | {U['foot']}",U['RD'],f"'{i}'",i,False)
    os.makedirs(OUT+'img',exist_ok=True)
    for f in os.listdir(H+'img/'+L): shutil.copy(H+'img/'+L+'/'+f,OUT+'img/'+f)
    print(L+'/quiz:',1+len(fs),'pages')
for L in LANGS: build(L)
