/** Lote de enero 2027: pizzas, desayunos, cenas ligeras, arroces y legumbres. Formato en ../formatoRecetas.ts. */

/** Desayunos y meriendas (se leen como grupo «dulces»). */
export const NUEVAS_DESAYUNOS = `
Tostadas de pan integral con tomate y jamón|10|pan:0.25 tomate jamon:30 ~aceite ~sal|Tuesta el pan. / Ralla el tomate y úntalo. / Pon el jamón y un hilo de aceite.
Tostadas con queso fresco y tomate|8|pan:0.25 queso-fresco:60 tomate ~aceite ~oregano ~sal|Tuesta el pan. / Pon el queso fresco en lonchas y el tomate en rodajas. / Aliña con aceite, sal y orégano.
Tostadas con requesón, miel y nueces|8|pan:0.25 requeson:80 miel:1:cda nueces:15|Tuesta el pan. / Unta el requesón. / Termina con miel y nueces picadas.
Tostadas de aguacate con tomate cherry|10|pan:0.25 aguacate:0.5 tomate-cherry:60 limon:0.25 ~aceite ~sal|Machaca el aguacate con limón y sal. / Úntalo en el pan tostado. / Pon los cherry en mitades.
Tostadas de salmón ahumado y queso de untar|8|pan-molde:2:rebanadas salmon-ahumado:40 queso-untar:30|Tuesta el pan. / Unta el queso. / Cubre con el salmón.
Tostadas de sobrasada y miel|5|pan:0.25 sobrasada:30 miel:1:cda|Tuesta el pan. / Unta la sobrasada. / Añade un hilo de miel.
Tostada de plátano y canela|5|pan-molde:2:rebanadas platano:0.5 mantequilla:10 ~canela|Tuesta el pan con mantequilla. / Pon el plátano en rodajas. / Espolvorea canela.
Tostadas de mermelada y requesón|5|pan:0.25 requeson:60 mermelada:1:cda|Tuesta el pan. / Unta el requesón. / Pon la mermelada encima.
Tostada de hummus y pepino|8|pan:0.25 hummus:50 pepino:0.25 ~pimenton ~aceite|Tuesta el pan. / Unta el hummus. / Cubre con pepino fino y pimentón.
Huevos revueltos con tostada|10|huevo pan:0.25 mantequilla:10 ~sal|Bate los huevos con sal. / Cuájalos a fuego bajo con mantequilla, removiendo. / Sirve con el pan tostado.
Huevo a la plancha con pan tostado|8|huevo:1 pan:0.25 ~aceite ~sal|Tuesta el pan. / Haz el huevo a la plancha con poco aceite. / Sirve encima del pan.
Sándwich mixto|10|pan-molde:2:rebanadas jamon-york:30 queso-lonchas:1:lonchas mantequilla:10|Monta el sándwich con jamón y queso. / Unta mantequilla por fuera. / Dóralo en la sartén por los dos lados.
Bocadillo de tortilla francesa|10|pan:0.25 huevo ~aceite ~sal|Bate los huevos con sal. / Cuaja una tortilla fina. / Métela en el pan.
Yogur griego con fresas y avena|5|yogur-griego fresas:80 avena:20 miel:1:cda|Pon el yogur en un bol. / Añade las fresas troceadas y la avena. / Termina con miel.
Yogur con kiwi y almendras|5|yogur kiwi almendras:15|Pela y trocea el kiwi. / Mézclalo con el yogur. / Añade las almendras.
Bol de kéfir con arándanos|5|kefir:200:ml arandanos:60 avena:20|Pon el kéfir en un bol. / Añade arándanos y avena. / Deja reposar 2 min y come.
Avena con leche y manzana|10|avena:40 leche:200 manzana:0.5 ~canela|Calienta la leche con la avena 5 min removiendo. / Añade la manzana rallada. / Espolvorea canela.
Gachas de avena con plátano y cacao|10|avena:40 leche:200 platano:0.5 cacao:1:cda|Cuece la avena en la leche 5 min. / Añade el cacao. / Sirve con el plátano en rodajas.
Overnight oats de mango|5|avena:40 yogur leche:100 mango:0.25|Mezcla avena, yogur y leche. / Déjalo en la nevera toda la noche. / Por la mañana añade el mango en dados.
Pudin de avena y cacao|5|avena:40 leche:150 cacao:1:cda miel:1:cda|Mezcla todo en un tarro. / Déjalo en la nevera toda la noche. / Remueve y sirve frío.
Batido de fresa y plátano|5|leche:250 fresas:80 platano:0.5|Lava las fresas. / Tritura todo con la leche. / Sirve frío.
Batido de melocotón y yogur|5|melocoton yogur leche:150|Pela el melocotón. / Tritúralo con el yogur y la leche. / Sirve frío.
Batido de cacao y avena|5|leche:250 cacao:1:cda avena:20 platano:0.5|Tritura todo. / Si queda espeso, añade más leche. / Sirve frío.
Smoothie de kiwi y espinacas|5|kiwi espinacas:30 platano:0.5 leche:200|Pela el kiwi y el plátano. / Tritura con las espinacas y la leche. / Sirve enseguida.
Smoothie de frambuesa y yogur|5|frambuesas:80 yogur leche:100 miel:1:cda|Tritura las frambuesas con el yogur. / Añade leche y miel. / Sirve frío.
Zumo de naranja y fresa|5|naranja:2 fresas:60|Exprime las naranjas. / Tritura las fresas con el zumo. / Sirve enseguida.
Tortitas de avena y plátano sin azúcar|15|avena:40 platano huevo:1 ~canela ~aceite|Tritura avena, plátano y huevo. / Haz tortitas pequeñas en la sartén. / Espolvorea canela.
Tortitas con arándanos|20|~harina:60:g leche:100 huevo:1 arandanos:50 ~levadura ~azucar ~aceite|Mezcla harina, leche, huevo, azúcar y levadura. / Añade los arándanos. / Haz tortitas en la sartén untada.
Crepes de jamón y queso|20|~harina:60:g leche:150 huevo:1 jamon-york:40 queso-lonchas:2:lonchas ~aceite ~sal|Haz la masa con harina, leche, huevo y sal. / Cuaja crepes finos. / Rellena con jamón y queso y dóblalos.
Bizcocho de avena y manzana|50|avena:60 manzana huevo:1 yogur ~levadura ~canela ~aceite|Tritura la avena. / Mezcla con huevo, yogur, manzana rallada, canela y levadura. / Hornea 35 min a 180 °C.
Magdalenas de yogur|35|~harina:80:g yogur huevo:1 ~azucar:50:g ~aceite ~levadura|Bate huevo y azúcar. / Añade yogur, aceite, harina y levadura. / Reparte en moldes y hornea 18 min a 190 °C.
Muffins de plátano y chocolate|35|~harina:80:g platano huevo:1 chocolate:30 ~azucar ~levadura ~aceite|Machaca el plátano. / Mezcla con huevo, aceite, azúcar, harina y levadura. / Añade el chocolate y hornea 20 min a 180 °C.
Granola casera|30|avena:60 almendras:20 miel:2:cda pasas:15 ~aceite ~canela|Mezcla avena, almendras, miel, aceite y canela. / Hornea 20 min a 160 °C removiendo a mitad. / Añade las pasas al enfriar.
Pan con aceite y azúcar|5|pan:0.25 ~aceite ~azucar|Tuesta el pan. / Riega con aceite. / Espolvorea azúcar.
Pan con tomate y aceite de desayuno|5|pan:0.25 tomate:0.5 ~aceite ~sal|Tuesta el pan. / Frota el tomate. / Aliña con aceite y sal.
Tostada francesa con fresas|15|pan-molde:2:rebanadas huevo:1 leche:80 fresas:60 ~canela ~azucar ~aceite|Bate huevo, leche y canela. / Empapa el pan y dóralo. / Sirve con fresas y un poco de azúcar.
Cuajada con nueces y miel|3|requeson:100 nueces:15 miel:1:cda|Pon el requesón en un cuenco. / Añade nueces. / Termina con miel.
Fruta con yogur y granada|5|yogur granada:0.25 pera:0.5|Desgrana la granada. / Trocea la pera. / Mezcla con el yogur.
Macedonia de invierno|10|naranja manzana platano kiwi ~azucar|Pela y trocea toda la fruta. / Mezcla con el zumo de la naranja. / Deja reposar 10 min en la nevera.
Plátano con crema de cacahuete|3|platano crema-cacahuete:1:cda|Pela el plátano. / Córtalo a lo largo. / Unta la crema de cacahuete.
`;

