/* ÉDITO A2 · Unité 9–12 (n = 29..32) */
window.EDITO_BAI = window.EDITO_BAI || {};

EDITO_UNITS.push(
  { n: 29, lvl: 'A2', u: 'Unité 9', t: 'Consommer autrement', vi: 'Tiêu dùng chia sẻ, mua bán & Conditionnel présent / Giả thiết si + imparfait', v: [], dl: [], s: [], gr: [], qz: [], ess: [] },
  { n: 30, lvl: 'A2', u: 'Unité 10', t: 'On part en voyage ?', vi: 'Du lịch, kể chuyện & Passé composé vs Imparfait / Hợp phân từ quá khứ / Celui-celle', v: [], dl: [], s: [], gr: [], qz: [], ess: [] },
  { n: 31, lvl: 'A2', u: 'Unité 11', t: 'On recrute', vi: 'Tuyển dụng, CV, thư trang trọng & Nguyên nhân, hệ quả / Đại từ sở hữu', v: [], dl: [], s: [], gr: [], qz: [], ess: [] },
  { n: 32, lvl: 'A2', u: 'Unité 12', t: "L'appel de la nature", vi: 'Môi trường, dã ngoại, cam kết & Mục đích (pour / afin de) / Subjonctif cơ bản', v: [], dl: [], s: [], gr: [], qz: [], ess: [] },
);

