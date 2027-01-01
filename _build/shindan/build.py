"""診断ページ shindan/ を作る。 python3 _build/shindan/build.py
設問・候補・理由: data.js / 計算: logic.js / 絵: art.js / 画面: page.html
リンクカード(shindan/ogp)は ogp.py で作る。"""
import os,re,shutil
H=os.path.dirname(os.path.abspath(__file__));OUT=os.path.join(H,'..','..','shindan')
p=lambda f:open(os.path.join(H,f),encoding='utf8').read()
BASE='https://artslogix.github.io/japan-art-map/'
T='今年、あなたが行くべき芸術祭は？｜芸術祭おすすめ診断 2027'
D='好きなアート、旅の過ごし方、動ける時期など8つの質問から、2027年にあなたが行くべき芸術祭を、理由つきでおすすめする診断です。'
code=p('data.js')+p('logic.js')+p('art.js')
GA="""<script async src="https://www.googletagmanager.com/gtag/js?id=G-PK81WLMXKD"></script>
<script>window.dataLayer=window.dataLayer||[];function gtag(){dataLayer.push(arguments)}gtag('js',new Date());gtag('config','G-PK81WLMXKD',{site_language:'ja',content_group:'shindan/ja'});</script>"""
def make(path,title,desc,preset,ogp,index):
    url=BASE+'shindan/'+path
    head=GA+f'''
<meta name="robots" content="{'index,follow,max-image-preview:large' if index else 'noindex,follow'}">
{f'<link rel="canonical" href="{url}"><link rel="alternate" hreflang="ja" href="{url}"><link rel="alternate" hreflang="en" href="{BASE}en/quiz/"><link rel="alternate" hreflang="ko" href="{BASE}ko/quiz/"><link rel="alternate" hreflang="zh-CN" href="{BASE}zh-cn/quiz/"><link rel="alternate" hreflang="zh-TW" href="{BASE}zh-tw/quiz/">' if index else ''}
<meta name="theme-color" content="#1d1a18">
<meta property="og:site_name" content="JAPAN ART MAP"><meta property="og:type" content="website"><meta property="og:locale" content="ja_JP">
<meta property="og:url" content="{url}"><meta property="og:title" content="{title}"><meta property="og:description" content="{desc}">
<meta property="og:image" content="{BASE}shindan/ogp/{ogp}.jpg"><meta property="og:image:width" content="1200"><meta property="og:image:height" content="630">
<meta name="twitter:card" content="summary_large_image"><meta name="twitter:image" content="{BASE}shindan/ogp/{ogp}.jpg">'''
    s=p('page.html').replace('<meta name="claude:search" content="__DESC__">\n','')
    s=s.replace('__TITLE__',title).replace('__DESC__',desc).replace('__HEAD__',head).replace('__PRESET__',preset).replace('__JP__',p('jp.json')).replace('__CODE__',code).replace('__IMG__','/japan-art-map/shindan/')
    d=os.path.join(OUT,path);os.makedirs(d,exist_ok=True);open(os.path.join(d,'index.html'),'w',encoding='utf8').write(s)
make('',T,D,'null','top',True)
fs=re.findall(r"\{id:'(\w+)',n:'([^']+)'",p('data.js'))
for i,n in fs: make(i+'/',f'今年、行くべき芸術祭は「{n}」｜芸術祭おすすめ診断 2027','好きなアート、旅の過ごし方、動ける時期から選びました。あなたに合う芸術祭も、8つの質問でわかります。',f"'{i}'",i,False)
os.makedirs(os.path.join(OUT,'img'),exist_ok=True)
for f in os.listdir(os.path.join(H,'img')): shutil.copy(os.path.join(H,'img',f),os.path.join(OUT,'img',f))
print('shindan:',1+len(fs),'pages')
