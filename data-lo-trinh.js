/* Lộ trình 22 tuần (132 ngày cốt lõi), mỗi tuần 6 ngày, mỗi ngày 30 phút (66 giờ học chủ động trên trang + nghe mở rộng ~30 giờ ≈ 96 giờ chuẩn A1).
 Câu tiếng Pháp viết với dấu ' thẳng, trang tự đổi khi hiện. */
/* w: từ mục nào tới mục nào của WEEKS */
const STAGES = [
  { n: 'Phát âm', w: [1, 1], d: 'Bảng chữ cái, nguyên âm, âm mũi, phụ âm, nối âm' },
  { n: 'Làm quen', w: [2, 5], d: 'Chào hỏi, nói mình là ai, gia đình, sở thích' },
  { n: 'Một ngày của tôi', w: [6, 9], d: 'Nhà ở, giờ giấc, thói quen, đồ ăn' },
  { n: 'Ra phố', w: [10, 13], d: 'Mua đồ, gọi món, hỏi đường, đi lại' },
  { n: 'Kể chuyện & Thi A1', w: [14, 17], d: 'Thời tiết, kế hoạch, sức khoẻ, ôn & thi thử DELF A1' },
];
const WEEKS = [
  {
    t: 'Nghe ra và nói được các âm',
    pron: 1,
    goal: ['Nghe ra và nói được những âm tiếng Việt không có', 'Nhìn một từ mới là đọc được gần đúng', 'Đọc trôi chảy vài cụm ngắn có nối âm'],
  },
  {
    t: 'Chào hỏi và nói tên',
    goal: ['Chào, hỏi thăm, cảm ơn và tạm biệt đúng với bạn bè và người lạ', 'Nói tên, đánh vần tên và nhờ người khác nói lại'],
    words: 'Lời chào, phép lịch sự, bảng chữ cái',
    gram: "tu và vous, động từ s'appeler",
    sound: 'u và ou, chữ cuối câm, âm r',
    les: [1, 2],
  },
  {
    t: 'Nói mình là ai',
    goal: ['Nói quốc tịch, thành phố, nghề và thứ tiếng mình nói', 'Giới thiệu một người bạn'],
    words: 'Quốc tịch, nước, nghề nghiệp',
    gram: 'être, giống đực và giống cái, động từ đuôi -er, ne … pas',
    sound: 'Ba âm mũi, nối âm',
    les: [3, 4],
  },
  {
    t: 'Tuổi, số và đồ vật',
    goal: ['Nói tuổi, địa chỉ và đếm tới 69', 'Hỏi và gọi tên đồ vật quanh mình'],
    words: 'Số từ 0 đến 69, đồ dùng hằng ngày',
    gram: 'avoir, un, une, des, le, la, les, il y a',
    sound: 'Số đi với ans, ch và j',
    les: [5, 6],
  },
  {
    t: 'Gia đình và sở thích',
    goal: ['Kể về gia đình trong năm sáu câu', 'Nói thích gì, không thích gì và vì sao'],
    words: 'Người trong nhà, sở thích',
    gram: 'mon, ma, mes, aimer với danh từ và động từ, parce que',
    sound: 'eu trong deux và sœur, p và b',
    les: [7, 8],
  },
  {
    t: 'Nhà mình ở',
    goal: ['Tả nhà hoặc phòng của mình', 'Nói đồ vật nằm ở đâu'],
    gram: "il y a và il n'y a pas de, giới từ chỉ chỗ (sur, sous, dans, devant, derrière), vị trí của tính từ",
    sound: 'ai và è trong chaise, mère',
    les: [9],
    say: [
      ["J'habite dans un petit appartement.", 'Mình ở trong một căn hộ nhỏ.'],
      ['Il y a un lit et une table dans ma chambre.', 'Trong phòng mình có một cái giường và một cái bàn.'],
      ['La cuisine est à côté de ma chambre.', 'Bếp ở cạnh phòng mình.'],
    ],
    do: ['Vẽ sơ đồ nhà rồi viết 5 câu tả', 'Cầm điện thoại đi quanh phòng, chỉ tới đâu gọi tên và nói chỗ của nó tới đó'],
  },
  {
    t: 'Giờ, ngày và tháng',
    goal: ['Hỏi và nói giờ, ngày, tháng', 'Hẹn được một giờ cụ thể'],
    gram: 'Il est … heures, à với giờ, le với ngày, faire',
    sound: 'Nối âm với heures: deux heures, neuf heures',
    les: [10],
    say: [
      ['Quelle heure est-il ?', 'Mấy giờ rồi?'],
      ['Il est neuf heures et demie.', 'Chín giờ rưỡi.'],
      ['Le cours commence lundi à dix heures.', 'Lớp bắt đầu thứ Hai lúc mười giờ.'],
    ],
    do: ['Viết lịch tuần của bạn bằng tiếng Pháp, mỗi ngày một việc kèm giờ', 'Nói lịch một tuần của bạn: ngày nào, mấy giờ, làm gì'],
  },
  {
    t: 'Một ngày của tôi',
    goal: ['Kể một ngày bình thường theo giờ', 'Hỏi người khác thường làm gì'],
    gram: 'Động từ phản thân (je me lève), prendre, finir, từ nối theo thời gian',
    sound: 'e câm trong je me lève',
    les: [11],
    say: [
      ['Je me lève à six heures et demie.', 'Mình dậy lúc sáu giờ rưỡi.'],
      ['Ensuite, je prends une douche.', 'Sau đó mình tắm.'],
      ['Le soir, je me couche à onze heures.', 'Buổi tối mình đi ngủ lúc mười một giờ.'],
    ],
    do: ['Viết một ngày của bạn trong 6 câu, câu nào cũng có giờ', "Kể một ngày của bạn trong 45 giây, dùng d'abord, ensuite, après"],
  },
  {
    t: 'Đồ ăn hằng ngày',
    goal: ['Nói mình ăn gì, uống gì trong ngày', 'Nói lượng: một ít, một ký, không có'],
    gram: "du, de la, de l', des, đổi thành pas de khi phủ định, manger, boire",
    sound: 'oi trong boire, trois',
    les: [12],
    say: [
      ['Le matin, je mange du pain et je bois du café.', 'Buổi sáng mình ăn bánh mì và uống cà phê.'],
      ['Je ne mange pas de viande.', 'Mình không ăn thịt.'],
      ["Qu'est-ce que tu manges à midi ?", 'Buổi trưa bạn ăn gì?'],
    ],
    do: ['Viết ba bữa ăn của một ngày, mỗi bữa hai câu', 'Kể ba bữa ăn của một ngày bình thường trong 45 giây'],
  },
  {
    t: 'Đi chợ, mua quần áo',
    goal: ['Hỏi giá, hỏi cỡ, hỏi màu và trả tiền', 'Nghe được giá tiền tới 100 euro'],
    gram: 'Số từ 70 đến 1000, ce, cet, cette, ces, je voudrais, un kilo de',
    sound: 'soixante-dix, quatre-vingts',
    les: [13],
    say: [
      ["C'est combien ?", 'Bao nhiêu tiền?'],
      ["Je voudrais un kilo de tomates, s'il vous plaît.", 'Cho tôi một ký cà chua ạ.'],
      ['Cette chemise bleue coûte trente euros.', 'Cái áo sơ mi xanh này giá ba mươi euro.'],
    ],
    do: ['Viết một danh sách đi chợ có số lượng, kèm hai câu hỏi giá', 'Đóng vai khách mua ba món, hỏi giá từng món rồi trả tiền'],
  },
  {
    t: 'Quán cà phê, nhà hàng',
    goal: ['Gọi món, xin hoá đơn', 'Nói muốn gì, làm được gì'],
    gram: 'vouloir và pouvoir, je voudrais, on với nghĩa chúng mình',
    sound: 'eu trong je veux, je peux',
    les: [14],
    say: [
      ["Je voudrais un café, s'il vous plaît.", 'Cho tôi một ly cà phê ạ.'],
      ["On peut avoir l'addition ?", 'Cho chúng tôi xin hoá đơn được không?'],
      ['Vous prenez un dessert ?', 'Quý khách dùng món tráng miệng không?'],
    ],
    do: ['Viết thực đơn của quán bạn thích bằng tiếng Pháp', 'Đóng vai khách ở quán, từ lúc chào tới lúc trả tiền, trong 1 phút'],
  },
  {
    t: 'Hỏi đường',
    goal: ['Hỏi chỗ và hiểu lời chỉ đường ngắn', 'Chỉ đường tới một nơi gần nhà'],
    gram: 'aller, à với le thành au, câu mệnh lệnh (tournez, continuez)',
    sound: 'gauche và droite',
    les: [15],
    say: [
      ['Excusez-moi, où est la gare ?', 'Xin lỗi, nhà ga ở đâu ạ?'],
      ['Continuez tout droit, puis tournez à gauche.', 'Đi thẳng rồi rẽ trái.'],
      ['La pharmacie est près de la boulangerie.', 'Hiệu thuốc ở gần tiệm bánh mì.'],
    ],
    do: ['Vẽ bản đồ từ nhà tới chợ và viết lời chỉ đường', 'Nhìn bản đồ đó và chỉ đường cho một du khách trong 45 giây'],
  },
  {
    t: 'Đi lại và du lịch',
    goal: ['Nói đi bằng gì, tới nước nào', 'Mua một tấm vé'],
    gram: 'en, au, aux với tên nước, à với thành phố, en với xe cộ, venir de, partir',
    sound: 'Nối âm với en: en avion, en Italie',
    les: [16],
    say: [
      ['Je vais au travail à vélo.', 'Mình đi làm bằng xe đạp.'],
      ['Je voudrais un aller-retour pour Lyon.', 'Tôi muốn mua một vé khứ hồi đi Lyon.'],
      ['Cet été, on va en Italie.', 'Hè này chúng mình đi Ý.'],
    ],
    do: ['Viết một bưu thiếp 5 câu từ nơi bạn muốn đi chơi', 'Đóng vai khách mua vé tàu: nơi đến, ngày, giờ, giá'],
  },
  {
    t: 'Thời tiết và lúc rảnh',
    goal: ['Nói thời tiết hôm nay', 'Kể lúc rảnh làm gì, bao lâu một lần'],
    gram: 'faire du, jouer au (thể thao), jouer du (nhạc cụ), chỗ đứng của souvent, parfois',
    sound: 'il pleut, il fait',
    les: [17],
    say: [
      ["Il fait beau aujourd'hui.", 'Hôm nay trời đẹp.'],
      ['Je joue au football le dimanche.', 'Chủ nhật mình đá bóng.'],
      ['Quand il pleut, je reste à la maison.', 'Khi trời mưa, mình ở nhà.'],
    ],
    do: ['Viết thời tiết cả tuần, mỗi ngày một câu, kèm việc bạn làm', 'Nói 45 giây về cuối tuần lý tưởng của bạn'],
  },
  {
    t: 'Rủ rê và kế hoạch',
    goal: ['Mời, nhận lời, từ chối cho lịch sự', 'Nói mình sắp làm gì'],
    gram: 'aller với động từ (je vais partir), devoir',
    sound: 'Lên giọng khi hỏi, xuống giọng khi kể',
    les: [18],
    say: [
      ['Tu es libre samedi soir ?', 'Tối thứ Bảy bạn rảnh không?'],
      ['Désolé, je ne peux pas. Je dois travailler.', 'Tiếc quá, mình không đi được. Mình phải làm việc.'],
      ['Demain, je vais visiter un musée.', 'Ngày mai mình sẽ đi thăm một bảo tàng.'],
    ],
    do: ['Viết tin nhắn mời bạn đi ăn sinh nhật: ngày, giờ, nơi', 'Gọi điện giả vờ: rủ, bị từ chối, đổi sang ngày khác'],
  },
  {
    t: 'Sức khoẻ và tả người',
    goal: ['Nói đau ở đâu và đặt lịch khám', 'Tả một người: dáng, tóc, tính'],
    gram: 'avoir mal à (au, à la, aux), il faut với động từ, tính từ theo giống và số',
    sound: 'gentil và gentille, cheveux',
    les: [19],
    say: [
      ["J'ai mal à la tête.", 'Mình đau đầu.'],
      ["Je voudrais un rendez-vous, s'il vous plaît.", 'Tôi muốn đặt một cuộc hẹn ạ.'],
      ['Il est grand et il a les cheveux courts.', 'Anh ấy cao và tóc ngắn.'],
    ],
    do: ['Tả một người trong nhà bằng 6 câu', 'Gọi điện đặt lịch khám: chào, lý do, ngày, giờ, cảm ơn'],
  },
  {
    t: 'Ôn tập và thi thử A1',
    goal: ['Làm thử đủ bốn phần theo dạng bài DELF A1', 'Biết phần nào cần học thêm trước khi lên A2'],
    gram: 'Ôn être, avoir, aller, faire, câu hỏi và câu phủ định',
    sound: 'Ôn u và ou, ba âm mũi, nối âm',
    les: [20],
    say: [
      ["Est-ce que vous pouvez répéter, s'il vous plaît ?", 'Anh chị nhắc lại được không ạ?'],
      ['Je ne comprends pas la question.', 'Tôi không hiểu câu hỏi.'],
      ['Est-ce que vous avez des frères et sœurs ?', 'Anh chị có anh chị em không?'],
    ],
    do: ['Điền một tờ khai tự kẻ rồi viết một bưu thiếp khoảng 40 từ', 'Thi thử nói ở tab Luyện nói: một đề về mình, một đề đặt câu hỏi, một đề đóng vai'],
  },
];
/* Mười hai ngày phát âm. am: thẻ âm của ngày, w: câu để nhại, p: thẻ âm góp cặp cho phần nghe rồi chọn */
const PD = [
  {
    n: 'Bảng chữ cái',
    abc: 1,
    am: [],
    w: [
      ['Bonjour !', 'Xin chào!'],
      ['Salut !', 'Chào!'],
      ['Ça va ?', 'Khoẻ không?'],
      ['Oui.', 'Vâng.'],
      ['Non.', 'Không.'],
      ['Merci.', 'Cảm ơn.'],
      ['Au revoir.', 'Tạm biệt.'],
      ['À demain !', 'Hẹn mai gặp!'],
    ],
  },
  {
    n: 'é và è',
    am: ['e', 'ɛ'],
    w: [
      ['un café', 'một ly cà phê'],
      ['le thé', 'trà'],
      ['la télé', 'cái ti vi'],
      ['le lait', 'sữa'],
      ['une mère', 'người mẹ'],
      ['un père', 'người cha'],
      ['une fenêtre', 'cửa sổ'],
      ['parler', 'nói'],
    ],
  },
  {
    n: 'o khép và o mở',
    am: ['o', 'ɔ'],
    w: [
      ['un vélo', 'xe đạp'],
      ['un stylo', 'cây bút'],
      ["l'eau", 'nước'],
      ['beau', 'đẹp'],
      ['un hôtel', 'khách sạn'],
      ['une pomme', 'quả táo'],
      ['une porte', 'cánh cửa'],
      ['alors', 'vậy thì'],
    ],
  },
  {
    n: 'u và ou',
    am: ['y', 'u'],
    w: [
      ['tu', 'bạn'],
      ['vous', 'anh chị, các bạn'],
      ['une rue', 'con đường'],
      ['une roue', 'bánh xe'],
      ['du sucre', 'đường'],
      ['la musique', 'âm nhạc'],
      ['tout', 'tất cả'],
      ['Salut, tu vas où ?', 'Chào, bạn đi đâu đấy?'],
    ],
  },
  {
    n: 'eu, œu và e ngắn',
    am: ['ø', 'œ', 'ə'],
    w: [
      ['deux', 'hai'],
      ['un peu', 'một chút'],
      ['bleu', 'xanh dương'],
      ['une sœur', 'chị, em gái'],
      ['neuf heures', 'chín giờ'],
      ['le', 'cái (giống đực)'],
      ['je veux', 'mình muốn'],
      ['un petit peu', 'một chút xíu'],
    ],
  },
  {
    n: 'Ôn nguyên âm, chữ cuối câm',
    am: ['Chữ cuối thường câm', 'Có e ở sau thì phụ âm đọc ra'],
    p: ['y', 'u', 'ø', 'e', 'Có e ở sau thì phụ âm đọc ra'],
    w: [
      ['petit', 'nhỏ (giống đực)'],
      ['petite', 'nhỏ (giống cái)'],
      ['grand', 'to (giống đực)'],
      ['grande', 'to (giống cái)'],
      ['français', 'người Pháp (nam)'],
      ['française', 'người Pháp (nữ)'],
      ['Vous parlez français ?', 'Anh chị nói tiếng Pháp không?'],
      ['Il est tard.', 'Muộn rồi.'],
    ],
  },
  {
    n: 'an và on',
    am: ['ɑ̃', 'ɔ̃'],
    w: [
      ['un enfant', 'một đứa trẻ'],
      ['la France', 'nước Pháp'],
      ['enchanté', 'hân hạnh'],
      ['les vacances', 'kỳ nghỉ'],
      ['non', 'không'],
      ['une maison', 'ngôi nhà'],
      ['bonsoir', 'chào buổi tối'],
      ['On mange ?', 'Mình ăn nhé?'],
    ],
  },
  {
    n: 'in, rồi cả ba âm mũi',
    am: ['ɛ̃'],
    p: ['ɑ̃', 'ɔ̃', 'ɛ̃'],
    w: [
      ['le pain', 'bánh mì'],
      ['le matin', 'buổi sáng'],
      ['demain', 'ngày mai'],
      ['vingt', 'hai mươi'],
      ['la main', 'bàn tay'],
      ['un vin', 'rượu vang'],
      ['mon cousin', 'anh em họ của mình'],
      ['un bon vin blanc', 'một ly vang trắng ngon'],
    ],
  },
  {
    n: 'r và g',
    am: ['ʁ', 'ɡ'],
    w: [
      ['merci', 'cảm ơn'],
      ['rouge', 'màu đỏ'],
      ['au revoir', 'tạm biệt'],
      ['la gare', 'nhà ga'],
      ['un garçon', 'cậu bé'],
      ['une guitare', 'đàn ghi-ta'],
      ['à gauche', 'bên trái'],
      ['Je regarde un film.', 'Mình xem phim.'],
    ],
  },
  {
    n: 'ch, j và p',
    am: ['ʃ', 'ʒ', 'p'],
    w: [
      ['un chat', 'con mèo'],
      ['une chaise', 'cái ghế'],
      ['je cherche', 'mình tìm'],
      ['un jour', 'một ngày'],
      ['je mange', 'mình ăn'],
      ['un père', 'người cha'],
      ['petit', 'nhỏ'],
      ['Je parle français.', 'Mình nói tiếng Pháp.'],
    ],
  },
  {
    n: 'oi, ill, ui và phụ âm cuối',
    am: ['wa, j, ɥi', 'Phụ âm cuối phải bật ra'],
    w: [
      ['trois', 'ba'],
      ['moi', 'mình, tôi'],
      ['une fille', 'cô bé'],
      ['une famille', 'gia đình'],
      ['le travail', 'công việc'],
      ['huit', 'tám'],
      ['je suis', 'mình là'],
      ['un sac et une table', 'một cái túi và một cái bàn'],
    ],
  },
  {
    n: 'Nối âm, ôn cả chặng',
    am: ['Nối âm (liaison)'],
    p: ['y', 'ø', 'ɑ̃', 'ɔ̃', 'ɛ̃', 'ʁ', 'ʒ', 'p', 'wa, j, ɥi'],
    w: [
      ['les amis', 'những người bạn'],
      ['deux ans', 'hai năm'],
      ['un étudiant', 'một sinh viên'],
      ['vous êtes', 'anh chị là'],
      ['nous avons', 'chúng mình có'],
      ["C'est un ami.", 'Đây là một người bạn.'],
      ['Les enfants sont ici.', 'Bọn trẻ ở đây.'],
      ['Vous avez un hôtel ici ?', 'Anh chị có khách sạn ở đây à?'],
    ],
  },
];

