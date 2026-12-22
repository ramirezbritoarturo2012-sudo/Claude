// Retos mentales: [tipo, pregunta, pista, respuesta razonada]
const RETOS = [
["Lógica","Cinco máquinas hacen cinco piezas en cinco minutos. ¿Cuánto tardan cien máquinas en hacer cien piezas?","¿Cuánto tarda una máquina en hacer una pieza?","Cinco minutos. Cada máquina tarda cinco minutos por pieza, así que cien máquinas hacen cien piezas a la vez."],
["Lógica","Una planta acuática dobla su tamaño cada día y cubre el lago en 48 días. ¿En qué día cubría la mitad?","Piensa desde el final hacia atrás.","El día 47. Lo exponencial parece lento hasta el último momento, igual que el interés compuesto."],
["Probabilidad","Lanzas una moneda cinco veces y sale cara en todas. ¿Qué probabilidad hay de cara en la sexta?","¿La moneda recuerda algo?","El 50 %. Creer lo contrario es la falacia del jugador."],
["Porcentajes","Una acción sube un 50 % y luego baja un 50 %. ¿Cómo quedas?","Usa 100 como inicio.","Pierdes un 25 %. De 100 pasa a 150 y después a 75."],
["Probabilidad","¿Cuántas personas hacen falta en una sala para que sea más probable que improbable que dos cumplan años el mismo día?","Cuenta parejas, no personas.","Veintitrés. Con 23 personas hay 253 parejas posibles, y la probabilidad supera el 50 %."],
["Estimación","¿Cuántos latidos da un corazón en 80 años? Estima el orden de magnitud.","Unos 70 por minuto.","Unos 2.900 millones. 70 × 60 × 24 × 365 × 80. Lo valioso es descomponer el problema en partes que conoces."],
["Lógica","Hay tres interruptores fuera de una habitación y una bombilla dentro. Puedes entrar una sola vez. ¿Cómo sabes cuál la enciende?","Una bombilla da algo más que luz.","Enciendes el primero diez minutos, lo apagas, enciendes el segundo y entras. Encendida: el segundo. Apagada y caliente: el primero. Fría: el tercero. (Funciona con bombilla incandescente.)"],
["Dinero","¿Qué prefieres: un millón hoy o un céntimo que se duplica cada día durante 30 días?","Hay 29 duplicaciones.","El céntimo. Llega a unos 5,37 millones el día 30. El día 20 apenas pasaba de 5.200."],
["Probabilidad","Hay tres puertas y un premio. Eliges una. El presentador, que sabe dónde está, abre otra vacía. ¿Te conviene cambiar?","¿Qué probabilidad tenía tu primera elección?","Sí. Cambiando ganas dos de cada tres veces: tu primera elección solo acertaba un tercio."],
["Sesgos","Un hospital grande y uno pequeño registran los días en que más del 60 % de los bebés son niños. ¿Cuál tiene más días así?","Piensa en el tamaño de la muestra.","El pequeño. Las muestras pequeñas dan resultados extremos con más frecuencia. Por eso un amigo que acertó una inversión no demuestra nada."],
["Dinero","Un producto sube un 20 % y después se anuncia con un 20 % de descuento. ¿Ahorras algo?","Empieza en 100.","Sí, solo un 4 %. 100 pasa a 120 y con el descuento a 96."],
["Lógica","Todos los inversores ricos leen. Tú lees. ¿Se deduce que serás rico?","Todos los perros son animales. ¿Todo animal es perro?","No. Es la falacia de afirmar el consecuente. Millones de personas leen y no son ricas."],
["Sesgos","En la guerra se estudiaron los impactos de bala en aviones que volvían. ¿Dónde había que reforzar?","¿Qué aviones no estás viendo?","Donde no había impactos. Los aviones alcanzados ahí no volvieron. Es el sesgo de supervivencia, el mismo de las historias de millonarios."],
["Estimación","¿Cuántas peluquerías hay en una ciudad de un millón de habitantes? Haz tu estimación.","Cortes por persona al año y cortes por peluquero al día.","Del orden de mil. Un millón de personas × 6 cortes al año = 6 millones. Un local con dos peluqueros hace unos 20 al día × 300 días = 6.000. El resultado exacto importa menos que el método."],
["Porcentajes","Un fondo gana un 10 % un año y pierde un 10 % el siguiente. ¿Rentabilidad total?","Multiplica 1,10 por 0,90.","−1 %. Las pérdidas pesan más que las ganancias del mismo porcentaje."],
["Lógica","Un caracol sube 3 metros de día y resbala 2 de noche en un pozo de 10 metros. ¿En qué día sale?","El último día no resbala.","El día 8. Tras siete días y noches está a 7 metros, y el octavo sube 3 y sale."],
["Dinero","Tienes 100 y pierdes el 50 % cada dos años y ganas el 60 % en los otros dos. ¿Te haces rico a la larga?","Multiplica 0,5 por 1,6.","No. Cada ciclo deja 0,8: pierdes un 20 %. La media aritmética es positiva y tú te arruinas. Lo que cuenta es la media compuesta."],
["Probabilidad","Una familia tiene dos hijos y al menos uno es niña. ¿Probabilidad de que ambos sean niñas?","Escribe los casos posibles.","Un tercio. Casos posibles: niña-niña, niña-niño y niño-niña."],
["Negocio","Una cafetería vende 100 cafés al día a 2, con un coste de 0,50. Si sube a 2,20 pierde 5 clientes. ¿Le conviene?","Compara la ganancia bruta diaria.","Sí. Antes: 100 × 1,50 = 150. Después: 95 × 1,70 = 161,50."],
["Lógica","Tienes una jarra de 3 litros y otra de 5. ¿Cómo mides exactamente 4?","Empieza llenando la de 5.","Llena la de 5 y pasa 3 a la pequeña: quedan 2. Vacía la pequeña, pon esos 2, llena la de 5 otra vez y completa la pequeña con 1. Quedan 4."],
["Sesgos","Linda tiene 31 años, estudió filosofía y es activista. ¿Qué es más probable: que sea cajera, o cajera y feminista?","¿Un grupo puede ser mayor que el que lo contiene?","Que sea cajera. Todas las cajeras feministas son cajeras. El detalle hace la historia creíble, no más probable."],
["Dinero","¿En cuántos años se dobla tu dinero al 6 % anual?","Regla del 72.","En unos 12 años: 72 ÷ 6. El cálculo exacto da 11,9."],
["Estimación","¿Cuánto pesa el aire de una habitación de 4 × 5 × 2,5 metros?","El aire pesa cerca de 1,2 kg por metro cúbico.","Unos 60 kilos. Son 50 metros cúbicos por 1,2. Lo invisible también pesa."],
["Lógica","Hay nueve bolas iguales y una pesa más. ¿Cuántas pesadas necesitas con una balanza de dos platos?","Divide en tres grupos, no en dos.","Dos. Pesas tres contra tres y sabes en qué grupo está. Después una contra una."],
["Negocio","Un cliente te paga 300 al mes y tardas 40 horas. Otro paga 200 y tardas 10. ¿A cuál cuidas más?","Mira el dinero por hora.","Al segundo: 20 por hora frente a 7,50. Los ingresos altos pueden esconder un mal cliente."],
["Probabilidad","Un 1 % de los correos es fraude. Tu filtro detecta el 95 % y marca por error el 5 % de los buenos. Un correo sale marcado. ¿Es fraude?","Piensa en 10.000 correos.","Probablemente no: cerca del 16 %. De 10.000, marca 95 fraudes y 495 buenos."],
["Lógica","Un padre y su hijo suman 66 años. Las edades son las mismas cifras al revés. Da una solución.","Las cifras deben sumar 6.","51 y 15, 42 y 24, o 60 y 06. Varias soluciones cumplen: no pares en la primera si te preguntan por todas."],
["Dinero","Una tienda ofrece «3 por 2» y otra un 30 % de descuento. Vas a comprar tres. ¿Cuál conviene?","Convierte el 3 por 2 en porcentaje.","El 3 por 2: equivale a un 33,3 % de descuento. Solo si de verdad querías tres."],
["Sesgos","Una tienda pone un vino de 90 junto a los de 15 y 35. Casi nadie compra el de 90. ¿Para qué está?","¿Con qué comparas el de 35?","Para que el de 35 parezca razonable. Es el efecto ancla o señuelo."],
["Lógica","Si solo dices la verdad los lunes, martes y miércoles, y hoy dices «ayer mentí», ¿qué día puede ser?","Prueba los días en los que cambia la conducta.","Lunes o jueves. El lunes dices la verdad, porque el domingo mentiste. El jueves mientes: el miércoles dijiste la verdad."],
["Negocio","Dos socios al 50 %. Uno trabaja a tiempo completo y el otro nada. ¿Qué faltó?","¿Qué se firma antes de empezar?","Un acuerdo con vesting: la participación se gana con el tiempo y el trabajo."],
["Dinero","Tu sueldo sube un 5 % y la inflación es del 7 %. ¿Ganas más?","Divide 1,05 entre 1,07.","No. Tu poder de compra baja cerca de un 1,9 %."],
["Estimación","¿Cuántos días son mil millones de segundos?","Un día tiene 86.400 segundos.","Unos 11.574 días: casi 32 años. Un millón de segundos son 11 días y medio. Esa es la distancia entre un millón y mil millones."],
["Probabilidad","Un juego paga el doble con un 49 % de probabilidad. Tienes buena racha. ¿Sigues?","¿Cuál es el valor esperado de cada apuesta?","No. Pierdes de media un 2 % de lo apostado cada vez, con racha o sin ella. A la larga la casa gana."],
["Lógica","¿Qué número sigue: 1, 11, 21, 1211, 111221?","Lee cada número en voz alta, contando cifras.","312211. Cada término describe el anterior: «tres unos, dos doses, un uno»."],
["Negocio","Tu competidor baja los precios por debajo de coste. ¿Lo sigues?","¿Cuánto tiempo puede aguantar cada uno?","Normalmente no. Es una guerra de caja y gana quien más tiene. Mejor diferenciarte o servir a otro cliente."],
["Sesgos","Una empresa te enseña a diez clientes felices. ¿Qué preguntas?","¿Qué parte de la muestra falta?","Cuántos clientes hubo en total y qué pasó con el resto. Diez de doce no es lo mismo que diez de mil."],
["Dinero","Cada día gastas 3 en algo que no te importa. ¿Cuánto sería en 20 años invertido al 7 % anual?","Unos 91 al mes.","Cerca de 46.000, de los que unos 21.900 salieron de tu bolsillo. No hay que eliminar cada capricho, solo los que te dan igual."],
["Lógica","Cuatro personas cruzan un puente de noche con una linterna, de dos en dos. Tardan 1, 2, 5 y 10 minutos. ¿Tiempo mínimo?","Los dos lentos deben cruzar juntos.","17 minutos. Cruzan 1 y 2, vuelve 1, cruzan 5 y 10, vuelve 2, cruzan 1 y 2: 2 + 1 + 10 + 2 + 2."],
["Probabilidad","Diez proyectos independientes tienen un 10 % de éxito cada uno. ¿Probabilidad de que al menos uno funcione?","Calcula que fallen todos.","Un 65 %. 1 − 0,9¹⁰ = 0,65. Muchos intentos baratos cambian la partida."]
];

