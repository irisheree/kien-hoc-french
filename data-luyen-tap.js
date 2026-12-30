/* Dữ liệu bổ sung cho khu Luyện tập DELF A1:
 - VERBS_A1: 10 động từ cốt lõi cần thuộc ở A1
 - WRITE_A1: 6 đề viết 40–50 từ chuẩn DELF A1 (có gợi ý, bài mẫu, dịch)
 - ASK_CARDS: 24 thẻ từ khoá chuẩn DELF A1 phần 2 (Échange d'informations) */

const VERBS_A1 = [
  {
    v: 'être',
    vi: 'là, ở (trạng thái, nghề, quốc tịch)',
    c: ['je suis', 'tu es', 'il / elle est', 'nous sommes', 'vous êtes', 'ils / elles sont'],
    tenses: {
      pc: ["j'ai été", 'tu as été', 'il / elle a été', 'nous avons été', 'vous avez été', 'ils / elles ont été'],
      imp: ["j'étais", 'tu étais', 'il / elle était', 'nous étions', 'vous étiez', 'ils / elles étaient'],
      fut: ['je serai', 'tu seras', 'il / elle sera', 'nous serons', 'vous serez', 'ils / elles seront'],
      subj: ['que je sois', 'que tu sois', "qu'il / elle soit", 'que nous soyons', 'que vous soyez', "qu'ils / elles soient"],
    },
    ex: ['Je suis vietnamien.', 'Nous sommes à Paris.'],
  },
  {
    v: 'avoir',
    vi: 'có (tuổi, sở hữu, đau ở đâu)',
    c: ["j'ai", 'tu as', 'il / elle a', 'nous avons', 'vous avez', 'ils / elles ont'],
    tenses: {
      pc: ["j'ai eu", 'tu as eu', 'il / elle a eu', 'nous avons eu', 'vous avez eu', 'ils / elles ont eu'],
      imp: ["j'avais", 'tu avais', 'il / elle avait', 'nous avions', 'vous aviez', 'ils / elles avaient'],
      fut: ["j'aurai", 'tu auras', 'il / elle aura', 'nous aurons', 'vous aurez', 'ils / elles auront'],
      subj: ["que j'aie", 'que tu aies', "qu'il / elle ait", 'que nous ayons', 'que vous ayez', "qu'ils / elles aient"],
    },
    ex: ["J'ai vingt-cinq ans.", "J'ai mal à la tête."],
  },
  {
    v: 'aller',
    vi: 'đi (địa điểm, hỏi thăm, tương lai gần)',
    c: ['je vais', 'tu vas', 'il / elle va', 'nous allons', 'vous allez', 'ils / elles vont'],
    tenses: {
      pc: ['je suis allé(e)', 'tu es allé(e)', 'il est allé / elle est allée', 'nous sommes allé(e)s', 'vous êtes allé(e)(s)', 'ils sont allés / elles sont allées'],
      imp: ["j'allais", 'tu allais', 'il / elle allait', 'nous allions', 'vous alliez', 'ils / elles allaient'],
      fut: ["j'irai", 'tu iras', 'il / elle ira', 'nous irons', 'vous irez', 'ils / elles iront'],
      subj: ["que j'aille", 'que tu ailles', "qu'il / elle aille", 'que nous allions', 'que vous alliez', "qu'ils / elles aillent"],
    },
    ex: ['Je vais au travail.', 'Demain, je vais visiter un musée.'],
  },
  {
    v: 'faire',
    vi: 'làm (hoạt động, thể thao, thời tiết)',
    c: ['je fais', 'tu fais', 'il / elle fait', 'nous faisons', 'vous faites', 'ils / elles font'],
    tenses: {
      pc: ["j'ai fait", 'tu as fait', 'il / elle a fait', 'nous avons fait', 'vous avez fait', 'ils / elles ont fait'],
      imp: ['je faisais', 'tu faisais', 'il / elle faisait', 'nous faisions', 'vous faisiez', 'ils / elles faisaient'],
      fut: ['je ferai', 'tu feras', 'il / elle fera', 'nous ferons', 'vous ferez', 'ils / elles feront'],
      subj: ['que je fasse', 'que tu fasses', "qu'il / elle fasse", 'que nous fassions', 'que vous fassiez', "qu'ils / elles fassent"],
    },
    ex: ['Il fait beau.', 'Je fais du sport le dimanche.'],
  },
  {
    v: 'vouloir',
    vi: 'muốn (lịch sự: je voudrais)',
    c: ['je veux', 'tu veux', 'il / elle veut', 'nous voulons', 'vous voulez', 'ils / elles veulent'],
    tenses: {
      pc: ["j'ai voulu", 'tu as voulu', 'il / elle a voulu', 'nous avons voulu', 'vous avez voulu', 'ils / elles ont voulu'],
      imp: ['je voulais', 'tu voulais', 'il / elle voulait', 'nous voulions', 'vous vouliez', 'ils / elles voulaient'],
      fut: ['je voudrai', 'tu voudras', 'il / elle voudra', 'nous voudrons', 'vous voudrez', 'ils / elles voudront'],
      subj: ['que je veuille', 'que tu veuilles', "qu'il / elle veuille", 'que nous voulions', 'que vous vouliez', "qu'ils / elles veuillent"],
    },
    ex: ["Je voudrais un café, s'il vous plaît.", 'Tu veux venir ?'],
  },
  {
    v: 'pouvoir',
    vi: 'có thể (xin phép, hỏi khả năng)',
    c: ['je peux', 'tu peux', 'il / elle peut', 'nous pouvons', 'vous pouvez', 'ils / elles peuvent'],
    tenses: {
      pc: ["j'ai pu", 'tu as pu', 'il / elle a pu', 'nous avons pu', 'vous avez pu', 'ils / elles ont pu'],
      imp: ['je pouvais', 'tu pouvais', 'il / elle pouvait', 'nous pouvions', 'vous pouviez', 'ils / elles pouvaient'],
      fut: ['je pourrai', 'tu pourras', 'il / elle pourra', 'nous pourrons', 'vous pourrez', 'ils / elles pourront'],
      subj: ['que je puisse', 'que tu puisses', "qu'il / elle puisse", 'que nous puissions', 'que vous puissiez', "qu'ils / elles puissent"],
    },
    ex: ["Vous pouvez répéter, s'il vous plaît ?", 'Désolé, je ne peux pas.'],
  },
  {
    v: 'devoir',
    vi: 'phải (nghĩa vụ, lý do từ chối)',
    c: ['je dois', 'tu dois', 'il / elle doit', 'nous devons', 'vous devez', 'ils / elles doivent'],
    tenses: {
      pc: ["j'ai dû", 'tu as dû', 'il / elle a dû', 'nous avons dû', 'vous avez dû', 'ils / elles ont dû'],
      imp: ['je devais', 'tu devais', 'il / elle devait', 'nous devions', 'vous deviez', 'ils / elles devaient'],
      fut: ['je devrai', 'tu devras', 'il / elle devra', 'nous devrons', 'vous devrez', 'ils / elles devront'],
      subj: ['que je doive', 'que tu doives', "qu'il / elle doive", 'que nous devions', 'que vous deviez', "qu'ils / elles doivent"],
    },
    ex: ['Je dois travailler samedi.', 'Nous devons partir tôt.'],
  },
  {
    v: 'prendre',
    vi: 'lấy, dùng món, đi phương tiện',
    c: ['je prends', 'tu prends', 'il / elle prend', 'nous prenons', 'vous prenez', 'ils / elles prennent'],
    tenses: {
      pc: ["j'ai pris", 'tu as pris', 'il / elle a pris', 'nous avons pris', 'vous avez pris', 'ils / elles ont pris'],
      imp: ['je prenais', 'tu prenais', 'il / elle prenait', 'nous prenions', 'vous preniez', 'ils / elles prenaient'],
      fut: ['je prendrai', 'tu prendras', 'il / elle prendra', 'nous prendrons', 'vous prendrez', 'ils / elles prendront'],
      subj: ['que je prenne', 'que tu prennes', "qu'il / elle prenne", 'que nous prenions', 'que vous preniez', "qu'ils / elles prennent"],
    },
    ex: ['Je prends le métro.', 'Vous prenez un dessert ?'],
  },
  {
    v: 'venir',
    vi: 'đến, từ đâu tới',
    c: ['je viens', 'tu viens', 'il / elle vient', 'nous venons', 'vous venez', 'ils / elles viennent'],
    tenses: {
      pc: ['je suis venu(e)', 'tu es venu(e)', 'il est venu / elle est venue', 'nous sommes venu(e)s', 'vous êtes venu(e)(s)', 'ils sont venus / elles sont venues'],
      imp: ['je venais', 'tu venais', 'il / elle venait', 'nous venions', 'vous veniez', 'ils / elles venaient'],
      fut: ['je viendrai', 'tu viendras', 'il / elle viendra', 'nous viendrons', 'vous viendrez', 'ils / elles viendront'],
      subj: ['que je vienne', 'que tu viennes', "qu'il / elle vienne", 'que nous venions', 'que vous veniez', "qu'ils / elles viennent"],
    },
    ex: ['Je viens du Vietnam.', 'Tu viens chez moi ?'],
  },
  {
    v: 'partir',
    vi: 'rời đi, khởi hành',
    c: ['je pars', 'tu pars', 'il / elle part', 'nous partons', 'vous partez', 'ils / elles partent'],
    tenses: {
      pc: ['je suis parti(e)', 'tu es parti(e)', 'il est parti / elle est partie', 'nous sommes parti(e)s', 'vous êtes parti(e)(s)', 'ils sont partis / elles sont parties'],
      imp: ['je partais', 'tu partais', 'il / elle partait', 'nous partions', 'vous partiez', 'ils / elles partaient'],
      fut: ['je partirai', 'tu partiras', 'il / elle partira', 'nous partirons', 'vous partirez', 'ils / elles partiront'],
      subj: ['que je parte', 'que tu partes', "qu'il / elle parte", 'que nous partions', 'que vous partiez', "qu'ils / elles partent"],
    },
    ex: ['Le train part à dix heures.', 'Je pars en vacances demain.'],
  },
];

const CONNECTORS_B1_B2 = [
  {
    cat: 'Mở đầu & Trình tự ý',
    items: [
      ['Tout d’abord, …', 'Trước hết, …'],
      ['En premier lieu, …', 'Đầu tiên là, …'],
      ['Ensuite / De plus, …', 'Tiếp theo / Hơn nữa, …'],
      ['Par ailleurs, …', 'Mặt khác / Ngoài ra, …'],
    ],
  },
  {
    cat: 'Nêu quan điểm & Ví dụ',
    items: [
      ['À mon avis / Selon moi, …', 'Theo ý kiến tôi, …'],
      ['Je suis convaincu(e) que …', 'Tôi tin chắc rằng …'],
      ['Par exemple / Notamment …', 'Ví dụ / Đặc biệt là …'],
      ['En effet, …', 'Quả thực là, …'],
    ],
  },
  {
    cat: 'Đối lập & Nhượng bộ (ăn điểm B1–B2)',
    items: [
      ['Cependant / Toutefois, …', 'Tuy nhiên, …'],
      ['En revanche, …', 'Ngược lại, …'],
      ['Bien que + Subjonctif', 'Mặc dù …'],
      ['Malgré + danh từ', 'Bất chấp …'],
    ],
  },
  {
    cat: 'Nguyên nhân · Hệ quả · Kết luận',
    items: [
      ['Grâce à / À cause de …', 'Nhờ vào / Do bởi …'],
      ['Par conséquent / Donc, …', 'Do đó / Vì vậy, …'],
      ['En conclusion / Pour conclure, …', 'Tóm lại / Để kết luận, …'],
      ['Il conviendrait de + V', 'Cần thiết phải … (trang trọng)'],
    ],
  },
];

