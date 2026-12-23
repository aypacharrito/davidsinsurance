import type {Guide} from "./types";
import {cdiAgent,cdiAuto,cdiHome,cdiResidential,code678} from "./sources";

const updated="2026-12-23";

export const homeGuides:Guide[]=[
{
  id:"home-renewal",product:"home",updated,sources:[cdiHome],
  en:{
    slug:"home-insurance-renewal",
    title:"Home insurance renewal checklist in California",
    description:"Three questions to ask when your home insurance renews, and a free checklist for limits, deductibles and exclusions.",
    eyebrow:"Home renewal",
    heading:"Home insurance renewal coming up? Here are three questions to ask.",
    lead:"The new price is on the first page. What changed in the coverage is usually further in. These questions get you to it quickly.",
    sections:[
      {heading:"1. What changed besides the price?",paragraphs:["Compare the new declarations page with the old one. Look at each limit, each deductible and the list of endorsements. Ask your insurer or agent to point out anything that was added, removed or reworded."]},
      {heading:"2. Would the dwelling limit rebuild my house?",paragraphs:["The dwelling limit should reflect what it would cost to rebuild, not what the house would sell for. Building costs and your own remodeling can leave an old number behind. Ask how the number was worked out and when it was last updated."]},
      {heading:"3. What would I pay first, and what isn't covered?",points:[
        "Find the main deductible, and any separate one for a particular cause of loss.",
        "Find the exclusions. A standard policy usually does not cover flood or earthquake.",
        "Check loss of use, which helps with living costs if you can't stay in the home after a covered loss."
      ]}
    ],
    checklist:{title:"Home renewal checklist",items:[
      "I have the old and new declarations pages",
      "Renewal date: ______",
      "Dwelling limit, old and new: ______ / ______",
      "I asked how the rebuild cost was worked out",
      "I told the insurer about remodeling or a new roof",
      "Deductibles: ______",
      "Personal property and loss of use limits: ______",
      "Liability limit: ______",
      "Exclusions I asked about: flood, earthquake, other ______",
      "If the mortgage company pays, it has the right bill",
      "I will not cancel until new coverage is confirmed in writing"
    ]},
    form:{heading:"Want a second look at your renewal?",text:"Leave a number and the renewal date. We will call and go through it page by page."},
    questions:[
      {question:"My price went up a lot. Can you beat it?",answer:"We can't promise that, and in some areas there are few choices. We can check what is available to you and tell you plainly."},
      {question:"When will I hear about my renewal?",answer:"California insurers generally have to send a renewal offer at least 45 days before the policy ends."},
      {question:"Should I raise my deductible?",answer:"A higher deductible can lower the price. It only helps if you could pay it after a loss."}
    ]
  },
  es:{
    slug:"renovacion-seguro-de-casa",
    title:"Lista para renovar tu seguro de casa en California",
    description:"Tres preguntas para cuando se renueva tu seguro de casa, y una lista gratis para revisar límites, deducibles y exclusiones.",
    eyebrow:"Renovación de casa",
    heading:"¿Se acerca la renovación de tu seguro de casa? Haz estas tres preguntas.",
    lead:"El precio nuevo está en la primera página. Lo que cambió en la cobertura suele estar más adentro. Estas preguntas te llevan ahí rápido.",
    sections:[
      {heading:"1. ¿Qué cambió además del precio?",paragraphs:["Compara la página de declaraciones nueva con la anterior. Mira cada límite, cada deducible y la lista de endosos. Pide a tu aseguradora o agente que te señale lo que se agregó, se quitó o cambió de redacción."]},
      {heading:"2. ¿El límite de la vivienda alcanza para reconstruir?",paragraphs:["El límite de la vivienda debe reflejar lo que costaría reconstruirla, no el precio en que se vendería. El costo de construcción y tus propias remodelaciones pueden dejar atrás un número viejo. Pregunta cómo se calculó y cuándo se actualizó."]},
      {heading:"3. ¿Qué pagaría yo primero, y qué no está cubierto?",points:[
        "Busca el deducible principal, y si hay otro para cierta causa de daño.",
        "Busca las exclusiones. Una póliza normal casi nunca cubre inundación ni terremoto.",
        "Revisa la pérdida de uso, que ayuda con tus gastos si no puedes vivir en la casa después de un daño cubierto."
      ]}
    ],
    checklist:{title:"Lista para renovar tu seguro de casa",items:[
      "Tengo la página de declaraciones anterior y la nueva",
      "Fecha de renovación: ______",
      "Límite de la vivienda, anterior y nuevo: ______ / ______",
      "Pregunté cómo se calculó el costo de reconstruir",
      "Avisé de remodelaciones o de un techo nuevo",
      "Deducibles: ______",
      "Límites de pertenencias y pérdida de uso: ______",
      "Límite de responsabilidad civil: ______",
      "Exclusiones por las que pregunté: inundación, terremoto, otra ______",
      "Si paga la hipotecaria, tiene la factura correcta",
      "No voy a cancelar hasta tener la nueva cobertura confirmada por escrito"
    ]},
    form:{heading:"¿Quieres que alguien más revise tu renovación?",text:"Deja tu número y la fecha de renovación. Te llamamos y la vemos página por página."},
    questions:[
      {question:"Me subió mucho el precio. ¿Pueden mejorarlo?",answer:"No podemos prometerlo, y en algunas zonas hay pocas opciones. Podemos ver qué hay disponible para ti y decírtelo con claridad."},
      {question:"¿Cuándo me avisan de la renovación?",answer:"En California, las aseguradoras por lo general deben mandar la oferta de renovación al menos 45 días antes de que termine la póliza."},
      {question:"¿Me conviene subir el deducible?",answer:"Un deducible más alto puede bajar el precio. Solo ayuda si podrías pagarlo después de un daño."}
    ]
  }
},
{
  id:"home-nonrenewal",product:"home",updated,sources:[cdiHome,cdiResidential,code678],
  en:{
    slug:"home-insurance-nonrenewal",
    title:"Home insurance nonrenewal in California: what to do first",
    description:"Got a homeowners nonrenewal notice in California? Check the dates, ask why, and work through your options in order.",
    eyebrow:"Nonrenewal notice",
    heading:"Received a nonrenewal notice? Start with the dates and your options.",
    lead:"A nonrenewal means your insurer will not continue the policy after it ends. You are normally still covered until that date. Use the time well.",
    sections:[
      {heading:"First, read the notice",points:[
        "Find the exact date and time coverage ends.",
        "Find the date the notice was mailed. California insurers generally must send it at least 75 days before the policy ends.",
        "Find the reason. The notice should tell you why.",
        "Keep the envelope and the notice together."
      ]},
      {heading:"Then, this week",points:[
        "Call your insurer or agent. Ask if anything would change the decision, such as a repair, an inspection or clearing brush.",
        "Tell your mortgage company you are working on it, and ask what proof they need.",
        "Start looking right away. Some homes take several tries.",
        "Use the state's Home Insurance Finder to look for agents and companies."
      ]},
      {heading:"If you can't find a regular policy",paragraphs:["The California FAIR Plan is meant as a last resort for basic fire coverage. It does not include liability or theft, so many people look at a second policy, called difference in conditions, to go with it. Read our FAIR Plan page before you decide."]},
      {heading:"If something looks wrong",paragraphs:["The California Department of Insurance helps consumers for free at 800-927-4357. Ask them if the notice came late, if you don't agree with the reason, or if you live near a recent wildfire and want to know whether special protections apply."]}
    ],
    checklist:{title:"Nonrenewal checklist",items:[
      "Coverage ends on: ______ at ______",
      "The notice was mailed on: ______",
      "Reason given: ____________________",
      "I asked whether a repair or inspection could change it",
      "My mortgage company knows",
      "I have photos of the roof, wiring, plumbing and cleared brush",
      "Companies and agents I called, with dates: __________",
      "I looked at the Home Insurance Finder",
      "I understand what the FAIR Plan leaves out",
      "New coverage starts before the old one ends, confirmed in writing"
    ]},
    form:{heading:"Would it help to talk it through?",text:"Leave a number and the date your coverage ends. If that date is close, please call instead."},
    questions:[
      {question:"Can you guarantee me a new policy?",answer:"No, and be careful with anyone who does. Each insurer decides which homes it takes. We can help you prepare and look at what is open to you."},
      {question:"Is a nonrenewal the same as a cancellation?",answer:"No. A nonrenewal stops the policy at the end of its term. A cancellation ends it in the middle, and has different rules and dates."},
      {question:"Can I skip insurance for a while?",answer:"If you have a mortgage, the lender can buy coverage and charge you for it. That coverage may protect the lender more than you."}
    ]
  },
  es:{
    slug:"no-renovacion-seguro-de-casa",
    title:"No renovaron mi seguro de casa en California: qué hacer primero",
    description:"¿Recibiste un aviso de no renovación de tu seguro de casa en California? Revisa las fechas, pregunta por qué y ve tus opciones en orden.",
    eyebrow:"Aviso de no renovación",
    heading:"¿Recibiste un aviso de no renovación? Revisa primero las fechas y tus opciones.",
    lead:"Significa que tu aseguradora no va a continuar la póliza cuando termine. Normalmente sigues cubierto hasta esa fecha. Aprovecha el tiempo.",
    sections:[
      {heading:"Primero, lee el aviso",points:[
        "Busca el día y la hora exactos en que termina la cobertura.",
        "Busca la fecha en que lo enviaron. En California, por lo general deben enviarlo al menos 75 días antes de que termine la póliza.",
        "Busca la razón. El aviso debe decirte por qué.",
        "Guarda juntos el sobre y el aviso."
      ]},
      {heading:"Después, esta semana",points:[
        "Llama a tu aseguradora o agente. Pregunta si algo cambiaría la decisión, como una reparación, una inspección o limpiar la maleza.",
        "Avisa a tu hipotecaria que ya lo estás resolviendo, y pregunta qué prueba necesita.",
        "Empieza a buscar de inmediato. Algunas casas toman varios intentos.",
        "Usa el buscador de seguros de casa del estado (Home Insurance Finder) para encontrar agentes y compañías."
      ]},
      {heading:"Si no encuentras una póliza normal",paragraphs:["El FAIR Plan de California es el último recurso para una cobertura básica contra incendio. No incluye responsabilidad civil ni robo, así que mucha gente busca una segunda póliza que lo complemente, llamada diferencia de condiciones (DIC). Lee nuestra página del FAIR Plan antes de decidir."]},
      {heading:"Si algo no te parece bien",paragraphs:["El Departamento de Seguros de California ayuda gratis en el 800-927-4357. Pregúntales si el aviso llegó tarde, si no estás de acuerdo con la razón, o si vives cerca de un incendio forestal reciente y quieres saber si hay protecciones especiales."]}
    ],
    checklist:{title:"Lista para un aviso de no renovación",items:[
      "La cobertura termina el: ______ a las ______",
      "Enviaron el aviso el: ______",
      "Razón que dieron: ____________________",
      "Pregunté si una reparación o inspección podría cambiarlo",
      "Mi hipotecaria ya sabe",
      "Tengo fotos del techo, la electricidad, la plomería y la maleza limpia",
      "Compañías y agentes a los que llamé, con fechas: __________",
      "Revisé el Home Insurance Finder",
      "Entiendo lo que el FAIR Plan deja fuera",
      "La cobertura nueva empieza antes de que termine la anterior, confirmada por escrito"
    ]},
    form:{heading:"¿Te ayudaría hablarlo?",text:"Deja tu número y la fecha en que termina tu cobertura. Si falta poco, mejor llámanos."},
    questions:[
      {question:"¿Me garantizan una póliza nueva?",answer:"No, y ten cuidado con quien lo haga. Cada aseguradora decide qué casas acepta. Podemos ayudarte a prepararte y ver qué hay para ti."},
      {question:"¿Es lo mismo que una cancelación?",answer:"No. La no renovación termina la póliza al final de su período. Una cancelación la termina a la mitad, con otras reglas y fechas."},
      {question:"¿Puedo quedarme sin seguro un tiempo?",answer:"Si tienes hipoteca, el banco puede comprar una cobertura y cobrártela. Esa cobertura puede proteger más al banco que a ti."}
    ]
  }
},
{
  id:"home-fair-plan",product:"home",updated,sources:[cdiResidential,cdiHome],
  en:{
    slug:"california-fair-plan",
    title:"California FAIR Plan: what it covers and what it leaves out",
    description:"How the FAIR Plan compares with a regular homeowners policy, what a difference in conditions policy adds, and what to ask each year.",
    eyebrow:"FAIR Plan",
    heading:"On the FAIR Plan? Know what it covers, and check your options every year.",
    lead:"The FAIR Plan is basic fire insurance for homes that can't get a regular policy. It is useful, and it is not the same as homeowners insurance.",
    sections:[
      {heading:"Side by side",table:{head:["","FAIR Plan","A typical homeowners policy"],rows:[
        ["Fire, lightning, internal explosion, smoke","Covered","Usually covered"],
        ["Wind, hail and similar","Optional, costs extra","Usually covered"],
        ["Vandalism","Optional, costs extra","Usually covered"],
        ["Theft","Not covered","Usually covered"],
        ["Liability if someone is hurt","Not covered","Usually covered"],
        ["Flood and earthquake","Not covered","Usually not covered"]
      ]}},
      {heading:"Filling the gap",paragraphs:["A difference in conditions policy, or DIC, is sold separately and can add things like theft, liability and water damage. Put the two policies next to each other and check that nothing important falls between them. The state publishes a list of companies that offer DIC."]},
      {heading:"Why check again",paragraphs:["The FAIR Plan is meant to be temporary, and which homes insurers accept can change. A no last year is not always a no this year. Look again before each renewal, and after work such as a new roof or brush clearance."]}
    ],
    checklist:{title:"FAIR Plan yearly check",items:[
      "My FAIR Plan renewal date: ______",
      "My dwelling limit: ______",
      "I have a DIC policy: yes or no",
      "Theft is covered by: ______",
      "Liability is covered by: ______",
      "Water damage is covered by: ______",
      "Total yearly cost of both policies: ______",
      "I asked about a regular policy this year",
      "I listed improvements since last year",
      "I will not drop either policy until new coverage is confirmed"
    ]},
    form:{heading:"Want help looking at both policies?",text:"Leave a number and your FAIR Plan renewal date. We will call and look at what you have now."},
    questions:[
      {question:"Can you move me off the FAIR Plan?",answer:"We can't promise it. Whether an insurer will take a home depends on the home and the area. We can look and tell you what we find."},
      {question:"Is the FAIR Plan run by the state?",answer:"No. State law created it, and the insurance companies that do business in California run it. It is not a government agency."},
      {question:"How do I apply for the FAIR Plan?",answer:"Through a licensed agent or broker registered with it. You can find one on the FAIR Plan website, cfpnet.com, or by calling 800-339-4099."}
    ]
  },
  es:{
    slug:"fair-plan-de-california",
    title:"FAIR Plan de California: qué cubre y qué deja fuera",
    description:"En qué se diferencia el FAIR Plan de un seguro de casa normal, qué agrega una póliza de diferencia de condiciones y qué preguntar cada año.",
    eyebrow:"FAIR Plan",
    heading:"¿Tienes el FAIR Plan? Conoce lo que cubre y revisa tus opciones cada año.",
    lead:"El FAIR Plan es un seguro básico contra incendio para casas que no consiguen una póliza normal. Es útil, y no es lo mismo que un seguro de casa.",
    sections:[
      {heading:"Uno al lado del otro",table:{head:["","FAIR Plan","Un seguro de casa típico"],rows:[
        ["Incendio, rayo, explosión interna, humo","Cubierto","Normalmente cubierto"],
        ["Viento, granizo y similares","Opcional, cuesta más","Normalmente cubierto"],
        ["Vandalismo","Opcional, cuesta más","Normalmente cubierto"],
        ["Robo","No cubierto","Normalmente cubierto"],
        ["Responsabilidad civil si alguien se lastima","No cubierto","Normalmente cubierto"],
        ["Inundación y terremoto","No cubierto","Normalmente no cubierto"]
      ]}},
      {heading:"Cubrir lo que falta",paragraphs:["Una póliza de diferencia de condiciones, o DIC, se vende aparte y puede agregar robo, responsabilidad civil y daños por agua. Pon las dos pólizas juntas y revisa que nada importante quede en medio. El estado publica una lista de compañías que ofrecen DIC."]},
      {heading:"Por qué volver a revisar",paragraphs:["El FAIR Plan está pensado para ser temporal, y las casas que aceptan las aseguradoras pueden cambiar. Un no del año pasado no siempre es un no este año. Vuelve a buscar antes de cada renovación, y después de trabajos como un techo nuevo o limpiar la maleza."]}
    ],
    checklist:{title:"Revisión anual del FAIR Plan",items:[
      "Fecha de renovación de mi FAIR Plan: ______",
      "Mi límite de la vivienda: ______",
      "Tengo una póliza DIC: sí o no",
      "El robo lo cubre: ______",
      "La responsabilidad civil la cubre: ______",
      "Los daños por agua los cubre: ______",
      "Costo anual de las dos pólizas: ______",
      "Pregunté por una póliza normal este año",
      "Anoté las mejoras desde el año pasado",
      "No voy a dejar ninguna hasta tener la nueva cobertura confirmada"
    ]},
    form:{heading:"¿Quieres ayuda para ver las dos pólizas?",text:"Deja tu número y la fecha de renovación de tu FAIR Plan. Te llamamos para ver lo que tienes hoy."},
    questions:[
      {question:"¿Me pueden sacar del FAIR Plan?",answer:"No podemos prometerlo. Que una aseguradora acepte una casa depende de la casa y de la zona. Podemos buscar y decirte qué encontramos."},
      {question:"¿El FAIR Plan es del gobierno?",answer:"No. Lo creó una ley estatal y lo manejan las aseguradoras que trabajan en California. No es una agencia del gobierno."},
      {question:"¿Cómo solicito el FAIR Plan?",answer:"Con un agente o corredor con licencia que esté registrado con ellos. Puedes encontrar uno en su página, cfpnet.com, o llamando al 800-339-4099."}
    ]
  }
},
{
  id:"home-purchase",product:"home",updated,sources:[cdiHome],
  en:{
    slug:"home-buying-insurance-checklist",
    title:"Home insurance checklist before closing",
    description:"Buying a home in California? What to ask about insurance before you remove contingencies and close. Free printable checklist.",
    eyebrow:"Buying a home",
    heading:"Buying a home? Prepare these insurance questions before closing.",
    lead:"In some parts of California, finding insurance can take longer than you expect. Start as soon as your offer is accepted, not the week you close.",
    sections:[
      {heading:"When to do what",table:{head:["Step","What to do about insurance"],rows:[
        ["Before you offer","Ask for a rough idea of whether the address is easy to insure"],
        ["Offer accepted","Ask for quotes the same week. Ask the seller who insures the home now"],
        ["Inspection","Send the roof, wiring, plumbing and heating details to your agent"],
        ["Before removing contingencies","Have a price and terms you can live with, in writing"],
        ["Before closing","Send proof of insurance to the lender and confirm the start date"]
      ]}},
      {heading:"What to have ready",points:[
        "The address, year built, square footage and type of roof.",
        "Ages of the roof, wiring, plumbing and heating, if you know them.",
        "How you will use the home: live in it, rent it or both.",
        "The lender's insurance requirements, in writing.",
        "The closing date."
      ]},
      {heading:"It is your choice",paragraphs:["Your real estate agent or lender may suggest someone. You can still choose your own agent and insurer, as long as the policy meets the lender's requirements."]}
    ],
    checklist:{title:"Insurance before closing",items:[
      "Address, year built and square footage",
      "Age of roof, wiring, plumbing and heating",
      "Closing date: ______",
      "Contingency date: ______",
      "Lender's insurance requirements, in writing",
      "I asked what the dwelling limit is based on",
      "Deductible I could pay: ______",
      "I asked about flood and earthquake",
      "I have the price and terms in writing",
      "The lender has proof of insurance",
      "Coverage starts on or before closing day"
    ]},
    form:{heading:"In escrow, or close to it?",text:"Leave a number and your closing date. If you close within two weeks, please call instead."},
    questions:[
      {question:"Do I have to use the insurer my lender suggests?",answer:"You can generally choose your own, as long as it meets the lender's requirements. Ask the lender for those in writing."},
      {question:"Is the dwelling limit the same as the purchase price?",answer:"No. The price includes the land. The dwelling limit is about the cost to rebuild the house."},
      {question:"What if the home is hard to insure?",answer:"It is better to know early. Ask for quotes in the first days, so you can decide while your contingencies still protect you. Your real estate agent can explain those dates."}
    ]
  },
  es:{
    slug:"seguro-para-comprar-casa",
    title:"Lista de seguro antes del cierre de tu casa",
    description:"¿Vas a comprar casa en California? Qué preguntar sobre el seguro antes de quitar las contingencias y cerrar. Lista gratis para imprimir.",
    eyebrow:"Comprar casa",
    heading:"¿Vas a comprar una casa? Prepara estas preguntas sobre el seguro antes del cierre.",
    lead:"En algunas zonas de California, encontrar seguro puede tardar más de lo que esperas. Empieza cuando acepten tu oferta, no la semana del cierre.",
    sections:[
      {heading:"Qué hacer y cuándo",table:{head:["Paso","Qué hacer con el seguro"],rows:[
        ["Antes de ofertar","Pregunta si esa dirección es fácil de asegurar"],
        ["Oferta aceptada","Pide cotizaciones esa misma semana. Pregunta al vendedor quién la asegura hoy"],
        ["Inspección","Manda a tu agente los datos del techo, electricidad, plomería y calefacción"],
        ["Antes de quitar contingencias","Ten por escrito un precio y condiciones que puedas aceptar"],
        ["Antes del cierre","Manda la prueba de seguro al banco y confirma la fecha de inicio"]
      ]}},
      {heading:"Qué tener listo",points:[
        "Dirección, año de construcción, pies cuadrados y tipo de techo.",
        "La edad del techo, electricidad, plomería y calefacción, si la sabes.",
        "Cómo la vas a usar: vivir en ella, rentarla o las dos cosas.",
        "Los requisitos de seguro del banco, por escrito.",
        "La fecha de cierre."
      ]},
      {heading:"Tú eliges",paragraphs:["Tu agente de bienes raíces o tu banco puede sugerirte a alguien. Tú puedes escoger a tu propio agente y aseguradora, siempre que la póliza cumpla con los requisitos del banco."]}
    ],
    checklist:{title:"El seguro antes del cierre",items:[
      "Dirección, año de construcción y pies cuadrados",
      "Edad del techo, electricidad, plomería y calefacción",
      "Fecha de cierre: ______",
      "Fecha de las contingencias: ______",
      "Requisitos de seguro del banco, por escrito",
      "Pregunté en qué se basa el límite de la vivienda",
      "Deducible que podría pagar: ______",
      "Pregunté por inundación y terremoto",
      "Tengo el precio y las condiciones por escrito",
      "El banco tiene la prueba de seguro",
      "La cobertura empieza el día del cierre o antes"
    ]},
    form:{heading:"¿Ya estás en escrow, o casi?",text:"Deja tu número y tu fecha de cierre. Si cierras en menos de dos semanas, mejor llámanos."},
    questions:[
      {question:"¿Tengo que usar la aseguradora que sugiere mi banco?",answer:"Por lo general puedes escoger la tuya, si cumple con los requisitos del banco. Pídelos por escrito."},
      {question:"¿El límite de la vivienda es igual al precio de compra?",answer:"No. El precio incluye el terreno. El límite de la vivienda es lo que costaría reconstruir la casa."},
      {question:"¿Y si la casa es difícil de asegurar?",answer:"Es mejor saberlo pronto. Pide cotizaciones los primeros días, para decidir mientras tus contingencias te protegen. Tu agente de bienes raíces puede explicarte esas fechas."}
    ]
  }
},
{
  id:"home-coverage",product:"home",updated,sources:[cdiHome],
  en:{
    slug:"home-coverage-explained",
    title:"Home insurance explained: rebuild cost, deductible, exclusions",
    description:"The parts of a homeowners policy in plain words: dwelling, belongings, liability, loss of use, deductible and exclusions.",
    eyebrow:"Coverage in plain words",
    heading:"What your house would sell for is not what it costs to rebuild.",
    lead:"That one difference causes a lot of confusion about home insurance. Here are the main parts of a policy and what each one does.",
    sections:[
      {heading:"The main parts",table:{head:["Part","What it is for"],rows:[
        ["Dwelling","Repairing or rebuilding the house itself"],
        ["Other structures","A detached garage, a fence or a shed"],
        ["Personal property","Your belongings"],
        ["Loss of use","Extra living costs if a covered loss forces you out"],
        ["Liability","If you are responsible for someone's injury or damage"],
        ["Medical payments","Small medical bills for guests, no matter who was at fault"]
      ]}},
      {heading:"Rebuild cost and market value",paragraphs:["Market value includes the land and the neighborhood. Rebuild cost is labor, materials and permits for your house, on land you already own. Either number can be the higher one. Insurance is about the second. Ask your insurer or a contractor for an estimate. Don't take the number from a home-value website."]},
      {heading:"How a deductible works",paragraphs:["Here is a made-up example. A covered kitchen fire costs $12,000 to repair. With a $1,000 deductible, you pay $1,000 and the policy pays up to $11,000. With a $5,000 deductible, you pay $5,000 and the policy pays up to $7,000. The higher deductible usually lowers the price, so ask by how much before you decide."]},
      {heading:"Common things left out",points:[
        "Flood and earthquake. Both usually need their own policy.",
        "Wear and tear, and lack of maintenance.",
        "Some items above a set amount, such as jewelry. Ask about the limit."
      ]}
    ],
    checklist:{title:"My home policy on one page",items:[
      "Dwelling limit: ______",
      "How the insurer worked out the rebuild cost: ______",
      "Personal property limit: ______",
      "Paid at replacement cost or actual cash value: ______",
      "Loss of use limit: ______",
      "Liability limit: ______",
      "Deductible: ______",
      "Not covered: flood, earthquake, other ______",
      "I have photos or a video of my belongings, saved away from home"
    ]},
    form:{heading:"Want to go over your own policy?",text:"Leave a number. Have your declarations page nearby and we will take it one line at a time."},
    questions:[
      {question:"What does actual cash value mean?",answer:"It is the value of the item after age and wear. Replacement cost pays for a new similar item, up to the limit and the policy's conditions."},
      {question:"Can you tell me my rebuild cost here?",answer:"No. It depends on your house. Your insurer or a licensed contractor can estimate it."},
      {question:"I own a condo. Is this the same?",answer:"Not quite. A condo policy usually covers the inside of your unit, and the association insures the building. Ask the association for its policy."}
    ]
  },
  es:{
    slug:"coberturas-del-seguro-de-casa",
    title:"El seguro de casa explicado: reconstrucción, deducible y exclusiones",
    description:"Las partes de un seguro de casa en palabras claras: vivienda, pertenencias, responsabilidad civil, pérdida de uso, deducible y exclusiones.",
    eyebrow:"Coberturas en palabras claras",
    heading:"Lo que vale tu casa en venta no es lo que cuesta reconstruirla.",
    lead:"Esa diferencia causa mucha confusión con el seguro de casa. Estas son las partes principales de una póliza y para qué sirve cada una.",
    sections:[
      {heading:"Las partes principales",table:{head:["Parte","Para qué sirve"],rows:[
        ["Vivienda","Reparar o reconstruir la casa"],
        ["Otras estructuras","Un garaje separado, una cerca o un cobertizo"],
        ["Pertenencias","Tus cosas"],
        ["Pérdida de uso","Gastos extra si un daño cubierto te obliga a salir"],
        ["Responsabilidad civil","Si eres responsable de una lesión o de un daño a otra persona"],
        ["Pagos médicos","Gastos médicos pequeños de tus visitas, sin importar la culpa"]
      ]}},
      {heading:"Costo de reconstruir y valor de mercado",paragraphs:["El valor de mercado incluye el terreno y la zona. Reconstruir es mano de obra, materiales y permisos para tu casa, en un terreno que ya es tuyo. Cualquiera de los dos puede ser más alto. El seguro se basa en el segundo. Pide un estimado a tu aseguradora o a un contratista. No tomes el número de una página de precios de casas."]},
      {heading:"Cómo funciona el deducible",paragraphs:["Un ejemplo inventado: reparar un incendio cubierto en la cocina cuesta $12,000. Con un deducible de $1,000, tú pagas $1,000 y la póliza paga hasta $11,000. Con uno de $5,000, tú pagas $5,000 y la póliza paga hasta $7,000. El deducible más alto normalmente baja el precio, así que pregunta cuánto antes de decidir."]},
      {heading:"Lo que muchas veces queda fuera",points:[
        "Inundación y terremoto. Los dos normalmente necesitan su propia póliza.",
        "El desgaste y la falta de mantenimiento.",
        "Algunas cosas arriba de cierta cantidad, como joyas. Pregunta el límite."
      ]}
    ],
    checklist:{title:"Mi póliza de casa en una página",items:[
      "Límite de la vivienda: ______",
      "Cómo calculó la aseguradora el costo de reconstruir: ______",
      "Límite de pertenencias: ______",
      "Pagan costo de reemplazo o valor actual en efectivo: ______",
      "Límite de pérdida de uso: ______",
      "Límite de responsabilidad civil: ______",
      "Deducible: ______",
      "No cubierto: inundación, terremoto, otro ______",
      "Tengo fotos o video de mis cosas, guardados fuera de casa"
    ]},
    form:{heading:"¿Quieres revisar tu propia póliza?",text:"Deja tu número. Ten a la mano tu página de declaraciones y la vemos línea por línea."},
    questions:[
      {question:"¿Qué es el valor actual en efectivo?",answer:"Es lo que vale la cosa después de contar la edad y el desgaste. El costo de reemplazo paga una nueva parecida, hasta el límite y según las condiciones de la póliza."},
      {question:"¿Me pueden decir aquí cuánto cuesta reconstruir mi casa?",answer:"No. Depende de tu casa. Tu aseguradora o un contratista con licencia puede estimarlo."},
      {question:"Tengo un condominio. ¿Es igual?",answer:"No del todo. Una póliza de condominio normalmente cubre el interior de tu unidad, y la asociación asegura el edificio. Pide a la asociación su póliza."}
    ]
  }
},
{
  id:"home-and-auto",product:"both",updated,sources:[cdiHome,cdiAuto,cdiAgent],
  en:{
    slug:"home-and-auto-insurance",
    title:"Home and auto insurance: together or separate?",
    description:"A bundle discount does not always mean the lowest total. Compare home and auto together and apart with a free worksheet.",
    eyebrow:"Home and auto",
    heading:"Bundled or separate? Compare the total cost and coverage before you decide.",
    lead:"Buying both policies from one company can be simpler and can earn a discount. It can also cost more than two separate policies. The way to know is to add up both.",
    sections:[
      {heading:"Compare totals, not discounts",paragraphs:["These numbers are made up to show the math. The bundle has the bigger discount, and it still costs $100 more a year. Your own numbers could go either way."],table:{head:["Yearly price","Bundled","Separate"],rows:[
        ["Auto","$1,900","$1,700"],
        ["Home","$1,600","$1,700"],
        ["Total","$3,500","$3,400"]
      ]}},
      {heading:"Before you add them up",points:[
        "Use the same limits and deductibles on both sides.",
        "Turn six-month auto prices into yearly ones.",
        "Check that the prices already include the discount.",
        "Ask what happens to the discount if you move one policy later."
      ]},
      {heading:"What isn't in the total",points:[
        "One bill and one renewal date can be worth something to you.",
        "If one insurer doesn't renew your home, the auto price can change too.",
        "A better home policy can be worth more than a small auto saving."
      ]}
    ],
    checklist:{title:"Together or separate worksheet",items:[
      "Auto, yearly: bundled ______ separate ______",
      "Home, yearly: bundled ______ separate ______",
      "Total: bundled ______ separate ______",
      "Auto limits and deductibles match",
      "Dwelling limit and deductible match",
      "Exclusions I compared: ______",
      "Renewal dates: auto ______ home ______",
      "What happens if I move only one: ______"
    ]},
    form:{heading:"Want help comparing the two?",text:"Leave a number and tell us which policy renews first. We will start there."},
    questions:[
      {question:"Do I have to buy both from you?",answer:"No. Ask about one, both, or just ask a question."},
      {question:"Can I bundle in the middle of a policy?",answer:"Often you can, but check for cancellation fees and make sure there is no gap between policies."},
      {question:"I rent. Does this apply to me?",answer:"The same math works with a renters policy. Tell us you rent when we call, so we can say whether we can help with it."}
    ]
  },
  es:{
    slug:"seguro-de-casa-y-auto",
    title:"Seguro de casa y auto: ¿juntos o separados?",
    description:"Un descuento por paquete no siempre da el total más bajo. Compara casa y auto juntos y separados con una hoja gratis.",
    eyebrow:"Casa y auto",
    heading:"¿Juntos o separados? Compara el costo total y la cobertura antes de decidir.",
    lead:"Tener las dos pólizas con una compañía puede ser más fácil y darte un descuento. También puede costar más que dos pólizas separadas. Lo sabes cuando sumas las dos opciones.",
    sections:[
      {heading:"Compara totales, no descuentos",paragraphs:["Estos números son inventados para mostrar la cuenta. El paquete tiene el descuento más grande y aun así cuesta $100 más al año. Con tus números puede salir de cualquier manera."],table:{head:["Precio al año","Juntos","Separados"],rows:[
        ["Auto","$1,900","$1,700"],
        ["Casa","$1,600","$1,700"],
        ["Total","$3,500","$3,400"]
      ]}},
      {heading:"Antes de sumar",points:[
        "Usa los mismos límites y deducibles en los dos lados.",
        "Convierte el precio de auto de seis meses a un año.",
        "Revisa que los precios ya incluyan el descuento.",
        "Pregunta qué pasa con el descuento si después mueves una póliza."
      ]},
      {heading:"Lo que no sale en el total",points:[
        "Una sola factura y una sola fecha pueden valer algo para ti.",
        "Si no te renuevan la casa, el precio del auto también puede cambiar.",
        "Una mejor póliza de casa puede valer más que un pequeño ahorro en el auto."
      ]}
    ],
    checklist:{title:"Hoja: ¿juntos o separados?",items:[
      "Auto, al año: juntos ______ separados ______",
      "Casa, al año: juntos ______ separados ______",
      "Total: juntos ______ separados ______",
      "Límites y deducibles de auto iguales",
      "Límite de la vivienda y deducible iguales",
      "Exclusiones que comparé: ______",
      "Fechas de renovación: auto ______ casa ______",
      "Qué pasa si muevo solo una: ______"
    ]},
    form:{heading:"¿Quieres ayuda para comparar?",text:"Deja tu número y dinos cuál póliza se renueva primero. Empezamos por ahí."},
    questions:[
      {question:"¿Tengo que comprar las dos con ustedes?",answer:"No. Pregunta por una, por las dos o solo haz una pregunta."},
      {question:"¿Puedo juntarlas a mitad de una póliza?",answer:"Muchas veces sí, pero revisa si hay cargos por cancelar y que no quede un hueco entre pólizas."},
      {question:"Yo rento. ¿Me sirve?",answer:"La misma cuenta funciona con un seguro de inquilino. Dinos que rentas cuando te llamemos, para decirte si podemos ayudarte con eso."}
    ]
  }
},
{
  id:"glossary",product:"both",updated,sources:[cdiAuto,cdiHome],
  en:{
    slug:"insurance-terms",
    title:"Insurance terms in plain words, English and Spanish",
    description:"Common auto and home insurance words explained simply, with the Spanish term next to each one.",
    eyebrow:"Glossary",
    heading:"Insurance words, in plain words.",
    lead:"The terms people ask about most, with the Spanish next to them. Your own policy has the exact definitions, and those are the ones that count.",
    sections:[
      {heading:"On every policy",table:{head:["Term","In Spanish","What it means"],rows:[
        ["Premium","Prima","The price of the policy for its term"],
        ["Deductible","Deducible","The part of a covered loss you pay first"],
        ["Limit","Límite","The most the policy will pay"],
        ["Declarations page","Página de declaraciones","The summary at the front of your policy"],
        ["Exclusion","Exclusión","Something the policy does not cover"],
        ["Endorsement","Endoso","A change or addition to the policy"],
        ["Binder","Cobertura provisional","Temporary written proof of coverage"],
        ["Lapse","Interrupción de cobertura","A time without coverage"]
      ]}},
      {heading:"Auto",table:{head:["Term","In Spanish","What it means"],rows:[
        ["Liability","Responsabilidad civil","Pays others when you are at fault"],
        ["Collision","Colisión","Your car after it hits a vehicle or object"],
        ["Comprehensive","Cobertura amplia","Your car after something other than a collision, like theft"],
        ["Uninsured motorist","Conductor sin seguro","When the at-fault driver has no insurance"],
        ["Medical payments","Pagos médicos","Medical bills for you and your passengers, up to a limit"]
      ]}},
      {heading:"Home",table:{head:["Term","In Spanish","What it means"],rows:[
        ["Dwelling","Vivienda","The house itself"],
        ["Replacement cost","Costo de reemplazo","The cost to repair or replace with something similar and new"],
        ["Actual cash value","Valor actual en efectivo","The value after age and wear"],
        ["Loss of use","Pérdida de uso","Extra living costs while you can't live at home"],
        ["Nonrenewal","No renovación","The insurer will not continue the policy after it ends"],
        ["Escrow","Cuenta de depósito (escrow)","An account your mortgage company may use to pay insurance and taxes"],
        ["Difference in conditions (DIC)","Diferencia de condiciones","A policy that adds coverage a basic fire policy leaves out"]
      ]}}
    ],
    checklist:{title:"Words to find on my own policy",items:[
      "Premium and how many months it covers: ______",
      "Deductibles: ______",
      "Liability limits: ______",
      "Exclusions I should ask about: ______",
      "Endorsements: ______",
      "Renewal date: ______"
    ]},
    form:{heading:"Found a word we didn't explain?",text:"Leave a number and ask us. There is nothing to buy."},
    questions:[
      {question:"Which definition counts if I have a claim?",answer:"The one in your policy. This page is general information."},
      {question:"Why do two companies use different words?",answer:"Insurers write their own policies. Ask each one to show you where the coverage appears on the page."}
    ]
  },
  es:{
    slug:"palabras-del-seguro",
    title:"Palabras del seguro en español e inglés, explicadas fácil",
    description:"Las palabras más comunes del seguro de auto y casa explicadas de forma sencilla, con el término en inglés al lado.",
    eyebrow:"Glosario",
    heading:"Las palabras del seguro, en palabras claras.",
    lead:"Los términos por los que más preguntan, con el inglés al lado, porque así aparecen en tu póliza. Las definiciones exactas están en tu póliza, y esas son las que cuentan.",
    sections:[
      {heading:"En todas las pólizas",table:{head:["Palabra","En inglés","Qué quiere decir"],rows:[
        ["Prima","Premium","El precio de la póliza por el tiempo que dura"],
        ["Deducible","Deductible","La parte de un daño cubierto que pagas primero"],
        ["Límite","Limit","Lo máximo que paga la póliza"],
        ["Página de declaraciones","Declarations page","El resumen al principio de tu póliza"],
        ["Exclusión","Exclusion","Algo que la póliza no cubre"],
        ["Endoso","Endorsement","Un cambio o algo que se agrega a la póliza"],
        ["Cobertura provisional","Binder","Prueba temporal de cobertura por escrito"],
        ["Interrupción de cobertura","Lapse","Un tiempo sin cobertura"]
      ]}},
      {heading:"Auto",table:{head:["Palabra","En inglés","Qué quiere decir"],rows:[
        ["Responsabilidad civil","Liability","Paga a otros cuando tú tienes la culpa"],
        ["Colisión","Collision","Tu auto después de chocar con otro vehículo u objeto"],
        ["Cobertura amplia","Comprehensive","Tu auto después de algo que no es un choque, como robo"],
        ["Conductor sin seguro","Uninsured motorist","Cuando el culpable no tiene seguro"],
        ["Pagos médicos","Medical payments","Gastos médicos tuyos y de tus pasajeros, hasta un límite"]
      ]}},
      {heading:"Casa",table:{head:["Palabra","En inglés","Qué quiere decir"],rows:[
        ["Vivienda","Dwelling","La casa en sí"],
        ["Costo de reemplazo","Replacement cost","Lo que cuesta reparar o reemplazar con algo nuevo parecido"],
        ["Valor actual en efectivo","Actual cash value","El valor después de contar la edad y el desgaste"],
        ["Pérdida de uso","Loss of use","Gastos extra mientras no puedes vivir en casa"],
        ["No renovación","Nonrenewal","La aseguradora no continúa la póliza cuando termina"],
        ["Cuenta de depósito","Escrow","Cuenta que puede usar tu hipotecaria para pagar seguro e impuestos"],
        ["Diferencia de condiciones","Difference in conditions (DIC)","Póliza que agrega lo que deja fuera una póliza básica contra incendio"]
      ]}}
    ],
    checklist:{title:"Palabras que debo buscar en mi póliza",items:[
      "Prima y cuántos meses cubre: ______",
      "Deducibles: ______",
      "Límites de responsabilidad civil: ______",
      "Exclusiones por las que debo preguntar: ______",
      "Endosos: ______",
      "Fecha de renovación: ______"
    ]},
    form:{heading:"¿Hay una palabra que no explicamos?",text:"Deja tu número y pregúntanos. No tienes que comprar nada."},
    questions:[
      {question:"¿Cuál definición cuenta si tengo un reclamo?",answer:"La de tu póliza. Esta página es información general."},
      {question:"¿Por qué dos compañías usan palabras distintas?",answer:"Cada aseguradora escribe sus pólizas. Pide a cada una que te enseñe dónde aparece la cobertura."}
    ]
  }
}
];
