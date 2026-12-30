/* ÉDITO A1 · Unité 9 « Pas de chance ! » (sách trang 131–144, sách bài tập trang 83–92), học theo chặng.
   Khoá của EDITO_BAI là số tuần (n) trong EDITO_UNITS: Unité 9 = tuần 10.
   Định dạng: xem đầu file data-edito-u1.js. */
window.EDITO_BAI = window.EDITO_BAI || {};
window.EDITO_BAI[10] = {
  ma: 'u9',
  mt: 'Mục tiêu: kể một ngày gặp xui xẻo (Passé composé động từ phản thân), nói nguyên nhân (pourquoi / parce que), đưa lời khuyên (devoir / il faut), dùng đại từ gián tiếp lui / leur và khám bác sĩ – nhà thuốc.',
  bia: ['bia', 'Oh là là, quelle journée !'],
  chang: [
    {
      t: 'Sự cố hằng ngày & Passé composé động từ phản thân',
      noi: "Je me suis réveillé en retard, je me suis perdu dans le métro et j'ai raté mon train !",
      tu: [
        'la chance', 'la malchance', 'le problème', 'le retard', 'la grève', "l'embouteillage (m)",
        'la panne', 'tomber en panne', 'rater', 'perdre', 'se perdre', 'se tromper', "s'amuser",
        'se dépêcher', 'se sentir', 'la colère', 'la déception', 'la tristesse', 'la panique', 'énervé, énervée', 'surpris, surprise', 'dommage',
      ],
      doc: ['A'],
      gram: [0],
      gt: 0,
    },
    {
      t: 'An toàn giao thông & Nghĩa vụ – Cấm đoán (falloir, devoir)',
      noi: 'Quand la voiture tombe en panne, il faut mettre un gilet jaune et on ne doit pas marcher sur la route.',
      tu: [
        'le conducteur, la conductrice', 'la route', 'le gilet jaune', 'le triangle', 'la ceinture',
        'le casque', 'le dépanneur', 'la sécurité', 'devoir', 'falloir', 'attendre', 'vérifier', 'prudent, prudente',
      ],
      doc: ['B'],
      gram: [1],
      gt: 1,
    },
    {
      t: 'Mê tín – May rủi & Phụ âm [ʃ] / [ʒ]',
      noi: 'En France, un trèfle à quatre feuilles porte bonheur, mais passer sous une échelle porte malheur !',
      tu: [
        'superstitieux, superstitieuse', 'porter bonheur', 'porter malheur', 'le trèfle à quatre feuilles',
        'le chat noir', "l'échelle (f)", 'le fer à cheval', 'le vendredi 13', 'croiser les doigts', 'le grigri',
      ],
      doc: ['C', 'D'],
      gram: [],
      phon: 0,
      vh: true,
    },
    {
      t: 'Cơ thể người, Đau ở đâu & Đưa lời khuyên',
      noi: "J'ai mal à la gorge et j'ai de la fièvre. – Il faut te reposer et tu peux prendre du sirop !",
      tu: [
        'le corps', 'la tête', 'la gorge', 'le dos', 'le ventre', 'le bras', 'la main', 'la jambe',
        'le pied', 'la dent', "l'oreille (f)", 'le nez', 'avoir mal à', 'la douleur', 'la fièvre',
        'le rhume', 'tousser', 'la fatigue', 'malade', 'se reposer', 'le conseil',
      ],
      doc: ['E'],
      gram: [2],
      gt: 2,
    },
    {
      t: 'Khám bác sĩ – Nhà thuốc & Đại từ COI (lui, leur)',
      noi: 'Je téléphone au médecin : je lui explique mes symptômes et il me donne une ordonnance.',
      tu: [
        'la santé', 'le médecin', 'le dentiste', 'le pharmacien, la pharmacienne', 'la pharmacie',
        'les urgences (f)', 'le médicament', 'le comprimé', 'le sirop', 'la pommade', 'le pansement',
        'le thermomètre', "l'ordonnance (f)", 'le poids', 'la taille', 'efficace', 'guérir',
      ],
      doc: ['F'],
      gram: [3],
      gt: 3,
    },
    {
      t: 'Ôn cả bài, Nối âm phụ âm & Phản xạ cấp cứu',
      noi: 'Ne sors pas trop tard ce soir, tu dois te reposer pour guérir vite !',
      doc: ['M'],
      phon: 1,
      ess: true,
    },
  ],

  gt: [
    {
      t: 'Chia buồn, an ủi & Giải thích nguyên nhân (tr. 132–133)',
      l: [
        ['Quel dommage ! Pas de chance ! Ma pauvre / Mon pauvre !', 'Tiếc quá! Xui quá! Khổ thân bạn!'],
        ["C'est pas possible ! Quelle galère !", 'Không thể tin nổi! Thật là rắc rối!'],
        ["Pourquoi tu es en retard ? – Parce que je me suis réveillé tard et il y avait une grève !", 'Sao cậu trễ thế? – Vì mình dậy muộn lại gặp đình công!'],
      ],
    },
    {
      t: 'Nói quy định an toàn & Lời khuyên (tr. 135, 139)',
      l: [
        ['Il faut attacher sa ceinture. / Il ne faut pas téléphoner au volant.', 'Phải thắt dây an toàn. / Không được gọi điện khi lái xe.'],
        ['Tu dois aller chez le médecin. / Vous devez vous reposer.', 'Bạn phải đi khám bác sĩ. / Anh chị cần nghỉ ngơi.'],
        ['Prends un comprimé ! / Tu peux boire une tisane chaude.', 'Uống một viên thuốc đi! / Bạn có thể uống trà thảo mộc ấm.'],
      ],
    },
    {
      t: 'Hỏi và nói về sức khỏe, chỗ đau (tr. 138–140)',
      l: [
        ['Comment vous sentez-vous ? / Qu’est-ce qui ne va pas ?', 'Anh chị cảm thấy thế nào? / Có chuyện gì không ổn ạ?'],
        ["Je ne me sens pas bien : j'ai mal à la tête / au dos / à l'estomac / aux dents.", 'Tôi thấy không khỏe: tôi đau đầu / đau lưng / đau dạ dày / đau răng.'],
        ['Vous faites quelle taille ? Vous pesez combien ?', 'Anh chị cao bao nhiêu? Cân nặng bao nhiêu?'],
        ['Je mesure 1 m 70 et je pèse 62 kilos.', 'Tôi cao 1m70 và nặng 62 cân.'],
      ],
    },
    {
      t: 'Ở hiệu thuốc & Gọi cấp cứu ở Pháp (tr. 140–141)',
      l: [
        ['Bonjour, je voudrais un médicament contre le mal de gorge.', 'Chào chị, tôi muốn mua thuốc trị đau họng.'],
        ['Prenez un comprimé matin et soir pendant trois jours.', 'Uống một viên sáng và tối trong ba ngày.'],
        ['Các số khẩn cấp ở Pháp: 15 (SAMU – cấp cứu y tế), 17 (Police), 18 (Pompiers – cứu hỏa), 112 (số khẩn cấp toàn châu Âu).', 'Nên thuộc lòng khi sống hoặc du lịch tại Pháp.'],
      ],
    },
  ],

  vh: {
    t: 'Văn hóa: Mê tín & May rủi ở Pháp (tr. 137)',
    l: [
      ['Điều mang lại may mắn (porter bonheur)', 'Cỏ bốn lá (un trèfle à quatre feuilles), móng ngựa (un fer à cheval), bọ rùa (une coccinelle), thấy sao băng (une étoile filante), số 7 và bắt chéo ngón tay (croiser les doigts).', 'Nhiều người Pháp vẫn giữ thói quen chạm vào gỗ (toucher du bois) để cầu may.'],
      ['Điều bị coi là xui xẻo (porter malheur)', 'Đi dưới gầm thang (passer sous une échelle), làm vỡ gương (7 năm xui xẻo), mở ô trong nhà, gặp mèo đen (chat noir) hoặc đặt bánh mì úp ngược trên bàn.', 'Thứ Sáu ngày 13 (vendredi 13) vừa bị coi là ngày xui vừa là ngày người Pháp hay mua vé số nhất!'],
      ['Oh, le cliché ! « Người Pháp không mê tín ? »', 'Khoảng 1/3 người Pháp thừa nhận mình hơi mê tín ở một vài thói quen nhỏ hằng ngày như tránh đi dưới thang hay chạm vào gỗ.', 'Nhiều vùng Pháp ngữ châu Phi còn dùng từ le grigri chỉ bùa hộ mệnh.'],
    ],
  },

  vocab: [
    {
      g: 'Sự cố hằng ngày & Cảm xúc tiêu cực',
      l: [
        ['la chance', 'la ʃɑ̃s', 'sự may mắn', 'Bonne chance pour ton examen !', 'Chúc may mắn cho kỳ thi nhé!'],
        ['la malchance', 'la malʃɑ̃s', 'sự xui xẻo', 'Quelle malchance aujourd’hui !', 'Hôm nay xui xẻo quá!'],
        ['le problème', 'lə pʁɔblɛm', 'vấn đề, trục trặc', 'J’ai un petit problème avec mon vélo.', 'Xe đạp mình gặp chút trục trặc.'],
        ['le retard', 'lə ʁətaʁ', 'sự chậm trễ', 'Le train a vingt minutes de retard.', 'Tàu bị trễ 20 phút.'],
        ['la grève', 'la ɡʁɛv', 'cuộc đình công', 'Il y a une grève des transports ce matin.', 'Sáng nay giao thông đình công.'],
        ["l'embouteillage (m)", 'lɑ̃butɛjaʒ', 'tắc đường, kẹt xe', 'Nous sommes bloqués dans un embouteillage.', 'Chúng mình bị kẹt trong đám tắc đường.'],
        ['la panne', 'la pan', 'sự hỏng máy, chết máy', 'Ma voiture est en panne !', 'Xe ô tô của mình bị chết máy rồi!'],
        ['tomber en panne', 'tɔ̃be ɑ̃ pan', 'bị hỏng giữa đường', 'Le bus est tombé en panne sur la route.', 'Xe buýt bị hỏng giữa đường.'],
        ['rater', 'ʁate', 'bỏ lỡ, trượt (thi/tàu)', 'J’ai raté mon train de cinq minutes !', 'Mình lỡ chuyến tàu mất năm phút!'],
        ['perdre', 'pɛʁdʁ', 'làm mất, đánh mất', 'Elle a perdu son téléphone.', 'Cô ấy làm mất điện thoại.', 'Quá khứ phân từ: perdu.'],
        ['se perdre', 'sə pɛʁdʁ', 'bị lạc đường', 'Nous nous sommes perdus dans la forêt.', 'Chúng mình bị lạc trong rừng.'],
        ['se tromper', 'sə tʁɔ̃pe', 'nhầm lẫn', 'Je me suis trompé de bus !', 'Mình lên nhầm xe buýt rồi!'],
        ["s'amuser", 'samyze', 'vui chơi', 'Antonella s’est bien amusée à la fête.', 'Antonella đã chơi rất vui ở bữa tiệc.'],
        ['se dépêcher', 'sə depeʃe', 'vội vã, nhanh lên', 'Il s’est dépêché pour arriver à l’heure.', 'Anh ấy đã vội vã để đến đúng giờ.'],
        ['se sentir', 'sə sɑ̃tiʁ', 'cảm thấy (sức khỏe)', 'Je ne me sens pas très bien.', 'Mình thấy không được khỏe lắm.'],
        ['la colère', 'la kɔlɛʁ', 'cơn giận dữ', 'Il est en colère parce qu’il a raté son vol.', 'Anh ấy tức giận vì lỡ chuyến bay.'],
        ['la déception', 'la desɛpsjɔ̃', 'sự thất vọng', 'Quelle déception, le concert est annulé !', 'Thất vọng quá, buổi hòa nhạc bị hủy!'],
        ['la tristesse', 'la tʁistɛs', 'nỗi buồn', 'Elle ressent une grande tristesse.', 'Cô ấy cảm thấy rất buồn.'],
        ['la panique', 'la panik', 'sự hoảng loạn', 'Pas de panique, on va trouver une solution !', 'Đừng hoảng, mình sẽ tìm cách giải quyết!'],
        ['énervé, énervée', 'enɛʁve', 'bực bội, cáu gắt', 'Il est énervé à cause des embouteillages.', 'Anh ấy bực bội vì tắc đường.'],
        ['surpris, surprise', 'syʁpʁi, syʁpʁiz', 'ngạc nhiên', 'Je suis surpris de te voir ici !', 'Mình ngạc nhiên khi thấy cậu ở đây!'],
        ['dommage', 'dɔmaʒ', 'đáng tiếc', 'Tu ne viens pas ? Quel dommage !', 'Cậu không đến à? Tiếc quá!'],
      ],
    },
    {
      g: 'An toàn giao thông & Quy định',
      l: [
        ['le conducteur, la conductrice', 'lə kɔ̃dyktœʁ', 'người lái xe', 'Les conducteurs doivent ralentir.', 'Người lái xe phải giảm tốc độ.'],
        ['la route', 'la ʁut', 'con đường', 'Il y a beaucoup de voitures sur la route.', 'Trên đường có rất nhiều ô tô.'],
        ['le gilet jaune', 'lə ʒilɛ ʒon', 'áo phản quang màu vàng', 'Il faut porter un gilet jaune en cas de panne.', 'Phải mặc áo phản quang vàng khi xe hỏng.'],
        ['le triangle', 'lə tʁijɑ̃ɡl', 'biển tam giác cảnh báo', 'Placez le triangle derrière la voiture.', 'Đặt tam giác cảnh báo phía sau xe.'],
        ['la ceinture', 'la sɛ̃tyʁ', 'dây an toàn', 'Attachez votre ceinture de sécurité.', 'Hãy thắt dây an toàn.'],
        ['le casque', 'lə kask', 'mũ bảo hiểm', 'À moto, le casque est obligatoire.', 'Đi xe máy bắt buộc đội mũ bảo hiểm.'],
        ['le dépanneur', 'lə depanœʁ', 'thợ cứu hộ / sửa chữa lưu động', 'Il faut appeler un dépanneur.', 'Phải gọi xe cứu hộ thôi.'],
        ['la sécurité', 'la sekyʁite', 'sự an toàn', 'Respectez les règles de sécurité.', 'Hãy tuân thủ quy tắc an toàn.'],
        ['devoir', 'dəvwaʁ', 'phải (bổn phận, bắt buộc)', 'Je dois finir ce travail ce soir.', 'Tối nay mình phải làm xong việc này.', 'Je dois, il doit, nous devons, ils doivent.'],
        ['falloir', 'falwaʁ', 'cần phải (chỉ dùng với il)', 'Il faut faire du sport régulièrement.', 'Cần phải tập thể thao đều đặn.', 'Chỉ chia ngôi il: il faut.'],
        ['attendre', 'atɑ̃dʁ', 'chờ đợi', 'J’ai attendu le bus pendant une heure !', 'Mình đã chờ xe buýt suốt một tiếng!'],
        ['vérifier', 'veʁifje', 'kiểm tra', 'Vérifie l’heure de ton train.', 'Kiểm tra lại giờ tàu của cậu đi.'],
        ['prudent, prudente', 'pʁydɑ̃, pʁydɑ̃t', 'cẩn thận, thận trọng', 'Sois prudent sur la route !', 'Đi đường cẩn thận nhé!'],
      ],
    },
    {
      g: 'Mê tín & May rủi',
      l: [
        ['superstitieux, superstitieuse', 'sypɛʁstisjø, sypɛʁstisjøz', 'mê tín', 'Tu es superstitieux ?', 'Cậu có mê tín không?'],
        ['porter bonheur', 'pɔʁte bɔnœʁ', 'mang lại may mắn', 'Le muguet porte bonheur.', 'Hoa linh lan mang lại may mắn.'],
        ['porter malheur', 'pɔʁte malœʁ', 'mang lại xui xẻo', 'Casser un miroir porte malheur.', 'Làm vỡ gương mang lại xui xẻo.'],
        ['le trèfle à quatre feuilles', 'lə tʁɛfl a katʁ fœj', 'cỏ bốn lá', 'J’ai trouvé un trèfle à quatre feuilles !', 'Mình tìm thấy một nhánh cỏ bốn lá!'],
        ['le chat noir', 'lə ʃa nwaʁ', 'mèo đen', 'Certains ont peur des chats noirs.', 'Một số người sợ mèo đen.'],
        ["l'échelle (f)", 'leʃɛl', 'cái thang', 'Ne passe pas sous cette échelle !', 'Đừng đi dưới gầm cái thang kia!'],
        ['le fer à cheval', 'lə fɛʁ a ʃəval', 'móng ngựa', 'Un fer à cheval au-dessus de la porte.', 'Một chiếc móng ngựa treo trên cửa.'],
        ['le vendredi 13', 'lə vɑ̃dʁədi tʁɛz', 'thứ Sáu ngày 13', 'Le vendredi 13, beaucoup de gens jouent au loto.', 'Thứ Sáu ngày 13 nhiều người hay chơi xổ số.'],
        ['croiser les doigts', 'kʁwaze le dwa', 'bắt chéo ngón tay cầu may', 'Je croise les doigts pour toi !', 'Mình cầu may cho cậu nhé!'],
        ['le grigri', 'lə ɡʁiɡʁi', 'bùa hộ mệnh', 'Il garde toujours son petit grigri dans son sac.', 'Anh ấy luôn giữ lá bùa nhỏ trong túi.'],
      ],
    },
    {
      g: 'Cơ thể người & Triệu chứng',
      l: [
        ['le corps', 'lə kɔʁ', 'cơ thể', 'Le sport est bon pour le corps.', 'Thể thao tốt cho cơ thể.'],
        ['la tête', 'la tɛt', 'cái đầu', 'J’ai très mal à la tête.', 'Mình đau đầu quá.'],
        ['la gorge', 'la ɡɔʁʒ', 'cổ họng', 'J’ai mal à la gorge, je ne peux pas parler.', 'Mình đau họng, không nói được.'],
        ['le dos', 'lə do', 'cái lưng', 'J’ai porté un sac lourd, j’ai mal au dos.', 'Mình vác túi nặng nên bị đau lưng.'],
        ['le ventre', 'lə vɑ̃tʁ', 'cái bụng', 'Il a trop mangé, il a mal au ventre.', 'Cậu ấy ăn nhiều quá nên đau bụng.'],
        ['le bras', 'lə bʁa', 'cánh tay', 'Elle s’est fait mal au bras.', 'Cô ấy bị đau tay.'],
        ['la main', 'la mɛ̃', 'bàn tay', 'Lavez-vous les mains avant le repas.', 'Rửa tay trước bữa ăn.'],
        ['la jambe', 'la ʒɑ̃b', 'cẳng chân', 'Après le marathon, j’ai mal aux jambes.', 'Chạy marathon xong mình đau chân quá.'],
        ['le pied', 'lə pje', 'bàn chân', 'Je suis tombé, j’ai mal au pied.', 'Mình bị ngã nên đau bàn chân.'],
        ['la dent', 'la dɑ̃', 'cái răng', 'Je vais chez le dentiste, j’ai mal aux dents.', 'Mình đi nha sĩ vì bị đau răng.'],
        ["l'oreille (f)", 'lɔʁɛj', 'cái tai', 'L’enfant a mal à l’oreille.', 'Em bé bị đau tai.'],
        ['le nez', 'lə ne', 'cái mũi', 'Avec ce rhume, j’ai le nez bouché.', 'Bị cảm nên mũi mình bị nghẹt.'],
        ['avoir mal à', 'avwaʁ mal a', 'bị đau ở (bộ phận)', 'J’ai mal au dos / à la tête / aux yeux.', 'Mình đau lưng / đau đầu / đau mắt.', 'à + le = au · à + les = aux.'],
        ['la douleur', 'la dulœʁ', 'cơn đau', 'La douleur passe après un comprimé.', 'Cơn đau dịu đi sau khi uống một viên thuốc.'],
        ['la fièvre', 'la fjɛvʁ', 'cơn sốt', 'Tu as de la fièvre, reste au lit !', 'Bạn bị sốt rồi, nằm nghỉ đi!'],
        ['le rhume', 'lə ʁym', 'bệnh cảm lạnh, sổ mũi', 'En hiver, j’attrape souvent un rhume.', 'Mùa đông mình hay bị cảm lạnh.'],
        ['tousser', 'tuse', 'ho', 'Je tousse beaucoup depuis deux jours.', 'Mình ho nhiều suốt hai ngày nay.'],
        ['la fatigue', 'la fatiɡ', 'sự mệt mỏi', 'C’est la fatigue, repose-toi bien !', 'Do mệt đấy, nghỉ ngơi cho kỹ nhé!'],
        ['malade', 'malad', 'bị ốm, bị bệnh', 'Il est malade, il ne vient pas au bureau.', 'Anh ấy bị ốm nên không đến văn phòng.'],
        ['se reposer', 'sə ʁəpoze', 'nghỉ ngơi', 'Repose-toi ce week-end !', 'Cuối tuần này nghỉ ngơi đi nhé!'],
        ['le conseil', 'lə kɔ̃sɛj', 'lời khuyên', 'Merci pour tes bons conseils.', 'Cảm ơn những lời khuyên hay của bạn.'],
      ],
    },
    {
      g: 'Bác sĩ & Hiệu thuốc',
      l: [
        ['la santé', 'la sɑ̃te', 'sức khỏe', 'Il faut prendre soin de sa santé.', 'Phải chăm sóc sức khỏe của mình.'],
        ['le médecin', 'lə medsɛ̃', 'bác sĩ', 'J’ai rendez-vous chez le médecin à 15 h.', 'Mình có hẹn khám bác sĩ lúc 15 giờ.'],
        ['le dentiste', 'lə dɑ̃tist', 'nha sĩ', 'Le dentiste soigne les dents.', 'Nha sĩ chữa răng.'],
        ['le pharmacien, la pharmacienne', 'lə faʁmasjɛ̃', 'dược sĩ', 'Je demande conseil au pharmacien.', 'Mình hỏi lời khuyên của dược sĩ.'],
        ['la pharmacie', 'la faʁmasi', 'hiệu thuốc', 'Va à la pharmacie acheter du sirop.', 'Ra hiệu thuốc mua si-rô đi.'],
        ['les urgences (f)', 'lezyʁʒɑ̃s', 'khoa cấp cứu', 'En cas d’accident grave, appelez les urgences.', 'Khi có tai nạn nặng, hãy gọi cấp cứu.'],
        ['le médicament', 'lə medikamɑ̃', 'thuốc uống / thuốc chữa bệnh', 'Je donne des médicaments à mon grand-père.', 'Mình đưa thuốc cho ông.'],
        ['le comprimé', 'lə kɔ̃pʁime', 'viên thuốc nén', 'Prends un comprimé contre le mal de tête.', 'Uống một viên thuốc giảm đau đầu đi.'],
        ['le sirop', 'lə siʁo', 'thuốc si-rô (ho)', 'Ce sirop est très efficace contre la toux.', 'Loại si-rô này trị ho rất hiệu quả.'],
        ['la pommade', 'la pɔmad', 'thuốc mỡ bôi ngoài da', 'Il met de la pommade sur son muscle.', 'Anh ấy bôi thuốc mỡ lên cơ bắp.'],
        ['le pansement', 'lə pɑ̃smɑ̃', 'băng cá nhân, băng vết thương', 'Mets un pansement sur ton doigt.', 'Dán băng cá nhân lên ngón tay đi.'],
        ['le thermomètre', 'lə tɛʁmɔmɛtʁ', 'nhiệt kế', 'Regarde ta température sur le thermomètre.', 'Xem nhiệt độ trên nhiệt kế đi.'],
        ["l'ordonnance (f)", 'lɔʁdɔnɑ̃s', 'đơn thuốc (bác sĩ kê)', 'Il faut une ordonnance pour ce médicament.', 'Thuốc này cần đơn của bác sĩ.'],
        ['le poids', 'lə pwa', 'cân nặng', 'Quel est votre poids ?', 'Cân nặng của anh chị là bao nhiêu?'],
        ['la taille', 'la taj', 'chiều cao', 'Quelle est votre taille ?', 'Chiều cao của anh chị là bao nhiêu?'],
        ['efficace', 'efikas', 'hiệu quả', 'Ce traitement est très efficace.', 'Phác đồ này rất hiệu quả.'],
        ['guérir', 'ɡeʁiʁ', 'khỏi bệnh', 'Repose-toi bien pour guérir vite !', 'Nghỉ ngơi tốt để mau khỏi bệnh nhé!'],
      ],
    },
  ],

  docs: [
    {
      id: 'A',
      anh: 'A',
      t: 'Quelle journée !',
      vi: 'Cuộc trò chuyện kể lại một buổi sáng toàn sự cố liên tiếp',
      p: 132,
      l: [
        ['Lucas', "Salut Emma ! Oh là là, quelle mauvaise journée ! Ce matin, je ne me suis pas réveillé à l'heure !", 'Chào Emma! Ôi trời ơi, hôm nay xui quá! Sáng nay mình không dậy đúng giờ!'],
        ['Emma', 'Oh non, ma pauvre ! Pourquoi ?', 'Ôi không, khổ thân cậu! Sao thế?'],
        ['Lucas', "Parce que mon téléphone n'avait plus de batterie ! Je me suis habillé très vite, je me suis dépêché, mais il y avait une grève de bus !", 'Tại điện thoại hết sạch pin! Mình mặc đồ cực nhanh, chạy vội ra nhưng xe buýt lại đình công!'],
        ['Emma', 'Pas de chance ! Et comment tu es arrivé au travail ?', 'Xui thật! Thế cậu đi làm bằng cách nào?'],
        ['Lucas', "J'ai pris un vélo, mais je me suis trompé de rue et je me suis perdu dans le quartier ! Je suis arrivé avec une heure de retard, j'étais vraiment énervé !", 'Mình đi xe đạp, nhưng rẽ nhầm phố rồi bị lạc trong khu! Mình đến trễ cả tiếng, bực bội không chịu nổi!'],
      ],
      q: [
        { q: 'Pourquoi Lucas est-il arrivé en retard ?', o: ['Il a oublié son sac.', 'Son téléphone était déchargé, il y avait une grève et il s’est perdu.', 'Il est allé chez le médecin.'], a: 1, w: 'Chuỗi sự cố liên tiếp: ngủ quên → đình công → lạc đường.' },
        { k: 'bo', q: 'Relevez les verbes pronominaux au passé composé dans le dialogue.', d: [["Je ne me suis pas ___ à l'heure.", 'réveillé'], ['Je me suis ___ très vite.', 'habillé'], ['Je me suis ___ de rue.', 'trompé'], ['Je me suis ___ dans le quartier.', 'perdu']], w: 'Tất cả động từ phản thân đều chia với trợ động từ être.' },
      ],
    },
    {
      id: 'B',
      anh: 'B',
      t: 'Sécurité sur la route',
      vi: 'Quy định an toàn bắt buộc khi xe gặp sự cố trên đường tại Pháp',
      p: 134,
      l: [
        ['Règle 1', "Quand votre voiture tombe en panne sur la route, vous devez allumer vos feux de détresse et mettre un gilet jaune avant de sortir du véhicule.", 'Khi xe bạn bị hỏng trên đường, bạn phải bật đèn cảnh báo và mặc áo phản quang vàng trước khi bước ra khỏi xe.'],
        ['Règle 2', "Il faut placer le triangle de sécurité à 30 mètres derrière la voiture. Les passagers ne doivent pas rester sur la route : ils doivent attendre derrière la barrière et appeler un dépanneur.", 'Phải đặt tam giác cảnh báo cách sau xe 30 mét. Hành khách không được đứng trên lòng đường: họ phải đứng chờ sau rào chắn và gọi cứu hộ.'],
      ],
      q: [
        { k: 'nhom', q: 'Việc gì BẮT BUỘC làm, việc gì CẤM làm khi xe hỏng?', nhom: ['Il faut / On doit', 'Il ne faut pas / On ne doit pas'], o: [['mettre un gilet jaune', 0], ['placer le triangle derrière la voiture', 0], ['appeler un dépanneur', 0], ['marcher sur la route', 1], ['rester dans la voiture sur la voie', 1]], w: 'Gilet jaune và triangle là hai vật bắt buộc có trong cốp xe ở Pháp.' },
      ],
    },
    {
      id: 'C',
      anh: 'C',
      t: "Je n'ai pas de chance !",
      vi: 'Video hài ngắn về một ngày toàn những chuyện xui xẻo nhỏ nhặt (Video 9)',
      p: 136,
      l: [
        ['Narration', "Aujourd'hui, rien ne va ! Le matin, il a renversé son café sur sa chemise blanche. Ensuite, il a raté son métro juste devant ses yeux !", 'Hôm nay chẳng việc gì suôn sẻ! Sáng làm đổ cà phê lên áo sơ mi trắng. Sau đó lại lỡ tàu điện ngầm ngay trước mắt!'],
        ['Narration', "Enfin, il est sorti sans parapluie et il a commencé à pleuvoir. Mais il a gardé le sourire : demain est un autre jour !", 'Cuối cùng ra ngoài không mang ô thì trời đổ mưa. Nhưng anh vẫn mỉm cười: ngày mai là một ngày mới!'],
      ],
      q: [
        { q: 'Quelle est la réaction du personnage à la fin ?', o: ['Il se met en colère.', 'Il garde le sourire et reste positif.', 'Il déménage.'], a: 1, w: 'Garder le sourire: giữ nụ cười.' },
      ],
    },
    {
      id: 'D',
      anh: 'D',
      t: 'Chance et malchance',
      vi: 'Quan niệm may rủi thú vị ở Pháp và cộng đồng Pháp ngữ',
      p: 137,
      l: [
        ['Article', "En France, trouver un trèfle à quatre feuilles ou voir une coccinelle porte bonheur. Au contraire, passer sous une échelle ou casser un miroir porte malheur !", 'Ở Pháp, tìm thấy cỏ bốn lá hay thấy bọ rùa mang lại may mắn. Ngược lại, đi dưới gầm thang hay làm vỡ gương mang lại xui xẻo!'],
        ['Article', "Et le vendredi 13 ? Pour certains c'est un jour de malchance, mais pour d'autres c'est le meilleur jour pour tenter sa chance !", 'Còn thứ Sáu ngày 13? Với một số người là ngày xui, nhưng với người khác lại là ngày tuyệt nhất để thử vận may!'],
      ],
      q: [
        { k: 'nhom', q: 'Phân loại biểu tượng may mắn và xui xẻo ở Pháp.', nhom: ['Porte bonheur', 'Porte malheur'], o: [['un trèfle à quatre feuilles', 0], ['un fer à cheval', 0], ['une coccinelle', 0], ['passer sous une échelle', 1], ['casser un miroir', 1]], w: 'Mỗi nền văn hóa lại có các biểu tượng may rủi riêng.' },
      ],
    },
    {
      id: 'E',
      anh: 'E',
      t: 'Chez le médecin',
      vi: 'Bệnh nhân đi khám vì đau họng và sốt, bác sĩ hỏi thăm và kê đơn',
      p: 138,
      l: [
        ['Le médecin', "Bonjour ! Asseyez-vous. Qu'est-ce qui ne va pas aujourd'hui ?", 'Chào anh! Mời ngồi. Hôm nay anh thấy trong người thế nào?'],
        ['Le patient', "Bonjour docteur. Je ne me sens pas bien : j'ai très mal à la gorge, je tousse beaucoup et j'ai 38,5 de fièvre depuis hier.", 'Chào bác sĩ. Tôi thấy không khỏe: tôi đau họng lắm, ho nhiều và sốt 38,5 độ từ hôm qua.'],
        ['Le médecin', "Je vois. Vous avez mal à la tête aussi ? – Oui, un peu. – C'est un gros rhume. Je vais vous faire une ordonnance.", 'Tôi hiểu rồi. Anh có đau đầu không? – Có, hơi đau ạ. – Anh bị cảm nặng. Tôi sẽ kê đơn thuốc cho anh.'],
        ['Le médecin', "Allez à la pharmacie : prenez un comprimé le matin et du sirop le soir pendant cinq jours. Il faut boire beaucoup d'eau et vous reposer !", 'Anh ra hiệu thuốc nhé: uống một viên buổi sáng và si-rô buổi tối trong năm ngày. Phải uống nhiều nước và nghỉ ngơi!'],
      ],
      q: [
        { k: 'bo', q: 'Notez les symptômes et les conseils du médecin.', d: [['Il a mal à la ___ et à la tête.', 'gorge'], ['Il a 38,5 de ___.', 'fièvre'], ['Le médecin lui fait une ___.', 'ordonnance'], ['Il doit prendre un comprimé et du ___.', 'sirop']], w: 'Avoir mal à la gorge (cái) / au dos (đực) / aux dents (số nhiều).' },
      ],
    },
    {
      id: 'F',
      anh: 'F',
      t: 'À la pharmacie',
      vi: 'Khách hỏi dược sĩ mua thuốc giảm đau và thuốc bôi cho người thân',
      p: 140,
      l: [
        ['La cliente', "Bonjour madame. Mon mari a mal au dos après avoir porté des cartons, et mes enfants ont un petit rhume. Qu'est-ce que vous me conseillez ?", 'Chào chị. Chồng tôi bị đau lưng sau khi bê thùng hàng, còn các con tôi bị cảm nhẹ. Chị khuyên tôi nên mua gì ạ?'],
        ['La pharmacienne', "Pour votre mari, vous pouvez lui donner cette pommade très efficace : il l'applique matin et soir. Et pour vos enfants, donnez-leur ce sirop doux et dites-leur de bien se reposer !", 'Cho chồng chị, chị có thể đưa anh ấy tuýp thuốc mỡ rất hiệu quả này: bôi sáng và tối. Còn cho các bé, chị cho chúng uống si-rô dịu này và bảo chúng nghỉ ngơi kỹ nhé!'],
      ],
      q: [
        { k: 'ghep', q: 'Dans le dialogue, que remplacent lui et leur ?', cap: [['vous pouvez lui donner cette pommade', 'à votre mari (số ít)'], ['donnez-leur ce sirop', 'à vos enfants (số nhiều)']], w: 'Lui = cho 1 người (nam hoặc nữ); leur = cho nhiều người.' },
      ],
    },
    {
      id: 'M',
      ten: 'Bài nghe sách bài tập',
      t: 'Petits problèmes du quotidien',
      vi: 'Ôn nghe phản xạ các tình huống trục trặc và lời khuyên (Piste 57–59)',
      p: 'sách bài tập tr. 85–88',
      l: [
        ['Situation 1', "Ton vélo neuf est cassé ! C'est pas possible ! – Ne t'inquiète pas, je vais téléphoner au réparateur.", 'Xe đạp mới của cậu bị hỏng rồi! Không thể tin nổi! – Đừng lo, mình sẽ gọi thợ sửa.'],
        ['Situation 2', "Tu as oublié notre rendez-vous ? J'ai attendu une heure ! – Excuse-moi, j'achète un agenda demain !", 'Cậu quên cuộc hẹn của mình à? Mình chờ cả tiếng rồi! – Xin lỗi, mai mình mua ngay sổ lịch!'],
        ['Situation 3', "Je ne me sens pas bien, j'ai très mal à la tête. – Va à la pharmacie, achète un médicament et repose-toi !", 'Mình thấy không khỏe, đau đầu quá. – Ra hiệu thuốc mua thuốc rồi nghỉ ngơi đi!'],
      ],
      q: [
        { k: 'ghep', q: 'Associez chaque problème au bon conseil.', cap: [['Tu es toujours en retard.', "Il faut partir à l'heure !"], ["J'ai oublié le rendez-vous.", 'Achète un agenda !'], ["J'ai mal à la tête.", 'Prends une aspirine !'], ['Mon vélo est cassé.', 'Vous pouvez prendre notre vélo.']], w: 'Ba cách đưa lời khuyên: Mệnh lệnh, Il faut, Pouvoir/Devoir.' },
      ],
    },
  ],

  gram: [
    {
      n: 'Le passé composé (3) : les verbes pronominaux',
      vi: 'Quá khứ kép của động từ phản thân (se réveiller, se perdre, s’amuser…) (tr. 133)',
      tb: [
        ['Ngôi', "s'amuser (khẳng định)", "ne pas s'amuser (phủ định)"],
        ['je', "je me suis amusé(e)", "je ne me suis pas amusé(e)"],
        ['tu', "tu t'es amusé(e)", "tu ne t'es pas amusé(e)"],
        ['il / elle / on', "il s'est amusé / elle s'est amusée", "elle ne s'est pas amusée"],
        ['nous', 'nous nous sommes amusé(e)s', 'nous ne nous sommes pas amusé(e)s'],
        ['vous', 'vous vous êtes amusé(e)(s)', 'vous ne vous êtes pas amusé(e)(s)'],
        ['ils / elles', "ils se sont amusés / elles se sont amusées", "elles ne se sont pas amusées"],
      ],
      p: [
        '100 % động từ phản thân (có se) chia Passé composé với trợ động từ ÊTRE.',
        'Trật tự phủ định: Chủ ngữ + ne + đại từ phản thân (me/te/se/nous/vous) + être + pas + quá khứ phân từ.',
        'Nhớ hợp giống số với chủ ngữ: Estelle s’est réveillée; Veronica et sa mère se sont perdues.',
      ],
      ex: [
        ['Jean et Christopher se sont promenés tout l’après-midi.', 'Jean và Christopher đã đi dạo suốt buổi chiều.'],
        ['Je ne me suis pas réveillée à 7 h.', 'Mình (nữ) đã không dậy lúc 7 giờ.'],
      ],
      loi: ["Je m'ai réveillé tôt.", 'Je me suis réveillé tôt.', 'Động từ phản thân LUÔN dùng être, không bao giờ dùng avoir.'],
    },
    {
      n: "L'obligation et l'interdiction (2) : falloir, devoir",
      vi: 'Diễn đạt sự bắt buộc & cấm đoán với falloir và devoir (tr. 135)',
      tb: [
        ['Cấu trúc', 'Nghĩa', 'Ví dụ'],
        ['Il faut + V nguyên thể', 'Cần phải / Phải (chung chung)', 'Il faut faire du sport pour être en forme.'],
        ['Il ne faut pas + V nguyên thể', 'Không được / Không nên', 'Il ne faut pas trop manger le soir.'],
        ['Chủ ngữ + devoir + V nguyên thể', 'Ai đó phải làm gì (je dois, tu dois, il doit, nous devons, vous devez, ils doivent)', 'Les conducteurs doivent porter un gilet jaune.'],
        ['Chủ ngữ + ne devoir pas + V', 'Ai đó không được làm gì', 'Les étudiants ne doivent pas manger en classe.'],
      ],
      p: [
        'Il faut không đổi ngôi (luôn là il). Khi muốn chỉ rõ ai phải làm, dùng devoir chia theo chủ ngữ.',
      ],
      ex: [
        ['Tu dois aller chez le médecin quand tu es malade.', 'Khi bị ốm bạn phải đi khám bác sĩ.'],
        ['Il ne faut pas traverser au feu rouge.', 'Không được băng qua đường khi đèn đỏ.'],
      ],
      loi: ['Nous fallons partir tôt.', 'Il faut partir tôt. / Nous devons partir tôt.', 'Falloir chỉ có duy nhất một ngôi là il faut.'],
    },
    {
      n: 'Le conseil (Đưa lời khuyên)',
      vi: 'Các cấu trúc đưa lời khuyên linh hoạt ở A1 (tr. 139)',
      tb: [
        ['Mức độ', 'Cấu trúc', 'Ví dụ'],
        ['Trực tiếp (Mệnh lệnh)', 'Impératif (khẳng định / phủ định)', 'Prends une pause ! / Ne sors pas trop tard !'],
        ['Nhẹ nhàng (Gợi ý)', 'Tu peux / Vous pouvez + V nguyên thể', 'Tu peux boire du thé chaud.'],
        ['Nhấn mạnh (Khuyên mạnh)', 'Il faut / Tu dois + V nguyên thể', 'Il faut prendre du sirop !'],
      ],
      p: [
        'Với lời khuyên phủ định ở mệnh lệnh, ne đứng trước và pas đứng sau động từ: Ne sors pas !',
        'Trong câu điều kiện lời khuyên: Si tu es fatigué, repose-toi ! (Nếu bạn mệt thì nghỉ đi!).',
      ],
      ex: [
        ['Fais une pause si tu ne te sens pas bien.', 'Nghỉ giải lao chút đi nếu bạn thấy không khỏe.'],
        ['Tu peux prendre notre vélo aujourd’hui.', 'Hôm nay bạn có thể lấy xe đạp của bọn mình.'],
      ],
      loi: ['Ne pas sors ce soir !', 'Ne sors pas ce soir !', 'Mệnh lệnh (động từ đã chia) dùng Ne + V + pas; chỉ động từ nguyên thể mới dùng Ne pas + V.'],
    },
    {
      n: 'Les pronoms COI : lui et leur',
      vi: 'Đại từ bổ ngữ gián tiếp lui (1 người) và leur (nhiều người) (tr. 140)',
      tb: [
        ['Danh từ có giới từ à (+ người)', 'Đại từ COI', 'Ví dụ'],
        ['à + 1 người (nam HOẶC nữ)', 'lui', 'Je téléphone au médecin → Je lui téléphone. / Je parle à ma sœur → Je lui parle.'],
        ['à + nhiều người (nam/nữ)', 'leur', 'Je parle à mes amis → Je leur parle.'],
      ],
      p: [
        'Dùng với các động từ đi với giới từ À + NGƯỜI: téléphoner à, parler à, donner à, écrire à, répondre à, conseiller à, offrir à, acheter à.',
        'Rất quan trọng: lui dùng cho CẢ NAM VÀ NỮ số ít (không có “elle” sau động từ!). Leur không bao giờ thêm s khi là đại từ COI!',
        'Vị trí: đặt TRƯỚC động từ chia (Je lui donne) hoặc trước nguyên thể (Je vais leur écrire).',
      ],
      ex: [
        ['Je donne des conseils à ma petite sœur. → Je lui donne des conseils.', 'Mình cho em gái lời khuyên. → Mình cho em ấy lời khuyên.'],
        ['Je parle de tout à mes amis. → Je leur parle de tout.', 'Mình kể mọi chuyện với bạn bè. → Mình kể mọi chuyện với họ.'],
      ],
      loi: ['Je téléphone à elle. / Je leurs parle.', 'Je lui téléphone. / Je leur parle.', 'COI số ít nam/nữ đều là lui; đại từ leur KHÔNG thêm s.'],
    },
  ],

  phon: [
    {
      t: 'Hai phụ âm [ʃ] và [ʒ] (tr. 136)',
      p: 'Cả hai đều chu tròn môi nhẹ. Âm [ʃ] (viết ch: chance, chat, échelle — không rung cổ họng, giống “s” nặng). Âm [ʒ] (viết j, hoặc g trước e/i/y: jambe, gorge, gilet jaune — CÓ rung cổ họng).',
      l: [
        ['chou / joue · chat / déjà', 'Đặt tay lên cổ: [ʒ] rung, [ʃ] không rung', 98],
        ['chance, échelle, chercher / jambe, gilet jaune, embouteillage', 'Phân biệt ch [ʃ] với j / ge / gi [ʒ]', 99],
        ['Charles cherche son chat noir dans le jardin. / J’ai déjà acheté un gilet jaune.', 'Nghe và nhắc lại rõ [ʃ] và [ʒ]', 100],
      ],
    },
    {
      t: "L'enchaînement consonantique (Nối phụ âm cuối sang nguyên âm) (tr. 142)",
      p: 'Khi một từ kết thúc bằng phụ âm ĐƯỢC ĐỌC (il, elle, mal, pour, une, avec…) và từ sau bắt đầu bằng nguyên âm, người Pháp nối liền hai âm thành một nhịp mượt mà: il‿a mal‿à l’oreille, pour‿aller, une‿ordonnance.',
      l: [
        ['il‿a · elle‿est · mal‿au dos · une‿ampoule', 'Đọc liền hơi, không ngắt giữa hai từ', 102],
        ["J'ai mal‿à l'oreille. / Elle‿a pris‿un comprimé. / Il‿est tombé en panne.", 'Nghe và nhại theo nhịp nối mượt của người bản xứ', 103],
      ],
    },
  ],

  tro: {
    ochu: {
      t: [
        ['panne', 2, 2, 'd', 'Xe hỏng, chết máy'],
        ['sante', 0, 5, 'n', 'Sức khỏe'],
        ['rhume', 4, 1, 'd', 'Bệnh cảm lạnh'],
        ['conseil', 0, 2, 'd', 'Lời khuyên'],
        ['medecin', 4, 4, 'n', 'Bác sĩ'],
        ['douleur', 7, 0, 'd', 'Cơn đau'],
        ['greve', 6, 6, 'n', 'Cuộc đình công'],
        ['fievre', 9, 3, 'd', 'Cơn sốt'],
        ['ventre', 4, 8, 'n', 'Cái bụng'],
        ['gorge', 6, 1, 'n', 'Cổ họng'],
      ],
    },
    tim: {
      luoi: ['VVPANNETVPT', 'SSPBOMTETEL', 'VENTRESPMGN', 'VGNMEDECINL', 'LNLOLGTOOGP', 'SBPOBNTNPFT', 'PHARMACIEIT', 'OGREVEZMMEL', 'BRHUMETNLVP', 'BSANTESVRRM', 'GORGEVZZNEM'],
      tu: ['medecin', 'sante', 'fievre', 'rhume', 'ventre', 'gorge', 'greve', 'panne', 'pharmacie', 'tete'],
    },
    do: {
      l: [
        ['On y achète des médicaments avec une ordonnance.', 'Nơi mua thuốc theo đơn bác sĩ.', 'pharmacie'],
        ['On le regarde pour savoir si on a de la fièvre.', 'Xem cái này để biết có bị sốt không.', 'thermomètre'],
        ['Il faut le porter quand la voiture tombe en panne sur la route.', 'Áo phản quang phải mặc khi xe hỏng trên đường.', 'gilet jaune'],
        ['Il soigne les dents quand on a mal aux dents.', 'Người chữa răng khi bị đau răng.', 'dentiste'],
        ['C’est une petite plante qui porte bonheur en France.', 'Loài cỏ bốn lá mang lại may mắn.', 'trèfle'],
      ],
    },
  },

  qz: [
    /* chặng 1 */
    { c: 1, id: '1a', k: 'bo', q: 'Chia động từ phản thân ở thì Passé composé.', d: [['Estelle (se réveiller) ___ à 7 h.', "s'est réveillée"], ["Antonella (s'amuser) ___ à la fête.", "s'est amusée"], ['Ils (se promener) ___ hier.', 'se sont promenés'], ['Veronica et sa mère (se perdre) ___ en ville.', 'se sont perdues'], ['Je (ne pas se dépêcher) ___ ce matin. (nam)', 'ne me suis pas dépêché']], w: 'Luôn chia với être và hợp giống số với chủ ngữ.' },
    { c: 1, id: '1b', k: 'chon', q: 'Phủ định đúng của « Je me suis réveillé » là:', o: ['Je ne suis me pas réveillé.', 'Je ne me suis pas réveillé.', 'Je me ne suis pas réveillé.'], a: 1, w: 'Ne + me + suis + pas + réveillé.' },
    { c: 1, id: '1c', k: 'xep', q: 'Mình bị trễ vì có đình công.', o: ['parce que', 'en retard', 'Je suis', 'il y a une grève.'], s: 'Je suis en retard parce que il y a une grève.', w: 'Parce que dùng để trả lời câu hỏi Pourquoi.' },
    { c: 1, id: '1d', k: 'loi', o: ['Elle', "s'a", 'perdue', 'dans', 'le', 'métro.'], a: 1, sua: "Elle s'est perdue dans le métro.", w: 'Động từ phản thân dùng être: s’est perdue.' },
    { c: 1, id: '1e', k: 'ghep', q: 'Nối sự cố với nghĩa tiếng Việt.', cap: [['la grève', 'đình công'], ["l'embouteillage", 'tắc đường'], ['tomber en panne', 'hỏng xe giữa đường'], ['rater son train', 'lỡ chuyến tàu'], ['se tromper de bus', 'lên nhầm xe buýt']], w: 'Những tình huống rất hay gặp khi kể chuyện xui xẻo.' },

    /* chặng 2 */
    { c: 2, id: '2a', k: 'bo', q: 'Điền đúng : dois, doivent, ne doivent pas, Il faut, Il ne faut pas.', d: [['Les étudiants ___ manger en classe.', 'ne doivent pas'], ['Les conducteurs ___ porter un gilet jaune en cas de panne.', 'doivent'], ['___ faire du sport pour être en forme.', 'Il faut'], ['___ téléphoner en conduisant.', 'Il ne faut pas'], ['Tu ___ attacher ta ceinture.', 'dois']], w: 'Devoir chia theo chủ ngữ; Il faut bất biến.' },
    { c: 2, id: '2b', k: 'chon', q: 'Khi ô tô chết máy trên đường, bạn gọi ai?', o: ['le dentiste', 'le dépanneur', 'le pharmacien'], a: 1, w: 'Le dépanneur: thợ cứu hộ xe.' },
    { c: 2, id: '2c', k: 'xep', q: 'Phải đặt tam giác cảnh báo phía sau xe.', o: ['le triangle', 'placer', 'Il faut', 'derrière la voiture.'], s: 'Il faut placer le triangle derrière la voiture.', w: 'Il faut + động từ nguyên thể.' },
    { c: 2, id: '2d', k: 'loi', o: ['Vous', 'devez', 'mettez', 'un', 'casque.'], a: 2, sua: 'Vous devez mettre un casque.', w: 'Sau động từ devoir luôn là động từ nguyên thể (mettre).' },
    { c: 2, id: '2e', k: 'dien', q: 'En voiture, il faut toujours attacher sa ___ de sécurité.', a: 'ceinture', w: 'La ceinture de sécurité: dây an toàn.' },

    /* chặng 3 */
    { c: 3, id: '3a', k: 'nhom', q: 'Âm [ʃ] (ch) hay âm [ʒ] (j, ge, gi) ?', nhom: ['[ʃ]', '[ʒ]'], o: [['chance', 0], ['jambe', 1], ['échelle', 0], ['gorge', 1], ['chat', 0], ['gilet jaune', 1], ['cheval', 0], ['embouteillage', 1]], w: 'Ch đọc [ʃ]; j và g (trước e, i) đọc [ʒ].' },
    { c: 3, id: '3b', k: 'ghep', q: 'Nối biểu tượng với ý nghĩa văn hóa Pháp.', cap: [['un trèfle à quatre feuilles', 'porte bonheur'], ['passer sous une échelle', 'porte malheur'], ['croiser les doigts', 'souhaiter bonne chance'], ['le vendredi 13', 'jour de chance ou de malchance']], w: 'Ôn văn hóa tr. 137.' },
    { c: 3, id: '3c', k: 'chon', q: 'Câu nào có nghĩa « Chúc cậu may mắn, mình cầu may cho cậu »?', o: ['Je me suis perdu !', 'Je croise les doigts pour toi !', 'J’ai mal au dos !'], a: 1, w: 'Croiser les doigts: bắt chéo ngón tay cầu may.' },
    { c: 3, id: '3d', k: 'xep', q: 'Mình không hề mê tín chút nào.', o: ['superstitieux.', 'ne suis', 'Je', 'pas'], s: 'Je ne suis pas superstitieux.', w: 'Superstitieux (nam) / superstitieuse (nữ).' },
    { c: 3, id: '3e', k: 'dien', q: 'En France, un fer à ___ porte bonheur.', a: 'cheval', w: 'Un fer à cheval: móng ngựa.' },

    /* chặng 4 */
    { c: 4, id: '4a', k: 'bo', q: "Điền au, à la, à l' hoặc aux sau « J'ai mal… ».", d: [["J'ai mal ___ tête. (la)", 'à la'], ["J'ai mal ___ dos. (le)", 'au'], ["J'ai mal ___ dents. (les)", 'aux'], ["J'ai mal ___ oreille. (l')", "à l'"], ["J'ai mal ___ ventre. (le)", 'au']], w: 'à + le = au · à + la = à la · à + l’ = à l’ · à + les = aux.' },
    { c: 4, id: '4b', k: 'nhom', q: 'Phân loại bộ phận phần trên (Tête / Tronc) và tay chân (Membres).', nhom: ['Đầu & Thân', 'Tay & Chân'], o: [['la tête', 0], ['la gorge', 0], ['le dos', 0], ['le ventre', 0], ['le bras', 1], ['la main', 1], ['la jambe', 1], ['le pied', 1]], w: 'Ghi nhớ giới tính của từng bộ phận để dùng đúng au / à la.' },
    { c: 4, id: '4c', k: 'xep', q: 'Đừng đi chơi quá khuya tối nay nhé!', o: ['trop tard', 'Ne', 'ce soir !', 'sors pas'], s: 'Ne sors pas trop tard ce soir !', w: 'Mệnh lệnh phủ định: Ne + động từ + pas.' },
    { c: 4, id: '4d', k: 'loi', o: ["J'ai", 'mal', 'à le', 'pied', 'gauche.'], a: 2, sua: "J'ai mal au pied gauche.", w: 'À + le luôn rút gọn thành au.' },
    { c: 4, id: '4e', k: 'chon', q: 'Bạn mình nói « Je tousse beaucoup et j’ai mal à la gorge ». Bạn khuyên:', o: ['Prends du sirop et repose-toi !', 'Va courir un marathon !', 'Mange une glace !'], a: 0, w: 'Du sirop trị ho và đau họng.' },

    /* chặng 5 */
    { c: 5, id: '5a', k: 'bo', q: 'Thay bằng đại từ COI lui (1 người) hoặc leur (nhiều người).', d: [['Je téléphone à mon médecin. → Je ___ téléphone.', 'lui'], ['Je parle à mes amis. → Je ___ parle.', 'leur'], ['Je donne un conseil à ma sœur. → Je ___ donne un conseil.', 'lui'], ["J'achète des comprimés aux pharmaciens. → Je ___ achète des comprimés.", 'leur']], w: 'Lui dùng cho cả nam và nữ số ít; leur KHÔNG có s.' },
    { c: 5, id: '5b', k: 'ghep', q: 'Nối vật dụng y tế với công dụng.', cap: [['le thermomètre', 'mesurer la fièvre'], ['le sirop', 'calmer la toux'], ['le pansement', 'protéger une petite coupure'], ['la pommade', 'appliquer sur un muscle'], ['le comprimé', 'avaler contre le mal de tête']], w: 'Từ vựng cốt lõi khi đi hiệu thuốc ở Pháp.' },
    { c: 5, id: '5c', k: 'xep', q: 'Tôi sẽ đưa cho anh ấy đơn thuốc.', o: ['donner', 'Je vais', 'lui', "l'ordonnance."], s: "Je vais lui donner l'ordonnance.", w: 'Trong futur proche, lui đứng trước động từ nguyên thể.' },
    { c: 5, id: '5d', k: 'loi', o: ['Je', 'leurs', 'ai écrit', 'un', 'message.'], a: 1, sua: 'Je leur ai écrit un message.', w: 'Đại từ COI leur không bao giờ thêm s.' },
    { c: 5, id: '5e', k: 'noi', q: 'Đóng vai bệnh nhân tại phòng khám bác sĩ: chào, kể 2–3 triệu chứng (đau đầu, đau họng, sốt) và hỏi cần mua thuốc gì.', mau: "Bonjour docteur. Je ne me sens pas bien depuis hier. J'ai mal à la gorge, je tousse beaucoup et j'ai un peu de fièvre. Est-ce que je dois prendre un médicament ?", vi: 'Chào bác sĩ. Từ hôm qua tôi thấy không khỏe. Tôi đau họng, ho nhiều và hơi sốt. Tôi có cần uống thuốc không ạ?' },

    /* chặng 6 */
    { c: 6, id: '6a', k: 'bo', q: 'Tổng ôn cả bài: điền từ đúng.', d: [['Hier soir, nous nous ___ perdus en ville.', 'sommes'], ['Tu ___ aller chez le dentiste.', 'dois'], ["J'ai mal ___ jambes après le sport.", 'aux'], ['Ma mère est malade, je ___ téléphone ce soir.', 'lui']], w: 'Tổng hợp 4 điểm ngữ pháp Unité 9.' },
    { c: 6, id: '6b', k: 'chon', q: 'Ở Pháp, khi cần gọi cấp cứu y tế khẩn cấp (SAMU), bạn bấm số nào?', o: ['15', '17', '118'], a: 0, w: '15: SAMU · 17: Police · 18: Pompiers · 112: khẩn cấp toàn châu Âu.' },
    { c: 6, id: '6c', k: 'xep', q: 'Các bạn phải nghỉ ngơi để mau khỏi bệnh.', o: ['vous reposer', 'pour', 'Vous devez', 'guérir vite.'], s: 'Vous devez vous reposer pour guérir vite.', w: 'Sau devez, đại từ phản thân vẫn chia theo ngôi (vous reposer).' },
    { c: 6, id: '6d', k: 'loi', o: ['Nous', 'nous', 'avons', 'bien', 'amusés.'], a: 2, sua: 'Nous nous sommes bien amusés.', w: 'S’amuser là động từ phản thân nên dùng être (sommes).' },
    { c: 6, id: '6e', k: 'viet', q: 'Viết tin nhắn (~40 từ) báo sếp/giáo viên bạn bị ốm hôm nay không đến được, kể triệu chứng và nói bạn đi khám bác sĩ.', mau: "Bonjour madame, Je vous écris pour m'excuser : je suis malade aujourd'hui et je ne peux pas venir en cours. J'ai de la fièvre et très mal à la gorge. Je vais chez le médecin cet après-midi. Merci de votre compréhension, Minh", vi: 'Chào cô, Em viết để xin lỗi: hôm nay em bị ốm không thể đến lớp. Em bị sốt và đau họng nặng. Chiều nay em đi khám bác sĩ. Cảm ơn cô đã thông cảm, Minh' },

    /* ===== bài tập sách bài tập ===== */
    { c: 1, sach: 1, id: 'c85-1', k: 'ghep', ca: 57, q: 'Écoutez (Piste 57) et associez chaque situation au problème.', cap: [['a. Ton vélo neuf est cassé !', 'un objet cassé'], ['b. Il y a la grève maintenant !', 'une grève des transports'], ['c. Tu as oublié notre rendez-vous !', 'un oubli / un retard'], ["d. J'ai perdu mon téléphone !", 'un objet perdu']], w: 'Nghe ngữ điệu cảm thán trong piste 57.', src: 'Sách bài tập tr. 85, bài 1' },
    { c: 4, sach: 1, id: 'c87-4', k: 'ghep', ca: 58, q: 'Écoutez les conseils (Piste 58) et associez.', cap: [['1. Il faut partir à l’heure.', 'pour ne pas être en retard'], ['2. Achète un agenda !', 'pour ne pas oublier ses rdv'], ['4. Il peut prendre une aspirine.', 'contre le mal de tête'], ['6. Il faut appeler un dépanneur.', 'quand la voiture est en panne']], w: 'Nghe piste 58 luyện nhận diện câu khuyên.', src: 'Sách bài tập tr. 87, bài 4' },
    { c: 5, sach: 1, id: 'c88-1', k: 'bo', ca: 59, q: 'Écoutez le dialogue 1 (Piste 59) et complétez.', d: [["Je ne me sens pas bien, j'ai très mal à la ___.", 'tête'], ['Va à la ___, achète un médicament.', 'pharmacie']], w: 'Nghe piste 59 và chú ý lời khuyên ở mệnh lệnh.', src: 'Sách bài tập tr. 88, bài 1' },

    /* ===== bài kiểm tra Unité 9 (40 điểm = 8 bài x 5 câu) ===== */
    { c: 6, ktra: 1, id: 't1', k: 'bo', q: '1. Conjuguez les verbes pronominaux au passé composé.', d: [['Estelle (se réveiller) ___ à 7 heures ce matin.', "s'est réveillée"], ["Antonella (s'amuser) ___ à la fête de Vincent.", "s'est amusée"], ["Jean et Christopher (se promener) ___ tout l'après-midi hier.", 'se sont promenés'], ['Veronica et sa mère (se perdre) ___ dans la ville.', 'se sont perdues'], ['Nous (se voir) ___ au café hier soir.', 'nous sommes vus', ['nous sommes vues']]], w: 'Tất cả động từ phản thân đều dùng être và hợp giống số.', src: 'Đề kiểm tra Unité 9 (Sách giáo viên tr. 218)' },
    { c: 6, ktra: 1, id: 't2', k: 'bo', q: '2. Complétez avec : dois, Il faut, Il ne faut pas, doivent, ne doivent pas.', d: [['Les étudiants ___ manger en classe.', 'ne doivent pas'], ['Les conducteurs ___ porter un gilet jaune quand ils sont en panne.', 'doivent'], ['___ faire du sport pour être en forme.', 'Il faut'], ['___ trop manger le 31 décembre.', 'Il ne faut pas'], ['Tu ___ aller chez le médecin quand tu es malade.', 'dois']], w: 'Chú ý ngôi của devoir và tính vô nhân xưng của il faut.', src: 'Đề kiểm tra Unité 9 (Sách giáo viên tr. 218)' },
    { c: 6, ktra: 1, id: 't3', k: 'bo', q: '3. Remplacez les mots soulignés par lui ou leur (viết lại cả câu).', d: [['Je donne des médicaments à mon grand-père.', 'Je lui donne des médicaments.'], ['Je téléphone à un dépanneur.', 'Je lui téléphone.'], ['Je parle de tout à mes amis.', 'Je leur parle de tout.'], ['Je donne des conseils à ma petite sœur.', 'Je lui donne des conseils.'], ["J'achète des comprimés aux pharmaciens.", 'Je leur achète des comprimés.']], w: 'Lui = 1 người, leur = nhiều người.', src: 'Đề kiểm tra Unité 9 (Sách giáo viên tr. 218)' },
    { c: 6, ktra: 1, id: 't4', k: 'bo', q: '4. Complétez avec : Ne sors pas, Fais, Il faut, Prends, Tu peux.', d: [['___ une pause si tu ne te sens pas bien.', 'Fais', ['Prends']], ['Tu as mal à la gorge ? ___ prendre du sirop.', 'Il faut', ['Tu peux']], ['___ sortir un peu, tu travailles trop !', 'Tu peux', ['Il faut']], ['___ de la mousse au chocolat en dessert, elle est délicieuse !', 'Prends'], ['___ trop tard ce soir, tu as un examen demain.', 'Ne sors pas']], w: 'Đọc kỹ ngữ cảnh từng lời khuyên.', src: 'Đề kiểm tra Unité 9 (Sách giáo viên tr. 218)' },
    { c: 6, ktra: 1, id: 't5', k: 'bo', q: "5. Chassez l'intrus.", d: [["la colère, le retard, la déception, l'étonnement → ___", 'le retard'], ['la fièvre, la pommade, le comprimé, le pansement → ___', 'la fièvre'], ['perdre, surpris, oublier, rater → ___', 'surpris'], ['le bras, la fatigue, le pied, le ventre → ___', 'la fatigue'], ["la panique, l'embouteillage, la tristesse, la surprise → ___", "l'embouteillage"]], w: 'Tách cảm xúc với sự cố, triệu chứng với thuốc, bộ phận cơ thể với trạng thái.', src: 'Đề kiểm tra Unité 9 (Sách giáo viên tr. 219)' },
    { c: 6, ktra: 1, id: 't6', k: 'bo', q: '6. Complétez avec : énervé, stressée, oublié, perdu, déçu.', d: [["Aïe aïe aïe, j'ai ___ mon rendez-vous chez le médecin !", 'oublié'], ["Il s'est ___ dans le parc.", 'perdu'], ["Il n'a pas réussi son examen, il est ___.", 'déçu'], ["Il ne s'est pas réveillé et il a raté son avion, il est ___.", 'énervé'], ['Elle a un rendez-vous important, elle est ___.', 'stressée']], w: 'Elle → stressée (giống cái).', src: 'Đề kiểm tra Unité 9 (Sách giáo viên tr. 219)' },
    { c: 6, ktra: 1, id: 't7', k: 'bo', q: '7. Complétez avec : pied, jambes, yeux, dos, dents.', d: [["Je vais chez le dentiste parce que j'ai mal aux ___.", 'dents'], ["J'ai porté un sac très lourd, j'ai mal au ___.", 'dos'], ["Je suis resté quatre heures devant l'ordinateur, j'ai mal aux ___.", 'yeux'], ["J'ai couru un marathon, j'ai mal aux ___.", 'jambes'], ["Je suis tombé et maintenant, j'ai mal au ___ !", 'pied']], w: 'Au (đực số ít): dos, pied; aux (số nhiều): dents, yeux, jambes.', src: 'Đề kiểm tra Unité 9 (Sách giáo viên tr. 219)' },
    { c: 6, ktra: 1, id: 't8', k: 'bo', q: '8. Complétez avec : pommade, fatigué, comprimé, sirop, thermomètre.', d: [['Jawad ne dort pas bien, il est ___.', 'fatigué'], ["Nicole a de la fièvre, c'est écrit sur son ___.", 'thermomètre'], ['Contre le mal de tête, je prends un ___.', 'comprimé'], ["Ce ___ n'est pas efficace, je tousse encore !", 'sirop'], ['Berivan met de la ___ sur ses muscles.', 'pommade']], w: 'Từ vựng hiệu thuốc.', src: 'Đề kiểm tra Unité 9 (Sách giáo viên tr. 219)' },
  ],

  ess: [
    "Passé composé động từ phản thân (luôn với être): Je me suis réveillé(e) · Elle s'est perdue · Ils se sont amusés",
    'Bắt buộc / Cấm: Il faut / Il ne faut pas + V · Chủ ngữ + devoir (dois, doit, devons, doivent) + V',
    'Lời khuyên: Mệnh lệnh (Prends ! Ne sors pas !) · Tu peux + V · Il faut + V',
    'Đại từ COI thay cho à + người: lui (1 người nam/nữ) · leur (nhiều người, KHÔNG có s)',
    "Đau ở đâu: avoir mal au (dos, ventre, pied) / à la (tête, gorge) / à l' (oreille) / aux (dents, yeux, jambes)",
    'Phát âm: [ʃ] (ch — không rung) ≠ [ʒ] (j, ge, gi — rung cổ) · Nối phụ âm cuối sang nguyên âm (mal‿à l’oreille)',
  ],
};