const WRITE_A1 = [
  {
    id: 'w1',
    t: 'Bưu thiếp đi du lịch',
    fr: 'Vous êtes en vacances. Écrivez une carte postale à un(e) ami(e) français(e) : où vous êtes, quel temps il fait, ce que vous faites et quand vous rentrez. (40–50 mots)',
    vi: 'Bạn đang đi du lịch. Viết một tấm bưu thiếp cho bạn người Pháp: bạn đang ở đâu, thời tiết thế nào, bạn làm gì và khi nào về. (40–50 từ)',
    tips: ['Mở bằng: Chère Camille, / Salut Paul !', 'Nói nơi đang ở + thời tiết (Je suis à… Il fait beau.)', 'Kể 2 việc bạn làm hoặc sắp làm (Je visite… Demain, je vais…)', 'Kết bằng: À bientôt ! / Bisous, [Tên]'],
    sample:
      'Salut Camille,\nJe suis en vacances à Da Nang avec ma famille. Il fait très beau et chaud ! Le matin, je vais à la plage et je mange des fruits de mer. Demain, nous allons visiter Hoi An. Je rentre dimanche soir.\nBisous,\nLinh',
    sampleVi:
      'Chào Camille,\nMình đang đi nghỉ ở Đà Nẵng cùng gia đình. Trời rất đẹp và nắng ấm! Buổi sáng mình đi biển và ăn hải sản. Ngày mai bọn mình sẽ đi thăm Hội An. Tối Chủ nhật mình về.\nThân ái,\nLinh',
  },
  {
    id: 'w2',
    t: 'Mời bạn dự sinh nhật',
    fr: 'Vous invitez votre ami(e) à votre fête d’anniversaire. Écrivez un message : le jour, l’heure, le lieu et ce que vous allez faire. (40–50 mots)',
    vi: 'Bạn mời bạn đến dự tiệc sinh nhật của mình. Viết tin nhắn ghi rõ: ngày, giờ, địa điểm và các bạn sẽ làm gì. (40–50 từ)',
    tips: ['Chào thân mật (Coucou / Salut)', 'Nói ngày, giờ, địa chỉ (Samedi à 19 heures, chez moi…)', 'Nói sẽ ăn/chơi gì (On va manger… et écouter de la musique)', 'Nhờ trả lời (Tu peux venir ? Réponds-moi vite !)'],
    sample:
      'Salut Hugo,\nSamedi prochain, c’est mon anniversaire ! Je fais une petite fête chez moi, au 12 rue Pasteur, à 19 heures. On va manger du gâteau, écouter de la musique et danser. Tu veux venir avec nous ? Réponds-moi avant vendredi !\nÀ bientôt,\nLinh',
    sampleVi:
      'Chào Hugo,\nThứ Bảy tới là sinh nhật mình! Mình làm tiệc nhỏ ở nhà, số 12 phố Pasteur, lúc 19 giờ. Bọn mình sẽ ăn bánh, nghe nhạc và nhảy. Bạn đến cùng tụi mình nhé? Trả lời mình trước thứ Sáu nha!\nHẹn sớm gặp,\nLinh',
  },
  {
    id: 'w3',
    t: 'Từ chối lời mời lịch sự',
    fr: 'Votre ami(e) vous invite au cinéma samedi soir, mais vous ne pouvez pas venir. Écrivez un message pour remercier, expliquer pourquoi et proposer un autre jour. (40–50 mots)',
    vi: 'Bạn rủ bạn đi xem phim tối thứ Bảy nhưng bạn không đi được. Viết tin nhắn cảm ơn, giải thích lý do và hẹn sang ngày khác. (40–50 từ)',
    tips: ['Cảm ơn lời mời (Merci pour ton invitation !)', 'Xin lỗi + lý do (Désolé(e), je ne peux pas… Je dois…)', 'Đề xuất ngày khác (Tu es libre dimanche après-midi ?)', 'Kết thân mật (À bientôt !)'],
    sample:
      'Salut Sophie,\nMerci beaucoup pour ton invitation ! Mais je suis désolée, je ne peux pas venir samedi soir parce que je dois travailler. Est-ce que tu es libre dimanche après-midi ? On peut aller au cinéma à 15 heures ou prendre un café.\nBisous,\nLinh',
    sampleVi:
      'Chào Sophie,\nCảm ơn lời mời của bạn nhiều nhé! Nhưng tiếc quá, tối thứ Bảy mình không đi được vì phải làm việc. Chiều Chủ nhật bạn có rảnh không? Tụi mình có thể đi xem phim lúc 15 giờ hoặc đi uống cà phê.\nThân ái,\nLinh',
  },
  {
    id: 'w4',
    t: 'Giới thiệu bản thân & gia đình',
    fr: 'Vous écrivez un court message à votre correspondant(e) français(e) pour vous présenter : votre âge, votre ville, votre famille et vos loisirs. (40–50 mots)',
    vi: 'Bạn viết tin nhắn ngắn cho bạn qua thư người Pháp để tự giới thiệu: tuổi, thành phố, gia đình và sở thích. (40–50 từ)',
    tips: ['Tên, tuổi, thành phố (Je m’appelle… J’ai… ans. J’habite à…)', 'Gia đình (Dans ma famille, il y a…)', 'Sở thích (J’aime… mais je n’aime pas…)', 'Hỏi lại bạn ấy (Et toi ?)'],
    sample:
      'Bonjour Paul,\nJe m’appelle Linh, j’ai 24 ans et j’habite à Hanoï. Je suis étudiante. Dans ma famille, il y a quatre personnes : mes parents, mon petit frère et moi. J’aime beaucoup la musique et la cuisine française. Et toi, qu’est-ce que tu aimes faire ?\nÀ bientôt,\nLinh',
    sampleVi:
      'Chào Paul,\nMình tên là Linh, 24 tuổi và sống ở Hà Nội. Mình là sinh viên. Nhà mình có 4 người: bố mẹ, em trai và mình. Mình rất thích âm nhạc và ẩm thực Pháp. Còn bạn, bạn thích làm gì?\nHẹn sớm gặp,\nLinh',
  },
  {
    id: 'w5',
    t: 'Tả căn hộ mới cho bạn',
    fr: 'Vous avez un nouvel appartement. Écrivez un mail à un(e) ami(e) pour le décrire (les pièces, le quartier) et l’inviter chez vous. (40–50 mots)',
    vi: 'Bạn mới chuyển sang căn hộ mới. Viết email cho bạn tả căn hộ (các phòng, khu phố) và mời bạn đến chơi. (40–50 từ)',
    tips: ['Báo tin mới (J’habite dans un nouvel appartement !)', 'Tả phòng (Il y a une chambre, un salon, une petite cuisine…)', 'Vị trí (C’est près du métro / d’un parc)', 'Mời qua chơi (Viens dîner chez moi samedi !)'],
    sample:
      'Salut Claire,\nJ’habite maintenant dans un nouvel appartement à Lyon ! Il est petit mais très lumineux. Il y a une chambre, un salon, une cuisine et un petit balcon. C’est près du métro et d’une boulangerie. Tu veux venir dîner chez moi samedi soir ?\nBisous,\nLinh',
    sampleVi:
      'Chào Claire,\nGiờ mình đang ở trong một căn hộ mới tại Lyon! Nó nhỏ nhưng rất nhiều ánh sáng. Có một phòng ngủ, phòng khách, bếp và một ban công nhỏ. Nhà ở gần ga tàu điện và tiệm bánh mì. Tối thứ Bảy bạn qua nhà mình ăn tối nhé?\nThân ái,\nLinh',
  },
  {
    id: 'w6',
    t: 'Nhắn xin nghỉ học vì ốm',
    fr: 'Vous êtes malade aujourd’hui et vous ne pouvez pas aller au cours de français. Écrivez un court mail à votre professeur. (40–50 mots)',
    vi: 'Hôm nay bạn bị ốm và không thể đến lớp tiếng Pháp. Viết email ngắn gửi thầy/cô giáo. (40–50 từ)',
    tips: ['Mở trang trọng (Bonjour Madame / Monsieur,)', 'Nói lý do bị ốm (Je suis malade, j’ai mal à la tête / de la fièvre.)', 'Xin nghỉ + hẹn đi học lại (Je ne peux pas venir aujourd’hui. Je vais venir jeudi.)', 'Kết lịch sự (Merci beaucoup, Cordialement,)'],
    sample:
      'Bonjour Madame Martin,\nJe suis désolée, je ne peux pas venir au cours de français aujourd’hui parce que je suis malade. J’ai mal à la tête et un peu de fièvre. Je vais chez le médecin cet après-midi. J’espère venir jeudi.\nMerci beaucoup.\nCordialement,\nLinh Tran',
    sampleVi:
      'Em chào cô Martin,\nEm xin lỗi, hôm nay em không thể đến lớp tiếng Pháp vì em bị ốm. Em bị đau đầu và hơi sốt. Chiều nay em đi khám bác sĩ. Em hy vọng thứ Năm sẽ đi học lại được.\nEm cảm ơn cô nhiều ạ.\nTrân trọng,\nLinh Tran',
  },
];

/* 24 thẻ từ khoá chuẩn DELF A1 Phần 2 (Échange d'informations) */
const ASK_CARDS = [
  { w: 'Âge', vi: 'Tuổi', q1: 'Quel âge avez-vous ?', q2: 'Tu as quel âge ?' },
  { w: 'Ville', vi: 'Thành phố', q1: 'Où habitez-vous ?', q2: 'Tu habites dans quelle ville ?' },
  { w: 'Pays', vi: 'Quốc gia', q1: 'Vous venez de quel pays ?', q2: 'Tu viens d’où ?' },
  { w: 'Travail', vi: 'Công việc', q1: 'Quel est votre travail ?', q2: 'Qu’est-ce que tu fais dans la vie ?' },
  { w: 'Famille', vi: 'Gia đình', q1: 'Vous avez des frères et sœurs ?', q2: 'Vous êtes combien dans votre famille ?' },
  { w: 'Sport', vi: 'Thể thao', q1: 'Vous faites du sport ?', q2: 'Quel sport est-ce que tu aimes ?' },
  { w: 'Musique', vi: 'Âm nhạc', q1: 'Vous aimez la musique ?', q2: 'Quel genre de musique écoutes-tu ?' },
  { w: 'Vacances', vi: 'Kỳ nghỉ', q1: 'Où allez-vous en vacances ?', q2: 'Qu’est-ce que tu fais pendant les vacances ?' },
  { w: 'Heure', vi: 'Giờ giấc', q1: 'À quelle heure vous levez-vous ?', q2: 'Quelle heure est-il ?' },
  { w: 'Manger', vi: 'Ăn uống', q1: 'Qu’est-ce que vous mangez le matin ?', q2: 'Tu aimes la cuisine française ?' },
  { w: 'Café', vi: 'Cà phê / Quán', q1: 'Vous buvez du café le matin ?', q2: 'Tu aimes aller au café ?' },
  { w: 'Prix', vi: 'Giá cả', q1: 'C’est combien, s’il vous plaît ?', q2: 'Combien coûte ce livre ?' },
  { w: 'Adresse', vi: 'Địa chỉ', q1: 'Quelle est votre adresse ?', q2: 'Vous habitez loin d’ici ?' },
  { w: 'Transport', vi: 'Phương tiện', q1: 'Comment allez-vous au travail ?', q2: 'Vous prenez le bus ou le métro ?' },
  { w: 'Météo', vi: 'Thời tiết', q1: 'Quel temps fait-il chez vous ?', q2: 'Vous aimez quand il fait chaud ?' },
  { w: 'Week-end', vi: 'Cuối tuần', q1: 'Qu’est-ce que vous faites le week-end ?', q2: 'Tu es libre samedi soir ?' },
  { w: 'Cinéma', vi: 'Rạp chiếu phim', q1: 'Vous allez souvent au cinéma ?', q2: 'Quel film est-ce que vous aimez ?' },
  { w: 'Langues', vi: 'Ngôn ngữ', q1: 'Quelles langues parlez-vous ?', q2: 'Vous parlez anglais ?' },
  { w: 'Téléphone', vi: 'Điện thoại', q1: 'Quel est votre numéro de téléphone ?', q2: 'Vous utilisez souvent votre téléphone ?' },
  { w: 'Maison', vi: 'Nhà ở', q1: 'Vous habitez dans une maison ou un appartement ?', q2: 'Il y a combien de pièces chez vous ?' },
  { w: 'Santé', vi: 'Sức khoẻ', q1: 'Comment allez-vous aujourd’hui ?', q2: 'Vous faites du sport pour la santé ?' },
  { w: 'Ami', vi: 'Bạn bè', q1: 'Vous sortez souvent avec vos amis ?', q2: 'Comment s’appelle votre meilleur ami ?' },
  { w: 'Livre', vi: 'Sách', q1: 'Vous aimez lire des livres ?', q2: 'Qu’est-ce que tu lis en ce moment ?' },
  { w: 'Cours', vi: 'Lớp học', q1: 'Le cours commence à quelle heure ?', q2: 'Vous avez cours quel jour ?' },
];

