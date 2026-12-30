/* ÉDITO A2 · Unité 5–8 (n = 25..28) */
window.EDITO_BAI = window.EDITO_BAI || {};

EDITO_UNITS.push(
  { n: 25, lvl: 'A2', u: 'Unité 5', t: 'En forme ?', vi: 'Sức khỏe, thể thao, lời khuyên & Đại từ COD / COI', v: [], dl: [], s: [], gr: [], qz: [], ess: [] },
  { n: 26, lvl: 'A2', u: 'Unité 6', t: 'Côté cuisine', vi: 'Ẩm thực, chống lãng phí & Đại từ en / Ne… que / So sánh nhất', v: [], dl: [], s: [], gr: [], qz: [], ess: [] },
  { n: 27, lvl: 'A2', u: "Qui se ressemble s'assemble", vi: 'Tính cách, ngoại hình, cảm xúc & Đại từ nghi vấn lequel / Tính từ bất định', v: [], dl: [], s: [], gr: [], qz: [], ess: [] },
  { n: 28, lvl: 'A2', u: "L'actu en direct", vi: 'Báo chí, tin tức, đánh giá & Câu gián tiếp ở hiện tại / Nhấn mạnh c’est… qui/que', v: [], dl: [], s: [], gr: [], qz: [], ess: [] },
);

