/* Bộ 24 đề luyện thi sát chuẩn DELF A2, B1, B2 (12 đề Viết PE + 12 đề Nói PO)
   Mỗi trình độ có 4 đề Viết + 4 đề Nói bám sát cấu trúc chấm điểm chính thức của France Éducation international. */
const DELF_WRITE_EXT = {
  A2: [
    {
      id: 'delf-a2-w1',
      t: '★ Đề DELF A2 (Phần 1) · Kể lại kỳ nghỉ cuối tuần đáng nhớ',
      fr: 'Vous avez passé un week-end formidable avec des amis dans une autre ville. Vous écrivez un courriel à votre ami(e) français(e) pour raconter ce que vous avez fait, décrire le lieu et partager vos impressions. (60–80 mots)',
      vi: 'Bạn vừa có kỳ nghỉ cuối tuần tuyệt vời cùng bạn bè ở một thành phố khác. Viết email cho bạn người Pháp kể lại những việc đã làm (Passé composé), miêu tả nơi đó (Imparfait) và chia sẻ cảm xúc. (60–80 từ)',
      tips: [
        'Dùng Passé composé kể chuỗi sự việc (nous sommes partis, nous avons visité, nous avons mangé).',
        'Dùng Imparfait tả khung cảnh, thời tiết, cảm xúc (il faisait beau, la ville était magnifique).',
        'Mở thư & kết thư tự nhiên (Salut Paul, … / À très bientôt,).',
      ],
      sample:
        'Salut Paul,\nLe week-end dernier, je suis parti à Hué avec trois amis. Il faisait très beau et la ville était calme et magnifique ! Samedi matin, nous avons visité la cité impériale, puis nous avons fait une promenade en bateau sur la rivière des Parfums. Le soir, nous avons goûté de délicieuses spécialités locales. J’ai adoré cette escapade reposante ! Et toi, qu’as-tu fait ce week-end ?\nÀ bientôt,\nLinh',
      sampleVi:
        'Chào Paul,\nCuối tuần trước mình đi Huế với 3 người bạn. Trời rất đẹp và thành phố yên bình tuyệt vời! Sáng thứ Bảy bọn mình thăm Đại Nội, sau đó đi thuyền trên sông Hương. Buổi tối tụi mình thưởng thức nhiều đặc sản địa phương rất ngon. Mình cực kỳ thích chuyến đi thư giãn này! Còn cậu, cuối tuần vừa rồi cậu làm gì?\nHẹn sớm gặp,\nLinh',
    },
    {
      id: 'delf-a2-w2',
      t: '★ Đề DELF A2 (Phần 2) · Chấp nhận lời mời & hỏi thêm thông tin',
      fr: 'Votre collègue vous invite à la pendaison de crémaillère de son nouvel appartement samedi prochain. Vous lui répondez pour remercier, accepter avec plaisir, proposer d’apporter quelque chose et demander l’adresse exacte. (60–80 mots)',
      vi: 'Đồng nghiệp mời bạn dự tiệc tân gia căn hộ mới thứ Bảy tới. Bạn viết hồi âm để cảm ơn, vui vẻ nhận lời, đề nghị mang theo đồ ăn/uống và hỏi địa chỉ cụ thể. (60–80 từ)',
      tips: [
        'Cảm ơn & nhận lời rõ ràng (Merci beaucoup pour ton invitation ! J’accepte avec grand plaisir.).',
        'Đề nghị mang đồ (Je peux apporter un dessert ou des boissons ?).',
        'Hỏi địa chỉ, mã cửa, giờ đến (Peux-tu m’envoyer l’adresse exacte et le code ?).',
      ],
      sample:
        'Bonjour Claire,\nMerci beaucoup pour ton invitation à ta pendaison de crémaillère ! C’est avec grand plaisir que je viendrai samedi soir pour découvrir ton nouvel appartement. Est-ce que je peux apporter quelque chose, comme un gâteau fait maison ou une bouteille de jus de fruits ? Pourrais-tu aussi me confirmer ton adresse exacte, le digicode et l’heure qui t’arrange le mieux ?\nÀ samedi !\nLinh',
      sampleVi:
        'Chào Claire,\nCảm ơn lời mời dự tiệc tân gia của bạn nhiều nhé! Mình rất vui lòng đến vào tối thứ Bảy để thăm căn hộ mới của bạn. Mình có thể mang theo gì đó như bánh tự làm hay một chai nước ép trái cây không? Bạn nhắn giúp mình địa chỉ chính xác, mã bấm cửa và giờ tiện nhất cho bạn nhé!\nHẹn thứ Bảy!\nLinh',
    },
    {
      id: 'delf-a2-w3',
      t: '★ Đề DELF A2 (Phần 1) · Kể một sự cố nhỏ trong chuyến đi',
      fr: 'Pendant un voyage en train, vous avez eu un petit problème (retard, bagage oublié…). Écrivez un message sur votre blog pour raconter ce qui s’est passé et comment tout s’est finalement bien terminé. (60–80 mots)',
      vi: 'Trong chuyến đi tàu, bạn gặp một sự cố nhỏ (tàu trễ, quên hành lý…). Viết bài ngắn trên blog kể chuyện gì đã xảy ra và cuối cùng mọi chuyện kết thúc tốt đẹp ra sao. (60–80 từ)',
      tips: [
        'Đặt bối cảnh bằng Imparfait (Je prenais le train pour Lyon, il pleuvait…).',
        'Nêu sự cố bằng Passé composé (Tout à coup, j’ai réalisé que… / Le train a eu un retard…).',
        'Kết bằng cảm xúc nhẹ nhõm (Heureusement, un agent m’a aidé… Quel soulagement !).',
      ],
      sample:
        'Hier, j’ai vécu une petite aventure en allant à Lyon en train ! Comme j’étais pressé, j’ai oublié mon sac à dos dans le hall de la gare. Quand je m’en suis rendu compte, j’étais très inquiet parce que mon ordinateur était dedans. Heureusement, un agent de la SNCF a retrouvé mon sac au bout de dix minutes et me l’a rendu avant le départ. Quel soulagement ! La prochaine fois, j’arriverai plus tôt.',
      sampleVi:
        'Hôm qua mình vừa trải qua một phen hú vía khi đi tàu tới Lyon! Vì vội quá, mình để quên ba-lô ở sảnh nhà ga. Khi nhận ra mình cực kỳ lo lắng vì máy tính ở bên trong. May mắn thay, một nhân viên đường sắt SNCF đã tìm thấy ba-lô sau 10 phút và trả lại trước khi tàu chạy. Thật nhẹ nhõm! Lần sau mình sẽ đến sớm hơn.',
    },
    {
      id: 'delf-a2-w4',
      t: '★ Đề DELF A2 (Phần 2) · Từ chối lời mời & đề xuất dịp khác',
      fr: 'Un(e) ami(e) vous invite à un concert dimanche après-midi, mais vous avez déjà un engagement familial. Écrivez-lui pour le/la remercier, expliquer la raison de votre refus et proposer une autre sortie la semaine suivante. (60–80 mots)',
      vi: 'Bạn rủ bạn đi xem hòa nhạc chiều Chủ nhật nhưng bạn đã có việc gia đình. Viết tin nhắn cảm ơn, giải thích lý do từ chối và rủ đi chơi vào tuần sau. (60–80 từ)',
      tips: [
        'Cảm ơn trước khi từ chối (Merci d’avoir pensé à moi !).',
        'Giải thích lý do lịch sự (Malheureusement, je ne suis pas disponible parce que…).',
        'Đề xuất buổi hẹn thay thế cụ thể (Ça te dit d’aller au cinéma vendredi prochain ?).',
      ],
      sample:
        'Salut Thomas,\nMerci beaucoup pour ta proposition, ce concert a l’air génial ! Malheureusement, je ne pourrai pas venir dimanche après-midi parce que nous fêtons l’anniversaire de ma grand-mère en famille. Je suis vraiment désolé de rater ça. Si tu es libre vendredi soir prochain, ça te dit d’aller manger dans le nouveau restaurant vietnamien du quartier ? Dis-moi si ça te convient !\nÀ vite,\nLinh',
      sampleVi:
        'Chào Thomas,\nCảm ơn lời rủ của cậu nhiều nhé, buổi hòa nhạc nghe hấp dẫn quá! Tiếc là chiều Chủ nhật mình không đi được vì cả nhà tổ chức sinh nhật cho bà mình. Thật tiếc vì lỡ dịp này. Nếu tối thứ Sáu tuần sau cậu rảnh, mình đi ăn ở quán Việt Nam mới mở trong khu phố nhé? Nhắn mình xem có tiện không nha!\nHẹn sớm gặp,\nLinh',
    },
  ],
  B1: [
    {
      id: 'delf-b1-w1',
      t: '★ Đề DELF B1 · Bài luận diễn đàn: Có nên làm việc từ xa hoàn toàn?',
      fr: 'Sur un forum francophone dédié au monde du travail, un internaute affirme que le télétravail à 100 % est l’avenir idéal. Vous répondez en donnant votre opinion personnelle, appuyée par des arguments et des exemples précis. (160–180 mots)',
      vi: 'Trên diễn đàn về việc làm, một người cho rằng làm việc từ xa 100% là tương lai lý tưởng. Bạn viết phản hồi nêu quan điểm cá nhân kèm luận điểm và ví dụ cụ thể. (160–180 từ)',
      tips: [
        'Mở bài: giới thiệu chủ đề & nêu rõ quan điểm (nên chọn góc nhìn cân bằng: ủng hộ mô hình kết hợp hybride).',
        'Thân bài 1: công nhận lợi ích của télétravail (tiết kiệm thời gian di chuyển, linh hoạt).',
        'Thân bài 2: nêu giới hạn của làm từ xa 100% (cô lập, giảm tinh thần đồng đội, ranh giới công việc – đời sống mờ nhạt).',
        'Kết bài: đề xuất giải pháp trung hòa (2–3 ngày tại nhà/tuần) + dùng liên từ (Tout d’abord, Cependant, En conclusion).',
      ],
      sample:
        'Bonjour à tous,\nLe télétravail a profondément transformé notre rapport au travail, mais je ne suis pas convaincu que le 100 % à distance soit la solution idéale.\nTout d’abord, il est vrai que travailler chez soi présente des avantages indéniables. On gagne un temps précieux en évitant les embouteillages et on concilie plus facilement vie professionnelle et vie familiale. Par exemple, plusieurs de mes collègues se disent moins stressés depuis qu’ils travaillent à domicile deux jours par semaine.\nCependant, un télétravail total comporte aussi des risques importants. À long terme, l’absence de contacts directs avec son équipe peut créer un sentiment d’isolement et freiner la créativité collective. De plus, il devient difficile de séparer vie privée et bureau lorsque l’ordinateur reste ouvert dans le salon.\nEn conclusion, le modèle hybride me semble bien plus équilibré : il offre la souplesse du travail à distance tout en préservant le lien humain indispensable au bureau.',
      sampleVi:
        'Chào mọi người,\nLàm việc từ xa đã thay đổi sâu sắc cách chúng ta làm việc, nhưng tôi không tin làm từ xa 100% là giải pháp lý tưởng.\nTrước hết, đúng là làm việc ở nhà có những lợi ích không thể phủ nhận. Ta tiết kiệm được nhiều thời gian tránh tắc đường và dễ cân bằng công việc với gia đình hơn. Ví dụ, nhiều đồng nghiệp của tôi thấy đỡ căng thẳng hơn từ khi làm ở nhà 2 ngày/tuần.\nTuy nhiên, làm từ xa hoàn toàn cũng tiềm ẩn nhiều rủi ro lớn. Về lâu dài, thiếu tiếp xúc trực tiếp với nhóm dễ gây cảm giác cô lập và làm chậm sự sáng tạo tập thể. Hơn nữa, rất khó tách bạch đời sống riêng và công việc khi máy tính luôn mở ngay phòng khách.\nTóm lại, mô hình kết hợp (hybride) có vẻ cân bằng hơn hẳn: vừa có sự linh hoạt từ xa vừa giữ được kết nối con người thiết yếu nơi công sở.',
    },
    {
      id: 'delf-b1-w2',
      t: '★ Đề DELF B1 · Thư trang trọng gửi Thị trưởng đề xuất không gian xanh',
      fr: 'Votre quartier manque d’espaces verts et de pistes cyclables sécurisées. Vous écrivez une lettre formelle au maire de votre ville pour exposer la situation, expliquer les conséquences pour les habitants et proposer des solutions concrètes. (160–180 mots)',
      vi: 'Khu phố bạn thiếu mảng xanh và làn xe đạp an toàn. Viết thư trang trọng gửi Thị trưởng trình bày thực trạng, nêu hệ quả với cư dân và đề xuất giải pháp cụ thể. (160–180 từ)',
      tips: [
        'Dùng văn phong trang trọng chuẩn DELF (Monsieur le Maire, / Je me permets de vous écrire…).',
        'Nêu rõ 2 vấn đề thực tế + tác động tới sức khỏe và môi trường.',
        'Đề xuất 2 giải pháp khả thi (vườn cộng đồng, làn xe đạp riêng) với Conditionnel (Il serait souhaitable de…).',
        'Kết thư đúng chuẩn hành chính Pháp.',
      ],
      sample:
        'Monsieur le Maire,\nHabitant du quartier Nord depuis cinq ans, je me permets de vous écrire afin d’attirer votre attention sur le manque d’espaces verts et de pistes cyclables dans notre secteur.\nEn effet, nos rues sont aujourd’hui dominées par la circulation automobile, ce qui entraîne des nuisances sonores importantes et une forte chaleur en été. Par ailleurs, de nombreux habitants aimeraient se déplacer à vélo, mais l’absence de voies sécurisées les en dissuade, en particulier les familles avec enfants.\nPour améliorer notre qualité de vie, il serait souhaitable de végétaliser la place centrale en y plantant des arbres et de créer un petit jardin partagé. De plus, l’aménagement d’une piste cyclable reliant notre quartier à la gare encouragerait la mobilité douce tout en réduisant la pollution.\nDans l’attente de votre réponse, je vous prie d’agréer, Monsieur le Maire, l’expression de mes salutations distinguées.\nLinh Tran',
      sampleVi:
        'Kính gửi Ngài Thị trưởng,\nLà cư dân khu Bắc suốt 5 năm qua, tôi xin phép viết thư bày tỏ sự quan tâm về tình trạng thiếu không gian xanh và làn đường xe đạp tại khu vực chúng tôi.\nQuả thực, các tuyến phố hiện bị xe cơ giới chiếm lĩnh, gây ô nhiễm tiếng ồn và nóng bức vào mùa hè. Mặt khác, nhiều cư dân muốn đạp xe nhưng thiếu làn đường an toàn khiến họ ngần ngại, nhất là các gia đình có trẻ nhỏ.\nĐể cải thiện chất lượng sống, sẽ rất đáng hoan nghênh nếu phủ xanh quảng trường trung tâm bằng cây xanh và tạo một khu vườn cộng đồng nhỏ. Ngoài ra, xây dựng làn xe đạp nối khu phố với nhà ga sẽ khuyến khích giao thông xanh và giảm ô nhiễm.\nTrong khi chờ hồi âm của Ngài, xin gửi tới Ngài Thị trưởng lời chào trân trọng.\nLinh Tran',
    },
    {
      id: 'delf-b1-w3',
      t: '★ Đề DELF B1 · Bài báo sinh viên: Có nên dành 1 năm nghỉ chuyển tiếp (césure)?',
      fr: 'Le journal de votre université lance un débat : « Faire une année de césure entre la licence et le master : perte de temps ou vraie chance ? ». Rédigez un article structuré pour défendre votre point de vue. (160–180 mots)',
      vi: 'Tờ báo trường đại học mở tranh luận: “Nghỉ 1 năm chuyển tiếp (césure) giữa cử nhân và thạc sĩ: lãng phí thời gian hay cơ hội quý?”. Viết bài báo có bố cục chặt chẽ bảo vệ quan điểm của bạn. (160–180 từ)',
      tips: [
        'Đặt tiêu đề ngắn hấp dẫn cho bài báo sinh viên.',
        'Phản biện ý kiến cho rằng đó là “lãng phí thời gian” (Bien que certains craignent de perdre un an…).',
        'Nêu 2 lợi ích lớn: trải nghiệm thực tế/tình nguyện + làm rõ định hướng nghề nghiệp.',
      ],
      sample:
        'L’année de césure : un tremplin vers l’avenir !\nDe plus en plus d’étudiants envisagent une année de césure avant d’entrer en master. Bien que certains parents craignent une perte de temps ou une difficulté à reprendre les études, je suis convaincu qu’il s’agit d’une véritable chance.\nTout d’abord, cette pause active permet d’acquérir une expérience concrète grâce à un stage long ou un volontariat à l’étranger. On développe ainsi son autonomie, ses compétences linguistiques et son ouverture culturelle, des atouts très appréciés par les recruteurs.\nEnsuite, prendre du recul aide à confirmer — ou parfois à réorienter — son projet professionnel avant de se spécialiser. Mieux vaut investir douze mois pour trouver sa voie que de choisir un master par défaut.\nPour conclure, loin d’être une année perdue, la césure est une étape enrichissante, à condition bien sûr de la préparer avec des objectifs précis.',
      sampleVi:
        'Năm nghỉ chuyển tiếp: Bệ phóng cho tương lai!\nNgày càng nhiều sinh viên cân nhắc nghỉ 1 năm chuyển tiếp trước khi học thạc sĩ. Dù một số phụ huynh lo ngại mất thời gian hay khó quay lại việc học, tôi tin chắc đây là một cơ hội thực sự.\nTrước hết, khoảng nghỉ chủ động này giúp tích lũy kinh nghiệm thực tế qua thực tập dài hạn hoặc tình nguyện nước ngoài. Nhờ đó sinh viên phát triển sự tự lập, ngoại ngữ và tư duy cởi mở — những điểm cộng được nhà tuyển dụng đánh giá cao.\nTiếp theo, lùi lại suy ngẫm giúp khẳng định hoặc điều chỉnh định hướng nghề nghiệp trước khi học chuyên sâu. Thà đầu tư 12 tháng tìm đúng hướng còn hơn chọn đại một ngành thạc sĩ.\nTóm lại, không hề lãng phí, năm césure là chặng đường giàu giá trị, miễn là được chuẩn bị với mục tiêu rõ ràng.',
    },
    {
      id: 'delf-b1-w4',
      t: '★ Đề DELF B1 · Email góp ý giảm lãng phí thực phẩm tại căng-tin',
      fr: 'Vous constatez qu’une grande quantité de nourriture est jetée chaque jour à la cantine de votre entreprise ou de votre université. Vous écrivez au responsable pour lui faire part de ce constat et suggérer des mesures pratiques. (160–180 mots)',
      vi: 'Bạn thấy mỗi ngày căng-tin công ty hoặc trường đại học bỏ đi rất nhiều thức ăn thừa. Viết email cho người phụ trách phản ánh thực trạng và gợi ý các biện pháp thiết thực. (160–180 từ)',
      tips: [
        'Trình bày thực trạng nhẹ nhàng, mang tính xây dựng (không chỉ trích nặng nề).',
        'Đề xuất 2–3 giải pháp cụ thể: chọn khẩu phần nhỏ/lớn, bán suất giảm giá cuối buổi, bảng nâng cao nhận thức.',
        'Dùng cấu trúc mục đích (afin de, pour que + Subjonctif).',
      ],
      sample:
        'Madame, Monsieur,\nFréquentant quotidiennement notre cantine, j’apprécie beaucoup la qualité et la variété des repas proposés. Toutefois, je constate avec regret qu’une quantité importante de pain et de plats est jetée chaque midi.\nÀ l’heure où la lutte contre le gaspillage alimentaire est une priorité, quelques aménagements simples pourraient améliorer cette situation. Tout d’abord, il serait utile de proposer deux tailles de portions afin que chacun puisse manger selon son appétit. Ensuite, installer un petit stand à prix réduit en fin de service permettrait de vendre les plats non consommés au lieu de les jeter. Enfin, une affiche de sensibilisation près des plateaux rappellerait les bons réflexes à adopter.\nJe reste bien entendu disponible pour échanger sur ces idées avec l’équipe de restauration.\nJe vous prie d’agréer, Madame, Monsieur, mes salutations respectueuses.\nLinh Tran',
      sampleVi:
        'Kính gửi Quý anh/chị phụ trách,\nThường xuyên dùng bữa tại căng-tin, tôi rất trân trọng chất lượng và sự đa dạng của các món ăn. Tuy nhiên, tôi lấy làm tiếc khi thấy mỗi trưa có lượng lớn bánh mì và thức ăn bị bỏ đi.\nKhi chống lãng phí thực phẩm đang là ưu tiên, vài điều chỉnh đơn giản có thể cải thiện tình hình. Trước hết, nên có hai cỡ khẩu phần để mỗi người chọn theo sức ăn. Tiếp theo, mở quầy giảm giá cuối giờ sẽ giúp tiêu thụ phần ăn còn dư thay vì bỏ đi. Cuối cùng, một áp-phích nhắc nhở gần khu lấy khay sẽ giúp mọi người nâng cao ý thức.\nTôi rất sẵn lòng trao đổi thêm về các ý tưởng này với đội ngũ nhà bếp.\nTrân trọng kính chào,\nLinh Tran',
    },
  ],
  B2: [
    {
      id: 'delf-b2-w1',
      t: '★ Đề DELF B2 · Thư kiến nghị về việc cấm điện thoại tại trường học',
      fr: 'La mairie envisage d’interdire totalement les téléphones portables dans tous les lycées de la commune. En tant que représentant(e) des parents ou des étudiants, vous écrivez au maire pour défendre une position nuancée et argumentée. (250 mots environ)',
      vi: 'Tòa thị chính dự định cấm hoàn toàn điện thoại di động ở mọi trường THPT. Với tư cách đại diện phụ huynh hoặc sinh viên, bạn viết thư trang trọng gửi Thị trưởng bảo vệ lập trường sắc bén, đa chiều. (~250 từ)',
      tips: [
        'Cấu trúc chuẩn DELF B2: Mở thư (bối cảnh + mục đích) → Thừa nhận mặt tích cực (nhượng bộ: Certes / Bien que…) → Phản biện & đề xuất giải pháp giáo dục thay vì cấm tuyệt đối → Kết thư hành chính.',
        'Sử dụng ít nhất 2 cấu trúc ăn điểm B2: Bien que + Subjonctif, Il conviendrait de, En revanche, C’est pourquoi.',
      ],
      sample:
        'Monsieur le Maire,\nC’est avec un vif intérêt que j’ai pris connaissance de votre projet visant à interdire totalement les téléphones portables dans les lycées de notre commune. Représentant des étudiants, je me permets de vous faire part d’une position plus nuancée.\nCertes, les préoccupations à l’origine de cette initiative sont tout à fait légitimes. L’hyperconnexion nuit à la concentration en classe, favorise parfois le cyberharcèlement et réduit les échanges directs dans la cour de récréation. Il est donc indispensable d’encadrer strictement l’usage des écrans pendant les cours.\nEn revanche, une interdiction absolue me paraît à double tranchant. D’une part, elle risque de susciter un contournement massif sans véritable prise de conscience. D’autre part, les lycéens ont besoin d’apprendre à maîtriser leurs outils numériques de manière responsable : recherche documentaire, vérification des sources ou applications linguistiques peuvent enrichir certains cours lorsqu’ils sont guidés par les enseignants.\nC’est pourquoi il conviendrait, selon moi, de privilégier une charte claire plutôt qu’un bannissement total : téléphones éteints dans le sac en classe, sauf usage pédagogique encadré, accompagnés d’ateliers réguliers d’éducation aux médias.\nDans l’espoir que ces réflexions nourriront la concertation, je vous prie d’agréer, Monsieur le Maire, l’expression de ma haute considération.\nLinh Tran',
      sampleVi:
        'Kính gửi Ngài Thị trưởng,\nTôi rất quan tâm khi biết dự án cấm hoàn toàn điện thoại di động tại các trường THPT trong địa bàn. Với tư cách đại diện học sinh–sinh viên, tôi xin trình bày một góc nhìn đa chiều hơn.\nQuả thực, những lo ngại khởi nguồn cho sáng kiến này hoàn toàn chính đáng. Kết nối quá mức làm giảm tập trung trong lớp, đôi khi tạo điều kiện cho bắt nạt mạng và làm giảm giao tiếp trực tiếp giờ ra chơi. Do đó việc quản lý chặt thiết bị trong giờ học là không thể thiếu.\nNgược lại, lệnh cấm tuyệt đối theo tôi lại là con dao hai lưỡi. Một mặt, nó dễ dẫn tới việc lách luật mà không tạo ra nhận thức thực chất. Mặt khác, học sinh cần học cách làm chủ công cụ số có trách nhiệm: tra cứu tài liệu, kiểm chứng nguồn tin hay ứng dụng ngoại ngữ có thể hỗ trợ bài học dưới sự hướng dẫn của giáo viên.\nVì vậy, theo tôi nên ưu tiên một quy ước rõ ràng thay vì cấm triệt để: tắt máy cất trong cặp suốt giờ học trừ khi phục vụ mục đích sư phạm có giám sát, đi kèm các buổi giáo dục truyền thông định kỳ.\nHy vọng những ý kiến này đóng góp hữu ích cho quá trình tham vấn, xin gửi tới Ngài Thị trưởng lời chào trân trọng nhất.\nLinh Tran',
    },
    {
      id: 'delf-b2-w2',
      t: '★ Đề DELF B2 · Bài nghị luận: Trí tuệ nhân tạo trong giáo dục — cơ hội hay mối đe dọa?',
      fr: 'Vous rédigez une tribune pour un magazine francophone intitulée : « L’intelligence artificielle à l’école : menace pour l’esprit critique ou formidable levier pédagogique ? ». Développez une argumentation structurée et illustrée. (250 mots environ)',
      vi: 'Viết bài nghị luận gửi tạp chí Pháp ngữ với chủ đề: “Trí tuệ nhân tạo trong nhà trường: mối đe dọa cho tư duy phản biện hay đòn bẩy sư phạm tuyệt vời?”. Lập luận chặt chẽ, có ví dụ minh họa. (~250 từ)',
      tips: [
        'Mở bài: đặt vấn đề (problématique) rõ ràng.',
        'Luận điểm 1: Nguy cơ (lệ thuộc, đạo văn, giảm nỗ lực tự tư duy, thiên lệch dữ liệu).',
        'Luận điểm 2: Cơ hội khi được định hướng đúng (cá nhân hóa học tập, hỗ trợ luyện ngoại ngữ, giải phóng tác vụ lặp lại).',
        'Kết bài: khẳng định vai trò không thể thay thế của người thầy & giáo dục tư duy phản biện.',
      ],
      sample:
        'L’intelligence artificielle à l’école : tout dépend de l’usage que nous en faisons\nL’arrivée fulgurante des intelligences artificielles génératives bouleverse le monde éducatif. Faut-il y voir une menace pour l’esprit critique des élèves ou un formidable levier pédagogique ?\nLes inquiétudes exprimées par de nombreux enseignants sont compréhensibles. En permettant de rédiger un devoir en quelques secondes, l’IA risque d’encourager la paresse intellectuelle et d’affaiblir l’apprentissage de la rédaction. De plus, les élèves qui acceptent aveuglément des réponses parfois erronées perdent l’habitude de vérifier les faits.\nToutefois, rejeter en bloc cette technologie serait une erreur. Bien encadrée, l’IA constitue un tuteur précieux : elle peut adapter des exercices au rythme de chaque élève, proposer des corrections détaillées en langue étrangère ou aider les jeunes en difficulté à reformuler une notion complexe. Encore faut-il que les enseignants soient formés à l’intégrer intelligemment.\nEn définitive, l’IA n’est ni miraculeuse ni destructrice en soi ; c’est un outil puissant dont la valeur dépend de l’accompagnement humain. L’école de demain devra donc moins évaluer la restitution mécanique que la capacité à questionner, comparer et penser par soi-même.',
      sampleVi:
        'Trí tuệ nhân tạo trong nhà trường: Tất cả tùy thuộc cách chúng ta sử dụng\nSự xuất hiện bùng nổ của AI tạo sinh đang làm thay đổi sâu sắc ngành giáo dục. Nên xem đây là mối đe dọa đối với tư duy phản biện hay một đòn bẩy sư phạm tuyệt vời?\nNhững lo ngại của nhiều giáo viên hoàn toàn dễ hiểu. Khi giúp viết xong bài tập chỉ trong vài giây, AI có nguy cơ khuyến khích sự lười tư duy và làm yếu kỹ năng viết. Hơn nữa, học sinh tin mù quáng vào những câu trả lời đôi khi sai lệch sẽ đánh mất thói quen kiểm chứng thông tin.\nTuy nhiên, bác bỏ hoàn toàn công nghệ này sẽ là sai lầm. Nếu được định hướng tốt, AI là gia sư đắc lực: điều chỉnh bài tập theo nhịp độ từng em, sửa lỗi chi tiết khi học ngoại ngữ hoặc giải thích lại khái niệm khó. Điều kiện tiên quyết là giáo viên cần được đào tạo để tích hợp công cụ này một cách thông minh.\nTóm lại, bản thân AI không phải phép màu cũng chẳng phải thảm họa; giá trị của nó phụ thuộc vào sự dẫn dắt của con người. Nhà trường tương lai vì thế sẽ chú trọng năng lực đặt câu hỏi, đối chiếu và tự tư duy hơn là học thuộc máy móc.',
    },
    {
      id: 'delf-b2-w3',
      t: '★ Đề DELF B2 · Thư phản biện về chính sách hạn chế ô tô cá nhân ở trung tâm',
      fr: 'Votre municipalité souhaite interdire l’accès des voitures individuelles au centre-ville dès l’an prochain. Vous écrivez au courrier des lecteurs du journal local pour donner votre avis argumenté en évoquant les enjeux écologiques et sociaux. (250 mots environ)',
      vi: 'Chính quyền thành phố muốn cấm ô tô cá nhân vào trung tâm từ năm sau. Viết thư gửi mục Ý kiến bạn đọc báo địa phương nêu quan điểm lập luận, phân tích cả khía cạnh môi trường lẫn công bằng xã hội. (~250 từ)',
      tips: [
        'Cân bằng 2 góc độ: lợi ích sinh thái (giảm ô nhiễm, tiếng ồn, hồi sinh phố đi bộ) VÀ điều kiện xã hội (hỗ trợ người vùng ven, người khuyết tật, tiểu thương).',
        'Dùng từ nối B2: D’autant plus que, À condition que + Subjonctif, En revanche, Par conséquent.',
      ],
      sample:
        'Madame la Rédactrice en chef,\nLe projet municipal visant à interdire les voitures individuelles dans le centre-ville suscite des réactions passionnées. Si j’approuve pleinement son ambition écologique, sa réussite dépendra selon moi d’un accompagnement social ambitieux.\nTout d’abord, réduire la place de la voiture en centre-ville répond à une urgence sanitaire et climatique. La baisse de la pollution atmosphérique et des nuisances sonores rendrait nos rues plus sûres et plus conviviales, d’autant plus que les quartiers piétons dynamisent souvent les commerces de proximité.\nEn revanche, une mise en œuvre trop brutale risquerait de pénaliser les habitants de la périphérie qui n’ont pas d’alternative crédible pour se rendre au travail, ainsi que les personnes à mobilité réduite ou les artisans effectuant des livraisons.\nPar conséquent, cette transition ne sera juste et acceptée qu’à condition que la mairie renforce préalablement la fréquence des bus, aménage des parkings relais gratuits aux entrées de la ville et prévoie des dérogations ciblées. Écologie et justice sociale doivent impérativement avancer de pair.\nJe vous prie d’agréer, Madame la Rédactrice en chef, mes salutations distinguées.',
      sampleVi:
        'Kính gửi Bà Tổng biên tập,\nDự án cấm ô tô cá nhân ở trung tâm thành phố đang gây nhiều phản ứng sôi nổi. Dù hoàn toàn ủng hộ mục tiêu sinh thái, tôi cho rằng thành công của dự án phụ thuộc vào các biện pháp đồng hành xã hội thỏa đáng.\nTrước hết, giảm ô tô ở trung tâm đáp ứng yêu cầu cấp bách về sức khỏe và khí hậu. Giảm ô nhiễm không khí và tiếng ồn giúp đường phố an toàn, thân thiện hơn, nhất là khi các khu phố đi bộ thường kích thích cửa hàng địa phương phát triển.\nNgược lại, áp dụng quá đột ngột có nguy cơ gây bất lợi cho cư dân vùng ven chưa có phương tiện thay thế khả thi, cũng như người hạn chế vận động hay thợ thủ công cần giao hàng.\nDo đó, bước chuyển này chỉ công bằng và được đồng thuận với điều kiện chính quyền tăng tần suất xe buýt trước, mở bãi gửi xe kết nối miễn phí ở cửa ngõ và có quy định ngoại lệ hợp lý. Sinh thái và công bằng xã hội bắt buộc phải đi đôi với nhau.\nTrân trọng kính chào Bà Tổng biên tập.',
    },
    {
      id: 'delf-b2-w4',
      t: '★ Đề DELF B2 · Thư đề xuất tuần làm việc 4 ngày gửi Ban giám đốc',
      fr: 'Vous êtes représentant(e) du personnel dans une entreprise de services. Vous écrivez à la direction pour proposer d’expérimenter la semaine de quatre jours pendant six mois, en anticipant les objections possibles. (250 mots environ)',
      vi: 'Bạn là đại diện nhân sự tại một công ty dịch vụ. Viết thư gửi Ban giám đốc đề xuất thử nghiệm tuần làm việc 4 ngày trong 6 tháng, đồng thời chủ động hóa giải các lo ngại có thể có. (~250 từ)',
      tips: [
        'Nêu lợi ích cho CẢ nhân viên (giảm burn-out, gắn bó) lẫn công ty (giữ chân nhân tài, tăng năng suất, giảm vắng mặt).',
        'Chủ động đón đầu lo ngại (vận hành thứ Sáu / dịch vụ khách hàng) và đề xuất lịch xoay ca + giai đoạn thử nghiệm 6 tháng có đánh giá KPI.',
      ],
      sample:
        'Madame la Directrice,\nAu nom des représentants du personnel, je me permets de vous soumettre une proposition d’expérimentation de la semaine de quatre jours pour une durée test de six mois.\nLes retours d’entreprises européennes ayant adopté ce modèle sont particulièrement encourageants. En offrant un meilleur équilibre entre vie professionnelle et vie personnelle, la semaine de quatre jours réduit l’épuisement professionnel, diminue l’absentéisme et renforce l’attractivité de l’entreprise lors des recrutements. Mieux reposées, les équipes se montrent souvent plus concentrées et efficaces.\nNous sommes toutefois conscients de vos légitimes interrogations concernant la continuité du service client du lundi au vendredi. Pour y répondre, il serait tout à fait envisageable d’organiser un système de roulement afin que la moitié des équipes assure la permanence le vendredi, tandis que l’autre bénéficierait de son jour de repos le mercredi ou le lundi.\nEnfin, un bilan chiffré au bout de six mois — mesurant la satisfaction client, la productivité et le bien-être interne — permettrait d’ajuster ou de pérenniser le dispositif en toute objectivité.\nDans l’attente d’un échange à ce sujet, je vous prie d’agréer, Madame la Directrice, mes salutations respectueuses.',
      sampleVi:
        'Kính gửi Bà Giám đốc,\nThay mặt đại diện nhân sự, tôi xin đề xuất thử nghiệm mô hình tuần làm việc 4 ngày trong thời gian 6 tháng.\nKết quả từ các doanh nghiệp châu Âu áp dụng mô hình này rất khả quan. Nhờ cân bằng tốt hơn giữa công việc và đời sống, tuần làm việc 4 ngày giúp giảm kiệt sức, giảm tỷ lệ nghỉ ốm và tăng sức hút tuyển dụng. Khi được nghỉ ngơi đầy đủ, nhân viên thường tập trung và hiệu quả hơn.\nTuy nhiên chúng tôi hoàn toàn hiểu mối quan ngại chính đáng của Ban giám đốc về việc duy trì dịch vụ khách hàng từ thứ Hai đến thứ Sáu. Để giải quyết, hoàn toàn có thể tổ chức lịch xoay ca sao cho một nửa nhân sự trực thứ Sáu, nửa còn lại nghỉ thứ Tư hoặc thứ Hai.\nCuối cùng, bản đánh giá định lượng sau 6 tháng — đo mức độ hài lòng khách hàng, năng suất và sức khỏe tinh thần — sẽ giúp điều chỉnh hoặc áp dụng lâu dài một cách khách quan.\nMong sớm được trao đổi cùng Bà về đề xuất này, xin gửi tới Bà Giám đốc lời chào trân trọng.',
    },
  ],
};

