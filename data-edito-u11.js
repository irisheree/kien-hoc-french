/* ÉDITO A1 · Unité 11 « Au grand air » (sách trang 159–172, sách bài tập trang 103–112), học theo chặng.
   Khoá của EDITO_BAI là số tuần (n) trong EDITO_UNITS: Unité 11 = tuần 12.
   Định dạng: xem đầu file data-edito-u1.js. */
window.EDITO_BAI = window.EDITO_BAI || {};
window.EDITO_BAI[12] = {
  ma: 'u11',
  mt: 'Mục tiêu: so sánh thành phố – nông thôn, bày tỏ sự chán nản (j’en ai marre), nói về thiên nhiên & thay đổi lối sống; dùng so sánh với danh từ (plus de / moins de), đại từ y (COI), mạo từ rút gọn và cấu trúc tương đương (le même / aussi).',
  bia: ['bia', "J'en ai marre de la pollution !"],
  chang: [
    {
      t: 'Thành phố vs Nông thôn & So sánh với danh từ',
      noi: "À la campagne, il y a moins de pollution et plus d'espace qu'en ville !",
      tu: [
        'la ville', 'la campagne', 'le village', 'le citadin, la citadine', 'la pollution', 'la grisaille',
        'le stress', 'stressant, stressante', 'déprimant, déprimante', 'reposant, reposante',
        "l'espace (m)", "l'air pur (m)", 'quitter', "s'installer", "s'adapter", 'le changement de vie', 'en avoir marre',
      ],
      doc: ['A'],
      gram: [0],
      gt: 0,
    },
    {
      t: 'Sống xanh, Vườn cộng đồng & Đại từ y (COI)',
      noi: "Je m'intéresse aux jardins partagés : j'y participe tous les dimanches !",
      tu: [
        'le jardin', 'le jardin potager', 'cultiver', 'planter', 'arroser', 'cueillir', 'récolter',
        'la graine', 'la terre', 'le légume bio', 'participer à', "s'intéresser à", 'penser à', 'faire attention à', 'réfléchir à',
      ],
      doc: ['B'],
      gram: [1],
      gt: 1,
    },
    {
      t: 'Sống và làm việc giữa thiên nhiên & Phụ âm [p] / [b]',
      noi: 'De plus en plus de jeunes quittent les grandes villes pour travailler au vert.',
      tu: [
        'au vert', 'au grand air', 'la nature', "l'environnement (m)", 'la qualité de vie',
        'le potager', 'local, locale', 'écologie (f)', 'le producteur', 'le voisinage',
      ],
      doc: ['C', 'D'],
      gram: [],
      phon: 0,
      vh: true,
    },
    {
      t: 'Cảnh quan, Nghề nông & Mạo từ rút gọn (au, aux, du, des)',
      noi: 'Le week-end, on va à la montagne pour faire du ski ou de la randonnée.',
      tu: [
        'la forêt', 'le champ', 'le chemin', 'la rivière', 'le ruisseau', 'le lac', 'le parc',
        "l'agriculteur, l'agricultrice", 'le maraîcher, la maraîchère', 'le berger, la bergère',
        "l'éleveur, l'éleveuse", 'faire de la randonnée', 'faire du ski', "faire de l'escalade", 'camper', 'pique-niquer', 'pêcher',
      ],
      doc: ['E'],
      gram: [2],
      gt: 2,
    },
    {
      t: 'Động thực vật & So sánh ngang bằng (aussi / le même)',
      noi: "L'eau du lac est aussi claire que l'eau du ruisseau et on voit les mêmes oiseaux.",
      tu: [
        "l'arbre (m)", 'la fleur', 'la marguerite', "l'herbe (f)", "l'oiseau (m)", 'la vache',
        'le mouton', 'la chèvre', 'la poule', 'le chien', 'le chat', 'la faune', 'la flore', 'sauvage', 'clair, claire', 'le même, la même',
      ],
      doc: ['F'],
      gram: [3],
      gt: 3,
    },
    {
      t: 'Ôn cả bài, Nối nguyên âm & Di sản thiên nhiên UNESCO',
      noi: 'Ma nouvelle vie au village est plus calme et plus reposante que ma vie avant !',
      doc: ['M'],
      phon: 1,
      ess: true,
    },
  ],

  gt: [
    {
      t: 'Bày tỏ sự chán nản, bức xúc (tr. 160–161)',
      l: [
        ["J'en ai marre des embouteillages et de la pollution !", 'Mình chán ngấy cảnh tắc đường và ô nhiễm rồi!'],
        ["J'en ai assez du bruit et du stress en ville !", 'Mình quá mệt mỏi với tiếng ồn và căng thẳng ở thành phố rồi!'],
        ["Je ne supporte plus la grisaille, j'ai besoin d'air pur !", 'Mình không chịu nổi bầu trời u ám nữa, mình cần không khí trong lành!'],
      ],
    },
    {
      t: 'Nói về lựa chọn & Thay đổi lối sống (tr. 162–164)',
      l: [
        ["Nous avons décidé de quitter Paris pour nous installer à la campagne.", 'Chúng mình đã quyết định rời Paris để về nông thôn sống.'],
        ['Ma nouvelle vie est plus calme et plus reposante.', 'Cuộc sống mới của mình yên bình và thư thái hơn.'],
        ['Peu à peu, toute la famille s’adapte au village.', 'Dần dần cả gia đình đã thích nghi với cuộc sống ở làng.'],
      ],
    },
    {
      t: 'Nói về hoạt động ngoài trời & Sở thích thiên nhiên (tr. 166–167)',
      l: [
        ['Le dimanche, on pique-nique au bord de la rivière.', 'Chủ nhật bọn mình đi dã ngoại bên bờ sông.'],
        ["En hiver, il fait du ski à la montagne ; en été, il fait de l'escalade.", 'Mùa đông anh ấy trượt tuyết trên núi; mùa hè thì leo núi đá.'],
        ['Je cultive des légumes bio dans mon jardin potager.', 'Mình trồng rau hữu cơ trong vườn nhà.'],
      ],
    },
    {
      t: 'So sánh sự tương đồng (tr. 168)',
      l: [
        ['Il habite dans la même maison que son frère.', 'Anh ấy sống trong cùng ngôi nhà với anh trai.'],
        ['Ce jardin a les mêmes fleurs que le parc.', 'Khu vườn này có những loài hoa giống hệt công viên.'],
        ['La vie ici est aussi agréable que là-bas.', 'Cuộc sống ở đây dễ chịu không kém ở kia.'],
      ],
    },
  ],

  vh: {
    t: 'Văn hóa: Vườn cộng đồng & Đời sống nông thôn Pháp (tr. 165)',
    l: [
      ['Vườn cộng đồng (Jardins partagés / communautaires)', 'Tại Pháp, Montréal (Québec) và Thụy Sĩ, cư dân thành phố có thể cùng nhau trồng rau, hoa và thảo mộc trên những mảnh đất chung giữa lòng đô thị để gắn kết hàng xóm và sống xanh.', 'Người Pháp gọi việc làm vườn là le jardinage — một trong những thú vui được yêu thích nhất.'],
      ['Di sản thiên nhiên UNESCO trong thế giới Pháp ngữ', 'Từ vịnh đá đỏ Calanques, núi lửa Chaîne des Puys (Pháp) đến các công viên quốc gia ở Québec hay hồ băng Thụy Sĩ, bảo vệ đa dạng sinh học (faune et flore) được đặt lên hàng đầu.', 'Au grand air nghĩa là “ngoài trời thoáng đãng, hít thở khí trời”.'],
      ['Oh, le cliché ! « Người Pháp đa số sống ở làng quê nhỏ ? »', 'Thực tế khoảng 80 % dân số Pháp sống ở khu vực đô thị (en ville), dù rất nhiều người mơ ước một ngày về sống gần thiên nhiên hoặc có nhà nghỉ cuối tuần ở quê (maison de campagne).', 'Cư dân thành phố gọi là les citadins.'],
    ],
  },

  vocab: [
    {
      g: 'Thành phố, Nông thôn & Thay đổi lối sống',
      l: [
        ['la ville', 'la vil', 'thành phố', 'En ville, il y a plus de bruit.', 'Ở thành phố ồn ào hơn.'],
        ['la campagne', 'la kɑ̃paɲ', 'nông thôn, vùng quê', 'Ils se sont installés à la campagne.', 'Họ đã chuyển về nông thôn sống.'],
        ['le village', 'lə vilaʒ', 'ngôi làng', 'C’est un petit village très calme.', 'Đó là một ngôi làng nhỏ rất yên tĩnh.'],
        ['le citadin, la citadine', 'lə sitadɛ̃, la sitadin', 'người thành thị', 'Je suis une vraie citadine, j’adore la ville !', 'Mình là dân thành thị chính hiệu, mình mê phố xá!'],
        ['la pollution', 'la pɔlysjɔ̃', 'sự ô nhiễm', 'Il y a moins de pollution au village.', 'Ở làng ít ô nhiễm hơn.'],
        ['la grisaille', 'la ɡʁizaj', 'bầu trời xám xịt, u ám', 'J’en ai marre de la grisaille en hiver.', 'Mình chán ngấy trời xám xịt mùa đông.'],
        ['le stress', 'lə stʁɛs', 'căng thẳng, áp lực', 'La vie en ville apporte beaucoup de stress.', 'Sống ở thành phố mang lại nhiều căng thẳng.'],
        ['stressant, stressante', 'stʁesɑ̃, stʁesɑ̃t', 'gây căng thẳng', 'Les embouteillages sont très stressants.', 'Tắc đường rất gây căng thẳng.'],
        ['déprimant, déprimante', 'depʁimɑ̃, depʁimɑ̃t', 'gây chán nản, ủ rũ', 'Ce temps gris est déprimant.', 'Thời tiết âm u này thật chán nản.'],
        ['reposant, reposante', 'ʁəpozɑ̃, ʁəpozɑ̃t', 'mang lại cảm giác thư thái, dễ chịu', 'Un week-end à la campagne est très reposant.', 'Cuối tuần ở quê thật thư thái.'],
        ["l'espace (m)", 'lɛspas', 'không gian rộng rãi', 'Nos enfants ont plus d’espace pour jouer.', 'Các con mình có nhiều không gian chơi hơn.'],
        ["l'air pur (m)", 'lɛʁ pyʁ', 'không khí trong lành', 'On respire l’air pur à la montagne.', 'Mình hít thở không khí trong lành trên núi.'],
        ['quitter', 'kite', 'rời bỏ, rời đi', 'Ils ont quitté Paris en 2024.', 'Họ đã rời Paris năm 2024.'],
        ["s'installer", 'sɛ̃stale', 'đến định cư, ổn định chỗ ở', 'René s’est installé dans un petit village.', 'René đã về định cư ở một ngôi làng nhỏ.'],
        ["s'adapter", 'sadapte', 'thích nghi', 'Les enfants s’adaptent vite à leur nouvelle école.', 'Bọn trẻ thích nghi nhanh với trường mới.'],
        ['le changement de vie', 'lə ʃɑ̃ʒmɑ̃ də vi', 'sự thay đổi cuộc sống', 'Tu réfléchis à un changement de vie ?', 'Bạn đang cân nhắc thay đổi lối sống à?'],
        ['en avoir marre', 'ɑ̃n‿avwaʁ maʁ', 'chán ngấy (thân mật)', 'J’en ai marre du bruit !', 'Mình chán ngấy tiếng ồn rồi!', 'Trang trọng hơn: en avoir assez de.'],
      ],
    },
    {
      g: 'Làm vườn & Động từ đi với à (COI y)',
      l: [
        ['le jardin', 'lə ʒaʁdɛ̃', 'khu vườn', 'Il y a dix fleurs dans mon jardin.', 'Có mười bông hoa trong vườn nhà mình.'],
        ['le jardin potager', 'lə ʒaʁdɛ̃ pɔtaʒe', 'vườn trồng rau', 'Nous cultivons des tomates dans le jardin potager.', 'Chúng mình trồng cà chua trong vườn rau.'],
        ['cultiver', 'kyltive', 'trồng trọt, canh tác', 'Le maraîcher cultive des légumes bio.', 'Người trồng rau canh tác rau hữu cơ.'],
        ['planter', 'plɑ̃te', 'gieo trồng, trồng cây', 'Au printemps, on plante des fleurs.', 'Mùa xuân người ta trồng hoa.'],
        ['arroser', 'aʁoze', 'tưới nước', 'N’oublie pas d’arroser les plantes le soir.', 'Đừng quên tưới cây buổi tối nhé.'],
        ['cueillir', 'kœjiʁ', 'hái (hoa, quả)', 'Les enfants cueillent des fraises.', 'Bọn trẻ hái dâu tây.'],
        ['récolter', 'ʁekɔlte', 'thu hoạch', 'En été, on récolte beaucoup de légumes.', 'Mùa hè thu hoạch được rất nhiều rau.'],
        ['la graine', 'la ɡʁɛn', 'hạt giống', 'Je sème des graines de basilic.', 'Mình gieo hạt húng quế.'],
        ['la terre', 'la tɛʁ', 'đất trồng, trái đất', 'Il faut protéger la terre.', 'Phải bảo vệ trái đất.'],
        ['le légume bio', 'lə leɡym bjo', 'rau hữu cơ', 'J’achète des légumes bio au marché.', 'Mình mua rau hữu cơ ở chợ.'],
        ['participer à', 'paʁtisipe a', 'tham gia vào (+ sự vật → y)', 'Nous participons au jardin partagé → Nous y participons.', 'Chúng mình tham gia vườn chung → Chúng mình tham gia vào đó.'],
        ["s'intéresser à", 'sɛ̃teʁese a', 'quan tâm tới (+ sự vật → y)', 'Ils s’intéressent à l’écologie → Ils s’y intéressent.', 'Họ quan tâm sinh thái → Họ quan tâm đến nó.'],
        ['penser à', 'pɑ̃se a', 'nghĩ tới (+ sự vật → y)', 'Tu penses à ton projet ? – Oui, j’y pense.', 'Cậu có nghĩ đến dự án không? – Có, mình có nghĩ.'],
        ['faire attention à', 'fɛʁ atɑ̃sjɔ̃ a', 'chú ý tới (+ sự vật → y)', 'Je fais attention aux prix → J’y fais attention.', 'Mình chú ý giá cả → Mình chú ý đến điều đó.'],
        ['réfléchir à', 'ʁefleʃiʁ a', 'suy nghĩ cân nhắc về (+ sự vật → y)', 'Elle réfléchit à ce changement → Elle y réfléchit.', 'Cô ấy cân nhắc thay đổi này → Cô ấy đang cân nhắc.'],
      ],
    },
    {
      g: 'Sống xanh & Môi trường',
      l: [
        ['au vert', 'o vɛʁ', 'ở nơi xanh mát, về với thiên nhiên', 'Passer un week-end au vert fait du bien.', 'Đi nghỉ cuối tuần nơi xanh mát thật dễ chịu.'],
        ['au grand air', 'o ɡʁɑ̃t‿ɛʁ', 'ngoài trời thoáng đãng', 'Les enfants jouent au grand air.', 'Bọn trẻ chơi ngoài trời thoáng đãng.'],
        ['la nature', 'la natyʁ', 'thiên nhiên', 'J’adore marcher dans la nature.', 'Mình rất thích đi bộ giữa thiên nhiên.'],
        ["l'environnement (m)", 'lɑ̃viʁɔnmɑ̃', 'môi trường', 'Nous devons respecter l’environnement.', 'Chúng ta phải tôn trọng môi trường.'],
        ['la qualité de vie', 'la kalite də vi', 'chất lượng cuộc sống', 'La qualité de vie est meilleure ici.', 'Chất lượng cuộc sống ở đây tốt hơn.'],
        ['le potager', 'lə pɔtaʒe', 'vườn rau', 'Elle passe ses dimanches dans son potager.', 'Cô ấy dành ngày Chủ nhật trong vườn rau.'],
        ['local, locale', 'lɔkal', 'địa phương', 'On consomme des produits locaux.', 'Mình dùng nông sản địa phương.'],
        ['écologie (f)', 'ekɔlɔʒi', 'sinh thái học, lối sống xanh', 'L’écologie est un sujet important.', 'Sinh thái là chủ đề quan trọng.'],
        ['le producteur', 'lə pʁɔdyktœʁ', 'nhà sản xuất, nông dân bán trực tiếp', 'J’achète du fromage chez le producteur.', 'Mình mua phô mai trực tiếp từ người làm.'],
        ['le voisinage', 'lə vwazinaʒ', 'khu láng giềng, hàng xóm', 'Dans un village, le voisinage est solidaire.', 'Ở làng, hàng xóm rất gắn bó giúp đỡ nhau.'],
      ],
    },
    {
      g: 'Cảnh quan, Nghề nông & Hoạt động ngoài trời',
      l: [
        ['la forêt', 'la fɔʁɛ', 'khu rừng', 'On se promène souvent dans la forêt.', 'Mình hay đi dạo trong rừng.'],
        ['le champ', 'lə ʃɑ̃', 'cánh đồng', 'L’agriculteur travaille dans son champ.', 'Người nông dân làm việc trên cánh đồng.'],
        ['le chemin', 'lə ʃəmɛ̃', 'con đường nhỏ, lối mòn', 'Suivez ce petit chemin jusqu’au lac.', 'Đi theo lối mòn nhỏ này tới hồ.'],
        ['la rivière', 'la ʁivjɛʁ', 'con sông', 'La rivière traverse le village.', 'Con sông chảy qua ngôi làng.'],
        ['le ruisseau', 'lə ʁɥiso', 'con suối nhỏ', 'L’eau du ruisseau est très claire.', 'Nước suối rất trong.'],
        ['le lac', 'lə lak', 'cái hồ', 'On se baigne dans le lac en été.', 'Mùa hè bọn mình bơi ở hồ.'],
        ['le parc', 'lə paʁk', 'công viên', 'Le parc est idéal pour courir.', 'Công viên rất lý tưởng để chạy bộ.'],
        ["l'agriculteur, l'agricultrice", 'laɡʁikyltœʁ', 'nông dân', 'L’agriculteur cultive du blé et du maïs.', 'Nông dân trồng lúa mì và ngô.'],
        ['le maraîcher, la maraîchère', 'lə maʁɛʃe', 'người chuyên trồng rau quả', 'Le maraîcher vend ses légumes au marché.', 'Người trồng rau bán rau ngoài chợ.'],
        ['le berger, la bergère', 'lə bɛʁʒe', 'người chăn cừu', 'Le berger garde ses moutons à la montagne.', 'Người chăn cừu trông đàn cừu trên núi.'],
        ["l'éleveur, l'éleveuse", 'lelvœʁ', 'người chăn nuôi gia súc', 'L’éleveuse s’occupe des vaches et des chèvres.', 'Chị chăn nuôi chăm sóc bò và dê.'],
        ['faire de la randonnée', 'fɛʁ də la ʁɑ̃dɔne', 'đi bộ đường dài / leo núi dã ngoại', 'Nous faisons de la randonnée tous les étés.', 'Mùa hè nào chúng mình cũng đi bộ leo núi.'],
        ['faire du ski', 'fɛʁ dy ski', 'trượt tuyết', 'En hiver, Jonas fait du ski.', 'Mùa đông Jonas đi trượt tuyết.'],
        ["faire de l'escalade", 'fɛʁ də lɛskalad', 'leo núi đá', 'Elle fait de l’escalade en club.', 'Cô ấy tập leo núi đá ở câu lạc bộ.'],
        ['camper', 'kɑ̃pe', 'cắm trại', 'On va camper près de la rivière.', 'Mình sẽ đi cắm trại gần bờ sông.'],
        ['pique-niquer', 'piknike', 'đi dã ngoại ăn ngoài trời', 'Dimanche, on pique-nique dans le parc.', 'Chủ nhật bọn mình đi picnic trong công viên.'],
        ['pêcher', 'peʃe', 'câu cá', 'Mon grand-père aime pêcher au bord du lac.', 'Ông mình thích câu cá bên bờ hồ.'],
      ],
    },
    {
      g: 'Động thực vật & So sánh ngang bằng',
      l: [
        ["l'arbre (m)", 'laʁbʁ', 'cái cây', 'Il y a de grands arbres dans la forêt.', 'Có nhiều cây lớn trong rừng.'],
        ['la fleur', 'la flœʁ', 'bông hoa', 'Ce jardin est plein de fleurs.', 'Khu vườn này đầy hoa.'],
        ['la marguerite', 'la maʁɡəʁit', 'hoa cúc trắng', 'Des marguerites poussent dans l’herbe.', 'Hoa cúc mọc trên bãi cỏ.'],
        ["l'herbe (f)", 'lɛʁb', 'cỏ', 'Les vaches mangent de l’herbe.', 'Đàn bò ăn cỏ.'],
        ["l'oiseau (m)", 'lwazo', 'con chim', 'Les oiseaux chantent le matin.', 'Chim hót vào buổi sáng.', 'Số nhiều: les oiseaux.'],
        ['la vache', 'la vaʃ', 'con bò cái', 'Les vaches donnent du lait.', 'Bò cho sữa.'],
        ['le mouton', 'lə mutɔ̃', 'con cừu', 'Les moutons vivent à la montagne.', 'Đàn cừu sống trên vùng núi.'],
        ['la chèvre', 'la ʃɛvʁ', 'con dê', 'On fait du fromage de chèvre.', 'Người ta làm phô mai dê.'],
        ['la poule', 'la pul', 'con gà mái', 'Nous avons trois poules dans le jardin.', 'Nhà mình có ba con gà mái trong vườn.'],
        ['le chien', 'lə ʃjɛ̃', 'con chó', 'Le chien est le meilleur ami de l’homme.', 'Chó là người bạn thân nhất của con người.'],
        ['le chat', 'lə ʃa', 'con mèo', 'Mon chat dort sous l’arbre.', 'Con mèo mình ngủ dưới gốc cây.'],
        ['la faune', 'la fon', 'hệ động vật', 'On observe la faune sauvage du parc.', 'Chúng ta quan sát động vật hoang dã trong công viên.'],
        ['la flore', 'la flɔʁ', 'hệ thực vật', 'La flore de cette région est très riche.', 'Hệ thực vật vùng này rất phong phú.'],
        ['sauvage', 'sovaʒ', 'hoang dã', 'Ne nourrissez pas les animaux sauvages.', 'Đừng cho động vật hoang dã ăn.'],
        ['clair, claire', 'klɛʁ', 'trong vắt, sáng sủa', 'L’eau du lac est très claire.', 'Nước hồ rất trong.'],
        ['le même, la même', 'lə mɛm, la mɛm', 'giống nhau, cùng một', 'Ils ont les mêmes loisirs.', 'Họ có cùng sở thích.', 'Số nhiều: les mêmes.'],
      ],
    },
  ],

  docs: [
    {
      id: 'A',
      anh: 'A',
      t: 'Changer de vie !',
      vi: 'Hai vợ chồng sống ở Paris quyết định bỏ phố về làng',
      p: 160,
      l: [
        ['Marc', "J'en ai marre de la pollution, du bruit et des embouteillages ! On passe deux heures par jour dans les transports.", 'Anh chán ngấy ô nhiễm, tiếng ồn và tắc đường rồi! Ngày nào cũng mất hai tiếng đi lại.'],
        ['Julie', "Moi aussi, j'en ai assez de cette vie stressante. À la campagne, on aurait plus d'espace, moins de stress et plus de calme pour les enfants !", 'Em cũng quá mệt với cuộc sống căng thẳng này. Ở quê mình sẽ có nhiều không gian hơn, ít áp lực hơn và yên tĩnh hơn cho bọn trẻ!'],
        ['Marc', "Alors c'est décidé : l'été prochain, on quitte Paris et on s'installe dans un petit village près de la forêt !", 'Vậy quyết định nhé: hè tới mình rời Paris và về sống ở một ngôi làng nhỏ gần rừng!'],
      ],
      q: [
        { q: 'Pourquoi Marc et Julie veulent-ils quitter Paris ?', o: ["À cause du bruit, de la pollution et du stress.", "Parce qu'il y a trop de forêt.", "Parce qu'ils n'aiment pas le calme."], a: 0, w: 'J’en ai marre / J’en ai assez diễn tả sự chán nản.' },
      ],
    },
    {
      id: 'B',
      anh: 'B',
      t: 'Les jardins partagés',
      vi: 'Phỏng vấn người dân tham gia khu vườn cộng đồng giữa thành phố',
      p: 162,
      l: [
        ['Journaliste', "Vous participez à ce jardin partagé depuis longtemps ?", 'Chị tham gia khu vườn chung này lâu chưa?'],
        ['Nadia', "Oui, j'y participe depuis deux ans ! Je m'intéresse beaucoup à l'écologie et j'y passe tous mes dimanches matin.", 'Rồi, tôi tham gia hai năm nay rồi! Tôi rất quan tâm đến sinh thái và dành mọi sáng Chủ nhật ở đây.'],
        ['Nadia', "On plante des graines, on arrose ensemble et en été on récolte nos propres légumes bio. Les voisins s'y rencontrent, c'est très convivial !", 'Chúng tôi gieo hạt, tưới nước cùng nhau và mùa hè thu hoạch rau hữu cơ tự trồng. Hàng xóm gặp gỡ nhau ở đây, rất thân tình!'],
      ],
      q: [
        { q: 'Dans « j’y participe depuis deux ans », que remplace y ?', o: ['à ce jardin partagé', 'aux voisins', 'à la ville'], a: 0, w: 'Participer à + sự vật / hoạt động → thay bằng y.' },
      ],
    },
    {
      id: 'C',
      anh: 'C',
      t: 'Vivre et travailler au vert',
      vi: 'Phóng sự về những người thành phố chuyển về nông thôn khởi nghiệp xanh (Video 11)',
      p: 164,
      l: [
        ['Voix off', "De plus en plus de citadins choisissent de vivre au vert. Grâce à Internet, certains travaillent à distance depuis leur village, d'autres deviennent maraîchers ou boulangers bio.", 'Ngày càng nhiều người thành phố chọn sống xanh. Nhờ Internet, có người làm việc từ xa từ làng quê, người khác trở thành người trồng rau hay thợ làm bánh hữu cơ.'],
        ['Voix off', "Même si les débuts demandent de s'adapter, ils apprécient la qualité de vie et le contact quotidien avec la nature.", 'Dù ban đầu cần thời gian thích nghi, họ đều trân trọng chất lượng sống và sự gần gũi mỗi ngày với thiên nhiên.'],
      ],
      q: [
        { q: 'Comment certains anciens citadins continuent-ils leur métier au village ?', o: ['en travaillant à distance grâce à Internet', 'en prenant l’avion chaque matin', 'en restant à l’hôtel'], a: 0, w: 'Travailler à distance: làm việc từ xa.' },
      ],
    },
    {
      id: 'D',
      anh: 'D',
      t: 'Je cultive mon jardin',
      vi: 'Phong trào vườn cộng đồng ở Montréal và Thụy Sĩ',
      p: 165,
      l: [
        ['Article', "À Montréal comme en Suisse, les jardins communautaires connaissent un grand succès. Chaque famille dispose d'une petite parcelle pour planter des fleurs, des herbes et des légumes.", 'Ở Montréal cũng như Thụy Sĩ, vườn cộng đồng rất thành công. Mỗi gia đình có một luống nhỏ để trồng hoa, thảo mộc và rau.'],
      ],
      q: [
        { q: 'Qu’est-ce qu’on cultive dans un jardin communautaire ?', o: ['des fleurs, des herbes et des légumes', 'des voitures', 'des immeubles'], a: 0, w: 'Un jardin potager = vườn trồng rau.' },
      ],
    },
    {
      id: 'E',
      anh: 'E',
      t: 'Sortie nature en famille',
      vi: 'Lên kế hoạch một ngày dã ngoại tại công viên thiên nhiên',
      p: 166,
      l: [
        ['Père', "Dimanche, il va faire beau ! On va au parc naturel ou à la montagne ?", 'Chủ nhật trời sẽ đẹp! Mình đi công viên thiên nhiên hay lên núi?'],
        ['Mère', "Allons au bord du lac ! Les enfants peuvent faire du vélo sur le chemin, on pique-nique dans l'herbe et toi tu peux pêcher tranquillement.", 'Ra bờ hồ đi! Bọn trẻ có thể đạp xe trên lối mòn, mình picnic trên cỏ còn anh thì câu cá thư giãn.'],
      ],
      q: [
        { k: 'bo', q: 'Complétez avec les articles contractés (au, du, à la).', d: [['On va ___ parc naturel.', 'au'], ['On va ___ montagne.', 'à la'], ['On pique-nique au bord ___ lac.', 'du']], w: 'à + le = au · de + le = du.' },
      ],
    },
    {
      id: 'F',
      anh: 'F',
      t: 'Faune et flore des montagnes',
      vi: 'So sánh cảnh quan và động thực vật giữa hai vùng núi Pháp',
      p: 168,
      l: [
        ['Guide', "Dans les Alpes comme dans les Pyrénées, l'eau des ruisseaux est aussi claire que l'eau des lacs et on observe les mêmes oiseaux sauvages.", 'Ở dãy Alpes cũng như Pyrénées, nước suối trong vắt không kém nước hồ và ta bắt gặp những loài chim hoang dã giống nhau.'],
        ['Guide', "Les bergers gardent leurs moutons dans les champs d'herbe verte : c'est le même rythme calme que jadis.", 'Những người chăn cừu trông đàn cừu trên đồng cỏ xanh: vẫn là nhịp sống yên bình như xưa.'],
      ],
      q: [
        { q: 'Dans le texte, comment exprime-t-on la ressemblance ?', o: ['avec aussi … que et le même / les mêmes', 'avec plus de … que', 'avec jamais'], a: 0, w: 'Aussi + tính từ + que; le même / la même / les mêmes + danh từ.' },
      ],
    },
    {
      id: 'M',
      ten: 'Văn hóa UNESCO',
      t: 'Patrimoine naturel',
      vi: 'Khám phá di sản thiên nhiên thế giới UNESCO (tr. 172)',
      p: 172,
      l: [
        ['Texte', "De nombreux sites naturels francophones sont classés au patrimoine mondial de l'UNESCO pour protéger leur faune, leur flore et leurs paysages exceptionnels.", 'Nhiều danh thắng thiên nhiên trong cộng đồng Pháp ngữ được UNESCO công nhận là Di sản Thế giới nhằm bảo vệ hệ động thực vật và cảnh quan độc đáo.'],
      ],
      q: [
        { q: 'Pourquoi classe-t-on des sites à l’UNESCO ?', o: ['pour construire des usines', 'pour protéger la nature et les paysages exceptionnels', 'pour interdire le tourisme partout'], a: 1, w: 'Protéger: bảo vệ.' },
      ],
    },
  ],

  gram: [
    {
      n: 'La comparaison (2) : plus de / moins de + nom + que',
      vi: 'So sánh số lượng với danh từ (tr. 161)',
      tb: [
        ['Loại so sánh', 'Công thức', 'Ví dụ'],
        ['Nhiều hơn (+)', 'plus de / d’ + danh từ + que', "À la campagne, il y a plus d'espace qu'en ville."],
        ['Ít hơn (−)', 'moins de / d’ + danh từ + que', 'Éléa passe moins de temps dans les transports.'],
        ['Bằng nhau (=)', 'autant de / d’ + danh từ + que', "J'ai autant de fleurs que toi dans mon jardin."],
      ],
      p: [
        'Luôn dùng de (hoặc d’ trước nguyên âm), KHÔNG dùng du / de la / des sau plus / moins / autant!',
        'Danh từ đếm được đứng sau plus de / moins de ở dạng số nhiều: plus de chats, moins de fleurs.',
      ],
      ex: [
        ["J'ai plus de chats que mon frère.", 'Mình có nhiều mèo hơn anh trai.'],
        ['Tu as moins de fleurs dans ton jardin.', 'Bạn có ít hoa hơn trong vườn.'],
      ],
      loi: ["J'ai plus des chats que toi.", "J'ai plus de chats que toi.", 'Sau plus / moins / autant luôn là de (hoặc d’), không có s.'],
    },
    {
      n: 'Le pronom COI « y » (với động từ đi với à + sự vật)',
      vi: 'Đại từ y thay cho cụm [à + sự vật / ý tưởng / hành động] (tr. 163)',
      tb: [
        ['Động từ + à + sự vật', 'Thay bằng y', 'Ví dụ'],
        ['participer à (un cours)', 'y participer', 'Nous y participons.'],
        ["s'intéresser à (un projet)", "s'y intéresser", "Ils s'y intéressent."],
        ['penser à (un métier)', 'y penser', 'Vous y pensez ?'],
        ['faire attention à (aux prix)', 'y faire attention', "J'y fais attention."],
        ['réfléchir à (un changement)', 'y réfléchir', 'Tu y réfléchis.'],
      ],
      p: [
        'Nhớ phân biệt: à + NGƯỜI → dùng lui / leur (Je lui téléphone); còn à + SỰ VẬT / Ý TƯỞNG / NƠI CHỐN → dùng y (J’y pense)!',
      ],
      ex: [
        ['Tu réfléchis à un changement de vie ? – Oui, j’y réfléchis.', 'Bạn đang cân nhắc đổi lối sống à? – Ừ, mình đang nghĩ đến nó.'],
        ['Nous participons à ce cours → Nous y participons.', 'Chúng tôi tham gia khóa học này → Chúng tôi tham gia nó.'],
      ],
      loi: ['Je pense à ce projet → Je lui pense.', "Je pense à ce projet → J'y pense.", 'Ce projet là sự vật/ý tưởng nên dùng y, không dùng lui.'],
    },
    {
      n: 'Les articles contractés (rappel)',
      vi: 'Tổng ôn mạo từ rút gọn bắt buộc với à và de (tr. 167)',
      tb: [
        ['Giới từ', '+ le (đực)', '+ la (cái)', "+ l' (nguyên âm)", '+ les (số nhiều)'],
        ['à (aller à, jouer à, habiter à)', 'au', 'à la', "à l'", 'aux'],
        ['de (faire de, venir de, près de)', 'du', 'de la', "de l'", 'des'],
      ],
      p: [
        'Faire + môn thể thao/nhạc cụ dùng de (du ski, de la natation, de l’escalade); jouer + môn thể thao dùng à (au tennis, au foot).',
      ],
      ex: [
        ['Jonas habite à la montagne et fait du ski.', 'Jonas sống trên núi và trượt tuyết.'],
        ["Sam va aux États-Unis pour faire de l'escalade.", 'Sam đi Mỹ để leo núi đá.'],
      ],
      loi: ['Je vais à le parc et je fais de le ski.', 'Je vais au parc et je fais du ski.', 'à + le = au · de + le = du.'],
    },
    {
      n: "La comparaison (3) : l'équivalence (aussi / le même)",
      vi: 'So sánh ngang bằng và sự giống hệt nhau (tr. 168)',
      tb: [
        ['Cấu trúc', 'Đi với loại từ', 'Ví dụ'],
        ['aussi + tính từ + que', 'Tính từ', "L'eau du lac est aussi claire que l'eau du ruisseau."],
        ['le même / la même / les mêmes + danh từ + que', 'Danh từ', 'Il habite dans la même maison que son frère.'],
      ],
      p: [
        'Le même (đực ít), la même (cái ít), les mêmes (số nhiều) luôn hợp giống và số theo danh từ đứng ngay sau.',
      ],
      ex: [
        ['Mon chien est aussi intelligent que ton chat.', 'Chó nhà mình thông minh ngang mèo nhà cậu.'],
        ['Il cultive les mêmes légumes que ton village.', 'Ông ấy trồng những loại rau giống hệt làng cậu.'],
      ],
      loi: ['Il a aussi maison que moi.', 'Il a la même maison que moi.', 'Trước danh từ (maison) phải dùng la même, không dùng aussi.'],
    },
  ],

  phon: [
    {
      t: 'Hai phụ âm [p] và [b] (tr. 164)',
      p: 'Cả hai đều mím hai môi rồi bật hơi. Âm [p] (vô thanh, không rung cổ: parc, pollution, planter, pique-nique). Âm [b] (hữu thanh, rung cổ: berger, bio, bois, campagne → chú ý p trong campagne!).',
      l: [
        ['pas / bas · pull / bulle · pont / bon', 'Đặt tay lên cổ: [b] rung, [p] không rung', 118],
        ['Paul plante des légumes bio dans le petit potager du parc.', 'Nghe và bật rõ cặp [p] / [b]', 119],
      ],
    },
    {
      t: "L'enchaînement vocalique (Nối mượt giữa hai nguyên âm) (tr. 170)",
      p: 'Khi một từ kết thúc bằng nguyên âm đọc ra và từ sau cũng bắt đầu bằng nguyên âm, người Pháp đọc nối liền hơi mượt mà, không ngắt cục: il y a un arbre, tu as été, j’ai acheté un oiseau.',
      l: [
        ['tu‿as · il y a‿un arbre · j’ai‿eu · à‿elle', 'Đọc liền mạch hai nguyên âm trong một hơi thở', 122],
        ['Il y a un grand arbre où les oiseaux aiment chanter.', 'Nghe và nhại nhịp chảy đều của câu', 123],
      ],
    },
  ],

  tro: {
    ochu: {
      t: [
        ['foret', 6, 4, 'n', 'Khu rừng'],
        ['montagne', 10, 1, 'd', 'Vùng núi'],
        ['pollution', 3, 2, 'n', 'Sự ô nhiễm'],
        ['oiseau', 4, 2, 'd', 'Con chim'],
        ['village', 0, 6, 'n', 'Ngôi làng'],
        ['nature', 8, 0, 'd', 'Thiên nhiên'],
        ['bruit', 1, 3, 'd', 'Tiếng ồn'],
        ['campagne', 2, 0, 'n', 'Nông thôn, vùng quê'],
        ['riviere', 6, 8, 'n', 'Con sông'],
        ['calme', 12, 4, 'd', 'Yên tĩnh'],
      ],
    },
    tim: {
      luoi: ['PCAMPAGNERT', 'VRVTTNTBGSP', 'RZINOIMESLA', 'ORNVURGNTLI', 'CBBRIALZVLR', 'APBFLEZSSPB', 'LNBLOTRLORM', 'MVIBOROEUSN', 'EVVTTLEEGOT', 'NATURELTBPT', 'TZRBBFARBRE'],
      tu: ['nature', 'foret', 'riviere', 'village', 'campagne', 'calme', 'bruit', 'air', 'arbre', 'fleur'],
    },
    do: {
      l: [
        ['Il garde les moutons à la montagne.', 'Người chăn cừu trên núi.', 'berger'],
        ['Elle chante le matin dans les arbres et elle vole.', 'Loài vật hót buổi sáng và biết bay.', 'oiseau'],
        ['On y plante des légumes pour la cuisine.', 'Vườn trồng rau.', 'potager'],
        ['Elle donne du lait et mange de l’herbe dans les champs.', 'Con vật ăn cỏ và cho sữa.', 'vache'],
        ['C’est une personne qui habite en ville.', 'Người sống ở thành phố.', 'citadin'],
      ],
    },
  },

  qz: [
    /* chặng 1 */
    { c: 1, id: '1a', k: 'bo', q: "Điền plus de, moins de hoặc d' để so sánh danh từ.", d: [['À la campagne, il y a ___ pollution qu’en ville.', 'moins de'], ['Nous avons ___ espace ici !', "plus d'"], ["J'ai trois chats, mon frère en a deux : j'ai ___ chats que lui.", 'plus de'], ['Il y a ___ bruit au village.', 'moins de']], w: 'Luôn là de / d’, không dùng du hay des.' },
    { c: 1, id: '1b', k: 'chon', q: '« Tôi chán ngấy tắc đường rồi! » nói tự nhiên là:', o: ["J'en ai marre des embouteillages !", "J'ai faim des embouteillages !", "Je suis marre des embouteillages !"], a: 0, w: 'En avoir marre de…' },
    { c: 1, id: '1c', k: 'xep', q: 'Họ đã chuyển về sống ở nông thôn.', o: ['à la campagne.', 'installés', 'Ils se', 'sont'], s: 'Ils se sont installés à la campagne.', w: 'S’installer à + nơi chốn.' },
    { c: 1, id: '1d', k: 'loi', o: ['Il y a', 'moins', 'des', 'voitures', 'au village.'], a: 2, sua: 'Il y a moins de voitures au village.', w: 'Sau moins dùng de, không dùng des.' },
    { c: 1, id: '1e', k: 'ghep', q: 'Nối tính từ trái nghĩa về lối sống.', cap: [['stressant', 'reposant'], ['agréable', 'déprimant'], ['la ville', 'la campagne'], ["la vie d'avant", 'la nouvelle vie']], w: 'Các cặp từ hay dùng khi so sánh thành phố và nông thôn.' },

    /* chặng 2 */
    { c: 2, id: '2a', k: 'bo', q: 'Thay phần gạch chân bằng đại từ y.', d: [['Nous participons à un cours. → Nous ___ participons.', 'y'], ["Ils s'intéressent aux documentaires. → Ils s'___ intéressent.", 'y'], ['Vous pensez à un nouveau métier ? → Vous ___ pensez ?', 'y'], ['Je fais attention aux prix. → J’___ fais attention.', 'y']], w: 'À + sự vật / ý tưởng → thay bằng y.' },
    { c: 2, id: '2b', k: 'chon', q: 'Động từ nào có nghĩa « tưới nước cho cây »?', o: ['planter', 'arroser', 'cueillir'], a: 1, w: 'Planter (trồng), arroser (tưới), cueillir (hái), récolter (thu hoạch).' },
    { c: 2, id: '2c', k: 'xep', q: 'Bạn có đang cân nhắc đổi lối sống không?', o: ['réfléchis', 'Tu', 'y', '?'], s: 'Tu y réfléchis ?', w: 'Y đứng ngay trước động từ chia.' },
    { c: 2, id: '2d', k: 'loi', o: ['Je', 'lui', 'intéresse', 'beaucoup', '(à ce projet).'], a: 1, sua: "Je m'y intéresse beaucoup.", w: 'S’intéresser à + sự vật → s’y intéresser.' },
    { c: 2, id: '2e', k: 'dien', q: 'En été, nous ___ des tomates bio dans le potager. (thu hoạch)', a: 'récoltons', w: 'Récolter: thu hoạch.' },

    /* chặng 3 */
    { c: 3, id: '3a', k: 'nhom', q: 'Âm đầu là [p] hay [b] ?', nhom: ['[p]', '[b]'], o: [['parc', 0], ['berger', 1], ['pollution', 0], ['bio', 1], ['planter', 0], ['bruit', 1], ['potager', 0], ['bois', 1]], w: '[p] không rung cổ, [b] rung cổ.' },
    { c: 3, id: '3b', k: 'chon', q: 'Cụm từ « vivre au vert » có nghĩa là:', o: ['sống ở giữa thiên nhiên, nông thôn', 'sơn nhà màu xanh lá', 'chỉ ăn rau xanh'], a: 0, w: 'Au vert = gần gũi thiên nhiên, rời xa phố thị ồn ào.' },
    { c: 3, id: '3c', k: 'xep', q: 'Chất lượng cuộc sống ở đây tốt hơn.', o: ['est meilleure', 'La qualité', 'ici.', 'de vie'], s: 'La qualité de vie est meilleure ici.', w: 'La qualité giống cái → meilleure.' },
    { c: 3, id: '3d', k: 'dien', q: 'Les enfants jouent au grand ___. (ngoài trời thoáng đãng)', a: 'air', w: 'Au grand air.' },
    { c: 3, id: '3e', k: 'loi', o: ['Il', 'achète', 'des', 'produits', 'local.'], a: 4, sua: 'Il achète des produits locaux.', w: 'Số nhiều của local là locaux.' },

    /* chặng 4 */
    { c: 4, id: '4a', k: 'bo', q: "Điền au, à la, à l', aux hoặc du, de la, de l'.", d: [['Jonas habite ___ montagne', 'à la'], ['et il fait ___ ski.', 'du'], ['Jessica joue ___ tennis.', 'au'], ["Sam va ___ États-Unis", 'aux'], ["pour faire ___ escalade.", "de l'"]], w: 'Jouer au + môn thể thao; faire du/de la/de l’ + môn thể thao.' },
    { c: 4, id: '4b', k: 'ghep', q: 'Nối nghề nông nghiệp với công việc.', cap: [['le maraîcher', 'cultive des légumes'], ['le berger', 'garde les moutons'], ["l'éleveur", 's’occupe des vaches et des chèvres'], ["l'agriculteur", 'travaille dans les champs']], w: 'Bốn nghề gắn với đời sống nông thôn Pháp.' },
    { c: 4, id: '4c', k: 'xep', q: 'Chủ nhật bọn mình đi bộ leo núi.', o: ['de la', 'faisons', 'Nous', 'randonnée', 'le dimanche.'], s: 'Nous faisons de la randonnée le dimanche.', w: 'Faire de la randonnée.' },
    { c: 4, id: '4d', k: 'loi', o: ['Il', 'ne va', 'jamais', 'au', 'plage.'], a: 3, sua: 'Il ne va jamais à la plage.', w: 'La plage là giống cái nên dùng à la.' },
    { c: 4, id: '4e', k: 'nhom', q: 'Địa điểm (Lieux) hay Hoạt động (Loisirs) ?', nhom: ['Lieux', 'Loisirs'], o: [['la forêt', 0], ['la rivière', 0], ['le lac', 0], ['le champ', 0], ['camper', 1], ['pique-niquer', 1], ['pêcher', 1]], w: 'Phân loại từ vựng thiên nhiên.' },

    /* chặng 5 */
    { c: 5, id: '5a', k: 'bo', q: 'Điền aussi, le même, la même hoặc les mêmes.', d: [['Il habite dans ___ maison que son frère.', 'la même'], ['Mon chien est ___ intelligent que ton chat.', 'aussi'], ['Il cultive ___ légumes que toi.', 'les mêmes'], ["L'eau du lac est ___ claire que l'eau du ruisseau.", 'aussi'], ['Il y a ___ type d’oiseaux ici.', 'le même']], w: 'Trước tính từ → aussi; trước danh từ → le/la/les même(s).' },
    { c: 5, id: '5b', k: 'nhom', q: 'Động vật (La faune) hay Thực vật (La flore) ?', nhom: ['La faune', 'La flore'], o: [['la vache', 0], ['le mouton', 0], ['la chèvre', 0], ["l'oiseau", 0], ["l'arbre", 1], ['la marguerite', 1], ["l'herbe", 1]], w: 'Faune = động vật; flore = thực vật.' },
    { c: 5, id: '5c', k: 'xep', q: 'Nước suối trong ngang nước hồ.', o: ['est aussi', "L'eau du ruisseau", 'claire que', "l'eau du lac."], s: "L'eau du ruisseau est aussi claire que l'eau du lac.", w: 'Aussi + tính từ + que.' },
    { c: 5, id: '5d', k: 'loi', o: ['Nous', 'avons', 'les', 'même', 'loisirs.'], a: 3, sua: 'Nous avons les mêmes loisirs.', w: 'Số nhiều thì mêmes có s.' },
    { c: 5, id: '5e', k: 'noi', q: 'Bạn thích sống ở thành phố hay ở nông thôn hơn? Giải thích bằng 3–4 câu dùng so sánh (plus de, moins de, aussi).', mau: "Je préfère vivre à la campagne parce que c'est plus calme et plus reposant. Il y a moins de pollution et moins de bruit qu'en ville, et il y a plus d'espace pour faire du sport au grand air !", vi: 'Mình thích sống ở nông thôn hơn vì yên tĩnh và thư thái hơn. Ít ô nhiễm và ít tiếng ồn hơn thành phố, lại có nhiều không gian để tập thể thao ngoài trời!' },

    /* chặng 6 */
    { c: 6, id: '6a', k: 'bo', q: 'Tổng ôn Unité 11: điền cụm đúng.', d: [['Tu as ___ fleurs que moi dans ton jardin. (ít hơn)', 'moins de'], ['Tu penses à ce voyage ? – Oui, j’___ pense !', 'y'], ['Elle joue ___ tennis et fait ___ natation.', 'au'], ['Ils habitent dans ___ village que nous. (cùng một)', 'le même']], w: 'Kiểm tra cả 4 điểm ngữ pháp của bài.' },
    { c: 6, id: '6b', k: 'chon', q: 'Câu nào dùng ĐÚNG mạo từ rút gọn?', o: ['Je vais à les montagnes.', 'Je vais aux États-Unis.', 'Je fais de le ski.'], a: 1, w: 'à + les = aux.' },
    { c: 6, id: '6c', k: 'xep', q: 'Bọn mình tham gia vào khu vườn chung.', o: ['participons', 'au', 'Nous', 'jardin partagé.'], s: 'Nous participons au jardin partagé.', w: 'Participer à + le = participer au.' },
    { c: 6, id: '6d', k: 'loi', o: ['Elle', 'habite', 'dans', 'aussi', 'maison', 'que', 'moi.'], a: 3, sua: 'Elle habite dans la même maison que moi.', w: 'Trước danh từ (maison) phải dùng la même.' },
    { c: 6, id: '6e', k: 'viet', q: 'Viết đoạn ngắn (~45 từ) kể về một ngày dã ngoại giữa thiên nhiên: đi đâu, với ai, làm gì và cảm nhận.', mau: "Dimanche dernier, je suis allé pique-niquer au bord du lac avec mes amis. Il faisait très beau ! Nous avons fait une longue randonnée dans la forêt et nous avons observé beaucoup d'oiseaux. Il y avait moins de bruit qu'en ville, c'était vraiment reposant !", vi: 'Chủ nhật trước mình đi picnic bên bờ hồ với bạn. Trời rất đẹp! Bọn mình đi bộ dài trong rừng và ngắm rất nhiều chim. Ít tiếng ồn hơn thành phố, thật sự rất thư thái!' },

    /* ===== bài kiểm tra Unité 11 (40 điểm = 8 bài x 5 câu) ===== */
    { c: 6, ktra: 1, id: 't1', k: 'bo', q: '1. Complétez avec plus de (… que) ou moins de (… que).', d: [["Mon frère a 2 chats, j'en ai 3. → J'ai ___ chats que mon frère.", 'plus de'], ["J'ai 3 chambres, tu en as 5. → Tu as ___ chambres que moi.", 'plus de'], ["J'ai 10 fleurs, tu en as 6. → Tu as ___ fleurs que moi.", 'moins de'], ['Marcus passe 2 h dans les transports, Éléa 1 h. → Éléa passe ___ temps que Marcus.', 'moins de'], ['Bernd fait 2 sports, Anita 3 sports. → Anita fait ___ sports que Bernd.', 'plus de']], w: 'Luôn dùng plus de / moins de + danh từ.', src: 'Đề kiểm tra Unité 11 (Sách giáo viên tr. 261)' },
    { c: 6, ktra: 1, id: 't2', k: 'bo', q: '2. Remplacez le complément souligné par y (viết lại cả câu).', d: [['Nous participons à un cours de français.', 'Nous y participons.'], ["Ils s'intéressent aux documentaires sur la campagne.", "Ils s'y intéressent."], ['Vous pensez à faire un nouveau métier ?', 'Vous y pensez ?'], ['Je fais attention aux prix.', "J'y fais attention."], ['Tu réfléchis à un changement de vie.', 'Tu y réfléchis.']], w: 'Y thay cho toàn bộ cụm bắt đầu bằng à + sự vật.', src: 'Đề kiểm tra Unité 11 (Sách giáo viên tr. 261)' },
    { c: 6, ktra: 1, id: 't3', k: 'bo', q: "3. Complétez avec au, à la, à l', aux ou du, de la, de l'.", d: [['Jonas habite ___ montagne, il fait du ski.', 'à la'], ['Elias ne va jamais ___ plage.', 'à la'], ['Jessica joue ___ tennis.', 'au'], ["Andreas ne va pas ___ université l'été.", "à l'"], ["Sam va ___ États-Unis pour faire de l'escalade.", 'aux']], w: 'Nhớ kiểm tra giống/số và nguyên âm đầu từ.', src: 'Đề kiểm tra Unité 11 (Sách giáo viên tr. 261)' },
    { c: 6, ktra: 1, id: 't4', k: 'bo', q: '4. Complétez avec aussi, le même, la même ou les mêmes.', d: [['Il habite dans ___ maison que son frère.', 'la même'], ['Mon chien est ___ intelligent que ton chat.', 'aussi'], ['Le maraîcher cultive ___ légumes que ton village.', 'les mêmes'], ["L'eau du lac est ___ claire que l'eau du ruisseau.", 'aussi'], ["Il y a ___ type d'oiseaux au parc que dans mon jardin.", 'le même']], w: 'Aussi + tính từ; le/la/les même(s) + danh từ.', src: 'Đề kiểm tra Unité 11 (Sách giáo viên tr. 262)' },
    { c: 6, ktra: 1, id: 't5', k: 'ghep', q: '5. Associez les contraires.', cap: [['stressant', 'reposant'], ['le petit logement', 'la maison de campagne'], ["s'installer à la campagne", 'quitter la campagne'], ["la vie d'avant", 'la nouvelle vie'], ['agréable', 'déprimant']], w: 'Ôn cặp từ đối lập.', src: 'Đề kiểm tra Unité 11 (Sách giáo viên tr. 262)' },
    { c: 6, ktra: 1, id: 't6', k: 'bo', q: "6. Complétez avec : citadine, embouteillages, pollution, s'installer, s'adapter.", d: [['Je déteste la campagne, je suis une vraie ___ !', 'citadine'], ['René a décidé de ___ à la campagne en 2014.', "s'installer"], ["J'en ai marre de la vie en ville : la ___, la grisaille.", 'pollution'], ['Notre fils va ___ peu à peu à notre nouvelle vie.', "s'adapter"], ["Je ne prends jamais ma voiture à Paris : il y a trop d'___ !", 'embouteillages']], w: 'Đọc kỹ ngữ cảnh mỗi câu.', src: 'Đề kiểm tra Unité 11 (Sách giáo viên tr. 262)' },
    { c: 6, ktra: 1, id: 't7', k: 'bo', q: "7. Chassez l'intrus.", d: [['le champ, le chemin, le maraîcher, le parc → ___', 'le maraîcher'], ["la chatte, la bergère, l'éleveuse, l'agricultrice → ___", 'la chatte'], ['camper, se baigner, pique-niquer, arroser → ___', 'arroser'], ['planter, cueillir, pêcher, récolter → ___', 'pêcher'], ['la vache, la marguerite, la poule, la chèvre → ___', 'la marguerite']], w: 'Tách nghề nghiệp, động vật, thực vật và hoạt động.', src: 'Đề kiểm tra Unité 11 (Sách giáo viên tr. 262)' },
    { c: 6, ktra: 1, id: 't8', k: 'ghep', q: '8. Associez le mot à sa définition.', cap: [['le chien', "Il est le meilleur ami de l'homme."], ['le parc', 'Un lieu pour faire des promenades.'], ["l'oiseau", 'Il chante le jour et il vole.'], ['le berger', 'Il a des moutons dans la montagne.'], ['le champ', "L'agriculteur y cultive ses plantes."]], w: 'Ôn từ vựng thiên nhiên và nông thôn.', src: 'Đề kiểm tra Unité 11 (Sách giáo viên tr. 262)' },
  ],

  ess: [
    'So sánh danh từ: plus de / moins de / autant de + danh từ + que (KHÔNG dùng du/des)',
    "Đại từ COI y thay cho à + sự vật / ý tưởng: participer à → j'y participe · penser à → j'y pense · s'intéresser à → je m'y intéresse",
    "Mạo từ rút gọn: à + le = au · à + les = aux · de + le = du · de + les = des",
    'Tương đương: aussi + tính từ + que · le même / la même / les mêmes + danh từ + que',
    "Bày tỏ chán nản: J'en ai marre de… · J'en ai assez de…",
    'Phát âm: [p] (không rung) ≠ [b] (rung cổ) · Nối mượt giữa hai nguyên âm (tu‿as, il y a‿un arbre)',
  ],
};
