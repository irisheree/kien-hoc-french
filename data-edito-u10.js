/* ÉDITO A1 · Unité 10 « Beau travail ! » (sách trang 145–158, sách bài tập trang 93–102), học theo chặng.
   Khoá của EDITO_BAI là số tuần (n) trong EDITO_UNITS: Unité 10 = tuần 11.
   Định dạng: xem đầu file data-edito-u1.js. */
window.EDITO_BAI = window.EDITO_BAI || {};
window.EDITO_BAI[11] = {
  ma: 'u10',
  mt: 'Mục tiêu: nói về học đại học, chuyên ngành, công việc và năng lực; dùng câu điều kiện (si + hiện tại), thời lượng (pendant / longtemps / toujours), đại từ quan hệ qui / que và trạng từ chỉ mức độ.',
  bia: ['bia', "J'ai trouvé un stage !"],
  chang: [
    {
      t: 'Đời sống đại học, Erasmus+ & Câu điều kiện (si)',
      noi: "Si j'étudie à l'université, je peux partir à l'étranger avec Erasmus+ !",
      tu: [
        "l'université (f)", 'le campus', "l'amphithéâtre (m)", 'le restaurant universitaire', 'le laboratoire',
        'le secrétariat', "la carte d'étudiant", "s'inscrire", 'inscrit, inscrite', 'les études (f)',
        'le diplôme', 'la licence', 'le master', 'le doctorat', 'le cours', "l'examen (m)", 'réussir', 'étudier',
      ],
      doc: ['A'],
      gram: [0],
      gt: 0,
    },
    {
      t: 'Chuyên ngành học & Thời lượng (pendant, longtemps, toujours)',
      noi: "J'ai étudié le droit pendant cinq ans et je travaille toujours dans ce domaine !",
      tu: [
        'le droit', 'la médecine', "l'économie (f)", 'la biologie', 'les mathématiques (f)', "l'histoire (f)",
        'les langues (f)', 'les sciences politiques (f)', "l'informatique (f)", 'la chimie',
        'pendant', 'longtemps', 'toujours', 'depuis', 'valable', 'la carrière',
      ],
      doc: ['B'],
      gram: [1],
      gt: 1,
    },
    {
      t: 'Đại học 2.0, Tổ chức AUF & Luyện âm [ʁ]',
      noi: 'Avec les cours en ligne, on peut apprendre une langue ou suivre un cours partout dans le monde.',
      tu: [
        'en ligne', 'à distance', 'la plateforme', 'la bourse', 'la recherche', 'international, internationale',
        'le réseau', 'suivre un cours', 'partager', 'gratuitement',
      ],
      doc: ['C', 'D'],
      gram: [],
      phon: 0,
      vh: true,
    },
    {
      t: 'Doanh nghiệp, Phòng ban & Đại từ quan hệ (qui / que)',
      noi: "J'ai rencontré un responsable qui travaille aux ressources humaines et que je connais bien.",
      tu: [
        "l'entreprise (f)", 'la direction', 'les ressources humaines (f)', 'le service comptabilité',
        'le service technique', 'la salle de réunion', 'le chef', 'le responsable', "l'employé, l'employée",
        'le stagiaire, la stagiaire', 'le comptable, la comptable', 'le stage', 'le métier', 'le salaire', 'le contrat', 'recruter',
      ],
      doc: ['E'],
      gram: [2],
      gt: 2,
    },
    {
      t: 'Nhiệm vụ, Năng lực nghề nghiệp & Mức độ (un peu, assez, très, trop)',
      noi: 'Il parle très bien anglais et il sait travailler en équipe, mais il travaille un peu trop !',
      tu: [
        'travailler en équipe', 'organiser une réunion', 'faire un budget', 'envoyer un rapport',
        'gérer un projet', 'la compétence', 'la responsabilité', "l'expérience (f)", 'le CV',
        'savoir', 'capable de', 'motivé, motivée', 'organisé, organisée', 'dynamique', 'un peu', 'assez', 'très', 'trop', 'beaucoup',
      ],
      doc: ['F'],
      gram: [3],
      gt: 3,
    },
    {
      t: 'Ôn cả bài, Phụ âm [t]/[d] & Luyện nói DELF A1',
      noi: 'Je suis étudiant en informatique et je voudrais travailler dans une entreprise internationale.',
      doc: ['M'],
      phon: 1,
      ess: true,
    },
  ],

  gt: [
    {
      t: 'Nói mục đích & Trải nghiệm tích cực (tr. 146–147)',
      l: [
        ['Pour réussir son examen, il faut travailler régulièrement.', 'Để đỗ kỳ thi, cần học đều đặn.'],
        ["J'ai fait un séjour Erasmus+ pour améliorer mon français.", 'Mình đã đi trao đổi Erasmus+ để nâng cao tiếng Pháp.'],
        ["C'était une expérience très enrichissante / géniale !", 'Đó là một trải nghiệm rất bổ ích / tuyệt vời!'],
      ],
    },
    {
      t: 'Nói mong muốn & Dự định nghề nghiệp (tr. 148–152)',
      l: [
        ['Je voudrais devenir architecte / travailler dans le tourisme.', 'Mình muốn trở thành kiến trúc sư / làm trong ngành du lịch.'],
        ["J'aimerais faire un stage dans une entreprise internationale.", 'Mình muốn đi thực tập ở một công ty quốc tế.'],
        ['Mon projet professionnel, c’est de créer mon entreprise.', 'Dự định nghề nghiệp của mình là mở công ty riêng.'],
      ],
    },
    {
      t: 'Nói về năng lực & Kỹ năng (tr. 153–154)',
      l: [
        ['Je sais parler trois langues et utiliser des logiciels informatiques.', 'Mình biết nói ba thứ tiếng và sử dụng phần mềm tin học.'],
        ['Je suis capable de gérer un projet et de travailler en équipe.', 'Mình có khả năng quản lý dự án và làm việc nhóm.'],
        ["J'ai de l'expérience en comptabilité / en marketing.", 'Mình có kinh nghiệm về kế toán / tiếp thị.'],
      ],
    },
    {
      t: 'Phản xạ thi nói DELF A1 (Entretien dirigé) (tr. 158)',
      l: [
        ['Quelles études faites-vous ? – Je suis en licence d’économie.', 'Bạn đang học ngành gì? – Mình đang học cử nhân kinh tế.'],
        ['Quel est votre métier ? Qu’est-ce que vous faites chaque jour ?', 'Nghề của bạn là gì? Hằng ngày bạn làm những việc gì?'],
        ['Quels sont vos projets pour l’année prochaine ?', 'Dự định năm tới của bạn là gì?'],
      ],
    },
  ],

  vh: {
    t: 'Văn hóa: Đại học Pháp & Tổ chức AUF (tr. 151)',
    l: [
      ['Hệ thống bằng cấp LMD tại Pháp', 'Đại học Pháp theo chuẩn châu Âu LMD: Licence (3 năm: L1, L2, L3), Master (2 năm: M1, M2) và Doctorat (3 năm). Sinh viên ăn trưa giá rẻ tại restaurant universitaire (Resto U).', 'Chương trình Erasmus+ giúp hàng trăm nghìn sinh viên châu Âu đi học trao đổi ở nước ngoài.'],
      ['AUF — Agence universitaire de la Francophonie', 'Tổ chức Đại học Pháp ngữ kết nối hơn 1 000 trường đại học trên hơn 100 quốc gia (trong đó có nhiều trường đại học lớn tại Việt Nam), cấp học bổng và hỗ trợ khóa học trực tuyến (MOOC).', 'Universités 2.0: các nền tảng như FUN-MOOC cho phép học trực tuyến miễn phí các khóa đại học Pháp.'],
      ['Oh, le cliché ! « Hệ thống giáo dục Pháp có tốt nhất thế giới ? »', 'Pháp có truyền thống đại học công lập học phí thấp và nhiều trường lớn (Grandes Écoles) danh tiếng, nhưng cũng đối mặt thách thức cải cách số hóa và gắn kết chặt hơn với thị trường lao động.', 'Việc học ngoại ngữ và thực tập (stage) ngày càng đóng vai trò quan trọng.'],
    ],
  },

  vocab: [
    {
      g: 'Đại học & Học tập',
      l: [
        ["l'université (f)", 'lynivɛʁsite', 'trường đại học', 'Elle étudie à l’université de Bordeaux.', 'Cô ấy học ở đại học Bordeaux.', 'Nói thân mật: la fac.'],
        ['le campus', 'lə kɑ̃pys', 'khuôn viên đại học', 'J’ai habité sur le campus pendant deux ans.', 'Mình đã sống trong ký túc xá đại học suốt hai năm.'],
        ["l'amphithéâtre (m)", 'lɑ̃fiteatʁ', 'giảng đường lớn', 'Le cours a lieu dans le grand amphithéâtre.', 'Buổi học diễn ra ở giảng đường lớn.', 'Nói tắt: l’amphi.'],
        ['le restaurant universitaire', 'lə ʁɛstɔʁɑ̃ ynivɛʁsitɛʁ', 'nhà ăn sinh viên', 'À midi, on mange au restaurant universitaire.', 'Buổi trưa chúng mình ăn ở nhà ăn sinh viên.', 'Nói tắt: le Resto U.'],
        ['le laboratoire', 'lə labɔʁatwaʁ', 'phòng thí nghiệm', 'Les étudiants en chimie travaillent au laboratoire.', 'Sinh viên hóa học làm việc trong phòng thí nghiệm.'],
        ['le secrétariat', 'lə səkʁetaʁja', 'văn phòng giáo vụ / thư ký', 'Va au secrétariat pour retirer ta carte.', 'Ra văn phòng giáo vụ lấy thẻ nhé.'],
        ["la carte d'étudiant", 'la kaʁt detydjɑ̃', 'thẻ sinh viên', 'La carte d’étudiant donne des réductions.', 'Thẻ sinh viên được giảm giá nhiều thứ.'],
        ["s'inscrire", 'sɛ̃skʁiʁ', 'đăng ký nhập học / ghi danh', 'Je me suis inscrit à l’université en septembre.', 'Mình đã đăng ký học đại học vào tháng Chín.'],
        ['inscrit, inscrite', 'ɛ̃skʁi, ɛ̃skʁit', 'đã đăng ký', 'Il est inscrit en deuxième année.', 'Cậu ấy đang học năm hai.'],
        ['les études (f)', 'lezetyd', 'việc học (đại học)', 'Mes études sont passionnantes.', 'Việc học của mình rất thú vị.'],
        ['le diplôme', 'lə diplom', 'bằng cấp', 'Il a obtenu son diplôme l’année dernière.', 'Anh ấy đã nhận bằng năm ngoái.'],
        ['la licence', 'la lisɑ̃s', 'bằng cử nhân (3 năm: L1–L3)', 'Paul est en L3 de sciences politiques.', 'Paul đang học năm 3 cử nhân khoa học chính trị.'],
        ['le master', 'lə mastœʁ', 'bằng thạc sĩ (2 năm: M1–M2)', 'Virginia est en M2 de biologie.', 'Virginia đang học năm 2 thạc sĩ sinh học.'],
        ['le doctorat', 'lə dɔktɔʁa', 'bằng tiến sĩ', 'Après le master, elle va faire un doctorat.', 'Sau thạc sĩ, cô ấy sẽ làm tiến sĩ.'],
        ['le cours', 'lə kuʁ', 'buổi học, môn học', 'Vous avez suivi le cours de ce matin ?', 'Bạn có dự buổi học sáng nay không?'],
        ["l'examen (m)", 'lɛɡzamɛ̃', 'kỳ thi', 'Les examens commencent en juin.', 'Kỳ thi bắt đầu vào tháng Sáu.'],
        ['réussir', 'ʁeysiʁ', 'đỗ, thành công', 'Félicitations, tu as réussi ton examen !', 'Chúc mừng, cậu đã thi đỗ rồi!'],
        ['étudier', 'etydje', 'học tập, nghiên cứu', 'J’étudie le français depuis un an.', 'Mình học tiếng Pháp được một năm rồi.'],
      ],
    },
    {
      g: 'Chuyên ngành & Thời gian',
      l: [
        ['le droit', 'lə dʁwa', 'ngành luật', 'Elle étudie le droit pour devenir avocate.', 'Cô ấy học luật để trở thành luật sư.'],
        ['la médecine', 'la medsin', 'ngành y khoa', 'Les études de médecine sont longues.', 'Học y khoa rất dài.'],
        ["l'économie (f)", 'lekɔnɔmi', 'ngành kinh tế', 'Il fait un master d’économie.', 'Anh ấy học thạc sĩ kinh tế.'],
        ['la biologie', 'la bjɔlɔʒi', 'ngành sinh học', 'Elle adore la biologie et la nature.', 'Cô ấy mê sinh học và thiên nhiên.'],
        ['les mathématiques (f)', 'le matematik', 'toán học', 'Renan étudie les mathématiques.', 'Renan học toán học.'],
        ["l'histoire (f)", 'listwaʁ', 'lịch sử', 'Mon frère est professeur d’histoire.', 'Anh trai mình là giáo viên lịch sử.'],
        ['les langues (f)', 'le lɑ̃ɡ', 'ngoại ngữ', 'Apprendre les langues ouvre beaucoup de portes.', 'Học ngoại ngữ mở ra nhiều cơ hội.'],
        ['les sciences politiques (f)', 'le sjɑ̃s pɔlitik', 'khoa học chính trị', 'Il s’intéresse aux sciences politiques.', 'Cậu ấy quan tâm tới khoa học chính trị.'],
        ["l'informatique (f)", 'lɛ̃fɔʁmatik', 'tin học, công nghệ thông tin', 'L’informatique recrute beaucoup.', 'Ngành công nghệ thông tin tuyển dụng rất nhiều.'],
        ['la chimie', 'la ʃimi', 'hóa học', 'On fait des expériences en chimie.', 'Chúng mình làm thí nghiệm trong môn hóa.'],
        ['pendant', 'pɑ̃dɑ̃', 'trong suốt (một khoảng thời gian xác định)', 'La carte est valable pendant un an.', 'Thẻ có giá trị trong một năm.'],
        ['longtemps', 'lɔ̃tɑ̃', 'lâu, trong thời gian dài', 'Il a étudié longtemps pour devenir juge.', 'Ông ấy đã học rất lâu để trở thành thẩm phán.'],
        ['toujours', 'tuʒuʁ', 'vẫn còn / luôn luôn', 'Je fais toujours ce métier avec plaisir.', 'Mình vẫn đang làm nghề này đầy hứng thú.'],
        ['depuis', 'dəpɥi', 'từ, kể từ (đến tận hiện tại)', 'J’habite à Paris depuis trois ans.', 'Mình sống ở Paris được ba năm rồi.'],
        ['valable', 'valabl', 'có hiệu lực, có giá trị', 'Ce billet est valable deux heures.', 'Vé này có giá trị hai tiếng.'],
        ['la carrière', 'la kaʁjɛʁ', 'sự nghiệp', 'Elle a une belle carrière internationale.', 'Cô ấy có sự nghiệp quốc tế rất đẹp.'],
      ],
    },
    {
      g: 'Học trực tuyến & Học thuật',
      l: [
        ['en ligne', 'ɑ̃ liɲ', 'trực tuyến (online)', 'Je suis un cours de français en ligne.', 'Mình học một khóa tiếng Pháp trực tuyến.'],
        ['à distance', 'a distɑ̃s', 'từ xa', 'Il travaille à distance deux jours par semaine.', 'Anh ấy làm việc từ xa hai ngày mỗi tuần.'],
        ['la plateforme', 'la platfɔʁm', 'nền tảng (học trực tuyến)', 'Les vidéos sont disponibles sur la plateforme.', 'Video có sẵn trên nền tảng học tập.'],
        ['la bourse', 'la buʁs', 'học bổng', 'Elle a obtenu une bourse pour étudier à Lyon.', 'Cô ấy nhận được học bổng du học tại Lyon.'],
        ['la recherche', 'la ʁəʃɛʁʃ', 'nghiên cứu khoa học', 'Il travaille dans la recherche médicale.', 'Ông ấy làm việc trong nghiên cứu y học.'],
        ['international, internationale', 'ɛ̃tɛʁnasjɔnal', 'quốc tế', 'C’est une entreprise internationale.', 'Đó là một công ty quốc tế.'],
        ['le réseau', 'lə ʁezo', 'mạng lưới', 'L’AUF est un grand réseau d’universités.', 'AUF là mạng lưới lớn các trường đại học.'],
        ['suivre un cours', 'sɥivʁ œ̃ kuʁ', 'theo học một khóa / tiết học', 'Nous suivons un cours très intéressant.', 'Chúng mình đang theo học một môn rất hay.'],
        ['partager', 'paʁtaʒe', 'chia sẻ', 'Les étudiants partagent leurs notes.', 'Sinh viên chia sẻ ghi chép cho nhau.'],
        ['gratuitement', 'ɡʁatɥitmɑ̃', 'miễn phí', 'On peut s’inscrire gratuitement sur le site.', 'Có thể đăng ký miễn phí trên trang web.'],
      ],
    },
    {
      g: 'Doanh nghiệp & Phòng ban',
      l: [
        ["l'entreprise (f)", 'lɑ̃tʁəpʁiz', 'doanh nghiệp, công ty', 'Mon entreprise a cinquante employés.', 'Công ty mình có năm mươi nhân viên.'],
        ['la direction', 'la diʁɛksjɔ̃', 'ban giám đốc', 'La direction annonce un nouveau projet.', 'Ban giám đốc công bố dự án mới.'],
        ['les ressources humaines (f)', 'le ʁəsuʁs ymɛn', 'phòng nhân sự (RH)', 'Les ressources humaines recrutent des stagiaires.', 'Phòng nhân sự đang tuyển thực tập sinh.'],
        ['le service comptabilité', 'lə sɛʁvis kɔ̃tabilite', 'phòng kế toán', 'Le service comptabilité prépare le budget.', 'Phòng kế toán lập ngân sách.'],
        ['le service technique', 'lə sɛʁvis tɛknik', 'phòng kỹ thuật', 'Le service technique répare les ordinateurs.', 'Phòng kỹ thuật sửa máy tính.'],
        ['la salle de réunion', 'la sal də ʁeynjɔ̃', 'phòng họp', 'J’ai réservé la salle de réunion à 10 h.', 'Mình đã đặt phòng họp lúc 10 giờ.'],
        ['le chef', 'lə ʃɛf', 'sếp, trưởng phòng', 'Mon chef est très organisé.', 'Sếp mình rất ngăn nắp, có tổ chức.'],
        ['le responsable', 'lə ʁɛspɔ̃sabl', 'người phụ trách, quản lý', 'Elle est responsable du projet.', 'Cô ấy phụ trách dự án.'],
        ["l'employé, l'employée", 'lɑ̃plwaje', 'nhân viên', 'Les employés envoient leurs rapports par mail.', 'Nhân viên gửi báo cáo qua email.'],
        ['le stagiaire, la stagiaire', 'lə staʒjɛʁ', 'thực tập sinh', 'Je suis stagiaire pendant six mois.', 'Mình làm thực tập sinh trong sáu tháng.'],
        ['le comptable, la comptable', 'lə kɔ̃tabl', 'kế toán viên', 'La comptable vérifie les factures.', 'Cô kế toán kiểm tra hóa đơn.'],
        ['le stage', 'lə staʒ', 'kỳ thực tập', 'J’ai trouvé un stage très intéressant !', 'Mình đã tìm được chỗ thực tập rất hay!'],
        ['le métier', 'lə metje', 'nghề nghiệp', 'C’est un métier passionnant.', 'Đó là một nghề đầy đam mê.'],
        ['le salaire', 'lə salɛʁ', 'tiền lương', 'Le salaire est versé à la fin du mois.', 'Lương được trả vào cuối tháng.'],
        ['le contrat', 'lə kɔ̃tʁa', 'hợp đồng lao động', 'Il a signé son premier contrat.', 'Anh ấy đã ký hợp đồng đầu tiên.'],
        ['recruter', 'ʁəkʁyte', 'tuyển dụng', 'Cette entreprise recrute des ingénieurs.', 'Công ty này đang tuyển kỹ sư.'],
      ],
    },
    {
      g: 'Công việc, Kỹ năng & Mức độ',
      l: [
        ['travailler en équipe', 'tʁavaje ɑ̃n‿ekip', 'làm việc nhóm', 'J’aime beaucoup travailler en équipe.', 'Mình rất thích làm việc nhóm.'],
        ['organiser une réunion', 'ɔʁɡanize yn ʁeynjɔ̃', 'tổ chức cuộc họp', 'Nous organisons une réunion lundi matin.', 'Chúng mình tổ chức cuộc họp sáng thứ Hai.'],
        ['faire un budget', 'fɛʁ œ̃ bydʒɛ', 'lập ngân sách', 'Elle sait très bien faire un budget.', 'Cô ấy lập ngân sách rất giỏi.'],
        ['envoyer un rapport', 'ɑ̃vwaje œ̃ ʁapɔʁ', 'gửi báo cáo', 'J’ai envoyé le rapport à la direction.', 'Mình đã gửi báo cáo cho ban giám đốc.'],
        ['gérer un projet', 'ʒeʁe œ̃ pʁɔʒɛ', 'quản lý dự án', 'Il gère un projet international.', 'Anh ấy quản lý một dự án quốc tế.'],
        ['la compétence', 'la kɔ̃petɑ̃s', 'năng lực, kỹ năng', 'Quelles sont vos compétences principales ?', 'Những kỹ năng chính của bạn là gì?'],
        ['la responsabilité', 'la ʁɛspɔ̃sabilite', 'trách nhiệm', 'Ce poste a des responsabilités importantes.', 'Vị trí này có nhiều trách nhiệm quan trọng.'],
        ["l'expérience (f)", 'lɛkspeʁjɑ̃s', 'kinh nghiệm', 'Elle a trois ans d’expérience.', 'Cô ấy có ba năm kinh nghiệm.'],
        ['le CV', 'lə seve', 'sơ yếu lý lịch (Curriculum Vitae)', 'J’ai envoyé mon CV par mail.', 'Mình đã gửi CV qua email.'],
        ['savoir', 'savwaʁ', 'biết (làm gì)', 'Je sais parler français et anglais.', 'Mình biết nói tiếng Pháp và tiếng Anh.', 'Je sais, tu sais, il sait, nous savons, vous savez, ils savent.'],
        ['capable de', 'kapabl də', 'có khả năng làm gì', 'Elle est capable de travailler sous pression.', 'Cô ấy có thể làm việc dưới áp lực.'],
        ['motivé, motivée', 'mɔtive', 'có động lực, nhiệt huyết', 'Je suis très motivée pour ce poste.', 'Mình rất có động lực cho vị trí này.'],
        ['organisé, organisée', 'ɔʁɡanize', 'có tổ chức, ngăn nắp', 'Un bon chef doit être organisé.', 'Một người sếp giỏi cần có tổ chức.'],
        ['dynamique', 'dinamik', 'năng động', 'C’est une équipe jeune et dynamique.', 'Đó là một đội ngũ trẻ và năng động.'],
        ['un peu', 'œ̃ pø', 'một chút, hơi', 'Je suis un peu fatigué ce soir.', 'Tối nay mình hơi mệt một chút.'],
        ['assez', 'ase', 'khá, đủ', 'Tu es assez grand pour y aller seul.', 'Con đủ lớn để tự đi một mình rồi.'],
        ['très', 'tʁɛ', 'rất (+ tính từ / trạng từ)', 'Ce cours est très intéressant.', 'Khóa học này rất thú vị.'],
        ['trop', 'tʁo', 'quá mức (+ tính từ / động từ)', 'Il fait trop sombre ici, je ne vois rien !', 'Ở đây tối quá, mình chẳng thấy gì!'],
        ['beaucoup', 'boku', 'nhiều (+ động từ / de + danh từ)', 'Mon professeur parle beaucoup.', 'Thầy giáo mình nói rất nhiều.'],
      ],
    },
  ],

  docs: [
    {
      id: 'A',
      anh: 'A',
      t: 'Partir avec Erasmus+',
      vi: 'Hai sinh viên trò chuyện về điều kiện đăng ký học trao đổi Erasmus+',
      p: 146,
      l: [
        ['Camille', "Tu sais comment fonctionne Erasmus+ ? J'aimerais étudier un semestre en Espagne !", 'Cậu biết Erasmus+ hoạt động thế nào không? Mình muốn đi học một học kỳ ở Tây Ban Nha!'],
        ['Hugo', "C'est simple : si tu es inscrite à l'université et si tu parles un peu espagnol, tu peux déposer un dossier avant la date limite.", 'Đơn giản thôi: nếu cậu đang học đại học và biết chút tiếng Tây Ban Nha, cậu có thể nộp hồ sơ trước hạn chót.'],
        ['Camille', "Et pour le logement et le budget ?", 'Còn chỗ ở và chi phí thì sao?'],
        ['Hugo', "Si tu es acceptée, tu reçois une bourse Erasmus+ ! Moi, j'ai étudié à Madrid pendant six mois, c'était une expérience inoubliable !", 'Nếu được nhận, cậu sẽ có học bổng Erasmus+! Mình đã học ở Madrid suốt sáu tháng, đúng là trải nghiệm khó quên!'],
      ],
      q: [
        { q: 'Quelles sont les conditions pour partir avec Erasmus+ ?', o: ['Avoir déjà un travail.', "Être inscrit à l'université et s'inscrire avant la date limite.", 'Avoir 30 ans.'], a: 1, w: 'Câu điều kiện: Si + hiện tại, hiện tại / mệnh lệnh.' },
      ],
    },
    {
      id: 'B',
      anh: 'B',
      t: 'Parcours universitaire',
      vi: 'Chia sẻ của hai sinh viên về ngành học và thời gian gắn bó với nghề',
      p: 148,
      l: [
        ['Claire', "J'ai étudié le droit pendant cinq ans sur le campus de Lyon. C'était long mais passionnant : aujourd'hui, je suis toujours avocate !", 'Mình đã học luật suốt năm năm ở đại học Lyon. Dài nhưng rất mê: đến nay mình vẫn đang làm luật sư!'],
        ['Mehdi', "Moi, j'ai fait un master d'informatique. J'ai travaillé longtemps sur un projet de recherche et maintenant j'ai trouvé un poste dans une start-up.", 'Còn mình học thạc sĩ tin học. Mình đã làm việc rất lâu cho một dự án nghiên cứu và giờ tìm được việc ở một công ty khởi nghiệp.'],
      ],
      q: [
        { k: 'ghep', q: 'Associez chaque mot de durée à son sens.', cap: [['pendant cinq ans', 'trong suốt 5 năm (khoảng thời gian xác định)'], ['longtemps', 'rất lâu'], ['toujours', 'vẫn đang tiếp tục ở hiện tại']], w: 'Phân biệt pendant (+ con số/khoảng) với longtemps (đứng một mình).' },
      ],
    },
    {
      id: 'C',
      anh: 'C',
      t: "Premiers jours à l'université",
      vi: 'Ngày đầu tiên làm thẻ sinh viên và khám phá giảng đường đại học (Video 10)',
      p: 150,
      l: [
        ['Étudiante', "Pour ma rentrée à l'université, je suis d'abord allée au secrétariat pour récupérer ma carte d'étudiant.", 'Ngày tựu trường đại học, đầu tiên mình đến văn phòng giáo vụ lấy thẻ sinh viên.'],
        ['Étudiante', "Ensuite, j'ai suivi mon premier cours dans un immense amphithéâtre et j'ai déjeuné avec de nouveaux amis au restaurant universitaire !", 'Sau đó mình học tiết đầu tiên trong giảng đường khổng lồ và ăn trưa cùng bạn mới ở nhà ăn sinh viên!'],
      ],
      q: [
        { k: 'bo', q: "Retrouvez les lieux du campus dans l'ordre.", d: [['Récupérer sa carte : au ___', 'secrétariat'], ['Suivre un cours magistral : dans un ___', 'amphithéâtre'], ['Déjeuner à midi : au restaurant ___', 'universitaire']], w: 'Ba địa điểm quen thuộc nhất ở mọi trường đại học Pháp.' },
      ],
    },
    {
      id: 'D',
      anh: 'D',
      t: 'Universités 2.0',
      vi: 'Học đại học trực tuyến qua các khóa MOOC mở miễn phí',
      p: 151,
      l: [
        ['Article', "Aujourd'hui, les plateformes de cours en ligne permettent de suivre des cours d'économie, de langues ou d'informatique gratuitement et à distance.", 'Ngày nay các nền tảng học trực tuyến cho phép theo học kinh tế, ngoại ngữ hay tin học miễn phí từ xa.'],
        ['Article', "L'AUF soutient aussi de nombreux projets francophones dans le monde entier pour faciliter l'accès aux études supérieures.", 'Tổ chức AUF cũng hỗ trợ nhiều dự án Pháp ngữ toàn cầu giúp tiếp cận giáo dục đại học dễ dàng hơn.'],
      ],
      q: [
        { q: 'Que permettent les plateformes de cours en ligne ?', o: ['De suivre des cours à distance et gratuitement.', "D'acheter un appartement.", 'De réserver un vol.'], a: 0, w: 'À distance: từ xa; gratuitement: miễn phí.' },
      ],
    },
    {
      id: 'E',
      anh: 'E',
      t: "Dans l'entreprise",
      vi: 'Thực tập sinh mới được giới thiệu các phòng ban trong công ty',
      p: 152,
      l: [
        ['La responsable', "Bienvenue dans l'entreprise ! Voici les bureaux : à gauche, c'est le service comptabilité qui prépare les budgets.", 'Chào mừng em đến công ty! Đây là các văn phòng: bên trái là phòng kế toán, nơi lập ngân sách.'],
        ['La responsable', "À droite, c'est le service technique qui répare les ordinateurs. Et voici Paul, le collègue que tu as rencontré hier et qui va t'aider sur ton premier projet !", 'Bên phải là phòng kỹ thuật chuyên sửa máy tính. Còn đây là Paul, đồng nghiệp mà em đã gặp hôm qua và sẽ hướng dẫn em trong dự án đầu tiên!'],
      ],
      q: [
        { k: 'ghep', q: 'Associez chaque service à sa mission.', cap: [['les ressources humaines', 'recruter les employés'], ['le service comptabilité', 'faire les budgets'], ['le service technique', 'réparer les ordinateurs']], w: 'Nắm vững tên các phòng ban công sở.' },
      ],
    },
    {
      id: 'F',
      anh: 'F',
      t: 'Un entretien de stage',
      vi: 'Phỏng vấn xin thực tập: nói về kỹ năng, tính cách và mục tiêu',
      p: 154,
      l: [
        ['Recruteur', "Bonjour ! Pourquoi souhaitez-vous faire ce stage dans notre entreprise ?", 'Chào bạn! Vì sao bạn muốn thực tập tại công ty chúng tôi?'],
        ['Candidat', "J'étudie l'économie et je cherche un stage qui me permette d'apprendre à gérer un projet. Je suis très motivé, assez organisé et j'aime beaucoup travailler en équipe.", 'Em học kinh tế và tìm kỳ thực tập giúp học cách quản lý dự án. Em rất nhiệt huyết, khá ngăn nắp và rất thích làm việc nhóm.'],
        ['Recruteur', "Parlez-vous des langues étrangères ? – Oui, je sais parler français et anglais, et je suis capable de rédiger des rapports.", 'Bạn có nói ngoại ngữ nào không? – Dạ em biết tiếng Pháp và tiếng Anh, và có thể viết báo cáo ạ.'],
      ],
      q: [
        { k: 'bo', q: 'Complétez les qualités et compétences du candidat.', d: [['Il est très ___.', 'motivé'], ['Il aime travailler en ___.', 'équipe'], ['Il sait parler français et ___.', 'anglais']], w: 'Mẫu câu chuẩn khi phỏng vấn bằng tiếng Pháp.' },
      ],
    },
    {
      id: 'M',
      ten: 'Luyện nói DELF',
      t: 'Parler de ses études et de son travail',
      vi: 'Gợi ý trả lời phần phỏng vấn DELF A1 (Production orale tr. 158)',
      p: 158,
      l: [
        ['Examinateur', "Parlez-moi de vos études ou de votre travail. Qu'est-ce que vous aimez faire ?", 'Hãy kể cho tôi về việc học hoặc công việc của bạn. Bạn thích làm gì?'],
        ['Candidat', "Je travaille dans une entreprise d'informatique depuis deux ans. J'aime beaucoup mon métier parce que je travaille avec une équipe très dynamique. Le week-end, j'apprends le français pour voyager en France !", 'Tôi làm việc tại một công ty tin học được hai năm rồi. Tôi rất thích nghề của mình vì được làm cùng đội ngũ rất năng động. Cuối tuần tôi học tiếng Pháp để đi du lịch Pháp!'],
      ],
      q: [
        { q: 'Pourquoi le candidat apprend-il le français ?', o: ['pour changer de pays demain', 'pour voyager en France', 'pour devenir médecin'], a: 1, w: 'Pour + động từ nguyên thể diễn đạt mục đích.' },
      ],
    },
  ],

  gram: [
    {
      n: 'La condition : si + présent',
      vi: 'Câu điều kiện có thật ở hiện tại (tr. 147)',
      tb: [
        ['Mệnh đề điều kiện (Si + hiện tại)', 'Mệnh đề chính (Hiện tại / Tương lai gần / Mệnh lệnh)'],
        ["Si j'étudie à l'université,", 'je peux faire Erasmus+.'],
        ['Si tu parles espagnol,', 'tu peux étudier à Madrid.'],
        ['Si vous voulez partir,', 'inscrivez-vous avant le 15 mai !'],
      ],
      p: [
        'Si chỉ rút gọn thành s’ trước il / ils (s’il parle, s’ils viennent), KHÔNG rút gọn trước elle hay on (si elle aime, si on part).',
      ],
      ex: [
        ['Si vous étudiez la médecine, vous pouvez devenir médecin.', 'Nếu bạn học y, bạn có thể trở thành bác sĩ.'],
        ["S'ils s'inscrivent avant la date limite, ils peuvent partir.", 'Nếu họ đăng ký trước hạn, họ có thể đi.'],
      ],
      loi: ["S'elle n'aime pas le froid...", "Si elle n'aime pas le froid...", 'Si KHÔNG bao giờ rút gọn trước elle!'],
    },
    {
      n: 'La durée et la continuation : pendant, longtemps, toujours',
      vi: 'Diễn đạt thời lượng và sự tiếp diễn (tr. 149)',
      tb: [
        ['Từ', 'Cách dùng', 'Ví dụ'],
        ['pendant + khoảng thời gian', 'Trong suốt một khoảng có độ dài cụ thể', 'La carte est valable pendant un an.'],
        ['longtemps', 'Rất lâu (đứng một mình sau động từ)', 'Il a étudié longtemps pour devenir juge.'],
        ['toujours', 'Vẫn còn (kéo dài tới hiện tại)', 'Je fais toujours ce métier !'],
      ],
      p: [
        'Phân biệt pendant (khoảng thời gian có điểm đầu – cuối, hay đi với Passé composé) và depuis (bắt đầu từ quá khứ và VẪN tiếp tục đến hiện tại, đi với Présent).',
      ],
      ex: [
        ["J'ai habité sur le campus pendant trois ans.", 'Mình đã sống ở ký túc xá trong ba năm.'],
        ['Il travaille toujours dans cette entreprise.', 'Anh ấy vẫn làm ở công ty đó.'],
      ],
      loi: ["J'ai étudié pendant longtemps.", "J'ai étudié longtemps.", 'Không cần thêm pendant trước longtemps.'],
    },
    {
      n: 'Les pronoms relatifs : qui et que',
      vi: 'Đại từ quan hệ qui (chủ ngữ) và que (tân ngữ) nối hai mệnh đề (tr. 153)',
      tb: [
        ['Đại từ', 'Chức năng trong mệnh đề phụ', 'Đứng ngay sau nó là gì?', 'Ví dụ'],
        ['qui', 'Làm CHỦ NGỮ (sujet)', 'Động từ (V)', "J'ai un frère qui est inscrit à l'université."],
        ["que / qu'", 'Làm TÂN NGỮ (COD)', 'Chủ ngữ + Động từ (S + V)', "C'est le cours que M. Jaspert a donné."],
      ],
      p: [
        'Mẹo phân biệt siêu nhanh: nhìn ngay sau chỗ trống! Nếu thấy ĐỘNG TỪ → điền qui. Nếu thấy CHỦ NGỮ (je, tu, il, elle, M. Jaspert…) → điền que (hoặc qu’ trước nguyên âm/h câm).',
        'Qui KHÔNG bao giờ rút gọn thành qu’ (kể cả trước nguyên âm: un frère qui étudie).',
      ],
      ex: [
        ['Nous avons des responsabilités qui sont importantes.', 'Chúng tôi có những trách nhiệm rất quan trọng.'],
        ["Voici le collègue qu'elle a rencontré hier.", 'Đây là người đồng nghiệp mà cô ấy đã gặp hôm qua.'],
      ],
      loi: ["Le cours qui j'ai suivi.", "Le cours que j'ai suivi.", 'Sau chỗ trống là chủ ngữ j’ nên bắt buộc dùng que.'],
    },
    {
      n: "L'intensité : un peu, assez, très, trop, beaucoup",
      vi: 'Các trạng từ chỉ mức độ (tr. 155)',
      tb: [
        ['Trạng từ', 'Mức độ', 'Đi với loại từ nào?', 'Ví dụ'],
        ['un peu', 'hơi, một chút', 'tính từ / động từ', "J'ai un peu mal aux muscles."],
        ['assez', 'khá, đủ', 'tính từ / trạng từ', 'Tu es assez grand.'],
        ['très', 'rất', 'CHỈ đi với tính từ / trạng từ (KHÔNG đi với động từ!)', 'Il fait très froid ici !'],
        ['trop', 'quá mức (tiêu cực)', 'tính từ / động từ', 'Il fait trop sombre, je ne vois rien !'],
        ['beaucoup', 'rất nhiều', 'CHỈ đi với động từ (hoặc beaucoup de + danh từ)', 'Mon prof parle beaucoup.'],
      ],
      p: [
        'Lỗi kinh điển nhất: dùng “très” với động từ (SAI: J’aime très) hoặc “beaucoup” với tính từ (SAI: Il fait beaucoup froid). Nhớ: très + tính từ; động từ + beaucoup!',
      ],
      ex: [
        ['Elle est très motivée et elle travaille beaucoup.', 'Cô ấy rất nhiệt huyết và làm việc rất nhiều.'],
        ['Ce bureau est trop petit pour cinq personnes.', 'Văn phòng này quá nhỏ cho năm người.'],
      ],
      loi: ['Il fait beaucoup froid !', 'Il fait très froid !', 'Froid là tính từ nên phải dùng très (hoặc trop), không dùng beaucoup.'],
    },
  ],

  phon: [
    {
      t: 'Phụ âm [ʁ] của tiếng Pháp (tr. 150)',
      p: 'Âm [ʁ] phát âm ở sâu cuối cuống họng (lưỡi chạm nhẹ phần mềm sau họng, không rung đầu lưỡi như tiếng Việt): travail, rapport, recruter, droit, carrière.',
      l: [
        ['travail, rapport, carrière, droit, recruter', 'Thả lỏng đầu lưỡi, đẩy hơi nhẹ từ cuống họng', 108],
        ['Renan prépare son rapport pour la réunion de mercredi.', 'Nghe và lặp lại để quen vị trí âm [ʁ]', 109],
      ],
    },
    {
      t: 'Hai phụ âm [t] và [d] (tr. 156)',
      p: 'Đầu lưỡi chạm sát mặt sau răng cửa trên. Âm [t] (vô thanh, không rung cổ: travail, technique, étudiant). Âm [d] (hữu thanh, rung cổ: diplôme, droit, direction).',
      l: [
        ['tout / doux · temps / dans · trois / droit', 'Phân biệt [t] không rung và [d] rung cổ', 112],
        ['Les étudiants en droit préparent leurs diplômes dans le calme.', 'Nghe và nhắc lại rõ [t] và [d]', 113],
      ],
    },
  ],

  tro: {
    ochu: {
      t: [
        ['metier', 5, 6, 'd', 'Nghề nghiệp'],
        ['stage', 4, 8, 'n', 'Kỳ thực tập'],
        ['diplome', 0, 6, 'n', 'Bằng cấp đại học'],
        ['bureau', 2, 10, 'n', 'Văn phòng'],
        ['travail', 3, 0, 'd', 'Công việc'],
        ['examen', 8, 4, 'd', 'Kỳ thi'],
        ['projet', 2, 1, 'n', 'Dự án'],
        ['equipe', 6, 1, 'd', 'Đội nhóm làm việc'],
        ['salaire', 2, 4, 'n', 'Tiền lương'],
        ['etudes', 0, 3, 'd', 'Việc học đại học'],
      ],
    },
    tim: {
      luoi: ['VOLMSTTMPGP', 'TGSBZRGSRTP', 'MVGEVABLOEN', 'ZMTXCVLNJQP', 'LVLALASDEUO', 'EMMMVIAITIB', 'TSEERLLPNPV', 'UTTNGMALPER', 'DAINVVIOBLS', 'EGEBRZRMVMZ', 'SERGGSEEPZN'],
      tu: ['etudes', 'diplome', 'stage', 'metier', 'salaire', 'projet', 'equipe', 'examen', 'travail', 'cv'],
    },
    do: {
      l: [
        ['On y suit les cours magistraux à l’université.', 'Giảng đường lớn ở trường đại học.', 'amphithéâtre'],
        ['On l’envoie à une entreprise quand on cherche un travail.', 'Bản sơ yếu lý lịch gửi khi xin việc.', 'CV'],
        ['C’est le diplôme après trois ans d’université en France.', 'Bằng cử nhân sau 3 năm đại học ở Pháp.', 'licence'],
        ['Ce service s’occupe des budgets et des factures.', 'Phòng ban phụ trách ngân sách và hóa đơn.', 'comptabilité'],
        ['C’est l’argent qu’un employé reçoit chaque mois.', 'Số tiền nhân viên nhận được mỗi tháng.', 'salaire'],
      ],
    },
  },

  qz: [
    /* chặng 1 */
    { c: 1, id: '1a', k: 'bo', q: 'Hoàn thành câu điều kiện với si.', d: [['___ vous étudiez la médecine, vous pouvez devenir médecin.', 'Si'], ['___ parle espagnol, il peut étudier à Madrid.', "S'il"], ['___ aime le cinéma, elle peut faire des études de cinéma.', 'Si elle'], ['___ tu réussis ton examen, on fait la fête !', 'Si']], w: 'Chỉ rút gọn s’il / s’ils, KHÔNG rút gọn si elle!' },
    { c: 1, id: '1b', k: 'ghep', q: 'Nối địa điểm đại học với hoạt động.', cap: [["l'amphithéâtre", 'suivre un cours magistral'], ['le restaurant universitaire', 'manger à midi'], ['le laboratoire', 'faire des expériences de chimie'], ['le secrétariat', "retirer sa carte d'étudiant"]], w: 'Bốn khu vực chính của một campus.' },
    { c: 1, id: '1c', k: 'chon', q: 'Thứ tự bằng cấp đại học ở Pháp từ thấp đến cao là:', o: ['Master → Licence → Doctorat', 'Licence → Master → Doctorat', 'Doctorat → Licence → Master'], a: 1, w: 'Hệ LMD: Licence (3 năm) → Master (2 năm) → Doctorat (3 năm).' },
    { c: 1, id: '1d', k: 'xep', q: 'Mình đã đăng ký học đại học tháng Chín.', o: ['suis inscrit', 'en septembre.', 'Je me', "à l'université"], s: "Je me suis inscrit à l'université en septembre.", w: 'S’inscrire à + trường/khóa học.' },
    { c: 1, id: '1e', k: 'loi', o: ["S'elle", 'veut', 'partir,', 'elle', 'doit', "s'inscrire."], a: 0, sua: "Si elle veut partir, elle doit s'inscrire.", w: 'Si không bao giờ rút gọn trước elle.' },

    /* chặng 2 */
    { c: 2, id: '2a', k: 'bo', q: 'Điền pendant, longtemps hoặc toujours.', d: [['La carte est valable ___ un an.', 'pendant'], ['Il a étudié ___ pour devenir juge.', 'longtemps'], ['Je fais ___ ce métier avec plaisir !', 'toujours'], ["J'ai habité sur le campus ___ trois ans.", 'pendant']], w: 'Pendant + thời lượng cụ thể; longtemps đứng độc lập; toujours = vẫn còn.' },
    { c: 2, id: '2b', k: 'ghep', q: 'Nối chuyên ngành với nghề tương ứng.', cap: [['le droit', 'avocat / juge'], ['la médecine', 'médecin'], ["l'informatique", 'développeur'], ["l'économie", 'comptable / analyste']], w: 'Học ngành gắn liền với nghề.' },
    { c: 2, id: '2c', k: 'chon', q: 'Câu nào đúng cho « Mình sống ở đây được 3 năm rồi (và vẫn đang sống) »?', o: ["J'habite ici pendant trois ans.", "J'habite ici depuis trois ans.", "J'habite ici longtemps."], a: 1, w: 'Depuis + mốc/khoảng thời gian đi với thì hiện tại.' },
    { c: 2, id: '2d', k: 'xep', q: 'Cô ấy học luật để trở thành luật sư.', o: ['pour devenir', 'le droit', 'Elle étudie', 'avocate.'], s: 'Elle étudie le droit pour devenir avocate.', w: 'Pour + nguyên thể diễn đạt mục đích.' },
    { c: 2, id: '2e', k: 'loi', o: ["J'ai", 'travaillé', 'pendant', 'longtemps', 'ici.'], a: 2, sua: "J'ai travaillé longtemps ici.", w: 'Không dùng pendant trước longtemps.' },

    /* chặng 3 */
    { c: 3, id: '3a', k: 'chon', q: 'AUF là viết tắt của tổ chức nào?', o: ['Agence universitaire de la Francophonie', 'Association urbaine de France', 'Aéroport universel français'], a: 0, w: 'Mạng lưới hơn 1 000 trường đại học Pháp ngữ toàn cầu.' },
    { c: 3, id: '3b', k: 'ghep', q: 'Nối cụm từ học tập hiện đại với nghĩa.', cap: [['en ligne', 'trực tuyến'], ['à distance', 'từ xa'], ['une bourse', 'học bổng'], ['gratuitement', 'miễn phí']], w: 'Từ vựng Universités 2.0.' },
    { c: 3, id: '3c', k: 'xep', q: 'Mình theo học một khóa tiếng Pháp trực tuyến.', o: ['de français', 'un cours', 'Je suis', 'en ligne.'], s: 'Je suis un cours de français en ligne.', w: 'Suivre (je suis) ở đây nghĩa là theo học, không phải động từ être!' },
    { c: 3, id: '3d', k: 'dien', q: 'Elle a obtenu une ___ pour étudier en France.', a: 'bourse', w: 'Une bourse d’études: học bổng.' },
    { c: 3, id: '3e', k: 'loi', o: ['On', 'peut', 'suivre', 'des cours', 'gratuit.'], a: 4, sua: 'On peut suivre des cours gratuitement.', w: 'Bổ nghĩa cho động từ suivre cần trạng từ gratuitement.' },

    /* chặng 4 */
    { c: 4, id: '4a', k: 'bo', q: "Điền đại từ quan hệ qui, que hoặc qu'.", d: [["J'ai un frère ___ est inscrit à l'université.", 'qui'], ['Voici le collègue ___ elle a rencontré hier.', "qu'"], ['Nous avons des responsabilités ___ sont importantes.', 'qui'], ['Vous avez suivi le cours ___ M. Jaspert a donné ?', 'que'], ['Renan, ___ tu connais bien, étudie les maths.', 'que']], w: 'Thấy động từ ngay sau → qui; thấy chủ ngữ → que / qu’.' },
    { c: 4, id: '4b', k: 'chon', q: 'Phòng nào chịu trách nhiệm tuyển dụng nhân sự?', o: ['le service technique', 'les ressources humaines', 'le service comptabilité'], a: 1, w: 'Les ressources humaines (RH): phòng nhân sự.' },
    { c: 4, id: '4c', k: 'xep', q: 'Đó là một nghề rất thú vị.', o: ['très', 'un métier', "C'est", 'qui est', 'intéressant.'], s: "C'est un métier qui est très intéressant.", w: 'Qui làm chủ ngữ cho động từ est.' },
    { c: 4, id: '4d', k: 'loi', o: ['Voici', 'le', 'rapport', 'qui', "j'ai", 'envoyé.'], a: 3, sua: "Voici le rapport que j'ai envoyé.", w: 'Sau chỗ trống là chủ ngữ j’ nên dùng que.' },
    { c: 4, id: '4e', k: 'ghep', q: 'Nối vị trí trong công ty với nghĩa.', cap: [['le stagiaire', 'thực tập sinh'], ['le comptable', 'kế toán viên'], ['le responsable', 'người phụ trách'], ['la direction', 'ban giám đốc']], w: 'Từ vựng công sở cơ bản.' },

    /* chặng 5 */
    { c: 5, id: '5a', k: 'bo', q: 'Điền très, trop, assez, un peu hoặc beaucoup.', d: [['10 °C ! Il fait ___ froid dans ce bureau !', 'très', ['trop']], ['Il fait ___ sombre, je ne peux rien voir !', 'trop'], ['Tu es ___ grand pour y aller tout seul.', 'assez'], ['Mon professeur parle ___ !', 'beaucoup'], ["J'ai ___ mal aux muscles après le sport.", 'un peu']], w: 'Très + tính từ; động từ + beaucoup; trop = quá mức gây khó chịu.' },
    { c: 5, id: '5b', k: 'nhom', q: 'Từ nào đi với TÍNH TỪ (très/assez), từ nào đi với ĐỘNG TỪ (beaucoup) ?', nhom: ['Đi với tính từ', 'Đi với động từ'], o: [['très motivé', 0], ['assez organisé', 0], ['très dynamique', 0], ['parler beaucoup', 1], ['travailler beaucoup', 1], ['aimer beaucoup', 1]], w: 'Tránh nhầm lẫn rất phổ biến giữa très và beaucoup!' },
    { c: 5, id: '5c', k: 'xep', q: 'Mình biết làm việc nhóm rất tốt.', o: ['très bien', 'travailler', 'Je sais', 'en équipe.'], s: 'Je sais très bien travailler en équipe.', w: 'Savoir + động từ nguyên thể: biết làm gì.' },
    { c: 5, id: '5d', k: 'loi', o: ['Elle', 'aime', 'très', 'son', 'nouveau', 'travail.'], a: 2, sua: 'Elle aime beaucoup son nouveau travail.', w: 'Với động từ aimer phải dùng beaucoup, không dùng très.' },
    { c: 5, id: '5e', k: 'noi', q: 'Tự giới thiệu ngắn (4–5 câu) về việc học hoặc công việc hiện tại và dự định nghề nghiệp của bạn.', mau: "Je suis étudiant en informatique à l'université. J'aime beaucoup travailler en équipe et je sais parler anglais et français. L'année prochaine, je voudrais faire un stage dans une entreprise internationale.", vi: 'Mình là sinh viên công nghệ thông tin. Mình rất thích làm việc nhóm và biết nói tiếng Anh, tiếng Pháp. Năm tới mình muốn thực tập ở một công ty quốc tế.' },

    /* chặng 6 */
    { c: 6, id: '6a', k: 'nhom', q: 'Âm đầu là [t] hay [d] ?', nhom: ['[t]', '[d]'], o: [['travail', 0], ['diplôme', 1], ['technique', 0], ['droit', 1], ['temps', 0], ['direction', 1], ['tâche', 0], ['doctorat', 1]], w: '[t] vô thanh, [d] hữu thanh (rung cổ).' },
    { c: 6, id: '6b', k: 'bo', q: 'Tổng ôn Unité 10: điền từ còn thiếu.', d: [["___ tu as un diplôme, tu trouves plus vite un emploi.", 'Si'], ["C'est le stage ___ je cherche depuis deux mois.", 'que'], ['Elle travaille ___ ! (rất nhiều)', 'beaucoup'], ['Il a étudié ___ cinq ans.', 'pendant']], w: 'Ôn đủ 4 điểm ngữ pháp trọng tâm.' },
    { c: 6, id: '6c', k: 'xep', q: 'Đó là một đồng nghiệp rất có tổ chức.', o: ['qui est', 'très organisé.', "C'est", 'un collègue'], s: "C'est un collègue qui est très organisé.", w: 'Qui + động từ est.' },
    { c: 6, id: '6d', k: 'chon', q: 'Động từ savoir ở ngôi ils chia là:', o: ['ils savent', 'ils saivent', 'ils sait'], a: 0, w: 'Je sais, nous savons, vous savez, ils savent.' },
    { c: 6, id: '6e', k: 'loi', o: ['Le', 'bureau', 'est', 'beaucoup', 'grand.'], a: 3, sua: 'Le bureau est très grand.', w: 'Grand là tính từ → dùng très.' },
    { c: 6, id: '6f', k: 'viet', q: 'Viết đoạn ngắn (~45 từ) xin thực tập: giới thiệu ngành học, 2 kỹ năng của bạn và lý do bạn muốn vào công ty.', mau: "Madame, Monsieur, Je suis étudiante en L3 d'économie et je cherche un stage de trois mois. Je suis très motivée, organisée et je sais travailler en équipe. Je parle anglais et français. Votre entreprise internationale m'intéresse beaucoup. Cordialement, Lan", vi: 'Kính gửi anh/chị, Em là sinh viên năm 3 kinh tế đang tìm kỳ thực tập 3 tháng. Em rất nhiệt huyết, có tổ chức và biết làm việc nhóm. Em nói được tiếng Anh và tiếng Pháp. Em rất quan tâm tới công ty quốc tế của anh/chị. Trân trọng, Lan' },

    /* ===== bài kiểm tra Unité 10 (40 điểm = 8 bài x 5 câu) ===== */
    { c: 6, ktra: 1, id: 't1', k: 'bo', q: '1. Formez des phrases avec si (viết vế điều kiện mở đầu).', d: [['Vous étudiez la médecine → ___ vous étudiez la médecine, vous pouvez devenir médecin.', 'Si'], ["Il parle espagnol → ___ parle espagnol, il peut étudier en Espagne.", "S'il"], ["Je ne connais pas Erasmus+ → ___ je ne connais pas Erasmus+, je me renseigne.", 'Si'], ["Elle n'aime pas le froid → ___ elle n'aime pas le froid, elle ne va pas en Alaska.", 'Si'], ["Ils s'inscrivent avant la date limite → ___ s'inscrivent avant la date limite, ils peuvent partir.", "S'ils"]], w: 'Chỉ rút gọn s’il và s’ils.', src: 'Đề kiểm tra Unité 10 (Sách giáo viên tr. 239)' },
    { c: 6, ktra: 1, id: 't2', k: 'bo', q: '2. Complétez avec : longtemps, pendant ou toujours.', d: [["J'ai commencé comme professeur et je fais ___ ce métier !", 'toujours'], ["J'ai étudié ___ le latin, à l'école.", 'longtemps'], ["La carte d'étudiant est valable ___ un an.", 'pendant'], ["J'ai habité sur le campus ___ tout mon cursus.", 'pendant'], ['Il a étudié ___ pour devenir juge, 7 ans au total !', 'longtemps']], w: 'Pendant + khoảng xác định; longtemps đứng độc lập; toujours = vẫn còn.', src: 'Đề kiểm tra Unité 10 (Sách giáo viên tr. 239)' },
    { c: 6, ktra: 1, id: 't3', k: 'bo', q: "3. Complétez avec qui, que ou qu'.", d: [["J'ai un frère ___ est inscrit à l'université.", 'qui'], ["Elena parle avec un professionnel ___ elle a déjà rencontré.", "qu'"], ['Nous avons des responsabilités ___ sont importantes.', 'qui'], ['Vous avez suivi le cours ___ Monsieur Jaspert a donné ?', 'que'], ['Renan, ___ tu connais bien, étudie les mathématiques.', 'que']], w: 'Nhìn ngay sau chỗ trống: động từ → qui; chủ ngữ → que / qu’.', src: 'Đề kiểm tra Unité 10 (Sách giáo viên tr. 239)' },
    { c: 6, ktra: 1, id: 't4', k: 'bo', q: '4. Choisissez le bon mot.', d: [['10 °C ! Il fait (très / beaucoup) ___ froid dans ce bureau !', 'très'], ['Il fait (trop / un peu) ___ sombre, je ne peux rien voir ici !', 'trop'], ['Tu es (un peu / assez) ___ grand, tu peux y aller seul maintenant !', 'assez'], ['Mon prof parle (très / beaucoup) ___ !', 'beaucoup'], ["J'ai fait du sport et j'ai (beaucoup / un peu) ___ mal aux muscles.", 'un peu']], w: 'Très + tính từ; beaucoup + động từ; trop = quá mức.', src: 'Đề kiểm tra Unité 10 (Sách giáo viên tr. 239)' },
    { c: 6, ktra: 1, id: 't5', k: 'ghep', q: '5. Associez chaque mot à sa définition.', cap: [["l'amphithéâtre", 'le lieu pour suivre un cours magistral'], ['le restaurant universitaire', 'le lieu pour manger'], ['le laboratoire', 'le lieu pour faire de la chimie'], ['le droit', 'la discipline pour devenir avocat'], ['le diplôme', 'la licence, le master ou le doctorat']], w: 'Ôn từ vựng đại học.', src: 'Đề kiểm tra Unité 10 (Sách giáo viên tr. 240)' },
    { c: 6, ktra: 1, id: 't6', k: 'bo', q: '6. Complétez avec : L3, diplôme, M2, secrétariat, inscrit.', d: [["Je suis allé au ___ pour avoir ma carte d'étudiant.", 'secrétariat'], ['Paul est en ___ de sciences politiques, il veut étudier encore deux ans.', 'L3'], ['Virginia est en ___ de biologie, après elle va faire un doctorat.', 'M2'], ["Germain est ___ à l'université Pierre et Marie Curie.", 'inscrit'], ["Anthony n'a pas de ___ universitaire.", 'diplôme']], w: 'Sau L3 học tiếp 2 năm là M1–M2; sau M2 là Doctorat.', src: 'Đề kiểm tra Unité 10 (Sách giáo viên tr. 240)' },
    { c: 6, ktra: 1, id: 't7', k: 'bo', q: "7. Chassez l'intrus.", d: [['le stagiaire, le responsable, la direction → ___', 'la direction'], ['la comptable, faire un budget, avoir un rendez-vous → ___', 'la comptable'], ['dessiner, organiser une réunion, travailler en équipe → ___', 'dessiner'], ["les ressources humaines, le service technique, l'employé → ___", "l'employé"], ["la carrière, l'employé, le chef → ___", 'la carrière']], w: 'Tách người, phòng ban và hành động.', src: 'Đề kiểm tra Unité 10 (Sách giáo viên tr. 240)' },
    { c: 6, ktra: 1, id: 't8', k: 'bo', q: '8. Complétez avec : service technique, service comptabilité, envoient, recrutent, salle de réunion.', d: [["Pour notre rendez-vous, j'ai réservé une ___.", 'salle de réunion'], ['Les directeurs des ressources humaines ___.', 'recrutent'], ['Les employés ___ leurs rapports par mail.', 'envoient'], ['Le ___ va réparer les ordinateurs demain.', 'service technique'], ['Le ___ fait les budgets.', 'service comptabilité']], w: 'Chú ý chia động từ ngôi ils (recrutent, envoient).', src: 'Đề kiểm tra Unité 10 (Sách giáo viên tr. 240)' },
  ],

  ess: [
    "Điều kiện: Si + hiện tại, hiện tại / mệnh lệnh (chỉ rút gọn s'il / s'ils, KHÔNG rút gọn si elle)",
    'Thời lượng: pendant + khoảng xác định · longtemps (lâu) · toujours (vẫn còn) · depuis (từ… đến nay)',
    "Đại từ quan hệ: qui + động từ (làm chủ ngữ) · que / qu' + chủ ngữ + động từ (làm tân ngữ)",
    'Mức độ: très + tính từ (très grand) · động từ + beaucoup (parle beaucoup) · trop (quá mức) · assez (đủ/khá)',
    'Đại học: Licence (L1–L3) → Master (M1–M2) → Doctorat · Công sở: RH, comptabilité, service technique',
    'Phát âm: [ʁ] ở cuối cuống họng · [t] (không rung) ≠ [d] (rung cổ)',
  ],
};
