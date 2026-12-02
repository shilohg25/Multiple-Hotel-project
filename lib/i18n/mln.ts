import type { MessageCatalog } from './types';

/** Machine draft. A Malaynon speaker should review this before staff rely on it. */
export const mln: MessageCatalog = {
  needsReview: true,
  labels: {
    'nav.today': 'Makaron',
    'nav.sales': 'Adlaw-adlaw nga cash sheet',
    'nav.help': 'Paano-on',
    'nav.helpButton': 'Bulig',
    'today.title': 'Makaron',
    'today.emptyHint': 'Normal nga uwa it listahan. Kung uwa gaabot, tan-awa kon sin-o ro yara sa sueod ag ro magahalin.',
    'today.arrivals': 'Mga abot',
    'today.inHouse': 'Yara sa sueod',
    'today.departures': 'Mga halin',
    'today.checkIn': 'I-check in ro bisita',
    'today.walkIn': 'Walk-in',
    'today.charge': 'Dugangan ro bayad',
    'today.payment': 'Isulat ro bayad',
    'today.whichStay': 'Diin ro stay nga butangan it charge o bayad?',
    'today.chooseStay': 'Pili-a anay ro kuwarto o bisita',
    'today.stayArrival': 'Abot',
    'today.stayInHouse': 'Yara sa sueod',
    'today.stayDeparture': 'Halin',
    'today.stayOverdue': 'Nalapas eon',
    'today.noStayToCharge': 'Uwa stay nga pwede butangan it charge o bayad makaron.',
    'today.stayCount': '{n} stay',
    'today.stayCountOne': '1 stay',
    'payment.recordTitle': 'Isulat ro bayad',
    'today.room': 'Kuwarto',
    'today.expense': 'Dugangan ro gasto',
    'today.close': 'Adlaw-adlaw nga cash sheet',
    'today.rooms': 'Mga kwarto',
    'today.noArrivals': 'Uwa gaabot.',
    'today.noInHouse': 'Uwa bisita sa sueod.',
    'today.noDepartures': 'Uwa magahalin.',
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
    'help.title': 'Paano-on',
    'help.intro': 'Malip-ot nga mga tikang para sa bag-ong shift. Ro app ro magkuwenta. Kamo ro mag-isip it kwarta ag magpangutana sa manager kung kinahanglan it approval.',
    'help.questions': 'Mga pamangkot',
    'help.allGuides': 'Buksan tanan nga giya',
    'empty.noHotel': 'Uwa hotel nga available sa imong account. Magpangutana sa manager.',
    'payment.leadCash': 'Kinahanglan ro nota. Opsiyonal ro litrato para sa cash. Tentative ro booking hasta kumpirmahon it manager ro bayad.',
    'payment.leadOther': 'Kinahanglan ro nota ag pruweba it bayad. Tentative ro booking hasta kumpirmahon ro bayad.',
    'payment.notes': 'Impormasyon / nota it bayad',
    'payment.proof': 'Pruweba it bayad',
    'payment.optional': 'opsiyonal',
    'payment.noPhoto': 'Wara it litrato',
    'payment.noPhotoCash': 'Wara it litrato (cash)',
    'payment.proofUploaded': 'may na-upload nga pruweba',
    'payment.submit': 'Ipadala ro pruweba',
    'payment.submitCash': 'Ipadala ro bayad',
    'payment.listLead': 'Kinahanglan ro nota sa cash nga bayad. Kinahanglan man ro litrato sa ibang paagi. Ro kumpirmado nga down payment nagaasegurar it booking.',
    'folio.zeroCharge': 'Magbutang it kantidad it bayad nga mas damo sa ₱0.00.',
    'reserve.previewPending': 'Pilia anay ro check-in ag check-out para makita ro total it stay.',
    'empty.noHotelOwner': 'Uwa hotel nga available sa imong account. Magdugang it hotel o i-on liwat ro isa.',
    'lang.review': 'Draft nga hubad ini ag kinahanglan pa marebyu.'
  },
  guides: {
    today: {
      title: 'Paano gamiton ro Makaron',
      summary: 'Una nga screen. Makita kon sin-o ro gaabot, yara, ag magahalin.',
      steps: [
        'Tan-awa ro property ag ro petsa. Para sa Sotera Café o Tago Resto, pili-a ro outlet.',
        'Amber nga kwarto ro gaabot. Buksan ag pinduta ro I-check in ang bisita.',
        'Gamita ro Walk-in para sa bag-ong bisita nga uwa booking.',
        'Berde ro yara eon sa sueod.',
        'Asul ro magahalin makaron. Buksan ag pinduta ro Check-out.'
      ]
    },
    close: {
      title: 'Paano pun-on ro adlaw-adlaw nga cash sheet',
      summary: 'Nakalkula eon ro mga total. Isipa ro kwarta ag isulat kon sin-o ro responsable.',
      steps: [
        'Basaha ro baligya, gasto, ag cash on hand. Uwa eon pag-type liwat.',
        'Isipa nga isaea ro revolving fund (RVF). Dapat magbalik sa float, masami ₱10,000.',
        'Sa pihak nga kahon, isipa ro cash nga i-deposit sa bangko.',
        'Kung Short o Excess, isulat kon basihon. Manager ro mag-lock.'
      ]
    }
  },
  faqs: [
    { question: 'Paano kung uwa gaabot?', answer: 'Normal ra. Uwa sa arrivals. Tan-awa ro yara sa sueod ag ro magahalin.' },
    { question: 'Sin-o ro nag-lock it adlaw?', answer: 'Front desk ro nagalista. Manager ro nag-lock. Kinahanglan it rason para mabuksan liwat.' },
    { question: 'Ano ro RVF (revolving fund)?', answer: 'Float nga nabilin sa drawer, masami ₱10,000. Ibulag sa i-deposit.' },
    { question: 'Ano ro OTA?', answer: 'Ro OTA hay online travel agency, pareho it Booking.com, Trip.com, o Expedia. May ibang presyo ro mga stay nga to, ag masami ro agency ro magakuha it bayad.' },
    { question: 'Ano ro MDR?', answer: 'Ro MDR hay card fee it bangko (merchant discount rate). Ginagamit it app para tantyahon kung ano ro i-credit it bangko pagkatapos it card payment. Indi ninyo ini i-type mismo.' }
  ]
};