// Calibración: [pregunta, respuesta, unidad, clave de fuente]
const CALIBRA = [
["¿Cuántos milmillonarios en dólares contó Forbes en 2026?",3428,"personas","forbes26"],
["De los negocios nacidos en EE. UU. en 2013, ¿qué porcentaje seguía abierto a los diez años?",34.7,"%","bls"],
["¿Edad media de quienes fundan las empresas de mayor crecimiento de EE. UU.?",45,"años","edad"],
["¿Cuántos días de media tardó en hacerse automático un hábito en el estudio de Lally?",66,"días","lally"],
["¿Qué porcentaje cayó el Dow Jones desde el máximo de 1929 hasta 1932?",89,"%","crash29"],
["¿Cuántas bibliotecas financió Andrew Carnegie?",2509,"bibliotecas","carnegieorg"],
["¿Qué porcentaje perdieron las acciones de EE. UU. en 2008?",36.55,"%","damodaran"],
["¿Cuántos millones de empleos nuevos prevé el Foro Económico Mundial hasta 2030?",170,"millones","wef"],
["¿Qué porcentaje de los operadores diarios persistentes de Brasil perdió dinero?",97,"%","daytrade"],
["¿Cuántos miles de millones de dólares en pérdidas por fraude se comunicaron en EE. UU. en 2025?",15.9,"miles de millones","aarp"]
];

