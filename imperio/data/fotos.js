// Fotografías reales de Wikimedia Commons: [pie, autor, licencia, archivo, ancho, alto]
const FOTOS = {
"ajedrez": ["Partidas de ajedrez al aire libre","Jorge Royan","CC BY-SA 3.0","Paris_-_Playing_chess_at_the_Jardins_du_Luxembourg_-_2955.jpg",
1100,
733
],
"almacen": ["Un almacén logístico","Jandrinov","Dominio público","Pallet_racks.jpg",
480,
640
],
"ambulante": ["Un puesto de fruta en la calle","Nalbarian","CC BY-SA 4.0","Street_vendor's_mobile_stall_in_India.jpg",
897,
1100
],
"amodei": ["Dario Amodei, cofundador de Anthropic, en TechCrunch Disrupt 2023","TechCrunch","CC BY 2.0","Dario_Amodei_at_TechCrunch_Disrupt_2023_01.jpg",
1100,
733
],
"applepark": ["Apple Park, la sede de Apple en California","Daniel L. Lu","Dominio público","Aerial_view_of_Apple_Park_dllu.jpg",
1100,
735
],
"awotona": ["Tope Awotona en la conferencia Collision","Collision Conf","CC BY 2.0","Tope_Awotona,_June_2022,_Enercare_Centre,_CNE_-_SZ9_1364_(52167112892).jpg",
1100,
691
],
"barco": ["Un carguero de contenedores en puerto","kees torn","CC BY-SA 2.0","MAERSK_MC_KINNEY_MÖLLER_&_MARSEILLE_MAERSK_(48694054418).jpg",
1100,
558
],
"bezos": ["Jeff Bezos","Steve Jurvetson","CC BY 2.0","Jeff_Bezos'_iconic_laugh.jpg",
954,
1100
],
"bezos2": ["La casa de Bellevue con el garaje donde empezó Amazon","SounderBruce","CC BY-SA 4.0","Amazon's_founding_site_in_Bellevue,_Washington_-_exterior.jpg",
1100,
828
],
"bezos3": ["Las esferas de Amazon en Seattle","SounderBruce","CC BY-SA 4.0","Amazon_Spheres_from_6th_Avenue,_April_2020.jpg",
1100,
730
],
"biblioteca": ["Una biblioteca pública","Tiia Monto","CC BY-SA 4.0","Tampere_City_Library_interior_3.jpg",
1100,
432
],
"bici": ["Mecánico ajustando una bicicleta","Andrew Dressel","CC BY-SA 3.0","Bike_mechanic_at_a_local_bike_shop.jpg",
312,
388
],
"billetes": ["Billetes antiguos de un dólar","Osama Shukir Muhammed Amin FRCP","CC BY-SA 4.0","US_one-dollar_banknotes,_collected_in_Zimbabwe_in_2015._Used_as_local_currency._On_display_at_the_British_Museum_in_London.jpg",
934,
1100
],
"blakely": ["Sara Blakely","Gillian Zoe Segal","CC BY-SA 4.0","Sara_Blakely.jpg",
710,
1024
],
"blakely2": ["Una prenda moldeadora de Spanx","Tobias Maier","CC BY-SA 3.0","Spanx_Shaping_Pantyhose_Super_Control_Sheers_top_front.jpg",
923,
1100
],
"bloomberg": ["Michael Bloomberg","Gage Skidmore","CC BY-SA 3.0","Michael_Bloomberg_by_Gage_Skidmore.jpg",
828,
1100
],
"bloomberg2": ["Una terminal de Bloomberg","Travis Wise","CC BY 2.0","Bloomberg_Terminal_Museum.jpg",
1100,
816
],
"bolsa": ["Operadores en la Bolsa de Nueva York, en 1963","Thomas J. O'Halloran","Dominio público","NY_stock_exchange_traders_floor_LC-U9-10548-6.jpg",
1100,
729
],
"bolsa2": ["La Bolsa de Nueva York","Jeffrey Zeldman","CC BY 2.0","New_York_Stock_Exchange_Facade_2015.jpg",
733,
1100
],
"btc": ["Una instalación de minería de bitcoin en Mirabel, Canadá","MikeBogosian","CC BY-SA 4.0","Argo_Blockchain_Mirabel_Facility.jpg",
1100,
825
],
"buffett": ["Warren Buffett en 2015","USA International Trade Administration","Dominio público","Warren_Buffett_at_the_2015_SelectUSA_Investment_Summit_(cropped).jpg",
818,
1090
],
"buffett2": ["Buffett en el anuario de su instituto, 1947","Woodrow Wilson High School, Washington D. C","Dominio público","Warren_Buffett's_Senior_Yearbook_photo.jpg",
392,
480
],
"buffett3": ["Buffett con Kathy Ireland y Bill Gates en la junta de Berkshire de 2015","Jon Carrasco","CC BY-SA 4.0","Kathy_Ireland,_Warren_Buffett_and_Bill_Gates_at_the_2015_Berkshire_Hathaway_Shareholders_Meeting.jpg",
1042,
703
],
"cafe": ["El Café de Flore, en París","Arnaud 25","Dominio público","Café_de_Flore.jpg",
1024,
768
],
"caja": ["Una caja registradora antigua","Biser Todorov","CC BY 4.0","Old_National_Cash_Register.jpg",
700,
1100
],
"carnegie": ["Andrew Carnegie hacia 1913","Theodore C. Marceau","Dominio público","Andrew_Carnegie,_by_Theodore_Marceau_(cropped)_(2).jpg",
878,
1100
],
"carnegie2": ["La primera biblioteca Carnegie, en Dunfermline","Kilnburn","Uso libre con atribución","Carnegie_Library,_Dunfermline.jpg",
825,
1100
],
"carnegie3": ["La casa donde nació Carnegie, en Escocia","Kilnburn","Uso libre con atribución","Birthplace_of_Andrew_Carnegie,_Dunfermline.jpg",
1100,
825
],
"cdmx": ["Paseo de la Reforma, Ciudad de México","Gobierno CDMX","CC0","Sobrevuelos_CDMX_IMG_5982_(39488832615).jpg",
1100,
733
],
"cerdito": ["Una alcancía","GeorgHH","Dominio público","Sparschwein_Haspa02.jpg",
1061,
1079
],
"chang": ["Una tienda de Forever 21","Raysonho","CC0","Forever21DenverPavilions2.jpg",
1100,
733
],
"codigo": ["Un armario de servidores","Jfreyre","CC BY-SA 3.0","Rack001.jpg",
825,
1100
],
"collison": ["Patrick Collison","JD Lasica","CC BY 2.0","Patrick_Collison_(cropped).jpg",
824,
1100
],
"collison2": ["La antigua sede de Stripe en South San Francisco","Coolcaesar","CC BY-SA 4.0","Stripe_Headquarters.jpg",
1100,
669
],
"correr": ["Correr por la mañana","Mike Baird","CC BY 2.0","Girls_jog_along_Morro_Strand_State_Beach.jpg",
1100,
733
],
"crash29": ["Wall Street el día del pánico de 1929","Gobierno de Estados Unidos","Dominio público","Crowd_outside_nyse.jpg",
718,
1024
],
"cuaderno": ["Páginas de un cuaderno escrito a mano","Homonihilis","Dominio público","Written_in_moleskine.JPG",
1100,
912
],
"cupcake": ["Cupcakes recién hechos","Marc-Lautenbacher","CC BY-SA 4.0","Cupcakes,_chocolate_and_strawberry_flavour.jpg",
1100,
774
],
"datos": ["Un centro de datos de Amazon en Oregón","Tedder","CC BY-SA 4.0","Amazon_AWS_us-west-2_morrow_east_AZ_01.jpg",
1100,
733
],
"dyson": ["James Dyson","Eva Rinaldi","CC BY-SA 2.0","James_Dyson_in_February_2013.jpg",
733,
1100
],
"dyson2": ["Una de las primeras aspiradoras Dyson","Arpingstone","Dominio público","Dyson.cleaner.dc07.arp.jpg",
472,
1100
],
"ek": ["Daniel Ek","Lukasz Kobus/European Commission","CC BY 4.0","Daniel_Ek_EC_2025_(cropped).jpg",
825,
1100
],
"ek2": ["Las oficinas de Spotify","Goombah","CC0","Spotify_HK_Stockholm.jpg",
825,
1100
],
"empire": ["El Empire State desde el aire","Sam Valadi","Dominio público","Empire_State_Building_(aerial_view).jpg",
733,
1100
],
"faulkner": ["Judy Faulkner","JeffreyWTong","CC BY 4.0","Judith_Faulkner_2025.png",
1000,
1000
],
"faulkner2": ["El campus de Epic en Verona, Wisconsin","Epic Systems","CC BY-SA 3.0","Epic_Systems_Corporation_Office.jpg",
500,
271
],
"fed": ["El edificio de la Reserva Federal, en Washington","AgnosticPreachersKid","CC BY-SA 3.0","Marriner_S._Eccles_Federal_Reserve_Board_Building.jpg",
1100,
610
],
"fotografo": ["Un fotógrafo trabajando","Zach Catanzareti Photo","CC BY 2.0","Photographer_(48010186141).jpg",
1100,
634
],
"fruta": ["Un mercado de verduras","Aaronyoung777","CC BY 4.0","Sisio's_Fruit_&_Produce_at_Pike_Place_Market_(2015).jpg",
1100,
1100
],
"galperin": ["Marcos Galperin","Gobierno argentino","CC BY 4.0","GalperinandMilei_(cropped).jpg",
332,
442
],
"galperin2": ["Edificio de Mercado Libre en Buenos Aires","Fernando Martello","CC BY-SA 4.0","Mercadolibre_edificio_saavedra.jpg",
1100,
825
],
"google": ["La sede de Google en Mountain View","Runner1928","CC BY-SA 3.0","Googleplex_central_courtyard.jpg",
1100,
764
],
"holmes": ["Elizabeth Holmes en 2014","Max Morse, TechCrunch","CC BY 2.0","Elizabeth_Holmes_2014_(cropped_2).jpg",
593,
791
],
"honda": ["Soichiro Honda","Zaikai Kenkyusho","Dominio público","Honda_Souichiro_zaikai_1964.jpg",
401,
490
],
"hormuz": ["El portaaviones Eisenhower cruzando el estrecho de Ormuz (foto de archivo)","U.S. Navy","Dominio público","CVN_69_transits_the_Strait_of_Hormuz_(28465403076).jpg",
1100,
676
],
"huang": ["Jensen Huang","Anderseidesvik","CC BY-SA 4.0","Jensen_Huang_Stanford_2026-04-30_010_(cropped).jpg",
826,
1100
],
"huang2": ["El campus de Nvidia visto desde el aire","Dicklyon","CC BY-SA 4.0","Nvidia_campus_aerial.jpg",
825,
1025
],
"huang3": ["Jensen Huang en Taiwán","NVIDIA Taiwan","CC BY 2.0","Jensen_Huang_at_Computex_Taipei_20160531a.jpg",
1100,
734
],
"huang4": ["Jensen Huang declara ante el Senado de Estados Unidos, el 3 de diciembre de 2026","Senado de Estados Unidos","Dominio público","Jensen_Huang_testifying_before_the_COMMITTEE_ON_BANKING,_HOUSING,_AND_URBAN_AFFAIRS_(3_December_2026).jpg",
1100,
619
],
"imperial": ["Las oficinas de Imperial Brands en Bristol","Neil Owen","CC BY-SA 2.0","Imperial_Brands_offices,_Bristol.jpg",
1100,
814
],
"jobs": ["Steve Jobs en 2010","Matthew Yohe","CC BY-SA 3.0","Steve_Jobs_Headshot_2010_(cropped_6).jpg",
826,
1100
],
"jobs2": ["La casa de Los Altos con el garaje donde empezó Apple","Mathieu Thouvenin","CC BY-SA 2.0","Apple_Garage.jpg",
1100,
733
],
"jobs3": ["Steve Jobs con el Macintosh, en 1984","Bernard Gotfryd","Dominio público","Steve_Jobs_and_Macintosh_computer,_January_1984,_by_Bernard_Gotfryd_-_edited.jpg",
747,
1100
],
"jugo": ["Un puesto de jugos","Basile Morin","CC BY-SA 4.0","Juice_bar_selling_oranges,_red_apples_and_other_fruits,_Clarke_Quay_MRT_station,_Singapore.jpg",
1100,
517
],
"kamprad": ["Ingvar Kamprad","Sandra Baqirjazid, Gobierno de Suecia","CC BY 2.0","Ingvar_Kamprad_Haparanda_June_2010.jpg",
468,
631
],
"kamprad2": ["IKEA Kungens Kurva, en Estocolmo, 1965","Autor desconocido","Dominio público","Ikea_Kungen_1965a.jpg",
935,
1100
],
"knight": ["Phil Knight","Department of Defense","Dominio público","Phil_Knight_at_White_House_event_1996_(cropped).png",
233,
253
],
"knight2": ["Phil Knight con su entrenador y socio, Bill Bowerman","University of Oregon","Dominio público","Knight_and_Bowerman.jpg",
1100,
1067
],
"knight3": ["Corredores de la Universidad de Oregón en 1958. Knight es el segundo por la derecha","University of Oregon","Dominio público","Track_runners_1958_-_Phil_Knight_second_from_right.jpg",
1100,
631
],
"koum": ["Jan Koum","Tech.eu Photostream","CC BY 2.0","Jan_Koum_-_Whatsapp_-_4_Years_from_Now_(12791516533).jpg",
801,
1068
],
"lauder": ["Estée Lauder aplica un producto a una clienta, en 1966","Bill Sauro, World Telegram","Dominio público","Estee_Lauder_NYWTS.jpg",
883,
1100
],
"lauder2": ["Mostradores de cosmética de Estée Lauder","Pear285","CC0","Estée_Lauder_MYER_Sydney_City_2013.jpg",
821,
1100
],
"lavado": ["Un lavadero de coches","J, Seattle (Flickr)","CC BY-SA 2.0","Self-service_car_wash_in_Seattle,_Washington.jpg",
1100,
825
],
"lehman": ["La sede de Lehman Brothers en Nueva York","David Shankbone","CC BY-SA 3.0","Lehman_Brothers_Times_Square_by_David_Shankbone.jpg",
825,
1100
],
"lemann": ["Jorge Paulo Lemann","Fundação Estudar","CC BY 3.0","Jorge_Paulo_Lemann_em_fevereiro_de_2012.png",
561,
478
],
"libro": ["Un libro de cuentas antiguo","Andreas Praefcke","Dominio público","Hauptbuch_Hochstetter_vor_1828.jpg",
1100,
578
],
"likashing": ["Li Ka-shing en Stanford","EdTech Stanford University School of Medicine","CC BY 2.0","Li_Ka_Shing.jpg",
869,
1100
],
"likashing2": ["El Cheung Kong Center, en Hong Kong","Baycrest","CC BY-SA 2.5","Cheung_Kong_Center.jpg",
825,
1100
],
"limonada": ["Un puesto de verdura y limonada en una carretera de Georgia, años setenta","Al Stephenson","Dominio público","YOUNGSTER_MANS_A_ROADSIDE_STAND_SELLING_SQUASH,_CUCUMBERS_AND_LEMONADE_ON_SIMS_ROAD_AND_GEORGIA_HIGHWAY_356_AT..._-_NARA_-_557757.jpg",
1100,
745
],
"lopes": ["El MIT, donde estudió Luana Lopes Lara","Nick Allen","CC BY-SA 4.0","MIT_Main_Campus_aerial.jpg",
1100,
733
],
"manhattan": ["El sur de Manhattan","Rhododendrites","CC BY-SA 4.0","Lower_Manhattan_from_Governors_Island_with_a_fishing_boat_(46294p).jpg",
1100,
502
],
"manos": ["Un acuerdo cerrado con un apretón de manos","Cpl. Paula M. Fitzgerald, USMC","Dominio público","Handshake.jpg",
1100,
694
],
"maquina": ["Una máquina expendedora de dulces antigua","Minnesota Historical Society","CC BY-SA 2.0","CandiesVendingMachine1952.jpg",
686,
1007
],
"masiyiwa": ["Strive Masiyiwa","Kathi Walther Bouma","Dominio público","Strive_Masiyawa,_Africa_Leadership_Academy,_Nairobi,_Kenya,_2019_(cropped).jpg",
825,
1100
],
"mercadillo": ["Un mercado de segunda mano","Wgreaves","CC BY-SA 4.0","Vendor_display_at_Brooklyn_Flea.jpg",
1100,
733
],
"mercor": ["El rascacielos 181 Fremont, en San Francisco, la ciudad de Mercor","Dead.rabbit","CC BY-SA 4.0","181_Fremont.jpg",
825,
1100
],
"metahq": ["La sede de Meta en Menlo Park","LPS.1","CC0","Meta_Platforms_Headquarters_Menlo_Park_California.jpg",
1100,
733
],
"movil": ["La evolución del teléfono móvil","Jojhnjoy","Dominio público","Mobile_Phone_Evolution_1992_-_2014.jpg",
1012,
1100
],
"musk": ["Elon Musk","Gage Skidmore","CC BY-SA 4.0","Elon_Musk_(3x4_close_cropped).jpg",
825,
1100
],
"nayar": ["Bombay, la ciudad donde creció Falguni Nayar y donde fundó Nykaa","Rutiknatekar","CC BY-SA 4.0","Mumbai_Bandra-Worli_Sea_Link.jpg",
1100,
825
],
"nvidia": ["El campus de Nvidia en Santa Clara","Dicklyon","CC BY-SA 4.0","Nvidia_campus_aerial.jpg",
825,
1025
],
"nyc": ["Nueva York desde el aire","Daniele Pieroni","CC BY-SA 2.0","Luchtfoto_van_Lower_Manhattan.jpg",
1100,
733
],
"obreros": ["Obreros almorzando en una viga del Rockefeller Center, 1932","Charles C. Ebbets (atribuida)","Dominio público","Lunch_atop_a_Skyscraper_-_Charles_Clyde_Ebbets.jpg",
1100,
865
],
"oprah": ["Oprah Winfrey","aphrodite-in-nyc (Flickr)","CC BY 2.0","Oprah_in_2014.jpg",
829,
1100
],
"oprah2": ["Los estudios donde se grababa The Oprah Winfrey Show, en Chicago","Wasted Time R","CC BY 3.0","Harpo_Studios_Oprah_Marquee.jpg",
1100,
1046
],
"oro": ["Un lingote de oro","Szaaman","Dominio público","Gold_bullion_2.jpg",
912,
684
],
"ortega": ["Una tienda Zara","Ajay Suresh","CC BY 2.0","Zara_Storefront_(48155639387).jpg",
1100,
688
],
"ortega2": ["Interior de una tienda Zara","EuroJohn","Dominio público","Zara-salesdesk.jpg",
1100,
736
],
"palomitas": ["Palomitas recién hechas","HeatherLion","CC BY-SA 3.0","Popcorn_up_close_salted_and_air_popped.jpg",
1100,
822
],
"pan": ["Una panadería","THOR","CC BY 2.0","Bakery_sales_counter_in_Paris.jpg",
1100,
728
],
"parados": ["Personas sin empleo se manifiestan durante la Gran Depresión","Autor desconocido","Dominio público","UnemployedMarch.jpg",
439,
580
],
"perkins": ["Melanie Perkins","Melanie Perkins","CC BY-SA 2.0","M_Perkins.jpg",
733,
1100
],
"perros": ["Paseo de perros en un parque","revolution cycle","CC BY 2.0","Dog_walker_-_Buenos_Aires.jpg",
1100,
825
],
"petroleo": ["Una bomba de petróleo en Texas","Eric Kounce TexasRaiser","Dominio público","West_Texas_Pumpjack.JPG",
1100,
825
],
"pets": ["La marioneta de Pets.com, símbolo de la burbuja de internet","Atomic Taco","CC BY-SA 2.0","Pets.com_Sock_Puppet_(12935451763).jpg",
733,
1100
],
"read": ["Brattleboro, Vermont, el pueblo de Ronald Read","Quintin Soloviev","CC BY 4.0","Brattleboro,_VT_downtown_aerial_view.jpg",
1100,
733
],
"read2": ["La biblioteca Brooks de Brattleboro hacia 1905. Read le dejó 1,2 millones de dólares","Autor desconocido","Dominio público","Brooks_Library_Brattleboro_VT_1905_DetroitPubCo_(cropped).jpg",
958,
763
],
"rihanna": ["Rihanna","SIGMA","CC BY 3.0","Rihanna_Fenty_2018.png",
651,
867
],
"rihanna2": ["Fenty Beauty en un escaparate de Sephora","Paul VanDerWerf","CC BY 2.0","Fenty_Beauty_(24990039168).jpg",
1100,
584
],
"rihanna3": ["La casa de la infancia de Rihanna en Bridgetown","Ulises Icardi","CC BY-SA 4.0","Casa_donde_vivió_Rihanna,_a_pocos_metros_del_puerto_de_Bridgetown.jpg",
1100,
764
],
"rockefeller": ["John D. Rockefeller","Scientific American, 1907","Dominio público","Portrait_of_J._D._Rockefeller.jpg",
803,
1100
],
"rockefeller2": ["Pozos de petróleo en Pensilvania, siglo XIX","Autor desconocido","Dominio público","Earlyoilfield.jpg",
560,
432
],
"rockefeller3": ["Rockefeller a los dieciocho años","Autor desconocido","Dominio público","John_D._Rockefeller_aged_18_-_Project_Gutenberg_eText_17090-crop.jpg",
632,
882
],
"ropa": ["Un puesto de objetos usados","Gzzz","CC BY-SA 4.0","Second-hand_stall_Ueno_Park.jpg",
1100,
733
],
"sbf": ["Sam Bankman-Fried","Cointelegraph","CC BY 3.0","Sam_Bankman-Fried_(cropped).png",
826,
1100
],
"sbf2": ["El estadio de Miami cuando se llamaba FTX Arena","Gatorfan252525","CC BY-SA 4.0","FTX_Arena_During_A_Miami_Heat_Playoff_Game.jpg",
825,
1100
],
"schultz": ["Howard Schultz","Gage Skidmore","CC BY-SA 3.0","Howard_Schultz_by_Gage_Skidmore.jpg",
771,
1100
],
"schultz2": ["Pike Place Market, en Seattle, donde nació Starbucks","Daniel Schwen","CC BY-SA 4.0","Pike_Place_Market_Seattle.jpg",
1100,
758
],
"sd": ["Santo Domingo","Desox7x","CC0","View_of_Los_Cacicazgos_Area,_Santo_Domingo.jpg",
1100,
495
],
"serigrafia": ["Impresión de una camiseta con serigrafía","Ahmad Ali Karim","CC0","Screen_printing_demonstration_at_TEDxUTM.jpg",
1100,
733
],
"servitje": ["Las oficinas de Bimbo en Barcelona","Truffle123","CC BY-SA 4.0","Grupo-bimbo.jpg",
1100,
619
],
"slim": ["Carlos Slim","Secretaría de Cultura Ciudad de México","CC BY 2.0","Carlos_Slim_(45680472234)_(cropped).jpg",
785,
1100
],
"slim2": ["El Museo Soumaya, en Ciudad de México, creado por Carlos Slim","Diego Delso","CC BY-SA 4.0","Museo_Soumaya,_Ciudad_de_México,_México,_2015-07-18,_DD_12.JPG",
1100,
1004
],
"starship": ["El despegue de un cohete Starship de SpaceX","Steve Jurvetson","CC BY 2.0","SpaceX_Starship_ignition_during_IFT-5.jpg",
1028,
1100
],
"super": ["Un supermercado en San Martín de los Andes","MewMeowth","CC BY-SA 4.0","La_Anonima_San_Martin_de_los_Andes_3.jpg",
1100,
705
],
"supercub": ["La primera Honda Super Cub, de 1958","Mj-bird","CC BY-SA 3.0","Honda_super_cub,_1st_Gen._1958,_Left_side.jpg",
1100,
825
],
"taller": ["Un taller lleno de herramientas","Tom Murphy VII","Dominio público","EWM_shop_2007.jpg",
1100,
733
],
"tesla": ["La fábrica de Tesla en Texas","Larry D. Moore","CC BY 4.0","Gigafactory_Texas_Building_1_June_2022.jpg",
1100,
619
],
"tsmc": ["Una fábrica de chips de TSMC en Taiwán","曾 成訓","CC BY 2.0","TSMC_Global_R＆D_Center_at_night.jpg",
1100,
734
],
"tulipan": ["Campos de tulipanes en Países Bajos","Rodrigo Argenton","CC BY 3.0","Dutch_Tulips_(209942087).jpeg",
1100,
733
],
"tutor": ["Una clase particular en la India","Ikshya","CC BY 4.0","Private_Tuition_in_India.jpg",
825,
1100
],
"ulukaya": ["Hamdi Ulukaya","Benjamin Applebaum","Dominio público","Hamdi_Ulukaya,_official_portrait,_Homeland_Security_Council.jpg",
850,
1100
],
"ulukaya2": ["La fábrica de Chobani en el estado de Nueva York","Dclemens1971","CC BY 4.0","Chobani_dairy_plant.jpg",
1100,
367
],
"universidad": ["La estatua Alma Mater de la Universidad de Columbia","Another Believer","CC BY-SA 3.0","Columbia_University,_NYC_(June_2014)_-_09.JPG",
825,
1100
],
"velez": ["David Vélez en Web Summit Río","Web Summit Rio","CC BY 2.0","SAM_5134_(cropped).jpg",
820,
1100
],
"velez2": ["David Vélez durante una entrevista","Web Summit Rio","CC BY 2.0","Web_Summit_Rio_2023_-_1169_(52863175994).jpg",
1100,
733
],
"video": ["Un operador de cámara","Fvvdge","CC BY-SA 4.0","Videographer-using-DSLR.jpg",
1100,
734
],
"vivero": ["Plantones de albaricoque en un vivero","Shuhrataxmedov","CC BY-SA 3.0","Nursery_of_apricot_seedlings.jpg",
1100,
619
],
"vonahn": ["Luis von Ahn","EneasMx","CC BY-SA 4.0","Wikimania_2015_-_Day_2_(18)_(cropped).jpg",
825,
1100
],
"vonahn2": ["Duolingo en un teléfono","Renardo la vulpo","Dominio público","Duolingo,_mem-referenco,_1.jpeg",
689,
1100
],
"walker": ["Madam C. J. Walker hacia 1914","Addison N. Scurlock","Dominio público","Madam_C._J._Walker_by_Addison_N._Scurlock.jpg",
747,
1100
],
"walker2": ["Madam C. J. Walker al volante de su coche","Autor desconocido","Dominio público","MadameCJWalkerdrivingautomoblie.png",
643,
491
],
"walker3": ["La empresa de Madam C. J. Walker en Indianápolis","Autor desconocido","Dominio público","Madam_CJ_Walker_Manufacturing_Company,_Indianapolis,_Indiana_(1911).jpg",
498,
385
],
"wall": ["Wall Street, Nueva York","Vlad Lazarenko","CC BY-SA 3.0","Wall_Street_Sign_(1-9).jpg",
1100,
733
],
"walton": ["Sam Walton en 1992","George Bush Presidential Library","Dominio público","Sam_Walton_(1992_2)_(cropped).jpg",
508,
683
],
"walton2": ["La primera tienda de Sam Walton en Bentonville","Bobak","CC BY-SA 2.5","Walton's_Five_and_Dime_store,_Bentonville,_Arkansas.jpg",
800,
600
],
"walton3": ["Sam Walton en el anuario de la universidad","Autor desconocido","Dominio público","SamWalton-1936.jpg",
400,
535
],
"zapatillas": ["Zapatillas en exposición","AlejandroLinaresGarcia","CC BY-SA 3.0","CortesSneakers02.jpg",
981,
1100
],
"zhou": ["Una planta de Lens Technology en China","Huangdan2060","CC0","Liuyang_Industrial_Park70.jpg",
1100,
825
],
"zimbabue": ["Un billete de cien billones de dólares de Zimbabue","Reserve Bank of Zimbabwe","Dominio público","Zimbabwe_$100_trillion_2009_Obverse.jpg",
1100,
546
]
};
