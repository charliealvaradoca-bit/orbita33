/* ============================================================
   EL COLECCIONISTA · el juego de Órbita 33. Protagonista: Echo.
   Diez barrios, lugares reales de Costa Rica y un cuarto secreto.
   Este archivo solo se carga cuando alguien abre el juego.
   Las bandas y las preguntas salen solas del archivo del sitio.
   Los datos de los lugares salen de La Nación, La República, La Teja,
   RockCR, revista Rupturas (UNED), Wikipedia y las páginas de las salas.
   ============================================================ */
window.Coleccionista=(caja,api)=>{
'use strict';
const BS=[{"id":"reggae","n":"Reggae y ska","f":["Reggae y ska"],"g":"reggae o ska","lj":["metal","electro","prog"],"mus":"skank","cielo":"#0b0f33 #131347 #20185a #33206b #4d2a78 #70357d #9a4479 #c95d70 #ec8360 #ffb15e","lo":"mar","lc":"#3a2560 #27194d","su":"#6a5a7c #54476a #d79a62 #2a2440","de":"palmera","cl":"","luz":"#5cf08a #ffe14d #ff5a5f","i":"Don Coco: ¡Hola, Echo! Las bandas se perdieron por todo el país. Olfatea las cajas que brillan y súbete a la combi para viajar.","l":[
 {"k":"bar","n":"HOXTON PUB","t":"Hoxton Pub, en Los Yoses. Tenía aire inglés y noches de rock alternativo, electrónica y ska punk.","c":["#c9503f","#b04234","#7a2430","#2f6fa8"],"x":""},
 {"k":"bar","n":"CASA ROJAS","t":"Casa Rojas, en San José. En 2024 tocaron aquí, la misma noche, Ojo de Buey y Mentados.","c":["#2f8f86","#257468","#b5833a","#e0933a"],"x":"t"},
 {"k":"sala","n":"VINTAGE STUDIO","t":"Vintage Studio, en Curridabat. Desde 2014 las bandas vienen a componer, ensayar y grabar.","c":["#8a6fb0","#745a98","#4a3568","#c9503f"],"x":""}]},
{"id":"metal","n":"Metal","f":["Metal"],"g":"metal","lj":["reggae","latina","pop"],"mus":"pesado","cielo":"#07070d #0c0c16 #12121f #191929 #222035 #2c2640 #3a2a46 #4b2d45 #602f3e #7a3436","lo":"castillo","lc":"#1d1a2a #100e18","su":"#3c3a48 #2c2a38 #2a2622 #15131c","de":"seco","cl":"tormenta","luz":"#ff7a3a #ffb14a #ff5a3a","i":"Una sombra amable: Bienvenido al barrio del metal. Hace frío y truena, pero aquí todos cuidan a los perros.","l":[
 {"k":"bar","n":"SAND","t":"Sand, en Los Yoses. Abrió en 1986 y fue la casa del metal tico por treinta años. Cerró en diciembre de 2016.","c":["#3a3644","#2c2936","#17151e","#7a1f24"],"x":"v"},
 {"k":"bar","n":"LA BOHEMIA","t":"La Bohemia, frente a la iglesia de la Agonía, en Alajuela. Existe desde 1950 y tiene paredes de piedra.","c":["#5f5a5a","#4a4646","#2b2424","#6b4026"],"x":"p"},
 {"k":"sala","n":"GARAJE 1978","t":"En un garaje del barrio Los Álamos ensayaba Distorsión desde 1978. Fue de las primeras bandas pesadas del país.","c":["#4f4a3c","#3f3b30","#28251d","#8a5a2a"],"x":""},
 {"k":"bar","n":"LA ÚLTIMA COPA","t":"La Última Copa, en Taras de Cartago. Los viernes eran para recordar a Lemmy, de Motörhead.","c":["#4a2a2a","#3a2020","#1f1212","#2b2b33"],"x":"v"},
 {"k":"bar","n":"BUTTS BAR","t":"Butts Bar Metal, en barrio La California. Metal y conciertos en vivo casi todas las noches.","c":["#2a2f3a","#20242e","#12141b","#a02a2a"],"x":""}]},
{"id":"espanol","n":"Rock en español","f":["Rock en español"],"g":"rock en español","lj":["metal","electro","reggae"],"mus":"rock","cielo":"#1a1440 #2a1a52 #3f2264 #5a2c70 #7a3674 #9c4470 #bd5866 #dc7258 #f0934e #ffbb62","lo":"ciudad","lc":"#3a2350 #241638","su":"#7a6a78 #63545f #8a7a6a #2e2636","de":"farol","cl":"","luz":"#ffe14d #ffd27a #fff0b0","i":"Un lustrabotas: En esta cuadra todo el mundo se sabe los coros. Si te pierdes, tarareá y alguien te guía.","l":[
 {"k":"bar","n":"EL CUARTEL","t":"El Cuartel de la Boca del Monte, en La California. Cuarenta años de historia y lunes famosos con Marfil. Cerró en diciembre de 2022.","c":["#d8a04a","#c08a38","#8a3a2a","#2f6f5a"],"x":""},
 {"k":"bar","n":"LA FONTANA","t":"Bar La Fontana. Aquí se presentó por primera vez el grupo que después se llamaría Café con Leche.","c":["#4a7a9a","#3c6682","#243f58","#d8703a"],"x":""},
 {"k":"sala","n":"NEWEN","t":"Newen, estudio y sala de ensayo en el centro de Paraíso de Cartago.","c":["#6a8a4a","#587439","#3a4a26","#c9803f"],"x":""}]},
{"id":"clasico","n":"Rock clásico y hard rock","f":["Rock clásico y hard rock"],"g":"rock clásico","lj":["reggae","electro","latina"],"mus":"rock","cielo":"#2a1640 #45204e #652a56 #883858 #ab4a54 #cc624c #e57e46 #f59c4a #ffbb5a #ffd97a","lo":"desierto","lc":"#8a3f4a #5f2a3e","su":"#8a6a58 #735645 #c98a52 #3a2a2c","de":"cactus","cl":"","luz":"#ff7a3a #ffe14d #ff5a5f","sol":1,"i":"Un rocanrolero con patillas: Aquí el reloj se paró en 1975 y nadie se ha quejado.","l":[
 {"k":"bar","n":"GÉNESIS","t":"Génesis, la taberna rock de 1979. Los fines de semana llegaba tanta gente que muchos se quedaban afuera.","c":["#9a4a2a","#82401f","#4a2216","#2a5a6a"],"x":"v"},
 {"k":"bar","n":"OLD SCHOOL","t":"Old School, junto al parque de las Garantías Sociales. En 2016 cambió los afiches de fútbol por los de Led Zeppelin y los Beatles.","c":["#3a5a4a","#2e4a3c","#1b2e25","#d8a03a"],"x":""},
 {"k":"bar","n":"URSOS","t":"Bar Ursos, en el bulevar del Barrio Chino. Guardaba afiches firmados por Dio y por Dave Mustaine.","c":["#7a2f2f","#642525","#3a1616","#e0b04a"],"x":""},
 {"k":"sala","n":"SALA EX","t":"Estudio y Sala de Ensayo EX, en San José. Ruido adentro, silencio afuera.","c":["#5a5f7a","#494e66","#2c2f42","#c9503f"],"x":""}]},
{"id":"punk","n":"Punk, hardcore y rap","f":["Punk y hardcore","Hip hop y rap"],"g":"punk, hardcore o rap","lj":["prog","latina","pop"],"mus":"punk","cielo":"#0c1420 #12202c #182c38 #1f3a44 #284a4e #345c56 #46705c #5f8662 #7f9c68 #a6b272","lo":"ciudad","lc":"#1d3438 #122226","su":"#5c5f62 #494c50 #3c3f42 #1c1f22","de":"muro","cl":"","luz":"#ff4fa0 #7dff6a #ffe14d","i":"Una chica con cresta verde: Tres acordes, una idea y listo. ¿Quién dijo que hacía falta permiso?","l":[
 {"k":"bar","n":"AMÓN SOLAR","t":"Amón Solar, en barrio Amón, junto a El Sótano. Por su tarima pasan bandas de punk, hardcore y metal.","c":["#b0453a","#98382e","#4a1f1f","#ffd23f"],"x":"t"},
 {"k":"bar","n":"LA BODEGA","t":"La Bodega, uno de los escenarios de los años noventa. Aquí tocaba Hormigas en la Pared.","c":["#6a6e74","#585c62","#34373c","#2fa84f"],"x":""},
 {"k":"sala","n":"SALA CODA","t":"Sala de Ensayo CODA, en barrio La California. Abrió en 2023 con un lema: que no pare la música.","c":["#3f6f8f","#335c78","#1f3a4c","#ff7a3a"],"x":""}]},
{"id":"alterno","n":"Alternativo e indie","f":["Alternativo e indie"],"g":"rock alternativo","lj":["metal","latina","reggae"],"mus":"rock","cielo":"#1c2238 #262c46 #323754 #404262 #51506e #665f7a #7d6f84 #96818c #b09593 #ccab9c","lo":"bosque","lc":"#39405a #262c42","su":"#6c6a78 #585664 #5a6a52 #2a2a36","de":"arbol","cl":"llovizna","luz":"#ffd27a #9fe3ff #ffb0d0","i":"Un muchacho con audífonos: Ojalá no se hagan muy famosas. Bueno, un poquito sí.","l":[
 {"k":"bar","n":"STEINVORTH","t":"El Steinvorth, en un edificio histórico del centro. Abrió en 2010, le dio casa a la música alternativa y cerró en diciembre de 2015.","c":["#b8a888","#a29274","#5a4c3c","#3a5a7a"],"x":""},
 {"k":"bar","n":"MUNDOLOCO","t":"Mundoloco El Chante, en San Pedro. Comida, tarima y bandas nacionales. En 2019 se reunió aquí el grupo Metro.","c":["#c9703f","#b05f33","#5a2c1f","#3a8a7a"],"x":"t"},
 {"k":"sala","n":"DÓRICO STUDIO","t":"Dórico Studio, en barrio Escalante. Una de sus salas se llama Hendrix.","c":["#54487a","#463c66","#2c2544","#e0a03a"],"x":""}]},
{"id":"electro","n":"Electrónica y new wave","f":["Electrónica y new wave"],"g":"electrónica o new wave","lj":["reggae","metal","latina"],"mus":"disco","cielo":"#050418 #0a0728 #120a3c #1c0e52 #2a1268 #3d167c #561b8c #7a2298 #a82c9e #e03aa0","lo":"neon","lc":"#1a0f48 #0e0830","su":"#241a4a #ff4fd8 #1a1040 #0c0722","de":"tubo","cl":"laser","luz":"#4ff0ff #ff4fd8 #a07aff","i":"Un robot bien educado: Bip. El ritmo de esta calle va a 120 por minuto. Su cola va a 140.","l":[
 {"k":"bar","n":"VÉRTIGO","t":"Club Vértigo, en Centro Colón. Diecisiete años de música electrónica. Cerró en diciembre de 2020.","c":["#1c1244","#150d36","#ff4fd8","#4ff0ff"],"x":"e"},
 {"k":"bar","n":"BARROCK","t":"Barrock, uno de los bares rockeros de San Pedro a finales de los ochenta. Aquí debutó Metro, en octubre de 1989.","c":["#2a1a5a","#21144a","#4ff0ff","#ff4fd8"],"x":"t"},
 {"k":"sala","n":"BACKLINE","t":"Backline Studios, salas de ensayo por horas en la Gran Área Metropolitana.","c":["#123a5a","#0e2e48","#a07aff","#ffe14d"],"x":""}]},
{"id":"prog","n":"Progresivo y experimental","f":["Progresivo y experimental","Clásica y bandas sonoras"],"g":"rock progresivo o experimental","lj":["reggae","punk","latina"],"mus":"vals","cielo":"#03030f #06061c #0a0a2a #10103a #18164a #231c5a #322468 #462c72 #5e3678 #7a4480","lo":"espacio","lc":"#3a2a6a #241a48","su":"#4a3f7a #3a3164 #6a4a8a #1a1438","de":"cristal","cl":"fugaz","luz":"#9fe3ff #d0a0ff #fff0b0","i":"Un astronauta jubilado: La canción de esta calle dura veintitrés minutos. Vamos por el tercero.","l":[
 {"k":"bar","n":"JAZZ CAFÉ","t":"Jazz Café San Pedro. Abrió en 1999 y fue tarima de jazz, rock progresivo y bandas nacionales. Cerró cuando llegó la pandemia.","c":["#2a4a6a","#213c58","#14263a","#e0b04a"],"x":"o"},
 {"k":"bar","n":"OBSERVATORIO","t":"El Observatorio, frente al cine Magaly. Música en vivo y mucho cine en las paredes.","c":["#6a3a5a","#58304a","#331b2c","#4ac0c0"],"x":""},
 {"k":"sala","n":"CASA EN HEREDIA","t":"Una casa cerca de la Universidad Nacional, en Heredia. A comienzos de los ochenta ensayaba aquí Eterno Presente.","c":["#b08a5a","#98764a","#6a3a2a","#4a6a8a"],"x":""}]},
{"id":"pop","n":"Pop, soul y jazz","f":["Pop","Funk, soul y jazz"],"g":"pop, soul o jazz","lj":["metal","punk","reggae"],"mus":"disco","cielo":"#3a3f8a #5350a0 #6f62b0 #8f76bc #b08cc4 #cfa2c6 #e6b6c2 #f4c8bc #fcdab8 #fff0c8","lo":"feria","lc":"#8a78b8 #6a5c9c","su":"#b0a0c0 #988aa8 #c8d8a0 #4c4468","de":"globo","cl":"globos","luz":"#ff8fd0 #ffe14d #8fe9ff","i":"Una vendedora de algodón de azúcar: Aviso importante: el coro de esta calle se pega y no se quita.","l":[
 {"k":"bar","n":"PEPPER CLUB","t":"Pepper Disco Club. Una discoteca por la que pasan bandas de todo el mundo.","c":["#e0608a","#c84f78","#7a2a4c","#ffe14d"],"x":"e"},
 {"k":"bar","n":"JAZZ CAFÉ","t":"Jazz Café Escazú. Abrió en 2008, el hermano menor del de San Pedro, y sigue con música en vivo.","c":["#4a8ab0","#3c769a","#24506c","#ffb454"],"x":"o"},
 {"k":"sala","n":"CAVAN STUDIO","t":"Cavan Studio, en Heredia. Sala de ensayo y estudio de grabación.","c":["#8ab06a","#769a58","#4c6a38","#e0608a"],"x":""}]},
{"id":"latina","n":"Noche latina y baladas","f":["Ritmos latinos","Baladas y canción de autor","Regional mexicano","*"],"g":"música latina o baladas","lj":["metal","electro","punk"],"mus":"latin","cielo":"#101438 #1a1a4a #28225c #3a2a6a #523474 #704078 #934f76 #b86270 #da7c66 #f79c60","lo":"volcan","lc":"#3c2f5c #271f42","su":"#a07a5a #886448 #7a9a5a #33283a","de":"papel","cl":"","luz":"#ffe14d #ff8fd0 #8fe9ff","i":"Doña Flor, con abanico: Aquí primero se baila y después se conversa. Pasa, mi amor, pasa.","l":[
 {"k":"bar","n":"COCOLOCO","t":"Discoteca Cocoloco, en el Centro Comercial El Pueblo. En el año 2000 aquí sonaba de todo, hasta reggae.","c":["#d8803a","#c06e2e","#7a3a1a","#2f8f86"],"x":"e"},
 {"k":"bar","n":"EL TOBOGÁN","t":"El Tobogán, otro clásico de las noches de El Pueblo.","c":["#3a8a6a","#2e765a","#1b4a38","#ffb454"],"x":"t"},
 {"k":"sala","n":"EL CHANTE","t":"El Chante, estudio y sala de ensayo en San José. Tenía dos salas, daba lecciones y arreglaba instrumentos. Ya cerró.","c":["#a04a6a","#8a3c5a","#4c2034","#6fd0a0"],"x":""}]},
{"id":"paseo","n":"De paseo por Costa Rica","paseo":1,"f":[],"g":"Costa Rica","lj":["metal","pop","prog","electro"],"mus":"paseo","cielo":"#0b0f33 #131347 #20185a #33206b #4d2a78 #70357d #9a4479 #c95d70 #ec8360 #ffb15e","lo":"mar","lc":"#3a2560 #27194d","su":"#6a5a7c #54476a #d79a62 #2a2440","de":"palmera","cl":"","luz":"#5cf08a #ffe14d #ff5a5f","i":"","l":[
 {"k":"pais","n":"","c":["#000","#000","#000","#000"],"x":"","t":"Don Beto, el lustrabotas: El Teatro se inauguró en 1897 y las palomas todavía entran sin pagar.","s":"teatro"},
 {"k":"pais","n":"","c":["#000","#000","#000","#000"],"x":"","t":"Una señora con sombrilla: Las Ruinas nunca llegaron a ser iglesia. El terremoto de 1910 detuvo la obra y quedó este jardín.","s":"ruinas"},
 {"k":"pais","n":"","c":["#000","#000","#000","#000"],"x":"","t":"Un guía con botas: El Arenal despertó en 1968 y descansa desde 2010. Ronca, pero afinado.","s":"guia3"},
 {"k":"pais","n":"","c":["#000","#000","#000","#000"],"x":"","t":"Una bióloga en voz baja: Aquí las nubes pasan entre los árboles. Si uno se calla, a veces aparece un quetzal.","s":"bio"},
 {"k":"pais","n":"","c":["#000","#000","#000","#000"],"x":"","t":"Una surfista: El truco es esperar la ola buena. Con las canciones pasa igual.","s":"surfa"},
 {"k":"pais","n":"","c":["#000","#000","#000","#000"],"x":"","t":"Un vendedor de pipas: Cuida la merienda. Los monos carablanca saben abrir bolsos.","s":"pipas"},
 {"k":"pais","n":"","c":["#000","#000","#000","#000"],"x":"","t":"Miss Dora, con su ukelele: En Cahuita, aquí cerquita, vivió Walter Ferguson, el rey del calipso limonense.","s":"dora"},
 {"k":"pais","n":"","c":["#000","#000","#000","#000"],"x":"","t":"Un boyero: Dicen que en estos cerros hay brujas. Yo solo oigo guitarras. De Escazú son los StonyBois.","s":"boyero"}]}];
const H=180,SUELO=158,$=q=>caja.querySelector(q),esc=api.esc,calmado=matchMedia('(prefers-reduced-motion:reduce)').matches;
BS.forEach(b=>{b.cielo=b.cielo.split(' ');b.lc=b.lc.split(' ');b.su=b.su.split(' ');b.luz=b.luz.split(' ');b.w=270+b.l.length*230+130});
/* ---------- jugadores: todo se guarda en este navegador ---------- */
let M={a:'',s:0,j:{}};try{const m=JSON.parse(localStorage.getItem('coleccionista2')||'null');if(m?.j)M=m}catch{}
let viejo=null;try{viejo=JSON.parse(localStorage.getItem('coleccionista')||'null')?.d||null}catch{}
const BR=BS.filter(b=>!b.paseo),PAS=BS.find(b=>b.paseo),VACIO={n:'',d:{},h:{},p:0,r:0,c:{},b:'reggae',o:0};let G=M.j[M.a]||{...VACIO,d:{},h:{},c:{}};
const salva=()=>{if(M.a)M.j[M.a]=G;try{localStorage.setItem('coleccionista2',JSON.stringify(M))}catch{}};
const limpioN=t=>String(t||'').replace(/[^\p{L}\p{N} ._-]/gu,'').replace(/\s+/g,' ').trim().slice(0,12);
const FEO=/put[ao]|mierd|verg[ao]|pene|culo|cul[eo]r|hijuep|hpta|malpar|playo|marica|nazi|hitler|porn|sex|fuck|shit|bitch|nigg|cunt|dick/i,feo=t=>FEO.test(t.normalize('NFD').replace(/[\u0300-\u036f]/g,'').replace(/[0@]/g,'o').replace(/1/g,'i').replace(/3/g,'e').replace(/4/g,'a').replace(/[ ._-]/g,''));
/* ---------- pantalla ---------- */
if(!document.getElementById('juegocss')){const e=document.createElement('style');e.id='juegocss';e.textContent=`
#jtop{display:flex;flex-wrap:wrap;gap:10px;justify-content:center;max-width:1180px;margin:18px auto 0}
.jb{min-height:42px!important;height:auto!important;padding:7px 14px!important;margin:0!important;border:0!important;border-radius:8px!important;background:#0a0d24!important;color:#fff6dc!important;box-shadow:0 0 0 2px #ffb454!important;font:500 15px/1.3 Rubik,sans-serif!important;text-shadow:none!important}.jb:hover,.jb:focus-visible{background:#3a2f6e!important}.jb b{color:#ffd27a}
#jzona{position:relative;max-width:1180px;margin:16px auto 0}
#jlado{margin:18px auto 0;padding:14px 16px;border-radius:14px;background:#14123ae6;box-shadow:0 0 0 2px #ffb454,0 18px 40px -14px #000;text-align:center;color:#fff6dc}#jlado[hidden]{display:none}#jlado h3{margin:0 0 10px;font-size:20px;color:#ffb454}#jlado ol{display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:10px;margin:0;padding:0;list-style:none}#jlado li{display:grid;grid-template-columns:auto minmax(0,1fr);column-gap:10px;align-items:center;padding:9px 12px;border-radius:10px;background:#ffffff14;text-align:left;line-height:1.3}#jlado li>b{grid-row:span 2;font-size:26px;color:var(--m)}#jlado li span{font-weight:600;font-size:17px;overflow-wrap:anywhere}#jlado li small{font-size:15px}#jlado li.yo{box-shadow:0 0 0 2px #6fe3a4}#jlado li.no{opacity:.5}#jlado p{margin:10px auto 0;font-size:15px;max-width:none}
@media(max-width:620px){#jlado ol{grid-template-columns:minmax(0,1fr)}}
@media(min-width:1800px){#jlado{position:absolute;left:calc(100% + 30px);top:50%;transform:translateY(-50%);width:min(320px,calc((100vw - 1180px)/2 - 64px));margin:0;padding:20px 18px}#jlado ol{grid-template-columns:minmax(0,1fr);gap:12px}#jlado li{padding:12px 14px}}
#jmarco{position:relative;border-radius:14px;overflow:hidden;background:#0a0d24;box-shadow:0 0 0 3px #2b2456,0 0 0 6px #ffb454,0 24px 60px -14px #000}
#jmarco canvas{display:block;image-rendering:crisp-edges;image-rendering:pixelated;touch-action:manipulation;cursor:pointer;outline:none}
#jdice{position:absolute;left:50%;top:14px;transform:translateX(-50%);width:min(660px,calc(100% - 24px));padding:12px 18px;border-radius:10px;background:#0a0d24ee;color:#fff6dc;box-shadow:0 0 0 2px #6fe3a4;font-size:17px;line-height:1.45;text-align:center;pointer-events:none;transition:opacity .25s}#jdice[hidden]{display:block;opacity:0}#jdice b{color:#ffd27a}
#jman{display:none;justify-content:space-between;gap:10px;max-width:1180px;margin:16px auto 0}#jman div{display:flex;gap:10px}#jman button{width:64px;height:60px;min-height:0;padding:0;margin:0;border-radius:14px;font-size:24px;touch-action:none;user-select:none;-webkit-user-select:none}#jman .ac{width:auto;padding:0 20px;font-size:17px}
#jcaja>p{margin:14px auto 0;text-align:center;max-width:72ch;font-size:16px}#jcaja>.jno{font-size:14px;opacity:.8}
.jce{display:none}@media(pointer:coarse){#jman{display:flex}.jpc{display:none}.jce{display:block}}
@media(max-width:560px){#jdice{font-size:15px;padding:9px 12px}.jb{padding:6px 11px!important;font-size:14px!important}#jtop{gap:8px}}
.jd{width:min(560px,calc(100vw - 24px));text-align:center;background:#14123a!important;border-radius:16px!important;box-shadow:0 0 0 3px #ffb454,0 0 0 100vmax #000a!important}.jd h3{font-size:clamp(21px,3.4vw,26px);line-height:1.3;margin:6px 0 10px;text-wrap:balance}.jd p{margin:0 auto 12px}.jd .pis{color:#ffd27a}
.jd .ops{display:grid;gap:10px;margin:16px 0}.jd .ops button{width:100%;min-height:54px;height:auto;margin:0;padding:10px 16px;font-size:18px;white-space:normal}.jd .ops button:disabled{opacity:.28;text-decoration:line-through}
.jd .row{display:flex;flex-wrap:wrap;gap:10px;justify-content:center}.jd .row>*{margin:0}.jd input{width:100%;max-width:280px;font-size:20px;text-align:center}
.jfo{display:block;width:min(240px,58vw);aspect-ratio:1;margin:0 auto 14px;border-radius:14px;overflow:hidden;box-shadow:0 0 0 3px #ffb454,0 14px 30px -10px #000;background:radial-gradient(circle,#ffb454 0 13%,#0b0b12 14% 30%,#1c1c28 31% 33%,#0b0b12 34% 48%,#1c1c28 49% 51%,#0b0b12 52%)}.jfo img{display:block;width:100%;height:100%;object-fit:cover}.jfo.ch{width:96px;border-radius:50%}
.jes{display:grid;grid-template-columns:repeat(auto-fill,minmax(104px,1fr));gap:14px 12px;margin:16px 0;padding:0;list-style:none}.jes a,.jes span{display:block;text-decoration:none;font-size:14px;line-height:1.3}.jes .jfo{width:100%;margin-bottom:6px;border-radius:10px;box-shadow:0 0 0 2px #ffffff30}.jes .no{opacity:.35}
.jay{display:grid;gap:12px;margin:18px 0;padding:0;list-style:none;text-align:left}.jay li{display:flex;align-items:center;gap:14px;padding:10px 14px;border-radius:12px;background:#ffffff12}.jay img{flex:none;image-rendering:pixelated}.jay b{color:#ffd27a}.jay div>b{display:block;font-size:18px;line-height:1.3}.jay span{font-size:16px;line-height:1.4}.jay span b{color:#fff6dc}
#jin{position:absolute;inset:0;pointer-events:none}#jin[hidden]{display:none}#jin>div{position:absolute;left:0;right:0;bottom:0;padding:34px 18px 14px;background:linear-gradient(#07061a00,#07061ae6 42%);text-align:center}#jin p{margin:0 auto;max-width:30em;color:#fff;font:500 clamp(17px,2.3vw,25px)/1.35 Rubik,sans-serif;text-shadow:0 2px 6px #000;text-wrap:balance}#jin i{display:flex;gap:7px;justify-content:center;margin-top:10px}#jin i b{width:22px;height:4px;border-radius:2px;background:#ffffff45}#jin i .si{background:#ffb454}#jin #jsal{pointer-events:auto;position:absolute;top:10px;right:10px;min-height:40px;height:auto;margin:0;padding:6px 14px;border:0;border-radius:8px;background:#0a0d24d9;color:#fff6dc;box-shadow:0 0 0 2px #ffb454;font:500 15px/1.3 Rubik,sans-serif;text-shadow:none}
.jeq{position:sticky;top:0;height:0;z-index:2;text-align:right}.jeq button{width:44px;height:44px;min-height:0;margin:-10px -10px 0 0;padding:0;border:0;border-radius:50%;background:#2b2768;color:#fff6dc;font:700 18px/1 Rubik,sans-serif;text-shadow:none;box-shadow:none}.jeq button:hover{background:#ffb454;color:#14123a}.jeq+h3,.jeq+.pis{padding:0 34px}
.jd.an{width:min(820px,calc(100vw - 24px))}
.jma{display:grid;grid-template-columns:repeat(auto-fit,minmax(210px,1fr));gap:12px;margin:16px 0;padding:0;list-style:none}.jma button{width:100%;height:100%;min-height:84px;margin:0;padding:12px;border:0;border-radius:12px;background:linear-gradient(var(--x),var(--y));color:#fff;text-shadow:0 1px 3px #000,0 0 6px #000;box-shadow:0 0 0 2px #ffffff40;font-size:17px;white-space:normal}.jma button:hover:not(:disabled),.jma button[aria-current]{box-shadow:0 0 0 3px #ffd27a}.jma button:disabled{filter:grayscale(1) brightness(.55);opacity:1;cursor:not-allowed}.jma em{display:inline-grid;place-items:center;min-width:26px;height:26px;margin-right:7px;padding:0 5px;border-radius:13px;background:#0a0d24;color:#ffd27a;font:700 14px/1 Rubik,sans-serif;text-shadow:none}.jma small{display:block;font-size:14px;font-weight:400;margin-top:4px}
.jto{margin:16px auto;padding:0;list-style:none;max-width:420px;display:grid;gap:10px}.jto li{display:flex;align-items:center;gap:12px;padding:12px 16px;border-radius:12px;background:#ffffff14;font-size:18px;text-align:left}.jto li>b:first-child{font-size:22px;color:#ffd23f;min-width:1.2em}.jto span{flex:1;overflow-wrap:anywhere}.jto .yo{box-shadow:0 0 0 2px #6fe3a4}.jto button{min-height:36px;padding:4px 12px;margin:0;font-size:14px}`;document.head.append(e)}
caja.innerHTML=`<div id="jtop"><button class="jb" id="jlob" type="button">← Lobby</button><button class="jb" id="jest" type="button"></button><button class="jb" id="jmap" type="button">Mapa</button><button class="jb" id="jpun" type="button"></button><button class="jb" id="jayu" type="button">¿Cómo se juega?</button><button class="jb" id="jqui" type="button"></button><button class="jb" id="json" type="button"></button></div>
<div id="jzona"><div id="jmarco"><canvas tabindex="0" aria-label="El Coleccionista. Flechas para caminar, flecha arriba para saltar, barra espaciadora para olfatear cajas, hablar y entrar."></canvas><div id="jdice" role="status" hidden></div><div id="jin" hidden><button type="button" id="jsal">Saltar historia</button><div><p role="status"></p><i aria-hidden="true"></i></div></div></div><aside id="jlado" aria-label="Los 3 mejores jugadores" hidden></aside></div>
<div id="jman"><div><button type="button" data-t="iz" aria-label="Caminar a la izquierda">◀</button><button type="button" data-t="de" aria-label="Caminar a la derecha">▶</button></div><div><button type="button" data-t="sa" aria-label="Saltar">▲</button><button type="button" class="ac" data-t="ac">Olfatear</button></div></div>
<p class="jpc">Camina con las flechas y salta con la flecha de arriba. La <b>barra espaciadora</b> sirve para olfatear cajas, hablar y entrar. También puedes hacer clic en el lugar adonde quieres que vaya Echo.</p><p class="jce">Toca el lugar adonde quieres que vaya Echo, o usa los botones. Con <b>Olfatear</b> abres cajas, hablas y entras por las puertas.</p>
<p class="jno">Los bares, las salas de ensayo y los paseos son lugares reales de Costa Rica. Algunos bares siguen abiertos y otros ya cerraron. Los dibujos y los personajes son inventados.</p>
<dialog class="jd" aria-live="polite"></dialog>`;
const cv=$('canvas'),c=cv.getContext('2d'),dl=$('dialog');let V=320;
const lienzo=(w,h)=>{const e=document.createElement('canvas');e.width=w;e.height=h;return e};
const R=(g,x,y,w,h,f)=>{g.fillStyle=f;g.fillRect(x|0,y|0,w,h)};
const azar=s=>{let a=s>>>0;return()=>{a=a+0x6D2B79F5|0;let t=Math.imul(a^a>>>15,1|a);t=t+Math.imul(t^t>>>7,61|t)^t;return((t^t>>>14)>>>0)/4294967296}};
const num=t=>{let h=2166136261;for(const x of t)h=Math.imul(h^x.codePointAt(0),16777619);return h>>>0};
const disco=(g,x,y,r,f)=>{g.fillStyle=f;for(let j=-r;j<=r;j++){const w=Math.round(Math.sqrt(r*r+r*.8-j*j));if(w>=0)g.fillRect(x-w,y+j,w*2+1,1)}};
const linea=(g,x0,y0,x1,y1,f,w=1)=>{const n=Math.max(Math.abs(x1-x0),Math.abs(y1-y0),1);g.fillStyle=f;for(let i=0;i<=n;i++)g.fillRect(Math.round(x0+(x1-x0)*i/n),Math.round(y0+(y1-y0)*i/n),w,w)};
const mez=(a,b,t)=>'#'+[1,3,5].map(i=>Math.round(parseInt(a.slice(i,i+2),16)*(1-t)+parseInt(b.slice(i,i+2),16)*t).toString(16).padStart(2,'0')).join('');
/* letras de 3x5 para los rótulos */
const LT={M:['11011','11111','10101','10001','10001'],N:['1001','1101','1111','1011','1001'],W:['10001','10001','10101','11111','11011'],A:'25755',B:'65656',C:'34443',D:'65556',E:'74647',F:'74644',G:'34553',H:'55755',I:'72227',J:'11152',K:'55655',L:'44447',O:'25552',P:'65644',Q:'25563',R:'65655',S:'34216',T:'72222',U:'55557',V:'55552',X:'55255',Y:'55222',Z:'71247','!':'22202',' ':'00000',0:'75557',1:'26227',2:'61247',3:'61216',4:'55711',5:'74616',6:'34757',7:'71222',8:'75757',9:'75716'};
const sep=t=>[...t.normalize('NFD')].reduce((l,q)=>{if(q==='\u0301')l[l.length-1][1]=1;else l.push([q,0]);return l},[]),anl=q=>Array.isArray(LT[q])?LT[q][0].length:3,largo=(t,e=1)=>sep(t).reduce((n,[q])=>n+(anl(q)+1)*e,-e);
const letras=(g,t,x,y,f,e=1)=>{g.fillStyle=f;sep(t).forEach(([q,ac])=>{const m=LT[q]||LT[' '],w=anl(q);for(let j=0;j<5;j++)for(let i=0;i<w;i++)if(Array.isArray(m)?+m[j][i]:+m[j]>>(2-i)&1)g.fillRect(x+i*e,y+j*e,e,e);if(ac)g.fillRect(x+e,y-2*e,e+(e>1?1:0),e);x+=(w+1)*e});return x};
/* ---------- ECHO ---------- */
const PEL=['#5a2d14','#8c4a20','#b8692f','#d28b4c','#e8b27a'],RASTA=['#2fa84f','#ffd23f','#e0393e'];
const rulo=(g,cx,cy,rx,ry,base=2)=>{for(let y=Math.floor(-ry);y<=ry;y++)for(let x=Math.floor(-rx);x<=rx;x++){if((x*x)/(rx*rx)+(y*y)/(ry*ry)>1.05)continue;const X=Math.round(cx+x),Y=Math.round(cy+y),l=-(x/rx)*.35-(y/ry)*.9,q=Math.imul(X+40,374761393)^Math.imul(Y+40,668265263),k=((q^q>>>13)>>>0)%5,m=((q^q>>>9)>>>0)%6;let t=base+(l>.45?1:l<-.45?-1:0);if(k===0)t+=1;else if(m===0)t-=1;g.fillStyle=PEL[Math.max(0,Math.min(4,t))];g.fillRect(X,Y,1,1)}};
const poses={};
const echo=(f,o={})=>{const k=f+'|'+(o.p||0)+(o.g||0)+(o.b||0);if(poses[k])return poses[k];
const w=40,h=36,e=lienzo(w,h),g=e.getContext('2d'),an=f.startsWith('a')?+f[1]:-1,res=f==='q1'?1:0,sal=f==='s',col=f==='q1'||an===1||an===3?1:-1;
const pasos=[[2,-2,-2,2],[1,0,0,-1],[-2,2,2,-2],[0,-1,1,0]],P=an>=0?pasos[an]:sal?[-3,-2,3,4]:[0,0,0,0],al=an>=0?[[0,1,1,0],[0,0,1,0],[1,0,0,1],[0,1,0,0]][an]:sal?[2,1,1,2]:[0,0,0,0],bo=an===1||an===3?-1:0;
const pata=(x,d,a,osc)=>{for(let y=0;y<6;y++)R(g,x+Math.round(d*y/6),24+y-a+bo*(y<3),2,1,PEL[osc?1:2]);rulo(g,x+d+.5,31-a,2.4,2,osc?1:2)};
pata(12,P[1],al[1],1);pata(23,P[3],al[3],1);
/* cola */const cx=6+(an>=0?0:col),cy=sal?10:11;for(let i=0;i<5;i++)R(g,9-Math.round(i*(9-cx)/5),18-i,2,1,PEL[1]);rulo(g,cx,cy,3,3,3);
rulo(g,16,20+bo,8.4,5.4+res*.3,2);rulo(g,23,19+bo,5.2,5.6,2);
pata(10,P[0],al[0],0);pata(21,P[2],al[2],0);
/* collar o pañuelo */const cy2=bo+res*0;if(o.p){for(let i=0;i<3;i++)R(g,22+i,14+cy2+i*1,7-i,1,RASTA[i]);R(g,24,17+cy2,4,2,RASTA[2]);R(g,25,19+cy2,2,1,RASTA[2])}else{R(g,22,15+cy2,7,2,'#1c1f1c');R(g,23,15+cy2,2,1,'#8be03a');R(g,27,16+cy2,2,1,'#8be03a')}R(g,19,16+cy2,2,8,'#1c1f1c');R(g,19,18+cy2,2,1,'#8be03a');R(g,19,21+cy2,2,1,'#8be03a');R(g,21,20+cy2,6,1,'#1c1f1c');
/* cabeza */const hy=bo+(f==='q1'?1:0)+(sal?-1:0);rulo(g,32,12+hy,3.4,2.5,4);rulo(g,27,10+hy,5.4,5,2);rulo(g,26,4+hy,4.6,3.6,3);
R(g,34,10+hy,3,2,'#150b07');R(g,35,10+hy,1,1,'#6b5a52');R(g,32,14+hy,3,1,PEL[0]);
if(o.b){R(g,31,14+hy,4,2,'#5a1420');R(g,32,15+hy,2,2,'#ef7a8c')}else if(f!=='s'&&an<0){R(g,32,15+hy,2,1,'#ef7a8c')}
if(o.g){R(g,26,8+hy,9,1,'#0a0a10');R(g,28,8+hy,3,3,'#0a0a10');R(g,32,8+hy,3,2,'#0a0a10');R(g,28,8+hy,1,1,'#6fd7ff')}else{R(g,29,8+hy,2,3,'#150b07');R(g,30,8+hy,1,1,'#fff')}
rulo(g,23.3,12.5+hy+(an===1||an===3?1:0),3.2,5.6,1);
/* borde oscuro para que se distinga del fondo */const d=g.getImageData(0,0,w,h),s=new Uint8ClampedArray(d.data),A=(x,y)=>x>=0&&y>=0&&x<w&&y<h&&s[(y*w+x)*4+3]>0;for(let y=0;y<h;y++)for(let x=0;x<w;x++)if(!A(x,y)&&(A(x-1,y)||A(x+1,y)||A(x,y-1)||A(x,y+1))){const i=(y*w+x)*4;d.data[i]=28;d.data[i+1]=13;d.data[i+2]=10;d.data[i+3]=255}g.putImageData(d,0,0);return poses[k]=e};
/* ---------- LEIA, la prima: bulldog francés, blanca con manchas y carita negra ---------- */
const PLE=['#a9a4a2','#cfcac6','#ece8e2','#ffffff','#1b181b','#322d32','#4c454b'],posL={};
const leia=f=>{if(posL[f])return posL[f];const w=36,h=32,e=lienzo(w,h),g=e.getContext('2d'),an=f[0]==='a'?+f[1]:-1,du=f==='z',sal=f==='s',bo=an===1||an===3?-1:f==='q1'?1:0;
const P=an>=0?[[1,-2,-1,2],[0,0,0,0],[-2,1,2,-1],[0,0,0,0]][an]:sal?[-2,-1,2,3]:[0,0,0,0];
const ov=(cx,cy,rx,ry,f)=>{g.fillStyle=f;for(let y=-ry;y<=ry;y++){const a=Math.round(rx*Math.sqrt(Math.max(0,1-y*y/(ry*ry+.5))));g.fillRect(cx-a,cy+y,a*2+1,1)}};
const oreja=(x,y)=>{R(g,x,y+1,5,8,PLE[4]);R(g,x+1,y,3,1,PLE[4]);R(g,x+2,y-1,1,1,PLE[4]);R(g,x+1,y+2,2,6,'#8a6468')};
if(du){ov(14,25,12,5,PLE[2]);ov(13,23,10,3,PLE[3]);R(g,3,29,24,2,PLE[1]);/* manchas */ov(8,22,3,2,PLE[4]);R(g,13,20,4,4,PLE[4]);R(g,14,24,3,2,PLE[4]);R(g,18,21,2,8,'#5fb8a2');oreja(21,14);oreja(28,14);ov(27,24,7,6,PLE[4]);ov(26,22,4,2,PLE[5]);R(g,28,18,2,4,PLE[3]);ov(30,27,4,2,PLE[5]);R(g,32,25,2,1,'#0a080a');R(g,24,23,4,1,'#8a8088');R(g,31,29,3,1,'#ef7a8c')}
else{[[8,0,1],[21,2,1],[6,1,2],[18,3,3]].forEach(([x,q,t])=>{const d=P[q],l=an>=0&&((q+an)%2===0)?1:0;R(g,x+d,23,4,7-l,PLE[t]);R(g,x+d,29-l,5,2,PLE[t===1?0:2]);R(g,x+d+2,30-l,1,1,PLE[5]);R(g,x+d+4,30-l,1,1,PLE[5])});
/* cuerpo blanco */ov(13,20+bo,10,6,PLE[2]);ov(12,17+bo,8,3,PLE[3]);ov(13,25+bo,8,1,PLE[1]);R(g,2,17+bo,3,2,PLE[3]);
/* manchas negras del lomo */R(g,5,15+bo,3,3,PLE[4]);R(g,4,17+bo,3,2,PLE[4]);R(g,10,14+bo,5,4,PLE[4]);R(g,11,18+bo,4,3,PLE[4]);R(g,12,21+bo,2,1,PLE[4]);R(g,11,14+bo,3,1,PLE[5]);
ov(21,19+bo,6,7,PLE[2]);ov(23,21+bo,4,5,PLE[3]);
/* arnés verde agua con hebilla rosada */R(g,17,14+bo,3,11,'#5fb8a2');R(g,17,14+bo,1,11,'#3f8f7c');R(g,20,20+bo,7,2,'#5fb8a2');R(g,16,13+bo,4,2,'#ff5f86');R(g,23,20+bo,2,2,'#c9a0dc');
/* cabeza negra, orejas de murciélago y lucero blanco */oreja(16,1+bo);oreja(26,1+bo);
ov(24,11+bo,8,6,PLE[4]);ov(23,8+bo,5,2,PLE[5]);R(g,25,5+bo,2,2,PLE[3]);R(g,25,7+bo,2,2,PLE[3]);R(g,26,9+bo,1,2,PLE[2]);
ov(28,14+bo,5,3,PLE[5]);R(g,24,15+bo,2,1,PLE[6]);R(g,30,11+bo,3,2,'#0a080a');R(g,31,11+bo,1,1,'#8a8088');
[21,28].forEach(x=>{R(g,x,9+bo,3,3,'#e9e4e2');R(g,x+1,9+bo,2,3,'#2a1712');R(g,x+1,9+bo,1,1,'#fff')});
R(g,26,16+bo,6,1,'#0a080a');if(f==='q1'||an>=0||sal){R(g,28,16+bo,3,3,'#ef6f86');R(g,29,17+bo,1,2,'#d4526c')}else R(g,29,16+bo,3,1,'#ef6f86')}
const d=g.getImageData(0,0,w,h),s=new Uint8ClampedArray(d.data),A=(x,y)=>x>=0&&y>=0&&x<w&&y<h&&s[(y*w+x)*4+3]>0;for(let y=0;y<h;y++)for(let x=0;x<w;x++)if(!A(x,y)&&(A(x-1,y)||A(x+1,y)||A(x,y-1)||A(x,y+1))){const i=(y*w+x)*4,n=y<19&&x>14&&!du||du&&x>20;d.data[i]=n?92:38;d.data[i+1]=n?86:32;d.data[i+2]=n?98:36;d.data[i+3]=255}g.putImageData(d,0,0);return posL[f]=e};
/* ---------- bandas y cajas ---------- */
/* en qué lugar del paseo espera cada banda tica; las que no están aquí se reparten solas */
const CASA_DE=[['jose-capmany','evolucion'],['calle-dolores','inconsciente-colectivo'],['gandhi'],['el-parque'],['malpais'],['kadeho','earthstrong'],['native-culture','un-rojo-reggae-band'],['stonybois']];
let B=BS.find(b=>b.id===G.b)||BS[0],D={},listo=false;
const tica=x=>/costa rica/i.test(pais(x));
const reparte=()=>{const usadas=new Set(BS.flatMap(b=>b.f));BS.forEach(b=>{const a=b.f.flatMap(f=>f==='*'?api.resto([...usadas]):api.bandas(f)),L=a.filter(x=>!tica(x)).map(x=>({...x,k:api.slug(x.nombre)})).sort((x,y)=>num(x.k)-num(y.k)),n=b.l.length*3,C=Array.from({length:n},()=>[]);L.forEach((x,i)=>C[i%n].push(x));D[b.id]={L,C}});
const L=api.resto([]).filter(tica).map(x=>({...x,k:api.slug(x.nombre)})).sort((x,y)=>num(x.k)-num(y.k)),C=Array.from({length:PAS.l.length*2},()=>[]),su=[];
L.forEach(x=>{const q=CASA_DE.findIndex(a=>a.includes(x.k.replace(/-[a-z0-9]{5,8}$/,''))||a.includes(x.k));if(q>=0)C[q*2+(C[q*2].length?1:0)].push(x);else su.push(x)});su.forEach(x=>{const m=Math.min(...C.map(a=>a.length));C.find(a=>a.length===m).push(x)});D.paseo={L,C};listo=BS.some(b=>D[b.id].L.length);muda();hud()};
/* ---------- la ruta: una sola historia, barrio y paseo, barrio y paseo ---------- */
const RT=BR.flatMap((b,i)=>i<PAS.l.length?[{id:b.id,b},{id:'paseo:'+i,b:PAS,i}]:[{id:b.id,b}]);
const CU=['Echo sacó la cabeza por la ventana y olfateó. La primera pista huele a mar y suena a reggae. Busca las cajas que brillan.',
'Un lustrabotas vio pasar unos vinilos entre las columnas del Teatro. Y dicen que por aquí anda Leia, la prima de Echo.',
'Desde el Teatro se oía una guitarra bien pesada. Echo paró las orejas y la siguió hasta aquí.',
'Los metaleros le dieron una dirección: Cartago. Entre los muros sin techo de las Ruinas algo suena bajito.',
'En Cartago alguien tarareaba una canción que Echo se sabía. De vuelta en la ciudad, todo el barrio canta en español.',
'De pronto el suelo vibró. No era un temblor: era el Arenal, sonando como un parlante.',
'Del volcán bajaron rodando unos discos de los que oían los papás. El rastro sigue en el barrio de los clásicos.',
'Una guitarra se perdió entre las nubes. En Monteverde hay que cruzar el puente colgante para alcanzarla.',
'Al salir del bosque nadie habla bajito. Tres acordes, mucho ruido y mucha prisa.',
'El ruido llegó hasta la playa y una ola se llevó un vinilo. Ya aprendió a surfear.',
'En la arena apareció un boleto para un concierto. Echo lo leyó con la nariz: es en este barrio.',
'A la salida del concierto, un mono carablanca se fue corriendo con un vinilo bajo el brazo.',
'El mono soltó el disco y quedó un rastro de luces de neón. La pista sigue donde la noche parpadea.',
'Entre los sintetizadores se coló un calipso. Echo conoce ese olor: es el mar Caribe.',
'Un vinilo daba vueltas y su canción no se acababa nunca. Echo se sentó a esperar el final.',
'Cuando la canción terminó, había luces en los cerros. Dicen que son brujas. Echo cree que son los StonyBois.',
'Con tanto paseo, a Echo le dieron ganas de bailar. En este barrio nadie se queda sentado.',
'Última parada. Si Echo encuentra las bandas que faltan aquí, la casa vuelve a sonar.'];
const caja2=i=>[...(D.paseo?.C[i*2]||[]),...(D.paseo?.C[i*2+1]||[])],lista=(b=B,i=z)=>b.paseo?caja2(typeof i==='number'?i:0):D[b.id]?.L||[];
const mias=(b=B,i=z)=>lista(b,i).filter(x=>G.d[x.k]).length,total=(b=B,i=z)=>lista(b,i).length,nomP=s=>s.b.paseo?PAIS.LU[s.i].n:s.b.n;
const toda=()=>BS.flatMap(b=>D[b.id]?.L||[]),todas=()=>toda().filter(x=>G.d[x.k]).length,archivo=()=>toda().length;
/* para seguir: 10 bandas en un barrio (o la mitad, si tiene pocas) y 2 en un paseo */
const debe=k=>{const s=RT[k],t=total(s.b,s.i);return Math.max(0,(s.b.paseo?Math.min(2,t):Math.min(10,Math.ceil(t/2)))-mias(s.b,s.i))};
const tope=()=>{let k=G.o||0;if(listo)while(k+1<RT.length&&debe(k)===0)k++;return k},pasa=k=>k<=tope(),secreto=()=>listo&&RT.every((s,k)=>debe(k)===0);
const aqui=()=>Math.max(0,RT.findIndex(s=>s.b===B&&(!s.b.paseo||s.i===(typeof z==='number'?z:G.z||0))));
/* quien ya jugaba antes de la ruta conserva lo que tenía abierto */
const muda=()=>{if(!M.a||G.v===2||!listo)return;let i=0;while(BR[i+1]&&debe(RT.findIndex(s=>s.b===BR[i]))===0)i++;G.o=Math.max(G.o||0,RT.findIndex(s=>s.b===BR[i]),RT.findIndex(s=>s.id===G.b));G.v=2;salva()};
const ubica=()=>{muda();let k=G.b==='paseo'?RT.findIndex(s=>s.id==='paseo:'+(G.z||0)):RT.findIndex(s=>s.id===G.b);if(k<0||!pasa(k))k=0;B=RT[k].b;z=B.paseo?RT[k].i:'c';ex=B.paseo?60:40};
const quedan=n=>(D[B.id]?.C[n]||[]).filter(b=>!G.d[b.k]);
const mil=n=>String(n).replace(/\B(?=(\d{3})+$)/g,' ');
const hud=()=>{$('#jest').innerHTML=`Bandas: <b>${z==='pf'?todas():mias()} de ${z==='pf'?archivo():total()}</b>`;$('#jpun').innerHTML=`Puntos: <b>${mil(G.p)}</b>`;$('#jqui').innerHTML=G.n?`Juega: <b>${esc(G.n)}</b>`:'¿Quién juega?';$('#json').textContent=M.s?'Sonido: sí':'Sonido: no';lado()};
/* ---------- preguntas amables ---------- */
const revuelve=(a,r)=>{a=[...a];for(let i=a.length-1;i>0;i--){const j=Math.floor(r()*(i+1));[a[i],a[j]]=[a[j],a[i]]}return a};
const LEJOS=['Japón','Islandia','Egipto','Noruega','Australia','India','Finlandia','Rusia','Grecia','Marruecos'],RISA=['Aguacates','Pingüinos','Submarinos','Dinosaurios','Paraguas','Tenedores','Astronautas','Cangrejos'],RISA1=['Aguacate','Pingüino','Submarino','Dinosaurio','Paraguas','Tenedor','Astronauta','Cangrejo'];
const pais=b=>String(b.pais||'').replace(/\([^)]*\)/g,'').split(/[,/;]/).map(x=>x.trim()).filter(Boolean).pop()||'';
const anio=b=>+(String(b.anios||'').match(/\d{4}/)||[0])[0];
const ajenas=()=>B.lj.flatMap(i=>D[i].L).filter(x=>!B.paseo||!/costa rica/i.test(pais(x)));
const TIPOS={
pais:(b,r)=>{const p=pais(b);if(!p||B.paseo)return;return{q:`¿De qué país es ${b.nombre}?`,ok:p,no:revuelve(LEJOS.filter(x=>x!==p),r).slice(0,2)}},
dec:(b,r)=>{const y=anio(b);if(!y)return;const d=Math.floor(y/10)*10,n=x=>x<2000?'En los años '+String(x).slice(2):x===2000?'En los 2000':'Del '+x+' en adelante',o=[1950,1970,1990,2010].filter(x=>Math.abs(x-d)>=20);return{q:`${b.nombre} empezó en ${y}. ¿En qué época fue eso?`,ok:n(d),no:revuelve(o,r).slice(0,2).map(n),ord:1}},
nom:(b,r)=>{const t=b.nombre.trim().split(' ');if(t.length<2||t.length>4)return;const u=t.pop();if(u.length<4||/\d/.test(u))return;return{q:`Completa el nombre: ${t.join(' ')} _____`,ok:u,no:revuelve(/s$/i.test(u)?RISA:RISA1,r).slice(0,2),sec:1}},
cual:(b,r)=>{const o=revuelve(ajenas(),r).slice(0,2).map(x=>x.nombre);if(o.length<2)return;return{q:`¿Cuál de estas es de ${B.g}?`,pis:'Echo mueve la cola cuando escucha la correcta.',ok:b.nombre,no:o,sec:1}},
une:(b,r)=>{const u=api.unidas(b.nombre).filter(x=>x[1].length&&x[0]!=='Pink Floyd');if(!u.length)return;const[q,m]=u[Math.floor(r()*u.length)],ya=new Set([b.nombre,...api.unidas(b.nombre).map(x=>x[0])]),o=revuelve(ajenas().filter(x=>!ya.has(x.nombre)),r).slice(0,2).map(x=>x.nombre);if(o.length<2)return;let t=m[0];[q,b.nombre].forEach((w,i)=>{t=t.replace(new RegExp(w.replace(/[.*+?^${}()|[\]\\]/g,'\\$&'),'gi'),i?w:'___')});return{q:`¿Con quién tiene que ver ${b.nombre}?`,pis:'Pista: '+t,ok:q,no:o}}};
const ORDEN=['pais','nom','cual','dec','pais','nom','une','cual'];let vuelta=Math.floor(Math.random()*8),intento=0;
const pregunta=b=>{const r=azar(num(b.k)+(++intento)*7919+Date.now()%9973);for(let i=0;i<ORDEN.length;i++){const q=TIPOS[ORDEN[(vuelta+i)%ORDEN.length]](b,r);if(q&&q.no.length===2&&!q.no.includes(q.ok)){vuelta=(vuelta+i+1)%ORDEN.length;const a=[q.ok,...q.no],peso=t=>{const m=t.match(/\d+/);return m?(+m[0]<100?1900+ +m[0]:+m[0]):0};return{...q,ops:q.ord?a.sort((x,y)=>peso(x)-peso(y)):revuelve(a,r)}}}return{q:`¿Sumas a ${b.nombre} a tu colección?`,ok:'¡Claro que sí!',ops:['¡Claro que sí!','Obvio','Por supuesto'],todo:1}};
/* ---------- ventanas ---------- */
const abre=(h,an)=>{dl.classList.toggle('an',!!an);dl.innerHTML=`<div class="jeq"><button type="button" data-j="equis" aria-label="${M.a?'Cerrar':'Cerrar y volver al lobby'}">✕</button></div>`+h;api.fotos(dl);suelta();if(!dl.open)dl.showModal();dl.scrollTop=0};
const cierra=()=>{if(dl.open)dl.close()};
/* salir de una ventana: sin jugador se vuelve al lobby; si la ventana tenía un paso pendiente, se da ese paso */
const lobby=()=>{cierra();location.hash='#inicio'};
const sal=()=>{if(!M.a)return lobby();const b=dl.querySelector('[data-j=sigue],[data-j=listo]');if(b)b.click();else cierra()};
dl.addEventListener('cancel',e=>{e.preventDefault();sal()});dl.addEventListener('close',()=>{suelta();if(viva)cv.focus({preventScroll:true})});
const foto=(b,x='')=>`<span class="jfo ${x}">${api.img(b,b.nombre)}</span>`;
let P=null;
const abreCaja=o=>{const q=quedan(o.n);if(!q.length)return di(D[B.id].C[o.n].length?'Esta caja ya está vacía. Te llevaste todas sus bandas.':'Esta caja espera bandas nuevas.');
if(!P||P.b.k!==q[(o.van||0)%q.length].k)P={b:q[(o.van||0)%q.length],fallos:0};P={...P,o,p:pregunta(P.b),ayuda:0};pinta()};
const pinta=()=>{const{b,p}=P;abre(`${p.sec?'<span class="jfo ch"></span>':foto(b,'ch')}<h3 tabindex="-1" autofocus style="outline:none">${esc(p.q)}</h3>${p.pis?`<p class="pis">${esc(p.pis)}</p>`:''}<div class="ops">${p.ops.map(x=>`<button type="button" data-r="${esc(x)}">${esc(x)}</button>`).join('')}</div><div class="row">${p.todo?'':'<button type="button" class="ghost" data-j="pista">Pedirle ayuda a Echo</button>'}<button type="button" class="ghost" data-j="no">Ahora no</button></div>`)};
dl.addEventListener('click',e=>{const a=e.target.closest('a');if(a){cierra();return}const r=e.target.closest('[data-r]'),t=e.target.closest('[data-j]'),j=t?.dataset.j;if(r&&P)return responde(r.dataset.r);if(!j)return;
if(j==='pista'){const b=[...dl.querySelectorAll('[data-r]')].find(x=>!x.disabled&&x.dataset.r!==P.p.ok);if(b)b.disabled=true;P.ayuda=1;t.remove();son('guau')}
if(j==='equis')return sal();if(j==='lobby')return lobby();if(j==='listo'){cierra();cuento(0)}if(j==='peli'){cierra();intro(()=>ayuda())}if(j==='no')cierra();if(j==='sigue'){cierra();premio()}if(j==='otra'){P.p=pregunta(P.b);P.ayuda=0;pinta()}
if(j==='viaja'){cierra();viaja(t.dataset.b)}if(j==='mapa')mapa();if(j==='nuevo')quien(1);if(j==='elige')juega(t.dataset.id);
if(j==='quita'){if(t.dataset.s){delete M.j[t.dataset.id];if(M.a===t.dataset.id){M.a='';G={...VACIO,d:{},h:{},c:{}}}salva();hud();quien()}else{t.dataset.s=1;t.textContent='¿Seguro?'}}
if(j==='fuera'){if(t.dataset.s)api.borra(t.dataset.id).then(puntajes).catch(()=>di('No se pudo borrar.'));else{t.dataset.s=1;t.textContent='¿Seguro?'}}});
dl.addEventListener('submit',e=>{e.preventDefault();const i=dl.querySelector('input'),n=limpioN(i.value),m=dl.querySelector('.pis');if(n.length<2)return void(m.textContent='Escribe un apodo de 2 a 12 letras.');if(feo(n))return void(m.textContent='Mejor con otro apodo.');
const id=crypto.randomUUID();G={n,d:{},h:{},p:0,r:0,c:{},b:'reggae',o:0,v:2};if(viejo&&!Object.keys(M.j).length){Object.keys(viejo).forEach(k=>{G.d[k]=1;G.p+=60});try{localStorage.removeItem('coleccionista')}catch{}viejo=null}M.j[id]=G;juega(id)});
/* ---------- quién juega ---------- */
const quien=nuevo=>{const J=Object.entries(M.j);if(!J.length||nuevo)return abre(`<h3>¿Quién va a jugar?</h3><p>Escribe un apodo. Puede salir en los mejores puntajes, así que no pongas tu nombre completo.</p><form><input maxlength="12" autocomplete="off" spellcheck="false" aria-label="Tu apodo" autofocus><p class="pis" role="alert" style="margin-top:10px;min-height:1.5em"></p><div class="row"><button>¡A jugar!</button>${M.a?'<button type="button" class="ghost" data-j="no">Cancelar</button>':'<button type="button" class="ghost" data-j="lobby">Volver al lobby</button>'}</div></form>`);
abre(`<h3>¿Quién va a jugar?</h3><ul class="jto">${J.map(([id,g])=>`<li class="${id===M.a?'yo':''}"><span><b>${esc(g.n)}</b><br><small>${mil(g.p)} puntos</small></span><button type="button" data-j="elige" data-id="${id}">Jugar</button><button type="button" class="ghost" data-j="quita" data-id="${id}">Quitar</button></li>`).join('')}</ul><div class="row">${J.length<8?'<button type="button" data-j="nuevo">Otro jugador</button>':''}<button type="button" class="ghost" data-j="${M.a?'no':'lobby'}">${M.a?'Cerrar':'Volver al lobby'}</button></div>`)};
const juega=id=>{if(!M.j[id])return;sube(1);M.a=id;G=M.j[id];G.c||={};salva();cierra();ubica();cam=0;P=null;lx=ex-24;fondo();hud();const k=aqui();if(k===0&&!G.c.v0)intro(()=>ayuda(1));else if(!G.c['v'+k])cuento(k);else di(`¡Hola, <b>${esc(G.n)}</b>! Van por la parada ${k+1}: <b>${esc(nomP(RT[k]))}</b>.`,5000)};
/* la primera vez que se llega a una parada se cuenta su pedacito de historia */
let cu=null;const cuento=k=>{const s=RT[k];if(!G.n||G.c['v'+k])return di(`<b>${esc(nomP(s))}</b>${s.b.paseo?'<br>'+esc(PAIS.LU[s.i].z):''}`,2800);G.c['v'+k]=1;salva();son('fin');abre(`<p class="pis">Parada ${k+1} de ${RT.length}</p><h3>${esc(nomP(s))}</h3><p>${esc(CU[k])}</p><div class="row"><button type="button" data-j="no" autofocus>${k?'¡Vamos, Echo!':'¡A buscarlos!'}</button></div>`)};
/* ---------- puntos ----------
 acierto a la primera 100, con ayuda 60, después de fallar 40; cada acierto seguido suma 10 más, hasta 50.
 hueso 25, barrio completo 500 */
