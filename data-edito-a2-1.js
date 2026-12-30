/* ÉDITO A2 · Unité 1–4 (n = 21..24) */
window.EDITO_BAI = window.EDITO_BAI || {};

EDITO_UNITS.push(
  { n: 21, lvl: 'A2', u: 'Unité 1', t: "C'est la vie !", vi: 'Nguồn gốc, sở thích, hẹn hò & Ôn Passé composé / Thì hiện tại', v: [], dl: [], s: [], gr: [], qz: [], ess: [] },
  { n: 22, lvl: 'A2', u: 'Unité 2', t: 'Souvenirs, souvenirs', vi: 'Kỷ niệm tuổi thơ, tả ảnh & Imparfait / Đại từ y và en', v: [], dl: [], s: [], gr: [], qz: [], ess: [] },
  { n: 23, lvl: 'A2', u: "À la recherche d'un toit", vi: 'Tìm nhà, tin rao bất động sản & Đại từ quan hệ qui, que, où', v: [], dl: [], s: [], gr: [], qz: [], ess: [] },
  { n: 24, lvl: 'A2', u: "On n'arrête pas le progrès", vi: 'Công nghệ, nghề tương lai & Futur simple / Câu điều kiện si', v: [], dl: [], s: [], gr: [], qz: [], ess: [] },
);

