import type { MessageCatalog } from './types';

/** Machine draft. A Tagalog speaker should review this before staff rely on it. */
export const tl: MessageCatalog = {
  needsReview: true,
  labels: {
    'nav.today': 'Ngayon',
    'nav.sales': 'Arawang cash sheet',
    'nav.help': 'Paano',
    'nav.helpButton': 'Tulong',
    'today.title': 'Ngayon',
    'today.emptyHint': 'Normal lang ang walang laman. Kung walang darating, tingnan kung sino ang nasa loob at kung sino ang aalis.',
    'today.arrivals': 'Darating',
    'today.inHouse': 'Nasa loob',
    'today.departures': 'Aalis',
    'today.checkIn': 'I-check in ang bisita',
    'today.walkIn': 'Walk-in',
    'today.charge': 'Magdagdag ng singil',
    'today.payment': 'Irekord ang bayad',
    'today.whichStay': 'Aling stay ang sisingilin o babayaran?',
    'today.chooseStay': 'Pumili muna ng kuwarto o bisita',
    'today.stayArrival': 'Darating',
    'today.stayInHouse': 'Nasa loob',
    'today.stayDeparture': 'Aalis',
    'today.stayOverdue': 'Lampas na',
    'today.noStayToCharge': 'Walang stay na pwedeng dagdagan ng singil o bayad ngayon.',
    'today.stayCount': '{n} stay',
    'today.stayCountOne': '1 stay',
    'payment.recordTitle': 'Irekord ang bayad',
    'today.room': 'Kuwarto',
    'today.expense': 'Magdagdag ng gastos',
    'today.close': 'Arawang cash sheet',
    'today.rooms': 'Mga kuwarto',
    'today.noArrivals': 'Walang darating.',
    'today.noInHouse': 'Walang bisita sa loob.',
    'today.noDepartures': 'Walang aalis.',
    'close.title': 'Arawang cash sheet',
    'close.lead': 'Ang front desk ang magpupuno. Ang manager ang magla-lock.',
    'close.back': 'Bumalik sa Ngayon',
    'close.print': 'I-print',
    'close.sheetSaved': 'Na-save. {status} ang araw.',
    'close.sheetSavedPlain': 'Na-save.',
    'close.notCountedYet': 'Hindi pa nabilang',
    'close.variance': 'Kaibahan',
    'close.statusShort': 'Short',
    'close.statusExcess': 'Sobra',
    'close.statusBalanced': 'Balanse',
    'help.title': 'Paano',
    'help.intro': 'Maikling hakbang para sa bagong shift. Kinakalkula ng app ang mga total. Bilangin ninyo ang pera, isulat ang pangalan, at magtanong sa manager kapag kailangan ng approval.',
    'help.questions': 'Mga tanong',
    'help.allGuides': 'Buksan ang lahat ng gabay',
    'empty.noHotel': 'Walang hotel na available sa account mo. Magtanong sa manager.',
    'payment.leadCash': 'Kailangan ang tala. Opsiyonal ang larawan para sa cash. Tentative ang booking hanggang kumpirmahin ng manager ang bayad.',
    'payment.leadOther': 'Kailangan ang tala at patunay ng bayad. Tentative ang booking hanggang kumpirmahin ang bayad.',
    'payment.notes': 'Impormasyon / tala ng bayad',
    'payment.proof': 'Patunay ng bayad',
    'payment.optional': 'opsiyonal',
    'payment.noPhoto': 'Walang larawan',
    'payment.noPhotoCash': 'Walang larawan (cash)',
    'payment.proofUploaded': 'may na-upload na patunay',
    'payment.submit': 'Ipadala ang patunay',
    'payment.submitCash': 'Ipadala ang bayad',
    'payment.listLead': 'Kailangan ng tala ang bayad na cash. Kailangan din ng larawan ang ibang paraan. Ang kumpirmadong down payment ang tumitiyak sa booking.',
    'folio.zeroCharge': 'Maglagay ng halaga ng singil na higit sa ₱0.00.',
    'reserve.previewPending': 'Pumili muna ng check-in at check-out para makita ang total ng stay.',
    'empty.noHotelOwner': 'Walang hotel na available sa account mo. Magdagdag ng hotel o i-on muli ang isa.',
    'lang.review': 'Draft ang saling ito at kailangan pang suriin.'
  },
  guides: {
    today: {
      title: 'Paano gamitin ang Ngayon',
      summary: 'Ito ang unang screen ng shift. Makikita kung sino ang darating, narito, at aalis.',
      steps: [
        'Tingnan ang property at ang petsa sa itaas. Para sa Sotera Café o Tago Resto, piliin ang outlet.',
        'Ang amber na kuwarto ay darating. Buksan ito at pindutin ang I-check in ang bisita.',
        'Gamitin ang Walk-in para sa bagong bisita na walang booking.',
        'Ang berde ay bisitang nasa loob na.',
        'Ang asul ay aalis ngayon. Buksan at pindutin ang Check-out.'
      ]
    },
    close: {
      title: 'Paano punan ang arawang cash sheet',
      summary: 'Kinakalkula na ang mga total. Bilangin ninyo ang pera at isulat kung sino ang responsable.',
      steps: [
        'Basahin ang benta, gastos, at cash on hand. Huwag nang i-type ulit.',
        'Bilangin nang mag-isa ang revolving fund (RVF). Dapat bumalik ito sa float, karaniwang ₱10,000.',
        'Sa kabilang kahon, bilangin ang cash na ide-deposit sa bangko.',
        'Kung Short o Excess, isulat kung bakit. Ang manager ang magla-lock.'
      ]
    }
  },
  faqs: [
    { question: 'Paano kung walang darating?', answer: 'Normal iyon. Walang laman ang arrivals. Tingnan ang nasa loob at ang aalis.' },
    { question: 'Sino ang nagla-lock ng araw?', answer: 'Ang front desk ang nagpupuno. Ang manager ang nagla-lock. Kailangan ng dahilan para buksan ulit.' },
    { question: 'Ano ang RVF (revolving fund)?', answer: 'Ito ang float na nananatili sa drawer, karaniwang ₱10,000. Ibukod ito sa ide-deposit.' },
    { question: 'Ano ang OTA?', answer: 'Ang OTA ay online travel agency, tulad ng Booking.com, Trip.com, o Expedia. May hiwalay na presyo ang mga stay na iyon, at kadalasan ang agency ang kumukuha ng bayad.' },
    { question: 'Ano ang MDR?', answer: 'Ang MDR ay ang card fee ng bangko (merchant discount rate). Ginagamit ito ng app para tantiyahin ang matatanggap mula sa bangko pagkatapos ng card payment. Hindi ninyo ito tina-type mismo.' }
  ]
};