/* Kế hoạch từng ngày: 22 tuần, 132 ngày cốt lõi (30 phút/ngày, 6 ngày/tuần), 100% học trọn trên trang, ngày nào cũng có Nói.
 Video YouTube, TV5MONDE và RFI được giữ nguyên trong EXTRA theo từng bài để nghe mở rộng (tùy chọn). */
const sec = (t) => t.split(':').reduce((a, x) => a * 60 + +x, 0);
const V = (id, t, a, b, m, g = 'Nghe') => ({
  g,
  t: `Video ${t}${b ? ` (${a}–${b})` : ''}`,
  m,
  u: `https://www.youtube.com/watch?v=${id}${b && sec(a) ? `&t=${sec(a)}s` : ''}`,
});
const TV5 = 'https://apprendre.tv5monde.com/fr/exercices/premiere-classe',
  RFI = 'https://francaisfacile.rfi.fr/fr/exercices/a1/';
const T5 = (phan, bai) => ({ g: 'Nghe', t: `TV5MONDE Première classe — ${phan ? `${phan}: ` : ''}${bai}`, m: 15, u: TV5 });
const am = (n, m) => ({ g: 'Âm', t: n === 1 ? 'Chạm từng chữ cái, đọc theo' : 'Đọc cách đặt môi lưỡi, nghe và đọc theo', m, h: `p${n}-am` }),
  nhai = (n, m) => ({ g: 'Nói', t: 'Nhại 8 từ và cụm, ghi âm rồi nghe lại', m, h: `p${n}-nhai-0`, to: 7 }),
  chon = (n, m, x = '') => ({ g: 'Nghe', t: 'Nghe rồi chọn' + x, m, h: `p${n}-do` });
