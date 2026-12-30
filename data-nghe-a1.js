/* 8 bài Nghe hiểu (Compréhension Orale — CO) chuẩn DELF A1
   Mỗi bài gồm: file MP3 thu sẵn (audio/co/co1.mp3..co8.mp3), 4 câu hỏi QCM tự chấm,
   giải thích tiếng Việt và lời thoại (Transcript) song ngữ Pháp – Việt. */
const NGHE_CO_A1 = [
  {
    id: 'co1',
    part: 'Phần 1 · Tin nhắn thoại (Répondeur)',
    title: 'Lời mời tiệc sinh nhật của Sophie',
    unit: 'Unité 1 & 6',
    audio: 'audio/co/co1.mp3',
    voice: 'fr-FR-DeniseNeural',
    script:
      "Salut Linh ! C'est Sophie. Je t'appelle pour t'inviter à mon anniversaire ce samedi 14 mai. La fête commence à dix-neuf heures chez moi, au 25 rue Victor Hugo. Tu peux venir avec ton frère si tu veux ! Apporte juste une bouteille de jus d'orange, je prépare le gâteau au chocolat. Rappelle-moi au 06 42 18 35 90. À samedi !",
    vi:
      'Chào Linh! Mình là Sophie đây. Mình gọi để mời bạn tới tiệc sinh nhật của mình thứ Bảy ngày 14 tháng 5 này. Tiệc bắt đầu lúc 19 giờ tại nhà mình, số 25 phố Victor Hugo. Bạn có thể đi cùng anh trai nếu muốn nhé! Chỉ cần mang một chai nước cam thôi, mình tự làm bánh sô-cô-la rồi. Gọi lại cho mình số 06 42 18 35 90 nhé. Hẹn thứ Bảy!',
    qs: [
      {
        q: 'Sophie gọi điện để làm gì?',
        o: ['Hỏi bài tập tiếng Pháp', 'Mời đi tiệc sinh nhật', 'Hẹn đi xem phim'],
        a: 1,
        e: '“Je t’appelle pour t’inviter à mon anniversaire” = Mình gọi để mời bạn tới sinh nhật.',
      },
      {
        q: 'Bữa tiệc bắt đầu lúc mấy giờ?',
        o: ['17 giờ', '18 giờ', '19 giờ'],
        a: 2,
        e: '“La fête commence à dix-neuf heures” = 19 giờ.',
      },
      {
        q: 'Linh được nhờ mang theo thứ gì?',
        o: ['Một cái bánh sô-cô-la', 'Một chai nước cam', 'Một bó hoa'],
        a: 1,
        e: '“Apporte juste une bouteille de jus d’orange” (còn bánh thì Sophie tự làm).',
      },
      {
        q: 'Tiệc được tổ chức ở đâu?',
        o: ['Tại nhà hàng', 'Tại nhà Sophie (25 rue Victor Hugo)', 'Tại công viên'],
        a: 1,
        e: '“chez moi, au 25 rue Victor Hugo” = tại nhà mình, số 25 phố Victor Hugo.',
      },
    ],
  },
  {
    id: 'co2',
    part: 'Phần 2 · Thông báo nhà ga (Annonce SNCF)',
    title: 'Thông báo tàu TGV đi Lyon',
    unit: 'Unité 2 & 8',
    audio: 'audio/co/co2.mp3',
    voice: 'fr-FR-HenriNeural',
    script:
      "Mesdames et messieurs, votre attention s'il vous plaît. Le train TGV numéro 6615, à destination de Lyon, va partir à quatorze heures trente, voie numéro huit. En raison d'un problème technique, le train a un retard de dix minutes. Nous vous prions de bien vouloir vous éloigner de la bordure du quai. Bon voyage avec la SNCF !",
    vi:
      'Thưa quý khách, xin vui lòng chú ý. Chuyến tàu TGV số 6615 đi Lyon sẽ khởi hành lúc 14 giờ 30 tại đường ray số 8. Do sự cố kỹ thuật, tàu bị trễ 10 phút. Xin quý khách vui lòng đứng lùi xa mép sân ga. Chúc quý khách chuyến đi tốt đẹp cùng SNCF!',
    qs: [
      {
        q: 'Chuyến tàu TGV 6615 đi tới thành phố nào?',
        o: ['Marseille', 'Lyon', 'Bordeaux'],
        a: 1,
        e: '“à destination de Lyon” = đi tới Lyon.',
      },
      {
        q: 'Tàu khởi hành ở đường ray (voie) số mấy?',
        o: ['Số 6', 'Số 8', 'Số 15'],
        a: 1,
        e: '“voie numéro huit” = đường ray số 8.',
      },
      {
        q: 'Tàu bị trễ bao nhiêu phút?',
        o: ['10 phút', '15 phút', '30 phút'],
        a: 0,
        e: '“le train a un retard de dix minutes” = trễ 10 phút.',
      },
      {
        q: 'Thông báo này phát ra ở đâu?',
        o: ['Ở sân bay', 'Ở nhà ga tàu hỏa', 'Ở siêu thị'],
        a: 1,
        e: 'Có các từ khóa: train TGV, voie, quai, SNCF (đường sắt Pháp).',
      },
    ],
  },
  {
    id: 'co3',
    part: 'Phần 3 · Hội thoại đời sống (Au café)',
    title: 'Gọi món ăn sáng tại quán cà phê',
    unit: 'Unité 3',
    audio: 'audio/co/co3.mp3',
    voice: 'fr-FR-DeniseNeural',
    script:
      "Bonjour monsieur ! Vous désirez ? — Bonjour madame. Je voudrais un café crème et deux croissants, s'il vous plaît. — Très bien. Vous prenez aussi un jus de fruit ? Nous avons du jus de pomme et du jus d'orange frais. — Oui, un grand jus d'orange, merci. Ça fait combien ? — Alors, un café crème, deux croissants et un jus d'orange : ça fait huit euros cinquante. Vous payez par carte ou en espèces ? — Par carte, s'il vous plaît.",
    vi:
      'Chào ông! Ông dùng gì ạ? — Chào bà. Tôi muốn một ly cà phê kem và hai bánh sừng bò ạ. — Dạ được. Ông có dùng thêm nước ép trái cây không? Quán có nước táo và nước cam tươi. — Có, cho một ly nước cam lớn, cảm ơn. Hết bao nhiêu tiền ạ? — Vậy một cà phê kem, hai bánh sừng bò và một nước cam: hết 8 euro 50. Ông trả bằng thẻ hay tiền mặt ạ? — Bằng thẻ ạ.',
    qs: [
      {
        q: 'Khách hàng gọi mấy chiếc bánh sừng bò (croissants)?',
        o: ['1 chiếc', '2 chiếc', '3 chiếc'],
        a: 1,
        e: '“Je voudrais un café crème et deux croissants” = 2 chiếc bánh sừng bò.',
      },
      {
        q: 'Khách chọn loại nước ép nào?',
        o: ['Nước táo (jus de pomme)', 'Nước cam (jus d’orange)', 'Nước lọc'],
        a: 1,
        e: '“Oui, un grand jus d’orange, merci.”',
      },
      {
        q: 'Tổng số tiền phải trả là bao nhiêu?',
        o: ['6,50 €', '8,50 €', '9,50 €'],
        a: 1,
        e: '“ça fait huit euros cinquante” = 8,50 €.',
      },
      {
        q: 'Khách hàng thanh toán bằng cách nào?',
        o: ['Tiền mặt (en espèces)', 'Thẻ ngân hàng (par carte)', 'Séc'],
        a: 1,
        e: '“Par carte, s’il vous plaît.”',
      },
    ],
  },
  {
    id: 'co4',
    part: 'Phần 4 · Giới thiệu ngắn (Vie quotidienne)',
    title: 'Một ngày đi làm của Marc ở Bordeaux',
    unit: 'Unité 5 & 10',
    audio: 'audio/co/co4.mp3',
    voice: 'fr-FR-HenriNeural',
    script:
      "Bonjour ! Je m'appelle Marc, j'ai trente-deux ans et je suis ingénieur à Bordeaux. Du lundi au vendredi, je me lève à sept heures. Je prends mon petit-déjeuner et je vais au bureau à vélo, parce que j'habite à quinze minutes de mon entreprise. Le midi, je mange souvent à la cantine avec mes collègues. Je finis le travail à dix-huit heures. Le soir, j'aime faire du sport ou cuisiner pour ma famille.",
    vi:
      'Xin chào! Tôi tên là Marc, 32 tuổi và là kỹ sư tại Bordeaux. Từ thứ Hai đến thứ Sáu, tôi thức dậy lúc 7 giờ. Tôi ăn sáng rồi đi làm bằng xe đạp vì nhà tôi chỉ cách công ty 15 phút. Buổi trưa, tôi hay ăn ở căng-tin cùng đồng nghiệp. Tôi tan làm lúc 18 giờ. Buổi tối tôi thích chơi thể thao hoặc nấu ăn cho gia đình.',
    qs: [
      {
        q: 'Marc làm nghề gì?',
        o: ['Giáo viên', 'Bác sĩ', 'Kỹ sư (ingénieur)'],
        a: 2,
        e: '“je suis ingénieur à Bordeaux”.',
      },
      {
        q: 'Anh ấy đi làm bằng phương tiện gì?',
        o: ['Xe buýt', 'Xe đạp (à vélo)', 'Tàu điện ngầm'],
        a: 1,
        e: '“je vais au bureau à vélo”.',
      },
      {
        q: 'Marc kết thúc giờ làm lúc mấy giờ?',
        o: ['17 giờ', '18 giờ', '19 giờ'],
        a: 1,
        e: '“Je finis le travail à dix-huit heures.”',
      },
      {
        q: 'Buổi tối Marc thích làm gì?',
        o: ['Đi rạp chiếu phim', 'Chơi thể thao hoặc nấu ăn', 'Đi quán bar'],
        a: 1,
        e: '“Le soir, j’aime faire du sport ou cuisiner pour ma famille.”',
      },
    ],
  },
  {
    id: 'co5',
    part: 'Phần 1 · Tin nhắn thoại (Rendez-vous)',
    title: 'Đổi lịch hẹn khám nha sĩ',
    unit: 'Unité 5 & 9',
    audio: 'audio/co/co5.mp3',
    voice: 'fr-FR-DeniseNeural',
    script:
      "Bonjour monsieur Tran, ici le cabinet du docteur Moreau. Vous avez rendez-vous demain mardi à dix heures trente, mais le docteur est malade aujourd'hui. Nous devons donc déplacer votre rendez-vous à jeudi, à quinze heures. Si cet horaire ne vous convient pas, merci de nous rappeler avant dix-sept heures. Bonne journée !",
    vi:
      'Chào ông Trần, đây là phòng khám của bác sĩ Moreau. Ông có lịch hẹn ngày mai thứ Ba lúc 10 giờ 30, nhưng hôm nay bác sĩ bị ốm. Vì vậy chúng tôi cần dời lịch hẹn của ông sang thứ Năm lúc 15 giờ. Nếu khung giờ này không tiện cho ông, xin gọi lại cho chúng tôi trước 17 giờ. Chúc ông một ngày tốt lành!',
    qs: [
      {
        q: 'Ai là người để lại tin nhắn?',
        o: ['Một người bạn', 'Phòng khám bác sĩ Moreau', 'Một cửa hàng quần áo'],
        a: 1,
        e: '“ici le cabinet du docteur Moreau” = phòng khám bác sĩ Moreau.',
      },
      {
        q: 'Tại sao phải đổi lịch hẹn?',
        o: ['Phòng khám sửa chữa', 'Bác sĩ bị ốm', 'Ông Trần đi công tác'],
        a: 1,
        e: '“le docteur est malade aujourd’hui”.',
      },
      {
        q: 'Lịch hẹn mới được đề xuất vào lúc nào?',
        o: ['Thứ Tư lúc 10h30', 'Thứ Năm lúc 15h00', 'Thứ Sáu lúc 17h00'],
        a: 1,
        e: '“déplacer votre rendez-vous à jeudi, à quinze heures”.',
      },
      {
        q: 'Nếu không đi được giờ mới, ông Trần cần gọi lại trước mấy giờ?',
        o: ['Trước 15 giờ', 'Trước 17 giờ', 'Trước 19 giờ'],
        a: 1,
        e: '“merci de nous rappeler avant dix-sept heures”.',
      },
    ],
  },
  {
    id: 'co6',
    part: 'Phần 2 · Thông báo siêu thị (Annonce magasin)',
    title: 'Khuyến mãi cuối ngày tại siêu thị',
    unit: 'Unité 4',
    audio: 'audio/co/co6.mp3',
    voice: 'fr-FR-HenriNeural',
    script:
      "Chers clients, bienvenue dans votre magasin. Nous vous informons que nos portes ferment dans vingt minutes, à vingt heures précises. Aujourd'hui seulement, profitez de trente pour cent de réduction sur tous les manteaux et les pulls au deuxième étage. Merci de vous diriger vers les caisses au rez-de-chaussée. À bientôt !",
    vi:
      'Kính chào quý khách tới cửa hàng. Chúng tôi xin thông báo cửa hàng sẽ đóng cửa sau 20 phút nữa, đúng 20 giờ. Duy nhất hôm nay, hãy tận hưởng ưu đãi giảm giá 30% cho tất cả áo khoác dài và áo len ở tầng hai. Xin quý khách vui lòng di chuyển tới quầy thu ngân ở tầng trệt. Hẹn sớm gặp lại!',
    qs: [
      {
        q: 'Cửa hàng đóng cửa lúc mấy giờ?',
        o: ['19 giờ', '20 giờ', '21 giờ'],
        a: 1,
        e: '“nos portes ferment dans vingt minutes, à vingt heures précises”.',
      },
      {
        q: 'Mức giảm giá hôm nay là bao nhiêu?',
        o: ['20%', '30%', '50%'],
        a: 1,
        e: '“trente pour cent de réduction” = giảm 30%.',
      },
      {
        q: 'Mặt hàng nào đang được giảm giá ở tầng 2?',
        o: ['Giày dép và túi xách', 'Áo khoác dài và áo len', 'Thực phẩm tươi sống'],
        a: 1,
        e: '“sur tous les manteaux et les pulls au deuxième étage”.',
      },
      {
        q: 'Quầy thu ngân (les caisses) nằm ở đâu?',
        o: ['Ở tầng trệt (rez-de-chaussée)', 'Ở tầng 1', 'Ở tầng 2'],
        a: 0,
        e: '“vers les caisses au rez-de-chaussée”.',
      },
    ],
  },
  {
    id: 'co7',
    part: 'Phần 3 · Hội thoại thuê nhà (Logement)',
    title: 'Hỏi thông tin thuê căn hộ gần ga',
    unit: 'Unité 7',
    audio: 'audio/co/co7.mp3',
    voice: 'fr-FR-DeniseNeural',
    script:
      "Allô, bonjour ! Je vous appelle pour l'annonce de l'appartement à louer près de la gare. Est-il toujours libre ? — Oui, bonjour ! C'est un deux-pièces de quarante mètres carrés, au troisième étage avec ascenseur. — Très bien. Est-ce qu'il y a un balcon ? — Non, pas de balcon, mais le salon est très lumineux et la cuisine est équipée. Le loyer est de six cent cinquante euros par mois. — Parfait ! Je peux le visiter demain matin ? — Oui, à neuf heures trente, ça vous va ?",
    vi:
      'Alô, xin chào! Tôi gọi về tin cho thuê căn hộ gần nhà ga. Căn hộ còn trống không ạ? — Vâng, chào bạn! Đó là căn 2 phòng rộng 40 mét vuông, ở tầng ba có thang máy. — Tốt quá. Có ban công không ạ? — Không có ban công, nhưng phòng khách rất sáng sủa và bếp đã có đủ đồ. Tiền thuê là 650 euro mỗi tháng. — Tuyệt vời! Sáng mai tôi qua xem nhà được không? — Được, 9 giờ 30 có tiện cho bạn không?',
    qs: [
      {
        q: 'Căn hộ rộng bao nhiêu mét vuông?',
        o: ['30 m²', '40 m²', '50 m²'],
        a: 1,
        e: '“un deux-pièces de quarante mètres carrés” = 40 m².',
      },
      {
        q: 'Căn hộ có tiện ích nào sau đây?',
        o: ['Có ban công rộng', 'Có thang máy và bếp đủ đồ', 'Có sân vườn'],
        a: 1,
        e: '“avec ascenseur… pas de balcon… la cuisine est équipée”.',
      },
      {
        q: 'Tiền thuê nhà mỗi tháng là bao nhiêu?',
        o: ['550 €', '650 €', '750 €'],
        a: 1,
        e: '“Le loyer est de six cent cinquante euros par mois.”',
      },
      {
        q: 'Hai người hẹn xem nhà lúc nào?',
        o: ['Chiều nay lúc 15h', 'Sáng mai lúc 9h30', 'Thứ Bảy lúc 10h'],
        a: 1,
        e: '“demain matin… à neuf heures trente”.',
      },
    ],
  },
  {
    id: 'co8',
    part: 'Phần 4 · Kể chuyện quá khứ (Vacances)',
    title: 'Kỳ nghỉ cuối tuần ở Nice của Claire',
    unit: 'Unité 8 & 12',
    audio: 'audio/co/co8.mp3',
    voice: 'fr-FR-DeniseNeural',
    script:
      "Le week-end dernier, je suis partie à Nice avec deux amies. Nous avons pris le train vendredi soir et nous sommes arrivées à l'hôtel vers vingt-deux heures. Samedi, il a fait très beau ! Nous avons visité la vieille ville le matin et nous avons nagé dans la mer l'après-midi. Le soir, nous avons mangé dans un petit restaurant sur le port. C'était un week-end magnifique !",
    vi:
      'Cuối tuần trước, mình đã đi Nice cùng hai người bạn gái. Tụi mình đi tàu tối thứ Sáu và tới khách sạn khoảng 22 giờ. Thứ Bảy trời rất đẹp! Buổi sáng tụi mình tham quan khu phố cổ còn buổi chiều thì đi bơi ngoài biển. Buổi tối tụi mình ăn ở một nhà hàng nhỏ bên bến cảng. Đó thật sự là một cuối tuần tuyệt vời!',
    qs: [
      {
        q: 'Claire đã đi Nice cùng với ai?',
        o: ['Với gia đình', 'Với hai người bạn gái', 'Đi một mình'],
        a: 1,
        e: '“je suis partie à Nice avec deux amies”.',
      },
      {
        q: 'Họ đến khách sạn vào khoảng mấy giờ tối thứ Sáu?',
        o: ['20 giờ', '21 giờ', '22 giờ'],
        a: 2,
        e: '“nous sommes arrivées à l’hôtel vers vingt-deux heures”.',
      },
      {
        q: 'Chiều thứ Bảy họ đã làm gì?',
        o: ['Đi bảo tàng', 'Đi bơi ngoài biển', 'Đi mua sắm'],
        a: 1,
        e: '“nous avons nagé dans la mer l’après-midi”.',
      },
      {
        q: 'Thời tiết ngày thứ Bảy thế nào?',
        o: ['Trời mưa to', 'Trời rất đẹp (très beau)', 'Trời có tuyết'],
        a: 1,
        e: '“Samedi, il a fait très beau !”',
      },
    ],
  },
];