const DELF_SPEAK_EXT = {
  A2: [
    {
      id: 'delf-a2-s1',
      t: '★ Đề DELF A2 (Monologue suivi) · Nói về một ngày cuối tuần lý tưởng',
      q: 'Décrivez votre week-end idéal : où aimez-vous aller, avec qui et quelles activités préférez-vous faire ? (khoảng 2 phút)',
      mau: "Mon week-end idéal commence tranquillement samedi matin. Je me lève vers neuf heures, je prépare un bon café et je vais au marché acheter des fruits frais. L'après-midi, j'aime me promener au parc ou visiter une exposition avec mes amis. Le soir, nous cuisinons ensemble un bon plat et nous regardons un film français. Le dimanche, je fais un peu de sport le matin pour rester en forme, puis je lis un roman au calme avant de préparer ma semaine.",
      vi: 'Cuối tuần lý tưởng của mình bắt đầu thong thả sáng thứ Bảy. Mình dậy khoảng 9 giờ, pha ly cà phê ngon và đi chợ mua trái cây tươi. Buổi chiều mình thích đi dạo công viên hoặc xem triển lãm cùng bạn bè. Tối về tụi mình cùng nấu một bữa ngon rồi xem phim Pháp. Sáng Chủ nhật mình tập thể thao nhẹ để giữ sức khỏe, rồi đọc sách yên tĩnh trước khi chuẩn bị cho tuần mới.',
    },
    {
      id: 'delf-a2-s2',
      t: '★ Đề DELF A2 (Interaction) · Đóng vai đổi trả món đồ bị lỗi ở cửa hàng',
      q: 'Vous avez acheté un pull hier dans un magasin, mais il y a un trou sur la manche. Vous retournez voir le vendeur pour demander un échange ou un remboursement.',
      mau: "Bonjour monsieur, j'ai acheté ce pull bleu hier après-midi dans votre boutique, voici mon ticket de caisse. En rentrant chez moi, j'ai remarqué qu'il y avait un petit trou sur la manche gauche. Est-ce qu'il serait possible de l'échanger contre le même modèle en taille M ? Si vous n'avez plus ma taille, je préférerais un remboursement, s'il vous plaît. Merci beaucoup pour votre aide !",
      vi: 'Xin chào anh, chiều qua tôi có mua chiếc áo len xanh này ở cửa hàng anh, đây là hóa đơn ạ. Về nhà tôi mới thấy có một lỗ nhỏ ở tay áo trái. Không biết có thể đổi sang chiếc giống hệt cỡ M được không? Nếu hết cỡ của tôi thì cho tôi xin hoàn tiền ạ. Cảm ơn anh nhiều!',
    },
    {
      id: 'delf-a2-s3',
      t: '★ Đề DELF A2 (Monologue suivi) · Kể về một chuyến du lịch khó quên',
      q: 'Racontez un voyage qui vous a beaucoup marqué : quand êtes-vous parti(e), avec qui, qu’avez-vous découvert et pourquoi avez-vous aimé ?',
      mau: "L'année dernière, je suis parti une semaine à Da Lat avec ma famille. C'était au mois de décembre et il faisait frais et très agréable. Nous avons loué une petite maison entourée de pins et de fleurs. Chaque matin, nous buvions du chocolat chaud en regardant les montagnes. J'ai adoré ce voyage parce que la nature était magnifique et que nous avons passé de merveilleux moments ensemble loin du bruit de la ville.",
      vi: 'Năm ngoái mình đi Đà Lạt một tuần cùng gia đình. Lúc đó là tháng Mười Hai, trời se lạnh rất dễ chịu. Tụi mình thuê một ngôi nhà nhỏ giữa rừng thông và hoa. Mỗi sáng cả nhà uống sô-cô-la nóng ngắm núi. Mình rất thích chuyến đi vì thiên nhiên tuyệt đẹp và cả nhà có những khoảnh khắc tuyệt vời xa rời ồn ào thành phố.',
    },
    {
      id: 'delf-a2-s4',
      t: '★ Đề DELF A2 (Interaction) · Rủ bạn cùng lên kế hoạch tổ chức sinh nhật bất ngờ',
      q: 'Vous voulez organiser une fête d’anniversaire surprise pour votre ami(e) commun(e). Discutez avec un(e) autre ami(e) pour choisir le lieu, la date, le cadeau et le menu.',
      mau: "Salut ! Samedi prochain, c'est l'anniversaire de Minh et j'aimerais lui faire une fête surprise. Qu'est-ce que tu en penses ? On pourrait l'organiser chez moi à 19 heures, comme ça on aura de la place. Je m'occupe du gâteau au chocolat et des boissons, et toi tu pourrais inviter les autres amis ? Pour le cadeau, on pourrait se cotiser pour lui offrir un beau sac à dos de voyage, il en rêve depuis longtemps !",
      vi: 'Chào cậu! Thứ Bảy tới là sinh nhật Minh, mình muốn làm tiệc bất ngờ cho cậu ấy. Cậu thấy sao? Mình làm ở nhà mình lúc 19 giờ cho rộng nhé. Mình lo bánh sô-cô-la và đồ uống, còn cậu nhắn mời các bạn khác được không? Quà thì tụi mình góp chung mua tặng cậu ấy chiếc ba-lô du lịch xịn, cậu ấy thích lâu lắm rồi!',
    },
  ],
  B1: [
    {
      id: 'delf-b1-s1',
      t: '★ Đề DELF B1 (Point de vue) · Đọc sách giấy hay đọc sách điện tử?',
      q: 'Sujet : « Les livres numériques vont-ils remplacer les livres en papier ? » Présentez le sujet, donnez votre avis argumenté avec des exemples et répondez aux questions du jury. (3 phút)',
      mau: "Aujourd'hui, avec le développement des liseuses et des tablettes, on se demande souvent si le livre numérique va remplacer le livre papier. Pour ma part, je pense que ces deux formats vont plutôt coexister. D'un côté, le livre numérique est très pratique en voyage : on peut emporter cinquante romans dans un seul appareil léger et agrandir la taille des caractères. Cependant, le livre papier garde un charme irremplaçable : le toucher du papier, l'odeur des pages et le plaisir de prêter un ouvrage à un ami. De plus, après une journée devant un écran d'ordinateur, beaucoup de lecteurs préfèrent reposer leurs yeux avec un vrai livre. En conclusion, loin de disparaître, le livre papier reste très vivant aux côtés du numérique.",
      vi: 'Ngày nay, cùng sự phát triển của máy đọc sách, người ta hay hỏi liệu sách điện tử có thay thế sách giấy không. Theo tôi, hai hình thức này sẽ cùng song hành. Một mặt sách điện tử rất tiện khi đi xa: mang được 50 cuốn trong một thiết bị nhẹ và chỉnh được cỡ chữ. Tuy nhiên, sách giấy giữ sức hút không thể thay thế: cảm giác chạm trang giấy, mùi giấy và niềm vui cho bạn mượn sách. Hơn nữa, sau cả ngày nhìn màn hình máy tính, nhiều người thích cho mắt nghỉ bằng sách thật. Tóm lại, sách giấy không biến mất mà vẫn sống khỏe bên cạnh sách số.',
    },
    {
      id: 'delf-b1-s2',
      t: '★ Đề DELF B1 (Interaction) · Thuyết phục bạn cùng phòng phân loại rác & sống xanh',
      q: 'Votre colocataire ne trie jamais ses déchets et laisse souvent les lumières allumées. Vous discutez avec lui/elle pour le/la convaincre de changer ses habitudes sans vous disputer.',
      mau: "Écoute, je voulais te parler d'un petit truc tranquillement. J'ai remarqué qu'on jette souvent le plastique et le verre dans la même poubelle, et que notre facture d'électricité a beaucoup augmenté ce mois-ci. Je sais que tu as un emploi du temps chargé, mais si on installe juste deux bacs bien étiquetés dans la cuisine, le tri prend deux secondes ! En plus, en éteignant les lumières en sortant, on ferait de vraies économies tous les deux. On essaie ensemble ce mois-ci ?",
      vi: 'Này, mình muốn trao đổi nhẹ nhàng một chuyện nhỏ. Mình để ý tụi mình hay vứt chung nhựa và thủy tinh vào một thùng rác, và hóa đơn điện tháng này tăng khá nhiều. Mình biết cậu bận, nhưng nếu chỉ đặt thêm 2 thùng dán nhãn rõ trong bếp thì phân loại chỉ mất 2 giây thôi! Hơn nữa, tắt đèn khi ra khỏi phòng sẽ giúp cả hai tiết kiệm kha khá tiền. Tháng này tụi mình cùng thử nhé?',
    },
    {
      id: 'delf-b1-s3',
      t: '★ Đề DELF B1 (Point de vue) · Có nên học thêm một ngoại ngữ thứ hai?',
      q: 'Sujet : « Apprendre une deuxième langue étrangère en plus de l’anglais : est-ce vraiment utile aujourd’hui ? » Donnez votre point de vue structuré. (3 phút)',
      mau: "Certains pensent que l'anglais suffit désormais pour voyager et travailler partout dans le monde. Pourtant, je suis convaincu qu'apprendre une deuxième langue étrangère, comme le français, reste un atout majeur. Tout d'abord, sur le plan professionnel, parler une langue supplémentaire permet de se démarquer parmi des candidats qui maîtrisent tous l'anglais. Ensuite, chaque langue offre une nouvelle manière de voir le monde : lire un roman ou regarder un film en version originale crée une connexion culturelle unique. Enfin, les scientifiques montrent que le plurilinguisme stimule la mémoire et la souplesse d'esprit. En somme, apprendre une autre langue est autant un investissement professionnel qu'un enrichissement personnel.",
      vi: 'Một số người nghĩ tiếng Anh đã đủ để đi du lịch và làm việc khắp thế giới. Tuy nhiên, tôi tin học thêm ngoại ngữ thứ hai như tiếng Pháp vẫn là lợi thế lớn. Trước hết về nghề nghiệp, biết thêm một ngôn ngữ giúp bạn nổi bật giữa các ứng viên ai cũng biết tiếng Anh. Thứ hai, mỗi ngôn ngữ mở ra một cách nhìn thế giới mới: đọc tiểu thuyết hay xem phim bản gốc mang lại kết nối văn hóa đặc biệt. Cuối cùng, khoa học chứng minh nói nhiều thứ tiếng kích thích trí nhớ và sự linh hoạt tư duy. Tóm lại, học thêm ngoại ngữ vừa là đầu tư sự nghiệp vừa làm giàu bản thân.',
    },
    {
      id: 'delf-b1-s4',
      t: '★ Đề DELF B1 (Interaction) · Đề xuất hoạt động cuối tuần với bạn thích ở nhà',
      q: 'Vous voulez partir en randonnée à la montagne dimanche, mais votre ami(e) préfère rester en ville et se reposer. Négociez pour trouver un compromis qui plaise aux deux.',
      mau: "Je comprends que tu sois fatigué de ta semaine et que tu n'aies pas envie de marcher quatre heures ! Et si on trouvait un bon compromis ? On pourrait partir vers dix heures, donc tu pourrais faire la grasse matinée, et choisir une petite balade très facile d'une heure près du lac. Ensuite, on irait déjeuner tranquillement dans une auberge au soleil avant de rentrer tôt l'après-midi. Comme ça, tu prends l'air sans te fatiguer !",
      vi: 'Mình hiểu tuần vừa rồi cậu mệt nên không muốn đi bộ 4 tiếng! Hay tụi mình tìm cách dung hòa nhé? Khoảng 10 giờ mới đi để cậu ngủ nướng thoải mái, rồi chọn cung đường cực nhẹ chỉ 1 tiếng quanh hồ thôi. Sau đó ăn trưa thong thả ở quán nhỏ đầy nắng rồi chiều về sớm. Như vậy cậu vừa được hít thở khí trời vừa không bị mệt!',
    },
  ],
  B2: [
    {
      id: 'delf-b2-s1',
      t: '★ Đề DELF B2 (Exposé) · Thuế môi trường: công cụ hiệu quả hay bất công xã hội?',
      q: 'Problématique : « Faut-il taxer davantage les comportements polluants pour accélérer la transition écologique ? » Construisez un exposé structuré (intro, 2 parties nuancées, conclusion). (5–7 phút)',
      mau: "Face à l'urgence climatique, la question de la fiscalité écologique divise profondément l'opinion publique. Faut-il renforcer les taxes sur les activités polluantes pour accélérer la transition ? Dans un premier temps, il convient de reconnaître que le signal-prix constitue un levier d'action efficace : rendre les vols courts ou les véhicules très polluants plus coûteux incite citoyens et entreprises à se tourner vers le train ou les énergies propres. En revanche, cette approche comporte un risque social majeur. Sans mesures d'accompagnement, ces taxes pèsent proportionnellement beaucoup plus lourd sur les ménages modestes, qui n'ont pas toujours les moyens de changer de voiture ou d'isoler leur logement. C'est pourquoi la fiscalité verte ne peut réussir qu'à condition d'être redistributive : les recettes doivent financer directement les transports en commun et des aides ciblées. En conclusion, taxer pour protéger la planète n'est légitime que si écologie et justice sociale avancent de pair.",
      vi: 'Trước tình trạng khẩn cấp khí hậu, thuế sinh thái đang gây tranh cãi sâu sắc. Có nên đánh thuế mạnh hơn các hành vi gây ô nhiễm để thúc đẩy chuyển đổi xanh? Trước hết, cần thừa nhận tín hiệu giá là đòn bẩy hành động hiệu quả: làm tăng chi phí các chuyến bay ngắn hay xe xả thải cao thúc đẩy người dân và doanh nghiệp chuyển sang tàu hỏa hoặc năng lượng sạch. Ngược lại, cách làm này tiềm ẩn rủi ro xã hội lớn: nếu thiếu hỗ trợ đi kèm, thuế đè nặng hơn lên các hộ thu nhập thấp không đủ tiền đổi xe hay cách nhiệt nhà. Vì vậy, thuế xanh chỉ thành công khi đi kèm tái phân phối: nguồn thu phải đầu tư trực tiếp cho giao thông công cộng và trợ cấp đúng đối tượng. Tóm lại, đánh thuế vì hành tinh chỉ chính đáng khi sinh thái và công bằng xã hội song hành.',
    },
    {
      id: 'delf-b2-s2',
      t: '★ Đề DELF B2 (Exposé) · Miễn phí bảo tàng có thực sự phổ cập văn hóa?',
      q: 'Problématique : « La gratuité des musées suffit-elle à démocratiser l’accès à la culture ? » Présentez votre problématique, vos arguments et concluez. (5–7 phút)',
      mau: "Rendre la culture accessible à tous est une ambition largement partagée, et la gratuité des musées apparaît souvent comme la mesure phare. Toutefois, suffit-elle réellement à démocratiser la culture ? Certes, supprimer le prix du billet lève un frein financier évident, notamment pour les étudiants et les familles nombreuses, qui osent entrer même pour une courte visite. Cependant, de nombreuses études sociologiques montrent que les barrières ne sont pas uniquement économiques : elles sont aussi symboliques et éducatives. Certaines personnes continuent d'avoir le sentiment que les musées ne sont « pas faits pour elles ». Par conséquent, la gratuité doit impérativement s'accompagner d'une médiation vivante : visites guidées interactives, sorties scolaires régulières et exposition d'œuvres dans l'espace public. En définitive, la gratuité est un premier pas nécessaire, mais c'est l'éducation artistique qui ouvre véritablement les portes de la culture.",
      vi: 'Đưa văn hóa đến với mọi người là mục tiêu chung, và miễn phí vé bảo tàng thường được coi là biện pháp mũi nhọn. Tuy nhiên, điều đó có thực sự đủ để phổ cập văn hóa? Quả thực, bỏ giá vé gỡ bỏ rào cản tài chính rõ rệt, nhất là với sinh viên và gia đình đông con. Tuy vậy, nhiều nghiên cứu xã hội học chỉ ra rào cản không chỉ nằm ở tiền bạc mà còn ở tâm lý và giáo dục: nhiều người vẫn thấy bảo tàng “không dành cho mình”. Do đó, miễn phí cần đi kèm các hoạt động kết nối sinh động như thuyết minh tương tác, tham quan học đường thường xuyên và đưa nghệ thuật ra không gian công cộng. Tóm lại, miễn phí là bước khởi đầu cần thiết, nhưng giáo dục nghệ thuật mới thực sự mở cánh cửa văn hóa.',
    },
    {
      id: 'delf-b2-s3',
      t: '★ Đề DELF B2 (Exposé) · Mạng xã hội: cầu nối dân chủ hay nguồn gây phân cực?',
      q: 'Problématique : « Les réseaux sociaux renforcent-ils le débat démocratique ou favorisent-ils la polarisation ? » Développez une réflexion argumentée. (5–7 phút)',
      mau: "Les réseaux sociaux ont donné la parole à des millions de citoyens autrefois absents des médias traditionnels. Faut-il pour autant les considérer comme un progrès pour le débat démocratique ? D'une part, ils permettent une mobilisation rapide autour de causes citoyennes, comme la protection de l'environnement ou la solidarité locale, et facilitent l'accès à une grande diversité de points de vue. D'autre part, leur modèle économique repose sur la captation de l'attention : les algorithmes amplifient les contenus indignés et enferment chaque utilisateur dans une bulle de filtres, au détriment de la nuance et de l'écoute. Pour dépasser ce paradoxe, deux leviers s'imposent : une régulation européenne exigeant plus de transparence algorithmique, et une éducation aux médias dès le collège. En somme, les réseaux sociaux ne deviendront un véritable espace démocratique que si nous apprenons collectivement à les encadrer et à les utiliser avec esprit critique.",
      vi: 'Mạng xã hội đã trao tiếng nói cho hàng triệu công dân trước đây vắng bóng trên truyền thông truyền thống. Nhưng liệu đó có phải bước tiến cho tranh luận dân chủ? Một mặt, chúng giúp huy động nhanh chóng các phong trào công dân như bảo vệ môi trường hay tương trợ cộng đồng. Mặt khác, mô hình kinh doanh dựa trên thu hút sự chú ý khiến thuật toán khuếch đại nội dung phẫn nộ và nhốt người dùng trong bong bóng lọc thông tin, làm mất đi sự đa chiều và lắng nghe. Để vượt qua nghịch lý này cần hai đòn bẩy: khung pháp lý yêu cầu minh bạch thuật toán và giáo dục truyền thông từ bậc trung học. Tóm lại, mạng xã hội chỉ trở thành không gian dân chủ thực sự khi ta biết quản lý và sử dụng bằng tư duy phản biện.',
    },
    {
      id: 'delf-b2-s4',
      t: '★ Đề DELF B2 (Exposé) · Thành phố lớn hay thành phố vừa: đâu là nơi sống lý tưởng?',
      q: 'Problématique : « Les villes moyennes représentent-elles une alternative crédible aux grandes métropoles ? » Construisez un exposé équilibré. (5–7 phút)',
      mau: "Depuis l'essor du télétravail, un nombre croissant de citadins quittent les grandes métropoles pour s'installer dans des villes moyennes. Ce mouvement dessine-t-il un modèle durable ? En premier lieu, les villes moyennes offrent des atouts indéniables : un coût du logement nettement plus abordable, moins d'embouteillages et un accès rapide à la nature, autant de facteurs qui améliorent la qualité de vie. Toutefois, cet engouement comporte aussi des limites : l'offre culturelle, universitaire et médicale y reste parfois moins dense, et l'arrivée soudaine de nouveaux habitants peut faire grimper les prix immobiliers locaux. Pour que ces territoires deviennent une alternative véritablement crédible, il conviendrait d'y maintenir des services publics de proximité et de moderniser les liaisons ferroviaires. En conclusion, l'avenir réside sans doute dans un meilleur équilibre territorial plutôt que dans l'opposition entre métropoles et villes moyennes.",
      vi: 'Từ khi làm việc từ xa bùng nổ, ngày càng nhiều cư dân rời đại đô thị về sống ở các thành phố cỡ vừa. Xu hướng này có tạo nên mô hình bền vững? Trước hết, thành phố cỡ vừa có lợi thế rõ rệt: giá nhà dễ chịu hơn hẳn, ít tắc đường và gần thiên nhiên, giúp nâng cao chất lượng sống. Tuy nhiên xu hướng này cũng có giới hạn: dịch vụ văn hóa, đại học và y tế đôi khi ít phong phú hơn, và dòng người mới chuyển về có thể đẩy giá nhà địa phương tăng cao. Để trở thành lựa chọn thay thế bền vững, cần duy trì dịch vụ công và nâng cấp kết nối đường sắt. Tóm lại, tương lai nằm ở sự cân bằng giữa các vùng hơn là đặt đại đô thị và thành phố vừa ở thế đối lập.',
    },
  ],
};