const DAYS_AM = [
  [am(1, 10), nhai(1, 10), chon(1, 10, ' tên chữ cái')],
  [am(2, 10), nhai(2, 10), chon(2, 10, ', làm hai lượt')],
  [am(3, 10), nhai(3, 10), chon(3, 10, ', làm hai lượt')],
  [am(4, 10), nhai(4, 10), chon(4, 10, ' cặp u và ou')],
  [am(5, 10), nhai(5, 10), chon(5, 10, ', làm hai lượt')],
  [am(6, 10), nhai(6, 10), chon(6, 10, ', ôn nguyên âm')],
  [am(7, 10), nhai(7, 10), chon(7, 10, ', làm hai lượt')],
  [am(8, 10), nhai(8, 10), chon(8, 10, ' ba âm mũi')],
  [am(9, 10), nhai(9, 10), chon(9, 10, ', làm hai lượt')],
  [am(10, 10), nhai(10, 10), chon(10, 10, ', làm hai lượt')],
  [am(11, 10), nhai(11, 10), chon(11, 10, ', làm hai lượt')],
  [am(12, 10), nhai(12, 10), chon(12, 10, ', ôn cả chặng')],
].map((i, d) => ({ n: PD[d].n, i }));

/* Tài liệu nghe thêm (tùy chọn) theo từng tuần/bài — không chặn tiến độ 30 phút hằng ngày */
const EXTRA = {
  a1: [
    V('fczq-XzFrg4', 'bảng chữ cái và những từ đầu tiên', '1:34', '19:09', 18, 'Âm'),
    V('zMYi-vedT2E', 'tập ba âm i, ou, u', '1:04:30', '1:19:30', 15, 'Âm'),
    V('fczq-XzFrg4', 'mọi âm trong tiếng Pháp', '34:50', '45:30', 11, 'Âm'),
  ],
  a2: [
    V('Zmpea6IlKE8', 'ba âm mũi', '59:45', '1:19:00', 19, 'Âm'),
    V('nMH-5msvhpA', 'đọc theo các từ quen', '0:00', '', 6, 'Âm'),
    V('ELKYyuzFC4A', 'nối âm trong tiếng Pháp', '9:20', '23:30', 14, 'Âm'),
  ],
  b1: [V('s2lXIWZfRtM', 'các cách chào', '1:45', '12:27', 11)],
  b2: [V('s2lXIWZfRtM', 'nói tên và enchanté', '27:47', '39:45', 12)],
  b3: [V('JNFURwtiM08', 'tính từ quốc tịch', '11:17', '22:50', 12, 'Ngữ pháp')],
  b4: [V('cANsEsE3AZs', 'động từ đuôi -er', '14:25', '27:20', 13, 'Ngữ pháp')],
  b5: [V('ELKYyuzFC4A', 'số từ 10 đến 69', '25:05', '37:53', 13), V('ntOKAv5arw8', 'nhại từ và câu mở đầu', '0:00', '', 10, 'Nói')],
  b6: [V('O9SsVEvuPak', 'un, une, des', '17:45', '31:10', 14, 'Ngữ pháp')],
  b7: [V('Pyqhn68ROxk', 'mon, ma, mes', '41:35', '58:08', 17, 'Ngữ pháp')],
  b8: [V('-GYQfD7O4Rs', 'nói về sở thích', '1:30', '15:55', 15), V('nm6TNNbkEY0', 'nhại câu về bản thân', '0:00', '', 17, 'Nói')],
  b9: [V('qPBj1CYDiCc', 'từ về nhà cửa và việc nhà', '0:00', '', 22), V('kEgSEEo9iOk', 'danh từ căn hộ', '0:00', '15:20', 15), T5('Le logement', 'Décrire un logement')],
  b10: [V('0XglCSaEArE', 'ngày, tháng và ngày lễ', '0:57', '21:17', 20), V('nfuPmcQOPpc', 'một ngày và cách nói giờ', '0:00', '15:00', 15), T5('', "S'informer sur un événement")],
  b11: [V('nfuPmcQOPpc', 'động từ phản thân', '15:00', '35:00', 20, 'Ngữ pháp'), T5('Le travail', 'Aller au travail'), V('i9vaxRrnWL0', 'động từ của một ngày', '16:27', '26:45', 10)],
  b12: [V('fw0wTgn_CDs', 'du, de la, des', '45:14', '1:03:45', 19, 'Ngữ pháp'), V('-6psIG3zQMU', 'các bữa ăn của người Pháp', '8:20', '24:33', 16), T5('Les repas', 'Préparer le repas')],
  b13: [V('kpnIlRjNdPk', 'số từ 70 đến 99', '32:37', '50:40', 18), V('aB8NPOfddaM', 'mua quần áo', '4:10', '19:00', 15), V('PSUBF2MwazE', 'hội thoại tiệm đồ cũ', '47:15', '1:01:20', 14)],
  b14: [V('tXs1LS-BZ4E', 'vouloir và je voudrais', '15:36', '26:20', 11, 'Ngữ pháp'), V('PbEY-cZUeP8', 'thực đơn và gọi món', '38:37', '57:30', 19), T5('Les loisirs', 'Passer commande')],
  b15: [V('q5c9vLm6Pso', 'chỉ đường', '32:37', '46:22', 14), V('q5c9vLm6Pso', 'câu mệnh lệnh', '46:22', '1:02:00', 16, 'Ngữ pháp'), V('S889mjy59pM', 'danh từ thành phố', '0:00', '22:14', 22)],
  b16: [V('eyAT9YDGFnA', 'en, à, au, aux với tên nước', '13:40', '25:00', 12, 'Ngữ pháp'), V('v0uNBzgVv9Y', 'phương tiện và vé tàu', '0:00', '20:00', 20), T5('Les voyages', 'Réserver un voyage')],
  b17: [V('I_Wra_52qmA', 'thời tiết', '1:50', '15:23', 14), V('eHlZUDg90O0', 'faire và hai động từ liền nhau', '34:50', '49:05', 14, 'Ngữ pháp'), T5('Les loisirs', 'Parler de ses activités')],
  b18: [V('I_Wra_52qmA', 'nói việc sắp làm (futur proche)', '27:27', '46:50', 20, 'Ngữ pháp'), V('O0vzwiEB1qk', 'vouloir, pouvoir, devoir', '0:00', '20:00', 20), T5('Les loisirs', 'Proposer une sortie')],
  b19: [V('IiNkWRThDEg', 'ở phòng khám', '30:00', '52:00', 22), V('bqkLrtyKH3I', 'tả dáng người và mái tóc', '22:00', '42:00', 20), T5('La santé', 'Prendre un rendez-vous chez le docteur')],
  b20: [
    { g: 'Nghe', t: 'RFI Français facile A1 — Des nouvelles du 12 bis (cảnh 4–9)', m: 20, u: RFI },
    V('nwH62cneFH8', 'chữa một đề DELF A1 trọn vẹn', '0:00', '', 21),
  ],
};

