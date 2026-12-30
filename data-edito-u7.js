/* ÉDITO A1 · Unité 7 « Chez moi » (sách trang 103–116, sách bài tập trang 63–72), học theo chặng.
   Khoá của EDITO_BAI là số tuần (n) trong EDITO_UNITS: Unité 7 = tuần 8.
   Định dạng: xem đầu file data-edito-u1.js. */
window.EDITO_BAI = window.EDITO_BAI || {};
window.EDITO_BAI[8] = {
  ma: 'u7',
  mt: 'Mục tiêu: hỏi thông tin và tả chỗ ở – nội thất, nói quy định chung cư, báo sự cố trong nhà và dùng đại từ COD (le/la/l’/les) cùng đại từ y.',
  bia: ['bia', 'Vous êtes les bienvenus !'],
  chang: [
    {
      t: 'Hỏi về chỗ ở & Đại từ trực tiếp COD',
      noi: "On a loué un appartement de 110 m² au 3e étage avec ascenseur. Je l'adore !",
      tu: [
        'le logement', "l'appartement (m)", 'la maison', 'la pièce', 'la superficie', "l'étage (m)",
        "l'ascenseur (m)", 'le locataire, la locataire', 'le propriétaire, la propriétaire', "l'état des lieux (m)",
        'louer', 'déménager', 'emménager', 'meublé, meublée', 'équipé, équipée',
        'le salon', 'la cuisine', 'la chambre', 'la salle de bains', 'le bureau', 'le mur', 'la fenêtre', 'la lumière',
      ],
      doc: ['A'],
      gram: [0],
      gt: 0,
    },
    {
      t: 'Nội thất, đồ gia dụng & Giới từ vị trí',
      noi: 'Entre le canapé et la télé, il y a une table basse. Mes livres sont sur les étagères.',
      tu: [
        'le meuble', 'le canapé', 'le fauteuil', 'la table basse', 'la chaise', 'le lit', "l'armoire (f)",
        'la bibliothèque', "l'étagère (f)", 'la commode', 'la table de nuit', 'la lampe', 'la plante',
        'la cheminée', 'le tableau', 'le tapis', 'le réfrigérateur', 'le frigo', 'le four', 'la cuisinière', 'le lave-vaisselle', 'la télévision', 'confortable', 'peindre', 'ranger',
      ],
      doc: ['B'],
      gram: [1],
      gt: 1,
    },
    {
      t: 'Thiết kế nội thất & Âm [f] / [v]',
      noi: 'Au Salon Maison et Objet, on découvre des meubles modernes et pratiques.',
      tu: [
        'la décoration', 'contemporain, contemporaine', 'créer', 'imaginer', 'fabriquer',
        'renouveler', 'gagner de la place', 'monter', 'le designer', 'original, originale',
      ],
      doc: ['C', 'D'],
      gram: [],
      phon: 0,
      vh: true,
    },
    {
      t: 'Nội quy chung cư & Lời xin lỗi hàng xóm',
      noi: "Il est interdit de fumer dans les parties communes. Veuillez m'excuser par avance pour le bruit.",
      tu: [
        "l'immeuble (m)", 'le règlement intérieur', 'les parties communes (f)', 'le rez-de-chaussée',
        'le couloir', "l'escalier (m)", "la porte d'entrée", 'la boîte aux lettres', 'le local à poubelles',
        'la poubelle', 'les déchets (m)', 'trier', 'le gardien, la gardienne', 'le bruit', 'fumer', 'bloquer', "s'excuser",
      ],
      doc: ['E', 'F'],
      gram: [2],
      gt: 2,
    },
    {
      t: 'Sự cố trong nhà, thợ sửa & Đại từ y',
      noi: "Il y a une fuite d'eau dans la cuisine. Le plombier va y venir aujourd'hui !",
      tu: [
        "la fuite d'eau", 'fuir', "l'ampoule (f)", 'la serrure', 'la clé', 'le robinet',
        "l'outil (m)", 'le plombier', "l'électricien (m)", 'le serrurier', 'réparer', 'changer', 'installer', 'fonctionner', 'marcher', 'cassé, cassée', 'neuf, neuve',
      ],
      doc: ['G'],
      gram: [3],
      gt: 3,
    },
    {
      t: 'Ôn cả bài, Phát âm [b]/[v] & Luyện nghe DELF',
      noi: 'Mon appartement fait 68 m², il a un grand salon et une cuisine équipée.',
      doc: ['M', 'N'],
      phon: 1,
      ess: true,
    },
  ],

  gt: [
    {
      t: 'Hỏi thông tin về nhà ở (tr. 105)',
      l: [
        ['Quelle est la superficie / la surface ?', 'Diện tích là bao nhiêu?'],
        ['Il y a combien de pièces ?', 'Có bao nhiêu phòng?'],
        ['Il est meublé ? / La cuisine est équipée ?', 'Nhà có sẵn nội thất không? / Bếp có đủ thiết bị không?'],
        ["L'appartement est à quel étage ? Il y a un ascenseur ?", 'Căn hộ ở tầng mấy? Có thang máy không?'],
      ],
    },
    {
      t: 'Chỉ vị trí đồ đạc trong phòng (tr. 106)',
      l: [
        ['Le canapé est devant la cheminée, entre deux lampes.', 'Ghế sofa ở trước lò sưởi, giữa hai cái đèn.'],
        ['La plante est à gauche de la fenêtre, à côté du bureau.', 'Chậu cây ở bên trái cửa sổ, cạnh bàn làm việc.'],
        ['Le tableau est sur le mur, en face de la porte.', 'Bức tranh ở trên tường, đối diện cửa ra vào.'],
        ['Les chaussures sont sous le lit.', 'Giày dép ở dưới gầm giường.'],
      ],
    },
    {
      t: 'Xin lỗi hàng xóm bằng lời nhắn (tr. 111)',
      l: [
        ['Chers voisins, samedi soir je fête mon anniversaire.', 'Thưa các hàng xóm, tối thứ Bảy tôi tổ chức sinh nhật.'],
        ['Il va y avoir un peu de bruit.', 'Sẽ có một chút tiếng ồn.'],
        ["Veuillez m'excuser par avance. / Veuillez nous excuser pour le bruit.", 'Xin vui lòng thứ lỗi trước. / Xin lỗi quý vị vì tiếng ồn.'],
        ['Merci de votre compréhension ! Vous êtes les bienvenus !', 'Cảm ơn sự thông cảm của quý vị! Mời mọi người sang chơi!'],
      ],
    },
    {
      t: 'Báo sự cố trong nhà & Phản hồi (tr. 112)',
      l: [
        ["Il y a une fuite d'eau dans la cuisine : le robinet fuit !", 'Có chỗ rò nước trong bếp: vòi nước bị rỉ!'],
        ["Il n'y a pas de lumière dans la salle de bains.", 'Phòng tắm bị mất điện / không có đèn.'],
        ['La serrure est cassée, ça ne marche pas / ça ne fonctionne pas.', 'Ổ khóa hỏng rồi, không mở được / không hoạt động.'],
        ['Vous pouvez réparer aujourd’hui ? – Oui, sans problème !', 'Anh sửa hôm nay được không? – Được, không vấn đề gì!'],
      ],
    },
  ],

  vh: {
    t: 'Văn hóa & Kiến trúc Pháp ngữ (tr. 109)',
    l: [
      ['Tiệc tân gia & Người gác cổng', 'Ở Pháp, khi mới dọn vào nhà mới, người ta hay tổ chức pendaison de crémaillère (tiệc tân gia). Nhiều chung cư cũ có gardien(ne) d’immeuble giúp trông coi khu chung, nhận thư và hỗ trợ cư dân.', 'Déménager = chuyển đi; emménager = dọn vào nhà mới.'],
      ['Các nhà thiết kế Pháp ngữ', 'Matali Crasset (Pháp), Ousmane M’Baye (Sénégal, nổi tiếng với nội thất kim loại đầy màu sắc) và Andreas Vogler (Thụy Sĩ) là những gương mặt sáng tạo tiêu biểu của thiết kế đương đại.', 'Ở Pháp, trung bình mỗi hộ gia đình chi khoảng 330 euro/năm cho đồ nội thất (Salon Maison & Objet).'],
      ['Oh, le cliché ! « Người Pháp thích mua nhà cổ ? »', 'Thực tế có tới 60 % người Pháp ưu tiên mua nhà mới xây (logement neuf) hơn nhà cũ vì đỡ tốn chi phí sửa chữa và tiết kiệm điện năng.', 'Trái với định kiến phổ biến rằng người Pháp chỉ thích nhà đá cổ!'],
    ],
  },

  vocab: [
    {
      g: 'Nhà ở & Các phòng',
      l: [
        ['le logement', 'lə lɔʒmɑ̃', 'chỗ ở (nói chung)', 'Je cherche un nouveau logement en ville.', 'Mình đang tìm chỗ ở mới trong thành phố.'],
        ["l'appartement (m)", 'lapaʁtəmɑ̃', 'căn hộ chung cư', 'Ils ont loué un grand appartement.', 'Họ đã thuê một căn hộ lớn.'],
        ['la maison', 'la mɛzɔ̃', 'ngôi nhà (riêng)', 'Sa maison a un joli jardin.', 'Nhà cô ấy có khu vườn đẹp.'],
        ['la pièce', 'la pjɛs', 'căn phòng', 'Il y a cinq pièces dans cet appartement.', 'Căn hộ này có năm phòng.'],
        ['la superficie', 'la sypɛʁfisi', 'diện tích', 'La superficie est de 85 m².', 'Diện tích là 85 m².', 'Đồng nghĩa: la surface.'],
        ["l'étage (m)", 'letaʒ', 'tầng lầu', 'J’habite au troisième étage.', 'Mình ở tầng 3.', 'Tầng trệt (tầng 0) là le rez-de-chaussée.'],
        ["l'ascenseur (m)", 'lasɑ̃sœʁ', 'thang máy', 'Il y a un ascenseur dans l’immeuble.', 'Tòa nhà có thang máy.'],
        ['le locataire, la locataire', 'lə lɔkatɛʁ', 'người thuê nhà', 'Le locataire signe l’état des lieux.', 'Người thuê ký biên bản bàn giao.'],
        ['le propriétaire, la propriétaire', 'lə pʁɔpʁijetɛʁ', 'chủ nhà', 'J’ai téléphoné au propriétaire.', 'Mình đã gọi cho chủ nhà.'],
        ["l'état des lieux (m)", 'leta de ljø', 'biên bản kiểm tra hiện trạng nhà', 'On fait l’état des lieux avant d’emménager.', 'Làm biên bản hiện trạng trước khi dọn vào.'],
        ['louer', 'lwe', 'thuê / cho thuê', 'Madame Brousse loue sa maison.', 'Bà Brousse cho thuê nhà của bà ấy.'],
        ['déménager', 'demenaʒe', 'chuyển nhà đi', 'Je viens de déménager à Lyon.', 'Mình vừa mới chuyển nhà đến Lyon.'],
        ['emménager', 'ɑ̃menaʒe', 'dọn vào nhà mới', 'Ils emménagent samedi prochain.', 'Thứ Bảy tới họ dọn vào nhà mới.'],
        ['meublé, meublée', 'mœble', 'có sẵn nội thất', 'Le studio est entièrement meublé.', 'Căn studio có đầy đủ nội thất.'],
        ['équipé, équipée', 'ekipe', 'được trang bị (bếp)', 'La cuisine est tout équipée.', 'Nhà bếp trang bị đầy đủ thiết bị.'],
        ['le salon', 'lə salɔ̃', 'phòng khách', 'Le salon est très lumineux.', 'Phòng khách rất nhiều ánh sáng.'],
        ['la cuisine', 'la kɥizin', 'nhà bếp', 'On prépare le dîner dans la cuisine.', 'Mình nấu bữa tối trong bếp.'],
        ['la chambre', 'la ʃɑ̃bʁ', 'phòng ngủ', 'Il y a trois chambres à l’étage.', 'Có ba phòng ngủ trên lầu.'],
        ['la salle de bains', 'la sal də bɛ̃', 'phòng tắm', 'La salle de bains est à droite.', 'Phòng tắm ở bên phải.'],
        ['le bureau', 'lə byʁo', 'phòng làm việc / bàn làm việc', 'Je travaille dans mon bureau.', 'Mình làm việc trong phòng làm việc.'],
        ['le mur', 'lə myʁ', 'bức tường', 'Il y a deux tableaux sur le mur.', 'Có hai bức tranh trên tường.'],
        ['la fenêtre', 'la fənɛtʁ', 'cửa sổ', 'Ouvre la fenêtre, s’il te plaît.', 'Mở cửa sổ ra nhé.'],
        ['la lumière', 'la lymjɛʁ', 'ánh sáng, đèn', 'Il y a beaucoup de lumière dans le salon.', 'Phòng khách có rất nhiều ánh sáng.'],
      ],
    },
    {
      g: 'Đồ nội thất & Điện gia dụng',
      l: [
        ['le meuble', 'lə mœbl', 'đồ nội thất', 'Nous allons acheter de nouveaux meubles.', 'Chúng mình sẽ mua đồ nội thất mới.'],
        ['le canapé', 'lə kanape', 'ghế sofa', 'Le canapé est en face de la télé.', 'Ghế sofa ở đối diện ti vi.'],
        ['le fauteuil', 'lə fotœj', 'ghế bành', 'Ce fauteuil est très confortable.', 'Chiếc ghế bành này rất êm ái.'],
        ['la table basse', 'la tabl bas', 'bàn trà (bàn thấp phòng khách)', 'Les magazines sont sur la table basse.', 'Tạp chí đặt trên bàn trà.'],
        ['la chaise', 'la ʃɛz', 'ghế tựa', 'Il y a quatre chaises autour de la table.', 'Có bốn chiếc ghế quanh bàn.'],
        ['le lit', 'lə li', 'cái giường', 'Dans la chambre, il y a un grand lit.', 'Trong phòng ngủ có một chiếc giường lớn.'],
        ["l'armoire (f)", 'laʁmwaʁ', 'tủ quần áo', 'Je range mes vêtements dans l’armoire.', 'Mình cất quần áo trong tủ.'],
        ['la bibliothèque', 'la biblijɔtɛk', 'giá sách / tủ sách', 'Il y a beaucoup de livres dans sa bibliothèque.', 'Có rất nhiều sách trên tủ sách của anh ấy.'],
        ["l'étagère (f)", 'letaʒɛʁ', 'kệ treo tường', 'Elle pose des photos sur l’étagère.', 'Cô ấy đặt ảnh lên kệ.'],
        ['la commode', 'la kɔmɔd', 'tủ ngăn kéo thấp', 'La lampe est sur la commode.', 'Cái đèn đặt trên tủ ngăn kéo.'],
        ['la table de nuit', 'la tabl də nɥi', 'tủ đầu giường', 'Mon réveil est sur la table de nuit.', 'Đồng hồ báo thức để trên tủ đầu giường.', 'Cũng gọi là la table de chevet.'],
        ['la lampe', 'la lɑ̃p', 'đèn bàn / đèn đứng', 'Allume la lampe, il fait noir.', 'Bật đèn lên, trời tối rồi.'],
        ['la plante', 'la plɑ̃t', 'chậu cây cảnh', 'J’ai mis une plante devant la fenêtre.', 'Mình đặt một chậu cây trước cửa sổ.'],
        ['la cheminée', 'la ʃəmine', 'lò sưởi', 'Le canapé est à droite de la cheminée.', 'Ghế sofa ở bên phải lò sưởi.'],
        ['le tableau', 'lə tablo', 'bức tranh treo tường', 'Ce tableau est très coloré.', 'Bức tranh này rất rực rỡ.'],
        ['le tapis', 'lə tapi', 'tấm thảm', 'Il y a un tapis rouge par terre.', 'Có một tấm thảm đỏ trên sàn.'],
        ['le réfrigérateur', 'lə ʁefʁiʒeʁatœʁ', 'tủ lạnh (từ trang trọng)', 'La cuisine a un grand réfrigérateur.', 'Bếp có một cái tủ lạnh lớn.'],
        ['le frigo', 'lə fʁiɡo', 'tủ lạnh (thông dụng)', 'Le lait est dans le frigo.', 'Sữa ở trong tủ lạnh.'],
        ['le four', 'lə fuʁ', 'lò nướng', 'Le gâteau est dans le four.', 'Bánh đang ở trong lò nướng.'],
        ['la cuisinière', 'la kɥizinjɛʁ', 'bếp nấu (bếp ga/điện)', 'La cuisinière ne fonctionne pas bien.', 'Cái bếp nấu hoạt động không ổn.'],
        ['le lave-vaisselle', 'lə lavvɛsɛl', 'máy rửa bát', 'Le lave-vaisselle est à côté du four.', 'Máy rửa bát ở cạnh lò nướng.'],
        ['la télévision', 'la televizjɔ̃', 'ti vi', 'Nous regardons un film à la télévision.', 'Chúng mình xem phim trên ti vi.'],
        ['confortable', 'kɔ̃fɔʁtabl', 'êm ái, thoải mái', 'Ce lit n’est pas très confortable.', 'Chiếc giường này không êm lắm.'],
        ['peindre', 'pɛ̃dʁ', 'sơn (tường)', 'On va peindre le salon en blanc.', 'Mình sẽ sơn phòng khách màu trắng.'],
        ['ranger', 'ʁɑ̃ʒe', 'dọn gọn, cất vào chỗ', 'Je range mes livres dans la bibliothèque.', 'Mình xếp sách vào tủ sách.'],
      ],
    },
    {
      g: 'Thiết kế & Trang trí',
      l: [
        ['la décoration', 'la dekɔʁasjɔ̃', 'sự trang trí nội thất', 'Elle adore la décoration d’intérieur.', 'Cô ấy mê trang trí nội thất.', 'Viết tắt: la déco.'],
        ['contemporain, contemporaine', 'kɔ̃tɑ̃pɔʁɛ̃, kɔ̃tɑ̃pɔʁɛn', 'đương đại, hiện đại', 'Ce designer crée des meubles contemporains.', 'Nhà thiết kế này tạo ra nội thất đương đại.'],
        ['créer', 'kʁee', 'sáng tạo, tạo ra', 'Il a créé une lampe originale.', 'Ông ấy đã sáng tạo ra một chiếc đèn độc đáo.'],
        ['imaginer', 'imaʒine', 'tưởng tượng, lên ý tưởng', 'J’imagine un salon très lumineux.', 'Mình hình dung một phòng khách rất sáng.'],
        ['fabriquer', 'fabʁike', 'chế tạo, sản xuất', 'Cet atelier fabrique des chaises en bois.', 'Xưởng này đóng ghế gỗ.'],
        ['renouveler', 'ʁənuvle', 'làm mới, thay mới', 'Ils aiment renouveler leur intérieur.', 'Họ thích làm mới không gian nhà.'],
        ['gagner de la place', 'ɡaɲe də la plas', 'tiết kiệm diện tích', 'Un bureau pliable permet de gagner de la place.', 'Bàn gấp giúp tiết kiệm không gian.'],
        ['monter', 'mɔ̃te', 'lắp ráp / đi lên', 'Ces meubles sont faciles à monter.', 'Đồ nội thất này rất dễ lắp ráp.'],
        ['le designer', 'lə dizajnœʁ', 'nhà thiết kế', 'Philippe Starck est un designer célèbre.', 'Philippe Starck là nhà thiết kế nổi tiếng.'],
        ['original, originale', 'ɔʁiʒinal', 'độc đáo, sáng tạo', 'C’est une idée très originale !', 'Đó là một ý tưởng rất độc đáo!'],
      ],
    },
    {
      g: 'Chung cư & Nội quy',
      l: [
        ["l'immeuble (m)", 'limœbl', 'tòa nhà chung cư', 'Mon immeuble a six étages.', 'Tòa chung cư của mình có sáu tầng.'],
        ['le règlement intérieur', 'lə ʁɛɡləmɑ̃ ɛ̃teʁjœʁ', 'nội quy tòa nhà', 'Le règlement intérieur est dans l’entrée.', 'Nội quy dán ngay ở sảnh vào.'],
        ['les parties communes (f)', 'le paʁti kɔmyn', 'khu vực chung (hành lang, cầu thang…)', 'Il est interdit de fumer dans les parties communes.', 'Cấm hút thuốc ở khu vực chung.'],
        ['le rez-de-chaussée', 'lə ʁedʃose', 'tầng trệt (tầng 0)', 'Le local à poubelles est au rez-de-chaussée.', 'Phòng rác ở tầng trệt.'],
        ['le couloir', 'lə kulwaʁ', 'hành lang', 'Ne laissez pas vos vélos dans le couloir.', 'Đừng để xe đạp ngoài hành lang.'],
        ["l'escalier (m)", 'lɛskalje', 'cầu thang bộ', 'Je prends souvent l’escalier.', 'Mình hay đi cầu thang bộ.'],
        ["la porte d'entrée", 'la pɔʁt dɑ̃tʁe', 'cửa ra vào chính', 'Fermez bien la porte d’entrée le soir.', 'Đóng kỹ cửa chính vào buổi tối.'],
        ['la boîte aux lettres', 'la bwat o lɛtʁ', 'hòm thư', 'J’ai reçu une lettre dans ma boîte aux lettres.', 'Mình nhận được thư trong hòm thư.'],
        ['le local à poubelles', 'lə lɔkal a pubɛl', 'phòng để rác', 'Mettez vos sacs dans le local à poubelles.', 'Hãy bỏ túi rác vào phòng rác.'],
        ['la poubelle', 'la pubɛl', 'thùng rác', 'Ne laissez pas la poubelle ouverte.', 'Đừng để mở nắp thùng rác.'],
        ['les déchets (m)', 'le deʃɛ', 'rác thải', 'Prière de trier vos déchets.', 'Xin vui lòng phân loại rác.'],
        ['trier', 'tʁije', 'phân loại (rác)', 'En France, on trie le verre et le papier.', 'Ở Pháp người ta phân loại thủy tinh và giấy.'],
        ['le gardien, la gardienne', 'lə ɡaʁdjɛ̃, la ɡaʁdjɛn', 'người bảo vệ / gác cổng chung cư', 'La gardienne rend service aux habitants.', 'Bác gác cổng hay giúp đỡ cư dân.'],
        ['le bruit', 'lə bʁɥi', 'tiếng ồn', 'Évitez de faire du bruit après 22 h.', 'Tránh gây tiếng ồn sau 22 giờ.'],
        ['fumer', 'fyme', 'hút thuốc', 'Défense de fumer ici.', 'Cấm hút thuốc ở đây.'],
        ['bloquer', 'blɔke', 'chặn, làm kẹt', 'Ne bloquez pas les portes de l’ascenseur.', 'Đừng chặn cửa thang máy.'],
        ["s'excuser", 'sɛkskyze', 'xin lỗi', 'Je m’excuse par avance pour le bruit.', 'Tôi xin lỗi trước vì tiếng ồn.'],
      ],
    },
    {
      g: 'Sự cố trong nhà & Thợ sửa chữa',
      l: [
        ["la fuite d'eau", 'la fɥit do', 'rò rỉ nước', 'Il y a une fuite d’eau sous l’évier.', 'Có chỗ rò nước dưới bồn rửa.'],
        ['fuir', 'fɥiʁ', 'bị rò rỉ', 'Le robinet fuit depuis hier.', 'Vòi nước bị rỉ từ hôm qua.'],
        ["l'ampoule (f)", 'lɑ̃pul', 'bóng đèn', 'J’ai changé l’ampoule de la salle de bains.', 'Mình đã thay bóng đèn phòng tắm.'],
        ['la serrure', 'la sɛʁyʁ', 'ổ khóa cửa', 'La serrure ne marche pas bien.', 'Ổ khóa hoạt động không trơn tru.'],
        ['la clé', 'la kle', 'chìa khóa', 'J’ai perdu mes clés !', 'Mình làm mất chìa khóa rồi!', 'Cũng viết: la clef.'],
        ['le robinet', 'lə ʁɔbinɛ', 'vòi nước', 'Le plombier répare le robinet.', 'Thợ sửa ống nước đang sửa vòi nước.'],
        ["l'outil (m)", 'luti', 'dụng cụ sửa chữa', 'Il va chercher ses outils.', 'Anh ấy đi lấy dụng cụ.', 'Chữ l cuối câm: [uti].'],
        ['le plombier', 'lə plɔ̃bje', 'thợ sửa ống nước', 'Appelle le plombier pour la fuite !', 'Gọi thợ ống nước sửa chỗ rò đi!'],
        ["l'électricien (m)", 'lelɛktʁisjɛ̃', 'thợ điện', 'L’électricien répare la lumière.', 'Thợ điện sửa hệ thống đèn.'],
        ['le serrurier', 'lə sɛʁyʁje', 'thợ sửa khóa', 'Le serrurier installe une nouvelle serrure.', 'Thợ khóa lắp ổ khóa mới.'],
        ['réparer', 'ʁepaʁe', 'sửa chữa', 'Vous pouvez réparer cette porte aujourd’hui ?', 'Anh sửa cánh cửa này hôm nay được không?'],
        ['changer', 'ʃɑ̃ʒe', 'thay mới', 'On va changer les lits.', 'Chúng mình sẽ thay giường mới.'],
        ['installer', 'ɛ̃stale', 'lắp đặt', 'Il installe la nouvelle armoire.', 'Anh ấy lắp chiếc tủ mới.'],
        ['fonctionner', 'fɔ̃ksjɔne', 'hoạt động (máy móc)', 'Le lave-vaisselle fonctionne très bien.', 'Máy rửa bát chạy rất tốt.'],
        ['marcher', 'maʁʃe', 'chạy được, hoạt động (thân mật)', 'Ça ne marche pas !', 'Cái này không chạy!'],
        ['cassé, cassée', 'kase', 'bị vỡ, bị hỏng', 'L’ampoule est cassée.', 'Bóng đèn bị vỡ rồi.'],
        ['neuf, neuve', 'nœf, nœv', 'mới tinh', 'Mettez une ampoule neuve !', 'Hãy lắp một bóng đèn mới tinh!'],
      ],
    },
  ],

  docs: [
    {
      id: 'A',
      anh: 'A',
      t: 'Nouvel appartement, nouvelle vie !',
      vi: 'Nicolas gọi điện cho Émilie kể về căn hộ mới thuê ở Lyon (CD 75)',
      p: 104,
      l: [
        ['Nicolas', "Salut Émilie, c'est Nicolas ! Je viens de déménager : avec Céline, on a loué un appartement à Lyon. Je l'adore !", 'Chào Émilie, Nicolas đây! Mình vừa mới chuyển nhà: cùng với Céline, bọn mình đã thuê một căn hộ ở Lyon. Mình mê nó lắm!'],
        ['Émilie', 'Super ! Quelle est la superficie ? Il y a combien de pièces ?', 'Tuyệt quá! Diện tích bao nhiêu? Có mấy phòng?'],
        ['Nicolas', 'Il fait 110 m², avec beaucoup de lumière ! Il y a cinq pièces : un salon avec cuisine ouverte, un bureau et trois chambres.', 'Rộng 110 m², rất nhiều ánh sáng! Có năm phòng: phòng khách bếp mở, một phòng làm việc và ba phòng ngủ.'],
        ['Émilie', "Génial, une chambre pour vous, une pour le bébé et une chambre d'amis ! Et il est meublé ?", 'Tuyệt, một phòng cho hai bạn, một phòng cho bé và một phòng cho khách! Nhà có sẵn đồ không?'],
        ['Nicolas', "Oui, il est meublé, avec des armoires, un bureau et des lits, mais les lits ne sont pas très confortables, je vais les changer. On va aussi peindre la salle de bains !", 'Có, đầy đủ tủ, bàn và giường, nhưng giường không êm lắm nên mình sẽ thay chúng. Bọn mình cũng sẽ sơn lại phòng tắm!'],
        ['Émilie', "Et la cuisine ? L'appartement est à quel étage ?", 'Còn bếp thì sao? Căn hộ ở tầng mấy?'],
        ['Nicolas', "La cuisine est tout équipée : frigo, four, cuisinière et lave-vaisselle. On est au 3e étage avec ascenseur. Tu viens le visiter le mois prochain ?", 'Bếp đủ cả: tủ lạnh, lò nướng, bếp nấu và máy rửa bát. Bọn mình ở tầng 3 có thang máy. Tháng tới cậu sang thăm nhà nhé?'],
      ],
      q: [
        { q: 'Nicolas est :', o: ['propriétaire de la maison.', "locataire d'un appartement.", "gardien d'un immeuble."], a: 1, w: 'On a loué un appartement → thuê nhà (locataire).' },
        { k: 'bo', q: "Complétez l'état des lieux de Nicolas.", d: [['Nombre de pièces : ___', '5', ['cinq']], ['Superficie : ___ m²', '110'], ['Étage : ___e', '3', ['troisième']], ['Ascenseur : ___ (oui/non)', 'oui']], w: 'Căn hộ 110 m², 5 phòng, tầng 3, có thang máy.' },
        { k: 'nhom', q: 'Các đồ này ở phòng nào trong nhà Nicolas?', nhom: ['Dans la chambre', 'Dans la cuisine'], o: [['un lit', 0], ['une armoire', 0], ['un bureau', 0], ['un four', 1], ['un frigo', 1], ['un lave-vaisselle', 1]], w: 'Tủ lạnh, lò nướng, máy rửa bát thuộc đồ gia dụng nhà bếp (électroménager).' },
      ],
    },
    {
      id: 'B',
      anh: 'B',
      t: 'Idées de déco ?',
      vi: 'Damien xin ý tưởng trang trí phòng khách trên trang web nội thất',
      p: 106,
      l: [
        ['Damien', "Bonjour ! J'aménage mon salon et je cherche des idées. Pouvez-vous décrire vos meubles et votre décoration ? Merci !", 'Xin chào! Mình đang bày trí phòng khách và tìm ý tưởng. Các bạn có thể tả đồ đạc và cách trang trí phòng khách nhà mình không? Cảm ơn!'],
        ['Julie', "Mon salon est simple, en noir et blanc. Entre le canapé et la télé, il y a une table basse, et mes DVD sont sous la télé. Derrière le canapé, il y a une table ronde avec quatre chaises. À gauche du canapé, il y a une plante et une lampe, et une petite bibliothèque à côté de la porte.", 'Phòng khách nhà mình đơn giản, tông đen trắng. Giữa sofa và ti vi có bàn trà, đĩa DVD để dưới ti vi. Sau sofa có bàn tròn và bốn ghế. Bên trái sofa có chậu cây và đèn, còn giá sách nhỏ ở cạnh cửa.'],
        ['Djam', "Salut ! Chez moi, il y a un grand aquarium en face de la fenêtre. Mon canapé est à droite de la cheminée, avec deux fauteuils et une table basse devant. Sur les étagères de la bibliothèque, je range des souvenirs de voyage, et il y a des tableaux sur les murs !", 'Chào bạn! Nhà mình có bể cá lớn đối diện cửa sổ. Sofa ở bên phải lò sưởi, có hai ghế bành và bàn trà ở phía trước. Trên kệ tủ sách mình bày đồ kỷ niệm du lịch, còn trên tường treo tranh!'],
      ],
      q: [
        { q: 'Que demande Damien sur le site ?', o: ['un appartement à louer', 'des idées de décoration pour son salon', 'le numéro d’un plombier'], a: 1, w: 'Déco = décoration.' },
        { k: 'nhom', q: 'Vrai ou faux ?', nhom: ['Vrai', 'Faux'], o: [['Le salon de Julie est bleu.', 1], ['Il y a une cheminée chez Djam.', 0], ['Chez Julie, la plante est à gauche du canapé.', 0], ['Julie et Djam ont tous les deux une bibliothèque.', 0]], w: 'Phòng của Julie tông đen trắng (noir et blanc).' },
        { k: 'nhom', q: 'Phân loại đồ nội thất (Meubles) và đồ trang trí (Objets).', nhom: ['Meubles', 'Objets'], o: [['un canapé', 0], ['une table basse', 0], ['un fauteuil', 0], ['une lampe', 1], ['un aquarium', 1], ['un tableau', 1]], w: 'Meubles là đồ gỗ/nội thất lớn; objets là vật trang trí.' },
      ],
    },
    {
      id: 'C',
      anh: 'C',
      t: 'Au Salon Maison et Objet',
      vi: 'Phóng sự tại hội chợ nội thất Maison et Objet ở Paris (Video 7)',
      p: 108,
      l: [
        ['Voix off', "Bienvenue au Salon Maison et Objet ! Ici, on cherche l'objet original : par exemple un fauteuil qui ressemble à un tableau, ou des meubles modulables à monter soi-même.", 'Chào mừng đến hội chợ Maison et Objet! Ở đây người ta tìm món đồ độc đáo: ví dụ ghế bành trông như bức tranh, hay nội thất lắp ghép tự ráp.'],
        ['Voix off', "Pour gagner de la place dans un petit appartement, un bureau peut se transformer en banc ! Et cette enceinte bluetooth made in France s'emporte sur la terrasse ou dans le jardin.", 'Để tiết kiệm chỗ trong căn hộ nhỏ, bàn làm việc có thể biến thành ghế băng! Còn chiếc loa bluetooth sản xuất tại Pháp này có thể mang ra sân thượng hay vườn.'],
        ['Voix off', "En France, un ménage dépense en moyenne 330 euros par an pour meubler et décorer son logement.", 'Ở Pháp, một hộ gia đình chi trung bình 330 euro mỗi năm để mua sắm nội thất và trang trí nhà.'],
      ],
      q: [
        { q: 'Pourquoi les visiteurs viennent-ils au Salon Maison et Objet ?', o: ['pour louer une chambre', 'pour découvrir des idées de décoration originales', 'pour vendre de vieux livres'], a: 1, w: 'Salon ở đây nghĩa là hội chợ triển lãm.' },
        { k: 'bo', q: 'Complétez avec les informations du reportage.', d: [['Un bureau peut se transformer en ___.', 'banc'], ['En France, une famille dépense environ ___ euros par an pour se meubler.', '330']], w: 'Gagner de la place: tiết kiệm diện tích.' },
      ],
    },
    {
      id: 'D',
      anh: 'D',
      t: 'Profession : designers !',
      vi: 'Giới thiệu ba nhà thiết kế nội thất đương đại nói tiếng Pháp',
      p: 109,
      l: [
        ['Matali Crasset (France)', "Designer française très connue, elle crée des meubles modulables et contemporains pour la vie de tous les jours.", 'Nhà thiết kế nổi tiếng người Pháp, cô sáng tạo đồ nội thất linh hoạt, đương đại cho đời sống hằng ngày.'],
        ["Ousmane M'Baye (Sénégal)", "À Dakar, il fabrique des commodes et des chaises originales en métal recyclé, très colorées.", 'Tại Dakar, ông chế tác tủ ngăn kéo và ghế độc đáo từ kim loại tái chế đầy màu sắc.'],
        ['Andreas Vogler (Suisse)', "Architecte et designer suisse, il imagine des objets futuristes et pratiques pour gagner de la place.", 'Kiến trúc sư kiêm nhà thiết kế người Thụy Sĩ, ông lên ý tưởng những món đồ hiện đại và tiện ích để tiết kiệm không gian.'],
      ],
      q: [
        { k: 'ghep', q: 'Associez chaque designer à son pays.', cap: [['Matali Crasset', 'France'], ["Ousmane M'Baye", 'Sénégal'], ['Andreas Vogler', 'Suisse']], w: 'Ba gương mặt tiêu biểu của cộng đồng Pháp ngữ.' },
      ],
    },
    {
      id: 'E',
      anh: 'E',
      t: "Règlement intérieur de l'immeuble",
      vi: 'Bảng nội quy dán ở sảnh chung cư tại Pháp',
      p: 110,
      l: [
        ['Règles 1–3', "1. Interdiction de laisser la porte d'entrée ouverte. 2. Défense de bloquer les portes de l'ascenseur. 3. Les enfants de moins de 8 ans ne peuvent pas prendre l'ascenseur seuls.", '1. Cấm để mở cửa ra vào chính. 2. Cấm chặn cửa thang máy. 3. Trẻ dưới 8 tuổi không được đi thang máy một mình.'],
        ['Règles 4–5', "4. Il est interdit de fumer dans les parties communes. 5. Merci de mettre vos poubelles dans le local à poubelles au rez-de-chaussée. Ne pas laisser de déchets par terre.", '4. Cấm hút thuốc ở khu vực chung. 5. Xin để rác trong phòng rác ở tầng trệt. Không vứt rác ra sàn.'],
        ['Règles 6–7', "6. Prière de trier vos déchets. 7. Respectez vos voisins : évitez de faire du bruit entre 22 h et 7 h du matin.", '6. Xin vui lòng phân loại rác. 7. Tôn trọng hàng xóm: tránh gây tiếng ồn từ 22 giờ đến 7 giờ sáng.'],
      ],
      q: [
        { q: 'À quoi sert ce document ?', o: ['à vendre un appartement', "à donner les règles de l'immeuble", 'à inviter les voisins'], a: 1, w: 'Le règlement intérieur: nội quy.' },
        { k: 'nhom', q: 'Vrai ou faux ?', nhom: ['Vrai', 'Faux'], o: [['Un enfant de 5 ans peut prendre l’ascenseur seul.', 1], ['On peut laisser la porte ouverte la journée.', 1], ['On peut faire un peu de bruit à 19 h.', 0], ['On peut fumer dans le couloir.', 1]], w: 'Khung giờ cấm ồn là từ 22 h đến 7 h sáng.' },
      ],
    },
    {
      id: 'F',
      t: 'Chers voisins…',
      vi: 'Tờ giấy nhắn Alexandra dán ở sảnh báo trước buổi tiệc sinh nhật 30 tuổi',
      p: 111,
      l: [
        ['Alexandra (6e étage)', "Chers voisins, samedi soir je fête mes 30 ans dans mon appartement au 6e étage. J'invite des amis et il va peut-être y avoir un peu de bruit.", 'Thưa các hàng xóm thân mến, tối thứ Bảy tôi tổ chức sinh nhật 30 tuổi tại căn hộ tầng 6. Tôi mời bạn bè nên có thể sẽ hơi ồn một chút.'],
        ['Alexandra', "Veuillez m'excuser par avance ! Si vous voulez passer boire un verre, vous êtes les bienvenus. Merci de votre compréhension !", 'Xin vui lòng thứ lỗi trước! Nếu mọi người muốn ghé qua uống một ly thì rất hoan nghênh ạ. Cảm ơn sự thông cảm của quý vị!'],
      ],
      q: [
        { q: 'Pourquoi Alexandra écrit-elle ce message ?', o: ['pour vendre des meubles', "pour prévenir d'une fête et s'excuser du bruit", 'pour chercher un gardien'], a: 1, w: 'Ở Pháp, dán giấy xin lỗi trước ở sảnh là phép lịch sự rất quen thuộc.' },
      ],
    },
    {
      id: 'G',
      anh: 'G',
      t: 'Problèmes à la maison',
      vi: 'Ba tình huống gọi thợ ống nước, thợ điện và thợ khóa (CD 81)',
      p: 112,
      l: [
        ['Dialogue 1 (Cuisine)', "Le plombier : Bonjour madame, je viens pour la fuite d'eau. – La femme : Entrez, c'est dans la cuisine, j'y passe beaucoup de temps ! Le robinet fuit. – Le plombier : Je vais chercher mes outils chez moi, j'y vais tout de suite et je répare aujourd'hui !", 'Thợ ống nước: Chào bà, tôi đến sửa chỗ rò nước. – Người phụ nữ: Mời vào, ở trong bếp, tôi ở đó suốt! Vòi nước bị rỉ. – Thợ: Tôi về nhà lấy đồ nghề, tôi đi ngay rồi sửa luôn hôm nay!'],
        ['Dialogue 2 (Salle de bains)', "L'homme : Il n'y a plus de lumière dans la salle de bains, j'y prends mes douches dans le noir ! – L'électricien : Voyons… L'ampoule est cassée ! Mettez une ampoule neuve, ça va marcher !", 'Người đàn ông: Phòng tắm mất điện rồi, tôi tắm ở đó trong bóng tối! – Thợ điện: Xem nào… Bóng đèn bị vỡ rồi! Thay bóng mới là sáng ngay!'],
        ['Dialogue 3 (Entrée)', "La femme : Je voudrais changer la serrure de la porte d'entrée, elle ne fonctionne pas bien. – Le serrurier : C'est vrai. Je vais acheter une nouvelle serrure au magasin et Martin va l'installer. On y va !", 'Người phụ nữ: Tôi muốn thay ổ khóa cửa chính, nó không chạy tốt. – Thợ khóa: Đúng thật. Tôi đi mua ổ khóa mới ở cửa hàng rồi Martin sẽ lắp. Đi thôi!'],
      ],
      q: [
        { k: 'ghep', q: 'Qui appeler pour chaque problème ?', cap: [["Une fuite d'eau dans la cuisine", 'le plombier'], ['Plus de lumière dans la salle de bains', "l'électricien"], ['Une serrure cassée sur la porte', 'le serrurier']], w: 'Ghi nhớ 3 nghề thợ sửa nhà cơ bản.' },
        { k: 'ghep', q: 'Dans le dialogue, que remplace le pronom « y » ?', cap: [["J'y passe beaucoup de temps.", 'dans la cuisine'], ["J'y vais tout de suite.", 'chez moi'], ["J'y prends mes douches.", 'dans la salle de bains'], ['On y va !', 'au magasin']], w: 'Đại từ y thay thế cho nơi chốn đã nhắc tới.' },
      ],
    },
    {
      id: 'M',
      ten: 'Bài nghe sách bài tập',
      t: 'Madame Brousse loue sa maison',
      vi: 'Cuộc gọi hỏi thuê ngôi nhà 150 m² của bà Brousse (Sách bài tập tr. 71, Piste 49)',
      p: 'sách bài tập tr. 71',
      l: [
        ['Mme Brousse', "Bonjour, je loue ma maison parce que je déménage à Paris. Elle fait 150 m² avec cinq pièces : au rez-de-chaussée, la cuisine équipée et le salon.", 'Xin chào, tôi cho thuê nhà vì sắp chuyển lên Paris. Nhà rộng 150 m², năm phòng: tầng trệt có bếp đủ đồ và phòng khách.'],
        ['Mme Brousse', "À l'étage, il y a trois chambres et la salle de bains… mais il y a une petite fuite, j'attends le plombier ! Devant la maison, il y a un grand jardin. Il est interdit de faire du bruit après 22 h. Le loyer est de 1 000 euros par mois.", 'Trên lầu có ba phòng ngủ và phòng tắm… nhưng có chỗ rò nước nhỏ, tôi đang chờ thợ! Trước nhà có vườn lớn. Cấm làm ồn sau 22 giờ. Giá thuê 1 000 euro một tháng.'],
      ],
      q: [
        { k: 'bo', q: 'Notez les informations sur la maison (Piste 49).', d: [['Superficie : ___ m²', '150'], ['Nombre de pièces : ___', '5', ['cinq']], ['Problème dans la salle de bains : une ___', 'fuite'], ['Interdit de faire du bruit après ___ h', '22']], w: 'Nghe piste 49 để kiểm tra chi tiết.' },
      ],
    },
    {
      id: 'N',
      ten: 'Bài nghe DELF',
      t: 'Message de Monsieur Lesage',
      vi: 'Chủ nhà để lại tin nhắn báo thông tin căn hộ (Sách bài tập tr. 72, Piste 50)',
      p: 'sách bài tập tr. 72',
      l: [
        ['M. Lesage', "Bonjour, ici Monsieur Lesage, le propriétaire. L'appartement fait 68 m² : un grand salon, une cuisine équipée, une petite salle de bains, une chambre et un petit bureau.", 'Xin chào, tôi là ông Lesage, chủ nhà. Căn hộ rộng 68 m²: phòng khách lớn, bếp đủ thiết bị, phòng tắm nhỏ, một phòng ngủ và một phòng làm việc nhỏ.'],
        ['M. Lesage', "Il est au 5e étage sans ascenseur. On peut faire une visite mardi soir. Appelez-moi au 03 20 55 59 12 pour confirmer !", 'Căn hộ ở tầng 5 không thang máy. Ta có thể xem nhà tối thứ Ba. Gọi cho tôi số 03 20 55 59 12 để xác nhận nhé!'],
      ],
      q: [
        { k: 'bo', q: 'Complétez la fiche DELF (Piste 50).', d: [['Superficie : ___ m²', '68'], ['Étage : ___e sans ascenseur', '5', ['cinquième']], ['Jour de la visite : ___ soir', 'mardi'], ['Téléphone : 03 20 55 59 ___', '12']], w: 'Dạng bài nghe số điện thoại và thông số căn hộ rất hay ra trong DELF A1.' },
      ],
    },
  ],

  gram: [
    {
      n: "Les pronoms COD (le, la, l', les)",
      vi: 'Đại từ bổ ngữ trực tiếp thay thế danh từ để tránh lặp (tr. 105)',
      tb: [
        ['Danh từ cần thay', 'Đại từ COD', 'Ví dụ'],
        ['Giống đực số ít', 'le', "Cet appartement, je vais le visiter."],
        ['Giống cái số ít', 'la', 'La salle de bains, on va la peindre.'],
        ['Trước nguyên âm / h câm', "l'", "L'appartement ? Je l'adore !"],
        ['Số nhiều (đực & cái)', 'les', 'Les lits ? Je vais les changer.'],
      ],
      p: [
        'Bổ ngữ trực tiếp (COD) đi thẳng sau động từ, KHÔNG có giới từ à hay de ở giữa.',
        'Vị trí: đặt TRƯỚC động từ đã chia (Je le vois). Nếu có động từ nguyên thể đi sau (aller, vouloir, pouvoir…), đặt TRƯỚC động từ nguyên thể: Je vais le visiter.',
        'Phủ định bọc quanh khối [COD + động từ]: Je ne les connais pas.',
      ],
      ex: [
        ['Voici mes clés. Tu les vois ?', 'Chìa khóa của mình đây. Cậu thấy chúng không?'],
        ['La cuisine est vieille, nous allons la changer.', 'Nhà bếp cũ rồi, chúng mình sẽ thay nó.'],
      ],
      loi: ['Je vais visiter le.', 'Je vais le visiter.', 'Đại từ COD luôn đứng ngay trước động từ nguyên thể (le visiter).'],
    },
    {
      n: 'Les prépositions de lieu (2)',
      vi: 'Giới từ chỉ vị trí đồ vật trong không gian (tr. 106)',
      tb: [
        ['Cặp đối lập / Nhóm', 'Nghĩa tiếng Việt', 'Ví dụ'],
        ['sur ≠ sous', 'ở trên ≠ ở dưới', 'La tasse est sur la table. Le chat est sous le lit.'],
        ['devant ≠ derrière', 'phía trước ≠ phía sau', 'La table basse est devant le canapé.'],
        ['à gauche de ≠ à droite de', 'bên trái ≠ bên phải', 'La plante est à gauche du canapé.'],
        ['à côté de · en face de · entre', 'bên cạnh · đối diện · ở giữa', 'Le canapé est entre la lampe et la fenêtre.'],
      ],
      p: [
        'Các cụm kết thúc bằng de phải hợp âm với mạo từ xác định: de + le = du, de + les = des (à droite du mur, en face des étagères).',
        'Entre dùng giữa 2 vật trở lên (entre A et B), không thêm de.',
      ],
      ex: [
        ["L'aquarium est en face de la fenêtre.", 'Bể cá ở đối diện cửa sổ.'],
        ['Le fauteuil est à côté du canapé.', 'Ghế bành ở bên cạnh ghế sofa.'],
      ],
      loi: ['à droite de le mur', 'à droite du mur', 'De + le luôn rút gọn thành du.'],
    },
    {
      n: "L'obligation et l'interdiction (1)",
      vi: 'Diễn đạt yêu cầu và lệnh cấm trên biển báo, nội quy (tr. 111)',
      tb: [
        ['Mục đích', 'Cấu trúc + Nguyên thể (Infinitif)', 'Ví dụ'],
        ['Lệnh cấm', 'Il est interdit de / Interdiction de / Défense de + V', 'Défense de fumer.'],
        ['Lệnh cấm ngắn gọn', 'Ne pas + V nguyên thể', 'Ne pas laisser de déchets par terre.'],
        ['Yêu cầu lịch sự (văn bản)', 'Merci de / Prière de + V nguyên thể', 'Merci de trier vos déchets.'],
        ['Mệnh lệnh (Impératif)', 'V chia ở ngôi vous / tu (không chủ ngữ)', 'Évitez de faire du bruit ! / Respectez vos voisins !'],
      ],
      p: [
        'Prière de và Merci de dùng chủ yếu trong thông báo viết, nội quy lịch sự.',
        'Với Ne pas + động từ nguyên thể, cả hai chữ ne pas đứng LIỀN NHAU trước động từ: Ne pas bloquer la porte.',
      ],
      ex: [
        ['Il est interdit de faire du bruit après 22 h.', 'Cấm gây tiếng ồn sau 22 giờ.'],
        ['Prière de fermer la porte d’entrée.', 'Xin vui lòng đóng cửa chính.'],
      ],
      loi: ['Ne fumer pas ici.', 'Ne pas fumer ici.', 'Trước động từ nguyên thể, ne và pas đứng liền nhau ở phía trước.'],
    },
    {
      n: 'Le pronom y',
      vi: 'Đại từ y thay thế nơi chốn (tr. 112)',
      tb: [
        ['Cụm chỉ nơi chốn (à, dans, sur, chez, en…)', 'Thay bằng y', 'Ví dụ'],
        ['Je passe du temps dans la cuisine.', "J'y passe du temps.", 'Tôi dành thời gian ở đó.'],
        ['Il va chez lui.', 'Il y va.', 'Anh ấy về đó.'],
        ['Je range mes livres dans l’armoire.', "J'y range mes livres.", 'Tôi cất sách vào đó.'],
        ['Phủ định', "ne + y + động từ + pas", "Je n'y dors pas."],
      ],
      p: [
        'Đại từ y thay cho nơi chốn đã được nhắc trước (giới từ à, dans, chez, sur, en…).',
        'Vị trí giống COD: đặt TRƯỚC động từ chia (J’y habite), hoặc TRƯỚC động từ nguyên thể (Je vais y acheter une table).',
        'Đọc nối mượt khi động từ bắt đầu bằng nguyên âm: j’y vais, on y va !',
      ],
      ex: [
        ['La salle de bains ? J’y prends ma douche.', 'Phòng tắm à? Mình tắm ở đó.'],
        ['Tu vas au magasin ? – Oui, j’y vais maintenant.', 'Cậu ra cửa hàng à? – Ừ, mình ra đó ngay đây.'],
      ],
      loi: ['Je vais y.', "J'y vais.", 'Đại từ y luôn đứng trước động từ.'],
    },
  ],

  phon: [
    {
      t: 'Hai phụ âm [f] và [v] (tr. 108)',
      p: 'Đặt răng cửa trên chạm nhẹ môi dưới. Âm [f] (f, ff, ph: four, difficile, pharmacie) KHÔNG rung cổ họng (vô thanh). Âm [v] (v: vous, télévision, vendredi) CÓ rung cổ họng (hữu thanh).',
      l: [
        ['fou / vous', 'Đặt tay lên cổ: [v] rung, [f] không rung', 77],
        ['je fais / je vais · ils font / ils vont · vos / faux · le feu / le feu · le verre / le verre · sportive / sportif', 'Phân biệt cặp giống hay khác', 78],
        ["Mon four est très perfectionné, il est difficile à utiliser. / Il y a une télévision dans mon nouvel appartement. / Sophie habite en face de la pharmacie. / Je vais venir te voir vendredi.", 'Tìm [f] và [v] trong từng câu', 79],
        ['Luyện nghe và nhắc lại các câu có [f] và [v]', 'Nhớ: ph luôn đọc là [f]', 80],
      ],
    },
    {
      t: 'Hai phụ âm [b] và [v] (tr. 114)',
      p: 'Âm [b] (viết b: beau, bains, plombier) mím chặt hai môi rồi bật ra. Âm [v] (viết v: vos, travaille, ouverte) răng trên chạm nhẹ môi dưới và đẩy hơi đều.',
      l: [
        ['beau / vos', 'Hai môi bật ra [b] ≠ răng chạm môi dưới [v]', 82],
        ["Il travaille en Afrique. / Je suis dans la salle de bains. / Le plombier répare la fuite. / La porte d'entrée est ouverte.", 'Nghe và phân biệt [b] với [v]', 83],
        ["Valérie va vivre à Vanves. / Benoît boit une boisson dans la bibliothèque. / Yvonne veut vendre vos livres. / Bernard fabrique des meubles pour les habitants de l'immeuble.", 'Câu xoắn lưỡi luyện bật rõ [b] và [v]', 84],
      ],
    },
  ],

  tro: {
    ochu: {
      t: [
        ['salon', 7, 7, 'd', 'Phòng khách'],
        ['meuble', 3, 9, 'n', 'Đồ nội thất (bàn, ghế, tủ…)'],
        ['armoire', 4, 3, 'd', 'Tủ quần áo'],
        ['cuisine', 2, 11, 'n', 'Nhà bếp'],
        ['lampe', 2, 5, 'n', 'Cái đèn'],
        ['canape', 3, 3, 'n', 'Ghế sofa'],
        ['etage', 6, 1, 'd', 'Tầng lầu trong chung cư'],
        ['loyer', 8, 0, 'd', 'Tiền thuê nhà hằng tháng'],
        ['voisin', 0, 7, 'n', 'Hàng xóm'],
        ['chambre', 0, 1, 'n', 'Phòng ngủ'],
      ],
    },
    tim: {
      luoi: ['NNPGROVNTGL', 'ROVNBSALONP', 'RVCZBCLEGVE', 'OOHLMZBGSPN', 'RIAARTMVMLO', 'MSMERNLAGTG', 'OIBNTMLOTOL', 'GNRZPAOZYMB', 'ZZELMBGIVEZ', 'NCUISINEROR', 'MVGBUREAUEO'],
      tu: ['cuisine', 'salon', 'chambre', 'bureau', 'armoire', 'lampe', 'etage', 'loyer', 'voisin', 'cle'],
    },
    do: {
      l: [
        ['On y range la nourriture au froid dans la cuisine.', 'Dùng để giữ đồ ăn lạnh trong bếp.', 'frigo'],
        ["On l'appelle quand il y a une fuite d'eau.", 'Gọi người này khi có rò rỉ nước.', 'plombier'],
        ["On l'utilise pour ouvrir la porte d'entrée.", 'Dùng cái này để mở cửa ra vào.', 'clé'],
        ["C'est l'étage 0 d'un immeuble en France.", 'Tầng số 0 của một tòa nhà ở Pháp.', 'rez-de-chaussée'],
        ['On y range ses vêtements dans la chambre.', 'Cất quần áo vào trong này ở phòng ngủ.', 'armoire'],
      ],
    },
  },

  qz: [
    /* chặng 1 */
    { c: 1, id: '1a', k: 'bo', q: "Thay phần gạch chân bằng đại từ COD (le, la, l', les).", d: [["J'adore cet appartement. → Je ___'adore.", 'l'], ['Je vais visiter la maison. → Je vais ___ visiter.', 'la'], ['Je vais changer les lits. → Je vais ___ changer.', 'les'], ['Tu connais le propriétaire ? → Tu ___ connais ?', 'le'], ['Nous appelons nos voisins. → Nous ___ appelons.', 'les']], w: 'Le (đực), la (cái), l’ (trước nguyên âm/h câm), les (số nhiều).' },
    { c: 1, id: '1b', k: 'chon', q: '« Tôi sẽ sơn phòng tắm » dùng COD là:', o: ['Je vais peindre la.', 'Je la vais peindre.', 'Je vais la peindre.'], a: 2, w: 'Với futur proche (aller + V), COD đứng ngay trước động từ nguyên thể.' },
    { c: 1, id: '1c', k: 'xep', q: 'Căn hộ ở tầng 3 có thang máy.', o: ['au 3e étage', 'avec', "L'appartement", 'ascenseur.', 'est'], s: "L'appartement est au 3e étage avec ascenseur.", w: 'Au + số thứ tự + étage.' },
    { c: 1, id: '1d', k: 'loi', o: ['Je', 'cherche', 'mes clés,', 'vous', 'le', 'voyez ?'], a: 4, sua: 'Je cherche mes clés, vous les voyez ?', w: 'Mes clés là số nhiều nên dùng les.' },
    { c: 1, id: '1e', k: 'ghep', q: 'Nối từ vựng nhà ở với nghĩa.', cap: [['le locataire', 'người thuê nhà'], ['le propriétaire', 'chủ nhà'], ['la superficie', 'diện tích'], ['meublé', 'có sẵn nội thất'], ['déménager', 'chuyển nhà đi']], w: 'Phân biệt déménager (chuyển đi) và emménager (dọn vào).' },

    /* chặng 2 */
    { c: 2, id: '2a', k: 'ghep', q: 'Nối cặp giới từ đối nghĩa.', cap: [['sur', 'sous'], ['devant', 'derrière'], ['à gauche de', 'à droite de']], w: 'Nhớ hợp âm: à droite du, à gauche des.' },
    { c: 2, id: '2b', k: 'bo', q: 'Điền giới từ đúng (sur, sous, devant, entre, à côté du).', d: [['Le chat dort ___ le lit. (dưới)', 'sous'], ['La lampe est ___ la table de nuit. (trên)', 'sur'], ['La table basse est ___ le canapé et la télé. (giữa)', 'entre'], ['Le fauteuil est ___ canapé. (bên cạnh cái)', 'à côté du'], ['Je suis assis ___ la télévision. (trước)', 'devant']], w: 'De + le = du.' },
    { c: 2, id: '2c', k: 'nhom', q: 'Đồ này thường nằm ở phòng nào?', nhom: ['La chambre', 'La cuisine', 'Le salon'], o: [['le lit', 0], ["l'armoire", 0], ['le frigo', 1], ['le lave-vaisselle', 1], ['le four', 1], ['le canapé', 2], ['la table basse', 2]], w: 'Mỗi phòng gắn với nhóm đồ đặc trưng.' },
    { c: 2, id: '2d', k: 'xep', q: 'Bể cá ở đối diện cửa sổ.', o: ['en face', "L'aquarium", 'de la fenêtre.', 'est'], s: "L'aquarium est en face de la fenêtre.", w: 'En face de + danh từ.' },
    { c: 2, id: '2e', k: 'loi', o: ['Le', 'canapé', 'est', 'à gauche', 'de le', 'mur.'], a: 4, sua: 'Le canapé est à gauche du mur.', w: 'Không bao giờ viết “de le”, phải rút gọn thành du.' },

    /* chặng 3 */
    { c: 3, id: '3a', k: 'nhom', q: 'Từ này chứa âm [f] hay [v] ?', nhom: ['[f]', '[v]'], o: [['four', 0], ['télévision', 1], ['pharmacie', 0], ['vendredi', 1], ['difficile', 0], ['voir', 1], ['fenêtre', 0], ['voisin', 1]], w: 'f, ff, ph → [f]; v → [v].' },
    { c: 3, id: '3b', k: 'chon', q: 'Chữ « ph » trong pharmacie, Sophie đọc là:', o: ['[p]', '[f]', '[v]'], a: 1, w: 'Ph luôn đọc là [f].' },
    { c: 3, id: '3c', k: 'xep', q: 'Bàn làm việc này giúp tiết kiệm chỗ.', o: ['de la place.', 'gagner', 'Ce bureau', 'permet de'], s: 'Ce bureau permet de gagner de la place.', w: 'Gagner de la place: tiết kiệm diện tích.' },
    { c: 3, id: '3d', k: 'dien', q: 'Il crée des meubles originaux : c’est un ___.', a: 'designer', w: 'Un designer / une designer.' },
    { c: 3, id: '3e', k: 'loi', o: ['Ce', 'fauteuil', 'est', 'très', 'originale.'], a: 4, sua: 'Ce fauteuil est très original.', w: 'Fauteuil là giống đực nên dùng original.' },

    /* chặng 4 */
    { c: 4, id: '4a', k: 'nhom', q: 'Đây là Lệnh cấm (Interdiction) hay Yêu cầu lịch sự (Obligation / Demande) ?', nhom: ['Interdiction', 'Obligation / Demande'], o: [['Défense de fumer.', 0], ['Merci de trier vos déchets.', 1], ['Ne pas bloquer la porte.', 0], ['Prière de respecter le silence.', 1], ['Il est interdit de faire du bruit.', 0], ['Évitez de laisser la porte ouverte.', 1]], w: 'Défense / Interdiction / Ne pas = cấm; Merci de / Prière de / Mệnh lệnh = yêu cầu.' },
    { c: 4, id: '4b', k: 'bo', q: 'Hoàn thành biển báo nội quy.', d: [['___ de fumer dans les parties communes. (Cấm)', 'Défense', ['Interdiction']], ['___ de trier vos déchets. (Xin vui lòng)', 'Prière', ['Merci']], ['Ne ___ laisser de poubelles dans le couloir.', 'pas'], ['Il est ___ de faire du bruit après 22 h.', 'interdit']], w: 'Sau de luôn là động từ nguyên thể.' },
    { c: 4, id: '4c', k: 'xep', q: 'Xin lỗi quý vị trước vì tiếng ồn.', o: ["m'excuser", 'par avance', 'Veuillez', 'pour le bruit.'], s: "Veuillez m'excuser par avance pour le bruit.", w: 'Veuillez + V nguyên thể là cách nói cực kỳ lịch sự trong văn viết.' },
    { c: 4, id: '4d', k: 'loi', o: ['Ne', 'fumer', 'pas', 'dans', "l'escalier."], a: 2, sua: "Ne pas fumer dans l'escalier.", w: 'Với động từ nguyên thể, ne pas đặt liền nhau phía trước.' },
    { c: 4, id: '4e', k: 'ghep', q: 'Nối bộ phận chung cư với nghĩa.', cap: [['le rez-de-chaussée', 'tầng trệt'], ['les parties communes', 'khu vực chung'], ['le local à poubelles', 'phòng để rác'], ['la boîte aux lettres', 'hòm thư'], ['le gardien', 'người gác cổng']], w: 'Từ vựng cốt lõi khi thuê chung cư ở Pháp.' },

    /* chặng 5 */
    { c: 5, id: '5a', k: 'bo', q: 'Thay nơi chốn bằng đại từ y.', d: [['Je vais à la cuisine. → J’___ vais.', 'y'], ['Nous dormons dans cette chambre. → Nous ___ dormons.', 'y'], ['Il ne range pas ses livres dans l’armoire. → Il n’___ range pas ses livres.', 'y'], ['Tu habites à Lyon ? → Oui, j’___ habite.', 'y']], w: 'Y đứng trước động từ đã chia.' },
    { c: 5, id: '5b', k: 'chon', q: 'Vòi nước bếp bị rò rỉ. Bạn gọi ai?', o: ['le serrurier', "l'électricien", 'le plombier'], a: 2, w: 'Plombier sửa đường ống nước và vòi nước.' },
    { c: 5, id: '5c', k: 'xep', q: 'Không có đèn trong phòng tắm.', o: ['de lumière', 'la salle de bains.', "Il n'y a pas", 'dans'], s: "Il n'y a pas de lumière dans la salle de bains.", w: 'Sau phủ định il n’y a pas dùng de (không dùng de la).' },
    { c: 5, id: '5d', k: 'loi', o: ['Je', 'vais', 'y', 'dans', 'cinq', 'minutes.'], a: 2, sua: "J'y vais dans cinq minutes.", w: 'Y đứng trước động từ chia (vais), Je + y → J’y.' },
    { c: 5, id: '5e', k: 'noi', q: 'Gọi điện cho thợ khóa báo ổ khóa cửa chính bị hỏng và hẹn sửa hôm nay.', mau: "Bonjour monsieur, j'ai un problème avec la serrure de ma porte d'entrée. Elle est cassée, c'est très difficile d'ouvrir la porte. Vous pouvez venir la réparer aujourd'hui ?", vi: 'Chào anh, ổ khóa cửa chính nhà tôi gặp sự cố. Nó bị hỏng rồi, rất khó mở cửa. Hôm nay anh đến sửa giúp được không ạ?' },

    /* chặng 6 */
    { c: 6, id: '6a', k: 'nhom', q: 'Âm [b] hay âm [v] ?', nhom: ['[b]', '[v]'], o: [['bains', 0], ['voisin', 1], ['plombier', 0], ['ouverte', 1], ['bibliothèque', 0], ['vendre', 1], ['boisson', 0], ['vivre', 1]], w: '[b] mím hai môi; [v] răng trên chạm môi dưới.' },
    { c: 6, id: '6b', k: 'bo', q: 'Tổng ôn cả bài: điền le, la, les hoặc y.', d: [['Mon amie ? Je ___ vois demain.', 'la'], ['Mes voisins ? Je ne ___ connais pas.', 'les'], ['Tu dors dans cette chambre ? – Oui, j’___ dors.', 'y'], ['Cet appartement est grand, je vais ___ louer.', 'le']], w: 'COD thay vật/người trực tiếp; y thay nơi chốn.' },
    { c: 6, id: '6c', k: 'xep', q: 'Xin vui lòng giữ yên lặng sau 22 giờ.', o: ['le silence', 'de', 'respecter', 'Prière', 'après 22 h.'], s: 'Prière de respecter le silence après 22 h.', w: 'Prière de + nguyên thể.' },
    { c: 6, id: '6d', k: 'chon', q: 'Câu nào dùng đại từ y ĐÚNG với futur proche ?', o: ['Il y va acheter une table.', 'Il va y acheter une table.', 'Il va acheter y une table.'], a: 1, w: 'Trong futur proche (aller + V), đại từ y đứng ngay trước động từ nguyên thể (y acheter).' },
    { c: 6, id: '6e', k: 'loi', o: ['Mon', 'appartement', 'est', 'au', 'rez-de-chaussée', 'étage.'], a: 5, sua: 'Mon appartement est au rez-de-chaussée.', w: 'Au rez-de-chaussée đã mang nghĩa tầng trệt, không thêm étage.' },
    { c: 6, id: '6f', k: 'viet', q: 'Viết lời nhắn dán ở sảnh chung cư báo hàng xóm bạn tổ chức tiệc tân gia tối thứ Bảy và xin lỗi trước vì tiếng ồn (~40 từ).', mau: "Chers voisins, Samedi soir à 20 h, je fais une pendaison de crémaillère au 4e étage. J'invite quelques amis et il va peut-être y avoir un peu de bruit. Veuillez m'excuser par avance. Si vous voulez venir, vous êtes les bienvenus ! Merci de votre compréhension, Minh", vi: 'Thưa các hàng xóm, Tối thứ Bảy lúc 20 giờ tôi làm tiệc tân gia ở tầng 4. Tôi mời vài người bạn nên có thể sẽ hơi ồn. Xin vui lòng thứ lỗi trước. Mời mọi người sang chơi! Cảm ơn sự thông cảm, Minh' },

    /* ===== bài tập theo sách & sách bài tập ===== */
    { c: 1, sach: 1, id: 's105-4', k: 'bo', q: "Complétez avec un pronom COD : le, la, l', les.", d: [['Je cherche mes clés. Vous ___ voyez ?', 'les'], ["L'appartement est grand. Je vais ___ visiter.", 'le'], ["Voici le numéro du propriétaire. Tu ___'appelles ?", 'l'], ['Je ___ aime bien, ce sont des voisins agréables.', 'les'], ['La salle de bains est bleue. Tu veux ___ voir ?', 'la']], w: 'Xác định danh từ bị thay thế là đực, cái hay số nhiều.', src: 'Sách tr. 105, bài 4' },
    { c: 1, sach: 1, id: 'c63-1', k: 'bo', q: "Remplacez par le, la, l' ou les.", d: [["Aujourd'hui, j'installe l'armoire. → Aujourd'hui, je ___'installe.", 'l'], ["J'aime ma nouvelle table de nuit ! → Je ___'aime !", 'l'], ['Tu viens voir mes nouveaux meubles ? → Tu viens ___ voir ?', 'les'], ['Je vais peindre le bureau. → Je vais ___ peindre.', 'le'], ['Nous allons changer la cuisine. → Nous allons ___ changer.', 'la']], w: 'Trước nguyên âm (installe, aime) dùng l’.', src: 'Sách bài tập tr. 63, bài 1' },
    { c: 2, sach: 1, id: 's107-1', k: 'ghep', cd: 76, q: 'Écoutez les bruits (CD 76) et associez chaque son à la bonne pièce.', cap: [['Son a', 'le salon'], ['Son b', 'la chambre'], ['Son c', 'la cuisine'], ['Son d', 'la salle de bains']], w: 'Nghe tiếng động đặc trưng của từng phòng.', src: 'Sách tr. 107, bài 1' },
    { c: 2, sach: 1, id: 's107-4', k: 'bo', anh: '107', q: 'Lisez les définitions et trouvez le mot.', d: [['Elle se mesure en m² : la ___.', 'superficie'], ['On conserve la nourriture au froid dedans : le ___.', 'frigo', ['réfrigérateur']], ['On y range ses livres : la ___.', 'bibliothèque'], ['On y range ses vêtements : l’___.', 'armoire']], w: 'Đọc định nghĩa và ôn từ vựng tr. 107.', src: 'Sách tr. 107, bài 4' },
    { c: 2, sach: 1, id: 'c64-4', k: 'bo', ca: 44, q: 'Écoutez (Piste 44) et complétez le plan de la chambre.', d: [['À côté du lit, à gauche, il y a la table de ___.', 'nuit'], ['À droite, il y a le ___.', 'fauteuil'], ["L'___ se trouve en face du lit", 'armoire'], ['et le ___ à droite de l’armoire.', 'bureau']], w: 'Nghe piste 44 để xác định vị trí 5 món đồ trong phòng ngủ.', src: 'Sách bài tập tr. 64, bài 4' },
    { c: 3, sach: 1, id: 's108-1b', k: 'nhom', cd: 78, q: 'Écoutez (CD 78). Identiques ou différents ?', nhom: ['Identiques', 'Différents'], o: [['a. je fais / je vais', 1], ['b. ils font / ils vont', 1], ['c. vos / faux', 1], ['d. le feu / le feu', 0], ['e. le verre / le verre', 0], ['f. sportive / sportif', 1]], w: 'Chỉ cặp d và e giống hệt nhau.', src: 'Sách tr. 108, phát âm bài 1b' },
    { c: 3, sach: 1, id: 'c70-1', k: 'nhom', ca: 46, q: 'Écoutez (Piste 46). Dans chaque phrase, quels sons entendez-vous ?', nhom: ['[f] / [f]', '[v] / [f]'], o: [['a. superficie / famille', 0], ['b. lave-vaisselle / four', 1], ['c. télévision / fonctionne', 1], ['d. frigo / froid', 0], ['e. ouvrir / fenêtre', 1], ['f. fauteuil / confortable', 0]], w: 'Nghe thứ tự xuất hiện của [f] và [v] trong câu.', src: 'Sách bài tập tr. 70, phát âm bài 1' },
    { c: 4, sach: 1, id: 'c66-1', k: 'bo', q: "Complétez les règles avec : Évitez, Interdiction, Défense, Merci, Prière, Ne pas.", d: [["___ de prendre l'ascenseur.", 'Évitez'], ['___ de faire du bruit après 22 h.', 'Interdiction'], ["___ d'entrer dans les cuisines.", 'Défense'], ['___ de ne pas fumer dans le local à poubelles.', 'Merci'], ['___ de ne pas fermer la porte le soir.', 'Prière'], ['___ laisser les lumières allumées après 22 h.', 'Ne pas']], w: 'Mỗi cấu trúc dùng một lần.', src: 'Sách bài tập tr. 66, bài 1' },
    { c: 5, sach: 1, id: 's112-3', k: 'bo', q: 'Remplacez le lieu par le pronom y.', d: [['Tu es à la maison ? → Tu ___ es ?', 'y'], ["Il va acheter une ampoule au magasin. → Il va ___ acheter une ampoule.", 'y'], ["Je visite un appartement à Lyon. → J'___ visite un appartement.", 'y'], ['Il prépare une mousse dans la cuisine. → Il ___ prépare une mousse.', 'y']], w: 'Y thay cho à la maison, au magasin, à Lyon, dans la cuisine.', src: 'Sách tr. 112, bài 3' },
    { c: 5, sach: 1, id: 'c70-3', k: 'ghep', ca: 45, anh: '113', q: 'Écoutez les 3 messages (Piste 45). Quel professionnel parle ?', cap: [['Message 1 (problème de lumière)', "l'électricien"], ['Message 2 (porte difficile à ouvrir)', 'le serrurier'], ['Message 3 (ça fuit dans la salle de bains)', 'le plombier']], w: 'Nghe từ khóa lumière, porte, fuit.', src: 'Sách bài tập tr. 70, từ vựng bài 3' },
    { c: 6, sach: 1, id: 'c70-2', k: 'nhom', ca: 47, q: 'Écoutez (Piste 47). Les deux mots sont identiques ou différents ?', nhom: ['Identiques (=)', 'Différents (≠)'], o: [['a. vous / vous', 0], ['b. beau / vos', 1], ['c. viens / bien', 1], ['d. belle / belle', 0], ['e. bain / vingt', 1], ['f. va / bas', 1]], w: 'Cặp a và d giống nhau.', src: 'Sách bài tập tr. 70, phát âm bài 2' },
    { c: 6, sach: 1, id: 's114-e1', k: 'bo', q: "L'essentiel 1. Remplacez par le, la, l', les.", d: [['Mon amie ? Je ___ vois demain.', 'la'], ["Ma maison ? Je ___'aime beaucoup.", 'l'], ['Mes voisins ? Je ne ___ connais pas.', 'les'], ["Mon grand-père ? Je ___'écoute parler.", 'l']], w: 'Aimer, écouter bắt đầu bằng nguyên âm → l’.', src: "Sách tr. 114, L'essentiel 1" },
    { c: 6, sach: 1, id: 's114-e4', k: 'bo', q: "L'essentiel 4. Trouvez le mot.", d: [["Ils habitent à côté : ce sont mes ___.", 'voisins'], ["Ce document donne les règles de l'immeuble : le règlement ___.", 'intérieur'], ["Il vient quand je n'ai pas de lumière : l'___.", 'électricien'], ["C'est l'étage 0 en France : le ___.", 'rez-de-chaussée']], w: 'Ôn lại 4 từ khóa chính của bài.', src: "Sách tr. 114, L'essentiel 4" },
    { c: 6, sach: 1, id: 's116-det', k: 'bo', anh: '116', q: 'Détente : Le jeu des 7 erreurs (tr. 116). Điền từ còn thiếu khi so sánh hai ảnh phòng ngủ.', d: [['La ___ à gauche de la table de chevet a disparu.', 'plante'], ['Il y a trois oreillers sur le ___.', 'lit'], ['La ___ rouge à droite du lit est devenue verte.', 'lampe'], ['Il y a un ___ rouge par terre.', 'tapis']], w: 'So kỹ từng chi tiết giữa hai bức ảnh.', src: 'Sách tr. 116, Détente' },

    /* ===== bài kiểm tra Unité 7 (40 điểm = 8 bài x 5 câu) ===== */
    { c: 6, ktra: 1, id: 't1', k: 'bo', q: "1. Remplacez les mots par le, la, l' ou les.", d: [["Novak fait de la musique. Tu ___'entends ?", 'l'], ["Mes frères s'appellent Mathieu et Stéphane. Je ___ adore !", 'les'], ['La cuisinière ne fonctionne pas. Je vais ___ changer.', 'la'], ['Mon quartier est calme. Je ___ préfère à ton quartier.', 'le'], ["J'ai téléphoné aux propriétaires et je ___ vois demain.", 'les']], w: 'Kiểm tra giống/số của danh từ đứng trước.', src: 'Đề kiểm tra Unité 7 (Sách giáo viên tr. 170)' },
    { c: 6, ktra: 1, id: 't2', k: 'bo', q: '2. Complétez avec : entre, en face des, sur, derrière, à gauche de.', d: [['La chaise est à droite de la table donc la table est ___ la chaise.', 'à gauche de'], ['La table basse est ___ la télé et le canapé.', 'entre'], ['Mon livre est ___ la bibliothèque.', 'sur'], ['Pourquoi tu marches ___ moi ? Viens à côté de moi !', 'derrière'], ['Le professeur est assis ___ étudiants.', 'en face des']], w: 'En face des = en face de + les.', src: 'Đề kiểm tra Unité 7 (Sách giáo viên tr. 170)' },
    { c: 6, ktra: 1, id: 't3', k: 'nhom', q: "3. À l'université : Interdiction ou Obligation / demande ?", nhom: ['Interdictions', 'Obligations / demandes'], o: [['Défense de fumer.', 0], ['Merci d’utiliser les poubelles.', 1], ['Ne pas faire de bruit à la bibliothèque.', 0], ['Prière d’éteindre vos portables en cours.', 1], ['Payez vos frais avant le 15 septembre.', 1]], w: 'Câu 1 và 3 là cấm; 2, 4, 5 là yêu cầu.', src: 'Đề kiểm tra Unité 7 (Sách giáo viên tr. 170)' },
    { c: 6, ktra: 1, id: 't4', k: 'bo', q: '4. Remplacez le lieu par le pronom y (viết lại cả câu).', d: [['Je descends dans la rue.', "J'y descends."], ["Je vais à l'université tous les matins.", "J'y vais tous les matins."], ['Je passe souvent chez lui.', "J'y passe souvent."], ['Je mets une ampoule neuve dans mon salon.', "J'y mets une ampoule neuve."], ['Je pose mes clés sur la table.', "J'y pose mes clés."]], w: 'Je + y luôn rút gọn thành J’y.', src: 'Đề kiểm tra Unité 7 (Sách giáo viên tr. 170–171)' },
    { c: 6, ktra: 1, id: 't5', k: 'bo', q: "5. Chassez l'intrus.", d: [["le réfrigérateur, l'armoire, le lit, le bureau → ___", 'le réfrigérateur'], ['le frigo, le lave-vaisselle, la cuisine, le four → ___', 'la cuisine'], ['la fenêtre, le mur, la chaise, la cheminée → ___', 'la chaise'], ["le locataire, la cuisinière, le propriétaire, l'appartement → ___", 'la cuisinière'], ["la chambre, le salon, la salle de bains, l'étagère → ___", "l'étagère"]], w: 'Tách đồ điện bếp, tên phòng và đồ nội thất.', src: 'Đề kiểm tra Unité 7 (Sách giáo viên tr. 171)' },
    { c: 6, ktra: 1, id: 't6', k: 'bo', q: '6. Complétez avec : frigo, chaises, armoires, bibliothèque, table basse.', d: [['Dans ma cuisine, il y a quatre ___ et une table.', 'chaises'], ['Quand il rentre des courses, il met la nourriture dans son ___.', 'frigo'], ['Il range ses livres dans sa ___.', 'bibliothèque'], ['Il y a deux petites ___ dans sa salle de bains.', 'armoires'], ['Il y a une ___ dans mon salon.', 'table basse']], w: 'Chú ý số ít / số nhiều (quatre chaises, deux armoires).', src: 'Đề kiểm tra Unité 7 (Sách giáo viên tr. 171)' },
    { c: 6, ktra: 1, id: 't7', k: 'bo', q: '7. Choisissez le mot correct.', d: [["Le plombier répare (l'outil / la fuite d'eau / l'ascenseur) ___.", "la fuite d'eau"], ["L'électricien change (l'ampoule / la clé / le couloir) ___.", "l'ampoule"], ["Le serrurier répare (l'outil / l'escalier / la porte) ___.", 'la porte'], ["Le gardien met (le règlement intérieur / l'immeuble / la serrure) ___.", 'le règlement intérieur'], ['Mon voisin habite au même (étage / rez-de-chaussée / local) ___ que moi.', 'étage']], w: 'Mỗi thợ phụ trách một sự cố riêng.', src: 'Đề kiểm tra Unité 7 (Sách giáo viên tr. 171)' },
    { c: 6, ktra: 1, id: 't8', k: 'bo', q: "8. Complétez avec : couloir, ascenseur, clés, fuites d'eau, ampoule.", d: [["Les enfants de moins de 8 ans ne peuvent pas aller seuls dans l'___.", 'ascenseur'], ['Mes voisins mettent leurs poubelles dans le ___, c’est horrible !', 'couloir'], ['La gardienne répare les ___.', "fuites d'eau"], ["L'électricien a réparé l'___ dans l'entrée.", 'ampoule'], ["J'ai perdu mes ___. Elles sont où ?", 'clés']], w: 'Chú ý mạo từ l’ trước ascenseur và ampoule.', src: 'Đề kiểm tra Unité 7 (Sách giáo viên tr. 171)' },
  ],

  ess: [
    "Đại từ COD: le, la, l', les — đặt trước động từ chia (Je l'adore) hoặc trước nguyên thể (Je vais le visiter)",
    'Vị trí: sur ≠ sous · devant ≠ derrière · à gauche du ≠ à droite du · à côté de · en face de · entre',
    'Nội quy: Défense de / Interdiction de / Il est interdit de / Ne pas + V nguyên thể · Merci de / Prière de + V',
    "Đại từ y thay nơi chốn (à, dans, chez, sur…): J'y habite · On y va ! · Je n'y dors pas",
    'Thợ sửa nhà: le plombier (fuite d’eau) · l’électricien (ampoule/lumière) · le serrurier (serrure/porte)',
    'Phát âm: [f] (f, ff, ph — không rung) ≠ [v] (rung) · [b] (mím hai môi) ≠ [v] (răng trên chạm môi dưới)',
  ],
};
