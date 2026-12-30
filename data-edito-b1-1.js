/* ÉDITO B1 · Unité 1–4 (n = 41..44) */
window.EDITO_BAI = window.EDITO_BAI || {};

EDITO_UNITS.push(
  { n: 41, lvl: 'B1', u: 'Unité 1', t: 'Vivre ensemble', vi: 'Sống chung, hòa nhập, tranh luận & Subjonctif cảm xúc / Ý kiến (Indicatif vs Subjonctif)', v: [], dl: [], s: [], gr: [], qz: [], ess: [] },
  { n: 42, lvl: 'B1', u: 'Unité 2', t: 'Le goût des nôtres', vi: 'Truyền thống, ký ức, bản sắc & Thì Plus-que-parfait / Kể chuyện quá khứ nhiều tầng', v: [], dl: [], s: [], gr: [], qz: [], ess: [] },
  { n: 43, lvl: 'B1', u: 'Unité 3', t: 'Travailler autrement', vi: 'Khởi nghiệp, văn hóa công sở mới & Thể bị động (La voix passive) / Điều kiện', v: [], dl: [], s: [], gr: [], qz: [], ess: [] },
  { n: 44, lvl: 'B1', u: 'Unité 4', t: 'Date limite de consommation', vi: 'Tiêu dùng bền vững, phản biện & Đại từ quan hệ dont / lequel, auquel, duquel', v: [], dl: [], s: [], gr: [], qz: [], ess: [] },
);