/* Khuôn 6 ngày thống nhất cho cả 20 bài: mỗi ngày đúng 30 phút, 100% học được trên trang, phủ đủ Nghe – Âm – Từ – Ngữ pháp – Đọc hiểu – Đố – Viết – Nói */
const DAYS_BAI = (id, n, q, w) => {
  const noi = (i, m) => ({ g: 'Nói', t: `Nói lại đề ${i + 1}, không mở gợi ý`, m, h: `noi-${id}-${i}` });
  const viet = w?.do?.[0]
    ? { g: 'Viết', t: w.do[0], m: 12 }
    : { g: 'Từ', t: 'Ôn thẻ từ đã học', m: 12, h: 'on-the' };
  return [
    {
      n: 'Nghe và tập âm',
      i: [
        { g: 'Nghe', t: 'Nghe hội thoại hai lượt, trả lời câu hỏi', m: 10, h: id + '-nghe', s: 'nghe' },
        { g: 'Âm', t: 'Tập âm của bài', m: 10, h: id + '-am', s: 'am' },
        { g: 'Nói', t: 'Nhại 4 câu đầu của hội thoại', m: 10, h: id + '-nhai-0', to: 3 },
      ],
    },
    {
      n: 'Từ mới và nhại',
      i: [
        { g: 'Từ', t: 'Học 12 thẻ từ (nhớ giống đực/cái)', m: 15, h: id + '-tu', s: 'tu' },
        { g: 'Nghe', t: 'Nghe lại hội thoại, nhìn chữ', m: 5, h: id + '-nghe' },
        { g: 'Nói', t: `Nhại ${n - 4} câu còn lại`, m: 10, h: id + '-nhai-4', to: n - 1 },
      ],
    },
    {
      n: 'Ngữ pháp và đọc hiểu',
      i: [
        { g: 'Ngữ pháp', t: 'Đọc ngữ pháp, đọc to từng ví dụ', m: 12, h: id + '-cau', s: 'cau' },
        { g: 'Đọc', t: 'Đọc hiểu ngắn kiểu DELF A1', m: 8, h: id + '-cau' },
        { g: 'Nói', t: 'Nhại cả hội thoại', m: 10, h: id + '-nhai-0', to: n - 1 },
      ],
    },
    {
      n: 'Câu đố và đề nói 1',
      i: [
        { g: 'Ngữ pháp', t: `Làm ${q} câu đố tổng hợp`, m: 10, h: id + '-do', s: 'do' },
        { g: 'Nói', t: 'Đề nói 1: đọc gợi ý ba bước, nói hai lượt', m: 20, h: `noi-${id}-0` },
      ],
    },
    {
      n: w?.do?.[0] ? 'Viết ngắn và đề nói 2' : 'Ôn từ và đề nói 2',
      i: [
        viet,
        { g: 'Nói', t: 'Đề nói 2: đọc gợi ý ba bước, nói hai lượt', m: 18, h: `noi-${id}-1`, s: 'noi' },
      ],
    },
    {
      n: 'Ôn cả tuần',
      i: [
        { g: 'Từ', t: 'Ôn thẻ từ', m: 8, h: 'on-the' },
        { g: 'Ngữ pháp', t: 'Ôn câu đố', m: 6, h: 'on-do' },
        noi(0, 8),
        noi(1, 8),
      ],
    },
  ];
};

