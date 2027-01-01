import type { SeccionDatos } from './formato';

/**
 * Alimentos frescos. Formato de cada entrada (separadas por «;» o salto de línea):
 *   Nombre[=días[n|c|d]] [(sinónimo, sinónimo)]
 * n = nevera, c = congelador, d = despensa. Sin días, se usan los de la sección.
 * Los días son una estimación orientativa desde la compra, para producto en buen estado.
 */
export const FRESCOS: SeccionDatos[] = [
  {
    id: 'frutas',
    nombre: 'Frutas',
    categoria: 'fruta',
    dias: 7,
    conservacion: 'nevera',
    datos: `
Manzana=21 (manzanas); Manzana golden=21; Manzana fuji=21; Manzana gala=21; Manzana pink lady=21; Manzana granny smith=25 (manzana verde); Manzana reineta=18; Manzana roja=21; Manzana starking=21
Pera=7 (peras); Pera conferencia=7; Pera blanquilla=6; Pera ercolini=6; Pera limonera=6; Pera williams=6; Pera rocha=7
Plátano=5d (platanos, banana); Plátano de Canarias=5d; Banana=5d; Plátano macho=7d (platano para freir); Plátano ecológico=5d
Naranja=14 (naranjas); Naranja de zumo=14; Naranja navel=14; Naranja sanguina=12; Mandarina=10 (mandarinas, clementina); Clementina=10; Clementina sin pepitas=10; Pomelo=14 (pomelos, toronja); Pomelo rosa=14
Limón=21 (limones); Lima=14 (limas); Kumquat=10 (naranja enana); Bergamota=14; Yuzu=14
Fresa=3 (fresas); Fresón=3 (fresones); Frambuesa=2 (frambuesas); Mora=2 (moras); Arándano=7 (arandanos); Grosella=4 (grosellas); Cereza=4 (cerezas); Picota=4 (picotas); Guinda=3
Uva blanca=6 (uvas, uva); Uva negra=6; Uva roja=6; Uva sin pepitas=6; Uva moscatel=5
Melocotón=4 (melocotones, durazno); Paraguayo=4 (paraguayos); Nectarina=4 (nectarinas); Albaricoque=4 (albaricoques, damasco); Ciruela=5 (ciruelas); Ciruela claudia=5; Ciruela roja=5; Níspero=4 (nisperos)
Melón=7d (melones); Melón piel de sapo=10d; Melón cantalupo=6d; Melón galia=6d; Sandía=10d (sandias); Sandía sin pepitas=10d; Melón cortado=3; Sandía cortada=3
Piña=4d (pinas, anana); Piña cortada=3; Mango=5d (mangos); Papaya=4d (papayas); Kiwi=14 (kiwis); Kiwi gold=14 (kiwi amarillo); Aguacate=4d (aguacates); Aguacate hass=4d
Granada=21 (granadas); Caqui=5 (caquis, persimon, kaki); Higo=3 (higos); Breva=3 (brevas); Chirimoya=4d (chirimoyas); Membrillo=21d (membrillos)
Maracuyá=7 (fruta de la pasion); Pitahaya=7 (fruta del dragon, pitaya); Lichi=5 (lichis); Rambután=5; Guayaba=5; Carambola=5; Physalis=10 (alquequenje); Coco=21d (cocos); Tamarillo=7; Mangostán=5; Feijoa=5
Dátil fresco=14 (datiles frescos); Uchuva=10; Fruta troceada=3 (fruta cortada, macedonia fresca); Granada desgranada=4; Frutos rojos=3 (frutos del bosque)
Zumo de naranja recién exprimido=3 (zumo natural)
`,
  },
  {
    id: 'verduras',
    nombre: 'Verduras y hortalizas',
    categoria: 'verdura',
    dias: 6,
    conservacion: 'nevera',
    datos: `
Tomate=6 (tomates); Tomate rama=6; Tomate pera=6; Tomate cherry=7 (tomatitos, cherrys); Tomate raf=6; Tomate kumato=6; Tomate de ensalada=6; Tomate rosa=5; Tomate corazón de buey=5; Tomate canario=6; Tomate verde=7
Lechuga=4 (lechugas); Lechuga iceberg=7; Lechuga romana=4; Cogollo=6 (cogollos de tudela, cogollos); Lechuga hoja de roble=3; Lechuga batavia=4; Lechuga trocadero=4; Escarola=4; Endibia=7 (endivia, endibias); Achicoria=4; Radicchio=5 (lechuga radicchio)
Canónigos=3 (canonigo); Rúcula=3 (rucula); Espinacas=3 (espinaca); Brotes tiernos=3 (mezclum, ensalada de brotes); Ensalada en bolsa=3 (bolsa de ensalada, ensalada mezcla); Berros=3 (berro); Mezcla de lechugas=3
Cebolla=30d (cebollas); Cebolla morada=30d (cebolla roja); Cebolla dulce=21d (cebolla de fuentes); Cebolleta=7 (cebolletas, cebolla tierna); Chalota=30d (chalotas, escalonia); Cebollino=5 (ciboulette); Puerro=10 (puerros); Ajo=60d (ajos, cabeza de ajo); Ajo morado=60d; Ajo negro=90d; Ajetes=5 (ajos tiernos)
Patata=30d (patatas, papa); Patata nueva=14d; Patata agria=30d; Patata monalisa=30d; Patata para freír=30d; Patata baby=21d; Boniato=21d (batata, boniatos); Yuca=7d (mandioca); Ñame=14d
Zanahoria=21 (zanahorias); Zanahoria baby=14; Zanahoria rallada=5; Remolacha=21 (remolachas); Remolacha cocida=10; Nabo=14 (nabos); Rábano=10 (rabanos, rabanitos); Chirivía=21 (chirivias); Apionabo=21 (raiz de apio); Colinabo=14; Jengibre=21 (jengibre fresco); Cúrcuma fresca=21; Rábano picante=21 (wasabi fresco); Daikon=14
Pimiento rojo=10 (pimientos, pimiento); Pimiento verde=10; Pimiento amarillo=10; Pimiento italiano=8; Pimiento de Padrón=6 (pimientos de padron); Pimiento del piquillo fresco=8; Pimiento california=10; Guindilla=10 (guindillas, chile, aji); Jalapeño=10 (jalapenos)
Calabacín=7 (calabacines, zucchini); Berenjena=6 (berenjenas); Pepino=7 (pepinos); Pepinillo fresco=7; Calabaza=30d (calabazas, zapallo); Calabaza cacahuete=30d (calabaza butternut); Calabaza troceada=5; Chayote=10
Brócoli=5 (brocoli, brecol); Coliflor=7 (coliflores); Romanesco=6; Repollo=21 (col, repollos); Lombarda=21 (col lombarda, repollo morado); Col rizada=5 (kale); Col de Bruselas=7 (coles de bruselas); Berza=5; Bimi=5 (brocolini); Pak choi=4 (bok choy); Col china=7
Judías verdes=5 (judias verdes, vainas, judia verde); Judía plana=5; Guisantes frescos=3 (guisantes, chicharos); Habas frescas=3 (habas); Tirabeques=4 (tirabeque); Edamame fresco=4; Brotes de soja=3 (germinados, soja germinada)
Alcachofa=6 (alcachofas, alcaucil); Espárrago verde=4 (esparragos verdes, trigueros, esparragos trigueros); Espárrago blanco fresco=4; Apio=14 (apios); Hinojo=7; Acelgas=4 (acelga); Borraja=3; Cardo=6; Grelos=3; Nabiza=3; Ortiga=2; Verdolaga=3
Maíz dulce en mazorca=3 (mazorca, maiz, elote); Okra=4 (quimbombo); Alcaparrón fresco=5
Champiñón=5 (champinones, champinon); Champiñón laminado=3; Champiñón portobello=5 (portobello); Seta=4 (setas); Seta de ostra=4 (seta de cardo, gírgola); Shiitake=6; Boletus=3 (boletus edulis, ceps); Níscalo=3 (niscalos, robellon); Rebozuelo=3; Senderuela=3; Trompeta de la muerte=4; Enoki=6; Shimeji=6; Trufa negra=7; Trufa blanca=5; Seta variada=4 (setas variadas, mezcla de setas)
Perejil=7 (perejil fresco); Cilantro=5 (cilantro fresco); Albahaca=5 (albahaca fresca); Menta=6 (hierbabuena, menta fresca); Romero fresco=10 (romero); Tomillo fresco=10 (tomillo); Eneldo=5; Estragón=6; Orégano fresco=6; Salvia fresca=7; Laurel fresco=14; Citronela=14 (hierba limon, lemongrass); Hierbas aromáticas=6 (hierbas frescas)
Verduras troceadas=4 (verdura cortada, verduras para wok, salteado fresco); Verdura para sopa=5 (verduras para caldo, verdura para cocido); Pisto fresco=4; Menestra fresca=4; Crudités=4 (palitos de zanahoria)
Germinados de alfalfa=4 (alfalfa); Microbrotes=4; Aloe vera=14; Algas frescas=3 (alga wakame fresca)
`,
  },
  {
    id: 'carne',
    nombre: 'Carne',
    categoria: 'carne',
    dias: 3,
    conservacion: 'nevera',
    datos: `
Pechuga de pollo=2 (pechugas, pollo, filetes de pollo); Pechuga de pollo fileteada=2; Contramuslo de pollo=2 (contramuslos); Muslo de pollo=2 (muslos de pollo, jamoncitos); Alitas de pollo=2 (alas de pollo, alitas); Pollo entero=2; Pollo troceado=2; Cuartos traseros de pollo=2; Pollo campero=2; Picantones=2 (picanton); Solomillo de pollo=2 (solomillitos de pollo); Carcasa de pollo=2 (huesos de pollo para caldo); Pollo de corral=2; Pollo asado=3 (pollo asado para llevar)
Pechuga de pavo=2 (pavo, filetes de pavo); Muslo de pavo=2; Pavo picado=1 (carne picada de pavo); Pavo entero=2; Gallina=2 (gallina para caldo); Pato=2 (magret de pato, magret); Muslo de pato=2 (confit de pato fresco); Codorniz=2 (codornices); Pintada=2; Capón=2; Oca=2
Carne picada de ternera=1 (carne picada, picada de ternera, carne molida); Carne picada mixta=1 (picada mixta, cerdo y ternera); Carne picada de cerdo=1; Hamburguesa de ternera=2 (hamburguesas); Hamburguesa de pollo=2; Hamburguesa mixta=2; Hamburguesa de cerdo=2; Albóndigas frescas=2 (albondigas); Burger meat=2 (preparado de carne picada)
Filete de ternera=3 (filetes de ternera, ternera); Entrecot=4 (entrecote, lomo alto, lomo bajo); Chuletón=5 (chuleton, chuleta de vaca); Solomillo de ternera=4 (solomillo de vaca); Babilla=3; Cadera=3; Contra=3 (contra de ternera); Tapa=3 (tapa de ternera); Redondo de ternera=3; Morcillo=3 (jarrete); Aguja de ternera=3; Falda de ternera=3; Carrillera de ternera=3 (carrilleras); Rabo de toro=3 (rabo de ternera); Osobuco=3; Costilla de vaca=3; Picaña=4; Vacío=3 (bavette); Ternera para guisar=3 (carne para guisar, ternera en tacos); Ternera para estofar=3; Ternera fileteada fina=2 (carne para milanesa); Tartar de ternera=1; Hueso de caña=4 (hueso de ternera, hueso para caldo); Rosbif fresco=3; Vaca vieja=5; Buey=4 (carne de buey)
Lomo de cerdo=3 (cinta de lomo, lomo); Chuleta de cerdo=3 (chuletas de cerdo, chuletas); Solomillo de cerdo=3 (solomillo); Costillas de cerdo=3 (costilla de cerdo, costillar); Secreto ibérico=3 (secreto); Presa ibérica=3 (presa); Pluma ibérica=3 (pluma); Abanico ibérico=3; Lagarto ibérico=3; Carrillera de cerdo=3; Panceta fresca=3 (panceta de cerdo); Paleta de cerdo=3; Jamón fresco de cerdo=3 (pierna de cerdo); Codillo=3 (codillo de cerdo); Manitas de cerdo=3 (manos de cerdo); Oreja de cerdo=3; Careta de cerdo=3; Cochinillo=2; Cabeza de lomo=3; Magro de cerdo=3 (magro, cerdo para guisar); Tocino fresco=4 (tocino); Papada=4; Lomo adobado=5 (lomo en adobo, cinta de lomo adobada); Costilla adobada=5; Pinchos morunos=3 (pincho moruno); Cerdo ibérico=3
Chuletas de cordero=3 (chuletillas de cordero, chuletillas); Pierna de cordero=3 (cordero, pierna de lechal); Paletilla de cordero=3 (paletilla); Cordero lechal=3; Cuello de cordero=3; Costillar de cordero=3; Cabrito=2 (chivo); Cordero para guisar=3
Conejo=2 (conejo troceado); Conejo entero=2; Liebre=2; Perdiz=2 (perdices); Jabalí=3 (jabali); Ciervo=3 (venado); Corzo=3; Faisán=2; Paloma=2 (pichon)
Hígado de ternera=1 (higado); Hígado de pollo=1 (higaditos); Riñones=1 (rinones); Mollejas=1; Callos=2 (callos de ternera, tripa); Lengua de ternera=2 (lengua); Sesos=1; Corazón=1; Criadillas=1; Asadura=1; Morros=2
Salchichas frescas=3 (salchicha fresca, salchichas de cerdo); Salchichas de pollo=3; Longaniza fresca=3; Butifarra fresca=3 (butifarra cruda); Chistorra=7 (txistorra); Chorizo fresco=4 (chorizo criollo, chorizo para cocinar); Morcilla fresca=5; Salchicha parrillera=3; Brocheta de pollo=2 (brochetas, brocheta); Brocheta de ternera=2; Brocheta mixta=2; San Jacobo=3 (san jacobos fresco); Cordon bleu=3; Flamenquín=3 (flamenquines); Filete empanado=2 (empanado de pollo, filete rebozado); Nuggets frescos=3 (nuggets de pollo); Rollo de carne=3; Carne marinada=3 (carne adobada); Fajitas de pollo=2 (pollo para fajitas); Kebab fresco=2 (carne de kebab)
`,
  },
  {
    id: 'pescado',
    nombre: 'Pescado',
    categoria: 'pescado',
    dias: 1,
    conservacion: 'nevera',
    datos: `
Salmón=2 (salmon, lomos de salmon, salmon fresco); Salmón noruego=2; Rodaja de salmón=2; Lomo de bacalao fresco=2 (bacalao fresco, bacalao); Merluza=1 (merluza fresca, filete de merluza); Rodaja de merluza=1; Pescadilla=1 (pescadillas); Lubina=2 (lubinas, robalo); Dorada=2 (doradas); Rape=2 (lomo de rape); Lenguado=1 (lenguados); Gallo=1 (gallo pescado); Rodaballo=2; Mero=2; Corvina=2; Besugo=2; Pargo=2; Sargo=2; Breca=2; Rascacio=1 (cabracho); Salmonete=1 (salmonetes); San Pedro=1 (pez de san pedro); Lisa=1 (mujol); Raya=1; Cazón=1 (cazon en adobo); Pez espada=2 (emperador); Atún fresco=2 (atun, atun rojo); Bonito del norte fresco=2 (bonito); Caballa=1 (caballas, verdel); Jurel=1 (chicharro); Sardina=1 (sardinas); Boquerón=1 (boquerones, anchoa fresca); Anchoa fresca=1; Espadín=1; Trucha=2 (truchas); Perca=2; Panga=2 (filete de panga); Tilapia=2; Abadejo=2 (carbonero); Bacaladilla=1 (lirio); Palometa=1 (japuta); Congrio=1; Rosada=2; Fletán=2 (halibut); Arenque fresco=1; Anguila=1; Lamprea=1; Esturión=2; Gallineta=1; Pez limón=2 (seriola); Cherne=2; Chopa=1
Lomos de bacalao desalado=3 (bacalao desalado); Bacalao salado=60 (bacalao en salazon); Migas de bacalao=3
Pescado para sopa=1 (morralla, pescado de roca); Espinas de pescado=1 (cabezas de pescado para caldo); Pescado limpio=1 (filete de pescado, filetes de pescado); Pescado blanco=1; Pescado azul=1
Salmón ahumado=14 (salmon ahumado); Bacalao ahumado=14; Trucha ahumada=14; Sardina ahumada=14; Anchoas en salazón=60 (anchoas del cantabrico); Boquerones en vinagre=7 (boquerones en vinagre); Huevas de merluza=2 (huevas); Huevas de salmón=21 (caviar de salmon); Huevas de lumpo=60 (sucedaneo de caviar); Caviar=30; Hueva de mújol=60 (botarga); Mojama=60; Ceviche fresco=2; Tartar de salmón=1; Poke de salmón=1; Sushi=1 (bandeja de sushi, makis, nigiris); Pescado marinado=3; Pescado rebozado fresco=2; Varitas de merluza frescas=3; Surimi=14 (palitos de cangrejo, palitos de mar); Gulas=21 (gula del norte, angulas surimi); Angulas=2
`,
  },
  {
    id: 'marisco',
    nombre: 'Marisco',
    categoria: 'pescado',
    dias: 1,
    conservacion: 'nevera',
    datos: `
Gambas=1 (gamba, gamba fresca); Gamba roja=1; Gamba blanca=1 (gamba de huelva); Langostinos=1 (langostino, langostinos frescos); Langostinos cocidos=3 (gambas cocidas); Gambón=1 (gambones); Carabinero=1 (carabineros); Cigala=1 (cigalas); Camarón=1 (camarones, quisquilla); Quisquillas=1; Bogavante=1; Langosta=1; Cangrejo=1 (cangrejos); Centollo=1 (centolla); Buey de mar=1; Nécora=1 (necoras); Percebes=2 (percebe); Galera=1 (galeras); Cangrejo de río=1
Mejillones=2 (mejillon, mejillones frescos); Mejillones cocidos=3; Almejas=2 (almeja); Almeja fina=2; Almeja japónica=2; Berberechos=2 (berberecho); Chirlas=2 (chirla); Navajas=2 (navaja, longueiron); Zamburiñas=2 (zamburina); Vieiras=2 (vieira, venera); Ostras=4 (ostra); Coquinas=2 (tellinas); Bígaros=2 (bigaros); Erizos de mar=1 (erizos); Ortiguillas=1; Cañaíllas=2 (canaillas)
Calamar=1 (calamares); Calamar limpio=1; Chipirones=1 (chipiron, puntillitas, puntillas); Sepia=1 (sepias, choco, jibia); Pulpo=1 (pulpo fresco); Pulpo cocido=5 (pata de pulpo cocida); Potón=1; Rejo=1 (rejo de pota); Anillas de calamar=1 (rabas)
Cóctel de marisco=3 (coctel de marisco, mezcla de marisco); Ensalada de marisco=3; Salpicón de marisco=3 (salpicon); Mariscada=1
`,
  },
  {
    id: 'charcuteria',
    nombre: 'Charcutería y embutidos',
    categoria: 'embutido',
    dias: 14,
    conservacion: 'nevera',
    datos: `
Jamón serrano=30 (jamon serrano, jamon curado); Jamón serrano loncheado=30 (jamon en lonchas); Jamón ibérico=30 (jamon iberico, jamon de bellota, pata negra); Jamón ibérico de cebo=30; Paleta ibérica=30 (paleta, paletilla iberica); Paleta serrana=30; Jamón entero=90d (pata de jamon, jamon con hueso); Taquitos de jamón=30 (tacos de jamon, jamon en taquitos); Virutas de jamón=30 (jamon picado); Hueso de jamón=30 (hueso de jamon para caldo); Lacón=10 (lacon cocido)
Jamón cocido=7 (jamon york, jamon dulce, york, fiambre de jamon); Fiambre de cerdo=7; Pechuga de pavo en lonchas=7 (fiambre de pavo, pavo en lonchas); Pechuga de pollo en lonchas=7 (fiambre de pollo); Pechuga de pavo asada=7; Lacón en lonchas=7; Paleta cocida=7; Mortadela=10 (mortadela con aceitunas); Chopped=10 (chopped pork); Galantina=7; Cabeza de jabalí=7; Roast beef=6 (rosbif); Pastrami=10; Pavo braseado=7; Jamón cocido extra=7; Cecina=60 (cecina de leon); Bresaola=30; Carpaccio de ternera=3
Chorizo=60 (chorizo curado); Chorizo ibérico=60; Chorizo picante=60; Chorizo dulce=60; Chorizo de Pamplona=60 (chorizo pamplona); Chorizo en lonchas=30; Chorizo para cocer=30 (chorizo para cocido, chorizo asturiano); Chorizo de pavo=30; Salchichón=60 (salchichon); Salchichón ibérico=60; Fuet=60 (fuets); Espetec=60; Longaniza curada=60; Lomo embuchado=60 (lomo curado, cana de lomo); Lomo ibérico=60; Morcón=60; Sobrasada=60 (sobrasada de mallorca); Salami=60 (salami italiano); Pepperoni=60; Fuet extra=60; Butifarra blanca=10 (butifarra cocida); Butifarra negra=10; Botillo=30; Androlla=30; Fiambre de lomo=10; Cabecero=30 (cabecero de lomo)
Morcilla=7 (morcillas); Morcilla de Burgos=7 (morcilla de arroz); Morcilla de cebolla=10 (morcilla asturiana); Morcilla ibérica=10; Panceta curada=30 (panceta, panceta salada); Beicon=21 (bacon, beicon en lonchas, bacon ahumado); Beicon en taquitos=21 (bacon en taquitos, lardons); Tocino salado=60 (tocino de jamon); Torreznos=30 (cortezas de torrezno); Chicharrones=10 (chicharron); Manteca de cerdo=90 (manteca colora, manteca)
Salchichas Frankfurt=21 (salchichas, frankfurt, perritos, salchichas cocidas); Salchichas de pavo cocidas=21; Salchichas de pollo cocidas=21; Salchichas Viena=21; Salchichas cóctel=21 (salchichas coctel); Bratwurst=21; Salchichas con queso=21
Paté=21 (pate); Paté de cerdo=21; Paté ibérico=21; Paté de hígado=21 (pate de higado); Paté de pato=21; Foie gras=21 (foie, micuit); Paté de campaña=14; Rillettes=21; Paté vegetal=21
Tabla de embutidos=10 (surtido de embutidos, embutidos variados); Embutido variado=10
`,
  },
  {
    id: 'lacteos',
    nombre: 'Leche, yogures y postres',
    categoria: 'lacteos',
    dias: 7,
    conservacion: 'nevera',
    datos: `
Leche entera=90d (leche, brick de leche, leche uht); Leche semidesnatada=90d (leche semi); Leche desnatada=90d; Leche sin lactosa=90d (leche sin lactosa semidesnatada); Leche fresca=6 (leche pasteurizada, leche del dia); Leche fresca entera=6; Leche fresca semidesnatada=6; Leche de cabra=90d; Leche condensada=270d; Leche evaporada=270d (leche ideal); Leche en polvo=365d; Leche infantil=180d (leche de crecimiento); Leche abierta=4 (brick de leche abierto); Leche con cacao=90d (batido de cacao, batido de chocolate); Batido de fresa=90d (batidos); Batido de vainilla=90d; Leche enriquecida=90d (leche con calcio); Leche con omega 3=90d; Kéfir=21 (kefir, kefir de leche); Leche fermentada=21 (actimel, bebida lactea fermentada); Ayran=14
Yogur natural=21 (yogur, yogures, yogures naturales); Yogur natural azucarado=21; Yogur desnatado=21; Yogur griego=21 (griego); Yogur griego azucarado=21; Yogur de sabores=21 (yogur de fresa, yogur de limon); Yogur con trozos=21 (yogur con frutas); Yogur bífidus=21 (bifidus); Yogur líquido=21 (yogur para beber); Yogur de soja=21; Yogur proteico=21 (yogur alto en proteinas); Yogur sin lactosa=21; Yogur de cabra=21; Yogur de oveja=21; Yogur cremoso=21; Yogur con cereales=21; Skyr=21; Quark=21; Petit suisse=21 (petit, danonino); Cuajada=10 (cuajadas); Requesón=7 (requeson); Mató=5 (mato); Queso fresco batido=14 (queso batido)
Natillas=21 (natilla); Flan=21 (flan de huevo, flanes); Flan de vainilla=21; Arroz con leche=21; Crema catalana=14; Mousse de chocolate=21 (mousse); Mousse de limón=21; Petit chocolate=21; Copa de chocolate=21 (postre de chocolate, chocolate con nata); Gelatina=30 (gelatinas); Panna cotta=14; Tiramisú=5 (tiramisu); Profiteroles=5; Tarta de queso=5 (cheesecake); Cuajada con miel=10; Postre lácteo=21 (postre lacteo); Natillas de chocolate=21; Sopa de leche=7
Nata para cocinar=30 (nata, nata cocina); Nata para montar=21 (nata liquida, nata montar); Nata montada en spray=21 (nata en spray, nata montada); Nata fresca=10; Crème fraîche=21 (creme fraiche, crema agria); Crema agria=21; Nata vegetal=90d; Bechamel fresca=7 (bechamel); Mascarpone=21
Mantequilla=60 (mantequilla con sal, mantequilla sin sal); Mantequilla de Soria=45; Mantequilla salada=60; Mantequilla ligera=45; Margarina=60 (margarina vegetal, tulipan); Ghee=180d (mantequilla clarificada); Mantequilla de ajo=30
Horchata=7 (horchata fresca); Horchata envasada=90d; Bebida de avena=180d (leche de avena); Bebida de soja=180d (leche de soja); Bebida de almendra=180d (leche de almendra, leche de almendras); Bebida de arroz=180d (leche de arroz); Bebida de coco=180d (leche de coco para beber); Bebida de avellana=180d; Bebida vegetal abierta=5 (leche vegetal abierta); Postre de soja=21; Yogur vegetal=21 (yogur de coco, yogur de avena)
`,
  },
  {
    id: 'quesos',
    nombre: 'Quesos',
    categoria: 'lacteos',
    dias: 21,
    conservacion: 'nevera',
    datos: `
Queso=21 (quesos); Queso fresco=7 (queso de burgos, burgos); Queso de Burgos=7; Queso fresco de cabra=7; Queso fresco desnatado=7; Mozzarella=10 (mozarela, mozzarella fresca); Mozzarella de búfala=7 (bufala); Mozzarella rallada=21; Burrata=5; Ricotta=7 (ricota); Feta=21 (queso feta); Queso para untar=21 (queso crema, philadelphia, queso de untar); Queso en porciones=60 (quesitos, queso en triangulos); Queso cottage=10 (cottage); Queso halloumi=30 (halloumi); Paneer=7; Queso de cabra rulo=21 (rulo de cabra, queso de cabra)
Queso tierno=21 (queso tierno de vaca); Queso semicurado=30 (semicurado, queso semi); Queso curado=60 (curado); Queso viejo=90 (queso anejo); Queso manchego=60 (manchego); Queso manchego semicurado=45; Queso de oveja=45; Queso de cabra=30; Queso mezcla=30; Queso en lonchas=21 (lonchas de queso, queso sandwich, queso para sandwich); Queso fundido en lonchas=60 (lonchas de queso fundido, queso de hamburguesa); Queso havarti=21; Queso edam=30 (bola de queso); Queso gouda=30 (gouda); Queso emmental=30 (emmental); Queso gruyère=45 (gruyere); Queso cheddar=45 (cheddar); Queso maasdam=30; Queso tranchetes=60 (tranchetes)
Queso rallado=30 (rallado, queso rallado pizza, queso para gratinar); Queso rallado cuatro quesos=30; Queso parmesano=90 (parmesano, parmigiano); Queso grana padano=90 (grana padano); Queso pecorino=90; Parmesano rallado=30; Queso en polvo=90
Queso azul=30 (azul); Queso Cabrales=30 (cabrales); Queso Valdeón=30 (valdeon); Queso Roquefort=30 (roquefort); Queso gorgonzola=21 (gorgonzola); Queso stilton=30; Queso brie=14 (brie); Queso camembert=14 (camembert); Torta del Casar=14 (torta del casar); Torta de la Serena=14; Queso de tetilla=21 (tetilla); Queso Arzúa-Ulloa=21; Queso San Simón=30 (san simon); Queso Idiazábal=60 (idiazabal); Queso Mahón=45 (mahon); Queso Majorero=45; Queso Zamorano=60 (zamorano); Queso Roncal=60; Queso Tronchón=30; Queso de Afuega'l pitu=30; Queso Payoyo=45; Queso de Murcia al vino=30; Queso Torta=14; Queso raclette=30 (raclette); Queso provolone=45 (provolone); Queso scamorza=30; Queso reblochon=14; Queso comté=60; Queso tête de moine=60; Queso fontina=30; Queso taleggio=14; Queso manchego viejo=90; Queso ahumado=30; Queso con trufa=30; Queso de bola=45
Queso vegano=30 (queso vegetal); Tabla de quesos=14 (surtido de quesos); Fondue de queso=14
`,
  },
  {
    id: 'huevos',
    nombre: 'Huevos',
    categoria: 'huevos',
    dias: 28,
    conservacion: 'nevera',
    datos: `
Huevos=28 (huevo, docena de huevos, huevos l, huevos m, huevos xl); Huevos camperos=28 (huevos de gallinas camperas); Huevos ecológicos=28 (huevos eco); Huevos de codorniz=28 (huevos codorniz); Huevos de pato=21; Huevos camperos XL=28; Huevo líquido=7 (huevo liquido pasteurizado); Clara de huevo=7 (claras de huevo, claras pasteurizadas); Yema de huevo=3; Huevos cocidos=7 (huevo duro, huevos duros); Tortilla de patatas=3 (tortilla, tortilla espanola); Tortilla francesa=2
`,
  },
  {
    id: 'pan',
    nombre: 'Pan',
    categoria: 'pan',
    dias: 2,
    conservacion: 'despensa',
    datos: `
Pan=2d (pan fresco); Barra de pan=1d (barra, pan barra, baguette); Baguette=1d; Pistola=1d; Chapata=2d (ciabatta, chapata); Pan de payés=4d (pan payes, hogaza); Hogaza=4d; Pan rústico=3d (pan de pueblo); Pan gallego=4d; Pan candeal=3d (bregado, pan sobado); Pan integral=3d; Pan de centeno=5d; Pan de espelta=4d; Pan multicereales=4d (pan de semillas, pan de cereales); Pan de masa madre=5d (masa madre); Pan sin gluten=5d; Pan de pita=5d (pita); Pan naan=5d (naan); Pan de leña=3d; Pan de cristal=2d; Pan de aceite=3d; Pan de maíz=3d (borona); Pan de nueces=4d; Pan de higo=60d; Torta de aceite=21d (tortas de aceite); Picos=60d (picos de pan, regana); Regañás=90d; Colines=90d (palitos de pan, grissini); Bollo de pan=2d (bollos, panecillo, panecillos); Pan de hamburguesa=7d (panes de hamburguesa); Pan de perrito=7d (pan de hot dog); Pan de molde=10d (pan de molde blanco, pan bimbo, pan de sandwich); Pan de molde integral=10d; Pan de molde sin corteza=10d; Pan brioche=7d (brioche); Pan tostado=90d (biscotes, tostadas, pan tostado industrial); Pan rallado=180d; Picatostes=60d (croutons); Tortillas de trigo=30d (tortitas mexicanas, wraps, tortilla de trigo); Tortillas de maíz=30d; Pan de pueblo=3d; Mollete=3d (molletes); Bollo preñao=2 (bollo prenao); Pan de ajo=5 (pan de ajo congelado); Pan precocido=21d (barra precocida, pan para hornear); Pan de leche=7d; Pan de cebolla=3d; Pan de kamut=4d; Pan de trigo sarraceno=4d; Pan árabe=5d; Bagel=5d (bagels); Muffin inglés=7d; Pan de molde de semillas=10d; Pan de sándwich=10d; Pan congelado=90c (barras congeladas)
`,
  },
  {
    id: 'bolleria',
    nombre: 'Bollería, pasteles y dulces frescos',
    categoria: 'pan',
    dias: 3,
    conservacion: 'despensa',
    datos: `
Croissant=2d (cruasan, croissants, cruasanes); Napolitana de chocolate=2d (napolitana, napolitanas); Napolitana de crema=2d; Palmera=4d (palmeras); Palmera de chocolate=4d; Ensaimada=3d; Caracola=2d (caracolas); Donut=3d (donuts, dónut, rosquilla glaseada); Berlina=2d; Bollo suizo=2d (suizo); Magdalenas=14d (magdalena, muffins); Muffin=7d; Cupcake=3d; Bizcocho=5d (bizcocho casero); Sobaos=21d (sobao, sobaos pasiegos); Mantecadas=21d (mantecada); Brownie=5d (brownies); Cookies=30d; Rosquillas=7d (rosquillas de anis); Torrijas=3 (torrija); Buñuelos=2d (bunuelos); Churros=1d (churro, porras); Pestiños=10d; Roscón de Reyes=3 (roscon); Roscón con nata=2 (roscon relleno); Panettone=30d; Pandoro=30d; Coca=3d (coca de llardons, coca de sant joan); Bollo de leche=5d (bollos de leche); Pan de Viena=4d; Trenza=3d (trenza de hojaldre); Milhojas=2 (milhoja); Pastel de nata=2 (pasteles de nata); Pasteles=2 (pastel, pasteleria); Petisú=2 (petisus, relampago); Bamba de nata=2 (bambas); Lionesas=3 (lionesa); Cañas de crema=2 (cana de crema); Tarta=3 (tarta de cumpleanos); Tarta de chocolate=3; Tarta de nata=2; Tarta de manzana=3; Tarta de Santiago=10d; Tarta helada=60c; Bizcocho de yogur=5d; Plum cake=10d (plumcake); Gofres=7d (gofre, waffles); Tortitas=5d (tortitas americanas, pancakes); Crepes=5 (crepe); Hojaldre=3d (hojaldres); Empanada=3 (empanada gallega, empanada de atun); Empanadillas=3 (empanadilla, empanadas argentinas); Quiche=3 (quiche lorraine); Pizza fresca=3 (pizza refrigerada); Masa de pizza fresca=14 (masa de pizza); Masa de hojaldre fresca=21 (lamina de hojaldre); Masa quebrada=21; Masa brisa=21; Obleas para empanadillas=21 (obleas, masa para empanadillas); Pasta filo=30; Masa de crepes=14
`,
  },
];
