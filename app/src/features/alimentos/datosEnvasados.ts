import type { SeccionDatos } from './formato';

/** Despensa, congelados, bebidas y demás. Mismo formato que datosFrescos.ts. */
export const ENVASADOS: SeccionDatos[] = [
  {
    id: 'despensa',
    nombre: 'Arroz y cereales',
    categoria: 'despensa',
    dias: 365,
    conservacion: 'despensa',
    datos: `
Arroz=540 (arroz blanco); Arroz redondo=540; Arroz largo=540; Arroz bomba=540; Arroz basmati=540 (basmati); Arroz jazmín=540 (arroz thai); Arroz integral=270; Arroz vaporizado=540; Arroz para sushi=540; Arroz salvaje=365; Arroz arborio=540 (arroz para risotto); Arroz precocinado=180 (vasito de arroz, arroz en vaso, arroz microondas); Arroz cocido=4n (arroz sobrante); Cuscús=365 (cuscus); Bulgur=365; Quinoa=540 (quinua); Mijo=365; Trigo sarraceno=365 (alforfon); Polenta=365 (semola de maiz); Sémola de trigo=365 (semola); Tapioca=540; Amaranto=365; Cebada perlada=365 (cebada); Trigo tierno=365
Arroz SOS=540; Arroz extra=540; Arroz de Calasparra=540 (calasparra); Arroz del Delta=540; Arroz negro=540; Arroz rojo=540; Arroz glutinoso=540; Arroz con setas preparado=365; Risotto preparado=365; Cuscús integral=365; Cuscús de verduras preparado=365; Quinoa roja=540; Quinoa negra=540; Quinoa precocida=180
Arroz carnaroli=540; Arroz vialone nano=540; Arroz senia=540; Arroz albufera=540; Arroz para paella=540; Arroz de grano medio=540; Arroz integral largo=270; Arroz basmati integral=270; Arroz redondo integral=270; Arroz salvaje mezcla=365; Arroz con azafrán preparado=365; Arroz inflado=270; Copos de arroz=365; Sémola de arroz=365; Cuscús de perlas=365 (cuscus israeli, ptitim); Freekeh=365; Espelta en grano=365; Kamut=365 (trigo khorasan); Teff=365; Sorgo=365; Avena en grano=365; Centeno en grano=365; Quinoa tricolor=540; Quinoa inflada=270; Maíz para palomitas=540 (palomitas sin hacer)
`,
  },
  {
    id: 'legumbres',
    nombre: 'Legumbres y proteína vegetal',
    categoria: 'despensa',
    dias: 365,
    conservacion: 'despensa',
    datos: `
Lentejas=540 (lenteja); Lentejas pardinas=540 (pardinas); Lentejas rojas=540 (lentejas coral); Lentejas beluga=540; Garbanzos=540 (garbanzo); Alubias blancas=540 (alubias, judias blancas, judion); Alubias rojas=540 (judias rojas, frijoles); Alubias pintas=540; Fabes=540 (fabes asturianas); Judiones=540; Frijoles negros=540 (alubia negra); Soja texturizada=365; Guisantes secos=540; Habas secas=540; Azukis=540; Altramuces=30n (chochos, altramuz); Legumbres cocidas=730 (bote de garbanzos, garbanzos cocidos, lentejas cocidas, alubias cocidas); Garbanzos cocidos=730; Lentejas cocidas=730; Alubias cocidas=730; Hummus=10n (humus); Falafel=7n; Tofu=21n (tofu firme); Tofu sedoso=21n; Tempeh=21n; Seitán=21n (seitan); Heura=10n (proteina vegetal); Hamburguesa vegetal=10n (burger vegana); Salchichas vegetales=14n
Lentejas castellanas=540; Lentejas verdinas=540; Lentejas cocidas en tarro=730; Garbanzos pedrosillanos=540; Garbanzo lechoso=540; Garbanzos de Fuentesaúco=540; Alubia de Tolosa=540; Alubia canela=540; Alubia riñón=540; Verdinas=540; Garrofón=365 (judion de la granja seco); Fréjoles=540; Soja verde=540 (mungo); Soja amarilla=540; Lupino=365; Proteína de guisante=365
Lentejas verdes=540; Lentejas du Puy=540; Lentejas amarillas=540 (dal, lentejas peladas); Garbanzos castellanos=540; Garbanzos negros=540; Judión de La Granja=540; Alubias carillas=540 (carilla, judia de ojo negro); Alubia blanca riñón=540; Alubia roja de Tolosa=540; Guisantes partidos=540; Soja negra=540; Tofu ahumado=21n; Tofu marinado=21n; Tempeh de garbanzo=21n; Soja texturizada fina=365; Lentejas germinadas=4n; Hummus de remolacha=10n; Hummus de pimiento=10n; Alubias con chorizo en tarro=730; Garbanzos con espinacas en tarro=730; Lentejas estofadas en tarro=730
`,
  },
  {
    id: 'harinas',
    nombre: 'Harinas, levaduras y rebozados',
    categoria: 'despensa',
    dias: 365,
    conservacion: 'despensa',
    datos: `
Harina=270 (harina de trigo); Harina de fuerza=270; Harina integral=180; Harina de maíz=270 (maicena, harina fina de maiz); Maicena=540; Harina de garbanzo=270; Harina de arroz=270; Harina de almendra=180; Harina de centeno=180; Harina de espelta=180; Harina para rebozar=270 (harina de freir); Harina sin gluten=270; Pan rallado=180 (panko); Panko=180; Levadura química=540 (levadura, polvo de hornear, royal); Levadura fresca=21n (levadura de panadero); Levadura seca=365; Bicarbonato=730 (bicarbonato sodico); Gelatina en hojas=730 (colas de pescado, gelatina neutra); Agar agar=730; Copos de avena=365 (avena, copos de avena integrales); Salvado de avena=270; Germen de trigo=180
Harina de avena=180; Harina de trigo sarraceno=180; Harina de coco=180; Harina de yuca=270; Harina de maíz precocida=270 (harina pan, para arepas); Masa de maíz=270 (masa harina); Copos de espelta=365; Copos de centeno=365; Salvado de trigo=180
Harina de repostería=270 (harina floja); Harina de centeno integral=180; Harina de espelta integral=180; Harina de castaña=180; Harina de algarroba=270; Harina de lentejas=270; Harina de tapioca=270 (almidon de yuca); Harina de arroz glutinoso=270; Fécula de patata=540 (almidon de patata); Harina para tempura=270 (tempura); Preparado para bizcocho=270; Preparado para tortitas=270; Preparado para pizza=270; Masa madre=7n; Gluten de trigo=365; Levadura nutricional=365; Cremor tártaro=730; Copos de avena finos=365; Avena sin gluten=365; Pan rallado sin gluten=180; Pan rallado con ajo y perejil=180
`,
  },
  {
    id: 'pasta',
    nombre: 'Pasta',
    categoria: 'despensa',
    dias: 540,
    conservacion: 'despensa',
    datos: `
Macarrones=540 (pasta, macarron); Espaguetis=540 (espagueti, spaghetti); Tallarines=540; Fideos=540 (fideo); Fideos finos=540; Fideuá=540 (fideos para fideua); Pajaritas=540 (lazos); Hélices=540 (espirales, fusilli); Plumas=540 (penne); Tiburones=540; Conchas=540; Estrellas=540 (pasta de sopa, letras); Lasaña=540 (placas de lasana); Canelones=540 (placas de canelones); Tagliatelle=540; Fettuccine=540; Linguine=540; Rigatoni=540; Orzo=540 (pasta piñon); Ñoquis=60 (gnocchi, noquis); Pasta integral=365; Pasta sin gluten=365; Pasta de legumbres=365; Pasta fresca=21n (tortellini, raviolis, pasta fresca rellena); Tortellini=21n; Raviolis=21n; Fideos de arroz=540 (noodles de arroz); Noodles=365 (fideos chinos, fideos de huevo, ramen); Fideos instantáneos=270 (ramen instantaneo, yatekomo)
Macarrones integrales=365; Espaguetis integrales=365; Spaghetti al huevo=540; Pasta al huevo=540; Fideos gruesos=540; Fideos cabellín=540 (cabello de angel pasta); Ditalini=540; Farfalle=540; Paccheri=540; Pappardelle=540; Gramigna=540; Macarrones sin gluten=365; Espaguetis sin gluten=365; Pasta de lentejas=365; Pasta de garbanzos=365; Pasta fresca de espinacas=21n; Tortellini de carne=21n; Raviolis de queso=21n; Raviolis de setas=21n; Gnocchi de patata=60; Fideos udon=180 (udon); Fideos soba=365 (soba); Fideos de soja=540; Vermicelli de arroz=540
Bucatini=540; Orecchiette=540; Conchiglioni=540 (conchas grandes); Lumaconi=540 (caracolas); Sedanini=540; Maravilla=540 (pasta maravilla); Galets=540 (pasta de cocido, galets para sopa); Pasta para sopa=540; Fideos de huevo=540; Pasta de espelta=365; Pasta de trigo sarraceno=365; Pasta de arroz=365; Pasta de guisantes=365; Pasta fresca al huevo=21n; Tagliatelle frescos=21n; Lasaña fresca=21n (placas de lasana frescas); Canelones frescos=21n; Cappelletti=21n; Tortelloni=21n; Girasoles rellenos=21n; Raviolis de espinacas y ricotta=21n; Tortellini de queso=21n; Gnocchi rellenos=45n; Ramen fresco=30n (fideos ramen frescos); Fideos yakisoba=180 (yakisoba)
`,
  },
  {
    id: 'conservas',
    nombre: 'Conservas',
    categoria: 'despensa',
    dias: 730,
    conservacion: 'despensa',
    datos: `
Atún en lata=1095 (atun, latas de atun, atun en aceite, atun claro); Atún al natural=1095; Bonito del norte en aceite=1095 (bonito en conserva); Ventresca=1095; Sardinas en lata=1095 (sardinas en aceite); Sardinillas=1095; Caballa en lata=1095; Melva=1095; Anchoas en aceite=270n (anchoas en lata); Mejillones en escabeche=1095 (mejillones en lata); Berberechos en lata=1095; Almejas en lata=1095; Navajas en lata=1095; Zamburiñas en lata=1095; Pulpo en lata=1095; Calamares en su tinta=1095 (calamares en lata); Chipirones en lata=1095; Pez espada en lata=1095; Paté de atún=730; Huevas en lata=1095; Salmón en lata=1095; Bacalao en lata=1095; Cangrejo en lata=1095; Anchoas rellenas=1095
Tomate triturado=730 (tomate en lata, tomate natural triturado); Tomate frito=540 (tomate frito en brick, salsa de tomate); Tomate entero pelado=730 (tomate pelado); Tomate concentrado=730 (concentrado de tomate, pasta de tomate); Tomate en dados=730; Passata=540; Pisto en lata=730 (pisto); Pimientos del piquillo=1095 (piquillos, pimientos asados en lata); Pimientos asados=730; Espárragos blancos en lata=1095 (esparragos, esparragos en conserva); Alcachofas en conserva=1095; Corazones de alcachofa=1095; Champiñones en lata=1095 (champinones laminados en lata); Setas en conserva=1095; Maíz dulce en lata=1095 (maiz dulce, maiz en lata); Guisantes en lata=1095 (guisantes en conserva); Judías verdes en conserva=1095; Menestra en lata=1095 (menestra de verduras); Zanahoria rallada en conserva=730; Remolacha en conserva=730; Palmitos=1095; Brotes de bambú=1095; Castañas de agua=1095; Cebollitas en vinagre=730 (cebollitas); Pepinillos=730 (pepinillos en vinagre); Banderillas=730 (encurtidos, gildas); Aceitunas=730 (aceitunas verdes, aceitunas manzanilla); Aceitunas negras=730 (aceitunas de aragon); Aceitunas rellenas=730 (aceitunas rellenas de anchoa); Aceitunas sin hueso=730; Aceitunas gordal=730; Aceitunas kalamata=730; Alcaparras=730 (alcaparra); Alcaparrones=730; Guindillas en vinagre=730 (piparras); Chucrut=365 (col fermentada); Kimchi=60n; Tomates secos=365 (tomate seco); Pimientos choriceros=365 (carne de pimiento choricero)
Fabada en lata=1095 (fabada, fabada asturiana); Cocido en lata=1095 (cocido madrileno); Lentejas guisadas=1095 (lentejas preparadas); Callos en lata=1095; Albóndigas en lata=1095; Garbanzos con espinacas en conserva=1095; Caldo en brick=365 (caldo de pollo, caldo de verduras, caldo de pescado, caldo de cocido); Caldo de pollo=365; Caldo de verduras=365; Caldo de pescado=365; Caldo de carne=365; Crema de verduras en brick=365 (crema de calabaza, crema de calabacin); Gazpacho=60n (gazpacho envasado); Salmorejo=45n (salmorejo envasado); Sopa de sobre=540 (sopa instantanea, sobre de sopa); Pastillas de caldo=730 (avecrem, cubitos de caldo); Puré de patata en copos=365 (pure de patata instantaneo)
Melocotón en almíbar=1095 (melocoton en almibar); Piña en almíbar=1095 (pina en lata); Macedonia en almíbar=1095 (coctel de frutas); Mandarina en almíbar=1095; Pera en almíbar=1095; Cerezas en almíbar=1095; Compota de manzana=365 (compota); Puré de frutas=270 (potito de fruta, bolsita de fruta); Leche de coco en lata=730 (leche de coco); Crema de coco=730; Castañas en almíbar=730 (marron glace); Frutas confitadas=365 (fruta escarchada); Guindas en almíbar=730
`,
  },
  {
    id: 'salsas',
    nombre: 'Aceites, salsas y especias',
    categoria: 'despensa',
    dias: 365,
    conservacion: 'despensa',
    datos: `
Aceite de oliva virgen extra=540 (aceite, aceite de oliva, aove); Aceite de oliva=540; Aceite de girasol=540 (girasol); Aceite de oliva suave=540; Aceite de coco=730; Aceite de sésamo=365; Aceite de aguacate=365; Aceite de orujo=540; Aceite de maíz=540; Aceite en spray=365; Vinagre=1825 (vinagre de vino); Vinagre de Jerez=1825; Vinagre de Módena=1825 (aceto balsamico, crema de modena); Vinagre de manzana=1825; Vinagre de arroz=1825
Mayonesa=180 (mahonesa); Mayonesa abierta=60n; Ketchup=365 (kétchup); Mostaza=365 (mostaza de dijon, mostaza antigua); Salsa barbacoa=365 (barbacoa); Salsa César=180; Salsa rosa=180 (salsa cocktail); Alioli=180 (allioli, salsa ajoaceite); Salsa brava=365 (salsa picante); Tabasco=1095; Salsa de soja=730 (soja, salsa soja); Salsa teriyaki=365; Salsa de ostras=365; Salsa sriracha=365 (sriracha); Salsa Perrins=1095 (salsa worcestershire); Salsa tártara=180; Salsa de yogur=30n; Salsa agridulce=365; Salsa de queso=180; Salsa carbonara=180 (carbonara); Salsa boloñesa=540 (bolonesa); Salsa pesto=180 (pesto); Pesto fresco=14n; Salsa de setas=365; Salsa de pimienta=365; Salsa de curry=365 (curry en salsa); Salsa para pizza=365; Guacamole=10n; Salsa mexicana=365 (pico de gallo envasado, salsa para nachos); Tahini=365 (tahina, pasta de sesamo); Miso=365n (pasta de miso); Salsa de pescado=730 (nam pla); Mojo picón=365 (mojo rojo, mojo verde); Romesco=365 (salsa romesco); Salsa verde=365; Salsa holandesa=180; Sofrito envasado=365 (sofrito); Picada=365
Sal=1825 (sal fina); Sal gorda=1825 (sal gruesa); Sal en escamas=1825 (sal maldon); Sal yodada=1825; Pimienta negra=1095 (pimienta, pimienta molida); Pimienta blanca=1095; Pimienta en grano=1095; Pimentón dulce=730 (pimenton); Pimentón picante=730; Pimentón de la Vera=730; Comino=730; Orégano=730; Tomillo=730; Romero=730; Laurel=730 (hojas de laurel); Perejil seco=730; Albahaca seca=730; Canela en rama=1095 (canela); Canela molida=730; Nuez moscada=1095; Clavo=1095 (clavo de olor); Curry en polvo=730 (curry); Cúrcuma=730 (curcuma); Jengibre molido=730; Azafrán=1095 (azafran, hebras de azafran); Colorante alimentario=1095 (colorante); Ajo en polvo=730 (ajo granulado); Cebolla en polvo=730; Guindilla seca=730 (cayena); Hierbas provenzales=730; Sazonador para carne=730; Ras el hanout=730; Garam masala=730; Anís estrellado=1095; Vainilla=1095 (vaina de vainilla); Extracto de vainilla=1095 (esencia de vainilla); Sésamo=365 (semillas de sesamo, ajonjoli); Semillas de chía=730 (chia); Semillas de lino=365 (linaza); Semillas de girasol=180 (pipas peladas); Semillas de calabaza=180; Levadura nutricional=365; Caldo en polvo=730; Paella preparado=730 (sazonador paella, paellero)
`,
  },
  {
    id: 'dulces',
    nombre: 'Dulces, galletas y desayuno',
    categoria: 'despensa',
    dias: 270,
    conservacion: 'despensa',
    datos: `
Azúcar=1825 (azucar, azucar blanco); Azúcar moreno=1825 (azucar morena, panela); Azúcar glas=1825 (azucar glace); Panela=730; Edulcorante=730 (sacarina, stevia); Miel=730 (miel de flores, miel de romero); Sirope de agave=730 (agave); Sirope de arce=365 (sirope, maple); Melaza=730; Mermelada=365 (mermelada de fresa, confitura); Mermelada de melocotón=365; Mermelada de naranja amarga=365; Mermelada abierta=30n; Dulce de membrillo=365 (membrillo, carne de membrillo); Dulce de leche=270; Crema de cacao=270 (nocilla, nutella, crema de avellanas); Crema de cacahuete=270 (mantequilla de cacahuete); Crema de almendras=270; Cacao en polvo=540 (cacao soluble, cola cao, colacao, nesquik); Cacao puro=730; Café molido=365 (cafe, cafe molido); Café en grano=365; Café soluble=730 (nescafe, cafe instantaneo); Cápsulas de café=365 (capsulas, nespresso, dolce gusto); Descafeinado=365 (cafe descafeinado); Té=730 (te, te negro, bolsitas de te); Té verde=730; Infusión=730 (infusiones, manzanilla, poleo, tila, rooibos); Manzanilla=730; Poleo menta=730; Chocolate a la taza=540
Cereales=270 (cereales de desayuno, copos de maiz, corn flakes); Cereales de chocolate=270; Muesli=270; Granola=270; Copos de trigo=270; Cereales integrales=270; Tortitas de arroz=270 (tortitas de maiz); Galletas=270 (galleta); Galletas María=270 (galletas maria); Galletas de chocolate=270 (galletas con chocolate, chips ahoy); Galletas digestive=270 (digestive); Galletas integrales=270; Galletas rellenas=270 (oreo, galletas sandwich); Galletas saladas=270 (crackers, tuc); Barquillos=270; Bizcochos de soletilla=270 (soletillas, bizcotelas); Galletas de mantequilla=270; Tostadas de pan=270; Barritas de cereales=270 (barritas energeticas); Barritas proteicas=270; Bollería industrial=60 (bolleria envasada, bollicao, pastelitos); Croissants envasados=45; Palmeritas=180; Mini magdalenas=60
Chocolate=365 (tableta de chocolate, chocolate con leche); Chocolate negro=540 (chocolate puro, chocolate 70); Chocolate blanco=270; Chocolate con almendras=365; Chocolate fondant=540 (chocolate para fundir, cobertura de chocolate); Bombones=180 (bombon); Trufas de chocolate=60; Pepitas de chocolate=365 (chips de chocolate); Huevo de chocolate=180 (huevo kinder); Chocolatinas=270 (chocolatina, barritas de chocolate, kitkat, twix); Turrón=365 (turron); Turrón de Jijona=365 (turron blando); Turrón de Alicante=365 (turron duro); Turrón de chocolate=270; Mazapán=270 (mazapan, figuritas de mazapan); Polvorones=270 (polvoron); Mantecados=270 (mantecado); Alfajores=180; Peladillas=365; Yemas de Santa Teresa=60; Marrón glacé=180; Panellets=14
Caramelos=730 (caramelo); Chicles=730 (chicle); Gominolas=365 (chuches, golosinas, gominola); Regaliz=365 (regaliz rojo); Piruletas=730 (piruleta, chupa chups); Nubes=365 (nube, marshmallow, esponjitas); Pastillas de menta=730 (caramelos de menta); Garrapiñadas=180 (almendras garrapinadas); Algodón de azúcar=365 (algodon de azucar); Merengue=60 (merengues); Natillas en polvo=540 (preparado de natillas); Flan en polvo=540 (preparado de flan); Preparado de bizcocho=365; Preparado de tortitas=365; Fideos de colores=730 (virutas de colores, sprinkles); Fondant=365; Glaseado=365; Sirope de chocolate=365 (topping de chocolate); Caramelo líquido=730 (caramelo liquido); Leche merengada=7n; Helado de vainilla=365c (helado, tarrina de helado); Helado de chocolate=365c; Helado de turrón=365c; Polos=365c (polo, polos de hielo); Cucurucho de helado=365c (cucuruchos, cornetto); Bombón helado=365c (magnum); Sándwich de helado=365c (corte de helado, sandwich helado); Granizado=365c; Sorbete=365c (sorbete de limon); Barritas heladas=365c
`,
  },
  {
    id: 'aperitivos',
    nombre: 'Aperitivos y frutos secos',
    categoria: 'despensa',
    dias: 180,
    conservacion: 'despensa',
    datos: `
Patatas fritas=150 (patatas de bolsa, chips, patatas chips); Patatas fritas onduladas=150; Patatas al punto de sal=150; Patatas sabor jamón=150; Patatas paja=150; Nachos=150 (totopos, doritos); Gusanitos=150 (ganchitos, cheetos); Palomitas=180 (palomitas de maiz, palomitas microondas); Maíz frito=180 (kikos, quicos); Cortezas de cerdo=150 (cortezas); Aros de cebolla snack=150; Snacks variados=150 (aperitivos, risketos, fritos); Tostas=270 (mini tostas, picos de pan); Grissinis=270; Pretzels=180; Crackers de arroz=270
Almendras=365 (almendra, almendras tostadas, almendras crudas); Almendras fritas=180 (almendras saladas); Almendra marcona=365; Almendra laminada=270 (almendra fileteada); Almendra molida=180; Avellanas=365 (avellana); Nueces=270 (nuez, nueces peladas); Nueces de macadamia=270; Nueces de Brasil=270; Nueces pecanas=270 (pecanas, nuez pecana); Anacardos=270 (anacardo); Pistachos=270 (pistacho); Cacahuetes=270 (cacahuete, mani); Cacahuetes con cáscara=270; Cacahuetes fritos=180 (cacahuetes salados); Piñones=180 (pinones); Pipas=270 (pipas de girasol, pipas con sal); Pipas de calabaza=270; Castañas=14n (castana, castanas crudas); Castañas asadas=3n; Bellotas=30; Coco rallado=270; Cóctel de frutos secos=270 (frutos secos, mezcla de frutos secos, coctel de frutos secos); Frutos secos con chocolate=180
Pasas=365 (uvas pasas, pasas de corinto); Ciruelas pasas=365 (ciruela pasa); Orejones=365 (orejones de albaricoque, albaricoque seco); Dátiles=365 (datil, datiles medjool); Higos secos=365 (higo seco); Arándanos deshidratados=365 (arandanos secos); Mango deshidratado=270; Plátano deshidratado=270 (chips de platano); Manzana deshidratada=270; Fruta deshidratada=270 (fruta seca); Bayas de goji=365 (goji)
`,
  },
  {
    id: 'congelados',
    nombre: 'Congelados',
    categoria: 'congelado',
    dias: 180,
    conservacion: 'congelador',
    datos: `
Guisantes congelados=365 (guisantes); Judías verdes congeladas=365; Espinacas congeladas=365; Brócoli congelado=365; Coliflor congelada=365; Menestra congelada=365 (menestra); Verduras para wok congeladas=365 (salteado de verduras); Salteado de setas congelado=365; Pimientos asados congelados=365; Alcachofas congeladas=365; Habitas congeladas=365 (habitas baby); Maíz congelado=365; Ensaladilla congelada=365 (macedonia de verduras); Verduras para paella congeladas=365; Champiñones congelados=365; Ajo picado congelado=365; Cebolla congelada=365; Pisto congelado=365; Patatas fritas congeladas=365 (patatas congeladas, patatas prefritas); Patatas gajo=365 (patatas deluxe); Croquetas de patata=365; Hierbas congeladas=365
Croquetas congeladas=180 (croquetas, croquetas de jamon, croquetas de pollo, croquetas de bacalao); Croquetas caseras=3n (croquetas frescas); Nuggets congelados=180 (nuggets); San Jacobos congelados=180 (san jacobos); Varitas de merluza=365 (palitos de pescado, varitas de pescado); Calamares a la romana congelados=365 (calamares a la romana, rabas congeladas); Aros de cebolla=365; Empanadillas congeladas=180; Rollitos de primavera=180 (rollitos); Gyozas=180 (dumplings, empanadillas japonesas); Lasaña congelada=180; Canelones congelados=180; Pizza congelada=270 (pizza, pizzas congeladas); Pizza margarita congelada=270; Pizza barbacoa congelada=270; Paella congelada=180 (paella); Arroz tres delicias congelado=180 (arroz tres delicias); Tortilla de patatas congelada=180; Pechugas empanadas congeladas=180; Lágrimas de pollo=180; Alitas congeladas=180; Hamburguesas congeladas=180; Albóndigas congeladas=180
Merluza congelada=365 (filetes de merluza congelados); Bacalao congelado=365; Salmón congelado=365; Gambas congeladas=365 (gamba congelada); Langostinos congelados=365; Gambas peladas congeladas=365 (gambas peladas); Mejillones congelados=365 (mejillon congelado); Calamar congelado=365 (tubo de calamar, anillas congeladas); Sepia congelada=365; Pulpo congelado=365; Almejas congeladas=365; Rape congelado=365; Lenguado congelado=365; Emperador congelado=365; Atún congelado=365; Cóctel de marisco congelado=365; Fritura de pescado congelada=365; Mezcla para paella=365 (preparado de paella congelado, marisco para paella); Pescado rebozado congelado=365; Bacaladilla congelada=365
Pollo congelado=270 (pollo troceado congelado); Carne picada congelada=120; Ternera congelada=270; Cerdo congelado=180; Cordero congelado=270; Conejo congelado=270
Fruta congelada=365 (frutos rojos congelados, fresas congeladas, mango congelado); Masa de hojaldre congelada=365; Pan congelado=90 (barras congeladas, panecillos congelados); Bollería congelada=180 (croissants congelados); Churros congelados=180; Gofres congelados=180; Hielo=730 (bolsa de hielo, cubitos); Comida casera congelada=90 (tupper congelado, taper congelado)
`,
  },
  {
    id: 'preparados',
    nombre: 'Platos preparados y refrigerados',
    categoria: 'otros',
    dias: 4,
    conservacion: 'nevera',
    datos: `
Ensaladilla rusa=3 (ensaladilla); Ensalada preparada=3 (ensalada de pasta, ensalada de quinoa); Ensalada de pasta=3; Ensalada César=2; Sándwich=2 (sandwich, sandwich envasado, bocadillo); Wrap=2 (wraps); Croquetas refrigeradas=5; Lasaña refrigerada=5; Canelones refrigerados=5; Macarrones con tomate preparados=4 (macarrones preparados); Paella refrigerada=3; Pollo al curry=4; Albóndigas en salsa=4; Cocido=3 (cocido casero); Lentejas caseras=3 (lentejas sobrantes, sobras de lentejas); Sopa casera=3 (caldo casero); Crema de verduras casera=3; Puré de verduras=3; Pisto casero=4; Arroz tres delicias=3; Comida para llevar=2 (comida de restaurante, comida a domicilio); Sobras=3 (sobras de comida, tupper, taper, restos de comida); Pizza sobrante=3; Poke=1; Burritos=4; Fajitas preparadas=4; Tacos=2; Kebab=2 (durum); Hamburguesa preparada=2; Pollo asado sobrante=3; Pasta cocida=4 (macarrones cocidos, espaguetis cocidos); Patatas cocidas=4; Verduras cocidas=4; Legumbres cocidas abiertas=4; Salsa casera=5 (salsa de tomate casera); Caldo casero=4; Fondo de carne=4; Sopa de cocido=3; Gazpacho casero=3; Salmorejo casero=3; Ensalada de arroz=3; Huevos rellenos=2; Pimientos rellenos=3; Berenjenas rellenas=3; Canelones caseros=3; Lasaña casera=3; Empanada casera=3; Pastel de carne=3; Pastel de pescado=2; Bacalao con tomate=3; Calamares en su tinta caseros=3; Potaje=3 (potaje de vigilia); Fabada casera=3; Callos caseros=4; Estofado=3 (estofado de ternera, guiso, ragu); Carrilleras guisadas=3; Rabo de toro guisado=3; Pollo guisado=3; Albóndigas caseras=3; Croquetas sin freír=3; Masa de croquetas=3; Ali oli casero=2 (alioli casero, mayonesa casera)
Comida de bebé=730d (potitos, potito, tarrito de bebe); Papilla=365d (papillas, cereales infantiles); Leche de fórmula=365d (leche de continuacion, leche de inicio); Potito abierto=2 (potito empezado); Bolsita de fruta infantil=270d
`,
  },
  {
    id: 'bebidas',
    nombre: 'Bebidas',
    categoria: 'bebida',
    dias: 365,
    conservacion: 'despensa',
    datos: `
Agua=730 (agua mineral, botella de agua, garrafa de agua); Agua con gas=365 (soda, agua carbonatada); Tónica=365 (tonica); Refresco de cola=270 (cola, refresco, coca cola, pepsi); Refresco de cola zero=270 (cola zero, cola light); Refresco de naranja=270 (fanta, refresco naranja, kas); Refresco de limón=270 (refresco limon, sprite, seven up); Gaseosa=365 (casera); Ginger ale=365; Bebida isotónica=270 (aquarius, isotonica, powerade); Bebida energética=365 (red bull, monster, energetica); Té frío=270 (nestea, te helado); Kombucha=90n; Bitter=365 (bitter kas)
Zumo de naranja=270 (zumo, zumo de brick); Zumo de piña=270; Zumo de melocotón=270 (nectar de melocoton); Zumo de manzana=270; Zumo de uva=270; Zumo de tomate=270; Zumo multifrutas=270 (zumo de frutas); Néctar=270 (nectar); Zumo refrigerado=14n (zumo exprimido refrigerado, zumo fresco); Zumo abierto=6n (brick de zumo abierto); Smoothie=7n (batido de fruta); Mosto=270 (mosto tinto, mosto blanco); Granizado de limón=7n (granizada)
Cerveza=180 (cervezas, lata de cerveza, botellin, tercio); Cerveza sin alcohol=180 (cerveza 0,0, cerveza sin); Cerveza tostada=180; Cerveza artesana=120; Cerveza con limón=180 (clara, radler); Sidra=365 (sidra natural); Vino tinto=730 (vino, tinto, botella de vino); Vino blanco=365 (blanco); Vino rosado=365 (rosado); Vino abierto=4n (botella de vino abierta); Cava=730 (cava brut, espumoso); Champán=730 (champagne); Vermut=730 (vermouth); Tinto de verano=270; Sangría=270 (sangria); Fino=365 (vino fino, manzanilla de sanlucar); Moscatel=730; Vino dulce=730 (pedro ximenez, oporto); Vino de cocinar=730
Ginebra=1825 (gin, ginebra); Ron=1825; Whisky=1825 (whiskey); Vodka=1825; Tequila=1825; Brandy=1825 (cognac, cognac); Licor=1825 (licores); Licor de hierbas=1825 (hierbas, orujo de hierbas); Orujo=1825; Pacharán=1825 (pacharan); Anís=1825 (anis); Licor de café=1825; Crema de orujo=730 (crema de whisky, baileys); Limoncello=1825; Vermut blanco=730; Cerveza de barril=60n
`,
  },
  {
    id: 'otros',
    nombre: 'Otros',
    categoria: 'otros',
    dias: 365,
    conservacion: 'despensa',
    datos: `
Comida para perros=365 (pienso, pienso para perros); Comida para gatos=365 (pienso para gatos); Latas para gatos=730 (comida humeda para gatos); Latas para perros=730; Snacks para mascotas=365 (premios para perros); Comida para pájaros=365 (alpiste)
Proteína en polvo=540 (proteina whey, batido de proteinas); Suplemento=540 (suplementos); Sustitutivo de comida=365; Gelatina de sabores=540 (preparado de gelatina); Algas secas=730 (alga nori, nori, alga kombu, wakame seco); Papel de arroz=730 (obleas de arroz); Salsa de chocolate=365
`,
  },
];