/* ==================== A2 UNITÉ 9 ==================== */
window.EDITO_BAI[29] = {
  ma: 'a2u9',
  mt: 'Mục tiêu A2-U9: nói về tiêu dùng có trách nhiệm, đồ cũ, kinh tế chia sẻ và dùng thành thạo Conditionnel présent (lịch sự, mong muốn, lời khuyên, giả thiết).',
  chang: [
    {
      t: 'Tiêu dùng bền vững, đồ cũ & Conditionnel présent',
      noi: "J'aimerais acheter moins d'objets neufs et réparer ce qui fonctionne encore.",
      tu: ['consommer', "d'occasion", 'réparer', 'le budget', 'économiser', 'échanger', 'durable'],
      doc: ['A'],
      gram: [0],
      gt: 0,
    },
    {
      t: 'Kinh tế chia sẻ & Giả thiết Si + Imparfait → Conditionnel',
      noi: "Si j'avais plus de temps, je participerais à un atelier de réparation dans mon quartier.",
      tu: ['le covoiturage', 'prêter', 'emprunter', 'louer', 'solidaire', 'le troc', 'la brocante'],
      doc: ['B'],
      gram: [1],
      gt: 1,
      phon: 0,
      vh: true,
    },
    {
      t: 'Mua sắm thông minh & Kiểm tra A2-U9',
      noi: 'Pourriez-vous me dire si cet appareil est garanti deux ans ?',
      tu: ['la garantie', 'le remboursement', 'comparer', 'la qualité', 'le gaspillage textile', 'responsable'],
      doc: ['C'],
      gram: [],
      ess: true,
    },
  ],
  gt: [
    {
      t: 'Đề nghị lịch sự & Bày tỏ mong muốn',
      l: [
        ['Pourriez-vous me renseigner sur les conditions de retour ?', 'Bạn có thể cho mình biết điều kiện đổi trả hàng không?'],
        ['J’aimerais trouver un vélo d’occasion en bon état.', 'Mình muốn tìm một chiếc xe đạp cũ còn tốt.'],
      ],
    },
    {
      t: 'Đặt giả thiết tưởng tượng',
      l: [
        ['Si tout le monde réparait ses appareils, on produirait moins de déchets.', 'Nếu ai cũng sửa chữa thiết bị, chúng ta sẽ thải ra ít rác hơn.'],
        ['À ta place, je comparerais les prix avant de commander.', 'Ở vị trí cậu, mình sẽ so sánh giá trước khi đặt mua.'],
      ],
    },
  ],
  vh: {
    t: 'Văn hóa: Brocante, Vide-grenier & Kinh tế chia sẻ ở Pháp',
    l: [
      ['Les vide-greniers du dimanche', 'Mỗi cuối tuần mùa xuân–hè, khắp các thị trấn Pháp đều mở vide-grenier (chợ dọn gác xép) và brocante (chợ đồ cổ/đồ cũ). Đây là dịp vừa săn đồ giá rẻ vừa trò chuyện với hàng xóm.', 'Pháp cũng có « indice de réparabilité » (chỉ số dễ sửa chữa chấm điểm trên 10) dán ngay trên máy tính, điện thoại và đồ gia dụng.'],
    ],
  },
  vocab: [
    {
      g: 'Tiêu dùng & Ngân sách',
      l: [
        ['consommer', 'kɔ̃sɔme', 'tiêu dùng', 'On peut consommer de façon plus réfléchie.', 'Chúng ta có thể tiêu dùng cân nhắc hơn.'],
        ["d'occasion", 'dɔkazjɔ̃', 'đồ cũ, đã qua sử dụng', 'J’ai acheté cette table d’occasion.', 'Mình mua chiếc bàn cũ này.'],
        ['réparer', 'ʁepaʁe', 'sửa chữa', 'Mon voisin sait réparer les vélos.', 'Hàng xóm mình biết sửa xe đạp.'],
        ['le budget', 'lə bydʒɛ', 'ngân sách', 'Ce voyage rentre dans notre budget.', 'Chuyến đi này vừa vặn ngân sách của chúng mình.'],
        ['économiser', 'ekɔnɔmize', 'tiết kiệm', 'Acheter d’occasion permet d’économiser beaucoup.', 'Mua đồ cũ giúp tiết kiệm rất nhiều.'],
        ['échanger', 'eʃɑ̃ʒe', 'trao đổi', 'Nous échangeons nos livres entre collègues.', 'Chúng mình trao đổi sách giữa đồng nghiệp.'],
        ['durable', 'dyʁabl', 'bền vững, lâu bền', 'Je préfère des vêtements durables.', 'Mình thích quần áo bền chắc.'],
      ],
    },
    {
      g: 'Kinh tế chia sẻ & Mua sắm',
      l: [
        ['le covoiturage', 'lə kɔvwatyʁaʒ', 'đi chung xe ô tô', 'Le covoiturage coûte moins cher que le train.', 'Đi chung xe rẻ hơn đi tàu hỏa.'],
        ['prêter', 'pʁɛte', 'cho mượn', 'Peux-tu me prêter ta perceuse ce week-end ?', 'Cuối tuần cậu cho mình mượn máy khoan nhé?'],
        ['emprunter', 'ɑ̃pʁœ̃te', 'mượn (của ai)', 'J’emprunte souvent des romans à la bibliothèque.', 'Mình hay mượn tiểu thuyết ở thư viện.'],
        ['louer', 'lwe', 'thuê / cho thuê', 'Pour un seul jour, il vaut mieux louer cet outil.', 'Chỉ dùng một ngày thì nên thuê dụng cụ này hơn.'],
        ['solidaire', 'sɔlidɛʁ', 'tương trợ, vì cộng đồng', 'C’est une boutique solidaire dans notre rue.', 'Đó là cửa hàng thiện nguyện trên phố mình.'],
        ['le troc', 'lə tʁɔk', 'trao đổi hàng lấy hàng (không dùng tiền)', 'Ils organisent un troc de vêtements dimanche.', 'Họ tổ chức buổi đổi quần áo vào Chủ nhật.'],
        ['la brocante', 'la bʁɔkɑ̃t', 'chợ đồ cũ, đồ cổ', 'J’adore flâner à la brocante le matin.', 'Mình rất thích dạo chợ đồ cũ buổi sáng.'],
        ['la garantie', 'la ɡaʁɑ̃ti', 'bảo hành', 'Cet ordinateur a une garantie de deux ans.', 'Chiếc máy tính này có bảo hành hai năm.'],
        ['le remboursement', 'lə ʁɑ̃buʁsəmɑ̃', 'sự hoàn tiền', 'J’ai demandé le remboursement de l’article défectueux.', 'Tôi đã yêu cầu hoàn tiền món hàng lỗi.'],
        ['comparer', 'kɔ̃paʁe', 'so sánh', 'Il est utile de comparer la qualité.', 'So sánh chất lượng là việc rất hữu ích.'],
        ['la qualité', 'la kalite', 'chất lượng', 'La qualité compte plus que la quantité.', 'Chất lượng quan trọng hơn số lượng.'],
        ['le gaspillage textile', 'lə ɡaspijaʒ tɛkstil', 'lãng phí thời trang', 'Réparer ses habits limite le gaspillage textile.', 'Sửa quần áo giúp giảm lãng phí thời trang.'],
        ['responsable', 'ʁɛspɔ̃sabl', 'có trách nhiệm', 'Devenir un consommateur responsable prend du temps.', 'Trở thành người tiêu dùng có trách nhiệm cần thời gian.'],
      ],
    },
  ],
  docs: [
    {
      id: 'A',
      t: 'Un café réparation au quartier',
      vi: 'Mô hình quán cà phê sửa chữa đồ điện tử miễn phí',
      p: 132,
      l: [
        ['Bénévole', "Bienvenue au Repair Café ! Ici, des bénévoles vous aident à réparer vos petits appareils au lieu de les jeter.", 'Chào mừng đến Repair Café! Ở đây tình nguyện viên giúp bạn sửa đồ gia dụng nhỏ thay vì vứt đi.'],
        ['Visiteuse', "Super idée ! Si j'avais su plus tôt, je n'aurais pas racheté de grille-pain. J'aimerais apprendre à réparer ma lampe.", 'Ý tưởng tuyệt quá! Mình rất muốn học cách tự sửa chiếc đèn của mình.'],
      ],
      q: [
        { q: 'Que fait-on au Repair Café ?', o: ['on répare ses appareils avec des bénévoles', 'on vend des voitures neuves', 'on jette ses vieux livres'], a: 0, w: 'Des bénévoles vous aident à réparer vos petits appareils.' },
      ],
    },
    {
      id: 'B',
      t: 'Prêter, louer ou échanger ?',
      vi: 'Xu hướng dùng chung đồ đạc giữa hàng xóm',
      p: 136,
      l: [
        ['Article', "Pourquoi acheter un outil qu'on utilise dix minutes par an ? Grâce aux plateformes de partage, on peut emprunter une échelle à son voisin, faire du covoiturage ou participer à un troc de vêtements. Cela permet d'économiser tout en créant du lien.", 'Sao phải mua dụng cụ chỉ dùng 10 phút mỗi năm? Nhờ nền tảng chia sẻ, ta có thể mượn thang của hàng xóm, đi chung xe hay đổi quần áo. Vừa tiết kiệm vừa thêm gắn kết.'],
      ],
      q: [
        { q: 'Quels sont les deux avantages du partage cités dans le texte ?', o: ['économiser et créer du lien', 'acheter plus et voyager seul', 'travailler la nuit et payer plus cher'], a: 0, w: "Cela permet d'économiser tout en créant du lien." },
      ],
    },
    {
      id: 'C',
      t: 'Au service après-vente',
      vi: 'Hỏi thông tin bảo hành và hoàn tiền một cách lịch sự',
      p: 140,
      l: [
        ['Client', "Bonjour, j'ai acheté ce casque la semaine dernière mais le son ne marche plus. Pourriez-vous vérifier la garantie ?", 'Chào bạn, tuần trước mình mua tai nghe này nhưng âm thanh không chạy nữa. Bạn kiểm tra bảo hành giúp mình nhé?'],
        ['Vendeuse', "Bien sûr ! Votre garantie est valable deux ans. Vous préféreriez un échange ou un remboursement ?", 'Tất nhiên rồi! Bảo hành của bạn có hiệu lực hai năm. Bạn muốn đổi cái mới hay hoàn tiền?'],
      ],
      q: [
        { q: 'Que propose la vendeuse au client ?', o: ['un échange ou un remboursement', 'de racheter un casque neuf', 'de revenir dans deux ans'], a: 0, w: 'Vous préféreriez un échange ou un remboursement ?' },
      ],
    },
  ],
  gram: [
    {
      n: 'Le conditionnel présent (Thức điều kiện hiện tại)',
      vi: 'Yêu cầu lịch sự, mong muốn, lời khuyên',
      tb: [
        ['Cấu tạo', 'Gốc Futur simple + đuôi Imparfait (-ais, -ais, -ait, -ions, -iez, -aient)'],
        ['Ví dụ thường', 'aimer → j’aimerais · préférer → tu préférerais · réparer → on réparerait'],
        ['Bất quy tắc hay dùng', 'vouloir → je voudrais · pouvoir → pourriez-vous · devoir → tu devrais · être → ce serait · avoir → j’aurais'],
      ],
      p: ['Dùng để nói lịch sự (Pourriez-vous… ?), bày tỏ ước muốn (J’aimerais…) hoặc khuyên bảo nhẹ nhàng (Tu devrais…).'],
      ex: [['Je voudrais échanger cet article.', 'Tôi muốn đổi món hàng này.'], ['Tu devrais comparer avant d’acheter.', 'Cậu nên so sánh trước khi mua.']],
      loi: ['Je voudrai un remboursement, s’il vous plaît.', 'Je voudrais un remboursement, s’il vous plaît.', 'Nhớ thêm -s ở đuôi -ais của Conditionnel (voudrai là Futur simple).'],
    },
    {
      n: 'L’hypothèse sur le présent : Si + Imparfait → Conditionnel présent',
      vi: 'Đặt giả thiết trái với hiện tại hoặc tưởng tượng',
      tb: [
        ['Mệnh đề điều kiện', 'Mệnh đề kết quả', 'Ví dụ'],
        ['Si + Imparfait', 'Conditionnel présent', "Si j'avais un grand jardin, je cultiverais mes légumes."],
        ['Lưu ý quan trọng', 'KHÔNG BAO GIỜ dùng Conditionnel ngay sau « si »!', 'Si tu pouvais (✓) — KHÔNG nói Si tu pourrais (✗)'],
      ],
      p: ['Phân biệt: Si + Présent → Futur (có khả năng thật); Si + Imparfait → Conditionnel (giả định tưởng tượng).'],
      ex: [['Si on faisait du covoiturage, on paierait moitié prix.', 'Nếu chúng ta đi chung xe, ta sẽ trả nửa giá.'], ['S’il réparait son vélo, il économiserait 200 euros.', 'Nếu anh ấy sửa xe đạp, anh ấy sẽ tiết kiệm 200 euro.']],
      loi: ["Si j'aurais le temps, je viendrais à la brocante.", "Si j'avais le temps, je viendrais à la brocante.", 'Ngay sau « si » luôn dùng Imparfait (avais), không dùng Conditionnel (aurais).'],
    },
  ],
  phon: [
    {
      t: 'Phân biệt âm [e] (Futur: je voudrais? không — je réparerai) và [ɛ] (Conditionnel: je réparerais)',
      p: 'Ở ngôi je: Futur simple kết thúc bằng -ai [e] (je ferai), còn Conditionnel kết thúc bằng -ais [ɛ] (je ferais). Âm [ɛ] mở miệng rộng hơn một chút.',
      l: [['je ferai [e] (tương lai) / je ferais [ɛ] (điều kiện)', 'Chú ý sắc thái ngữ cảnh và độ mở miệng']],
    },
  ],
  tro: {
    do: {
      l: [
        ['Partager sa voiture avec d’autres voyageurs pour diviser les frais.', 'Đi chung xe để chia tiền xăng.', 'covoiturage'],
        ['Échanger des objets directement sans utiliser d’argent.', 'Đổi đồ lấy đồ không dùng tiền.', 'troc'],
        ['Contraire de « prêter » : prendre un objet à quelqu’un pour le rendre ensuite.', 'Mượn đồ của ai đó rồi trả lại.', 'emprunter'],
      ],
    },
  },
  qz: [
    { c: 1, id: '1a', k: 'bo', q: 'Chia Conditionnel présent.', d: [['(pouvoir, vous) ___ -vous me renseigner ?', 'Pourriez'], ['(aimer, je) J’___ acheter un vélo d’occasion.', 'aimerais'], ['(devoir, tu) Tu ___ comparer les prix.', 'devrais']], w: 'Gốc Futur + đuôi Imparfait.' },
    { c: 1, id: '1b', k: 'chon', q: 'Để mượn sách ở thư viện, ta dùng động từ:', o: ['prêter', 'emprunter', 'vendre'], a: 1, w: 'Emprunter = đi mượn; prêter = cho mượn.' },
    { c: 1, id: '1c', k: 'xep', q: 'Mình muốn đổi chiếc áo này.', o: ['échanger', 'Je voudrais', 'ce pull.'], s: 'Je voudrais échanger ce pull.', w: 'Je voudrais + V (lịch sự).' },
    { c: 1, id: '1d', k: 'loi', o: ['Tu', 'peux', 'me', 'emprunter', 'ton', 'vélo ?'], a: 3, sua: 'Tu peux me prêter ton vélo ?', w: 'Hỏi người khác cho mình mượn → prêter.' },
    { c: 1, id: '1e', k: 'ghep', q: 'Nối từ vựng tiêu dùng với nghĩa.', cap: [["d'occasion", 'đồ cũ'], ['réparer', 'sửa chữa'], ['économiser', 'tiết kiệm'], ['le budget', 'ngân sách']], w: 'Từ vựng tiêu dùng thông minh.' },

    { c: 2, id: '2a', k: 'bo', q: 'Chia đúng thì cho câu giả thiết (Imparfait / Conditionnel).', d: [['Si j’(avoir) ___ plus de place, je (faire) ___ du troc.', 'avais / ferais'], ['Si tu (réparer) ___ ton téléphone, tu (économiser) ___ de l’argent.', 'réparais / économiserais'], ['Si nous (pouvoir) ___, nous (choisir) ___ des produits locaux.', 'pouvions / choisirions']], w: 'Si + Imparfait → Conditionnel présent.' },
    { c: 2, id: '2b', k: 'chon', q: 'Câu giả thiết nào ĐÚNG?', o: ['Si je pourrais, je voyagerais en train.', 'Si je pouvais, je voyagerais en train.', 'Si je peux, je voyagerais en train.'], a: 1, w: 'Sau si dùng Imparfait (pouvais), vế sau dùng Conditionnel (voyagerais).' },
    { c: 2, id: '2c', k: 'xep', q: 'Nếu có thời gian, tôi sẽ đi chợ đồ cũ.', o: ["Si j'avais", 'j’irais', 'le temps,', 'à la brocante.'], s: "Si j'avais le temps, j’irais à la brocante.", w: 'Si + avais → irais.' },
    { c: 2, id: '2d', k: 'loi', o: ['Si', 'tu', 'voudrais,', 'on', 'ferait', 'du', 'covoiturage.'], a: 2, sua: 'Si tu voulais, on ferait du covoiturage.', w: 'Không dùng Conditionnel ngay sau si.' },
    { c: 2, id: '2e', k: 'noi', q: 'Bạn muốn mua một món đồ cũ hoặc đi chung xe. Hãy nói 3 câu về cách bạn tiêu dùng tiết kiệm và bền vững.', mau: "Pour respecter mon budget, j'achète souvent des livres et des meubles d'occasion. Je fais aussi du covoiturage quand je voyage. Si j'avais plus de temps libre, j'apprendrais à réparer mes propres vêtements.", vi: 'Để giữ đúng ngân sách, mình hay mua sách và đồ nội thất cũ. Mình cũng đi chung xe khi đi xa. Nếu có thêm thời gian rảnh, mình sẽ học cách tự sửa quần áo.' },

    { c: 3, id: '3a', k: 'bo', q: 'Điền từ thích hợp (garantie, remboursement, durable, solidaire).', d: [['Cet appareil a une ___ de deux ans.', 'garantie'], ['J’ai obtenu le ___ après le retour du colis.', 'remboursement'], ['Elle préfère acheter des produits ___ et de qualité.', 'durables']], w: 'Từ vựng tiêu dùng & dịch vụ khách hàng.' },
    { c: 3, id: '3b', k: 'chon', q: 'Cặp nào phân biệt Futur simple và Conditionnel présent ở ngôi « je »?', o: ['je ferai / je ferais', 'je fais / je faisais', 'j’ai fait / je ferai'], a: 0, w: 'Je ferai (Futur) / je ferais (Conditionnel).' },
    { c: 3, id: '3c', k: 'xep', q: 'Bạn có thể kiểm tra bảo hành giúp tôi không?', o: ['la garantie ?', 'Pourriez-vous', 'vérifier'], s: 'Pourriez-vous vérifier la garantie ?', w: 'Pourriez-vous + V: câu nhờ lịch sự.' },
    { c: 3, id: '3d', k: 'loi', o: ['À', 'ta', 'place,', 'je', 'compare', 'les', 'prix.'], a: 4, sua: 'À ta place, je comparerais les prix.', w: 'À ta place + Conditionnel présent.' },
    { c: 3, id: '3e', k: 'viet', q: 'Viết đoạn 55–65 từ nói về cách bạn tiêu dùng có trách nhiệm hơn trong năm nay.', mau: "Cette année, j'ai décidé de consommer autrement. D'abord, j'emprunte mes livres à la bibliothèque et je privilégie les vêtements d'occasion pour limiter le gaspillage textile. Ensuite, je répare mes objets dès que possible. Si tout le monde consommait de manière responsable, nous protégerions mieux la planète.", vi: 'Năm nay mình quyết định tiêu dùng theo cách khác. Trước hết mình mượn sách ở thư viện và ưu tiên đồ cũ để giảm lãng phí thời trang. Tiếp đó mình sửa đồ dùng bất cứ khi nào có thể. Nếu ai cũng tiêu dùng có trách nhiệm, chúng ta sẽ bảo vệ hành tinh tốt hơn.' },

    { c: 3, ktra: 1, id: 't1', k: 'bo', q: 'Kiểm tra A2-U9: hoàn thành các câu sau.', d: [['(vouloir, je) Je ___ un échange, s’il vous plaît.', 'voudrais'], ['Si j’(avoir) ___ une voiture, je ferais du covoiturage.', 'avais'], ['Si tu venais, ce (être) ___ génial !', 'serait'], ['Peux-tu me ___ ton dictionnaire ?', 'prêter'], ['Ce vêtement est ___ : il dure longtemps.', 'durable']], w: 'Tổng hợp ngữ pháp & từ vựng A2 Unité 9.', src: 'Kiểm tra tổng hợp A2 Unité 9' },
  ],
  ess: [
    'Conditionnel présent = gốc Futur + đuôi Imparfait (je voudrais, pourriez-vous, tu devrais)',
    'Giả thiết hiện tại: Si + Imparfait → Conditionnel présent (không bao giờ dùng Conditionnel sau si)',
    'Phân biệt prêter (cho mượn) ≠ emprunter (mượn của ai)',
  ],
};