/* ==================== A2 UNITÉ 5 ==================== */
window.EDITO_BAI[25] = {
  ma: 'a2u5',
  mt: 'Mục tiêu A2-U5: nói về sức khỏe, triệu chứng, thói quen thể thao, đưa lời khuyên sống lành mạnh và dùng thành thạo đại từ COD / COI cùng thể mệnh lệnh.',
  chang: [
    {
      t: 'Sức khỏe, triệu chứng & Đi khám bác sĩ',
      noi: "J'ai mal à la gorge et de la fièvre depuis hier soir ; le médecin m'a prescrit du repos.",
      tu: ['être en forme', 'le symptôme', 'la fièvre', 'la douleur', 'consulter un médecin', "l'ordonnance (f)", 'se reposer'],
      doc: ['A'],
      gram: [0],
      gt: 0,
    },
    {
      t: 'Thể thao, lối sống lành mạnh & Đại từ COD / COI',
      noi: 'Le sport me détend : je le pratique trois fois par semaine et mon coach me donne de bons conseils.',
      tu: ["l'entraînement (m)", "s'étirer", "l'équilibre (m)", 'la fatigue', 'conseiller', 'éviter', 'respirer'],
      doc: ['B'],
      gram: [1],
      gt: 1,
      phon: 0,
      vh: true,
    },
    {
      t: 'Lời khuyên giữ dáng & Kiểm tra A2-U5',
      noi: 'Buvez suffisamment d’eau, dormez huit heures par nuit et écoutez votre corps !',
      tu: ['le bien-être', 'la santé', 'le sommeil', 'équilibré, équilibrée', 'stressé, stressée', 'se détendre'],
      doc: ['C'],
      gram: [],
      ess: true,
    },
  ],
  gt: [
    {
      t: 'Kể triệu chứng với bác sĩ',
      l: [
        ["J'ai mal au dos et je me sens très fatigué(e) en ce moment.", 'Tôi bị đau lưng và dạo này cảm thấy rất mệt.'],
        ["J'ai de la fièvre et je tousse depuis deux jours.", 'Tôi bị sốt và ho suốt hai ngày nay.'],
      ],
    },
    {
      t: 'Đưa lời khuyên sức khỏe',
      l: [
        ['Tu devrais faire une pause et te reposer ce week-end.', 'Cậu nên nghỉ ngơi một chút vào cuối tuần này.'],
        ['Il vaut mieux éviter les écrans avant de dormir.', 'Tốt hơn là nên tránh màn hình trước khi ngủ.'],
      ],
    },
  ],
  vh: {
    t: 'Văn hóa: Hệ thống y tế & Carte Vitale ở Pháp',
    l: [
      ['Médecin traitant & Carte Vitale', 'Ở Pháp, mỗi người dân chọn một bác sĩ gia đình (médecin traitant) để theo dõi sức khỏe định kỳ và được bảo hiểm (Sécurité sociale) hoàn trả phần lớn chi phí qua thẻ xanh Carte Vitale.', 'Khi mua thuốc kê đơn (sur ordonnance), bạn đến hiệu thuốc (pharmacie) có biển chữ thập xanh lá phát sáng.'],
    ],
  },
  vocab: [
    {
      g: 'Sức khỏe & Khám bệnh',
      l: [
        ['être en forme', 'ɛtʁ ɑ̃ fɔʁm', 'khỏe khoắn, sung sức', 'Après les vacances, je suis en pleine forme.', 'Sau kỳ nghỉ, mình thấy tràn đầy năng lượng.'],
        ['le symptôme', 'lə sɛ̃ptom', 'triệu chứng', 'Quels sont vos symptômes aujourd’hui ?', 'Hôm nay triệu chứng của bạn là gì?'],
        ['la fièvre', 'la fjɛvʁ', 'cơn sốt', 'Il a 38,5 de fièvre ce matin.', 'Sáng nay anh ấy sốt 38,5 độ.'],
        ['la douleur', 'la dulœʁ', 'cơn đau', 'Cette douleur au genou m’empêche de courir.', 'Cơn đau ở đầu gối khiến tôi không chạy được.'],
        ['consulter un médecin', 'kɔ̃sylte œ̃ medsɛ̃', 'đi khám bác sĩ', 'Si ça continue, consulte un médecin.', 'Nếu vẫn tiếp diễn thì đi khám bác sĩ nhé.'],
        ["l'ordonnance (f)", 'lɔʁdɔnɑ̃s', 'đơn thuốc', 'Le pharmacien demande votre ordonnance.', 'Dược sĩ yêu cầu xem đơn thuốc của bạn.'],
        ['se reposer', 'sə ʁəpoze', 'nghỉ ngơi', 'Repose-toi bien ce soir !', 'Tối nay nghỉ ngơi thật tốt nhé!'],
      ],
    },
    {
      g: 'Thể thao & Cân bằng cuộc sống',
      l: [
        ["l'entraînement (m)", 'lɑ̃tʁɛnmɑ̃', 'buổi tập luyện', 'Elle a un entraînement de natation le mardi.', 'Cô ấy có buổi tập bơi vào thứ Ba.'],
        ["s'étirer", 'setiʁe', 'giãn cơ', 'Il faut bien s’étirer après la course.', 'Cần giãn cơ kỹ sau khi chạy.'],
        ["l'équilibre (m)", 'lekilibʁ', 'sự cân bằng', 'Le yoga améliore l’équilibre et la posture.', 'Yoga cải thiện sự cân bằng và tư thế.'],
        ['la fatigue', 'la fatiɡ', 'sự mệt mỏi', 'La fatigue disparaît après une bonne nuit.', 'Sự mệt mỏi tan biến sau một giấc ngủ ngon.'],
        ['conseiller', 'kɔ̃sɛje', 'khuyên bảo', 'Je te conseille de marcher trente minutes par jour.', 'Mình khuyên cậu đi bộ 30 phút mỗi ngày.'],
        ['éviter', 'evite', 'tránh', 'Évitez le café tard le soir.', 'Hãy tránh uống cà phê vào tối muộn.'],
        ['respirer', 'ʁɛspiʁe', 'hít thở', 'Respire profondément pour te calmer.', 'Hít thở sâu để bình tĩnh lại nhé.'],
        ['le bien-être', 'lə bjɛ̃nɛtʁ', 'sức khỏe tinh thần & thể chất', 'Le bien-être au travail est essentiel.', 'Sức khỏe tinh thần nơi làm việc rất quan trọng.'],
        ['la santé', 'la sɑ̃te', 'sức khỏe', 'Rien n’est plus précieux que la santé.', 'Không gì quý hơn sức khỏe.'],
        ['le sommeil', 'lə sɔmɛj', 'giấc ngủ', 'Un bon sommeil aide à mémoriser.', 'Giấc ngủ ngon giúp ghi nhớ tốt hơn.'],
        ['équilibré, équilibrée', 'ekilibʁe', 'cân đối, lành mạnh', 'Il prépare toujours des repas équilibrés.', 'Anh ấy luôn chuẩn bị những bữa ăn cân đối.'],
        ['stressé, stressée', 'stʁɛse', 'căng thẳng', 'Elle est stressée avant son examen.', 'Cô ấy căng thẳng trước kỳ thi.'],
        ['se détendre', 'sə detɑ̃dʁ', 'thư giãn', 'J’écoute de la musique douce pour me détendre.', 'Mình nghe nhạc nhẹ để thư giãn.'],
      ],
    },
  ],
  docs: [
    {
      id: 'A',
      t: 'Chez le médecin',
      vi: 'Cuộc trao đổi ngắn tại phòng khám bác sĩ gia đình',
      p: 68,
      l: [
        ['Médecin', 'Bonjour Monsieur Moreau, qu’est-ce qui ne va pas ?', 'Chào ông Moreau, ông cảm thấy khó chịu ở đâu?'],
        ['Patient', "Depuis deux jours, j'ai de la fièvre et une douleur dans la gorge. Je suis très fatigué.", 'Hai ngày nay tôi bị sốt và đau họng. Tôi thấy rất mệt.'],
        ['Médecin', "C'est une petite angine. Je vous fais une ordonnance. Prenez ce traitement pendant cinq jours et reposez-vous bien.", 'Ông bị viêm họng nhẹ. Tôi kê đơn thuốc cho ông. Uống đủ 5 ngày và nghỉ ngơi kỹ nhé.'],
      ],
      q: [
        { q: 'Que prescrit le médecin au patient ?', o: ['un traitement de cinq jours et du repos', 'une course de dix kilomètres', 'un voyage à la montagne'], a: 0, w: 'Prenez ce traitement pendant cinq jours et reposez-vous bien.' },
      ],
    },
    {
      id: 'B',
      t: 'Reprendre le sport en douceur',
      vi: 'Lời khuyên từ huấn luyện viên để tập thể thao bền bỉ',
      p: 72,
      l: [
        ['Coach', 'Pour rester motivé, choisissez une activité qui vous plaît vraiment. Commencez par deux séances courtes par semaine.', 'Để giữ động lực, hãy chọn môn bạn thật sự thích. Bắt đầu bằng hai buổi ngắn mỗi tuần.'],
        ['Coach', "N'oubliez pas de vous étirer à la fin de l'entraînement : cela évite les douleurs et réduit la fatigue.", 'Đừng quên giãn cơ cuối buổi tập: việc này giúp tránh đau nhức và giảm mệt mỏi.'],
      ],
      q: [
        { q: 'Pourquoi le coach conseille-t-il de s’étirer ?', o: ['pour éviter les douleurs et réduire la fatigue', 'pour courir plus vite', 'pour dormir moins'], a: 0, w: 'Cela évite les douleurs et réduit la fatigue.' },
      ],
    },
    {
      id: 'C',
      t: 'Cinq habitudes pour votre bien-être',
      vi: 'Bí quyết giữ gìn sức khỏe thể chất và tinh thần',
      p: 76,
      l: [
        ['Article', "Le bien-être repose sur un équilibre simple : un sommeil régulier, une alimentation équilibrée et des pauses pour respirer. Quand vous êtes stressé, marchez dix minutes dehors pour vous détendre.", 'Sự khỏe khoắn dựa trên cân bằng đơn giản: giấc ngủ đều đặn, ăn uống cân đối và những khoảng nghỉ để hít thở. Khi căng thẳng, hãy đi bộ ngoài trời 10 phút để thư giãn.'],
      ],
      q: [
        { q: 'Que recommande l’article quand on est stressé ?', o: ['marcher dix minutes dehors', 'boire trois cafés', 'travailler toute la nuit'], a: 0, w: 'Marchez dix minutes dehors pour vous détendre.' },
      ],
    },
  ],
  gram: [
    {
      n: 'Les pronoms compléments COD (le, la, les) et COI (lui, leur)',
      vi: 'Thay thế tân ngữ trực tiếp và gián tiếp để tránh lặp từ',
      tb: [
        ['Loại đại từ', 'Thay cho', 'Hình thức', 'Ví dụ'],
        ['COD (trực tiếp)', 'Danh từ không có giới từ', 'me, te, le/la, nous, vous, les', 'Le yoga ? Je le pratique chaque matin.'],
        ['COI (gián tiếp)', 'à + người (parler à, donner à, conseiller à)', 'me, te, lui, nous, vous, leur', 'Je conseille à Paul → Je lui conseille de dormir.'],
      ],
      p: ['Đặt đại từ trước động từ đã chia (hoặc trước động từ nguyên mẫu nếu có 2 động từ: Je vais lui téléphoner).'],
      ex: [['Tu prends ces vitamines ? – Oui, je les prends.', 'Cậu có uống mấy viên vitamin này không? – Có, mình uống chúng.'], ['Il téléphone à ses parents → Il leur téléphone.', 'Anh ấy gọi điện cho bố mẹ → Anh ấy gọi cho họ.']],
      loi: ['Je le téléphone ce soir.', 'Je lui téléphone ce soir.', 'Téléphoner à quelqu’un là tân ngữ gián tiếp (COI) → dùng lui.'],
    },
    {
      n: "L'impératif avec un pronom (khẳng định & phủ định)",
      vi: 'Vị trí đại từ trong câu mệnh lệnh để khuyên bảo',
      tb: [
        ['Dạng câu', 'Vị trí đại từ', 'Ví dụ'],
        ['Khẳng định', 'Sau động từ, nối bằng gạch ngang (me→moi, te→toi)', 'Repose-toi ! / Écoute-le ! / Parle-lui !'],
        ['Phủ định', 'Trước động từ như bình thường', 'Ne te couche pas tard ! / Ne lui dis rien !'],
      ],
      p: ['Với động từ nhóm -er ở ngôi tu, bỏ chữ -s: Écoute-moi ! (trừ trước y/en: Manges-en !).'],
      ex: [['Détends-toi après le travail.', 'Hãy thư giãn sau giờ làm việc.'], ['Ne les oublie pas !', 'Đừng quên chúng nhé!']],
      loi: ['Ne repose-toi pas ici.', 'Ne te repose pas ici.', 'Ở mệnh lệnh phủ định, đại từ quay về trước động từ và te không đổi thành toi.'],
    },
  ],
  phon: [
    {
      t: 'Phân biệt phụ âm vô thanh / hữu thanh [f]/[v] và [s]/[z]',
      p: 'Đặt tay lên cổ họng khi phát âm: [v] (vous, fièvre) và [z] (reposer, maison) rung dây thanh, còn [f] (forme, fatigue) và [s] (santé, stress) không rung.',
      l: [['la forme [f] / vous [v]', 'Âm [v] rung rõ ở cổ họng'], ['se reposer [z] / la santé [s]', 'Chữ s giữa hai nguyên âm luôn đọc là [z]']],
    },
  ],
  tro: {
    do: {
      l: [
        ['Le médecin vous donne ce papier pour acheter des médicaments à la pharmacie.', 'Tờ giấy bác sĩ đưa để mua thuốc.', 'ordonnance'],
        ['On a 39 degrés : on a de la…', 'Nhiệt độ cơ thể cao 39 độ.', 'fièvre'],
        ['Action de relâcher ses muscles après le sport.', 'Động tác giãn cơ sau khi tập.', "s'étirer"],
      ],
    },
  },
  qz: [
    { c: 1, id: '1a', k: 'bo', q: 'Điền đại từ COD hoặc COI (le, la, les, lui, leur).', d: [['Le médecin ? Je ___ consulte demain.', 'le'], ['Je parle à mon coach → Je ___ parle.', 'lui'], ['Il conseille à ses amis → Il ___ conseille de courir.', 'leur']], w: 'Consulter qqn (COD) → le; parler à / conseiller à (COI) → lui / leur.' },
    { c: 1, id: '1b', k: 'chon', q: 'Khi bị sốt và đau họng kéo dài, bạn nên:', o: ['consulter un médecin', 'éviter de dormir', 'oublier votre ordonnance'], a: 0, w: 'Consulter un médecin: đi khám bác sĩ.' },
    { c: 1, id: '1c', k: 'xep', q: 'Bác sĩ đã kê đơn thuốc cho tôi.', o: ['une ordonnance.', 'Le médecin', 'prescrit', "m'a"], s: "Le médecin m'a prescrit une ordonnance.", w: 'Prescrire à qqn → m’a prescrit.' },
    { c: 1, id: '1d', k: 'loi', o: ['Je', 'le', 'téléphone', 'pour', 'prendre', 'rendez-vous.'], a: 1, sua: 'Je lui téléphone pour prendre rendez-vous.', w: 'Téléphoner à qqn → dùng COI lui.' },
    { c: 1, id: '1e', k: 'ghep', q: 'Nối từ vựng sức khỏe với nghĩa.', cap: [['la fièvre', 'cơn sốt'], ['la douleur', 'cơn đau'], ['le symptôme', 'triệu chứng'], ['se reposer', 'nghỉ ngơi']], w: 'Từ vựng khám chữa bệnh.' },

    { c: 2, id: '2a', k: 'bo', q: 'Chia thể mệnh lệnh (ngôi tu) kèm đại từ.', d: [['(se reposer) ___ bien ce week-end !', 'Repose-toi'], ['(ne pas se coucher) ___ tard !', 'Ne te couche pas'], ['(écouter + le coach) ___ attentivement !', 'Écoute-le']], w: 'Khẳng định: đại từ sau động từ; phủ định: đại từ trước động từ.' },
    { c: 2, id: '2b', k: 'chon', q: 'Câu mệnh lệnh nào ĐÚNG?', o: ['Ne stress-toi pas !', 'Ne te stresse pas !', 'Te ne stresse pas !'], a: 1, w: 'Phủ định: Ne + te + động từ + pas.' },
    { c: 2, id: '2c', k: 'xep', q: 'Hãy giãn cơ kỹ sau buổi tập.', o: ['bien', 'Étire-toi', 'après', "l'entraînement."], s: "Étire-toi bien après l'entraînement.", w: 'S’étirer → Étire-toi !' },
    { c: 2, id: '2d', k: 'loi', o: ['Parles-lui', 'de', 'tes', 'symptômes.'], a: 0, sua: 'Parle-lui de tes symptômes.', w: 'Động từ nhóm -er ở mệnh lệnh ngôi tu bỏ -s → Parle-lui.' },
    { c: 2, id: '2e', k: 'noi', q: 'Bạn của bạn hay thức khuya và luôn mệt mỏi. Hãy cho bạn 3 lời khuyên bằng tiếng Pháp.', mau: "Tu as l'air très fatigué ! Tu devrais te coucher plus tôt pour avoir un bon sommeil. Évite ton téléphone le soir et fais un peu de marche pour te détendre.", vi: 'Trông cậu rất mệt! Cậu nên đi ngủ sớm hơn để có giấc ngủ ngon. Tránh điện thoại buổi tối và đi bộ một chút để thư giãn nhé.' },

    { c: 3, id: '3a', k: 'bo', q: 'Điền từ thích hợp (sommeil, équilibre, bien-être, stressée).', d: [['Un bon ___ est indispensable pour la santé.', 'sommeil'], ['Elle est ___ avant son entretien.', 'stressée'], ['Le sport contribue au ___.', 'bien-être']], w: 'Từ vựng sức khỏe & cân bằng.' },
    { c: 3, id: '3b', k: 'chon', q: 'Trong từ « se reposer », chữ « s » được phát âm là:', o: ['[s]', '[z]', '[ʃ]'], a: 1, w: 'Chữ s đứng giữa hai nguyên âm (o và e) đọc là [z].' },
    { c: 3, id: '3c', k: 'xep', q: 'Tôi khuyên cậu nên ăn uống cân đối.', o: ['de manger', 'Je te', 'équilibré.', 'conseille'], s: 'Je te conseille de manger équilibré.', w: 'Conseiller à qqn de + V.' },
    { c: 3, id: '3d', k: 'loi', o: ['Reposes-toi', 'pendant', 'deux', 'jours.'], a: 0, sua: 'Repose-toi pendant deux jours.', w: 'Mệnh lệnh ngôi tu của nhóm -er bỏ chữ s.' },
    { c: 3, id: '3e', k: 'viet', q: 'Viết đoạn 50–60 từ chia sẻ thói quen giữ gìn sức khỏe của bạn.', mau: "Pour rester en forme, j'essaie d'avoir un bon équilibre de vie. Je fais du vélo trois fois par semaine et je m'étire toujours après l'entraînement. J'évite le café le soir pour protéger mon sommeil et je prends le temps de respirer quand je suis stressé.", vi: 'Để giữ sức khỏe, mình cố duy trì lối sống cân bằng. Mình đạp xe 3 lần mỗi tuần và luôn giãn cơ sau buổi tập. Mình tránh cà phê buổi tối để bảo vệ giấc ngủ và dành thời gian hít thở khi căng thẳng.' },

    { c: 3, ktra: 1, id: 't1', k: 'bo', q: 'Kiểm tra A2-U5: hoàn thành các câu sau.', d: [['Ces exercices ? Je ___ fais chaque matin.', 'les'], ['Je donne un conseil à Claire → Je ___ donne un conseil.', 'lui'], ['(se détendre, tu) ___ un peu !', 'Détends-toi'], ['Le médecin m’a écrit une ___.', 'ordonnance'], ['Il faut ___ le stress.', 'éviter']], w: 'Tổng hợp ngữ pháp & từ vựng A2 Unité 5.', src: 'Kiểm tra tổng hợp A2 Unité 5' },
  ],
  ess: [
    'COD (le, la, les) thay tân ngữ trực tiếp · COI (lui, leur) thay à + người',
    'Mệnh lệnh khẳng định: Repose-toi ! Parle-lui ! · Phủ định: Ne te couche pas !',
    'Khuyên sức khỏe: Tu devrais + V / Il vaut mieux + V / Évite de + V',
  ],
};