/* ==================== A2 UNITÉ 1 ==================== */
window.EDITO_BAI[21] = {
  ma: 'a2u1',
  mt: 'Mục tiêu A2-U1: kể về nguồn gốc, sở thích cá nhân, hẹn gặp/từ chối khéo léo và nắm vững Passé composé (avoir / être / phản thân) cùng dấu hiệu thời gian.',
  chang: [
    {
      t: 'Nguồn gốc, chân dung & Ôn Passé composé',
      noi: "Je suis né à Hanoï, j'ai grandi près du lac et je me suis installé à Lyon il y a deux ans.",
      tu: ['les origines (f)', 'grandir', 'naître', 'le parcours', 'le portrait', 'passionné, passionnée', 'la rencontre'],
      doc: ['A'],
      gram: [0],
      gt: 0,
    },
    {
      t: 'Hẹn gặp, rủ đi chơi & Từ chối lịch sự',
      noi: "On se retrouve vendredi soir ? – Désolé, j'ai un empêchement, on peut remettre ça à samedi ?",
      tu: ['le rendez-vous', "l'empêchement (m)", 'remettre à plus tard', 'proposer', 'confirmer', 'annuler', 'disponible'],
      doc: ['B'],
      gram: [1],
      gt: 1,
      phon: 0,
      vh: true,
    },
    {
      t: 'Lối sống, văn hóa giao tiếp & Kiểm tra A2-U1',
      noi: 'Depuis trois mois, je fais du théâtre et je retrouve mes amis tous les vendredis.',
      tu: ['le quotidien', 'la convivialité', 'le loisir', 'profiter de', 'partager', 'depuis'],
      doc: ['C'],
      gram: [],
      ess: true,
    },
  ],
  gt: [
    {
      t: 'Kể về nguồn gốc & sở thích',
      l: [
        ["Je suis d'origine vietnamienne et j'ai grandi à Hanoï.", 'Mình gốc Việt và lớn lên ở Hà Nội.'],
        ['Je suis passionné(e) de cinéma et de photographie.', 'Mình rất đam mê điện ảnh và nhiếp ảnh.'],
      ],
    },
    {
      t: 'Chấp nhận, dời lịch hoặc từ chối khéo',
      l: [
        ['Ça te dit de venir à une exposition samedi ?', 'Thứ Bảy cậu muốn đi xem triển lãm không?'],
        ["Avec grand plaisir ! On se retrouve à quelle heure ?", 'Rất sẵn lòng! Mấy giờ mình gặp nhau?'],
        ["Je suis vraiment désolé(e), j'ai un empêchement. On peut remettre ça ?", 'Mình thật sự xin lỗi, mình có việc đột xuất. Dời sang hôm khác được không?'],
      ],
    },
  ],
  vh: {
    t: 'Văn hóa: Giao tiếp & Hẹn hò tại Pháp',
    l: [
      ['La bise hay bắt tay?', 'Với bạn bè và người thân, người Pháp chào bằng la bise (hôn má 2, 3 hoặc 4 cái tùy vùng). Trong môi trường công việc hoặc lần đầu gặp người lạ, người ta bắt tay (serrer la main).', 'Khi hẹn bạn, đến trễ 5–10 phút có thể chấp nhận, nhưng ở bữa tiệc ăn tối tại nhà nên mang theo hoa, sô-cô-la hoặc rượu vang.'],
    ],
  },
  vocab: [
    {
      g: 'Hành trình cá nhân & Nguồn gốc',
      l: [
        ['les origines (f)', 'lezɔʁiʒin', 'nguồn gốc, xuất thân', 'Elle est fière de ses origines.', 'Cô ấy tự hào về nguồn gốc của mình.'],
        ['grandir', 'ɡʁɑ̃diʁ', 'lớn lên, trưởng thành', "J'ai grandi dans une petite ville.", 'Mình lớn lên ở một thị trấn nhỏ.'],
        ['naître', 'nɛtʁ', 'sinh ra', 'Il est né en 1998 à Bordeaux.', 'Anh ấy sinh năm 1998 ở Bordeaux.', 'Passé composé với être: né(e).'],
        ['le parcours', 'lə paʁkuʁ', 'chặng đường, hành trình', 'Son parcours artistique est inspirant.', 'Hành trình nghệ thuật của cô ấy thật truyền cảm hứng.'],
        ['le portrait', 'lə pɔʁtʁɛ', 'chân dung', 'Le journal publie le portrait de trois artistes.', 'Tờ báo đăng chân dung ba nghệ sĩ.'],
        ['passionné, passionnée', 'pasjɔne', 'đam mê, say mê', 'Il est passionné par la musique jazz.', 'Anh ấy đam mê nhạc jazz.'],
        ['la rencontre', 'la ʁɑ̃kɔ̃tʁ', 'cuộc gặp gỡ', 'Cette rencontre a changé sa vie.', 'Cuộc gặp này đã thay đổi cuộc đời anh ấy.'],
      ],
    },
    {
      g: 'Hẹn gặp & Lối sống',
      l: [
        ['le rendez-vous', 'lə ʁɑ̃devu', 'cuộc hẹn', 'Nous avons rendez-vous devant le cinéma.', 'Chúng mình hẹn nhau trước rạp phim.'],
        ["l'empêchement (m)", 'lɑ̃pɛʃmɑ̃', 'việc bận đột xuất', "J'ai un empêchement de dernière minute.", 'Mình có việc đột xuất phút chót.'],
        ['remettre à plus tard', 'ʁəmɛtʁ a ply taʁ', 'dời sang dịp khác', 'On peut remettre notre dîner à la semaine prochaine ?', 'Mình dời bữa tối sang tuần sau được không?'],
        ['proposer', 'pʁɔpoze', 'đề xuất, rủ', 'Je te propose une balade au parc.', 'Mình rủ cậu đi dạo công viên nhé.'],
        ['confirmer', 'kɔ̃fiʁme', 'xác nhận', 'Peux-tu confirmer ta présence par message ?', 'Cậu xác nhận có đến qua tin nhắn nhé?'],
        ['annuler', 'anyle', 'hủy bỏ', 'Il a dû annuler son voyage.', 'Anh ấy đành phải hủy chuyến đi.'],
        ['disponible', 'dispɔnibl', 'rảnh, có mặt được', 'Je suis disponible vendredi après 18 h.', 'Thứ Sáu sau 18 giờ mình rảnh.'],
        ['le quotidien', 'lə kɔtidjɛ̃', 'đời sống hằng ngày', 'Elle aime raconter son quotidien.', 'Cô ấy thích kể chuyện hằng ngày.'],
        ['la convivialité', 'la kɔ̃vivjalite', 'sự thân tình, ấm cúng', 'Les Français apprécient la convivialité autour d’un repas.', 'Người Pháp trân trọng sự ấm cúng quanh bàn ăn.'],
        ['le loisir', 'lə lwaziʁ', 'hoạt động giải trí', 'Quels sont tes loisirs préférés ?', 'Sở thích giải trí của bạn là gì?'],
        ['profiter de', 'pʁɔfite də', 'tận hưởng', 'Nous profitons du beau temps ce week-end.', 'Chúng mình tận hưởng trời đẹp cuối tuần này.'],
        ['partager', 'paʁtaʒe', 'chia sẻ', 'On partage nos idées avec le groupe.', 'Chúng mình chia sẻ ý tưởng với cả nhóm.'],
        ['depuis', 'dəpɥi', 'từ, kể từ (kéo dài tới hiện tại)', 'J’habite à Nantes depuis quatre ans.', 'Mình sống ở Nantes được bốn năm rồi.'],
      ],
    },
  ],
  docs: [
    {
      id: 'A',
      t: 'Portraits croisés',
      vi: 'Hai nghệ sĩ trẻ kể về nguồn gốc và bước ngoặt cuộc đời',
      p: 12,
      l: [
        ['Nadia', "Je suis née à Casablanca et j'ai grandi au bord de l'océan. À vingt ans, je suis venue étudier l'architecture à Marseille.", 'Tôi sinh ở Casablanca và lớn lên bên bờ biển. Năm 20 tuổi tôi sang Marseille học kiến trúc.'],
        ['Nadia', "Là-bas, j'ai rencontré des musiciens passionnés et je me suis lancée dans la photographie de concerts. Ce parcours m'a beaucoup appris !", 'Ở đó tôi gặp những nhạc sĩ đầy đam mê và bắt đầu chụp ảnh hòa nhạc. Hành trình này đã dạy tôi rất nhiều!'],
      ],
      q: [
        { q: 'Pourquoi Nadia est-elle venue à Marseille ?', o: ['pour étudier l’architecture', 'pour travailler dans un hôtel', 'pour apprendre le ski'], a: 0, w: 'Je suis venue étudier l’architecture.' },
      ],
    },
    {
      id: 'B',
      t: 'On se voit vendredi ?',
      vi: 'Tin nhắn hẹn gặp và đổi lịch lịch sự giữa hai người bạn',
      p: 16,
      l: [
        ['Paul', "Salut Claire ! Ça te dit d'aller voir l'exposition de photos vendredi soir ?", 'Chào Claire! Tối thứ Sáu cậu muốn đi xem triển lãm ảnh không?'],
        ['Claire', "Merci pour ta proposition, mais j'ai un empêchement vendredi. Est-ce qu'on peut remettre ça à samedi après-midi ? Je suis disponible dès 15 h.", 'Cảm ơn cậu rủ, nhưng thứ Sáu mình có việc bận đột xuất. Dời sang chiều thứ Bảy được không? Từ 15 giờ mình rảnh.'],
        ['Paul', 'Parfait, je confirme pour samedi à 15 h devant le musée !', 'Tuyệt, mình chốt thứ Bảy lúc 15 giờ trước bảo tàng nhé!'],
      ],
      q: [
        { q: 'Quand Paul et Claire vont-ils finalement se retrouver ?', o: ['vendredi soir', 'samedi à 15 h', 'dimanche matin'], a: 1, w: 'Claire bận thứ Sáu nên dời sang chiều thứ Bảy.' },
      ],
    },
    {
      id: 'C',
      t: 'Savoir-vivre au quotidien',
      vi: 'Những nét giao tiếp thường ngày ở Pháp',
      p: 20,
      l: [
        ['Article', "En France, les repas entre amis sont un moment clé de convivialité. On prend le temps de discuter, de partager ses projets et de profiter de la soirée.", 'Ở Pháp, bữa ăn cùng bạn bè là khoảnh khắc quan trọng của sự gắn kết. Mọi người dành thời gian trò chuyện, chia sẻ dự định và tận hưởng buổi tối.'],
      ],
      q: [
        { q: 'Que représente un repas entre amis en France ?', o: ['un moment de convivialité et de partage', 'une obligation professionnelle', 'un repas rapide de dix minutes'], a: 0, w: 'La convivialité: không khí ấm cúng, thân tình.' },
      ],
    },
  ],
  gram: [
    {
      n: 'Le passé composé (tổng ôn avoir / être / phản thân)',
      vi: 'Phân biệt nhanh 3 nhóm trợ động từ ở Passé composé',
      tb: [
        ['Nhóm động từ', 'Trợ động từ', 'Hợp giống số?', 'Ví dụ'],
        ['Đa số động từ', 'avoir', 'Không (với chủ ngữ)', "J'ai grandi à Hanoï. / Nous avons annulé."],
        ['14 động từ chuyển động (aller, venir, naître…)', 'être', 'Có (theo chủ ngữ)', 'Elle est née en 1998. / Ils sont venus.'],
        ['Động từ phản thân (se…)', 'être', 'Có (theo chủ ngữ)', "Je me suis installé(e) à Lyon."],
      ],
      p: ['Động từ đi với être luôn hợp giống số: nữ +e, số nhiều +s, nữ số nhiều +es.'],
      ex: [['Elle est venue étudier en France.', 'Cô ấy đã sang Pháp du học.'], ['Nous nous sommes rencontrés au musée.', 'Chúng mình đã gặp nhau ở bảo tàng.']],
      loi: ["Elle a né à Paris.", 'Elle est née à Paris.', 'Naître chia với être và hợp giống cái theo elle → est née.'],
    },
    {
      n: 'Les marqueurs temporels : depuis, il y a, pendant',
      vi: 'Phân biệt 3 cụm chỉ thời gian nền tảng ở A2',
      tb: [
        ['Cụm từ', 'Thì đi kèm', 'Nghĩa & Ví dụ'],
        ['depuis + mốc / khoảng', 'Présent', "J'habite ici depuis trois ans. (vẫn đang sống)"],
        ['il y a + khoảng', 'Passé composé', "Je suis arrivé il y a trois ans. (cách đây 3 năm)"],
        ['pendant + khoảng', 'Passé composé / Présent', "J'ai étudié à Lyon pendant deux ans. (trong suốt 2 năm)"],
      ],
      p: ['Depuis luôn hướng về hiện tại; il y a định vị một điểm trong quá khứ; pendant đo độ dài trọn vẹn.'],
      ex: [['Il travaille ici depuis 2023.', 'Anh ấy làm ở đây từ năm 2023.'], ['J’ai voyagé pendant un mois.', 'Mình đã đi du lịch suốt một tháng.']],
      loi: ["J'habite à Lyon il y a deux ans.", "J'habite à Lyon depuis deux ans.", 'Hành động vẫn tiếp diễn ở hiện tại dùng depuis.'],
    },
  ],
  phon: [
    {
      t: 'Phân biệt âm [e] (é) và [ɛ] (è/ê/ai) ở động từ',
      p: 'Âm [e] (miệng khép hơn: j’ai parlé, manger) khác với [ɛ] (miệng mở hơn: je parlais, mais, fenêtre). Luyện nghe rõ để phân biệt Passé composé và Imparfait!',
      l: [['j’ai parlé [e] / je parlais [ɛ]', 'Chú ý độ mở hàm khi đọc hai thì khác nhau']],
    },
  ],
  tro: {
    do: {
      l: [
        ['On a un problème imprévu et on ne peut pas venir au rendez-vous : c’est un…', 'Việc đột xuất khiến ta không đến hẹn được.', 'empêchement'],
        ['C’est le verbe pour dire qu’on décide de ne pas faire un événement prévu.', 'Động từ nghĩa là hủy bỏ.', 'annuler'],
        ['C’est le contraire de « occupé » quand on peut se voir.', 'Trái nghĩa với bận rộn, có thể gặp nhau.', 'disponible'],
      ],
    },
  },
  qz: [
    { c: 1, id: '1a', k: 'bo', q: 'Chia Passé composé đúng (avoir hoặc être).', d: [['Nadia (naître) ___ à Casablanca.', 'est née'], ['Elle (grandir) ___ au bord de la mer.', 'a grandi'], ['Ils (se rencontrer) ___ au concert.', 'se sont rencontrés']], w: 'Naître và se rencontrer chia với être.' },
    { c: 1, id: '1b', k: 'chon', q: 'Câu nào chia ĐÚNG Passé composé cho chủ ngữ nữ « Claire »?', o: ['Claire est venu hier.', 'Claire est venue hier.', 'Claire a venue hier.'], a: 1, w: 'Venir chia với être và hợp giống cái → est venue.' },
    { c: 1, id: '1c', k: 'xep', q: 'Mình lớn lên trong một gia đình đông người.', o: ['grandi', 'dans', "J'ai", 'une grande famille.'], s: "J'ai grandi dans une grande famille.", w: 'Grandir → a grandi (với avoir).' },
    { c: 1, id: '1d', k: 'loi', o: ['Nous', 'avons', 'allés', 'au', 'musée.'], a: 1, sua: 'Nous sommes allés au musée.', w: 'Aller luôn chia với être.' },
    { c: 1, id: '1e', k: 'ghep', q: 'Nối từ vựng với nghĩa.', cap: [['les origines', 'nguồn gốc'], ['le parcours', 'hành trình'], ['naître', 'sinh ra'], ['grandir', 'lớn lên']], w: 'Từ vựng kể tiểu sử bản thân.' },

    { c: 2, id: '2a', k: 'bo', q: 'Điền depuis, il y a hoặc pendant.', d: [["J'habite à Paris ___ cinq ans.", 'depuis'], ['Je suis arrivé ___ cinq ans.', 'il y a'], ["J'ai étudié le droit ___ trois ans.", 'pendant']], w: 'Hiện tại kéo dài → depuis; mốc quá khứ → il y a; khoảng xác định → pendant.' },
    { c: 2, id: '2b', k: 'chon', q: 'Bạn muốn từ chối lịch sự vì có việc đột xuất:', o: ["Non, je ne veux pas.", "Désolé, j'ai un empêchement, on peut remettre ça ?", "Tu es en retard."], a: 1, w: 'Cách từ chối mềm mỏng và đề nghị dời lịch.' },
    { c: 2, id: '2c', k: 'xep', q: 'Mình rảnh thứ Bảy từ 15 giờ.', o: ['samedi', 'disponible', 'Je suis', 'à partir de 15 h.'], s: 'Je suis disponible samedi à partir de 15 h.', w: 'Disponible: rảnh.' },
    { c: 2, id: '2d', k: 'loi', o: ['Je', 'connais', 'Paul', 'il y a', 'trois', 'ans.'], a: 3, sua: 'Je connais Paul depuis trois ans.', w: 'Connais là thì hiện tại nên dùng depuis.' },
    { c: 2, id: '2e', k: 'noi', q: 'Bạn được rủ đi xem phim tối thứ Sáu nhưng bạn bận. Hãy từ chối khéo và đề nghị đổi sang Chủ nhật.', mau: "Merci pour ton invitation ! Malheureusement, j'ai un empêchement vendredi soir. Est-ce qu'on peut remettre ça à dimanche après-midi ? Je suis disponible à 16 h.", vi: 'Cảm ơn cậu mời! Tiếc là tối thứ Sáu mình bận đột xuất. Mình dời sang chiều Chủ nhật được không? 16 giờ mình rảnh.' },

    { c: 3, id: '3a', k: 'bo', q: 'Điền từ thích hợp (profiter, convivialité, partager, annuler).', d: [['Nous voulons ___ du soleil ce week-end.', 'profiter'], ['Il a dû ___ son rendez-vous.', 'annuler'], ['On aime ___ un bon repas entre amis.', 'partager']], w: 'Profiter de + danh từ.' },
    { c: 3, id: '3b', k: 'chon', q: 'Cặp động từ nào phát âm khác nhau giữa [e] và [ɛ]?', o: ['parlé / parlais', 'mangé / manger', 'allé / aller'], a: 0, w: 'Parlé [e] ≠ parlais [ɛ].' },
    { c: 3, id: '3c', k: 'xep', q: 'Họ đã chuyển đến Lyon cách đây hai năm.', o: ['à Lyon', 'installés', 'Ils se sont', 'il y a deux ans.'], s: 'Ils se sont installés à Lyon il y a deux ans.', w: 'S’installer + à + thành phố.' },
    { c: 3, id: '3d', k: 'loi', o: ['Elle', 'profite', 'le', 'beau', 'temps.'], a: 2, sua: 'Elle profite du beau temps.', w: 'Profiter đi với giới từ de → du beau temps.' },
    { c: 3, id: '3e', k: 'viet', q: 'Viết đoạn 50 từ giới thiệu hành trình của bạn (sinh ở đâu, lớn lên thế nào, sở thích hiện tại).', mau: "Je suis né au Vietnam et j'ai grandi à Hanoï. Il y a deux ans, j'ai commencé à apprendre le français parce que je suis passionné de cinéma et de voyages. Depuis six mois, je participe à un club de conversation et je profite de chaque occasion pour progresser !", vi: 'Mình sinh ra ở Việt Nam và lớn lên tại Hà Nội. Cách đây hai năm mình bắt đầu học tiếng Pháp vì đam mê điện ảnh và du lịch. Sáu tháng nay mình tham gia câu lạc bộ nói chuyện và tận dụng mọi cơ hội để tiến bộ!' },

    { c: 3, ktra: 1, id: 't1', k: 'bo', q: 'Kiểm tra A2-U1: hoàn thành các câu sau.', d: [['Marie (naître) ___ en 1995.', 'est née'], ['Nous (habiter) ___ ici depuis trois ans.', 'habitons'], ['Ils (se lever) ___ tôt hier matin.', 'se sont levés'], ['Il a étudié à Lille ___ deux ans.', 'pendant'], ['Je suis ___ samedi pour un café.', 'disponible']], w: 'Tổng hợp ngữ pháp & từ vựng Unité 1 A2.', src: 'Kiểm tra tổng hợp A2 Unité 1' },
  ],
  ess: [
    'Passé composé: avoir (đa số) · être (14 động từ chuyển động + toàn bộ động từ phản thân, nhớ hợp giống số)',
    'Depuis (+ hiện tại) · il y a (+ quá khứ) · pendant (+ khoảng thời gian trọn vẹn)',
    'Từ chối khéo: Désolé(e), j’ai un empêchement. On peut remettre ça à… ?',
  ],
};