// Ruta por etapas: [id, tarea, enlace interno]
const RUTA = [
{ n: "Primeros 90 días", d: "Control y hábitos", t: [
 ["r1","Registrar todos mis ingresos y gastos durante 30 días","imperio"],
 ["r2","Calcular mi patrimonio neto","imperio"],
 ["r3","Terminar el primer módulo de las diez pistas","academia"],
 ["r4","Ahorrar el equivalente a un mes de mis gastos","herramientas"],
 ["r5","Vender algo o prestar un servicio pagado una vez","academia-ganar"],
 ["r6","Hablar con mi familia sobre dinero y sobre este plan","imperio"]]},
{ n: "Primer año", d: "Una habilidad que se paga", t: [
 ["r7","Elegir una habilidad valiosa y practicarla 100 horas","academia-ganar"],
 ["r8","Conseguir tres clientes o un empleo donde aprenda mucho","academia-carrera"],
 ["r9","Completar el fondo de emergencia","herramientas"],
 ["r10","Abrir una cuenta de inversión segura (con un adulto si soy menor)","academia-invertir"],
 ["r11","Registrar diez decisiones y revisar mi calibración","imperio"],
 ["r12","Leer doce libros de la lista de fuentes","fuentes"]]},
{ n: "De 2 a 3 años", d: "Primer activo propio", t: [
 ["r13","Decidir con números si voy a la universidad, dónde y cómo la pago","herramientas"],
 ["r14","Validar un problema con 20 entrevistas","academia-negocio"],
 ["r15","Lanzar un producto o servicio que funcione unos días sin mí","academia-negocio"],
 ["r16","Ahorrar o invertir al menos el 20 % de lo que gano","imperio"],
 ["r17","Leer las cuentas anuales de diez empresas","academia-elite"]]},
{ n: "Hasta 10 años", d: "Escalar y proteger", t: [
 ["r18","Tener participación en al menos un negocio que crece","academia-legado"],
 ["r19","Diversificar el patrimonio fuera de mi propio negocio","academia-invertir"],
 ["r20","Ordenar sociedad, seguros, impuestos y testamento","academia-legado"],
 ["r21","Enseñar lo aprendido a otra persona","academia-legado"],
 ["r22","Apoyar una causa con dinero o tiempo de forma regular","academia-legado"]]}
];