/* ==================== A2 UNITÉ 6 ==================== */
window.EDITO_BAI[26] = {
  ma: 'a2u6',
  mt: 'Mục tiêu A2-U6: nói về ẩm thực, công thức nấu ăn, chống lãng phí thực phẩm và dùng thành thạo đại từ en (số lượng), cấu trúc ne… que và so sánh nhất (le superlatif).',
  chang: [
    {
      t: 'Ẩm thực, nguyên liệu & Đại từ en chỉ số lượng',
      noi: "Des pommes ? J'en achète deux kilos au marché et j'en utilise la moitié pour la tarte.",
      tu: ['la recette', "l'ingrédient (m)", 'la saveur', 'épicé, épicée', 'mijoter', 'goûter', 'frais, fraîche'],
      doc: ['A'],
      gram: [0],
      gt: 0,
    },
    {
      t: 'Chống lãng phí thực phẩm & Cấu trúc ne… que',
      noi: "Je n'achète que des produits de saison pour limiter le gaspillage alimentaire.",
      tu: ['le gaspillage', 'les restes (m)', 'de saison', 'périmé, périmée', 'conserver', 'jeter', 'local, locale'],
      doc: ['B'],
      gram: [1],
      gt: 1,
      phon: 0,
      vh: true,
    },
    {
      t: 'Trải nghiệm nhà hàng & Kiểm tra A2-U6',
      noi: "C'est le meilleur bistrot du quartier : la carte est courte mais chaque plat est délicieux.",
      tu: ['la gastronomie', 'le bistrot', 'le chef', 'la spécialité', 'savoureux, savoureuse', 'la portion'],
      doc: ['C'],
      gram: [],
      ess: true,
    },
  ],
  gt: [
    {
      t: 'Nhận xét món ăn & Hỏi công thức',
      l: [
        ['Ce plat est vraiment savoureux ! Quelle est ta recette ?', 'Món này ngon tuyệt! Công thức của cậu là gì thế?'],
        ['C’est un peu trop salé à mon goût, mais les légumes sont bien croquants.', 'Hơi mặn một chút so với khẩu vị mình, nhưng rau rất giòn.'],
      ],
    },
    {
      t: 'Nói về thói quen ăn uống có trách nhiệm',
      l: [
        ["Je n'achète que ce dont j'ai besoin et je cuisine toujours les restes.", 'Mình chỉ mua đúng thứ cần thiết và luôn nấu tận dụng đồ ăn thừa.'],
        ['Les produits locaux et de saison ont beaucoup plus de saveur.', 'Nông sản địa phương theo mùa đậm vị hơn hẳn.'],
      ],
    },
  ],
  vh: {
    t: 'Văn hóa: Bữa ăn Pháp & Phong trào chống lãng phí',
    l: [
      ['Gastronomie & Anti-gaspi', 'Bữa ăn ẩm thực truyền thống Pháp được UNESCO công nhận là Di sản văn hóa phi vật thể từ năm 2010. Ngày nay, Pháp cũng tiên phong chống lãng phí thực phẩm: siêu thị lớn bị cấm vứt thực phẩm còn ăn được và nhiều người dùng app mua giỏ hàng « anti-gaspi » cuối ngày.', 'Từ vựng thú vị: un doggy bag (hộp mang đồ ăn thừa về nhà hàng) ngày càng phổ biến tại Pháp.'],
    ],
  },
  vocab: [
    {
      g: 'Nấu ăn & Hương vị',
      l: [
        ['la recette', 'la ʁəsɛt', 'công thức nấu ăn', 'J’ai trouvé une recette facile de quiche.', 'Mình tìm được công thức làm bánh quiche rất dễ.'],
        ["l'ingrédient (m)", 'lɛ̃ɡʁedjɑ̃', 'nguyên liệu', 'Préparez tous les ingrédients avant de commencer.', 'Hãy chuẩn bị đủ nguyên liệu trước khi bắt đầu.'],
        ['la saveur', 'la savœʁ', 'hương vị', 'Les herbes ajoutent une saveur fraîche au plat.', 'Rau thơm thêm hương vị tươi mát cho món ăn.'],
        ['épicé, épicée', 'epise', 'cay, đậm gia vị', 'Vous aimez la cuisine épicée ?', 'Bạn có thích đồ ăn cay không?'],
        ['mijoter', 'miʒɔte', 'ninh, hầm nhỏ lửa', 'Laissez mijoter la sauce pendant trente minutes.', 'Hãy hầm nhỏ lửa phần sốt trong 30 phút.'],
        ['goûter', 'ɡute', 'nếm thử', 'Goûte la soupe pour vérifier le sel.', 'Nếm thử súp xem vừa muối chưa nhé.'],
        ['frais, fraîche', 'fʁɛ', 'tươi mới', 'Nous achetons du poisson frais au marché.', 'Chúng tôi mua cá tươi ở chợ.'],
      ],
    },
    {
      g: 'Chống lãng phí & Ẩm thực',
      l: [
        ['le gaspillage', 'lə ɡaspijaʒ', 'sự lãng phí', 'On peut réduire le gaspillage alimentaire facilement.', 'Chúng ta có thể giảm lãng phí thực phẩm dễ dàng.'],
        ['les restes (m)', 'le ʁɛst', 'thức ăn thừa', 'Avec les restes de légumes, je fais une soupe.', 'Với rau củ còn dư, mình nấu món súp.'],
        ['de saison', 'də sɛzɔ̃', 'theo mùa', 'Les fraises de saison sont plus sucrées.', 'Dâu tây đúng mùa ngọt hơn nhiều.'],
        ['périmé, périmée', 'peʁime', 'hết hạn sử dụng', 'Vérifie si ce yaourt est périmé.', 'Kiểm tra xem hộp sữa chua này hết hạn chưa nhé.'],
        ['conserver', 'kɔ̃sɛʁve', 'bảo quản', 'Conservez ce fromage au réfrigérateur.', 'Hãy bảo quản phô mai này trong tủ lạnh.'],
        ['jeter', 'ʒəte', 'vứt bỏ', 'Il ne faut pas jeter le pain dur.', 'Không nên vứt bỏ bánh mì cứng.'],
        ['local, locale', 'lɔkal', 'địa phương', 'Ce restaurant soutient les producteurs locaux.', 'Nhà hàng này ủng hộ nông dân địa phương.'],
        ['la gastronomie', 'la ɡastʁɔnɔmi', 'nghệ thuật ẩm thực', 'Lyon est célèbre pour sa gastronomie.', 'Lyon nổi tiếng với nghệ thuật ẩm thực.'],
        ['le bistrot', 'lə bistʁo', 'quán ăn kiểu Pháp bình dân', 'On déjeune dans un petit bistrot près du port.', 'Chúng mình ăn trưa ở một quán bistrot nhỏ gần cảng.'],
        ['le chef', 'lə ʃɛf', 'đầu bếp trưởng', 'Le chef change le menu chaque semaine.', 'Đầu bếp trưởng đổi thực đơn mỗi tuần.'],
        ['la spécialité', 'la spesjalite', 'món đặc sản', 'Les crêpes sont une spécialité bretonne.', 'Bánh crêpe là đặc sản vùng Bretagne.'],
        ['savoureux, savoureuse', 'savuʁø', 'thơm ngon, đậm đà', 'Ce gratin est vraiment savoureux !', 'Món đút lò này thật sự rất đậm đà!'],
        ['la portion', 'la pɔʁsjɔ̃', 'khẩu phần', 'Les portions sont généreuses dans ce restaurant.', 'Khẩu phần ở nhà hàng này rất hào phóng.'],
      ],
    },
  ],
  docs: [
    {
      id: 'A',
      t: 'Au marché du dimanche',
      vi: 'Mua nguyên liệu nấu bữa trưa gia đình',
      p: 84,
      l: [
        ['Vendeuse', 'Bonjour ! Vous prenez des tomates ? Elles sont bien fraîches.', 'Chào anh! Anh lấy cà chua không? Tươi lắm đấy.'],
        ['Client', "Oui, j'en voudrais un kilo, s'il vous plaît. Et je vais aussi prendre des herbes pour faire mijoter ma sauce.", 'Vâng, cho tôi một cân nhé. Và tôi lấy thêm ít rau thơm để ninh sốt.'],
      ],
      q: [
        { q: 'Quelle quantité de tomates le client achète-t-il ?', o: ['un kilo', 'deux cents grammes', 'trois kilos'], a: 0, w: "J'en voudrais un kilo." },
      ],
    },
    {
      id: 'B',
      t: 'Zéro gaspillage en cuisine',
      vi: 'Mẹo tiết kiệm thực phẩm mỗi tuần',
      p: 88,
      l: [
        ['Blog', "Chaque année, on jette encore trop de nourriture. Pourtant, il suffit d'organiser son frigo : placez les produits bientôt périmés devant et cuisinez les restes. Moi, je n'achète que des fruits de saison et locaux.", 'Mỗi năm người ta vẫn vứt quá nhiều thức ăn. Thế nhưng chỉ cần sắp xếp tủ lạnh: đặt đồ sắp hết hạn ra phía trước và chế biến đồ ăn thừa. Riêng mình chỉ mua trái cây đúng mùa và ở địa phương.'],
      ],
      q: [
        { q: 'Où faut-il placer les produits bientôt périmés dans le frigo ?', o: ['devant, pour ne pas les oublier', 'au fond du congélateur', 'sur la table'], a: 0, w: 'Placez les produits bientôt périmés devant.' },
      ],
    },
    {
      id: 'C',
      t: 'Le meilleur bistrot du quartier',
      vi: 'Bài đánh giá một quán bistrot nhỏ',
      p: 92,
      l: [
        ['Critique', "Chez Marcel est sans doute le meilleur bistrot de la rue. La carte est la plus courte de la ville, mais chaque spécialité est savoureuse et préparée avec des ingrédients frais.", 'Chez Marcel hẳn là quán bistrot ngon nhất con phố. Thực đơn ngắn nhất thành phố, nhưng mỗi món đặc sản đều đậm đà và làm từ nguyên liệu tươi.'],
      ],
      q: [
        { q: 'Quelle est la particularité de la carte de Chez Marcel ?', o: ['elle est très courte mais avec des ingrédients frais', 'elle contient cent plats surgelés', 'elle ne propose que des desserts'], a: 0, w: 'La carte est la plus courte de la ville, mais… avec des ingrédients frais.' },
      ],
    },
  ],
  gram: [
    {
      n: 'Le pronom « en » (số lượng) & la restriction « ne… que »',
      vi: 'Thay thế danh từ chỉ số lượng và diễn đạt ý "chỉ"',
      tb: [
        ['Cấu trúc', 'Cách dùng', 'Ví dụ'],
        ['en + số lượng cụ thể', 'Lặp lại số lượng ở cuối câu', "Des œufs ? J'en achète six. / J'en veux un kilo."],
        ['en (phủ định)', 'Không lặp số lượng', "Du sucre ? Non, je n'en prends pas."],
        ['ne + V + que + danh từ', 'Nghĩa là « chỉ » (= seulement)', "Je ne mange que des légumes de saison."],
      ],
      p: ['Chú ý: ne… que không phải phủ định hoàn toàn nên dùng mạo từ bình thường (du, de la, des), không đổi thành de!'],
      ex: [['Tu bois du café ? – Oui, j’en bois une tasse.', 'Cậu uống cà phê không? – Có, mình uống một tách.'], ['Il ne cuisine que des produits frais.', 'Anh ấy chỉ nấu nguyên liệu tươi.']],
      loi: ["Je n'achète que de fruits locaux.", "Je n'achète que des fruits locaux.", 'Với ne… que vẫn giữ nguyên des / du / de la.'],
    },
    {
      n: 'Le superlatif (So sánh nhất)',
      vi: 'Nói "nhất" với tính từ, trạng từ và danh từ',
      tb: [
        ['Loại', 'Công thức', 'Ví dụ'],
        ['Tính từ thường', 'le / la / les + plus / moins + tính từ', 'C’est la recette la plus simple du livre.'],
        ['Bất quy tắc (bon)', 'le meilleur / la meilleure / les meilleur(e)s', 'C’est le meilleur bistrot du quartier.'],
        ['Trạng từ (bien)', 'le mieux', 'C’est lui qui cuisine le mieux !'],
      ],
      p: ['Nhớ luôn dùng giới từ « de » sau so sánh nhất (du quartier, de la ville, du monde), không dùng « dans ».'],
      ex: [['C’est le plat le moins épicé de la carte.', 'Đây là món ít cay nhất trong thực đơn.'], ['Ce sont les meilleures fraises de la région.', 'Đây là những quả dâu ngon nhất vùng.']],
      loi: ['C’est le plus bon restaurant de la ville.', 'C’est le meilleur restaurant de la ville.', 'So sánh nhất của bon luôn là le meilleur (không nói le plus bon).'],
    },
  ],
  phon: [
    {
      t: 'Âm mũi [ɑ̃] (en/an) và [ɔ̃] (on/om)',
      p: 'Miệng mở rộng hơn khi đọc [ɑ̃] (ingrédient, manger, en) và tròn môi rõ hơn khi đọc [ɔ̃] (portion, saison, bon).',
      l: [['un ingrédient [ɑ̃] / une portion [ɔ̃]', 'Phân biệt rõ độ tròn môi ở hai âm tiết cuối']],
    },
  ],
  tro: {
    do: {
      l: [
        ['Ce qu’on n’a pas fini de manger après le repas.', 'Phần thức ăn còn lại sau bữa ăn.', 'restes'],
        ['Qualifie un produit qui a dépassé sa date limite.', 'Sản phẩm đã quá hạn sử dụng.', 'périmé'],
        ['Faire cuire doucement un plat en sauce pendant longtemps.', 'Nấu nhỏ lửa món sốt trong thời gian dài.', 'mijoter'],
      ],
    },
  },
  qz: [
    { c: 1, id: '1a', k: 'bo', q: 'Trả lời dùng đại từ en.', d: [['Tu veux des tomates ? – Oui, j’___ prends un kilo.', 'en'], ['Il boit du thé ? – Oui, il ___ boit deux tasses.', 'en'], ['Vous mangez de la viande ? – Non, je n’___ mange pas.', 'en']], w: 'En thay cho de / du / de la / des + danh từ.' },
    { c: 1, id: '1b', k: 'chon', q: 'Động từ « mijoter » trong nấu ăn nghĩa là:', o: ['hầm nhỏ lửa cho thấm vị', 'cắt lát thật mỏng', 'cho vào tủ đông'], a: 0, w: 'Mijoter: ninh, hầm nhỏ lửa.' },
    { c: 1, id: '1c', k: 'xep', q: 'Tôi chỉ mua nguyên liệu tươi ở chợ.', o: ['des ingrédients frais', 'Je n’achète', 'au marché.', 'que'], s: 'Je n’achète que des ingrédients frais au marché.', w: 'Ne… que = chỉ.' },
    { c: 1, id: '1d', k: 'loi', o: ['Je', 'ne', 'bois', 'que', 'de', 'thé', 'vert.'], a: 4, sua: 'Je ne bois que du thé vert.', w: 'Ne… que giữ nguyên mạo từ bộ phận du.' },
    { c: 1, id: '1e', k: 'ghep', q: 'Nối từ vựng bếp núc với nghĩa.', cap: [['la recette', 'công thức nấu ăn'], ['la saveur', 'hương vị'], ['mijoter', 'hầm nhỏ lửa'], ['goûter', 'nếm thử']], w: 'Từ vựng nấu ăn.' },

    { c: 2, id: '2a', k: 'bo', q: 'Điền dạng so sánh nhất đúng.', d: [['C’est (bon) ___ bistrot du quartier.', 'le meilleur'], ['Cette soupe est (simple) ___ à préparer.', 'la plus simple'], ['C’est Paul qui cuisine (bien) ___ de la famille.', 'le mieux']], w: 'Bon → le meilleur; bien → le mieux.' },
    { c: 2, id: '2b', k: 'chon', q: 'Câu nào dùng so sánh nhất ĐÚNG?', o: ['C’est la plus bonne tarte de Paris.', 'C’est la meilleure tarte de Paris.', 'C’est la meilleure tarte dans Paris.'], a: 1, w: 'Meilleure + de Paris.' },
    { c: 2, id: '2c', k: 'xep', q: 'Không nên vứt bỏ đồ ăn thừa.', o: ['les restes', 'Il ne faut', 'de nourriture.', 'pas jeter'], s: 'Il ne faut pas jeter les restes de nourriture.', w: 'Jeter les restes: vứt bỏ thức ăn thừa.' },
    { c: 2, id: '2d', k: 'loi', o: ['C’est', 'le', 'plus', 'bon', 'fromage', 'du', 'marché.'], a: 2, sua: 'C’est le meilleur fromage du marché.', w: 'Không dùng « le plus bon », luôn dùng « le meilleur ».' },
    { c: 2, id: '2e', k: 'noi', q: 'Bạn giới thiệu món ăn bạn thích nấu nhất và cách bạn tránh lãng phí thực phẩm ở nhà.', mau: "Mon plat préféré, c'est le curry de légumes parce que c'est très savoureux. Pour éviter le gaspillage, je n'achète que des légumes de saison et j'utilise toujours les restes pour faire une soupe le lendemain.", vi: 'Món mình thích nấu nhất là cà ri rau củ vì rất đậm đà. Để tránh lãng phí, mình chỉ mua rau đúng mùa và luôn tận dụng phần dư để nấu súp hôm sau.' },

    { c: 3, id: '3a', k: 'bo', q: 'Điền từ thích hợp (gaspillage, périmé, spécialité, conserver).', d: [['Les crêpes sont une ___ de Bretagne.', 'spécialité'], ['Il faut bien ___ le fromage au frais.', 'conserver'], ['Ce lait est ___, ne le bois pas.', 'périmé']], w: 'Từ vựng ẩm thực & bảo quản.' },
    { c: 3, id: '3b', k: 'chon', q: 'Từ nào chứa âm mũi [ɔ̃]?', o: ['ingrédient', 'portion', 'manger'], a: 1, w: 'Portion kết thúc bằng âm mũi [ɔ̃].' },
    { c: 3, id: '3c', k: 'xep', q: 'Đây là nhà hàng ngon nhất thành phố.', o: ['meilleur restaurant', "C'est", 'de la ville.', 'le'], s: "C'est le meilleur restaurant de la ville.", w: 'Le meilleur + danh từ + de…' },
    { c: 3, id: '3d', k: 'loi', o: ['Elle', 'mange', 'des', 'pommes ?', 'Oui,', 'elle', 'les', 'mange', 'trois.'], a: 6, sua: 'Oui, elle en mange trois.', w: 'Có số lượng cụ thể (trois) luôn dùng đại từ en.' },
    { c: 3, id: '3e', k: 'viet', q: 'Viết nhận xét 50–60 từ về một quán ăn ngon bạn từng đến.', mau: "La semaine dernière, j'ai découvert un petit bistrot près de chez moi. C'est le meilleur restaurant du quartier ! Le chef ne cuisine que des produits locaux et de saison. J'ai goûté leur spécialité de poisson : la portion était généreuse et la sauce vraiment savoureuse.", vi: 'Tuần trước mình khám phá một quán bistrot nhỏ gần nhà. Đó là quán ngon nhất khu phố! Đầu bếp chỉ nấu nông sản địa phương theo mùa. Mình đã thử món cá đặc sản: khẩu phần hào phóng và sốt thật sự đậm đà.' },

    { c: 3, ktra: 1, id: 't1', k: 'bo', q: 'Kiểm tra A2-U6: hoàn thành các câu sau.', d: [['Tu as des œufs ? – Oui, j’___ ai six.', 'en'], ['Je ___ mange que des fruits frais.', 'ne'], ['C’est (bon) ___ gâteau de la pâtisserie.', 'le meilleur'], ['On réduit le ___ en cuisinant les restes.', 'gaspillage'], ['Cette sauce est très ___ et parfumée.', 'savoureuse']], w: 'Tổng hợp ngữ pháp & từ vựng A2 Unité 6.', src: 'Kiểm tra tổng hợp A2 Unité 6' },
  ],
  ess: [
    'Đại từ en thay cho danh từ có số lượng (J’en achète un kilo / Je n’en prends pas)',
    'Ne… que = chỉ (giữ nguyên mạo từ du, de la, des)',
    'So sánh nhất: le/la/les plus + adj · bon → le meilleur · bien → le mieux (+ de)',
  ],
};