/* ==================== A2 UNITÉ 2 ==================== */
window.EDITO_BAI[22] = {
  ma: 'a2u2',
  mt: 'Mục tiêu A2-U2: kể kỷ niệm tuổi thơ, tả ảnh kỷ niệm, chia thành thạo thì Imparfait và dùng cặp đại từ y / en.',
  chang: [
    {
      t: 'Kỷ niệm tuổi thơ & Thì Imparfait',
      noi: "Quand j'étais enfant, nous passions tous nos étés chez mes grands-parents à la campagne.",
      tu: ['le souvenir', "l'enfance (f)", 'autrefois', 'à cette époque', 'nostalgique', 'se souvenir de', 'raconter'],
      doc: ['A'],
      gram: [0],
      gt: 0,
    },
    {
      t: 'Tả ảnh, cảm xúc & Đại từ y và en',
      noi: "Sur cette photo, au premier plan, c'est mon frère. Des souvenirs de ce voyage, j'en ai plein !",
      tu: ['au premier plan', "à l'arrière-plan", 'au centre', "l'ambiance (f)", 'inoubliable', 'ému, émue', 'la photo souvenir'],
      doc: ['B'],
      gram: [1],
      gt: 1,
      phon: 0,
      vh: true,
    },
    {
      t: 'Bình luận du lịch & Kiểm tra A2-U2',
      noi: "L'hôtel était charmant et le quartier était très animé : j'y retournerai avec plaisir !",
      tu: ['le séjour', 'le commentaire', 'recommander', 'charmant, charmante', 'animé, animée', 'décevant, décevante'],
      doc: ['C'],
      gram: [],
      ess: true,
    },
  ],
  gt: [
    {
      t: 'Kể lại kỷ niệm xưa',
      l: [
        ["Quand j'étais petit(e), j'adorais jouer dans le jardin.", 'Hồi nhỏ mình mê chơi trong vườn lắm.'],
        ['Je me souviens très bien de nos vacances au bord de la mer.', 'Mình nhớ như in những kỳ nghỉ bên biển của nhà mình.'],
      ],
    },
    {
      t: 'Tả bố cục một bức ảnh',
      l: [
        ['Au premier plan, on voit deux enfants qui sourient.', 'Ở tiền cảnh ta thấy hai em nhỏ đang cười.'],
        ["À l'arrière-plan, il y a une vieille maison en pierre.", 'Ở hậu cảnh có một ngôi nhà đá cổ.'],
      ],
    },
  ],
  vh: {
    t: 'Văn hóa: Ký ức & Album ảnh gia đình',
    l: [
      ['La madeleine de Proust', 'Trong văn hóa Pháp, cụm từ “une madeleine de Proust” (chiếc bánh nhỏ của nhà văn Marcel Proust) chỉ một mùi hương, món ăn hay giai điệu bất chợt gợi lại cả bầu trời ký ức tuổi thơ.', 'Một thành ngữ kinh điển cực hay dùng trong bài nói DELF A2/B1!'],
    ],
  },
  vocab: [
    {
      g: 'Ký ức & Tuổi thơ',
      l: [
        ['le souvenir', 'lə suvniʁ', 'kỷ niệm, ký ức', "J'ai de très beaux souvenirs d'enfance.", 'Mình có nhiều kỷ niệm tuổi thơ rất đẹp.'],
        ["l'enfance (f)", 'lɑ̃fɑ̃s', 'thời thơ ấu', "Mon enfance était joyeuse et libre.", 'Tuổi thơ của mình vui vẻ và tự do.'],
        ['autrefois', 'otʁəfwa', 'ngày xưa, trước đây', 'Autrefois, il y avait moins de voitures.', 'Ngày xưa có ít ô tô hơn.'],
        ['à cette époque', 'a sɛt epɔk', 'vào thời kỳ đó', 'À cette époque, nous habitions au village.', 'Thời đó nhà mình sống ở làng.'],
        ['nostalgique', 'nɔstalʒik', 'hoài niệm', 'Cette vieille chanson me rend nostalgique.', 'Bài hát cũ này làm mình thấy hoài niệm.'],
        ['se souvenir de', 'sə suvniʁ də', 'nhớ về', 'Tu te souviens de notre première école ?', 'Bạn có nhớ ngôi trường đầu tiên của chúng mình không?'],
        ['raconter', 'ʁakɔ̃te', 'kể lại', 'Mon grand-père racontait des histoires le soir.', 'Ông mình hay kể chuyện vào buổi tối.'],
      ],
    },
    {
      g: 'Tả ảnh & Nhận xét chuyến đi',
      l: [
        ['au premier plan', 'o pʁəmje plɑ̃', 'ở tiền cảnh (phía trước ảnh)', 'Au premier plan, on voit toute la famille.', 'Ở tiền cảnh ta thấy cả gia đình.'],
        ["à l'arrière-plan", 'a laʁjɛʁplɑ̃', 'ở hậu cảnh (phía sau ảnh)', "À l'arrière-plan, on aperçoit les montagnes.", 'Ở hậu cảnh thấp thoáng dãy núi.'],
        ['au centre', 'o sɑ̃tʁ', 'ở chính giữa', 'Au centre de la photo, c’est ma grand-mère.', 'Ở giữa bức ảnh là bà mình.'],
        ["l'ambiance (f)", 'lɑ̃bjɑ̃s', 'bầu không khí', "L'ambiance de ce café était chaleureuse.", 'Không khí quán cà phê đó thật ấm cúng.'],
        ['inoubliable', 'inublijabl', 'không thể nào quên', 'Ce voyage reste inoubliable.', 'Chuyến đi này mãi không thể quên.'],
        ['ému, émue', 'emy', 'xúc động', 'Elle était très émue en revoyant ces photos.', 'Cô ấy rất xúc động khi xem lại những tấm ảnh này.'],
        ['la photo souvenir', 'la fɔto suvniʁ', 'ảnh kỷ niệm', 'Nous gardons précieusement nos photos souvenirs.', 'Chúng mình giữ gìn cẩn thận ảnh kỷ niệm.'],
        ['le séjour', 'lə seʒuʁ', 'kỳ lưu trú, chuyến nghỉ', 'Nous avons passé un excellent séjour.', 'Chúng tôi đã có một kỳ nghỉ tuyệt vời.'],
        ['le commentaire', 'lə kɔmɑ̃tɛʁ', 'bình luận, đánh giá', 'J’ai laissé un commentaire positif sur le site.', 'Mình đã để lại đánh giá tốt trên trang web.'],
        ['recommander', 'ʁəkɔmɑ̃de', 'giới thiệu, khuyên dùng', 'Je recommande vivement ce petit hôtel !', 'Mình rất khuyên mọi người ở khách sạn nhỏ này!'],
        ['charmant, charmante', 'ʃaʁmɑ̃, ʃaʁmɑ̃t', 'duyên dáng, quyến rũ', 'C’était un village charmant.', 'Đó là một ngôi làng rất duyên dáng.'],
        ['animé, animée', 'anime', 'nhộn nhịp, sôi động', 'Le quartier était très animé le soir.', 'Khu phố buổi tối rất nhộn nhịp.'],
        ['décevant, décevante', 'desəvɑ̃, desəvɑ̃t', 'gây thất vọng', 'Le restaurant était un peu décevant.', 'Nhà hàng hơi gây thất vọng.'],
      ],
    },
  ],
  docs: [
    {
      id: 'A',
      t: "Les étés d'autrefois",
      vi: 'Một người kể lại những mùa hè tuổi thơ ở quê nhà ông bà',
      p: 30,
      l: [
        ['Récit', "Quand j'étais enfant, nous partions chaque juillet chez mes grands-parents. Le matin, nous mangions des tartines chaudes dans le jardin et nous commencions la journée en courant dans les champs.", 'Hồi nhỏ tháng Bảy nào chúng tôi cũng về nhà ông bà. Buổi sáng chúng tôi ăn bánh mì phết nóng ngoài vườn rồi bắt đầu ngày mới bằng việc chạy nhảy ngoài đồng.'],
        ['Récit', "Le soir, mon grand-père nous racontait des histoires de son enfance. À cette époque, le temps passait doucement.", 'Buổi tối ông kể cho chúng tôi nghe chuyện thời thơ ấu của ông. Thời ấy thời gian trôi thật chậm rãi.'],
      ],
      q: [
        { q: 'Pourquoi les verbes sont-ils à l’imparfait ?', o: ['Pour décrire des habitudes et des souvenirs du passé.', 'Pour donner un ordre.', 'Pour parler du futur.'], a: 0, w: 'Imparfait dùng để mô tả thói quen lặp lại và khung cảnh quá khứ.' },
      ],
    },
    {
      id: 'B',
      t: 'Devant un album photo',
      vi: 'Hai chị em xem lại ảnh cũ và dùng đại từ y / en',
      p: 34,
      l: [
        ['Sophie', "Regarde cette photo ! Au premier plan, c'est toi à six ans ! Tu te souviens de cette plage en Bretagne ?", 'Xem tấm ảnh này đi! Ở tiền cảnh là em hồi 6 tuổi đấy! Em có nhớ bãi biển ở Bretagne này không?'],
        ['Léo', "Oui, je m'en souviens très bien ! On y allait tous les étés et on y construisait des châteaux de sable !", 'Có chứ, em nhớ rõ lắm! Hè nào mình cũng ra đó và xây lâu đài cát ở đó!'],
      ],
      q: [
        { q: 'Dans « je m’en souviens », que remplace le pronom « en » ?', o: ['de cette plage en Bretagne', 'à la maison', 'les photos'], a: 0, w: 'Se souvenir DE + vật → thay bằng en.' },
      ],
    },
    {
      id: 'C',
      t: 'Avis voyageur en ligne',
      vi: 'Nhận xét của du khách sau kỳ nghỉ cuối tuần tại Annecy',
      p: 38,
      l: [
        ['Avis', "Nous avons passé un séjour inoubliable à Annecy. L'hôtel était charmant, la vieille ville était animée et les repas étaient délicieux. Des photos, nous en avons pris plus de cent ! Je recommande cet endroit !", 'Chúng tôi đã có kỳ nghỉ khó quên ở Annecy. Khách sạn duyên dáng, phố cổ nhộn nhịp và món ăn ngon tuyệt. Ảnh thì chúng tôi chụp hơn trăm tấm! Tôi rất khuyên mọi người đến đây!'],
      ],
      q: [
        { q: 'L’avis du voyageur est-il positif ou négatif ?', o: ['Très positif', 'Plutôt négatif', 'Indifférent'], a: 0, w: 'Inoubliable, charmant, délicieux, je recommande.' },
      ],
    },
  ],
  gram: [
    {
      n: "L'imparfait (Thì quá khứ chưa hoàn thành)",
      vi: 'Cách chia Imparfait từ gốc ngôi nous hiện tại',
      tb: [
        ['Bước tạo gốc', 'Lấy ngôi nous ở Présent, bỏ -ons + đuôi: -ais, -ais, -ait, -ions, -iez, -aient'],
        ['parler (nous parlons)', 'je parlais, tu parlais, il parlait, nous parlions, vous parliez, ils parlaient'],
        ['avoir (nous avons)', "j'avais, nous avions · ngoại lệ duy nhất: être → j'étais, nous étions"],
        ['Chính tả -ger / -cer', 'manger → je mangeais (giữ e trước a) · commencer → je commençais (thêm ç trước a)'],
      ],
      p: ['Imparfait diễn tả thói quen trong quá khứ (autrefois, chaque été) và mô tả bối cảnh, thời tiết, cảm xúc.'],
      ex: [['Quand j’étais enfant, je mangeais souvent des crêpes.', 'Hồi nhỏ mình hay ăn bánh kếp.'], ['Nous habitions près du lac.', 'Chúng tôi từng sống gần hồ.']],
      loi: ['Je mangais des fruits.', 'Je mangeais des fruits.', 'Động từ -ger giữ chữ e trước đuôi -ais/-ait/-aient để đọc [ʒ].'],
    },
    {
      n: 'Les pronoms y et en (nâng cao A2)',
      vi: 'Phân biệt y (à / nơi chốn) và en (de / số lượng)',
      tb: [
        ['Đại từ', 'Thay thế cho', 'Ví dụ'],
        ['y', 'Nơi chốn (à, dans, chez…) hoặc à + sự vật', "On allait à la plage → On y allait."],
        ['en', 'de + sự vật HOẶC danh từ có số lượng (du, de la, des, un, beaucoup de…)', "Je me souviens de ce voyage → Je m'en souviens. / J'ai pris cent photos → J'en ai pris cent."],
      ],
      p: ['Với số lượng (deux, cent, beaucoup), giữ lại con số ở cuối câu: J’en ai pris cent !'],
      ex: [['Tu as des souvenirs de ton enfance ? – Oui, j’en ai beaucoup !', 'Bạn có kỷ niệm tuổi thơ không? – Có, nhiều lắm!']],
      loi: ["Je m'y souviens de ce voyage.", "Je m'en souviens.", 'Se souvenir đi với DE nên bắt buộc dùng en.'],
    },
  ],
  phon: [
    {
      t: 'Đọc rõ đuôi Imparfait (-ais, -ait, -aient) và -ions / -iez',
      p: 'Các đuôi -ais, -ait, -aient đều phát âm giống hệt nhau là [ɛ] (je parlais = il parlait = ils parlaient). Chỉ có -ions [jɔ̃] và -iez [je] đọc khác.',
      l: [['je parlais / il parlait / ils parlaient [paʁlɛ]', 'Nghe giống nhau hoàn toàn, chỉ khác đại từ chủ ngữ']],
    },
  ],
  tro: {
    do: {
      l: [
        ['C’est le temps utilisé pour décrire ses habitudes d’enfance.', 'Thì tiếng Pháp dùng tả thói quen tuổi thơ.', 'imparfait'],
        ['On l’utilise pour remplacer un complément introduit par « de ».', 'Đại từ thay cho cụm bắt đầu bằng de.', 'en'],
        ['C’est le contraire de « au premier plan » sur une photo.', 'Trái nghĩa với tiền cảnh trên một bức ảnh.', 'arrière-plan'],
      ],
    },
  },
  qz: [
    { c: 1, id: '1a', k: 'bo', q: "Chia động từ ở thì Imparfait.", d: [["Quand j' (être) ___ petit,", 'étais'], ['nous (habiter) ___ à la campagne.', 'habitions'], ['Je (manger) ___ des tartines le matin.', 'mangeais'], ['Les cours (commencer) ___ à 8 h.', 'commençaient']], w: 'Nhớ giữ e (mangeais) và thêm ç (commençaient).' },
    { c: 1, id: '1b', k: 'chon', q: 'Động từ duy nhất có gốc bất quy tắc ở Imparfait là:', o: ['avoir', 'être', 'faire'], a: 1, w: 'Être → ét- (j’étais, nous étions).' },
    { c: 1, id: '1c', k: 'xep', q: 'Ngày xưa nhà mình sống ở làng.', o: ['habitions', 'Autrefois,', 'au village.', 'nous'], s: 'Autrefois, nous habitions au village.', w: 'Autrefois là dấu hiệu điển hình của Imparfait.' },
    { c: 1, id: '1d', k: 'loi', o: ['Nous', 'mangeions', 'souvent', 'des', 'crêpes.'], a: 1, sua: 'Nous mangions souvent des crêpes.', w: 'Trước -ions không cần thêm e (mangions).' },
    { c: 1, id: '1e', k: 'ghep', q: 'Nối cụm thời gian quá khứ với nghĩa.', cap: [['autrefois', 'ngày xưa'], ['à cette époque', 'vào thời kỳ đó'], ["dans mon enfance", 'hồi thơ ấu'], ['chaque été', 'mỗi mùa hè']], w: 'Các dấu hiệu hay đi với Imparfait.' },

    { c: 2, id: '2a', k: 'bo', q: 'Điền y hoặc en.', d: [['Tu te souviens de ce village ? – Oui, je m’___ souviens.', 'en'], ['Tu allais souvent à la plage ? – Oui, j’___ allais chaque été.', 'y'], ['Vous avez pris des photos ? – Oui, nous ___ avons pris vingt !', 'en']], w: 'De / số lượng → en; nơi chốn → y.' },
    { c: 2, id: '2b', k: 'chon', q: 'Để chỉ phần phía sau của bức ảnh, ta nói:', o: ['au premier plan', "à l'arrière-plan", 'au milieu'], a: 1, w: 'Au premier plan (tiền cảnh) ≠ à l’arrière-plan (hậu cảnh).' },
    { c: 2, id: '2c', k: 'xep', q: 'Ở tiền cảnh ta thấy hai đứa trẻ.', o: ['on voit', 'deux enfants.', 'Au premier plan,'], s: 'Au premier plan, on voit deux enfants.', w: 'Cấu trúc chuẩn khi mô tả ảnh.' },
    { c: 2, id: '2d', k: 'loi', o: ["J'ai", 'beaucoup', 'de', 'souvenirs,', 'je', 'y', 'parle', 'souvent.'], a: 5, sua: "J'ai beaucoup de souvenirs, j'en parle souvent.", w: 'Parler DE quelque chose → dùng en.' },
    { c: 2, id: '2e', k: 'noi', q: 'Kể 3–4 câu về một kỷ niệm tuổi thơ đẹp của bạn bằng thì Imparfait.', mau: "Quand j'étais enfant, j'allais chez mes grands-parents pendant les vacances d'été. Je jouais avec mes cousins dans le jardin et ma grand-mère préparait des gâteaux délicieux. C'était une époque inoubliable !", vi: 'Hồi nhỏ kỳ nghỉ hè nào mình cũng về nhà ông bà. Mình chơi với anh chị em họ ngoài vườn còn bà thì làm bánh rất ngon. Đó là quãng thời gian khó quên!' },

    { c: 3, id: '3a', k: 'bo', q: 'Điền tính từ phù hợp (charmant, animé, décevant, nostalgique).', d: [['Le quartier était très ___ le soir.', 'animé'], ['Ce petit village est vraiment ___.', 'charmant'], ['Le repas était froid, c’était ___.', 'décevant']], w: 'Từ vựng viết bình luận du lịch.' },
    { c: 3, id: '3b', k: 'chon', q: '« Je recommande vivement cet hôtel » nghĩa là:', o: ['Tôi khuyên mọi người nên ở khách sạn này.', 'Tôi không thích khách sạn này.', 'Tôi đã hủy phòng.'], a: 0, w: 'Recommander: giới thiệu, khuyên dùng.' },
    { c: 3, id: '3c', k: 'xep', q: 'Tôi rất khuyên bạn nên đến ngôi làng này.', o: ['ce village.', 'vivement', 'Je', 'recommande'], s: 'Je recommande vivement ce village.', w: 'Vivement tăng mức độ nhấn mạnh.' },
    { c: 3, id: '3d', k: 'loi', o: ['Les', 'chambres', 'était', 'très', 'propres.'], a: 2, sua: 'Les chambres étaient très propres.', w: 'Chủ ngữ số nhiều (les chambres) → étaient.' },
    { c: 3, id: '3e', k: 'viet', q: 'Viết một bình luận ngắn (45–55 từ) đánh giá một khách sạn hoặc địa điểm du lịch bạn từng ghé.', mau: "Nous avons passé un week-end formidable à Hoi An ! L'hôtel était charmant et très calme, près de la rivière. La vieille ville était très animée le soir avec les lanternes. Des souvenirs, nous en avons plein ! Je recommande vivement cette destination.", vi: 'Chúng tôi đã có cuối tuần tuyệt vời ở Hội An! Khách sạn duyên dáng và rất yên tĩnh gần bờ sông. Phố cổ buổi tối rất nhộn nhịp đèn lồng. Kỷ niệm thì nhiều vô kể! Tôi rất khuyên mọi người đến đây.' },

    { c: 3, ktra: 1, id: 't1', k: 'bo', q: 'Kiểm tra A2-U2: Imparfait & y / en.', d: [['Autrefois, nous (aller) ___ au village.', 'allions'], ['Quand il (être) ___ jeune, il (commencer) ___ tôt.', 'était'], ['Tu te souviens de ton école ? – Oui, je m’___ souviens.', 'en'], ['Tu as aimé Annecy ? – Oui, j’___ retournerai !', 'y'], ['Des photos, il ___ a pris cinquante.', 'en']], w: 'Tổng hợp trọng tâm Unité 2 A2.', src: 'Kiểm tra tổng hợp A2 Unité 2' },
  ],
  ess: [
    'Imparfait = gốc ngôi nous hiện tại + -ais, -ais, -ait, -ions, -iez, -aient (ngoại lệ duy nhất: être → ét-)',
    'Chính tả: -ger → mangeais (giữ e trước a) · -cer → commençais (thêm ç trước a)',
    'Đại từ en thay cho de + vật / số lượng · Đại từ y thay cho nơi chốn / à + vật',
  ],
};