/* ==================== A2 UNITÉ 10 ==================== */
window.EDITO_BAI[30] = {
  ma: 'a2u10',
  mt: 'Mục tiêu A2-U10: chuẩn bị chuyến đi, kể lại trải nghiệm du lịch sinh động bằng sự kết hợp Passé composé / Imparfait, hợp phân từ quá khứ với COD và dùng đại từ chỉ định celui/celle.',
  chang: [
    {
      t: 'Chuẩn bị hành trình & Kể chuyện quá khứ (PC / Imparfait)',
      noi: 'Il faisait très beau quand nous sommes arrivés à la gare, mais notre train avait vingt minutes de retard.',
      tu: ['le séjour', "l'itinéraire (m)", "l'hébergement (m)", 'la valise', 'embarquer', 'le dépaysement', 'inoubliable'],
      doc: ['A'],
      gram: [0],
      gt: 0,
    },
    {
      t: 'Kể sự cố du lịch & Đại từ chỉ định celui / celle',
      noi: "J'ai perdu ma carte d'embarquement, mais heureusement celle de mon amie avait notre numéro de réservation.",
      tu: ['le retard', 'la correspondance', 'manquer un train', 'le paysage', 'découvrir', 'se perdre', 'le guide'],
      doc: ['B'],
      gram: [1],
      gt: 1,
      phon: 0,
      vh: true,
    },
    {
      t: 'Nhật ký du lịch & Kiểm tra A2-U10',
      noi: "Les photos que j'ai prises en Bretagne me rappellent ce voyage extraordinaire.",
      tu: ['le carnet de voyage', 'la randonnée', 'le patrimoine', 'authentique', 'accueillant, accueillante', 'recommander'],
      doc: ['C'],
      gram: [],
      ess: true,
    },
  ],
  gt: [
    {
      t: 'Kể một kỷ niệm du lịch đáng nhớ',
      l: [
        ["Nous marchions tranquillement dans la vieille ville quand nous avons découvert ce petit café.", 'Chúng mình đang đi dạo thong thả trong phố cổ thì phát hiện ra quán cà phê nhỏ này.'],
        ["C'était un séjour vraiment inoubliable, plein de dépaysement.", 'Đó thật sự là một kỳ nghỉ khó quên, đầy cảm giác mới mẻ.'],
      ],
    },
    {
      t: 'Xử lý sự cố khi đi tàu/máy bay',
      l: [
        ['Excusez-moi, mon train a du retard et je risque de manquer ma correspondance.', 'Xin lỗi, tàu của tôi bị trễ và tôi có nguy cơ lỡ chuyến nối tiếp.'],
        ['Quelle est la prochaine liaison pour Lyon, s’il vous plaît ?', 'Chuyến kế tiếp đi Lyon là mấy giờ ạ?'],
      ],
    },
  ],
  vh: {
    t: 'Văn hóa: Du lịch tàu hỏa TGV & Nghỉ phép tại Pháp',
    l: [
      ['Les vacances en France', 'Người lao động Pháp có 5 tuần nghỉ phép có lương mỗi năm (les congés payés). Mùa hè (tháng 7–8), người ta thường chia thành « juillettistes » (đi nghỉ tháng 7) và « aoûtiens » (đi nghỉ tháng 8).', 'Mạng lưới tàu cao tốc TGV kết nối hầu hết các thành phố lớn, giúp đi du lịch sinh thái rất thuận tiện.'],
    ],
  },
  vocab: [
    {
      g: 'Chuẩn bị & Trải nghiệm du lịch',
      l: [
        ['le séjour', 'lə seʒuʁ', 'kỳ lưu trú, chuyến đi', 'Nous avons passé un séjour magnifique en Corse.', 'Chúng tôi đã có kỳ nghỉ tuyệt đẹp ở đảo Corse.'],
        ["l'itinéraire (m)", 'litineʁɛʁ', 'lộ trình, hành trình', 'Elle prépare son itinéraire sur une carte.', 'Cô ấy vạch lộ trình trên bản đồ.'],
        ["l'hébergement (m)", 'lebɛʁʒəmɑ̃', 'chỗ ở (khách sạn, homestay)', 'Nous cherchons un hébergement près de la gare.', 'Chúng mình tìm chỗ ở gần nhà ga.'],
        ['la valise', 'la valiz', 'va-li', 'N’oublie pas de faire ta valise ce soir.', 'Đừng quên xếp va-li tối nay nhé.'],
        ['embarquer', 'ɑ̃baʁke', 'lên máy bay / tàu thủy', 'Les passagers embarquent porte 14.', 'Hành khách lên máy bay ở cửa số 14.'],
        ['le dépaysement', 'lə depɛizmɑ̃', 'cảm giác mới lạ nơi xa xứ', 'Ce village de montagne offre un vrai dépaysement.', 'Ngôi làng trên núi mang lại cảm giác đổi gió thực sự.'],
        ['inoubliable', 'inublijabl', 'không thể nào quên', 'Le coucher de soleil sur la mer était inoubliable.', 'Hoàng hôn trên biển thật không thể quên.'],
      ],
    },
    {
      g: 'Sự cố & Khám phá',
      l: [
        ['le retard', 'lə ʁətaʁ', 'sự chậm trễ', 'Le train est arrivé avec dix minutes de retard.', 'Tàu đến trễ mười phút.'],
        ['la correspondance', 'la kɔʁɛspɔ̃dɑ̃s', 'chuyến nối tiếp (tàu/xe)', 'J’ai seulement quinze minutes pour ma correspondance.', 'Tôi chỉ có 15 phút để chuyển chuyến nối tiếp.'],
        ['manquer un train', 'mɑ̃ke œ̃ tʁɛ̃', 'lỡ tàu', 'Il a couru mais il a manqué son train.', 'Anh ấy đã chạy nhưng vẫn lỡ tàu.'],
        ['le paysage', 'lə peizaʒ', 'phong cảnh', 'Les paysages d’automne sont splendides.', 'Phong cảnh mùa thu đẹp rực rỡ.'],
        ['découvrir', 'dekuvʁiʁ', 'khám phá', 'J’adore découvrir des ruelles cachées.', 'Mình rất thích khám phá những con hẻm nhỏ ẩn mình.'],
        ['se perdre', 'sə pɛʁdʁ', 'bị lạc đường', 'Nous nous sommes perdus dans la médina.', 'Chúng mình bị lạc trong khu phố cổ.'],
        ['le guide', 'lə ɡid', 'hướng dẫn viên / sách hướng dẫn', 'Le guide nous a raconté l’histoire du château.', 'Hướng dẫn viên kể cho chúng tôi lịch sử lâu đài.'],
        ['le carnet de voyage', 'lə kaʁnɛ də vwajaʒ', 'sổ tay nhật ký du lịch', 'Elle dessine dans son carnet de voyage.', 'Cô ấy vẽ phác họa trong sổ nhật ký du lịch.'],
        ['la randonnée', 'la ʁɑ̃dɔne', 'chuyến đi bộ đường dài (leo núi)', 'Nous faisons une randonnée de quatre heures.', 'Chúng mình đi bộ đường dài suốt bốn tiếng.'],
        ['le patrimoine', 'lə patʁimwan', 'di sản', 'Cette région possède un riche patrimoine culturel.', 'Vùng này sở hữu di sản văn hóa phong phú.'],
        ['authentique', 'otɑ̃tik', 'nguyên bản, chân thực', 'C’est un petit port très authentique.', 'Đó là một bến cảng nhỏ rất mộc mạc, nguyên bản.'],
        ['accueillant, accueillante', 'akœjɑ̃', 'hiếu khách, thân thiện', 'Les habitants de ce village sont très accueillants.', 'Người dân ngôi làng này rất hiếu khách.'],
        ['recommander', 'ʁəkɔmɑ̃de', 'giới thiệu, tiến cử', 'Je vous recommande vivement cet itinéraire.', 'Tôi nhiệt tình giới thiệu hành trình này cho bạn.'],
      ],
    },
  ],
  docs: [
    {
      id: 'A',
      t: 'Un imprévu à la gare',
      vi: 'Câu chuyện lỡ tàu nhưng lại có kỷ niệm đẹp',
      p: 148,
      l: [
        ['Récit', "Il pleuvait fort quand je suis arrivé à la gare de Lyon. Mon train avait trente minutes de retard et j'ai manqué ma correspondance. Finalement, j'ai discuté avec un voyageur très sympathique au café de la gare !", 'Trời mưa to khi tôi đến ga Lyon. Tàu trễ 30 phút và tôi lỡ chuyến nối tiếp. Cuối cùng tôi lại trò chuyện với một hành khách cực kỳ dễ mến ở quán cà phê nhà ga!'],
      ],
      q: [
        { q: 'Pourquoi le narrateur a-t-il manqué sa correspondance ?', o: ['parce que son train avait trente minutes de retard', 'parce qu’il a oublié sa valise', 'parce qu’il s’est perdu en ville'], a: 0, w: 'Mon train avait trente minutes de retard.' },
      ],
    },
    {
      id: 'B',
      t: 'Choisir son hébergement',
      vi: 'So sánh hai lựa chọn chỗ ở cho chuyến đi',
      p: 152,
      l: [
        ['Camille', "J'ai trouvé deux hébergements pour notre séjour : celui près de la plage est très calme, tandis que celui du centre-ville est proche des musées.", 'Mình tìm được hai chỗ ở cho chuyến đi: chỗ gần biển rất yên tĩnh, còn chỗ ở trung tâm lại gần các bảo tàng.'],
        ['Léo', "Choisissons celui du centre-ville ! On pourra visiter le patrimoine à pied.", 'Chọn chỗ ở trung tâm đi! Bọn mình có thể đi bộ tham quan di sản.'],
      ],
      q: [
        { q: 'Quel hébergement Léo préfère-t-il ?', o: ['celui du centre-ville', 'celui près de la plage', 'celui près de l’aéroport'], a: 0, w: 'Choisissons celui du centre-ville !' },
      ],
    },
    {
      id: 'C',
      t: 'Extrait d’un carnet de voyage',
      vi: 'Ghi chép sau chuyến đi bộ đường dài ở miền Nam',
      p: 156,
      l: [
        ['Journal', "Les paysages que nous avons découverts pendant cette randonnée étaient magnifiques. Les photos que j'ai prises ne montrent même pas la beauté réelle de la vallée. Les habitants étaient si accueillants que je recommande ce village authentique à tous mes amis.", 'Những phong cảnh chúng tôi khám phá trong chuyến đi bộ thật tuyệt mỹ. Những bức ảnh tôi chụp thậm chí chưa lột tả hết vẻ đẹp thung lũng. Người dân hiếu khách đến mức tôi giới thiệu ngôi làng mộc mạc này cho mọi bạn bè.'],
      ],
      q: [
        { q: 'Qu’est-ce qui a particulièrement plu à l’auteur ?', o: ['les paysages et l’accueil des habitants', 'les grands centres commerciaux', 'la vitesse du métro'], a: 0, w: 'Les paysages… étaient magnifiques. Les habitants étaient si accueillants…' },
      ],
    },
  ],
  gram: [
    {
      n: "Passé composé vs Imparfait & L'accord du participe passé avec COD",
      vi: 'Phối hợp thì kể chuyện & quy tắc hợp giống số khi COD đứng trước avoir',
      tb: [
        ['Quy tắc', 'Giải thích', 'Ví dụ'],
        ['Imparfait (bối cảnh)', 'Thời tiết, khung cảnh, trạng thái đang diễn ra', 'Il faisait beau et nous marchions dans le parc…'],
        ['Passé composé (sự kiện)', 'Hành động đột ngột cắt ngang hoặc chuỗi sự kiện', '…quand nous avons rencontré un guide passionné.'],
        ['Hợp phân từ với avoir', 'Khi COD đứng TRƯỚC động từ (que, la, les), phân từ quá khứ hợp giống số theo COD', 'Les photos que j’ai prises (f.p → +es). / Cette ville, je l’ai visitée (f.s → +e).'],
      ],
      p: ['Khi COD đứng SAU avoir thì KHÔNG hợp giống số: J’ai pris des photos (không thêm s).'],
      ex: [['La valise que tu as préparée est prête.', 'Chiếc va-li cậu xếp đã sẵn sàng.'], ['Nous visitions le château quand la pluie a commencé.', 'Chúng tôi đang thăm lâu đài thì trời đổ mưa.']],
      loi: ['Les paysages que nous avons découvert étaient superbes.', 'Les paysages que nous avons découverts étaient superbes.', 'COD « les paysages » (đực số nhiều) đứng trước avoir qua « que » → découverts.'],
    },
    {
      n: 'Les pronoms démonstratifs : celui, celle, ceux, celles',
      vi: 'Tránh lặp danh từ khi so sánh hai lựa chọn ("cái mà / người mà")',
      tb: [
        ['Giống / Số', 'Đại từ', 'Ví dụ (+ de / qui / que / -ci / -là)'],
        ['Đực số ít', 'celui', 'Mon itinéraire est plus court que celui de Paul.'],
        ['Cái số ít', 'celle', 'Cette valise est plus légère que celle-là.'],
        ['Đực số nhiều', 'ceux', 'J’aime les voyages, surtout ceux qui durent longtemps.'],
        ['Cái số nhiều', 'celles', 'De toutes ces photos, je préfère celles de la mer.'],
      ],
      p: ['Celui/celle KHÔNG BAO GIỜ đứng một mình: luôn phải đi kèm de…, qui…, que… hoặc -ci / -là.'],
      ex: [['Quel hôtel préfères-tu ? – Celui qui a une vue sur la mer.', 'Cậu thích khách sạn nào? – Cái có hướng nhìn ra biển.'], ['Ces randonnées sont plus faciles que celles d’hier.', 'Mấy cung đường đi bộ này dễ hơn mấy cung hôm qua.']],
      loi: ['Je préfère cette plage à celle.', 'Je préfère cette plage à celle-là.', 'Celle không thể đứng trơ trọi một mình, cần thêm -là / -ci hoặc cụm bổ nghĩa.'],
    },
  ],
  phon: [
    {
      t: 'Phát âm phân từ quá khứ hợp giống cái (pris / prise, fait / faite)',
      p: 'Ở giống đực, phụ âm cuối thường câm: pris [pʁi], fait [fɛ], ouvert [uvɛʁ]. Khi hợp giống cái (+e), phụ âm cuối phát âm rõ: prise [pʁiz], faite [fɛt], ouverte [uvɛʁt].',
      l: [['le train que j’ai pris [pʁi] / la photo que j’ai prise [pʁiz]', 'Bật rõ âm [z] ở cuối từ prise']],
    },
  ],
  tro: {
    do: {
      l: [
        ['Sentiment agréable de se trouver dans un lieu totalement différent de son quotidien.', 'Cảm giác mới mẻ khi đến vùng đất hoàn toàn khác.', 'dépaysement'],
        ['Longue marche à pied dans la nature ou en montagne.', 'Chuyến đi bộ đường dài giữa thiên nhiên.', 'randonnée'],
        ['Changement de train ou d’avion pendant un voyage.', 'Chuyến nối tiếp khi chuyển tàu/máy bay.', 'correspondance'],
      ],
    },
  },
  qz: [
    { c: 1, id: '1a', k: 'bo', q: 'Chia Passé composé hoặc Imparfait phù hợp.', d: [['Il (faire) ___ froid quand nous (arriver) ___ au village.', 'faisait / sommes arrivés'], ['Nous (marcher) ___ sur la plage quand j’(trouver) ___ un coquillage.', 'marchions / ai trouvé'], ['Hier, elle (manquer) ___ sa correspondance.', 'a manqué']], w: 'Bối cảnh/đang diễn ra → Imparfait; sự kiện bất ngờ → Passé composé.' },
    { c: 1, id: '1b', k: 'chon', q: 'Câu nào hợp phân từ quá khứ ĐÚNG?', o: ['La valise que j’ai pris est lourde.', 'La valise que j’ai prise est lourde.', 'J’ai prise une grande valise.'], a: 1, w: 'COD « la valise » đứng trước avoir → prise.' },
    { c: 1, id: '1c', k: 'xep', q: 'Những bức ảnh tôi chụp thật không thể quên.', o: ['sont inoubliables.', 'que j’ai prises', 'Les photos'], s: 'Les photos que j’ai prises sont inoubliables.', w: 'Les photos (f.p) → prises.' },
    { c: 1, id: '1d', k: 'loi', o: ['Les', 'villes', 'que', 'nous', 'avons', 'visité', 'sont', 'magnifiques.'], a: 5, sua: 'Les villes que nous avons visitées sont magnifiques.', w: 'Villes (f.p) đứng trước avoir → visitées.' },
    { c: 1, id: '1e', k: 'ghep', q: 'Nối từ vựng du lịch với nghĩa.', cap: [['le séjour', 'kỳ lưu trú'], ["l'itinéraire", 'lộ trình'], ['le dépaysement', 'cảm giác mới lạ'], ['la randonnée', 'đi bộ đường dài']], w: 'Từ vựng du lịch.' },

    { c: 2, id: '2a', k: 'bo', q: 'Điền celui, celle, ceux hoặc celles.', d: [['Cet hôtel est plus cher que ___ du centre-ville.', 'celui'], ['Ta valise est plus petite que ___ de Marie.', 'celle'], ['J’aime les voyages, surtout ___ en train.', 'ceux']], w: 'Hợp giống số với danh từ thay thế: hôtel (m.s), valise (f.s), voyages (m.p).' },
    { c: 2, id: '2b', k: 'chon', q: 'Câu nào dùng đại từ chỉ định ĐÚNG?', o: ['Je choisis celle de droite.', 'Je choisis celle.', 'Je choisis celui de droite pour ma valise.'], a: 0, w: 'Celle phải đi kèm phần bổ nghĩa (de droite).' },
    { c: 2, id: '2c', k: 'xep', q: 'Chúng tôi bị lạc trong những con hẻm nhỏ.', o: ['dans les', 'Nous nous', 'petites ruelles.', 'sommes perdus'], s: 'Nous nous sommes perdus dans les petites ruelles.', w: 'Se perdre ở Passé composé chia với être.' },
    { c: 2, id: '2d', k: 'loi', o: ['De', 'toutes', 'ces', 'plages,', 'je', 'préfère', 'ceux', 'du', 'sud.'], a: 6, sua: 'De toutes ces plages, je préfère celles du sud.', w: 'Plage là giống cái số nhiều → celles.' },
    { c: 2, id: '2e', k: 'noi', q: 'Hãy kể lại một kỷ niệm du lịch khó quên (thời tiết, khung cảnh và một điều bất ngờ đã xảy ra).', mau: "L'été dernier, je suis parti à la montagne avec des amis. Il faisait un soleil magnifique et nous faisions une longue randonnée quand nous avons croisé un berger très accueillant. Il nous a montré un sentier secret avec un paysage inoubliable !", vi: 'Mùa hè năm ngoái mình đi lên núi với bạn bè. Trời nắng tuyệt đẹp và chúng mình đang đi bộ đường dài thì gặp một người chăn cừu rất hiếu khách. Ông chỉ cho tụi mình một lối mòn bí mật có khung cảnh khó quên!' },

    { c: 3, id: '3a', k: 'bo', q: 'Điền từ thích hợp (patrimoine, authentique, embarquer, retard).', d: [['Les passagers vont ___ dans dix minutes.', 'embarquer'], ['Ce village a gardé un charme très ___.', 'authentique'], ['Le train a quinze minutes de ___.', 'retard']], w: 'Từ vựng giao thông & khám phá.' },
    { c: 3, id: '3b', k: 'chon', q: 'Trong câu « La décision que j’ai prise », từ « prise » phát âm là:', o: ['[pʁi]', '[pʁiz]', '[pʁis]'], a: 1, w: 'Có -e ở cuối nên đọc rõ âm [z]: [pʁiz].' },
    { c: 3, id: '3c', k: 'xep', q: 'Tôi giới thiệu cho bạn ngôi làng hiếu khách này.', o: ['ce village', 'Je vous', 'très accueillant.', 'recommande'], s: 'Je vous recommande ce village très accueillant.', w: 'Recommander qch à qqn.' },
    { c: 3, id: '3d', k: 'loi', o: ['Il', 'a', 'fait', 'beau', 'quand', 'nous', 'sommes', 'partis.'], a: 1, sua: 'Il faisait beau quand nous sommes partis.', w: 'Mô tả thời tiết làm nền dùng Imparfait (Il faisait beau).' },
    { c: 3, id: '3e', k: 'viet', q: 'Viết trang nhật ký du lịch 55–65 từ kể về một chuyến đi bạn nhớ nhất.', mau: "En mai dernier, j'ai fait un séjour à Hué. Le temps était doux et les rues étaient très calmes le matin. Pendant que je me promenais au bord de la rivière, j'ai découvert un petit café authentique. Les habitants que j'ai rencontrés étaient accueillants et le patrimoine m'a offert un vrai dépaysement.", vi: 'Tháng Năm vừa rồi mình có chuyến đi Huế. Thời tiết dịu mát và phố xá rất yên bình buổi sáng. Trong lúc dạo bên bờ sông, mình phát hiện một quán cà phê nhỏ mộc mạc. Những người dân mình gặp đều hiếu khách và di sản nơi đây mang lại cảm giác thật mới mẻ.' },

    { c: 3, ktra: 1, id: 't1', k: 'bo', q: 'Kiểm tra A2-U10: hoàn thành các câu sau.', d: [['Il (pleuvoir) ___ quand nous sommes sortis.', 'pleuvait'], ['Les photos que j’ai (prendre) ___ sont floues.', 'prises'], ['Cette chambre est plus grande que ___ d’hier.', 'celle'], ['Nous avons manqué notre ___ à Paris.', 'correspondance'], ['C’est un voyage ___.', 'inoubliable']], w: 'Tổng hợp ngữ pháp & từ vựng A2 Unité 10.', src: 'Kiểm tra tổng hợp A2 Unité 10' },
  ],
  ess: [
    'Kể chuyện: Imparfait (bối cảnh, đang diễn ra) + Passé composé (sự kiện đột ngột)',
    'COD đứng trước avoir → hợp phân từ quá khứ: Les photos que j’ai prises',
    'Đại từ chỉ định: celui / celle / ceux / celles (+ de / qui / que / -ci / -là)',
  ],
};