/* ==================== A2 UNITÉ 7 ==================== */
window.EDITO_BAI[27] = {
  ma: 'a2u7',
  mt: 'Mục tiêu A2-U7: miêu tả ngoại hình, tính cách, cảm xúc, mối quan hệ thân thiết và dùng đại từ nghi vấn lequel/laquelle cùng tính từ bất định (tout, chaque, quelques).',
  chang: [
    {
      t: 'Tính cách, ngoại hình & Cảm xúc',
      noi: "Mon frère est à la fois généreux et un peu têtu, mais on s'entend très bien.",
      tu: ['la personnalité', 'généreux, généreuse', 'têtu, têtue', 'chaleureux, chaleureuse', "l'allure (f)", 'ressembler à', "s'entendre bien"],
      doc: ['A'],
      gram: [0],
      gt: 0,
    },
    {
      t: 'Hỏi lựa chọn (lequel) & Mối quan hệ',
      noi: 'Parmi ces deux robes, laquelle préfères-tu ? – Celle qui est bleu marine, elle te va très bien.',
      tu: ['la complicité', 'la confiance', 'fidèle', 'bienveillant, bienveillante', 'se disputer', 'soutenir', 'le lien'],
      doc: ['B'],
      gram: [1],
      gt: 1,
      phon: 0,
      vh: true,
    },
    {
      t: 'Sự đồng cảm, tình bạn & Kiểm tra A2-U7',
      noi: "Chaque ami m'apporte quelque chose d'unique, et tous mes proches comptent beaucoup pour moi.",
      tu: ["l'émotion (f)", 'ému, émue', 'fier, fière', 'rassurer', 'compréhensif, compréhensive', 'le défaut'],
      doc: ['C'],
      gram: [],
      ess: true,
    },
  ],
  gt: [
    {
      t: 'Miêu tả tính cách sắc nét',
      l: [
        ["C'est quelqu'un de très chaleureux et toujours à l'écoute.", 'Đó là người rất ấm áp và luôn biết lắng nghe.'],
        ['Il a parfois un caractère un peu têtu, mais il est extrêmement fidèle en amitié.', 'Đôi khi anh ấy hơi bướng bỉnh, nhưng cực kỳ chung thủy trong tình bạn.'],
      ],
    },
    {
      t: 'Hỏi & diễn đạt sự lựa chọn',
      l: [
        ['De tous tes amis, lequel connais-tu depuis le plus longtemps ?', 'Trong tất cả bạn bè cậu, người nào cậu quen lâu nhất?'],
        ['Chacun a ses qualités et ses petits défauts.', 'Mỗi người đều có ưu điểm và chút khuyết điểm riêng.'],
      ],
    },
  ],
  vh: {
    t: 'Văn hóa: Tình bạn & Cách gọi "tu" / "vous" ở Pháp',
    l: [
      ['Du « vous » au « tu »', 'Người Pháp phân biệt rõ « un copain / une copine » (bạn quen xã giao, bạn học) với « un vrai ami / une vraie amie » (bạn thân thực sự).', 'Chuyển từ « vous » sang « tu » (se tutoyer) là một bước tiến gần gũi; thường người lớn tuổi hơn hoặc cấp trên sẽ chủ động đề nghị: « On peut se tutoyer ? ».'],
    ],
  },
  vocab: [
    {
      g: 'Ngoại hình & Tính cách',
      l: [
        ['la personnalité', 'la pɛʁsɔnalite', 'tính cách, nhân cách', 'Elle a une personnalité solaire.', 'Cô ấy có tính cách rạng rỡ.'],
        ['généreux, généreuse', 'ʒeneʁø', 'hào phóng, rộng lượng', 'Mes voisins sont très généreux.', 'Hàng xóm nhà mình rất hào phóng.'],
        ['têtu, têtue', 'tety', 'bướng bỉnh, cứng đầu', 'Il est un peu têtu quand il a une idée.', 'Anh ấy hơi cứng đầu khi đã có ý định gì.'],
        ['chaleureux, chaleureuse', 'ʃalœʁø', 'ấm áp, niềm nở', 'Merci pour votre accueil chaleureux !', 'Cảm ơn sự đón tiếp nồng hậu của bạn!'],
        ["l'allure (f)", 'lalyʁ', 'dáng vẻ, phong thái', 'Elle a une allure élégante et naturelle.', 'Cô ấy có phong thái thanh lịch và tự nhiên.'],
        ['ressembler à', 'ʁəsɑ̃ble a', 'giống (ai đó)', 'Tu ressembles beaucoup à ta mère.', 'Cậu rất giống mẹ cậu.'],
        ["s'entendre bien", 'sɑ̃tɑ̃dʁ bjɛ̃', 'hợp nhau, hòa thuận', 'Mes deux sœurs s’entendent très bien.', 'Hai chị gái mình rất hợp nhau.'],
      ],
    },
    {
      g: 'Mối quan hệ & Cảm xúc',
      l: [
        ['la complicité', 'la kɔ̃plisite', 'sự ăn ý, thấu hiểu', 'Il y a une vraie complicité entre eux.', 'Giữa họ có sự ăn ý thực sự.'],
        ['la confiance', 'la kɔ̃fjɑ̃s', 'niềm tin, sự tin tưởng', 'La confiance est la base d’une belle amitié.', 'Niềm tin là nền tảng của một tình bạn đẹp.'],
        ['fidèle', 'fidɛl', 'trung thành, gắn bó', 'C’est un ami fidèle depuis le lycée.', 'Đó là người bạn gắn bó từ thời cấp ba.'],
        ['bienveillant, bienveillante', 'bjɛ̃vɛjɑ̃', 'nhân hậu, thiện chí', 'Notre professeure est toujours bienveillante.', 'Cô giáo của chúng mình luôn rất tận tâm, nhân hậu.'],
        ['se disputer', 'sə dispyte', 'cãi nhau', 'On se dispute parfois, mais jamais longtemps.', 'Đôi khi bọn mình cãi nhau, nhưng chẳng bao giờ lâu.'],
        ['soutenir', 'sutniʁ', 'ủng hộ, nâng đỡ', 'Mes proches me soutiennent dans mes projets.', 'Người thân luôn ủng hộ các dự định của mình.'],
        ['le lien', 'lə ljɛ̃', 'mối gắn kết', 'Nous gardons un lien fort malgré la distance.', 'Chúng mình giữ gắn kết bền chặt dù xa cách.'],
        ["l'émotion (f)", 'lemosjɔ̃', 'cảm xúc', 'Sa voix tremblait d’émotion.', 'Giọng cô ấy run lên vì xúc động.'],
        ['ému, émue', 'emy', 'xúc động', 'J’ai été très ému par cette surprise.', 'Mình rất xúc động trước bất ngờ này.'],
        ['fier, fière', 'fjɛʁ', 'tự hào', 'Ses parents sont fiers de sa réussite.', 'Bố mẹ tự hào về thành công của anh ấy.'],
        ['rassurer', 'ʁasyʁe', 'trấn an', 'Un simple appel de ma mère suffit à me rassurer.', 'Chỉ một cuộc gọi của mẹ cũng đủ trấn an mình.'],
        ['compréhensif, compréhensive', 'kɔ̃pʁeɑ̃sif', 'biết cảm thông', 'Mon collègue est très compréhensif.', 'Đồng nghiệp mình rất biết cảm thông.'],
        ['le défaut', 'lə defo', 'khuyết điểm', 'Tout le monde a des qualités et des défauts.', 'Ai cũng có ưu điểm và khuyết điểm.'],
      ],
    },
  ],
  docs: [
    {
      id: 'A',
      t: 'Deux sœurs, deux caractères',
      vi: 'Chân dung hai chị em tính cách trái ngược nhưng gắn bó',
      p: 100,
      l: [
        ['Léa', "Physiquement, je ressemble beaucoup à ma sœur jumelle, mais nos personnalités sont différentes. Elle est calme et patiente, alors que je suis plus spontanée et un peu têtue.", 'Về ngoại hình, tôi rất giống chị em sinh đôi của mình, nhưng tính cách khác nhau. Chị ấy điềm tĩnh và kiên nhẫn, còn tôi bộc trực và hơi bướng hơn.'],
        ['Léa', "Malgré nos différences, nous nous entendons merveilleusement bien : on a une grande complicité.", 'Dù khác biệt, chúng tôi hợp nhau tuyệt vời: hai chị em cực kỳ ăn ý.'],
      ],
      q: [
        { q: 'Comment est la relation entre Léa et sa sœur ?', o: ['elles s’entendent très bien malgré leurs différences', 'elles ne se parlent plus', 'elles ont exactement le même caractère'], a: 0, w: 'Malgré nos différences, nous nous entendons merveilleusement bien.' },
      ],
    },
    {
      id: 'B',
      t: 'Choisir un cadeau pour un proche',
      vi: 'Hai người bạn hỏi ý kiến chọn quà sinh nhật',
      p: 104,
      l: [
        ['Thomas', "J'hésite entre ces deux livres pour l'anniversaire de Julien. Lequel lui plairait le plus, à ton avis ?", 'Mình phân vân giữa hai cuốn sách này cho sinh nhật Julien. Theo cậu cuốn nào anh ấy thích hơn?'],
        ['Inès', "Prends celui sur les voyages ! Il est passionné d'aventure. Et écris-lui un petit mot, il sera très ému.", 'Lấy cuốn về du lịch đi! Anh ấy mê phiêu lưu lắm. Viết thêm lời nhắn nhỏ, anh ấy sẽ xúc động lắm đấy.'],
      ],
      q: [
        { q: 'Pourquoi Inès recommande-t-elle le livre sur les voyages ?', o: ['parce que Julien adore l’aventure', 'parce qu’il est moins cher', 'parce qu’il est plus court'], a: 0, w: "Il est passionné d'aventure." },
      ],
    },
    {
      id: 'C',
      t: 'Ce qui fait durer une amitié',
      vi: 'Những yếu tố giữ gìn tình bạn lâu dài',
      p: 108,
      l: [
        ['Article', "Une amitié solide repose sur la confiance, la bienveillance et le respect. Même si chaque personne a ses petits défauts, savoir écouter et soutenir son ami dans les moments difficiles renforce le lien.", 'Một tình bạn bền vững dựa trên niềm tin, sự thiện chí và tôn trọng. Dù mỗi người đều có khuyết điểm nhỏ, biết lắng nghe và nâng đỡ bạn lúc khó khăn sẽ thắt chặt mối gắn kết.'],
      ],
      q: [
        { q: 'Qu’est-ce qui renforce un lien d’amitié selon l’article ?', o: ['écouter et soutenir son ami dans les moments difficiles', 'ne jamais avoir de défauts', 'habiter dans la même rue'], a: 0, w: 'Savoir écouter et soutenir son ami… renforce le lien.' },
      ],
    },
  ],
  gram: [
    {
      n: 'Les pronoms interrogatifs : lequel, laquelle, lesquels, lesquelles',
      vi: 'Hỏi "cái nào / người nào" trong một nhóm đã nêu',
      tb: [
        ['Giống / Số', 'Đại từ', 'Ví dụ'],
        ['Đực số ít', 'lequel', 'J’ai deux manteaux. Lequel préfères-tu ?'],
        ['Cái số ít', 'laquelle', 'Voici trois photos. Laquelle choisis-tu ?'],
        ['Đực số nhiều', 'lesquels', 'Parmi ces films, lesquels as-tu vus ?'],
        ['Cái số nhiều', 'lesquelles', 'De toutes ces chansons, lesquelles aimes-tu ?'],
      ],
      p: ['Lequel hợp giống số với danh từ nó thay thế. Với giới từ à → auquel / à laquelle / auxquels / auxquelles.'],
      ex: [['Tu parles d’une amie ? Laquelle ?', 'Cậu đang nói về một người bạn gái à? Người nào thế?'], ['Entre ces deux cafés, lequel est le plus calme ?', 'Giữa hai quán cà phê này, quán nào yên tĩnh hơn?']],
      loi: ['Voici deux robes. Lequel tu préfères ?', 'Voici deux robes. Laquelle préfères-tu ?', 'Robe là giống cái số ít → dùng laquelle.'],
    },
    {
      n: 'Les adjectifs indéfinis : tout, chaque, quelques, plusieurs',
      vi: 'Diễn đạt số lượng khái quát "mọi, mỗi, vài, nhiều"',
      tb: [
        ['Từ', 'Quy tắc', 'Ví dụ'],
        ['tout / toute / tous / toutes', 'Hợp giống số + mạo từ', 'Tous mes amis sont chaleureux. / Toute la famille.'],
        ['chaque', 'Luôn đi với danh từ SỐ ÍT, không mạo từ', 'Chaque personne a ses qualités.'],
        ['quelques / plusieurs', 'Luôn đi với danh từ SỐ NHIỀU, không mạo từ', 'Il a quelques défauts et plusieurs grandes qualités.'],
      ],
      p: ['Không bao giờ nói « chaque les jours » hay « quelques des amis » — chaque, quelques và plusieurs thay thế luôn mạo từ!'],
      ex: [['Toutes ses amies sont bienveillantes.', 'Tất cả bạn gái của cô ấy đều nhân hậu.'], ['Chaque rencontre nous apprend quelque chose.', 'Mỗi cuộc gặp gỡ đều dạy ta điều gì đó.']],
      loi: ['Chaque amis compte pour moi.', 'Chaque ami compte pour moi.', 'Sau chaque luôn là danh từ số ít không có -s.'],
    },
  ],
  phon: [
    {
      t: 'Âm bán nguyên âm [j] (ill / y / i + nguyên âm)',
      p: 'Âm [j] đọc lướt nhẹ như « d/i » trong bienveillant [bjɛ̃vɛjɑ̃], famille [famij], chaleureux (chú ý ngoại lệ ville [vil], tranquille [tʁɑ̃kil]).',
      l: [['bienveillant [bjɛ̃vɛjɑ̃] / la famille [famij]', 'Lưỡi nâng cao sát vòm miệng, không đọc nặng thành [l]']],
    },
  ],
  tro: {
    do: {
      l: [
        ['Se dit d’une personne qui ne change jamais d’avis facilement.', 'Tính từ chỉ người cứng đầu, khó đổi ý.', 'têtu'],
        ['Sentiment très fort qui fait parfois monter les larmes.', 'Cảm xúc mạnh mẽ.', 'émotion'],
        ['Aider et encourager un ami quand il traverse une période difficile.', 'Ủng hộ, nâng đỡ bạn lúc khó khăn.', 'soutenir'],
      ],
    },
  },
  qz: [
    { c: 1, id: '1a', k: 'bo', q: 'Điền lequel, laquelle, lesquels hoặc lesquelles.', d: [['Voici deux photos de classe. ___ préfères-tu ?', 'Laquelle'], ['Parmi tes collègues, ___ sont les plus compréhensifs ?', 'lesquels'], ['J’ai deux pull-overs. ___ me va le mieux ?', 'Lequel']], w: 'Hợp giống số với danh từ thay thế: photo (f.s), collègues (m.p), pull-over (m.s).' },
    { c: 1, id: '1b', k: 'chon', q: 'Tính từ nào mô tả người luôn tốt bụng và quan tâm đến người khác?', o: ['bienveillant', 'têtu', 'périmé'], a: 0, w: 'Bienveillant(e): nhân hậu, thiện chí.' },
    { c: 1, id: '1c', k: 'xep', q: 'Mình rất hợp với đồng nghiệp của mình.', o: ['très bien', 'Je m’entends', 'avec', 'mes collègues.'], s: 'Je m’entends très bien avec mes collègues.', w: 'S’entendre bien avec qqn.' },
    { c: 1, id: '1d', k: 'loi', o: ['Tu', 'ressembles', 'beaucoup', 'ton', 'père.'], a: 3, sua: 'Tu ressembles beaucoup à ton père.', w: 'Ressembler luôn đi với giới từ à.' },
    { c: 1, id: '1e', k: 'ghep', q: 'Nối tính cách & cảm xúc với nghĩa.', cap: [['généreux', 'hào phóng'], ['chaleureux', 'ấm áp'], ['fidèle', 'trung thành'], ['ému', 'xúc động']], w: 'Từ vựng miêu tả con người.' },

    { c: 2, id: '2a', k: 'bo', q: 'Điền tout, toute, tous, toutes hoặc chaque.', d: [['___ mes amis me soutiennent.', 'Tous'], ['___ personne a ses propres émotions.', 'Chaque'], ['___ la famille est fière de toi.', 'Toute']], w: 'Mes amis (m.p) → Tous; số ít không mạo từ → Chaque; la famille (f.s) → Toute.' },
    { c: 2, id: '2b', k: 'chon', q: 'Câu nào ĐÚNG ngữ pháp với « chaque »?', o: ['Chaque jours, je lui écris.', 'Chaque jour, je lui écris.', 'Chaque le jour, je lui écris.'], a: 1, w: 'Chaque + danh từ số ít không mạo từ.' },
    { c: 2, id: '2c', k: 'xep', q: 'Niềm tin là nền tảng của tình bạn.', o: ['la base', 'La confiance', 'de l’amitié.', 'est'], s: 'La confiance est la base de l’amitié.', w: 'La confiance: niềm tin.' },
    { c: 2, id: '2d', k: 'loi', o: ['Il', 'a', 'quelques', 'des', 'défauts.'], a: 3, sua: 'Il a quelques défauts.', w: 'Sau quelques không dùng thêm des.' },
    { c: 2, id: '2e', k: 'noi', q: 'Hãy miêu tả người bạn thân nhất của bạn (ngoại hình, tính cách và lý do hai bạn hợp nhau).', mau: "Ma meilleure amie s'appelle Minh. Elle a une allure très naturelle et un sourire chaleureux. Elle est généreuse, compréhensive et toujours fidèle. Même si nous sommes parfois un peu têtues, nous nous soutenons dans tous nos projets.", vi: 'Bạn thân nhất của mình tên Minh. Cô ấy có phong thái tự nhiên và nụ cười ấm áp. Cô ấy hào phóng, biết cảm thông và luôn gắn bó. Dù đôi khi hai đứa hơi bướng, chúng mình luôn nâng đỡ nhau trong mọi dự định.' },

    { c: 3, id: '3a', k: 'bo', q: 'Điền từ thích hợp (rassurer, complicité, fier, défaut).', d: [['Ses parents sont très ___ de son diplôme.', 'fiers'], ['Il y a une belle ___ entre ces deux frères.', 'complicité'], ['Son sourire suffit à me ___.', 'rassurer']], w: 'Từ vựng cảm xúc & quan hệ.' },
    { c: 3, id: '3b', k: 'chon', q: 'Từ nào có « -ill- » KHÔNG đọc là [j] mà đọc là [il]?', o: ['famille', 'bienveillant', 'ville'], a: 2, w: 'Ville, mille, tranquille đọc là [il].' },
    { c: 3, id: '3c', k: 'xep', q: 'Mỗi người bạn đều mang lại cho tôi niềm vui.', o: ['m’apporte', 'Chaque ami', 'beaucoup de joie.'], s: 'Chaque ami m’apporte beaucoup de joie.', w: 'Chaque + danh từ số ít.' },
    { c: 3, id: '3d', k: 'loi', o: ['De', 'ces', 'deux', 'chansons,', 'lequel', 'préfères-tu ?'], a: 4, sua: 'De ces deux chansons, laquelle préfères-tu ?', w: 'Chanson là giống cái → laquelle.' },
    { c: 3, id: '3e', k: 'viet', q: 'Viết đoạn 50–60 từ tả một người thân mà bạn ngưỡng mộ.', mau: "J'admire beaucoup ma grand-mère. Elle a une personnalité chaleureuse et bienveillante. Toute la famille apprécie ses conseils parce qu'elle est très compréhensive et sait toujours nous rassurer. Chaque dimanche, nous partageons un repas et ce lien précieux me rend très fier.", vi: 'Mình rất ngưỡng mộ bà ngoại. Bà có tính cách ấm áp và nhân hậu. Cả nhà đều quý lời khuyên của bà vì bà rất cảm thông và luôn biết trấn an mọi người. Chủ nhật nào cả nhà cũng ăn cơm cùng nhau và sợi dây gắn kết quý giá ấy khiến mình rất tự hào.' },

    { c: 3, ktra: 1, id: 't1', k: 'bo', q: 'Kiểm tra A2-U7: hoàn thành các câu sau.', d: [['Voici deux robes. ___ choisis-tu ?', 'Laquelle'], ['___ mes proches sont venus à la fête.', 'Tous'], ['___ ami est précieux.', 'Chaque'], ['Je ___ beaucoup à mon grand-père.', 'ressemble'], ['Nous avons une grande ___.', 'complicité']], w: 'Tổng hợp ngữ pháp & từ vựng A2 Unité 7.', src: 'Kiểm tra tổng hợp A2 Unité 7' },
  ],
  ess: [
    'Lequel / laquelle / lesquels / lesquelles hợp giống số với danh từ thay thế',
    'Tout/toute/tous/toutes (+ mạo từ) · Chaque (+ số ít, không mạo từ) · Quelques/plusieurs (+ số nhiều)',
    'Miêu tả quan hệ: s’entendre bien, ressembler à, soutenir, la complicité, la confiance',
  ],
};