/* ==================== A2 UNITÉ 3 ==================== */
window.EDITO_BAI[23] = {
  ma: 'a2u3',
  mt: 'Mục tiêu A2-U3: đọc tin rao bất động sản, miêu tả nơi ở – khu phố và sử dụng thành thạo bộ ba đại từ quan hệ qui, que, où.',
  chang: [
    {
      t: 'Tin rao bất động sản & Tả chỗ ở',
      noi: "Je cherche un deux-pièces lumineux avec un balcon, proche des commerces et du métro.",
      tu: ['la petite annonce', 'le deux-pièces', 'lumineux, lumineuse', 'spacieux, spacieuse', 'le balcon', 'le loyer', 'les charges comprises (f)'],
      doc: ['A'],
      gram: [0],
      gt: 0,
    },
    {
      t: 'Khu phố lý tưởng & Đại từ quan hệ qui, que, où',
      noi: "C'est un quartier calme où il y a beaucoup de parcs, qui est bien desservi et que j'adore !",
      tu: ['bien desservi', 'le commerce', 'le colocataire, la colocataire', 'la colocation', 'la banlieue', 'le centre-ville', 'rénové, rénovée'],
      doc: ['B'],
      gram: [1],
      gt: 1,
      phon: 0,
      vh: true,
    },
    {
      t: 'Bày tỏ niềm vui, tranh luận & Kiểm tra A2-U3',
      noi: "Quelle bonne nouvelle, on a eu l'appartement ! Je suis ravi d'emménager ici.",
      tu: ['ravi, ravie', 'la caution', 'le bail', 'la vue', 'bruyant, bruyante', 'sombre'],
      doc: ['C'],
      gram: [],
      ess: true,
    },
  ],
  gt: [
    {
      t: 'Nói tiêu chí tìm nhà & Miêu tả nơi ở',
      l: [
        ['Je cherche un studio meublé, calme et lumineux, proche des transports.', 'Mình tìm một căn studio có nội thất, yên tĩnh, sáng sủa, gần phương tiện công cộng.'],
        ['Le loyer est de 750 € par mois, charges comprises.', 'Tiền thuê là 750 € mỗi tháng, đã gồm phí dịch vụ.'],
      ],
    },
    {
      t: 'Xin phát biểu & Bày tỏ niềm vui',
      l: [
        ['Excusez-moi, je peux dire quelque chose ? / Pardon, je voulais ajouter que…', 'Xin lỗi, tôi nói thêm một ý được không?'],
        ['Je suis trop content(e) ! Quelle joie ! C’est génial !', 'Mình vui quá! Thật tuyệt vời!'],
      ],
    },
  ],
  vh: {
    t: 'Văn hóa: Thuê nhà & Ở ghép (Colocation) ở Pháp',
    l: [
      ['La colocation (ở ghép)', 'Tại các thành phố đại học lớn (Paris, Lyon, Toulouse…), ở ghép (colocation) rất phổ biến để chia sẻ tiền thuê (le loyer) và sống trong căn hộ rộng hơn.', 'Trong tin rao Pháp, T2 (deux-pièces) nghĩa là 1 phòng khách + 1 phòng ngủ (không tính bếp và phòng tắm).'],
    ],
  },
  vocab: [
    {
      g: 'Tin rao nhà & Tiện nghi',
      l: [
        ['la petite annonce', 'la pətit anɔ̃s', 'tin rao vặt', 'Je regarde les petites annonces sur Internet.', 'Mình xem các tin rao thuê nhà trên mạng.'],
        ['le deux-pièces', 'lə døpjɛs', 'căn hộ 2 phòng (1 khách + 1 ngủ)', 'Ils louent un joli deux-pièces.', 'Họ thuê một căn hộ 2 phòng xinh xắn.'],
        ['lumineux, lumineuse', 'lyminø, lyminøz', 'nhiều ánh sáng', 'Le salon est très lumineux.', 'Phòng khách rất sáng.'],
        ['spacieux, spacieuse', 'spasjø, spasjøz', 'rộng rãi', 'Cette cuisine est spacieuse.', 'Nhà bếp này rộng rãi.'],
        ['le balcon', 'lə balkɔ̃', 'ban công', 'On prend le café sur le balcon.', 'Mình uống cà phê ngoài ban công.'],
        ['le loyer', 'lə lwaje', 'tiền thuê nhà hằng tháng', 'Le loyer est un peu élevé dans le centre.', 'Tiền thuê nhà ở trung tâm hơi cao.'],
        ['les charges comprises (f)', 'le ʃaʁʒ kɔ̃pʁiz', 'đã bao gồm phí dịch vụ chung', '650 euros par mois, charges comprises.', '650 euro mỗi tháng, đã gồm phí dịch vụ.'],
      ],
    },
    {
      g: 'Khu phố & Hợp đồng thuê',
      l: [
        ['bien desservi', 'bjɛ̃ desɛʁvi', 'giao thông thuận tiện', 'Le quartier est bien desservi par le métro.', 'Khu này rất tiện tàu điện ngầm.'],
        ['le commerce', 'lə kɔmɛʁs', 'cửa hàng, tiệm buôn', 'Il y a tous les commerces en bas de l’immeuble.', 'Dưới chân tòa nhà có đủ mọi cửa tiệm.'],
        ['le colocataire, la colocataire', 'lə kɔlɔkatɛʁ', 'bạn ở ghép', 'Mes colocataires sont très sympas.', 'Mấy bạn ở ghép của mình rất dễ mến.'],
        ['la colocation', 'la kɔlɔkasjɔ̃', 'việc ở ghép chung nhà', 'La colocation permet de payer moins cher.', 'Ở ghép giúp tiết kiệm tiền thuê nhà.'],
        ['la banlieue', 'la bɑ̃ljø', 'vùng ngoại ô', 'Il habite en banlieue parisienne.', 'Anh ấy sống ở ngoại ô Paris.'],
        ['le centre-ville', 'lə sɑ̃tʁəvil', 'trung tâm thành phố', 'J’aime vivre en centre-ville.', 'Mình thích sống ở trung tâm thành phố.'],
        ['rénové, rénovée', 'ʁenɔve', 'đã được cải tạo, sửa mới', 'L’appartement a été entièrement rénové.', 'Căn hộ đã được sửa mới hoàn toàn.'],
        ['ravi, ravie', 'ʁavi', 'rất vui mừng, hân hoan', 'Je suis ravie de mon nouveau logement !', 'Mình rất hài lòng với chỗ ở mới!'],
        ['la caution', 'la kosjɔ̃', 'tiền đặt cọc thuê nhà', 'Il faut payer un mois de caution.', 'Phải đóng một tháng tiền đặt cọc.'],
        ['le bail', 'lə baj', 'hợp đồng thuê nhà', 'Nous avons signé le bail ce matin.', 'Sáng nay chúng tôi đã ký hợp đồng thuê nhà.'],
        ['la vue', 'la vy', 'tầm nhìn, quang cảnh', 'Le balcon offre une belle vue sur le parc.', 'Ban công có tầm nhìn đẹp ra công viên.'],
        ['bruyant, bruyante', 'bʁɥijɑ̃, bʁɥijɑ̃t', 'ồn ào', 'Cette avenue est un peu bruyante.', 'Đại lộ này hơi ồn ào.'],
        ['sombre', 'sɔ̃bʁ', 'tối, thiếu sáng', 'La chambre est sombre au rez-de-chaussée.', 'Phòng ngủ ở tầng trệt hơi tối.'],
      ],
    },
  ],
  docs: [
    {
      id: 'A',
      t: 'Petite annonce immobilière',
      vi: 'Một tin rao cho thuê căn hộ 2 phòng tại Lyon',
      p: 50,
      l: [
        ['Annonce', "À louer : beau deux-pièces rénové de 48 m², 4e étage avec ascenseur. Salon lumineux avec balcon, vue dégagée sur le parc. Quartier calme, bien desservi par le tram et proche des commerces. Loyer : 780 € charges comprises.", 'Cho thuê: căn hộ 2 phòng mới sửa 48 m², tầng 4 có thang máy. Phòng khách sáng có ban công, tầm nhìn thoáng ra công viên. Khu yên tĩnh, tiện tàu điện và gần cửa hàng. Giá thuê: 780 € gồm phí dịch vụ.'],
      ],
      q: [
        { q: 'Quels sont les atouts de cet appartement ?', o: ['Rénové, lumineux, avec balcon et proche du tram.', 'Sombre et sans ascenseur.', 'Bruyant et très loin des commerces.'], a: 0, w: 'Vue dégagée: tầm nhìn thoáng không bị che khuất.' },
      ],
    },
    {
      id: 'B',
      t: 'Choisir sa colocation',
      vi: 'Hai sinh viên bàn chọn căn hộ ở ghép phù hợp',
      p: 54,
      l: [
        ['Inès', "J'ai visité un appartement qui a trois chambres spacieuses et que j'ai beaucoup aimé ! C'est un immeuble calme où vivent surtout des familles.", 'Mình vừa xem một căn hộ có ba phòng ngủ rộng và mình thích lắm! Đó là tòa nhà yên tĩnh nơi chủ yếu các gia đình sinh sống.'],
        ['Tom', "Super ! Et le loyer ? – 450 euros chacun, charges comprises. Le bail commence le 1er septembre.", 'Tuyệt! Còn tiền thuê? – 450 euro mỗi người, đã gồm phí dịch vụ. Hợp đồng bắt đầu từ ngày 1/9.'],
      ],
      q: [
        { q: 'Dans « un immeuble calme où vivent des familles », que remplace « où » ?', o: ['un lieu (dans cet immeuble)', 'une personne', 'un prix'], a: 0, w: 'Où thay cho cụm chỉ nơi chốn hoặc thời gian.' },
      ],
    },
    {
      id: 'C',
      t: 'Habiter autrement',
      vi: 'Xu hướng sống nhà nhỏ (tiny house) hoặc ở ghép liên thế hệ',
      p: 58,
      l: [
        ['Article', "Aujourd'hui, de nombreux étudiants choisissent la colocation intergénérationnelle : ils louent une chambre chez une personne âgée qui apprécie leur compagnie, dans une maison où chacun garde son indépendance.", 'Ngày nay nhiều sinh viên chọn ở ghép liên thế hệ: họ thuê một phòng tại nhà người cao tuổi vốn quý sự có mặt của họ, trong ngôi nhà mà ai cũng giữ được sự độc lập.'],
      ],
      q: [
        { q: 'Quel est le principe de la colocation intergénérationnelle ?', o: ['Un jeune loge chez une personne âgée pour s’entraider et payer moins cher.', 'Vivre dans un hôtel de luxe.', 'Changer de ville chaque mois.'], a: 0, w: 'Mô hình rất nhân văn và phổ biến ở Pháp.' },
      ],
    },
  ],
  gram: [
    {
      n: 'Les pronoms relatifs : qui, que, où',
      vi: 'Bộ ba đại từ quan hệ cốt lõi A2 nối câu mượt mà',
      tb: [
        ['Đại từ', 'Chức năng', 'Đứng ngay sau nó', 'Ví dụ'],
        ['qui', 'Chủ ngữ (người / vật)', 'Động từ (V)', "Un appartement qui a un balcon."],
        ["que / qu'", 'Tân ngữ trực tiếp COD', 'Chủ ngữ + Động từ', "Un quartier que j'adore."],
        ['où', 'Nơi chốn hoặc thời điểm', 'Chủ ngữ + Động từ / Đảo ngữ', "La ville où j'habite. / Le jour où j'ai signé le bail."],
      ],
      p: ['Où vừa dùng cho nơi chốn (le quartier où je vis) vừa dùng cho thời điểm (l’année où je suis arrivé).'],
      ex: [['Voici le studio que nous avons visité.', 'Đây là căn studio chúng mình đã xem.'], ['C’est un parc où les enfants jouent.', 'Đó là công viên nơi trẻ em vui chơi.']],
      loi: ["La maison que j'y habite.", "La maison où j'habite.", 'Dùng où rồi thì KHÔNG lặp lại đại từ y nữa!'],
    },
    {
      n: 'Hợp giống số tính từ tả nhà ở',
      vi: 'Các cặp tính từ -eux/-euse và trái nghĩa phổ biến',
      tb: [
        ['Tích cực', 'Trái nghĩa', 'Ví dụ'],
        ['lumineux / lumineuse', 'sombre', 'Une pièce lumineuse ≠ une pièce sombre'],
        ['spacieux / spacieuse', 'étroit / étroite', 'Un salon spacieux ≠ un couloir étroit'],
        ['calme', 'bruyant / bruyante', 'Une rue calme ≠ une avenue bruyante'],
      ],
      p: ['Tính từ đuôi -eux đổi sang giống cái thành -euse (lumineux → lumineuse, spacieux → spacieuse).'],
      ex: [['C’est une chambre calme et lumineuse.', 'Đó là một phòng ngủ yên tĩnh và sáng sủa.']],
      loi: ['Une cuisine lumineux.', 'Une cuisine lumineuse.', 'Cuisine giống cái → lumineuse.'],
    },
  ],
  phon: [
    {
      t: 'Phân biệt âm [s] và [z] trong từ vựng nhà ở',
      p: 'Chữ s đứng giữa 2 nguyên âm đọc [z] (maison, cuisine, lumineuse, spacieuse); hai chữ ss hoặc c (trước e/i) đọc [s] (desservi, centre, ascenseur).',
      l: [['maison, lumineuse [z] ≠ desservi, centre [s]', 'Đặt tay lên cổ: [z] rung, [s] không rung']],
    },
  ],
  tro: {
    do: {
      l: [
        ['C’est le contrat officiel que signent le propriétaire et le locataire.', 'Hợp đồng thuê nhà chính thức.', 'bail'],
        ['C’est la somme qu’on paie chaque mois pour louer un logement.', 'Tiền thuê nhà trả hằng tháng.', 'loyer'],
        ['C’est le contraire de « lumineux ».', 'Trái nghĩa với nhiều ánh sáng.', 'sombre'],
      ],
    },
  },
  qz: [
    { c: 1, id: '1a', k: 'bo', q: 'Chia đúng giống/số của tính từ tả nhà.', d: [['Une cuisine très ___ (lumineux).', 'lumineuse'], ['Des chambres ___ (spacieux).', 'spacieuses'], ['Une avenue un peu ___ (bruyant).', 'bruyante']], w: 'Chú ý đuôi -eux → -euse(s).' },
    { c: 1, id: '1b', k: 'chon', q: 'Cụm « charges comprises » trong tin rao thuê nhà có nghĩa là:', o: ['Giá đã bao gồm phí dịch vụ chung.', 'Không có thang máy.', 'Phải trả tiền mặt.'], a: 0, w: 'Charges: phí quản lý, nước/sưởi chung của tòa nhà.' },
    { c: 1, id: '1c', k: 'xep', q: 'Căn hộ có ban công nhìn ra công viên.', o: ['avec une vue', 'un balcon', "L'appartement a", 'sur le parc.'], s: "L'appartement a un balcon avec une vue sur le parc.", w: 'Une vue sur + cảnh quan.' },
    { c: 1, id: '1d', k: 'loi', o: ['Nous', 'avons', 'signé', 'le', 'loyer', 'ce matin.'], a: 4, sua: 'Nous avons signé le bail ce matin.', w: 'Ký hợp đồng thuê nhà là signer le bail.' },
    { c: 1, id: '1e', k: 'ghep', q: 'Nối từ trái nghĩa về chỗ ở.', cap: [['lumineux', 'sombre'], ['calme', 'bruyant'], ['spacieux', 'étroit'], ['le centre-ville', 'la banlieue']], w: 'Bốn cặp từ không thể thiếu khi tả nhà.' },

    { c: 2, id: '2a', k: 'bo', q: "Điền đại từ quan hệ qui, que, qu' hoặc où.", d: [["C'est un appartement ___ a un grand balcon.", 'qui'], ['Voici le quartier ___ nous avons visité hier.', 'que'], ["C'est la rue ___ j'habite depuis deux ans.", 'où'], ["J'aime l'année ___ nous avons emménagé ici.", 'où']], w: 'Động từ → qui; S+V (COD) → que; nơi chốn/thời gian → où.' },
    { c: 2, id: '2b', k: 'chon', q: 'Câu nào dùng đại từ quan hệ ĐÚNG?', o: ["La ville où j'y vis.", "La ville où je vis.", "La ville qui je vis."], a: 1, w: 'Đã dùng où thì không thêm y.' },
    { c: 2, id: '2c', k: 'xep', q: 'Đó là một khu phố rất tiện giao thông.', o: ['qui est', 'bien desservi.', "C'est", 'un quartier'], s: "C'est un quartier qui est bien desservi.", w: 'Bien desservi: nhiều tuyến xe buýt/tàu điện đi qua.' },
    { c: 2, id: '2d', k: 'loi', o: ["C'est", 'le', 'studio', 'qui', "j'ai", 'loué.'], a: 3, sua: "C'est le studio que j'ai loué.", w: 'Sau chỗ trống là chủ ngữ j’ nên dùng que.' },
    { c: 2, id: '2e', k: 'noi', q: 'Tả căn hộ hoặc ngôi nhà mơ ước của bạn (4–5 câu), dùng ít nhất một lần qui, que và où.', mau: "Mon logement idéal, c'est un appartement lumineux qui a un grand balcon avec des plantes. Il est dans un quartier calme où il y a un parc et des commerces. C'est un lieu que je partage avec ma famille.", vi: 'Ngôi nhà lý tưởng của mình là một căn hộ nhiều sáng có ban công lớn trồng cây. Nhà ở khu yên tĩnh nơi có công viên và cửa hàng. Đó là nơi mình chia sẻ cùng gia đình.' },

    { c: 3, id: '3a', k: 'bo', q: 'Điền từ đúng (caution, colocataires, rénové, ravi).', d: [['Mes ___ sont très sympas.', 'colocataires'], ["L'appartement est entièrement ___.", 'rénové'], ['Il faut payer un mois de ___.', 'caution']], w: 'Từ vựng thuê nhà thực tế ở Pháp.' },
    { c: 3, id: '3b', k: 'chon', q: 'Từ nào đọc âm [z] ở chữ s?', o: ['spacieux', 'lumineuse', 'desservi'], a: 1, w: 'S giữa hai nguyên âm đọc [z].' },
    { c: 3, id: '3c', k: 'xep', q: 'Mình rất vui mừng vì đã tìm được nhà mới!', o: ['trouvé', 'ravi', "d'avoir", 'Je suis', 'un logement !'], s: "Je suis ravi d'avoir trouvé un logement !", w: 'Être ravi de + nguyên thể.' },
    { c: 3, id: '3d', k: 'loi', o: ['Le', 'quartier', 'où', 'je', 'travaille', 'est', 'calmes.'], a: 6, sua: 'Le quartier où je travaille est calme.', w: 'Le quartier số ít → calme không có s.' },
    { c: 3, id: '3e', k: 'viet', q: 'Viết một tin rao ngắn (45–55 từ) tìm bạn ở ghép cho căn hộ 3 phòng của bạn.', mau: "Cherche colocataire sympa pour un grand trois-pièces rénové en centre-ville ! L'appartement est très lumineux, avec un balcon et une cuisine équipée. Le quartier est calme et bien desservi par le métro. Loyer : 450 € par mois, charges comprises. Libre dès le 1er octobre !", vi: 'Tìm bạn ở ghép dễ mến cho căn hộ 3 phòng mới sửa ở trung tâm! Căn hộ rất sáng, có ban công và bếp đủ đồ. Khu yên tĩnh, tiện tàu điện ngầm. Giá thuê: 450 €/tháng gồm phí dịch vụ. Trống từ 1/10!' },

    { c: 3, ktra: 1, id: 't1', k: 'bo', q: 'Kiểm tra A2-U3: qui, que, où & từ vựng nhà ở.', d: [['C’est un studio ___ donne sur le jardin.', 'qui'], ['La chambre ___ nous avons peinte est claire.', 'que'], ['Le quartier ___ je vis est très animé.', 'où'], ['Le ___ est de 700 € charges comprises.', 'loyer'], ['Cette pièce n’est pas sombre, elle est ___.', 'lumineuse']], w: 'Tổng hợp Unité 3 A2.', src: 'Kiểm tra tổng hợp A2 Unité 3' },
  ],
  ess: [
    'Đại từ quan hệ: qui (+ động từ) · que/qu’ (+ S + V làm COD) · où (nơi chốn / thời điểm, không lặp y)',
    'Tính từ tả nhà: lumineux/lumineuse ≠ sombre · spacieux/spacieuse ≠ étroit · calme ≠ bruyant',
    'Từ vựng thuê nhà: le loyer, les charges comprises, le bail, la caution, la colocation',
  ],
};

