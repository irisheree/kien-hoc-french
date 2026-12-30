/* ÉDITO A1 · Unité 8 « Bonnes vacances ! » (sách trang 117–130, sách bài tập trang 73–82), học theo chặng.
   Khoá của EDITO_BAI là số tuần (n) trong EDITO_UNITS: Unité 8 = tuần 9.
   Định dạng: xem đầu file data-edito-u1.js. */
window.EDITO_BAI = window.EDITO_BAI || {};
window.EDITO_BAI[9] = {
  ma: 'u8',
  mt: 'Mục tiêu: đặt chỗ nghỉ & phương tiện du lịch, so sánh tính từ, chia động từ nhóm -ir, kể chuyện đi du lịch bằng Passé composé (être) và C’était / Il y avait / Il faisait.',
  bia: ['bia', "Tu n'as pas oublié ton passeport ?"],
  chang: [
    {
      t: 'Đặt chỗ nghỉ, nói sở thích & So sánh tính từ',
      noi: "L'auberge de jeunesse est moins chère que l'hôtel, mais l'hôtel est plus confortable.",
      tu: [
        'les vacances (f)', 'le voyage', 'le voyageur, la voyageuse', "l'hébergement (m)", "l'hôtel (m)",
        'le camping', "l'auberge de jeunesse (f)", "la chambre d'hôtes", 'la location de vacances',
        'le départ', 'le retour', 'le billet', "l'avion (m)", 'le train', 'la piscine', 'le parking',
        'le wifi', 'les draps fournis (m)', 'le petit déjeuner compris', 'animaux acceptés', 'tranquille', 'rapide', 'écologique', 'préférer', 'hésiter',
      ],
      doc: ['A'],
      gram: [0],
      gt: 0,
    },
    {
      t: 'Chuẩn bị hành lý & Động từ đuôi -ir (choisir, partir)',
      noi: 'Je choisis mes vêtements, je remplis ma valise et je pars demain matin !',
      tu: [
        'la valise', 'le passeport', 'le visa', 'le vaccin', "l'appareil photo (m)", 'le chargeur',
        "l'adaptateur de voyage (m)", 'la crème solaire', 'les lunettes de soleil (f)', 'le maillot de bain',
        "l'anti-moustiques (m)", 'le guide de voyage', 'choisir', 'finir', 'réfléchir', 'remplir', 'rougir', 'partir', 'sortir',
      ],
      doc: ['B'],
      gram: [1],
      gt: 1,
    },
    {
      t: 'Tại sân bay, Văn hóa du lịch & Âm [wa] / [wɛ̃]',
      noi: "Les passagers embarquent au terminal 2. L'avion décolle à 14 h 30.",
      tu: [
        "l'aéroport (m)", 'le terminal', 'la piste', 'la tour de contrôle', 'le tableau des départs',
        "l'embarquement (m)", 'embarquer', 'le décollage', 'décoller', "l'atterrissage (m)", 'atterrir', 'le passager, la passagère', 'le pilote',
      ],
      doc: ['C', 'D'],
      gram: [],
      phon: 0,
      vh: true,
    },
    {
      t: 'Bưu thiếp du lịch & Passé composé với être',
      noi: 'Nous sommes partis dimanche, nous sommes arrivés à Marrakech et nous sommes allés au souk !',
      tu: [
        'la carte postale', 'la plage', 'la montagne', 'la mer', 'le soleil', 'le souk',
        'les spécialités (f)', 'arriver', 'entrer', 'rester', 'tomber', 'rentrer', 'descendre', 'passer par', 'se baigner',
      ],
      doc: ['E'],
      gram: [2],
      gt: 2,
    },
    {
      t: 'Cảm xúc, kỳ nghỉ nhớ đời & Imparfait (C’était / Il y avait)',
      noi: "L'année dernière, il faisait très chaud et il y avait beaucoup de touristes. C'était génial !",
      tu: [
        'content, contente', 'excité, excitée', 'décontracté, décontractée', 'triste', 'fatigué, fatiguée',
        'angoissé, angoissée', 'déçu, déçue', 'avoir peur', 'avoir chaud', 'avoir froid', 'délicieux, délicieuse', 'horrible', 'inoubliable', 'raté, ratée',
      ],
      doc: ['F'],
      gram: [3],
      gt: 3,
    },
    {
      t: 'Ôn cả bài, Phát âm [k]/[g] & Viết bưu thiếp DELF A1',
      noi: 'Coucou ! Je suis allé en Bretagne avec mes amis. Il faisait beau, c’était super !',
      doc: ['M'],
      phon: 1,
      ess: true,
    },
  ],

  gt: [
    {
      t: 'Nói sở thích & Phân vân lựa chọn (tr. 118–119)',
      l: [
        ["Je préfère l'hôtel, c'est plus confortable que le camping.", 'Mình thích khách sạn hơn, thoải mái hơn cắm trại.'],
        ["J'aime mieux le train : c'est plus écologique que l'avion.", 'Mình thích tàu hỏa hơn: thân thiện môi trường hơn máy bay.'],
        ["Le camping, c'est moins cher mais moins tranquille.", 'Cắm trại rẻ hơn nhưng kém yên tĩnh hơn.'],
        ['Je ne sais pas… J’hésite entre la mer et la montagne.', 'Mình chưa biết nữa… Mình đang phân vân giữa biển và núi.'],
      ],
    },
    {
      t: 'Nhắc nhở trước chuyến đi (tr. 120)',
      l: [
        ['Tu as pensé à prendre ton passeport ?', 'Bạn đã nhớ mang hộ chiếu chưa?'],
        ["N'oublie pas ton chargeur et ta crème solaire !", 'Đừng quên sạc điện thoại và kem chống nắng nhé!'],
        ["Vous n'avez pas oublié vos billets d'avion ?", 'Anh chị không quên vé máy bay đấy chứ?'],
      ],
    },
    {
      t: 'Viết bưu thiếp gửi bạn bè (tr. 124–125)',
      l: [
        ['Coucou de Bretagne ! / Bonjour de Marrakech !', 'Chào từ Bretagne! / Xin chào từ Marrakech!'],
        ['Nous sommes arrivés lundi et nous sommes restés trois jours au bord de la mer.', 'Bọn mình đến hôm thứ Hai và ở lại ba ngày bên biển.'],
        ["Il fait super beau, on a mangé des spécialités délicieuses. C'est génial !", 'Trời siêu đẹp, bọn mình đã ăn đặc sản ngon tuyệt. Thật tuyệt vời!'],
        ['Je pense à toi ! Gros bisous !', 'Mình nhớ bạn! Hôn bạn nhiều!'],
      ],
    },
    {
      t: 'Bày tỏ cảm xúc, cảm giác & Sự ngạc nhiên (tr. 126)',
      l: [
        ["Ah bon ? C'est vrai ? Pas possible !", 'Thật sao? Có thật không? Không thể nào!'],
        ["Je suis ravi(e) / content(e) / excité(e) ! C'était inoubliable !", 'Mình rất vui / hào hứng! Thật khó quên!'],
        ["Je suis déçu(e) / fatigué(e) / angoissé(e). C'était horrible !", 'Mình thất vọng / mệt / lo lắng. Thật kinh khủng!'],
        ["J'ai chaud ! / J'ai froid ! / Ça pique !", 'Mình nóng quá! / Mình lạnh quá! / Cay quá / chích quá!'],
      ],
    },
  ],

  vh: {
    t: 'Văn hóa du lịch & Cộng đồng Pháp ngữ (tr. 123)',
    l: [
      ['Kỳ nghỉ của người Pháp', 'Từ năm 1936, người lao động Pháp có chế độ nghỉ phép có lương (congés payés), hiện nay là 5 tuần/năm. Tháng 7 (juillettistes) và tháng 8 (aoûtiens) là hai đợt nghỉ hè cao điểm nhất.', 'Khoảng 65 % người Pháp đi du lịch trong nước, đặc biệt tới vùng biển phía Nam, Bretagne và dãy núi Alpes.'],
      ['Các nhà văn du ký Pháp ngữ', 'Jules Verne (Vòng quanh thế giới trong 80 ngày), Nicolas Bouvier (Thụy Sĩ) hay Dany Laferrière (Haïti – Québec) nổi tiếng với các tác phẩm kể lại hành trình khám phá thế giới.', 'Cụm từ carnet de voyage chỉ cuốn sổ ghi chép, vẽ tranh trong chuyến đi.'],
      ['Oh, le cliché ! « Người Pháp không thích đi du lịch nước ngoài ? »', 'Đa số người Pháp chọn nghỉ trong nước vì đất nước Pháp có đủ biển, núi, nông thôn và di sản phong phú, nhưng tỷ lệ đi du lịch châu Âu (Tây Ban Nha, Ý, Bồ Đào Nha) và thế giới vẫn tăng đều mỗi năm.', 'Pháp cũng là điểm đến du lịch số 1 thế giới về lượng khách quốc tế!'],
    ],
  },

  vocab: [
    {
      g: 'Chỗ ở & Phương tiện du lịch',
      l: [
        ['les vacances (f)', 'le vakɑ̃s', 'kỳ nghỉ (luôn số nhiều)', 'Bonnes vacances à tous !', 'Chúc mọi người kỳ nghỉ vui vẻ!'],
        ['le voyage', 'lə vwajaʒ', 'chuyến du lịch', 'Nous préparons un grand voyage.', 'Chúng mình đang chuẩn bị một chuyến đi lớn.'],
        ['le voyageur, la voyageuse', 'lə vwajaʒœʁ, la vwajaʒøz', 'du khách, hành khách', 'Les voyageurs attendent sur le quai.', 'Hành khách đang chờ trên sân ga.'],
        ["l'hébergement (m)", 'lebɛʁʒəmɑ̃', 'chỗ lưu trú', 'Quel hébergement choisis-tu ?', 'Bạn chọn loại chỗ ở nào?'],
        ["l'hôtel (m)", 'lotɛl', 'khách sạn', 'L’hôtel est plus confortable que le camping.', 'Khách sạn thoải mái hơn cắm trại.'],
        ['le camping', 'lə kɑ̃piŋ', 'khu cắm trại', 'Le camping est moins cher.', 'Cắm trại rẻ hơn.'],
        ["l'auberge de jeunesse (f)", 'lobɛʁʒ də ʒœnɛs', 'nhà nghỉ thanh niên (hostel)', 'J’ai dormi dans une auberge de jeunesse.', 'Mình đã ngủ ở nhà nghỉ thanh niên.'],
        ["la chambre d'hôtes", 'la ʃɑ̃bʁ dot', 'nhà nghỉ gia đình (homestay / B&B)', 'L’accueil en chambre d’hôtes est chaleureux.', 'Sự đón tiếp ở homestay rất ấm áp.'],
        ['la location de vacances', 'la lɔkasjɔ̃ də vakɑ̃s', 'nhà thuê ngắn hạn dịp nghỉ', 'Ils ont pris une location de vacances près de la mer.', 'Họ thuê căn nhà nghỉ gần biển.'],
        ['le départ', 'lə depaʁ', 'khởi hành', 'Le départ est prévu à 8 h.', 'Giờ khởi hành dự kiến là 8 giờ.'],
        ['le retour', 'lə ʁətuʁ', 'trở về', 'Le retour est dimanche soir.', 'Chuyến về vào tối Chủ nhật.'],
        ['le billet', 'lə bijɛ', 'vé (tàu, máy bay)', 'J’ai réservé mes billets en ligne.', 'Mình đã đặt vé trực tuyến.'],
        ["l'avion (m)", 'lavjɔ̃', 'máy bay', 'L’avion est plus rapide que le train.', 'Máy bay nhanh hơn tàu hỏa.'],
        ['le train', 'lə tʁɛ̃', 'tàu hỏa', 'On part en train de la gare de Lyon.', 'Mình đi tàu từ ga Lyon.'],
        ['la piscine', 'la pisin', 'hồ bơi', 'Il y a une grande piscine au camping.', 'Khu cắm trại có hồ bơi lớn.'],
        ['le parking', 'lə paʁkiŋ', 'bãi đỗ xe', 'Le parking de l’hôtel est gratuit.', 'Bãi đỗ xe khách sạn miễn phí.'],
        ['le wifi', 'lə wifi', 'mạng wifi', 'Vous avez le wifi dans les chambres ?', 'Trong phòng có wifi không ạ?'],
        ['les draps fournis (m)', 'le dʁa fuʁni', 'có sẵn ga trải giường', 'Les draps fournis sont compris dans le prix.', 'Ga trải giường đã bao gồm trong giá.'],
        ['le petit déjeuner compris', 'lə pəti deʒœne kɔ̃pʁi', 'đã bao gồm bữa sáng', 'La chambre coûte 70 €, petit déjeuner compris.', 'Phòng giá 70 €, gồm cả bữa sáng.'],
        ['animaux acceptés', 'animo aksɛpte', 'cho phép mang thú cưng', 'On peut venir avec le chien : animaux acceptés !', 'Có thể dắt chó theo: nhận thú cưng!'],
        ['tranquille', 'tʁɑ̃kil', 'yên tĩnh, thanh bình', 'La montagne est plus tranquille que la ville.', 'Vùng núi yên tĩnh hơn thành phố.'],
        ['rapide', 'ʁapid', 'nhanh', 'Le TGV est un train très rapide.', 'TGV là tàu cao tốc rất nhanh.'],
        ['écologique', 'ekɔlɔʒik', 'thân thiện môi trường', 'Le vélo est plus écologique que la voiture.', 'Xe đạp thân thiện môi trường hơn ô tô.'],
        ['préférer', 'pʁefeʁe', 'thích hơn', 'Je préfère la mer à la montagne.', 'Mình thích biển hơn núi.'],
        ['hésiter', 'ezite', 'phân vân, do dự', 'J’hésite entre deux hôtels.', 'Mình đang phân vân giữa hai khách sạn.'],
      ],
    },
    {
      g: 'Hành lý & Động từ nhóm -ir',
      l: [
        ['la valise', 'la valiz', 'vali hành lý', 'Je fais ma valise ce soir.', 'Tối nay mình soạn vali.'],
        ['le passeport', 'lə paspɔʁ', 'hộ chiếu', 'N’oublie pas ton passeport !', 'Đừng quên hộ chiếu nhé!'],
        ['le visa', 'lə viza', 'thị thực (visa)', 'Il faut un visa pour ce pays ?', 'Đi nước này có cần visa không?'],
        ['le vaccin', 'lə vaksɛ̃', 'vắc-xin tiêm phòng', 'J’ai fait mes vaccins avant de partir.', 'Mình đã tiêm phòng trước khi đi.'],
        ["l'appareil photo (m)", 'lapaʁɛj fɔto', 'máy ảnh', 'Il prend son appareil photo pour le voyage.', 'Anh ấy mang theo máy ảnh cho chuyến đi.'],
        ['le chargeur', 'lə ʃaʁʒœʁ', 'cục sạc', 'Où est mon chargeur de téléphone ?', 'Sạc điện thoại của mình đâu rồi?'],
        ["l'adaptateur de voyage (m)", 'ladaptatœʁ də vwajaʒ', 'ổ chuyển đổi phích cắm du lịch', 'Prends un adaptateur de voyage pour le Canada.', 'Mang ổ chuyển đổi phích cắm khi đi Canada nhé.'],
        ['la crème solaire', 'la kʁɛm sɔlɛʁ', 'kem chống nắng', 'Mets de la crème solaire sur la plage !', 'Bôi kem chống nắng ngoài bãi biển đi!'],
        ['les lunettes de soleil (f)', 'le lynɛt də sɔlɛj', 'kính râm', 'J’ai oublié mes lunettes de soleil.', 'Mình quên kính râm rồi.'],
        ['le maillot de bain', 'lə majo də bɛ̃', 'đồ bơi', 'N’oublie pas ton maillot de bain.', 'Đừng quên đồ bơi nhé.'],
        ["l'anti-moustiques (m)", 'lɑ̃timustik', 'thuốc chống muỗi', 'Dans le sud, prends de l’anti-moustiques.', 'Đi miền nam nhớ mang thuốc chống muỗi.'],
        ['le guide de voyage', 'lə ɡid də vwajaʒ', 'sách hướng dẫn du lịch', 'Je lis mon guide de voyage dans le train.', 'Mình đọc sách hướng dẫn du lịch trên tàu.'],
        ['choisir', 'ʃwaziʁ', 'chọn lựa', 'Nous choisissons un hôtel près du centre.', 'Chúng mình chọn khách sạn gần trung tâm.', 'Nhóm 2 (-iss-): nous choisissons.'],
        ['finir', 'finiʁ', 'hoàn thành, kết thúc', 'Elles finissent leurs valises.', 'Họ đang soạn xong vali.', 'Nhóm 2 (-iss-): elles finissent.'],
        ['réfléchir', 'ʁefleʃiʁ', 'suy nghĩ, cân nhắc', 'Nous réfléchissons encore pour les dates.', 'Chúng mình vẫn đang cân nhắc ngày đi.', 'Nhóm 2 (-iss-): nous réfléchissons.'],
        ['remplir', 'ʁɑ̃pliʁ', 'điền vào, làm đầy', 'Tu remplis ta valise trop vite !', 'Cậu nhét đầy vali nhanh quá!', 'Nhóm 2 (-iss-): nous remplissons.'],
        ['rougir', 'ʁuʒiʁ', 'đỏ mặt, cháy nắng đỏ da', 'Je rougis vite au soleil.', 'Mình dễ bị đỏ da ngoài nắng.', 'Nhóm 2 (-iss-): nous rougissons.'],
        ['partir', 'paʁtiʁ', 'rời đi, khởi hành', 'Ils partent en vacances demain.', 'Ngày mai họ đi nghỉ mát.', 'Nhóm 3 (không -iss-): je pars, nous partons.'],
        ['sortir', 'sɔʁtiʁ', 'ra ngoài, đi chơi', 'Vous sortez souvent le soir ?', 'Buổi tối các bạn có hay ra ngoài không?', 'Nhóm 3: je sors, nous sortons.'],
      ],
    },
    {
      g: 'Tại sân bay',
      l: [
        ["l'aéroport (m)", 'laeʁɔpɔʁ', 'sân bay', 'Nous allons à l’aéroport en taxi.', 'Chúng mình ra sân bay bằng taxi.'],
        ['le terminal', 'lə tɛʁminal', 'nhà ga (sân bay)', 'Le vol part du terminal 2.', 'Chuyến bay cất cánh từ nhà ga số 2.'],
        ['la piste', 'la pist', 'đường băng', 'L’avion roule sur la piste.', 'Máy bay chạy trên đường băng.'],
        ['la tour de contrôle', 'la tuʁ də kɔ̃tʁɔl', 'tháp không lưu', 'La tour de contrôle guide le pilote.', 'Tháp không lưu hướng dẫn phi công.'],
        ['le tableau des départs', 'lə tablo de depaʁ', 'bảng giờ khởi hành', 'Je regarde le tableau des départs.', 'Mình xem bảng giờ khởi hành.'],
        ["l'embarquement (m)", 'lɑ̃baʁkəmɑ̃', 'lên máy bay', 'L’embarquement commence à 10 h.', 'Bắt đầu lên máy bay lúc 10 giờ.'],
        ['embarquer', 'ɑ̃baʁke', 'lên tàu / máy bay', 'Les passagers embarquent porte B12.', 'Hành khách lên máy bay ở cửa B12.'],
        ['le décollage', 'lə dekɔlaʒ', 'cất cánh', 'Attachez vos ceintures pour le décollage.', 'Thắt dây an toàn khi cất cánh.'],
        ['décoller', 'dekɔle', 'cất cánh', 'L’avion décolle à l’heure.', 'Máy bay cất cánh đúng giờ.'],
        ["l'atterrissage (m)", 'latɛʁisaʒ', 'hạ cánh', 'L’atterrissage est prévu à 18 h.', 'Dự kiến hạ cánh lúc 18 giờ.'],
        ['atterrir', 'atɛʁiʁ', 'hạ cánh', 'Nous atterrissons à Paris.', 'Chúng ta sắp hạ cánh xuống Paris.'],
        ['le passager, la passagère', 'lə pasaʒe, la pasaʒɛʁ', 'hành khách', 'Tous les passagers sont assis.', 'Tất cả hành khách đã ngồi vào chỗ.'],
        ['le pilote', 'lə pilɔt', 'phi công', 'Le pilote annonce le temps de vol.', 'Phi công thông báo thời gian bay.'],
      ],
    },
    {
      g: 'Bưu thiếp & Động từ đi với être',
      l: [
        ['la carte postale', 'la kaʁt pɔstal', 'bưu thiếp', 'Je t’envoie une carte postale de Nice.', 'Mình gửi bạn tấm bưu thiếp từ Nice.'],
        ['la plage', 'la plaʒ', 'bãi biển', 'On est allés à la plage tous les jours.', 'Ngày nào bọn mình cũng ra bãi biển.'],
        ['la montagne', 'la mɔ̃taɲ', 'vùng núi', 'En été, j’aime marcher à la montagne.', 'Mùa hè mình thích đi bộ leo núi.'],
        ['la mer', 'la mɛʁ', 'biển', 'L’hôtel est juste en face de la mer.', 'Khách sạn ngay đối diện biển.'],
        ['le soleil', 'lə sɔlɛj', 'mặt trời, ánh nắng', 'Il y avait beaucoup de soleil.', 'Trời có rất nhiều nắng.'],
        ['le souk', 'lə suk', 'khu chợ truyền thống (Bắc Phi)', 'Nous sommes allés au souk à Marrakech.', 'Chúng mình đã đi chợ souk ở Marrakech.'],
        ['les spécialités (f)', 'le spesjalite', 'món đặc sản', 'J’ai goûté des spécialités locales.', 'Mình đã nếm thử đặc sản địa phương.'],
        ['arriver', 'aʁive', 'đến nơi', 'Ma cousine est arrivée hier.', 'Chị họ mình đã đến hôm qua.', 'Passé composé với être!'],
        ['entrer', 'ɑ̃tʁe', 'bước vào', 'Ils sont entrés dans le musée.', 'Họ đã bước vào bảo tàng.', 'Passé composé với être!'],
        ['rester', 'ʁɛste', 'ở lại', 'Nous sommes restés une semaine.', 'Chúng mình đã ở lại một tuần.', 'Passé composé với être!'],
        ['tomber', 'tɔ̃be', 'ngã, rơi', 'Il est tombé dans l’escalier.', 'Cậu ấy bị ngã cầu thang.', 'Passé composé với être!'],
        ['rentrer', 'ʁɑ̃tʁe', 'trở về nhà', 'Elle est rentrée tard hier soir.', 'Tối qua cô ấy về muộn.', 'Passé composé với être!'],
        ['descendre', 'desɑ̃dʁ', 'đi xuống', 'Je suis descendu à la réception.', 'Tôi đã xuống quầy lễ tân.', 'Quá khứ phân từ: descendu (với être).'],
        ['passer par', 'pase paʁ', 'đi ngang qua', 'Nous sommes passés par Lyon.', 'Chúng mình đã ghé qua Lyon.', 'Passé composé với être!'],
        ['se baigner', 'sə bɛɲe', 'tắm biển / bơi', 'On va se baigner cet après-midi.', 'Chiều nay bọn mình sẽ đi tắm biển.'],
      ],
    },
    {
      g: 'Cảm xúc & Cảm nhận chuyến đi',
      l: [
        ['content, contente', 'kɔ̃tɑ̃, kɔ̃tɑ̃t', 'vui mừng, hài lòng', 'Je suis très contente de mon séjour.', 'Mình rất hài lòng với chuyến nghỉ.'],
        ['excité, excitée', 'ɛksite', 'hào hứng, phấn khích', 'Elle part au Canada demain, elle est excitée !', 'Mai cô ấy đi Canada nên rất hào hứng!'],
        ['décontracté, décontractée', 'dekɔ̃tʁakte', 'thư thái, thoải mái', 'En vacances, je suis complètement décontracté.', 'Đi nghỉ mình hoàn toàn thư thái.'],
        ['triste', 'tʁist', 'buồn', 'Les vacances sont finies, je suis triste.', 'Kỳ nghỉ hết rồi, mình buồn quá.'],
        ['fatigué, fatiguée', 'fatiɡe', 'mệt mỏi', 'Il n’a pas dormi, il est fatigué.', 'Anh ấy chưa ngủ nên rất mệt.'],
        ['angoissé, angoissée', 'ɑ̃ɡwase', 'lo âu, hồi hộp', 'Il a peur de l’avion, il est angoissé.', 'Anh ấy sợ đi máy bay nên lo lắng.'],
        ['déçu, déçue', 'desy', 'thất vọng', 'L’hôtel était bruyant, nous sommes déçus.', 'Khách sạn ồn quá, chúng mình thấy thất vọng.'],
        ['avoir peur', 'avwaʁ pœʁ', 'sợ hãi', 'Tu as peur de prendre l’avion ?', 'Bạn có sợ đi máy bay không?'],
        ['avoir chaud', 'avwaʁ ʃo', 'thấy nóng', 'Ouvre la fenêtre, j’ai chaud !', 'Mở cửa sổ đi, mình nóng quá!'],
        ['avoir froid', 'avwaʁ fʁwa', 'thấy lạnh', 'Prends un pull si tu as froid.', 'Mặc áo len vào nếu bạn lạnh.'],
        ['délicieux, délicieuse', 'delisjø, delisjøz', 'ngon tuyệt', 'Les repas étaient délicieux !', 'Các bữa ăn ngon tuyệt vời!'],
        ['horrible', 'ɔʁibl', 'kinh khủng, tệ hại', 'Il pleuvait tout le temps, c’était horrible !', 'Trời mưa suốt, thật kinh khủng!'],
        ['inoubliable', 'inublijabl', 'không thể nào quên', 'C’était un voyage inoubliable !', 'Đó là một chuyến đi khó quên!'],
        ['raté, ratée', 'ʁate', 'hỏng bét, thất bại', 'Des vacances ratées sous la pluie.', 'Một kỳ nghỉ hỏng bét dưới mưa.'],
      ],
    },
  ],

  docs: [
    {
      id: 'A',
      anh: 'A',
      t: 'Je réserve les billets…',
      vi: 'Hai người bạn so sánh các lựa chọn khách sạn, nhà nghỉ và đặt vé trực tuyến',
      p: 118,
      l: [
        ['Claire', "Regarde ce site de réservation ! Pour notre week-end à Biarritz, on choisit l'hôtel ou la chambre d'hôtes ?", 'Xem trang đặt phòng này đi! Cuối tuần đi Biarritz, mình chọn khách sạn hay homestay?'],
        ['Julien', "L'hôtel est plus proche de la plage, mais la chambre d'hôtes est moins chère et plus tranquille. En plus, le petit déjeuner est compris !", 'Khách sạn gần biển hơn, nhưng homestay rẻ hơn và yên tĩnh hơn. Hơn nữa lại bao gồm bữa sáng!'],
        ['Claire', "Et le camping ? Il a une grande piscine et c'est aussi agréable que la chambre d'hôtes.", 'Còn khu cắm trại thì sao? Có hồ bơi lớn và dễ chịu không kém homestay đâu.'],
        ['Julien', "Oui, mais l'accueil en chambre d'hôtes est meilleur ! On y va en train ? C'est plus écologique que l'avion.", 'Ừ, nhưng sự đón tiếp ở homestay tốt hơn! Mình đi tàu nhé? Thân thiện môi trường hơn máy bay.'],
      ],
      q: [
        { q: 'Pourquoi Julien préfère-t-il la chambre d’hôtes ?', o: ["C'est plus cher.", "C'est moins cher, plus tranquille et l'accueil est meilleur.", "Il y a un aéroport à côté."], a: 1, w: 'Meilleur là dạng so sánh hơn của bon.' },
        { k: 'ghep', q: 'Associez chaque avantage au bon choix.', cap: [["L'hôtel", 'plus proche de la plage'], ["La chambre d'hôtes", 'moins chère, petit déjeuner compris'], ['Le camping', 'une grande piscine'], ['Le train', 'plus écologique']], w: 'Chú ý các cụm so sánh: plus … que, moins … que, aussi … que.' },
      ],
    },
    {
      id: 'B',
      anh: 'B',
      t: "L'art de faire sa valise",
      vi: 'Bí kíp soạn hành lý gọn nhẹ trước khi lên đường',
      p: 120,
      l: [
        ['Conseils', "Avant de partir, réfléchissez bien ! Vérifiez votre passeport, votre visa et vos vaccins. N'oubliez pas le chargeur de téléphone et l'adaptateur de voyage.", 'Trước khi lên đường, hãy cân nhắc kỹ! Kiểm tra hộ chiếu, visa và lịch tiêm phòng. Đừng quên sạc điện thoại và ổ cắm chuyển đổi.'],
        ['Conseils', "Choisissez des vêtements légers selon la météo. Si vous partez au soleil, prenez de la crème solaire, un maillot de bain et des lunettes de soleil. Ne remplissez pas trop votre valise !", 'Hãy chọn quần áo nhẹ tùy thời tiết. Nếu đi xứ nắng, mang kem chống nắng, đồ bơi và kính râm. Đừng nhét vali quá chặt!'],
      ],
      q: [
        { k: 'nhom', q: 'Đồ nào là giấy tờ/điện tử, đồ nào dùng cho bãi biển?', nhom: ['Papiers & Électronique', 'Pour la plage'], o: [['le passeport', 0], ['le visa', 0], ['le chargeur', 0], ["l'adaptateur", 0], ['la crème solaire', 1], ['le maillot de bain', 1], ['les lunettes de soleil', 1]], w: 'Phân loại theo nhóm giúp soạn vali không sót món nào.' },
      ],
    },
    {
      id: 'C',
      anh: 'C',
      t: 'Embarquement immédiat',
      vi: 'Khám phá quy trình tại sân bay từ lúc lên máy bay đến khi hạ cánh (Video 8)',
      p: 122,
      l: [
        ['Voix off', "À l'aéroport, les voyageurs consultent le tableau des départs puis se rendent au terminal pour l'embarquement.", 'Tại sân bay, hành khách xem bảng giờ bay rồi di chuyển tới nhà ga để lên máy bay.'],
        ['Voix off', "La tour de contrôle donne l'autorisation au pilote. L'avion roule sur la piste et décolle ! Quelques heures plus tard, c'est l'atterrissage : bienvenue à destination !", 'Tháp không lưu cấp phép cho phi công. Máy bay lăn bánh trên đường băng rồi cất cánh! Vài giờ sau là lúc hạ cánh: chào mừng tới điểm đến!'],
      ],
      q: [
        { k: 'bo', q: "Remettez les étapes d'un vol dans l'ordre (1 à 4).", d: [['Consulter le tableau des départs : ___', '1'], ['Embarquer dans l’avion : ___', '2'], ['Le décollage sur la piste : ___', '3'], ["L'atterrissage à destination : ___", '4']], w: 'Décoller (cất cánh) ≠ atterrir (hạ cánh).' },
      ],
    },
    {
      id: 'D',
      anh: 'D',
      t: 'Culture voyage',
      vi: 'Thói quen nghỉ hè và du lịch của người Pháp',
      p: 123,
      l: [
        ['Article', "En France, juillet et août sont les mois des grandes vacances. Beaucoup de familles choisissent la plage en Bretagne, sur la Côte d'Azur, ou la randonnée à la montagne.", 'Ở Pháp, tháng 7 và tháng 8 là mùa nghỉ hè lớn. Nhiều gia đình chọn biển ở Bretagne, Côte d’Azur hoặc đi bộ leo núi.'],
        ['Article', "D'autres voyageurs partent à l'étranger découvrir de nouvelles cultures et écrivent un carnet de voyage ou des cartes postales à leurs proches.", 'Những du khách khác ra nước ngoài khám phá văn hóa mới và viết sổ hành trình hoặc gửi bưu thiếp cho người thân.'],
      ],
      q: [
        { q: 'Quels sont les deux grands mois de vacances en France ?', o: ['mars et avril', 'juillet et août', 'octobre et novembre'], a: 1, w: 'Người đi tháng 7 gọi là juillettistes, tháng 8 là aoûtiens.' },
      ],
    },
    {
      id: 'E',
      anh: 'E',
      t: "N'oublie pas de m'écrire…",
      vi: 'Bưu thiếp từ chuyến du lịch nước ngoài dùng Passé composé với être',
      p: 124,
      l: [
        ['Carte postale de Léa', "Coucou Thomas ! Nous sommes partis dimanche matin et nous sommes arrivés à Marrakech à midi. L'hôtel est magnifique !", 'Chào Thomas! Bọn mình khởi hành sáng Chủ nhật và đến Marrakech lúc giữa trưa. Khách sạn đẹp tuyệt!'],
        ['Carte postale de Léa', "Lundi, nous sommes allés au souk et nous sommes restés deux heures à goûter des spécialités délicieuses. Hier soir, je suis sortie avec mes amis sur la grande place. On rentre samedi. Gros bisous ! Léa", 'Thứ Hai bọn mình đi chợ souk và ở lại hai tiếng nếm đặc sản ngon tuyệt. Tối qua mình đi chơi cùng bạn ngoài quảng trường lớn. Thứ Bảy bọn mình về. Hôn bạn nhiều! Léa'],
      ],
      q: [
        { k: 'bo', q: 'Relevez les verbes conjugués avec « être » dans la carte postale.', d: [['Nous ___ partis dimanche.', 'sommes'], ['Nous sommes ___ à Marrakech.', 'arrivés'], ['Nous sommes ___ au souk.', 'allés'], ['Je ___ sortie hier soir.', 'suis']], w: 'Chú ý hợp giống và số của quá khứ phân từ với chủ ngữ: Léa (nữ) → je suis sortie.' },
      ],
    },
    {
      id: 'F',
      anh: 'F',
      t: 'Vacances ratées !',
      vi: 'Hai người bạn kể lại kỷ niệm chuyến nghỉ gặp thời tiết xấu',
      p: 126,
      l: [
        ['Marc', "Alors, tes vacances à la mer, c'était bien ?", 'Thế kỳ nghỉ ở biển của cậu có vui không?'],
        ['Sophie', "Oh non, c'était horrible ! Il faisait froid et il y avait du vent tous les jours. Nous sommes restés à l'hôtel !", 'Ôi không, kinh khủng lắm! Trời lạnh và gió suốt ngày. Bọn mình toàn ở trong khách sạn!'],
        ['Marc', "Pas possible ! Moi, l'année dernière en Corse, il faisait très chaud, il y avait du soleil et c'était inoubliable !", 'Không thể nào! Năm ngoái mình đi đảo Corse, trời rất ấm nắng, thật không thể quên!'],
      ],
      q: [
        { k: 'nhom', q: 'Phân loại câu kể về kỳ nghỉ của Sophie hay của Marc.', nhom: ['Sophie', 'Marc'], o: [["C'était horrible.", 0], ['Il faisait froid.', 0], ['Il y avait du vent.', 0], ['Il faisait très chaud.', 1], ["C'était inoubliable.", 1]], w: 'C’était, il faisait, il y avait là dạng quá khứ mô tả (imparfait).' },
      ],
    },
    {
      id: 'M',
      ten: 'Bài ôn DELF',
      t: 'Carte postale de vacances',
      vi: 'Mẫu bưu thiếp chuẩn bài viết DELF A1 (40–50 từ)',
      p: 130,
      l: [
        ['Modèle DELF', "Salut Paul, Je suis en vacances à Nice avec ma sœur ! Nous sommes arrivées mardi en train. L'hôtel est super et moins cher qu'à Paris. Il fait chaud, nous sommes allées à la plage et nous avons mangé des spécialités niçoises. C'est génial ! À bientôt, Emma", 'Chào Paul, Mình đang nghỉ mát ở Nice cùng chị gái! Bọn mình đến hôm thứ Ba bằng tàu. Khách sạn tuyệt mà rẻ hơn ở Paris. Trời ấm, bọn mình đã ra biển và ăn đặc sản vùng Nice. Tuyệt lắm! Hẹn sớm gặp, Emma'],
      ],
      q: [
        { q: 'Comment Emma et sa sœur sont-elles arrivées à Nice ?', o: ['en avion', 'en train', 'en voiture'], a: 1, w: 'En train = bằng tàu hỏa.' },
        { q: 'Pourquoi Emma écrit-elle « arrivées » avec -es ?', o: ['Parce qu’il y a deux filles (féminin pluriel).', 'Parce que Nice est féminin.', 'Parce que le verbe utilise avoir.'], a: 0, w: 'Với être, quá khứ phân từ hợp giống và số theo chủ ngữ (Emma và chị gái = nữ số nhiều → -ées).' },
      ],
    },
  ],

  gram: [
    {
      n: 'La comparaison (1) : plus / moins / aussi … que',
      vi: 'So sánh với tính từ (tr. 119)',
      tb: [
        ['Loại so sánh', 'Công thức', 'Ví dụ'],
        ['So sánh hơn (+)', 'plus + tính từ + que', "L'hôtel est plus confortable que le camping."],
        ['So sánh kém (−)', 'moins + tính từ + que', "Le bus est moins cher que le train."],
        ['So sánh bằng (=)', 'aussi + tính từ + que', 'Ma chambre est aussi grande que ta chambre.'],
        ['Bất quy tắc: bon', 'meilleur(e)(s) que (KHÔNG nói plus bon)', "L'accueil est meilleur à l'auberge."],
        ['Bất quy tắc: mauvais', 'pire / plus mauvais que', 'Le service ici est pire que là-bas.'],
      ],
      p: [
        'Tính từ luôn hợp giống và số với danh từ đứng trước: La piscine est plus grande.',
        'Trước nguyên âm hoặc h câm, que rút gọn thành qu’: moins cher qu’à Paris.',
        'Tuyệt đối không nói “plus bon” — luôn dùng meilleur / meilleure / meilleurs / meilleures.',
      ],
      ex: [
        ['Le train est plus rapide que le bus.', 'Tàu hỏa nhanh hơn xe buýt.'],
        ['Les repas sont meilleurs à la maison.', 'Bữa ăn ở nhà ngon hơn.'],
      ],
      loi: ["L'accueil est plus bon ici.", "L'accueil est meilleur ici.", 'So sánh hơn của bon là meilleur.'],
    },
    {
      n: 'Les verbes en -ir au présent (choisir / partir)',
      vi: 'Động từ đuôi -ir ở thì hiện tại: 2 nhóm lớn (tr. 120)',
      tb: [
        ['Ngôi', 'Nhóm 2 có -iss- (choisir, finir, réfléchir, remplir, rougir)', 'Nhóm 3 không -iss- (partir, sortir, dormir)'],
        ['je', 'choisis', 'pars'],
        ['tu', 'choisis', 'pars'],
        ['il / elle / on', 'choisit', 'part'],
        ['nous', 'choisissons', 'partons'],
        ['vous', 'choisissez', 'partez'],
        ['ils / elles', 'choisissent', 'partent'],
      ],
      p: [
        'Nhóm 2 (choisir, finir, réfléchir, remplir, rougir): thêm -iss- ở 3 ngôi số nhiều (nous, vous, ils/elles).',
        'Nhóm 3 (partir, sortir, dormir): ở số ít bỏ phụ âm cuối thân từ (t/m) → je pars, tu sors, il dort; ở số nhiều giữ lại → nous partons, ils dorment.',
      ],
      ex: [
        ['Nous réfléchissons encore pour les vacances.', 'Chúng mình vẫn đang cân nhắc cho kỳ nghỉ.'],
        ['Mes amis partent demain en avion.', 'Bạn mình ngày mai đi máy bay.'],
      ],
      loi: ['Nous choisisons un hôtel.', 'Nous choisissons un hôtel.', 'Động từ nhóm 2 có hai chữ s (-issons, -issez, -issent).'],
    },
    {
      n: 'Le passé composé (2) avec être',
      vi: 'Quá khứ kép với trợ động từ être & Quy tắc hợp giống số (tr. 125)',
      tb: [
        ['14 động từ chuyển động đi với être', 'aller (allé) · venir (venu) · arriver (arrivé) · partir (parti) · entrer (entré) · sortir (sorti) · monter (monté) · descendre (descendu) · rester (resté) · tomber (tombé) · passer (passé) · rentrer (rentré) · naître (né) · mourir (mort)'],
        ['Đực số ít', 'Il est parti.'],
        ['Cái số ít (+ e)', 'Elle est partie.'],
        ['Đực số nhiều (+ s)', 'Ils sont partis.'],
        ['Cái số nhiều (+ es)', 'Elles sont parties.'],
      ],
      p: [
        'Các động từ chỉ sự di chuyển, đến/đi, ở lại, sinh/mất (14 động từ) và TẤT CẢ động từ phản thân (se…) đều chia với trợ động từ être ở Passé composé.',
        'Bắt buộc hợp giống và số của quá khứ phân từ với CHỦ NGỮ: thêm -e (nữ), -s (số nhiều), -es (nữ số nhiều).',
      ],
      ex: [
        ['Ma cousine est arrivée hier soir.', 'Chị họ mình đã đến tối qua.'],
        ['Nous sommes allés au Maroc en avril.', 'Chúng mình đã đi Maroc vào tháng Tư.'],
      ],
      loi: ['Elle a allé à la plage.', 'Elle est allée à la plage.', 'Aller đi với être và hợp giống cái theo elle → est allée.'],
    },
    {
      n: "L'imparfait des verbes impersonnels (c'était, il y avait, il faisait)",
      vi: 'Mô tả bối cảnh, thời tiết, cảm nhận trong quá khứ (tr. 126)',
      tb: [
        ['Hiện tại (Présent)', 'Quá khứ mô tả (Imparfait)', 'Ví dụ'],
        ["c'est", "c'était", "C'était génial ! / C'était horrible !"],
        ['il y a', 'il y avait', 'Il y avait beaucoup de touristes.'],
        ['il fait (thời tiết)', 'il faisait', 'Il faisait chaud / froid / beau / mauvais.'],
      ],
      p: [
        'Khi kể chuyện quá khứ: dùng Passé composé cho hành động đã xảy ra (Nous sommes allés à la plage), còn dùng Imparfait cho khung cảnh, thời tiết, cảm nhận (Il faisait beau, c’était super).',
      ],
      ex: [
        ["L'année dernière, il y avait moins de monde.", 'Năm ngoái có ít người hơn.'],
        ['Le week-end dernier, il faisait chaud.', 'Cuối tuần trước trời nóng.'],
      ],
      loi: ["Hier, il a fait très génial.", "Hier, c'était génial !", 'Nhận xét chung về chuyến đi/sự kiện dùng c’était + tính từ.'],
    },
  ],

  phon: [
    {
      t: 'Hai âm lướt [wa] và [wɛ̃] (tr. 122)',
      p: 'Âm [wa] viết là oi (moi, voiture, choisir, voyage). Âm [wɛ̃] (mũi hóa) viết là oin (loin, coin, besoin, moins, Pointe-à-Pitre).',
      l: [
        ['moi / moins', 'Mở miệng rõ với [wa], đẩy hơi qua mũi với [wɛ̃]', 88],
        ['voiture, choisir, voyage / loin, coin, besoin, moins', 'Nghe và phân biệt oi [wa] với oin [wɛ̃]', 89],
        ['Benoît voyage en voiture très loin avec moi. / Au coin des affaires, j’ai trouvé des accessoires.', 'Nghe và nhắc lại các câu luyện [wa] và [wɛ̃]', 90],
      ],
    },
    {
      t: 'Hai phụ âm [k] và [g] (tr. 128)',
      p: 'Âm [k] (vô thanh, không rung cổ) viết c (trước a, o, u), qu, k: camping, carte, paquet, souk. Âm [g] (hữu thanh, rung cổ) viết g (trước a, o, u), gu: gare, grand, guide, bagages.',
      l: [
        ['car / gare', 'Đặt tay lên cổ: [g] rung cổ, [k] không rung', 94],
        ['quai / gai · coût / goût · classe / glace', 'Nghe và phân biệt cặp [k] / [g]', 95],
        ['Jacques a pris mon guide des souks. / Il y a un parking dans le centre de Marrakech.', 'Nghe và nhắc lại cho rõ [k] và [g]', 96],
      ],
    },
  ],

  tro: {
    ochu: {
      t: [
        ['hotel', 7, 4, 'd', 'Khách sạn'],
        ['billet', 2, 6, 'n', 'Vé tàu / máy bay'],
        ['soleil', 5, 8, 'n', 'Mặt trời, ánh nắng'],
        ['avion', 3, 4, 'd', 'Máy bay'],
        ['train', 9, 5, 'd', 'Tàu hỏa'],
        ['voyage', 0, 4, 'n', 'Chuyến du lịch'],
        ['valise', 0, 4, 'd', 'Vali đựng đồ'],
        ['plage', 5, 0, 'd', 'Bãi biển'],
        ['camping', 2, 0, 'n', 'Khu cắm trại'],
        ['vacances', 2, 2, 'n', 'Kỳ nghỉ'],
      ],
    },
    tim: {
      luoi: ['GMPZLZRBZPV', 'ZVMRCSMMERP', 'RNSBATORTVL', 'MOARMRTLTTA', 'VTVSPONGELG', 'ARIPIPNVOIE', 'LAOSNRNGBNL', 'IINNGOORPSZ', 'SNLVACANCES', 'EHOTELSOGLM', 'PGPBILLETOG'],
      tu: ['vacances', 'valise', 'avion', 'hotel', 'plage', 'train', 'billet', 'soleil', 'camping', 'mer'],
    },
    do: {
      l: [
        ['On y met ses vêtements avant de partir en voyage.', 'Xếp quần áo vào đây trước khi đi du lịch.', 'valise'],
        ['On l’envoie aux amis depuis son lieu de vacances.', 'Gửi tấm này cho bạn bè từ nơi đi nghỉ.', 'carte postale'],
        ['On la met sur la peau pour se protéger du soleil.', 'Bôi lên da để chống nắng.', 'crème solaire'],
        ['C’est le moment où l’avion quitte la piste.', 'Thời điểm máy bay rời đường băng bay lên.', 'décollage'],
        ['On en a besoin pour entrer dans un pays étranger avec son passeport.', 'Cần giấy phép này cùng hộ chiếu khi nhập cảnh một số nước.', 'visa'],
      ],
    },
  },

  qz: [
    /* chặng 1 */
    { c: 1, id: '1a', k: 'bo', q: 'Hoàn thành câu so sánh (plus, moins, aussi, meilleur).', d: [["L'avion est ___ rapide que le train.", 'plus'], ['Le camping est ___ cher que l’hôtel.', 'moins'], ['Ma chambre fait 20 m², elle est ___ grande que ta chambre.', 'aussi'], ["L'accueil à l'auberge est ___ qu'à l'hôtel. (tốt hơn)", 'meilleur']], w: 'Bon → meilleur (không bao giờ dùng plus bon).' },
    { c: 1, id: '1b', k: 'chon', q: 'Câu nào so sánh đúng ngữ pháp?', o: ['La piscine est plus grand que le jardin.', 'La piscine est plus grande que le jardin.', 'La piscine est meilleur grande que le jardin.'], a: 1, w: 'Piscine là giống cái nên grand thêm e → grande.' },
    { c: 1, id: '1c', k: 'xep', q: 'Xe đạp thân thiện môi trường hơn ô tô.', o: ['est plus', 'que', 'Le vélo', 'écologique', 'la voiture.'], s: 'Le vélo est plus écologique que la voiture.', w: 'Plus + tính từ + que.' },
    { c: 1, id: '1d', k: 'loi', o: ['Les', 'repas', 'sont', 'plus bons', "à l'auberge."], a: 3, sua: "Les repas sont meilleurs à l'auberge.", w: 'So sánh hơn của bon (số nhiều) là meilleurs.' },
    { c: 1, id: '1e', k: 'ghep', q: 'Nối loại hình lưu trú với đặc điểm.', cap: [["l'hôtel", 'chambre privée, souvent plus cher'], ['le camping', 'tente ou bungalow, en plein air'], ["l'auberge de jeunesse", 'pas cher, idéal pour les jeunes'], ["la chambre d'hôtes", 'chez des habitants, petit déjeuner compris']], w: 'Bốn loại hình chỗ ở phổ biến nhất ở Pháp.' },

    /* chặng 2 */
    { c: 2, id: '2a', k: 'bo', q: 'Chia động từ đuôi -ir ở thì hiện tại.', d: [['Je (choisir) ___ un hôtel près de la mer.', 'choisis'], ['Nous (réfléchir) ___ encore.', 'réfléchissons'], ['Elles (finir) ___ leurs valises.', 'finissent'], ['Il (partir) ___ à 16 h.', 'part'], ['Mes enfants (dormir) ___ dans le train.', 'dorment']], w: 'Choisir, réfléchir, finir thêm -iss- ở số nhiều; partir, dormir thì không.' },
    { c: 2, id: '2b', k: 'nhom', q: 'Động từ nào thêm -iss- ở ngôi nous, động từ nào KHÔNG?', nhom: ['Có -iss- (nhóm 2)', 'Không -iss- (nhóm 3)'], o: [['choisir', 0], ['finir', 0], ['réfléchir', 0], ['rougir', 0], ['partir', 1], ['sortir', 1], ['dormir', 1]], w: 'Phân biệt rõ hai nhóm -ir giúp chia đúng ở nous/vous/ils.' },
    { c: 2, id: '2c', k: 'xep', q: 'Đừng quên hộ chiếu của bạn nhé!', o: ['ton', 'pas', "N'oublie", 'passeport !'], s: "N'oublie pas ton passeport !", w: 'Mệnh lệnh phủ định ngôi tu.' },
    { c: 2, id: '2d', k: 'loi', o: ['Nous', 'partissons', 'en', 'vacances', 'demain.'], a: 1, sua: 'Nous partons en vacances demain.', w: 'Partir không thêm -iss- → nous partons.' },
    { c: 2, id: '2e', k: 'dien', q: 'Pour ne pas rougir au soleil, je prends de la crème ___.', a: 'solaire', w: 'La crème solaire: kem chống nắng.' },

    /* chặng 3 */
    { c: 3, id: '3a', k: 'nhom', q: 'Âm [wa] (oi) hay âm [wɛ̃] (oin) ?', nhom: ['[wa]', '[wɛ̃]'], o: [['voiture', 0], ['loin', 1], ['choisir', 0], ['coin', 1], ['voyage', 0], ['besoin', 1], ['moins', 1], ['moi', 0]], w: 'Oi đọc [wa], oin đọc [wɛ̃].' },
    { c: 3, id: '3b', k: 'ghep', q: 'Nối từ vựng sân bay với nghĩa.', cap: [['le décollage', 'cất cánh'], ["l'atterrissage", 'hạ cánh'], ["l'embarquement", 'lên máy bay'], ['la piste', 'đường băng'], ['la tour de contrôle', 'tháp không lưu']], w: 'Từ vựng thiết yếu khi bay.' },
    { c: 3, id: '3c', k: 'chon', q: 'Trước khi vào máy bay, hành khách làm gì?', o: ['Ils atterrissent.', 'Ils embarquent.', 'Ils rougissent.'], a: 1, w: 'Embarquer: lên máy bay / lên tàu.' },
    { c: 3, id: '3d', k: 'xep', q: 'Máy bay cất cánh từ đường băng số 2.', o: ['de la piste', 'décolle', "L'avion", 'numéro 2.'], s: "L'avion décolle de la piste numéro 2.", w: 'Décoller de + địa điểm.' },
    { c: 3, id: '3e', k: 'dien', q: 'Je consulte le tableau des ___ pour connaître la porte.', a: 'départs', w: 'Le tableau des départs: bảng giờ khởi hành.' },

    /* chặng 4 */
    { c: 4, id: '4a', k: 'bo', q: 'Chia Passé composé với être (nhớ hợp giống số!).', d: [['Ma cousine (arriver) ___ hier.', 'est arrivée'], ['Mes parents (partir) ___ en Italie.', 'sont partis'], ['Elles (aller) ___ à la plage.', 'sont allées'], ['Tu (sortir) ___ hier soir ? (nam)', 'es sorti'], ['Nous (rester) ___ trois jours à Nice. (số nhiều)', 'sommes restés']], w: 'Nữ thêm -e, số nhiều thêm -s, nữ số nhiều thêm -es.' },
    { c: 4, id: '4b', k: 'nhom', q: 'Ở Passé composé, động từ nào chia với être, động từ nào chia với avoir ?', nhom: ['Với être', 'Với avoir'], o: [['aller', 0], ['partir', 0], ['arriver', 0], ['venir', 0], ['sortir', 0], ['manger', 1], ['dormir', 1], ['visiter', 1]], w: 'Manger, dormir, visiter chia với avoir!' },
    { c: 4, id: '4c', k: 'xep', q: 'Họ (nữ) đã đến thăm chúng mình.', o: ['nous', 'Elles', 'rendre visite.', 'sont venues'], s: 'Elles sont venues nous rendre visite.', w: 'Venir → venu(e)(s) với être.' },
    { c: 4, id: '4d', k: 'loi', o: ['Marie', 'est', 'arrivé', 'en', 'train.'], a: 2, sua: 'Marie est arrivée en train.', w: 'Marie là nữ nên arrivée phải thêm e.' },
    { c: 4, id: '4e', k: 'chon', q: 'Câu nào chia Passé composé ĐÚNG?', o: ['Nous avons parti tôt.', 'Nous sommes partis tôt.', 'Nous sommes parti tôt.'], a: 1, w: 'Partir chia với être và hợp số nhiều với nous → sommes partis.' },

    /* chặng 5 */
    { c: 5, id: '5a', k: 'bo', q: "Điền c'était, il y avait hoặc il faisait.", d: [['La semaine dernière, ___ très chaud.', 'il faisait'], ["L'année dernière, ___ beaucoup de touristes.", 'il y avait'], ['Nos vacances au Japon, ___ génial !', "c'était"], ['Hier soir, ___ du vent sur la plage.', 'il y avait']], w: 'Thời tiết (chaud/froid/beau) dùng il faisait; có (người/gió/mây) dùng il y avait; nhận xét dùng c’était.' },
    { c: 5, id: '5b', k: 'ghep', q: 'Nối tính từ cảm xúc với tình huống.', cap: [['fatigué', "Il n'a pas dormi de la nuit."], ['angoissé', "Il a peur de prendre l'avion."], ['excité', 'Il part au Canada demain !'], ['triste', 'Les vacances sont terminées.'], ['décontracté', 'Il se repose tranquillement au soleil.']], w: 'Từ vựng diễn tả tâm trạng khi đi du lịch.' },
    { c: 5, id: '5c', k: 'xep', q: 'Năm ngoái trời đẹp và có ít khách du lịch hơn.', o: ['il y avait', 'Il faisait beau', 'moins de touristes.', 'et'], s: 'Il faisait beau et il y avait moins de touristes.', w: 'Hai cụm imparfait hay đi cặp với nhau.' },
    { c: 5, id: '5d', k: 'loi', o: ['Hier,', 'il faisait', 'beaucoup', 'de', 'soleil.'], a: 1, sua: 'Hier, il y avait beaucoup de soleil.', w: 'Có danh từ (beaucoup de soleil) dùng il y avait; il faisait đi với tính từ (il faisait beau/chaud).' },
    { c: 5, id: '5e', k: 'noi', q: 'Kể ngắn gọn (4–5 câu) về một chuyến du lịch gần đây: đi đâu, đi bằng gì, thời tiết và cảm nhận.', mau: "L'été dernier, je suis allé à Da Nang avec ma famille. Nous sommes partis en avion et nous sommes restés quatre jours dans un hôtel près de la plage. Il faisait très beau et les plats étaient délicieux. C'était inoubliable !", vi: 'Mùa hè năm ngoái mình đã đi Đà Nẵng cùng gia đình. Chúng mình đi máy bay và ở 4 ngày tại khách sạn gần biển. Trời rất đẹp và đồ ăn ngon tuyệt. Thật khó quên!' },

    /* chặng 6 */
    { c: 6, id: '6a', k: 'nhom', q: 'Âm [k] hay âm [g] ?', nhom: ['[k]', '[g]'], o: [['camping', 0], ['gare', 1], ['quai', 0], ['guide', 1], ['souk', 0], ['grand', 1], ['carte', 0], ['bagages', 1]], w: 'c/qu/k → [k]; g/gu → [g].' },
    { c: 6, id: '6b', k: 'bo', q: 'Tổng ôn cả bài: điền từ còn thiếu.', d: [['Le train est ___ écologique que la voiture.', 'plus'], ['Nous (choisir) ___ toujours un petit hôtel.', 'choisissons'], ['Mes sœurs (arriver) ___ hier soir.', 'sont arrivées'], ['La semaine dernière, il ___ froid.', 'faisait']], w: 'Kết hợp đủ 4 điểm ngữ pháp Unité 8.' },
    { c: 6, id: '6c', k: 'xep', q: 'Bọn mình đã đi nghỉ ở vùng núi.', o: ['partis', 'à la montagne.', 'Nous sommes', 'en vacances'], s: 'Nous sommes partis en vacances à la montagne.', w: 'Partir en vacances + nơi chốn.' },
    { c: 6, id: '6d', k: 'chon', q: 'Điền đúng: « J’ai très ___, je vais mettre un pull. »', o: ['chaud', 'froid', 'peur'], a: 1, w: 'Avoir froid: cảm thấy lạnh.' },
    { c: 6, id: '6e', k: 'loi', o: ['Je', 'suis', 'allé', 'en', 'train', 'et', "j'ai", 'resté', 'trois', 'jours.'], a: 6, sua: 'Je suis allé en train et je suis resté trois jours.', w: 'Rester cũng chia với être (je suis resté).' },
    { c: 6, id: '6f', k: 'viet', q: 'Viết một tấm bưu thiếp (40–50 từ) gửi bạn từ nơi bạn đang đi nghỉ: thời tiết, chỗ ở, hoạt động đã làm và cảm nhận.', mau: "Coucou Minh ! Je suis en vacances à Hoi An avec mes amis. Nous sommes arrivés lundi en train. L'hôtel est calme et plus joli que sur les photos ! Il fait très beau, nous sommes allés à la plage et nous avons mangé des spécialités délicieuses. C'est génial ! Gros bisous, Lan", vi: 'Chào Minh! Mình đang nghỉ ở Hội An với bạn. Bọn mình đến hôm thứ Hai bằng tàu. Khách sạn yên tĩnh và đẹp hơn cả trên ảnh! Trời rất đẹp, bọn mình đã ra biển và ăn đặc sản ngon tuyệt. Tuyệt lắm! Hôn bạn nhiều, Lan' },

    /* ===== bài tập sách & sách bài tập ===== */
    { c: 1, sach: 1, id: 'c73-1', k: 'bo', q: 'Complétez les phrases comparatives.', d: [["Les repas sont ___ (bon) à l'auberge qu'à l'hôtel.", 'meilleurs'], ["Il fait ___ (froid +) qu'à la maison.", 'plus froid'], ["La chambre d'hôtel est ___ (tranquille +) que le camping.", 'plus tranquille'], ["La piscine est ___ (grand =) qu'un terrain de foot.", 'aussi grande']], w: 'Repas (đực số nhiều) → meilleurs; piscine (cái số ít) → grande.', src: 'Sách bài tập tr. 73, bài 1' },
    { c: 2, sach: 1, id: 'c74-3', k: 'nhom', ca: 51, q: 'Écoutez (Piste 51). Le verbe est au singulier ou au pluriel ?', nhom: ['Singulier', 'Pluriel'], o: [['a. Elle rougit au soleil.', 0], ['b. Ils réfléchissent beaucoup.', 1], ['c. Il part à 16 h.', 0], ['d. Elles finissent leur travail.', 1], ['e. Elle dort à l’hôtel.', 0], ['f. Il choisit un voyage en avion.', 0]], w: 'Ở số nhiều nhóm 2 nghe rất rõ âm -iss- [is].', src: 'Sách bài tập tr. 74, bài 3' },
    { c: 2, sach: 1, id: 'c74-4', k: 'bo', q: 'Conjuguez au présent.', d: [['Tu (remplir) ___ ta valise.', 'remplis'], ['Nous (réfléchir) ___ avant de choisir.', 'réfléchissons'], ['Vous (finir) ___ le travail à quelle heure ?', 'finissez'], ['Je (choisir) ___ la montagne.', 'choisis'], ['Ils (dormir) ___ au camping.', 'dorment'], ['Elle (sortir) ___ ce soir.', 'sort']], w: 'Phân biệt nhóm 2 (-iss-) và nhóm 3.', src: 'Sách bài tập tr. 74, bài 4' },
    { c: 3, sach: 1, id: 'c79-1', k: 'nhom', ca: 54, q: 'Écoutez (Piste 54). Trong các từ khóa sau, từ nào là [wa], từ nào là [wɛ̃] ?', nhom: ['[wa]', '[wɛ̃]'], o: [['voiture', 0], ['loin', 1], ['choisit', 0], ['coin', 1], ['besoin', 1], ['moins', 1], ['reçois', 0]], w: 'Nghe piste 54 để luyện phân biệt [wa] / [wɛ̃].', src: 'Sách bài tập tr. 79, phát âm bài 1' },
    { c: 4, sach: 1, id: 'c76-1', k: 'nhom', ca: 52, q: 'Écoutez (Piste 52). Le verbe se conjugue avec être ou avoir ?', nhom: ['Être', 'Avoir'], o: [['a. Je suis allé en Inde.', 0], ['b. Vous êtes partis quand ?', 0], ['c. Nous avons dormi dans une auberge.', 1], ['d. Elles sont venues nous rendre visite.', 0], ['e. Tu as mangé des spécialités ?', 1], ['f. Il est arrivé en train.', 0], ['g. Je suis sorti faire une promenade.', 0]], w: 'Dormir và manger đi với avoir.', src: 'Sách bài tập tr. 76, bài 1' },
    { c: 5, sach: 1, id: 'c78-c', k: 'ghep', ca: 53, q: 'Écoutez (Piste 53) et associez chaque phrase à une émotion / sensation.', cap: [['1. Ah bon ? C’est délicieux !', 'la surprise / le plaisir'], ['3. Je suis contente.', 'la joie'], ['5. J’ai chaud.', 'la sensation de chaleur'], ['6. Ça pique !', 'la douleur / le goût épicé']], w: 'Nghe ngữ điệu lên xuống trong piste 53.', src: 'Sách bài tập tr. 78, giao tiếp' },

    /* ===== bài kiểm tra Unité 8 (40 điểm = 8 bài x 5 câu) ===== */
    { c: 6, ktra: 1, id: 't1', k: 'bo', q: '1. Complétez avec un comparatif (plus, moins, aussi … que, pire).', d: [['Ma chambre fait 20 m², comme ta chambre. → Ma chambre est ___ grande que ta chambre.', 'aussi'], ['Le train coûte 100 €, le bus 30 €. → Le voyage en bus est ___ cher.', 'moins'], ["L'accueil n'est pas bon mais ici c'est ___ (mauvais) : c'est horrible !", 'pire', ['plus mauvais']], ['Ma chambre a une grande fenêtre, la tienne non. → Ma chambre est ___ claire.', 'plus'], ["L'auberge est à 2 km au lieu de 40 km : elle est ___ loin du centre-ville !", 'moins']], w: 'Đọc kỹ dữ kiện số liệu trong từng câu.', src: 'Đề kiểm tra Unité 8 (Sách giáo viên tr. 194)' },
    { c: 6, ktra: 1, id: 't2', k: 'bo', q: '2. Conjuguez au présent.', d: [['Je ne supporte pas le soleil : je (rougir) ___ immédiatement !', 'rougis'], ['Vous (sortir) ___ beaucoup le soir en vacances ?', 'sortez'], ['Nous ne sommes pas sûrs, nous (réfléchir) ___ encore.', 'réfléchissons'], ['Elles (finir) ___ leurs valises.', 'finissent'], ['Mes enfants (partir) ___ en vacances demain.', 'partent']], w: 'Chú ý nhóm 2 (-iss-) và nhóm 3 (sortir, partir).', src: 'Đề kiểm tra Unité 8 (Sách giáo viên tr. 194)' },
    { c: 6, ktra: 1, id: 't3', k: 'bo', q: '3. Conjuguez au passé composé (être ou avoir + hợp giống số).', d: [['Ma femme et moi, nous (aller) ___ au Brésil.', 'sommes allés'], ['Ma cousine (arriver) ___ hier.', 'est arrivée'], ['Marie (faire) ___ un gâteau.', 'a fait'], ['Charles (sortir) ___ hier soir.', 'est sorti'], ['Marc (recevoir) ___ une carte postale.', 'a reçu']], w: 'Faire và recevoir đi với avoir (không hợp giống số).', src: 'Đề kiểm tra Unité 8 (Sách giáo viên tr. 195)' },
    { c: 6, ktra: 1, id: 't4', k: 'bo', q: "4. Mettez les verbes impersonnels à l'imparfait (il y avait, il faisait, c'était).", d: [["Cette année il y a beaucoup de touristes. L'année dernière, ___ moins de touristes.", 'il y avait'], ['Il fait beau cette semaine. Mais ___ mauvais la semaine dernière.', 'il faisait'], ["C'est intéressant. L'année dernière, ___ génial !", "c'était"], ['Il y a des spécialités mexicaines. La semaine dernière, ___ des spécialités espagnoles.', 'il y avait'], ['Il fait froid ce week-end. Le week-end dernier, ___ chaud.', 'il faisait']], w: 'Il y a → il y avait; il fait → il faisait; c’est → c’était.', src: 'Đề kiểm tra Unité 8 (Sách giáo viên tr. 195)' },
    { c: 6, ktra: 1, id: 't5', k: 'bo', q: "5. Chassez l'intrus.", d: [["la piscine, la chambre d'hôtes, l'hôtel, l'auberge de jeunesse → ___", 'la piscine'], ['le billet, le camping, le départ, le retour → ___', 'le camping'], ["l'appareil photo, le chargeur, l'adaptateur, le lave-vaisselle → ___", 'le lave-vaisselle'], ['la location de voiture, la location de vacances, le wifi, les draps fournis → ___', 'la location de voiture'], ['le train, le jardin, animaux acceptés, le parking → ___', 'le train']], w: 'Tách loại chỗ ở, dịch vụ đi kèm và phương tiện.', src: 'Đề kiểm tra Unité 8 (Sách giáo viên tr. 195)' },
    { c: 6, ktra: 1, id: 't6', k: 'bo', q: '6. Complétez avec : adaptateur de voyage, chargeur, visa, wifi, crème solaire.', d: [['Je ne veux pas rougir au soleil, je prends ma ___ !', 'crème solaire'], ["Le courant est différent en Amérique du Nord, n'oublie pas ton ___ !", 'adaptateur de voyage'], ['Je ne sais pas si un ___ est nécessaire pour ce pays.', 'visa'], ["J'ai pris mon ordinateur et mon ___.", 'chargeur'], ["Il n'y a pas de ___ dans ce camping.", 'wifi']], w: 'Đồ dùng cần mang theo khi đi nước ngoài.', src: 'Đề kiểm tra Unité 8 (Sách giáo viên tr. 195)' },
    { c: 6, ktra: 1, id: 't7', k: 'bo', q: '7. Complétez avec : excitée, décontractée, angoissé, fatigué, triste.', d: [["Léon n'a pas dormi, il est très ___.", 'fatigué'], ['Francesca part au Canada demain, elle est très ___ !', 'excitée'], ['Les vacances sont finies, je suis ___.', 'triste'], ["Adel a peur de l'avion, il est toujours ___.", 'angoissé'], ['Patricia est tranquillement dans son canapé, elle est ___.', 'décontractée']], w: 'Chú ý giống đực / giống cái của tính từ.', src: 'Đề kiểm tra Unité 8 (Sách giáo viên tr. 196)' },
    { c: 6, ktra: 1, id: 't8', k: 'bo', q: '8. Choisissez le bon mot.', d: [['Pour connaître mon horaire, je consulte (le tableau des départs / le terminal) ___.', 'le tableau des départs'], ["Avant de partir, l'avion roule sur (la piste / le décollage) ___.", 'la piste'], ["Quand l'avion arrive, c'est (le décollage / l'atterrissage) ___.", "l'atterrissage"], ["Avant d'entrer dans l'avion, les passagers (décollent / embarquent) ___.", 'embarquent'], ['(La tour de contrôle / Le terminal) ___ donne des indications au pilote.', 'La tour de contrôle']], w: 'Từ vựng sân bay.', src: 'Đề kiểm tra Unité 8 (Sách giáo viên tr. 196)' },
  ],

  ess: [
    'So sánh: plus / moins / aussi + tính từ + que · Bất quy tắc: bon → meilleur(e)(s) · mauvais → pire',
    'Động từ -ir: nhóm 2 thêm -iss- (nous choisissons, ils finissent) · nhóm 3 không -iss- (je pars, nous partons)',
    'Passé composé với être (aller, venir, arriver, partir, sortir, rester…): hợp giống số theo chủ ngữ (elle est partie)',
    "Imparfait mô tả quá khứ: c'était + tính từ · il y avait + danh từ · il faisait + thời tiết",
    'Phát âm: [wa] (oi: voiture) ≠ [wɛ̃] (oin: loin, moins) · [k] (c, qu, k) ≠ [g] (g, gu)',
  ],
};