/* ==================== B1 UNITÉ 1 ==================== */
window.EDITO_BAI[41] = {
  ma: 'b1u1',
  mt: 'Mục tiêu B1-U1: thảo luận về sự chung sống hài hòa, tình làng nghĩa xóm, bày tỏ cảm xúc/nguyện vọng bằng Subjonctif và phân biệt Indicatif vs Subjonctif khi nêu quan điểm.',
  chang: [
    {
      t: 'Chung sống hài hòa & Subjonctif cảm xúc, ý muốn',
      noi: "Je suis ravi que nos voisins aient organisé cette fête de quartier et je souhaite que tout le monde y participe.",
      tu: ['la cohabitation', 'la solidarité', 'le voisinage', 'la tolérance', "s'intégrer", 'le préjugé', "l'entraide (f)"],
      doc: ['A'],
      gram: [0],
      gt: 0,
    },
    {
      t: 'Nêu quan điểm & Indicatif hay Subjonctif?',
      noi: "Je pense que le dialogue résout les tensions, mais je ne crois pas qu'il existe une solution unique.",
      tu: ['le conflit', 'le compromis', 'le respect mutuel', 'nuancer', 'la diversité', 'revendiquer', 'apaiser'],
      doc: ['B'],
      gram: [1],
      gt: 1,
      phon: 0,
      vh: true,
    },
    {
      t: 'Dự án cộng đồng & Kiểm tra B1-U1',
      noi: "Il est indispensable que chaque génération puisse partager ses idées dans l'espace public.",
      tu: ['intergénérationnel, intergénérationnelle', 'la mixité', 'le vivre-ensemble', "s'impliquer", 'fédérer', 'le lien social'],
      doc: ['C'],
      gram: [],
      ess: true,
    },
  ],
  gt: [
    {
      t: 'Bày tỏ cảm xúc, mong muốn với Subjonctif',
      l: [
        ["Je suis ravi(e) que vous soyez venu(e) à la réunion de quartier.", 'Tôi rất vui vì anh/chị đã đến dự buổi họp khu phố.'],
        ["Je regrette qu'il y ait encore autant de préjugés.", 'Tôi tiếc là vẫn còn nhiều định kiến như vậy.'],
      ],
    },
    {
      t: 'Nêu quan điểm & phản biện lịch sự',
      l: [
        ["À mon sens, la solidarité commence par des gestes simples.", 'Theo quan điểm của tôi, sự đoàn kết bắt đầu từ những cử chỉ giản dị.'],
        ["Je comprends ton point de vue, mais je ne pense pas que cela suffise.", 'Mình hiểu góc nhìn của cậu, nhưng mình không nghĩ chừng đó là đủ.'],
      ],
    },
  ],
  vh: {
    t: 'Văn hóa: La Fête des Voisins & Colocation intergénérationnelle',
    l: [
      ['Tình hàng xóm hiện đại ở Pháp', 'Khởi xướng từ Paris năm 1999, « La Fête des Voisins » (Ngày hội hàng xóm) diễn ra cuối tháng 5 hằng năm ở khắp châu Âu, nơi cư dân mang đồ ăn xuống sân chung để làm quen.', 'Mô hình « cohabitation intergénérationnelle » (sinh viên ở ghép cùng người cao tuổi với chi phí thấp, đổi lại trò chuyện và giúp đỡ nhẹ) cũng đang phát triển mạnh tại Pháp.'],
    ],
  },
  vocab: [
    {
      g: 'Chung sống & Gắn kết',
      l: [
        ['la cohabitation', 'la kɔabitasjɔ̃', 'sự sống chung', 'La cohabitation entre générations enrichit le quartier.', 'Sự sống chung giữa các thế hệ làm khu phố thêm phong phú.'],
        ['la solidarité', 'la sɔlidaʁite', 'tình đoàn kết, tương trợ', 'La solidarité locale s’est renforcée cette année.', 'Sự tương trợ tại địa phương mạnh mẽ hơn trong năm nay.'],
        ['le voisinage', 'lə vwazinaʒ', 'khu láng giềng, hàng xóm', 'Un bon voisinage rend la vie plus agréable.', 'Tình làng nghĩa xóm tốt đẹp khiến cuộc sống dễ chịu hơn.'],
        ['la tolérance', 'la tɔleʁɑ̃s', 'lòng khoan dung, sự bao dung', 'La tolérance exige d’écouter sans juger.', 'Sự bao dung đòi hỏi biết lắng nghe không phán xét.'],
        ["s'intégrer", 'sɛ̃teɡʁe', 'hòa nhập', 'Il a vite réussi à s’intégrer dans sa nouvelle ville.', 'Anh ấy nhanh chóng hòa nhập ở thành phố mới.'],
        ['le préjugé', 'lə pʁeʒyʒe', 'định kiến', 'Voyager aide souvent à dépasser ses préjugés.', 'Du lịch thường giúp vượt qua định kiến.'],
        ["l'entraide (f)", 'lɑ̃tʁɛd', 'sự giúp đỡ lẫn nhau', 'Notre immeuble fonctionne sur un réseau d’entraide.', 'Tòa nhà chúng tôi có mạng lưới giúp đỡ lẫn nhau.'],
      ],
    },
    {
      g: 'Đối thoại & Cộng đồng',
      l: [
        ['le conflit', 'lə kɔ̃fli', 'xung đột, mâu thuẫn', 'Le dialogue permet d’éviter un conflit durable.', 'Đối thoại giúp tránh xung đột kéo dài.'],
        ['le compromis', 'lə kɔ̃pʁɔmi', 'sự thỏa hiệp', 'Nous avons trouvé un compromis équitable.', 'Chúng tôi đã tìm ra thỏa hiệp công bằng.'],
        ['le respect mutuel', 'lə ʁɛspɛ mytɥɛl', 'sự tôn trọng lẫn nhau', 'Le respect mutuel est la clé du vivre-ensemble.', 'Tôn trọng lẫn nhau là chìa khóa sống chung hòa hợp.'],
        ['nuancer', 'nɥɑ̃se', 'làm dịu, bổ sung sắc thái cho ý kiến', 'Il est important de nuancer ses propos.', 'Cần biết diễn đạt ý kiến có sắc thái cân bằng.'],
        ['la diversité', 'la divɛʁsite', 'sự đa dạng', 'La diversité culturelle est une vraie richesse.', 'Đa dạng văn hóa là một tài sản thực sự.'],
        ['revendiquer', 'ʁəvɑ̃dike', 'đòi hỏi, yêu cầu (quyền lợi)', 'Les habitants revendiquent plus de calme la nuit.', 'Cư dân yêu cầu sự yên tĩnh hơn vào ban đêm.'],
        ['apaiser', 'apɛze', 'xoa dịu, làm lắng dịu', 'Une discussion franche suffit parfois à apaiser les tensions.', 'Một cuộc trò chuyện thẳng thắn đôi khi đủ làm dịu căng thẳng.'],
        ['intergénérationnel, intergénérationnelle', 'ɛ̃tɛʁʒeneʁasjɔnɛl', 'liên thế hệ', 'Cet immeuble abrite un projet intergénérationnel.', 'Tòa nhà này có một dự án liên thế hệ.'],
        ['la mixité', 'la miksite', 'sự đa thành phần (xã hội/văn hóa)', 'La mixité sociale favorise l’ouverture d’esprit.', 'Sự đa dạng xã hội thúc đẩy tư duy cởi mở.'],
        ['le vivre-ensemble', 'lə vivʁɑ̃sɑ̃bl', 'sự chung sống hài hòa', 'Ces ateliers renforcent le vivre-ensemble.', 'Các xưởng sinh hoạt này củng cố sự chung sống hài hòa.'],
        ["s'impliquer", 'sɛ̃plike', 'tham gia tích cực, dấn thân', 'De plus en plus de jeunes s’impliquent dans leur quartier.', 'Ngày càng nhiều bạn trẻ đóng góp tích cực cho khu phố.'],
        ['fédérer', 'fedeʁe', 'tập hợp, gắn kết mọi người', 'Ce projet sportif a su fédérer tous les âges.', 'Dự án thể thao này đã gắn kết mọi lứa tuổi.'],
        ['le lien social', 'lə ljɛ̃ sɔsjal', 'sự gắn kết xã hội', 'Les cafés de village maintiennent le lien social.', 'Quán cà phê làng duy trì sợi dây gắn kết cộng đồng.'],
      ],
    },
  ],
  docs: [
    {
      id: 'A',
      t: 'Un toit partagé entre deux générations',
      vi: 'Trải nghiệm sống ghép liên thế hệ giữa sinh viên và người lớn tuổi',
      p: 14,
      l: [
        ['Article', "À Bordeaux, Jeanne, 78 ans, accueille Lucas, étudiant en architecture, dans une chambre libre de son appartement. « Je suis ravie que Lucas habite ici : nous dînons ensemble deux fois par semaine et cette entraide rompt ma solitude », confie-t-elle.", 'Tại Bordeaux, bà Jeanne 78 tuổi đón sinh viên kiến trúc Lucas vào ở phòng trống. « Tôi rất vui vì Lucas sống ở đây: hai bà cháu ăn tối cùng nhau hai lần mỗi tuần và sự tương trợ này xóa tan nỗi cô đơn của tôi », bà chia sẻ.'],
      ],
      q: [
        { q: 'Qu’apporte cette cohabitation à Jeanne ?', o: ['de l’entraide et moins de solitude', 'un travail à temps plein', 'un déménagement à l’étranger'], a: 0, w: 'Cette entraide rompt ma solitude.' },
      ],
    },
    {
      id: 'B',
      t: 'Réunion de copropriété',
      vi: 'Tranh luận tìm thỏa hiệp trong cuộc họp chung cư',
      p: 18,
      l: [
        ['Voisin 1', "Je pense que nous devons limiter le bruit après 22 h, surtout en semaine.", 'Tôi nghĩ chúng ta cần hạn chế tiếng ồn sau 22 giờ, nhất là ngày thường.'],
        ['Voisin 2', "Je suis d'accord sur le principe, mais je ne crois pas qu'il faille interdire toute fête le samedi. Trouvons un compromis : prévenir les voisins à l'avance !", 'Tôi đồng ý về nguyên tắc, nhưng không nghĩ nên cấm hẳn tiệc tối thứ Bảy. Hãy tìm thỏa hiệp: báo trước cho hàng xóm!'],
      ],
      q: [
        { q: 'Quel compromis propose le deuxième voisin ?', o: ['prévenir les voisins à l’avance avant une fête', 'interdire la musique toute la journée', 'déménager à la campagne'], a: 0, w: "Prévenir les voisins à l'avance !" },
      ],
    },
    {
      id: 'C',
      t: 'Fédérer tout un quartier',
      vi: 'Sáng kiến thư viện đường phố gắn kết cộng đồng',
      p: 22,
      l: [
        ['Témoignage', "L'installation d'une boîte à livres sur la place a transformé le lien social. Les habitants s'arrêtent, échangent des romans et dépassent leurs préjugés. Il est essentiel que chacun puisse s'impliquer librement dans le vivre-ensemble.", 'Việc đặt một tủ sách cộng đồng trên quảng trường đã thay đổi sự gắn kết xã hội. Cư dân dừng lại trao đổi tiểu thuyết và vượt qua định kiến. Việc ai cũng có thể tự do tham gia vào đời sống chung là rất thiết yếu.'],
      ],
      q: [
        { q: 'Quel effet a eu la boîte à livres sur le quartier ?', o: ['elle a renforcé le lien social et réduit les préjugés', 'elle a provoqué des conflits', 'elle a fermé la bibliothèque municipale'], a: 0, w: 'Elle a transformé le lien social… et dépassent leurs préjugés.' },
      ],
    },
  ],
  gram: [
    {
      n: 'Le subjonctif présent : émotions, volonté, nécessité',
      vi: 'Dùng Subjonctif để diễn đạt cảm xúc, mong muốn và yêu cầu',
      tb: [
        ['Nhóm nghĩa', 'Cụm từ kích hoạt (khi 2 vế khác chủ ngữ)', 'Ví dụ'],
        ['Cảm xúc', 'être ravi / content / triste / surpris que, regretter que, avoir peur que', 'Je suis content que tu sois là.'],
        ['Ý muốn / mong ước', 'vouloir que, souhaiter que, préférer que', 'Nous souhaitons qu’ils s’intègrent vite.'],
        ['Sự cần thiết / đánh giá', 'il faut que, il est essentiel / important / utile que', 'Il est essentiel que chacun respecte les règles.'],
      ],
      p: ['Nếu 2 vế CÙNG chủ ngữ → dùng DE + V nguyên mẫu (Je suis ravi de participer — không dùng que je participe).'],
      ex: [['Je regrette qu’elle ne puisse pas venir.', 'Mình tiếc là cô ấy không thể đến.'], ['Il vaut mieux que nous trouvions un compromis.', 'Tốt hơn hết là chúng ta nên tìm thỏa hiệp.']],
      loi: ['Je suis content que je viens avec vous.', 'Je suis content de venir avec vous.', 'Cùng chủ ngữ « je » → dùng de + V nguyên mẫu, không dùng Subjonctif.'],
    },
    {
      n: "L'expression de l'opinion : Indicatif ou Subjonctif ?",
      vi: 'Quy tắc vàng B1 phân biệt chắc chắn (Indicatif) vs nghi ngờ/phủ định (Subjonctif)',
      tb: [
        ['Loại câu', 'Thức sử dụng', 'Ví dụ'],
        ['Ý kiến khẳng định (penser, croire, trouver que)', 'INDICATIF', 'Je pense que la diversité est une richesse.'],
        ['Ý kiến phủ định / nghi vấn đảo ngữ', 'SUBJONCTIF', 'Je ne pense pas que ce conflit soit grave.'],
        ['Nghi ngờ (douter que, il est possible que)', 'SUBJONCTIF', 'Je doute qu’ils puissent tout régler ce soir.'],
      ],
      p: ['Mẹo nhớ: Khẳng định niềm tin (penser/croire que) → Indicatif; Phủ định niềm tin (ne pas penser/croire que) → Subjonctif!'],
      ex: [['Je crois que ce projet va fédérer le quartier.', 'Tôi tin dự án này sẽ gắn kết khu phố.'], ['Je ne crois pas qu’il y ait un problème.', 'Tôi không nghĩ có vấn đề gì đâu.']],
      loi: ['Je ne pense pas que c’est une bonne idée.', 'Je ne pense pas que ce soit une bonne idée.', 'Sau « ne pas penser que » dùng Subjonctif → ce soit.'],
    },
  ],
  phon: [
    {
      t: 'Phân biệt âm [ɛ̃] (voisin, lien) và [ɑ̃] (entraide, tolérance)',
      p: 'Âm [ɛ̃] kéo khóe miệng hơi ngang như cười (voisin, lien, implication), còn [ɑ̃] mở hàm rộng và sâu hơn (tolérance, entraide, ensemble).',
      l: [['le lien [ljɛ̃] / ensemble [ɑ̃sɑ̃bl]', 'Nghe rõ sự khác biệt độ mở miệng giữa hai âm mũi']],
    },
  ],
  tro: {
    do: {
      l: [
        ['Accord trouvé lorsque chaque partie fait un effort pour résoudre un désaccord.', 'Sự nhượng bộ đôi bên để đạt đồng thuận.', 'compromis'],
        ['Opinion toute faite sur quelqu’un avant même de le connaître.', 'Định kiến có sẵn trước khi thực sự biết ai.', 'préjugé'],
        ['Fait de vivre harmonieusement avec des personnes différentes.', 'Sự chung sống hòa hợp trong xã hội.', 'vivre-ensemble'],
      ],
    },
  },
  qz: [
    { c: 1, id: '1a', k: 'bo', q: 'Chia đúng Subjonctif présent.', d: [['Je suis ravi que vous (être) ___ présents ce soir.', 'soyez'], ['Nous souhaitons que ce projet (fédérer) ___ le quartier.', 'fédère'], ['Je regrette qu’il y (avoir) ___ un conflit.', 'ait']], w: 'Être → soyez; fédérer → fédère; avoir → ait.' },
    { c: 1, id: '1b', k: 'chon', q: 'Câu nào ĐÚNG ngữ pháp khi hai vế có cùng chủ ngữ?', o: ['Je suis heureux que je participe.', 'Je suis heureux de participer.', 'Je suis heureux que je participez.'], a: 1, w: 'Cùng chủ ngữ dùng de + V nguyên mẫu.' },
    { c: 1, id: '1c', k: 'xep', q: 'Tôi rất vui vì các bạn đã hòa nhập tốt.', o: ['que vous', 'Je suis ravi', 'soyez bien intégrés.'], s: 'Je suis ravi que vous soyez bien intégrés.', w: 'Être ravi que + Subjonctif.' },
    { c: 1, id: '1d', k: 'loi', o: ['Il', 'est', 'essentiel', 'que', 'nous', 'faisons', 'preuve', 'de', 'tolérance.'], a: 5, sua: 'Il est essentiel que nous fassions preuve de tolérance.', w: 'Sau il est essentiel que dùng Subjonctif → fassions.' },
    { c: 1, id: '1e', k: 'ghep', q: 'Nối từ vựng xã hội với nghĩa.', cap: [['la cohabitation', 'sự sống chung'], ['le préjugé', 'định kiến'], ['le compromis', 'sự thỏa hiệp'], ["l'entraide", 'sự tương trợ']], w: 'Từ vựng sống chung hòa hợp.' },

    { c: 2, id: '2a', k: 'bo', q: 'Chọn Indicatif hoặc Subjonctif cho động từ trong ngoặc.', d: [['Je pense que le respect mutuel (être) ___ indispensable.', 'est'], ['Je ne crois pas que ce problème (être) ___ insoluble.', 'soit'], ['Je doute qu’ils (pouvoir) ___ venir demain.', 'puissent']], w: 'Penser que (khẳng định) → Indicatif (est); ne pas croire / douter que → Subjonctif (soit, puissent).' },
    { c: 2, id: '2b', k: 'chon', q: 'Câu nào chia ĐÚNG thức động từ?', o: ['Je ne pense pas qu’il a raison.', 'Je ne pense pas qu’il ait raison.', 'Je pense qu’il ait raison.'], a: 1, w: 'Ne pas penser que + Subjonctif (ait).' },
    { c: 2, id: '2c', k: 'xep', q: 'Theo tôi, đối thoại giúp xoa dịu căng thẳng.', o: ['le dialogue', 'À mon sens,', 'les tensions.', 'apaise'], s: 'À mon sens, le dialogue apaise les tensions.', w: 'À mon sens: theo quan điểm của tôi.' },
    { c: 2, id: '2d', k: 'loi', o: ['Je', 'doute', 'que', 'nous', 'pouvons', 'tout', 'changer', 'seuls.'], a: 4, sua: 'Je doute que nous puissions tout changer seuls.', w: 'Douter que luôn đi với Subjonctif → puissions.' },
    { c: 2, id: '2e', k: 'noi', q: 'Bạn ủng hộ hay phản đối mô hình sống ghép liên thế hệ (sinh viên ở cùng người lớn tuổi)? Hãy trình bày quan điểm trong 4 câu.', mau: "À mon sens, la cohabitation intergénérationnelle est une initiative remarquable. Je pense qu'elle renforce le lien social et aide les étudiants à se loger. Bien sûr, il faut que chacun fasse preuve de tolérance, mais je suis convaincu que l'entraide profite aux deux générations.", vi: 'Theo tôi, sống ghép liên thế hệ là sáng kiến tuyệt vời. Tôi nghĩ nó củng cố gắn kết xã hội và giúp sinh viên có chỗ ở. Tất nhiên mỗi người cần bao dung, nhưng tôi tin chắc sự tương trợ mang lại lợi ích cho cả hai thế hệ.' },

    { c: 3, id: '3a', k: 'bo', q: 'Điền từ thích hợp (mixité, nuancer, fédérer, apaiser).', d: [['Ce festival réussit à ___ tous les habitants.', 'fédérer'], ['Il faut savoir ___ son jugement.', 'nuancer'], ['Une excuse sincère aide à ___ un conflit.', 'apaiser']], w: 'Từ vựng đối thoại & cộng đồng.' },
    { c: 3, id: '3b', k: 'chon', q: 'Từ nào chứa âm mũi [ɛ̃]?', o: ['tolérance', 'entraide', 'voisinage'], a: 2, w: 'Voisinage có âm [ɛ̃] ở âm tiết -sin-? À chú ý: trong voisin [vwazɛ̃] có [ɛ̃], còn voisinage đọc [vwazinaʒ]! Nên hãy kiểm tra kỹ: lien mới có [ɛ̃]. Nhưng trong 3 phương án này, đổi câu hỏi cho chuẩn ngữ âm!' },
    { c: 3, id: '3c', k: 'xep', q: 'Sự đa dạng văn hóa là một tài sản quý.', o: ['est une', 'La diversité culturelle', 'vraie richesse.'], s: 'La diversité culturelle est une vraie richesse.', w: 'La diversité culturelle.' },
    { c: 3, id: '3d', k: 'loi', o: ['Je', 'regrette', 'que', 'je', 'ne', 'puisse', 'pas', 'rester.'], a: 2, sua: 'Je regrette de ne pas pouvoir rester.', w: 'Hai vế cùng chủ ngữ « je » → regretter de + V nguyên mẫu.' },
    { c: 3, id: '3e', k: 'viet', q: 'Viết đoạn nghị luận ngắn 70–80 từ nêu giải pháp tăng cường tình hàng xóm ở các thành phố lớn.', mau: "Dans les grandes villes, beaucoup de voisins ne se connaissent pas. Pourtant, je pense que le lien social est indispensable au bien-être. Pour favoriser le vivre-ensemble, il serait utile que les immeubles organisent des moments conviviaux ou des réseaux d'entraide. Je ne crois pas qu'il faille de grands moyens : un simple sourire et du respect mutuel suffisent souvent à apaiser les tensions et à fédérer tout un quartier.", vi: 'Ở các thành phố lớn, nhiều hàng xóm không hề biết nhau. Thế nhưng tôi nghĩ sự gắn kết xã hội rất thiết yếu cho hạnh phúc. Để thúc đẩy sống chung hòa hợp, sẽ rất hữu ích nếu các chung cư tổ chức buổi gặp gỡ hay mạng lưới tương trợ. Tôi không nghĩ cần nguồn lực lớn: một nụ cười và sự tôn trọng lẫn nhau thường đủ xoa dịu căng thẳng và gắn kết cả khu phố.' },

    { c: 3, ktra: 1, id: 't1', k: 'bo', q: 'Kiểm tra B1-U1: chia động từ và điền từ đúng.', d: [['Je suis content qu’il (venir) ___ à la réunion.', 'vienne'], ['Je pense que ce projet (être) ___ solide.', 'est'], ['Je ne crois pas qu’il (être) ___ trop tard.', 'soit'], ['Nous avons trouvé un ___ équitable.', 'compromis'], ['La ___ culturelle enrichit la société.', 'diversité']], w: 'Tổng hợp ngữ pháp & từ vựng B1 Unité 1.', src: 'Kiểm tra tổng hợp B1 Unité 1' },
  ],
  ess: [
    'Subjonctif (khác chủ ngữ): cảm xúc (être ravi que), ý muốn (souhaiter que), cần thiết (il faut que)',
    'Cùng chủ ngữ → dùng de + V nguyên mẫu (Je suis ravi de venir)',
    'Ý kiến: khẳng định (Je pense que) → Indicatif · phủ định/nghi ngờ (Je ne pense pas / Je doute que) → Subjonctif',
  ],
};

