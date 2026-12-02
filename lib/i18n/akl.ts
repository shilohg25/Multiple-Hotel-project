import type { MessageCatalog } from './types';

/** Machine draft. An Aklanon speaker should review this before staff rely on it. */
export const akl: MessageCatalog = {
  needsReview: true,
  labels: {
    'nav.today': 'Makaron',
    'nav.sales': 'Adlaw-adlaw nga cash sheet',
    'nav.help': 'Paano',
    'nav.helpButton': 'Bulig',
    'today.title': 'Makaron',
    'today.emptyHint': 'Normal nga ueang sa listahan. Kon ueang gaabot, tan-awa kon sin-o ro ara sa sueod ag kon sin-o ro magahalin.',
    'today.arrivals': 'Mga abot',
    'today.inHouse': 'Ara sa sueod',
    'today.departures': 'Mga halin',
    'today.checkIn': 'I-check in ro bisita',
    'today.walkIn': 'Walk-in',
    'today.charge': 'Dugangi ro bayad',
    'today.payment': 'Irekord ro bayad',
    'today.whichStay': 'Diin nga stay ang butangan it charge o bayad?',
    'today.chooseStay': 'Pili-a anay ro kuwarto o bisita',
    'today.stayArrival': 'Abot',
    'today.stayInHouse': 'Ara sa sueod',
    'today.stayDeparture': 'Halin',
    'today.stayOverdue': 'Nalapas eon',
    'today.noStayToCharge': 'Ueang stay nga pwede butangan it charge o bayad makaron.',
    'today.stayCount': '{n} ka stay',
    'today.stayCountOne': '1 stay',
    'payment.recordTitle': 'Irekord ro bayad',
    'today.room': 'Kuwarto',
    'today.expense': 'Dugangi ro gasto',
    'today.close': 'Adlaw-adlaw nga cash sheet',
    'today.rooms': 'Mga kuwarto',
    'today.noArrivals': 'Ueang gaabot.',
    'today.noInHouse': 'Ueang bisita sa sueod.',
    'today.noDepartures': 'Ueang magahalin.',
    'close.title': 'Adlaw-adlaw nga cash sheet',
    'close.lead': 'Front desk ro magalista. Manager ro mag-lock.',
    'close.back': 'Balik sa Makaron',
    'close.print': 'I-print',
    'close.sheetSaved': 'Na-save. {status} ro adlaw.',
    'close.sheetSavedPlain': 'Na-save.',
    'close.notCountedYet': 'Wara pa nabilang',
    'close.variance': 'Kalainan',
    'close.statusShort': 'Short',
    'close.statusExcess': 'Sobra',
    'close.statusBalanced': 'Balanse',
    'help.title': 'Paano',
    'help.intro': 'Malip-ot nga mga tikang para sa bag-ong shift. Ro app ro magakuwenta. Kamo ro mag-isip it kuwarta ag magpangayo sa manager kon kinahanglan it approval.',
    'help.questions': 'Mga pamangkot',
    'help.allGuides': 'Buksi tanan nga giya',
    'empty.noHotel': 'Ueang hotel nga available sa imong account. Magpangayo sa manager.',
    'payment.leadCash': 'Kinahanglan ro nota. Opsiyonal ro litrato para sa cash. Tentative ro booking hasta kumpirmahon it manager ro bayad.',
    'payment.leadOther': 'Kinahanglan ro nota ag pruweba it bayad. Tentative ro booking hasta kumpirmahon ro bayad.',
    'payment.notes': 'Impormasyon / nota it bayad',
    'payment.proof': 'Pruweba it bayad',
    'payment.optional': 'opsiyonal',
    'payment.noPhoto': 'Uwa it litrato',
    'payment.noPhotoCash': 'Uwa it litrato (cash)',
    'payment.proofUploaded': 'may na-upload nga pruweba',
    'payment.submit': 'Ipadala ro pruweba',
    'payment.submitCash': 'Ipadala ro bayad',
    'payment.listLead': 'Kinahanglan ro nota sa cash nga bayad. Kinahanglan man ro litrato sa ibang paagi. Ro kumpirmado nga down payment naga-asegurar it booking.',
    'folio.zeroCharge': 'Magbutang it kantidad it bayad nga mas damo sa ₱0.00.',
    'reserve.previewPending': 'Pilia anay ro check-in ag check-out para makita ro total it stay.',
    'empty.noHotelOwner': 'Ueang hotel nga available sa imong account. Magdugang it hotel o i-on liwat ro isa.',
    'lang.review': 'Draft nga hubad ini ag kinahanglan pa nga marebyu.'
  },
  guides: {
    today: {
      title: 'Paano gamiton ro Makaron',
      summary: 'Una nga screen it shift. Makita kon sin-o ro gaabot, ara, ag magahalin.',
      steps: [
        'Tan-awa ro property ag ro petsa. Para sa Sotera Café o Tago Resto, pili-a ro outlet.',
        'Amber nga kuwarto ro gaabot. Buksi ag pinduta ro I-check in ang bisita.',
        'Gamita ro Walk-in para sa bag-ong bisita nga ueang booking.',
        'Berde ro ara eon sa sueod.',
        'Asul ro magahalin makaron. Buksi ag pinduta ro Check-out.'
      ]
    },
    close: {
      title: 'Paano pun-on ro adlaw-adlaw nga cash sheet',
      summary: 'Nakalkula eon ro mga total. Isipa ro kuwarta ag isulat kon sin-o ro responsable.',
      steps: [
        'Basaha ro baligya, gasto, ag cash on hand. Indi eon pag-type liwat.',
        'Isipa nga lang ro revolving fund (RVF). Dapat magbalik sa float, masami ₱10,000.',
        'Sa pihak nga kahon, isipa ro cash nga i-deposit sa bangko.',
        'Kon Short o Excess, isulat kon ham-an. Manager ro mag-lock.'
      ]
    }
  },
  faqs: [
    { question: 'Paano kon ueang gaabot?', answer: 'Normal ra. Ueang sa arrivals. Tan-awa ro ara sa sueod ag ro magahalin.' },
    { question: 'Sin-o ro nag-lock it adlaw?', answer: 'Front desk ro nagalista. Manager ro nag-lock. Kinahanglan it rason para mabukas liwat.' },
    { question: 'Ano ro RVF (revolving fund)?', answer: 'Float nga nabilin sa drawer, masami ₱10,000. Ibulag sa i-deposit.' },
    { question: 'Ano ro OTA?', answer: 'Ro OTA hay online travel agency, pareho it Booking.com, Trip.com, o Expedia. May ibang presyo ro mga stay nga to, ag masami ro agency ro magakuha it bayad.' },
    { question: 'Ano ro MDR?', answer: 'Ro MDR hay card fee it bangko (merchant discount rate). Ginagamit o app para tantyahon kung ano ro i-credit it bangko pagkatapos it card payment. Indi ninyo ini i-type mismo.' }
  ]
};