/* ==================== A2 UNITÉ 11 ==================== */
window.EDITO_BAI[31] = {
  ma: 'a2u11',
  mt: 'Mục tiêu A2-U11: tìm việc, viết CV và thư ứng tuyển trang trọng, trả lời phỏng vấn và diễn đạt nguyên nhân, hệ quả cùng đại từ sở hữu (le mien, la tienne…).',
  chang: [
    {
      t: 'Tìm việc, CV & Phỏng vấn tuyển dụng',
      noi: "J'ai envoyé mon CV et ma lettre de motivation pour un poste de chargé de communication.",
      tu: ["l'offre d'emploi (f)", 'la candidature', "l'entretien (m)", 'la compétence', "l'expérience (f)", 'le stage', 'postuler'],
      doc: ['A'],
      gram: [0],
      gt: 0,
    },
    {
      t: 'Diễn đạt nguyên nhân & hệ quả trong công việc',
      noi: 'Comme je parle trois langues, mon profil intéresse cette entreprise ; je suis donc convoqué demain.',
      tu: ['le recruteur', 'embaucher', 'le contrat', 'le salaire', 'polyvalent, polyvalente', 'autonome', 'le télétravail'],
      doc: ['B'],
      gram: [1],
      gt: 1,
      phon: 0,
      vh: true,
    },
    {
      t: 'Thư trang trọng & Kiểm tra A2-U11',
      noi: 'Votre CV est très clair, le mien mérite encore quelques améliorations avant l’envoi.',
      tu: ['la formation', 'le diplôme', 'la motivation', 'dynamique', 'le secteur', 'évoluer'],
      doc: ['C'],
      gram: [],
      ess: true,
    },
  ],
  gt: [
    {
      t: 'Trình bày điểm mạnh khi phỏng vấn',
      l: [
        ['Je suis autonome, organisé(e) et j’aime travailler en équipe.', 'Tôi làm việc độc lập, có tổ chức và thích làm việc nhóm.'],
        ['Mon expérience précédente m’a permis de développer des compétences en gestion de projet.', 'Kinh nghiệm trước đây giúp tôi phát triển kỹ năng quản lý dự án.'],
      ],
    },
    {
      t: 'Mở đầu & Kết thúc thư trang trọng',
      l: [
        ['Madame, Monsieur, je vous adresse ma candidature pour le poste de…', 'Kính gửi Ông/Bà, tôi xin gửi hồ sơ ứng tuyển cho vị trí…'],
        ['Je reste à votre disposition pour un entretien. Veuillez agréer, Madame, Monsieur, mes salutations distinguées.', 'Tôi luôn sẵn sàng cho buổi phỏng vấn. Xin trân trọng kính chào Ông/Bà.'],
      ],
    },
  ],
  vh: {
    t: 'Văn hóa: Hợp đồng CDI / CDD & Văn phong thư Pháp',
    l: [
      ['CDI, CDD và La lettre de motivation', 'Ở Pháp, hai loại hợp đồng phổ biến nhất là CDI (hợp đồng không xác định thời hạn — ổn định nhất) và CDD (hợp đồng có thời hạn).', 'Khi ứng tuyển, thư động lực (lettre de motivation) cực kỳ quan trọng: phải trình bày gọn trong 1 trang với cấu trúc 3 phần « Vous (công ty) – Moi (năng lực) – Nous (sự hợp tác) ».'],
    ],
  },
  vocab: [
    {
      g: 'Ứng tuyển & Hồ sơ',
      l: [
        ["l'offre d'emploi (f)", 'lɔfʁ dɑ̃plwa', 'tin tuyển dụng', 'J’ai vu une offre d’emploi intéressante sur ce site.', 'Mình thấy một tin tuyển dụng hay trên trang này.'],
        ['la candidature', 'la kɑ̃didatyʁ', 'hồ sơ ứng tuyển', 'Nous avons reçu cinquante candidatures.', 'Chúng tôi đã nhận được năm mươi hồ sơ ứng tuyển.'],
        ["l'entretien (m)", 'lɑ̃tʁətjɛ̃', 'buổi phỏng vấn', 'Elle prépare son entretien d’embauche.', 'Cô ấy đang chuẩn bị buổi phỏng vấn xin việc.'],
        ['la compétence', 'la kɔ̃petɑ̃s', 'kỹ năng, năng lực', 'Quelles sont vos principales compétences ?', 'Kỹ năng chính của bạn là gì?'],
        ["l'expérience (f)", 'lɛkspeʁjɑ̃s', 'kinh nghiệm', 'Il a trois ans d’expérience dans ce domaine.', 'Anh ấy có ba năm kinh nghiệm trong lĩnh vực này.'],
        ['le stage', 'lə staʒ', 'kỳ thực tập', 'Elle fait un stage de six mois à Toulouse.', 'Cô ấy đang thực tập sáu tháng ở Toulouse.'],
        ['postuler', 'pɔstyle', 'ứng tuyển', 'Je vais postuler à cette annonce dès ce soir.', 'Tối nay mình sẽ nộp hồ sơ cho tin này ngay.'],
      ],
    },
    {
      g: 'Công việc & Đào tạo',
      l: [
        ['le recruteur', 'lə ʁəkʁytœʁ', 'nhà tuyển dụng', 'Le recruteur pose des questions sur votre parcours.', 'Nhà tuyển dụng hỏi về hành trình của bạn.'],
        ['embaucher', 'ɑ̃boʃe', 'tuyển dụng, nhận vào làm', 'L’entreprise va embaucher deux développeurs.', 'Công ty sắp tuyển thêm hai lập trình viên.'],
        ['le contrat', 'lə kɔ̃tʁa', 'hợp đồng lao động', 'Il vient de signer son premier contrat CDI.', 'Anh ấy vừa ký hợp đồng không thời hạn đầu tiên.'],
        ['le salaire', 'lə salɛʁ', 'tiền lương', 'Ils ont discuté du salaire lors du second entretien.', 'Họ đã trao đổi mức lương ở vòng phỏng vấn hai.'],
        ['polyvalent, polyvalente', 'pɔlivalɑ̃', 'đa năng, linh hoạt', 'Dans une petite équipe, il faut être polyvalent.', 'Trong nhóm nhỏ, cần phải làm việc đa năng.'],
        ['autonome', 'otɔnɔm', 'tự chủ, làm việc độc lập', 'C’est une collaboratrice très autonome.', 'Đó là cộng sự rất tự chủ.'],
        ['le télétravail', 'lə teletʁavaj', 'làm việc từ xa', 'Elle fait deux jours de télétravail par semaine.', 'Cô ấy làm việc từ xa hai ngày mỗi tuần.'],
        ['la formation', 'la fɔʁmasjɔ̃', 'khóa đào tạo, chuyên ngành', 'Cette formation dure neuf mois.', 'Khóa đào tạo này kéo dài chín tháng.'],
        ['le diplôme', 'lə diplom', 'bằng cấp', 'Il a obtenu son diplôme en juin dernier.', 'Anh ấy nhận bằng hồi tháng Sáu vừa rồi.'],
        ['la motivation', 'la mɔtivasjɔ̃', 'động lực, sự nhiệt huyết', 'Sa motivation a convaincu le jury.', 'Sự nhiệt huyết của cô ấy đã thuyết phục ban tuyển dụng.'],
        ['dynamique', 'dinamik', 'năng động', 'Nous cherchons une personne dynamique et curieuse.', 'Chúng tôi tìm một người năng động và ham học hỏi.'],
        ['le secteur', 'lə sɛktœʁ', 'ngành, lĩnh vực', 'Le secteur du numérique recrute beaucoup.', 'Ngành công nghệ số tuyển dụng rất nhiều.'],
        ['évoluer', 'evɔlɥe', 'phát triển, thăng tiến', 'Ce poste permet d’évoluer rapidement.', 'Vị trí này cho phép thăng tiến nhanh.'],
      ],
    },
  ],
  docs: [
    {
      id: 'A',
      t: 'Offre d’emploi : Assistant(e) culturel(le)',
      vi: 'Thông báo tuyển dụng trợ lý văn hóa',
      p: 164,
      l: [
        ['Annonce', "Notre centre culturel recrute un(e) assistant(e) en CDI. Vous organiserez les expositions et accueillerez le public. Profil recherché : personne dynamique, autonome, parlant français et anglais. Envoyez votre CV et lettre de motivation avant le 15 mai.", 'Trung tâm văn hóa chúng tôi tuyển trợ lý hợp đồng dài hạn. Bạn sẽ tổ chức triển lãm và đón tiếp khách. Yêu cầu: năng động, tự chủ, nói tiếng Pháp và tiếng Anh. Gửi CV và thư động lực trước ngày 15/5.'],
      ],
      q: [
        { q: 'Quelles qualités sont demandées dans cette offre ?', o: ['être dynamique, autonome et bilingue', 'avoir dix ans de permis camion', 'travailler uniquement la nuit'], a: 0, w: 'Personne dynamique, autonome, parlant français et anglais.' },
      ],
    },
    {
      id: 'B',
      t: 'Entretien d’embauche',
      vi: 'Trích đoạn phỏng vấn tuyển dụng',
      p: 168,
      l: [
        ['Recruteur', 'Pourquoi souhaitez-vous rejoindre notre équipe ?', 'Vì sao bạn muốn gia nhập đội ngũ của chúng tôi?'],
        ['Candidate', "Parce que j'admire vos projets culturels ! De plus, comme j'ai déjà fait un stage similaire, je suis rapidement autonome et polyvalente.", 'Vì tôi rất ngưỡng mộ các dự án văn hóa của công ty! Hơn nữa, vì đã từng thực tập vị trí tương tự, tôi có thể nhanh chóng làm việc độc lập và đa năng.'],
      ],
      q: [
        { q: 'Pourquoi la candidate dit-elle être rapidement autonome ?', o: ['parce qu’elle a déjà fait un stage similaire', 'parce qu’elle habite juste à côté', 'parce qu’elle connaît le directeur'], a: 0, w: "Comme j'ai déjà fait un stage similaire, je suis rapidement autonome." },
      ],
    },
    {
      id: 'C',
      t: 'Comparer deux CV',
      vi: 'Hai bạn sinh viên góp ý chỉnh sửa CV cho nhau',
      p: 172,
      l: [
        ['Hugo', "Ton CV est super bien structuré ! Le mien est trop long, il fait deux pages.", 'CV của cậu bố cục gọn gàng quá! Của mình dài quá, tận hai trang.'],
        ['Sonia', "En France, les recruteurs préfèrent une seule page. Donc, résume tes expériences et mets en avant tes compétences clés !", 'Ở Pháp nhà tuyển dụng thích gói gọn một trang thôi. Vì vậy hãy tóm tắt kinh nghiệm và làm nổi bật kỹ năng chính nhé!'],
      ],
      q: [
        { q: 'Quel conseil Sonia donne-t-elle à Hugo ?', o: ['résumer son CV en une seule page', 'ajouter trois pages de photos', 'supprimer ses diplômes'], a: 0, w: 'En France, les recruteurs préfèrent une seule page.' },
      ],
    },
  ],
  gram: [
    {
      n: 'La cause (parce que, car, comme) et la conséquence (donc, alors)',
      vi: 'Kết nối nguyên nhân – kết quả chặt chẽ trong lập luận',
      tb: [
        ['Ý nghĩa', 'Từ nối', 'Vị trí & Ví dụ'],
        ['Nguyên nhân', 'parce que / car', 'Giữa câu: Il a été embauché parce qu’il est très motivé.'],
        ['Nguyên nhân (đầu câu)', 'Comme', 'LUÔN đứng đầu câu: Comme j’aime ce secteur, je postule ici.'],
        ['Hệ quả', 'donc / alors / c’est pourquoi', 'Giữa câu: Elle parle trois langues, donc elle a vite trouvé un emploi.'],
      ],
      p: ['Car trang trọng hơn parce que và không đứng đầu câu để trả lời câu hỏi « Pourquoi ? ».'],
      ex: [['Comme le télétravail est possible, je gagne du temps.', 'Vì có thể làm việc từ xa nên mình tiết kiệm thời gian.'], ['Son entretien s’est bien passé, alors elle est confiante.', 'Buổi phỏng vấn suôn sẻ nên cô ấy rất tự tin.']],
      loi: ['Il a réussi comme il a beaucoup travaillé.', 'Il a réussi parce qu’il a beaucoup travaillé.', 'Comme chỉ nguyên nhân luôn đặt ở ĐẦU câu.'],
    },
    {
      n: 'Les pronoms possessifs (le mien, la tienne, le vôtre…)',
      vi: 'Thay thế danh từ sở hữu để tránh lặp ("cái của tôi, cái của bạn")',
      tb: [
        ['Chủ sở hữu', 'Đực ít / Cái ít', 'Đực nhiều / Cái nhiều', 'Ví dụ'],
        ['je (của tôi)', 'le mien / la mienne', 'les miens / les miennes', 'Ton CV est prêt, le mien aussi.'],
        ['tu (của bạn)', 'le tien / la tienne', 'les tiens / les tiennes', 'Ma formation dure un an, et la tienne ?'],
        ['il / elle', 'le sien / la sienne', 'les siens / les siennes', 'Son contrat est un CDI, le sien un CDD.'],
        ['nous / vous / ils', 'le nôtre / le vôtre / le leur', 'les nôtres / les vôtres / les leurs', 'Vos compétences complètent les nôtres.'],
      ],
      p: ['Đại từ sở hữu luôn hợp giống số với VẬT ĐƯỢC SỞ HỮU (không phải giới tính người nói).'],
      ex: [['J’ai envoyé ma candidature ; as-tu envoyé la tienne ?', 'Mình đã gửi hồ sơ; cậu gửi cái của cậu chưa?'], ['Nos horaires sont flexibles, et les vôtres ?', 'Giờ làm của chúng tôi linh hoạt, còn của anh chị?']],
      loi: ['Voici ton bureau et là c’est mon.', 'Voici ton bureau et là c’est le mien.', 'Không dùng tính từ sở hữu (mon) đứng một mình; phải dùng đại từ sở hữu (le mien).'],
    },
  ],
  phon: [
    {
      t: 'Âm mũi [ɛ̃] (entretien, mien, tien) vs âm miệng [ɛn] (mienne, tienne)',
      p: 'Ở giống đực: le mien [mjɛ̃] là âm mũi (không chạm đầu lưỡi). Sang giống cái: la mienne [mjɛn] mất tính mũi và bật rõ âm [n] cuối!',
      l: [['le mien [mjɛ̃] / la mienne [mjɛn]', 'Giống đực đọc âm mũi, giống cái đọc rõ âm [n]']],
    },
  ],
  tro: {
    do: {
      l: [
        ['Rendez-vous où le recruteur pose des questions au candidat.', 'Buổi gặp nhà tuyển dụng để phỏng vấn.', 'entretien'],
        ['Travailler depuis son domicile grâce à Internet.', 'Làm việc tại nhà qua Internet.', 'télétravail'],
        ['Qualifie une personne capable d’accomplir plusieurs tâches variées.', 'Tính từ chỉ người làm được nhiều việc khác nhau.', 'polyvalent'],
      ],
    },
  },
  qz: [
    { c: 1, id: '1a', k: 'bo', q: 'Điền comme, parce que hoặc donc.', d: [['___ j’ai trois ans d’expérience, je suis autonome.', 'Comme'], ['Elle postule ___ ce secteur la passionne.', 'parce que'], ['Il a bien préparé son entretien, ___ il est serein.', 'donc']], w: 'Đầu câu chỉ nguyên nhân → Comme; giữa câu → parce que; hệ quả → donc.' },
    { c: 1, id: '1b', k: 'chon', q: 'Khi nộp hồ sơ cho một tin tuyển dụng, bạn dùng động từ:', o: ['postuler', 'annuler', 'emprunter'], a: 0, w: 'Postuler à une offre d’emploi.' },
    { c: 1, id: '1c', k: 'xep', q: 'Vì tôi nói tiếng Pháp nên công việc này hợp với tôi.', o: ['je parle français,', 'Comme', 'ce poste', 'me convient.'], s: 'Comme je parle français, ce poste me convient.', w: 'Comme luôn đặt ở đầu câu.' },
    { c: 1, id: '1d', k: 'loi', o: ['Je', 'postule', 'comme', 'j’adore', 'votre', 'entreprise.'], a: 2, sua: 'Je postule parce que j’adore votre entreprise.', w: 'Giữa câu chỉ nguyên nhân dùng parce que (hoặc car).' },
    { c: 1, id: '1e', k: 'ghep', q: 'Nối từ vựng tuyển dụng với nghĩa.', cap: [['la candidature', 'hồ sơ ứng tuyển'], ['le recruteur', 'nhà tuyển dụng'], ['embaucher', 'tuyển vào làm'], ['le stage', 'kỳ thực tập']], w: 'Từ vựng thế giới việc làm.' },

    { c: 2, id: '2a', k: 'bo', q: 'Điền đại từ sở hữu phù hợp (le mien, la tienne, les vôtres).', d: [['Ton CV est clair, ___ est un peu long.', 'le mien'], ['J’ai fini ma lettre de motivation, et toi, ___ ?', 'la tienne'], ['Nos compétences sont utiles, ___ aussi.', 'les vôtres']], w: 'CV (m.s) → le mien; lettre (f.s) → la tienne; compétences (f.p) → les vôtres.' },
    { c: 2, id: '2b', k: 'chon', q: 'Câu kết thúc nào phù hợp cho thư ứng tuyển trang trọng?', o: ['À plus, bises !', 'Veuillez agréer, Madame, Monsieur, mes salutations distinguées.', 'Salut, réponds-moi vite.'], a: 1, w: 'Công thức kết thư trang trọng chuẩn mực.' },
    { c: 2, id: '2c', k: 'xep', q: 'Tôi luôn sẵn sàng cho một buổi phỏng vấn.', o: ['à votre disposition', 'Je reste', 'pour un entretien.'], s: 'Je reste à votre disposition pour un entretien.', w: 'Cụm câu chuẩn trong thư động lực.' },
    { c: 2, id: '2d', k: 'loi', o: ['Sa', 'formation', 'est', 'terminée,', 'mais', 'ma', 'continue.'], a: 5, sua: 'Sa formation est terminée, mais la mienne continue.', w: 'Dùng đại từ sở hữu la mienne thay cho ma formation.' },
    { c: 2, id: '2e', k: 'noi', q: 'Trong buổi phỏng vấn, nhà tuyển dụng hỏi điểm mạnh và kinh nghiệm của bạn. Hãy trả lời trong 3–4 câu.', mau: "Je suis une personne dynamique, organisée et polyvalente. Comme j'ai fait un stage de six mois dans le secteur culturel, j'ai développé des compétences en communication. Je suis donc prêt à m'investir pleinement dans votre équipe.", vi: 'Tôi là người năng động, có tổ chức và đa năng. Vì đã thực tập sáu tháng trong lĩnh vực văn hóa, tôi đã phát triển kỹ năng truyền thông. Do đó tôi sẵn sàng cống hiến hết mình cho đội ngũ của quý công ty.' },

    { c: 3, id: '3a', k: 'bo', q: 'Điền từ thích hợp (diplôme, salaire, autonome, évoluer).', d: [['Ce poste permet d’___ vers un rôle de manager.', 'évoluer'], ['Elle a obtenu son ___ l’année dernière.', 'diplôme'], ['Un bon collaborateur sait être ___.', 'autonome']], w: 'Từ vựng sự nghiệp & đào tạo.' },
    { c: 3, id: '3b', k: 'chon', q: 'Từ nào phát âm rõ phụ âm [n] ở cuối (không phải âm mũi)?', o: ['le mien', 'la mienne', 'le tien'], a: 1, w: 'La mienne [mjɛn] bật rõ âm [n].' },
    { c: 3, id: '3c', k: 'xep', q: 'Công ty sắp tuyển dụng hai kỹ sư.', o: ['va embaucher', "L'entreprise", 'deux ingénieurs.'], s: "L'entreprise va embaucher deux ingénieurs.", w: 'Embaucher: tuyển dụng.' },
    { c: 3, id: '3d', k: 'loi', o: ['Tes', 'horaires', 'sont', 'souples,', 'les', 'notre', 'aussi.'], a: 5, sua: 'Tes horaires sont souples, les nôtres aussi.', w: 'Đại từ sở hữu có dấu mũ ô và thêm -s ở số nhiều → les nôtres.' },
    { c: 3, id: '3e', k: 'viet', q: 'Viết một bức thư ứng tuyển ngắn (60–70 từ) cho vị trí thực tập bạn mơ ước.', mau: "Madame, Monsieur, je vous adresse ma candidature pour le stage d'assistant marketing. Comme je suis actuellement une formation en communication, j'ai acquis de solides compétences numériques. Dynamique et autonome, je souhaite évoluer au sein de votre équipe. Je reste à votre disposition pour un entretien. Veuillez agréer mes salutations distinguées.", vi: 'Kính gửi Ông/Bà, tôi xin gửi hồ sơ ứng tuyển vị trí thực tập sinh trợ lý marketing. Vì hiện đang theo học chuyên ngành truyền thông, tôi đã tích lũy kỹ năng số vững vàng. Năng động và tự chủ, tôi mong muốn phát triển trong đội ngũ của quý công ty. Tôi luôn sẵn sàng cho buổi phỏng vấn. Xin trân trọng kính chào.' },

    { c: 3, ktra: 1, id: 't1', k: 'bo', q: 'Kiểm tra A2-U11: hoàn thành các câu sau.', d: [['___ j’aime ce métier, je suis très motivé.', 'Comme'], ['Elle a un bon profil, ___ elle a été embauchée.', 'donc'], ['Ton contrat est signé, ___ aussi.', 'le mien'], ['J’ai un ___ d’embauche jeudi matin.', 'entretien'], ['Elle travaille chez elle en ___.', 'télétravail']], w: 'Tổng hợp ngữ pháp & từ vựng A2 Unité 11.', src: 'Kiểm tra tổng hợp A2 Unité 11' },
  ],
  ess: [
    'Nguyên nhân: Comme (đầu câu) · parce que / car (giữa câu) | Hệ quả: donc / alors',
    'Đại từ sở hữu: le mien / la mienne / les miens · le nôtre / le vôtre / le leur',
    'Thư trang trọng: Madame, Monsieur → Je reste à votre disposition → Veuillez agréer…',
  ],
};

