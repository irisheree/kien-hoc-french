/* Dữ liệu bổ sung cho khu Luyện tập DELF A1:
 - VERBS_A1: 10 động từ cốt lõi cần thuộc ở A1
 - WRITE_A1: 6 đề viết 40–50 từ chuẩn DELF A1 (có gợi ý, bài mẫu, dịch)
 - ASK_CARDS: 24 thẻ từ khoá chuẩn DELF A1 phần 2 (Échange d'informations) */

const VERBS_A1 = [
  {
    v: 'être',
    vi: 'là, ở (trạng thái, nghề, quốc tịch)',
    c: ['je suis', 'tu es', 'il / elle est', 'nous sommes', 'vous êtes', 'ils / elles sont'],
    ex: ['Je suis vietnamien.', 'Nous sommes à Paris.'],
  },
  {
    v: 'avoir',
    vi: 'có (tuổi, sở hữu, đau ở đâu)',
    c: ["j'ai", 'tu as', 'il / elle a', 'nous avons', 'vous avez', 'ils / elles ont'],
    ex: ["J'ai vingt-cinq ans.", "J'ai mal à la tête."],
  },
  {
    v: 'aller',
    vi: 'đi (địa điểm, hỏi thăm, tương lai gần)',
    c: ['je vais', 'tu vas', 'il / elle va', 'nous allons', 'vous allez', 'ils / elles vont'],
    ex: ['Je vais au travail.', 'Demain, je vais visiter un musée.'],
  },
  {
    v: 'faire',
    vi: 'làm (hoạt động, thể thao, thời tiết)',
    c: ['je fais', 'tu fais', 'il / elle fait', 'nous faisons', 'vous faites', 'ils / elles font'],
    ex: ['Il fait beau.', 'Je fais du sport le dimanche.'],
  },
  {
    v: 'vouloir',
    vi: 'muốn (lịch sự: je voudrais)',
    c: ['je veux', 'tu veux', 'il / elle veut', 'nous voulons', 'vous voulez', 'ils / elles veulent'],
    ex: ["Je voudrais un café, s'il vous plaît.", 'Tu veux venir ?'],
  },
  {
    v: 'pouvoir',
    vi: 'có thể (xin phép, hỏi khả năng)',
    c: ['je peux', 'tu peux', 'il / elle peut', 'nous pouvons', 'vous pouvez', 'ils / elles peuvent'],
    ex: ["Vous pouvez répéter, s'il vous plaît ?", 'Désolé, je ne peux pas.'],
  },
  {
    v: 'devoir',
    vi: 'phải (nghĩa vụ, lý do từ chối)',
    c: ['je dois', 'tu dois', 'il / elle doit', 'nous devons', 'vous devez', 'ils / elles doivent'],
    ex: ['Je dois travailler samedi.', 'Nous devons partir tôt.'],
  },
  {
    v: 'prendre',
    vi: 'lấy, dùng món, đi phương tiện',
    c: ['je prends', 'tu prends', 'il / elle prend', 'nous prenons', 'vous prenez', 'ils / elles prennent'],
    ex: ['Je prends le métro.', 'Vous prenez un dessert ?'],
  },
  {
    v: 'venir',
    vi: 'đến, từ đâu tới',
    c: ['je viens', 'tu viens', 'il / elle vient', 'nous venons', 'vous venez', 'ils / elles viennent'],
    ex: ['Je viens du Vietnam.', 'Tu viens chez moi ?'],
  },
  {
    v: 'partir',
    vi: 'rời đi, khởi hành',
    c: ['je pars', 'tu pars', 'il / elle part', 'nous partons', 'vous partez', 'ils / elles partent'],
    ex: ['Le train part à dix heures.', 'Je pars en vacances demain.'],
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