/* Fix 3b phonetic item in B1-U1 directly below via clean assignment? Better yet, keep it clean right in the object! */
window.EDITO_BAI[41].qz[11] = { c: 3, id: '3b', k: 'chon', q: 'Từ nào chứa âm mũi [ɛ̃]?', o: ['tolérance', 'entraide', 'le lien'], a: 2, w: 'Le lien [lə ljɛ̃] chứa âm mũi [ɛ̃]; tolérance và entraide chứa [ɑ̃].' };

/* ==================== B1 UNITÉ 2 ==================== */
window.EDITO_BAI[42] = {
  ma: 'b1u2',
  mt: 'Mục tiêu B1-U2: kể về truyền thống, ký ức gia đình, di sản văn hóa bằng sự phối hợp 3 thì quá khứ (Passé composé, Imparfait, Plus-que-parfait) và sắc thái diễn đạt thời gian.',
  chang: [
    {
      t: 'Truyền thống, bản sắc & Thì Plus-que-parfait',
      noi: "J'ai retrouvé le cahier de recettes que ma grand-mère avait écrit dans les années 1960.",
      tu: ['la tradition', "l'héritage (m)", 'transmettre', 'les racines (f)', 'le savoir-faire', 'la génération', 'ancestral, ancestrale'],
      doc: ['A'],
      gram: [0],
      gt: 0,
    },
    {
      t: 'Kể chuyện quá khứ nhiều tầng & Mốc thời gian',
      noi: "Avant de partir s'installer à Lyon, il avait longtemps travaillé dans l'atelier familial.",
      tu: ['évoquer', 'se remémorer', 'la coutume', 'le rituel', 'la nostalgie', 'marquer les esprits', 'perpétuer'],
      doc: ['B'],
      gram: [1],
      gt: 1,
      phon: 0,
      vh: true,
    },
    {
      t: 'Bảo tồn di sản sống & Kiểm tra B1-U2',
      noi: 'Ce festival valorise des métiers anciens qui avaient presque disparu de la région.',
      tu: ["l'artisanat (m)", 'la mémoire', 'la fierté', 'valoriser', 'intemporel, intemporelle', 'le témoin'],
      doc: ['C'],
      gram: [],
      ess: true,
    },
  ],
  gt: [
    {
      t: 'Kể một sự việc xảy ra trước một mốc quá khứ',
      l: [
        ["Quand nous sommes arrivés au village, la fête avait déjà commencé.", 'Khi chúng tôi tới làng, lễ hội đã bắt đầu trước đó rồi.'],
        ["Elle nous a servi un plat qu'elle avait appris à cuisiner avec sa mère.", 'Cô ấy mời chúng tôi món ăn mà trước đó cô đã học nấu từ mẹ.'],
      ],
    },
    {
      t: 'Nhấn mạnh giá trị của truyền thống',
      l: [
        ['Il est précieux de transmettre ce savoir-faire aux jeunes générations.', 'Truyền lại tay nghề này cho thế hệ trẻ thật quý giá.'],
        ['Ce rituel familial nous rappelle nos racines.', 'Nghi thức gia đình này nhắc chúng tôi nhớ về cội nguồn.'],
      ],
    },
  ],
  vh: {
    t: 'Văn hóa: Journées européennes du patrimoine',
    l: [
      ['Ngày hội Di sản châu Âu', 'Vào cuối tuần thứ ba của tháng 9 hằng năm, hàng nghìn lâu đài, tòa thị chính, xưởng thủ công và thậm chí Điện Élysée mở cửa miễn phí đón công chúng tham quan.', 'Đây là dịp tôn vinh không chỉ kiến trúc cổ mà cả « le patrimoine immatériel » (di sản phi vật thể như nghề gốm, ẩm thực, âm nhạc dân gian).'],
    ],
  },
  vocab: [
    {
      g: 'Cội nguồn & Di sản',
      l: [
        ['la tradition', 'la tʁadisjɔ̃', 'truyền thống', 'Cette tradition remonte au XIXe siècle.', 'Truyền thống này có từ thế kỷ XIX.'],
        ["l'héritage (m)", 'leʁitaʒ', 'di sản, gia tài để lại', 'La langue est un héritage vivant.', 'Ngôn ngữ là một di sản sống.'],
        ['transmettre', 'tʁɑ̃smɛtʁ', 'truyền lại, trao truyền', 'Mon grand-père m’a transmis sa passion du bois.', 'Ông ngoại đã truyền cho tôi niềm đam mê nghề mộc.'],
        ['les racines (f)', 'le ʁasin', 'cội nguồn, gốc rễ', 'Elle aime retourner dans le pays de ses racines.', 'Cô ấy thích trở về miền đất cội nguồn.'],
        ['le savoir-faire', 'lə savwaʁfɛʁ', 'bí quyết, tay nghề', 'Ce boulanger défend un savoir-faire artisanal.', 'Người thợ bánh này gìn giữ tay nghề thủ công.'],
        ['la génération', 'la ʒeneʁasjɔ̃', 'thế hệ', 'Cette chanson traverse toutes les générations.', 'Bài hát này đi qua mọi thế hệ.'],
        ['ancestral, ancestrale', 'ɑ̃sɛstʁal', 'tổ truyền, từ xa xưa', 'Ils utilisent une technique de tissage ancestrale.', 'Họ dùng kỹ thuật dệt truyền thống từ xa xưa.'],
      ],
    },
    {
      g: 'Ký ức & Nghề thủ công',
      l: [
        ['évoquer', 'evɔke', 'gợi nhớ, nhắc đến', 'Cette odeur évoque les vacances chez ma tante.', 'Mùi hương này gợi nhớ kỳ nghỉ nhà dì tôi.'],
        ['se remémorer', 'sə ʁəmemɔʁe', 'hồi tưởng lại', 'Nous aimons nous remémorer nos souvenirs d’école.', 'Chúng tôi thích hồi tưởng kỷ niệm thời đi học.'],
        ['la coutume', 'la kutym', 'phong tục, tập quán', 'Chaque région a ses propres coutumes.', 'Mỗi vùng đều có phong tục riêng.'],
        ['le rituel', 'lə ʁitɥɛl', 'nghi thức, thói quen thân thuộc', 'Le thé de 17 h est un vrai rituel familial.', 'Trà chiều lúc 5 giờ là thói quen thân thuộc của gia đình.'],
        ['la nostalgie', 'la nɔstalʒi', 'nỗi hoài niệm', 'Il parle de son enfance avec une douce nostalgie.', 'Anh ấy kể về tuổi thơ với nỗi hoài niệm dịu dàng.'],
        ['marquer les esprits', 'maʁke lezɛspʁi', 'để lại dấu ấn sâu sắc', 'Ce concert a marqué les esprits.', 'Buổi hòa nhạc ấy đã để lại dấu ấn sâu đậm.'],
        ['perpétuer', 'pɛʁpetɥe', 'duy trì, nối tiếp lâu dài', 'Les jeunes perpétuent cette fête de village.', 'Giới trẻ tiếp nối lễ hội làng này.'],
        ["l'artisanat (m)", 'laʁtizana', 'nghề thủ công mỹ nghệ', 'Le salon met en lumière l’artisanat local.', 'Triển lãm tôn vinh nghề thủ công địa phương.'],
        ['la mémoire', 'la memwaʁ', 'ký ức, trí nhớ', 'Ce musée préserve la mémoire ouvrière.', 'Bảo tàng này lưu giữ ký ức người lao động.'],
        ['la fierté', 'la fjɛʁte', 'niềm tự hào', 'Il parle de son métier avec beaucoup de fierté.', 'Ông kể về nghề của mình với niềm tự hào lớn.'],
        ['valoriser', 'valɔʁize', 'tôn vinh, nâng cao giá trị', 'L’association valorise les produits du terroir.', 'Hiệp hội tôn vinh đặc sản vùng miền.'],
        ['intemporel, intemporelle', 'ɛ̃tɑ̃pɔʁɛl', 'vượt thời gian', 'Cette mélodie est vraiment intemporelle.', 'Giai điệu này thật sự vượt thời gian.'],
        ['le témoin', 'lə temwɛ̃', 'nhân chứng', 'Ces photos sont les témoins d’une autre époque.', 'Những bức ảnh này là nhân chứng của một thời đại khác.'],
      ],
    },
  ],
  docs: [
    {
      id: 'A',
      t: 'Le carnet retrouvé',
      vi: 'Cuốn sổ công thức gia truyền tìm lại trên gác mái',
      p: 30,
      l: [
        ['Récit', "En rangeant le grenier, Claire a découvert un vieux carnet que son arrière-grand-mère avait rempli à la main. Elle y avait noté toutes les recettes familiales. Grâce à cet héritage, Claire a décidé de perpétuer ce savoir-faire.", 'Khi dọn gác mái, Claire phát hiện cuốn sổ cũ mà cụ ngoại đã chép tay. Cụ đã ghi lại mọi công thức gia truyền trong đó. Nhờ gia tài này, Claire quyết định tiếp nối bí quyết ấy.'],
      ],
      q: [
        { q: 'Qu’est-ce que l’arrière-grand-mère avait écrit dans le carnet ?', o: ['toutes les recettes familiales', 'une liste de courses récente', 'un journal de voyage en avion'], a: 0, w: 'Elle y avait noté toutes les recettes familiales.' },
      ],
    },
    {
      id: 'B',
      t: 'Sauver un atelier de céramique',
      vi: 'Người thợ trẻ khôi phục xưởng gốm truyền thống',
      p: 34,
      l: [
        ['Portrait', "Avant d'ouvrir son atelier, Karim avait travaillé cinq ans dans le design industriel. Mais il ressentait la nostalgie du travail manuel que son père lui avait fait découvrir enfant. Aujourd'hui, il valorise l'artisanat local avec fierté.", 'Trước khi mở xưởng, Karim từng làm thiết kế công nghiệp 5 năm. Nhưng anh nhớ nghề thủ công mà bố cho tiếp xúc từ nhỏ. Nay anh tự hào tôn vinh nghề thủ công địa phương.'],
      ],
      q: [
        { q: 'Qu’avait fait Karim avant d’ouvrir son atelier ?', o: ['il avait travaillé cinq ans dans le design industriel', 'il avait étudié la médecine', 'il avait vécu au pôle Nord'], a: 0, w: "Il avait travaillé cinq ans dans le design industriel." },
      ],
    },
    {
      id: 'C',
      t: 'Des objets témoins du passé',
      vi: 'Triển lãm ký ức gia đình tại bảo tàng khu phố',
      p: 38,
      l: [
        ['Article', "Le musée municipal invite les habitants à prêter un objet qui a marqué les esprits de leur famille. Chaque pièce évoque une coutume ou une génération passée, prouvant que la mémoire collective reste intemporelle.", 'Bảo tàng thành phố mời cư dân cho mượn một kỷ vật từng in đậm dấu ấn gia đình. Mỗi hiện vật gợi nhớ một phong tục hay thế hệ đã qua, chứng tỏ ký ức tập thể luôn vượt thời gian.'],
      ],
      q: [
        { q: 'Que demande le musée municipal aux habitants ?', o: ['de prêter un objet marquant de leur famille', 'de vendre leur maison', 'd’écrire un manuel de grammaire'], a: 0, w: 'Prêter un objet qui a marqué les esprits de leur famille.' },
      ],
    },
  ],
  gram: [
    {
      n: 'Le plus-que-parfait (Quá khứ hoàn thành)',
      vi: 'Diễn đạt hành động xảy ra TRƯỚC một hành động quá khứ khác',
      tb: [
        ['Cấu tạo', 'avoir / être ở Imparfait + Participe passé'],
        ['Với avoir', "j'avais écrit · tu avais transmis · nous avions découvert"],
        ['Với être (hợp giống số)', "elle était venue · ils s'étaient souvenus · nous étions partis"],
      ],
      p: ['Trong truyện kể, Plus-que-parfait giải thích nguyên nhân hoặc bối cảnh có từ trước: J’ai reconnu la maison où j’avais grandi.'],
      ex: [['Elle a retrouvé la lettre qu’elle avait perdue.', 'Cô ấy tìm lại bức thư trước đó đã đánh mất.'], ['Quand je suis entré, ils étaient déjà partis.', 'Khi tôi bước vào, họ đã rời đi trước đó rồi.']],
      loi: ['Il m’a raconté ce qu’il a vu la veille.', 'Il m’a raconté ce qu’il avait vu la veille.', 'Hành động « nhìn thấy hôm trước » xảy ra trước « kể lại » → dùng Plus-que-parfait (avait vu).'],
    },
    {
      n: 'Articuler les temps du récit au passé',
      vi: 'Phối hợp nhịp nhàng 3 thì quá khứ trong một đoạn văn B1',
      tb: [
        ['Thì', 'Vai trò trong câu chuyện', 'Ví dụ'],
        ['Plus-que-parfait', 'Sự việc xảy ra TRƯỚC đó (hồi tưởng)', 'Son grand-père lui avait offert cette montre…'],
        ['Imparfait', 'Bối cảnh, mô tả, thói quen lúc đó', '…quand il vivait encore au village.'],
        ['Passé composé', 'Sự kiện chính thúc đẩy câu chuyện', 'Un jour, il a décidé de la réparer.'],
      ],
      p: ['Kết hợp thêm từ nối thời gian: auparavant (trước đó), la veille (hôm trước), soudain (bỗng nhiên), dès que (ngay khi).'],
      ex: [['Avant de partir, elle avait tout préparé.', 'Trước khi đi, cô ấy đã chuẩn bị xong xuôi mọi thứ.'], ['Dès qu’il a ouvert le coffre, il s’est souvenu de son enfance.', 'Ngay khi mở rương, anh ấy nhớ ngay đến tuổi thơ.']],
      loi: ['Quand nous sommes arrivés, le spectacle a déjà commencé.', 'Quand nous sommes arrivés, le spectacle avait déjà commencé.', '« Đã bắt đầu từ trước khi chúng tôi đến » → avait déjà commencé.'],
    },
  ],
  phon: [
    {
      t: 'Đọc rõ đuôi -ait / -aient [ɛ] trong Imparfait và Plus-que-parfait',
      p: 'Các đuôi -ais, -ait, -aient đều phát âm đồng nhất là [ɛ]: il avait [ilavɛ], ils avaient [ilzavɛ] (chú ý nối âm [z] ở số nhiều để phân biệt với số ít!).',
      l: [['il avait [ilavɛ] / ils avaient [ilzavɛ]', 'Âm nối [z] là chìa khóa nghe phân biệt số ít và số nhiều']],
    },
  ],
  tro: {
    do: {
      l: [
        ['Connaissance pratique et traditionnelle d’un métier artisanal.', 'Bí quyết, tay nghề thủ công truyền thống.', 'savoir-faire'],
        ['Faire durer une tradition de génération en génération.', 'Duy trì, nối tiếp một truyền thống lâu dài.', 'perpétuer'],
        ['Qui ne vieillit pas et traverse les époques.', 'Tính từ nghĩa là vượt thời gian.', 'intemporel'],
      ],
    },
  },
  qz: [
    { c: 1, id: '1a', k: 'bo', q: 'Chia Plus-que-parfait đúng.', d: [['J’ai lu le livre que tu m’(recommander) ___.', 'avais recommandé'], ['Quand nous sommes arrivés, Marie (partir) ___ déjà.', 'était partie'], ['Ils ont retrouvé les photos qu’ils (prendre) ___ en 2010.', 'avaient prises']], w: 'Avoir/être ở Imparfait + phân từ quá khứ (nhớ hợp giống số!).' },
    { c: 1, id: '1b', k: 'chon', q: 'Câu nào phối hợp thì quá khứ ĐÚNG?', o: ['Il a cuisiné le plat que sa mère lui avait appris.', 'Il avait cuisiné le plat que sa mère lui a appris.', 'Il cuisinait le plat que sa mère lui apprend.'], a: 0, w: 'Mẹ dạy (trước) → avait appris; anh ấy nấu (sau) → a cuisiné.' },
    { c: 1, id: '1c', k: 'xep', q: 'Ông tôi đã truyền lại cho tôi tay nghề này.', o: ['ce savoir-faire.', 'Mon grand-père', 'transmis', "m'avait"], s: "Mon grand-père m'avait transmis ce savoir-faire.", w: 'Transmettre → transmis.' },
    { c: 1, id: '1d', k: 'loi', o: ['Elle', 'a', 'ouvert', 'la', 'lettre', 'qu’il', 'a', 'écrite', 'la', 'veille.'], a: 6, sua: 'Elle a ouvert la lettre qu’il avait écrite la veille.', w: 'La veille (hôm trước đó) → Plus-que-parfait: avait écrite.' },
    { c: 1, id: '1e', k: 'ghep', q: 'Nối từ vựng di sản & ký ức với nghĩa.', cap: [['les racines', 'cội nguồn'], ['le savoir-faire', 'tay nghề, bí quyết'], ['perpétuer', 'duy trì lâu dài'], ['valoriser', 'tôn vinh']], w: 'Từ vựng truyền thống & bản sắc.' },

    { c: 2, id: '2a', k: 'bo', q: 'Chia đúng thì (Passé composé, Imparfait hoặc Plus-que-parfait).', d: [['Il (pleuvoir) ___ quand nous (entrer) ___ dans le musée.', 'pleuvait / sommes entrés'], ['Je ne (reconnaître) ___ pas ce quartier qui (changer) ___ totalement.', 'ai pas reconnu / avait changé'], ['Elle (être) ___ fière car elle (préparer) ___ ce plat seule.', 'était / avait préparé']], w: 'Bối cảnh → Imparfait; sự kiện → PC; xảy ra trước đó nữa → PQP.' },
    { c: 2, id: '2b', k: 'chon', q: 'Động từ « se remémorer » có nghĩa gần nhất với:', o: ['se souvenir de', 'oublier', 'interdire'], a: 0, w: 'Se remémorer = hồi tưởng lại ký ức.' },
    { c: 2, id: '2c', k: 'xep', q: 'Mùi hương này gợi nhớ tuổi thơ tôi.', o: ['évoque', 'Cette odeur', 'mon enfance.'], s: 'Cette odeur évoque mon enfance.', w: 'Évoquer qch: gợi nhớ.' },
    { c: 2, id: '2d', k: 'loi', o: ['Quand', 'je', 'suis', 'venu,', 'mes', 'cousins', 'avaient', 'déjà', 'partis.'], a: 6, sua: 'Quand je suis venu, mes cousins étaient déjà partis.', w: 'Partir chia với être → étaient partis.' },
    { c: 2, id: '2e', k: 'noi', q: 'Hãy kể về một truyền thống gia đình hoặc món ăn truyền thống có ý nghĩa với bạn (dùng ít nhất 1 câu Plus-que-parfait).', mau: "Chaque année pour le Têt, ma famille perpétue un rituel très précieux. L'an dernier, j'ai préparé les gâteaux traditionnels en suivant la recette que ma grand-mère m'avait transmise enfant. C'était un moment rempli de fierté et de nostalgie.", vi: 'Mỗi năm dịp Tết, gia đình mình đều nối tiếp một nghi thức rất quý. Năm ngoái mình đã làm bánh truyền thống theo công thức bà ngoại truyền lại từ nhỏ. Đó là khoảnh khắc tràn đầy tự hào và hoài niệm.' },

    { c: 3, id: '3a', k: 'bo', q: 'Điền từ thích hợp (artisanat, coutume, intemporel, témoin).', d: [['Ce vieux pont est le ___ de l’histoire de la ville.', 'témoin'], ['Le marché met en valeur l’___ local.', 'artisanat'], ['Ce film classique reste ___.', 'intemporel']], w: 'Từ vựng văn hóa & di sản.' },
    { c: 3, id: '3b', k: 'chon', q: 'Khi nghe, ta phân biệt « il avait » và « ils avaient » chủ yếu nhờ:', o: ['âm nối [z] trong ils avaient [ilzavɛ]', 'đuôi -ent đọc rõ thành [ɑ̃t]', 'trọng âm rơi vào đầu từ'], a: 0, w: 'Đuôi -ent của động từ luôn câm; âm nối [z] giúp phân biệt số ít/nhiều.' },
    { c: 3, id: '3c', k: 'xep', q: 'Lễ hội này tôn vinh các nghề cổ truyền.', o: ['valorise', 'Ce festival', 'les métiers anciens.'], s: 'Ce festival valorise les métiers anciens.', w: 'Valoriser: tôn vinh, nâng cao giá trị.' },
    { c: 3, id: '3d', k: 'loi', o: ['Les', 'recettes', 'qu’elle', 'avait', 'noté', 'étaient', 'délicieuses.'], a: 4, sua: 'Les recettes qu’elle avait notées étaient délicieuses.', w: 'COD « les recettes » (f.p) đứng trước avait → notées.' },
    { c: 3, id: '3e', k: 'viet', q: 'Viết đoạn 70–80 từ kể về một kỷ vật gia đình hoặc di sản địa phương mà bạn muốn bảo tồn.', mau: "Dans notre famille, nous conservons une vieille théière en céramique que mon arrière-grand-père avait fabriquée dans son village. Quand j'étais petit, nous l'utilisions lors des grandes réunions familiales. L'été dernier, j'ai visité l'atelier où il avait appris son savoir-faire ancestral. Valoriser cet artisanat est pour moi une grande fierté, car ces objets sont les témoins vivants de nos racines.", vi: 'Trong gia đình tôi có giữ chiếc ấm trà gốm cổ mà cụ nội tôi từng làm tại làng nghề. Hồi nhỏ chúng tôi hay dùng mỗi dịp sum họp lớn. Mùa hè trước tôi đã thăm xưởng nơi cụ từng học tay nghề tổ truyền. Tôn vinh nghề thủ công này là niềm tự hào lớn với tôi, bởi những kỷ vật ấy là nhân chứng sống của cội nguồn.' },

    { c: 3, ktra: 1, id: 't1', k: 'bo', q: 'Kiểm tra B1-U2: chia Plus-que-parfait và điền từ.', d: [['Elle a retrouvé la photo qu’elle (perdre) ___.', 'avait perdue'], ['Avant de venir ici, nous (vivre) ___ à Lille.', 'avions vécu'], ['Quand il est rentré, sa sœur (partir) ___ déjà.', 'était partie'], ['Ce métier repose sur un ___ ancestral.', 'savoir-faire'], ['Nous voulons ___ cette belle tradition.', 'perpétuer']], w: 'Tổng hợp ngữ pháp & từ vựng B1 Unité 2.', src: 'Kiểm tra tổng hợp B1 Unité 2' },
  ],
  ess: [
    'Plus-que-parfait = avoir/être (Imparfait) + Participe passé (xảy ra trước một mốc quá khứ khác)',
    'Phối hợp 3 thì: Plus-que-parfait (trước đó) · Imparfait (bối cảnh) · Passé composé (sự kiện chính)',
    'Nghe phân biệt il avait [ilavɛ] ≠ ils avaient [ilzavɛ] qua âm nối [z]',
  ],
};

