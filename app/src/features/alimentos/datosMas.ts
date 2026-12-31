import type { SeccionDatos } from './formato';

/**
 * Más alimentos, repartidos en las secciones existentes (mismo id) y una de cocina del mundo.
 * Mismo formato que datosFrescos.ts.
 */
export const MAS: SeccionDatos[] = [
  {
    id: 'frutas',
    nombre: 'Frutas',
    categoria: 'fruta',
    dias: 7,
    conservacion: 'nevera',
    datos: `
Manzana verde doncella=21; Manzana ecológica=21; Pera ecológica=7; Naranja ecológica=14; Limón ecológico=21; Mandarina ortanique=10; Naranja valencia late=14; Naranja cara cara=14; Fresas del bosque=2; Frambuesa amarilla=2; Uva red globe=6; Uva crimson=6; Melocotón de Calanda=4; Melocotón amarillo=4; Melocotón rojo=4; Nectarina blanca=4; Platerina=4; Ciruela pasa fresca=5; Ciruela amarilla=5; Higo chumbo=4 (higos chumbos, tuno); Mango kent=5d; Papaya formosa=4d; Piña tropical=4d; Piña extra dulce=4d; Aguacate de Málaga=4d; Kiwi rojo=14; Kiwiberry=7 (mini kiwi); Lima kaffir=14; Pomelo blanco=14; Naranja navelina=14; Mandarina tardía=10; Manzana para asar=21; Arándano rojo=10 (cranberry fresco); Grosella negra=4 (casis); Zarzamora=2; Cereza del Jerte=4 (cereza del jerte); Guindas frescas=3; Endrinas=5; Madroño=3; Acerola=3; Plátano macho verde=7d; Melón amarillo=10d; Sandía mini=10d; Uva de mesa=6; Pera de agua=6; Pera nashi=10 (pera asiatica)
`,
  },
  {
    id: 'verduras',
    nombre: 'Verduras y hortalizas',
    categoria: 'verdura',
    dias: 6,
    conservacion: 'nevera',
    datos: `
Tomate de colgar=10d; Tomate muchamiel=5; Tomate monterosa=5; Tomate de pera para salsa=6; Tomate cherry pera=7; Tomate cherry rama=7; Pimiento morrón=10 (morron); Pimiento de asar=10; Pimiento ñora fresco=10; Pimiento dulce italiano=8; Mini pimientos=10 (pimientos snack); Pepino holandés=7; Pepino corto=7; Mini pepino=7; Calabacín redondo=7; Berenjena listada=6; Berenjena morada=6; Calabaza violín=30d; Calabaza de bellota=30d; Calabaza espagueti=30d; Calabaza hokkaido=30d (potimarron); Patata violeta=30d; Patata roja=30d (patata red pontiac); Patata kennebec=30d; Cebolla babosa=21d; Cebolla francesa=30d; Cebolla tierna=7; Ajo pelado=14; Ajo picado=14 (ajo triturado en tarro); Jengibre en pasta=60; Lechuga larga=4; Lechuga little gem=6 (mini romana); Lechuga lollo rosso=3; Mezclum=3; Ensalada de canónigos y rúcula=3; Espinacas baby=3; Acelga roja=4; Kale troceada=5; Brócoli en floretes=4 (floretes de brocoli); Coliflor en floretes=4; Repollo cortado=5 (col troceada, ensalada de col); Coleslaw=5; Puerro baby=7; Espárrago triguero baby=4; Alcachofa de Tudela=6; Alcachofa limpia=3; Judía verde redonda=5; Judía verde fina=5 (judia francesa); Judía perona=5; Guisante lágrima=2; Habita baby fresca=3; Calçots=7 (calcots); Cardillo=4 (tagarnina); Espárrago de monte=3; Zanahoria morada=21; Zanahoria pelada=10; Remolacha cruda=21; Rabanito rosa=10; Champiñón blanco=5; Champiñón marrón=5 (champinon pardo); Champiñón laminado ecológico=3; Mini portobello=5; Seta king oyster=6 (seta de cardo king); Shiitake laminado=4; Hongos variados=4; Maitake=4; Seta shimeji marrón=6; Hierbabuena=6; Cebollino fresco=5; Perifollo=4; Mejorana=6; Ajedrea=7; Lechuga hidropónica=7; Verdura de hoja=4; Hojas de parra=3; Flor de calabacín=1; Wasabi=14
`,
  },
  {
    id: 'carne',
    nombre: 'Carne',
    categoria: 'carne',
    dias: 3,
    conservacion: 'nevera',
    datos: `
Filete de pollo empanado=2; Pechuga de pollo entera=2; Pechuga de pollo en dados=2 (pollo en tacos, tacos de pollo); Pollo en tiras=2 (tiras de pollo); Pollo marinado=3; Pollo al ajillo crudo=2; Muslitos de pollo=2; Alitas de pollo adobadas=3; Pollo ecológico=2; Pollo amarillo=2; Hamburguesa de pavo=2; Pavo en dados=2; Escalope de pavo=2; Filetes de pavo finos=2; Picada de pollo=1 (pollo picado); Hamburguesa de buey=2; Hamburguesa de vaca=2; Hamburguesa de cordero=2; Hamburguesa de ibérico=2; Hamburguesa de wagyu=2; Steak tartar=1 (steak tartare); Carpaccio=2; Ternera ecológica=3; Ternera gallega=3; Ternera de Ávila=3; Añojo=3 (filetes de anojo); Bistec=3 (bistecs); Escalope de ternera=3 (escalopes); Ternera para filetes=3; Lomo de vaca madurada=7 (vaca madurada); T-bone=4; Tomahawk=5; Flat iron=3; Costilla de ternera=3; Huesos de rodilla=4 (huesos de caldo); Tuétano=3; Lomo de cerdo en filetes=3 (filetes de lomo); Chuleta de aguja=3 (chuletas de aguja); Chuleta de lomo=3; Cinta de lomo entera=4; Solomillo ibérico=3; Costilla ibérica=3; Costillas en tira=3 (costillas de cerdo en tira); Costillas barbacoa=5 (costillas a la barbacoa crudas); Carne de cerdo picada=1; Cerdo en dados=3 (dados de cerdo); Cerdo para cocido=3; Morro de cerdo=3; Rabo de cerdo=3; Lengua de cerdo=2; Cordero de Aragón=3 (ternasco); Cordero segureño=3; Chuletas de palo=3 (chuletas de cordero de palo); Riñonada de cordero=2; Cordero troceado=3; Conejo de granja=2; Conejo troceado sin cabeza=2; Muslos de conejo=2; Lomo de conejo=2; Avestruz=3; Canguro=3; Bisonte=3; Cabra=3; Caballo=3 (carne de potro); Mollejas de cordero=1; Higaditos de pollo=1; Corazones de pollo=1; Patas de pollo=2; Cuellos de pollo=2; Caldo de huesos=4; Pelotas para cocido=2 (pelota de cocido)
`,
  },
  {
    id: 'pescado',
    nombre: 'Pescado',
    categoria: 'pescado',
    dias: 1,
    conservacion: 'nevera',
    datos: `
Lomo de merluza=1; Merluza de pincho=1; Merluza del Cantábrico=1; Filete de merluza sin espinas=1; Cola de merluza=1; Cogote de merluza=1; Kokotxas=1 (cocochas); Salmón en dados=1 (tacos de salmon); Salmón ahumado en lonchas=14; Carpaccio de salmón=3; Lubina de estero=2; Lubina salvaje=2; Dorada de piscifactoría=2; Lomo de atún=2; Atún en tataki=1 (tataki); Ventresca de atún fresca=2; Rodajas de emperador=2; Filetes de lenguado=1; Lenguado limpio=1; Gallo limpio=1; Pescadilla limpia=1; Pescadilla en rodajas=1; Merluza en rodajas=1; Filetes de lubina=2; Filetes de dorada=2; Bacalao skrei=2 (skrei); Bacalao en salazón desmigado=60 (bacalao desmigado); Cocochas de bacalao=1; Tripas de bacalao=30; Sardinas limpias=1; Boquerones limpios=1; Pescado para freír=1 (fritura de pescado); Pescado para paella=1; Rape limpio=2; Cola de rape=2; Cabeza de rape=1; Cabeza de merluza=1; Raya en aletas=1; Mero en rodajas=2; Atún rojo=2; Bonito en rodajas=2; Melva fresca=1; Pez mantequilla=2; Black cod=2 (bacalao negro); Tiburón=2 (marrajo, tintorera); Brótola=1; Faneca=1; Mojarra=1; Herrera=1
`,
  },
  {
    id: 'lacteos',
    nombre: 'Leche, yogures y postres',
    categoria: 'lacteos',
    dias: 7,
    conservacion: 'nevera',
    datos: `
Leche semidesnatada sin lactosa=90d; Leche desnatada sin lactosa=90d; Leche entera sin lactosa=90d; Leche de oveja=6; Leche ecológica=90d; Leche de pastoreo=90d; Leche A2=90d; Leche proteica=90d (leche alta en proteinas); Leche con café=90d (cafe con leche frio, cafe latte envasado); Café frío=90n (cafe helado, cafe en vaso); Batido proteico=90d; Leche de vaca fresca=5; Yogur de limón=21; Yogur de fresa=21; Yogur de coco=21; Yogur de plátano=21; Yogur de macedonia=21; Yogur de vainilla=21; Yogur de stracciatella=21; Yogur de mango=21; Yogur desnatado con frutas=21; Yogur 0%=21 (yogur 0); Yogur ecológico=21; Yogur de granja=21; Yogur artesano=14; Yogur con mermelada=21; Yogur infantil=21; Yogur bebible=21; Yogur kéfir=21; Kéfir de cabra=21; Mousse de yogur=21; Yogur helado=365c; Natillas de vainilla=21; Natillas caseras=4; Flan de queso=21; Flan casero=4; Crema pastelera=5 (crema pastelera casera); Arroz con leche casero=4; Leche frita=3; Tocino de cielo=21; Nata ligera=30; Nata para montar 35%=21; Nata agria=21; Mantequilla de cabra=45; Mantequilla ecológica=60; Mantequilla untable=45; Margarina light=60; Queso de untar light=21 (queso crema light); Queso de untar con finas hierbas=21; Bebida de soja sin azúcar=180d; Bebida de avena sin azúcar=180d; Bebida de almendra sin azúcar=180d; Bebida de anacardo=180d; Bebida de espelta=180d; Bebida de quinoa=180d; Bebida de soja con cacao=180d; Bebida de chufa=7 (horchata de chufa); Granizado de café=7
`,
  },
  {
    id: 'despensa',
    nombre: 'Arroz, pasta y legumbres',
    categoria: 'despensa',
    dias: 365,
    conservacion: 'despensa',
    datos: `
Arroz SOS=540; Arroz extra=540; Arroz de Calasparra=540 (calasparra); Arroz del Delta=540; Arroz negro=540; Arroz rojo=540; Arroz glutinoso=540; Arroz con setas preparado=365; Risotto preparado=365; Macarrones integrales=365; Espaguetis integrales=365; Spaghetti al huevo=540; Pasta al huevo=540; Fideos gruesos=540; Fideos cabellín=540 (cabello de angel pasta); Ditalini=540; Farfalle=540; Paccheri=540; Pappardelle=540; Gramigna=540; Macarrones sin gluten=365; Espaguetis sin gluten=365; Pasta de lentejas=365; Pasta de garbanzos=365; Pasta fresca de espinacas=21n; Tortellini de carne=21n; Raviolis de queso=21n; Raviolis de setas=21n; Gnocchi de patata=60; Fideos udon=180 (udon); Fideos soba=365 (soba); Fideos de soja=540; Vermicelli de arroz=540; Cuscús integral=365; Cuscús de verduras preparado=365; Quinoa roja=540; Quinoa negra=540; Quinoa precocida=180; Lentejas castellanas=540; Lentejas verdinas=540; Lentejas cocidas en tarro=730; Garbanzos pedrosillanos=540; Garbanzo lechoso=540; Garbanzos de Fuentesaúco=540; Alubia de Tolosa=540; Alubia canela=540; Alubia riñón=540; Verdinas=540; Garrofón=365 (judion de la granja seco); Fréjoles=540; Soja verde=540 (mungo); Soja amarilla=540; Lupino=365; Harina de avena=180; Harina de trigo sarraceno=180; Harina de coco=180; Harina de yuca=270; Harina de maíz precocida=270 (harina pan, para arepas); Masa de maíz=270 (masa harina); Copos de espelta=365; Copos de centeno=365; Salvado de trigo=180; Proteína de guisante=365
`,
  },
  {
    id: 'dulces',
    nombre: 'Dulces, galletas y desayuno',
    categoria: 'despensa',
    dias: 270,
    conservacion: 'despensa',
    datos: `
Miel de eucalipto=730; Miel de azahar=730; Miel de brezo=730; Miel de bosque=730; Miel de castaño=730; Miel cruda=730; Jalea real=365n; Polen=365; Sirope de dátil=365; Eritritol=730; Xilitol=730; Azúcar de coco=730; Mermelada de frambuesa=365; Mermelada de arándanos=365; Mermelada de albaricoque=365; Mermelada de higo=365; Mermelada de ciruela=365; Mermelada de tomate=365; Mermelada sin azúcar=180; Crema de pistacho=270; Crema de anacardo=270; Crema de cacao sin aceite de palma=270; Cacao a la taza=540; Café descafeinado soluble=730; Café de tueste natural=365; Café mezcla=365; Café torrefacto=365; Café ecológico=365; Café en monodosis=365; Achicoria soluble=730; Cebada soluble=730; Matcha=365 (te matcha); Té rojo=730 (pu erh); Té blanco=730; Té chai=730 (chai); Rooibos=730; Tila=730; Valeriana=730; Menta poleo=730; Cereales de miel=270; Cereales rellenos=270; Copos de avena con chocolate=270; Cereales sin azúcar=270; Cereales infantiles=270; Galletas sin azúcar=270; Galletas sin gluten=270; Galletas de avena=270; Galletas de jengibre=270; Galletas de coco=270; Galletas de canela=270; Galletas danesas=365 (lata de galletas); Rosquilletas=180; Picos integrales=180; Tortitas de arroz con chocolate=270; Tortitas de maíz=270; Gofres envasados=60; Croissants rellenos envasados=45; Brownies envasados=60; Bizcocho envasado=90; Sobaos envasados=60; Rosquillas envasadas=90; Tejas=90 (tejas de almendra); Carquiñolis=180; Lenguas de gato=180; Cocadas=60; Huesitos=180; Bombones de licor=180; Torta imperial=365; Turrón de yema=180; Turrón de coco=180; Turrón de praliné=180; Guirlache=365; Barquillos de chocolate=270; Chocolate con naranja=365; Chocolate sin azúcar=365; Chocolate con leche sin lactosa=365; Chocolate al 85%=540; Chocolate con avellanas=365; Chocolate para postres=540; Mini chocolatinas=270; Pastillas de chocolate=270 (lacasitos, smarties); Gominolas sin azúcar=365; Caramelos sin azúcar=730; Gelatinas de frutas=365 (frutas de gelatina); Chuches de regaliz=365; Fresas de gominola=365
`,
  },
  {
    id: 'bebidas',
    nombre: 'Bebidas',
    categoria: 'bebida',
    dias: 365,
    conservacion: 'despensa',
    datos: `
Agua de coco=270; Agua con sabor=270 (agua saborizada); Agua alcalina=730; Refresco de té=270; Refresco de limón sin azúcar=270; Refresco de naranja sin azúcar=270; Refresco de cola sin cafeína=270; Refresco de pomelo=270; Refresco de manzana=270; Root beer=270; Bebida de cebada=365; Zumo de mandarina=270; Zumo de pomelo=270; Zumo de arándanos=270 (cranberry); Zumo de mango=270; Zumo de granada=270; Zumo de zanahoria=270; Zumo verde=5n (zumo detox); Zumo de limón=365 (zumo de limon embotellado); Concentrado de zumo=365; Batido de café=90; Cerveza negra=180 (stout); Cerveza IPA=120 (ipa); Cerveza de trigo=180; Cerveza lager=180; Cerveza sin gluten=180; Cerveza con alcohol 0,0 tostada=180; Vino ecológico=730; Vino verdejo=365; Vino albariño=365; Vino de Rioja=730 (rioja); Vino Ribera del Duero=730 (ribera); Vino de crianza=730 (crianza); Vino reserva=1095; Vino joven=365; Vino espumoso=730; Lambrusco=365; Vino sin alcohol=365; Txakoli=365; Clarete=365; Sidra espumosa=365; Mistela=730; Ratafía=1825; Ron añejo=1825; Ron blanco=1825; Ginebra rosa=1825; Whisky escocés=1825 (scotch); Bourbon=1825; Licor de manzana=1825; Licor de melocotón=1825; Mezcal=1825; Absenta=1825; Aguardiente=1825; Crema de alcohol=730; Calimocho=270
`,
  },
  {
    id: 'mundo',
    nombre: 'Cocina del mundo',
    categoria: 'despensa',
    dias: 365,
    conservacion: 'despensa',
    datos: `
Salsa de soja dulce=730 (kecap manis); Salsa hoisin=365 (hoisin); Salsa de chile dulce=365 (salsa chili dulce); Pasta de curry rojo=365 (curry rojo); Pasta de curry verde=365 (curry verde); Pasta de curry amarillo=365; Curry korma=365; Salsa tikka masala=365 (tikka masala); Gochujang=365; Sambal oelek=365 (sambal); Harissa=365; Pasta de wasabi=365; Jengibre encurtido=365 (gari, jengibre para sushi); Vinagre de sushi=730; Mirin=730; Sake=730; Aceite de chile=365 (aceite picante); Salsa ponzu=365 (ponzu); Salsa yakisoba=365; Salsa tonkatsu=365; Dashi=730 (caldo dashi); Alga kombu=730; Bonito seco=365 (katsuobushi); Wakame=730; Arroz para sushi japonés=540; Pan rallado japonés=180; Leche de coco light=730; Salsa de cacahuete=365 (salsa satay); Fideos de arroz anchos=540; Papel de arroz vietnamita=730; Pasta de tamarindo=365 (tamarindo); Hojas de curry=180; Cardamomo=730; Fenogreco=730; Mostaza en grano=730; Comino negro=730; Asafétida=730; Pasta de jengibre y ajo=180n; Chutney de mango=365 (chutney); Pan naan envasado=30; Papadum=365 (papadums); Lentejas dal=540 (dal); Ghee indio=180; Paneer envasado=21n; Frijoles refritos=730 (frijoles refritos en lata); Jalapeños en vinagre=730; Chipotle en adobo=730 (chipotle); Salsa taquera=365; Salsa de chile=365; Totopos de maíz=150; Tostadas de maíz=180; Kit de fajitas=270 (kit fajitas, kit tacos); Sazonador de fajitas=730; Mole=365 (mole poblano); Arepas=7n; Harina de mandioca=365 (farofa); Dulce de guayaba=365; Yerba mate=365 (mate); Chimichurri=365; Ají amarillo=365 (pasta de aji); Rocoto=365; Choclo=365 (maiz peruano); Quinoa inflada=270; Tahini blanco=365; Za'atar=730 (zaatar); Sumac=730 (zumaque); Bulgur fino=365; Hojas de parra rellenas=730 (dolmas); Halva=365 (halva de sesamo); Baklava=30 (baklava); Melaza de granada=730; Agua de rosas=730; Agua de azahar=730; Garbanzos tostados=180; Couscous marroquí=365; Ras el hanout marroquí=730; Limón confitado=365 (limon en salmuera); Pesto rojo=180; Ñoquis rellenos=60; Mortadela de Bolonia=10n; Prosciutto=30n; Coppa=30n; Speck=30n; Nduja=60n; Tapenade=365; Sobrasada de Mallorca IGP=60n; Chucrut alemán=365; Salchichas alemanas=21n; Pepinillos agridulces=730; Arenque marinado=60n (arenques); Salmón gravlax=10n (gravlax); Tarama=21n (taramasalata); Tzatziki=7n (tzatziki); Feta griega=21n; Pita griega=5; Kimchi coreano=60n; Tteok=30n (pastel de arroz coreano); Edamame congelado=365c; Gyozas de verdura=180c; Bao=180c (pan bao); Siu mai=180c; Mochi=60c (mochis); Tofu ahumado=21n; Natto=10n
`,
  },
];
