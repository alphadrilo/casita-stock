/* Casita Stock 2.8 — Diccionario de inglés (English).
   EN: textos exactos de la app. R: reglas para frases con números, nombres o precios.
   Lo que no está aquí se muestra en español (los nombres de productos, tiendas y personas nunca se traducen). */
(() => {
  const EN = I18N.EN, R = I18N.REGLAS;
  const T = (x) => { const r = I18N.tr(x); return r == null ? x : r; };
  const s = (n, uno, varios) => (+n === 1 ? uno : varios);
  const LUGAR = { nevera: "fridge", congelador: "freezer", despensa: "pantry", "la nevera": "the fridge", "el congelador": "the freezer", "la despensa": "the pantry" };
  const lugar = (x) => LUGAR[String(x).toLowerCase()] || x;

  Object.assign(EN, {
    // ——— Navegación y pantallas
    "Inventario": "Inventory", "Lista": "List", "Lista de compras": "Shopping list", "Ajustes": "Settings", "Compras": "Shopping",
    "Asistente": "Assistant", "Asistente con IA": "AI assistant", "Tu asistente": "Your assistant", "Historial": "History",
    "Atrás": "Back", "Cerrar": "Close", "Cancelar": "Cancel", "Confirmar": "Confirm", "Guardar": "Save", "Guardar cambios": "Save changes",
    "Siguiente": "Next", "Listo": "Done", "Borrar": "Delete", "Quitar": "Remove", "Agregar": "Add", "Buscar": "Search", "Cambiar": "Change",
    "Editar datos": "Edit details", "Corregir": "Fix", "Mostrar": "Show", "Más": "More", "Menos": "Less", "Enviar": "Send", "Empezar": "Start",
    "Detener": "Stop", "Actualizar": "Refresh", "Deshacer": "Undo", "Aprobar": "Approve", "Rechazar": "Decline", "Desbloquear": "Unblock",
    "Revisar": "Review", "Revisar ahora": "Check now", "Revisión": "Review", "Detalles": "Details", "Datos": "Details", "Cantidad": "Quantity",
    "Foto": "Photo", "Tomar foto": "Take photo", "Elegir foto": "Choose photo", "Agregar foto": "Add photo", "Quitar foto": "Remove photo",
    "Foto guardada": "Photo saved", "Foto del producto": "Product photo", "Tu foto": "Your photo", "Tomar foto del producto": "Take a photo of the product",
    "Elegir una foto de tus fotos": "Choose a photo from your library", "Sí": "Yes", "No": "No", "sí": "yes", "no": "no", "Nuevo": "New", "Nueva": "New",
    "Ninguno": "None", "Otro": "Other", "Otros": "Other", "Todo": "All", "Filtro": "Filter", "Periodo": "Period", "Total": "Total", "Tipo": "Type",
    "Nombre": "Name", "Marca": "Brand", "Tamaño": "Size", "Precio": "Price", "Tienda": "Store", "Lugar": "Place", "Código": "Code",
    "Código de barras": "Barcode", "Sin código": "No barcode", "Sin precio": "No price", "opcional": "optional", "(opcional)": "(optional)",
    "Cargando…": "Loading…", "Guardando…": "Saving…", "Actualizando…": "Refreshing…", "Agregando…": "Adding…", "Conectando…": "Connecting…",
    "Revisando…": "Checking…", "Pensando…": "Thinking…", "Escuchando…": "Listening…", "Guardado": "Saved", "Guardado en el inventario": "Saved to inventory",
    "Abriendo Casita Stock": "Opening Casita Stock", "Abriendo Casita Stock…": "Opening Casita Stock…", "Abriendo tu casa": "Opening your house",
    "Hoy": "Today", "Ayer": "Yesterday", "today": "today", "yesterday": "yesterday", "Este mes": "This month", "Este año": "This year",
    "Por semana": "Per week", "Por mes": "Per month", "Por supermercado": "By store", "Por unidad": "Per unit", "Precio por unidad": "Price per unit",
    "Hace una semana": "A week ago", "En 1 semana": "In 1 week", "En 1 mes": "In 1 month", "En 3 meses": "In 3 months", "Otra fecha": "Other date",
    "Fecha exacta": "Exact date", "Fecha de compra": "Purchase date", "No vence": "Doesn't expire", "Vence": "Expires", "¿Cuándo vence?": "When does it expire?",
    "(déjalo vacío si no vence)": "(leave empty if it doesn't expire)", "(mira la fecha en el empaque)": "(check the date on the package)",
    "(para tu lista de compras)": "(for your shopping list)",
    "Mujer": "Woman", "Hombre": "Man", "Tú": "You", "Levi (tú)": "Levi (you)",

    // ——— Lugares, categorías y empaques
    "Nevera": "Fridge", "Congelador": "Freezer", "Despensa": "Pantry", "Baño": "Bathroom", "Lavandería": "Laundry room", "En casa": "At home", "en casa": "at home", "en casa.": "at home.",
    "Lácteos": "Dairy", "Frutas y verduras": "Fruits and vegetables", "Carnes": "Meat", "Panadería": "Bakery", "Bebidas": "Drinks",
    "Congelados": "Frozen", "Limpieza": "Cleaning", "Higiene": "Personal care", "Mascotas": "Pets",
    "Bolsa": "Bag", "Bolsas": "Bags", "Botella": "Bottle", "Botellas": "Bottles", "Caja": "Box", "Cajas": "Boxes", "Cartón": "Carton", "Lata": "Can",
    "Paquete": "Pack", "Paquetes": "Packs", "Frascos": "Jars", "Rollos": "Rolls", "Tubos": "Tubes", "Barras": "Bars", "Suelto": "Loose", "2 unidades": "2 units",
    "Arriba": "Top", "Abajo": "Bottom", "Puerta": "Door", "Estantes": "Shelves", "Cajones": "Drawers", "Otro lado": "Somewhere else",
    "Dónde se guarda": "Where it's kept", "¿Dónde lo guardas?": "Where do you keep it?", "¿Qué tipo de producto es?": "What kind of product is it?",
    "¿Cómo cuentas este producto?": "How do you count this product?", "Cualquier tienda": "Any store",

    // ——— Inventario y estados
    "Lo que hay en casa": "What's at home", "Hay que comprar": "Need to buy", "Queda poco": "Running low", "Se acabó": "Ran out", "Se acabó.": "Ran out.",
    "Hay suficiente": "Enough", "Comprar pronto": "Buy soon", "Ya lo tienes": "You already have it", "Producto conocido": "Known product", "Producto nuevo": "New product",
    "Buscar producto, marca o código": "Search product, brand or code", "Agregar un producto": "Add a product", "Agregar uno": "Add one", "Quitar uno": "Remove one",
    "Borrar del inventario": "Delete from inventory", "Ver inventario": "View inventory", "Sobre este producto": "About this product",
    "Sin foto. Agrégala para reconocerlo más rápido.": "No photo. Add one to recognize it faster.",
    "Toca la foto de un producto para ver su ficha y la descripción de la IA.": "Tap a product photo to see its details and the AI description.",
    "Lo que se va a acabar": "What's running out", "Lo que vence hoy o mañana": "What expires today or tomorrow", "vencen pronto.": "expire soon.",
    "Usado": "Used", "Usé 1": "I used 1", "Tienes": "You have", "Te queda 1": "1 left", "Sumaste": "You added", "Vas a agregar": "You're adding",
    "Ya está en el inventario de la casa": "It's already in the house inventory", "Agregado a mano": "Added by hand",
    "Actualizar también el inventario": "Also update the inventory", "Consejos:": "Tips:", "Por qué:": "Why:", "Qué hacer": "What to do",
    "Toca para verlo en tu lista.": "Tap to see it on your list.", "Úsalo pronto": "Use it soon", "Última compra": "Last purchase", "Último precio": "Last price",
    "Cómo viene": "How it comes", "¿Cómo viene?": "How does it come?", "Avisar al": "Remind me at", "Avisar cuando queden": "Remind me when there are",
    "Avísame cuando queden": "Remind me when there are", "Avisarme cuando llegue al": "Remind me when it reaches",
    "Avisarme cuando queden 3 (según lo que usas)": "Remind me when 3 are left (based on what you use)", "No avisar": "Don't remind me",
    "Según cómo lo usan en casa.": "Based on how your house uses it.", "Te digo cuánto te dura y te aviso antes de que se acabe. Solo marca cuando abras uno nuevo: no tienes que contar nada.": "I'll tell you how long it lasts and remind you before it runs out. Just mark when you open a new one: no counting needed.",
    "¿Cuándo empezaste a usar el que está abierto?": "When did you start using the open one?", "Consumo inteligente": "Smart usage", "Empezar a medir": "Start measuring",
    "Así te avisamos a tiempo antes de que se acabe o se venza.": "That way we remind you before it runs out or expires.",
    "Descargar inventario (Excel)": "Download inventory (Excel)", "Guardar una copia": "Save a copy", "Importar una copia (.json)": "Import a copy (.json)",
    "Usa “Importar” para traer tus productos de la versión anterior con el archivo importar.json.": "Use “Import” to bring your products from the previous version with the importar.json file.",

    // ——— Registro de producto (pasos)
    "Escanear": "Scan", "Escanear código": "Scan barcode", "Escanear código de barras": "Scan barcode", "Toca aquí para escanear": "Tap here to scan",
    "Apunta la cámara al código de barras del empaque.": "Point the camera at the barcode on the package.", "o escribe los números del código": "or type the barcode numbers",
    "Números del código de barras": "Barcode numbers", "Mi producto no tiene código: usar una foto": "My product has no barcode: use a photo",
    "Mi producto no tiene código: usar una foto (la IA lee la etiqueta)": "My product has no barcode: use a photo (the AI reads the label)",
    "La IA lee la etiqueta": "The AI reads the label", "La IA está mirando el producto…": "The AI is looking at the product…",
    "Toma una foto de la etiqueta y la IA llena los datos por ti.": "Take a photo of the label and the AI fills in the details for you.",
    "Se abre la cámara. También puedes elegir una foto.": "The camera opens. You can also choose a photo.", "¿Es este producto?": "Is this the product?",
    "Revisa el nombre y corrige lo que haga falta.": "Check the name and fix anything needed.", "Nombre del producto": "Product name",
    "¿Qué producto compraste?": "What product did you buy?", "¿Cuántos compraste?": "How many did you buy?", "¿Cuándo los compraste?": "When did you buy them?",
    "¿Dónde lo compraste?": "Where did you buy it?", "¿Dónde compraste?": "Where did you buy?", "¿Cuánto costó cada uno?": "How much did each one cost?",
    "Toca + o −. El precio y la tienda son opcionales.": "Tap + or −. Price and store are optional.", "¡Último paso!": "Last step!", "Últimos detalles": "Final details",
    "Revisa antes de guardar. Puedes cambiar cualquier dato.": "Check before saving. You can change any detail.",
    "El precio es opcional. Con precios, el asistente te muestra cuánto gastas y dónde sale más barato.": "Price is optional. With prices, the assistant shows how much you spend and where it's cheaper.",
    "Registra varios productos seguidos y revísalos todos juntos al final.": "Log several products in a row and review them all together at the end.",
    "Ej.: Arroz blanco": "E.g.: White rice", "Ej.: 1 kg": "E.g.: 1 kg", "Ej.: 2.50": "E.g.: 2.50", "Ej.: 7702511000014": "E.g.: 7702511000014",
    "Ej.: supermercado del barrio": "E.g.: neighborhood store", "Ej.: Levi": "E.g.: Levi", "Ej.: Diana": "E.g.: Diana", "Ej.: 4F7A2C": "E.g.: 4F7A2C",
    "Ej. La leche la compramos deslactosada": "E.g. We buy lactose-free milk", "Confirma los cambios": "Confirm the changes",
    "Escanear factura": "Scan receipt", "¿Ya compraste? Escanea la factura": "Already shopped? Scan the receipt",
    "Toma una foto o sube el PDF de tu compra y la IA agrega todos los productos.": "Take a photo or upload the PDF of your purchase and the AI adds every product.",
    "La IA suma al inventario todo lo de la factura.": "The AI adds everything on the receipt to the inventory.", "Revisa tu compra": "Review your purchase",
    "Ajusta cantidades y, si quieres, el precio de cada uno.": "Adjust quantities and, if you want, the price of each one.", "¡Compra guardada!": "Purchase saved!",
    "Ver en el historial de compras": "View in purchase history",

    // ——— Lista y supermercado
    "Agregar a la lista": "Add to list", "Agregar algo, ej. pan": "Add something, e.g. bread", "A la lista": "To the list", "Quitar de la lista": "Remove from list",
    "Se quitó de la lista": "Removed from the list", "Agregar todo a mi lista": "Add all to my list", "Pasar todo a mi lista": "Move all to my list",
    "Te recomiendo comprar": "I recommend buying", "en la lista.": "on the list.", "en la lista. Ya marcaste": "on the list. You've already checked",
    "Estoy en el supermercado": "I'm at the store", "¿Dónde vas a comprar?": "Where are you shopping?", "Toca lo que metes": "Tap what you put in",
    "Marca lo que vas metiendo al carrito. Al terminar, todo se suma a tu inventario.": "Check what you put in the cart. When you finish, it all goes into your inventory.",
    "Pantalla grande para marcar lo que metes, con el total en vivo. También por voz.": "Big screen to check off what you grab, with a live total. Voice works too.",
    "Decir lo que metiste al carrito": "Say what you put in the cart", "Marca lo que compraste": "Check what you bought", "Total aproximado:": "Approximate total:",
    "Ya comprado hoy por la familia": "Already bought today by the family", "Dónde sale más barato": "Where it's cheaper", "Más barato en": "Cheaper at",
    "Subieron de precio": "Prices went up", "Cambios de precio": "Price changes", "Cambios": "Changes", "Compras guardadas": "Saved purchases",
    "Historial de compras y gastos": "Purchase and spending history", "Tus compras y gastos": "Your purchases and spending", "Tus gastos": "Your spending",
    "Cada compra guardada, cuánto gastas, dónde y qué subió de precio.": "Every saved purchase, how much you spend, where, and what went up in price.",
    "Aún no hay compras guardadas. Aparecen aquí al escanear una factura o al terminar una compra grande o tu lista.": "No saved purchases yet. They show up here when you scan a receipt or finish a big shopping trip or your list.",
    "Lo que más compras": "What you buy most", "Gastado": "Spent", "gastado este mes": "spent this month", "este mes": "this month", "ahora": "now",
    "con código": "with code", "con QR": "with QR", "sin precio aquí": "no price here", "Se acabó: comprar": "Ran out: buy",
    "Tus gastos y lo que la IA recomienda según lo que usas.": "Your spending and what the AI recommends based on what you use.",

    // ——— Presupuesto
    "Presupuesto del mes": "Monthly budget", "Poner un presupuesto": "Set a budget", "Cambiar presupuesto": "Change budget", "Quitar el presupuesto": "Remove the budget",
    "Presupuesto quitado": "Budget removed", "Gastado del presupuesto": "Budget spent", "¿Cuánto quieren gastar al mes?": "How much do you want to spend per month?",
    "Escribe cuánto quieren gastar al mes": "Type how much you want to spend per month", "Pon cuánto quieres gastar al mes y te aviso cuando vayas cerca.": "Set how much you want to spend per month and I'll let you know when you're close.",
    "Es para toda la casa: todos ven lo mismo. Cuenta las compras que tienen precio.": "It's for the whole house: everyone sees the same. It counts purchases that have a price.",
    "Ya gastaste todo el presupuesto de este mes.": "You've spent this month's whole budget.", "Con esta compra llegarías al": "With this purchase you'd reach",

    // ——— IA y análisis
    "Analizar mi inventario": "Analyze my inventory", "Analizar otra vez": "Analyze again", "Análisis de tu inventario": "Your inventory analysis",
    "La IA revisa lo que tienes, lo que usas, lo que vence y lo que gastas, y te dice qué comprar y cómo mejorar.": "The AI checks what you have, what you use, what expires and what you spend, and tells you what to buy and how to improve.",
    "La IA revisa tu consumo y te dice qué más deberías comprar.": "The AI checks your usage and tells you what else you should buy.",
    "Revisando tu inventario, tus gastos y tus hábitos… puede tardar unos segundos.": "Checking your inventory, spending and habits… this may take a few seconds.",
    "Revisando tu inventario…": "Checking your inventory…", "Hubo un problema con la IA. Inténtalo otra vez.": "There was a problem with the AI. Try again.",
    "Según lo que tienes y cómo lo usan en casa. Nada se agrega sin que toques.": "Based on what you have and how your house uses it. Nothing is added until you tap.",
    "Tu casa está bien.": "Your house is in good shape.", "Nada todavía.": "Nothing yet.",

    // ——— Revisar nevera / congelador / despensa (2.7)
    "Revisar la nevera": "Check the fridge", "Revisar el congelador": "Check the freezer", "Revisar la despensa": "Check the pantry",
    "Revisar con una foto": "Check with a photo", "Qué lugar revisar": "Which place to check", "Toma una foto y te digo qué falta comprar": "Take a photo and I'll tell you what to buy",
    "Toma al menos una foto": "Take at least one photo", "Contando lo que hay…": "Counting what's there…", "Comparando con tu inventario y tus reglas": "Comparing with your inventory and your rules",
    "Comparo lo que veo con los": "I compare what I see with the", "Consejos": "Tips", "buena luz, que se vean las etiquetas y mueve lo que tape otras cosas.": "good light, labels visible, and move anything that hides other things.",
    "Lo que no veo no lo borro: te pregunto. Nada cambia hasta que tocas el botón de abajo.": "I don't delete what I can't see: I ask you. Nothing changes until you tap the button below.",
    "Aún no abro ninguno": "I haven't opened any yet", "Las otras están en otro lado": "The others are somewhere else", "Está escondido": "It's hidden",
    "¿Se acabó o está escondido?": "Did it run out or is it hidden?", "Vi algo que no tienes registrado": "I saw something you haven't logged",
    "Pone las cantidades que vi (cuenta como corrección, no como consumo)": "Sets the amounts I saw (counts as a correction, not usage)",
    "Todo está por encima de lo que pusiste en “Avisar cuando queden”.": "Everything is above what you set in “Remind me when there are”.",
    "no estoy segura": "not sure",

    // ——— Lilu (asistente)
    "Lilu": "Lilu", "Hola, soy Lilu": "Hi, I'm Lilu", "Habla con Lilu": "Talk to Lilu", "Hablar con Lilu": "Talk to Lilu", "Hablar con el asistente": "Talk to the assistant",
    "Hablar": "Talk", "Toca para hablar": "Tap to talk", "Terminar de hablar": "Stop talking", "Dejar de escuchar": "Stop listening", "Lilu está hablando": "Lilu is speaking",
    "Escribir en lugar de hablar": "Type instead of talking", "Te escucho… habla ahora": "I'm listening… talk now", "Te escucho… di “metí 2 leches”": "I'm listening… say “I put in 2 milks”",
    "No te escuché. Toca el micrófono y vuelve a intentarlo.": "I didn't hear you. Tap the microphone and try again.", "No entendí.": "I didn't understand.",
    "Déjame revisar…": "Let me check…", "Di “sí” o “no”": "Say “yes” or “no”", "Tócame y di “sí” o “no”, o usa los botones": "Tap me and say “yes” or “no”, or use the buttons",
    "Tócame y dime qué compraste, qué usaste o pregúntame cuánto queda.": "Tap me and tell me what you bought, what you used, or ask me how much is left.",
    "Hola, soy Lilu. Toca el micrófono y pregúntame cuánto hay de algo, dime qué compraste o usaste, o pregúntame qué falta y qué vence. Todo lo reviso en tu inventario antes de responder.": "Hi, I'm Lilu. Tap the microphone and ask me how much of something there is, tell me what you bought or used, or ask me what's missing and what expires. I check your inventory before answering.",
    "Pregúntale cuánto hay, dile qué compraste o usaste y pídele consejos. Revisa tu inventario antes de responder y tú confirmas cada cambio.": "Ask how much there is, tell it what you bought or used, and ask for tips. It checks your inventory before answering and you confirm every change.",
    "Toca un ejemplo": "Tap an example", "Díselo a Lilu": "Tell Lilu", "Ver conversación": "View conversation", "Listo, guardado.": "Done, saved.",
    "Listo, guardado. ¿Algo más?": "Done, saved. Anything else?", "Listo, lo deshice.": "Done, I undid it.", "Listo, se deshizo": "Done, it was undone",
    "Listo, está en tu lista.": "Done, it's on your list.", "Está bien, no guardé nada.": "Okay, I didn't save anything.", "Sí, agrégalo": "Yes, add it",
    "¿Algo más? Di “gracias” para terminar.": "Anything else? Say “thanks” to finish.",
    "No hago pedidos en tiendas, pero puedo agregarlo a tu lista de compras.": "I don't place store orders, but I can add it to your shopping list.",
    "Cómo te atiende Lilu": "How Lilu helps you", "¿Cómo te atiende Lilu?": "How does Lilu help you?", "Voz y texto": "Voice and text", "Solo voz": "Voice only",
    "Solo voz (manos libres)": "Voice only (hands-free)", "Conversación continua": "Continuous conversation", "Contestar en voz alta": "Answer out loud",
    "Habla normal. Cuando te calles, Lilu entiende y responde.": "Talk normally. When you stop, Lilu understands and answers.",
    "Habla y te responde en voz alta. En pantalla ves solo lo que entendió y lo que va a guardar.": "Talk and it answers out loud. On screen you only see what it understood and what it will save.",
    "Además muestra toda la conversación escrita, como un chat.": "It also shows the whole conversation in writing, like a chat.",
    "Después de responder, vuelve a escucharte. Di “gracias” para terminar.": "After answering, it listens again. Say “thanks” to finish.",
    "En “Voz y texto”, lee sus respuestas con la voz elegida. En “Solo voz” siempre habla.": "In “Voice and text”, it reads its answers with the chosen voice. In “Voice only” it always speaks.",
    "En los dos modos, nada se guarda sin tu “sí”.": "In both modes, nothing is saved without your “yes”.",
    "Voz": "Voice", "Voz del teléfono": "Phone voice", "Personaje y tipo de voz": "Character and voice type", "Escuchar cómo suena": "Hear how it sounds",
    "Idioma": "Language", "Idioma para escucharte": "Language for listening to you", "Llamarlo con Siri": "Call it with Siri",
    "En la app Atajos crea un atajo con la acción": "In the Shortcuts app, create a shortcut with the action", "En la app Atajos crea un atajo que abra": "In the Shortcuts app, create a shortcut that opens",
    "Abrir app → Casita Stock": "Open App → Casita Stock", "y ponle de nombre": "and name it",
    ". Así dices “Oye Siri, Lilu”, se abre la app y tocas el micrófono.": ". Then you say “Hey Siri, Lilu”, the app opens and you tap the microphone.",
    ". Así puedes decir “Oye Siri, Lilu” y se abre listo para escucharte.": ". Then you can say “Hey Siri, Lilu” and it opens ready to listen.",
    "Solo cambia en este teléfono. Las pantallas, los avisos y Lilu usan este idioma; los nombres de tus productos quedan como los escribiste.": "Only changes on this phone. Screens, reminders and Lilu use this language; your product names stay as you wrote them.",
    // Ejemplos que se tocan (se mandan a Lilu tal cual se ven)
    "¿Cuánta leche queda?": "How much milk is left?", "¿Qué cocino hoy?": "What should I cook today?", "¿Qué cocino con lo que hay?": "What can I cook with what I have?",
    "¿Qué cocino con lo que vence pronto?": "What can I cook with what expires soon?", "¿Qué vence pronto?": "What expires soon?", "¿Qué me falta para esta semana?": "What do I need for this week?",
    "¿Qué me recomiendas comprar?": "What do you recommend I buy?", "¿Cómo puedo ahorrar en mis compras?": "How can I save on my shopping?", "¿Se me olvida algo?": "Am I forgetting anything?",
    "¿Qué estoy comprando de más?": "What am I buying too much of?", "¿Cómo van tus compras?": "How is your shopping going?", "¿Cómo te llamas?": "What's your name?",
    "¿Qué recuerdas de mí?": "What do you remember about me?", "¿Todo está bien?": "Is everything okay?", "¿Volviste del supermercado?": "Back from the store?",
    "Compré 2 leches en el supermercado": "I bought 2 milks at the store", "Se acabó el detergente": "The detergent ran out",
    "“Compré 2 leches en el supermercado”, “se acabó el arroz” o “¿cuánta leche queda?”": "“I bought 2 milks at the store”, “the rice ran out” or “how much milk is left?”",
    "“deshazlo”": "“undo it”", "“sí”": "“yes”",

    // ——— Memoria de Lilu
    "Memoria de Lilu": "Lilu's memory", "Lo que Lilu recuerda": "What Lilu remembers", "Usar lo que recuerda": "Use what it remembers", "Ofrecer guardar cosas útiles": "Offer to save useful things",
    "Antes de recordar algo te pregunta. Nunca guarda claves ni datos de tarjetas.": "It asks before remembering anything. It never saves passwords or card details.",
    "Solo guarda lo que tú confirmas. Las conversaciones no se guardan.": "It only saves what you confirm. Conversations aren't saved.",
    "Tus marcas, tiendas y costumbres para darte mejores consejos.": "Your brands, stores and habits, to give you better tips.",
    "de tu casa, como tus marcas y tiendas. Solo lo que tú confirmaste.": "of your house, like your brands and stores. Only what you confirmed.",
    "Todavía no recuerda nada. Dile, por ejemplo, “recuerda que la leche la compramos deslactosada”.": "It doesn't remember anything yet. Tell it, for example, “remember we buy lactose-free milk”.",
    "Enséñale algo": "Teach it something", "Recuerda": "Remember", "Lo recordaré": "I'll remember", "Listo, lo recordaré": "Done, I'll remember", "Listo, lo recordaré.": "Done, I'll remember.",
    "Listo, ya lo olvidé.": "Done, I forgot it.", "Entendido, no lo guardo.": "Got it, I won't save it.", "¿Quieres que lo recuerde?": "Do you want me to remember it?",
    "Sí, recuérdalo": "Yes, remember it", "Sí, olvídalo": "Yes, forget it", "¿Lo olvido?": "Should I forget it?", "¿Olvido esto?": "Should I forget this?",
    "¿Corrijo este recuerdo?": "Should I fix this memory?", "Guardar recuerdo": "Save memory", "Corregir recuerdo": "Fix memory", "Pausar este recuerdo": "Pause this memory",
    "Usar este recuerdo": "Use this memory", "Recuerdo guardado": "Memory saved", "Recuerdo guardado para toda la casa": "Memory saved for the whole house",
    "Recuerdo corregido": "Memory fixed", "Recuerdo borrado": "Memory deleted", "Recuerdo deshecho": "Memory undone", "Recuerdo en pausa": "Memory paused",
    "No se guardó el recuerdo": "The memory wasn't saved", "Olvidado": "Forgotten", "Gusto": "Preference", "Gusto · en pausa": "Preference · paused",
    "Borrar todos mis recuerdos": "Delete all my memories", "¿Borrar todos tus recuerdos? No se puede deshacer.": "Delete all your memories? This can't be undone.",
    "Sí, borrar": "Yes, delete", "Sí, borrar todos": "Yes, delete all", "Se borra para siempre.": "It's deleted forever.",
    "Para toda la casa": "For the whole house", "Toda la casa": "The whole house", "Solo para mí": "Just for me", "Solo tú": "Only you", "Quién lo ve": "Who sees it",
    "Los ve toda la familia y cualquiera puede corregirlos.": "The whole family sees them and anyone can fix them.", "Los ves y los cambias solo tú.": "Only you see and change them.",
    "Por tu seguridad no guardo claves ni datos de tarjetas.": "For your safety I don't save passwords or card details.",
    "Puedes verlo, corregirlo o borrarlo en Ajustes → Memoria.": "You can view, fix or delete it in Settings → Memory.",
    "Falta activar la memoria en Supabase (archivo memoria-asistente.sql).": "Memory still needs to be turned on in Supabase (memoria-asistente.sql file).",
    "Falta un paso en Supabase.": "One step is missing in Supabase.", "en el SQL Editor para que Lilu pueda recordar. Mientras tanto no se guarda nada.": "in the SQL Editor so Lilu can remember. Until then nothing is saved.",

    // ——— Avisos
    "Avisos en el iPhone": "iPhone reminders", "Avisos apagados": "Reminders off", "Avisarme cada día": "Remind me every day", "¿A qué hora?": "At what time?",
    "Un aviso con lo que se acaba y lo que vence. Solo si hay algo que contar.": "One reminder with what's running out and what's expiring. Only when there's something to tell.",
    "Probar un aviso ahora": "Test a reminder now", "En 10 segundos te llega un aviso de prueba. Sal de la app para verlo": "A test reminder arrives in 10 seconds. Leave the app to see it",
    "El iPhone no dio permiso para avisos": "The iPhone didn't allow reminders", "El iPhone tiene los avisos apagados para Casita Stock. Enciéndelos en": "The iPhone has reminders turned off for Casita Stock. Turn them on in",
    "Ajustes del iPhone → Casita Stock → Notificaciones": "iPhone Settings → Casita Stock → Notifications", "Mientras Casita Stock está abierta. Solo en este teléfono.": "While Casita Stock is open. Only on this phone.",
    "Avisarme cuando alguien de la casa compra": "Notify me when someone in the house buys", "Te aviso cuando alguien compre": "I'll let you know when someone buys", "Avisos de la familia en silencio": "Family notifications muted", "Cerrar aviso": "Close notice",

    // ——— Familia, casa e invitaciones
    "Tu casa": "Your house", "Nombre de la casa": "House name", "Código de la casa": "House code", "Tu nombre": "Your name", "Crear mi casa": "Create my house",
    "Creó la casa": "Created the house", "En familia": "With family", "Invitar a tu familia": "Invite your family", "Compartir código": "Share code", "Compartir enlace": "Share link",
    "Mostrar QR": "Show QR", "Cambiar código": "Change code", "Código nuevo listo": "New code ready", "Escanear QR de la casa": "Scan the house QR",
    "Que tu familiar lo escanee con la cámara del teléfono.": "Have your family member scan it with the phone camera.",
    "Si se cambia el código, este QR y el enlace dejan de servir.": "If the code changes, this QR and the link stop working.",
    "¿Seguro? El código y el QR anteriores dejarán de servir": "Sure? The old code and QR will stop working",
    "Todos los que se unan a la misma casa ven el mismo inventario y la misma lista de compras.": "Everyone who joins the same house sees the same inventory and shopping list.",
    "Invita a tu familia desde Ajustes con el código de tu casa: todos ven la misma lista y el mismo inventario.": "Invite your family from Settings with your house code: everyone sees the same list and inventory.",
    "Invita a tu familia desde Ajustes (el engranaje de arriba) con el código de tu casa. Todos verán el mismo inventario y la misma lista, y en cada producto verás quién compró o usó.": "Invite your family from Settings (the gear at the top) with your house code. Everyone will see the same inventory and list, and each product shows who bought or used it.",
    "Borrar las fotos": "Delete the photos", "Describir": "Describe", "Secciones": "Sections", "Toca otra vez para cancelar": "Tap again to cancel", "Ver y corregir": "View and fix", "¿Cuándo?": "When?",
    "Quiénes están": "Who's in", "Administrador": "Admin", "Miembro": "Member", "Bloqueados": "Blocked", "Solicitudes pendientes": "Pending requests",
    "Toca para aprobar o rechazar": "Tap to approve or decline", "Tú decides quién entra.": "You decide who gets in.", "Quitar de la casa": "Remove from the house",
    "Quitar y bloquear": "Remove and block", "Desbloqueado: ya puede volver a pedir unirse": "Unblocked: they can ask to join again",
    "Deja de ver el inventario, la lista y la actividad. Más adelante podría volver a pedir unirse y tú decides.": "They stop seeing the inventory, the list and the activity. Later they could ask to join again and you decide.",
    "Pidió entrar con el QR de la casa": "Asked to join with the house QR", "Pidió entrar con el código de la casa": "Asked to join with the house code",
    "Pedir unirme a una casa": "Ask to join a house", "Pedir unirme con el código": "Ask to join with the code", "Solicitar unirme": "Request to join", "Cancelar solicitud": "Cancel request",
    "Esperando aprobación": "Waiting for approval", "Le avisamos a quien administra": "We'll notify the admin", "Puedes cerrar la app. Tu solicitud queda guardada.": "You can close the app. Your request is saved.",
    "Al pedir unirte, quien administra la casa recibe tu solicitud y decide si entras.": "When you ask to join, the house admin gets your request and decides if you're in.",
    "Envía tu solicitud. Cuando quien administra la casa la apruebe, verás el inventario y la lista de compras.": "Send your request. When the house admin approves it, you'll see the inventory and the shopping list.",
    "Escanear el QR solo envía una solicitud. Te avisamos para que la apruebes o la rechaces.": "Scanning the QR only sends a request. We'll notify you so you can approve or decline it.",
    "Con el QR o el código, la persona": "With the QR or the code, the person", "pide": "asks to", "unirse. Entra cuando quien administra la casa lo apruebe.": "join. They get in when the house admin approves.",
    "unirse. Nadie entra hasta que tú lo apruebes.": "join. Nobody gets in until you approve.", ". Cuando te apruebe, entrarás solo.": ". When they approve you, you'll get in automatically.",
    "Solicitud rechazada": "Request declined", "Tu solicitud no fue aprobada": "Your request wasn't approved",
    "Esa invitación ya no sirve. Pide el código o el QR nuevo.": "That invite no longer works. Ask for the new code or QR.",
    "No es posible unirte a esta casa. Habla con quien te invitó.": "You can't join this house. Talk to whoever invited you.", "No puede pedir unirse a esta casa": "Can't ask to join this house",
    "No pude leer el QR. Acércate más, con buena luz, y que se vea completo.": "I couldn't read the QR. Get closer, with good light, and make sure it's fully visible.",
    "Quien administra la casa te quitó de ella y borramos de este teléfono los datos de esa casa.": "The house admin removed you, and we deleted that house's data from this phone.",
    "No, gracias. Quiero crear mi propia casa": "No thanks. I want to create my own house", "¿Solo quieres probar?": "Just want to try it?", "o si alguien de tu familia ya la creó": "or if someone in your family already created it",
    "La ven solo las personas de tu casa, en los avisos y en la actividad.": "Only people in your house see it, in notifications and in the activity.",

    // ——— Actividad familiar
    "Actividad familiar": "Family activity", "Ver actividad familiar": "View family activity", "Movimientos recientes": "Recent activity", "Marcar como leída": "Mark as read",
    "Todavía no hay actividad. Aquí verás quién compra, agrega, usa o borra productos en la casa.": "No activity yet. Here you'll see who buys, adds, uses or deletes products in the house.",

    // ——— Cuenta, nube y conexión
    "Tus datos": "Your data", "Tus datos se guardan en la nube": "Your data is saved in the cloud", "En la nube": "In the cloud", "Cerrar sesión": "Sign out",
    "Modo demo": "Demo mode", "Modo demo.": "Demo mode.", "Los datos se guardan solo en este teléfono y la IA está apagada.": "Data is saved only on this phone and the AI is off.",
    "Sin conexión": "Offline", "Sin conexión. Puedes seguir: tus cambios se guardan en el teléfono.": "Offline. You can keep going: your changes are saved on the phone.",
    "Puedes seguir usando la app: los cambios se suben solos al volver la señal": "You can keep using the app: changes upload on their own when the signal returns",
    "Hay cambios guardados en este teléfono que se suben solos cuando vuelva la conexión": "There are changes saved on this phone that upload on their own when the connection returns",
    "Se subió tu cambio a la nube": "Your change was uploaded to the cloud", "Un cambio hecho sin conexión no se pudo subir (sin permiso).": "A change made offline couldn't be uploaded (no permission).",
    "Probar la conexión otra vez": "Test the connection again", "Pega el archivo": "Paste the file", "Instalar en el teléfono": "Install on the phone", "Instálala en tu iPhone:": "Install it on your iPhone:",
    "En iPhone: abre esta página en Safari, toca Compartir y luego “Añadir a pantalla de inicio”.": "On iPhone: open this page in Safari, tap Share and then “Add to Home Screen”.",
    "toca Compartir en Safari y luego “Añadir a pantalla de inicio”.": "tap Share in Safari and then “Add to Home Screen”.",
    "En Safari el iPhone no deja que la app avise con la app cerrada. Aquí verás el número de pendientes en el ícono y los avisos al abrirla. Con la app de Xcode los avisos llegan aunque esté cerrada.": "In Safari the iPhone doesn't let the app notify you while closed. Here you'll see the pending count on the icon and the reminders when you open it. With the Xcode app, reminders arrive even when it's closed.",
    "Revisa esto": "Check this", "ningún lugar": "no place", "Así te llegarán los avisos de lo que se acaba y lo que vence.": "This is how reminders about what runs out and what expires will look.",
    // Respuestas rápidas de Lilu (sin IA)
    "Con gusto. Aquí estoy cuando me necesites.": "My pleasure. I'm here whenever you need me.", "No había nada para guardar.": "There was nothing to save.",
    "Alguien cambió el inventario mientras tanto. Revisa los números nuevos y dime sí otra vez.": "Someone changed the inventory meanwhile. Check the new numbers and say yes again.",
    "No pude deshacerlo: alguien cambió ese producto mientras tanto.": "I couldn't undo it: someone changed that product meanwhile.",
    "¿Quieres que lo recuerde? Di sí o no.": "Do you want me to remember it? Say yes or no.", "Por ahora no hace falta comprar nada.": "You don't need to buy anything for now.",
    "No falta nada en casa.": "Nothing is missing at home.", "Nada vence esta semana.": "Nothing expires this week.", "Revisa la tarjeta y toca Guardar.": "Check the card and tap Save.",
    "No entendí. Prueba con algo como: compré 2 leches, usé un arroz o ¿cuánta leche hay?": "I didn't understand. Try something like: I bought 2 milks, I used a rice, or how much milk is there?",
    "(La IA no está disponible, uso el modo básico.)": "(The AI isn't available, I'm using basic mode.)",
    // ——— Revisar que aprende (2.9)
    "Mirando cada foto…": "Looking at each photo…", "Anoto una por una lo que veo": "Noting everything I see, one by one", "Comparando con tu inventario…": "Comparing with your inventory…",
    "Uso lo que aprendí en otras revisiones": "Using what I learned in past checks", "Abre bien la puerta": "Open the door wide", "Con los cajones abiertos": "With the drawers open",
    "Esa foto salió muy oscura.": "That photo is too dark.", "Esa foto salió movida.": "That photo is blurry.", "Tócala para tomarla otra vez, o sigue así.": "Tap it to retake it, or keep going.",
    "Comparo lo que veo con tu inventario y con tu regla “Avisar cuando queden”, y aprendo de lo que me corrijas. Las fotos no se guardan.": "I compare what I see with your inventory and your “Remind me when there are” rule, and I learn from your corrections. Photos aren't saved.",
    "No pude revisar una de las fotos.": "I couldn't check one of the photos.", "Te muestro lo de las demás.": "Here's what I found in the others.",
    "No sé qué hay aquí": "I don't know what's in here", "Dime qué es y la próxima vez lo sabré.": "Tell me what it is and I'll know next time.", "Si no me dices, no lo cuento.": "If you don't, I won't count it.",
    "No llevo inventario de esto": "Not tracked", "No hay esto": "Not there", "seguro": "sure", "casi seguro": "almost sure", "por su foto": "by its photo", "lo aprendí antes": "learned before",
    "por su nombre": "by its name", "por su parecido": "by resemblance", "Esto es": "This is", "No llevar inventario de esto": "Don't track this", "No hay esto (la IA se equivocó)": "It's not there (the AI was wrong)",
    "Cuántos hay": "How many", "Elige qué es (si no, no se cuenta)": "Choose what it is (otherwise it's not counted)", "Listo, aprendí de esta revisión": "Done, I learned from this check", "Olvidar cómo se ve": "Forget how it looks",
    "Guardar recortes de referencia": "Save reference crops", "Una miniatura de cada producto, solo cuando lo confirmas. Ayuda a distinguir envases parecidos. Para toda la casa.": "A small thumbnail of each product, only when you confirm it. Helps tell similar packages apart. For the whole house.",
    "Borrar todo lo aprendido": "Delete everything learned", "Toca otra vez para borrar todo lo aprendido": "Tap again to delete everything learned", "Borré todo lo aprendido": "Deleted everything learned",
    "Todavía no ha aprendido nada.": "It hasn't learned anything yet.", "Aprende cada vez que confirmas una revisión.": "It learns every time you confirm a check.",
    "Corrige lo que vi mal: así aprendo para la próxima": "Fix what I got wrong: that's how I learn for next time", "tu casa": "your house",
    "Sobras y recipientes sin etiqueta: no las cuento": "Leftovers and unlabeled containers: I don't count them", "Sin etiqueta ni marca: no las cuento": "No label or brand: I don't count them",
    "Contar": "Count", "Toca “Contar” si sí quieres llevar inventario de algo. Lo cambias en Ajustes → Revisar con una foto.": "Tap “Count” if you do want to track something. Change this in Settings → Check with a photo.",
    "Toca ✕ en lo que no quieres contar y no te lo vuelvo a mostrar.": "Tap ✕ on what you don't want to count and I won't show it again.",
    "Qué mostrar después de revisar": "What to show after a check", "Lo que compro": "What I buy", "Solo con marca": "Only branded", "Todo": "Everything",
    "Lo que tiene marca, frutas, verduras, huevos y carne. Las sobras y recipientes sin etiqueta no se preguntan.": "Branded items, fruit, vegetables, eggs and meat. Leftovers and unlabeled containers aren't asked about.",
    "Solo lo que tiene etiqueta o marca.": "Only things with a label or brand.", "Todo lo que se ve en la foto.": "Everything in the photo.",
    // ——— Mensajes de error y textos que no salen en las pruebas
    "Queda el último": "Last one left", "No tienes permiso para cambiar este inventario.": "You don't have permission to change this inventory.",
    "El inventario está lleno. Borra productos que ya no uses.": "The inventory is full. Delete products you no longer use.",
    "No se pudo guardar. Revisa tu conexión e inténtalo otra vez.": "Couldn't save. Check your connection and try again.",
    "La IA no está disponible ahora. Inténtalo más tarde.": "The AI isn't available right now. Try again later.",
    "La IA no está configurada. Revisa la llave de la API en Vercel.": "The AI isn't set up. Check the API key in Vercel.",
    "La llave de Anthropic no tiene permiso para usar la IA. Revisa en console.anthropic.com que la llave esté activa y en el espacio de trabajo correcto.": "The Anthropic key isn't allowed to use the AI. Check at console.anthropic.com that the key is active and in the right workspace.",
    "Tu cuenta de Anthropic no tiene créditos. Agrégalos en console.anthropic.com → Billing.": "Your Anthropic account has no credits. Add them at console.anthropic.com → Billing.",
    "El modelo de IA no está disponible para tu cuenta de Anthropic. Avísale a quien mantiene la app.": "The AI model isn't available for your Anthropic account. Let whoever maintains the app know.",
    "La IA está ocupada. Espera un momento y vuelve a intentarlo.": "The AI is busy. Wait a moment and try again.", "Tu sesión terminó. Vuelve a iniciar sesión.": "Your session ended. Sign in again.",
    "La IA no pudo usar esa foto. Prueba con otra.": "The AI couldn't use that photo. Try another one.", "La IA no pudo responder a esto.": "The AI couldn't answer this.",
    "La IA respondió en un formato inesperado. Inténtalo otra vez.": "The AI answered in an unexpected format. Try again.",
    "Un cambio no se pudo subir: falta actualizar Supabase.": "A change couldn't be uploaded: Supabase needs an update.", "En este teléfono": "On this phone",
    "Escanea uno tras otro. Al final revisas todo junto.": "Scan one after another. At the end you review everything together.", "Tu factura del supermercado": "Your store receipt",
    "Toma fotos o sube el PDF. La IA lee cada producto y tú revisas antes de guardar.": "Take photos or upload the PDF. The AI reads each product and you review before saving.",
    "Revisión de la factura": "Receipt review", "¿Está bien lo que leyó la IA?": "Is what the AI read right?",
    "Corrige lo que haga falta. Nada cambia en tu inventario hasta que toques Guardar.": "Fix anything needed. Nothing changes in your inventory until you tap Save.",
    "Ya tienes este producto. Solo dime cuántos compraste.": "You already have this product. Just tell me how many you bought.",
    "Ese número está incompleto. Los códigos de barras tienen entre 8 y 13 números.": "That number is incomplete. Barcodes have 8 to 13 digits.",
    "Ese número está incompleto. Los códigos tienen entre 8 y 13 números.": "That number is incomplete. Codes have 8 to 13 digits.",
    "No reconocí un producto en la foto. Escribe los datos o prueba con otra foto.": "I didn't recognize a product in the photo. Type the details or try another photo.",
    "Puedes ver este inventario, pero no cambiarlo. Pide al dueño que te dé permiso de colaborador.": "You can see this inventory but not change it. Ask the owner for collaborator permission.",
    "Puedes ver este inventario, pero no cambiarlo.": "You can see this inventory but not change it.", "Leyendo el código…": "Reading the code…",
    "No se pudo leer. Acerca un poco más la cámara y evita los reflejos, o escribe los números.": "Couldn't read it. Bring the camera a bit closer and avoid glare, or type the numbers.",
    "La IA está leyendo la etiqueta…": "The AI is reading the label…", "La IA llenó estos datos con la foto. Revisa que estén bien.": "The AI filled in these details from the photo. Check they're right.",
    "Encontramos este producto por su código. Revisa que esté bien.": "We found this product by its code. Check it's right.",
    "Toma una foto de la etiqueta y la IA llena los datos.": "Take a photo of the label and the AI fills in the details.",
    "Escribe sus datos una vez y la próxima vez aparecerán solos.": "Type its details once and next time they'll appear on their own.", "Te ayuda a reconocerlo en la lista": "Helps you recognize it on the list",
    "Otro número": "Another number", "¿Es otro tamaño de algo que ya tienes?": "Is it another size of something you already have?",
    "Este código se guardará en ese producto y lo que compres se sumará ahí.": "This code will be saved on that product and what you buy will be added there.",
    "No se pudo abrir esa foto. Prueba con otra.": "Couldn't open that photo. Try another one.", "En casa ya hay": "At home there's already", "para tu lista de compras": "for your shopping list",
    "Según lo que usas, te sugerimos que te avise cuando queden": "Based on what you use, we suggest a reminder when there are", "Ya tenías este producto.": "You already had this product.",
    "¡Listo, guardado!": "Done, saved!", "se acabó": "ran out", "Producto nuevo: escribe su nombre o tómale una foto": "New product: type its name or take a photo",
    "Escanear siguiente código": "Scan next code", "O escribe el código": "Or type the code", "¿Qué producto es?": "What product is it?", "Leer con foto": "Read with a photo",
    "Foto de la etiqueta": "Label photo", "Todavía no has escaneado nada.": "You haven't scanned anything yet.", "No reconocí el producto. Escribe su nombre.": "I didn't recognize the product. Type its name.",
    "No se pudo leer la foto": "Couldn't read the photo", "Abrí otro": "I opened another", "Cargando tu inventario…": "Loading your inventory…", "Tu inventario está vacío": "Your inventory is empty",
    "Escanea el código de barras de un producto para agregarlo.": "Scan a product's barcode to add it.", "No falta nada.": "Nothing is missing.", "No falta nada por comprar.": "Nothing left to buy.",
    "No hay productos aquí.": "No products here.", "Toca otra vez para borrar los ejemplos": "Tap again to delete the examples", "Viene en": "Comes in",
    "No se pudo descargar el archivo.": "Couldn't download the file.", "La foto muestra el producto.": "The photo shows the product.",
    "La IA no está activada. Sigue la guía de instalación para conectarla.": "The AI isn't turned on. Follow the setup guide to connect it.",
    "La IA no está activada todavía. Sigue la guía de instalación para conectarla.": "The AI isn't turned on yet. Follow the setup guide to connect it.",
    "Así se ve en tu inventario y en la lista.": "This is how it looks in your inventory and on the list.", "Cada uno se llama": "Each one is called",
    "El producto necesita un nombre": "The product needs a name", "El producto necesita un nombre.": "The product needs a name.", "Estimación provisional": "Provisional estimate",
    "menos de 1 día": "less than 1 day", "1 día": "1 day", "día": "day", "días": "days", "una nueva": "a new one", "+ 1 en uso": "+ 1 in use", "que está abierto": "that's open",
    "el que está abierto": "the open one", "Pon lo que hay de verdad. No cuenta como consumo.": "Enter what's really there. It doesn't count as usage.", "Uno más": "One more",
    "Te alcanza para": "Enough for", "mañana": "tomorrow", "Mañana": "Tomorrow", "En uso": "In use", "Todavía no sé": "I don't know yet",
    "Estimado con tus compras. Se ajusta cuando registres cambios.": "Estimated from your purchases. It adjusts as you log changes.",
    "Estimado con lo que has usado. Se ajusta cuando registres cambios.": "Estimated from what you've used. It adjusts as you log changes.",
    "Todavía no hay datos.": "No data yet.", "Alguien de tu casa ya registró": "Someone in your house already logged", "Ya registraste": "You already logged",
    "No, era el mismo": "No, it was the same one", "Sí, otro más": "Yes, another one", "Avisarme antes de que se acabe": "Remind me before it runs out",
    "Historial de consumo": "Usage history", "Dejar de medir este producto": "Stop measuring this product", "Ya no se mide. Tu historial se conserva.": "No longer measured. Your history is kept.",
    "hoy o mañana": "today or tomorrow", "Ahora no": "Not now", "Cargando tu lista…": "Loading your list…", "Preparando el asistente…": "Getting the assistant ready…",
    "Escribe el precio cuando registres tus compras, o escanea tus facturas, y aquí verás cuánto gastas al mes, en qué y qué subió de precio.": "Type the price when you log purchases, or scan your receipts, and here you'll see how much you spend per month, on what, and what went up in price.",
    "Preparando la IA…": "Getting the AI ready…", "Cuando tengas productos, la IA podrá analizarlos.": "When you have products, the AI can analyze them.", "Atención": "Heads up",
    "Para comprar mejor": "To shop smarter", "Lo que hace falta ya está en tu lista.": "What you need is already on your list.",
    "Por ahora no hace falta comprar nada esta semana.": "You don't need to buy anything this week for now.", "La memoria está apagada. Puedes encenderla en Ajustes.": "Memory is off. You can turn it on in Settings.",
    // Entrar / cuenta
    "Primero instálala:": "Install it first:", "toca el botón Compartir de Safari y luego": "tap Safari's Share button and then", "“Añadir a pantalla de inicio”": "“Add to Home Screen”",
    "Correo o contraseña incorrectos. Revísalos e intenta otra vez.": "Wrong email or password. Check them and try again.",
    "Ya hay una cuenta con ese correo. Entra con tu contraseña.": "There's already an account with that email. Sign in with your password.",
    "La contraseña es muy corta: usa al menos 8 letras o números.": "The password is too short: use at least 8 letters or numbers.",
    "Muchos intentos seguidos. Espera un minuto y vuelve a intentarlo.": "Too many attempts in a row. Wait a minute and try again.",
    "No se pudo entrar. Revisa tu conexión e intenta otra vez.": "Couldn't sign in. Check your connection and try again.", "Crea tu cuenta": "Create your account",
    "Con tu correo y una contraseña. La usarás para entrar desde cualquier teléfono de la casa.": "With your email and a password. You'll use it to sign in from any phone in the house.",
    "Entra con tu correo y tu contraseña.": "Sign in with your email and password.", "Tu correo": "Your email", "tu@correo.com": "you@email.com", "Crea una contraseña": "Create a password",
    "Contraseña": "Password", "Al menos 8 letras o números": "At least 8 letters or numbers", "Tu contraseña": "Your password", "Mostrar contraseña": "Show password",
    "Ya tengo cuenta: entrar": "I have an account: sign in", "Entrar": "Sign in", "Crear cuenta": "Create account", "Entrar con mi cuenta": "Sign in with my account",
    "¿Olvidaste tu contraseña? Quien administra la app puede cambiarla en Supabase → Authentication → Users.": "Forgot your password? Whoever runs the app can change it in Supabase → Authentication → Users.",
    "Escribe un correo válido, por ejemplo nombre@gmail.com.": "Type a valid email, for example name@gmail.com.", "Escribe tu contraseña.": "Type your password.",
    "Código QR para pedir unirse a la casa": "QR code to ask to join the house", "Ese código no existe. Revisa las letras y números.": "That code doesn't exist. Check the letters and numbers.",
    "No se pudo unir. Revisa tu conexión.": "Couldn't join. Check your connection.", "Escribe tu nombre para que sepan quién pide unirse.": "Type your name so they know who's asking to join.",
    "No hay conexión. Revisa internet e inténtalo otra vez.": "No connection. Check the internet and try again.", "Todavía no responde. Te avisamos aquí apenas lo haga.": "No answer yet. We'll let you know here as soon as they do.",
    "Escribe tu nombre para que tu familia sepa quién compró o usó cada cosa.": "Type your name so your family knows who bought or used each thing.",
    "No se pudo crear la casa. Revisa tu conexión e inténtalo otra vez.": "Couldn't create the house. Check your connection and try again.", "Escribe tu nombre primero.": "Type your name first.",
    "Escribe el código que te compartieron.": "Type the code they shared with you.", "la casa": "the house",
    "Ajustes del iPhone → Accesibilidad → Contenido leído → Voces → Español": "iPhone Settings → Accessibility → Spoken Content → Voices → English",
    "Ponle nombre a tu asistente": "Name your assistant", "Es quien te contesta cuando le preguntas o le dices qué compraste. Puedes cambiarlo después en Ajustes.": "It's who answers when you ask or tell it what you bought. You can change it later in Settings.",
    "Nombre del asistente": "Assistant name", "tu asistente": "your assistant", "Escribe un nombre, por ejemplo Casi": "Type a name, for example Casi", "La IA no respondió": "The AI didn't answer",
    "Respuesta no válida": "Invalid answer", "Sigue la guía de instalación para conectar Supabase y Claude.": "Follow the setup guide to connect Supabase and Claude.",
    "Quien instale la app entra con su correo, elige “Unirme con el código” y escribe este código.": "Whoever installs the app signs in with their email, picks “Join with code” and types this code.",
    "Nadie entra hasta que tú lo apruebes.": "Nobody gets in until you approve.", "Entra cuando quien administra la casa lo apruebe.": "They get in when the house admin approves.",
    "Escanear el QR solo envía una solicitud. Quien administra la casa decide si entra.": "Scanning the QR only sends a request. The house admin decides if they get in.",
    "La persona": "The person", "Ahora tu asistente se llama": "Your assistant is now called", "Ese archivo no es una copia de Casita Stock.": "That file isn't a Casita Stock copy.",
    "No se pudo guardar la copia.": "Couldn't save the copy.", "Falta un paso en Supabase: pega supabase/familia-2-6.sql.": "One step is missing in Supabase: paste supabase/familia-2-6.sql.",
    "No se pudo guardar la foto. Intenta otra vez.": "Couldn't save the photo. Try again.", "No se pudo quitar la foto.": "Couldn't remove the photo.", "Invitación copiada": "Invite copied",
    "No se pudo cambiar el código.": "Couldn't change the code.", "No se pudo abrir": "Couldn't open", "Revisa tu conexión a internet y vuelve a intentarlo.": "Check your internet connection and try again.",
    "No se cargó la librería de Supabase. Vuelve a abrir la app.": "The Supabase library didn't load. Open the app again.",
    "La app no tiene la dirección de tu servidor. Escríbela en web/js/config-nativo.js y vuelve a compilar.": "The app doesn't have your server address. Write it in web/js/config-nativo.js and build again.",
    "Tu servidor no tiene SUPABASE_URL o SUPABASE_ANON_KEY. En Vercel: Settings → Environment Variables, agrégalas y luego Deployments → Redeploy.": "Your server doesn't have SUPABASE_URL or SUPABASE_ANON_KEY. In Vercel: Settings → Environment Variables, add them and then Deployments → Redeploy.",
    "Unirme con el código": "Join with code",
    // Lilu (más)
    "No tiene código": "No barcode", "No hace falta comprar nada por ahora.": "You don't need to buy anything for now.", "No hay nada nuevo para agregar: ya está en la lista.": "Nothing new to add: it's already on the list.",
    "No se pudo guardar el recuerdo. Intenta otra vez.": "Couldn't save the memory. Try again.", "No tienes permiso para cambiar esta lista.": "You don't have permission to change this list.",
    "Se agregó 1 producto a tu lista": "1 product was added to your list", "Ya estaba en tu lista": "It was already on your list", "Solo para ti": "Just for you", "No se agregó nada a la lista": "Nothing was added to the list",
    "Listo, revisa la tarjeta.": "Done, check the card.", "Toca el cuadro y usa el micrófono del teclado para dictar.": "Tap the box and use the keyboard microphone to dictate.",
    "Toca el micrófono si quieres seguir.": "Tap the microphone if you want to continue.", "Toca el micrófono para seguir.": "Tap the microphone to continue.",
    "Toca el cuadro y usa el micrófono del teclado.": "Tap the box and use the keyboard microphone.", "Sí, guardar": "Yes, save", "Di “no tiene código” o usa los botones": "Say “no barcode” or use the buttons",
    "Escanea, toma una foto o di “no tiene código”": "Scan, take a photo or say “no barcode”", "Listo, lo olvidé": "Done, I forgot it", "Listo, en tu lista": "Done, on your list", "Lo deshice": "I undid it",
    "La memoria quedó como antes.": "Memory is back as it was.", "Tu lista quedó como antes.": "Your list is back as it was.", "Tu inventario quedó como antes.": "Your inventory is back as it was.",
    "No se pudo deshacer: alguien cambió ese producto.": "Couldn't undo: someone changed that product.", "Hablar con": "Talk to",
    "No está en tu inventario. Para registrarlo, escanea su código o tómale una foto.": "It's not in your inventory. To log it, scan its code or take a photo.", "¿Viene en paquete?": "Does it come in a pack?",
    "Alguien cambió el inventario mientras tanto. Revisa los números nuevos y toca Guardar otra vez.": "Someone changed the inventory meanwhile. Check the new numbers and tap Save again.",
    "No se pudo leer el código. Acerca la cámara, evita reflejos o tómale una foto a la etiqueta.": "Couldn't read the code. Bring the camera closer, avoid glare, or take a photo of the label.",
    "¿cuánto me queda?": "how much do I have left?", "¿cuántos días me dura?": "how many days will it last?", "¿qué se acaba esta semana?": "what runs out this week?", "¿quién compró…?": "who bought…?",
    "¿qué compraron hoy?": "what did they buy today?", "¿ya alguien compró…?": "did anyone buy…?", "¿qué se va a acabar?": "what's going to run out?", "¿qué me recomiendas?": "what do you recommend?",
    "¿qué cocino?": "what should I cook?", "recuerda que…": "remember that…", "cambié un rollo de papel": "I changed a paper roll", "8 huevos, menos de un cartón": "8 eggs, less than a carton",
    "¿quién compró leche?": "who bought milk?", "¿ya alguien compró huevos?": "did anyone buy eggs?", "¿qué agregó María?": "what did María add?", "todavía nada": "nothing yet",
    "estoy en el supermercado": "I'm at the store", "metí 2 leches": "I put in 2 milks", "puse el pan y 6 bananos": "I added the bread and 6 bananas", "cambié el rollo": "I changed the roll",
    "compré 2 leches": "I bought 2 milks", "cuanta leche queda": "how much milk is left", "deshazlo": "undo it", "metí 2 bananos y el pan": "I put in 2 bananas and the bread",
    "olvida lo de la leche": "forget the milk thing", "Ya no, ahora compramos Colanta": "Not anymore, now we buy Colanta",
    // Memoria
    "Corrección": "Correction", "Ese recuerdo está vacío.": "That memory is empty.", "Ese recuerdo es muy largo. Resúmelo en una frase.": "That memory is too long. Sum it up in one sentence.",
    "toda la casa": "the whole house", "para toda la casa": "for the whole house", "solo para ti": "just for you", "Sin conexión. Muestro lo último que se cargó.": "Offline. Showing the last thing that loaded.",
    "No se pudieron cargar los recuerdos. Intenta otra vez.": "Couldn't load the memories. Try again.", "La memoria está apagada:": "Memory is off:", "Se borró 1 recuerdo": "1 memory was deleted",
    "Falta activar la memoria en Supabase.": "Memory still needs to be turned on in Supabase.", "Sin conexión. Intenta otra vez.": "Offline. Try again.", "No se pudo guardar. Intenta otra vez.": "Couldn't save. Try again.",
    // Otros módulos
    "1 o 2 días": "1 or 2 days", "Te pasaste del presupuesto": "You went over budget", "Revisa tu casa": "Check your house", "Algo se acaba pronto": "Something is running out",
    "Por ahora no hay nada que avisar esta semana.": "Nothing to remind you about this week for now.", "un producto": "a product", "hace un momento": "a moment ago", "Compra del": "Purchase on",
    "en el SQL Editor para compartir la actividad con tu familia.": "in the SQL Editor to share the activity with your family.", "como leída": "as read",
    "No encontré una factura de compra en esas imágenes. Toma la foto con la factura completa y bien iluminada.": "I didn't find a receipt in those images. Take the photo with the whole receipt, well lit.",
    "Las fotos pesan demasiado para leerlas juntas. Quita alguna página o tómalas un poco más lejos.": "The photos are too big to read together. Remove a page or take them a bit farther away.",
    "La factura tiene demasiados productos para leerla de una vez. Léela en dos partes: primero unas páginas y luego las demás.": "The receipt has too many products to read at once. Read it in two parts: some pages first, then the rest.",
    "No se pudo terminar la lectura. Revisa tu conexión y vuelve a intentarlo.": "Couldn't finish reading. Check your connection and try again.",
    "Ese PDF pesa más de 3 MB. Toma fotos de la factura o guarda el PDF con menos páginas.": "That PDF is over 3 MB. Take photos of the receipt or save the PDF with fewer pages.",
    "No se pudo abrir una de las fotos. Prueba con otra.": "Couldn't open one of the photos. Try another one.",
    "Son muchas páginas para una sola lectura. Quita algunas y lee la factura en dos partes.": "That's too many pages for one read. Remove some and read the receipt in two parts.",
    "La IA no está conectada. Revisa la guía de instalación.": "The AI isn't connected. Check the setup guide.", "Para leer facturas se necesita la IA.": "Reading receipts needs the AI.",
    "Revisa que la IA esté configurada en Vercel.": "Check that the AI is set up in Vercel.", "Abre la cámara": "Opens the camera", "Tomar foto de la factura": "Take a photo of the receipt",
    "De tu galería o archivos": "From your gallery or files", "Elegir fotos o PDF de la factura": "Choose photos or a PDF of the receipt",
    "¿La factura es larga? Toma varias fotos de arriba hacia abajo, una por parte. Ponla sobre una mesa, con buena luz y sin sombras.": "Long receipt? Take several photos from top to bottom, one per part. Lay it on a table, with good light and no shadows.",
    "página": "page", "La IA está leyendo tu factura producto por producto… puede tardar hasta un minuto.": "The AI is reading your receipt product by product… it can take up to a minute.",
    "Preparando las fotos…": "Preparing the photos…", "Se suma a lo que tienes": "Adds to what you have", "La IA encontró": "The AI found", "Parece que esta factura ya está guardada": "Looks like this receipt is already saved",
    "Quitaste todos los productos.": "You removed all the products.", "Suma de los productos": "Sum of the products", "Subtotal de la factura": "Receipt subtotal", "Falta un nombre": "A name is missing",
    "No se pudo terminar de guardar. Toca Guardar otra vez: lo que ya se guardó no se repite.": "Couldn't finish saving. Tap Save again: what's already saved won't be repeated.",
    "No se pudo guardar todo. Revisa tu conexión y toca Guardar otra vez: lo que ya se guardó no se repite.": "Couldn't save everything. Check your connection and tap Save again: what's already saved won't be repeated.",
    "Cargando tus compras…": "Loading your purchases…", "Todavía no hay compras con precio": "No purchases with a price yet",
    "Escanea una factura o escribe el precio al registrar tus compras y aquí verás tus gastos.": "Scan a receipt or type the price when logging purchases and you'll see your spending here.",
    "Borrar del historial": "Delete from history", "No hay compras guardadas en este periodo.": "No saved purchases in this period.", "Compra borrada del historial": "Purchase deleted from history",
    "Al carrito:": "In the cart:", "Usa el micrófono del teclado para dictar": "Use the keyboard microphone to dictate", "No te escuché": "I didn't hear you", "Tu lista está vacía.": "Your list is empty.",
    "la nevera": "the fridge", "tu nevera": "your fridge", "el congelador": "the freezer", "tu congelador": "your freezer", "la despensa": "the pantry", "tu despensa": "your pantry",
    "No pude abrir esa foto. Intenta con otra.": "I couldn't open that photo. Try another one.", "Eso ya estaba en tu lista": "That was already on your list",
    "Falta permiso. Ve a Ajustes del iPhone > Casita Stock y activa Micrófono y Reconocimiento de voz.": "Permission missing. Go to iPhone Settings > Casita Stock and turn on Microphone and Speech Recognition.",
    "El reconocimiento de voz está apagado. Activa Siri y Dictado en los ajustes del iPhone, o usa el micrófono del teclado.": "Speech recognition is off. Turn on Siri and Dictation in iPhone settings, or use the keyboard microphone.",
    "Este navegador no puede escuchar directamente. Usa el micrófono del teclado.": "This browser can't listen directly. Use the keyboard microphone.",
    "Sin conexión no puedo escucharte. Revisa tu internet o escribe tu mensaje.": "I can't hear you while offline. Check your internet or type your message.",
    "No encuentro el micrófono. Revisa que nada más lo esté usando.": "I can't find the microphone. Make sure nothing else is using it.",
    "No pude escucharte. Toca el micrófono y vuelve a intentarlo, o escribe tu mensaje.": "I couldn't hear you. Tap the microphone and try again, or type your message.",
  });

  // ——— Frases con números, nombres o precios (orden: de la más específica a la más general)
  const add = (re, fn) => R.push([re, fn]);
  add(/^(\d+) de (\d+) en el carrito$/, (m) => `${m[1]} of ${m[2]} in the cart`);
  add(/^(\d+) compras?$/, (m) => `${m[1]} ${s(m[1], "purchase", "purchases")}`);
  add(/^(.+) en total$/, (m) => `${m[1]} total`);
  add(/^(\d+) sin subir$/, (m) => `${m[1]} not uploaded`);
  add(/^(\d+) productos?$/, (m) => `${m[1]} ${s(m[1], "product", "products")}`);
  add(/^(\d+) cosas?$/, (m) => `${m[1]} ${s(m[1], "item", "items")}`);
  add(/^(\d+) unidad(es)?$/, (m) => `${m[1]} ${s(m[1], "unit", "units")}`);
  add(/^(\d+) mes(es)?$/, (m) => `${m[1]} ${s(m[1], "month", "months")}`);
  add(/^(\$[\d.,]+) aprox\.$/, (m) => `about ${m[1]}`);
  add(/^\$ c\/u$/, () => "$ each");
  add(/^(\$-?[\d.,]+) de (\$[\d.,]+)\. Te quedan$/, (m) => `${m[1]} of ${m[2]}. Left:`);
  add(/^(\$-?[\d.,]+) de (\$[\d.,]+)\. Te pasaste por (\$-?[\d.,]+)\.$/, (m) => `${m[1]} of ${m[2]}. You went over by ${m[3].replace("-", "")}.`);
  add(/^del presupuesto\. Te quedan (\$[\d.,]+)\.$/, (m) => `of the budget. You have ${m[1]} left.`);
  add(/^Con el carrito llegas al (\d+) % del presupuesto$/, (m) => `With the cart you reach ${m[1]}% of the budget`);
  add(/^Con esta compra te pasarías del presupuesto \(llegarías al (\d+) %\)\. Te quedan (\$[\d.,]+)\.$/, (m) => `This purchase would put you over budget (${m[1]}%). You have ${m[2]} left.`);
  add(/^Presupuesto: (\$[\d.,]+) al mes$/, (m) => `Budget: ${m[1]} per month`);
  add(/^El mes pasado gastaron (\$[\d.,]+)\.$/, (m) => `Last month you spent ${m[1]}.`);
  add(/^el mes pasado: (\$[\d.,]+)$/, (m) => `last month: ${m[1]}`);
  add(/^Usar (\$[\d.,]+)$/, (m) => `Use ${m[1]}`);
  add(/^para (\d+) días? \(unos (\$[\d.,]+) por día\)\.$/, (m) => `for ${m[1]} ${s(m[1], "day", "days")} (about ${m[2]} per day).`);
  add(/^Actividad familiar, (\d+) sin leer$/, (m) => `Family activity, ${m[1]} unread`);
  add(/^Marcar las (\d+) como leídas$/, (m) => `Mark all ${m[1]} as read`);
  add(/^Ajustes\. (\d+) solicitud(es)? para unirse$/, (m) => `Settings. ${m[1]} ${s(m[1], "request", "requests")} to join`);
  add(/^Agregar (\d+) productos? a la lista$/, (m) => `Add ${m[1]} ${s(m[1], "product", "products")} to the list`);
  add(/^Actualicé (\d+) productos? de (?:la |el )?(nevera|despensa|congelador)$/i, (m) => `I updated ${m[1]} ${s(m[1], "product", "products")} from the ${lugar(m[2])}`);
  add(/^(\d+) sin precio$/, (m) => `${m[1]} without a price`);
  add(/^Agregar (.+) a la lista$/, (m) => `Add ${m[1]} to the list`);
  add(/^Agregué (\d+) productos? a la lista desde (?:la |el )?(nevera|despensa|congelador)$/i, (m) => `I added ${m[1]} ${s(m[1], "product", "products")} to the list from the ${lugar(m[2])}`);
  add(/^Se agregaron (\d+) productos? a tu lista$/, (m) => `${m[1]} ${s(m[1], "product was", "products were")} added to your list`);
  add(/^Ya estaban en tu lista: (.+)\.$/, (m) => `Already on your list: ${m[1]}.`);
  add(/^En tu lista: (.+)$/, (m) => `On your list: ${m[1]}`);
  add(/^(.+) está en tu lista$/, (m) => `${m[1]} is on your list`);
  add(/^Al carrito: (.+)$/, (m) => `In the cart: ${m[1]}`);
  add(/^Meter al carrito: (.+)$/, (m) => `Put in cart: ${m[1]}`);
  add(/^Sacar del carrito: (.+)$/, (m) => `Take out of cart: ${m[1]}`);
  add(/^Total aproximado en (.+):$/, (m) => `Approximate total at ${m[1]}:`);
  add(/^Más barato en (.+): (\$[\d.,]+)$/, (m) => `Cheaper at ${m[1]}: ${m[2]}`);
  add(/^(\S+) (\$[\d.,]+) · (\S+) (\$[\d.,]+) por unidad \((\d+) % más\)$/, (m) => `${m[1]} ${m[2]} · ${m[3]} ${m[4]} per unit (${m[5]}% more)`);
  add(/^De (\$[\d.,]+) a (\$[\d.,]+) por unidad \((-?\d+) %\)$/, (m) => `From ${m[1]} to ${m[2]} per unit (${m[3]}%)`);
  add(/^De (\$[\d.,]+) a (\$[\d.,]+)$/, (m) => `From ${m[1]} to ${m[2]}`);
  add(/^Compra del (.+)$/, (m) => `Purchase on ${m[1]}`);
  add(/^Compra · (\$[\d.,]+) c\/u$/, (m) => `Purchase · ${m[1]} each`);
  add(/^Compra \+(\d+)$/, (m) => `Bought +${m[1]}`);
  add(/^(\$[\d.,]+) aquí$/, (m) => `${m[1]} here`);
  add(/^· (.+)$/, (m) => `· ${T(m[1])}`);
  add(/^(\d+) de (\d+) con precio$/, (m) => `${m[1]} of ${m[2]} with a price`);
  add(/^Te alcanza para unos (\d+) días?$/, (m) => `Enough for about ${m[1]} ${s(m[1], "day", "days")}`);
  add(/^Te quedan (\d+)$/, (m) => `${m[1]} left`);
  add(/^Por comprar \((\d+)\)$/, (m) => `To buy (${m[1]})`);
  add(/^Úsalo pronto \((\d+)\)$/, (m) => `Use it soon (${m[1]})`);
  add(/^Todo \((\d+)\)$/, (m) => `All (${m[1]})`);
  add(/^Terminé de comprar \((\d+)\)$/, (m) => `Done shopping (${m[1]})`);
  add(/^Terminé \((\d+)\)$/, (m) => `Done (${m[1]})`);
  add(/^Ver conversación \((\d+)\)$/, (m) => `View conversation (${m[1]})`);
  add(/^Ver lo que recuerda \((\d+)\)$/, (m) => `View what it remembers (${m[1]})`);
  add(/^Guardar (\d+) productos$/, (m) => `Save ${m[1]} products`);
  add(/^Revisar con IA \((\d+) fotos?\)$/, (m) => `Check with AI (${m[1]} ${s(m[1], "photo", "photos")})`);
  add(/^Foto (\d+)$/, (m) => `Photo ${m[1]}`);
  add(/^Foto: (.+)$/, (m) => `Photo: ${T(m[1])}`);
  add(/^Paso (\d) de (\d)(:| ·) (.+)$/, (m) => `Step ${m[1]} of ${m[2]}${m[3]} ${T(m[4])}`);
  add(/^Sigue: (.+)$/, (m) => `Next: ${T(m[1])}`);
  add(/^Sugerido: (\d+)$/, (m) => `Suggested: ${m[1]}`);
  add(/^Hace (\d+) días$/, (m) => `${m[1]} days ago`);
  add(/^Vence en (\d+) días?$/, (m) => `Expires in ${m[1]} ${s(m[1], "day", "days")}`);
  add(/^Hay (\d+): corregir y comprar$/, (m) => `Only ${m[1]}: fix and buy`);
  add(/^Vi (\d+)$/, (m) => `I saw ${m[1]}`);
  add(/^avisas cuando queda(?:n)? (\d+)$/, (m) => `your reminder is at ${m[1]}`);
  add(/^No lo vi$/, () => "I didn't see it");
  add(/^el inventario dice (\d+)$/, (m) => `the inventory says ${m[1]}`);
  add(/^El inventario dice (\d+) y en la foto vi (\d+)$/, (m) => `The inventory says ${m[1]} and I saw ${m[2]} in the photo`);
  add(/^Abre (?:la |el )?(nevera|congelador|despensa) y toma una foto de cada parte\. Mientras más se vea, mejor cuento\.$/, (m) => `Open the ${lugar(m[1])} and take a photo of each part. The more I can see, the better I count.`);
  add(/^que guardas en (?:la |el )?(nevera|congelador|despensa) y con tu regla “Avisar cuando queden”\. La foto no se guarda\.$/, (m) => `you keep in the ${lugar(m[1])} and with your “Remind me when there are” rule. The photo isn't saved.`);
  add(/^Lo que vi en tu (nevera|congelador|despensa)$/, (m) => `What I saw in your ${lugar(m[1])}`);
  add(/^No falta nada en tu (nevera|congelador|despensa)$/, (m) => `Nothing missing in your ${lugar(m[1])}`);
  add(/^No veo (?:la |el )?(nevera|congelador|despensa) en la foto\. Abre la puerta y toma la foto de frente\.$/, (m) => `I can't see the ${lugar(m[1])} in the photo. Open the door and take the photo from the front.`);
  add(/^Listo, abro “Revisar (la nevera|el congelador|la despensa)”\. Toca el cuadro para tomar la foto y te digo qué falta comprar\.$/, (m) => `Okay, opening “Check ${lugar(m[1])}”. Tap the box to take the photo and I'll tell you what to buy.`);
  add(/^revisa (?:la |el )?(nevera|congelador|despensa)$/i, (m) => `check the ${lugar(m[1])}`);
  add(/^mira qué falta en (?:la |el )?(nevera|congelador|despensa)$/i, (m) => `see what's missing in the ${lugar(m[1])}`);
  add(/^(.+) \(unos (\d+) días?\) se acaba pronto\.$/, (m) => `${m[1]} (about ${m[2]} ${s(m[2], "day", "days")}) is running out soon.`);
  add(/^(.+) vence mañana\.$/, (m) => `${m[1]} expires tomorrow.`);
  add(/^(.+) vence hoy\.$/, (m) => `${m[1]} expires today.`);
  add(/^Por cómo lo usan, se acabaría en unos (\d+) días\.$/, (m) => `At your pace, it would run out in about ${m[1]} days.`);
  add(/^Sueles comprar (.+?), casi siempre en (.+?), en (.+) te salió más barato \((\$[\d.,]+) c\/u\)\.$/, (m) => `You usually buy ${m[1]}, almost always at ${m[2]}; at ${m[3]} it was cheaper (${m[4]} each).`);
  add(/^Sueles comprar (.+), casi siempre en (.+)\.$/, (m) => `You usually buy ${m[1]}, almost always at ${m[2]}.`);
  add(/^Casi siempre en (.+)\.$/, (m) => `Almost always at ${m[1]}.`);
  add(/^Queda poco: hay (\d+) y pediste aviso al llegar a (\d+)(?:; por cómo lo usan alcanza para unos (\d+) días)?\.$/, (m) => `Running low: there ${s(m[1], "is", "are")} ${m[1]} and you asked for a reminder at ${m[2]}${m[3] ? `; at your pace it lasts about ${m[3]} days` : ""}.`);
  add(/^Se toma (\d+) de los (\d+) que tienes: quedan (\d+) sin abrir y (\d+) en uso\.$/, (m) => `Taking ${m[1]} of the ${m[2]} you have: ${m[3]} unopened and ${m[4]} in use.`);
  add(/^(.+): ahora (\d+) en casa$/, (m) => `${m[1]}: now ${m[2]} at home`);
  add(/^(.+) \(tú\)$/, (m) => `${m[1]} (you)`);
  add(/^Entraste como (.+)$/, (m) => `Signed in as ${m[1]}`);
  add(/^Casita Stock (\d+\.\d+) · app de iPhone$/, (m) => `Casita Stock ${m[1]} · iPhone app`);
  add(/^Análisis de (.+)$/, (m) => `Analysis for ${m[1]}`);
  add(/^Próximo aviso: (.+)$/, (m) => `Next reminder: ${m[1]}`);
  add(/^Te aviso cada día a las (.+)\.$/, (m) => `I'll remind you every day at ${m[1]}.`);
  add(/^Se subieron (\d+) cambios a la nube$/, (m) => `${m[1]} changes were uploaded to the cloud`);
  add(/^Se borraron (\d+) recuerdos$/, (m) => `${m[1]} memories were deleted`);
  add(/^Recordaré para toda la casa: (.+)$/, (m) => `I'll remember for the whole house: ${m[1]}`);
  add(/^Ahora recuerdo: (.+)$/, (m) => `Now I remember: ${m[1]}`);
  add(/^Olvidé: (.+)$/, (m) => `I forgot: ${m[1]}`);
  add(/^¿Borrar “(.+)”\? No se puede deshacer\.$/, (m) => `Delete “${m[1]}”? This can't be undone.`);
  add(/^¿Agrego estos (\d+) a tu lista\?$/, (m) => `Should I add these ${m[1]} to your list?`);
  add(/^Sumo (\d+) (.+)\. ¿Lo guardo\?$/, (m) => `Adding ${m[1]} ${m[2]}. Save it?`);
  add(/^Escribir precio de (.+)$/, (m) => `Type price for ${m[1]}`);
  add(/^Precio de (.+)$/, (m) => `Price of ${m[1]}`);
  add(/^Ver ficha de (.+)$/, (m) => `View details for ${m[1]}`);
  add(/^Editar (.+)$/, (m) => `Edit ${m[1]}`);
  add(/^Comprar (.+)$/, (m) => `Buy ${m[1]}`);
  // Familia
  add(/^(.+) quiere unirse a (.+)$/, (m) => `${m[1]} wants to join ${m[2]}`);
  add(/^(.+) ya es parte de la casa$/, (m) => `${m[1]} is now part of the house`);
  add(/^(.+) ya no está en la casa y quedó bloquead[oa]$/, (m) => `${m[1]} is no longer in the house and was blocked`);
  add(/^(.+) ya no está en la casa$/, (m) => `${m[1]} is no longer in the house`);
  add(/^Lo que (.+) agregó o compró se queda en la casa\. Puedes desbloquear cuando quieras\.$/, (m) => `What ${m[1]} added or bought stays in the house. You can unblock anytime.`);
  add(/^Además, no podrá volver a pedir unirse a (.+), aunque tenga el código o el QR\.$/, (m) => `Also, they won't be able to ask to join ${m[1]} again, even with the code or the QR.`);
  add(/^Quien administra (.+) no aprobó tu solicitud\. Si crees que es un error, habla con esa persona\.$/, (m) => `The admin of ${m[1]} didn't approve your request. If you think it's a mistake, talk to them.`);
  add(/^¡Te aprobaron! Ya eres parte de (.+)$/, (m) => `You're approved! You're now part of ${m[1]}`);
  add(/^Ya no formas parte de (.+)$/, (m) => `You're no longer part of ${m[1]}`);
  add(/^Te invitaron a (.+)$/, (m) => `You were invited to ${m[1]}`);
  add(/^Invitar a (.+)$/, (m) => `Invite to ${m[1]}`);
  add(/^Opciones de (.+)$/, (m) => `Options for ${m[1]}`);
  add(/^¿Qué hacemos con (.+)\?$/, (m) => `What should we do with ${m[1]}?`);
  add(/^Quitar y bloquear a (.+)$/, (m) => `Remove and block ${m[1]}`);
  add(/^Quitar a (.+)$/, (m) => `Remove ${m[1]}`);
  add(/^Quitar (.+)$/, (m) => `Remove ${m[1]}`);
  // Actividad
  add(/^(.+) realizó una compra en (.+)$/, (m) => `${m[1]} made a purchase at ${m[2]}`);
  add(/^(.+) registró una compra de (\d+) productos en (.+)$/, (m) => `${m[1]} logged a purchase of ${m[2]} products at ${m[3]}`);
  add(/^(.+) registró una compra: (.+) en (.+)$/, (m) => `${m[1]} logged a purchase: ${m[2]} at ${m[3]}`);
  const haceEn = (x) => x === "hace un momento" ? "a moment ago" : /^hace (\d+) (min|h)$/.test(x) ? x.replace(/^hace (\d+) (min|h)$/, "$1 $2 ago") : x.replace(/^el /, "on ");
  add(/^(.+) compró (.+) (hace un momento|hace \d+ (?:min|h)|el .+?)( \(×\d+\))?\. Si igual lo necesitas, sigue\.$/, (m) => `${m[1]} bought ${m[2]} ${haceEn(m[3])}${m[4] || ""}. If you still need it, go ahead.`);
  add(/^(.+) lo compró (hace un momento|hace \d+ (?:min|h)|el .+?)( \(×\d+\))?$/, (m) => `${m[1]} bought it ${haceEn(m[2])}${m[3] || ""}`);
  add(/^(.+) usó (\d+) de (.+)$/, (m) => `${m[1]} used ${m[2]} ${m[3]}`);
  add(/^(.+) usó de (.+)$/, (m) => `${m[1]} used some ${m[2]}`);
  add(/^(.+) agregó (.+) al inventario$/, (m) => `${m[1]} added ${m[2]} to the inventory`);
  add(/^(.+) borró (.+) del inventario$/, (m) => `${m[1]} deleted ${m[2]} from the inventory`);
  add(/^(.+) cambió (.+): (\d+) → (\d+)$/, (m) => `${m[1]} changed ${m[2]}: ${m[3]} → ${m[4]}`);
  add(/^en (\S+)$/, (m) => `at ${m[1]}`);
  add(/^a tu inventario por$/, () => "to your inventory for");
  add(/^a tu inventario\.$/, () => "to your inventory.");
  add(/^compradas$/, () => "bought");
  add(/^por$/, () => "for");
  add(/^\. Hay que comprar$/, () => ". Need to buy");
  add(/^\. Tendrás$/, () => ". You'll have");
  add(/^Perfecto\. ¿Guardo (.+)\?$/, (m) => `Perfect. Should I save ${m[1]}?`);
  add(/^Para (.+) necesito que escanees el código, le tomes una foto o me digas “no tiene código”\.$/, (m) => `For ${m[1]} I need you to scan the barcode, take a photo, or tell me “no barcode”.`);
  add(/^Te recomiendo comprar (.+)\. ¿Lo agrego a tu lista\?$/, (m) => `I recommend buying ${m[1].replace(/ y más$/, " and more")}. Should I add it to your list?`);
  add(/^Te falta: (.+)\.$/, (m) => `You're missing: ${m[1]}.`);
  add(/^Vence pronto: (.+)\.$/, (m) => `Expiring soon: ${m[1]}.`);
  add(/^No encontré: (.+)\.$/, (m) => `I couldn't find: ${m[1]}.`);
  add(/^No encontré "(.+)" en tu inventario\.$/, (m) => `I couldn't find "${m[1]}" in your inventory.`);
  add(/^Tienes (.+)\.$/, (m) => `You have ${m[1]}.`);
  add(/^Registrar (\d+) productos? en tu (nevera|congelador|despensa)$/, (m) => `Add ${m[1]} ${s(m[1], "product", "products")} to your ${lugar(m[2])}`);
  add(/^Registré (\d+) productos? en tu (nevera|congelador|despensa)$/, (m) => `Added ${m[1]} ${s(m[1], "product", "products")} to your ${lugar(m[2])}`);
  add(/^Registrar (.+)$/, (m) => `Add ${m[1]}`);
  add(/^Cambiar a (Nevera|Congelador|Despensa) el que estaba en otro lugar$/, (m) => `Move the one from another place to ${T(m[1])}`);
  add(/^Cambiar a (Nevera|Congelador|Despensa) los (\d+) que estaban en otro lugar$/, (m) => `Move the ${m[2]} from other places to ${T(m[1])}`);
  add(/^estaba en (.+)$/, (m) => `it was in ${T(m[1])}`);
  add(/^Vi (\d+) · (.+)$/, (m) => `I saw ${m[1]} · ${T(m[2])}`);
  add(/^Vi unos (\d+)$/, (m) => `I saw about ${m[1]}`);
  add(/^No pude revisar (\d+) fotos\.$/, (m) => `I couldn't check ${m[1]} photos.`);
  add(/^Acierto de tus revisiones: (\d+) %(?: \(antes (\d+) %\))?$/, (m) => `Your checks are right ${m[1]}% of the time${m[2] ? ` (was ${m[2]}%)` : ""}`);
  add(/^acierto reciente (\d+) %$/, (m) => `recently right ${m[1]}%`);
  add(/^Acierto reciente: (\d+) %\.$/, (m) => `Recently right ${m[1]}%.`);
  add(/^Todo lo que vi \((\d+)\)$/, (m) => `Everything I saw (${m[1]})`);
  add(/^Otras cosas que vi \((\d+)\)$/, (m) => `Other things I saw (${m[1]})`);
  add(/^No volveré a mostrar (.+)$/, (m) => `I won't show ${m[1]} again`);
  add(/^No volver a mostrar (.+)$/, (m) => `Don't show ${m[1]} again`);
  add(/^No pregunté por (.+): suele quedar tapado y tu inventario dice que alcanza\.$/, (m) => `I didn't ask about ${m[1]}: it's usually hidden and your inventory says there's enough.`);
  add(/^¿Qué es\? (.+)$/, (m) => `What is it? ${m[1]}`);
  add(/^Nuevo: (.+)$/, (m) => `New: ${m[1]}`);
  add(/^Algo nuevo: (.+)$/, (m) => `Something new: ${m[1]}`);
  add(/^Cómo se ve en (tu nevera|tu congelador|tu despensa|tu casa)$/, (m) => `How it looks in ${T(m[1])}`);
  add(/^tu (nevera|congelador|despensa)$/, (m) => `your ${lugar(m[1])}`);
  add(/^suele estar en (.+)$/, (m) => `usually in ${T(m[1])}`);
  add(/^visto (.+)$/, (m) => `seen ${m[1]}`);
  add(/^Olvidé cómo se ve (.+)$/, (m) => `Forgot how ${m[1]} looks`);
  add(/^Recorte de (.+)$/, (m) => `Crop of ${m[1]}`);
  add(/^Aprendió cómo se ven (\d+) productos?(?: \((\d+) con recorte\))?\.$/, (m) => `Learned how ${m[1]} ${s(m[1], "product looks", "products look")}${m[2] ? ` (${m[2]} with a crop)` : ""}.`);
  add(/^El servidor respondió (\d+) en (\S+): (.+)$/, (m) => `The server answered ${m[1]} at ${m[2]}: ${m[3]}`);
})();