/** Pizzas, cenas ligeras, arroces, legumbres y otros. */
export const NUEVAS = `
Pizza de jamón york y queso|30|masa-pizza tomate-frito:80 jamon-york:60 mozzarella:100 ~oregano|Extiende la masa. / Cubre con tomate, mozzarella y jamón. / Hornea 12 min a 230 °C y termina con orégano.
Pizza de pollo y pimiento|30|masa-pizza tomate-frito:80 pollo:120 pimiento:0.5 mozzarella:100 ~oregano ~aceite|Saltea el pollo en tiras. / Extiende la masa y cubre con tomate, queso, pollo y pimiento. / Hornea 12 min a 230 °C.
Pizza de champiñones y bacon|30|masa-pizza tomate-frito:80 champinones:100 bacon:50 mozzarella:100|Lamina los champiñones. / Cubre la masa con tomate, queso, champiñón y bacon. / Hornea 12 min a 230 °C.
Pizza de chorizo y pimiento verde|30|masa-pizza tomate-frito:80 chorizo:50 pimiento-verde:0.5 mozzarella:100|Corta el chorizo fino. / Monta la pizza con tomate, queso, chorizo y pimiento. / Hornea 12 min a 230 °C.
Pizza de espinacas y queso de cabra|30|masa-pizza espinacas:80 queso-cabra:60 mozzarella:60 nueces:15 ~aceite|Saltea las espinacas 1 min. / Cubre la masa con mozzarella, espinacas y queso de cabra. / Hornea 12 min a 230 °C y añade nueces.
Pizza de berenjena y tomate|35|masa-pizza berenjena:0.5 tomate-frito:80 mozzarella:100 ~oregano ~aceite|Asa la berenjena en rodajas finas. / Monta la pizza con tomate, queso y berenjena. / Hornea 12 min a 230 °C.
Pizza de atún y aceitunas|30|masa-pizza tomate-frito:80 atun aceitunas:30 mozzarella:100 ~oregano|Escurre el atún. / Monta la pizza con tomate, queso, atún y aceitunas. / Hornea 12 min a 230 °C.
Pizza de salmón ahumado y rúcula|25|masa-pizza mozzarella:80 salmon-ahumado:60 rucula:20 ~aceite|Hornea la masa con la mozzarella 10 min a 230 °C. / Al sacarla, pon el salmón. / Termina con rúcula y aceite.
Pizza de calabacín y cebolla|30|masa-pizza calabacin:0.5 cebolla:0.5 tomate-frito:80 mozzarella:100|Corta el calabacín y la cebolla finos. / Monta la pizza. / Hornea 14 min a 220 °C.
Pizza de salchichas|30|masa-pizza tomate-frito:80 salchichas mozzarella:100 ~oregano|Corta las salchichas en rodajas. / Monta la pizza con tomate, queso y salchicha. / Hornea 12 min a 230 °C.
Pizza de sobrasada y miel|25|masa-pizza mozzarella:100 sobrasada:50 miel:1:cda|Cubre la masa con mozzarella y trocitos de sobrasada. / Hornea 12 min a 230 °C. / Termina con un hilo de miel.
Pizza de huevo y jamón|30|masa-pizza tomate-frito:80 jamon:40 huevo:2 mozzarella:80|Monta la pizza con tomate, queso y jamón. / Hornea 8 min a 230 °C. / Casca los huevos encima y hornea 5 min más.
Pizza de tortilla de trigo|15|tortilla-trigo:2 tomate-frito:60 mozzarella:80 jamon-york:40 ~oregano|Pon las tortillas en una bandeja. / Cubre con tomate, queso y jamón. / Hornea 8 min a 220 °C.
Pizza de pan pita|15|pan-pita:2 tomate-frito:60 mozzarella:80 champinones:60 ~oregano|Cubre los panes con tomate. / Añade queso y champiñón. / Hornea 8 min a 220 °C.
Pizza de coliflor|40|coliflor:300 huevo:1 parmesano:20 tomate-frito:60 mozzarella:80 ~oregano|Tritura la coliflor cruda y escúrrela bien. / Mezcla con huevo y parmesano, extiende y hornea 15 min a 220 °C. / Cubre con tomate y queso y hornea 8 min más.
Pizza de patata y cebolla|35|masa-pizza patata:1 cebolla:0.5 mozzarella:80 ~romero ~aceite ~sal|Corta la patata muy fina. / Cubre la masa con queso, patata y cebolla. / Hornea 18 min a 220 °C con romero.
Pizza de pera y queso azul|30|masa-pizza pera:1 queso-azul:50 mozzarella:60 nueces:15|Lamina la pera. / Cubre la masa con mozzarella, pera y queso azul. / Hornea 12 min a 230 °C y añade nueces.
Pizza de pesto y tomate cherry|25|masa-pizza pesto:2:cda tomate-cherry:100 mozzarella:100|Unta la masa con pesto. / Añade queso y cherry en mitades. / Hornea 12 min a 230 °C.
Pizza de carne picada|35|masa-pizza carne-picada:120 tomate-frito:80 cebolla:0.5 mozzarella:100 ~oregano ~aceite|Dora la carne con la cebolla. / Monta la pizza con tomate, carne y queso. / Hornea 12 min a 230 °C.
Pizza de verduras asadas|40|masa-pizza pimiento:0.5 calabacin:0.5 cebolla:0.5 tomate-frito:80 mozzarella:100 ~aceite|Asa las verduras en tiras 15 min. / Monta la pizza. / Hornea 12 min a 230 °C.
Crema de calabacín y puerro|30|calabacin puerro patata:0.5 ~aceite ~sal|Pocha el puerro. / Añade calabacín, patata y agua justa. / Cuece 20 min y tritura.
Crema de zanahoria y naranja|30|zanahoria:3 cebolla:0.5 naranja:1 ~aceite ~sal|Pocha la cebolla. / Añade zanahoria y agua y cuece 20 min. / Tritura con el zumo de naranja.
Crema de champiñones|25|champinones:250 cebolla:0.5 leche:150 ~aceite ~sal|Pocha la cebolla. / Añade los champiñones 5 min y cubre con agua. / Cuece 10 min, añade la leche y tritura.
Crema de coliflor|30|coliflor:400 cebolla:0.5 leche:150 ~nuez ~aceite ~sal|Pocha la cebolla. / Cuece la coliflor con agua 15 min. / Tritura con la leche y nuez moscada.
Crema de brócoli y queso|25|brocoli:300 patata:0.5 queso-lonchas:2:lonchas ~aceite ~sal|Cuece brócoli y patata 15 min. / Tritura con el queso. / Ajusta de sal.
Crema de espárragos verdes|25|esparragos:250 patata:0.5 cebolla:0.5 ~aceite ~sal|Pocha la cebolla. / Añade espárragos troceados y patata y cubre con agua. / Cuece 15 min y tritura.
Crema de puerros|30|puerro:2 patata:1 leche:100 ~aceite ~sal|Pocha los puerros. / Añade patata y agua y cuece 20 min. / Tritura con la leche.
Sopa de verduras con fideos|30|zanahoria puerro apio:0.5 fideos:40 ~aceite ~sal|Corta las verduras pequeñas. / Cuécelas 20 min en agua con sal. / Añade los fideos 5 min.
Sopa de pollo y verduras|40|pollo:150 zanahoria puerro fideos:40 ~sal|Cuece el pollo con las verduras 25 min. / Desmenuza el pollo. / Añade los fideos y cuece 5 min.
Sopa de miso con tofu|15|tofu:100 cebolleta:0.5 soja:1:cda ~caldo|Calienta el caldo sin que hierva. / Añade el tofu en dados y la soja. / Sirve con cebolleta picada.
Ensalada de tomate, atún y cebolla|10|tomate:2 atun cebolla-morada:0.25 ~aceite ~vinagre ~sal|Corta el tomate en gajos y la cebolla fina. / Añade el atún. / Aliña.
Ensalada de lentejas con verduras|15|lentejas:60 tomate pimiento:0.25 cebolla-morada:0.25 ~aceite ~vinagre ~sal|Usa lentejas cocidas y escurridas. / Pica las verduras pequeñas. / Mezcla y aliña.
Ensalada de garbanzos con atún|10|garbanzos:60 atun tomate cebolla-morada:0.25 ~aceite ~vinagre ~sal|Escurre los garbanzos cocidos. / Añade tomate, cebolla y atún. / Aliña.
Ensalada de quinoa y aguacate|20|quinoa:60 aguacate:0.5 tomate-cherry:80 limon:0.5 ~aceite ~sal|Cuece la quinoa 12 min y enfríala. / Añade aguacate y cherry. / Aliña con limón y aceite.
Ensalada de pollo y manzana|15|pollo:150 manzana lechuga:0.5 nueces:15 yogur:0.5 ~sal|Haz el pollo a la plancha y córtalo. / Mezcla con lechuga, manzana y nueces. / Aliña con yogur y sal.
Ensalada de espinacas, fresa y queso de cabra|10|espinacas:60 fresas:80 queso-cabra:50 nueces:15 ~aceite ~vinagre|Lava las espinacas. / Añade fresas y queso de cabra. / Aliña y termina con nueces.
Ensalada de pepino y yogur|10|pepino:1 yogur ~ajo ~aceite ~sal|Corta el pepino en dados. / Mezcla con yogur, ajo y sal. / Riega con aceite.
Ensalada tibia de setas|15|setas:200 lechuga:0.5 ~ajo ~aceite ~vinagre ~sal|Saltea las setas con ajo. / Ponlas sobre la lechuga. / Aliña.
Ensalada de endibias, naranja y nueces|10|endibia:2 naranja nueces:15 ~aceite ~sal|Separa las hojas de endibia. / Añade la naranja en gajos. / Aliña y añade nueces.
Ensalada de remolacha y queso fresco|10|remolacha:1 queso-fresco:60 rucula:20 ~aceite ~vinagre ~sal|Corta la remolacha cocida en dados. / Mezcla con rúcula y queso. / Aliña.
Tortilla de champiñones|15|huevo:3 champinones:150 ~aceite ~sal|Saltea los champiñones. / Bate los huevos con sal y añádelos. / Cuaja la tortilla.
Tortilla de espárragos trigueros|15|huevo:3 esparragos:150 ~aceite ~sal|Saltea los espárragos troceados. / Añade los huevos batidos. / Cuaja la tortilla.
Tortilla de atún y tomate|15|huevo:3 atun tomate ~aceite ~sal|Saltea el tomate en dados. / Añade el atún y los huevos batidos. / Cuaja.
Tortilla de jamón y queso|10|huevo:3 jamon-york:40 queso-lonchas:1:lonchas ~aceite ~sal|Bate los huevos. / Cuaja la tortilla y rellena con jamón y queso. / Dóblala y sirve.
Revuelto de espinacas y queso fresco|10|huevo:3 espinacas:100 queso-fresco:50 ~aceite ~sal|Saltea las espinacas. / Añade los huevos y el queso en dados. / Remueve hasta que cuaje.
Huevos al plato con tomate|20|huevo:2 tomate-frito:150 jamon:30 ~aceite|Pon el tomate en una cazuelita. / Casca los huevos y añade el jamón. / Hornea 10 min a 200 °C.
Huevos rellenos de atún|20|huevo:4 atun mayonesa:2:cda ~pimenton|Cuece los huevos 10 min. / Mezcla las yemas con atún y mayonesa. / Rellena las claras y espolvorea pimentón.
Calabacín relleno de atún|35|calabacin atun tomate-frito:60 queso:30|Vacía el calabacín y asa las barcas 10 min. / Mezcla la pulpa con atún y tomate. / Rellena, pon queso y gratina 10 min.
Berenjena asada con miel|35|berenjena miel:1:cda ~aceite ~sal|Corta la berenjena en rodajas. / Ásala con aceite y sal 25 min a 200 °C. / Riega con miel.
Champiñones al ajillo|15|champinones:250 ~ajo ~perejil ~guindilla ~aceite ~sal|Lamina el ajo y dóralo con la guindilla. / Añade los champiñones y saltea 6 min. / Termina con perejil.
Espárragos a la plancha con huevo|15|esparragos:200 huevo:2 ~aceite ~sal|Haz los espárragos a la plancha. / Fríe o escalfa los huevos. / Sirve juntos.
Judías verdes con jamón|25|judias-verdes:250 jamon:40 ~ajo ~aceite ~sal|Cuece las judías 10 min. / Saltea ajo y jamón. / Añade las judías y mezcla.
Coles de Bruselas salteadas con bacon|20|coles-bruselas:250 bacon:40 ~aceite ~sal|Cuece las coles 6 min y pártelas. / Dora el bacon. / Saltea las coles con el bacon.
Brócoli salteado con ajo y almendras|15|brocoli:300 almendras:15 ~ajo ~aceite ~sal|Cuece el brócoli 3 min. / Saltéalo con ajo laminado. / Añade almendras.
Wok de verduras con soja|15|zanahoria calabacin:0.5 pimiento:0.5 cebolla:0.5 soja:2:cda ~aceite|Corta las verduras en tiras. / Saltéalas a fuego fuerte 5 min. / Añade la soja.
Wok de pollo con verduras|20|pollo:250 pimiento:0.5 cebolla:0.5 brocoli:100 soja:2:cda ~aceite|Saltea el pollo en tiras. / Añade las verduras 5 min. / Termina con soja.
Merluza al vapor con limón|15|merluza:300 limon:0.5 ~aceite ~perejil ~sal|Cuece la merluza al vapor 7 min. / Aliña con aceite, limón y perejil. / Sirve enseguida.
Lenguado a la plancha con ensalada|15|lenguado:2:filete lechuga:0.5 tomate ~aceite ~sal|Haz el lenguado a la plancha 2 min por lado. / Prepara la ensalada. / Sirve juntos.
Salmón a la plancha con espárragos|20|salmon esparragos:200 ~aceite ~sal|Haz los espárragos a la plancha. / Marca el salmón 3 min por lado. / Sirve juntos.
Dorada a la sal|40|dorada:2:filete ~sal:500:g|Cubre la dorada limpia con sal gruesa humedecida. / Hornea 25 min a 200 °C. / Rompe la costra y sirve.
Bacalao con pisto|30|bacalao:300 calabacin:0.5 pimiento:0.5 tomate-frito:100 cebolla:0.5 ~aceite ~sal|Haz un pisto con las verduras y el tomate. / Pon el bacalao encima. / Cuece tapado 8 min.
Sardinas a la plancha|15|sardinas:300 limon:0.5 ~sal ~aceite|Sala las sardinas. / Hazlas a la plancha 2 min por lado. / Sirve con limón.
Boquerones en vinagre|20|boquerones:250 ~vinagre ~ajo ~perejil ~aceite ~sal|Limpia los boquerones y congélalos 5 días antes. / Cúbrelos de vinagre con sal 4 horas. / Escúrrelos y aliña con ajo, perejil y aceite.
Calamares a la plancha|15|calamar:300 limon:0.5 ~ajo ~perejil ~aceite ~sal|Corta los calamares en anillas. / Hazlos a la plancha fuerte 3 min. / Aliña con ajo, perejil y limón.
Gambas al ajillo|10|gambas:250 ~ajo ~guindilla ~aceite ~sal|Calienta aceite con ajo laminado y guindilla. / Añade las gambas peladas. / Cocina 2 min y sirve.
Mejillones al vapor|15|mejillones:500 limon:0.5 ~laurel|Limpia los mejillones. / Cuécelos tapados con laurel hasta que se abran. / Sirve con limón.
Pechuga de pollo a la plancha con pimientos|20|pollo:300 pimiento:1 ~aceite ~sal|Asa los pimientos en tiras. / Haz el pollo a la plancha. / Sirve juntos.
Pavo al limón|20|pavo:300 limon:1 ~ajo ~aceite ~sal|Dora el pavo en filetes. / Añade ajo y el zumo del limón. / Reduce 2 min.
Brochetas de pavo y piña|25|pavo:300 pina:100 pimiento:0.5 ~aceite ~sal|Corta pavo, piña y pimiento en dados. / Ensártalos. / Hazlos a la plancha 8 min.
Arroz con costillas|60|arroz:160 costillas:300 pimiento:0.5 tomate ~ajo ~pimenton ~azafran ~aceite ~sal|Dora las costillas. / Sofríe pimiento, ajo y tomate con pimentón. / Añade agua, azafrán y el arroz y cuece 18 min.
Arroz con verduras|40|arroz:160 alcachofa:2 judias-verdes:100 pimiento:0.5 tomate ~pimenton ~aceite ~sal|Sofríe las verduras. / Añade tomate y pimentón. / Agrega agua y arroz y cuece 18 min.
Arroz con conejo|60|arroz:160 conejo:400 pimiento:0.5 tomate ~ajo ~romero ~aceite ~sal|Dora el conejo. / Sofríe pimiento, ajo y tomate. / Añade agua, romero y arroz y cuece 18 min.
Arroz con bacalao|45|arroz:160 bacalao:200 pimiento:0.5 tomate ~ajo ~pimenton ~aceite ~sal|Sofríe pimiento, ajo y tomate. / Añade el bacalao desmigado y el pimentón. / Agrega agua y arroz y cuece 18 min.
Arroz con calamares|45|arroz:160 calamar:250 cebolla:0.5 tomate ~ajo ~pimenton ~aceite ~sal|Dora los calamares. / Sofríe cebolla, ajo y tomate. / Añade agua y arroz y cuece 18 min.
Arroz meloso de setas|40|arroz:160 setas:250 cebolla:0.5 parmesano:30 ~vino ~aceite ~sal ~caldo|Pocha la cebolla con las setas. / Añade el arroz y el vino. / Ve añadiendo caldo 18 min y termina con parmesano.
Arroz con pollo al horno|60|arroz:160 pollo-entero:400 tomate patata:1 ~ajo ~pimenton ~aceite ~sal|Dora el pollo. / Ponlo en una fuente con el arroz, tomate, patata y pimentón. / Cubre con agua y hornea 25 min a 200 °C.
Arroz a banda|45|arroz:160 gambas:150 tomate ~ajo ~pimenton ~aceite ~sal ~caldo|Sofríe ajo, tomate y pimentón. / Añade el arroz y el caldo de pescado. / Cuece 18 min y sirve con las gambas.
Arroz negro con calamar|50|arroz:160 calamar:250 cebolla:0.5 tomate ~ajo ~aceite ~sal ~caldo|Sofríe cebolla, ajo y calamar. / Añade el tomate y la tinta. / Agrega arroz y caldo y cuece 18 min.
Arroz con leche de coco y verduras|30|arroz:140 coco:200:ml zanahoria pimiento:0.5 ~curry ~sal|Saltea las verduras con curry. / Añade el arroz y la leche de coco con agua. / Cuece 18 min.
Arroz salteado con huevo|15|arroz:140 huevo:2 guisantes:60 soja:2:cda ~aceite|Usa arroz cocido frío. / Saltéalo con los guisantes. / Añade los huevos batidos y la soja.
Arroz con atún y tomate|25|arroz:140 atun tomate-frito:100 ~aceite ~sal|Cuece el arroz. / Calienta el tomate con el atún. / Mezcla y sirve.
Risotto de calabaza|40|arroz:160 calabaza:250 cebolla:0.5 parmesano:30 ~vino ~aceite ~sal ~caldo|Pocha la cebolla con la calabaza. / Añade el arroz y el vino. / Ve añadiendo caldo 18 min y termina con parmesano.
Risotto de espárragos|40|arroz:160 esparragos:200 cebolla:0.5 parmesano:30 ~vino ~aceite ~sal ~caldo|Pocha la cebolla. / Añade el arroz y el vino y ve añadiendo caldo. / Añade los espárragos a los 10 min y termina con parmesano.
Lentejas con arroz|50|lentejas:120 arroz:60 cebolla pimiento:0.5 ~pimenton ~laurel ~aceite ~sal|Sofríe cebolla y pimiento. / Añade las lentejas, pimentón, laurel y agua y cuece 30 min. / Añade el arroz los últimos 15 min.
Lentejas con calabaza|50|lentejas:140 calabaza:200 cebolla zanahoria ~pimenton ~aceite ~sal|Sofríe cebolla y zanahoria. / Añade lentejas, calabaza, pimentón y agua. / Cuece 35 min.
Lentejas con costillas|70|lentejas:140 costillas:250 zanahoria cebolla ~pimenton ~laurel ~aceite ~sal|Dora las costillas. / Sofríe cebolla y zanahoria con pimentón. / Añade lentejas, laurel y agua y cuece 45 min.
Lentejas con verduras y curry|45|lentejas:140 zanahoria calabacin:0.5 tomate coco:100:ml ~curry ~aceite ~sal|Sofríe las verduras con curry. / Añade lentejas, tomate y agua y cuece 30 min. / Termina con la leche de coco.
Dal de lentejas rojas|30|lentejas-rojas:140 cebolla tomate ~curry ~ajo jengibre:5:g ~aceite ~sal|Sofríe cebolla, ajo y curry. / Añade lentejas, tomate y agua. / Cuece 20 min hasta que se deshagan.
Garbanzos con bacalao|50|garbanzos:140 bacalao:150 espinacas:100 cebolla ~pimenton ~aceite ~sal|Sofríe la cebolla con pimentón. / Añade los garbanzos cocidos y agua. / Agrega bacalao y espinacas y cuece 10 min.
Garbanzos con langostinos|40|garbanzos:140 langostinos:150 cebolla tomate ~ajo ~pimenton ~aceite ~sal|Sofríe cebolla, ajo y tomate. / Añade los garbanzos cocidos y agua y cuece 15 min. / Añade los langostinos 3 min.
Garbanzos salteados con chorizo|15|garbanzos:140 chorizo:50 pimiento:0.5 ~aceite|Dora el chorizo. / Añade el pimiento y los garbanzos cocidos. / Saltea 5 min.
Garbanzos con calabaza y curry|40|garbanzos:140 calabaza:200 cebolla coco:100:ml ~curry ~aceite ~sal|Sofríe la cebolla con curry. / Añade calabaza, garbanzos y agua y cuece 20 min. / Termina con la leche de coco.
Potaje de garbanzos y acelgas|60|garbanzos:140 acelgas:200 patata:1 cebolla ~pimenton ~ajo ~aceite ~sal|Sofríe cebolla y ajo con pimentón. / Añade garbanzos, patata y agua y cuece 30 min. / Añade las acelgas 10 min.
Alubias blancas con almejas|50|alubias:140 almejas:200 cebolla ~ajo ~perejil ~aceite ~sal|Sofríe cebolla y ajo. / Añade las alubias cocidas y agua y cuece 15 min. / Añade las almejas hasta que se abran.
Alubias con verduras|50|alubias:140 zanahoria pimiento:0.5 puerro ~pimenton ~aceite ~sal|Sofríe las verduras. / Añade las alubias cocidas, pimentón y agua. / Cuece 20 min.
Alubias rojas con arroz|50|alubias-rojas:120 arroz:60 cebolla pimiento:0.5 ~comino ~aceite ~sal|Sofríe cebolla y pimiento con comino. / Añade las alubias cocidas y agua y cuece 15 min. / Sirve con el arroz cocido.
Chili de alubias|45|alubias-rojas:140 carne-picada:150 tomate-frito:150 cebolla ~comino ~pimenton ~guindilla ~aceite ~sal|Dora la carne con la cebolla. / Añade tomate, especias y alubias. / Cuece 20 min.
Chili vegetal|40|alubias-rojas:140 maiz:80 pimiento tomate-frito:150 cebolla ~comino ~pimenton ~aceite ~sal|Sofríe cebolla y pimiento. / Añade tomate, alubias, maíz y especias. / Cuece 20 min.
Ensalada de alubias blancas|10|alubias:120 tomate pimiento:0.25 cebolla-morada:0.25 ~aceite ~vinagre ~sal|Escurre las alubias cocidas. / Pica las verduras. / Mezcla y aliña.
Hummus de garbanzos casero|10|garbanzos:150 limon:0.5 sesamo:1:cda ~ajo ~comino ~aceite ~sal|Tritura garbanzos cocidos con limón, sésamo, ajo y comino. / Añade aceite hasta que quede cremoso. / Sirve con pimentón.
Falafel al horno|40|garbanzos:150 cebolla:0.5 ~ajo ~perejil ~comino ~harina ~aceite ~sal|Tritura los garbanzos cocidos con cebolla, ajo, perejil y comino. / Forma bolitas con un poco de harina. / Hornea 20 min a 200 °C.
Hamburguesas de lentejas|40|lentejas:150 zanahoria cebolla:0.5 avena:30 ~comino ~aceite ~sal|Tritura las lentejas cocidas con zanahoria, cebolla y avena. / Forma hamburguesas. / Dóralas en la sartén.
Tacos de alubias|20|alubias-rojas:140 tortitas-maiz:6 aguacate:0.5 tomate ~comino ~sal|Calienta las alubias con comino. / Calienta las tortillas. / Rellena con alubias, aguacate y tomate.
Quinoa con verduras salteadas|25|quinoa:120 calabacin:0.5 pimiento:0.5 cebolla:0.5 ~aceite ~sal|Cuece la quinoa 12 min. / Saltea las verduras. / Mezcla.
Cuscús con verduras y garbanzos|25|cuscus:120 garbanzos:80 calabacin:0.5 zanahoria ~comino ~aceite ~sal|Hidrata el cuscús con agua caliente 5 min. / Saltea las verduras con comino. / Mezcla con los garbanzos.
Bulgur con tomate y pepino|20|bulgur:120 tomate pepino:0.5 limon:0.5 ~perejil ~aceite ~sal|Hidrata el bulgur. / Pica tomate, pepino y perejil. / Mezcla y aliña con limón.
Polenta con setas|30|polenta:100 setas:200 parmesano:20 ~ajo ~aceite ~sal|Cuece la polenta 5 min removiendo. / Saltea las setas con ajo. / Sirve la polenta con las setas y parmesano.
Fideos con costillas|50|fideos:160 costillas:250 tomate pimiento:0.5 ~pimenton ~aceite ~sal|Dora las costillas. / Sofríe pimiento y tomate con pimentón. / Añade agua y los fideos y cuece 10 min.
Macarrones con atún y tomate|20|pasta atun tomate-frito:120 ~oregano|Cuece la pasta. / Calienta el tomate con el atún. / Mezcla y añade orégano.
Espaguetis con gambas y calabacín|20|pasta gambas:150 calabacin:0.5 ~ajo ~guindilla ~aceite ~sal|Cuece la pasta. / Saltea ajo, guindilla, calabacín y gambas. / Mezcla.
Pasta con brócoli y ajo|20|pasta brocoli:200 parmesano:20 ~ajo ~aceite ~sal|Cuece la pasta con el brócoli los últimos 4 min. / Saltea ajo en aceite. / Mezcla y añade parmesano.
Pasta con atún y pimientos del piquillo|20|pasta atun pimientos-piquillo:4:ud nata:80 ~sal|Cuece la pasta. / Tritura los piquillos con la nata. / Mezcla con el atún y la pasta.
Ñoquis con pesto|15|gnocchi:400 pesto:2:cda parmesano:20|Cuece los ñoquis hasta que floten. / Escúrrelos. / Mezcla con pesto y parmesano.
Lasaña de calabacín|60|lasana:6:placas calabacin carne-picada:200 tomate-frito:150 queso:60 ~aceite ~sal|Dora la carne con tomate. / Monta capas de placas, calabacín en láminas y carne. / Cubre con queso y hornea 30 min a 190 °C.
Quesadillas de pollo|15|tortilla-trigo:2 pollo:150 queso-lonchas:2:lonchas pimiento:0.25|Saltea el pollo con el pimiento. / Rellena las tortillas con pollo y queso. / Dóralas por los dos lados.
Wrap de atún y lechuga|10|tortilla-trigo:2 atun lechuga:0.25 tomate mayonesa:1:cda|Mezcla el atún con mayonesa. / Reparte en las tortillas con lechuga y tomate. / Enróllalas.
Bocadillo de calamares|20|pan:0.5 calamar:250 ~harina ~aceite ~sal|Enharina las anillas de calamar. / Fríelas. / Rellena el pan.
Hamburguesa de pollo casera|25|pollo:250 pan-hamburguesa:2 lechuga:0.25 tomate ~ajo ~sal ~aceite|Pica el pollo con ajo y sal. / Forma hamburguesas y hazlas a la plancha. / Monta con lechuga y tomate.
Sándwich de pollo y aguacate|10|pan-molde:4:rebanadas pollo:120 aguacate:0.5 lechuga:0.25|Haz el pollo a la plancha en tiras. / Machaca el aguacate. / Monta los sándwiches.
Pollo al curry con arroz basmati|35|pollo:300 cebolla coco:150:ml arroz:140 ~curry ~aceite ~sal|Dora el pollo en dados. / Añade cebolla y curry. / Cubre con leche de coco 10 min y sirve con arroz.
Pollo en salsa de champiñones|35|pollo:300 champinones:200 nata:100 ~ajo ~aceite ~sal|Dora el pollo. / Saltea ajo y champiñones. / Añade la nata y cuece 8 min.
Albóndigas de pollo en salsa|50|pollo:300 huevo:1 cebolla tomate-frito:150 ~panrallado ~ajo ~aceite ~sal|Pica el pollo con huevo, ajo y pan rallado. / Forma albóndigas y dóralas. / Cuécelas en la salsa de cebolla y tomate 15 min.
Cerdo con pimientos|30|cerdo:300 pimiento:1 pimiento-verde:1 cebolla:0.5 ~ajo ~aceite ~sal|Dora el cerdo en tiras. / Añade los pimientos y la cebolla. / Saltea 10 min.
Lomo a la plancha con ensalada|15|cerdo:300 lechuga:0.5 tomate ~aceite ~sal|Haz el lomo a la plancha. / Prepara la ensalada. / Sirve juntos.
Ternera salteada con verduras|20|ternera:250 pimiento:0.5 cebolla:0.5 brocoli:100 soja:2:cda ~aceite|Saltea la ternera en tiras a fuego fuerte. / Añade las verduras. / Termina con soja.
Estofado de ternera con patatas|90|ternera-guiso:400 patata:2 zanahoria cebolla ~vino ~laurel ~aceite ~sal|Dora la carne. / Sofríe cebolla y zanahoria y añade el vino. / Cubre con agua, cuece 60 min y añade las patatas 20 min.
Albóndigas en salsa de almendras|60|carne-picada:300 huevo:1 almendras:30 cebolla ~panrallado ~ajo ~azafran ~aceite ~sal|Forma las albóndigas y dóralas. / Haz una salsa con cebolla, almendras y azafrán. / Cuece las albóndigas en la salsa 15 min.
`;