/* ==================== A2 UNITÉ 4 ==================== */
window.EDITO_BAI[24] = {
  ma: 'a2u4',
  mt: 'Mục tiêu A2-U4: nói về công nghệ, nghề nghiệp tương lai, công dụng đồ vật; chia thành thạo thì Tương lai đơn (Futur simple) và câu điều kiện với Si + Présent → Futur simple.',
  chang: [
    {
      t: 'Công nghệ, nghề tương lai & Thì Futur simple',
      noi: "Dans vingt ans, les robots travailleront avec nous et nous utiliserons des voitures autonomes.",
      tu: ['le progrès', "l'avenir (m)", 'la technologie', 'le robot', 'connecté, connectée', 'autonome', 'inventer'],
      doc: ['A'],
      gram: [0],
      gt: 0,
    },
    {
      t: 'Công dụng đồ vật & Câu điều kiện Si → Futur',
      noi: "Cet objet sert à traduire en direct : si tu l'essaies, tu ne pourras plus t'en passer !",
      tu: ['servir à', 'permettre de', "l'application (f)", 'le logiciel', 'télécharger', 'la batterie', 'pratique'],
      doc: ['B'],
      gram: [1],
      gt: 1,
      phon: 0,
      vh: true,
    },
    {
      t: 'Ý định, nhắc nhở & Kiểm tra A2-U4',
      noi: "J'ai l'intention de changer de téléphone. N'oublie pas de sauvegarder tes données !",
      tu: ["avoir l'intention de", 'sauvegarder', 'les données (f)', 'le mot de passe', 'efficace', 'indispensable'],
      doc: ['C'],
      gram: [],
      ess: true,
    },
  ],
  gt: [
    {
      t: 'Nói về tương lai & Công dụng của đồ vật',
      l: [
        ['Cet appareil sert à mesurer la qualité de l’air.', 'Thiết bị này dùng để đo chất lượng không khí.'],
        ['Cette application permet de réserver un taxi en un clic.', 'Ứng dụng này cho phép đặt taxi chỉ với một cú bấm.'],
      ],
    },
    {
      t: 'Nói ý định & Nhắc nhở ai đó',
      l: [
        ["J'ai l'intention d'apprendre la programmation.", 'Mình dự định học lập trình.'],
        ["Je te rappelle qu'il faut sauvegarder tes fichiers !", 'Mình nhắc cậu là phải sao lưu tệp tin đấy!'],
      ],
    },
  ],
  vh: {
    t: 'Văn hóa: Khởi nghiệp công nghệ (La French Tech)',
    l: [
      ['La French Tech', 'Nhãn hiệu hệ sinh thái khởi nghiệp công nghệ của Pháp, quy tụ hàng nghìn start-up về trí tuệ nhân tạo, y tế số và năng lượng xanh tại Paris (Station F — vườn ươm khởi nghiệp lớn nhất châu Âu), Lyon, Nantes, Bordeaux.', 'Chú ý: trong tiếng Pháp chuẩn, từ l’ordinateur (máy tính), le logiciel (phần mềm), le courriel (email) rất thông dụng.'],
    ],
  },
  vocab: [
    {
      g: 'Tiến bộ & Công nghệ tương lai',
      l: [
        ['le progrès', 'lə pʁɔɡʁɛ', 'sự tiến bộ', 'On n’arrête pas le progrès !', 'Không gì ngăn nổi sự tiến bộ!'],
        ["l'avenir (m)", 'lavniʁ', 'tương lai', 'Quels seront les métiers de l’avenir ?', 'Những nghề nào sẽ là nghề của tương lai?'],
        ['la technologie', 'la tɛknɔlɔʒi', 'công nghệ', 'La technologie transforme notre quotidien.', 'Công nghệ đang biến đổi đời sống hằng ngày.'],
        ['le robot', 'lə ʁɔbo', 'người máy', 'Les robots aideront les médecins.', 'Người máy sẽ hỗ trợ các bác sĩ.'],
        ['connecté, connectée', 'kɔnɛkte', 'kết nối mạng / thông minh', 'Il porte une montre connectée.', 'Anh ấy đeo đồng hồ thông minh.'],
        ['autonome', 'otɔnɔm', 'tự hành, tự động', 'Bientôt, il y aura des voitures autonomes.', 'Chẳng mấy nữa sẽ có ô tô tự lái.'],
        ['inventer', 'ɛ̃vɑ̃te', 'phát minh', 'On inventera de nouvelles énergies propres.', 'Con người sẽ phát minh ra năng lượng sạch mới.'],
      ],
    },
    {
      g: 'Công dụng & Kỹ thuật số',
      l: [
        ['servir à', 'sɛʁviʁ a', 'dùng để (+ V nguyên thể)', 'À quoi sert cet objet ? – Il sert à traduire.', 'Vật này dùng làm gì? – Dùng để dịch.'],
        ['permettre de', 'pɛʁmɛtʁ də', 'cho phép (+ V nguyên thể)', 'Ce logiciel permet de gagner du temps.', 'Phần mềm này giúp tiết kiệm thời gian.'],
        ["l'application (f)", 'laplikasjɔ̃', 'ứng dụng điện thoại', "J'ai téléchargé une application de langues.", 'Mình đã tải một ứng dụng học ngoại ngữ.'],
        ['le logiciel', 'lə lɔʒisjɛl', 'phần mềm máy tính', 'Ce logiciel est très facile à utiliser.', 'Phần mềm này rất dễ dùng.'],
        ['télécharger', 'teleʃaʁʒe', 'tải xuống', 'Tu peux télécharger le document gratuitement.', 'Bạn có thể tải tài liệu miễn phí.'],
        ['la batterie', 'la batʁi', 'pin (điện thoại, máy tính)', 'Ma batterie est presque vide !', 'Pin của mình sắp cạn rồi!'],
        ['pratique', 'pʁatik', 'tiện lợi, thiết thực', 'C’est un outil vraiment pratique.', 'Đó là một công cụ thật sự tiện lợi.'],
        ["avoir l'intention de", 'avwaʁ lɛ̃tɑ̃sjɔ̃ də', 'có ý định làm gì', "J'ai l'intention de créer une start-up.", 'Mình dự định lập một công ty khởi nghiệp.'],
        ['sauvegarder', 'sovɡaʁde', 'sao lưu dữ liệu', 'Pense à sauvegarder ton travail.', 'Nhớ sao lưu bài làm của bạn.'],
        ['les données (f)', 'le dɔne', 'dữ liệu', 'Il faut protéger ses données personnelles.', 'Phải bảo vệ dữ liệu cá nhân.'],
        ['le mot de passe', 'lə mo də pas', 'mật khẩu', 'Choisissez un mot de passe sécurisé.', 'Hãy chọn một mật khẩu an toàn.'],
        ['efficace', 'efikas', 'hiệu quả', 'Cette méthode est très efficace.', 'Phương pháp này rất hiệu quả.'],
        ['indispensable', 'ɛ̃dispɑ̃sabl', 'không thể thiếu', 'Le smartphone est devenu indispensable.', 'Điện thoại thông minh đã trở thành vật bất ly thân.'],
      ],
    },
  ],
  docs: [
    {
      id: 'A',
      t: "Les métiers de demain",
      vi: 'Bài báo dự đoán các nghề nghiệp mới trong 20 năm tới',
      p: 70,
      l: [
        ['Article', "Dans vingt ans, notre façon de travailler changera profondément. De nouveaux métiers apparaîtront : pilotes de drones, ingénieurs en énergie propre ou conseillers en sécurité numérique.", 'Trong 20 năm nữa, cách làm việc của chúng ta sẽ thay đổi sâu sắc. Nhiều nghề mới sẽ xuất hiện: người điều khiển drone, kỹ sư năng lượng sạch hay chuyên gia an ninh số.'],
        ['Article', "Les machines feront les tâches répétitives, mais la créativité humaine restera indispensable !", 'Máy móc sẽ làm các công việc lặp đi lặp lại, nhưng sự sáng tạo của con người vẫn sẽ không thể thay thế!'],
      ],
      q: [
        { q: 'Qu’est-ce qui restera indispensable malgré les machines ?', o: ['la créativité humaine', 'les anciens téléphones', 'les embouteillages'], a: 0, w: 'Restera là Futur simple của rester.' },
      ],
    },
    {
      id: 'B',
      t: 'Un objet connecté malin',
      vi: 'Giới thiệu công dụng một thiết bị dịch thuật thông minh',
      p: 74,
      l: [
        ['Présentateur', "Voici un petit traducteur de poche ! Il sert à traduire instantanément vingt langues et il permet de voyager sans stress.", 'Đây là máy phiên dịch bỏ túi nhỏ gọn! Nó dùng để dịch tức thì hai mươi thứ tiếng và cho phép đi du lịch không lo âu.'],
        ['Présentateur', "Si vous partez à l'étranger, cet appareil vous aidera chaque jour et vous pourrez discuter facilement avec les habitants !", 'Nếu bạn ra nước ngoài, thiết bị này sẽ giúp bạn mỗi ngày và bạn sẽ có thể trò chuyện dễ dàng với người bản xứ!'],
      ],
      q: [
        { q: 'À quoi sert ce petit appareil ?', o: ['à traduire vingt langues en voyage', 'à réparer un vélo', 'à faire la cuisine'], a: 0, w: 'Servir à + động từ nguyên thể.' },
      ],
    },
    {
      id: 'C',
      t: 'Sécurité numérique',
      vi: 'Lời khuyên bảo vệ dữ liệu và mật khẩu hằng ngày',
      p: 78,
      l: [
        ['Conseil', "Si vous sauvegardez régulièrement vos données et si vous utilisez un mot de passe solide, vous éviterez beaucoup de problèmes informatiques !", 'Nếu bạn sao lưu dữ liệu thường xuyên và dùng mật khẩu mạnh, bạn sẽ tránh được rất nhiều rắc rối máy tính!'],
      ],
      q: [
        { q: 'Que conseille le texte pour éviter les problèmes informatiques ?', o: ['Sauvegarder ses données et choisir un bon mot de passe.', 'Ne jamais utiliser d’ordinateur.', 'Partager son mot de passe partout.'], a: 0, w: 'Sauvegarder: sao lưu.' },
      ],
    },
  ],
  gram: [
    {
      n: 'Le futur simple (Thì tương lai đơn)',
      vi: 'Cách chia tương lai đơn đều và bất quy tắc',
      tb: [
        ['Quy tắc chung', 'Động từ nguyên thể (bỏ -e cuối nếu có) + -ai, -as, -a, -ons, -ez, -ont'],
        ['parler / finir / prendre', 'je parlerai · tu finiras · il prendra · nous parlerons · vous prendrez · ils parleront'],
        ['Bất quy tắc quan trọng', 'être → ser- · avoir → aur- · aller → ir- · faire → fer- · pouvoir → pourr- · vouloir → voudr- · savoir → saur- · voir → verr- · venir → viendr-'],
      ],
      p: ['Khác với Futur proche (dự định gần), Futur simple dùng cho dự đoán tương lai xa, lời hứa và mệnh đề chính của câu điều kiện với si.'],
      ex: [['Demain, nous irons au salon de la technologie.', 'Ngày mai chúng mình sẽ đi hội chợ công nghệ.'], ['Tu pourras télécharger ce logiciel.', 'Bạn sẽ có thể tải phần mềm này.']],
      loi: ['Je allerai à Paris.', "J'irai à Paris.", 'Aller có gốc bất quy tắc là ir- ở Futur simple.'],
    },
    {
      n: 'La condition : Si + Présent → Futur simple',
      vi: 'Câu điều kiện giả thiết có khả năng xảy ra ở tương lai',
      tb: [
        ['Mệnh đề điều kiện', 'Mệnh đề kết quả'],
        ['Si + Présent (KHÔNG bao giờ dùng Futur sau si!)', 'Futur simple (hoặc Présent / Impératif)'],
        ["Si tu achètes cet objet,", 'tu gagneras beaucoup de temps.'],
        ["S'il pleut demain,", 'nous resterons à la maison.'],
      ],
      p: ['Quy tắc thép tiếng Pháp: SAU « SI » ĐIỀU KIỆN KHÔNG BAO GIỜ CHIA FUTUR!'],
      ex: [['Si vous sauvegardez vos fichiers, vous ne perdrez rien.', 'Nếu bạn sao lưu tệp, bạn sẽ không mất gì.']],
      loi: ["Si tu viendras demain, on ira au ciné.", 'Si tu viens demain, on ira au ciné.', 'Sau si điều kiện phải chia hiện tại (viens), không chia futur.'],
    },
  ],
  phon: [
    {
      t: 'Phân biệt âm [ʁ] ở Futur simple (je parlerai / nous parlerons)',
      p: 'Ở Futur simple, chữ e giữa nguyên thể -er thường lướt rất nhẹ (parl’rai), còn phụ âm r luôn vang rõ trước đuôi -ai/-ons/-ont.',
      l: [['je parlerai / il fera / nous pourrons', 'Đọc liền mượt, nhấn rõ đuôi tương lai']],
    },
  ],
  tro: {
    do: {
      l: [
        ['Il est secret et protège votre compte sur Internet.', 'Chuỗi ký tự bí mật bảo vệ tài khoản mạng.', 'mot de passe'],
        ['Quand elle est vide, votre téléphone s’éteint.', 'Khi nó cạn thì điện thoại tắt nguồn.', 'batterie'],
        ['C’est une machine intelligente qui peut aider les humains.', 'Cỗ máy thông minh hỗ trợ con người.', 'robot'],
      ],
    },
  },
  qz: [
    { c: 1, id: '1a', k: 'bo', q: 'Chia động từ ở thì Futur simple.', d: [['Dans dix ans, nous (avoir) ___ des voitures autonomes.', 'aurons'], ['Les robots (faire) ___ les tâches difficiles.', 'feront'], ['Tu (pouvoir) ___ travailler à distance.', 'pourras'], ['Elle (être) ___ ingénieure.', 'sera']], w: 'Học thuộc các gốc bất quy tắc: aur-, fer-, pourr-, ser-.' },
    { c: 1, id: '1b', k: 'chon', q: 'Futur simple đúng của « venir » ở ngôi il là:', o: ['il venira', 'il viendra', 'il vendra'], a: 1, w: 'Venir → il viendra (còn vendra là của vendre!).' },
    { c: 1, id: '1c', k: 'xep', q: 'Công nghệ sẽ biến đổi công việc của chúng ta.', o: ['notre travail.', 'transformera', 'La technologie'], s: 'La technologie transformera notre travail.', w: 'Transformer → transformera.' },
    { c: 1, id: '1d', k: 'loi', o: ['Nous', 'allerons', 'en', 'France', 'en', '2028.'], a: 1, sua: 'Nous irons en France en 2028.', w: 'Aller → nous irons.' },
    { c: 1, id: '1e', k: 'ghep', q: 'Nối động từ nguyên thể với gốc Futur simple.', cap: [['être', 'ser-'], ['avoir', 'aur-'], ['faire', 'fer-'], ['savoir', 'saur-'], ['voir', 'verr-']], w: 'Năm gốc bất quy tắc dùng nhiều nhất.' },

    { c: 2, id: '2a', k: 'bo', q: 'Hoàn thành câu điều kiện (Si + Présent → Futur simple).', d: [['Si tu (télécharger) ___ cette appli,', 'télécharges'], ['tu (gagner) ___ du temps.', 'gagneras'], ['Si vous (oublier) ___ le mot de passe,', 'oubliez'], ['vous ne (pouvoir) ___ pas entrer.', 'pourrez']], w: 'Sau si dùng hiện tại; vế sau dùng futur simple.' },
    { c: 2, id: '2b', k: 'chon', q: 'Câu nào mô tả công dụng ĐÚNG?', o: ['Cet objet sert de traduire.', 'Cet objet sert à traduire.', 'Cet objet permet à traduire.'], a: 1, w: 'Servir À + V · Permettre DE + V.' },
    { c: 2, id: '2c', k: 'xep', q: 'Ứng dụng này cho phép học tiếng Pháp mỗi ngày.', o: ["d'apprendre", 'permet', 'Cette application', 'le français.'], s: "Cette application permet d'apprendre le français.", w: 'Permettre de + động từ nguyên thể.' },
    { c: 2, id: '2d', k: 'loi', o: ['Si', 'tu', 'auras', 'le temps,', 'appelle-moi !'], a: 2, sua: 'Si tu as le temps, appelle-moi !', w: 'Không bao giờ dùng Futur ngay sau si điều kiện.' },
    { c: 2, id: '2e', k: 'noi', q: 'Giới thiệu 1 ứng dụng hoặc thiết bị công nghệ bạn hay dùng (công dụng là gì, vì sao tiện lợi).', mau: "J'utilise tous les jours une application de cartes sur mon téléphone. Elle sert à trouver mon chemin rapidement et elle permet de voir les horaires de bus en direct. C'est vraiment pratique et indispensable en voyage !", vi: 'Ngày nào mình cũng dùng ứng dụng bản đồ trên điện thoại. Nó dùng để tìm đường nhanh và cho phép xem giờ xe buýt trực tiếp. Thật sự tiện lợi và không thể thiếu khi du lịch!' },

    { c: 3, id: '3a', k: 'bo', q: 'Điền từ thích hợp (sauvegarder, données, intention, mot de passe).', d: [["J'ai l'___ d'acheter un nouvel ordinateur.", 'intention'], ['Pense à ___ tes fichiers.', 'sauvegarder'], ['Ne partage jamais ton ___.', 'mot de passe']], w: 'Cụm cố định: avoir l’intention de + V.' },
    { c: 3, id: '3b', k: 'chon', q: '« Sauvegarder ses données » nghĩa là:', o: ['xóa hết dữ liệu', 'sao lưu dữ liệu', 'mua điện thoại mới'], a: 1, w: 'Sauvegarder: lưu giữ, sao lưu.' },
    { c: 3, id: '3c', k: 'xep', q: 'Mình dự định học một phần mềm mới.', o: ["l'intention", "J'ai", "d'apprendre", 'un nouveau logiciel.'], s: "J'ai l'intention d'apprendre un nouveau logiciel.", w: 'Avoir l’intention de + nguyên thể.' },
    { c: 3, id: '3d', k: 'loi', o: ['Cet', 'outil', 'permet', 'à', 'travailler', 'vite.'], a: 3, sua: 'Cet outil permet de travailler vite.', w: 'Permettre luôn đi với giới từ de.' },
    { c: 3, id: '3e', k: 'viet', q: 'Viết đoạn 50 từ tưởng tượng cuộc sống hằng ngày vào năm 2050 dùng thì Futur simple.', mau: "En 2050, nous vivrons dans des maisons écologiques et connectées. Les voitures seront autonomes et silencieuses, donc il y aura moins de pollution en ville. Si la technologie progresse bien, nous travaillerons moins et nous aurons plus de temps pour nos loisirs et nos proches !", vi: 'Năm 2050 chúng ta sẽ sống trong những ngôi nhà xanh và thông minh. Ô tô sẽ tự lái và êm ái nên thành phố ít ô nhiễm hơn. Nếu công nghệ tiến bộ tốt, chúng ta sẽ làm ít giờ hơn và có thêm thời gian cho giải trí và người thân!' },

    { c: 3, ktra: 1, id: 't1', k: 'bo', q: 'Kiểm tra A2-U4: Futur simple & điều kiện.', d: [['Demain, je (voir) ___ mes collègues.', 'verrai'], ['Si tu (venir) ___ tôt, nous (manger) ___ ensemble.', 'viens'], ['Ce robot sert ___ aider les personnes âgées.', 'à'], ['Ce site permet ___ comparer les prix.', 'de'], ['Ils (savoir) ___ bientôt les résultats.', 'sauront']], w: 'Tổng hợp Unité 4 A2.', src: 'Kiểm tra tổng hợp A2 Unité 4' },
  ],
  ess: [
    'Futur simple: nguyên thể + -ai, -as, -a, -ons, -ez, -ont (bất quy tắc: ser-, aur-, ir-, fer-, pourr-, saur-, verr-, viendr-)',
    'Si + Présent → Futur simple (tuyệt đối KHÔNG chia Futur ngay sau si)',
    'Công dụng: servir à + V · permettre de + V · Ý định: avoir l’intention de + V',
  ],
};