/* p: cặp để nghe rồi chọn */
const SOUNDS = [
  {
    g: 'Âm gần giống tiếng Việt',
    l: [
      {
        i: 'e',
        s: 'é, er, ez',
        how: 'Như “ê” tiếng Việt, môi kéo sang hai bên và giữ yên.',
        slip: 'Hay mở miệng thành “e”, hoặc lướt sang “ây”.',
        ex: ['un café', 'parler', 'enchanté'],
        p: [
          ['les', 'lait'],
          ['thé', 'taie'],
          ['pré', 'près'],
        ],
      },
      {
        i: 'ɛ',
        s: 'è, ê, ai, e trước hai phụ âm',
        how: 'Như “e” tiếng Việt, miệng mở rộng hơn âm trên.',
        slip: 'Hay khép miệng thành “ê”: mère không phải “mêr”.',
        ex: ['une mère', 'merci', 'une fenêtre'],
        p: [
          ['lait', 'les'],
          ['près', 'pré'],
        ],
      },
      {
        i: 'o',
        s: 'ô, au, eau, o cuối từ',
        how: 'Như “ô” tiếng Việt, môi tròn, chu mạnh và giữ nguyên.',
        slip: 'Hay lướt sang “âu”.',
        ex: ['un vélo', 'beau', 'à gauche'],
        p: [
          ['paume', 'pomme'],
          ['saule', 'sol'],
          ['haute', 'hotte'],
        ],
      },
      {
        i: 'ɔ',
        s: 'o trước phụ âm đọc ra',
        how: 'Như “o” tiếng Việt, miệng mở rộng hơn âm trên.',
        slip: 'Hay quên phụ âm đứng sau: pomme phải nghe được m.',
        ex: ['une pomme', 'une porte', 'alors'],
        p: [
          ['pomme', 'paume'],
          ['sol', 'saule'],
        ],
      },
      {
        i: 'ə',
        s: 'e không dấu: le, je, de',
        how: 'Gần “ơ” tiếng Việt nhưng ngắn, môi hơi tròn. Nói nhanh thì âm này hay biến mất.',
        slip: 'Hay đọc thành “e” hoặc “ê”: le nghe ra les là đổi từ số ít sang số nhiều.',
        ex: ['le', 'je', 'un petit café'],
        p: [
          ['le', 'les'],
          ['ce', 'ces'],
          ['de', 'des'],
        ],
      },
      {
        i: 'wa, j, ɥi',
        s: 'oi; ill, ail, y; ui',
        how: 'oi đọc như “oa” đi nhanh. ill, ail và y khép bằng một tiếng “i” lướt. ui bắt đầu bằng u của tiếng Pháp, môi chu, rồi trượt sang i.',
        slip: 'Hay đọc oi theo mặt chữ, và đọc ui mà không chu môi.',
        ex: ['au revoir', 'une fille', 'le travail', 'huit'],
        p: [
          ['lui', 'Louis'],
          ['fille', 'fil'],
          ['trois', 'très'],
        ],
      },
    ],
  },
  {
    g: 'Âm tiếng Việt không có hoặc dễ nhầm',
    l: [
      {
        i: 'y',
        s: 'u, û',
        how: 'Giữ lưỡi như khi nói “i”, rồi chu môi tròn lại như thổi nến. Lưỡi không lùi về sau.',
        slip: 'Hay thành “uy” hoặc “u”.',
        ex: ['tu', 'une rue', 'salut'],
        p: [
          ['tu', 'tout'],
          ['rue', 'roue'],
          ['vu', 'vous'],
          ['pull', 'poule'],
          ['dessus', 'dessous'],
        ],
      },
      {
        i: 'u',
        s: 'ou',
        how: 'Giống “u” trong tiếng Việt, môi chu mạnh hơn và giữ nguyên, không lướt sang âm khác.',
        slip: 'Trước r hay bị thành “ua”: jour không phải “giua”.',
        ex: ['vous', 'bonjour', 'une rue ou une roue'],
        p: [
          ['fou', 'faux'],
          ['loup', 'lot'],
          ['boue', 'beau'],
        ],
      },
      {
        i: 'ø',
        s: 'eu, œu (âm tiết mở)',
        how: 'Giữ lưỡi như khi nói “ê”, rồi chu môi tròn.',
        slip: 'Hay thành “ơ”, tức là quên chu môi.',
        ex: ['deux', 'un peu', 'bleu'],
        p: [
          ['deux', 'des'],
          ['peu', 'pou'],
          ['feu', 'fée'],
        ],
      },
      {
        i: 'œ',
        s: 'eu, œu (trước phụ âm đọc ra)',
        how: 'Giữ lưỡi như khi nói “e”, môi tròn nhẹ, miệng mở hơn âm trên.',
        slip: 'Hay thành “ơ”.',
        ex: ['une sœur', 'neuf', 'un professeur'],
        p: [
          ['peur', 'père'],
          ['sœur', 'sourd'],
          ['heure', 'air'],
        ],
      },
      {
        i: 'ʁ',
        s: 'r',
        how: 'Đầu lưỡi nằm yên sau răng dưới. Hơi cọ nhẹ ở cuối họng, gần chỗ bạn nói “kh” hoặc “g” trong “ga”.',
        slip: 'Hay rung đầu lưỡi như “r” miền Nam, hoặc bỏ mất ở cuối từ.',
        ex: ['merci', 'rouge', 'au revoir'],
        p: [
          ['rue', 'lu'],
          ['rouge', 'bouge'],
          ['pire', 'pile'],
        ],
      },
      {
        i: 'ɑ̃',
        s: 'an, am, en, em',
        how: 'Mở miệng như “a” lùi về sau, cho hơi ra cả mũi. Đừng khép miệng thành “ng”.',
        slip: 'Hay thành “ăng” hoặc “oong”.',
        ex: ['enchanté', 'la France', 'un enfant'],
        p: [
          ['vent', 'vin'],
          ['cent', 'son'],
          ['banc', 'bon'],
        ],
      },
      {
        i: 'ɔ̃',
        s: 'on, om',
        how: 'Chu môi như “ô”, cho hơi ra mũi, miệng không khép lại.',
        slip: 'Hay thành “ông” và ngậm môi ở cuối.',
        ex: ['bonjour', 'un nom', 'non'],
        p: [
          ['bon', 'bain'],
          ['blond', 'blanc'],
          ['mon', 'main'],
        ],
      },
      {
        i: 'ɛ̃',
        s: 'in, im, ain, ein, ien; un',
        how: 'Mở miệng như “e”, cho hơi ra mũi. Ở Paris, chữ un cũng thường đọc như vậy.',
        slip: 'Hay thành “anh” hoặc “ăng”.',
        ex: ['un vin', 'vietnamien', 'vingt'],
        p: [
          ['vin', 'vent'],
          ['bain', 'banc'],
          ['pain', 'pont'],
        ],
      },
      {
        i: 'ʒ',
        s: 'j, g trước e, i, y',
        how: 'Chu môi, lưỡi cong gần vòm miệng, cổ họng rung.',
        slip: 'Hay thành “d” hoặc “gi” kiểu miền Bắc, tức là /z/.',
        ex: ['je', 'rouge', 'un jour'],
        p: [
          ['joue', 'chou'],
          ['cage', 'cache'],
        ],
      },
      {
        i: 'ʃ',
        s: 'ch',
        how: 'Như “s” cong lưỡi trong “sông” miền Nam, môi chu ra, cổ họng không rung.',
        slip: 'Hay thành “x” hoặc “ch” tiếng Việt.',
        ex: ['chercher', 'une chaise', 'un chat'],
        p: [
          ['chat', 'ça'],
          ['chou', 'sous'],
          ['bouche', 'bouge'],
        ],
      },
      {
        i: 'ɡ',
        s: 'g trước a, o, u; gu',
        how: 'Như “k” nhưng cổ họng rung. Hơi bị chặn hẳn rồi bật ra.',
        slip: '“g” tiếng Việt xì hơi, không chặn lại.',
        ex: ['un garçon', 'grand', 'à gauche'],
        p: [
          ['gare', 'car'],
          ['goût', 'cou'],
        ],
      },
      {
        i: 'p',
        s: 'p ở đầu từ',
        how: 'Ngậm hai môi rồi bật ra, cổ họng không rung.',
        slip: 'Hay thành “b”: père nghe như bère.',
        ex: ['un père', 'parler', 'petit'],
        p: [
          ['pain', 'bain'],
          ['poire', 'boire'],
          ['port', 'bord'],
        ],
      },
    ],
  },
  {
    g: 'Bốn luật đọc nên biết ngay',
    l: [
      {
        i: '',
        s: 'Chữ cuối thường câm',
        how: 'Phần lớn chữ d, p, s, t, x, z ở cuối từ không đọc. Chữ c, f, l, r thì thường đọc, trừ đuôi -er của động từ.',
        ex: ['petit', 'vous', 'sac', 'neuf'],
      },
      {
        i: '',
        s: 'Có e ở sau thì phụ âm đọc ra',
        how: 'Chữ e cuối từ thường câm, nhưng làm phụ âm trước nó đọc rõ. Đây là cách nghe ra giống cái.',
        ex: ['petit', 'petite', 'français', 'française'],
        p: [
          ['petit', 'petite'],
          ['français', 'française'],
          ['grand', 'grande'],
        ],
      },
      {
        i: '',
        s: 'Phụ âm cuối phải bật ra',
        how: 'Tiếng Việt nuốt âm cuối, tiếng Pháp thì không. Nói “table” phải nghe được bl, nói “sac” phải nghe được k.',
        ex: ['un sac', 'une table', 'une adresse'],
      },
      {
        i: '',
        s: 'Nối âm (liaison)',
        how: 'Chữ cuối đang câm sẽ đọc ra khi từ sau mở đầu bằng nguyên âm hoặc h câm. s và x nối thành /z/, d nối thành /t/.',
        ex: ['vous êtes', 'les amis', 'deux ans', 'un étudiant'],
      },
    ],
  },
];
const ABC = 'A B C D E F G H I J K L M N O P Q R S T U V W X Y Z'.split(' ');
const ABCI = 'a be se de ə ɛf ʒe aʃ i ʒi ka ɛl ɛm ɛn o pe ky ɛʁ ɛs te y ve dubləve iks iɡʁɛk zɛd'.split(' ');