let pend=0,tsub=0,subido=-1;
const sube=ya=>{if(!M.a||!G.p||G.p===subido)return;clearTimeout(tsub);const id=M.a,x={n:G.n,p:Math.min(G.p,todas()*150+6000),b:todas()};const f=()=>{subido=x.p;api.sube(id,x).catch(()=>{subido=-1})};if(ya)f();else tsub=setTimeout(f,6000)};
const gana=n=>{G.p+=n;salva();hud();sube()};
const MED=['1','2','3'];
/* los 3 mejores al lado del juego: se ponen al día solos mientras se juega */
let T3=null,deja3=null;const lado=()=>{const e=$('#jlado');if(!T3||!M.a){e.hidden=true;return}const i=T3.findIndex(x=>x.id===M.a),yo=i>=0,t=T3.map(x=>x.id===M.a?{...x,p:Math.max(+x.p||0,G.p)}:x);e.hidden=false;
const h=`<h3>Los 3 mejores</h3><ol>${[0,1,2].map(n=>{const x=t[n],m=['#ffd23f','#d5dce6','#e0975a'][n];return x?`<li class="${x.id===M.a?'yo':''}" style="--m:${m}"><b>${n+1}</b><span>${esc(limpioN(x.n)||'Alguien')}</span><small>${mil(+x.p||0)} puntos</small></li>`:`<li class="no" style="--m:${m}"><b>${n+1}</b><span>Lugar libre</span><small>Puede ser tuyo</small></li>`}).join('')}</ol><p>${yo?(i===0?'¡Vas de primero!':`¡Estás en el puesto ${i+1}!`):t.length<3?'Gana una banda para aparecer aquí.':`Te faltan <b>${mil(Math.max(1,(+t[2].p||0)-G.p+1))}</b> puntos para entrar.`}</p>`;if(e._h!==h){e._h=h;e.innerHTML=h}};
const sigue3=si=>{try{if(si&&!deja3)deja3=api.mira(t=>{T3=t;lado()},()=>{T3=null;deja3=null;lado()});if(!si&&deja3){deja3();deja3=null}}catch{deja3=null}};
const puntajes=async()=>{sube(1);const cab=`<h3>Los 3 mejores</h3>`,pie=`<p>Tú llevas <b>${mil(G.p)} puntos</b> y ${todas()} bandas.</p><p style="font-size:15px;opacity:.85">Acertar a la primera vale 100 puntos, más un premio por cada acierto seguido. Cada hueso vale 25 y completar un barrio, 500.</p><div class="row"><button type="button" data-j="no" autofocus>Volver al juego</button></div>`;
abre(cab+'<p>Buscando…</p>'+pie);try{await new Promise(s=>setTimeout(s,350));const t=await api.top();if(!dl.open)return;abre(cab+(t.length?`<ol class="jto">${t.map((x,i)=>`<li class="${x.id===M.a?'yo':''}"><b>${MED[i]}</b><span>${esc(limpioN(x.n)||'Alguien')}<br><small>${+x.b||0} ${+x.b===1?'banda':'bandas'}</small></span><b>${mil(+x.p||0)}</b>${api.dueno()?`<button type="button" class="ghost" data-j="fuera" data-id="${esc(x.id)}">Borrar</button>`:''}</li>`).join('')}</ol>`:'<p>Todavía no hay nadie. ¡El primer lugar está libre!</p>')+pie)}
catch{if(dl.open)abre(cab+`<p>${api.dueno()?'Falta publicar el permiso de los jugadores en las reglas de Firebase.':'Los puntajes no están disponibles en este momento. Los tuyos están guardados aquí.'}</p>`+pie)}};
const meta=()=>{const n=todas();return{n,p1:12,p2:40}},ropa=()=>{const m=meta();return{p:m.n>=m.p1?1:0,g:m.n>=m.p2?1:0}};
let antes=null;
const responde=r=>{const{b,p,o}=P;if(p.todo||r===p.ok){antes={n:todas(),b:mias(),ab:tope(),s:secreto()};G.r=P.fallos||P.ayuda?0:G.r+1;const pt=(P.fallos?40:P.ayuda?60:100)+Math.min(50,Math.max(0,G.r-1)*10);G.d[b.k]=1;gana(pt);son('gana');fiesta(24);const d=[b.genero,pais(b),b.anios].filter(Boolean).join(' · '),q=quedan(o.n).length;P=null;
abre(`${foto(b)}<p class="pis">¡Banda encontrada! +${pt} puntos${G.r>1?` · ${G.r} seguidas`:''}</p><h3>${esc(b.nombre)}</h3><p>${esc(d)}</p><div class="row"><button type="button" data-j="sigue" autofocus>Seguir jugando</button><a class="btn ghost" href="#${api.route(b.nombre)}">Leer su ficha</a></div>${q?`<p style="margin:14px auto 0">En esta caja ${q===1?'queda 1 banda':`quedan ${q} bandas`}.</p>`:''}`)}
else{P.fallos++;G.r=0;salva();son('casi');abre(`${foto(b,'ch')}<h3>¡Casi!</h3><p>Era <b>${esc(p.ok)}</b>.${p.sec?'':` Ya sabes un poco más de ${esc(b.nombre)}.`}</p><p>No pasa nada: la banda sigue en la caja.</p><div class="row"><button type="button" data-j="otra" autofocus>Probar con otra pregunta</button><button type="button" class="ghost" data-j="no">Volver al juego</button></div>`)}};
const premio=()=>{if(!antes)return;const a=antes,m=meta();antes=null;const tp=tope(),pa=!!B.paseo,cl=pa?RT[aqui()].id:B.id,nm=nomP(RT[aqui()]);if(M.a&&tp>(G.o||0)){G.o=tp;salva()}
if(mias()>=total()&&a.b<total()&&!G.c[cl]){G.c[cl]=1;const pu=pa?100:500;gana(pu);fiesta(120);son('fin');return abre(`<h3>¡Completaste ${esc(nm)}!</h3><p>Echo encontró ${total()===1?'la banda que había':`las ${total()} bandas que había`} aquí. <b>+${pu} puntos.</b></p>${tp>a.ab?`<p>Y se abrió la parada ${tp+1}: <b>${esc(nomP(RT[tp]))}</b>.</p>`:'<p>¡Todo el mundo está de fiesta!</p>'}<div class="row"><button type="button" data-j="mapa" autofocus>Ver la ruta</button><button type="button" class="ghost" data-j="no">Quedarme un rato</button></div>`)}
if(secreto()&&!a.s){fiesta(120);son('fin');return abre('<h3>Se abrió un lugar secreto</h3><p>Los vinilos ya van en la combi, pero falta llevarlos a casa. En el mapa hay una parada nueva. No tiene cajas ni preguntas. Es una sala, una tarde cualquiera, hace muchos años.</p><div class="row"><button type="button" data-j="mapa" autofocus>Ver el mapa</button></div>')}
if(tp>a.ab){fiesta(60);son('fin');return di(`<b>¡Se abrió la parada ${tp+1}: ${esc(nomP(RT[tp]))}!</b> Sigue el camino a la derecha o súbete a la combi.`,7500)}
if(a.n<m.p1&&m.n>=m.p1){fiesta(50);son('fin');di('<b>¡Echo se ganó un pañuelo!</b> Mira qué bien le queda.',5000)}else if(a.n<m.p2&&m.n>=m.p2){fiesta(50);son('fin');di('<b>¡Echo se ganó unas gafas!</b> Ya es la estrella del país.',5000)}};
/* ---------- mapa ---------- */
const mapa=()=>{const tp=tope(),yo=z==='pf'?-1:aqui();abre(`<h3>La ruta de Echo</h3><p>Los vinilos se regaron por todo el país. Encuentra las bandas de cada parada para abrir la siguiente.</p><ul class="jma">${RT.map((s,k)=>{const si=k<=tp,t=total(s.b,s.i),n=mias(s.b,s.i),d=k===tp+1?debe(tp):0,co=s.b.paseo?[PAIS.LU[s.i].f,'#14123a']:[s.b.cielo[3],s.b.cielo[8]];return`<li><button type="button" data-j="viaja" data-b="${s.id}" style="--x:${co[0]};--y:${co[1]}"${si?'':' disabled'}${k===yo?' aria-current="true"':''}><em>${k+1}</em>${esc(nomP(s))}<small>${si?(t&&n>=t?'¡Completa!':`${n} de ${t} ${t===1?'banda':'bandas'}`):k===tp+1?`${d===1?'Falta 1 banda':`Faltan ${d} bandas`} en la parada ${tp+1}`:'Más adelante'}</small></button></li>`}).join('')}<li><button type="button" data-j="viaja" data-b="pf" style="--x:#3a2417;--y:#b06a3a"${secreto()?'':' disabled'}>${secreto()?'La sala de la casa':'???'}<small>${secreto()?'Donde empezó todo':'Lugar secreto'}</small></button></li></ul><div class="row"><button type="button" class="ghost" data-j="no">Cerrar</button></div>`,1)};
const viaja=(id,lado,s)=>{if(tr)return;if(id==='pf'){if(!secreto())return;va=()=>{z='pf';ex=60}}else{const k=RT.findIndex(x=>x.id===id);if(k<0||!pasa(k))return;va=()=>{B=RT[k].b;z=B.paseo?RT[k].i:'c';G.b=B.id;if(B.paseo)G.z=z;P=null;salva();fondo();ex=lado<0?AN()-62:B.paseo||lado?60:150;hud();cu=k}}tr=1;des=null;quiere=null;son(s||'combi')};
$('#jmap').onclick=()=>{if(listo&&!tr)mapa()};$('#jpun').onclick=puntajes;$('#jqui').onclick=()=>quien();
$('#jest').onclick=()=>{if(!listo)return;const L=z==='pf'?toda():lista(),n=L.filter(b=>G.d[b.k]).length;abre(`<h3>${z==='pf'?'Toda la colección':esc(nomP(RT[aqui()]))}: ${n} de ${L.length}</h3><p>${n===L.length?'¡La colección está completa!':n?'Toca una para leer su ficha.':'Todavía no tienes bandas. Olfatea las cajas que brillan.'} En total llevas ${todas()} de ${archivo()}, y ${Object.keys(G.h).length} de ${BS.length*3} huesos.</p><ul class="jes">${[...L].sort((a,b)=>!!G.d[b.k]-!!G.d[a.k]||a.nombre.localeCompare(b.nombre,'es')).map(b=>G.d[b.k]?`<li><a href="#${api.route(b.nombre)}">${foto(b)}${esc(b.nombre)}</a></li>`:z==='pf'?'':'<li><span class="no"><span class="jfo"></span>Por descubrir</span></li>').join('')}</ul><div class="row"><button type="button" data-j="no">Volver al juego</button></div>`,1)};
$('#json').onclick=()=>{M.s=M.s?0:1;salva();hud();if(M.s){audio();son('guau')}cv.focus({preventScroll:true})};
/* ---------- mensajes ---------- */
let tdi=0;const di=(t,ms)=>{const e=$('#jdice');e.innerHTML=t;e.hidden=false;clearTimeout(tdi);tdi=setTimeout(()=>e.hidden=true,ms||Math.max(3800,t.length*75))};
const habla=t=>{const i=t.indexOf(': ');di(i>0&&i<46?`<b>${esc(t.slice(0,i))}:</b> ${esc(t.slice(i+2))}`:esc(t))};
/* ---------- sonido: todo inventado aquí, apagado hasta que lo enciendan ---------- */
let AC=null,sig=0,paso=0,RU=null;const audio=()=>{try{AC||=new(window.AudioContext||window.webkitAudioContext)();AC.resume();sig=AC.currentTime+.1;if(!RU){RU=AC.createBuffer(1,AC.sampleRate*.2,AC.sampleRate);const d=RU.getChannelData(0);for(let i=0;i<d.length;i++)d[i]=Math.random()*2-1}}catch{}};
const tono=(f,t,d,v=.05,ti='square',f2)=>{const o=AC.createOscillator(),g=AC.createGain();o.type=ti;o.frequency.setValueAtTime(f,t);if(f2)o.frequency.exponentialRampToValueAtTime(f2,t+d);g.gain.setValueAtTime(v,t);g.gain.exponentialRampToValueAtTime(.0008,t+d);o.connect(g).connect(AC.destination);o.start(t);o.stop(t+d+.02)};
const ruido=(t,d,v,fr)=>{const s=AC.createBufferSource(),g=AC.createGain(),q=AC.createBiquadFilter();s.buffer=RU;q.type='highpass';q.frequency.value=fr;g.gain.setValueAtTime(v,t);g.gain.exponentialRampToValueAtTime(.0008,t+d);s.connect(q).connect(g).connect(AC.destination);s.start(t);s.stop(t+d)};
const son=k=>{if(!M.s||!AC)return;const t=AC.currentTime+.01;if(k==='guau'){tono(520,t,.09,.09,'sawtooth',240);tono(460,t+.13,.1,.09,'sawtooth',200)}if(k==='salta')tono(260,t,.12,.04,'square',520);if(k==='hueso'){tono(880,t,.08);tono(1320,t+.07,.12)}if(k==='casi'){tono(392,t,.14,.05,'triangle');tono(349,t+.14,.2,.05,'triangle')}if(k==='gana')[523,659,784,1047].forEach((f,i)=>tono(f,t+i*.08,.16));if(k==='fin')[523,523,659,784,659,784,1047].forEach((f,i)=>tono(f,t+i*.11,.2));if(k==='puerta')tono(180,t,.16,.06,'triangle',90);if(k==='combi'){tono(330,t,.14,.07);tono(330,t+.2,.24,.07);tono(70,t+.4,.7,.07,'sawtooth',150)}};
const nota=n=>440*2**((n-69)/12);
/* cada estilo: pulso, acordes, cuándo suena el acorde, bajo, bombo, caja, platillo (8 pasos por compás) */
const MU={skank:{d:.205,a:[[57,60,64],[62,65,69],[55,59,62],[57,60,64]],r:[0,45,7,50],c:[2,6],b:[[0,0],[3,7],[5,0],[7,3]],k:[4],s:[4],h:[0,2,4,6],o:'square',v:.016,sw:1},
pesado:{d:.15,a:[[40,47],[40,47],[43,50],[41,48]],c:[0,1,2,4,5,6],b:[[0,0],[2,0],[4,0],[5,0],[6,0]],k:[0,1,4,5],s:[2,6],h:[0,2,4,6],o:'sawtooth',v:.022},
rock:{d:.19,a:[[57,61,64],[62,66,69],[59,62,66],[64,68,71]],c:[0,3,4,7],b:[[0,0],[2,0],[4,7],[6,0]],k:[0,3,4],s:[2,6],h:[0,2,4,6],o:'square',v:.014},
punk:{d:.118,a:[[52,59],[57,64],[59,66],[57,64]],c:[0,1,2,3,4,5,6,7],b:[[0,0],[2,0],[4,0],[6,0]],k:[0,3,4],s:[2,6],h:[0,1,2,3,4,5,6,7],o:'sawtooth',v:.016},
disco:{d:.125,a:[[57,60,64,67],[53,57,60,64],[60,64,67,71],[55,59,62,65]],c:[2,6,7],b:[[0,0],[1,12],[2,0],[3,12],[4,0],[5,12],[6,0],[7,12]],k:[0,2,4,6],s:[2,6],h:[1,3,5,7],o:'square',v:.012},
vals:{d:.26,a:[[57,60,64,71],[53,57,64,67],[50,57,60,65],[52,56,62,71]],c:[1,3,5],b:[[0,0],[4,7]],k:[0],s:[],h:[3],o:'triangle',v:.03,n:7},
latin:{d:.165,a:[[57,60,64],[62,65,69],[64,68,71],[57,60,64]],c:[1,3,4,6],b:[[0,0],[3,7],[6,0]],k:[0,4],s:[3,6],h:[0,2,3,5,6],o:'square',v:.014},
paseo:{d:.1875,a:[[60,64,67,71],[57,60,64,67],[53,57,60,64],[55,59,62,65]],c:[0,1,2,4,5,7],b:[[0,0],[3,7],[4,0],[6,12]],k:[0,4],s:[2,6],h:[1,3,5,7],o:'triangle',v:.026,ar:1},
casa:{d:.34,a:[[57,60,64,67],[53,57,60,64],[60,64,67,71],[52,55,59,62]],c:[0,2,4,6],b:[[0,0],[4,7]],k:[],s:[],h:[],o:'triangle',v:.022,ar:1}};
const musica=()=>{if(!M.s||!AC||!viva)return;if(IN&&!INTRO[IN.k].m)return;const m=MU[IN?INTRO[IN.k].m:z==='pf'?'casa':B.mus],n=m.n||8;if(sig<AC.currentTime)sig=AC.currentTime+.05;while(sig<AC.currentTime+.25){const k=Math.floor(paso/n)%4,i=paso%n,A=m.a[k];if(m.ar){if(m.c.includes(i))tono(nota(A[((i>>1)+(m.k.length?i:0)+k)%A.length]+12),sig,.7,m.v*1.6,m.o)}else if(m.c.includes(i))A.forEach(x=>tono(nota(x+(x<50?0:12)),sig,m.o==='triangle'?.5:.1,m.v,m.o));m.b.forEach(([q,s])=>{if(q===i)tono(nota((A[0]%12)+36+s),sig,.28,.075,'triangle')});if(m.k.includes(i))tono(140,sig,.13,.11,'sine',46);if(m.s.includes(i))ruido(sig,.11,.035,1400);if(m.h.includes(i))ruido(sig,.03,.012,7000);sig+=m.sw?(i%2?m.d*.88:m.d*1.12):m.d;paso++}};
/* ---------- objetos de cada lugar ---------- */
let z='c',ex=40,ey=0,vy=0,dir=1,cam=0,des=null,quiere=null,T=0,ladra=0,tr=0,va=null,viva=false;const tec={};
const suelta=()=>{for(const k in tec)tec[k]=0;des=null;quiere=null};
const PX=i=>270+i*230;
const cosas=()=>{const k=B.id+z+(G.l?1:0)+V;if(cosas.k===k&&cosas.n===B)return cosas.o;cosas.k=k;cosas.n=B;const n=B.l.length;let o;
if(z==='pf')o=[{t:'s',x:34},{t:'r',x:190},{t:'f',x:118}];
else if(z==='c'){o=[{t:'n',x:92,l:B.i,s:B.id},{t:'m',x:196}];B.l.forEach((l,i)=>o.push({t:'p',x:PX(i)+75,a:i},{t:'k',x:PX(i)+186,n:i}));o.push({t:'z',x:B.w-60})}
else if(B.paseo){const l=B.l[z],w=Math.max(V,330);o=[{t:'m',x:26},{t:'k',x:104,n:z*2},{t:'n',x:w*.52|0,l:l.t,s:l.s,al:2},{t:'k',x:w-104,n:z*2+1},{t:'e',x:w-24}];if(!G.l&&z===0)o.splice(1,0,{t:'l',x:w-60})}
else{const l=B.l[z];o=l.k==='bar'?[{t:'s',x:34},{t:'k',x:102,n:n+z*2},{t:'n',x:168,l:l.t,s:l.n,al:1},{t:'k',x:248,n:n+z*2+1}]:[{t:'s',x:34},{t:'k',x:108,n:n+z*2},{t:'n',x:190,l:l.t,s:l.n},{t:'k',x:262,n:n+z*2+1}]}
return cosas.o=o};
const HU=()=>B.paseo?[[1,190,100],[4,150,98],[7,220,96]]:[['c',236,98],['c',PX(B.l.length-1)+212,94],[0,292,94]];
/* ---------- dibujo de fondos ---------- */
const capa={};let LUZ=[];
const cielo=()=>{const e=lienzo(V,138),g=e.getContext('2d'),F=B.cielo,h=112/F.length;F.forEach((f,i)=>{R(g,0,i*h,V,h+1,f);if(i)for(let x=0;x<V;x+=2){R(g,x+(i%2),Math.round(i*h)-1,1,1,f);if(x%4===0)R(g,x,Math.round(i*h)-3,1,1,f)}});R(g,0,112,V,26,F[9]);return e};
const lejos=()=>{const w=1100,e=lienzo(w,90),g=e.getContext('2d'),r=azar(num(B.id)),[a,b]=B.lc,S=90,k=B.lo,lomas=(f,y,am,q,p=0)=>{for(let x=0;x<w;x++){const Y=y-Math.abs(Math.sin(x*q+p))*am*2-Math.sin(x*q*3.1)*2;R(g,x,Y,1,S,f)}},picos=(f,y,am,pa)=>{let Y=y,d=0;for(let x=0;x<w;x++){if(x%pa===0)d=(r()-.5)*2.2;Y=Math.max(y-am,Math.min(y+6,Y+d));R(g,x,Y,1,S,f)}},lucecitas=(n,y0,y1,f)=>{for(let i=0;i<n;i++)R(g,r()*w,y0+r()*(y1-y0),1,1,f||(r()<.5?'#ffd27a':'#ff9f6a'))};
if(k==='mar'){lomas(a,46,13,.011);lomas(b,54,11,.019,2);lucecitas(80,48,60)}
if(k==='castillo'){picos(a,44,34,14);for(let i=0;i<3;i++){const x=180+i*360;[[0,26,18],[20,34,26],[48,22,20],[-20,18,16]].forEach(([d,h,A])=>{R(g,x+d,62-h-14,A,h+20,b);for(let q=0;q<A;q+=5)R(g,x+d+q,59-h-14,3,3,b)});R(g,x+30,26,2,3,'#ffb14a');R(g,x+7,38,2,3,'#ffb14a');R(g,x+55,42,2,3,'#ff7a3a');for(let q=0;q<10;q++)R(g,x+20+q*1.3,14-q*-1,26-q*2.6,1,b)}picos(b,66,16,9)}
if(k==='ciudad'||k==='neon'){const ne=k==='neon';[[a,34,38],[b,50,24]].forEach(([f,y,am],ca)=>{let x=0;while(x<w){const A=14+r()*22|0,h=8+r()*am|0;R(g,x,y-h+20,A,S,f);if(ne)R(g,x,y-h+20,A,1,r()<.5?'#4ff0ff':'#ff4fd8');if(r()<.35)R(g,x+A/2,y-h+12,1,8,f);for(let q=y-h+24;q<82;q+=5)for(let p=x+3;p<x+A-3;p+=4)if(r()<(ne?.4:.33))R(g,p,q,2,2,ne?(r()<.5?'#7a5aff':'#2ad0e0'):r()<.8?'#ffd98a':'#ffb05a');x+=A+(r()*4|0)}});if(!ne)for(let i=0;i<2;i++){const x=330+i*520;R(g,x-28,44,56,46,b);disco(g,x,44,13,b);R(g,x-1,24,2,8,b);for(let q=0;q<6;q++)R(g,x-22+q*8,54,3,20,'#ffd98a')}}
if(k==='desierto'||k==='volcan'){if(k==='volcan')for(let i=0;i<2;i++){const x=260+i*560;for(let q=0;q<46;q++)R(g,x-10-q*2.3,26+q,20+q*4.6,1,q<5&&q%2?'#7a5a7a':a)}else for(let i=0;i<7;i++){const x=i*160+r()*50,A=40+r()*50,h=16+r()*22;R(g,x,64-h,A,S,a);R(g,x+5,61-h,A-10,3,a);for(let q=0;q<h;q+=6)R(g,x,66-h+q,A,1,mez(a,'#000000',.18))}lomas(b,66,8,.016,1);if(k==='volcan')lucecitas(110,60,80)}
if(k==='bosque'){[[a,58,24,11],[b,72,20,15]].forEach(([f,y,h,p])=>{lomas(f,y+10,4,.02);for(let x=0;x<w;x+=p*.6+r()*p){const A=h*(.7+r()*.6);for(let q=0;q<A;q++)R(g,x-(q*.28)-(q%5)*.5,y+8-A+q,q*.56+(q%5)+1,1,f)}})}
if(k==='espacio'){lomas(a,60,9,.02);for(let i=0;i<16;i++){const x=r()*w,q=3+r()*7|0;disco(g,x,66+r()*14,q,mez(a,'#000000',.25));R(g,x-q,66,1,1,a)}lomas(b,76,5,.03,1);for(let i=0;i<5;i++){const x=100+i*220,y=12+r()*16|0,q=7+r()*6|0;disco(g,x,y,q,['#e0a06a','#7ac0d8','#c88ae0','#e07a8a','#9ad08a'][i]);disco(g,x-2,y-2,q-3,['#f0bc8a','#9adaf0','#dcaaf0','#f0a0aa','#bae8aa'][i]);if(i%2===0){R(g,x-q-6,y,6,2,'#e8dcc0');R(g,x+q+1,y,6,2,'#e8dcc0');R(g,x-q-2,y+2,q*2+4,1,'#e8dcc0')}}}
if(k==='feria'){lomas(a,60,8,.014);for(let i=0;i<3;i++){const x=150+i*370;disco(g,x,40,27,b);disco(g,x,40,24,B.cielo[7]);for(let q=0;q<8;q++){const t=q*Math.PI/4;linea(g,x,40,x+Math.cos(t)*26,40+Math.sin(t)*26,b);R(g,x+Math.cos(t)*26-2,40+Math.sin(t)*26-2,5,5,['#e0608a','#ffe14d','#4ac0e0','#ffffff'][q%4])}linea(g,x,40,x-14,80,b,2);linea(g,x,40,x+14,80,b,2);const y=x+90;for(let q=0;q<20;q++)R(g,y-q*1.2,46+q,q*2.4+1,1,(q>>2)%2?'#ffffff':'#e0608a');R(g,y-22,66,46,24,'#fff0f4');for(let q=0;q<5;q++)R(g,y-22+q*10,66,5,24,'#e0608a')}lomas(b,78,4,.03)}
return e};
/* lo que adorna la acera */
const deco=(g,x,b,i)=>{const k=B.de,r=azar(i*77+num(B.id));
if(k==='palmera'){const a=46+r()*20|0,inc=(r()-.5)*18|0;for(let q=0;q<a;q++)R(g,x+Math.round(inc*(q/a)**2),b-q,q<a*.3?4:3,1,q%4?'#5a3a2a':'#7c5238');const cx=x+inc+1,cy=b-a;[[-1,-.1],[-1,.5],[-.7,-.7],[1,-.1],[1,.5],[.7,-.7],[0,-1]].forEach(([dx,dy],n)=>{for(let q=0;q<20;q++){const X=cx+dx*q,Y=cy+dy*q*.6+q*q*.035;R(g,X,Y,2,2,n%2?'#1f7a4c':'#2f9a5a');if(q>3)R(g,X,Y+2,1,Math.max(1,4-Math.abs(q-10)*.3),'#196340')}});disco(g,cx-2,cy+3,2,'#6b4026');disco(g,cx+3,cy+3,2,'#5a341e')}
if(k==='seco'){const rama=(X,Y,a,l,w)=>{const x1=X+Math.cos(a)*l,y1=Y+Math.sin(a)*l;linea(g,X,Y,x1,y1,'#0d0a12',w);if(l>6){rama(x1,y1,a-.5-r()*.3,l*.68,Math.max(1,w-1));rama(x1,y1,a+.45+r()*.3,l*.66,Math.max(1,w-1))}};rama(x,b,-1.57,22,4);if(i%2){R(g,x+22,b-26,2,26,'#3a3644');R(g,x+19,b-29,8,4,'#4a4656');FU.push([x+23,b-30])}}
if(k==='farol'){R(g,x,b-58,3,58,'#1f2a2a');R(g,x-3,b-3,9,3,'#1f2a2a');R(g,x-6,b-60,15,2,'#1f2a2a');[-7,6].forEach(d=>{R(g,x+d,b-58,5,8,'#ffe9a8');R(g,x+d,b-59,5,1,'#1f2a2a')});HA.push([x+1,b-54,20,'#ffd98a']);R(g,x+22,b-9,26,3,'#8a5a3a');R(g,x+22,b-15,26,2,'#8a5a3a');R(g,x+24,b-6,2,6,'#2a2026');R(g,x+44,b-6,2,6,'#2a2026')}
if(k==='cactus'){const v='#3f7a4a',o='#2e5f38';R(g,x,b-34,8,34,v);R(g,x,b-34,2,34,o);R(g,x-9,b-24,9,5,v);R(g,x-9,b-32,5,10,v);R(g,x+8,b-18,9,5,v);R(g,x+12,b-29,5,13,v);R(g,x+2,b-37,4,3,'#ff8fb0');if(i%2){disco(g,x+36,b-5,6,'#9a5a3a');disco(g,x+34,b-7,3,'#b8764a')}}
if(k==='muro'){R(g,x-26,b-34,66,34,'#7a4438');for(let y=0;y<34;y+=5){R(g,x-26,b-34+y,66,1,'#5c3029');for(let q=(y/5%2)*5;q<66;q+=10)R(g,x-26+q,b-34+y,1,5,'#5c3029')}const C=['#ff4fa0','#7dff6a','#ffe14d','#4fd0ff'],t=['HEY HO','RUIDO','NO FUTURO','ECHO VIVE','TRES ACORDES','YO!'][i%6];for(let q=0;q<3;q++)disco(g,x-14+q*20+r()*8,b-16,8+r()*4|0,C[(i+q)%4]);const a=t.length>7?1:2,w=largo(t,a);letras(g,t,x+7-w/2+1,b-(a>1?20:18)+1,'#14161a',a);letras(g,t,x+7-w/2,b-(a>1?20:18),'#ffffff',a)}
if(k==='arbol'){R(g,x,b-30,5,30,'#4a3830');const C=i%3?['#4f7a4a','#3f6640','#6a9460']:['#b0703a','#8f5630','#cf9050'];[[2,-38,14],[-8,-32,9],[12,-31,10]].forEach(([d,e,q])=>disco(g,x+d,b+e,q,C[1]));[[2,-40,12],[-8,-34,7],[11,-33,8]].forEach(([d,e,q])=>disco(g,x+d,b+e,q,C[0]));for(let q=0;q<22;q++)R(g,x-14+r()*32,b-48+r()*22,2,1,C[2]);if(i%2){disco(g,x+28,b-5,5,'#1c1c24');disco(g,x+28,b-5,3,B.cielo[5]);disco(g,x+46,b-5,5,'#1c1c24');disco(g,x+46,b-5,3,B.cielo[5]);linea(g,x+28,b-5,x+36,b-14,'#c9503f');linea(g,x+36,b-14,x+46,b-5,'#c9503f');linea(g,x+28,b-5,x+38,b-5,'#c9503f');R(g,x+33,b-16,5,1,'#1c1c24');linea(g,x+44,b-16,x+46,b-5,'#c9503f')}}
if(k==='tubo'){const C=['#4ff0ff','#ff4fd8','#a07aff'][i%3];R(g,x-1,b-46,2,46,'#2a1a5a');linea(g,x,b-46,x-16,b-36,C,2);linea(g,x,b-46,x+16,b-36,C,2);linea(g,x,b-46,x-12,b-54,C,2);linea(g,x,b-46,x+12,b-54,C,2);linea(g,x,b-46,x,b-58,C,2);HA.push([x,b-46,20,C]);R(g,x+24,b-20,18,20,'#1c1244');R(g,x+26,b-18,14,9,C);R(g,x+28,b-7,4,2,'#ffe14d')}
if(k==='cristal'){const C=[['#9a7ae8','#c0a8ff','#6a4ab8'],['#5ac0d8','#a0ecff','#3a8aa8'],['#e07ac0','#ffb0e4','#a84a8a']][i%3];[[0,38,5],[-9,22,4],[9,28,4],[16,14,3]].forEach(([d,h,w])=>{for(let q=0;q<h;q++){const A=Math.min(w,q*.6+1);R(g,x+d-A,b-h+q,A,1,C[1]);R(g,x+d,b-h+q,A,1,q%7?C[0]:C[2])}});HA.push([x,b-18,16,C[0]])}
if(k==='globo'){const C=['#ff6b9a','#ffe14d','#4ac0e0','#b08aff','#6fd08a'];for(let q=0;q<5;q++){const X=x-14+q*7,Y=b-46-(q%3)*9;linea(g,x,b-12,X,Y+5,'#fff8');disco(g,X,Y,6,C[(q+i)%5]);R(g,X-3,Y-3,2,2,'#ffffff')}R(g,x-8,b-14,16,14,'#e0608a');R(g,x-8,b-14,16,3,'#ffffff')}
if(k==='papel'){R(g,x,b-60,3,60,'#5a3a2a');R(g,x+52,b-60,3,60,'#5a3a2a');for(let q=0;q<7;q++){const t=q/6,Y=b-58+Math.sin(t*Math.PI)*8;R(g,x+2+q*7.4,Y,6,8,['#ff5a8a','#ffe14d','#4ac0e0','#6fd08a','#ff9a4a'][(q+i)%5]);R(g,x+4+q*7.4,Y+3,2,2,B.cielo[6]);R(g,x+2+q*7.4,Y+8,2,1,'#ffffff')}[14,34].forEach((d,q)=>{R(g,x+d,b-10,10,10,'#b0562f');disco(g,x+d+5,b-14,6,'#3f7a3a');for(let n=0;n<5;n++)R(g,x+d+r()*10,b-19+r()*7,2,2,['#ff5a8a','#ffe14d'][q])})}};
let FU=[],HA=[];
const focos=(g,x0,x1,y,hunde)=>{const n=Math.max(2,Math.round((x1-x0)/11));for(let i=0;i<=n;i++){const t=i/n,x=x0+(x1-x0)*t,Y=y+Math.sin(t*Math.PI)*hunde;if(i<n){const u=(i+1)/n;for(let k=0;k<11;k++){const v=t+(u-t)*k/11;R(g,x0+(x1-x0)*v,y+Math.sin(v*Math.PI)*hunde,1,1,'#14101c')}}LUZ.push([x|0,(Y|0)+1,i%3])}};
const puerta=(g,x,y,w,h,f)=>{R(g,x-w/2-3,y-h-3,w+6,h+3,'#1a1220');R(g,x-w/2,y-h,w,h,f);R(g,x-w/2+3,y-h+4,w-6,h*.4,'#ffdf94');R(g,x+w/2-5,y-h*.45,2,2,'#ffd23f');R(g,x-w/2-4,y,w+8,2,mez(f,'#ffffff',.3))};
const ventana=(g,x,y,w,h,m)=>{R(g,x-2,y-2,w+4,h+4,m);R(g,x,y,w,h,'#ffd98a');R(g,x,y,w,h/3|0,'#ffe9b0');R(g,x+(w>>1)-1,y,2,h,m)};
/* rótulo: el nombre tan grande como quepa */
const rotulo=(g,t,cx,y,an,f)=>{let e=3,L=[t];const ok=()=>Math.max(...L.map(s=>largo(s,e)))<=an-8;if(!ok())e=2;if(!ok()&&t.includes(' ')){const p=t.split(' '),m=Math.ceil(p.length/2);L=[p.slice(0,m).join(' '),p.slice(m).join(' ')]}if(!ok())e=1;const tl=/[ÁÉÍÓÚ]/.test(t)?2*e:0,h=L.length*(6*e+tl)+5+(e>2?1:0);const w=Math.max(...L.map(s=>largo(s,e)))+12;R(g,cx-w/2-1,y-h,w+2,h+1,mez(f,'#000000',.35));R(g,cx-w/2,y-h+1,w,h-1,'#150f20');L.forEach((s,i)=>letras(g,s,Math.round(cx-largo(s,e)/2),y-h+4+tl+i*(6*e+tl),f,e));HA.push([cx,y-h/2|0,18,f]);return h};
const edificio=(g,x,l,i)=>{const S=138,r=azar(num(l.n)),[p,p2,te,pu]=l.c,bar=l.k==='bar',w=bar?150:130,h=[74,68,78,72,70][i%5]-(bar?0:6),X=x+(150-w)/2|0,y=S-h,lu=B.luz[i%3],M=mez(te,'#000000',.2);
R(g,X,y,w,h,p);const tx=num(l.n)%3;if(l.x.includes('p')||tx===0){for(let q=0;q<h;q+=6){R(g,X,y+q,w,1,p2);for(let n=(q/6%2)*6;n<w;n+=12)R(g,X+n,y+q,1,6,p2)}}else if(tx===1)for(let q=7;q<h;q+=8)R(g,X,y+q,w,1,p2);else for(let q=9;q<w;q+=10)R(g,X+q,y,1,h,p2);
/* techo */if(!bar){for(let q=0;q<7;q++)R(g,X+10+q*17,y-9-(q%2),16,9,te);R(g,X-4,y-3,w+8,6,te)}else if(num(l.n)%2){for(let q=0;q<8;q++)R(g,X-7+q*3,y-1-q*3,w+14-q*6,3,q%2?te:mez(te,'#ffffff',.14))}else{R(g,X-4,y-6,w+8,8,te);R(g,X+8,y-11,w-16,5,mez(te,'#ffffff',.1))}
const cx=x+75;
if(bar){/* toldo, ventanas, parlantes o afiches */for(let q=0;q<w/8;q++){R(g,X+q*8,y+24,8,6,q%2?'#fff2d8':pu);R(g,X+q*8+1,y+30,6,1,q%2?'#d8c8a8':mez(pu,'#000000',.3))}
const par=l.x.includes('t')||l.x.includes('e');if(par)[X+4,X+w-32].forEach(a=>{R(g,a,S-38,28,38,'#14101c');R(g,a+1,S-37,26,36,'#2a2236');PA.push([a+14,S-28,6],[a+14,S-12,9])});else{ventana(g,X+9,S-36,34,22,M);ventana(g,X+w-43,S-36,34,22,M);if(l.x.includes('v')){disco(g,X+18,S-24,7,'#101018');disco(g,X+18,S-24,2,lu);disco(g,X+33,S-22,6,'#101018');disco(g,X+33,S-22,2,pu);for(let q=0;q<5;q++)R(g,X+w-41+q*6,S-31,5,17,['#e0393e','#ffd23f','#2fa84f','#4aa8ff','#ff8fd0'][q])}else if(l.x.includes('o')){R(g,X+15,S-28,16,12,'#1a1220');R(g,X+18,S-32,4,6,'#1a1220');R(g,X+w-34,S-28,2,14,'#1a1220');disco(g,X+w-28,S-20,4,'#e0b04a')}else{R(g,X+14,S-30,8,16,'#00000040');R(g,X+w-28,S-28,9,14,'#00000040')}}
puerta(g,cx,S,24,36,pu)}else{/* sala: portón y espuma */R(g,cx-44,S-44,88,44,mez(te,'#000000',.15));for(let q=0;q<9;q++)R(g,cx-42,S-42+q*5,84,3,q<7?mez(p,'#ffffff',.12):'#ffdf94');puerta(g,cx,S,26,36,pu);R(g,X+3,S-22,12,22,'#4a5a3a');R(g,X+3,S-24,12,3,'#5f7549');R(g,X+w-16,S-16,13,16,'#7a4a2a');R(g,X+w-12,S-28,2,12,'#2f9a5a');R(g,X+w-8,S-32,2,16,'#2f9a5a')}
rotulo(g,l.n,cx,y+(bar?20:22),w-14,lu);return y};
/* ---------- paisajes de Costa Rica: el mismo dibujo sirve para el juego y para los videos ---------- */
LT['?']='61202';LT['.']='00002';
const PAIS=(()=>{const S=236,A=320;let c,W=180,Y0=0,V0=0,O=0;const sv=v=>{v=Math.max(0,Math.min(1,v));return v*v*(3-2*v)};
const AZ=azar;
const cielo=(cs,y1)=>{const n=cs.length,q=y1/n;cs.forEach((f,i)=>{R(c,0,i*q,W,q+1,f);if(i<n-1)for(let x=0;x<W;x+=2){R(c,x,(i+1)*q-2,1,1,cs[i+1]);R(c,x+1,(i+1)*q-4,1,1,(x/2)%2?cs[i+1]:f)}})};
const estre=(t,n,ym)=>{const r=AZ(7);for(let i=0;i<n;i++){const x=r()*W,y=r()*ym,q=r();if(Math.sin(t*.07+q*20)>-.4)R(c,x,y,1,1,q<.3?'#ffe9b0':'#fff')}};
const nube=(x,y,e,f)=>{[[0,0,6],[7,1,5],[-7,2,4],[3,-4,5],[13,3,3]].forEach(([a,b,q])=>disco(c,Math.round(x+a*e),Math.round(y+b*e),Math.max(1,Math.round(q*e)),f))};
const mont=(y,am,f,se,C=0)=>{for(let x=0;x<W;x++){const u=x+C,v=Math.sin(u*.021+se)*.6+Math.sin(u*.053+se*2)*.3+Math.sin(u*.13+se)*.1;const a=Math.round(am*(1+v)/2);R(c,x,y-a,1,a+2,f)}};
const palma=(x,y,al,inc=6,t=0,T=['#8a5a34','#6e4526'],H=['#2f9a4a','#1f7a38','#55b85a'])=>{let X=x;for(let q=0;q<al;q++){X=x+Math.round(inc*Math.pow(q/al,1.7));R(c,X,y-q,3,1,q%5?T[0]:T[1])}const px=X+1,py=y-al;const m=Math.sin(t*.06+x)*1.5;[[-20,8],[-17,-3],[-9,-10],[9,-10],[18,-3],[21,8],[1,-13]].forEach(([a,b],i)=>{for(let q=0;q<=20;q++){const u=q/20,xx=px+(a+m)*u,yy=py+b*u+u*u*7;R(c,xx,yy,2,2,H[i%3]);if(q>3&&q%2)R(c,xx,yy+2,1,3-Math.round(u*2),H[(i+1)%3])}});disco(c,px-2,py+3,2,'#6a3f20');disco(c,px+3,py+3,2,'#7a4a26');return[px,py]};
const arb=(x,y,r,f)=>{disco(c,x,y,r,f[1]);disco(c,x-Math.round(r*.3),y-Math.round(r*.3),Math.round(r*.7),f[0]);const z=AZ(x*7+y);for(let i=0;i<r*2;i++){const a=z()*6.28,d=z()*r;R(c,x+Math.cos(a)*d,y+Math.sin(a)*d,2,1,f[2])}};
const suelo=(f,cant)=>{R(c,0,S,W,A-S,f[0]);R(c,0,S,W,2,mez(f[0],'#ffffff',.3));const r=AZ(5);for(let i=0;i<(cant||220);i++){const y=S+3+r()*(A-S);R(c,r()*W,y,1+r()*3,1,f[1+(r()*(f.length-1)|0)])}};
const baldosa=(a,b)=>{R(c,0,S,W,A-S,a);for(let i=0,y=S;y<A;i++){const al=6+i*3;R(c,0,y,W,1,b);for(let n=-16;n<17;n++){const k=(y-S+40)/40;R(c,W/2+(n+(i%2)/2)*20*k,y,1,al,b)}y+=al}R(c,0,S,W,2,mez(a,'#ffffff',.35))};
const nta=(x,y,f)=>{R(c,x,y,1,6,f);R(c,x+1,y,3,2,f);R(c,x-2,y+5,3,2,f)};
const notas=(x,y,t,n=3,dx=12)=>{for(let i=0;i<n;i++){const k=((t*.018+i/n)%1);c.globalAlpha=1-k;nta(Math.round(x+Math.sin(k*6+i*2)*dx*.5+i*5),Math.round(y-k*34),['#ffe14d','#ff8fd0','#6fe3ff'][i%3]);c.globalAlpha=1}};
const vini=(x,y,t,f='#e0393e',br=1)=>{if(br){c.globalAlpha=.16+.07*Math.sin(t*.25);disco(c,x,y,17,'#ffe98a');c.globalAlpha=1}disco(c,x+4,y,7,'#101018');disco(c,x+4,y,2,f);R(c,x-9,y-8,15,16,'#1a1220');R(c,x-8,y-7,13,14,f);R(c,x-6,y-4,9,1,'#fff2d8');R(c,x-6,y-2,6,1,'#fff2d8');disco(c,x-2,y+3,2,'#fff2d8');if(br)for(let i=0;i<4;i++){const a=t*.05+i*1.57;R(c,x+Math.cos(a)*15,y+Math.sin(a)*13,1,1,'#fff');}};
const LU=[
{n:'Teatro Nacional',z:'San José',b:'José Capmany',t:'El primero estaba entre las columnas.',f:'#c9503f',vx:108,vy:-22,d(t){
 cielo(['#3b6fb8','#5487c6','#74a3d4','#98bfe0','#bfd8e8','#e6e6d8','#f8e2b8'],S);nube(30-t*.05,86,1.2,'#fff');nube(150-t*.08,74,.9,'#fff');mont(S-58,26,'#5f86a0',1.3);
 // fachada
 const P='#e2cfa6',Q='#c9b184',OC='#a98f64',G='#f2e4c2',X=10,w=160,y=Y0?134:124;if(O>12)[[-30,20],[-8,13],[190,14],[214,21]].forEach(([x,q])=>{R(c,x+O-2,S-26,4,26,'#6e4a2c');arb(x+O,S-26-q*.5|0,q,['#4f9a4c','#357a3c','#74bc5c'])});c.save();c.translate(O,0);
 // cúpula
 disco(c,90,y-6,20,'#a8483a');R(c,66,y-6,48,10,'#a8483a');for(let q=0;q<5;q++)R(c,74+q*8,y-23,1,20,'#8a382e');R(c,87,y-32,6,8,'#d8b96a');R(c,89,y-38,2,7,'#d8b96a');
 R(c,X,y,w,S-y,P);R(c,X-2,y-3,w+4,5,G);R(c,X-2,y+2,w+4,1,OC);
 R(c,X+44,y-16,72,15,P);R(c,X+42,y-18,76,3,G);for(let q=0;q<12;q++)R(c,X+47+q*6,y-12,2,8,Q);
 // estatuas
 [[90,y-18],[56,y-18],[124,y-18]].forEach(([x,b],i)=>{const a=i?10:14;R(c,x-3,b-3,6,3,Q);R(c,x-2,b-a,4,a-3,'#fff6e0');disco(c,x,b-a-2,2,'#fff6e0');if(!i){R(c,x+2,b-a,5,1,'#fff6e0');R(c,x-5,b-a+2,3,1,'#fff6e0')}});
 // segundo piso
 for(let q=0;q<7;q++){const x=X+10+q*21;if(q>1&&q<5){}R(c,x,y+12,13,32,OC);R(c,x+1,y+13,11,31,'#4a3a4a');R(c,x+2,y+15,4,12,'#7a95b0');R(c,x+7,y+15,4,12,'#7a95b0');R(c,x-1,y+9,15,3,G);R(c,x-1,y+44,15,2,G)}
 for(let q=0;q<8;q++){const x=X+3+q*21;R(c,x,y+6,5,44,G);R(c,x+4,y+6,1,44,OC);R(c,x-1,y+4,7,3,G);R(c,x-1,y+49,7,3,G)}
 R(c,X,y+53,w,4,G);R(c,X,y+57,w,1,OC);for(let q=0;q<w;q+=4)R(c,X+q,y+48,2,5,Q);
 // primer piso
 for(let q=60;q<S-y;q+=6)R(c,X,y+q,w,1,Q);
 for(let q=0;q<5;q++){const x=X+18+q*28,m=q>0&&q<4;disco(c,x+7,y+74,m?9:7,OC);R(c,x-(m?2:0),y+74,m?19:15,S-y-74,OC);disco(c,x+7,y+75,m?7:5,m?'#3a2430':'#54405a');R(c,x+(m?0:2),y+75,m?15:11,S-y-75,m?'#3a2430':'#54405a');if(m){disco(c,x+7,y+88,3,'#ffd98a');c.globalAlpha=.25;disco(c,x+7,y+88,7,'#ffd98a');c.globalAlpha=1}}
 R(c,X-4,S-5,w+8,2,G);R(c,X-8,S-3,w+16,3,Q);
 [[14,0],[166,1]].forEach(([x])=>{R(c,x,S-44,2,44,'#2a3a34');disco(c,x+1,S-46,4,'#fff6d0')});c.restore();
 baldosa('#b8a890','#a08f78');
 for(let i=0;i<5;i++){const r=i*41+20,v=t>26?Math.max(0,t-26-i*2):0;const X2=(r*(W/180))%(W-10)+v*(i%2?1.6:-1.3),Y=S+16+(i*13)%26-v*2.1;const q=v>0&&(t/2|0)%2;R(c,X2,Y,5,3,'#6a7284');R(c,X2+4,Y-2,2,2,'#4a5266');if(q){R(c,X2-1,Y-3,3,3,'#8a92a4')}else if(!v)R(c,X2+1,Y+3,1,2,'#d86a4a')}}},
{n:'Ruinas de Cartago',z:'Cartago',b:'Calle Dolores',t:'Otro se escondía en las Ruinas.',f:'#6a8a4a',vx:112,vy:-20,d(t){
 cielo(['#6f7f9a','#8896ac','#a2aebe','#bcc6ce','#d4dad8','#e6e6da'],S);
 for(let x=0;x<W;x++){const a=Math.round(70*Math.exp(-Math.pow((x-W*.71)/62,2)));R(c,x,S-46-a,1,a+40,'#5f7d78')}for(let x=0;x<W;x++){const a=Math.round(44*Math.exp(-Math.pow((x-W*.17)/50,2)));R(c,x,S-40-a,1,a+40,'#527068')}
 nube((t*.12)%(W+50)-20,122,1.3,'#eef0ea');nube((t*.09+110)%(W+50)-20,138,1,'#eef0ea');
 const P='#9a9488',Q='#7f796e',G='#b5afa2',N='#dfe3da';
 const X=12,w=156,y=146;if(O>12)[[-34,17],[-10,11],[192,12],[216,18]].forEach(([x,q])=>{R(c,x+O-2,S-22,4,22,'#5a4630');arb(x+O,S-22-q*.5|0,q,['#6fa050','#4a7a3a','#8fc06a'])});c.save();c.translate(O,0);
 // muro con borde roto
 const r=AZ(31);for(let x=0;x<w;x+=6){const k=Math.round(r()*9)+(x>40&&x<112?-22:0)+(x>66&&x<86?-10:0);R(c,X+x,y+k,6,S-y-k,P);R(c,X+x,y+k,6,2,G)}
 for(let q=0;q<130;q++){const x=X+r()*w,Y=y+4+r()*(S-y-6);R(c,x,Y,4+r()*5,1,r()<.5?Q:G)}
 for(let Y=y+6;Y<S;Y+=8)for(let x=(Y/8%2)*7;x<w;x+=14)R(c,X+x,Y,1,8,'#8d877b');
 // ventanas vacías
 [[28,y+12],[132,y+12]].forEach(([x,Y])=>{disco(c,X+x-4,Y+5,6,Q);R(c,X+x-10,Y+5,13,18,Q);disco(c,X+x-4,Y+6,4,N);R(c,X+x-8,Y+6,9,16,'#cfd6d0')});
 disco(c,90,y+6,10,Q);disco(c,90,y+6,7,N);R(c,89,y-1,1,15,Q);R(c,83,y+6,15,1,Q);
 // tres portales
 [[40,11],[90,15],[140,11]].forEach(([x,a])=>{const Y=S-(a>12?44:34);disco(c,x,Y,a+4,G);R(c,x-a-4,Y,a*2+9,S-Y,G);disco(c,x,Y,a+2,Q);R(c,x-a-2,Y,a*2+5,S-Y,Q);disco(c,x,Y,a,'#86a86a');R(c,x-a,Y,a*2+1,S-Y,'#86a86a');disco(c,x,Y-2,a-2,N);R(c,x-a+2,Y-2,a*2-3,14,N);R(c,x-a,S-10,a*2+1,10,'#5f8a4a');arb(x-3,S-14,6,['#6fa050','#4a7a3a','#8fc06a'])});
 // contrafuertes y enredaderas
 [18,62,114,158].forEach(x=>{R(c,x-4,y+14,8,S-y-14,G);R(c,x+3,y+14,1,S-y-14,Q);R(c,x-5,y+12,10,3,G)});
 const e=AZ(9);for(let i=0;i<120;i++){const x=X+(e()<.5?e()*26:w-e()*26),Y=y+e()*50;R(c,x,Y,2,2,e()<.5?'#4f7f3c':'#6fa050')}c.restore();
 suelo(['#7fae58','#6a9848','#93c268','#5f8a40'],260);for(let y2=S;y2<A;y2++){const a=12+(y2-S)*.5;R(c,W/2-a,y2,a*2,1,(y2%7)?'#c8b898':'#b4a484')}
 [[20,S+20],[158,S+34],[34,S+52],[150,S+14]].forEach(([x,Y],i)=>{if(x>90)x+=O*2;for(let q=0;q<4;q++){R(c,x+q*4,Y-(q%2)*2,2,2,['#ff6b9a','#ffe14d','#fff'][(q+i)%3]);R(c,x+q*4,Y+2-(q%2)*2,1,3,'#3f6a30')}})}},
{n:'Volcán Arenal',z:'La Fortuna',b:'Gandhi',t:'El volcán sonaba como un parlante.',f:'#e07a3a',vx:110,vy:-24,d(t){
 cielo(['#2a5fa0','#4a80b8','#6fa2cc','#98c0da','#c0dae0','#e2ece0'],S);
 const X=92+O,y=Y0?112:92;for(let q=0;q<S-y-20;q++){const a=Math.round(6+q*.5+q*q*.0035),m=q/(S-y);const f=q<26?'#6e6a72':q<52?'#5f6f62':q<84?'#4a7a52':'#3a7046';R(c,X-a,y+q,a*2,1,f);R(c,X+a*.25,y+q,a*.75,1,mez(f,'#000000',.16));R(c,X-a,y+q,Math.max(1,a*.18),1,mez(f,'#ffffff',.16))}
 const r=AZ(12);for(let i=0;i<150;i++){const q=r()*(Y0?90:108),a=6+q*.5+q*q*.0035;R(c,X-a+r()*a*2,y+q,1+r()*2,3+r()*4,q<40?'#58545e':'#35643e')}
 [[-3,0],[3,4],[0,10]].forEach(([a,b])=>R(c,X+a,y+b,2,12,'#8a868e'));
 // ondas de sonido y notas
 for(let i=0;i<3;i++){const k=(t*.022+i/3)%1;c.globalAlpha=(1-k)*.75;const q=8+k*52;for(let a=-2.5;a<-.6;a+=.035)R(c,X+Math.cos(a)*q,y+2+Math.sin(a)*q,2,2,'#fff2b0');c.globalAlpha=1}
 nube(X-6+Math.sin(t*.03)*3,y-4,.9,'#f4f6f4');nube(40-t*.06,120,1,'#ffffffcc');nube(W-20-t*.04,134,.8,'#ffffffcc');
 mont(S-20,22,'#2f6a44',2.1);mont(S-8,20,'#245a38',4.2);R(c,0,S-16,W,18,'#245a38');R(c,0,S-12,W,14,'#245a38');
 // casita
 c.save();c.translate(O*.6|0,0);R(c,18,S-30,34,26,'#b5763a');for(let q=0;q<6;q++)R(c,18,S-28+q*4,34,1,'#94602e');for(let q=0;q<12;q++)R(c,12+q*1.9,S-31-q,46-q*3.8,1,q%2?'#8a3f2a':'#a24e34');ventana(c,24,S-24,8,8,'#5a3a1e');R(c,38,S-20,9,18,'#5a3a1e');c.restore();
 [[2,10],[64,7],[76,9],[150,11],[170,13],[134,8],[186,12],[212,9],[240,14],[262,10],[290,13],[318,10],[345,14],[380,11],[420,13]].forEach(([x,q])=>x<W+14&&arb(x,S-q+2,q,['#3f8f4a','#2a6e3a','#66b85e']));
 suelo(['#57a04a','#478a3e','#6fba5a','#3a7a36'],280);for(let y2=S+6;y2<A;y2++){const a=10+(y2-S)*.42,m=Math.sin(y2*.06)*10;R(c,96+O+m-a,y2,a*2,1,y2%6?'#a8764a':'#94643c')}
 // tucán
 const ty=150+Math.round(Math.sin(t*.1)*2),tx=158+O*1.6|0;R(c,tx-14,ty+10,40+O*.6,2,'#5a3a1e');disco(c,tx,ty+4,4,'#14141c');disco(c,tx-1,ty,3,'#14141c');R(c,tx-3,ty+1,4,4,'#ffe14d');R(c,tx-11,ty-1,8,3,'#ff9a2a');R(c,tx-11,ty+1,7,1,'#5fc04a');R(c,tx-2,ty-1,1,1,'#fff');R(c,tx+3,ty+6,3,6,'#14141c')}},
{n:'Monteverde',z:'Puntarenas',b:'El Parque',t:'Cruzó las nubes por el siguiente.',f:'#3f8a6a',vx:112,vy:-22,d(t){
 cielo(['#8fb8b0','#a4c8be','#bcd8cc','#d2e4d8','#e2ece0'],A);
 const r=AZ(21);for(let i=0;i<W/20;i++){const x=i*23-4+r()*8;R(c,x,40,5,S+10,'#9dbfae');arb(x+2,52+Y0*.6+r()*30|0,15,['#a9ccb6','#93b8a2','#bcd8c4'])}
 c.globalAlpha=.55;for(let i=0;i<4;i++)nube((i*(W/3)+t*.15)%(W+60)-30,130+i*16,1.7,'#eef4ee');c.globalAlpha=1;
 [[14,9],[58,7],[128,8],[166,10],[214,8],[256,10],[300,7],[340,9],[388,8],[430,10]].forEach(([x,w],i)=>{if(x>W)return;R(c,x,0,w,A,'#4a5f48');R(c,x+w-2,0,2,A,'#3a4c3a');R(c,x,0,1,A,'#6a8464');for(let q=0;q<14;q++){R(c,x-1+r()*w,40+r()*200,3,4,'#6fa050')}arb(x+4,44+(i%4)*9+Y0*.72|0,18,['#4f9050','#377040','#78b860']);for(let q=0;q<5;q++)R(c,x+q*4-6,66+(i%4)*9+Y0*.72,1,16+r()*26,'#3f7a44');[90,150].forEach((y,n)=>{for(let q=0;q<5;q++)linea(c,x+(n?w:0),y+(i%4)*12+Y0*.2,x+(n?w:0)-8+q*4,y+(i%4)*12-7+Y0*.2,'#7ac060')});R(c,x+2,120+(i%4)*9+Y0*.3,3,3,'#ff5a6a')});
 // puente colgante
 const P=x=>S-2+Math.round(Math.sin((x/W)*Math.PI)*5);
 for(let x=0;x<W;x++){const y=P(x),q=S-36+Math.round(Math.sin((x/W)*Math.PI)*16);R(c,x,q,1,2,'#3a3a44');if(x%9===0)R(c,x,q,1,y-q,'#5a5a66');R(c,x,y+3,1,6,x%5?'#9a6a3c':'#6a4626');R(c,x,y+3,1,1,'#c08a54')}
 // abajo: dosel
 for(let i=0;i<W/11;i++)arb(i*13-4,S+(Y0?30:52)+(i*37)%16,14,['#4f9a54','#367a44','#7ac464']);for(let i=0;i<W/13;i++)arb(i*15+2,S+(Y0?44:78)+(i*23)%10,15,['#3f8648','#2c6a3a','#62ac54']);
 c.globalAlpha=.6;for(let i=0;i<5;i++)nube((i*(W/3.5)-t*.3+6000)%(W+70)-30,S+(Y0?22:36)+(i%2)*9,1.5,'#f2f6f0');c.globalAlpha=1;
 // quetzal
 const qx=W+10-(t*1.5)%(W+60),qy=150+Math.sin(t*.12)*8,a=(t/4|0)%2;disco(c,qx|0,qy|0,4,'#1faa6a');R(c,qx-6,qy-3,4,4,'#1faa6a');R(c,qx-8,qy-1,2,1,'#ffe14d');R(c,qx-1,qy+1,5,3,'#e0393e');for(let q=0;q<20;q++)R(c,qx+4+q,qy+Math.sin(q*.4+t*.15)*2,2,1,q%2?'#1faa6a':'#4ad08a');R(c,qx,qy+(a?-9:2),5,7,'#168a56')}},
{n:'Playa Tamarindo',z:'Guanacaste',b:'Malpaís',t:'Uno ya estaba aprendiendo a surfear.',f:'#e0933a',vx:112,vy:-20,mar:1,d(t){
 cielo(['#3a2a6a','#5a3478','#86407e','#b8527a','#e06e68','#f4945a','#ffbe62','#ffdf8a'],178);
 const sy=150;c.globalAlpha=.25;disco(c,W/2|0,sy,34,'#fff0a0');c.globalAlpha=1;for(let j=-24;j<=24;j++){const a=Math.round(Math.sqrt(24*24-j*j));if(j<2||(j%6)>1)R(c,(W/2|0)-a,sy+j,a*2,1,mez('#fff6b8','#ff8a5a',(j+24)/48))}
 [0,1,2].forEach(i=>{const x=(i*60+t*.3)%(W+40)-20,y=110+i*9;R(c,x,y,3,1,'#3a2040');R(c,x+4,y,3,1,'#3a2040');R(c,x+3,y+1,1,1,'#3a2040')});
 R(c,0,176,W,A,'#7a3f7a');for(let i=0;i<20;i++)R(c,0,177+i*3,W,1,i<7?'#c9607a':'#8a4a86');for(let i=0;i<24;i++){const a=3+i*.9+Math.sin(t*.2+i)*3;R(c,(W/2|0)-a,178+i*2,a*2,1,i%2?'#ffe2a0':'#ffb070')}
 // ola con vinilo surfista
 const ox=V0?150-t*.9:W+10-(t*.5)%(W+80),oy=196+Math.sin(t*.1)*2;for(let q=0;q<60;q++){const a=Math.round(12*Math.exp(-Math.pow((q-22)/15,2)));R(c,ox-20+q,oy-a+8,1,a+4,'#5fb0c8');R(c,ox-20+q,oy-a+7,1,2,'#fff')}{R(c,ox-9,oy-7,24,3,'#ffe14d');R(c,ox-11,oy-8,3,2,'#ffe14d');if(t<58||!V0)vini(ox+2,Math.round(oy-16),t,'#e0933a',0)}
 // arena
 for(let x=0;x<W;x++){const y=S-10+Math.round(Math.sin(x*.05+t*.05)*2);R(c,x,y-2,1,3,'#fff6e0');R(c,x,y+1,1,A-y,'#e0a86a')}R(c,0,S-2,W,A,'#e6b274');const r=AZ(8);for(let i=0;i<220;i++)R(c,r()*W,S+r()*(A-S),1+r()*2,1,r()<.5?'#d09a5c':'#f4c88c');
 palma(10,S+6,78,22,t,['#4a2a30','#3a2028'],['#2a4a3a','#1f3a30','#3a6048']);palma(W-12,S+14,92,-20,t,['#4a2a30','#3a2028'],['#2a4a3a','#1f3a30','#3a6048']);
 [['#ff5a5f',W-34],['#4ac0e0',W-24]].forEach(([f,x])=>{for(let q=0;q<44;q++){const a=Math.round(5*Math.sin(q/44*Math.PI));R(c,x-a,S-26+q-8,a*2+1,1,f)}R(c,x,S-32,1,40,'#fff')})}},
{n:'Manuel Antonio',z:'Quepos',b:'Kadeho',t:'Un mono no lo quería soltar.',f:'#2f86b0',vx:110,vy:-24,d(t){
 cielo(['#2f8ad0','#4a9edc','#6cb4e6','#92caec','#b8def0','#d8eef0'],172);nube(40+t*.07,92,1.2,'#fff');nube(W*.78+t*.05,108,.8,'#fff');disco(c,W-30,70+Y0*.5|0,10,'#fff6c0');
 // Punta Catedral
 R(c,0,170,W,A,'#1f9ab8');for(let x=0;x<W;x++){const u=(x-112-O)/46,a=Math.round(44*Math.exp(-u*u*u*u));R(c,x,174-a,1,a,'#3f7a44')}const r=AZ(17);for(let i=0;i<70;i++)arb(78+O+r()*70|0,140+r()*30|0,4+r()*3|0,['#4f9a4c','#357a3c','#74bc5c']);for(let x=70+O;x<156+O;x++)R(c,x,171+r()*3,1,4,'#8a7a68');
 disco(c,34,170,7,'#3f7a44');R(c,26,170,18,4,'#8a7a68');disco(c,52,172,4,'#3f7a44');
 R(c,0,175,W,60,'#22a4c0');for(let i=0;i<W/4;i++){const y=177+(i*7)%50,x=((i*53+t*(.2+i%3*.1))%(W+20))-10;R(c,x,y,5+i%6,1,i%2?'#5accd8':'#1890b0')}for(let i=0;i<14;i++)R(c,0,206+i,W,1,mez('#22a4c0','#8ae4dc',i/14));
 for(let x=0;x<W;x++){const y=S-14+Math.round(Math.sin(x*.045+t*.06)*3);R(c,x,y,1,3,'#fff');R(c,x,y+3,1,A-y,'#e8d8ac')}R(c,0,S-4,W,A,'#f4e6be');for(let i=0;i<200;i++)R(c,r()*W,S-2+r()*(A-S),1+r()*2,1,r()<.5?'#e0cd98':'#fff4d4');
 c.save();c.translate(O*1.4|0,0);palma(140,S+10,Y0?84:96,-22,t);c.restore();palma(4,S+14,70,14,t+30);
 // mono carablanca
 const mx=118,my=S-74+(V0&&t>44?sv((t-44)/12)*22:0),q=Math.sin(t*.25)*2;{c.save();c.translate(O*1.4|0,0);linea(c,121,S-88,mx+2,my-6,'#5a3a24',2);R(c,mx-4,my-4,10,13,'#2a2024');R(c,mx-4,my-4,10,4,'#f0e0c4');disco(c,mx+1,my-9,6,'#f0e0c4');R(c,mx-3,my-15,9,4,'#2a2024');disco(c,mx+1,my-8,3,'#e0a88a');R(c,mx-6,my-10,2,3,'#e0a88a');R(c,mx+7,my-10,2,3,'#e0a88a');R(c,mx-1,my-8,1,1,'#14101c');R(c,mx+2,my-8,1,1,'#14101c');R(c,mx,my-5,3,1,'#a86a5a');R(c,mx+5,my-2,8,2,'#2a2024');R(c,mx-3,my+9,3,5,'#2a2024');R(c,mx+3,my+9,3,5,'#2a2024');for(let n=0;n<14;n++)R(c,mx-5-n*.6,my+7+n-Math.sin(n*.5+t*.1)*3,2,1,'#2a2024');if(t<56||!V0)vini(mx-14,Math.round(my+2+q),t,'#2f86b0');c.restore()}
 for(let i=0;i<3;i++){const x=(30+i*W*.3+Math.sin(t*.06+i)*14)|0,y=S+(Y0?10+i*8:22+i*17);disco(c,x,y,3,'#e8553a');R(c,x-5,y-2,2,2,'#e8553a');R(c,x+4,y-2,2,2,'#e8553a');R(c,x-1,y-4,1,2,'#14101c');R(c,x+2,y-4,1,2,'#14101c')}}},
{n:'Puerto Viejo',z:'Limón, Caribe Sur',b:'Native Culture',t:'Y en el Caribe, uno bailaba solo.',f:'#2fa84f',vx:112,vy:-22,d(t){
 cielo(['#161a4a','#26225c','#40306e','#64407e','#925284','#c26a80','#ea8c74','#ffb878'],200);estre(t,26,90);disco(c,W-40,96+Y0*.18|0,11,'#fff2d0');disco(c,W-44,93+Y0*.18|0,2,'#e6d8b4');
 R(c,0,190,W,40,'#3a5a8a');for(let i=0;i<20;i++)R(c,((i*41+t*.4)%(W+20))-10,192+(i*7)%30,8,1,'#6a8ab8');
 palma(2,S,104,20,t);palma(W-8,S,92,-16,t+20);if(O>30){palma(O-22,S,80,-14,t+9);palma(W-O+14,S,84,16,t+40)}c.save();c.translate(O,0);
 // casas de madera en pilotes
 const casaC=(x,w,y,p,te,pu,n)=>{[4,w-7].forEach(q=>R(c,x+q,S-14,4,14,'#5a3a2a'));R(c,x,y,w,S-14-y,p);for(let q=0;q<w;q+=5)R(c,x+q,y,1,S-14-y,mez(p,'#000000',.14));R(c,x-4,S-16,w+8,4,'#8a5a3a');for(let q=0;q<16;q++)R(c,x-6+q*(w/46),y-q,w+12-q*(w/23),1,q%3?te:mez(te,'#000000',.2));ventana(c,x+6,y+12,12,14,pu);R(c,x+w-20,y+10,13,S-16-y-10,pu);R(c,x+w-18,y+13,9,12,'#ffdf94');for(let q=0;q<w+6;q+=5)R(c,x-3+q,S-27,1,11,'#fff2d8');R(c,x-4,S-28,w+8,2,'#fff2d8');R(c,x-2,y,2,S-16-y,'#fff2d8');R(c,x+w,y,2,S-16-y,'#fff2d8');for(let q=0;q<6;q++)R(c,x+w/2-9+q,S-14+q*2.4,18,2,'#a8744a')};
 casaC(14,66,S-72,'#2fa88a','#c9503f','#ffd23f');casaC(98,64,S-80,'#ffb23f','#2f6fa8','#e0393e');
 const luz=['#ff5a5f','#ffe14d','#5cf08a'];for(let i=0;i<16;i++){const u=i/15,x=14+u*152,y=S-112+Math.sin(u*Math.PI)*12;R(c,x-4,y-1,10,1,'#14101c');const on=Math.sin(t*.2+i)>-.3;R(c,x,y,2,3,on?luz[i%3]:'#5a4060');if(on){c.globalAlpha=.25;disco(c,x|0,(y+1)|0,4,luz[i%3]);c.globalAlpha=1}}
 R(c,82,S-34,14,34,'#14101c');R(c,83,S-33,12,32,'#2a2236');const k=Math.sin(t*.5)>0?1:0;disco(c,89,S-24,4+k,'#4a4060');disco(c,89,S-10,5+k,'#4a4060');disco(c,89,S-10,2,'#ffd23f');notas(86,S-40,t,3,14);c.restore();
 suelo(['#d8a878','#c49464','#e8bc8c'],240);
 // bici
 const bx=Y0?O-16:24,by=Y0?S+8:S+50;[0,20].forEach(q=>{disco(c,bx+q,by,6,'#1c1c24');disco(c,bx+q,by,4,'#d8a878')});linea(c,bx,by,bx+8,by-10,'#4ac0e0');linea(c,bx+8,by-10,bx+20,by,'#4ac0e0');linea(c,bx,by,bx+11,by,'#4ac0e0');R(c,bx+5,by-13,6,1,'#1c1c24');linea(c,bx+18,by-13,bx+20,by,'#4ac0e0')}},
{n:'Cerros de Escazú',z:'Escazú, tierra de brujas',b:'StonyBois',t:'De los cerros de Escazú salió rock megalítico.',f:'#7a4ad0',vx:110,vy:-22,d(t){
 cielo(['#0e0a2c','#1a1044','#2c1a5e','#472678','#6a3488','#94468c','#c4607e','#ee8a66'],S);estre(t,Math.round(W/4),150);
 const lx=W-46,ly=116;c.globalAlpha=.14;disco(c,lx,ly,26,'#fff2d0');c.globalAlpha=1;disco(c,lx,ly,17,'#fff2d0');disco(c,lx-6,ly-4,3,'#e6d8b4');disco(c,lx+5,ly+5,2,'#e6d8b4');
 // luces que salen de detrás del cerro
 const px=W*.42|0,C=['#5cf08a','#ff8fd0','#6fe3ff','#ffe14d','#b99bff'];for(let i=0;i<5;i++){const a=-1.57+(i-2)*.34+Math.sin(t*.035+i*1.3)*.16;c.globalAlpha=.3;for(let q=0;q<100;q+=2){const x=px+Math.cos(a)*q,y=S-74+Math.sin(a)*q,w=3+q*.07;R(c,x-w/2,y,w,2,C[i])}c.globalAlpha=1}
 for(let i=0;i<3;i++){const k=(t*.016+i/3)%1;c.globalAlpha=(1-k)*.8;const q=10+k*46;for(let a=-2.9;a<-.25;a+=.04)R(c,px+Math.cos(a)*q,S-74+Math.sin(a)*q*.8,2,2,C[(i+(t/20|0))%5]);c.globalAlpha=1}
 // bruja que cruza la luna
 const bx=(t*.9+W*.35)%(W+70)-30,by=112+Math.sin(t*.07)*7;R(c,bx-13,by+5,28,1,'#0a0618');R(c,bx-19,by+3,7,5,'#0a0618');R(c,bx-3,by-4,7,9,'#0a0618');disco(c,bx+1|0,by-6|0,3,'#0a0618');R(c,bx-4,by-9,11,1,'#0a0618');for(let q=0;q<6;q++)R(c,bx+q*.4-2,by-10-q,6-q,1,'#0a0618');R(c,bx-8,by-2+Math.sin(t*.3),6,4,'#0a0618');
 if(V0&&t<50)vini(px,Math.round(S-62-40*sv((t-6)/26)),t,'#7a4ad0');
 // cerros
 const cer=(x0,an,al,f,f2)=>{for(let x=0;x<W;x++){const u=Math.abs(x-x0)/an;if(u>1)continue;const a=Math.round(al*(1-u*u*(1.5-.5*u))+Math.sin(x*.5)*.8);R(c,x,S-8-a,1,a+10,x<x0?f:f2);if(x%3===0)R(c,x,S-8-a,1,2,mez(f,'#ffffff',.14))}};
 cer(W*.8,W*.5,54,'#3a2a62','#30225a');cer(W*.1,W*.45,58,'#3a2a62','#30225a');cer(px,86,82,'#2c4a52','#243e4a');cer(W*.68,70,48,'#2a5248','#22443e');cer(W*.16,64,38,'#2a5248','#22443e');
 // peña blanca en la cumbre
 [[-3,-88,6],[2,-85,7],[-7,-82,5],[6,-79,6]].forEach(([a,b,w])=>R(c,px+a,S+b,w,5,'#c8c4d8'));
 const r=AZ(41);for(let i=0;i<W*.7;i++){const x=r()*W,y=S-6-r()*26;arb(x|0,y|0,2+r()*3|0,['#2f6a4a','#225240','#4a8a5a'])}
 for(let i=0;i<W*.16;i++)R(c,r()*W,S-10-r()*40,2,2,r()<.6?'#ffd98a':'#ffb05a');
 // iglesia y casitas
 const ix=W*.2|0;R(c,ix,S-26,30,26,'#f0e8dc');R(c,ix+20,S-26,10,26,'#d8cec4');for(let q=0;q<9;q++)R(c,ix-3+q*2,S-27-q,36-q*4,1,'#a8483a');R(c,ix+9,S-46,12,22,'#f0e8dc');for(let q=0;q<7;q++)R(c,ix+8+q,S-47-q,14-q*2,1,'#a8483a');R(c,ix+14,S-60,2,7,'#f0e8dc');R(c,ix+12,S-58,6,1,'#f0e8dc');disco(c,ix+15,S-36,2,'#ffd98a');R(c,ix+11,S-14,8,14,'#5a3a2a');
 suelo(['#3f7a52','#336846','#57946a','#2a5a3c'],W*1.3|0);for(let y=S+4;y<A;y++){const a=12+(y-S)*.4;R(c,W/2-a+Math.sin(y*.05)*8,y,a*2,1,y%5?'#8a7a78':'#746664')}
 // carreta pintada
 const qx=Y0?W-96:24,qy=Y0?S+4:S+66;R(c,qx,qy-22,40,10,'#e0553a');for(let q=0;q<5;q++){disco(c,qx+4+q*8,qy-17,2,['#ffe14d','#4ac0e0','#fff'][q%3])}R(c,qx,qy-23,40,2,'#ffe14d');linea(c,qx+40,qy-12,qx+58,qy-8,'#8a5a34',2);disco(c,qx+16,qy-8,11,'#e0553a');disco(c,qx+16,qy-8,9,'#ffb23f');for(let q=0;q<8;q++){const a=q*.785;linea(c,qx+16,qy-8,Math.round(qx+16+Math.cos(a)*8),Math.round(qy-8+Math.sin(a)*8),q%2?'#2f6fa8':'#e0553a')}disco(c,qx+16,qy-8,3,'#2fa88a');
 // hongos de colores
 [[.06,'#ff6b9a'],[.34,'#6fe3ff'],[.62,'#ffe14d'],[.93,'#5cf08a']].forEach(([u,f],i)=>{const x=W*u|0,y=S+(Y0?3:12)+i%2*4,k=Math.sin(t*.12+i);c.globalAlpha=.2+.08*k;disco(c,x,y-6,8,f);c.globalAlpha=1;R(c,x-1,y-5,3,6,'#f0e8dc');disco(c,x,y-6,4,f);R(c,x-4,y-5,9,1,'#fff');R(c,x-2,y-8,1,1,'#fff');R(c,x+2,y-7,1,1,'#fff')})}}
];
return{LU,usa:g=>{c=g},cielo:(g,w,cs,y)=>{c=g;W=w;cielo(cs,y)},estre:(...a)=>estre(...a),notas:(...a)=>notas(...a),vini:(...a)=>vini(...a),pinta:(g,i,w,t,y0,v)=>{c=g;W=w;Y0=y0;V0=v;O=(w-180)/2|0;c.save();c.translate(0,-y0);LU[i].d(t);c.restore()}}})();
let PA=[];
const combi=(g,x,S)=>{const[a,b,d]=[['#3fae6a','#ffd23f','#e0393e'],['#4a8fc9','#fff2d8','#ff8fb0']][0];R(g,x,S-34,74,26,a);R(g,x,S-22,74,7,b);R(g,x,S-15,74,7,d);R(g,x+4,S-40,66,8,'#eafff0');[6,24,42,58].forEach(q=>R(g,x+q,S-32,12,9,'#9fe3ff'));R(g,x+74,S-26,4,16,'#c9c0d0');R(g,x+74,S-20,3,4,'#fff6c0');[14,58].forEach(q=>{disco(g,x+q,S-6,6,'#14101c');disco(g,x+q,S-6,3,'#b0a8ba')});R(g,x+4,S-45,50,3,'#ffb454');R(g,x+10,S-48,40,3,'#ff6b9a');R(g,x+26,S-62,30,11,'#150f20');letras(g,'VIAJES',x+30,S-59,'#ffd27a')};
const calle=()=>{const w=B.w,e=lienzo(w,H),g=e.getContext('2d'),r=azar(num(B.id)+1),S=138,[ac,ju,ti,ca]=B.su;LUZ=[];FU=[];HA=[];PA=[];
R(g,0,S-8,w,10,ti);for(let i=0;i<w*.7;i++)R(g,r()*w,S-8+r()*9,1,1,mez(ti,r()<.5?'#ffffff':'#000000',.18));R(g,0,S,w,26,ac);R(g,0,S,w,2,mez(ac,'#ffffff',.25));for(let x=0;x<w;x+=26)R(g,x,S+2,1,24,ju);for(let i=0;i<w*.4;i++)R(g,r()*w,S+3+r()*22,1,1,mez(ac,r()<.5?'#ffffff':'#000000',.1));R(g,0,S+26,w,3,mez(ju,'#000000',.3));R(g,0,S+29,w,H,ca);for(let x=10;x<w;x+=46)R(g,x,S+35,22,2,B.id==='electro'?'#4ff0ff':'#d8b45a');
deco(g,36,S-1,0);deco(g,130,S-1,1);B.l.forEach((l,i)=>{deco(g,PX(i)+176,S-1,i+2);edificio(g,PX(i),l,i)});combi(g,158,S);
const q=w-60;R(g,q-24,92,4,46,'#5a3a2a');R(g,q+24,92,4,46,'#5a3a2a');R(g,q-34,80,72,22,'#150f20');R(g,q-33,81,70,20,'#2a2040');letras(g,'PRÓXIMO',q-15,85,'#ffd27a');letras(g,'BARRIO',q-12,93,'#6fe3a4');
focos(g,6,126,66,8);B.l.forEach((l,i)=>focos(g,PX(i)+152,PX(i)+228,64,9));return e};
const salida=g=>{R(g,20,92,28,46,'#1a1220');R(g,23,95,22,43,B.cielo[2]);R(g,23,110,22,10,B.cielo[6]);R(g,23,120,22,18,B.cielo[9]);R(g,23,128,22,10,B.su[0]);letras(g,'CALLE',24,84,'#6fe3a4')};
const cuarto=i=>{const l=B.l[i],w=Math.max(V,330),e=lienzo(w,H),g=e.getContext('2d'),r=azar(num(l.n)),[p,p2,te,pu]=l.c;LUZ=[];FU=[];HA=[];PA=[];const A=mez(p,'#000000',.3),A2=mez(p2,'#000000',.42);
const afiche=(x,y)=>{const a=['#e0393e','#ffd23f','#2fa84f','#4aa8ff','#ff8fd0','#b99bff'][r()*6|0],b=['#fff2d8','#1a1220','#ffe14d','#241640'][r()*4|0],f=r()*4|0;R(g,x-1,y-1,24,32,'#0008');R(g,x,y,22,30,a);if(f===0)disco(g,x+11,y+12,7,b);if(f===1)for(let q=0;q<9;q++)R(g,x+11-q,y+5+q*1.6,q*2+1,2,b);if(f===2)for(let q=0;q<5;q++)R(g,x+3,y+4+q*4,16,2,b);if(f===3){disco(g,x+11,y+13,8,b);disco(g,x+11,y+13,4,a)}R(g,x+4,y+25,14,2,b)};
if(l.k==='bar'){R(g,0,0,w,H,A);if(num(l.n)%3===0||l.x.includes('p'))for(let y=0;y<138;y+=9){R(g,0,y,w,1,A2);for(let x=(y/9%2)*9;x<w;x+=18)R(g,x,y,1,9,A2)}else for(let x=0;x<w;x+=16)R(g,x,0,1,138,A2);R(g,0,132,w,6,A2);
const su=mez(te,'#8a5a3a',.45),s2=mez(su,'#000000',.22);R(g,0,138,w,H,su);if(l.x.includes('e')){for(let y=0;y<4;y++)for(let x=0;x<w;x+=18)R(g,x+(y%2)*9,140+y*10,17,9,[B.luz[0],B.luz[1],B.luz[2],'#1a1220'][(x/18+y*3)%4|0]);g.fillStyle='#0a0614a0';g.fillRect(0,138,w,42)}else for(let y=138;y<H;y+=9){R(g,0,y,w,1,s2);for(let x=(y%2)*20;x<w;x+=44)R(g,x,y,1,9,s2)}
/* barra con jugos */R(g,56,46,52,3,'#8a5632');R(g,56,66,52,3,'#8a5632');for(let q=0;q<16;q++)R(g,58+(q%8)*6,(q<8?36:56)+(q%3),4,10-(q%3),['#e0393e','#ffd23f','#2fa84f','#6fe3ff','#ff9a4a'][r()*5|0]);
/* tarima */R(g,124,128,w-136,10,mez(te,'#000000',.1));R(g,124,126,w-136,3,'#8a5632');[[132],[w-44]].forEach(([x])=>{R(g,x,76,26,50,'#14101c');R(g,x+1,77,24,48,'#2a2236');PA.push([x+13,88,7],[x+13,110,9])});
const bx=206;if(l.x.includes('o')){R(g,bx-10,100,38,18,'#14101c');R(g,bx-10,97,38,4,'#2a2236');R(g,bx-14,112,34,5,'#14101c');for(let q=0;q<11;q++)R(g,bx-13+q*3,112,2,3,'#fff2d8');R(g,bx-8,118,3,8,'#14101c');R(g,bx+22,118,3,8,'#14101c')}else{R(g,bx-8,116,18,10,pu);disco(g,bx+1,114,9,'#e8e0f0');disco(g,bx+1,114,7,pu);R(g,bx+13,108,13,8,B.luz[0]);R(g,bx-20,101,15,2,'#ffd27a');R(g,bx-13,103,1,23,'#c9c0d0');R(g,bx+14,97,15,2,'#ffd27a');R(g,bx+21,99,1,9,'#c9c0d0')}
R(g,182,98,1,28,'#c9c0d0');R(g,180,95,4,4,'#3a3644');
if(l.x.includes('e')){const X=w/2+10|0;R(g,X+92,0,1,26,'#c9c0d0');BO=[X+92,35]}else BO=null;afiche(118,40);afiche(w-62,44);rotulo(g,l.n,w/2+10,43,150,B.luz[1])}
else{BO=null;R(g,0,0,w,H,A);for(let y=0;y<138;y+=12)for(let x=0;x<w;x+=12){const c2=((x+y)/12)%2?mez(A,'#000000',.16):mez(A,'#ffffff',.06);R(g,x,y,11,11,c2);R(g,x+3,y+3,5,5,mez(c2,'#000000',.15))}R(g,0,132,w,6,A2);R(g,0,138,w,H,mez(te,'#554e69',.5));R(g,70,142,w-96,30,mez(pu,'#000000',.35));R(g,74,145,w-104,24,mez(pu,'#000000',.2));for(let x=78;x<w-34;x+=10)R(g,x,150,5,2,mez(pu,'#ffffff',.15));
/* amplificadores, guitarra, batería, sofá */[[64,24],[92,20]].forEach(([x,a])=>{R(g,x,138-a,a,a,'#14101c');R(g,x+2,145-a,a-4,a-9,'#3a3148');for(let q=0;q<4;q++)R(g,x+3+q*4,140-a,2,2,'#ffd27a')});R(g,137,84,2,30,'#7a4a2a');disco(g,138,118,6,'#e0933a');disco(g,138,127,8,'#e0933a');disco(g,138,121,2,'#3a1a16');R(g,136,78,4,6,'#3a1a16');
const bx=222;R(g,bx-8,128,18,10,pu);disco(g,bx+1,126,10,'#e8e0f0');disco(g,bx+1,126,8,pu);R(g,bx+14,119,13,9,B.luz[0]);R(g,bx-13,120,11,8,B.luz[0]);R(g,bx-24,111,16,2,'#ffd27a');R(g,bx-17,113,1,25,'#c9c0d0');R(g,bx+15,107,16,2,'#ffd27a');R(g,bx+22,109,1,10,'#c9c0d0');R(g,286,116,40,22,'#2f6fa8');R(g,282,121,6,17,'#245a8a');R(g,324,121,6,17,'#245a8a');R(g,288,126,36,6,'#4a8fc9');afiche(70,44);afiche(100,40);afiche(w-64,42);rotulo(g,l.n,w/2+10,43,150,B.luz[1])}
focos(g,54,w-6,4,l.x.includes('e')?4:9);salida(g);return e};
let BO=null;
/* la sala de la casa: una tarde, una radio y un casete */
const casa=()=>{const w=Math.max(V,330),e=lienzo(w,H),g=e.getContext('2d');LUZ=[];FU=[];HA=[];PA=[];BO=null;R(g,0,0,w,H,'#c08a5a');for(let x=0;x<w;x+=14){R(g,x,0,7,132,'#b87f50');if(x%28===0)for(let y=8;y<126;y+=18)disco(g,x+3,y,1,'#d8a878')}R(g,0,128,w,10,'#6a3a24');R(g,0,138,w,H,'#8a5232');for(let y=138;y<H;y+=9){R(g,0,y,w,1,'#744226');for(let x=(y%2)*20;x<w;x+=44)R(g,x,y,1,9,'#744226')}R(g,76,144,200,26,'#a03a3a');R(g,80,147,192,20,'#b84a44');for(let x=86;x<268;x+=14)disco(g,x,157,2,'#ffd98a');
/* puerta */R(g,20,90,28,48,'#4a2616');R(g,23,93,22,45,'#8a5632');R(g,26,98,16,14,'#ffe0a0');R(g,40,116,2,2,'#ffd23f');
/* ventana con atardecer */R(g,70,34,64,48,'#4a2616');['#f6c26a','#f6a85a','#ee8a56','#d86a58'].forEach((f,i)=>R(g,73,37+i*11,58,11,f));disco(g,112,58,7,'#fff0b0');R(g,101,37,2,43,'#4a2616');R(g,66,32,10,54,'#e8d0a0');R(g,128,32,10,54,'#e8d0a0');for(let y=34;y<84;y+=4){R(g,68,y,6,1,'#d0b484');R(g,130,y,6,1,'#d0b484')}
/* sofá */R(g,82,106,70,32,'#4a6a4a');R(g,76,112,8,26,'#3c583c');R(g,150,112,8,26,'#3c583c');R(g,86,120,30,9,'#5f8560');R(g,118,120,30,9,'#5f8560');R(g,92,110,12,10,'#e0a03a');
/* mueble, radio con casetes */R(g,166,112,52,26,'#5a2f1a');R(g,164,109,56,4,'#7a4628');R(g,190,114,2,22,'#3e1f10');R(g,186,122,2,2,'#ffd23f');R(g,194,122,2,2,'#ffd23f');R(g,168,91,48,18,'#1c1c22');R(g,169,92,46,16,'#34343e');R(g,184,95,16,8,'#9fd0d8');R(g,186,97,12,4,'#1c1c22');R(g,188,98,2,2,'#fff');R(g,194,98,2,2,'#fff');R(g,184,105,16,2,'#b8b8c4');PA.push([176,100,5],[208,100,5]);R(g,176,87,32,1,'#8a8a94');linea(g,212,90,222,72,'#b8b8c4');['#e8e0d0','#c94f3f','#3f6f9a','#d8a03a'].forEach((f,i)=>R(g,170+i*3,114+i,10,2,f));
/* lámpara, cuadros, planta */R(g,244,78,2,58,'#4a2616');R(g,236,136,18,2,'#4a2616');for(let q=0;q<16;q++)R(g,238-q*.5,62+q,14+q,1,'#ffe0a0');HA.push([245,78,34,'#ffd98a']);[[150,40,26,20,'#7aa0b0'],[184,36,18,24,'#a0b07a'],[208,42,22,18,'#b07a8a']].forEach(([x,y,a,b,f])=>{R(g,x-2,y-2,a+4,b+4,'#4a2616');R(g,x,y,a,b,'#f0e0c0');R(g,x+2,y+b*.5,a-4,b*.5-2,f);disco(g,x+a/2,y+6,3,'#8a5a4a')});R(g,286,120,18,18,'#b0562f');for(let q=0;q<7;q++)linea(g,295,120,283+q*4,92+Math.abs(q-3)*5,q%2?'#3f7a3a':'#549a4c',2);return e};
/* un paisaje se vuelve a dibujar 12 veces por segundo: se mueve sin pesar */
const paisaje=()=>{const k='z'+z,q=calmado?0:Math.floor(T*12);let e=capa[k];if(!e){LUZ=[];FU=[];HA=[];PA=[];BO=null;e=guardaC(k,lienzo(Math.max(V,330),H));e.q=-1}if(e.q!==q){e.q=q;const g=e.getContext('2d');g.clearRect(0,0,e.width,H);PAIS.pinta(g,z,e.width,q*2.5,98,0);poste(g,26,'MAPA','#ffd27a');poste(g,e.width-24,z<B.l.length-1?'SIGUE':'VUELTA','#6fe3a4',1)}return e};
const poste=(g,x,t,f,d)=>{const w=largo(t)+10;R(g,x-1,112,3,27,'#5a3a2a');R(g,x-w/2-1,99,w+2,13,'#150f20');R(g,x-w/2,100,w,11,'#2a2040');letras(g,t,Math.round(x-largo(t)/2),103,f);if(d){R(g,x+w/2+1,103,2,5,f);R(g,x+w/2+3,104,1,3,f);R(g,x+w/2+4,105,1,1,f)}};
const guardaC=(k,e)=>{capa[k]=e;e.luz=LUZ;e.fu=FU;e.ha=HA;e.pa=PA;e.bo=BO;return e};
const fondo=()=>{for(const k in capa)delete capa[k];capa.cielo=cielo();capa.lejos=lejos()};
const esce=()=>B.paseo&&typeof z==='number'?paisaje():capa['z'+z]||guardaC('z'+z,z==='c'?(BO=null,calle()):z==='pf'?casa():cuarto(z));
/* ---------- gente ---------- */
const PI=['#8a5632','#c98a5a','#6b4026','#e0a878','#a06a42','#f0c49a'],PELO=['#1a1030','#2a1626','#7a3a1a','#d8d0e0','#3a2a20','#c9503f'],RO=['#ffd23f','#b99bff','#e0393e','#2fa84f','#4aa8ff','#ff8fd0','#ff9a4a','#d8d0e0'];
const gente=(g,x,y,s,t)=>{const n=num(s),p=PI[n%6],h=s==='punk'?'#5cf06a':PELO[(n>>>3)%6],r=s==='metal'?'#1c1a24':RO[(n>>>6)%8],lar=(n>>>9)%2,go=s==='prog'||s==='electro'?0:(n>>>10)%3,b=Math.sin(t*3+x)>.3?1:0;x-=6;y-=32;R(g,x+2,y+24,3,8,'#2a2440');R(g,x+7,y+24,3,8,'#2a2440');R(g,x+1,y+13+b,10,12-b,r);R(g,x-1,y+14+b,2,8,p);R(g,x+11,y+14+b,2,8,p);R(g,x+2,y+4+b,8,9,p);R(g,x+1,y+2+b,10,4,h);R(g,x+1,y+5+b,2,lar?9:3,h);if(lar)R(g,x+9,y+5+b,2,9,h);R(g,x+4,y+8+b,1,2,'#150b07');R(g,x+7,y+8+b,1,2,'#150b07');R(g,x+5,y+11+b,2,1,'#b5484e');if(go===1){R(g,x-1,y+3+b,14,2,RO[(n>>>12)%8]);R(g,x+2,y-1+b,8,4,RO[(n>>>12)%8])}if(s==='punk')R(g,x+4,y-4+b,4,7,h);if(s==='prog'){R(g,x-1,y+1+b,14,13,'#dfe8f0');R(g,x+2,y+4+b,8,7,'#2a4a6a');R(g,x+3,y+5+b,3,1,'#9fe3ff');R(g,x+1,y+13+b,10,12,'#dfe8f0')}if(s==='electro'){R(g,x,y+2+b,12,11,'#b8c4d0');R(g,x+2,y+5+b,8,3,'#14101c');R(g,x+3+(Math.sin(t*2)>0?3:0),y+6+b,3,1,'#4ff0ff');R(g,x+5,y-2+b,2,4,'#b8c4d0');R(g,x+1,y+13+b,10,12,'#8a96a8')}};
/* ---------- chispas ---------- */
let CH=[];const fiesta=n=>{for(let i=0;i<n&&!calmado;i++)CH.push({x:ex,y:SUELO-20,a:(Math.random()-.5)*2.6,b:-1-Math.random()*2.4,v:50+Math.random()*50,f:['#ffd23f','#e0393e','#2fa84f','#6fe3ff','#ff8fd0'][i%5]})};
/* ---------- jugar ---------- */
const AN=()=>esce().width;
const cerca=()=>{let m=null,d0=20;for(const o of cosas()){const d=Math.abs(o.x-ex);if(d<d0){d0=d;m=o}}return m};
const entra=(a,x)=>{if(tr)return;va=()=>{z=a;ex=x};tr=1;son('puerta');suelta()};
const ultima=()=>di(secreto()?'Aquí termina la ruta, pero en el mapa hay una parada nueva. Súbete a la combi.':'Esta es la última parada. Dicen que hay un lugar secreto para quien complete toda la ruta.');
const cambia=v=>{if(tr||!listo)return;const k=aqui()+v,s=RT[k];if(k<0)return;if(!s)return ultima();if(!pasa(k)){const d=debe(k-1);return di(`El camino sigue hacia <b>${esc(nomP(s))}</b>, pero ${d===1?'aquí falta 1 banda':`aquí faltan ${d} bandas`} por encontrar.`,5000)}viaja(s.id,v,'puerta')};
const historia=()=>{const t=api.historia();abre(`<h3>La radio está encendida</h3><p>Suena Pink Floyd, bajito, en la sala de la casa. Echo se echa en la alfombra a escuchar.</p>${t?`<p style="white-space:pre-wrap;text-align:left;font-size:17px;line-height:1.6">${esc(t.length>900?t.slice(0,t.lastIndexOf(' ',900))+'…':t)}</p>`:''}<div class="row"><a class="btn" href="#floyd">Leer la historia completa</a><button type="button" class="ghost" data-j="no">Quedarme un rato</button></div>`)};
const usa=o=>{if(!o){ladra=26;son('guau');return}dir=Math.abs(o.x-ex)>3?Math.sign(o.x-ex):dir;if(o.t==='k'){ladra=14;son('guau');if(!listo)return di('Las bandas vienen en camino. Dame un segundo.');abreCaja(o)}if(o.t==='n')habla(o.l);if(o.t==='e')cambia(1);if(o.t==='l'){G.l=1;lx=o.x;gana(100);son('fin');fiesta(40);di('<b>¡Es Leia, la prima de Echo!</b> Es una bulldog francés y desde ahora pasea con ustedes. +100 puntos.',7000)}if(o.t==='p')entra(o.a,52);if(o.t==='s'){if(z==='pf')return viaja(RT[aqui()].id);entra('c',PX(z)+75)}if(o.t==='m'){if(listo)mapa()}if(o.t==='r')historia();if(o.t==='f')di('Un sofá de los de antes. Echo da tres vueltas y se acomoda.');
if(o.t==='z')cambia(1)};
const salta=()=>{if(!IN&&ey===0&&!dl.open){vy=-3.5;son('salta')}};
const actua=()=>{if(IN)return otroIn();if(dl.open||tr)return;usa(cerca())};
const KT={ArrowLeft:'iz',ArrowRight:'de',a:'iz',d:'de',A:'iz',D:'de'};
addEventListener('keydown',e=>{if(!viva||dl.open||e.ctrlKey||e.metaKey||e.altKey||/^(INPUT|TEXTAREA|SELECT)$/.test(document.activeElement?.tagName))return;const enBoton=document.activeElement?.closest?.('button,a');if(IN){if(e.key==='Escape')finIn();else if((e.key===' '||e.key==='Enter'||e.key==='ArrowRight')&&!enBoton&&!e.repeat)otroIn();else return;e.preventDefault();return}
if(KT[e.key]){tec[KT[e.key]]=1;des=null;quiere=null;e.preventDefault()}else if(e.key==='ArrowUp'||e.key==='w'||e.key==='W'){e.preventDefault();if(!e.repeat)salta()}else if((e.key===' '||e.key==='Enter')&&!enBoton){e.preventDefault();if(!e.repeat)actua()}else if(e.key==='ArrowDown'&&document.activeElement===cv)e.preventDefault()});
addEventListener('keyup',e=>{if(KT[e.key])tec[KT[e.key]]=0});addEventListener('blur',suelta);
cv.addEventListener('click',e=>{if(IN)return otroIn();if(tr)return;const b=cv.getBoundingClientRect(),x=(e.clientX-b.left)/b.width*V+Math.max(0,cam),y=(e.clientY-b.top)/b.height*H;let o=null,m=24;for(const q of cosas()){const d=Math.abs(q.x-x);if(d<m&&y>60){m=d;o=q}}if(Math.abs(x-ex)<12&&y>120&&!(o&&o===cerca())){actua();return}const fr=!o||'psmzrf'.includes(o.t);des=o?o.x+(fr?0:(ex<o.x?-14:14)):Math.max(14,Math.min(AN()-14,x));quiere=o;if(Math.abs(des-ex)<3&&o){des=null;quiere=null;usa(o)}});
$('#jman').querySelectorAll('button').forEach(b=>{const t=b.dataset.t;b.addEventListener('pointerdown',e=>{e.preventDefault();try{b.setPointerCapture(e.pointerId)}catch{}if(t==='sa')salta();else if(t==='ac')actua();else{tec[t]=1;des=null;quiere=null}});['pointerup','pointercancel','lostpointercapture'].forEach(k=>b.addEventListener(k,()=>{if(t==='iz'||t==='de')tec[t]=0}));b.addEventListener('contextmenu',e=>e.preventDefault());b.addEventListener('click',e=>{if(e.detail===0){if(t==='sa')salta();else if(t==='ac')actua();else des=Math.max(14,Math.min(AN()-14,ex+(t==='iz'?-50:50)))}})});
/* Leia camina detrás de Echo y, si se aburre, se duerme */let lx=0,ly=0,lv=0,ld=1,lw=0,lq=0;const sigueL=()=>{if(!G.l)return;const m=ex-dir*27,d=m-lx;if(Math.abs(d)>70)lx=m;if(Math.abs(d)>(lw?1.5:7)){ld=Math.sign(d);lx+=ld*Math.min(1.45,Math.abs(d)*.1+.35);lw+=.17;lq=0}else{lw=0;ld=Math.sign(ex-lx)||ld;lq++}if(vy<-3.3&&ly===0)lv=-2.3;if(lv||ly<0){lv+=.2;ly+=lv;if(ly>=0){ly=0;lv=0}}};
let and=0,anda=0,enB=0;
const avanza=()=>{T+=1/60;if(!tr)sigueL();if(ladra)ladra--;if(tr){tr+=1;if(tr===16&&va){const f=va;va=null;f();if(ex<AN()/2)dir=1;CH=[];lx=ex-dir*24;lq=0;cam=ex-V/2;hud()}if(tr>32){tr=0;enB=0;if(cu!==null){const k=cu;cu=null;cuento(k)}}return}
let v=(tec.de?1:0)-(tec.iz?1:0);if(des!==null){const d=des-ex;if(Math.abs(d)<1.6){ex=des;des=null;const q=quiere;quiere=null;if(q){usa(q);return}}else v=Math.sign(d)}if(dl.open)v=0;
if(v){dir=v;ex=Math.max(14,Math.min(AN()-14,ex+v*1.5));and+=.17;const bo=(B.paseo||z==='c')&&z!=='pf'&&(ex>=AN()-14?1:ex<=14?-1:0);if(bo&&bo===v){if(!enB){enB=1;cambia(v);if(tr)return}}else if(!bo)enB=0}anda=v;
if(vy||ey<0){vy+=.2;ey+=vy;if(ey>=0){ey=0;vy=0}}
if(z!=='pf'&&M.a)HU().forEach(([q,x,y],i)=>{const k=B.id+i;if(q===z&&!G.h[k]&&Math.abs(x-ex)<13&&Math.abs(y+6-(SUELO-26+ey))<15){G.h[k]=1;gana(25);son('hueso');fiesta(14);const n=Object.keys(G.h).length,t=BS.length*3;di(n===t?'<b>¡Todos los huesos!</b> Echo no puede estar más contento.':`¡Un hueso! +25 puntos. Echo lleva ${n} de ${t}.`)}});
CH=CH.filter(q=>{q.x+=q.a;q.y+=q.b;q.b+=.07;return--q.v>0});
cam+=(Math.max(0,Math.min(Math.max(0,AN()-V),ex-V/2+dir*18))-cam)*.09};
const dibuja=()=>{const t=calmado?0:T,E=esce(),C=Math.round(Math.max(0,Math.min(Math.max(0,E.width-V),cam))),fu=z==='c',lleno=listo&&z!=='pf'&&total()&&mias()>=total();
if(fu){c.drawImage(capa.cielo,0,0);if(!B.sol&&B.id!=='pop'){const r=azar(3),n=B.id==='prog'?110:B.cl==='llovizna'?14:46;for(let i=0;i<n;i++){const x=r()*V|0,y=r()*66|0,q=r();if(Math.sin(t*2+q*20)>-.55)R(c,x,y,1,1,q<.3?'#ffe9b0':'#ffffff')}}
const lx=Math.round(V*.76-C*.03);if(B.sol){for(let j=0;j<46;j++){const a=Math.round(Math.sqrt(Math.max(0,23*23-(j-23)**2)));if(j<24||(j-24)%6<6-(j-20)/6)R(c,lx-a,44+j,a*2,1,mez('#ffe98a','#ff6a5a',j/46))}}else if(B.id==='pop'){disco(c,lx,34,14,'#fff6d0');for(let i=0;i<4;i++){const x=((i*130+t*3-C*.06)%(V+80)+V+80)%(V+80)-40,y=18+i%3*13;[[0,0,8],[9,2,6],[-9,2,6],[4,-4,6]].forEach(([a,b,q])=>disco(c,x+a|0,y+b,q,'#ffffff'))}}else if(B.id!=='prog'){const lu=B.id==='metal'?'#c8d0d8':B.id==='electro'?'#ffb0f0':'#fff2d0';disco(c,lx,30,11,lu);disco(c,lx-4,27,2,mez(lu,'#000000',.1));disco(c,lx+4,33,3,mez(lu,'#000000',.1))}
c.drawImage(capa.lejos,-Math.round(C*.18),48);
if(B.lo==='mar'){R(c,0,108,V,30,'#2b2a6b');for(let i=0;i<9;i++)R(c,0,109+i*3,V,1,i<2?'#8a4a86':'#37388a');for(let i=0;i<40;i++){const y=110+(i*7)%26,x=((i*53+Math.round(t*(4+i%3)*2)-Math.round(C*.3))%(V+20)+V+20)%(V+20)-10;R(c,x,y,5+i%5,1,'#4f55b0')}for(let i=0;i<9;i++){const a=2+i*.9+Math.sin(t*3+i)*2;R(c,lx-a,110+i*3,a*2,1,i%2?'#ffe2a8':'#e9a886')}}
if(B.cl==='tormenta'&&!calmado){const q=t%11;if(q<.1||q>.2&&q<.26){c.globalAlpha=.13;R(c,0,0,V,138,'#cfd8ff');c.globalAlpha=1;let x=(Math.floor(t/11)*97)%V,y=0;while(y<64){const a=x+(num(y+'x'+Math.floor(t/11))%15)-7;linea(c,x,y,a,y+8,'#eef2ff');x=a;y+=8}}}
if(B.cl==='fugaz'){const q=(t%6)/1.1;if(q<1)for(let i=0;i<14;i++){c.globalAlpha=1-i/14;R(c,V*.2+q*V*.5-i*2,10+q*34-i*.7,2,1,'#fff')}c.globalAlpha=1}
if(B.cl==='laser'){for(let i=0;i<4;i++){const a=-1.57+Math.sin(t*.7+i*1.7)*.8,x=V*(.15+i*.24)-C*.1%40;c.globalAlpha=.3;linea(c,x,110,x+Math.cos(a)*130,110+Math.sin(a)*130,B.luz[i%3],2);c.globalAlpha=1}}
if(B.cl==='globos')for(let i=0;i<5;i++){const y=130-((t*7+i*37)%170),x=(i*83+Math.sin(t+i)*6-C*.2)%(V+40);if(y<110){disco(c,(x+V+40)%(V+40)|0,y|0,4,['#ff6b9a','#ffe14d','#4ac0e0','#b08aff','#6fd08a'][i]);R(c,(x+V+40)%(V+40),y+5,1,7,'#ffffff')}}}
c.drawImage(E,-C,0);
E.ha.forEach(([x,y,q,f],i)=>{x-=C;if(x<-40||x>V+40)return;c.globalAlpha=.1+.03*Math.sin(t*2+i);disco(c,x,y,q,f);c.globalAlpha=1});
E.fu.forEach(([x,y],k)=>{for(let i=0;i<5;i++){const a=5+Math.sin(t*9+i*2+k)*3;R(c,x-3+i*1.4-C,y-a,2,a,i%2?'#ffd23f':'#ff7a3a')}c.globalAlpha=.13+.03*Math.sin(t*9+k);disco(c,x-C,y-4,16,'#ffb454');c.globalAlpha=1});
E.luz.forEach(([x,y,k],i)=>{x-=C;if(x<-3||x>V+3)return;const on=lleno?Math.sin(t*6+i)>0:Math.sin(t*1.6+i*1.7)>-.8,f=B.luz[k];R(c,x-1,y,2,3,on?f:'#3a3040');if(on){c.globalAlpha=.18;R(c,x-3,y-2,6,7,f);c.globalAlpha=1}});
const late=Math.sin(t*7.3)>.55?1:0;E.pa.forEach(([x,y,a])=>{x-=C;if(x<-20||x>V+20)return;disco(c,x,y,a,'#0d0a14');disco(c,x,y,a-2+late,'#4a3f5e');disco(c,x,y,Math.max(1,a>>2),'#9a8ab0')});
if(E.bo){const[x,y]=[E.bo[0]-C,E.bo[1]];disco(c,x,y,9,'#aab4c8');for(let i=0;i<34;i++){const a=(i*7)%18-9,b=(i*5)%18-9;if(a*a+b*b<70)R(c,x+a,y+b,2,2,Math.sin(t*4+i)>.2?'#ffffff':B.luz[i%3])}for(let i=0;i<14;i++){const a=i*.45+t*.5;c.globalAlpha=.3;R(c,x+Math.cos(a)*(40+i*8),60+((i*37)%70),4,3,B.luz[i%3]);c.globalAlpha=1}}
if(typeof z==='number'&&!B.paseo||z==='pf')for(let i=0;i<3;i++){const q=(t*(z==='pf'?.25:.5)+i/3)%1,x0=z==='pf'?190:B.l[z].k==='bar'?210:224;c.globalAlpha=1-q;const X=x0+i*9-C+Math.sin(q*9)*3,Y=(z==='pf'?86:98)-q*46,f=z==='pf'?'#fff0c0':B.luz[i];R(c,X,Y,1,7,f);R(c,X-2,Y+6,3,2,f);c.globalAlpha=1}
if(z!=='pf')HU().forEach(([q,x,y],i)=>{if(q!==z||G.h[B.id+i])return;const Y=y+Math.round(Math.sin(t*3+i)*2);R(c,x-5-C,Y,11,5,'#14101c');R(c,x-4-C,Y+1,9,3,'#fff6e0');[[-6,-1],[-6,3],[4,-1],[4,3]].forEach(([a,b])=>R(c,x+a-C,Y+b,3,3,'#fff6e0'))});
const ce=!dl.open&&!tr?cerca():null;
cosas().forEach(o=>{const x=o.x-C;if(x<-50||x>V+50)return;if(o.t==='n')gente(c,x,o.al===2?143:o.al?127:139,o.s,t);if(o.t==='l')c.drawImage(leia(Math.sin(t*6)>0?'q':'q1'),Math.round(x-18),SUELO-31);
if(o.t==='k'){const q=quedan(o.n).length,y=150;R(c,x-13,y-15,26,16,'#3a1a16');R(c,x-12,y-14,24,14,'#b5833a');R(c,x-12,y-10,24,1,'#8a5f28');R(c,x-12,y-5,24,1,'#8a5f28');R(c,x-5,y-10,10,5,'#5a341e');for(let i=0;i<Math.min(q,5);i++){R(c,x-10+i*4,y-20+(i%2),4,7,['#e0393e','#ffd23f','#2fa84f','#6fe3ff','#ff8fd0'][(i+o.n)%5]);R(c,x-10+i*4,y-20+(i%2),1,7,'#14101c')}
if(q){const k=Math.sin(t*4+o.n);c.globalAlpha=.17+.08*k;disco(c,x,y-14,18,'#ffe14d');c.globalAlpha=1;const s=(a,b)=>{R(c,x+a,y+b-1,1,3,'#fff6c0');R(c,x+a-1,y+b,3,1,'#fff6c0')};if(k>0)s(-14,-24);else s(14,-20);if(k>.5)s(6,-30)}}
if(o===ce){const Y=({p:86,s:78,z:70,m:z==='c'?66:88,e:88,l:112,r:74,f:92,n:o.al===1?80:o.al?96:92,k:118}[o.t])+Math.round(Math.sin(t*5)*1.5);R(c,x-6,Y-1,13,4,'#14101c');R(c,x-4,Y+3,9,3,'#14101c');R(c,x-5,Y,11,3,'#fff');R(c,x-3,Y+3,7,2,'#fff');R(c,x-1,Y+5,3,2,'#fff')}});
if(G.l){const X=Math.round(lx-C),du=lq>260&&!calmado,e=leia(ly<0?'s':lw?'a'+(Math.floor(lw)%4):du?'z':Math.sin(t*5)>0?'q':'q1');c.globalAlpha=.3;R(c,X-11,SUELO-1,22,2,'#0a0614');c.globalAlpha=1;c.save();c.translate(X,SUELO-31+Math.round(ly));if(ld<0)c.scale(-1,1);c.drawImage(e,-18,0);c.restore();if(du)for(let i=0;i<3;i++){const k=(t*.35+i/3)%1;c.globalAlpha=1-k;letras(c,'Z',Math.round(X+10+k*10+Math.sin(k*8)*2),Math.round(SUELO-26-k*24),'#fff',1);c.globalAlpha=1}if(ladra>4&&ladra<20){const Y=SUELO-46;R(c,X-14,Y,24,11,'#ffd6e6');letras(c,'BUF!',X-10,Y+3,'#1a1030')}}
const q=ropa(),f=ey<0?'s':anda?'a'+(Math.floor(and)%4):Math.sin(t*6)>0?'q0':'q1',e=echo(f,{...q,b:ladra>4?1:0}),x=Math.round(ex-C),y=SUELO-33+Math.round(ey);c.globalAlpha=.35;R(c,x-12,SUELO-1,24,2,'#0a0614');R(c,x-9,SUELO+1,18,1,'#0a0614');c.globalAlpha=1;c.save();c.translate(x,y);if(dir<0)c.scale(-1,1);c.drawImage(e,-18,0);c.restore();
if(ladra>4){const X=x+(dir>0?18:-46),Y=y-12;R(c,X,Y,30,11,'#fff');R(c,X+(dir>0?2:24),Y+11,3,2,'#fff');letras(c,'GUAU!',X+5,Y+3,'#1a1030')}
if(fu&&(B.cl==='tormenta'||B.cl==='llovizna')){const n=B.cl==='tormenta'?70:28;c.globalAlpha=.35;for(let i=0;i<n;i++){const v=150+i%5*22,y=(t*v+i*41)%H,x=((i*67-t*26-C)%V+V)%V;R(c,x,y,1,B.cl==='tormenta'?6:3,'#b8c8e0')}c.globalAlpha=1}
if(fu&&B.lo==='bosque'){c.globalAlpha=.1;for(let i=0;i<4;i++)R(c,0,96+i*9+Math.sin(t*.4+i)*4,V,6,'#ffffff');c.globalAlpha=1}
CH.forEach(q=>R(c,q.x-C,q.y,2,2,q.f));
if(fu&&lleno&&!calmado&&Math.random()<.04&&CH.length<120){const X=C+Math.random()*V,Y=20+Math.random()*40;for(let i=0;i<18;i++)CH.push({x:X,y:Y,a:Math.cos(i*.35)*1.3,b:Math.sin(i*.35)*1.3-.4,v:36,f:['#ffd23f','#ff5a5f','#5cf08a','#6fe3ff'][i%4]})}
if(tr){const a=tr<16?tr/16:(32-tr)/16,w=Math.ceil(V/2*a);R(c,0,0,w,H,'#0a0614');R(c,V-w,0,w,H,'#0a0614')}};
/* ---------- introducción: la historia en cinco cuadritos ---------- */
const INTRO=(()=>{const S=236,A=320;let W=320,O=0,Y0=98;
const casaE=(t,lleno)=>{const n=!lleno;R(c,0,0,W,S,n?'#3a3560':'#c9855a');for(let x=0;x<W;x+=12)R(c,x,0,6,S,n?'#353058':'#c07c52');R(c,0,S-10,W,10,n?'#2a2444':'#7a4628');R(c,0,S,W,A-S,n?'#4a3550':'#9a5f3a');for(let y=S;y<A;y+=10){R(c,0,y,W,1,n?'#3c2a44':'#834e2e');for(let x=(y/10%2)*22;x<W;x+=44)R(c,x,y,1,10,n?'#3c2a44':'#834e2e')}
 if(O>40){/* planta y guitarra a los lados */const x=W-O+22;R(c,x,S-16,16,18,n?'#4a3350':'#b5583a');[[8,-34,9],[1,-26,7],[15,-25,7]].forEach(([a,b,q])=>disco(c,x+a,S+b,q,n?'#2a3a4a':'#4f9a4c'));const g=O-26;disco(c,g,S-10,9,n?'#5a3a4a':'#c07a3a');disco(c,g,S-22,7,n?'#5a3a4a':'#c07a3a');disco(c,g,S-15,3,n?'#1a1226':'#3a2014');R(c,g-1,S-58,3,38,n?'#3a2a3a':'#6a4020');R(c,g-3,S-64,7,7,n?'#33243a':'#54301a')}c.save();c.translate(O,0);for(let q=0;q<20;q++){const a=Math.round(Math.sqrt(1-Math.pow((q-10)/10,2))*72);R(c,90-a,S+14+q*2,a*2,2,q%4<2?(n?'#6a3a5a':'#c0463e'):(n?'#5c3250':'#d8604a'))}
 // ventana con volcán
 R(c,106,104,58,50,n?'#201a36':'#5a2f1a');const V=n?['#0e1236','#1a1c4c','#2c2a62']:['#ffd28a','#ffb070','#f08a5a'];V.forEach((f,i)=>R(c,109,107+i*15,52,15,f));if(n){disco(c,148,116,5,'#fff2d0');[[116,112],[128,118],[138,110],[121,126]].forEach(([x,y])=>R(c,x,y,1,1,'#fff'))}else disco(c,124,126,7,'#fff6c8');for(let q=0;q<26;q++)R(c,140-q*.9,126+q,q*1.8,1,n?'#151434':'#8a4a4a');R(c,134,107,2,44,n?'#201a36':'#5a2f1a');R(c,104,153,62,4,n?'#2a2246':'#7a4628');
 // estante
 [[116],[150],[184]].forEach(([y])=>{R(c,10,y,78,4,n?'#4a3550':'#8a5230');R(c,12,y+4,2,6,n?'#33253c':'#5a3420');R(c,84,y+4,2,6,n?'#33253c':'#5a3420')});
 // mueble y tornamesa
 R(c,104,S-40,62,38,n?'#4a3350':'#7a4426');R(c,102,S-44,66,5,n?'#5c4062':'#a0623a');R(c,134,S-38,2,34,n?'#33253c':'#54301a');R(c,130,S-22,2,3,'#ffd23f');R(c,138,S-22,2,3,'#ffd23f');R(c,112,S-54,46,10,'#2a2230');R(c,112,S-54,46,2,'#4a4050');
 const w=17;for(let j=-4;j<=4;j++){const a=Math.round(w*Math.sqrt(1-j*j/18));R(c,130-a,S-57+j,a*2,1,n?'#3a3244':(j%2?'#14141c':'#24242e'))}if(!n){disco(c,130,S-57,3,'#ffb454');const a=t*.2;R(c,130+Math.cos(a)*10,S-57+Math.sin(a)*3,3,1,'#6a6a7a')}linea(c,154,S-64,n?152:138,n?S-50:S-58,'#d8d0e0',1);disco(c,154,S-64,2,'#b0a8ba');
 // parlantes
 [[92,0]].forEach(([x])=>0);R(c,2,S-44,20,44,'#1a1622');R(c,3,S-43,18,42,'#2c2638');const k=lleno&&Math.sin(t*.5)>0?1:0;disco(c,12,S-32,4+k,'#4a4060');disco(c,12,S-14,6+k,'#4a4060');disco(c,12,S-14,2,n?'#3a3244':'#ffb454');
 // lámpara
 R(c,172,S-70,2,70,n?'#201a36':'#5a2f1a');for(let q=0;q<14;q++)R(c,166-q*.4,S-84+q,14+q*.8,1,n?'#8a7a8a':'#ffe6a8');if(!n){c.globalAlpha=.16;disco(c,173,S-74,30,'#ffe6a8');c.globalAlpha=1}c.restore()};
const CR=[[-85.72,11.07],[-85.56,11.21],[-84.9,10.94],[-84.68,11.08],[-84.35,10.99],[-84.19,10.79],[-83.9,10.73],[-83.66,10.94],[-83.4,10.39],[-83.02,9.99],[-82.55,9.57],[-82.93,9.47],[-82.93,9.07],[-82.72,8.93],[-82.87,8.81],[-82.83,8.63],[-82.91,8.42],[-82.9,8.03],[-83.15,8.6],[-83.47,8.7],[-83.29,8.38],[-83.6,8.45],[-83.73,8.61],[-83.6,8.83],[-83.64,9.05],[-83.91,9.29],[-84.3,9.49],[-84.65,9.62],[-84.71,9.91],[-84.98,10.09],[-84.91,9.81],[-85.11,9.56],[-85.34,9.83],[-85.66,9.93],[-85.8,10.13],[-85.79,10.44],[-85.66,10.75],[-85.94,10.9]];
const PL=['#c9503f','#6a8a4a','#e07a3a','#3f8a6a','#e0933a','#2f86b0','#2fa84f','#7a4ad0','#5a5f7a','#d84f88','#c08a2a'],es=i=>[18+(i%4)*17,[116,150,184][i/4|0]];
const ent=v=>{v=Math.max(0,Math.min(1,v));return v*v*(3-2*v)};
const funda=(x,y,f,a)=>{x|=0;y|=0;if(a)disco(c,x+9,y+6,5,'#101018');R(c,x-1,y-1,14,15,'#14101c');R(c,x,y,12,13,f);R(c,x+2,y+3,8,1,'#fff2d8');disco(c,x+6,y+8,2,'#fff2d8')};
const eco=(x,f,s,b,iz)=>{const e=echo(f,{b});c.globalAlpha=.25;R(c,x-13,S+s+1,27,3,'#000');c.globalAlpha=1;c.save();c.translate(x|0,S+s-33);if(iz)c.scale(-1,1);c.drawImage(e,-20,0);c.restore()};
const en=g=>{c.save();c.translate(O,0);g();c.restore()};
const pm=(x,y)=>[W/2+(x+84.25)*33,110+(11.25-y)*34];
const PT=[[-84.08,9.93],[-83.9,9.8],[-84.7,10.46],[-84.85,10.22],[-85.72,10.35],[-84.16,9.42],[-82.85,9.66],[-84.35,9.86]];
return[
{d:300,x:'En la casa de Echo siempre sonaba la música.',m:'casa',p(t){casaE(t,1);en(()=>{for(let i=0;i<11;i++){const[x,y]=es(i);funda(x,y-14,PL[i])}eco(66,(t/9|0)%2?'q1':'q0',16,0);});PAIS.usa(c);PAIS.notas(124+O,S-66,t*.6,4,20);PAIS.notas(8+O,S-46,t*.6+20,2,10)}},
{d:330,x:'Pero una noche, los vinilos se fueron de paseo.',p(t){casaE(0,0);en(()=>{for(let i=0;i<11;i++){const[x,y]=es(i),u=ent((t-36-i*17)/70);if(u>=1)continue;const X=x+(130-x)*u,Y=y-14+(118-y+14)*u-Math.sin(u*Math.PI)*26;c.save();if(u>.75){c.beginPath();c.rect(0,0,161,A);c.clip()}c.globalAlpha=u>.86?(1-u)/.14:1;funda(X+Math.sin(t*.2+i)*(u>0?2:0),Y,PL[i],u>0);if(u>0&&u<.9)for(let q=1;q<4;q++)R(c,X-q*6,Y+6+Math.sin(t*.3+q)*3,2,2,'#fff6c0');c.restore()}
 const k=(t*.012)%1;eco(66,'q0',16,0);/* dormido */for(let i=0;i<3;i++){const q=(t*.011+i/3)%1;c.globalAlpha=1-q;letras(c,'Z',Math.round(80+q*12),Math.round(S-18-q*24),'#fff');c.globalAlpha=1}})}},
{d:250,x:'Echo despertó y no sonaba nada.',p(t){casaE(0,0);en(()=>{const x=t<70?66:t<120?66-(t-70)*.5:t<190?41+(t-120)*.5:76;eco(x,t<70||t>190?'q0':'a'+((t/6|0)%4),16,t>205&&t<222,t>=70&&t<120);if(t>14&&t<64||t>150&&t<196){const X=x+14|0;R(c,X,S-32,14,13,'#fff');R(c,X-2,S-21,4,3,'#fff');letras(c,'?',X+5,S-28,'#14101c')}if(t>205){R(c,x+16,S-32,30,11,'#fff');letras(c,'GUAU!',x+21|0,S-29,'#1a1030')}})}},
{d:380,fi:1,x:'¡Andaban regados por toda Costa Rica! En los bares, las playas y hasta en los volcanes.',m:'paseo',p(t){R(c,0,0,W,A,'#123a6a');for(let i=0;i<W/3;i++){const x=(i*47+t*.1)%(W+20)-10;R(c,x,98+(i*31)%200,6,1,'#1c4f86')}
 const P=CR.map(a=>pm(a[0],a[1])),tr=(f,dx,dy)=>{c.fillStyle=f;for(let y=100;y<235;y++){const xs=[];P.forEach(([x1,y1],i)=>{const[x2,y2]=P[(i+1)%P.length];if((y1<=y)!==(y2<=y))xs.push(x1+(y-y1)/(y2-y1)*(x2-x1))});xs.sort((a,b)=>a-b);for(let i=0;i+1<xs.length;i+=2)c.fillRect(Math.round(xs[i])+dx,y+dy,Math.max(1,Math.round(xs[i+1]-xs[i])),1)}};
 [[-2,0],[2,0],[0,-2],[0,2]].forEach(([a,b])=>tr('#7ad0d8',a,b));tr('#2a6a3a',2,3);tr('#5fb054',0,0);for(let i=0;i<11;i++){const u=i/10,[x,y]=pm(-85.1+u*2.1,10.75-u*1.6);for(let q=0;q<6;q++)R(c,x-q*.8,y-4+q,q*1.6+1,1,q<2?'#e8f0d8':'#3a8044')}
 const[x0,y0]=pm(-84.08,9.93);PT.forEach((p,i)=>{const[x,y]=pm(p[0],p[1]),u=ent((t-20-i*20)/46);if(u<=0)return;const X=x0+(x-x0)*u,Y=y0+(y-y0)*u-Math.sin(u*Math.PI)*34;if(u<1){for(let q=1;q<5;q++){const w=Math.max(0,u-q*.05);R(c,x0+(x-x0)*w,y0+(y-y0)*w-Math.sin(w*Math.PI)*34+4,2,2,'#fff6c0')}funda(X-6,Y-6,PL[i],1)}else{const b=Math.abs(Math.sin(t*.06+i))*2|0;R(c,x,y-9-b,1,9+b,'#14101c');disco(c,x|0,(y-12-b)|0,5,'#14101c');disco(c,x|0,(y-12-b)|0,4,PL[i]);disco(c,x|0,(y-12-b)|0,1,'#fff')}})}},
{d:340,x:'Así que agarró la combi y salió a buscarlos. ¿Le ayudas?',m:'paseo',p(t){c.restore();c.save();PAIS.pinta(c,2,W,t*.5,Y0,0);c.translate(0,98-Y0);const u=Math.min(1,t/250),x=Math.round(-90+(W+110)*(u<.5?u*.9:.45+(u-.5)*1.1)),y=152+((t/5|0)%2);if(t>20)PAIS.usa(c);const vx=x+118;if(vx<W+30){disco(c,vx+4,112+Math.sin(t*.1)*6|0,7,'#101018');R(c,vx-9,104+Math.sin(t*.1)*6,15,16,'#14101c');R(c,vx-8,105+Math.sin(t*.1)*6,13,14,'#e0393e');R(c,vx-6,109+Math.sin(t*.1)*6,9,1,'#fff2d8')}
 for(let i=0;i<4;i++){const k=(t*.02+i/4)%1;c.globalAlpha=(1-k)*.6;disco(c,x-4-k*22|0,y-6-k*8|0,2+k*4|0,'#f0e8dc');c.globalAlpha=1}combi(c,x,y);const e=echo((t/8|0)%2?'q1':'q0',{b:t>150&&t<172});c.save();c.beginPath();c.rect(x+56,y-60,30,37);c.clip();c.drawImage(e,x+40,y-46);c.restore();if(t>150&&t<172){R(c,x+82,y-58,30,11,'#fff');letras(c,'GUAU!',x+87,y-55,'#1a1030')}}}
].map(e=>({...e,pinta:t=>{W=V;O=(V-180)/2|0;Y0=V<260&&!e.fi?120:98;c.save();c.translate(0,-Y0);e.p(t);c.restore()}}))})();
let IN=null;
const intro=fin=>{suelta();des=null;quiere=null;$('#jdice').hidden=true;IN={k:0,t:0,fin};const e=$('#jin');e.hidden=false;$('#jmarco').classList.add('cine');diIn();cv.focus({preventScroll:true})};
const diIn=()=>{$('#jin p').textContent=INTRO[IN.k].x;$('#jin i').innerHTML=INTRO.map((_,i)=>`<b${i<=IN.k?' class="si"':''}></b>`).join('');paso=0;if(IN.k===2)son('casi');if(IN.k===4)son('combi')};
const otroIn=()=>{if(!IN)return;if(++IN.k<INTRO.length){IN.t=0;diIn()}else finIn()};
const finIn=()=>{if(!IN)return;const f=IN.fin;IN=null;$('#jin').hidden=true;$('#jmarco').classList.remove('cine');f?.()};
const cuadroIn=()=>{const e=INTRO[IN.k],t=calmado?e.d*.62:IN.t;e.pinta(t);const a=calmado?0:Math.max(0,1-IN.t/18,(IN.t-e.d+18)/18);if(a>0){c.globalAlpha=Math.min(1,a);R(c,0,0,V,H,'#07061a');c.globalAlpha=1}};
/* ---------- cómo se juega ---------- */
const ico=g=>{const e=lienzo(40,36),x=e.getContext('2d');g(x);return`<img src="${e.toDataURL()}" alt="" width="60" height="54">`};
const ayuda=ini=>{const to=matchMedia('(pointer:coarse)').matches,L=[
[g=>g.drawImage(echo('a1',{}),0,0),'Camina con Echo',to?'Usa los botones ◀ ▶, o toca el lugar adonde quieres que vaya.':'Usa las flechas ← →, o haz clic en el lugar adonde quieres que vaya.'],
[g=>{disco(g,20,20,16,'#ffe14d55');[['#e0393e',10],['#ffd23f',16],['#2fa84f',22],['#6fe3ff',28]].forEach(([f,x])=>R(g,x-1,8,5,12,f));R(g,6,15,28,17,'#3a1a16');R(g,7,16,26,15,'#b5833a');R(g,7,21,26,1,'#8a5f28');R(g,15,21,10,6,'#5a341e')},'Olfatea las cajas que brillan',to?'Acércate y toca <b>Olfatear</b>. También sirve para hablar y entrar por las puertas.':'Acércate y presiona la <b>barra espaciadora</b>. También sirve para hablar y entrar por las puertas.'],
[g=>{disco(g,20,18,15,'#0d0d14');disco(g,20,18,11,'#2a2a36');disco(g,20,18,9,'#0d0d14');disco(g,20,18,5,'#ffb454');disco(g,20,18,1,'#0d0d14')},'Responde y gana la banda','Son preguntas fáciles. Si fallas no pierdes nada: pruebas con otra, o le pides ayuda a Echo.'],
[g=>{R(g,19,12,2,20,'#d8d0e0');disco(g,20,11,9,'#14101c');disco(g,20,11,8,'#e0393e');disco(g,20,11,3,'#fff');R(g,10,32,20,2,'#5fb054')},'Abre la siguiente parada','Son 18: barrios del rock y paseos por el país. En el <b>Mapa</b> ves cuántas bandas te faltan.'],
[g=>{R(g,7,14,26,9,'#14101c');R(g,8,16,24,5,'#fff6e0');[[5,11],[5,20],[29,11],[29,20]].forEach(([x,y])=>{R(g,x,y,7,7,'#14101c');R(g,x+1,y+1,5,5,'#fff6e0')})},'Junta puntos',`Acertar a la primera vale 100 y cada hueso, 25. ${to?'Salta con ▲':'Salta con la flecha ↑'} para alcanzarlos y entra a los 3 mejores.`]];
abre(`<h3>¿Cómo se juega?</h3><ol class="jay">${L.map(([i,a,b])=>`<li>${ico(i)}<div><b>${a}</b><span>${b}</span></div></li>`).join('')}</ol><p style="font-size:15px;opacity:.85">Tu avance se guarda solo en este navegador.</p><div class="row"><button type="button" data-j="${ini?'listo':'no'}" autofocus>${ini?'¡A jugar!':'Volver al juego'}</button>${ini?'':'<button type="button" class="ghost" data-j="peli">Ver la historia</button>'}</div>`)};
/* ---------- tamaño y ciclo ---------- */
const mide=()=>{const w=$('#jmarco')?.clientWidth;if(!w)return;const d=devicePixelRatio||1,alto=Math.max(300,Math.min(innerHeight-(matchMedia('(pointer:coarse)').matches?270:220),w*.62>300?w*.62:380)),e=Math.max(1,Math.floor(alto*d/H))/d,v=Math.ceil(w/e);cv.style.height=H*e+'px';cv.style.width=v*e+'px';if(v!==V||!capa.cielo){V=v;cv.width=V;cv.height=H;fondo();cam=ex-V/2}};
new ResizeObserver(mide).observe($('#jmarco'));addEventListener('resize',mide);
let ult=0,ac=0;const ciclo=n=>{if(!viva)return;requestAnimationFrame(ciclo);if(document.hidden||!capa.cielo){ult=n;return}ac+=Math.min(100,n-ult);ult=n;let k=0;while(ac>=1000/60-.5&&k<6){if(IN){if(++IN.t>=INTRO[IN.k].d)otroIn()}else avanza();ac-=1000/60;k++}if(k){if(ac<0)ac=0;if(IN)cuadroIn();else dibuja();musica()}};
$('#jtop').addEventListener('click',e=>{if(IN&&!e.target.closest('#json,#jlob')){e.stopPropagation();e.preventDefault()}},true);$('#jlob').onclick=lobby;$('#jsal').onclick=()=>finIn();$('#jayu').onclick=()=>{if(!tr)ayuda()};
const ver=v=>{if(v===viva)return;viva=v;suelta();if(v){mide();ult=performance.now();requestAnimationFrame(ciclo);if(AC)AC.resume();sigue3(1);setTimeout(()=>{if(!viva||dl.open)return;if(!M.a)quien();else if(aqui()===0&&!G.c.v0&&!IN)intro(()=>ayuda(1));else cv.focus({preventScroll:true})},700)}else{if(dl.open)dl.close();if(IN){IN.fin=()=>{};finIn()}sube(1);sigue3(0);AC?.suspend()}};
document.addEventListener('pointerdown',()=>{if(M.s&&!AC&&viva)audio()});addEventListener('pagehide',()=>sube(1));
reparte();ubica();
let firma='';return{ver,datos:()=>{const f=api.firma();if(f!==firma){firma=f;reparte()}},_:{okp:()=>P.p.ok,echo,leia,viaja,mapa,PAIS,usa,estado:()=>({b:B.id,z,ex,ey,cam,V,mias:mias(),L:total(),p:G.p,T:BS.map(b=>total(b))}),pon:(a,x,b)=>{if(b){B=BS.find(q=>q.id===b);fondo();hud()}z=a;ex=x;cam=x-V/2;tr=0},BS,D:()=>D,G:()=>G,M:()=>M,cosas,secreto,tope,pasa,debe,RT,cambia,cerrar:()=>dl.close(),juega,ayuda,intro,IN:()=>IN,finIn,da:n=>{D[B.id].L.slice(0,n).forEach(b=>G.d[b.k]=1);salva();hud()}}}};
