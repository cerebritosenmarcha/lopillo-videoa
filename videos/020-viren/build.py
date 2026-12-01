# 020 — historia encadenada épica corta: tú eres Lasse Virén (Múnich 1972); te caes y ganas con récord. Escena: story.html
import sys, os; sys.path.insert(0, '../../engine'); from build_lib import make
CUT = float(os.environ['CUT']) if os.environ.get('CUT') else None
ICON={k:("star","W") for k in ["cayó","final","récord","múnich","diez","virén","doce","veinticinco","tropiezo","suelo","grupo","rendiría","levantas","segundo","adelantas","uno","otro","doscientos","última","aprietas","primero","reloj","mundo","mérito","alas"]}
KEEP=set()
S=[dict(seg=0,at="",type="intro"),dict(seg=0,at="y batió",type="rewind"),dict(seg=1,at="Múnich",type="stadium"),dict(seg=2,at="Vuelta",type="lap"),dict(seg=2,at="y te vas",type="fall"),
   dict(seg=3,at="Tú te",type="up"),dict(seg=4,at="Adelantas",type="pass"),dict(seg=5,at="Última",type="last"),dict(seg=5,at="y el reloj",type="record"),dict(seg=6,at="¿Más",type="ask"),dict(seg=6,at="¿Lo pillas?",type="end"),dict(seg=6,at="Se cayó… y",type="loop")]
CUES={"bate":(0,"y batió"),"como":(0,"y batió"),"munich":(1,"Múnich"),"finald":(1,"Final de"),"eres":(1,"Eres Lasse"),"vuelta":(2,"Vuelta"),"tropiezo":(2,"Un tropiezo"),"suelo":(2,"y te vas"),
 "grupo":(3,"El grupo"),"rendir":(3,"Cualquiera"),"levantas":(3,"Tú te"),"p1":(4,"Adelantas"),"p2":(4,"A otro"),"p3":(4,"Y a otro"),"segundo":(4,"En doscientos"),
 "ultima":(5,"Última"),"aprietas":(5,"Aprietas"),"cruzas":(5,"Cruzas"),"reloj":(5,"y el reloj"),"record":(5,"¡récord"),"pregunta":(6,"¿Más"),"leo":(6,"Te leo"),"pillas":(6,"¿Lo pillas?"),"loop":(6,"Se cayó… y")}
make(ICON,KEEP,S,CUES,["suelo","levantas","p3"],["record"],cut=CUT,
 epic={"climax":["levantas","record"],"heart":[["grupo","levantas"],["ultima","cruzas"]],"roar":["levantas","record"],"hit":["suelo"]})