/* Khung nói cho người mới. [tên, dùng để làm gì, các bước, câu nối] */
const FRAMES = {
  FICHE: [
    'Phiếu cá nhân',
    'Đi theo thứ tự của một tờ khai: tên, từ đâu tới, ở đâu, làm gì. Mỗi ô một câu ngắn, xong ô này sang ô kia.',
    'Tên → Từ đâu → Ở đâu → Làm gì',
    [
      ["Je m'appelle", 'Mình tên là'],
      ['Je viens de', 'Mình đến từ'],
      ["J'habite à", 'Mình ở'],
    ],
  ],
  REL: [
    'Trả lời, thêm, hỏi lại',
    'Trả lời thẳng, thêm một chi tiết nhỏ, rồi trả câu hỏi về cho người kia. Người Pháp chờ câu hỏi lại này.',
    'Trả lời → Thêm một chi tiết → Et vous ?',
    [
      ['Et vous ?', 'Còn anh chị?'],
      ['Et toi ?', 'Còn bạn?'],
    ],
  ],
  GPR: [
    'Thích gì, nhất là gì, vì sao',
    'Nói sở thích chung, chọn một thứ cụ thể, rồi cho một lý do.',
    "J'aime → surtout → parce que",
    [
      ["J'aime surtout", 'Mình thích nhất là'],
      ["parce que c'est", 'vì nó'],
    ],
  ],
  MAIS: [
    'Hai mặt với mais',
    'Nói thứ mình thích, lật sang thứ mình không thích. Hai câu ngắn nối bằng mais là đã dài hơn.',
    "J'aime → mais → je n'aime pas",
    [
      ['mais', 'nhưng'],
      ["je n'aime pas", 'mình không thích'],
    ],
  ],
  POLI: [
    'Khung lịch sự',
    'Gặp người lạ, mở bằng bonjour và khép bằng merci. Ở phần đóng vai của DELF A1, phép lịch sự có điểm riêng.',
    "Bonjour → Mình cần gì → S'il vous plaît → Merci, au revoir",
    [
      ['Bonjour, madame.', 'Chào bà.'],
      ["s'il vous plaît", 'làm ơn'],
      ['Merci, au revoir.', 'Cảm ơn, tạm biệt.'],
    ],
  ],
  MOT: [
    'Từ khoá thành câu hỏi',
    'Nhìn một từ, chọn từ để hỏi hợp với nó, hỏi, rồi đáp lại câu trả lời bằng một tiếng ngắn. Phần hai của DELF A1 làm đúng như vậy.',
    "Từ khoá → Từ để hỏi → Hỏi → D'accord !",
    [
      ["Qu'est-ce que", 'Cái gì'],
      ['Où', 'Ở đâu'],
      ["Ah, d'accord !", 'À, ra vậy!'],
    ],
  ],
  PRES: [
    'Giới thiệu người khác',
    'Chỉ người đó, nói tên, tuổi hoặc nghề, rồi một điều người đó thích. Nhớ đổi je thành il hoặc elle.',
    "C'est → Il est, elle est → Il a, elle a → Il aime, elle aime",
    [
      ['Voici', 'Đây là'],
      ['Il a quinze ans.', 'Em ấy mười lăm tuổi.'],
    ],
  ],
  LISTE: [
    'Đếm rồi kể ba thứ',
    'Mở bằng il y a, kể đúng ba thứ, thứ cuối nối bằng et. Thứ ba nên kèm một tính từ.',
    'Il y a → một, hai → et ba',
    [
      ['Il y a', 'Có'],
      ['et', 'và'],
      ['aussi', 'cũng'],
    ],
  ],
  TEMPS: [
    'Kể theo thứ tự',
    'Xếp việc theo thứ tự xảy ra, mỗi việc một câu. Ba chữ nối là đủ để người nghe không bị lạc.',
    "D'abord → ensuite → enfin",
    [
      ["d'abord", 'đầu tiên'],
      ['ensuite', 'sau đó'],
      ['enfin', 'cuối cùng'],
    ],
  ],
  APPEL: [
    'Mở, hỏi, khép',
    'Giữa bạn bè: chào, hỏi thăm một câu, nói chuyện chính, hẹn gặp lại.',
    'Salut → Ça va ? → Chuyện chính → À bientôt',
    [
      ['Ça va ?', 'Khoẻ không?'],
      ['À samedi !', 'Hẹn thứ Bảy!'],
    ],
  ],
};
const KIND = { me: 'Về mình', ask: 'Đặt câu hỏi', role: 'Đóng vai' };

