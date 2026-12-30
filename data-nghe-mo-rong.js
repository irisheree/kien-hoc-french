/* 12 bài Nghe hiểu (Compréhension Orale — CO) chuẩn DELF A2, B1, B2
   Mỗi trình độ gồm 4 bài thu âm MP3 giọng Pháp (audio/co/co-a2-1.mp3 .. co-b2-4.mp3),
   4 câu hỏi QCM tự chấm, giải thích tiếng Việt và lời thoại (Transcript) song ngữ Pháp – Việt. */
const NGHE_CO_MO_RONG = [
  /* ==================== DELF A2 (4 bài) ==================== */
  {
    id: 'co-a2-1',
    lvl: 'A2',
    part: 'DELF A2 · Tin nhắn thoại (Répondeur)',
    title: 'Đổi lịch hẹn khám nha sĩ và dặn dò',
    unit: 'ÉDITO A2 · U1 & U6',
    audio: 'audio/co/co-a2-1.mp3',
    voice: 'fr-FR-DeniseNeural',
    script:
      "Bonjour madame Tran, c'est le cabinet dentaire du docteur Moreau. Je vous appelle au sujet de votre rendez-vous de jeudi matin à dix heures. Malheureusement, le docteur doit participer à une conférence médicale ce jour-là. Nous vous proposons donc de reporter la consultation à vendredi après-midi, à quinze heures trente. Si cet horaire ne vous convient pas, merci de nous rappeler avant mercredi soir au 01 45 78 23 19. N'oubliez pas d'apporter votre carte Vitale et votre ancienne radiographie. Bonne journée !",
    vi:
      'Xin chào cô Tran, đây là phòng khám nha khoa của bác sĩ Moreau. Tôi gọi về lịch hẹn sáng thứ Năm lúc 10 giờ của cô. Tiếc là bác sĩ phải dự hội thảo y khoa vào ngày đó. Vì vậy chúng tôi đề nghị dời buổi khám sang chiều thứ Sáu lúc 15 giờ 30. Nếu khung giờ này không tiện cho cô, xin vui lòng gọi lại cho chúng tôi trước tối thứ Tư theo số 01 45 78 23 19. Đừng quên mang theo thẻ bảo hiểm Vitale và phim chụp X-quang cũ nhé. Chúc cô một ngày tốt lành!',
    qs: [
      {
        q: 'Tại sao phòng khám lại gọi điện cho cô Tran?',
        o: ['Để nhắc đóng tiền khám', 'Để thông báo đổi lịch hẹn khám', 'Để báo kết quả xét nghiệm'],
        a: 1,
        e: '“reporter la consultation à vendredi après-midi” = dời lịch khám sang chiều thứ Sáu.',
      },
      {
        q: 'Lịch hẹn mới được đề xuất vào lúc nào?',
        o: ['Sáng thứ Năm 10h00', 'Chiều thứ Tư 15h30', 'Chiều thứ Sáu 15h30'],
        a: 2,
        e: '“vendredi après-midi, à quinze heures trente” = chiều thứ Sáu 15h30.',
      },
      {
        q: 'Nếu không đi được, cô Tran cần gọi lại trước thời điểm nào?',
        o: ['Trước tối thứ Tư', 'Trước sáng thứ Năm', 'Trước trưa thứ Sáu'],
        a: 0,
        e: '“merci de nous rappeler avant mercredi soir” = gọi lại trước tối thứ Tư.',
      },
      {
        q: 'Cô Tran được dặn mang theo những giấy tờ gì?',
        o: ['Hộ chiếu và đơn thuốc', 'Thẻ Vitale và phim X-quang cũ', 'Thẻ ngân hàng và giấy hẹn'],
        a: 1,
        e: '“votre carte Vitale et votre ancienne radiographie”.',
      },
    ],
  },
  {
    id: 'co-a2-2',
    lvl: 'A2',
    part: 'DELF A2 · Thông báo công cộng',
    title: 'Thông báo sự cố trên tuyến tàu điện ngầm số 4',
    unit: 'ÉDITO A2 · U3 & U8',
    audio: 'audio/co/co-a2-2.mp3',
    voice: 'fr-FR-HenriNeural',
    script:
      "Mesdames et messieurs, votre attention s'il vous plaît. En raison d'un incident technique à la station Châtelet, le trafic est actuellement interrompu sur la ligne 4, entre Gare du Nord et Montparnasse. Nos équipes travaillent sur place et la reprise du service est estimée vers dix-huit heures quinze. Pour poursuivre votre trajet vers le sud de Paris, nous vous invitons à emprunter la ligne 14 ou les bus de remplacement qui partent toutes les cinq minutes devant la sortie numéro deux. Nous vous prions de nous excuser pour la gêne occasionnée.",
    vi:
      'Thưa quý khách, xin vui lòng chú ý. Do sự cố kỹ thuật tại ga Châtelet, giao thông hiện bị gián đoạn trên tuyến tàu điện ngầm số 4, đoạn giữa Gare du Nord và Montparnasse. Đội ngũ của chúng tôi đang xử lý tại hiện trường và dự kiến hoạt động trở lại vào khoảng 18 giờ 15. Để tiếp tục hành trình về phía nam Paris, xin mời quý khách chuyển sang tuyến số 14 hoặc các xe buýt thay thế khởi hành 5 phút một chuyến trước cửa ra số 2. Chúng tôi thành thật xin lỗi vì sự bất tiện này.',
    qs: [
      {
        q: 'Nguyên nhân gián đoạn trên tuyến số 4 là gì?',
        o: ['Do đình công nhân viên', 'Do sự cố kỹ thuật tại ga Châtelet', 'Do thời tiết xấu'],
        a: 1,
        e: '“En raison d’un incident technique à la station Châtelet”.',
      },
      {
        q: 'Tàu dự kiến chạy lại vào mấy giờ?',
        o: ['18 giờ 15', '18 giờ 50', '17 giờ 15'],
        a: 0,
        e: '“la reprise du service est estimée vers dix-huit heures quinze”.',
      },
      {
        q: 'Hành khách được khuyên chọn phương án thay thế nào?',
        o: ['Đi bộ hoặc đi taxi', 'Tuyến số 14 hoặc xe buýt thay thế', 'Chờ tại ga Châtelet'],
        a: 1,
        e: '“emprunter la ligne 14 ou les bus de remplacement”.',
      },
      {
        q: 'Xe buýt thay thế đón khách ở đâu và tần suất thế nào?',
        o: ['Cửa ra số 4, 15 phút/chuyến', 'Cửa ra số 2, 5 phút/chuyến', 'Cửa ra số 14, 10 phút/chuyến'],
        a: 1,
        e: '“toutes les cinq minutes devant la sortie numéro deux”.',
      },
    ],
  },
  {
    id: 'co-a2-3',
    lvl: 'A2',
    part: 'DELF A2 · Bản tin radio địa phương',
    title: 'Ngày hội Đạp xe & Ẩm thực xanh cuối tuần tại Lyon',
    unit: 'ÉDITO A2 · U5 & U9',
    audio: 'audio/co/co-a2-3.mp3',
    voice: 'fr-FR-DeniseNeural',
    script:
      "Chers auditeurs de Radio Lyon, si vous ne savez pas quoi faire ce dimanche, rendez-vous au parc de la Tête d'Or pour la dixième édition de la Fête du Vélo ! De neuf heures à dix-huit heures, toute la famille pourra profiter d'ateliers gratuits pour apprendre à réparer son vélo. À midi, un grand pique-nique bio sera organisé avec des producteurs locaux qui proposeront des fromages, des fruits de saison et des jus artisanaux. L'entrée est totalement libre, mais n'oubliez pas d'apporter votre propre gourde pour limiter les déchets en plastique !",
    vi:
      'Thưa quý thính giả của Radio Lyon, nếu bạn chưa biết làm gì Chủ nhật này, hãy đến công viên Tête d’Or tham dự Ngày hội Xe đạp lần thứ 10! Từ 9 giờ đến 18 giờ, cả gia đình có thể tham gia các xưởng hướng dẫn tự sửa xe đạp miễn phí. Buổi trưa sẽ có bữa dã ngoại hữu cơ lớn cùng các nông dân địa phương giới thiệu phô mai, trái cây theo mùa và nước ép thủ công. Vào cửa hoàn toàn miễn phí, nhưng đừng quên mang bình nước cá nhân để hạn chế rác thải nhựa nhé!',
    qs: [
      {
        q: 'Sự kiện diễn ra vào ngày nào và ở đâu?',
        o: ['Thứ Bảy tại quảng trường trung tâm', 'Chủ nhật tại công viên Tête d’Or', 'Thứ Sáu bên bờ sông'],
        a: 1,
        e: '“ce dimanche, rendez-vous au parc de la Tête d’Or”.',
      },
      {
        q: 'Khách tham gia có thể học gì miễn phí tại xưởng?',
        o: ['Học nấu ăn chay', 'Học cách tự sửa xe đạp', 'Học chụp ảnh thiên nhiên'],
        a: 1,
        e: '“ateliers gratuits pour apprendre à réparer son vélo”.',
      },
      {
        q: 'Buổi trưa có hoạt động gì đặc biệt?',
        o: ['Một bữa dã ngoại hữu cơ với sản phẩm địa phương', 'Một cuộc đua xe đạp chuyên nghiệp', 'Một buổi chiếu phim ngoài trời'],
        a: 0,
        e: '“un grand pique-nique bio… avec des producteurs locaux”.',
      },
      {
        q: 'Ban tổ chức nhắc khách mang theo vật gì?',
        o: ['Vé in sẵn', 'Bình nước cá nhân', 'Mũ bảo hiểm'],
        a: 1,
        e: '“apporter votre propre gourde pour limiter les déchets en plastique”.',
      },
    ],
  },
  {
    id: 'co-a2-4',
    lvl: 'A2',
    part: 'DELF A2 · Hội thoại thực tế',
    title: 'Hai người bạn bàn chuyện tìm căn hộ thuê chung',
    unit: 'ÉDITO A2 · U3 & U7',
    audio: 'audio/co/co-a2-4.mp3',
    voice: 'fr-FR-HenriNeural',
    script:
      "J'ai enfin visité l'appartement près de l'université hier soir ! Il est très lumineux, au troisième étage avec ascenseur, et il y a deux grandes chambres séparées, plus un petit balcon qui donne sur une cour calme. Le seul problème, c'est que la cuisine n'est pas encore équipée : il faudra acheter un réfrigérateur et une machine à laver. Le loyer est de huit cent quarante euros par mois, charges comprises, donc quatre cent vingt euros chacun. Comme trois autres étudiants sont intéressés, le propriétaire demande notre dossier complet avant demain midi.",
    vi:
      'Tối qua mình cuối cùng cũng đi xem căn hộ gần trường đại học rồi! Căn hộ rất sáng, ở tầng 3 có thang máy, có hai phòng ngủ lớn tách biệt cùng một ban công nhỏ nhìn ra sân trong yên tĩnh. Vấn đề duy nhất là bếp chưa có đồ: tụi mình sẽ phải mua tủ lạnh và máy giặt. Tiền thuê là 840 euro/tháng đã bao gồm phí dịch vụ, tức mỗi người 420 euro. Vì có ba sinh viên khác cũng quan tâm, chủ nhà yêu cầu nộp đủ hồ sơ trước trưa mai.',
    qs: [
      {
        q: 'Điểm cộng của căn hộ này là gì?',
        o: ['Rất sáng, có thang máy và ban công yên tĩnh', 'Có sẵn đầy đủ nội thất bếp', 'Ở tầng trệt có sân vườn riêng'],
        a: 0,
        e: '“très lumineux, au troisième étage avec ascenseur… petit balcon qui donne sur une cour calme”.',
      },
      {
        q: 'Nhược điểm duy nhất của căn hộ là gì?',
        o: ['Quá xa trường đại học', 'Bếp chưa có tủ lạnh và máy giặt', 'Tiền thuê chưa gồm phí dịch vụ'],
        a: 1,
        e: '“la cuisine n’est pas encore équipée : il faudra acheter un réfrigérateur et une machine à laver”.',
      },
      {
        q: 'Mỗi người sẽ phải trả bao nhiêu tiền thuê mỗi tháng?',
        o: ['840 euro', '420 euro', '400 euro'],
        a: 1,
        e: '“donc quatre cent vingt euros chacun” (420 € mỗi người).',
      },
      {
        q: 'Họ cần nộp hồ sơ cho chủ nhà trước khi nào?',
        o: ['Trước cuối tuần này', 'Trước trưa ngày mai', 'Trước đầu tháng sau'],
        a: 1,
        e: '“le propriétaire demande notre dossier complet avant demain midi”.',
      },
    ],
  },

  /* ==================== DELF B1 (4 bài) ==================== */
  {
    id: 'co-b1-1',
    lvl: 'B1',
    part: 'DELF B1 · Phóng sự radio xã hội',
    title: 'Làm việc từ xa (Télétravail): lợi ích và giới hạn',
    unit: 'ÉDITO B1 · U4 & U7',
    audio: 'audio/co/co-b1-1.mp3',
    voice: 'fr-FR-DeniseNeural',
    script:
      "Depuis quelques années, le télétravail s'est profondément installé dans le quotidien des salariés français. Selon une enquête récente, près de soixante-dix pour cent des employés qui travaillent deux jours par semaine à domicile déclarent gagner un temps précieux dans les transports et mieux concilier vie professionnelle et vie familiale. Cependant, plusieurs psychologues du travail tirent la sonnette d'alarme. À long terme, l'absence de contacts informels autour de la machine à café peut créer un sentiment d'isolement et affaiblir l'esprit d'équipe. C'est pourquoi de plus en plus d'entreprises privilégient aujourd'hui un modèle hybride, combinant présence au bureau et flexibilité à distance.",
    vi:
      'Vài năm gần đây, làm việc từ xa đã đi sâu vào đời sống hằng ngày của người lao động Pháp. Theo một khảo sát gần đây, gần 70% nhân viên làm tại nhà hai ngày mỗi tuần cho biết họ tiết kiệm được nhiều thời gian đi lại và cân bằng tốt hơn giữa công việc và gia đình. Tuy nhiên, nhiều nhà tâm lý học lao động đang gióng lên hồi chuông cảnh báo. Về lâu dài, việc thiếu những cuộc trò chuyện thoải mái bên máy pha cà phê có thể tạo cảm giác cô lập và làm suy yếu tinh thần đồng đội. Đó là lý do ngày càng nhiều doanh nghiệp ưu tiên mô hình kết hợp (hybride), vừa lên văn phòng vừa linh hoạt làm từ xa.',
    qs: [
      {
        q: 'Theo khảo sát, gần 70% nhân viên làm từ xa 2 ngày/tuần thấy lợi ích gì?',
        o: ['Tăng lương nhanh hơn', 'Tiết kiệm thời gian đi lại và cân bằng công việc – gia đình', 'Ít phải họp trực tuyến hơn'],
        a: 1,
        e: '“gagner un temps précieux dans les transports et mieux concilier vie professionnelle et vie familiale”.',
      },
      {
        q: 'Các nhà tâm lý học lao động cảnh báo nguy cơ nào về lâu dài?',
        o: ['Giảm năng suất ngay lập tức', 'Cảm giác cô lập và suy yếu tinh thần đồng đội', 'Tốn kém chi phí điện nước'],
        a: 1,
        e: '“créer un sentiment d’isolement et affaiblir l’esprit d’équipe”.',
      },
      {
        q: 'Cụm từ “tirer la sonnette d’alarme” trong bài có nghĩa là gì?',
        o: ['Khen ngợi nồng nhiệt', 'Gióng lên hồi chuông cảnh báo', 'Kết thúc cuộc khảo sát'],
        a: 1,
        e: 'Thành ngữ quen thuộc ở B1–B2: cảnh báo một vấn đề đáng lo ngại.',
      },
      {
        q: 'Xu hướng được nhiều doanh nghiệp lựa chọn hiện nay là gì?',
        o: ['Làm từ xa 100%', 'Quay lại văn phòng hoàn toàn', 'Mô hình kết hợp (hybride)'],
        a: 2,
        e: '“privilégient aujourd’hui un modèle hybride, combinant présence au bureau et flexibilité à distance”.',
      },
    ],
  },
  {
    id: 'co-b1-2',
    lvl: 'B1',
    part: 'DELF B1 · Phỏng vấn chuyên gia',
    title: 'Giảm lãng phí thực phẩm ngay trong căn bếp gia đình',
    unit: 'ÉDITO B1 · U5 & U8',
    audio: 'audio/co/co-b1-2.mp3',
    voice: 'fr-FR-HenriNeural',
    script:
      "Chaque année en France, on estime qu'une personne jette en moyenne trente kilos de nourriture encore consommable, dont sept kilos de produits même pas déballés. Pour lutter contre ce gaspillage, il suffit souvent de changer quelques habitudes simples. D'abord, il est essentiel de préparer une liste de courses précise après avoir vérifié son réfrigérateur. Ensuite, il faut apprendre à distinguer deux mentions sur les emballages : « à consommer jusqu'au », qui concerne la sécurité alimentaire, et « à consommer de préférence avant le », qui indique seulement une légère baisse de qualité ou de goût, sans aucun danger pour la santé.",
    vi:
      'Mỗi năm tại Pháp, ước tính trung bình một người bỏ đi 30 kg thực phẩm vẫn còn ăn được, trong đó có 7 kg sản phẩm thậm chí chưa bóc vỏ. Để chống lãng phí, thường chỉ cần thay đổi vài thói quen đơn giản. Trước hết, cần lập danh sách mua sắm cụ thể sau khi đã kiểm tra tủ lạnh. Tiếp theo, hãy học cách phân biệt hai dòng chữ trên bao bì: “à consommer jusqu’au” (hạn sử dụng liên quan an toàn thực phẩm) và “à consommer de préférence avant le” (nên dùng tốt nhất trước ngày…, chỉ báo giảm nhẹ chất lượng hay hương vị chứ không gây nguy hiểm cho sức khỏe).',
    qs: [
      {
        q: 'Trung bình mỗi người Pháp bỏ đi bao nhiêu kg thực phẩm còn ăn được mỗi năm?',
        o: ['7 kg', '30 kg', '37 kg'],
        a: 1,
        e: '“trente kilos de nourriture encore consommable” (trong đó 7 kg chưa bóc vỏ).',
      },
      {
        q: 'Thói quen đầu tiên chuyên gia khuyên trước khi đi mua sắm là gì?',
        o: ['Mua đồ đóng hộp thay vì đồ tươi', 'Kiểm tra tủ lạnh và lập danh sách mua sắm cụ thể', 'Đi siêu thị vào buổi tối để mua giảm giá'],
        a: 1,
        e: '“préparer une liste de courses précise après avoir vérifié son réfrigérateur”.',
      },
      {
        q: 'Dòng chữ “à consommer de préférence avant le” có ý nghĩa gì?',
        o: ['Bắt buộc vứt bỏ ngay sau ngày đó vì gây ngộ độc', 'Sau ngày đó có thể giảm nhẹ hương vị nhưng vẫn an toàn', 'Chỉ áp dụng cho thịt cá tươi sống'],
        a: 1,
        e: '“indique seulement une légère baisse de qualité ou de goût, sans aucun danger pour la santé”.',
      },
      {
        q: 'Mục đích chính của đoạn phát thanh này là gì?',
        o: ['Quảng cáo siêu thị hữu cơ', 'Hướng dẫn cách thực tế để giảm lãng phí thực phẩm', 'Phê phán thói quen ăn nhà hàng'],
        a: 1,
        e: 'Đưa số liệu lãng phí và 2 lời khuyên thực tế dễ áp dụng trong gia đình.',
      },
    ],
  },
  {
    id: 'co-b1-3',
    lvl: 'B1',
    part: 'DELF B1 · Đời sống đô thị',
    title: 'Thành phố 15 phút: thiết kế lại không gian sống',
    unit: 'ÉDITO B1 · U3 & U10',
    audio: 'audio/co/co-b1-3.mp3',
    voice: 'fr-FR-DeniseNeural',
    script:
      "Avez-vous déjà entendu parler de la « ville du quart d'heure » ? Imaginé par l'urbaniste Carlos Moreno, ce concept repose sur une idée simple : chaque habitant devrait pouvoir accéder à tous ses besoins essentiels — travail, écoles, commerces, soins médicaux et espaces verts — en moins de quinze minutes à pied ou à vélo. L'objectif est double : réduire considérablement la pollution liée à la voiture individuelle et redonner vie aux quartiers en favorisant les échanges entre voisins. Bien sûr, ce modèle reste plus facile à appliquer dans les centres historiques denses que dans les zones périurbaines où les distances demeurent importantes.",
    vi:
      'Bạn đã từng nghe đến khái niệm “thành phố 15 phút” chưa? Do nhà quy hoạch đô thị Carlos Moreno khởi xướng, mô hình này dựa trên một ý tưởng đơn giản: mỗi cư dân đều có thể tiếp cận mọi nhu cầu thiết yếu — công việc, trường học, cửa hàng, y tế và không gian xanh — trong vòng chưa đầy 15 phút đi bộ hoặc đạp xe. Mục tiêu gồm hai mặt: giảm đáng kể ô nhiễm từ ô tô cá nhân và thổi sức sống mới cho các khu phố bằng cách khuyến khích giao lưu hàng xóm. Tất nhiên, mô hình này dễ áp dụng ở trung tâm đông đúc hơn là vùng ngoại ô nơi khoảng cách vẫn còn xa.',
    qs: [
      {
        q: 'Nguyên tắc cốt lõi của “thành phố 15 phút” là gì?',
        o: ['Đi xuyên thành phố bằng ô tô trong 15 phút', 'Tiếp cận mọi nhu cầu thiết yếu trong dưới 15 phút đi bộ/xe đạp', 'Cấm hoàn toàn xe buýt trong trung tâm'],
        a: 1,
        e: '“accéder à tous ses besoins essentiels… en moins de quinze minutes à pied ou à vélo”.',
      },
      {
        q: 'Hai mục tiêu chính của mô hình này là gì?',
        o: ['Giảm giá nhà và tăng du lịch', 'Giảm ô nhiễm xe cá nhân và tăng kết nối cộng đồng khu phố', 'Xây thêm nhiều cao tốc và bãi đỗ xe'],
        a: 1,
        e: '“réduire considérablement la pollution… et redonner vie aux quartiers en favorisant les échanges”.',
      },
      {
        q: 'Mô hình này gặp khó khăn hơn ở khu vực nào?',
        o: ['Ở các trung tâm lịch sử đông đúc', 'Ở các vùng ngoại ô có khoảng cách xa', 'Ở các khu đại học'],
        a: 1,
        e: '“plus facile à appliquer dans les centres historiques denses que dans les zones périurbaines”.',
      },
      {
        q: 'Thái độ của người nói đối với khái niệm này như thế nào?',
        o: ['Giải thích khách quan, nêu cả ưu điểm lẫn giới hạn', 'Phản đối hoàn toàn', 'Chỉ nói về chi phí xây dựng'],
        a: 0,
        e: 'Trình bày ý tưởng, hai lợi ích và kết bằng giới hạn thực tế ở vùng ngoại ô (“Bien sûr…”).',
      },
    ],
  },
  {
    id: 'co-b1-4',
    lvl: 'B1',
    part: 'DELF B1 · Giáo dục & Văn hóa',
    title: 'Một năm nghỉ chuyển tiếp (Année de césure) của sinh viên Pháp',
    unit: 'ÉDITO B1 · U2 & U6',
    audio: 'audio/co/co-b1-4.mp3',
    voice: 'fr-FR-HenriNeural',
    script:
      "De plus en plus d'étudiants français choisissent de faire une année de césure entre leur licence et leur master. Pendant ces douze mois, ils suspendent temporairement leurs études tout en conservant leur statut d'étudiant, afin de partir en volontariat à l'étranger, de faire un stage long ou de monter un projet associatif. Autrefois perçue avec méfiance par certains recruteurs, cette pause est aujourd'hui largement valorisée sur un CV. Elle témoigne d'une réelle autonomie, d'une ouverture culturelle et permet souvent aux jeunes de confirmer — ou parfois de réorienter — leur projet professionnel avant d'entrer sur le marché du travail.",
    vi:
      'Ngày càng nhiều sinh viên Pháp chọn dành một năm nghỉ chuyển tiếp (année de césure) giữa bậc cử nhân và thạc sĩ. Trong 12 tháng này, họ tạm dừng việc học nhưng vẫn giữ quy chế sinh viên để đi tình nguyện nước ngoài, thực tập dài hạn hoặc khởi xướng dự án cộng đồng. Từng bị một số nhà tuyển dụng nhìn nhận với sự dè dặt, khoảng nghỉ này ngày nay được đánh giá rất cao trong hồ sơ xin việc. Nó chứng tỏ sự tự lập thực sự, tinh thần cởi mở văn hóa và thường giúp người trẻ khẳng định — hoặc đôi khi điều chỉnh — định hướng nghề nghiệp trước khi gia nhập thị trường lao động.',
    qs: [
      {
        q: 'Trong năm nghỉ chuyển tiếp (année de césure), sinh viên có mất quy chế sinh viên không?',
        o: ['Có, họ phải nghỉ học hoàn toàn', 'Không, họ vẫn giữ quy chế sinh viên', 'Chỉ giữ được trong 3 tháng đầu'],
        a: 1,
        e: '“tout en conservant leur statut d’étudiant”.',
      },
      {
        q: 'Sinh viên thường làm gì trong năm này?',
        o: ['Đi tình nguyện nước ngoài, thực tập dài hạn hoặc làm dự án cộng đồng', 'Chỉ nghỉ ngơi ở nhà', 'Học thêm một bằng đại học thứ hai cùng lúc'],
        a: 0,
        e: '“partir en volontariat à l’étranger, faire un stage long ou monter un projet associatif”.',
      },
      {
        q: 'Cách nhìn của nhà tuyển dụng về năm césure đã thay đổi thế nào?',
        o: ['Trước đây ủng hộ, nay phản đối', 'Trước đây còn dè dặt, nay đánh giá rất cao trên CV', 'Không bao giờ quan tâm'],
        a: 1,
        e: '“Autrefois perçue avec méfiance… aujourd’hui largement valorisée sur un CV”.',
      },
      {
        q: 'Lợi ích lớn nhất của năm césure đối với định hướng nghề nghiệp là gì?',
        o: ['Giúp sinh viên được tuyển thẳng không cần phỏng vấn', 'Giúp xác nhận hoặc điều chỉnh lại định hướng nghề nghiệp', 'Giúp giảm học phí bậc thạc sĩ'],
        a: 1,
        e: '“confirmer — ou parfois de réorienter — leur projet professionnel”.',
      },
    ],
  },

  /* ==================== DELF B2 (4 bài) ==================== */
  {
    id: 'co-b2-1',
    lvl: 'B2',
    part: 'DELF B2 · Tọa đàm công nghệ & việc làm',
    title: 'Trí tuệ nhân tạo có thay thế nghề nghiệp hay tái định hình kỹ năng?',
    unit: 'ÉDITO B2 · U4 & U9',
    audio: 'audio/co/co-b2-1.mp3',
    voice: 'fr-FR-HenriNeural',
    script:
      "Contrairement aux scénarios catastrophistes qui prédisent la disparition massive des emplois, la majorité des économistes s'accordent à dire que l'intelligence artificielle transforme avant tout le contenu des métiers plutôt qu'elle ne les supprime purement et simplement. Si les tâches répétitives d'analyse ou de rédaction standardisée tendent à être automatisées, la valeur ajoutée humaine se déplace désormais vers l'esprit critique, la créativité et la capacité à vérifier la fiabilité des résultats produits par les algorithmes. Le véritable défi n'est donc pas technologique mais éducatif : sans un investissement massif dans la formation continue, le fossé risque de se creuser entre les travailleurs capables de maîtriser ces outils et ceux qui en subissent les conséquences.",
    vi:
      'Trái với những kịch bản bi quan dự báo sự biến mất hàng loạt của việc làm, đa số các nhà kinh tế đồng thuận rằng trí tuệ nhân tạo trước hết làm thay đổi nội dung công việc chứ không đơn thuần xóa sổ chúng. Nếu các tác vụ phân tích lặp lại hay soạn thảo rập khuôn có xu hướng được tự động hóa, thì giá trị gia tăng của con người nay dịch chuyển sang tư duy phản biện, sáng tạo và năng lực kiểm chứng độ tin cậy của kết quả do thuật toán tạo ra. Thách thức thực sự vì thế không nằm ở công nghệ mà ở giáo dục: nếu không đầu tư mạnh vào đào tạo liên tục, khoảng cách có nguy cơ nới rộng giữa những người làm chủ được công cụ này và những người chịu tác động tiêu cực từ nó.',
    qs: [
      {
        q: 'Quan điểm của đa số các nhà kinh tế về tác động của AI đối với việc làm là gì?',
        o: ['AI sẽ xóa sổ gần hết việc làm trong 5 năm tới', 'AI chủ yếu biến đổi nội dung nghề nghiệp hơn là xóa bỏ hoàn toàn', 'AI chỉ ảnh hưởng đến ngành lập trình'],
        a: 1,
        e: '“transforme avant tout le contenu des métiers plutôt qu’elle ne les supprime purement et simplement”.',
      },
      {
        q: 'Giá trị gia tăng của con người đang dịch chuyển sang những năng lực nào?',
        o: ['Tốc độ gõ văn bản và ghi nhớ số liệu', 'Tư duy phản biện, sáng tạo và kiểm chứng kết quả thuật toán', 'Làm việc nhiều giờ hơn mỗi ngày'],
        a: 1,
        e: '“l’esprit critique, la créativité et la capacité à vérifier la fiabilité des résultats”.',
      },
      {
        q: 'Theo diễn giả, thách thức cốt lõi thực sự nằm ở lĩnh vực nào?',
        o: ['Ở hạ tầng phần cứng', 'Ở giáo dục và đào tạo liên tục', 'Ở luật bản quyền quốc tế'],
        a: 1,
        e: '“Le véritable défi n’est donc pas technologique mais éducatif : sans un investissement massif dans la formation continue…”.',
      },
      {
        q: 'Nguy cơ nào được nêu ra nếu thiếu đầu tư cho đào tạo liên tục?',
        o: ['Các công ty công nghệ sẽ phá sản', 'Khoảng cách xã hội giữa nhóm làm chủ AI và nhóm bị động sẽ nới rộng', 'Người lao động sẽ từ chối dùng máy tính'],
        a: 1,
        e: '“le fossé risque de se creuser entre les travailleurs capables de maîtriser ces outils et ceux qui en subissent les conséquences”.',
      },
    ],
  },
  {
    id: 'co-b2-2',
    lvl: 'B2',
    part: 'DELF B2 · Phóng sự môi trường',
    title: 'Tiết chế năng lượng (Sobriété énergétique): lối thoát bền vững?',
    unit: 'ÉDITO B2 · U5 & U10',
    audio: 'audio/co/co-b2-2.mp3',
    voice: 'fr-FR-DeniseNeural',
    script:
      "Face à l'urgence climatique, il ne suffit plus de miser uniquement sur les innovations technologiques ou sur le déploiement des énergies renouvelables. De nombreux chercheurs insistent aujourd'hui sur la notion de sobriété énergétique, souvent confondue à tort avec une privation punitive. En réalité, la sobriété consiste à repenser collectivement nos usages afin de consommer mieux et moins : isoler les logements anciens, privilégier le train plutôt que l'avion sur les courtes distances, ou encore allonger la durée de vie de nos appareils électroniques. Encore faut-il que les pouvoirs publics accompagnent cette transition par des aides ciblées, afin que l'effort écologique ne pèse pas de manière injuste sur les ménages les plus modestes.",
    vi:
      'Trước tình trạng khẩn cấp về khí hậu, chỉ trông cậy vào đổi mới công nghệ hay phát triển năng lượng tái tạo là không còn đủ. Nhiều nhà nghiên cứu hiện nhấn mạnh khái niệm “tiết chế năng lượng” (sobriété énergétique), vốn thường bị hiểu nhầm là sự thắt lưng buộc bụng mang tính trừng phạt. Thực chất, tiết chế là cùng nhau nhìn nhận lại thói quen tiêu dùng để dùng ít hơn nhưng hiệu quả hơn: cách nhiệt cho nhà cũ, ưu tiên tàu hỏa thay máy bay ở chặng ngắn, hay kéo dài tuổi thọ thiết bị điện tử. Tuy vậy, chính quyền cũng cần đồng hành bằng các khoản hỗ trợ đúng đối tượng để gánh nặng sinh thái không đè nặng bất công lên các hộ gia đình thu nhập thấp.',
    qs: [
      {
        q: 'Hiểu lầm phổ biến về khái niệm “sobriété énergétique” là gì?',
        o: ['Nó chỉ dành cho các nhà máy công nghiệp', 'Nó bị coi nhầm là sự cắt giảm, thắt chặt mang tính trừng phạt', 'Nó khiến giá điện giảm về 0'],
        a: 1,
        e: '“souvent confondue à tort avec une privation punitive”.',
      },
      {
        q: 'Biện pháp nào KHÔNG được nhắc đến như ví dụ của tiết chế năng lượng?',
        o: ['Cách nhiệt cho nhà ở cũ', 'Ưu tiên tàu hỏa cho chặng ngắn', 'Xây thêm nhiều nhà máy nhiệt điện than'],
        a: 2,
        e: 'Bài nêu 3 ví dụ: cách nhiệt nhà cũ, chọn tàu hỏa chặng ngắn, kéo dài vòng đời thiết bị điện tử.',
      },
      {
        q: 'Điều kiện công bằng xã hội mà người nói nhấn mạnh ở cuối bài là gì?',
        o: ['Nhà nước cần có trợ cấp mục tiêu để không tạo gánh nặng bất công cho hộ thu nhập thấp', 'Mọi hộ gia đình phải đóng cùng một mức thuế môi trường', 'Chỉ doanh nghiệp mới phải thực hiện tiết chế'],
        a: 0,
        e: '“des aides ciblées, afin que l’effort écologique ne pèse pas de manière injuste sur les ménages les plus modestes”.',
      },
      {
        q: 'Cấu trúc “Encore faut-il que + Subjonctif” trong bài dùng để làm gì?',
        o: ['Để nêu một điều kiện thiết yếu bổ sung', 'Để kể một sự việc đã xảy ra trong quá khứ', 'Để phủ nhận toàn bộ ý trước đó'],
        a: 0,
        e: '“Encore faut-il que…” là cấu trúc B2 kinh điển dùng để đặt điều kiện cần thiết để giải pháp thành công.',
      },
    ],
  },
  {
    id: 'co-b2-3',
    lvl: 'B2',
    part: 'DELF B2 · Tranh luận truyền thông & số hóa',
    title: 'Bong bóng lọc thông tin và tinh thần phản biện trước tin giả',
    unit: 'ÉDITO B2 · U2 & U7',
    audio: 'audio/co/co-b2-3.mp3',
    voice: 'fr-FR-HenriNeural',
    script:
      "Sur les réseaux sociaux, les algorithmes de recommandation sont conçus pour maximiser notre temps de présence à l'écran. Or, les contenus qui suscitent l'indignation ou la colère circulent nettement plus vite que les analyses nuancées. Peu à peu, chaque utilisateur se retrouve enfermé dans une « bulle de filtres » qui ne lui présente que des opinions conformes à ses propres convictions, renforçant ainsi la polarisation du débat public. Pour sortir de ce piège, l'éducation aux médias dès le collège apparaît indispensable : apprendre à croiser les sources, à identifier l'auteur d'une information et à prendre du recul avant de partager une publication virale.",
    vi:
      'Trên mạng xã hội, các thuật toán đề xuất được thiết kế nhằm tối đa hóa thời gian chúng ta nhìn vào màn hình. Thế nhưng, những nội dung khơi gợi sự phẫn nộ hay tức giận lại lan truyền nhanh hơn hẳn các bài phân tích đa chiều. Dần dần, mỗi người dùng tự thấy mình bị nhốt trong một “bong bóng lọc thông tin” chỉ hiển thị những quan điểm hợp với niềm tin sẵn có của bản thân, từ đó làm gia tăng sự phân cực trong tranh luận công cộng. Để thoát khỏi cái bẫy này, việc giáo dục truyền thông ngay từ bậc trung học cơ sở trở nên không thể thiếu: học cách đối chiếu nhiều nguồn tin, xác định tác giả thông tin và lùi lại suy xét trước khi chia sẻ một bài đăng lan truyền chóng mặt.',
    qs: [
      {
        q: 'Vì sao các nội dung gây phẫn nộ thường lan truyền mạnh trên mạng xã hội?',
        o: ['Vì chúng luôn ngắn hơn tin thường', 'Vì thuật toán tối ưu thời gian xem mà cảm xúc mạnh giữ chân người dùng lâu hơn', 'Vì các tờ báo chính thống không dùng mạng xã hội'],
        a: 1,
        e: 'Thuật toán tối đa hóa thời gian trên màn hình, và nội dung gây phẫn nộ lan nhanh hơn phân tích đa chiều.',
      },
      {
        q: 'Hệ quả xã hội của “bulle de filtres” (bong bóng lọc) là gì?',
        o: ['Mọi người đọc nhiều sách giấy hơn', 'Tăng sự phân cực trong tranh luận công cộng', 'Giảm số lượng người dùng điện thoại'],
        a: 1,
        e: '“renforçant ainsi la polarisation du débat public”.',
      },
      {
        q: 'Giải pháp nền tảng được đề xuất trong bài là gì?',
        o: ['Cấm toàn bộ mạng xã hội', 'Giáo dục truyền thông ngay từ bậc trung học cơ sở', 'Thu phí người dùng khi chia sẻ bài viết'],
        a: 1,
        e: '“l’éducation aux médias dès le collège apparaît indispensable”.',
      },
      {
        q: 'Kỹ năng nào được nhắc đến để tránh chia sẻ tin giả?',
        o: ['Đối chiếu nguồn, kiểm tra tác giả và dừng lại suy xét trước khi chia sẻ', 'Chỉ đọc bình luận phía dưới bài đăng', 'Chỉ theo dõi các tài khoản có nhiều lượt thích'],
        a: 0,
        e: '“croiser les sources, identifier l’auteur… et prendre du recul avant de partager”.',
      },
    ],
  },
  {
    id: 'co-b2-4',
    lvl: 'B2',
    part: 'DELF B2 · Xã hội học & Đời sống',
    title: 'Quyền ngắt kết nối (Droit à la déconnexion) ngoài giờ làm việc',
    unit: 'ÉDITO B2 · U6 & U11',
    audio: 'audio/co/co-b2-4.mp3',
    voice: 'fr-FR-DeniseNeural',
    script:
      "Inscrit dans le Code du travail français depuis 2017, le droit à la déconnexion vise à protéger les salariés contre l'hyperconnexion numérique en dehors des horaires de bureau. Bien que la loi oblige les entreprises de plus de cinquante salariés à négocier une charte claire, son application sur le terrain reste inégale. En effet, la culture de l'urgence et la crainte de paraître moins impliqué poussent encore de nombreux cadres à consulter leurs courriels le soir ou pendant leurs congés. Les spécialistes soulignent que la réussite de cette mesure dépend avant tout de l'exemplarité des managers : tant que les supérieurs enverront des messages à vingt-deux heures, les équipes se sentiront implicitement tenues d'y répondre.",
    vi:
      'Được đưa vào Bộ luật Lao động Pháp từ năm 2017, quyền ngắt kết nối nhằm bảo vệ người lao động khỏi tình trạng kết nối số quá mức ngoài giờ hành chính. Dù luật buộc các doanh nghiệp trên 50 nhân viên phải thương lượng một quy ước rõ ràng, việc áp dụng trên thực tế vẫn chưa đồng đều. Quả thực, văn hóa vội vã và nỗi lo bị đánh giá là kém tận tụy vẫn khiến nhiều quản lý kiểm tra email vào buổi tối hoặc trong kỳ nghỉ phép. Các chuyên gia nhấn mạnh rằng thành công của biện pháp này trước hết phụ thuộc vào tính gương mẫu của cấp quản lý: chừng nào cấp trên còn gửi tin nhắn lúc 22 giờ, nhân viên vẫn sẽ ngầm cảm thấy có nghĩa vụ phải trả lời.',
    qs: [
      {
        q: 'Quyền ngắt kết nối ở Pháp được đưa vào luật từ năm nào và áp dụng bắt buộc cho doanh nghiệp nào?',
        o: ['Từ 2017, bắt buộc doanh nghiệp trên 50 nhân viên thương lượng quy ước', 'Từ 2020, chỉ áp dụng cho cơ quan nhà nước', 'Từ 2015, chỉ áp dụng cho nhân viên thực tập'],
        a: 0,
        e: '“depuis 2017… entreprises de plus de cinquante salariés à négocier une charte claire”.',
      },
      {
        q: 'Vì sao nhiều người vẫn kiểm tra email ngoài giờ dù đã có luật?',
        o: ['Vì họ không biết đến bộ luật này', 'Do văn hóa gấp gáp và sợ bị xem là thiếu tận tụy', 'Vì hệ thống email tự động gửi cảnh báo'],
        a: 1,
        e: '“la culture de l’urgence et la crainte de paraître moins impliqué”.',
      },
      {
        q: 'Theo các chuyên gia, yếu tố quyết định để quyền ngắt kết nối thực sự hiệu quả là gì?',
        o: ['Phạt tiền nhân viên mở email tối muộn', 'Tính làm gương của các cấp quản lý', 'Tắt mạng Internet toàn công ty sau 18 giờ'],
        a: 1,
        e: '“dépend avant tout de l’exemplarité des managers”.',
      },
      {
        q: 'Ý của câu cuối cùng “tant que les supérieurs enverront…” là gì?',
        o: ['Nếu cấp trên vẫn nhắn lúc 22h, nhân viên sẽ ngầm thấy phải trả lời', 'Nhân viên thích nhận tin nhắn lúc 22h hơn buổi sáng', 'Cấp trên chỉ nên gọi điện thay vì gửi email'],
        a: 0,
        e: '“les équipes se sentiront implicitement tenues d’y répondre”.',
      },
    ],
  },
];