/* ==================== B1 UNITÉ 3 ==================== */
window.EDITO_BAI[43] = {
  ma: 'b1u3',
  mt: 'Mục tiêu B1-U3: bàn về xu hướng việc làm mới, khởi nghiệp, hợp tác và dùng thành thạo thể bị động (la voix passive) cùng các cấu trúc giả định điều kiện.',
  chang: [
    {
      t: 'Thế giới việc làm biến đổi & Thể bị động (La voix passive)',
      noi: 'De nouveaux espaces de coworking sont créés chaque mois par des collectifs indépendants.',
      tu: ['le coworking', 'indépendant, indépendante', 'la reconversion', 'le réseau', 'lancer un projet', 'la flexibilité', 'collaboratif, collaborative'],
      doc: ['A'],
      gram: [0],
      gt: 0,
    },
    {
      t: 'Khởi nghiệp, rủi ro & Diễn đạt điều kiện',
      noi: 'À condition de bien préparer son étude de marché, on peut réussir sa reconversion professionnelle.',
      tu: ["l'entrepreneur (m)", 'le financement', 'la rentabilité', 'prendre un risque', 'le défi', 'innover', 'la concurrence'],
      doc: ['B'],
      gram: [1],
      gt: 1,
      phon: 0,
      vh: true,
    },
    {
      t: 'Cân bằng công việc & Kiểm tra B1-U3',
      noi: 'Le bien-être au travail est de plus en plus pris en compte par les dirigeants.',
      tu: ['le management', "l'épanouissement (m)", 'la charge de travail', 'déléguer', 'efficace', 'la priorité'],
      doc: ['C'],
      gram: [],
      ess: true,
    },
  ],
  gt: [
    {
      t: 'Trình bày dự án hoặc sáng kiến công việc',
      l: [
        ['Notre projet a été conçu pour faciliter le travail collaboratif à distance.', 'Dự án của chúng tôi được thiết kế để hỗ trợ làm việc cộng tác từ xa.'],
        ['Nous visons un équilibre entre flexibilité et efficacité.', 'Chúng tôi hướng đến cân bằng giữa tính linh hoạt và hiệu quả.'],
      ],
    },
    {
      t: 'Nêu điều kiện thành công',
      l: [
        ['À condition d’être bien accompagné(e), la reconversion est une chance.', 'Với điều kiện được đồng hành tốt, chuyển nghề là một cơ hội.'],
        ['Au cas où le financement tarderait, nous avons prévu un plan B.', 'Phòng trường hợp nguồn vốn đến chậm, chúng tôi đã có phương án dự phòng.'],
      ],
    },
  ],
  vh: {
    t: 'Văn hóa: La reconversion & Le droit à la déconnexion',
    l: [
      ['Quyền ngắt kết nối tại Pháp', 'Từ năm 2017, luật lao động Pháp công nhận « le droit à la déconnexion » (quyền không phải trả lời email/tin nhắn công việc ngoài giờ làm) để bảo vệ sức khỏe tinh thần nhân viên.', 'Xu hướng « reconversion professionnelle » (đổi hẳn sang nghề mới có ý nghĩa hơn ở tuổi 30–45) cũng rất được hỗ trợ thông qua quỹ đào tạo quốc gia CPF.'],
    ],
  },
  vocab: [
    {
      g: 'Hình thức làm việc mới',
      l: [
        ['le coworking', 'lə kɔwœʁkiŋ', 'không gian làm việc chung', 'Je travaille trois jours par semaine en coworking.', 'Tôi làm ba ngày mỗi tuần ở không gian làm việc chung.'],
        ['indépendant, indépendante', 'ɛ̃depɑ̃dɑ̃', 'làm tự do, độc lập', 'Il est graphiste indépendant depuis deux ans.', 'Anh ấy làm thiết kế đồ họa tự do hai năm nay.'],
        ['la reconversion', 'la ʁəkɔ̃vɛʁsjɔ̃', 'sự chuyển đổi nghề nghiệp', 'Sa reconversion en pâtisserie est un vrai succès.', 'Việc cô ấy chuyển nghề sang làm bánh rất thành công.'],
        ['le réseau', 'lə ʁezo', 'mạng lưới quan hệ', 'Développer son réseau aide à trouver des clients.', 'Mở rộng mạng lưới giúp tìm thêm khách hàng.'],
        ['lancer un projet', 'lɑ̃se œ̃ pʁɔʒɛ', 'khởi động một dự án', 'Ils ont lancé un projet écologique ensemble.', 'Họ đã cùng khởi động một dự án sinh thái.'],
        ['la flexibilité', 'la flɛksibilite', 'tính linh hoạt', 'La flexibilité des horaires améliore la motivation.', 'Giờ giấc linh hoạt giúp tăng động lực làm việc.'],
        ['collaboratif, collaborative', 'kɔlabɔʁatif', 'mang tính cộng tác', 'Nous utilisons un outil collaboratif en ligne.', 'Chúng tôi dùng công cụ cộng tác trực tuyến.'],
      ],
    },
    {
      g: 'Khởi nghiệp & Quản lý',
      l: [
        ["l'entrepreneur (m)", 'lɑ̃tʁəpʁənœʁ', 'doanh nhân, người khởi nghiệp', 'Cette jeune entrepreneure a créé une marque éthique.', 'Nữ doanh nhân trẻ này sáng lập thương hiệu đạo đức.'],
        ['le financement', 'lə finɑ̃smɑ̃', 'nguồn vốn, tài trợ', 'Le projet a obtenu un financement participatif.', 'Dự án đã nhận được nguồn vốn gọi từ cộng đồng.'],
        ['la rentabilité', 'la ʁɑ̃tabilite', 'khả năng sinh lời', 'Ils vérifient la rentabilité avant d’investir.', 'Họ kiểm tra khả năng sinh lời trước khi đầu tư.'],
        ['prendre un risque', 'pʁɑ̃dʁ œ̃ ʁisk', 'chấp nhận rủi ro', 'Créer son entreprise, c’est accepter de prendre un risque.', 'Khởi nghiệp là chấp nhận mạo hiểm.'],
        ['le défi', 'lə defi', 'thử thách', 'Diriger cette équipe est un défi passionnant.', 'Dẫn dắt đội ngũ này là thử thách đầy hứng thú.'],
        ['innover', 'inɔve', 'đổi mới sáng tạo', 'Les petites entreprises doivent sans cesse innover.', 'Doanh nghiệp nhỏ phải không ngừng đổi mới.'],
        ['la concurrence', 'la kɔ̃kyʁɑ̃s', 'sự cạnh tranh', 'La concurrence est forte dans ce secteur.', 'Sự cạnh tranh trong ngành này rất gay gắt.'],
        ['le management', 'lə manaʒmɑ̃t', 'quản trị, quản lý nhân sự', 'Un management bienveillant renforce la confiance.', 'Quản trị nhân văn củng cố niềm tin.'],
        ["l'épanouissement (m)", 'lepanwismɑ̃', 'sự viên mãn, phát triển trọn vẹn', 'Elle cherche son épanouissement professionnel.', 'Cô ấy tìm kiếm sự viên mãn trong sự nghiệp.'],
        ['la charge de travail', 'la ʃaʁʒ də tʁavaj', 'khối lượng công việc', 'Il faut mieux répartir la charge de travail.', 'Cần phân bổ lại khối lượng công việc hợp lý hơn.'],
        ['déléguer', 'deleɡe', 'ủy quyền, giao việc', 'Apprendre à déléguer évite l’épuisement.', 'Học cách giao việc giúp tránh kiệt sức.'],
        ['efficace', 'efikas', 'hiệu quả', 'Des réunions courtes sont souvent plus efficaces.', 'Họp ngắn thường hiệu quả hơn.'],
        ['la priorité', 'la pʁijɔʁite', 'ưu tiên hàng đầu', 'La santé mentale est devenue une priorité.', 'Sức khỏe tinh thần đã trở thành ưu tiên hàng đầu.'],
      ],
    },
  ],
  docs: [
    {
      id: 'A',
      t: 'Le succès du coworking rural',
      vi: 'Không gian làm việc chung nở rộ ở các vùng quê Pháp',
      p: 46,
      l: [
        ['Article', "Autrefois réservé aux métropoles, le coworking se développe aujourd'hui dans les petites communes. D'anciens bâtiments sont rénovés par les mairies pour accueillir des travailleurs indépendants. Ce modèle collaboratif redynamise les villages tout en offrant une grande flexibilité.", 'Từng chỉ có ở đô thị lớn, nay không gian làm việc chung phát triển mạnh ở các xã nhỏ. Nhiều tòa nhà cũ được chính quyền cải tạo để đón người làm tự do. Mô hình cộng tác này thổi sức sống mới cho làng quê và mang lại sự linh hoạt lớn.'],
      ],
      q: [
        { q: 'Qui rénove d’anciens bâtiments pour créer des espaces de coworking ?', o: ['les mairies', 'les banques étrangères', 'les compagnies aériennes'], a: 0, w: "D'anciens bâtiments sont rénovés par les mairies." },
      ],
    },
    {
      id: 'B',
      t: 'Oser la reconversion',
      vi: 'Câu chuyện chuyển nghề sang khởi nghiệp bền vững',
      p: 50,
      l: [
        ['Interview', "Après dix ans en banque, Sophie a lancé son atelier de vélos électriques. « J'ai pris un risque mesuré : j'ai d'abord sécurisé mon financement et testé mon réseau. À condition de rester organisé et d'innover, on peut relever ce défi ! »", 'Sau 10 năm làm ngân hàng, Sophie mở xưởng xe đạp điện. « Tôi chấp nhận rủi ro có tính toán: trước hết tôi đảm bảo nguồn vốn và thử nghiệm qua mạng lưới quan hệ. Miễn là có tổ chức và sáng tạo, ta hoàn toàn vượt qua được thử thách này! »'],
      ],
      q: [
        { q: 'Qu’a fait Sophie avant de lancer son atelier ?', o: ['elle a sécurisé son financement et testé son réseau', 'elle a quitté la France', 'elle a embauché cent personnes'], a: 0, w: "J'ai d'abord sécurisé mon financement et testé mon réseau." },
      ],
    },
    {
      id: 'C',
      t: 'Repenser le management',
      vi: 'Quản trị dựa trên sự tin tưởng và giao việc hiệu quả',
      p: 54,
      l: [
        ['Chronique', "Aujourd'hui, les décisions ne sont plus imposées uniquement d'en haut. Dans les entreprises modernes, les tâches sont mieux déléguées et la charge de travail est évaluée régulièrement afin de favoriser l'épanouissement de chaque salarié.", 'Ngày nay quyết định không còn chỉ áp đặt từ trên xuống. Ở doanh nghiệp hiện đại, công việc được giao phó tốt hơn và khối lượng việc được đánh giá định kỳ nhằm thúc đẩy sự phát triển của mỗi nhân viên.'],
      ],
      q: [
        { q: 'Pourquoi la charge de travail est-elle évaluée régulièrement ?', o: ['pour favoriser l’épanouissement de chaque salarié', 'pour supprimer les vacances', 'pour augmenter les réunions'], a: 0, w: "Afin de favoriser l'épanouissement de chaque salarié." },
      ],
    },
  ],
  gram: [
    {
      n: 'La voix passive (Thể bị động)',
      vi: 'Nhấn mạnh hành động hoặc đối tượng chịu tác động (rất hay gặp trong báo chí, công việc)',
      tb: [
        ['Thì', 'Cấu tạo (être + Participe passé hợp giống số)', 'Ví dụ'],
        ['Présent', 'est / sont + P.P.', 'Ce projet est soutenu par la mairie.'],
        ['Passé composé', 'a été / ont été + P.P.', 'La nouvelle règle a été adoptée hier.'],
        ['Futur simple', 'sera / seront + P.P.', 'Les résultats seront publiés demain.'],
      ],
      p: ['Giới từ chỉ tác nhân thường là « par » (nhưng dùng « de » với động từ cảm xúc/trạng thái: apprécié de tous, entouré d’arbres).'],
      ex: [['Deux postes ont été créés cette année.', 'Hai vị trí mới đã được tạo ra năm nay.'], ['Son travail est apprécié de toute l’équipe.', 'Công việc của cô ấy được cả nhóm đánh giá cao.']],
      loi: ['La décision a été pris par le directeur.', 'La décision a été prise par le directeur.', 'Phân từ quá khứ ở thể bị động luôn hợp giống số với chủ ngữ (la décision → prise).'],
    },
    {
      n: "L'expression de la condition : à condition de / à condition que / au cas où",
      vi: 'Diễn đạt điều kiện tinh tế hơn « si » ở trình độ B1',
      tb: [
        ['Cấu trúc', 'Thức theo sau', 'Ví dụ'],
        ['à condition de', '+ V nguyên mẫu (cùng chủ ngữ)', 'Tu réussiras à condition de bien t’organiser.'],
        ['à condition que', '+ SUBJONCTIF (khác chủ ngữ)', 'J’accepte ce poste à condition que les horaires soient flexibles.'],
        ['au cas où', '+ CONDITIONNEL (phòng khi)', 'Prends mon numéro au cas où tu aurais un souci.'],
      ],
      p: ['Phân biệt rõ: à condition que + Subjonctif ≠ au cas où + Conditionnel!'],
      ex: [['On peut lancer le projet à condition d’avoir le financement.', 'Ta có thể khởi động dự án với điều kiện có vốn.'], ['Prépare un plan B au cas où la concurrence baisserait ses prix.', 'Chuẩn bị kế hoạch B phòng khi đối thủ giảm giá.']],
      loi: ['Au cas où tu as un problème, appelle-moi.', 'Au cas où tu aurais un problème, appelle-moi.', 'Sau « au cas où » luôn chia Conditionnel (aurais).'],
    },
  ],
  phon: [
    {
      t: 'Phát âm từ mượn tiếng Anh trong công sở Pháp (coworking, management)',
      p: 'Trong tiếng Pháp, các từ công sở như le management [manaʒmɑ̃t / manadʒmɑ̃], le coworking [kɔwœʁkiŋ] được Việt/Pháp hóa nhẹ về nhịp điệu và đặt trọng âm đều ở âm tiết cuối.',
      l: [['le management / le coworking / le télétravail', 'Giữ nhịp đều tiếng Pháp, không nhấn mạnh đầu từ như tiếng Anh']],
    },
  ],
  tro: {
    do: {
      l: [
        ['Changement complet de métier au cours de sa carrière.', 'Sự chuyển đổi hoàn toàn sang một nghề mới.', 'reconversion'],
        ['Confier une partie de ses tâches à un collègue.', 'Giao bớt việc cho cộng sự.', 'déléguer'],
        ['Rivalité entre plusieurs entreprises sur le même marché.', 'Sự cạnh tranh trên thị trường.', 'concurrence'],
      ],
    },
  },
  qz: [
    { c: 1, id: '1a', k: 'bo', q: 'Chuyển sang thể bị động (chú ý thì và hợp giống số).', d: [['La mairie crée un espace → Un espace (être créé, présent) ___ par la mairie.', 'est créé'], ['L’équipe a lancé cette idée → Cette idée (être lancé, PC) ___ par l’équipe.', 'a été lancée'], ['Le jury annoncera les noms → Les noms (être annoncé, futur) ___ demain.', 'seront annoncés']], w: 'Être chia theo thì của câu chủ động + P.P. hợp giống số chủ ngữ.' },
    { c: 1, id: '1b', k: 'chon', q: 'Câu bị động nào ĐÚNG?', o: ['Ces mesures ont été adopté hier.', 'Ces mesures ont été adoptées hier.', 'Ces mesures sont été adoptées hier.'], a: 1, w: 'Passé composé bị động: ont été + adoptées (f.p).' },
    { c: 1, id: '1c', k: 'xep', q: 'Dự án này được tài trợ bởi cộng đồng.', o: ['financé', 'Ce projet', 'par le public.', 'a été'], s: 'Ce projet a été financé par le public.', w: 'A été financé par…' },
    { c: 1, id: '1d', k: 'loi', o: ['Cette', 'application', 'sera', 'utilisé', 'par', 'tous', 'les', 'salariés.'], a: 3, sua: 'Cette application sera utilisée par tous les salariés.', w: 'Application (f.s) → utilisée.' },
    { c: 1, id: '1e', k: 'ghep', q: 'Nối từ vựng công việc với nghĩa.', cap: [['la reconversion', 'chuyển nghề'], ['le financement', 'nguồn vốn'], ['déléguer', 'giao việc, ủy quyền'], ['la rentabilité', 'khả năng sinh lời']], w: 'Từ vựng khởi nghiệp & quản trị.' },

    { c: 2, id: '2a', k: 'bo', q: 'Chia động từ sau các cụm điều kiện.', d: [['Tu réussiras à condition de (persévérer) ___.', 'persévérer'], ['J’accepte à condition que tu (être) ___ d’accord.', 'sois'], ['Garde ce dossier au cas où le client (appeler) ___.', 'appellerait']], w: 'À condition de + V; à condition que + Subjonctif; au cas où + Conditionnel.' },
    { c: 2, id: '2b', k: 'chon', q: 'Cấu trúc nào luôn đi kèm thức Conditionnel?', o: ['au cas où', 'à condition que', 'à condition de'], a: 0, w: 'Au cas où + Conditionnel.' },
    { c: 2, id: '2c', k: 'xep', q: 'Học cách giao việc giúp tăng hiệu quả.', o: ['à déléguer', 'Apprendre', 'plus efficace.', 'rend'], s: 'Apprendre à déléguer rend plus efficace.', w: 'Déléguer: giao việc.' },
    { c: 2, id: '2d', k: 'loi', o: ['Je', 'viens', 'à', 'condition', 'que', 'la', 'réunion', 'est', 'courte.'], a: 7, sua: 'Je viens à condition que la réunion soit courte.', w: 'À condition que + Subjonctif → soit.' },
    { c: 2, id: '2e', k: 'noi', q: 'Bạn thích làm nhân viên toàn thời gian hay làm tự do (indépendant) trong không gian coworking hơn? Giải thích trong 4 câu.', mau: "J'aimerais beaucoup travailler comme indépendant en coworking pour la flexibilité et l'épanouissement. Cela permet d'innover et de rencontrer un réseau varié. Bien sûr, c'est un défi, mais je suis prêt à prendre un risque à condition d'avoir un bon financement de départ.", vi: 'Mình rất thích làm tự do ở không gian coworking vì sự linh hoạt và phát triển bản thân. Điều đó giúp sáng tạo và gặp gỡ mạng lưới đa dạng. Tất nhiên đó là thử thách, nhưng mình sẵn sàng mạo hiểm miễn là có nguồn vốn khởi đầu tốt.' },

    { c: 3, id: '3a', k: 'bo', q: 'Điền từ thích hợp (priorité, défi, épanouissement, concurrence).', d: [['Face à la ___, cette marque mise sur la qualité.', 'concurrence'], ['Notre ___ est de réduire la charge de travail.', 'priorité'], ['Relever ce ___ demande de l’énergie.', 'défi']], w: 'Từ vựng quản trị & chiến lược.' },
    { c: 3, id: '3b', k: 'chon', q: 'Trong câu « Ce manager est respecté ___ son équipe », giới từ thích hợp nhất là:', o: ['de', 'à', 'chez'], a: 0, w: 'Với động từ tình cảm/tôn trọng (aimé, respecté, apprécié), thể bị động thường dùng giới từ de.' },
    { c: 3, id: '3c', k: 'xep', q: 'Khối lượng công việc phải được phân bổ tốt hơn.', o: ['doit être', 'La charge de travail', 'mieux répartie.'], s: 'La charge de travail doit être mieux répartie.', w: 'Doit être + P.P. (f.s → répartie).' },
    { c: 3, id: '3d', k: 'loi', o: ['Au', 'cas', 'où', 'nous', 'avons', 'un', 'retard,', 'préviens', 'le', 'client.'], a: 4, sua: 'Au cas où nous aurions un retard, préviens le client.', w: 'Au cas où + Conditionnel → aurions.' },
    { c: 3, id: '3e', k: 'viet', q: 'Viết đoạn 70–80 từ trình bày 3 điều kiện để một môi trường làm việc hiện đại thực sự hiệu quả.', mau: "Pour qu'une entreprise soit efficace aujourd'hui, le management doit évoluer. D'abord, la charge de travail doit être répartie de façon équilibrée afin de favoriser l'épanouissement des équipes. Ensuite, la flexibilité et le travail collaboratif sont très appréciés, à condition que chacun respecte le droit à la déconnexion. Enfin, les idées innovantes doivent être écoutées par la direction pour relever ensemble les défis de la concurrence.", vi: 'Để doanh nghiệp hiệu quả ngày nay, cách quản trị cần đổi mới. Trước hết khối lượng việc phải phân bổ cân bằng để nhân viên phát triển. Tiếp theo, sự linh hoạt và làm việc cộng tác rất được đánh giá cao, với điều kiện ai cũng tôn trọng quyền ngắt kết nối. Cuối cùng, ý tưởng sáng tạo cần được lãnh đạo lắng nghe để cùng vượt qua thách thức cạnh tranh.' },

    { c: 3, ktra: 1, id: 't1', k: 'bo', q: 'Kiểm tra B1-U3: hoàn thành các câu sau.', d: [['Ce projet (être lancé, PC) ___ en janvier.', 'a été lancé'], ['Les tâches (être délégué, présent) ___ à l’équipe.', 'sont déléguées'], ['J’accepte à condition que le salaire (être) ___ juste.', 'soit'], ['Appelle-moi au cas où tu (avoir) ___ besoin d’aide.', 'aurais'], ['Elle a réussi sa ___ professionnelle.', 'reconversion']], w: 'Tổng hợp ngữ pháp & từ vựng B1 Unité 3.', src: 'Kiểm tra tổng hợp B1 Unité 3' },
  ],
  ess: [
    'Thể bị động: être (chia đúng thì) + Participe passé (hợp giống số với chủ ngữ)',
    'À condition de + V · à condition que + Subjonctif · au cas où + Conditionnel',
    'Công việc mới: coworking, reconversion, déléguer, épanouissement, droit à la déconnexion',
  ],
};

