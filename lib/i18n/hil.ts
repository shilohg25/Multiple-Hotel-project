import type { MessageCatalog } from './types';

/** Machine draft. A Hiligaynon speaker should review this before staff rely on it. */
export const hil: MessageCatalog = {
  needsReview: true,
  labels: {
    'nav.today': 'Subong',
    'nav.sales': 'Adlaw-adlaw nga cash sheet',
    'nav.help': 'Paano',
    'nav.helpButton': 'Bulig',
    'today.title': 'Subong',
    'today.emptyHint': 'Normal lang nga wala sang lista. Kon wala sang gaabot, tan-awa ang ara sa sulod kag ang maga-halin.',
    'today.arrivals': 'Mga abot',
    'today.inHouse': 'Ara sa sulod',
    'today.departures': 'Mga halin',
    'today.checkIn': 'I-check in ang bisita',
    'today.walkIn': 'Walk-in',
    'today.charge': 'Dugangi ang bayad',
    'today.payment': 'Irekord ang bayad',
    'today.whichStay': 'Diin nga stay ang butangan sang charge ukon bayad?',
    'today.chooseStay': 'Pilia anay ang kuwarto ukon ang bisita',
    'today.stayArrival': 'Abot',
    'today.stayInHouse': 'Ara sa sulod',
    'today.stayDeparture': 'Halin',
    'today.stayOverdue': 'Nalapas na',
    'today.noStayToCharge': 'Wala sang stay nga pwede butangan sang charge ukon bayad subong.',
    'today.stayCount': '{n} ka stay',
    'today.stayCountOne': '1 stay',
    'payment.recordTitle': 'Irekord ang bayad',
    'today.room': 'Kuwarto',
    'today.expense': 'Dugangi ang gasto',
    'today.close': 'Adlaw-adlaw nga cash sheet',
    'today.rooms': 'Mga kuwarto',
    'today.noArrivals': 'Wala sang gaabot.',
    'today.noInHouse': 'Wala sang bisita sa sulod.',
    'today.noDepartures': 'Wala sang maga-halin.',
    'close.title': 'Adlaw-adlaw nga cash sheet',
    'close.lead': 'Ang front desk ang magalistahan. Ang manager ang mag-lock.',
    'close.back': 'Balik sa Subong',
    'close.print': 'I-print',
    'close.sheetSaved': 'Na-save. {status} ang adlaw.',
    'close.sheetSavedPlain': 'Na-save.',
    'close.notCountedYet': 'Wala pa nabilang',
    'close.variance': 'Kalainan',
    'close.statusShort': 'Short',
    'close.statusExcess': 'Sobra',
    'close.statusBalanced': 'Balanse',
    'help.title': 'Paano',
    'help.intro': 'Malip-ot nga mga tikang para sa bag-o nga shift. Ang app ang mag-kalkula. Kamo ang mag-isip sang kuwarta kag magpangayo sa manager kon kinahanglan sang approval.',
    'help.questions': 'Mga pamangkot',
    'help.allGuides': 'Buksan ang tanan nga giya',
    'empty.noHotel': 'Wala sang hotel nga available sa imo account. Magpangayo sa manager.',
    'payment.leadCash': 'Kinahanglan ang nota. Opsiyonal ang litrato para sa cash. Tentative ang booking hasta kumpirmahon sang manager ang bayad.',
    'payment.leadOther': 'Kinahanglan ang nota kag pruweba sang bayad. Tentative ang booking hasta kumpirmahon ang bayad.',
    'payment.notes': 'Impormasyon / nota sang bayad',
    'payment.proof': 'Pruweba sang bayad',
    'payment.optional': 'opsiyonal',
    'payment.noPhoto': 'Wala sing litrato',
    'payment.noPhotoCash': 'Wala sing litrato (cash)',
    'payment.proofUploaded': 'may na-upload nga pruweba',
    'payment.submit': 'Ipadala ang pruweba',
    'payment.submitCash': 'Ipadala ang bayad',
    'payment.listLead': 'Kinahanglan ang nota sa cash nga bayad. Kinahanglan man ang litrato sa iban nga paagi. Ang kumpirmado nga down payment nagasegurado sang booking.',
    'folio.zeroCharge': 'Magbutang sang halaga sang bayad nga mas damo sa ₱0.00.',
    'reserve.previewPending': 'Pili-a anay ang check-in kag check-out para makita ang total sang stay.',
    'empty.noHotelOwner': 'Wala sang hotel nga available sa imo account. Magdugang sang hotel ukon i-on liwat ang isa.',
    'lang.review': 'Draft ini nga hubad kag kinahanglan pa sang review.'
  },
  guides: {
    today: {
      title: 'Paano gamiton ang Subong',
      summary: 'Amo ini ang una nga screen. Makita kon sin-o ang gaabot, ara, kag maga-halin.',
      steps: [
        'Tan-awa ang property kag ang petsa. Para sa Sotera Café ukon Tago Resto, pili-a ang outlet.',
        'Ang amber nga kuwarto gaabot. Buksan kag pinduta ang I-check in ang bisita.',
        'Gamita ang Walk-in para sa bag-o nga bisita nga wala sang booking.',
        'Ang berde ara na sa sulod.',
        'Ang asul maga-halin subong. Buksan kag pinduta ang Check-out.'
      ]
    },
    close: {
      title: 'Paano pun-on ang adlaw-adlaw nga cash sheet',
      summary: 'Nakalkula na ang mga total. Isipa ang kuwarta kag isulat kon sin-o ang responsable.',
      steps: [
        'Basaha ang baligya, gasto, kag cash on hand. Indi na pag-type liwat.',
        'Isipa nga lang ang revolving fund (RVF). Dapat magbalik ini sa float, masami ₱10,000.',
        'Sa pihak nga kahon, isipa ang cash nga i-deposit sa bangko.',
        'Kon Short ukon Excess, isulat kon ngaa. Ang manager ang mag-lock.'
      ]
    }
  },
  faqs: [
    { question: 'Paano kon wala sang gaabot?', answer: 'Normal ina. Wala sang sulod ang arrivals. Tan-awa ang ara sa sulod kag ang maga-halin.' },
    { question: 'Sin-o ang nag-lock sang adlaw?', answer: 'Ang front desk ang nagalistahan. Ang manager ang nag-lock. Kinahanglan sang rason para buksan liwat.' },
    { question: 'Ano ang RVF (revolving fund)?', answer: 'Amo ini ang float nga nabilin sa drawer, masami ₱10,000. Ibulag ini sa i-deposit.' },
    { question: 'Ano ang OTA?', answer: 'Ang OTA amo ang online travel agency, pareho sang Booking.com, Trip.com, ukon Expedia. May iba nga presyo ang mga stay nga to, kag masami ang agency ang magkuha sang bayad.' },
    { question: 'Ano ang MDR?', answer: 'Ang MDR amo ang card fee sang banko (merchant discount rate). Ginagamit ini sang app para tantyahon kung ano ang i-credit sang banko pagkatapos sang card payment. Indi ninyo ini i-type mismo.' }
  ]
};