/* ==================== A2 UNITÉ 12 ==================== */
window.EDITO_BAI[32] = {
  ma: 'a2u12',
  mt: 'Mục tiêu A2-U12: nói về thiên nhiên, bảo vệ môi trường, cam kết hành động, diễn đạt mục đích (pour / afin de) và làm quen với Subjonctif présent sau il faut que.',
  chang: [
    {
      t: 'Thiên nhiên, khí hậu & Diễn đạt mục đích',
      noi: 'Nous trions nos déchets et nous prenons le vélo pour protéger la biodiversité.',
      tu: ['la biodiversité', 'le climat', 'la forêt', 'les déchets (m)', 'trier', 'recycler', 'préserver'],
      doc: ['A'],
      gram: [0],
      gt: 0,
    },
    {
      t: 'Cam kết hành động & Làm quen Subjonctif présent',
      noi: "Il faut que nous réduisions notre consommation d'énergie et que chacun agisse au quotidien.",
      tu: ["l'énergie renouvelable (f)", 'la pollution', 'réduire', "s'engager", 'bénévole', 'écologique', 'agir'],
      doc: ['B'],
      gram: [1],
      gt: 1,
      phon: 0,
      vh: true,
    },
    {
      t: 'Hành trình A2 hoàn chỉnh & Kiểm tra A2-U12',
      noi: "Planter des arbres en ville permet de rafraîchir l'air et d'améliorer notre cadre de vie.",
      tu: ['le jardin partagé', 'la faune', 'la flore', 'sensibiliser', 'citoyen, citoyenne', "l'avenir (m)"],
      doc: ['C'],
      gram: [],
      ess: true,
    },
  ],
  gt: [
    {
      t: 'Diễn đạt mục đích hành động xanh',
      l: [
        ['J’utilise une gourde réutilisable afin de limiter le plastique.', 'Mình dùng bình nước tái sử dụng nhằm hạn chế rác nhựa.'],
        ['Nous organisons un nettoyage de plage pour sensibiliser les habitants.', 'Chúng mình tổ chức dọn bãi biển để nâng cao ý thức người dân.'],
      ],
    },
    {
      t: 'Kêu gọi cam kết & hành động',
      l: [
        ['Il faut que nous fassions tous un effort pour le climat.', 'Tất cả chúng ta đều cần nỗ lực vì khí hậu.'],
        ['Il est essentiel que les villes créent plus d’espaces verts.', 'Việc các thành phố tạo thêm mảng xanh là vô cùng thiết yếu.'],
      ],
    },
  ],
  vh: {
    t: 'Văn hóa: Công viên quốc gia & Vườn cộng đồng tại Pháp',
    l: [
      ['Parcs nationaux & Jardins partagés', 'Pháp có 11 Công viên quốc gia (như Vanoise, Calanques, Cévennes) bảo tồn hệ động thực vật quý hiếm. Ngay giữa các đô thị lớn như Paris hay Lyon, mô hình « jardin partagé » (vườn rau cộng đồng do cư dân cùng trồng) rất được yêu thích.', 'Hoàn thành Unité 12 cũng là lúc bạn đủ nền tảng vững vàng để tự tin bước vào kỳ thi DELF A2 và chinh phục tiếp ÉDITO B1!'],
    ],
  },
  vocab: [
    {
      g: 'Thiên nhiên & Bảo vệ môi trường',
      l: [
        ['la biodiversité', 'la bjodivɛʁsite', 'đa dạng sinh học', 'Les abeilles sont essentielles à la biodiversité.', 'Loài ong rất thiết yếu cho đa dạng sinh học.'],
        ['le climat', 'lə klima', 'khí hậu', 'Le réchauffement du climat inquiète les scientifiques.', 'Biến đổi khí hậu khiến các nhà khoa học lo ngại.'],
        ['la forêt', 'la fɔʁɛ', 'khu rừng', 'Nous aimons nous promener dans la forêt.', 'Chúng mình thích đi dạo trong rừng.'],
        ['les déchets (m)', 'le deʃɛ', 'rác thải', 'Il faut réduire nos déchets plastiques.', 'Cần giảm lượng rác thải nhựa của chúng ta.'],
        ['trier', 'tʁije', 'phân loại (rác)', 'Chez nous, on trie le verre, le papier et le plastique.', 'Ở nhà mình phân loại thủy tinh, giấy và nhựa.'],
        ['recycler', 'ʁəsikle', 'tái chế', 'On peut recycler facilement les bouteilles en verre.', 'Ta có thể tái chế chai thủy tinh dễ dàng.'],
        ['préserver', 'pʁezɛʁve', 'bảo tồn, gìn giữ', 'Il est urgent de préserver les océans.', 'Bảo tồn đại dương là việc cấp bách.'],
      ],
    },
    {
      g: 'Cam kết xanh & Công dân',
      l: [
        ["l'énergie renouvelable (f)", 'leneʁʒi ʁənuvlabl', 'năng lượng tái tạo', 'Le solaire est une énergie renouvelable.', 'Năng lượng mặt trời là năng lượng tái tạo.'],
        ['la pollution', 'la pɔlysjɔ̃', 'ô nhiễm', 'Les transports doux diminuent la pollution de l’air.', 'Phương tiện xanh giúp giảm ô nhiễm không khí.'],
        ['réduire', 'ʁedɥiʁ', 'cắt giảm', 'Comment réduire sa consommation d’électricité ?', 'Làm sao giảm lượng điện tiêu thụ?'],
        ["s'engager", 'sɑ̃ɡaʒe', 'cam kết, dấn thân tham gia', 'Beaucoup de jeunes s’engagent pour l’écologie.', 'Nhiều bạn trẻ tham gia hoạt động vì môi trường.'],
        ['bénévole', 'benevɔl', 'tình nguyện viên', 'Elle est bénévole dans une association locale.', 'Cô ấy là tình nguyện viên tại hội địa phương.'],
        ['écologique', 'ekɔlɔʒik', 'sinh thái, thân thiện môi trường', 'Prendre le train est un choix plus écologique.', 'Đi tàu hỏa là lựa chọn thân thiện môi trường hơn.'],
        ['agir', 'aʒiʁ', 'hành động', 'Il est temps d’agir ensemble !', 'Đã đến lúc cùng nhau hành động!'],
        ['le jardin partagé', 'lə ʒaʁdɛ̃ paʁtaʒe', 'vườn cộng đồng', 'Nous cultivons des tomates dans un jardin partagé.', 'Chúng mình trồng cà chua ở khu vườn cộng đồng.'],
        ['la faune', 'la fon', 'hệ động vật', 'Ce parc protège la faune locale.', 'Công viên này bảo vệ hệ động vật bản địa.'],
        ['la flore', 'la flɔʁ', 'hệ thực vật', 'La flore de montagne est très fragile.', 'Hệ thực vật vùng núi rất mong manh.'],
        ['sensibiliser', 'sɑ̃sibilize', 'nâng cao nhận thức', 'Cet atelier sensibilise les enfants au tri.', 'Xưởng này nâng cao nhận thức phân loại rác cho trẻ em.'],
        ['citoyen, citoyenne', 'sitwajɛ̃', 'công dân', 'Chaque geste citoyen compte.', 'Mỗi hành động công dân đều có ý nghĩa.'],
        ["l'avenir (m)", 'lavniʁ', 'tương lai', 'Nous préparons l’avenir des générations futures.', 'Chúng ta đang chuẩn bị tương lai cho thế hệ mai sau.'],
      ],
    },
  ],
  docs: [
    {
      id: 'A',
      t: 'Un geste simple pour la planète',
      vi: 'Tác động từ thói quen phân loại và tái chế rác hằng ngày',
      p: 180,
      l: [
        ['Affiche', "Trier ses déchets prend quelques secondes mais change tout ! Le papier, le verre et le métal sont recyclés afin de préserver les ressources naturelles et la biodiversité.", 'Phân loại rác chỉ mất vài giây nhưng thay đổi tất cả! Giấy, thủy tinh và kim loại được tái chế nhằm bảo tồn tài nguyên thiên nhiên và đa dạng sinh học.'],
      ],
      q: [
        { q: 'Dans quel but trie-t-on le papier, le verre et le métal ?', o: ['afin de préserver les ressources et la biodiversité', 'pour payer plus d’impôts', 'pour jeter plus vite'], a: 0, w: 'Afin de préserver les ressources naturelles et la biodiversité.' },
      ],
    },
    {
      id: 'B',
      t: 'S’engager comme bénévole',
      vi: 'Cuộc trò chuyện về hoạt động trồng cây cuối tuần',
      p: 184,
      l: [
        ['Marc', "Samedi, notre association plante cinquante arbres près de la rivière. Tu viens avec nous ?", 'Thứ Bảy hội mình trồng 50 cây xanh gần bờ sông. Cậu đi cùng không?'],
        ['Clara', "Avec plaisir ! Il faut que nous agissions concrètement pour le climat et que nous sensibilisions les plus jeunes.", 'Rất sẵn lòng! Chúng ta cần hành động thiết thực vì khí hậu và nâng cao nhận thức cho thế hệ trẻ.'],
      ],
      q: [
        { q: 'Que fait l’association de Marc samedi ?', o: ['elle plante cinquante arbres près de la rivière', 'elle vend des vélos', 'elle ferme le parc'], a: 0, w: 'Notre association plante cinquante arbres près de la rivière.' },
      ],
    },
    {
      id: 'C',
      t: 'Les jardins partagés en ville',
      vi: 'Mảng xanh gắn kết hàng xóm trong đô thị',
      p: 188,
      l: [
        ['Article', "Dans de nombreux quartiers, les habitants transforment un terrain vide en jardin partagé. C'est un projet citoyen et écologique : on y protège la flore locale, on récolte des légumes frais et on crée de la convivialité pour préparer un avenir plus vert.", 'Ở nhiều khu phố, cư dân biến bãi đất trống thành vườn cộng đồng. Đó là dự án công dân và sinh thái: vừa bảo vệ thực vật bản địa, thu hoạch rau tươi, vừa tạo sự gắn kết cho một tương lai xanh hơn.'],
      ],
      q: [
        { q: 'Qu’apporte un jardin partagé aux habitants ?', o: ['des légumes frais, la protection de la flore et de la convivialité', 'plus de circulation automobile', 'moins d’espaces verts'], a: 0, w: 'On y protège la flore locale, on récolte des légumes frais et on crée de la convivialité.' },
      ],
    },
  ],
  gram: [
    {
      n: "L'expression du but : pour / afin de + Infinitif",
      vi: 'Diễn đạt mục đích "để / nhằm"',
      tb: [
        ['Cấu trúc', 'Sắc thái', 'Ví dụ'],
        ['pour + V nguyên mẫu', 'Thông dụng (nói & viết)', 'Je prends le vélo pour réduire la pollution.'],
        ['afin de + V nguyên mẫu', 'Trang trọng hơn một chút', 'Nous trions nos déchets afin de préserver la nature.'],
        ['pour + danh từ', 'Vì mục đích gì', 'Elle s’engage pour l’environnement.'],
      ],
      p: ['Chỉ dùng pour / afin de + V nguyên mẫu khi HAI VẾ CÓ CÙNG CHỦ NGỮ.'],
      ex: [['Il éteint la lumière pour économiser l’énergie.', 'Anh ấy tắt đèn để tiết kiệm điện.'], ['Ils organisent une fête afin de sensibiliser le quartier.', 'Họ tổ chức ngày hội nhằm nâng cao ý thức khu phố.']],
      loi: ['Je recycle afin de je protège la forêt.', 'Je recycle afin de protéger la forêt.', 'Sau afin de luôn là động từ nguyên mẫu (protéger).'],
    },
    {
      n: 'Découverte du Subjonctif présent (sau il faut que)',
      vi: 'Làm quen thức Giả định (cầu nối quan trọng lên B1)',
      tb: [
        ['Cách thành lập', 'Gốc ngôi ils ở Hiện tại + đuôi -e, -es, -e, -ions, -iez, -ent'],
        ['Động từ thường', 'agir → qu’il agisse · trier → que nous triions · protéger → qu’on protège'],
        ['Bất quy tắc cốt lõi', 'être → que je sois · avoir → que tu aies · faire → qu’il fasse · aller → que nous allions · pouvoir → qu’on puisse'],
      ],
      p: ['Khi có chủ ngữ cụ thể sau « il faut que… » (cần rằng ai đó làm gì), động từ phía sau chia ở Subjonctif présent.'],
      ex: [['Il faut que nous fassions attention à l’eau.', 'Chúng ta cần chú ý tiết kiệm nước.'], ['Il faut que tu sois bénévole avec nous !', 'Cậu phải làm tình nguyện viên cùng bọn mình đấy!']],
      loi: ['Il faut que nous faisons un effort.', 'Il faut que nous fassions un effort.', 'Sau il faut que phải chia Subjonctif: faire → que nous fassions.'],
    },
  ],
  phon: [
    {
      t: 'Nối âm (liaison) với tính từ và mạo từ số nhiều',
      p: 'Luôn nối âm [z] giữa mạo từ/tính từ số nhiều và danh từ bắt đầu bằng nguyên âm: les arbres [lezaʁbʁ], des énergies [dezeneʁʒi], nos amis [nozami].',
      l: [['les arbres [lezaʁbʁ] / des énergies [dezeneʁʒi]', 'Đọc mượt âm [z] nối sang nguyên âm kế tiếp']],
    },
  ],
  tro: {
    do: {
      l: [
        ['Séparer le verre, le papier et le plastique avant de les jeter.', 'Phân loại rác theo từng nhóm.', 'trier'],
        ['Ensemble des animaux d’une région.', 'Hệ động vật của một vùng.', 'faune'],
        ['Personne qui aide une association gratuitement par conviction.', 'Người tham gia hoạt động cộng đồng không nhận lương.', 'bénévole'],
      ],
    },
  },
  qz: [
    { c: 1, id: '1a', k: 'bo', q: 'Hoàn thành câu diễn đạt mục đích (pour / afin de + V).', d: [['Je prends le train ___ (réduire) mon empreinte carbone.', 'pour réduire'], ['Nous plantons des arbres ___ (préserver) la biodiversité.', 'afin de préserver'], ['Elle trie ses déchets ___ (recycler) le verre.', 'pour recycler']], w: 'Pour / afin de + động từ nguyên mẫu.' },
    { c: 1, id: '1b', k: 'chon', q: 'Cặp từ nào nghĩa là « hệ động vật và hệ thực vật »?', o: ['la faune et la flore', 'le climat et le retard', 'le stage et le diplôme'], a: 0, w: 'Faune (động vật) – flore (thực vật).' },
    { c: 1, id: '1c', k: 'xep', q: 'Chúng tôi phân loại rác để bảo vệ thiên nhiên.', o: ['nos déchets', 'Nous trions', 'la nature.', 'pour préserver'], s: 'Nous trions nos déchets pour préserver la nature.', w: 'Pour + động từ nguyên mẫu.' },
    { c: 1, id: '1d', k: 'loi', o: ['J’utilise', 'le', 'vélo', 'afin', 'de', 'je', 'limite', 'la', 'pollution.'], a: 5, sua: 'J’utilise le vélo afin de limiter la pollution.', w: 'Cùng chủ ngữ → afin de + V nguyên mẫu.' },
    { c: 1, id: '1e', k: 'ghep', q: 'Nối từ vựng môi trường với nghĩa.', cap: [['trier', 'phân loại rác'], ['recycler', 'tái chế'], ['préserver', 'bảo tồn'], ['la biodiversité', 'đa dạng sinh học']], w: 'Từ vựng sinh thái.' },

    { c: 2, id: '2a', k: 'bo', q: 'Chia Subjonctif présent sau « il faut que ».', d: [['Il faut que nous (faire) ___ un effort.', 'fassions'], ['Il faut que tu (être) ___ plus attentif.', 'sois'], ['Il faut qu’on (agir) ___ dès aujourd’hui.', 'agisse']], w: 'Faire → fassions; être → sois; agir → agisse.' },
    { c: 2, id: '2b', k: 'chon', q: 'Câu nào chia ĐÚNG Subjonctif sau « Il faut que »?', o: ['Il faut que nous allons au parc.', 'Il faut que nous allions au parc.', 'Il faut que nous irons au parc.'], a: 1, w: 'Aller ở Subjonctif ngôi nous → allions.' },
    { c: 2, id: '2c', k: 'xep', q: 'Chúng ta cần phải hành động vì tương lai.', o: ['nous agissions', 'Il faut que', "pour l'avenir."], s: "Il faut que nous agissions pour l'avenir.", w: 'Agir → que nous agissions.' },
    { c: 2, id: '2d', k: 'loi', o: ['Il', 'faut', 'que', 'chacun', 'fait', 'un', 'geste', 'écologique.'], a: 4, sua: 'Il faut que chacun fasse un geste écologique.', w: 'Faire ở Subjonctif ngôi il/chacun → fasse.' },
    { c: 2, id: '2e', k: 'noi', q: 'Bạn đề xuất 3 hành động xanh dễ làm mỗi ngày để bảo vệ môi trường.', mau: "Pour préserver la planète, je trie mes déchets chaque jour et je me déplace à vélo afin de réduire la pollution. Je pense qu'il faut que nous fassions tous attention à l'eau et que nous soutenions les énergies renouvelables.", vi: 'Để bảo tồn hành tinh, mình phân loại rác mỗi ngày và đi xe đạp nhằm giảm ô nhiễm. Mình nghĩ tất cả chúng ta đều cần tiết kiệm nước và ủng hộ năng lượng tái tạo.' },

    { c: 3, id: '3a', k: 'bo', q: 'Điền từ thích hợp (bénévole, jardin partagé, sensibiliser, écologique).', d: [['Il cultive des herbes dans un ___.', 'jardin partagé'], ['Cette association veut ___ les écoles au climat.', 'sensibiliser'], ['Le train est un transport plus ___.', 'écologique']], w: 'Từ vựng cam kết xanh.' },
    { c: 3, id: '3b', k: 'chon', q: 'Trong cụm « les énergies renouvelables », có âm nối nào giữa « les » và « énergies »?', o: ['[z]', '[t]', 'không nối âm'], a: 0, w: 'Liaison bắt buộc: les énergies [lezeneʁʒi].' },
    { c: 3, id: '3c', k: 'xep', q: 'Nhiều bạn trẻ cam kết hành động vì khí hậu.', o: ['Beaucoup de jeunes', 'pour le climat.', "s'engagent"], s: "Beaucoup de jeunes s'engagent pour le climat.", w: 'S’engager pour + danh từ.' },
    { c: 3, id: '3d', k: 'loi', o: ['Il', 'faut', 'que', 'tu', 'es', 'bénévole', 'ce', 'samedi.'], a: 4, sua: 'Il faut que tu sois bénévole ce samedi.', w: 'Être ở Subjonctif ngôi tu → sois.' },
    { c: 3, id: '3e', k: 'viet', q: 'Viết bài kêu gọi ngắn 60–70 từ mời mọi người tham gia ngày hội sống xanh tại khu phố.', mau: "Chers voisins, samedi prochain nous organisons une journée citoyenne au jardin partagé afin de sensibiliser le quartier à la biodiversité. Nous allons planter des fleurs pour protéger la flore locale et trier les déchets du parc. Il faut que nous agissions ensemble pour offrir un bel avenir à nos enfants. Venez nombreux comme bénévoles !", vi: 'Thân gửi bà con khu phố, thứ Bảy tới chúng tôi tổ chức ngày hội công dân tại vườn cộng đồng nhằm nâng cao nhận thức về đa dạng sinh học. Chúng ta sẽ trồng hoa để bảo vệ thực vật bản địa và phân loại rác công viên. Chúng ta cần cùng nhau hành động vì tương lai tươi đẹp cho con em. Hãy đến tham gia tình nguyện thật đông nhé!' },

    { c: 3, ktra: 1, id: 't1', k: 'bo', q: 'Kiểm tra A2-U12: hoàn thành các câu sau.', d: [['Je marche ___ réduire la pollution.', 'pour'], ['Il faut que nous (faire) ___ attention à la nature.', 'fassions'], ['Il faut que tu (pouvoir) ___ venir samedi.', 'puisses'], ['Nous trions nos ___ chaque semaine.', 'déchets'], ['Le solaire est une énergie ___.', 'renouvelable']], w: 'Tổng hợp ngữ pháp & từ vựng A2 Unité 12 — Chúc mừng bạn hoàn thành trọn bộ ÉDITO A2!', src: 'Kiểm tra tổng hợp A2 Unité 12' },
  ],
  ess: [
    'Mục đích (cùng chủ ngữ): pour + V / afin de + V',
    'Subjonctif présent sau il faut que: être→sois, avoir→aies, faire→fasse, aller→aille, pouvoir→puisse',
    'Môi trường: trier, recycler, préserver la biodiversité, s’engager pour l’avenir',
  ],
};
