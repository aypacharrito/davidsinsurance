import type {Guide} from "./types";
import {cdiAgent,cdiAuto} from "./sources";

const updated="2026-12-23";

export const autoGuides:Guide[]=[
{
  id:"auto-renewal",product:"auto",updated,sources:[cdiAuto],
  en:{
    slug:"auto-insurance-renewal",
    title:"Auto insurance renewal review in California",
    description:"What to check on your auto renewal before you pay it: limits, deductibles, drivers, cars and dates. Free checklist and a call if you want one.",
    eyebrow:"Auto renewal",
    heading:"Renewal coming up? Compare the coverage, not just the monthly price.",
    lead:"A renewal is the easiest time to check whether your policy still fits. You need two pages, your last declarations page and the new one, and about ten minutes.",
    sections:[
      {heading:"Put the two pages side by side",paragraphs:["The declarations page is the summary at the front of your policy. Read the old one and the new one line by line. If the price moved, one of these lines often helps explain it."],table:{head:["Line","What to look for"],rows:[
        ["Policy term","Six months or twelve? Divide by the months before you compare prices."],
        ["Liability limits","Are the numbers the same as last time?"],
        ["Collision and comprehensive","Still on every car you want them on? Same deductible?"],
        ["Drivers","Anyone missing, or listed who no longer lives with you?"],
        ["Cars and mileage","Right cars, right address, a realistic number of miles?"],
        ["Discounts","Did one disappear? Ask why."]
      ]}},
      {heading:"Why a price can change",paragraphs:["Some reasons are about you: a ticket, an accident, a new driver, a new car, a move or more miles. Others are not: an insurer can change its rates for everyone. Your insurer or agent can tell you which one applies. Ask them before you assume."]},
      {heading:"If you decide to compare",points:[
        "Use the same limits and deductibles for every quote.",
        "Give every company the same drivers, cars and miles.",
        "Ask for the quote in writing, with the policy term on it.",
        "Keep your current policy until the new one is confirmed in writing."
      ]}
    ],
    checklist:{title:"Auto renewal checklist",items:[
      "I have last term's declarations page and the new one",
      "I know the date the renewal starts",
      "The policy term is the same length on both",
      "Liability limits match, or I know why they changed",
      "Collision and comprehensive are on the cars I want",
      "Deductibles are amounts I could pay",
      "Every driver in the household is listed or was discussed",
      "The address and yearly miles are right",
      "I asked about any discount that disappeared",
      "I will not cancel until new coverage is confirmed in writing"
    ]},
    form:{heading:"Want someone to go through it with you?",text:"Leave a number and the best time. Have your renewal page nearby when we call."},
    questions:[
      {question:"Will you find me a lower price?",answer:"We can't promise that. We can go over what you have, and tell you honestly whether a comparison is worth doing."},
      {question:"When should I start?",answer:"As soon as the renewal arrives. That leaves time to ask questions and decide without rushing."},
      {question:"Is this a quote?",answer:"No. This page and the short form start a conversation. Nothing here binds, changes or cancels coverage."}
    ]
  },
  es:{
    slug:"renovacion-seguro-de-auto",
    title:"Renovación del seguro de auto en California",
    description:"Qué revisar en la renovación de tu seguro de auto antes de pagarla: límites, deducibles, conductores, autos y fechas. Lista gratis y una llamada si la quieres.",
    eyebrow:"Renovación de auto",
    heading:"¿Se acerca tu renovación? Compara la cobertura, no solo el pago mensual.",
    lead:"La renovación es el mejor momento para ver si tu póliza todavía te conviene. Necesitas dos hojas, la página de declaraciones anterior y la nueva, y unos diez minutos.",
    sections:[
      {heading:"Pon las dos hojas una al lado de la otra",paragraphs:["La página de declaraciones es el resumen al principio de tu póliza. Lee la anterior y la nueva línea por línea. Si el precio cambió, muchas veces una de estas líneas ayuda a explicarlo."],table:{head:["Línea","En qué fijarte"],rows:[
        ["Duración de la póliza","¿Seis meses o doce? Divide entre los meses antes de comparar precios."],
        ["Límites de responsabilidad civil","¿Son los mismos números que antes?"],
        ["Colisión y cobertura amplia","¿Siguen en cada auto que quieres? ¿Con el mismo deducible?"],
        ["Conductores","¿Falta alguien, o aparece alguien que ya no vive contigo?"],
        ["Autos y millas","¿Los autos y la dirección son correctos? ¿Las millas son realistas?"],
        ["Descuentos","¿Desapareció alguno? Pregunta por qué."]
      ]}},
      {heading:"Por qué puede cambiar el precio",paragraphs:["Algunas razones tienen que ver contigo: una multa, un choque, un conductor nuevo, otro auto, una mudanza o más millas. Otras no: una aseguradora puede cambiar sus tarifas para todos. Tu aseguradora o tu agente puede decirte cuál es tu caso. Pregunta antes de suponer."]},
      {heading:"Si decides comparar",points:[
        "Usa los mismos límites y deducibles en cada cotización.",
        "Da a cada compañía los mismos conductores, autos y millas.",
        "Pide la cotización por escrito, con la duración de la póliza.",
        "Conserva tu póliza actual hasta que la nueva esté confirmada por escrito."
      ]}
    ],
    checklist:{title:"Lista para renovar tu seguro de auto",items:[
      "Tengo la página de declaraciones anterior y la nueva",
      "Sé qué día empieza la renovación",
      "Las dos pólizas duran lo mismo",
      "Los límites de responsabilidad civil son iguales, o sé por qué cambiaron",
      "Colisión y cobertura amplia están en los autos que quiero",
      "Podría pagar los deducibles",
      "Cada conductor del hogar está incluido o ya lo hablé",
      "La dirección y las millas al año son correctas",
      "Pregunté por cualquier descuento que desapareció",
      "No voy a cancelar hasta tener la nueva cobertura confirmada por escrito"
    ]},
    form:{heading:"¿Quieres revisarla con alguien?",text:"Deja tu número y la mejor hora. Ten tu renovación a la mano cuando te llamemos."},
    questions:[
      {question:"¿Me van a conseguir un precio más bajo?",answer:"No podemos prometerlo. Podemos revisar lo que tienes y decirte con honestidad si vale la pena comparar."},
      {question:"¿Cuándo debo empezar?",answer:"En cuanto te llegue la renovación. Así tienes tiempo de preguntar y decidir sin prisa."},
      {question:"¿Esto es una cotización?",answer:"No. Esta página y el formulario corto son para empezar a hablar. Nada aquí activa, cambia ni cancela una cobertura."}
    ]
  }
},
{
  id:"auto-compare",product:"auto",updated,sources:[cdiAuto,cdiAgent],
  en:{
    slug:"compare-auto-quotes",
    title:"How to compare two auto insurance quotes",
    description:"Two auto quotes can look alike and cover different things. Compare the limits, deductibles, drivers and term with a free worksheet.",
    eyebrow:"Comparing quotes",
    heading:"Two quotes can have different limits and deductibles.",
    lead:"The cheaper quote is sometimes cheaper because it covers less. Here is how to line two quotes up so you are comparing the same thing.",
    sections:[
      {heading:"An example with made-up numbers",paragraphs:["Both quotes below are invented to show the idea. Quote B costs less each month. It also pays less after a crash you cause, and you pay more to fix your own car."],table:{head:["","Quote A","Quote B"],rows:[
        ["Price","$150 a month","$125 a month"],
        ["Injury to others","$100,000 per person, $300,000 per accident","$30,000 per person, $60,000 per accident"],
        ["Damage to others' property","$50,000","$15,000"],
        ["Collision deductible","$500","$1,000"],
        ["Rental car while yours is repaired","Included","Not included"]
      ]}},
      {heading:"What to match first",points:[
        "The policy term. A six-month price is not a yearly price.",
        "Liability limits: injury per person, injury per accident and property damage.",
        "Uninsured motorist coverage.",
        "Collision and comprehensive, and the deductible for each.",
        "The same drivers, cars, address, use and yearly miles.",
        "Fees, the down payment and the payment plan."
      ]},
      {heading:"Then ask what is different",paragraphs:["Once the numbers match, any gap that is left is a real price difference. If they can't match, ask each agent to tell you in one sentence what the cheaper one leaves out."]}
    ],
    checklist:{title:"Quote comparison worksheet",items:[
      "Total price for the full term: A ______ B ______",
      "Months in the term: A ______ B ______",
      "Injury limits, per person and per accident: A ______ B ______",
      "Property damage limit: A ______ B ______",
      "Uninsured motorist limits: A ______ B ______",
      "Collision deductible: A ______ B ______",
      "Comprehensive deductible: A ______ B ______",
      "Rental and towing: A ______ B ______",
      "Drivers and cars are the same on both",
      "Both quotes are in writing"
    ]},
    form:{heading:"Have two quotes and a question?",text:"Leave a number and we will call to go through the differences with you."},
    questions:[
      {question:"Is the higher quote always better?",answer:"No. Sometimes two quotes really do cover the same thing at different prices. Matching the lines first is how you find out."},
      {question:"How do I know an agent is licensed?",answer:"Look the agent up on the California Department of Insurance website. The link is at the bottom of this page."},
      {question:"What limits should I choose?",answer:"That depends on what you own, what you owe and what you could pay yourself. It is a good thing to talk through with a licensed agent."}
    ]
  },
  es:{
    slug:"comparar-cotizaciones-de-auto",
    title:"Cómo comparar dos cotizaciones de seguro de auto",
    description:"Dos cotizaciones de auto pueden parecerse y cubrir cosas distintas. Compara límites, deducibles, conductores y duración con una hoja gratis.",
    eyebrow:"Comparar cotizaciones",
    heading:"Dos cotizaciones pueden tener límites y deducibles distintos.",
    lead:"A veces la cotización más barata cuesta menos porque cubre menos. Así puedes ponerlas en orden y comparar lo mismo con lo mismo.",
    sections:[
      {heading:"Un ejemplo con números inventados",paragraphs:["Las dos cotizaciones son inventadas para mostrar la idea. La B cuesta menos al mes. También paga menos si causas un choque, y tú pagas más por arreglar tu auto."],table:{head:["","Cotización A","Cotización B"],rows:[
        ["Precio","$150 al mes","$125 al mes"],
        ["Lesiones a otras personas","$100,000 por persona, $300,000 por accidente","$30,000 por persona, $60,000 por accidente"],
        ["Daños a la propiedad de otros","$50,000","$15,000"],
        ["Deducible de colisión","$500","$1,000"],
        ["Auto rentado durante la reparación","Incluido","No incluido"]
      ]}},
      {heading:"Qué igualar primero",points:[
        "La duración. Un precio de seis meses no es un precio anual.",
        "Los límites de responsabilidad civil: lesiones por persona, lesiones por accidente y daños a la propiedad.",
        "La cobertura contra conductores sin seguro.",
        "Colisión y cobertura amplia, y el deducible de cada una.",
        "Los mismos conductores, autos, dirección, uso y millas al año.",
        "Los cargos, el pago inicial y el plan de pagos."
      ]},
      {heading:"Después pregunta qué cambia",paragraphs:["Cuando los números son iguales, la diferencia que queda sí es de precio. Si no se pueden igualar, pide a cada agente que te diga en una frase qué deja fuera la más barata."]}
    ],
    checklist:{title:"Hoja para comparar cotizaciones",items:[
      "Precio total por toda la póliza: A ______ B ______",
      "Meses que dura: A ______ B ______",
      "Límites por lesiones, por persona y por accidente: A ______ B ______",
      "Límite por daños a la propiedad: A ______ B ______",
      "Límites contra conductores sin seguro: A ______ B ______",
      "Deducible de colisión: A ______ B ______",
      "Deducible de cobertura amplia: A ______ B ______",
      "Auto rentado y grúa: A ______ B ______",
      "Los conductores y autos son los mismos en las dos",
      "Tengo las dos cotizaciones por escrito"
    ]},
    form:{heading:"¿Tienes dos cotizaciones y una duda?",text:"Deja tu número y te llamamos para revisar las diferencias contigo."},
    questions:[
      {question:"¿La más cara siempre es mejor?",answer:"No. A veces dos cotizaciones cubren lo mismo a distinto precio. Lo sabes cuando igualas las líneas primero."},
      {question:"¿Cómo sé que un agente tiene licencia?",answer:"Búscalo en la página del Departamento de Seguros de California. El enlace está al final de esta página."},
      {question:"¿Qué límites debo elegir?",answer:"Depende de lo que tienes, lo que debes y lo que podrías pagar tú. Es buena idea hablarlo con un agente con licencia."}
    ]
  }
},
{
  id:"auto-purchase",product:"auto",updated,sources:[cdiAuto],
  en:{
    slug:"insurance-before-buying-a-car",
    title:"Insurance to check before you buy a car",
    description:"Get an insurance price before you sign for a car. What to bring, what to ask and what a lender may require. Free checklist.",
    eyebrow:"Buying a car",
    heading:"Before you pick up your next car, know what an insurance quote needs.",
    lead:"Two cars with the same payment can cost very different amounts to insure. Ask for the insurance price while you can still change your mind.",
    sections:[
      {heading:"Do this before you sign",points:[
        "Pick your one or two finalists and write down the year, make, model and trim.",
        "Ask the seller for the vehicle identification number (VIN). Share it with your agent or insurer directly, not in a public comment or chat.",
        "Ask for a price on each car with the same limits and deductibles.",
        "Add the insurance to the car payment, gas and registration, then decide."
      ]},
      {heading:"If you are financing or leasing",paragraphs:["Lenders and leasing companies usually require collision and comprehensive, and some set a maximum deductible. Ask for their insurance requirements in writing and give them to your agent."]},
      {heading:"On the day",paragraphs:["If you already have a policy, call before you drive away. Ask whether the new car is covered from that moment, for how long and with what coverage. Policies differ, so don't rely on what a friend's policy does. Ask for written confirmation before you leave."]}
    ],
    checklist:{title:"Before you buy a car",items:[
      "Year, make, model and trim of each finalist",
      "VIN, to share only with my agent or insurer",
      "How I will use it, and about how many miles a year",
      "Who will drive it",
      "Lender or lease insurance requirements, in writing",
      "A price for each car with the same limits and deductibles",
      "The date and time coverage needs to start",
      "Written confirmation of coverage before I drive away"
    ]},
    form:{heading:"Shopping this week?",text:"Leave a number and tell us which cars you are looking at. Please keep the VIN for the call."},
    questions:[
      {question:"Can you cover the car the same day?",answer:"It depends on the insurer, the car and the drivers, so we can't promise it here. Call before you go to the dealer so there is time."},
      {question:"Does my current policy cover a new car automatically?",answer:"Some policies do for a short time, with conditions. Yours will say. Call and ask before you drive."},
      {question:"Do I need full coverage?",answer:"A lender may require collision and comprehensive. If you own the car outright, it is your decision, and we can go over the trade-offs."}
    ]
  },
  es:{
    slug:"seguro-antes-de-comprar-un-auto",
    title:"El seguro que debes revisar antes de comprar un auto",
    description:"Pide el precio del seguro antes de firmar por un auto. Qué llevar, qué preguntar y qué puede exigir la financiera. Lista gratis.",
    eyebrow:"Comprar un auto",
    heading:"Antes de recoger tu próximo auto, prepara los datos para una cotización.",
    lead:"Dos autos con la misma mensualidad pueden costar muy distinto de asegurar. Pide el precio del seguro mientras todavía puedes cambiar de opinión.",
    sections:[
      {heading:"Haz esto antes de firmar",points:[
        "Escoge tus uno o dos favoritos y anota el año, la marca, el modelo y la versión.",
        "Pide al vendedor el número de identificación del vehículo (VIN). Dáselo directamente a tu agente o aseguradora, no en un comentario ni en un chat público.",
        "Pide un precio para cada auto con los mismos límites y deducibles.",
        "Suma el seguro a la mensualidad, la gasolina y las placas, y luego decide."
      ]},
      {heading:"Si lo vas a financiar o arrendar",paragraphs:["Las financieras normalmente exigen colisión y cobertura amplia, y algunas ponen un deducible máximo. Pide sus requisitos de seguro por escrito y dáselos a tu agente."]},
      {heading:"El día de la compra",paragraphs:["Si ya tienes póliza, llama antes de llevarte el auto. Pregunta si queda cubierto desde ese momento, por cuánto tiempo y con qué cobertura. Cada póliza es distinta, así que no te guíes por la de un amigo. Pide la confirmación por escrito antes de irte."]}
    ],
    checklist:{title:"Antes de comprar un auto",items:[
      "Año, marca, modelo y versión de cada favorito",
      "El VIN, solo para mi agente o aseguradora",
      "Cómo lo voy a usar y cuántas millas al año, más o menos",
      "Quién lo va a manejar",
      "Los requisitos de seguro de la financiera, por escrito",
      "Un precio para cada auto con los mismos límites y deducibles",
      "El día y la hora en que debe empezar la cobertura",
      "La cobertura confirmada por escrito antes de llevármelo"
    ]},
    form:{heading:"¿Vas a comprar esta semana?",text:"Deja tu número y dinos qué autos estás viendo. Guarda el VIN para la llamada."},
    questions:[
      {question:"¿Pueden asegurar el auto el mismo día?",answer:"Depende de la aseguradora, del auto y de los conductores, así que no podemos prometerlo aquí. Llama antes de ir con el vendedor para tener tiempo."},
      {question:"¿Mi póliza actual cubre un auto nuevo automáticamente?",answer:"Algunas sí, por poco tiempo y con condiciones. La tuya lo dice. Llama y pregunta antes de manejarlo."},
      {question:"¿Necesito cobertura completa?",answer:"La financiera puede exigir colisión y cobertura amplia. Si el auto ya es tuyo, tú decides, y podemos ver contigo las ventajas y desventajas."}
    ]
  }
},
{
  id:"auto-minimums",product:"auto",updated,sources:[cdiAuto],
  en:{
    slug:"california-auto-insurance-minimums",
    title:"California auto insurance minimums: what 30/60/15 means",
    description:"What California's minimum auto liability limits pay for, what they leave out, and how collision and comprehensive are different.",
    eyebrow:"Coverage in plain words",
    heading:"What 30/60/15 means, and what it leaves out.",
    lead:"California sets a minimum amount of liability coverage. It pays other people when you cause a crash. It does not fix your own car.",
    sections:[
      {heading:"The three numbers",table:{head:["Number","What it is the limit for"],rows:[
        ["$30,000","Injury to or death of one person"],
        ["$60,000","Injury to or death of more than one person in one accident"],
        ["$15,000","Damage to other people's property"]
      ]},note:"If the damage you cause costs more than your limit, you can be responsible for the rest. The minimum is what the law asks for. It is not a recommendation for your situation."},
      {heading:"What fixes your own car",points:[
        "Collision covers your car when it hits another vehicle or an object.",
        "Comprehensive covers your car for something other than a collision, such as theft or fire.",
        "Both usually have a deductible, the part you pay first.",
        "Uninsured motorist coverage is for when the other driver caused it and has no insurance."
      ]},
      {heading:"Three questions to ask yourself",points:[
        "If I caused a serious crash, what could I pay beyond my limit?",
        "Could I replace my car with my own money?",
        "Could I pay the deductible tomorrow?"
      ]}
    ],
    checklist:{title:"Know my auto coverage",items:[
      "My injury limits are ______ per person and ______ per accident",
      "My property damage limit is ______",
      "Collision: yes or no, with a deductible of ______",
      "Comprehensive: yes or no, with a deductible of ______",
      "Uninsured motorist: yes or no, with limits of ______",
      "Questions for my agent: ____________________"
    ]},
    form:{heading:"Not sure what you have?",text:"Leave a number. We will go through your declarations page with you in plain words."},
    questions:[
      {question:"Is \"full coverage\" a type of policy?",answer:"No. People usually mean liability plus collision and comprehensive. Ask for the exact coverages and limits, because the phrase means different things to different people."},
      {question:"Is the minimum enough?",answer:"It meets the legal requirement. Whether it is enough for you depends on what you could lose. A licensed agent can go over it with you."},
      {question:"I can't afford regular insurance. Is there help?",answer:"California has a Low Cost Auto Insurance program for drivers who qualify by income. Call 1-866-602-8861 to ask."}
    ]
  },
  es:{
    slug:"seguro-minimo-de-auto-en-california",
    title:"Seguro mínimo de auto en California: qué significa 30/60/15",
    description:"Qué pagan los límites mínimos de responsabilidad civil en California, qué dejan fuera, y en qué se distinguen colisión y cobertura amplia.",
    eyebrow:"Coberturas en palabras claras",
    heading:"Qué significa 30/60/15, y qué deja fuera.",
    lead:"California exige un mínimo de responsabilidad civil. Paga a otras personas cuando tú causas un choque. No arregla tu propio auto.",
    sections:[
      {heading:"Los tres números",table:{head:["Número","Para qué es el límite"],rows:[
        ["$30,000","Lesiones o muerte de una persona"],
        ["$60,000","Lesiones o muerte de más de una persona en un accidente"],
        ["$15,000","Daños a la propiedad de otras personas"]
      ]},note:"Si el daño que causas cuesta más que tu límite, puedes ser responsable del resto. El mínimo es lo que pide la ley. No es una recomendación para tu caso."},
      {heading:"Qué arregla tu propio auto",points:[
        "Colisión cubre tu auto cuando choca con otro vehículo o con un objeto.",
        "La cobertura amplia (comprehensive) cubre tu auto por algo que no es un choque, como robo o incendio.",
        "Las dos normalmente tienen un deducible, la parte que pagas primero.",
        "La cobertura contra conductores sin seguro es para cuando el otro tuvo la culpa y no tiene seguro."
      ]},
      {heading:"Tres preguntas para ti",points:[
        "Si causo un choque grave, ¿cuánto podría pagar por encima de mi límite?",
        "¿Podría reemplazar mi auto con mi propio dinero?",
        "¿Podría pagar el deducible mañana?"
      ]}
    ],
    checklist:{title:"Conozco mi cobertura de auto",items:[
      "Mis límites por lesiones son ______ por persona y ______ por accidente",
      "Mi límite por daños a la propiedad es ______",
      "Colisión: sí o no, con deducible de ______",
      "Cobertura amplia: sí o no, con deducible de ______",
      "Conductores sin seguro: sí o no, con límites de ______",
      "Preguntas para mi agente: ____________________"
    ]},
    form:{heading:"¿No sabes qué tienes?",text:"Deja tu número. Revisamos contigo tu página de declaraciones en palabras claras."},
    questions:[
      {question:"¿\"Full coverage\" es un tipo de póliza?",answer:"No. La gente normalmente quiere decir responsabilidad civil más colisión y cobertura amplia. Pide las coberturas y límites exactos, porque la frase no significa lo mismo para todos."},
      {question:"¿Basta con el mínimo?",answer:"Cumple con la ley. Si te basta a ti depende de lo que podrías perder. Un agente con licencia puede verlo contigo."},
      {question:"No puedo pagar un seguro normal. ¿Hay ayuda?",answer:"California tiene un programa de seguro de auto de bajo costo para conductores que califican por ingresos. Llama al 1-866-602-8861 para preguntar."}
    ]
  }
},
{
  id:"auto-change",product:"auto",updated,sources:[cdiAuto],
  en:{
    slug:"add-a-car-or-driver",
    title:"Adding a car or a driver to your auto policy",
    description:"What to have ready before you add or replace a car, or add a new driver at home. Free checklist.",
    eyebrow:"Changes at home",
    heading:"New car or new driver at home? Tell your insurer first.",
    lead:"A change you don't report can become a problem when you have a claim. A short call before the change is easier than a long one after.",
    sections:[
      {heading:"Adding or replacing a car",points:[
        "Have the year, make, model and VIN ready for the call.",
        "Say what happens to the old car: sold, traded in or kept.",
        "Ask what coverage the new car has, and from what date.",
        "Ask how the change affects the price for the rest of the term."
      ]},
      {heading:"Adding a driver",points:[
        "Tell your insurer when someone in the household starts driving or moves in.",
        "Have the full name, date of birth and license details ready for a private call. Don't post them online.",
        "Ask whether any driver is excluded, and what that means if they drive anyway."
      ]},
      {heading:"More than one car",paragraphs:["Ask for the household total, not only the price of the new car. Then check that each car has the coverage you want. The oldest car and the newest car may not need the same thing."]}
    ],
    checklist:{title:"Before I add a car or driver",items:[
      "The date the change starts",
      "Year, make, model and VIN of the car",
      "What happens to the old car",
      "Who will drive each car, and how often",
      "Lender requirements, if there is a loan",
      "Coverage and deductible for each car",
      "The new household total for the term",
      "Written confirmation of the change"
    ]},
    form:{heading:"Want help with the change?",text:"Leave a number and what is changing. Please save license and VIN numbers for the call."},
    questions:[
      {question:"Does adding a teenager always raise the price?",answer:"It often does, but the amount depends on the insurer, the car and the driver. Ask for the household total before you decide."},
      {question:"Can you change my policy if I bought it somewhere else?",answer:"Only your insurer or the agent on that policy can change it. We can help you prepare, or compare if you want to."},
      {question:"Is the change active once I send this form?",answer:"No. The form only asks for a call. A change is active when your insurer confirms it."}
    ]
  },
  es:{
    slug:"agregar-auto-o-conductor",
    title:"Agregar un auto o un conductor a tu póliza",
    description:"Qué tener listo antes de agregar o cambiar un auto, o de agregar a un conductor nuevo en casa. Lista gratis.",
    eyebrow:"Cambios en casa",
    heading:"¿Auto nuevo o conductor nuevo en casa? Avisa primero a tu aseguradora.",
    lead:"Un cambio que no avisas puede ser un problema cuando tienes un reclamo. Una llamada corta antes es más fácil que una larga después.",
    sections:[
      {heading:"Agregar o cambiar un auto",points:[
        "Ten listos el año, la marca, el modelo y el VIN para la llamada.",
        "Di qué pasa con el auto anterior: se vendió, se entregó a cambio o se queda.",
        "Pregunta qué cobertura tiene el auto nuevo y desde qué fecha.",
        "Pregunta cómo cambia el precio por lo que queda de la póliza."
      ]},
      {heading:"Agregar a un conductor",points:[
        "Avisa cuando alguien de la casa empiece a manejar o se mude contigo.",
        "Ten listos el nombre completo, la fecha de nacimiento y los datos de la licencia para una llamada privada. No los publiques en internet.",
        "Pregunta si algún conductor está excluido, y qué pasa si maneja de todos modos."
      ]},
      {heading:"Más de un auto",paragraphs:["Pide el total del hogar, no solo el precio del auto nuevo. Luego revisa que cada auto tenga la cobertura que quieres. El auto más viejo y el más nuevo tal vez no necesitan lo mismo."]}
    ],
    checklist:{title:"Antes de agregar un auto o conductor",items:[
      "La fecha en que empieza el cambio",
      "Año, marca, modelo y VIN del auto",
      "Qué pasa con el auto anterior",
      "Quién va a manejar cada auto y con qué frecuencia",
      "Los requisitos de la financiera, si hay préstamo",
      "Cobertura y deducible de cada auto",
      "El nuevo total del hogar por toda la póliza",
      "El cambio confirmado por escrito"
    ]},
    form:{heading:"¿Quieres ayuda con el cambio?",text:"Deja tu número y dinos qué va a cambiar. Guarda los números de licencia y VIN para la llamada."},
    questions:[
      {question:"¿Agregar a un adolescente siempre sube el precio?",answer:"Muchas veces sí, pero cuánto depende de la aseguradora, del auto y del conductor. Pide el total del hogar antes de decidir."},
      {question:"¿Pueden cambiar mi póliza si la compré en otro lugar?",answer:"Solo tu aseguradora o el agente de esa póliza puede cambiarla. Nosotros podemos ayudarte a prepararte, o a comparar si quieres."},
      {question:"¿El cambio queda activo al mandar este formulario?",answer:"No. El formulario solo pide una llamada. El cambio está activo cuando tu aseguradora lo confirma."}
    ]
  }
}
];
