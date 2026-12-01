# 021 — historia encadenada épica corta: tú eres Niki Lauda (1976); del fuego a Monza en 42 días. Escena: story.html
import sys, os; sys.path.insert(0, '../../engine'); from build_lib import make
CUT = float(os.environ['CUT']) if os.environ.get('CUT') else None
ICON={k:("star","W") for k in ["extremaunción","cuarenta","correr","nürburgring","lauda","campeón","ferrari","control","chocas","arde","pilotos","fuego","humo","hospital","superarás","monza","vendas","cuarto","valentía","locura"]}
KEEP=set()
S=[dict(seg=0,at="",type="intro"),dict(seg=0,at="y cuarenta",type="rewind"),dict(seg=1,at="Nürburgring",type="track"),dict(seg=2,at="En plena",type="race"),dict(seg=2,at="Chocas",type="crash"),dict(seg=2,at="y tu coche",type="fire"),
   dict(seg=3,at="Otros",type="rescue"),dict(seg=4,at="En el hospital",type="rites"),dict(seg=5,at="Cuarenta",type="days"),dict(seg=5,at="En Monza",type="monza"),dict(seg=5,at="Y terminas",type="fourth"),
   dict(seg=6,at="¿Valentía",type="ask"),dict(seg=6,at="¿Lo pillas?",type="end"),dict(seg=6,at="Le dieron la extremaunción… y",type="loop")]
CUES={"dias0":(0,"y cuarenta"),"como":(0,"y cuarenta"),"nur":(1,"Nürburgring"),"eres":(1,"Eres Niki"),"campeon":(1,"campeón"),"plena":(2,"En plena"),"control":(2,"pierdes"),"chocas":(2,"Chocas"),"arde":(2,"y tu coche"),
 "otros":(3,"Otros"),"sacan":(3,"te sacan"),"humo":(3,"Has respirado"),"hosp":(4,"En el hospital"),"extrema":(4,"te dan"),"creen":(4,"Creen"),"d42":(5,"Cuarenta"),"vuelves":(5,"vuelves"),"monza":(5,"En Monza"),"vendas":(5,"Con las"),"cuarto":(5,"Y terminas"),
 "pregunta":(6,"¿Valentía"),"leo":(6,"Te leo"),"pillas":(6,"¿Lo pillas?"),"loop":(6,"Le dieron la extremaunción… y")}
make(ICON,KEEP,S,CUES,["chocas","arde","vuelves"],["cuarto"],cut=CUT,
 epic={"climax":["chocas","cuarto"],"heart":[["hosp","d42"]],"roar":["vuelves","cuarto"],"hit":["chocas","arde"]})