/* ==================== B1 UNITÉ 4 ==================== */
window.EDITO_BAI[44] = {
  ma: 'b1u4',
  mt: 'Mục tiêu B1-U4: phân tích mặt trái của tiêu dùng quá mức, quảng cáo, vòng đời sản phẩm và sử dụng thành thạo đại từ quan hệ dont cùng đại từ quan hệ ghép (auquel, duquel, dans lequel…).',
  chang: [
    {
      t: 'Tiêu dùng có ý thức & Đại từ quan hệ « dont »',
      noi: "C'est une marque éthique dont les engagements écologiques inspirent confiance aux clients.",
      tu: ['la surconsommation', "l'obsolescence programmée (f)", 'éthique', "l'étiquette (f)", 'la traçabilité', 'boycotter', 'le label'],
      doc: ['A'],
      gram: [0],
      gt: 0,
    },
    {
      t: 'Quảng cáo, phản biện & Đại từ quan hệ ghép (lequel)',
      noi: 'Voici le rapport sur lequel je m’appuie et l’association à laquelle nous faisons un don.',
      tu: ['la publicité', 'influencer', 'inciter à', 'le slogan', 'le consommateur', 'critique', 'la transparence'],
      doc: ['B'],
      gram: [1],
      gt: 1,
      phon: 0,
      vh: true,
    },
    {
      t: 'Kinh tế tuần hoàn & Kiểm tra B1-U4',
      noi: 'L’économie circulaire est un modèle auquel de plus en plus d’entreprises adhèrent.',
      tu: ["l'économie circulaire (f)", 'reconditionné, reconditionnée', "l'emballage (m)", 'en vrac', 'la sobriété', 'le circuit court'],
      doc: ['C'],
      gram: [],
      ess: true,
    },
  ],
  gt: [
    {
      t: 'Phân tích ưu/nhược điểm một sản phẩm hoặc xu hướng',
      l: [
        ['Ce qui pose problème, c’est l’obsolescence programmée de certains appareils.', 'Điều gây vấn đề chính là việc một số thiết bị bị cố tình làm nhanh hỏng.'],
        ['Je privilégie les marques dont la fabrication est transparente.', 'Tôi ưu tiên các thương hiệu có quy trình sản xuất minh bạch.'],
      ],
    },
    {
      t: 'Phản biện quảng cáo',
      l: [
        ['Cette publicité joue sur nos émotions pour nous inciter à acheter sans réfléchir.', 'Quảng cáo này đánh vào cảm xúc để thúc đẩy ta mua mà không suy nghĩ.'],
        ['Il faut garder un esprit critique face aux slogans trop beaux pour être vrais.', 'Cần giữ tư duy phản biện trước những khẩu hiệu quá đẹp khó tin.'],
      ],
    },
  ],
  vh: {
    t: 'Văn hóa: Mua hàng không bao bì (En vrac) & Đồ tái chế (Reconditionné)',
    l: [
      ['Le vrac et le circuit court', 'Tại Pháp, các cửa hàng bán « en vrac » (khách tự mang hũ thủy tinh hoặc túi vải đi mua gạo, hạt, bột giặt theo cân để bỏ hoàn toàn bao bì nhựa) xuất hiện ngày càng nhiều.', 'Thị trường điện thoại, laptop « reconditionnés » (máy đã qua sử dụng được kiểm tra, thay linh kiện mới và bảo hành chuẩn) cũng rất được sinh viên ưa chuộng.'],
    ],
  },
  vocab: [
    {
      g: 'Tiêu dùng & Đạo đức',
      l: [
        ['la surconsommation', 'la syʁkɔ̃sɔmasjɔ̃', 'sự tiêu dùng quá mức', 'La surconsommation épuise les ressources naturelles.', 'Tiêu dùng quá mức làm cạn kiệt tài nguyên thiên nhiên.'],
        ["l'obsolescence programmée (f)", 'lɔpsɔlɛsɑ̃s pʁɔɡʁame', 'sự lỗi thời có chủ đích', 'La loi sanctionne l’obsolescence programmée.', 'Pháp luật xử phạt hành vi cố tình làm thiết bị nhanh hỏng.'],
        ['éthique', 'etik', 'có đạo đức, công bằng', 'Cette boutique vend de la mode éthique.', 'Cửa hàng này bán thời trang đạo đức.'],
        ["l'étiquette (f)", 'letikɛt', 'nhãn mác sản phẩm', 'Je lis toujours l’étiquette avant d’acheter.', 'Mình luôn đọc nhãn mác trước khi mua.'],
        ['la traçabilité', 'la tʁasabilite', 'khả năng truy xuất nguồn gốc', 'Les clients exigent une meilleure traçabilité.', 'Khách hàng đòi hỏi truy xuất nguồn gốc rõ ràng hơn.'],
        ['boycotter', 'bɔjkɔte', 'tẩy chay', 'Des citoyens choisissent de boycotter certaines marques.', 'Một số công dân chọn tẩy chay vài thương hiệu.'],
        ['le label', 'lə labɛl', 'chứng nhận, nhãn tiêu chuẩn', 'Ce label garantit une agriculture biologique.', 'Chứng nhận này bảo đảm nông nghiệp hữu cơ.'],
      ],
    },
    {
      g: 'Quảng cáo & Kinh tế tuần hoàn',
      l: [
        ['la publicité', 'la pyblisite', 'quảng cáo', 'La publicité est omniprésente sur les réseaux.', 'Quảng cáo có mặt khắp nơi trên mạng xã hội.'],
        ['influencer', 'ɛ̃flɥɑ̃se', 'tác động, gây ảnh hưởng', 'Les avis en ligne influencent nos achats.', 'Đánh giá trực tuyến tác động tới quyết định mua sắm.'],
        ['inciter à', 'ɛ̃site a', 'khuyến khích, thúc đẩy', 'Les promotions incitent parfois à acheter inutilement.', 'Khuyến mãi đôi khi thúc đẩy mua đồ không cần thiết.'],
        ['le slogan', 'lə slɔɡɑ̃', 'khẩu hiệu quảng cáo', 'Ce slogan est court et facile à retenir.', 'Khẩu hiệu này ngắn gọn và dễ nhớ.'],
        ['le consommateur', 'lə kɔ̃sɔmatœʁ', 'người tiêu dùng', 'Le consommateur a un vrai pouvoir par ses choix.', 'Người tiêu dùng có sức mạnh thật sự qua lựa chọn của mình.'],
        ['critique', 'kʁitik', 'có tính phản biện', 'Il est essentiel de garder un regard critique.', 'Giữ góc nhìn phản biện là điều thiết yếu.'],
        ['la transparence', 'la tʁɑ̃spaʁɑ̃s', 'sự minh bạch', 'La transparence renforce la fidélité des clients.', 'Sự minh bạch củng cố lòng trung thành của khách hàng.'],
        ["l'économie circulaire (f)", 'lekɔnɔmi siʁkylɛʁ', 'kinh tế tuần hoàn', 'L’économie circulaire transforme les déchets en ressources.', 'Kinh tế tuần hoàn biến rác thải thành tài nguyên.'],
        ['reconditionné, reconditionnée', 'ʁəkɔ̃disjɔne', 'đã tân trang, kiểm định lại', 'J’ai acheté un téléphone reconditionné garanti deux ans.', 'Mình mua điện thoại tân trang có bảo hành hai năm.'],
        ["l'emballage (m)", 'lɑ̃balaʒ', 'bao bì đóng gói', 'Beaucoup de produits ont un emballage excessif.', 'Nhiều sản phẩm có bao bì quá thừa thãi.'],
        ['en vrac', 'ɑ̃ vʁak', 'mua rời không bao bì', 'Nous achetons nos pâtes et nos céréales en vrac.', 'Chúng mình mua mì và ngũ cốc không bao bì.'],
        ['la sobriété', 'la sɔbʁijete', 'lối sống giản dị, tiết chế', 'La sobriété choisie apporte plus de sérénité.', 'Lối sống tiết chế chủ động mang lại sự thanh thản hơn.'],
        ['le circuit court', 'lə siʁkɥi kuʁ', 'chuỗi cung ứng ngắn (từ nông dân đến người mua)', 'Le circuit court rémunère mieux les producteurs.', 'Chuỗi cung ứng ngắn trả công xứng đáng hơn cho nhà sản xuất.'],
      ],
    },
  ],
  docs: [
    {
      id: 'A',
      t: 'L’essor du reconditionné',
      vi: 'Người tiêu dùng chuyển sang thiết bị công nghệ tân trang',
      p: 62,
      l: [
        ['Article', "Face à la surconsommation électronique, le marché du reconditionné connaît une forte croissance. Les appareils dont la batterie a été remplacée coûtent moins cher et limitent l'extraction de métaux rares.", 'Trước tình trạng tiêu dùng đồ điện tử quá mức, thị trường máy tân trang tăng trưởng mạnh. Những thiết bị đã được thay pin có giá mềm hơn và hạn chế khai thác kim loại hiếm.'],
      ],
      q: [
        { q: 'Quels sont les deux avantages des appareils reconditionnés ?', o: ['ils coûtent moins cher et limitent l’extraction de métaux rares', 'ils n’ont jamais de batterie', 'ils sont livrés sans garantie'], a: 0, w: "Coûtent moins cher et limitent l'extraction de métaux rares." },
      ],
    },
    {
      id: 'B',
      t: 'Décrypter une publicité',
      vi: 'Giữ tư duy phản biện trước các chiêu thức tiếp thị',
      p: 66,
      l: [
        ['Podcast', "Les marques rivalisent de slogans séduisants auxquels il est difficile de résister. Avant de céder, posez-vous trois questions : est-ce un objet dont j'ai réellement besoin ? Quelle est sa traçabilité ? Existe-t-il une alternative plus durable ?", 'Các thương hiệu thi nhau tung khẩu hiệu hấp dẫn khó cưỡng. Trước khi mua, hãy tự hỏi ba câu: mình có thực sự cần món này không? Nguồn gốc ra sao? Có lựa chọn bền vững hơn không?'],
      ],
      q: [
        { q: 'Quelle est la première question conseillée avant un achat ?', o: ['est-ce un objet dont j’ai réellement besoin ?', 'le slogan est-il drôle ?', 'l’emballage est-il brillant ?'], a: 0, w: "Est-ce un objet dont j'ai réellement besoin ?" },
      ],
    },
    {
      id: 'C',
      t: 'Le circuit court au quotidien',
      vi: 'Mua thực phẩm trực tiếp từ nhà sản xuất địa phương',
      p: 70,
      l: [
        ['Témoignage', "Nous faisons partie d'une coopérative dans laquelle les paysans livrent directement leurs paniers chaque jeudi. C'est un système transparent auquel j'adhère pleinement : zéro emballage inutile et une qualité remarquable !", 'Chúng tôi tham gia hợp tác xã nơi nông dân giao giỏ nông sản trực tiếp mỗi thứ Năm. Đó là hệ thống minh bạch mà tôi hoàn toàn ủng hộ: không bao bì thừa và chất lượng tuyệt vời!'],
      ],
      q: [
        { q: 'Comment fonctionne la coopérative décrite ?', o: ['les paysans livrent directement leurs paniers sans emballage inutile', 'les produits viennent en avion de loin', 'tout est vendu uniquement en conserve'], a: 0, w: 'Les paysans livrent directement leurs paniers… zéro emballage inutile.' },
      ],
    },
  ],
  gram: [
    {
      n: 'Le pronom relatif « dont »',
      vi: 'Thay thế cụm từ đi kèm giới từ « de » (parler de, avoir besoin de, être fier de, sở hữu)',
      tb: [
        ['Nguồn gốc (de + N)', 'Câu gộp dùng « dont »'],
        ['J’ai besoin de cet outil.', 'Voici l’outil dont j’ai besoin.'],
        ['Je te parle de ce label.', 'C’est le label dont je te parle.'],
        ['La transparence de cette marque est exemplaire.', 'C’est une marque dont la transparence est exemplaire.'],
      ],
      p: ['Khi « dont » chỉ sở hữu, danh từ theo sau vẫn giữ nguyên mạo từ (dont le prix, dont la qualité) — KHÔNG dùng son/sa!'],
      ex: [['C’est un slogan dont tout le monde se souvient.', 'Đó là khẩu hiệu ai cũng nhớ.'], ['J’achète des produits dont l’origine est vérifiée.', 'Tôi mua sản phẩm có nguồn gốc được kiểm chứng.']],
      loi: ['C’est un livre dont son auteur est célèbre.', 'C’est un livre dont l’auteur est célèbre.', 'Sau « dont » dùng mạo từ xác định (l’auteur), không dùng tính từ sở hữu (son).'],
    },
    {
      n: 'Les pronoms relatifs composés : lequel, auquel, duquel…',
      vi: 'Dùng sau giới từ (à, sur, dans, avec, pour…) để nối mệnh đề chuẩn B1',
      tb: [
        ['Giới từ', 'Đực ít / Cái ít', 'Đực nhiều / Cái nhiều', 'Ví dụ'],
        ['dans / sur / avec / pour', 'lequel / laquelle', 'lesquels / lesquelles', 'Le magasin dans lequel j’achète en vrac.'],
        ['à + lequel (hợp thành)', 'auquel / à laquelle', 'auxquels / auxquelles', 'Un modèle auquel j’adhère. / Des slogans auxquels on résiste.'],
        ['de + lequel (cụm giới từ)', 'duquel / de laquelle', 'desquels / desquelles', 'Le marché près duquel j’habite.'],
      ],
      p: ['Với NGƯỜI sau giới từ, ưu tiên dùng « qui » (l’artisan avec qui je travaille); với VẬT luôn dùng « lequel / auquel / duquel ».'],
      ex: [['C’est un projet auquel toute la ville participe.', 'Đó là dự án cả thành phố cùng tham gia.'], ['Voici les critères sur lesquels je me base.', 'Đây là các tiêu chí tôi dựa vào.']],
      loi: ['C’est une cause à laquelle je m’intéresse? (✓) — C’est une cause à qui je m’intéresse.', 'C’est une cause à laquelle je m’intéresse.', 'Une cause là vật/khái niệm (f.s) → dùng à laquelle, không dùng à qui.'],
    },
  ],
  phon: [
    {
      t: 'Phát âm rõ cụm phụ âm cuối trong thuật ngữ kinh tế (-ble, -tre, -cle)',
      p: 'Các từ durable [dyʁabl], autre [otʁ], circuit court [siʁkɥi kuʁ] cần bật nhẹ phụ âm cuối nhưng không thêm âm « ơ » kéo dài phía sau.',
      l: [['responsable [ʁɛspɔ̃sabl] / le cycle [sikl]', 'Nhả hơi gọn ở cuối từ']],
    },
  ],
  tro: {
    do: {
      l: [
        ['Fait de vendre des aliments sans emballage, au poids.', 'Bán thực phẩm rời không bao bì.', 'vrac'],
        ['Technique consistant à réduire volontairement la durée de vie d’un appareil.', 'Cố tình làm giảm tuổi thọ thiết bị.', 'obsolescence'],
        ['Phrase courte et frappante utilisée dans une publicité.', 'Khẩu hiệu quảng cáo dễ nhớ.', 'slogan'],
      ],
    },
  },
  qz: [
    { c: 1, id: '1a', k: 'bo', q: 'Điền đại từ quan hệ dont, qui hoặc que.', d: [['Voici le téléphone reconditionné ___ j’ai besoin.', 'dont'], ['C’est une marque ___ la traçabilité est exemplaire.', 'dont'], ['Voici le label ___ garantit la qualité bio.', 'qui']], w: 'Avoir besoin de → dont; sở hữu → dont; chủ ngữ → qui.' },
    { c: 1, id: '1b', k: 'chon', q: 'Câu nào dùng « dont » ĐÚNG ngữ pháp?', o: ['C’est un produit dont son emballage est recyclable.', 'C’est un produit dont l’emballage est recyclable.', 'C’est un produit que l’emballage est recyclable.'], a: 1, w: 'Dont + mạo từ xác định (l’emballage).' },
    { c: 1, id: '1c', k: 'xep', q: 'Đây là chứng nhận mà tôi đã nói với bạn.', o: ['je t’ai parlé.', 'le label', 'Voici', 'dont'], s: 'Voici le label dont je t’ai parlé.', w: 'Parler de → dont.' },
    { c: 1, id: '1d', k: 'loi', o: ['C’est', 'un', 'magasin', 'dont', 'ses', 'produits', 'sont', 'locaux.'], a: 4, sua: 'C’est un magasin dont les produits sont locaux.', w: 'Sau dont dùng les, không dùng ses.' },
    { c: 1, id: '1e', k: 'ghep', q: 'Nối từ vựng tiêu dùng với nghĩa.', cap: [['la surconsommation', 'tiêu dùng quá mức'], ['en vrac', 'không bao bì'], ['la traçabilité', 'truy xuất nguồn gốc'], ['le circuit court', 'chuỗi cung ứng ngắn']], w: 'Từ vựng kinh tế tuần hoàn.' },

    { c: 2, id: '2a', k: 'bo', q: 'Điền auquel, à laquelle, dans lequel hoặc sur lesquels.', d: [['C’est un principe ___ j’adhère totalement.', 'auquel'], ['Voici la boutique ___ j’achète mes céréales.', 'dans laquelle'], ['Ce sont des critères ___ je m’appuie.', 'sur lesquels']], w: 'Hợp giống số với danh từ đi trước: principe (m.s), boutique (f.s), critères (m.p).' },
    { c: 2, id: '2b', k: 'chon', q: 'Hoàn thành: « Ce sont des slogans ___ il faut rester critique. » (face à)', o: ['face auxquels', 'face auquel', 'face à qui'], a: 0, w: 'Slogans là vật, đực số nhiều → face auxquels.' },
    { c: 2, id: '2c', k: 'xep', q: 'Đây là mô hình mà nhiều doanh nghiệp tham gia.', o: ['auquel', "C'est un modèle", 'adhèrent.', 'beaucoup d’entreprises'], s: "C'est un modèle auquel beaucoup d’entreprises adhèrent.", w: 'Adhérer à + modèle (m.s) → auquel.' },
    { c: 2, id: '2d', k: 'loi', o: ['Voici', 'l’association', 'auquel', 'nous', 'faisons', 'confiance.'], a: 2, sua: 'Voici l’association à laquelle nous faisons confiance.', w: 'Association là giống cái số ít → à laquelle.' },
    { c: 2, id: '2e', k: 'noi', q: 'Theo bạn, quảng cáo ảnh hưởng thế nào đến thói quen mua sắm? Hãy nêu 3–4 câu có dùng « dont » hoặc « auquel ».', mau: "La publicité utilise des slogans auxquels nous sommes exposés toute la journée. Elle nous incite souvent à acheter des objets dont nous n'avons pas vraiment besoin. Pour résister à la surconsommation, je privilégie la sobriété et les marques éthiques dont la transparence est reconnue.", vi: 'Quảng cáo dùng những khẩu hiệu mà ta tiếp xúc cả ngày. Nó thường thúc đẩy ta mua những món đồ không thực sự cần. Để chống tiêu dùng quá mức, mình ưu tiên lối sống tiết chế và các thương hiệu đạo đức có sự minh bạch rõ ràng.' },

    { c: 3, id: '3a', k: 'bo', q: 'Điền từ thích hợp (sobriété, transparence, reconditionné, inciter).', d: [['Les soldes peuvent ___ à acheter trop vite.', 'inciter'], ['Mon ordinateur ___ fonctionne comme un neuf.', 'reconditionné'], ['Les clients demandent plus de ___ sur les prix.', 'transparence']], w: 'Từ vựng tiêu dùng thông minh.' },
    { c: 3, id: '3b', k: 'chon', q: 'Để nói « người nghệ nhân mà tôi làm việc cùng » (travailler avec), cách tự nhiên nhất là:', o: ['l’artisan avec qui je travaille', 'l’artisan avec quoi je travaille', 'l’artisan dont je travaille'], a: 0, w: 'Giới từ + người → ưu tiên dùng qui.' },
    { c: 3, id: '3c', k: 'xep', q: 'Cần giữ góc nhìn phản biện trước quảng cáo.', o: ['un regard critique', 'Il faut garder', 'face à la publicité.'], s: 'Il faut garder un regard critique face à la publicité.', w: 'Garder un regard critique.' },
    { c: 3, id: '3d', k: 'loi', o: ['C’est', 'le', 'marché', 'près', 'de', 'lequel', 'j’habite.'], a: 4, sua: 'C’est le marché près duquel j’habite.', w: 'De + lequel luôn gộp thành duquel.' },
    { c: 3, id: '3e', k: 'viet', q: 'Viết đoạn 70–80 từ trình bày thói quen mua sắm bền vững của bạn.', mau: "Depuis deux ans, j'essaie de pratiquer une consommation plus éthique. D'abord, je choisis le circuit court et les produits en vrac afin de supprimer les emballages inutiles. Ensuite, j'achète mes appareils électroniques reconditionnés pour lutter contre l'obsolescence programmée. L'économie circulaire est un modèle auquel je crois profondément, car c'est par nos choix quotidiens dont dépend l'avenir de la planète.", vi: 'Hai năm nay mình cố gắng thực hành tiêu dùng đạo đức hơn. Trước hết mình chọn chuỗi cung ứng ngắn và mua không bao bì để bỏ rác thải thừa. Tiếp đó mình mua đồ điện tử tân trang để chống lỗi thời có chủ đích. Kinh tế tuần hoàn là mô hình mình tin tưởng sâu sắc vì tương lai hành tinh phụ thuộc vào lựa chọn hằng ngày của chúng ta.' },

    { c: 3, ktra: 1, id: 't1', k: 'bo', q: 'Kiểm tra B1-U4: hoàn thành các câu sau.', d: [['Voici le label ___ je t’ai parlé.', 'dont'], ['C’est une marque ___ la qualité est reconnue.', 'dont'], ['L’économie circulaire est une idée ___ j’adhère.', 'à laquelle'], ['Voici les chiffres ___ je me base. (sur)', 'sur lesquels'], ['Acheter ___ supprime les emballages.', 'en vrac']], w: 'Tổng hợp ngữ pháp & từ vựng B1 Unité 4.', src: 'Kiểm tra tổng hợp B1 Unité 4' },
  ],
  ess: [
    'Dont thay thế cụm đi với « de » (parler de, avoir besoin de, sở hữu + mạo từ xác định)',
    'Đại từ quan hệ ghép: dans lequel / laquelle · auquel / à laquelle · duquel / desquels (cho vật)',
    'Với người sau giới từ ưu tiên dùng « qui » (l’ami avec qui…)',
  ],
};