// Países: protección del ahorro y organismos. Cifras con su fecha: cambian.
const PAISES = {
mx:{ n:"México", mon:"MXN", dep:"El IPAB protege hasta 400.000 UDIS por persona y banco. En SOFIPO y cooperativas autorizadas el límite es de 25.000 UDIS.", ver:"Comprueba cualquier institución en el SIPRES de CONDUSEF.", men:"Cetesdirecto tiene una modalidad infantil que abre un adulto con cuenta activa y permite empezar desde 100 pesos.", l:[["CONDUSEF","https://www.condusef.gob.mx"],["Cómo abrir Cetesdirecto Niños","https://www.elimparcial.com/dinero/2024/04/26/que-se-necesita-para-abrir-una-cuenta-en-cetesdirecto-ninos"]]},
es:{ n:"España", mon:"EUR", dep:"El Fondo de Garantía de Depósitos cubre hasta 100.000 € por titular y entidad.", ver:"La CNMV publica las entidades advertidas y atiende en el 900 535 015.", men:"Los menores pueden tener cuentas a su nombre gestionadas por sus padres o tutores. Pregunta condiciones en varias entidades.", l:[["Banco de España: qué cubre el fondo","https://clientebancario.bde.es/pcb/es/blog/cuanto-cubre-el-fgd-.html"],["CNMV: advertencias","https://www.cnmv.es/portal/Advertencias"]]},
co:{ n:"Colombia", mon:"COP", dep:"Fogafín asegura hasta 50 millones de pesos por depositante y entidad. No cubre fraudes.", ver:"Confirma en Fogafín que la entidad está inscrita.", men:"Pregunta en tu banco por cuentas de ahorro para menores con un adulto responsable.", l:[["Fogafín","https://www.fogafin.gov.co"]]},
ar:{ n:"Argentina", mon:"ARS", dep:"La garantía de los depósitos es de 50 millones de pesos por persona desde el 1 de abril de 2026 (Com. A 8407 del BCRA).", ver:"La CNV tiene un registro de agentes y alertas de inversión.", men:"Existen cuentas para adolescentes y para menores autorizados. Consulta requisitos en tu banco con un adulto.", l:[["BCRA: Comunicación A 8407","https://www.bcra.gob.ar/Pdfs/comytexord/A8407.pdf"],["Comisión Nacional de Valores","https://www.argentina.gob.ar/cnv"]]},
cl:{ n:"Chile", mon:"CLP", dep:"El Estado garantiza depósitos a plazo de personas hasta 200 UF por banco y 400 UF en total al año. Los depósitos a la vista tienen garantía completa.", ver:"La CMF explica la garantía y qué entidades fiscaliza.", men:"Consulta en tu banco las cuentas para jóvenes con un adulto.", l:[["CMF Educa: garantía estatal","https://www.cmfchile.cl/educa/621/w3-article-27460.html"]]},
pe:{ n:"Perú", mon:"PEN", dep:"El Fondo de Seguro de Depósitos cubre hasta S/ 125.100 (diciembre de 2026). Se actualiza cada trimestre.", ver:"Confirma en la SBS que la entidad está supervisada.", men:"Pregunta en cajas y bancos por cuentas para menores representados por un adulto.", l:[["El Peruano: cobertura actual","https://elperuano.pe/noticia/310329-proteccion-para-los-ahorros-sbs-actualiza-a-s-125100-la-cobertura-del-seguro-de-depositos"]]},
do:{ n:"República Dominicana", mon:"DOP", dep:"La cobertura publicada era de RD$2.355.000 por depositante (marzo de 2025).", ver:"ProUsuario, de la Superintendencia de Bancos, atiende en el 809-731-3535.", men:"Consulta cuentas infantiles o juveniles con un adulto en tu banco.", l:[["Superintendencia de Bancos","https://sb.gob.do"],["Mercado: cuánto recuperas si quiebra un banco","https://revistamercado.do/money-invest/cuanto-recuperas-quiebra-banco-rd/"]]},
us:{ n:"Estados Unidos", mon:"USD", dep:"La FDIC asegura 250.000 dólares por depositante, banco y categoría de titularidad.", ver:"Investor.gov, de la SEC, permite comprobar a asesores y productos.", men:"Existen cuentas de custodia UGMA y UTMA, y una Roth IRA de custodia si el menor tiene ingresos por trabajo.", l:[["FDIC: seguro de depósitos","https://www.fdic.gov/resources/deposit-insurance/understanding-deposit-insurance"],["SEC: cuentas de custodia","https://www.investor.gov/introduction-investing/investing-basics/glossary/ugma-and-utma-custodial-accounts"],["Schwab: Roth IRA para menores","https://www.schwab.com/learn/story/roth-ira-for-kids"]]},
xx:{ n:"Otro país", mon:"USD", dep:"Busca «seguro de depósitos» y el nombre de tu país. Casi todos tienen un límite por persona y banco.", ver:"Localiza al regulador del mercado de valores y su lista de entidades no autorizadas.", men:"Pregunta en un banco supervisado por cuentas para menores con un adulto.", l:[]}
};

// La verdad en números: [cifra, explicación, fuente]
const VERDADES = [
["1 de cada 2,4 millones","Es la proporción aproximada de milmillonarios en el mundo: 3.428 personas según Forbes 2026. Es un norte para pensar en grande, no un plan con garantías.","forbes26"],
["1 millón al año","Son las personas que, según UBS, pasaron a tener un patrimonio de más de un millón de dólares durante 2025. Este objetivo sí se alcanza con hábitos, tiempo y propiedad.","ubs26"],
["45 años","Es la edad media de quienes fundaron las empresas de mayor crecimiento de EE. UU. No llegas tarde y tampoco tienes prisa.","edad"],
["34,7 %","De los negocios nacidos en 2013 en EE. UU., los que seguían abiertos diez años después. Prepárate para más de un intento.","bls"]
];
