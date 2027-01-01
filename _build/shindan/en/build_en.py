import re,os
H=os.path.dirname(os.path.abspath(__file__))+'/';P=H+'../';OUT=H+'../../../en/quiz/';rd=lambda f:open(f,encoding='utf8').read()
s=rd(P+'page.html')
T=[('lang="ja"','lang="en"'),('href="https://artslogix.github.io/japan-art-map/">JAPAN ART MAP を見る','href="https://artslogix.github.io/japan-art-map/en/">Open JAPAN ART MAP'),('<span>芸術祭おすすめ診断 2027</span>','<span>Art Festival Finder 2027</span>'),
('答えをもとに描いた抽象画','Abstract picture drawn from your answers'),('今年、あなたが行くべき芸術祭は？','Which art festival in Japan is right for your trip?'),
('好きなアート、旅の過ごし方、動ける時期など8つの質問に答えると、2027年に訪ねられる全国19の芸術祭・アートスポットから、いちばん合う行き先を理由つきでおすすめします。','Tell us what art you love, when you’re coming and whether you’ll have a car. We’ll match you with one of 19 festivals and art spots you can visit in 2027, from rice-field sculpture to photography in Kyoto temples, and tell you why.'),
('おすすめを見つける','Find my festival'),('所要時間は1分ほど。登録はいりません。','9 questions, about a minute. No sign-up.'),
('ほかにも合う芸術祭','Also a good match'),('会期は2027年1月1日時点の掲載情報です。お出かけ前に公式サイトでご確認ください。作家名には、過去の参加作家や常設作品を含みます。おすすめは、答えと各芸術祭の特徴の重なりから計算しています。','Dates as listed on January 1, 2027. Please check dates and transport on the official site before you travel. Artist names may include past editions and permanent works. Matches are calculated from how your answers overlap with each place.'),
('全国86の芸術祭を、地図から探す','Explore all 86 festivals on the map'),('JAPAN ART MAPでは、時期、旅のテーマ、東京からの距離で芸術祭を絞り込めます。気になる場所の近くで、ほかの芸術祭も見つかります。','JAPAN ART MAP lets you filter art festivals by date, theme and distance from Tokyo, and see what else is near the places on your itinerary.'),
('JAPAN ART MAPの画面。左に一覧、中央に詳細、右に全国の芸術祭を示した地図','JAPAN ART MAP: a festival list, details and a map of Japan'),('86の芸術祭をすべて見る','See all 86 festivals'),
('大地の芸術祭を選んだ詳細画面と地図','Festival details in JAPAN ART MAP'),('会期、見どころ、場所がひと目でわかる','Dates, highlights and travel time at a glance'),('展覧会の一覧とおすすめの画面','Map zoomed in around Tokyo and Niigata'),('旅に合わせて、美術館の展覧会も探せる','Zoom in to see what’s near your route'),
('条件を変えて、もう一度','Try different plans'),('時期や距離を変えると、別の芸術祭が出てきます。','Change your dates or your base and you’ll get a different festival.'),('もう一度診断する','Start again'),
('候補19か所の地図。答えに合う場所ほど点が大きくなる','Map of the 19 places. Better matches have bigger dots'),('　点が大きいほど、合う場所です',' · Bigger dot, better match'),('>戻る<','>Back<'),('>次へ<','>Next<'),
('>地図で見る</a>','>See on map</a>'),('>公式サイト</a>`','>Official site</a>`'),
('あなたが今年、行くべき芸術祭は','Your festival in 2027 is'),('今年のおすすめ','Recommended for 2027'),('答えの${b.all}項目のうち、${b.ok}項目に合っています','Matches ${b.ok} of your ${b.all} preferences'),('こんな人に合います','Good for you if you like'),
('合わなかった希望：${b.miss.slice(0,4).join(\'、\')}','Doesn’t match: ${b.miss.slice(0,4).join(\'; \')}'),('地図で場所を見る','See it on the map'),('公式サイト</a></div>','Official site</a></div>'),('自分に合う芸術祭を見つける','Find my own festival'),
('合う点：${x.hit.slice(0,3).map(h=>h[0]).join(\'、\')}','Why: ${x.hit.slice(0,3).map(h=>h[0]).join(\'; \')}'),('`「${f.n}」を地図で見る`','`See ${f.n} on the map`'),
]
for a,b in T:
    n=s.count(a);assert n>=1,a
    s=s.replace(a,b)
