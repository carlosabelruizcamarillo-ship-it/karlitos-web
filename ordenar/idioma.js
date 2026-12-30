// Español / English. Traduce solo lo que se ve en pantalla.
// El pedido, lo guardado y el mensaje de WhatsApp siguen en español: app.js no cambia de idioma.
// Un texto nuevo sin traducción se queda en español; agrégalo a EN (texto fijo) o a RULES (con cantidades).
(() => {
  const KEY = "karlitos_idioma";
  const EN = {
    // Encabezado y menú
    "Ordenar | Karlitos Hot Dogs": "Order | Karlitos Hot Dogs",
    "Domicilio | Karlitos Hot Dogs": "Delivery | Karlitos Hot Dogs",
    "Aviso de privacidad | Karlitos Hot Dogs": "Privacy notice | Karlitos Hot Dogs",
    "¿Qué se te antoja?": "What are you craving?",
    "Pedido a domicilio": "Delivery order",
    "Empezar de nuevo": "Start over",
    "🛵 Servicio a domicilio": "🛵 Delivery",
    "¡NUEVO!": "NEW!",
    "Categorias del menu": "Menu categories",
    "Hoy lunes descansamos. Abrimos el martes a las 5:00 PM.": "We're closed today (Monday). We open Tuesday at 5:00 PM.",
    "Abrimos hoy a las 5:00 PM. Puedes mandar tu pedido desde ahora.": "We open today at 5:00 PM. You can send your order now.",
    "Martes a domingo, desde las 5:00 PM.": "Open Tuesday to Sunday, from 5:00 PM.",
    "Pedido guardado": "Saved order",
    "Puedes retomarlo o empezar desde cero.": "Pick up where you left off or start fresh.",
    "Retomar pedido": "Resume order",
    "Nuevo": "New order",
    "Toca + para agregar. Van con todo y cebolla asada; después puedes personalizar.": "Tap + to add. Everything comes fully loaded with grilled onions; you can customize it after adding.",
    "🔥 Promos": "🔥 Deals",
    "🍔 Hamburguesas": "🍔 Burgers",
    "🍗 Boneless": "🍗 Boneless & Wings",
    "🌯 Burros": "🌯 Burritos",
    "🍟 Papas": "🍟 Fries",
    "🥤 Bebidas": "🥤 Drinks",
    "2 panes de hot dog dorados con mantequilla a la plancha.": "Served on 2 hot dog buns, buttered and toasted on the griddle.",
    "Personalizar": "Customize",
    "Ver foto": "See photo",
    "Agregar": "Add",
    "Cerrar": "Close",
    // Días
    "Martes": "Tuesday", "Jueves": "Thursday", "Miércoles y viernes": "Wednesday & Friday", "Domingo": "Sunday",
    // Productos
    "3 Hot Dogs + papas": "3 Hot Dogs + fries",
    "3 Hamburguesas": "3 Burgers",
    "Combo Familiar": "Family Combo",
    "Promo Martes · 3 Hot Dogs + papas": "Tuesday Deal · 3 Hot Dogs + fries",
    "Promo Jueves · 3 Tortitas": "Thursday Deal · 3 Tortitas",
    "Promo Miércoles/Viernes · 3 Hamburguesas": "Wednesday/Friday Deal · 3 Burgers",
    "Domingo · Combo Familiar": "Sunday · Family Combo",
    "3 hamburguesas + boneless + papas + 2 refrescos": "3 burgers + boneless wings + fries + 2 sodas",
    "Extra para promo hamburguesas: orden de papas + 1 L de agua de Jamaica": "Burger deal extra: order of fries + 1 L hibiscus iced drink (agua de Jamaica)",
    "Hot Dog clásico": "Classic Hot Dog",
    "Hot Dog con carne": "Hot Dog with Meat",
    "Hot Dog con papas": "Hot Dog with Fries",
    "Hot Dog carne y queso": "Hot Dog with Meat & Cheese",
    "Hot Dog súper especial": "Super Special Hot Dog",
    "Carne, queso, tocino y papitas dentro": "Meat, cheese, bacon and fries inside",
    "Hamburguesa sencilla": "Classic Burger",
    "Hamburguesa con papas": "Burger with Fries",
    "Hamburguesa especial": "Special Burger",
    "Doble carne, queso gratinado, tocino, aguacate y papitas dentro": "Double meat, melted cheese, bacon, avocado and fries inside",
    "Sencillos": "On their own",
    "Con papas": "With fries",
    "Con combo": "Combo",
    "Incluye papas + bebida + dedos de queso": "Includes fries + drink + cheese sticks",
    "Boneless": "Boneless wings", "Alitas": "Wings",
    "Boneless sencillos": "Boneless wings", "Alitas sencillas": "Wings",
    "Boneless con papas": "Boneless wings with fries", "Alitas con papas": "Wings with fries",
    "Boneless con combo": "Boneless wings combo", "Alitas con combo": "Wings combo",
    "Sencillo": "Super Burrito", "Super burro": "Super Burrito", "Burro": "Burrito",
    "Quesaburro": "Quesaburro (cheesy burrito)",
    "Sencillo con papas": "Super Burrito with Fries", "Super burro con papas": "Super Burrito with Fries",
    "Quesaburro con papas": "Quesaburro (cheesy burrito) with Fries",
    "Asada, deshebrada o adobada": "Grilled (asada), shredded (deshebrada) or chile-marinated (adobada) meat",
    "Tortita sencilla": "Classic Tortita", "Tortita con papas": "Tortita with Fries", "Tortita especial": "Special Tortita",
    "Queso gratinado, aguacate, tocino y papitas dentro": "Melted cheese, avocado, bacon and fries inside",
    "Papas": "Fries", "Sencillas": "Classic Fries",
    "Salchipapas": "Salchipapas (fries with sausage)",
    "Carnipapas": "Carnipapas (fries with meat)",
    "Papas especiales": "Special Fries", "Especiales": "Special Fries",
    "Carne, salchichas y queso gratinado": "Meat, sausage and melted cheese",
    "Tocino frito": "Fried Bacon",
    "Jamaica / Agua de fruta 1 L": "Hibiscus / Fresh fruit drink 1 L",
    "Refresco": "Soda",
    "Agua Ciel litro": "Bottled water (Ciel) 1 L",
    "Opcional · Un extra por promo": "Optional · One extra per deal",
    // Carnes, ingredientes y salsas
    "Asada": "Grilled (asada)", "Adobada": "Chile-marinated (adobada)", "Deshebrada": "Shredded (deshebrada)",
    "Sin preferencia": "No preference",
    "tomate": "tomato", "lechuga": "lettuce", "crema/mayonesa": "cream/mayo", "mostaza": "mustard", "catsup": "ketchup", "salsa": "salsa", "cebolla": "onion",
    "Crema": "Cream", "Cátsup": "Ketchup", "Mostaza": "Mustard", "Queso amarillo": "Nacho cheese",
    "chipotle": "chipotle", "queso amarillo tipo nachos": "nacho cheese",
    "Tamarindo": "Tamarind", "BBQ picante": "Spicy BBQ", "Mango habanero": "Mango Habanero", "Piña Hot": "Hot Pineapple",
    "Con todo": "With everything", "Normal": "Regular",
    "Cebolla asada": "Grilled onions", "Cebolla cruda": "Raw onions", "Sin cebolla": "No onions",
    "Promoción": "Deal",
    // Ventanas para personalizar
    "Personalizar · Opcional": "Customize · Optional",
    "Producto": "Item",
    "¿Todas iguales?": "All the same?",
    "Sí, todas iguales": "Yes, all the same",
    "Personalizar cada una": "Customize each one",
    "¿Cómo quieres la cebolla?": "How would you like your onions?",
    "Mantener los demás ingredientes": "Keep all other ingredients",
    "Quitar otros ingredientes": "Remove other ingredients",
    "Opciones gratis": "Free add-ons",
    "Nota especial opcional": "Special note (optional)",
    "Ej. salsa aparte": "E.g. sauce on the side",
    "Guardar": "Save",
    "¿De qué carne?": "Which meat?",
    "Elige tu carne": "Choose your meat",
    "Sujeto a disponibilidad. Te confirmamos por WhatsApp.": "Subject to availability. We'll confirm on WhatsApp.",
    "Agrégalas a tu gusto": "Add toppings",
    "Opcionales y sin costo. No se incluyen por defecto.": "Optional and free. Not included unless you pick them.",
    "Salsas de la casa · +$20 por salsa": "House sauces · +$20 each",
    "Promo Miércoles/Viernes agregada": "Wednesday/Friday Deal added",
    "¿Agregamos una orden de papas y 1 L de agua de Jamaica?": "Add an order of fries and a 1 L hibiscus drink (agua de Jamaica)?",
    "Solo la promo": "Just the deal",
    "Boneless y Alitas": "Boneless & Wings",
    "Elige tipo y salsas": "Choose type and sauces",
    "Tipo": "Type",
    "Salsas incluidas": "Included sauces",
    "Puedes elegir hasta 2 salsas sin costo extra.": "Choose up to 2 sauces at no extra cost.",
    "Agregar salsa extra +$20": "Add an extra sauce +$20",
    "Salsa extra": "Extra sauce",
    "Elige salsa extra": "Choose an extra sauce",
    "Agregar al pedido": "Add to order",
    "Elige boneless o alitas.": "Choose boneless or wings.",
    "Elige al menos una salsa.": "Choose at least one sauce.",
    "Elige la salsa extra o quita esa opción.": "Choose the extra sauce or turn that option off.",
    // Carrito y envío del pedido
    "Continuar →": "Continue →",
    "Ver productos seleccionados": "View selected items",
    "Productos seleccionados": "Your items",
    "Cerrar resumen": "Close summary",
    "Seguir agregando": "Keep adding",
    "Quitar uno": "Remove one", "Agregar uno": "Add one",
    "Tu pedido": "Your order",
    "Revisa y envía": "Review and send",
    "← Agregar más": "← Add more",
    "¿Algo para tomar?": "Something to drink?",
    "No, gracias": "No, thanks",
    "¿Cómo lo quieres?": "How would you like it?",
    "Voy a recoger": "Pickup",
    "Comer en Karlitos": "Eat at Karlitos",
    "A domicilio →": "Delivery →",
    "A domicilio: eliges tu colonia y ves el costo del envío.": "Delivery: choose your neighborhood to see the delivery fee.",
    "No pudimos conservar el pedido. Puedes abrir Servicio a domicilio desde el inicio y seleccionar tus productos allí.": "We couldn't carry your order over. Open Delivery from the home page and choose your items there.",
    "¿A nombre de quién?": "Name for the order",
    "Ej. Carlos": "E.g. Carlos",
    "Total estimado": "Estimated total",
    "Enviar pedido por WhatsApp": "Send order on WhatsApp",
    // Pago
    "Forma de pago": "Payment method",
    "Efectivo en local": "Cash at Karlitos",
    "Tarjeta en local": "Card at Karlitos",
    "Tarjeta en línea · Mercado Pago": "Card online · Mercado Pago",
    "Transferencia": "Mexican bank transfer (SPEI)",
    "Efectivo al repartidor": "Cash to the driver",
    "Paga en efectivo al repartidor cuando recibas tu pedido.": "Pay the driver in cash when your order arrives.",
    "Paga en efectivo en Karlitos al recoger o consumir tu pedido.": "Pay cash at Karlitos when you pick up or eat your order.",
    "Paga con tarjeta en la terminal de Karlitos.": "Pay by card on the Karlitos card terminal.",
    "Paga en línea con Mercado Pago y envía tu pedido por WhatsApp.": "Pay online with Mercado Pago and send your order on WhatsApp.",
    "Consulta los datos de transferencia y comparte el comprobante por WhatsApp.": "See the transfer details below and share your receipt on WhatsApp.",
    "Pago por transferencia": "Pay by bank transfer",
    "Institución": "Bank", "Beneficiario": "Account holder", "CLABE": "CLABE (account number)",
    "Copiar CLABE": "Copy CLABE",
    "CLABE copiada.": "CLABE copied.",
    "No se pudo copiar. Selecciona y copia la CLABE que aparece arriba.": "Couldn't copy it. Select and copy the CLABE shown above.",
    "Comprueba los datos antes de transferir y envía tu comprobante por WhatsApp junto con el pedido. Karlitos confirmará la recepción del pago.": "Check the details before you transfer, and send your receipt on WhatsApp with your order. Karlitos will confirm the payment.",
    "Tarjeta en línea con Mercado Pago": "Pay online by card with Mercado Pago",
    "El enlace de Mercado Pago no tiene un monto fijo. Escribe el total de tu pedido y comprueba que aparezca Karlitos hotdogs.": "The Mercado Pago link has no set amount. Enter your order total and check that it says Karlitos hotdogs.",
    "Pagar en Mercado Pago": "Pay with Mercado Pago",
    "Envía tu comprobante por WhatsApp junto con tu pedido. Karlitos verificará la recepción del pago.": "Send your receipt on WhatsApp with your order. Karlitos will check that the payment arrived.",
    // Domicilio
    "← Inicio": "← Home",
    "Selecciona tu destino": "Choose your area",
    "El envío se suma al consumo y depende del destino. Karlitos confirmará tu solicitud y los mínimos pendientes.": "The delivery fee depends on your area and is added to your order. Karlitos will confirm your request and any minimum order.",
    "Destino de entrega": "Delivery area",
    "La Ballena — segunda etapa": "La Ballena — second phase (segunda etapa)",
    "Monte Real — primer OXXO": "Monte Real — first OXXO",
    "Monte Real — segundo OXXO": "Monte Real — second OXXO",
    "Monte Real — tercer OXXO": "Monte Real — third OXXO",
    "Centro": "Centro (downtown)",
    "No encuentro mi colonia": "I can't find my neighborhood",
    "¡Haz tu pedido!": "Place your order!",
    "1. Elige → 2. Personaliza → 3. Completa tus datos → 4. Envía por WhatsApp": "1. Choose → 2. Customize → 3. Fill in your details → 4. Send on WhatsApp",
    "Consultar cobertura": "Ask if we deliver there",
    "Revisa tu solicitud": "Review your request",
    "Revisa tu pedido antes de continuar. Karlitos confirmará disponibilidad y entrega por WhatsApp.": "Check your order before you continue. Karlitos will confirm availability and delivery on WhatsApp.",
    "Nombre *": "Name *",
    "Otro teléfono (opcional, si no es tu WhatsApp)": "Another phone (optional, if it isn't your WhatsApp)",
    "Escribe tu teléfono con lada, de 10 a 15 dígitos.": "Enter your phone with area code, 10 to 15 digits.",
    "Dirección de entrega *": "Delivery address *",
    "¿Cómo quieres compartir tu dirección?": "How would you like to share your address?",
    "📍 Usar mi ubicación": "📍 Use my location",
    "✍️ Escribir dirección": "✍️ Type my address",
    "Usa tu ubicación solo si estás donde recibirás el pedido.": "Only use your location if you're where the order will be delivered.",
    "Quitar ubicación": "Remove location",
    "Calle, número y colonia *": "Street, number and neighborhood *",
    "Calle, número y colonia": "Street, number and neighborhood",
    "Referencias (opcional)": "Landmarks (optional)",
    "Ej. casa amarilla, frente al Oxxo, portón negro": "E.g. yellow house, across from the Oxxo, black gate",
    "Subtotal de productos": "Items subtotal",
    "Envío": "Delivery fee",
    "Por confirmar": "To be confirmed",
    "Envío por confirmar": "To be confirmed",
    "Total pendiente": "Pending",
    "Al continuar se abrirá WhatsApp con tu solicitud. Tu pedido y la entrega quedarán confirmados cuando Karlitos te responda.": "WhatsApp will open with your request. Your order and delivery are confirmed once Karlitos replies.",
    "Continuar en WhatsApp": "Continue on WhatsApp",
    "Consultar por WhatsApp": "Ask on WhatsApp",
    "Tú envías el mensaje en WhatsApp. Los datos de entrega solo se mantienen mientras esta página está abierta.": "You send the message yourself in WhatsApp. Your delivery details are kept only while this page is open.",
    "Mínimo de compra por confirmar con Karlitos. Puedes preparar tu solicitud.": "Minimum order to be confirmed by Karlitos. You can go ahead and prepare your request.",
    "Envío por confirmar · Total pendiente. Consulta cobertura por WhatsApp.": "Delivery fee and total to be confirmed. Ask on WhatsApp if we deliver there.",
    "No pudimos obtener tu ubicación. Puedes escribir tu dirección.": "We couldn't get your location. You can type your address instead.",
    "Esperando permiso y ubicación…": "Waiting for permission and location…",
    "Ubicación actual agregada a la solicitud. Comprueba que corresponde al lugar de entrega.": "Current location added to your request. Make sure it's where you want the delivery.",
    "Escribe tu nombre.": "Enter your name.",
    "Escribe tu dirección de entrega.": "Enter your delivery address.",
    "Escribe de 10 a 15 dígitos, incluyendo lada.": "Enter 10 to 15 digits, including area code.",
    // Pie
    "Aviso de privacidad": "Privacy notice",
    "Ubicación": "Location",
    "Cómo llegar a Karlitos Hot Dogs": "Directions to Karlitos Hot Dogs",
    "Cómo llegar a Karlitos": "Directions to Karlitos",
    // Aviso de privacidad
    "← Volver al menú": "← Back to the menu",
    "Quién cuida tus datos": "Who is responsible for your data",
    "Carlos Abel Ruiz Camarillo, como Karlitos Hot Dogs, con domicilio en esquina de Avenida Laurel entre Cascalozúchil, frente a una purificadora de agua, C.P. 23436, San José del Cabo, Baja California Sur.": "Carlos Abel Ruiz Camarillo, operating as Karlitos Hot Dogs, located at the corner of Avenida Laurel and Cascalozúchil, across from a water purification shop, ZIP code 23436, San José del Cabo, Baja California Sur, Mexico.",
    "Qué datos usamos": "What data we use",
    "Tu nombre, tu número de teléfono, los mensajes que nos mandas por WhatsApp y tus pedidos. Si pides a domicilio, también tu dirección. Si pagas por transferencia, también vemos el comprobante que nos envías. No te pedimos datos de tarjeta ni contraseñas. Por favor no nos mandes información delicada, como datos de salud.": "Your name, your phone number, the messages you send us on WhatsApp and your orders. If you order delivery, your address too. If you pay by bank transfer, we also see the receipt you send us. We never ask for card details or passwords. Please don't send us sensitive information, such as health data.",
    "Para qué los usamos": "What we use it for",
    "Para tomar y entregar tu pedido, revisar tu pago, responderte y resolver cualquier problema. También contamos ventas y productos para mejorar el servicio.": "To take and deliver your order, check your payment, reply to you and solve any problem. We also count sales and products to improve our service.",
    "Solo si tú aceptas": "Only if you agree",
    "Llevamos la cuenta de tus compras para darte crédito en tus siguientes pedidos. Puedes decir que no, o salirte cuando quieras, y te seguimos atendiendo igual.": "We keep track of your purchases to give you credit on future orders. You can say no, or opt out at any time, and we'll serve you just the same.",
    "Quién los ve": "Who sees it",
    "El personal de Karlitos que atiende tu pedido. También los procesan, por encargo nuestro, los servicios que usamos para recibir, responder y guardar los mensajes; algunos usan inteligencia artificial y pueden estar fuera de México. No vendemos tus datos.": "The Karlitos staff handling your order. The services we use to receive, answer and store messages also process it on our behalf; some use artificial intelligence and may be outside Mexico. We don't sell your data.",
    "Cuánto tiempo los guardamos": "How long we keep it",
    "Hasta 12 meses después de tu último mensaje. Después los borramos o les quitamos tu nombre y tu teléfono, salvo lo que la ley nos obligue a conservar.": "Up to 12 months after your last message. After that we delete it or remove your name and phone number, except for anything the law requires us to keep.",
    "Tus derechos": "Your rights",
    "Puedes pedirnos ver tus datos, corregirlos, borrarlos u oponerte a que los usemos. También puedes retirar tu permiso. Escribe «mis datos» por WhatsApp al": "You can ask to see your data, correct it, delete it or object to our using it. You can also withdraw your permission. Send “mis datos” (my data) on WhatsApp to",
    "y dinos qué necesitas. Podemos pedirte confirmar que el número es tuyo. Te respondemos en 20 días hábiles como máximo y, si procede, lo hacemos dentro de los 15 días hábiles siguientes. No tiene costo.": "and tell us what you need. We may ask you to confirm the number is yours. We'll answer within 20 business days at most and, if your request applies, carry it out within the following 15 business days. It's free of charge.",
    "Cambios": "Changes",
    "Si cambiamos este aviso, publicaremos la nueva versión y su fecha en esta misma página.": "If we change this notice, we'll publish the new version and its date on this page.",
    "Última actualización: 29 de diciembre de 2026": "Last updated: December 29, 2026. This translation is a courtesy; the Spanish version is the official one.",
  };
  const PIECE = { "Hot Dog": "Hot Dog", Hamburguesa: "Burger", Tortita: "Tortita" };
  const list = (text, separator) => text.split(separator).map(t).join(separator);
  const lower = (text) => { const out = t(text); return out.charAt(0).toLowerCase() + out.slice(1); };
  const RULES = [
    [/^Hoy · (.+)$/, (m) => `Today · ${t(m[1])}`],
    [/^(\d+) productos? · (.+)$/, (m) => `${m[1]} ${m[1] === "1" ? "item" : "items"} · ${m[2]}`],
    [/^Enviar por WhatsApp · (.+)$/, (m) => `Send on WhatsApp · ${m[1]} MXN`],
    [/^Agregar extra \+(\$[\d,]+)$/, (m) => `Add extra +${m[1]}`],
    [/^Orden de papas \+ 1 L de agua de Jamaica · \+(\$[\d,]+)$/, (m) => `Order of fries + 1 L hibiscus drink (agua de Jamaica) · +${m[1]}`],
    [/^(Cantidad|Ver foto|Foto) de (.+)$/, (m) => `${{ Cantidad: "Quantity of", "Ver foto": "See photo of", Foto: "Photo of" }[m[1]]} ${t(m[2])}`],
    [/^Extras de orden de papas y 1 L de agua de Jamaica$/, () => "Extra fries and 1 L hibiscus drink"],
    [/^(Quitar|Agregar) extra de orden de papas y 1 L de agua de Jamaica$/, (m) => `${m[1] === "Quitar" ? "Remove" : "Add"} extra fries and 1 L hibiscus drink`],
    [/^(\d+) piezas · ¿Todas iguales\?$/, (m) => `${m[1]} pieces · All the same?`],
    [/^Promo (\d+) · (Hot Dog|Hamburguesa|Tortita) (\d+)$/, (m) => `Deal ${m[1]} · ${PIECE[m[2]]} ${m[3]}`],
    [/^Unidad (\d+)$/, (m) => `Item ${m[1]}`],
    [/^Base: (.+) · Extras: (.+) · Total: (.+)$/, (m) => `Base: ${m[1]} · Extras: ${m[2]} · Total: ${m[3]}`],
    [/^Guardar · (.+)$/, (m) => `Save · ${m[1]}`],
    // Renglones del pedido. Lo que el cliente escribió en la nota no se toca.
    [/^• (.+)$/s, (m) => `• ${t(m[1])}`],
    [/^Nota: (.+)$/s, (m) => `Note: ${m[1]}`],
    [/^(Hot Dog|Hamburguesa|Tortita) (\d+): (.+?)(?: · Nota: (.+))?$/s, (m) => `${PIECE[m[1]]} ${m[2]}: ${list(m[3], ", ")}${m[4] ? ` · Note: ${m[4]}` : ""}`],
    [/^Carne: (.+)$/, (m) => `Meat: ${t(m[1])}`],
    [/^Al gusto: (.+)$/, (m) => `Toppings: ${list(m[1], ", ")}`],
    [/^Salsas: (.+)$/, (m) => `Sauces: ${list(m[1], " + ")}`],
    [/^Salsa extra: (.+)$/, (m) => `Extra sauce: ${t(m[1])}`],
    [/^Salsa de la casa: (.+) \+(\$[\d,]+)$/, (m) => `House sauce: ${t(m[1])} +${m[2]}`],
    [/^Sin (.+)$/, (m) => `No ${lower(m[1])}`],
    [/^Con (.+)$/, (m) => `With ${lower(m[1])}`],
    [/^(Quitar|Agregar) (.+)$/, (m) => `${m[1] === "Quitar" ? "Remove" : "Add"} ${t(m[2])}`],
    // Nombre del producto · importe
    [/^(.+) · (\$[\d,]+)$/, (m) => `${t(m[1])} · ${m[2]}`],
    [/^(.+) (\+\$[\d,]+)$/, (m) => `${t(m[1])} ${m[2]}`],
    // Domicilio y pago en línea
    [/^Agrega (\$[\d,]+) más para solicitar servicio a domicilio en tu colonia\.$/, (m) => `Add ${m[1]} more to order delivery to your area.`],
    [/^Mínimo (de compra por confirmar|\$[\d,]+) · Envío (\$[\d,]+)$/, (m) => `Minimum order ${m[1].startsWith("$") ? m[1] : "to be confirmed"} · Delivery fee ${m[2]}`],
    [/^Total del pedido: (\$[\d,]+)\. Escribe ese importe/, (m) => `Order total: ${m[1]} MXN. Enter that amount in Mercado Pago and check that it says “Karlitos hotdogs”. Then come back here, send your order on WhatsApp and attach your receipt.`],
  ];

  function t(text) {
    if (Object.hasOwn(EN, text)) return EN[text];
    for (const [pattern, build] of RULES) {
      const match = pattern.exec(text);
      if (match) return build(match);
    }
    return text;
  }

  const translate = (raw) => {
    const text = raw.trim().replace(/\s+/g, " ");
    return text ? raw.match(/^\s*/)[0] + t(text) + raw.match(/\s*$/)[0] : raw;
  };

  const saved = () => { try { return localStorage.getItem(KEY); } catch { return null; } };
  const store = (value) => { try { localStorage.setItem(KEY, value); } catch { /* sin almacenamiento */ } };
  const valid = (value) => value === "es" || value === "en" ? value : null;
  // 1) enlace con ?lang=en  2) lo que eligió antes  3) el idioma del teléfono
  const asked = valid(new URLSearchParams(location.search).get("lang"));
  if (asked) store(asked);
  let lang = asked || valid(saved()) || (/^en\b/i.test(navigator.languages?.[0] || navigator.language || "") ? "en" : "es");

  // Guarda el español original de cada texto para poder regresar.
  const texts = new WeakMap();
  const attributes = new WeakMap();
  const ATTRIBUTES = ["aria-label", "alt", "placeholder", "title"];
  const SKIP = "script, style, textarea, [data-sin-traducir]";

  const applyText = (node) => {
    if (!node.parentElement || node.parentElement.closest(SKIP)) return;
    const known = texts.get(node);
    const spanish = known && known.shown === node.data ? known.spanish : node.data;
    let shown = lang === "en" ? translate(spanish) : spanish;
    if (lang === "en" && /^\$[\d,]+$/.test(shown) && node.parentElement.matches(".checkout-total strong")) shown += " MXN";
    texts.set(node, { spanish, shown });
    if (node.data !== shown) node.data = shown;
  };
  const applyAttributes = (element) => {
    if (element.closest("[data-sin-traducir]")) return;
    for (const name of ATTRIBUTES) {
      const value = element.getAttribute(name);
      if (!value) continue;
      const all = attributes.get(element) || {};
      const spanish = all[name]?.shown === value ? all[name].spanish : value;
      const shown = lang === "en" ? translate(spanish) : spanish;
      all[name] = { spanish, shown };
      attributes.set(element, all);
      if (value !== shown) element.setAttribute(name, shown);
    }
  };
  const apply = (root) => {
    if (root.nodeType === Node.TEXT_NODE) { applyText(root); return; }
    if (root.nodeType !== Node.ELEMENT_NODE) return;
    applyAttributes(root);
    const walker = document.createTreeWalker(root, NodeFilter.SHOW_ELEMENT | NodeFilter.SHOW_TEXT);
    while (walker.nextNode()) {
      if (walker.currentNode.nodeType === Node.TEXT_NODE) applyText(walker.currentNode);
      else applyAttributes(walker.currentNode);
    }
  };

  const style = document.createElement("style");
  style.textContent = `
    .idioma-barra { position: relative; z-index: 2; display: flex; align-items: center; justify-content: space-between; gap: 10px; padding: 6px 12px; background: #080706; color: #cfc0ad; font-size: 14px; line-height: 1.25; }
    .idioma-botones { display: flex; flex: 0 0 auto; border: 1px solid #ffb341; border-radius: 999px; overflow: hidden; }
    .idioma-botones button { min-width: 52px; min-height: 44px; padding: 0 14px; border: 0; background: none; color: #ffb341; font: inherit; font-size: 15px; font-weight: 800; cursor: pointer; }
    .idioma-botones button[aria-pressed="true"] { background: #ffb341; color: #16100a; }
    .idioma-botones button:focus-visible { outline: 3px solid #fff8ed; outline-offset: -4px; }
    .solo-ingles { display: none; }
    html[lang="en"] .solo-ingles { display: block; }
    html[lang="en"] body .location-fab::after { content: "Get directions"; }
  `;
  document.head.append(style);

  const bar = document.createElement("div");
  bar.className = "idioma-barra";
  bar.dataset.sinTraducir = "";
  bar.innerHTML = `<span></span><div class="idioma-botones" role="group" aria-label="Idioma / Language">
    <button type="button" data-idioma="es" lang="es" aria-label="Español">ES</button><button type="button" data-idioma="en" lang="en" aria-label="English">EN</button></div>`;
  document.body.prepend(bar);

  const hasPrices = Boolean(document.getElementById("menu-root"));
  const setLang = () => {
    document.documentElement.lang = lang;
    bar.querySelector("span").textContent = !hasPrices ? "" : lang === "en" ? "All prices in Mexican pesos (MXN)" : "Precios en pesos mexicanos";
    bar.querySelectorAll("button").forEach((button) => button.setAttribute("aria-pressed", String(button.dataset.idioma === lang)));
    const title = document.querySelector("title");
    if (title?.firstChild) applyText(title.firstChild);
    apply(document.body);
  };
  bar.addEventListener("click", (event) => {
    const next = event.target.closest("[data-idioma]")?.dataset.idioma;
    if (!next) return;
    lang = next;
    store(lang);
    setLang();
    document.dispatchEvent(new Event("karlitos:idioma"));
  });

  new MutationObserver((records) => {
    for (const record of records) {
      if (record.type === "childList") record.addedNodes.forEach(apply);
      else if (record.type === "attributes") applyAttributes(record.target);
      else applyText(record.target);
    }
  }).observe(document.body, { subtree: true, childList: true, characterData: true, attributes: true, attributeFilter: ATTRIBUTES });

  window.KarlitosIdioma = { get actual() { return lang; }, t: (text) => lang === "en" ? t(text) : text };
  setLang();
})();