const SOURCES = [
  {
    n: 'Road to A1, NLF Academy (YouTube)',
    u: 'https://www.youtube.com/playlist?list=PL8zlR8aXkW8E2RNQbZvLdprSzhvgBfmax',
    d: 'Khoá 156 video từ số 0 tới A1. Mấy phần đầu giảng bằng tiếng Anh, càng về sau thầy càng nói nhiều tiếng Pháp.',
    b: 'Lộ trình đã chọn sẵn từng đoạn cho từng ngày. Bấm vào việc trong ngày là mở đúng phút cần xem.',
  },
  {
    n: 'Première classe, TV5MONDE',
    u: 'https://apprendre.tv5monde.com/fr/exercices/premiere-classe',
    d: 'Hơn 500 bài miễn phí cho người mới, học qua video ngắn. Lộ trình gọi tên từng bài trong đó.',
    b: 'Dùng từ tuần 11. Trang có giao diện tiếng Việt.',
  },
  {
    n: 'Français facile A1, RFI',
    u: 'https://francaisfacile.rfi.fr/fr/exercices/a1/',
    d: 'Bài nghe ngắn: tin tức, ngữ pháp và loạt kịch nhỏ về một toà nhà. Nhiều bài chỉ dài khoảng 1 phút.',
    b: 'Dùng ở tuần 21–22 để luyện tai trước thi, hoặc nghe thêm từ tuần 15.',
  },
  {
    n: 'Mauril, Radio-Canada',
    u: 'https://mauril.ca/',
    d: 'Học qua chương trình truyền hình, giọng Canada. Có ứng dụng và bản web, miễn phí.',
    b: 'Để làm quen một giọng khác, nghe thêm khi rảnh.',
  },
  {
    n: 'Đề nói mẫu DELF A1',
    u: 'https://www.fef.education/fileadmin/files/Ressources/Ressources_DELF/Exemples_d_Examen/DELF_A1/A1_TP/delf-dalf-a1-tp-examinateur-sujet-demo_exemple1.pdf',
    d: 'Bản dành cho giám khảo, có danh sách câu hỏi hay gặp và các tình huống đóng vai.',
    b: 'Dùng ở tuần 21–22.',
  },
];