/* ==================== A2 UNITÉ 8 ==================== */
window.EDITO_BAI[28] = {
  ma: 'a2u8',
  mt: 'Mục tiêu A2-U8: đọc hiểu tin tức, tóm tắt bài báo, nêu nhận xét phê bình và dùng câu gián tiếp ở thì hiện tại cùng cấu trúc nhấn mạnh c’est… qui / c’est… que.',
  chang: [
    {
      t: 'Báo chí, tin tức & Truyền thông',
      noi: "Je m'informe chaque matin en écoutant la radio et en lisant les titres de la presse locale.",
      tu: ["l'actualité (f)", 'la une', 'le journaliste', 'le reportage', "s'informer", 'vérifier une source', 'fiable'],
      doc: ['A'],
      gram: [0],
      gt: 0,
    },
    {
      t: 'Tường thuật lời nói & Câu gián tiếp ở hiện tại',
      noi: "Le journaliste explique que l'exposition ouvre demain et il demande si le public viendra nombreux.",
      tu: ['annoncer', 'affirmer', 'expliquer', 'la rumeur', 'le fait divers', 'témoigner', 'diffuser'],
      doc: ['B'],
      gram: [1],
      gt: 1,
      phon: 0,
      vh: true,
    },
    {
      t: 'Nhấn mạnh ý kiến & Kiểm tra A2-U8',
      noi: "C'est cet article qui m'a le plus marqué, parce qu'il donne la parole aux habitants.",
      tu: ['la critique', 'le point de vue', 'captivant, captivante', 'objectif, objective', 'débattre', 'convaincre'],
      doc: ['C'],
      gram: [],
      ess: true,
    },
  ],
  gt: [
    {
      t: 'Tường thuật lại một thông tin vừa đọc/nghe',
      l: [
        ["D'après cet article, la mairie va créer trois nouvelles pistes cyclables.", 'Theo bài báo này, tòa thị chính sẽ mở thêm ba làn đường xe đạp mới.'],
        ['Le reporter affirme que le festival a battu un record de fréquentation.', 'Phóng viên khẳng định lễ hội đã phá kỷ lục lượng khách tham dự.'],
      ],
    },
    {
      t: 'Nêu nhận xét, phê bình có sắc thái',
      l: [
        ["Ce qui m'a plu dans ce documentaire, c'est la qualité des témoignages.", 'Điều khiến mình thích ở phim tài liệu này là chất lượng các lời kể nhân chứng.'],
        ["C'est un reportage captivant et très objectif.", 'Đó là một phóng sự cuốn hút và rất khách quan.'],
      ],
    },
  ],
  vh: {
    t: 'Văn hóa: Báo chí & Đài phát thanh tại Pháp',
    l: [
      ['La presse francophone', 'Pháp có truyền thống báo chí đa dạng: các nhật báo lớn như Le Monde, Le Figaro, Libération, tuần báo Courrier international (dịch báo thế giới sang tiếng Pháp) và kênh phát thanh công cộng France Inter, RFI (rất tốt cho người học tiếng Pháp với bản tin « Journal en français facile »).', 'Mẹo học A2: nghe 10 phút RFI mỗi ngày giúp tăng tốc kỹ năng nghe tin tức rõ rệt!'],
    ],
  },
  vocab: [
    {
      g: 'Truyền thông & Tin tức',
      l: [
        ["l'actualité (f)", 'laktɥalite', 'thời sự, tin tức hiện tại', 'Il suit l’actualité internationale chaque soir.', 'Anh ấy theo dõi thời sự quốc tế mỗi tối.'],
        ['la une', 'la yn', 'trang nhất', 'Cette découverte fait la une des journaux.', 'Phát hiện này lên trang nhất các tờ báo.'],
        ['le journaliste', 'lə ʒuʁnalist', 'nhà báo', 'La journaliste prépare une interview en direct.', 'Nữ nhà báo chuẩn bị buổi phỏng vấn trực tiếp.'],
        ['le reportage', 'lə ʁəpɔʁtaʒ', 'bài phóng sự', 'J’ai regardé un reportage sur les océans.', 'Mình vừa xem một phóng sự về đại dương.'],
        ["s'informer", 'sɛ̃fɔʁme', 'cập nhật thông tin', 'Comment vous informez-vous au quotidien ?', 'Bạn cập nhật tin tức hằng ngày bằng cách nào?'],
        ['vérifier une source', 'veʁifje yn suʁs', 'kiểm chứng nguồn tin', 'Il faut toujours vérifier une source avant de partager.', 'Luôn phải kiểm chứng nguồn tin trước khi chia sẻ.'],
        ['fiable', 'fjabl', 'đáng tin cậy', 'Ce média est reconnu comme très fiable.', 'Cơ quan báo chí này được công nhận rất đáng tin cậy.'],
      ],
    },
    {
      g: 'Tường thuật & Phê bình',
      l: [
        ['annoncer', 'anɔ̃se', 'thông báo, loan tin', 'La radio annonce du soleil pour tout le week-end.', 'Đài phát thanh báo trời nắng suốt cuối tuần.'],
        ['affirmer', 'afiʁme', 'khẳng định', 'L’expert affirme que les chiffres sont exacts.', 'Chuyên gia khẳng định các số liệu đều chính xác.'],
        ['expliquer', 'ɛksplike', 'giải thích', 'L’article explique les causes de ce phénomène.', 'Bài báo giải thích nguyên nhân hiện tượng này.'],
        ['la rumeur', 'la ʁymœʁ', 'tin đồn', 'Ne crois pas à cette rumeur sans preuve.', 'Đừng tin vào tin đồn vô căn cứ đó.'],
        ['le fait divers', 'lə fɛ divɛʁ', 'tin vặt đời sống (mục xã hội)', 'Ce fait divers insolite a fait sourire les lecteurs.', 'Mẩu tin đời sống kỳ lạ này khiến độc giả bật cười.'],
        ['témoigner', 'temwaɲe', 'làm chứng, kể lại trải nghiệm', 'Trois habitants témoignent devant la caméra.', 'Ba người dân chia sẻ trước ống kính.'],
        ['diffuser', 'difyze', 'phát sóng, lan truyền', 'La chaîne diffuse l’émission à 20 h.', 'Kênh truyền hình phát sóng chương trình lúc 20 giờ.'],
        ['la critique', 'la kʁitik', 'bài phê bình, đánh giá', 'Ce film a reçu d’excellentes critiques.', 'Bộ phim này nhận được nhiều đánh giá xuất sắc.'],
        ['le point de vue', 'lə pwɛ̃ də vy', 'quan điểm, góc nhìn', 'Il est intéressant de comparer plusieurs points de vue.', 'So sánh nhiều góc nhìn rất thú vị.'],
        ['captivant, captivante', 'kaptivɑ̃', 'lôi cuốn, hấp dẫn', 'Ce podcast historique est vraiment captivant.', 'Podcast lịch sử này thật sự rất lôi cuốn.'],
        ['objectif, objective', 'ɔbʒɛktif', 'khách quan', 'Un bon journaliste essaie de rester objectif.', 'Một nhà báo giỏi luôn cố gắng giữ sự khách quan.'],
        ['débattre', 'debatʁ', 'tranh luận', 'Les invités débattent d’un sujet d’actualité.', 'Các khách mời tranh luận về một chủ đề thời sự.'],
        ['convaincre', 'kɔ̃vɛ̃kʁ', 'thuyết phục', 'Ses arguments ont réussi à me convaincre.', 'Lập luận của cô ấy đã thuyết phục được mình.'],
      ],
    },
  ],
  docs: [
    {
      id: 'A',
      t: 'Comment les jeunes s’informent-ils ?',
      vi: 'Thói quen đọc tin tức thời đại số',
      p: 116,
      l: [
        ['Article', "Aujourd'hui, beaucoup de jeunes s'informent sur leur téléphone grâce aux podcasts et aux journaux en ligne. Pour éviter les fausses rumeurs, les professeurs rappellent qu'il est indispensable de vérifier une source fiable.", 'Ngày nay, nhiều bạn trẻ cập nhật tin tức trên điện thoại qua podcast và báo điện tử. Để tránh tin đồn thất thiệt, thầy cô nhắc nhở việc kiểm chứng nguồn tin đáng tin cậy là không thể thiếu.'],
      ],
      q: [
        { q: 'Que conseillent les professeurs pour éviter les rumeurs ?', o: ['vérifier une source fiable', 'ne plus lire aucun journal', 'partager vite sans lire'], a: 0, w: 'Il est indispensable de vérifier une source fiable.' },
      ],
    },
    {
      id: 'B',
      t: 'Flash info du matin',
      vi: 'Bản tin nhanh buổi sáng trên đài phát thanh',
      p: 120,
      l: [
        ['Présentatrice', "Bonjour à tous ! À la une aujourd'hui : la mairie annonce l'ouverture d'une grande médiathèque gratuite au centre-ville. Le directeur explique que l'espace proposera aussi des ateliers de cinéma.", 'Chào mọi người! Tin trang nhất hôm nay: tòa thị chính thông báo khai trương thư viện đa phương tiện miễn phí lớn ở trung tâm. Giám đốc giải thích không gian này còn có các xưởng điện ảnh.'],
      ],
      q: [
        { q: 'Qu’annonce la mairie aujourd’hui ?', o: ['l’ouverture d’une médiathèque gratuite', 'la fermeture du cinéma', 'un concert de jazz'], a: 0, w: "La mairie annonce l'ouverture d'une grande médiathèque gratuite." },
      ],
    },
    {
      id: 'C',
      t: 'Critique de la semaine',
      vi: 'Góc phê bình phim tài liệu trên tạp chí văn hóa',
      p: 124,
      l: [
        ['Chroniqueur', "C'est un documentaire captivant qui donne la parole aux artisans locaux. Ce que j'ai particulièrement aimé, c'est le ton objectif du réalisateur : il présente chaque point de vue avec respect.", 'Đây là bộ phim tài liệu cuốn hút trao tiếng nói cho nghệ nhân địa phương. Điều tôi đặc biệt thích là giọng điệu khách quan của đạo diễn: ông trình bày mọi góc nhìn đầy tôn trọng.'],
      ],
      q: [
        { q: 'Qu’a particulièrement aimé le chroniqueur ?', o: ['le ton objectif du réalisateur', 'la longueur du générique', 'les effets spéciaux'], a: 0, w: "Ce que j'ai particulièrement aimé, c'est le ton objectif du réalisateur." },
      ],
    },
  ],
  gram: [
    {
      n: 'Le discours rapporté au présent (Câu gián tiếp ở hiện tại)',
      vi: 'Tường thuật lại câu kể, câu hỏi và mệnh lệnh',
      tb: [
        ['Loại câu gốc', 'Từ nối gián tiếp', 'Ví dụ'],
        ['Câu khẳng định / phủ định', 'que / qu’', 'Il dit : « Je viens. » → Il dit qu’il vient.'],
        ['Câu hỏi Có/Không (Est-ce que)', 'si (không rút gọn thành s’ trừ trước il/ils)', 'Elle demande : « Tu es prêt ? » → Elle demande si je suis prêt.'],
        ['Câu hỏi Qu’est-ce que', 'ce que', 'Il demande : « Qu’est-ce que tu lis ? » → Il demande ce que je lis.'],
        ['Câu mệnh lệnh', 'de + V nguyên mẫu', 'Elle dit : « Vérifiez ! » → Elle dit de vérifier.'],
      ],
      p: ['Nhớ đổi ngôi đại từ nhân xưng và tính từ sở hữu theo người nói (je → il/elle, mon → son…).'],
      ex: [['Le journal annonce que le festival commence samedi.', 'Tờ báo thông báo lễ hội bắt đầu vào thứ Bảy.'], ['Il me demande si cette source est fiable.', 'Anh ấy hỏi tôi nguồn tin này có đáng tin không.']],
      loi: ['Elle demande que tu viens demain.', 'Elle demande si tu viens demain.', 'Tường thuật câu hỏi Có/Không luôn dùng si, không dùng que.'],
    },
    {
      n: "La mise en relief : c'est… qui / c'est… que / ce qui… c'est",
      vi: 'Nhấn mạnh chủ ngữ, tân ngữ hoặc ý chính khi nhận xét',
      tb: [
        ['Cấu trúc', 'Nhấn mạnh', 'Ví dụ'],
        ["C'est … qui", 'Chủ ngữ (ai / cái gì làm)', "C'est cette journaliste qui a réalisé le reportage."],
        ["C'est … que", 'Tân ngữ / Trạng ngữ', "C'est cet article que je te recommande."],
        ["Ce qui … c'est / Ce que … c'est", 'Ý kiến tổng quát', "Ce qui me plaît, c'est son objectivité."],
      ],
      p: ['Với số nhiều người/vật ở văn viết trang trọng dùng « Ce sont… qui/que » (Ce sont ces arguments qui m’ont convaincu).'],
      ex: [['Ce que j’aime, c’est débattre calmement.', 'Điều mình thích là tranh luận ôn hòa.'], ['C’est à la radio que j’ai entendu cette nouvelle.', 'Chính trên đài phát thanh mình đã nghe tin này.']],
      loi: ["C'est ce reportage qui j'ai regardé hier.", "C'est ce reportage que j'ai regardé hier.", 'Có chủ ngữ riêng « je » phía sau → dùng que (tân ngữ), không dùng qui.'],
    },
  ],
  phon: [
    {
      t: 'Ngữ điệu câu tường thuật vs câu hỏi trực tiếp',
      p: 'Trong câu hỏi trực tiếp (Tu écoutes la radio ?), giọng lên cao ở cuối câu. Khi chuyển sang câu gián tiếp (Il demande si tu écoutes la radio.), ngữ điệu đi xuống như câu trần thuật.',
      l: [['Tu suis l’actualité ? (↗) / Il demande si tu suis l’actualité. (↘)', 'Hạ giọng tự nhiên ở cuối câu gián tiếp']],
    },
  ],
  tro: {
    do: {
      l: [
        ['La première page d’un journal où figurent les grands titres.', 'Trang nhất tờ báo.', 'une'],
        ['Information qui circule sans preuve vérifiée.', 'Tin đồn chưa được kiểm chứng.', 'rumeur'],
        ['Qualifie une source d’information à laquelle on peut faire confiance.', 'Tính từ chỉ nguồn tin đáng tin cậy.', 'fiable'],
      ],
    },
  },
  qz: [
    { c: 1, id: '1a', k: 'bo', q: 'Điền từ nối câu gián tiếp (que, si, ce que, de).', d: [['Le reporter affirme ___ la nouvelle est vraie.', 'que'], ['Elle demande ___ le reportage est diffusé ce soir.', 'si'], ['Le professeur conseille ___ vérifier les sources.', 'de']], w: 'Khẳng định → que; câu hỏi Có/Không → si; mệnh lệnh → de + V.' },
    { c: 1, id: '1b', k: 'chon', q: 'Chuyển sang gián tiếp: Paul demande : « Qu’est-ce que tu regardes ? »', o: ['Paul demande que je regarde.', 'Paul demande ce que je regarde.', 'Paul demande si je regarde.'], a: 1, w: 'Qu’est-ce que → ce que.' },
    { c: 1, id: '1c', k: 'xep', q: 'Nhà báo giải thích rằng nguồn tin đáng tin cậy.', o: ['explique', 'La journaliste', 'que la source', 'est fiable.'], s: 'La journaliste explique que la source est fiable.', w: 'Expliquer que + mệnh đề.' },
    { c: 1, id: '1d', k: 'loi', o: ['Il', 'me', 'demande', 'que', 'je', 'suis', 'prêt.'], a: 3, sua: 'Il me demande si je suis prêt.', w: 'Câu hỏi Có/Không dùng si.' },
    { c: 1, id: '1e', k: 'ghep', q: 'Nối từ vựng báo chí với nghĩa.', cap: [['la une', 'trang nhất'], ['le reportage', 'phóng sự'], ['la rumeur', 'tin đồn'], ['fiable', 'đáng tin cậy']], w: 'Từ vựng báo chí & truyền thông.' },

    { c: 2, id: '2a', k: 'bo', q: 'Hoàn thành cấu trúc nhấn mạnh (qui / que).', d: [["C'est ce journaliste ___ a écrit l'article.", 'qui'], ["C'est ce podcast ___ j'écoute chaque matin.", 'que'], ["Ce ___ me plaît, c'est la clarté du débat.", 'qui']], w: 'Trước động từ dùng qui; trước chủ ngữ + động từ dùng que.' },
    { c: 2, id: '2b', k: 'chon', q: 'Câu nhấn mạnh nào ĐÚNG?', o: ["Ce que j'aime, c'est son point de vue objectif.", "Ce qui j'aime, c'est son point de vue objectif.", "C'est son point de vue qui j'aime."], a: 0, w: 'J’aime + tân ngữ → dùng Ce que.' },
    { c: 2, id: '2c', k: 'xep', q: 'Chính bài phóng sự này đã thuyết phục tôi.', o: ["qui m'a", "C'est", 'convaincu.', 'ce reportage'], s: "C'est ce reportage qui m'a convaincu.", w: 'C’est… qui nhấn mạnh chủ ngữ.' },
    { c: 2, id: '2d', k: 'loi', o: ["C'est", 'ce', 'film', 'qui', 'nous', 'avons', 'vu', 'hier.'], a: 3, sua: "C'est ce film que nous avons vu hier.", w: 'Nhấn mạnh tân ngữ trực tiếp → que.' },
    { c: 2, id: '2e', k: 'noi', q: 'Hãy kể lại ngắn gọn một tin tức thú vị bạn vừa đọc và nêu cảm nhận của bạn.', mau: "Ce matin, j'ai lu un article sur un nouveau parc écologique en ville. Le journaliste explique que les habitants ont participé au projet. Ce qui m'a plu, c'est que tout le monde peut donner son point de vue.", vi: 'Sáng nay mình đọc một bài báo về công viên sinh thái mới trong thành phố. Nhà báo giải thích rằng cư dân đã cùng tham gia dự án. Điều khiến mình thích là ai cũng có thể đóng góp ý kiến.' },

    { c: 3, id: '3a', k: 'bo', q: 'Điền từ thích hợp (diffuser, témoigner, captivant, objectif).', d: [['Ce documentaire est vraiment ___.', 'captivant'], ['Un média sérieux essaie de rester ___.', 'objectif'], ['Deux témoins acceptent de ___ à la radio.', 'témoigner']], w: 'Từ vựng truyền thông & phê bình.' },
    { c: 3, id: '3b', k: 'chon', q: 'Ngữ điệu cuối câu gián tiếp « Il demande si tu viens. » đi theo hướng:', o: ['đi xuống như câu kể', 'lên thật cao như câu hỏi', 'ngắt quãng giữa chừng'], a: 0, w: 'Câu gián tiếp luôn có ngữ điệu trần thuật đi xuống.' },
    { c: 3, id: '3c', k: 'xep', q: 'Điều tôi thích là tranh luận một cách khách quan.', o: ['de manière objective.', "Ce que j'aime,", "c'est", 'débattre'], s: "Ce que j'aime, c'est débattre de manière objective.", w: 'Ce que… c’est + V.' },
    { c: 3, id: '3d', k: 'loi', o: ['Le', 'journaliste', 'demande', 'qu’est-ce', 'que', 'nous', 'pensons.'], a: 3, sua: 'Le journaliste demande ce que nous pensons.', w: 'Trong câu gián tiếp bỏ qu’est-ce, chỉ dùng ce que.' },
    { c: 3, id: '3e', k: 'viet', q: 'Viết bài phê bình ngắn 55–65 từ về một bộ phim, cuốn sách hoặc podcast bạn thích.', mau: "Je vous recommande le podcast « Voix du monde », diffusé chaque semaine. Le présentateur explique l'actualité culturelle de façon claire et objective. Ce qui rend l'émission captivante, ce sont les invités qui témoignent de leur expérience. C'est un média fiable qui donne envie de débattre !", vi: 'Mình giới thiệu podcast « Voix du monde » phát sóng hằng tuần. Người dẫn giải thích thời sự văn hóa rõ ràng và khách quan. Điều khiến chương trình lôi cuốn là các khách mời chia sẻ trải nghiệm thực tế. Đó là kênh đáng tin cậy khơi gợi nhiều cuộc tranh luận!' },

    { c: 3, ktra: 1, id: 't1', k: 'bo', q: 'Kiểm tra A2-U8: hoàn thành các câu sau.', d: [['Il affirme ___ cette information est exacte.', 'que'], ['Elle me demande ___ je lis la presse.', 'si'], ["C'est cet article ___ fait la une.", 'qui'], ["Ce ___ j'apprécie, c'est son honnêteté.", 'que'], ['Avant de partager, il faut ___ la source.', 'vérifier']], w: 'Tổng hợp ngữ pháp & từ vựng A2 Unité 8.', src: 'Kiểm tra tổng hợp A2 Unité 8' },
  ],
  ess: [
    'Gián tiếp ở hiện tại: khẳng định → que · Có/Không → si · Qu’est-ce que → ce que · mệnh lệnh → de + V',
    'Nhấn mạnh: C’est… qui (chủ ngữ) · C’est… que (tân ngữ) · Ce qui / Ce que…, c’est…',
    'Báo chí: la une, vérifier une source fiable, un point de vue objectif',
  ],
};
