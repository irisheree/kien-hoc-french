/* 20 bài đọc hiểu ngắn chuẩn dạng DELF A1 (biển báo, tin nhắn, thiệp, thực đơn, vé tàu, lịch hẹn), mỗi bài tương ứng b1–b20.
 kind: loại văn bản, title: tiêu đề, text: nội dung tiếng Pháp, vi: bản dịch tham khảo (ẩn mặc định), q: [câu hỏi, [lựa chọn], đáp án đúng, giải thích] */
const READINGS = {
  b1: {
    kind: 'Tin nhắn',
    title: 'Tin nhắn từ Hugo',
    text: 'Salut Linh ! Ça va ?\nDemain, je vais au café avec Madame Martin à 9h.\nÀ bientôt !\nHugo',
    vi: 'Chào Linh! Khoẻ không?\nNgày mai mình đi quán cà phê với cô Martin lúc 9 giờ.\nHẹn sớm gặp lại!\nHugo',
    q: [
      ['Hugo viết tin nhắn này cho ai?', ['Cô Martin', 'Linh', 'Một người lạ'], 1, 'Câu đầu ghi "Salut Linh !".'],
      ['Vì sao Hugo dùng "Salut" thay vì "Bonjour, madame"?', ['Vì đang là buổi tối', 'Vì Linh là bạn bè thân mật', 'Vì Hugo quên phép lịch sự'], 1, 'Với bạn bè dùng Salut, với người lạ/thầy cô mới dùng Bonjour, madame.'],
    ],
  },
  b2: {
    kind: 'Thẻ học viên',
    title: 'Carte d’étudiant — École Lumière',
    text: 'Nom : TRAN\nPrénom : Linh\nClasse : Français A1\nProfesseur : Paul Moreau',
    vi: 'Họ: TRAN\nTên gọi: Linh\nLớp: Tiếng Pháp A1\nGiáo viên: Paul Moreau',
    q: [
      ['Họ (Nom) của học viên là gì?', ['Linh', 'TRAN', 'Moreau'], 1, 'Nom là họ, Prénom là tên gọi.'],
      ['Ai là giáo viên của lớp này?', ['Linh Tran', 'Paul Moreau', 'Madame Martin'], 1, 'Dòng cuối ghi "Professeur : Paul Moreau".'],
    ],
  },
  b3: {
    kind: 'Hồ sơ ngắn',
    title: 'Giới thiệu thành viên mới',
    text: 'Bonjour ! Je m’appelle Claire. Je suis française. J’habite à Lyon, en France. Je parle français et un peu anglais.',
    vi: 'Xin chào! Mình tên là Claire. Mình là người Pháp. Mình sống ở Lyon, nước Pháp. Mình nói tiếng Pháp và một chút tiếng Anh.',
    q: [
      ['Claire sống ở thành phố nào?', ['Paris', 'Lyon', 'Hanoï'], 1, '"J’habite à Lyon" = Mình sống ở Lyon.'],
      ['Claire nói được những thứ tiếng nào?', ['Chỉ tiếng Pháp', 'Tiếng Pháp và một chút tiếng Anh', 'Tiếng Pháp và tiếng Việt'], 1, '"Je parle français et un peu anglais."'],
    ],
  },
  b4: {
    kind: 'Thông báo',
    title: 'Café du Soleil',
    text: 'Marc est serveur dans un petit café à Paris. Il travaille du lundi au vendredi. Il ne travaille pas le dimanche.',
    vi: 'Marc là nhân viên phục vụ ở một quán cà phê nhỏ tại Paris. Anh ấy làm việc từ thứ Hai đến thứ Sáu. Chủ nhật anh ấy không làm việc.',
    q: [
      ['Marc làm nghề gì?', ['Giáo viên', 'Nhân viên phục vụ', 'Bác sĩ'], 1, 'Serveur là nhân viên phục vụ bàn.'],
      ['Chủ nhật Marc có đi làm không?', ['Có, làm cả ngày', 'Không', 'Chỉ làm buổi sáng'], 1, '"Il ne travaille pas le dimanche" = Không làm việc vào Chủ nhật.'],
    ],
  },
  b5: {
    kind: 'Thiệp mời',
    title: 'Invitation d’anniversaire',
    text: 'Salut ! Samedi, j’ai 25 ans !\nViens chez moi au 14, rue Victor Hugo.\nTéléphone : 06 12 34 56 40.\nLéa',
    vi: 'Chào bạn! Thứ Bảy này mình tròn 25 tuổi!\nĐến nhà mình ở số 14, phố Victor Hugo nhé.\nĐiện thoại: 06 12 34 56 40.\nLéa',
    q: [
      ['Léa tổ chức sinh nhật mừng bao nhiêu tuổi?', ['14 tuổi', '25 tuổi', '40 tuổi'], 1, '"J’ai 25 ans" = Mình 25 tuổi.'],
      ['Địa chỉ nhà Léa ở số mấy?', ['Số 25', 'Số 14', 'Số 6'], 1, '"au 14, rue Victor Hugo".'],
    ],
  },
  b6: {
    kind: 'Danh sách',
    title: 'Trong cặp đi học của Linh',
    text: 'Dans mon sac, il y a : un cahier bleu, deux stylos, un livre de français, une bouteille d’eau et mes clés. Il n’y a pas d’ordinateur.',
    vi: 'Trong cặp mình có: một quyển vở xanh, hai cây bút, một cuốn sách tiếng Pháp, một chai nước và chìa khoá. Không có máy tính xách tay.',
    q: [
      ['Trong cặp của Linh có bao nhiêu cây bút?', ['1 cây', '2 cây', '3 cây'], 1, '"deux stylos" = hai cây bút.'],
      ['Món nào KHÔNG có trong cặp của Linh?', ['Chai nước', 'Chìa khoá', 'Máy tính (ordinateur)'], 2, '"Il n’y a pas d’ordinateur."'],
    ],
  },
  b7: {
    kind: 'Thư ngắn',
    title: 'Gia đình của Nicolas',
    text: 'Voici ma famille : mon père s’appelle Jean, ma mère s’appelle Sophie. J’ai une petite sœur, Emma. Elle a dix ans. Nous avons aussi un chat.',
    vi: 'Đây là gia đình mình: bố mình tên Jean, mẹ mình tên Sophie. Mình có một em gái nhỏ là Emma. Em ấy 10 tuổi. Nhà mình cũng có một con mèo.',
    q: [
      ['Emma là ai trong gia đình Nicolas?', ['Mẹ', 'Em gái', 'Chị họ'], 1, '"une petite sœur" = em gái nhỏ.'],
      ['Nhà Nicolas nuôi con vật gì?', ['Con chó', 'Con mèo', 'Không nuôi con gì'], 1, '"un chat" = một con mèo.'],
    ],
  },
  b8: {
    kind: 'Hồ sơ câu lạc bộ',
    title: 'Club des amis — Sở thích',
    text: 'J’aime beaucoup la musique et le cinéma. J’adore voyager parce que c’est intéressant. Mais je n’aime pas le sport.',
    vi: 'Mình rất thích âm nhạc và điện ảnh. Mình mê du lịch vì nó thú vị. Nhưng mình không thích thể thao.',
    q: [
      ['Người viết KHÔNG thích điều gì?', ['Âm nhạc', 'Du lịch', 'Thể thao'], 2, '"je n’aime pas le sport" = mình không thích thể thao.'],
      ['Vì sao người viết mê du lịch?', ['Vì rẻ', 'Vì thú vị (intéressant)', 'Vì có bạn bè'], 1, '"parce que c’est intéressant."'],
    ],
  },
  b9: {
    kind: 'Tin cho thuê nhà',
    title: 'Studio à louer — Centre-ville',
    text: 'Petit appartement lumineux au 2e étage.\nIl y a une chambre, une petite cuisine et une salle de bain.\nPas de balcon. Près du métro.',
    vi: 'Căn hộ nhỏ nhiều ánh sáng ở tầng 2.\nCó một phòng ngủ, một bếp nhỏ và một phòng tắm.\nKhông có ban công. Gần ga tàu điện ngầm.',
    q: [
      ['Căn hộ này KHÔNG có gì?', ['Phòng tắm', 'Bếp nhỏ', 'Ban công (balcon)'], 2, '"Pas de balcon" = Không có ban công.'],
      ['Vị trí căn hộ có ưu điểm gì?', ['Ở gần tàu điện ngầm (métro)', 'Có sân vườn lớn', 'Ở tầng trệt'], 0, '"Près du métro" = Gần ga tàu điện ngầm.'],
    ],
  },
  b10: {
    kind: 'Thông báo giờ mở cửa',
    title: 'Bibliothèque municipale',
    text: 'Ouvert du mardi au samedi : 9h30 – 18h00.\nFermé le dimanche et le lundi.\nCours de français : jeudi à 14h30.',
    vi: 'Mở cửa từ thứ Ba đến thứ Bảy: 9h30 – 18h00.\nĐóng cửa Chủ nhật và thứ Hai.\nLớp tiếng Pháp: thứ Năm lúc 14h30.',
    q: [
      ['Thư viện đóng cửa vào những ngày nào?', ['Thứ Bảy và Chủ nhật', 'Chủ nhật và thứ Hai', 'Thứ Tư và thứ Năm'], 1, '"Fermé le dimanche et le lundi."'],
      ['Lớp tiếng Pháp bắt đầu lúc mấy giờ?', ['9h30', '14h30', '18h00'], 1, '"jeudi à 14h30" = thứ Năm lúc 14h30.'],
    ],
  },
  b11: {
    kind: 'Nhật ký',
    title: 'Một ngày của Minh',
    text: 'Je me lève à 6h30. Je prends un café et je pars au travail à 8h00. Le soir, je rentre à 19h00, je dîne et je me couche à 22h30.',
    vi: 'Mình dậy lúc 6h30. Mình uống cà phê và đi làm lúc 8h00. Buổi tối mình về lúc 19h00, ăn tối và đi ngủ lúc 22h30.',
    q: [
      ['Minh đi làm lúc mấy giờ?', ['6h30', '8h00', '19h00'], 1, '"je pars au travail à 8h00."'],
      ['Minh đi ngủ lúc mấy giờ?', ['19h00', '21h30', '22h30'], 2, '"je me couche à 22h30."'],
    ],
  },
  b12: {
    kind: 'Thực đơn căng-tin',
    title: 'Menu du midi',
    text: 'Entrée : salade verte.\nPlat : poulet avec du riz ou poisson avec des légumes.\nDessert : un fruit ou un yaourt.\nBoisson : de l’eau.',
    vi: 'Khai vị: rau trộn xanh.\nMón chính: gà với cơm hoặc cá với rau củ.\nTráng miệng: một quả trái cây hoặc sữa chua.\nĐồ uống: nước lọc.',
    q: [
      ['Nếu không ăn thịt gà, bạn có thể chọn món chính nào?', ['Bánh mì phô mai', 'Cá với rau củ (poisson avec des légumes)', 'Súp cà chua'], 1, 'Dòng Plat có 2 lựa chọn: poulet hoặc poisson.'],
      ['Đồ uống đi kèm bữa trưa là gì?', ['Cà phê', 'Nước cam', 'Nước lọc (de l’eau)'], 2, '"Boisson : de l’eau."'],
    ],
  },
  b13: {
    kind: 'Biển giá cửa hàng',
    title: 'Soldes d’été — Boutique Mode',
    text: 'T-shirt coton : 15 €\nChemise bleue : 35 €\nPantalon noir : 45 €\nSac en cuir : 80 €\nPaiement par carte ou en espèces.',
    vi: 'Áo thun cotton: 15 €\nÁo sơ mi xanh: 35 €\nQuần dài đen: 45 €\nTúi da: 80 €\nThanh toán bằng thẻ hoặc tiền mặt.',
    q: [
      ['Bạn mua một áo sơ mi xanh và một áo thun, tổng cộng hết bao nhiêu?', ['45 €', '50 €', '80 €'], 1, '35 € + 15 € = 50 €.'],
      ['Cửa hàng có nhận trả bằng thẻ không?', ['Có (par carte)', 'Không, chỉ nhận tiền mặt', 'Không ghi rõ'], 0, '"Paiement par carte ou en espèces."'],
    ],
  },
  b14: {
    kind: 'Thực đơn quán',
    title: 'Café de la Gare — Formule Matin',
    text: 'Formule Petit-déjeuner : 7,50 €\n1 boisson chaude (café, thé ou chocolat)\n+ 1 croissant\n+ 1 jus d’orange.\nServi de 7h à 11h.',
    vi: 'Combo bữa sáng: 7,50 €\n1 đồ uống nóng (cà phê, trà hoặc sô-cô-la)\n+ 1 bánh sừng bò\n+ 1 nước cam.\nPhục vụ từ 7h đến 11h.',
    q: [
      ['Combo bữa sáng giá bao nhiêu?', ['7,00 €', '7,50 €', '11,00 €'], 1, 'Dòng đầu ghi "7,50 €".'],
      ['12 giờ trưa còn gọi được combo này không?', ['Có', 'Không, chỉ phục vụ từ 7h đến 11h', 'Chỉ có cuối tuần'], 1, '"Servi de 7h à 11h."'],
    ],
  },
  b15: {
    kind: 'Chỉ đường',
    title: 'Comment venir chez Paul ?',
    text: 'Sors du métro République. Continue tout droit 200 mètres, puis tourne à gauche dans la rue de la Paix. Mon immeuble est en face de la boulangerie.',
    vi: 'Ra khỏi ga tàu điện République. Đi thẳng 200 mét, rồi rẽ trái vào phố de la Paix. Toà nhà của mình nằm đối diện tiệm bánh mì.',
    q: [
      ['Sau khi đi thẳng 200 mét, bạn phải rẽ hướng nào?', ['Rẽ phải', 'Rẽ trái (à gauche)', 'Quay lại'], 1, '"puis tourne à gauche" = rồi rẽ trái.'],
      ['Toà nhà của Paul ở đối diện chỗ nào?', ['Hiệu thuốc', 'Nhà ga', 'Tiệm bánh mì (la boulangerie)'], 2, '"en face de la boulangerie."'],
    ],
  },
  b16: {
    kind: 'Vé tàu',
    title: 'Billet SNCF — Aller simple',
    text: 'Départ : Paris Gare de Lyon — 10h15\nArrivée : Lyon Part-Dieu — 12h15\nVoiture : 4 | Place : 22\nPrix : 39 €',
    vi: 'Khởi hành: Paris Gare de Lyon — 10h15\nĐến nơi: Lyon Part-Dieu — 12h15\nToa: 4 | Ghế: 22\nGiá vé: 39 €',
    q: [
      ['Chuyến tàu đi từ Paris đến Lyon mất bao lâu?', ['1 tiếng', '2 tiếng', '4 tiếng'], 1, 'Từ 10h15 đến 12h15 là đúng 2 tiếng.'],
      ['Hành khách ngồi ở toa số mấy?', ['Toa 22', 'Toa 4', 'Toa 10'], 1, '"Voiture : 4" = Toa số 4, "Place : 22" = Ghế số 22.'],
    ],
  },
  b17: {
    kind: 'Dự báo thời tiết',
    title: 'Météo du week-end',
    text: 'Samedi : il fait beau et chaud (26°C). Idéal pour aller à la plage.\nDimanche : il pleut toute la journée (17°C). Prenez un parapluie !',
    vi: 'Thứ Bảy: trời đẹp và nóng (26°C). Lý tưởng để đi biển.\nChủ nhật: trời mưa cả ngày (17°C). Nhớ mang ô nhé!',
    q: [
      ['Ngày nào thích hợp để đi chơi ngoài trời?', ['Thứ Bảy', 'Chủ nhật', 'Cả hai ngày'], 0, 'Thứ Bảy "il fait beau et chaud" (trời đẹp và nóng).'],
      ['Chủ nhật thời tiết thế nào?', ['Có tuyết', 'Mưa cả ngày', 'Nắng to'], 1, '"il pleut toute la journée" = mưa cả ngày.'],
    ],
  },
  b18: {
    kind: 'Tin nhắn rủ đi chơi',
    title: 'Tin nhắn từ Sophie',
    text: 'Coucou ! Samedi soir, on va voir un film au cinéma à 20h. Tu veux venir avec nous ? Réponds-moi avant vendredi !',
    vi: 'Chào bạn! Tối thứ Bảy bọn mình sẽ đi xem phim ở rạp lúc 20h. Bạn có muốn đi cùng không? Trả lời mình trước thứ Sáu nhé!',
    q: [
      ['Sophie rủ đi làm gì vào tối thứ Bảy?', ['Đi ăn tối', 'Đi xem phim ở rạp', 'Đi bảo tàng'], 1, '"on va voir un film au cinéma."'],
      ['Khi nào cần trả lời Sophie?', ['Trước thứ Sáu', 'Tối Chủ nhật', 'Sáng thứ Hai'], 0, '"Réponds-moi avant vendredi !"'],
    ],
  },
  b19: {
    kind: 'Phiếu hẹn khám',
    title: 'Cabinet du Dr Bernard',
    text: 'Rendez-vous confirmé\nPatient : Linh Tran\nDate : Mercredi 15 mai à 10h30\nMerci d’apporter votre carte d’identité.',
    vi: 'Lịch hẹn đã xác nhận\nBệnh nhân: Linh Tran\nNgày: Thứ Tư 15/5 lúc 10h30\nVui lòng mang theo giấy tờ tuỳ thân.',
    q: [
      ['Cuộc hẹn khám diễn ra vào lúc mấy giờ?', ['15h00', '10h30', '10h00'], 1, '"Mercredi 15 mai à 10h30."'],
      ['Khi đi khám cần mang theo gì?', ['Đơn thuốc cũ', 'Giấy tờ tuỳ thân (carte d’identité)', 'Ảnh thẻ'], 1, '"Merci d’apporter votre carte d’identité."'],
    ],
  },
  b20: {
    kind: 'Bưu thiếp mẫu DELF A1',
    title: 'Carte postale de Nice',
    text: 'Chère Linh,\nJe suis en vacances à Nice avec ma famille. Il fait très beau ! Hier, j’ai visité le vieux quartier et j’ai mangé une glace. Demain, nous allons aller à la plage.\nBisous,\nClaire',
    vi: 'Linh thân mến,\nMình đang đi nghỉ ở Nice cùng gia đình. Trời rất đẹp! Hôm qua mình đã đi thăm khu phố cổ và ăn một cây kem. Ngày mai chúng mình sẽ đi biển.\nThân ái,\nClaire',
    q: [
      ['Claire đang đi nghỉ cùng ai?', ['Một mình', 'Cùng gia đình', 'Cùng đồng nghiệp'], 1, '"avec ma famille" = cùng gia đình.'],
      ['Ngày mai Claire và gia đình dự định làm gì?', ['Đi thăm bảo tàng', 'Đi biển (aller à la plage)', 'Về Paris'], 1, '"Demain, nous allons aller à la plage."'],
    ],
  },
};