/* 40 đề luyện nói DELF A1 (Về mình · Đặt câu hỏi · Đóng vai) */
const SPEAK_A1 = [
  {
    "id": "b1-0",
    "ty": "role",
    "sec": 20,
    "fr": "Dites bonjour à un ami dans la rue.",
    "vi": "Bạn gặp một người bạn ngoài phố. Hãy chào bạn ấy.",
    "k": [
      [
        "un ami",
        "bạn bè, nên dùng salut và toi"
      ],
      [
        "dans la rue",
        "gặp nhanh, vài câu là đủ, nhớ có câu tạm biệt"
      ]
    ],
    "h": [
      [
        "Mình chào thế nào với bạn?",
        "Salut và tên bạn ấy"
      ],
      [
        "Hỏi thăm một câu gì?",
        "Ça va ?"
      ],
      [
        "Bạn ấy hỏi lại thì mình đáp sao?",
        "Khoẻ, cảm ơn"
      ],
      [
        "Chia tay thế nào?",
        "Hẹn sớm gặp lại"
      ]
    ],
    "f": [
      [
        "APPEL",
        "Vừa khít một cuộc gặp nhanh giữa bạn bè."
      ],
      [
        "REL",
        "Nhớ hỏi lại, đừng chỉ trả lời."
      ]
    ],
    "use": "APPEL",
    "p": [
      [
        "Chào",
        "Salut, … !",
        "Chào …!",
        "Salut, Hugo !",
        "Chào Hugo!"
      ],
      [
        "Hỏi thăm",
        "Ça va ?",
        "Khoẻ không?",
        "Ça va ?",
        "Khoẻ không?"
      ],
      [
        "Đáp và cảm ơn",
        "Ça va …, merci.",
        "Mình …, cảm ơn.",
        "Ça va bien, merci.",
        "Mình khoẻ, cảm ơn."
      ],
      [
        "Khép lại",
        "À … !",
        "Hẹn …!",
        "À bientôt !",
        "Hẹn sớm gặp lại!"
      ]
    ],
    "topic": "Chào hỏi"
  },
  {
    "id": "b1-1",
    "ty": "role",
    "sec": 20,
    "fr": "Vous rencontrez votre professeur. Saluez votre professeur.",
    "vi": "Bạn gặp thầy hoặc cô giáo. Hãy chào cho lịch sự.",
    "k": [
      [
        "votre professeur",
        "người trên, nên dùng bonjour và vous"
      ],
      [
        "saluez",
        "chào, có thể thêm một câu hỏi thăm"
      ]
    ],
    "h": [
      [
        "Gọi người đó là madame hay monsieur?",
        "Cô Martin, vậy là madame"
      ],
      [
        "Hỏi thăm kiểu lịch sự ra sao?",
        "Comment allez-vous ?"
      ],
      [
        "Kết bằng gì?",
        "Cảm ơn và tạm biệt"
      ]
    ],
    "f": [
      [
        "POLI",
        "Người trên hoặc người lạ thì đi theo khung này."
      ],
      [
        "REL",
        "Cô hỏi lại thì đáp rồi trả câu hỏi về bằng Et vous ?"
      ]
    ],
    "use": "POLI",
    "p": [
      [
        "Bonjour",
        "Bonjour, … .",
        "Em chào … ạ.",
        "Bonjour, madame.",
        "Em chào cô ạ."
      ],
      [
        "Hỏi thăm",
        "Comment allez-vous ?",
        "Cô có khoẻ không ạ?",
        "Comment allez-vous ?",
        "Cô có khoẻ không ạ?"
      ],
      [
        "Đáp",
        "… bien, merci.",
        "Em …, cảm ơn cô.",
        "Très bien, merci.",
        "Em rất khoẻ, cảm ơn cô."
      ],
      [
        "Tạm biệt",
        "Au revoir, … .",
        "Em chào … ạ.",
        "Au revoir, madame.",
        "Em chào cô ạ."
      ]
    ],
    "topic": "Chào hỏi"
  },
  {
    "id": "b2-0",
    "ty": "me",
    "sec": 30,
    "fr": "Comment vous appelez-vous ? Comment ça s'écrit ?",
    "vi": "Bạn tên gì? Tên viết thế nào?",
    "k": [
      [
        "comment vous appelez-vous",
        "hỏi tên, trả lời bằng je m'appelle"
      ],
      [
        "comment ça s'écrit",
        "yêu cầu đánh vần, đọc từng chữ"
      ]
    ],
    "h": [
      [
        "Họ của mình là gì, tên là gì?",
        "Tran là họ, Linh là tên"
      ],
      [
        "Chữ nào trong tên mình khó đọc?",
        "H đọc /aʃ/, R đọc /ɛʁ/"
      ],
      [
        "Nói xong thì thêm câu gì cho lịch sự?",
        "Rất vui được gặp"
      ]
    ],
    "f": [
      [
        "FICHE",
        "Câu hỏi này giống hai ô đầu của tờ khai."
      ],
      [
        "REL",
        "Nói xong tên mình thì hỏi lại tên người kia."
      ]
    ],
    "use": "REL",
    "p": [
      [
        "Trả lời",
        "Je m'appelle … .",
        "Tôi tên là … .",
        "Je m'appelle Linh Tran.",
        "Tôi tên là Linh Tran."
      ],
      [
        "Thêm: đánh vần",
        "Ça s'écrit : … .",
        "Viết là: … .",
        "Ça s'écrit : L, I, N, H.",
        "Viết là: L, I, N, H."
      ],
      [
        "Hỏi lại",
        "Et vous ?",
        "Còn anh chị?",
        "Et vous, comment vous appelez-vous ?",
        "Còn anh chị, anh chị tên gì ạ?"
      ]
    ],
    "topic": "Tên và chữ cái"
  },
  {
    "id": "b2-1",
    "ty": "ask",
    "sec": 30,
    "fr": "Vous êtes à l'accueil. Demandez le nom et le prénom d'une personne.",
    "vi": "Bạn làm ở quầy tiếp tân. Hãy hỏi họ và tên một người.",
    "k": [
      [
        "à l'accueil",
        "chỗ làm việc, gặp người lạ, nên dùng vous"
      ],
      [
        "le nom et le prénom",
        "hai thứ, vậy cần hai câu hỏi"
      ]
    ],
    "h": [
      [
        "Mở đầu bằng gì?",
        "Bonjour"
      ],
      [
        "Hỏi họ ra sao cho ngắn?",
        "Votre nom, s'il vous plaît ?"
      ],
      [
        "Nghe không rõ thì nói gì?",
        "Comment ça s'écrit ?"
      ]
    ],
    "f": [
      [
        "MOT",
        "Có sẵn hai từ khoá, đổi mỗi từ thành một câu hỏi."
      ],
      [
        "POLI",
        "Đang tiếp khách nên cần đủ chào và cảm ơn."
      ]
    ],
    "use": "POLI",
    "p": [
      [
        "Bonjour",
        "Bonjour, … .",
        "Chào … ạ.",
        "Bonjour, monsieur.",
        "Chào ông ạ."
      ],
      [
        "Hỏi họ",
        "Votre …, s'il vous plaît ?",
        "Cho tôi xin … ạ?",
        "Votre nom, s'il vous plaît ?",
        "Cho tôi xin họ của ông ạ?"
      ],
      [
        "Hỏi tên",
        "Et votre … ?",
        "Còn …?",
        "Et votre prénom ?",
        "Còn tên gọi ạ?"
      ],
      [
        "Kiểm tra lại",
        "Comment ça … ?",
        "Cái này … thế nào?",
        "Comment ça s'écrit ?",
        "Tên viết thế nào ạ?"
      ],
      [
        "Cảm ơn",
        "Merci, … .",
        "Cảm ơn … .",
        "Merci, monsieur.",
        "Cảm ơn ông."
      ]
    ],
    "topic": "Tên và chữ cái"
  },
  {
    "id": "b3-0",
    "ty": "me",
    "sec": 30,
    "fr": "Présentez-vous : nom, nationalité, ville, langues.",
    "vi": "Hãy giới thiệu về mình: tên, quốc tịch, thành phố, ngôn ngữ.",
    "k": [
      [
        "présentez-vous",
        "nói về mình, chủ ngữ là je"
      ],
      [
        "nationalité, ville, langues",
        "ba mẩu tin, mỗi mẩu một câu"
      ]
    ],
    "h": [
      [
        "Mình tên gì?",
        "Linh"
      ],
      [
        "Mình là người nước nào, viết kiểu nam hay nữ?",
        "Vietnamien hoặc vietnamienne"
      ],
      [
        "Mình đến từ đâu, giờ ở đâu?",
        "Từ Hà Nội, giờ ở Paris"
      ],
      [
        "Mình nói được tiếng gì?",
        "Tiếng Việt và một ít tiếng Pháp"
      ]
    ],
    "f": [
      [
        "FICHE",
        "Đề liệt kê sẵn các ô của tờ khai, cứ đi lần lượt."
      ],
      [
        "REL",
        "Nói xong thì hỏi lại để thành trò chuyện."
      ]
    ],
    "use": "FICHE",
    "p": [
      [
        "Tên",
        "Je m'appelle … .",
        "Mình tên là … .",
        "Je m'appelle Linh.",
        "Mình tên là Linh."
      ],
      [
        "Quốc tịch",
        "Je suis … .",
        "Mình là người … .",
        "Je suis vietnamienne.",
        "Mình là người Việt."
      ],
      [
        "Từ đâu, ở đâu",
        "Je viens de … et j'habite à … .",
        "Mình đến từ … và ở … .",
        "Je viens de Hanoï et j'habite à Paris.",
        "Mình đến từ Hà Nội và ở Paris."
      ],
      [
        "Ngôn ngữ",
        "Je parle … et un peu … .",
        "Mình nói … và một ít … .",
        "Je parle vietnamien et un peu français.",
        "Mình nói tiếng Việt và một ít tiếng Pháp."
      ]
    ],
    "topic": "Quốc tịch và thành phố"
  },
  {
    "id": "b3-1",
    "ty": "me",
    "sec": 30,
    "fr": "Présentez un ami ou une amie.",
    "vi": "Hãy giới thiệu một người bạn.",
    "k": [
      [
        "présentez",
        "giới thiệu, mở bằng voici hoặc c'est"
      ],
      [
        "un ami ou une amie",
        "nam thì il, nữ thì elle, tính từ đổi theo"
      ]
    ],
    "h": [
      [
        "Bạn ấy tên gì?",
        "Hugo"
      ],
      [
        "Người nước nào, ở đâu?",
        "Người Bỉ, ở Paris"
      ],
      [
        "Bạn ấy nói tiếng gì?",
        "Tiếng Pháp và tiếng Anh"
      ]
    ],
    "f": [
      [
        "PRES",
        "Đổi từ mình sang người khác thì dùng khung này."
      ],
      [
        "FICHE",
        "Vẫn các ô cũ, chỉ đổi je thành il hoặc elle."
      ]
    ],
    "use": "PRES",
    "p": [
      [
        "Chỉ người",
        "Voici … .",
        "Đây là … .",
        "Voici Hugo.",
        "Đây là Hugo."
      ],
      [
        "Quốc tịch",
        "Il est … . / Elle est … .",
        "Bạn ấy là người … .",
        "Il est belge.",
        "Bạn ấy là người Bỉ."
      ],
      [
        "Nơi ở",
        "Il habite à … .",
        "Bạn ấy ở … .",
        "Il habite à Paris.",
        "Bạn ấy ở Paris."
      ],
      [
        "Ngôn ngữ",
        "Il parle … et … .",
        "Bạn ấy nói … và … .",
        "Il parle français et anglais.",
        "Bạn ấy nói tiếng Pháp và tiếng Anh."
      ]
    ],
    "topic": "Quốc tịch và thành phố"
  },
  {
    "id": "b4-0",
    "ty": "me",
    "sec": 30,
    "fr": "Qu'est-ce que vous faites dans la vie ?",
    "vi": "Bạn làm nghề gì?",
    "k": [
      [
        "dans la vie",
        "cả cụm nghĩa là hỏi nghề, không hỏi bạn đang làm gì lúc này"
      ],
      [
        "vous faites",
        "trả lời bằng je suis hoặc je travaille"
      ]
    ],
    "h": [
      [
        "Nghề của mình gọi là gì?",
        "Sinh viên"
      ],
      [
        "Mình làm hoặc học ở đâu?",
        "Ở một quán cà phê"
      ],
      [
        "Ngày nào mình không làm?",
        "Chủ nhật"
      ]
    ],
    "f": [
      [
        "REL",
        "Câu hỏi quen giữa hai người, đáp xong nên hỏi lại."
      ],
      [
        "MAIS",
        "Muốn dài hơn thì nói ngày làm và ngày nghỉ, nối bằng mais."
      ]
    ],
    "use": "REL",
    "p": [
      [
        "Trả lời",
        "Je suis … .",
        "Tôi là … .",
        "Je suis étudiante.",
        "Tôi là sinh viên."
      ],
      [
        "Thêm: nơi làm",
        "Je travaille dans … .",
        "Tôi làm ở … .",
        "Je travaille dans un café le samedi.",
        "Thứ Bảy tôi làm ở quán cà phê."
      ],
      [
        "Thêm: không làm gì",
        "Je ne travaille pas … .",
        "Tôi không làm việc … .",
        "Je ne travaille pas le dimanche.",
        "Chủ nhật tôi không đi làm."
      ],
      [
        "Hỏi lại",
        "Et vous, qu'est-ce que vous faites ?",
        "Còn anh chị, anh chị làm gì?",
        "Et vous, qu'est-ce que vous faites dans la vie ?",
        "Còn anh chị, anh chị làm nghề gì?"
      ]
    ],
    "topic": "Nghề nghiệp"
  },
  {
    "id": "b4-1",
    "ty": "ask",
    "sec": 40,
    "fr": "Posez trois questions : profession, ville, langues.",
    "vi": "Hãy đặt ba câu hỏi: nghề nghiệp, thành phố, ngôn ngữ.",
    "k": [
      [
        "posez trois questions",
        "bạn là người hỏi, không trả lời"
      ],
      [
        "profession, ville, langues",
        "ba từ khoá, mỗi từ một câu hỏi"
      ]
    ],
    "h": [
      [
        "Nghề thì hỏi bằng chữ gì?",
        "Qu'est-ce que"
      ],
      [
        "Thành phố thì hỏi gì?",
        "Où, ở đâu"
      ],
      [
        "Ngôn ngữ thì dùng động từ nào?",
        "Parler"
      ]
    ],
    "f": [
      [
        "MOT",
        "Đề cho từ khoá, đúng dạng phần hai của bài nói DELF A1."
      ],
      [
        "POLI",
        "Hỏi người lạ thì mở bằng bonjour, khép bằng merci."
      ]
    ],
    "use": "MOT",
    "p": [
      [
        "Profession",
        "Qu'est-ce que vous … ?",
        "Anh chị … gì?",
        "Qu'est-ce que vous faites dans la vie ?",
        "Anh chị làm nghề gì?"
      ],
      [
        "Ville",
        "Vous habitez … ?",
        "Anh chị ở …?",
        "Vous habitez où ?",
        "Anh chị ở đâu?"
      ],
      [
        "Langues",
        "Vous parlez … ?",
        "Anh chị nói …?",
        "Vous parlez anglais ?",
        "Anh chị có nói tiếng Anh không?"
      ],
      [
        "Đáp lại",
        "Ah, d'accord ! Merci.",
        "À, ra vậy! Cảm ơn.",
        "Ah, d'accord ! Merci.",
        "À, ra vậy! Cảm ơn."
      ]
    ],
    "topic": "Nghề nghiệp"
  },
  {
    "id": "b5-0",
    "ty": "me",
    "sec": 30,
    "fr": "Quel âge avez-vous ? Quelle est votre adresse ?",
    "vi": "Bạn bao nhiêu tuổi? Địa chỉ của bạn là gì?",
    "k": [
      [
        "quel âge",
        "trả lời bằng j'ai … ans"
      ],
      [
        "votre adresse",
        "trả lời bằng j'habite, rồi số nhà và tên phố"
      ]
    ],
    "h": [
      [
        "Tuổi của mình đọc ra sao?",
        "Vingt-deux"
      ],
      [
        "Sinh nhật ngày nào?",
        "Le cinq mai"
      ],
      [
        "Số nhà và tên phố?",
        "Số 12, phố Victor Hugo. Khi luyện, bạn bịa địa chỉ cũng được"
      ]
    ],
    "f": [
      [
        "FICHE",
        "Tuổi và địa chỉ là hai ô của tờ khai."
      ],
      [
        "REL",
        "Nếu người hỏi là bạn mới quen, nhớ hỏi lại."
      ]
    ],
    "use": "FICHE",
    "p": [
      [
        "Tuổi",
        "J'ai … ans.",
        "Mình … tuổi.",
        "J'ai vingt-deux ans.",
        "Mình hai mươi hai tuổi."
      ],
      [
        "Sinh nhật",
        "Mon anniversaire, c'est le … .",
        "Sinh nhật mình là ngày … .",
        "Mon anniversaire, c'est le cinq mai.",
        "Sinh nhật mình là ngày mùng năm tháng Năm."
      ],
      [
        "Địa chỉ",
        "J'habite au …, rue … .",
        "Mình ở số …, phố … .",
        "J'habite au douze, rue Victor Hugo.",
        "Mình ở số mười hai, phố Victor Hugo."
      ],
      [
        "Thành phố",
        "C'est à … .",
        "Ở … .",
        "C'est à Paris.",
        "Ở Paris."
      ]
    ],
    "topic": "Tuổi và số đếm"
  },
  {
    "id": "b5-1",
    "ty": "ask",
    "sec": 40,
    "fr": "Posez des questions : âge, anniversaire, adresse.",
    "vi": "Hãy đặt câu hỏi: tuổi, sinh nhật, địa chỉ.",
    "k": [
      [
        "posez des questions",
        "bạn hỏi, ở đây là hỏi một người bạn mới nên dùng tu"
      ],
      [
        "âge, anniversaire, adresse",
        "ba từ khoá, ba câu hỏi khác nhau"
      ]
    ],
    "h": [
      [
        "Tuổi hỏi bằng động từ gì?",
        "Avoir: tu as"
      ],
      [
        "Sinh nhật hỏi bằng từ gì?",
        "Quand"
      ],
      [
        "Địa chỉ có thể hỏi vòng thế nào?",
        "Tu habites où ?"
      ]
    ],
    "f": [
      [
        "MOT",
        "Từng từ khoá thành từng câu hỏi."
      ],
      [
        "APPEL",
        "Bạn mới quen thì mở bằng salut, khép bằng à bientôt."
      ]
    ],
    "use": "MOT",
    "p": [
      [
        "Âge",
        "Tu as … ?",
        "Bạn … tuổi?",
        "Tu as quel âge ?",
        "Bạn bao nhiêu tuổi?"
      ],
      [
        "Anniversaire",
        "C'est quand, … ?",
        "… là khi nào?",
        "C'est quand, ton anniversaire ?",
        "Sinh nhật bạn là khi nào?"
      ],
      [
        "Adresse",
        "Tu habites … ?",
        "Bạn ở …?",
        "Tu habites où ?",
        "Bạn ở đâu?"
      ],
      [
        "Đáp lại",
        "Ah, c'est … !",
        "À, … nhỉ!",
        "Ah, c'est bientôt !",
        "À, sắp tới rồi nhỉ!"
      ]
    ],
    "topic": "Tuổi và số đếm"
  },
  {
    "id": "b6-0",
    "ty": "me",
    "sec": 30,
    "fr": "Qu'est-ce qu'il y a dans votre sac ?",
    "vi": "Trong túi của bạn có gì?",
    "k": [
      [
        "qu'est-ce qu'il y a",
        "hỏi có gì, trả lời bằng il y a"
      ],
      [
        "dans votre sac",
        "mở túi thật ra nhìn, khỏi phải nghĩ"
      ]
    ],
    "h": [
      [
        "Ba thứ mình luôn mang theo?",
        "Điện thoại, chìa khoá, sách"
      ],
      [
        "Mỗi thứ là un, une hay des?",
        "Un téléphone, une clé, un livre"
      ],
      [
        "Thứ nào tả thêm được một chữ?",
        "Cuốn sách nhỏ"
      ]
    ],
    "f": [
      [
        "LISTE",
        "Đề hỏi “có gì” thì cứ đếm ba thứ là đủ."
      ],
      [
        "MAIS",
        "Muốn vui hơn: có thứ này nhưng không có thứ kia."
      ]
    ],
    "use": "LISTE",
    "p": [
      [
        "Mở",
        "Dans mon sac, il y a … .",
        "Trong túi mình có … .",
        "Dans mon sac, il y a un téléphone.",
        "Trong túi mình có một cái điện thoại."
      ],
      [
        "Thứ hai",
        "Il y a aussi … .",
        "Cũng có … .",
        "Il y a aussi une clé.",
        "Cũng có một chiếc chìa khoá."
      ],
      [
        "Thứ ba, tả thêm",
        "Et il y a un petit … .",
        "Và có một … nhỏ.",
        "Et il y a un petit livre.",
        "Và có một quyển sách nhỏ."
      ],
      [
        "Hỏi lại",
        "Et dans votre sac ?",
        "Còn trong túi anh chị?",
        "Et dans votre sac ?",
        "Còn trong túi anh chị?"
      ]
    ],
    "topic": "Đồ vật quanh mình"
  },
  {
    "id": "b6-1",
    "ty": "role",
    "sec": 40,
    "fr": "Vous cherchez votre parapluie dans un café. Parlez au serveur.",
    "vi": "Bạn để quên ô ở quán cà phê. Hãy nói với người phục vụ.",
    "k": [
      [
        "vous cherchez",
        "động từ của đề, dùng luôn: je cherche"
      ],
      [
        "votre parapluie",
        "cần tả: to hay nhỏ, màu gì"
      ],
      [
        "au serveur",
        "người lạ, nên dùng vous"
      ]
    ],
    "h": [
      [
        "Mở lời thế nào?",
        "Bonjour, monsieur"
      ],
      [
        "Cái ô trông ra sao?",
        "To, màu đen"
      ],
      [
        "Tìm được thì nói gì?",
        "Đúng ô của mình, cảm ơn"
      ]
    ],
    "f": [
      [
        "POLI",
        "Nhờ người lạ giúp, phép lịch sự là phần chính."
      ],
      [
        "LISTE",
        "Nếu quên nhiều thứ thì kể từng món."
      ]
    ],
    "use": "POLI",
    "p": [
      [
        "Bonjour",
        "Bonjour, … .",
        "Chào … .",
        "Bonjour, monsieur.",
        "Chào anh."
      ],
      [
        "Mình cần gì",
        "Je cherche … .",
        "Tôi tìm … .",
        "Je cherche mon parapluie.",
        "Tôi tìm cái ô của tôi."
      ],
      [
        "Tả",
        "C'est un … parapluie … .",
        "Đó là một cái ô … .",
        "C'est un grand parapluie noir.",
        "Đó là một cái ô to màu đen."
      ],
      [
        "Nhận ra",
        "Oui, c'est mon … !",
        "Vâng, đúng … của tôi!",
        "Oui, c'est mon parapluie !",
        "Vâng, đúng ô của tôi!"
      ],
      [
        "Cảm ơn",
        "Merci … . Au revoir !",
        "Cảm ơn … . Tạm biệt!",
        "Merci beaucoup. Au revoir !",
        "Cảm ơn anh nhiều. Tạm biệt!"
      ]
    ],
    "topic": "Đồ vật quanh mình"
  },
  {
    "id": "b7-0",
    "ty": "me",
    "sec": 45,
    "fr": "Parlez-moi de votre famille.",
    "vi": "Hãy kể về gia đình bạn.",
    "k": [
      [
        "parlez-moi de",
        "kể về, nghĩa là cần nhiều hơn một câu"
      ],
      [
        "votre famille",
        "trả lời bằng ma famille, mes parents"
      ]
    ],
    "h": [
      [
        "Nhà có mấy người?",
        "Năm người"
      ],
      [
        "Chọn hai người để kể, họ tên gì, mấy tuổi?",
        "Em trai Nam, 15 tuổi"
      ],
      [
        "Mỗi người làm gì hoặc ở đâu?",
        "Bố mẹ ở Hà Nội"
      ],
      [
        "Người thứ hai có gì để nói?",
        "Chị My đã lập gia đình"
      ]
    ],
    "f": [
      [
        "PRES",
        "Đi từng người: đây là ai, tên gì, mấy tuổi."
      ],
      [
        "LISTE",
        "Không biết mở đầu thì đếm: có mấy người."
      ]
    ],
    "use": "PRES",
    "p": [
      [
        "Đếm trước",
        "Nous sommes … dans ma famille.",
        "Nhà mình có … người.",
        "Nous sommes cinq dans ma famille.",
        "Nhà mình có năm người."
      ],
      [
        "Bố mẹ",
        "Mes parents habitent … .",
        "Bố mẹ mình sống ở … .",
        "Mes parents habitent à Hanoï.",
        "Bố mẹ mình sống ở Hà Nội."
      ],
      [
        "Người thứ nhất",
        "J'ai … . Il s'appelle … .",
        "Mình có … . Em tên là … .",
        "J'ai un petit frère. Il s'appelle Nam.",
        "Mình có một em trai. Em tên là Nam."
      ],
      [
        "Tuổi",
        "Il a … ans.",
        "Em … tuổi.",
        "Il a quinze ans.",
        "Em mười lăm tuổi."
      ],
      [
        "Người thứ hai",
        "J'ai aussi … .",
        "Mình cũng có … .",
        "J'ai aussi une grande sœur. Elle est mariée.",
        "Mình cũng có một chị gái. Chị đã lập gia đình."
      ]
    ],
    "topic": "Gia đình"
  },
  {
    "id": "b7-1",
    "ty": "ask",
    "sec": 40,
    "fr": "Posez des questions sur la famille de votre ami.",
    "vi": "Hãy hỏi về gia đình của một người bạn.",
    "k": [
      [
        "posez des questions",
        "bạn hỏi, đừng kể về nhà mình"
      ],
      [
        "votre ami",
        "bạn bè nên dùng tu, ton, ta, tes"
      ]
    ],
    "h": [
      [
        "Hỏi có anh chị em không bằng động từ gì?",
        "Avoir"
      ],
      [
        "Người ta trả lời có thì hỏi tiếp gì?",
        "Tên và tuổi"
      ],
      [
        "Hỏi nơi ở của bố mẹ thế nào?",
        "Tes parents habitent où ?"
      ]
    ],
    "f": [
      [
        "MOT",
        "Từ khoá là frère, parents, âge, mỗi từ một câu hỏi."
      ],
      [
        "REL",
        "Nghe trả lời xong, thêm một câu về mình cho cân."
      ]
    ],
    "use": "MOT",
    "p": [
      [
        "Anh chị em",
        "Tu as … ?",
        "Bạn có … không?",
        "Tu as des frères et sœurs ?",
        "Bạn có anh chị em không?"
      ],
      [
        "Tên",
        "Il s'appelle … ?",
        "Anh ấy tên …?",
        "Il s'appelle comment ?",
        "Anh ấy tên gì?"
      ],
      [
        "Tuổi",
        "Il a … ?",
        "Anh ấy … tuổi?",
        "Il a quel âge ?",
        "Anh ấy bao nhiêu tuổi?"
      ],
      [
        "Bố mẹ",
        "Tes parents habitent … ?",
        "Bố mẹ bạn sống …?",
        "Tes parents habitent où ?",
        "Bố mẹ bạn sống ở đâu?"
      ]
    ],
    "topic": "Gia đình"
  },
  {
    "id": "b8-0",
    "ty": "me",
    "sec": 45,
    "fr": "Qu'est-ce que vous aimez ? Pourquoi ?",
    "vi": "Bạn thích gì? Vì sao?",
    "k": [
      [
        "qu'est-ce que vous aimez",
        "hỏi sở thích, chọn một hai thứ, đừng kể cả danh sách"
      ],
      [
        "pourquoi",
        "bắt buộc có một lý do với parce que"
      ]
    ],
    "h": [
      [
        "Thứ mình thích nhất lúc rảnh?",
        "Nấu ăn"
      ],
      [
        "Trong đó thích riêng cái gì?",
        "Món Việt"
      ],
      [
        "Một chữ tả vì sao?",
        "Bon, ngon"
      ],
      [
        "Có gì mình không thích không?",
        "Thể thao"
      ]
    ],
    "f": [
      [
        "GPR",
        "Đề hỏi cả thích gì và vì sao, khung này có đủ hai phần."
      ],
      [
        "MAIS",
        "Hết ý thì lật sang thứ mình không thích."
      ]
    ],
    "use": "GPR",
    "p": [
      [
        "Thích chung",
        "J'aime … .",
        "Mình thích … .",
        "J'aime la cuisine.",
        "Mình thích nấu nướng."
      ],
      [
        "Nhất là",
        "J'aime surtout … .",
        "Mình thích nhất là … .",
        "J'aime surtout la cuisine vietnamienne.",
        "Mình thích nhất là món Việt."
      ],
      [
        "Vì sao",
        "Parce que c'est … .",
        "Vì nó … .",
        "Parce que c'est bon.",
        "Vì nó ngon."
      ],
      [
        "Lật lại",
        "Mais je n'aime pas … .",
        "Nhưng mình không thích … .",
        "Mais je n'aime pas beaucoup le sport.",
        "Nhưng mình không thích thể thao lắm."
      ],
      [
        "Hỏi lại",
        "Et vous, qu'est-ce que vous aimez ?",
        "Còn anh chị thích gì?",
        "Et vous, qu'est-ce que vous aimez ?",
        "Còn anh chị thích gì?"
      ]
    ],
    "topic": "Sở thích"
  },
  {
    "id": "b8-1",
    "ty": "role",
    "sec": 40,
    "fr": "Invitez un ami au café samedi.",
    "vi": "Hãy rủ một người bạn đi cà phê thứ Bảy.",
    "k": [
      [
        "invitez",
        "rủ, dùng on và lên giọng cuối câu"
      ],
      [
        "un ami",
        "thân mật: salut, tu"
      ],
      [
        "samedi",
        "nhắc lại ngày ở câu kết để chốt hẹn"
      ]
    ],
    "h": [
      [
        "Mở chuyện thế nào?",
        "Salut, ça va ?"
      ],
      [
        "Hỏi bạn thích gì trước?",
        "Tu aimes le café ?"
      ],
      [
        "Rủ bằng câu nào?",
        "On va au café samedi ?"
      ],
      [
        "Chốt thế nào?",
        "À samedi !"
      ]
    ],
    "f": [
      [
        "APPEL",
        "Chuyện giữa bạn bè, có mở và có khép."
      ],
      [
        "REL",
        "Bạn trả lời xong thì thêm một câu rồi hỏi tiếp."
      ]
    ],
    "use": "APPEL",
    "p": [
      [
        "Chào",
        "Salut, … ! Ça va ?",
        "Chào …! Khoẻ không?",
        "Salut, Hugo ! Ça va ?",
        "Chào Hugo! Khoẻ không?"
      ],
      [
        "Dò ý",
        "Tu aimes … ?",
        "Bạn thích … không?",
        "Tu aimes le thé ?",
        "Bạn thích trà không?"
      ],
      [
        "Rủ",
        "On va … samedi ?",
        "Thứ Bảy mình đi … nhé?",
        "On va au café samedi ?",
        "Thứ Bảy mình đi cà phê nhé?"
      ],
      [
        "Chốt hẹn",
        "Super ! À … !",
        "Tuyệt! Hẹn …!",
        "Super ! À samedi !",
        "Tuyệt! Hẹn thứ Bảy!"
      ]
    ],
    "topic": "Sở thích"
  },
  {
    "id": "b9-0",
    "ty": "me",
    "sec": 45,
    "fr": "Parlez-moi de votre appartement ou de votre maison.",
    "vi": "Hãy kể về căn hộ hoặc ngôi nhà của bạn.",
    "k": [
      [
        "votre appartement ou votre maison",
        "chọn đúng một, nói về nơi bạn đang ở"
      ],
      [
        "parlez-moi de",
        "cần vài câu: ở đâu, có gì, thích gì"
      ]
    ],
    "h": [
      [
        "Nhà to hay nhỏ, ở đâu?",
        "Căn hộ nhỏ ở Hà Nội"
      ],
      [
        "Có những phòng nào?",
        "Hai phòng ngủ, một bếp"
      ],
      [
        "Thích chỗ nào nhất?",
        "Phòng ngủ vì sáng"
      ]
    ],
    "f": [
      [
        "LISTE",
        "Kể các phòng bằng il y a."
      ],
      [
        "MAIS",
        "Nói điều hay rồi điều chưa hay."
      ]
    ],
    "use": "LISTE",
    "p": [
      [
        "Ở đâu",
        "J'habite dans … à … .",
        "Mình ở … tại … .",
        "J'habite dans un petit appartement à Hanoï.",
        "Mình ở một căn hộ nhỏ tại Hà Nội."
      ],
      [
        "Có gì",
        "Il y a … et … .",
        "Có … và … .",
        "Il y a deux chambres et une cuisine.",
        "Có hai phòng ngủ và một bếp."
      ],
      [
        "Không có gì",
        "Il n'y a pas de … .",
        "Không có … .",
        "Il n'y a pas de balcon.",
        "Không có ban công."
      ],
      [
        "Thích gì",
        "J'aime … parce que … .",
        "Mình thích … vì … .",
        "J'aime ma chambre parce qu'elle est claire.",
        "Mình thích phòng ngủ vì nó sáng."
      ]
    ],
    "topic": "Nhà mình ở"
  },
  {
    "id": "b9-1",
    "ty": "role",
    "sec": 45,
    "fr": "Vous cherchez un appartement. Posez des questions au propriétaire.",
    "vi": "Bạn tìm căn hộ. Hãy hỏi người chủ nhà.",
    "k": [
      [
        "vous cherchez",
        "mở bằng je cherche"
      ],
      [
        "au propriétaire",
        "chủ nhà, người lạ nên dùng vous"
      ]
    ],
    "h": [
      [
        "Hỏi mấy phòng thế nào?",
        "Il y a combien de pièces ?"
      ],
      [
        "Hỏi vị trí?",
        "Gần ga không?"
      ],
      [
        "Hỏi tiền nhà?",
        "Bao nhiêu một tháng"
      ]
    ],
    "f": [
      [
        "POLI",
        "Nói với người lạ nên cần chào và cảm ơn."
      ],
      [
        "MOT",
        "Mỗi điều muốn biết là một từ khoá: pièces, gare, prix."
      ]
    ],
    "use": "POLI",
    "p": [
      [
        "Bonjour",
        "Bonjour, je cherche … .",
        "Chào anh chị, tôi tìm … .",
        "Bonjour, je cherche un appartement.",
        "Chào anh chị, tôi tìm một căn hộ."
      ],
      [
        "Số phòng",
        "Il y a combien de … ?",
        "Có mấy …?",
        "Il y a combien de pièces ?",
        "Có mấy phòng?"
      ],
      [
        "Vị trí",
        "C'est près de … ?",
        "Có gần … không?",
        "C'est près de la gare ?",
        "Có gần nhà ga không?"
      ],
      [
        "Giá",
        "C'est combien … ?",
        "Bao nhiêu một …?",
        "C'est combien par mois ?",
        "Bao nhiêu một tháng?"
      ],
      [
        "Cảm ơn",
        "Merci, … .",
        "Cảm ơn, … .",
        "Merci, au revoir.",
        "Cảm ơn, tạm biệt."
      ]
    ],
    "topic": "Nhà mình ở"
  },
  {
    "id": "b10-0",
    "ty": "me",
    "sec": 45,
    "fr": "Parlez de votre semaine. Quand est-ce que vous travaillez ?",
    "vi": "Hãy kể về tuần của bạn. Bạn làm việc khi nào?",
    "k": [
      [
        "votre semaine",
        "kể theo ngày, dùng le lundi, le samedi"
      ],
      [
        "quand",
        "câu trả lời cần có ngày và giờ"
      ]
    ],
    "h": [
      [
        "Ngày nào bận?",
        "Thứ Hai đến thứ Sáu"
      ],
      [
        "Từ mấy giờ đến mấy giờ?",
        "9 giờ đến 17 giờ"
      ],
      [
        "Ngày nào rảnh, làm gì?",
        "Chủ nhật, đi xem phim"
      ]
    ],
    "f": [
      [
        "MAIS",
        "Ngày bận đặt cạnh ngày rảnh."
      ],
      [
        "REL",
        "Kể xong thì hỏi tuần của người kia."
      ]
    ],
    "use": "MAIS",
    "p": [
      [
        "Ngày bận",
        "Je travaille du … au … .",
        "Mình làm từ … đến … .",
        "Je travaille du lundi au vendredi.",
        "Mình làm từ thứ Hai đến thứ Sáu."
      ],
      [
        "Giờ",
        "Je commence à … et je finis à … .",
        "Mình bắt đầu lúc … và xong lúc … .",
        "Je commence à neuf heures et je finis à cinq heures.",
        "Mình bắt đầu lúc chín giờ và xong lúc năm giờ."
      ],
      [
        "Ngày rảnh",
        "Mais le … , je suis libre.",
        "Nhưng … mình rảnh.",
        "Mais le dimanche, je suis libre.",
        "Nhưng Chủ nhật mình rảnh."
      ],
      [
        "Hỏi lại",
        "Et vous, … ?",
        "Còn anh chị, …?",
        "Et vous, vous travaillez quand ?",
        "Còn anh chị làm việc khi nào?"
      ]
    ],
    "topic": "Giờ, ngày và tháng"
  },
  {
    "id": "b10-1",
    "ty": "role",
    "sec": 40,
    "fr": "Vous voulez voir un film. Demandez les horaires au cinéma.",
    "vi": "Bạn muốn xem phim. Hãy hỏi giờ chiếu ở rạp.",
    "k": [
      [
        "les horaires",
        "giờ giấc, hỏi bằng à quelle heure"
      ],
      [
        "au cinéma",
        "nói với nhân viên, dùng vous và giữ lịch sự"
      ]
    ],
    "h": [
      [
        "Phim nào?",
        "Phim tối nay"
      ],
      [
        "Hỏi giờ bắt đầu ra sao?",
        "À quelle heure ?"
      ],
      [
        "Hỏi giờ kết thúc?",
        "Le film finit à quelle heure ?"
      ]
    ],
    "f": [
      [
        "POLI",
        "Hỏi nhân viên thì đủ chào, hỏi, cảm ơn."
      ],
      [
        "MOT",
        "Từ khoá là film, heure, prix."
      ]
    ],
    "use": "POLI",
    "p": [
      [
        "Bonjour",
        "Bonjour, … .",
        "Chào … .",
        "Bonjour, madame.",
        "Chào chị."
      ],
      [
        "Giờ bắt đầu",
        "Le film commence à … ?",
        "Phim bắt đầu lúc …?",
        "Le film commence à quelle heure ?",
        "Phim bắt đầu lúc mấy giờ?"
      ],
      [
        "Giờ hết",
        "Et il finit à … ?",
        "Và hết lúc …?",
        "Et il finit à quelle heure ?",
        "Và hết lúc mấy giờ?"
      ],
      [
        "Mua vé",
        "Un billet, … .",
        "Một vé … .",
        "Un billet, s'il vous plaît.",
        "Cho tôi một vé ạ."
      ],
      [
        "Cảm ơn",
        "Merci, … !",
        "Cảm ơn, …!",
        "Merci, bonne soirée !",
        "Cảm ơn, chúc buổi tối vui vẻ!"
      ]
    ],
    "topic": "Giờ, ngày và tháng"
  },
  {
    "id": "b11-0",
    "ty": "me",
    "sec": 45,
    "fr": "Parlez-moi d'une journée habituelle.",
    "vi": "Hãy kể về một ngày bình thường của bạn.",
    "k": [
      [
        "une journée habituelle",
        "ngày bình thường, dùng thì hiện tại"
      ],
      [
        "parlez-moi",
        "kể theo thứ tự, có giờ"
      ]
    ],
    "h": [
      [
        "Dậy lúc mấy giờ?",
        "6 giờ rưỡi"
      ],
      [
        "Ba việc buổi sáng?",
        "Tắm, ăn sáng, đi xe buýt"
      ],
      [
        "Buổi tối làm gì?",
        "Đọc sách rồi ngủ"
      ]
    ],
    "f": [
      [
        "TEMPS",
        "Kể một ngày thì đi theo giờ là dễ nhất."
      ],
      [
        "REL",
        "Kể xong thì hỏi người kia dậy lúc mấy giờ."
      ]
    ],
    "use": "TEMPS",
    "p": [
      [
        "D'abord",
        "D'abord, je me lève à … .",
        "Đầu tiên mình dậy lúc … .",
        "D'abord, je me lève à six heures et demie.",
        "Đầu tiên mình dậy lúc sáu giờ rưỡi."
      ],
      [
        "Ensuite",
        "Ensuite, je … et je … .",
        "Sau đó mình … và … .",
        "Ensuite, je prends une douche et je mange.",
        "Sau đó mình tắm và ăn."
      ],
      [
        "Buổi chiều",
        "Je rentre à … .",
        "Mình về nhà lúc … .",
        "Je rentre à dix-huit heures.",
        "Mình về nhà lúc 18 giờ."
      ],
      [
        "Enfin",
        "Enfin, je me couche à … .",
        "Cuối cùng mình đi ngủ lúc … .",
        "Enfin, je me couche à onze heures.",
        "Cuối cùng mình đi ngủ lúc mười một giờ."
      ]
    ],
    "topic": "Một ngày của tôi"
  },
  {
    "id": "b11-1",
    "ty": "ask",
    "sec": 40,
    "fr": "Posez des questions : matin, travail, soir.",
    "vi": "Hãy đặt câu hỏi: buổi sáng, công việc, buổi tối.",
    "k": [
      [
        "matin",
        "hỏi giờ dậy hoặc bữa sáng"
      ],
      [
        "travail",
        "hỏi giờ bắt đầu hoặc cách đi làm"
      ],
      [
        "soir",
        "hỏi buổi tối làm gì"
      ]
    ],
    "h": [
      [
        "Hỏi giờ bằng cụm nào?",
        "À quelle heure"
      ],
      [
        "Hỏi cách đi bằng chữ nào?",
        "Comment"
      ],
      [
        "Hỏi việc bằng cụm nào?",
        "Qu'est-ce que"
      ]
    ],
    "f": [
      [
        "MOT",
        "Mỗi từ khoá đổi thành một câu hỏi."
      ],
      [
        "REL",
        "Nghe trả lời rồi thêm một câu về mình."
      ]
    ],
    "use": "MOT",
    "p": [
      [
        "Matin",
        "Vous vous levez … ?",
        "Anh chị dậy …?",
        "Vous vous levez à quelle heure ?",
        "Anh chị dậy lúc mấy giờ?"
      ],
      [
        "Travail",
        "Vous allez au travail … ?",
        "Anh chị đi làm …?",
        "Vous allez au travail comment ?",
        "Anh chị đi làm bằng gì?"
      ],
      [
        "Soir",
        "Qu'est-ce que vous faites … ?",
        "Anh chị làm gì …?",
        "Qu'est-ce que vous faites le soir ?",
        "Buổi tối anh chị làm gì?"
      ],
      [
        "Đáp lại",
        "Ah, d'accord ! Moi, … .",
        "À, ra vậy! Tôi thì … .",
        "Ah, d'accord ! Moi, je lis.",
        "À, ra vậy! Tôi thì đọc sách."
      ]
    ],
    "topic": "Một ngày của tôi"
  },
  {
    "id": "b12-0",
    "ty": "me",
    "sec": 45,
    "fr": "Qu'est-ce que vous mangez pendant la journée ?",
    "vi": "Trong ngày bạn ăn những gì?",
    "k": [
      [
        "qu'est-ce que vous mangez",
        "trả lời bằng je mange với du, de la, des"
      ],
      [
        "pendant la journée",
        "đi theo ba bữa: matin, midi, soir"
      ]
    ],
    "h": [
      [
        "Sáng ăn gì, uống gì?",
        "Bánh mì, cà phê"
      ],
      [
        "Trưa ăn gì?",
        "Cơm với cá"
      ],
      [
        "Có thứ gì không ăn?",
        "Thịt"
      ]
    ],
    "f": [
      [
        "TEMPS",
        "Sáng, trưa, tối là có sẵn ba đoạn."
      ],
      [
        "MAIS",
        "Thêm thứ mình không ăn cho bài dài hơn."
      ]
    ],
    "use": "TEMPS",
    "p": [
      [
        "Le matin",
        "Le matin, je mange … et je bois … .",
        "Buổi sáng mình ăn … và uống … .",
        "Le matin, je mange du pain et je bois du café.",
        "Buổi sáng mình ăn bánh mì và uống cà phê."
      ],
      [
        "À midi",
        "À midi, je mange … avec … .",
        "Buổi trưa mình ăn … với … .",
        "À midi, je mange du riz avec du poisson.",
        "Buổi trưa mình ăn cơm với cá."
      ],
      [
        "Le soir",
        "Le soir, je prends … .",
        "Buổi tối mình ăn … .",
        "Le soir, je prends une soupe.",
        "Buổi tối mình ăn món nước."
      ],
      [
        "Không ăn",
        "Je ne mange pas de … .",
        "Mình không ăn … .",
        "Je ne mange pas de viande.",
        "Mình không ăn thịt."
      ]
    ],
    "topic": "Đồ ăn hằng ngày"
  },
  {
    "id": "b12-1",
    "ty": "ask",
    "sec": 40,
    "fr": "Un ami mange chez vous. Demandez ses goûts.",
    "vi": "Một người bạn tới ăn ở nhà bạn. Hãy hỏi bạn ấy thích ăn gì.",
    "k": [
      [
        "un ami",
        "thân mật, dùng tu"
      ],
      [
        "ses goûts",
        "sở thích ăn uống: thích gì, không ăn gì"
      ]
    ],
    "h": [
      [
        "Hỏi thích món gì?",
        "Cá"
      ],
      [
        "Hỏi không ăn được gì?",
        "Thịt"
      ],
      [
        "Hỏi uống gì?",
        "Nước hay cà phê"
      ]
    ],
    "f": [
      [
        "MOT",
        "Từ khoá là poisson, viande, boire."
      ],
      [
        "APPEL",
        "Bạn bè nên mở và khép bằng câu thân mật."
      ]
    ],
    "use": "MOT",
    "p": [
      [
        "Thích",
        "Tu aimes … ?",
        "Bạn thích … không?",
        "Tu aimes le poisson ?",
        "Bạn thích cá không?"
      ],
      [
        "Ăn được không",
        "Tu manges … ?",
        "Bạn ăn … không?",
        "Tu manges de la viande ?",
        "Bạn có ăn thịt không?"
      ],
      [
        "Uống",
        "Qu'est-ce que tu … ?",
        "Bạn … gì?",
        "Qu'est-ce que tu bois ?",
        "Bạn uống gì?"
      ],
      [
        "Đáp lại",
        "Très bien, … !",
        "Tốt quá, …!",
        "Très bien, à ce soir !",
        "Tốt quá, hẹn tối nay!"
      ]
    ],
    "topic": "Đồ ăn hằng ngày"
  },
  {
    "id": "b13-0",
    "ty": "role",
    "sec": 45,
    "fr": "Vous êtes au marché. Achetez des fruits et des légumes.",
    "vi": "Bạn đang ở chợ. Hãy mua trái cây và rau.",
    "k": [
      [
        "achetez",
        "bạn là khách, cần hỏi giá và nói số lượng"
      ],
      [
        "des fruits et des légumes",
        "chọn hai ba món là đủ"
      ]
    ],
    "h": [
      [
        "Mua món gì, bao nhiêu?",
        "Một ký cà chua"
      ],
      [
        "Hỏi giá câu nào?",
        "C'est combien ?"
      ],
      [
        "Trả tiền bằng gì?",
        "Thẻ"
      ]
    ],
    "f": [
      [
        "POLI",
        "Đóng vai khách hàng, phép lịch sự được chấm điểm riêng."
      ],
      [
        "LISTE",
        "Mua nhiều món thì kể lần lượt."
      ]
    ],
    "use": "POLI",
    "p": [
      [
        "Bonjour",
        "Bonjour, je voudrais … .",
        "Chào chị, cho tôi … .",
        "Bonjour, je voudrais un kilo de tomates.",
        "Chào chị, cho tôi một ký cà chua."
      ],
      [
        "Thêm món",
        "Et aussi … .",
        "Và cả … nữa.",
        "Et aussi trois pommes.",
        "Và cả ba quả táo nữa."
      ],
      [
        "Hỏi giá",
        "C'est … ?",
        "… tiền?",
        "C'est combien ?",
        "Bao nhiêu tiền?"
      ],
      [
        "Trả tiền",
        "Je paie … .",
        "Tôi trả … .",
        "Je paie par carte.",
        "Tôi trả bằng thẻ."
      ],
      [
        "Cảm ơn",
        "Merci, … !",
        "Cảm ơn, …!",
        "Merci, bonne journée !",
        "Cảm ơn, chúc một ngày tốt lành!"
      ]
    ],
    "topic": "Đi chợ, mua quần áo"
  },
  {
    "id": "b13-1",
    "ty": "role",
    "sec": 45,
    "fr": "Vous achetez un vêtement. Demandez la taille, la couleur et le prix.",
    "vi": "Bạn mua quần áo. Hãy hỏi cỡ, màu và giá.",
    "k": [
      [
        "un vêtement",
        "chọn một món: áo, quần, váy"
      ],
      [
        "la taille, la couleur et le prix",
        "ba điều cần hỏi, đừng sót điều nào"
      ]
    ],
    "h": [
      [
        "Mua gì?",
        "Một cái quần"
      ],
      [
        "Màu gì?",
        "Đen"
      ],
      [
        "Cỡ bao nhiêu?",
        "38"
      ]
    ],
    "f": [
      [
        "POLI",
        "Nói với người bán hàng."
      ],
      [
        "MOT",
        "Taille, couleur, prix là ba từ khoá."
      ]
    ],
    "use": "MOT",
    "p": [
      [
        "Mở lời",
        "Bonjour, je cherche … .",
        "Chào chị, tôi tìm … .",
        "Bonjour, je cherche un pantalon.",
        "Chào chị, tôi tìm một cái quần."
      ],
      [
        "Couleur",
        "Vous avez ce … en … ?",
        "Chị có cái … này màu … không?",
        "Vous avez ce pantalon en noir ?",
        "Chị có cái quần này màu đen không?"
      ],
      [
        "Taille",
        "Vous avez … ?",
        "Chị có … không?",
        "Vous avez du trente-huit ?",
        "Chị có cỡ 38 không?"
      ],
      [
        "Prix",
        "Il coûte … ?",
        "Nó giá …?",
        "Il coûte combien ?",
        "Nó giá bao nhiêu?"
      ],
      [
        "Quyết định",
        "Je le prends, … !",
        "Tôi lấy cái này, …!",
        "Je le prends, merci !",
        "Tôi lấy cái này, cảm ơn!"
      ]
    ],
    "topic": "Đi chợ, mua quần áo"
  },
  {
    "id": "b14-0",
    "ty": "role",
    "sec": 60,
    "fr": "Vous êtes au restaurant. Commandez un repas et payez.",
    "vi": "Bạn đang ở nhà hàng. Hãy gọi món và trả tiền.",
    "k": [
      [
        "commandez",
        "bạn là khách gọi món"
      ],
      [
        "un repas",
        "một món chính, một đồ uống là đủ"
      ],
      [
        "payez",
        "nhớ xin hoá đơn ở cuối"
      ]
    ],
    "h": [
      [
        "Bàn mấy người?",
        "Hai người"
      ],
      [
        "Ăn gì, uống gì?",
        "Cá, nước"
      ],
      [
        "Muốn hỏi gì về món?",
        "Có thịt không"
      ]
    ],
    "f": [
      [
        "POLI",
        "Đóng vai ở quán là tình huống quen của DELF A1."
      ],
      [
        "LISTE",
        "Gọi lần lượt món ăn rồi đồ uống."
      ]
    ],
    "use": "POLI",
    "p": [
      [
        "Bonjour",
        "Bonjour, une table pour …, … .",
        "Chào chị, cho một bàn … … .",
        "Bonjour, une table pour deux, s'il vous plaît.",
        "Chào chị, cho một bàn hai người ạ."
      ],
      [
        "Gọi món",
        "Je voudrais … .",
        "Tôi muốn … .",
        "Je voudrais le poisson avec du riz.",
        "Tôi muốn món cá với cơm."
      ],
      [
        "Đồ uống",
        "Et comme boisson, … .",
        "Còn đồ uống thì … .",
        "Et comme boisson, une carafe d'eau.",
        "Còn đồ uống thì một bình nước."
      ],
      [
        "Hoá đơn",
        "L'addition, … .",
        "Hoá đơn … .",
        "L'addition, s'il vous plaît.",
        "Cho tôi xin hoá đơn ạ."
      ],
      [
        "Cảm ơn",
        "Merci, c'était … !",
        "Cảm ơn, … !",
        "Merci, c'était très bon !",
        "Cảm ơn, ngon lắm ạ!"
      ]
    ],
    "topic": "Quán cà phê, nhà hàng"
  },
  {
    "id": "b14-1",
    "ty": "me",
    "sec": 45,
    "fr": "Quel est votre restaurant préféré ? Pourquoi ?",
    "vi": "Bạn thích nhà hàng nào nhất? Vì sao?",
    "k": [
      [
        "votre restaurant préféré",
        "một nơi thật, có tên"
      ],
      [
        "pourquoi",
        "cần một hai lý do"
      ]
    ],
    "h": [
      [
        "Quán tên gì, ở đâu?",
        "Quán nhỏ gần nhà"
      ],
      [
        "Món nào ngon?",
        "Món nước"
      ],
      [
        "Vì sao thích?",
        "Ngon và không đắt"
      ]
    ],
    "f": [
      [
        "GPR",
        "Có thứ mình thích và lý do."
      ],
      [
        "LISTE",
        "Kể ba điều hay của quán."
      ]
    ],
    "use": "GPR",
    "p": [
      [
        "Quán nào",
        "Mon restaurant préféré, c'est … .",
        "Quán mình thích nhất là … .",
        "Mon restaurant préféré, c'est un petit restaurant à Hanoï.",
        "Quán mình thích nhất là một quán nhỏ ở Hà Nội."
      ],
      [
        "Nhất là",
        "J'aime surtout … .",
        "Mình thích nhất … .",
        "J'aime surtout la soupe.",
        "Mình thích nhất món nước."
      ],
      [
        "Vì sao",
        "Parce que c'est … et … .",
        "Vì … và … .",
        "Parce que c'est bon et pas cher.",
        "Vì ngon và không đắt."
      ],
      [
        "Hỏi lại",
        "Et vous, … ?",
        "Còn anh chị, …?",
        "Et vous, vous aimez quel restaurant ?",
        "Còn anh chị thích quán nào?"
      ]
    ],
    "topic": "Quán cà phê, nhà hàng"
  },
  {
    "id": "b15-0",
    "ty": "role",
    "sec": 45,
    "fr": "Vous êtes dans la rue. Demandez votre chemin pour aller à la gare.",
    "vi": "Bạn đang ở ngoài đường. Hãy hỏi đường ra ga.",
    "k": [
      [
        "demandez votre chemin",
        "hỏi đường, mở bằng excusez-moi"
      ],
      [
        "pour aller à la gare",
        "nơi cần tới, cứ nói thẳng tên nơi đó"
      ]
    ],
    "h": [
      [
        "Mở lời với người lạ thế nào?",
        "Excusez-moi, madame"
      ],
      [
        "Muốn biết gì ngoài đường đi?",
        "Xa không, đi bộ mấy phút"
      ],
      [
        "Chưa hiểu thì nói gì?",
        "Nhờ nhắc lại"
      ]
    ],
    "f": [
      [
        "POLI",
        "Người lạ ngoài đường, cần chào và cảm ơn."
      ],
      [
        "MOT",
        "Từ khoá là gare, loin, à pied."
      ]
    ],
    "use": "POLI",
    "p": [
      [
        "Mở lời",
        "Excusez-moi, je cherche … .",
        "Xin lỗi, tôi tìm … .",
        "Excusez-moi, madame, je cherche la gare.",
        "Xin lỗi chị, tôi tìm nhà ga."
      ],
      [
        "Xa hay gần",
        "C'est loin … ?",
        "Có xa … không?",
        "C'est loin d'ici ?",
        "Có xa đây không?"
      ],
      [
        "Nhắc lại",
        "… , c'est ça ?",
        "… , đúng không ạ?",
        "Je tourne à gauche, c'est ça ?",
        "Tôi rẽ trái, đúng không ạ?"
      ],
      [
        "Cảm ơn",
        "Merci beaucoup, … !",
        "Cảm ơn nhiều, …!",
        "Merci beaucoup, bonne journée !",
        "Cảm ơn nhiều, chúc một ngày tốt lành!"
      ]
    ],
    "topic": "Hỏi đường"
  },
  {
    "id": "b15-1",
    "ty": "me",
    "sec": 45,
    "fr": "Parlez de votre quartier. Expliquez comment aller de votre maison au marché.",
    "vi": "Hãy kể về khu bạn ở. Chỉ đường từ nhà bạn tới chợ.",
    "k": [
      [
        "votre quartier",
        "nói gần nhà có gì"
      ],
      [
        "de votre maison au marché",
        "đi từ đâu tới đâu, theo đúng thứ tự"
      ]
    ],
    "h": [
      [
        "Gần nhà có gì?",
        "Tiệm bánh, hiệu thuốc"
      ],
      [
        "Ra khỏi nhà đi hướng nào?",
        "Đi thẳng"
      ],
      [
        "Rẽ ở đâu, chợ cạnh cái gì?",
        "Rẽ phải, cạnh ngân hàng"
      ]
    ],
    "f": [
      [
        "TEMPS",
        "Chỉ đường là kể theo thứ tự: đầu tiên, rồi, cuối cùng."
      ],
      [
        "LISTE",
        "Kể ba chỗ gần nhà trước khi chỉ đường."
      ]
    ],
    "use": "TEMPS",
    "p": [
      [
        "Khu mình ở",
        "Dans mon quartier, il y a … .",
        "Khu mình có … .",
        "Dans mon quartier, il y a une boulangerie et une pharmacie.",
        "Khu mình có một tiệm bánh mì và một hiệu thuốc."
      ],
      [
        "Đầu tiên",
        "D'abord, vous allez … .",
        "Đầu tiên bạn đi … .",
        "D'abord, vous allez tout droit.",
        "Đầu tiên bạn đi thẳng."
      ],
      [
        "Rồi",
        "Ensuite, vous tournez … .",
        "Rồi bạn rẽ … .",
        "Ensuite, vous tournez à droite.",
        "Rồi bạn rẽ phải."
      ],
      [
        "Tới nơi",
        "Le marché est à côté de … .",
        "Chợ ở cạnh … .",
        "Le marché est à côté de la banque.",
        "Chợ ở cạnh ngân hàng."
      ]
    ],
    "topic": "Hỏi đường"
  },
  {
    "id": "b16-0",
    "ty": "role",
    "sec": 50,
    "fr": "Vous êtes à la gare. Achetez un billet de train pour ce week-end.",
    "vi": "Bạn ở ga. Hãy mua một vé tàu cho cuối tuần này.",
    "k": [
      [
        "achetez un billet",
        "dùng je voudrais"
      ],
      [
        "pour ce week-end",
        "cần nói ngày đi và ngày về"
      ]
    ],
    "h": [
      [
        "Đi đâu, một chiều hay khứ hồi?",
        "Nice, khứ hồi"
      ],
      [
        "Đi ngày nào, về ngày nào?",
        "Thứ Bảy, Chủ nhật"
      ],
      [
        "Hỏi thêm gì?",
        "Giờ, giá, ke tàu"
      ]
    ],
    "f": [
      [
        "POLI",
        "Mua vé ở quầy là một lượt đủ chào, cần gì, cảm ơn."
      ],
      [
        "MOT",
        "Các từ khoá: heure, prix, quai."
      ]
    ],
    "use": "POLI",
    "p": [
      [
        "Bonjour",
        "Bonjour, je voudrais … pour … .",
        "Chào anh chị, cho tôi … đi … .",
        "Bonjour, je voudrais un aller-retour pour Nice.",
        "Chào anh chị, cho tôi một vé khứ hồi đi Nice."
      ],
      [
        "Ngày đi, ngày về",
        "Je pars … et je reviens … .",
        "Tôi đi … và về … .",
        "Je pars samedi et je reviens dimanche.",
        "Tôi đi thứ Bảy và về Chủ nhật."
      ],
      [
        "Giờ",
        "Il y a un train à … ?",
        "Có chuyến nào lúc … không?",
        "Il y a un train à neuf heures ?",
        "Có chuyến nào lúc chín giờ không?"
      ],
      [
        "Giá",
        "C'est combien, … ?",
        "Bao nhiêu, …?",
        "C'est combien, s'il vous plaît ?",
        "Bao nhiêu ạ?"
      ],
      [
        "Cảm ơn",
        "Merci, … .",
        "Cảm ơn, … .",
        "Merci, au revoir.",
        "Cảm ơn, tạm biệt."
      ]
    ],
    "topic": "Đi lại và du lịch"
  },
  {
    "id": "b16-1",
    "ty": "me",
    "sec": 45,
    "fr": "Parlez de vos prochaines vacances. Où, quand et avec qui ?",
    "vi": "Hãy kể về kỳ nghỉ tới của bạn. Ở đâu, khi nào và với ai?",
    "k": [
      [
        "prochaines vacances",
        "kỳ nghỉ sắp tới"
      ],
      [
        "où, quand et avec qui",
        "ba câu hỏi, trả lời đủ ba"
      ]
    ],
    "h": [
      [
        "Đi đâu?",
        "Đà Nẵng"
      ],
      [
        "Khi nào, bằng gì?",
        "Tháng Bảy, máy bay"
      ],
      [
        "Đi với ai, làm gì?",
        "Với gia đình, tắm biển"
      ]
    ],
    "f": [
      [
        "FICHE",
        "Đề có sẵn ba ô: ở đâu, khi nào, với ai."
      ],
      [
        "GPR",
        "Thêm lý do vì sao thích nơi đó."
      ]
    ],
    "use": "FICHE",
    "p": [
      [
        "Khi nào",
        "En … , je pars … .",
        "Vào … mình đi … .",
        "En juillet, je pars en vacances.",
        "Tháng Bảy mình đi nghỉ."
      ],
      [
        "Ở đâu, bằng gì",
        "Je vais à … en … .",
        "Mình đi … bằng … .",
        "Je vais à Da Nang en avion.",
        "Mình đi Đà Nẵng bằng máy bay."
      ],
      [
        "Với ai",
        "Je pars avec … .",
        "Mình đi với … .",
        "Je pars avec ma famille.",
        "Mình đi với gia đình."
      ],
      [
        "Vì sao",
        "J'aime cette ville parce que … .",
        "Mình thích thành phố này vì … .",
        "J'aime cette ville parce que la mer est belle.",
        "Mình thích thành phố này vì biển đẹp."
      ]
    ],
    "topic": "Đi lại và du lịch"
  },
  {
    "id": "b17-0",
    "ty": "me",
    "sec": 45,
    "fr": "Qu'est-ce que vous faites pendant votre temps libre ?",
    "vi": "Lúc rảnh bạn làm gì?",
    "k": [
      [
        "temps libre",
        "lúc rảnh, không phải thời tiết"
      ],
      [
        "qu'est-ce que vous faites",
        "trả lời bằng động từ: je joue, je fais, je lis"
      ]
    ],
    "h": [
      [
        "Lúc rảnh hay làm gì nhất?",
        "Bơi"
      ],
      [
        "Bao lâu một lần, với ai?",
        "Hai lần một tuần, với bạn"
      ],
      [
        "Trời mưa thì sao?",
        "Ở nhà đọc sách"
      ]
    ],
    "f": [
      [
        "GPR",
        "Một sở thích chính, rồi lý do."
      ],
      [
        "MAIS",
        "Trời đẹp một kiểu, trời mưa một kiểu."
      ]
    ],
    "use": "GPR",
    "p": [
      [
        "Sở thích",
        "Pendant mon temps libre, j'aime … .",
        "Lúc rảnh mình thích … .",
        "Pendant mon temps libre, j'aime nager.",
        "Lúc rảnh mình thích bơi."
      ],
      [
        "Bao lâu một lần",
        "Je … … fois par semaine.",
        "Mình … … lần một tuần.",
        "Je nage deux fois par semaine.",
        "Mình bơi hai lần một tuần."
      ],
      [
        "Vì sao",
        "J'aime ça parce que c'est … .",
        "Mình thích vì nó … .",
        "J'aime ça parce que c'est bon pour la santé.",
        "Mình thích vì nó tốt cho sức khoẻ."
      ],
      [
        "Trời mưa",
        "Quand il pleut, je … .",
        "Khi trời mưa, mình … .",
        "Quand il pleut, je lis.",
        "Khi trời mưa, mình đọc sách."
      ]
    ],
    "topic": "Thời tiết và lúc rảnh"
  },
  {
    "id": "b17-1",
    "ty": "ask",
    "sec": 45,
    "fr": "Posez des questions avec ces mots : sport, week-end, musique, été.",
    "vi": "Hãy đặt câu hỏi với các từ này: thể thao, cuối tuần, âm nhạc, mùa hè.",
    "k": [
      [
        "sport",
        "hỏi bao lâu một lần"
      ],
      [
        "été",
        "hỏi đi đâu, làm gì vào mùa hè"
      ]
    ],
    "h": [
      [
        "Với sport hỏi gì?",
        "Có tập thể thao không"
      ],
      [
        "Với week-end hỏi gì?",
        "Cuối tuần làm gì"
      ],
      [
        "Nghe xong đáp gì?",
        "Moi aussi !"
      ]
    ],
    "f": [
      [
        "MOT",
        "Đúng dạng phần hai của DELF A1."
      ],
      [
        "REL",
        "Nghe trả lời xong, nói thêm một câu về mình."
      ]
    ],
    "use": "MOT",
    "p": [
      [
        "Sport",
        "Vous faites … ?",
        "Anh chị có tập … không?",
        "Vous faites du sport ?",
        "Anh chị có tập thể thao không?"
      ],
      [
        "Week-end",
        "Qu'est-ce que vous faites … ?",
        "Anh chị làm gì …?",
        "Qu'est-ce que vous faites le week-end ?",
        "Cuối tuần anh chị làm gì?"
      ],
      [
        "Musique",
        "Quelle musique … ?",
        "Nhạc gì …?",
        "Quelle musique est-ce que vous aimez ?",
        "Anh chị thích nhạc gì?"
      ],
      [
        "Été",
        "Où est-ce que vous allez … ?",
        "Anh chị đi đâu …?",
        "Où est-ce que vous allez en été ?",
        "Mùa hè anh chị đi đâu?"
      ],
      [
        "Đáp lại",
        "Ah, … !",
        "À, …!",
        "Ah, moi aussi !",
        "À, mình cũng vậy!"
      ]
    ],
    "topic": "Thời tiết và lúc rảnh"
  },
  {
    "id": "b18-0",
    "ty": "role",
    "sec": 50,
    "fr": "Invitez un ami au restaurant. Il ne peut pas venir ce jour-là.",
    "vi": "Hãy mời một người bạn đi ăn nhà hàng. Hôm đó bạn ấy không đi được.",
    "k": [
      [
        "invitez un ami",
        "bạn bè nên dùng tu"
      ],
      [
        "il ne peut pas venir",
        "cần chuẩn bị sẵn một ngày khác"
      ]
    ],
    "h": [
      [
        "Mời khi nào, ở đâu?",
        "Thứ Bảy, quán Ý"
      ],
      [
        "Bạn từ chối thì đáp gì?",
        "Không sao"
      ],
      [
        "Đề nghị ngày nào khác?",
        "Chủ nhật"
      ]
    ],
    "f": [
      [
        "APPEL",
        "Gọi bạn: chào, chuyện chính, hẹn gặp."
      ],
      [
        "REL",
        "Nghe từ chối thì đáp lại rồi mới đề nghị tiếp."
      ]
    ],
    "use": "APPEL",
    "p": [
      [
        "Chào",
        "Salut … ! Ça va ?",
        "Chào …! Khoẻ không?",
        "Salut Hugo ! Ça va ?",
        "Chào Hugo! Khoẻ không?"
      ],
      [
        "Mời",
        "Tu veux … samedi ?",
        "Thứ Bảy bạn muốn … không?",
        "Tu veux aller au restaurant samedi ?",
        "Thứ Bảy bạn muốn đi nhà hàng không?"
      ],
      [
        "Đáp lại",
        "Ce n'est pas grave ! … ?",
        "Không sao! …?",
        "Ce n'est pas grave ! Tu es libre dimanche ?",
        "Không sao! Chủ nhật bạn rảnh không?"
      ],
      [
        "Hẹn",
        "Super ! On se retrouve à … .",
        "Tuyệt! Mình gặp nhau lúc … .",
        "Super ! On se retrouve à dix-neuf heures.",
        "Tuyệt! Mình gặp nhau lúc 19 giờ."
      ],
      [
        "Kết",
        "À … !",
        "Hẹn …!",
        "À dimanche !",
        "Hẹn Chủ nhật!"
      ]
    ],
    "topic": "Rủ rê và kế hoạch"
  },
  {
    "id": "b18-1",
    "ty": "me",
    "sec": 45,
    "fr": "Qu'est-ce que vous allez faire le week-end prochain ?",
    "vi": "Cuối tuần tới bạn sẽ làm gì?",
    "k": [
      [
        "vous allez faire",
        "trả lời bằng je vais và một động từ"
      ],
      [
        "le week-end prochain",
        "cuối tuần tới, có thể chia thứ Bảy và Chủ nhật"
      ]
    ],
    "h": [
      [
        "Thứ Bảy làm gì?",
        "Đi chợ, nấu ăn"
      ],
      [
        "Chủ nhật làm gì, với ai?",
        "Thăm ông bà"
      ],
      [
        "Có việc gì phải làm?",
        "Làm bài tập"
      ]
    ],
    "f": [
      [
        "TEMPS",
        "Kể theo thứ tự thứ Bảy rồi Chủ nhật."
      ],
      [
        "MAIS",
        "Việc muốn làm đặt cạnh việc phải làm."
      ]
    ],
    "use": "TEMPS",
    "p": [
      [
        "Thứ Bảy",
        "Samedi, je vais … .",
        "Thứ Bảy mình sẽ … .",
        "Samedi, je vais faire les courses.",
        "Thứ Bảy mình sẽ đi mua đồ."
      ],
      [
        "Sau đó",
        "Ensuite, je vais … avec … .",
        "Sau đó mình sẽ … với … .",
        "Ensuite, je vais dîner avec des amis.",
        "Sau đó mình sẽ ăn tối với bạn."
      ],
      [
        "Chủ nhật",
        "Dimanche, on va … .",
        "Chủ nhật nhà mình sẽ … .",
        "Dimanche, on va visiter un musée.",
        "Chủ nhật nhà mình sẽ đi bảo tàng."
      ],
      [
        "Phải làm",
        "Mais je dois aussi … .",
        "Nhưng mình cũng phải … .",
        "Mais je dois aussi étudier.",
        "Nhưng mình cũng phải học bài."
      ]
    ],
    "topic": "Rủ rê và kế hoạch"
  },
  {
    "id": "b19-0",
    "ty": "role",
    "sec": 50,
    "fr": "Vous êtes malade. Téléphonez pour prendre rendez-vous.",
    "vi": "Bạn bị ốm. Hãy gọi điện đặt lịch khám.",
    "k": [
      [
        "vous êtes malade",
        "cần nói đau ở đâu"
      ],
      [
        "prendre rendez-vous",
        "cần ngày và giờ"
      ]
    ],
    "h": [
      [
        "Đau ở đâu?",
        "Họng và đầu"
      ],
      [
        "Rảnh lúc nào?",
        "Chiều nay"
      ],
      [
        "Giờ được đề nghị không hợp thì sao?",
        "Hỏi giờ khác"
      ]
    ],
    "f": [
      [
        "POLI",
        "Nói với phòng khám qua điện thoại, cần lịch sự."
      ],
      [
        "REL",
        "Người kia hỏi thêm, trả lời ngắn rồi hỏi giờ."
      ]
    ],
    "use": "POLI",
    "p": [
      [
        "Bonjour",
        "Bonjour, je voudrais … .",
        "Chào anh chị, tôi muốn … .",
        "Bonjour, madame, je voudrais un rendez-vous.",
        "Chào chị, tôi muốn đặt lịch hẹn."
      ],
      [
        "Bị sao",
        "J'ai mal … .",
        "Tôi đau … .",
        "J'ai mal à la gorge et j'ai de la fièvre.",
        "Tôi đau họng và bị sốt."
      ],
      [
        "Lúc nào",
        "Vous êtes libre … ?",
        "Anh chị có trống … không?",
        "Vous êtes libre cet après-midi ?",
        "Chiều nay có trống không ạ?"
      ],
      [
        "Đồng ý",
        "… , c'est parfait.",
        "… , tốt quá.",
        "Seize heures, c'est parfait.",
        "16 giờ, tốt quá."
      ],
      [
        "Cảm ơn",
        "Merci, … .",
        "Cảm ơn, … .",
        "Merci beaucoup, au revoir.",
        "Cảm ơn nhiều, tạm biệt."
      ]
    ],
    "topic": "Sức khoẻ và tả người"
  },
  {
    "id": "b19-1",
    "ty": "me",
    "sec": 45,
    "fr": "Décrivez votre meilleur ami ou votre meilleure amie.",
    "vi": "Hãy tả người bạn thân nhất của bạn.",
    "k": [
      [
        "décrivez",
        "tả: dáng, tóc, tính"
      ],
      [
        "meilleur ami ou meilleure amie",
        "chọn một người, giữ il hoặc elle tới hết"
      ]
    ],
    "h": [
      [
        "Tên gì, trông thế nào?",
        "Lan, cao, tóc dài"
      ],
      [
        "Tính ra sao?",
        "Vui, tử tế"
      ],
      [
        "Hai người hay làm gì?",
        "Đi cà phê"
      ]
    ],
    "f": [
      [
        "PRES",
        "Giới thiệu người khác, chỉ thêm phần dáng và tính."
      ],
      [
        "LISTE",
        "Ba nét: dáng, tóc, tính."
      ]
    ],
    "use": "PRES",
    "p": [
      [
        "Tên",
        "Ma meilleure amie s'appelle … .",
        "Bạn thân của mình tên là … .",
        "Ma meilleure amie s'appelle Lan.",
        "Bạn thân của mình tên là Lan."
      ],
      [
        "Dáng, tóc",
        "Elle est … et elle a les cheveux … .",
        "Bạn ấy … và tóc … .",
        "Elle est grande et elle a les cheveux longs.",
        "Bạn ấy cao và tóc dài."
      ],
      [
        "Tính",
        "Elle est … et … .",
        "Bạn ấy … và … .",
        "Elle est drôle et gentille.",
        "Bạn ấy vui tính và tử tế."
      ],
      [
        "Cùng nhau",
        "Ensemble, on … .",
        "Tụi mình cùng … .",
        "Ensemble, on va souvent au café.",
        "Tụi mình hay đi cà phê cùng nhau."
      ]
    ],
    "topic": "Sức khoẻ và tả người"
  },
  {
    "id": "b20-0",
    "ty": "me",
    "sec": 60,
    "fr": "Présentez-vous : votre nom, votre ville, votre famille, votre travail, vos goûts.",
    "vi": "Hãy giới thiệu bản thân: tên, thành phố, gia đình, công việc, sở thích.",
    "k": [
      [
        "présentez-vous",
        "phần mở đầu của bài thi nói, khoảng một phút"
      ],
      [
        "vos goûts",
        "thứ bạn thích và không thích"
      ]
    ],
    "h": [
      [
        "Tên, ở đâu?",
        "Mai, Huế"
      ],
      [
        "Nhà có ai, làm nghề gì?",
        "Bốn người, giáo viên"
      ],
      [
        "Thích gì, vì sao?",
        "Nấu ăn, vì vui"
      ]
    ],
    "f": [
      [
        "FICHE",
        "Đề cho sẵn năm ô, đi từng ô."
      ],
      [
        "GPR",
        "Dùng cho ô cuối: thích gì, vì sao."
      ]
    ],
    "use": "FICHE",
    "p": [
      [
        "Tên, thành phố",
        "Je m'appelle … et j'habite à … .",
        "Mình tên là … và mình ở … .",
        "Je m'appelle My et j'habite à Hué.",
        "Mình tên là My và mình ở Huế."
      ],
      [
        "Gia đình",
        "Dans ma famille, il y a … personnes.",
        "Nhà mình có … người.",
        "Dans ma famille, il y a quatre personnes.",
        "Nhà mình có bốn người."
      ],
      [
        "Công việc",
        "Je suis … et je travaille … .",
        "Mình là … và làm ở … .",
        "Je suis professeure et je travaille dans une école.",
        "Mình là giáo viên và làm ở một trường học."
      ],
      [
        "Sở thích",
        "J'aime … parce que … .",
        "Mình thích … vì … .",
        "J'aime cuisiner parce que c'est amusant.",
        "Mình thích nấu ăn vì nó vui."
      ],
      [
        "Không thích",
        "Mais je n'aime pas … .",
        "Nhưng mình không thích … .",
        "Mais je n'aime pas le froid.",
        "Nhưng mình không thích trời lạnh."
      ]
    ],
    "topic": "Ôn tập và thi thử A1"
  },
  {
    "id": "b20-1",
    "ty": "role",
    "sec": 60,
    "fr": "Vous êtes dans un magasin. Vous voulez acheter un cadeau pour un ami.",
    "vi": "Bạn ở cửa hàng. Bạn muốn mua một món quà cho bạn mình.",
    "k": [
      [
        "un cadeau pour un ami",
        "nói người đó thích gì để được gợi ý"
      ],
      [
        "vous voulez acheter",
        "cần hỏi giá, hỏi màu, rồi trả tiền"
      ]
    ],
    "h": [
      [
        "Bạn mình thích gì?",
        "Đọc sách, cà phê"
      ],
      [
        "Hỏi gì về món đồ?",
        "Giá, màu"
      ],
      [
        "Chọn rồi thì nói gì?",
        "Je prends …"
      ]
    ],
    "f": [
      [
        "POLI",
        "Giao tiếp ở cửa hàng, phần ba của DELF A1."
      ],
      [
        "MOT",
        "Từ khoá: prix, couleur, cadeau."
      ]
    ],
    "use": "POLI",
    "p": [
      [
        "Bonjour",
        "Bonjour, je cherche … .",
        "Chào anh chị, tôi tìm … .",
        "Bonjour, je cherche un cadeau pour un ami.",
        "Chào anh chị, tôi tìm một món quà cho bạn."
      ],
      [
        "Sở thích của bạn",
        "Il aime … .",
        "Anh ấy thích … .",
        "Il aime le café et les livres.",
        "Anh ấy thích cà phê và sách."
      ],
      [
        "Hỏi giá",
        "… , ça coûte combien ?",
        "… giá bao nhiêu?",
        "Cette tasse, ça coûte combien ?",
        "Cái tách này giá bao nhiêu?"
      ],
      [
        "Chọn",
        "Je prends … .",
        "Tôi lấy … .",
        "Je prends la tasse bleue.",
        "Tôi lấy cái tách xanh."
      ],
      [
        "Cảm ơn",
        "Merci, … !",
        "Cảm ơn, …!",
        "Merci, bonne journée !",
        "Cảm ơn, chúc một ngày tốt lành!"
      ]
    ],
    "topic": "Ôn tập và thi thử A1"
  }
];