s=s.replace("${md(f)}　${f.p}","${md(f)} · ${f.p}").replace("${md(x.f)}　${x.f.p}","${md(x.f)} · ${x.f.p}").replace("outline:0\">${f.n.replace(/(芸術祭|ARTIST|国際陶磁器|現代日本|YCAM)(?=.)/,'$1<wbr>')}","outline:0\">${f.n}")
s=s.replace("QS","QV").replace("QV.slice(0,5).map(q=>q.o.find(o=>o[0]===k)).find(Boolean)[1]","(QV.map(q=>q.o.find(o=>o[0]===k)).find(Boolean)||[])[1]").replace("f.r[k]]),miss:[]","f.r[k]]).filter(h=>h[0]),miss:[]")
s=re.sub(r'(?<![A-Za-z$])F\.(map|find|indexOf)',r'FV.\1',s).replace('card,F,','card,F:FV,')
s=s.replace("BASE='https://artslogix.github.io/japan-art-map/'","ROOT='https://artslogix.github.io/japan-art-map/',BASE=ROOT+'en/'").replace("BASE+'shindan/'","BASE+'quiz/'").replace("includes('shindan')","includes('/quiz/')")
s=s.replace('href="https://artslogix.github.io/japan-art-map/" target','href="https://artslogix.github.io/japan-art-map/en/" target')
# 行き方をいつも出す
a="<p class=\"lead\">${f.d}</p>\n <h2";assert s.count(a)==1
s=s.replace(a,"<p class=\"lead\">${f.d}</p><p class=\"way\"><b>Getting there</b>${f.way}</p>\n <h2")
a="<p>${x.f.d}</p>";assert s.count(a)==1
s=s.replace(a,a+"<p class=\"way\"><b>Getting there</b>${x.f.way}</p>")
assert 'mine?9:5' in s;s=s.replace('mine?9:5','mine?12:5')
s=s.replace('.why{margin','.way{margin-top:14px}.way b{display:block;font-size:14px}.why{margin',1).replace('.hint{','h1{font-size:clamp(30px,3.9vw,44px)!important}.hint{',1).replace('word-break:keep-all;overflow-wrap:anywhere','overflow-wrap:break-word')
s=re.sub(r'width="996" height="622"','width="680" height="425"',s);s=re.sub(r'width="1211" height="757"','width="676" height="422"',s)
jl=rd(P+'logic.js')
base=''.join(l+'\n' for l in jl.split('\n') if re.match(r'const (today|km|band)=|function (inSeason|axes|key|seedOf| add)',l) or l.startswith(" add('") or l.startswith(' return s.map'))
code=rd(P+'data.js')+rd(H+'en.js')+base+rd(H+'logic_en.js')+rd(P+'art.js')
D='Find the right art festival in Japan for your 2027 trip. Answer 9 quick questions about the art you love, your dates and how you travel, and get a match with reasons and how to get there.'
code=code.replace('今年、行くべき芸術祭は','Your art festival in Japan').replace('私が今年、行くべき芸術祭は','My art festival in Japan').replace('芸術祭おすすめ診断 2027　JAPAN ART MAP','Art Festival Finder 2027 | JAPAN ART MAP').replace("md(f)+'　'+f.p","md(f)+' | '+f.p")
ROOT='https://artslogix.github.io/japan-art-map/'
GA="""<script async src="https://www.googletagmanager.com/gtag/js?id=G-PK81WLMXKD"></script>
<script>window.dataLayer=window.dataLayer||[];function gtag(){dataLayer.push(arguments)}gtag('js',new Date());gtag('config','G-PK81WLMXKD',{site_language:'en',content_group:'quiz/en'});</script>"""
def make(path,title,desc,preset,ogp,index):
    url=ROOT+'en/quiz/'+path
    alt=f'''<link rel="canonical" href="{url}">
<link rel="alternate" hreflang="en" href="{ROOT}en/quiz/"><link rel="alternate" hreflang="ja" href="{ROOT}shindan/">''' if index else ''
    head=GA+f'''
<meta name="robots" content="{'index,follow,max-image-preview:large' if index else 'noindex,follow'}">
{alt}
<meta name="theme-color" content="#1d1a18">
<meta property="og:site_name" content="JAPAN ART MAP"><meta property="og:type" content="website"><meta property="og:locale" content="en_US">
<meta property="og:url" content="{url}"><meta property="og:title" content="{title}"><meta property="og:description" content="{desc}">
<meta property="og:image" content="{ROOT}en/quiz/ogp/{ogp}.jpg"><meta property="og:image:width" content="1200"><meta property="og:image:height" content="630">
<meta name="twitter:card" content="summary_large_image"><meta name="twitter:image" content="{ROOT}en/quiz/ogp/{ogp}.jpg">'''
    t=s.replace('<meta name="claude:search" content="__DESC__">\n','').replace('__TITLE__',title).replace('__DESC__',desc).replace('__HEAD__',head).replace('__PRESET__',preset).replace('__JP__',rd(P+'jp.json')).replace('__CODE__',code).replace('__IMG__','/japan-art-map/en/quiz/')
    os.makedirs(OUT+path,exist_ok=True);open(OUT+path+'index.html','w',encoding='utf8').write(t)
make('','Which art festival in Japan is right for your trip? | Art Festival Finder 2027',D,'null','top',True)
fs=re.findall(r"^(\w+):\{n:'([^']+)'",rd(H+'en.js'),re.M);assert len(fs)==19
for i,n in fs: make(i+'/',f'{n} | Art Festival Finder 2027','Matched from the art you love, your dates and how you travel. Find your own art festival in Japan with 9 quick questions.',f"'{i}'",i,False)
import shutil
os.makedirs(OUT+'img',exist_ok=True)
for f in os.listdir(H+'img'): shutil.copy(H+'img/'+f,OUT+'img/'+f)
print('en/quiz:',1+len(fs),'pages')
