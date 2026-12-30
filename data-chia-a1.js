/* Bài tập Chia động từ tương tác A1 (Conjugaison interactive)
   Phủ đủ 6 nhóm trọng tâm A1:
   1. Nhóm 1 (-er) & phản thân ở hiện tại
   2. Nhóm 2 (-ir: finir, choisir, remplir, réussir) ở hiện tại
   3. 12 động từ nhóm 3 cốt lõi ở hiện tại
   4. Tương lai gần (Futur proche), Quá khứ gần (Passé récent) & Tiếp diễn (Être en train de)
   5. Passé composé với avoir
   6. Passé composé với être (kèm hợp giống & số) */
const CHIA_GROUPS = [
  { id: 'all', name: 'Trộn tất cả (6 nhóm)' },
  { id: 'er', name: 'Nhóm 1 (-er) & Phản thân' },
  { id: 'ir', name: 'Nhóm 2 (-ir)' },
  { id: 'irr', name: 'Nhóm 3 cốt lõi (Hiện tại)' },
  { id: 'proche', name: 'Futur proche · Passé récent · Tiếp diễn' },
  { id: 'pc_avoir', name: 'Passé composé (avoir)' },
  { id: 'pc_etre', name: 'Passé composé (être + hợp giống/số)' },
];

const CHIA_ITEMS = [
  // 1. Nhóm 1 (-er) & Phản thân (12 câu)
  { g: 'er', v: 'parler', t: 'Présent', pre: 'Je ', post: ' français tous les jours.', ans: 'parle', o: ['parle', 'parles', 'parlons', 'parlez'], tip: 'Động từ -er với je → bỏ -er thêm -e.' },
  { g: 'er', v: 'habiter', t: 'Présent', pre: 'Nous ', post: ' à Hanoï.', ans: 'habitons', o: ['habite', 'habites', 'habitons', 'habitez'], tip: 'Động từ -er với nous → đuôi -ons.' },
  { g: 'er', v: 'travailler', t: 'Présent', pre: 'Vous ', post: ' dans un bureau ?', ans: 'travaillez', o: ['travaille', 'travaillons', 'travaillez', 'travaillent'], tip: 'Động từ -er với vous → đuôi -ez.' },
  { g: 'er', v: 'aimer', t: 'Présent', pre: 'Ils ', post: ' beaucoup la cuisine française.', ans: 'aiment', o: ['aime', 'aimes', 'aimons', 'aiment'], tip: 'Ngôi ils/elles đuôi -ent (phần -ent câm, đọc như aime).' },
  { g: 'er', v: 'manger', t: 'Présent', pre: 'Nous ', post: ' du fromage le soir.', ans: 'mangeons', o: ['mangons', 'mangeons', 'mangez', 'mangent'], tip: 'Động từ đuôi -ger giữ chữ e ở ngôi nous (mangeons) để đọc mềm /ʒ/.' },
  { g: 'er', v: 'commencer', t: 'Présent', pre: 'Nous ', post: ' le cours à 8 heures.', ans: 'commençons', o: ['commencons', 'commençons', 'commencez', 'commencent'], tip: 'Động từ đuôi -cer đổi c → ç ở ngôi nous (commençons).' },
  { g: 'er', v: 'acheter', t: 'Présent', pre: 'J’', post: ' une baguette à la boulangerie.', ans: 'achète', o: ['achete', 'achète', 'achètes', 'achetons'], tip: 'Acheter thêm dấu huyền è ở 4 ngôi (j’achète, tu achètes, il achète, ils achètent).' },
  { g: 'er', v: "s'appeler", t: 'Présent', pre: 'Comment tu ', post: ' ?', ans: "t'appelles", o: ["m'appelle", "t'appelles", "s'appelle", 'vous appelez'], tip: 'S’appeler gấp đôi chữ l với je, tu, il/elle, ils/elles.' },
  { g: 'er', v: "s'appeler", t: 'Présent', pre: 'Nous ', post: ' Linh et Minh.', ans: 'nous appelons', o: ['nous appelons', 'nous appellons', 'vous appelez', "s'appellent"], tip: 'Ngôi nous/vous của s’appeler chỉ có 1 chữ l (nous nous appelons).' },
  { g: 'er', v: 'se lever', t: 'Présent', pre: 'Je ', post: ' à six heures trente.', ans: 'me lève', o: ['me leve', 'me lève', 'te lèves', 'se lève'], tip: 'Se lever thêm dấu huyền è: je me lève.' },
  { g: 'er', v: 'se coucher', t: 'Présent', pre: 'Elle ', post: ' tard le samedi.', ans: 'se couche', o: ['me couche', 'te couches', 'se couche', 'se couchent'], tip: 'Động từ phản thân với elle dùng đại từ se.' },
  { g: 'er', v: 'préférer', t: 'Présent', pre: 'Tu ', post: ' le thé ou le café ?', ans: 'préfères', o: ['préféres', 'préfères', 'préfère', 'préférez'], tip: 'Préférer đổi é thứ hai thành è ở je/tu/il/ils (tu préfères).' },

  // 2. Nhóm 2 (-ir) (10 câu)
  { g: 'ir', v: 'finir', t: 'Présent', pre: 'Je ', post: ' mon travail à 18h.', ans: 'finis', o: ['fine', 'finis', 'finit', 'finissons'], tip: 'Nhóm 2 (-ir): je → -is (je finis).' },
  { g: 'ir', v: 'finir', t: 'Présent', pre: 'Nous ', post: ' le repas à midi.', ans: 'finissons', o: ['finons', 'finissons', 'finissez', 'finissent'], tip: 'Nhóm 2 số nhiều luôn có -iss- ở giữa: nous finissons.' },
  { g: 'ir', v: 'choisir', t: 'Présent', pre: 'Tu ', post: ' quel dessert ?', ans: 'choisis', o: ['chois', 'choisis', 'choisit', 'choisissez'], tip: 'Nhóm 2 (-ir): tu → -is (tu choisis).' },
  { g: 'ir', v: 'choisir', t: 'Présent', pre: 'Vous ', post: ' la robe bleue ou rouge ?', ans: 'choisissez', o: ['choisez', 'choisissez', 'choisissons', 'choisissent'], tip: 'Nhóm 2 với vous → -issez (vous choisissez).' },
  { g: 'ir', v: 'remplir', t: 'Présent', pre: 'Il ', post: ' le formulaire d’inscription.', ans: 'remplit', o: ['remplis', 'remplit', 'remplissons', 'remplissent'], tip: 'Nhóm 2 với il/elle → -it (il remplit).' },
  { g: 'ir', v: 'remplir', t: 'Présent', pre: 'Ils ', post: ' leurs verres d’eau.', ans: 'remplissent', o: ['remplent', 'remplis', 'remplissez', 'remplissent'], tip: 'Nhóm 2 với ils/elles → -issent (ils remplissent).' },
  { g: 'ir', v: 'réussir', t: 'Présent', pre: 'Elle ', post: ' toujours ses examens.', ans: 'réussit', o: ['réussis', 'réussit', 'réussissons', 'réussissent'], tip: 'Réussir là động từ nhóm 2: elle réussit.' },
  { g: 'ir', v: 'réussir', t: 'Présent', pre: 'Nous ', post: ' ensemble !', ans: 'réussissons', o: ['réussons', 'réussissons', 'réussissez', 'réussissent'], tip: 'Nhóm 2 với nous → -issons (nous réussissons).' },
  { g: 'ir', v: 'grandir', t: 'Présent', pre: 'Les enfants ', post: ' très vite.', ans: 'grandissent', o: ['grandent', 'grandit', 'grandissez', 'grandissent'], tip: 'Grandir thuộc nhóm 2: ils grandissent.' },
  { g: 'ir', v: 'réfléchir', t: 'Présent', pre: 'Je ', post: ' avant de répondre.', ans: 'réfléchis', o: ['réfléche', 'réfléchis', 'réfléchit', 'réfléchissons'], tip: 'Réfléchir (suy nghĩ) thuộc nhóm 2: je réfléchis.' },

  // 3. 12 động từ nhóm 3 cốt lõi ở Hiện tại (16 câu)
  { g: 'irr', v: 'être', t: 'Présent', pre: 'Nous ', post: ' vietnamiens.', ans: 'sommes', o: ['suis', 'es', 'sommes', 'êtes'], tip: 'Être: je suis, tu es, il est, nous sommes, vous êtes, ils sont.' },
  { g: 'irr', v: 'être', t: 'Présent', pre: 'Ils ', post: ' très contents.', ans: 'sont', o: ['est', 'sommes', 'êtes', 'sont'], tip: 'Ils/elles sont (không nhầm với ils ont = họ có).' },
  { g: 'irr', v: 'avoir', t: 'Présent', pre: 'Vous ', post: ' quel âge ?', ans: 'avez', o: ['ai', 'as', 'avons', 'avez'], tip: 'Avoir: j’ai, tu as, il a, nous avons, vous avez, ils ont.' },
  { g: 'irr', v: 'avoir', t: 'Présent', pre: 'Elles ', post: ' deux enfants.', ans: 'ont', o: ['a', 'avons', 'avez', 'ont'], tip: 'Ils/elles ont (có).' },
  { g: 'irr', v: 'aller', t: 'Présent', pre: 'Je ', post: ' à la boulangerie.', ans: 'vais', o: ['vais', 'vas', 'va', 'vont'], tip: 'Aller: je vais, tu vas, il va, nous allons, vous allez, ils vont.' },
  { g: 'irr', v: 'aller', t: 'Présent', pre: 'Ils ', post: ' au cinéma ce soir.', ans: 'vont', o: ['va', 'allons', 'allez', 'vont'], tip: 'Aller ngôi ils/elles → vont.' },
  { g: 'irr', v: 'faire', t: 'Présent', pre: 'Vous ', post: ' du sport ?', ans: 'faites', o: ['faisez', 'faisons', 'faites', 'font'], tip: 'Bẫy kinh điển! Vous faites (TUYỆT ĐỐI không viết faisez).' },
  { g: 'irr', v: 'faire', t: 'Présent', pre: 'Ils ', post: ' les courses au marché.', ans: 'font', o: ['fait', 'faisons', 'faites', 'font'], tip: 'Faire ngôi ils/elles → font.' },
  { g: 'irr', v: 'vouloir', t: 'Présent', pre: 'Je ', post: ' apprendre le français.', ans: 'veux', o: ['veux', 'veut', 'voulons', 'veulent'], tip: 'Vouloir: je veux, tu veux, il veut, nous voulons, vous voulez, ils veulent.' },
  { g: 'irr', v: 'pouvoir', t: 'Présent', pre: 'Tu ', post: ' répéter, s’il te plaît ?', ans: 'peux', o: ['peux', 'peut', 'pouvons', 'pouvez'], tip: 'Pouvoir: je peux, tu peux, il peut, nous pouvons, vous pouvez, ils peuvent.' },
  { g: 'irr', v: 'devoir', t: 'Présent', pre: 'Il ', post: ' prendre ce médicament.', ans: 'doit', o: ['dois', 'doit', 'devons', 'doivent'], tip: 'Devoir: je dois, tu dois, il doit, nous devons, vous devez, ils doivent.' },
  { g: 'irr', v: 'prendre', t: 'Présent', pre: 'Nous ', post: ' le métro ligne 4.', ans: 'prenons', o: ['prends', 'prenons', 'prenez', 'prennent'], tip: 'Prendre bỏ d ở số nhiều: nous prenons, vous prenez, ils prennent (2 chữ n).' },
  { g: 'irr', v: 'venir', t: 'Présent', pre: 'Ils ', post: ' du Vietnam.', ans: 'viennent', o: ['viens', 'vient', 'venons', 'viennent'], tip: 'Venir gấp đôi chữ n ở ils/elles: ils viennent.' },
  { g: 'irr', v: 'partir', t: 'Présent', pre: 'Le train ', post: ' à 14h30.', ans: 'part', o: ['pars', 'part', 'partons', 'partent'], tip: 'Partir (nhóm 3, khác finir!): je pars, tu pars, il part, nous partons.' },
  { g: 'irr', v: 'boire', t: 'Présent', pre: 'Nous ', post: ' du thé vert.', ans: 'buvons', o: ['boivons', 'buvons', 'buvez', 'boivent'], tip: 'Boire đổi gốc ở nous/vous: nous buvons, vous buvez, ils boivent.' },
  { g: 'irr', v: 'mettre', t: 'Présent', pre: 'Je ', post: ' mon manteau, il fait froid.', ans: 'mets', o: ['mets', 'met', 'mettons', 'mettent'], tip: 'Mettre: je mets, tu mets, il met, nous mettons, vous mettez, ils mettent.' },

  // 4. Futur proche · Passé récent · Être en train de (10 câu)
  { g: 'proche', v: 'partir', t: 'Futur proche', pre: 'Demain, je ', post: ' en vacances.', ans: 'vais partir', o: ['vais partir', 'vais pars', 'suis parti', 'viens de partir'], tip: 'Futur proche = aller (hiện tại) + động từ nguyên mẫu (infinitif).' },
  { g: 'proche', v: 'manger', t: 'Futur proche', pre: 'Ce soir, nous ', post: ' au restaurant.', ans: 'allons manger', o: ['allons manger', 'allons mangeons', 'avons mangé', 'venons de manger'], tip: 'Nous allons + infinitif (manger giữ nguyên mẫu).' },
  { g: 'proche', v: 'visiter', t: 'Futur proche', pre: 'Ils ', post: ' le musée du Louvre.', ans: 'vont visiter', o: ['vont visiter', 'vont visitent', 'ont visité', 'sont allés'], tip: 'Ils vont + infinitif (visiter).' },
  { g: 'proche', v: 'se lever', t: 'Futur proche', pre: 'Demain, tu ', post: ' tôt.', ans: 'vas te lever', o: ['vas te lever', 'te vas lever', 'vas se lever', 'es levé'], tip: 'Với động từ phản thân, đại từ te đứng ngay trước nguyên mẫu: vas te lever.' },
  { g: 'proche', v: 'arriver', t: 'Passé récent', pre: 'Le train ', post: ' à la gare.', ans: "vient d'arriver", o: ["vient d'arriver", 'va arriver', 'est arrivé', 'vient à arriver'], tip: 'Passé récent (vừa mới) = venir (hiện tại) + de/d’ + infinitif.' },
  { g: 'proche', v: 'finir', t: 'Passé récent', pre: 'Je ', post: ' mes exercices.', ans: 'viens de finir', o: ['viens de finir', 'vais finir', 'ai fini', 'viens finir'], tip: 'Je viens de + infinitif (vừa mới xong).' },
  { g: 'proche', v: 'rentrer', t: 'Passé récent', pre: 'Nous ', post: ' du travail.', ans: 'venons de rentrer', o: ['venons de rentrer', 'allons rentrer', 'sommes rentrés', 'venons rentrer'], tip: 'Nous venons de + infinitif.' },
  { g: 'proche', v: 'cuisiner', t: 'Présent continu', pre: 'Chut ! Elle ', post: ' pour la fête.', ans: 'est en train de cuisiner', o: ['est en train de cuisiner', 'va cuisiner', 'vient de cuisiner', 'a cuisiné'], tip: 'Đang làm gì ngay lúc này = être en train de + infinitif.' },
  { g: 'proche', v: 'étudier', t: 'Présent continu', pre: 'Je ', post: ' le français.', ans: "suis en train d'étudier", o: ["suis en train d'étudier", 'vais étudier', "viens d'étudier", 'ai étudié'], tip: 'Trước nguyên âm étudier, de rút thành d’.' },
  { g: 'proche', v: 'pleuvoir', t: 'Futur proche', pre: 'Regarde les nuages, il ', post: ' !', ans: 'va pleuvoir', o: ['va pleuvoir', 'vient de pleuvoir', 'a plu', 'pleut'], tip: 'Sắp mưa = il va pleuvoir.' },

  // 5. Passé composé với avoir (12 câu)
  { g: 'pc_avoir', v: 'parler', t: 'Passé composé', pre: 'Hier, j’', post: ' avec mon professeur.', ans: 'ai parlé', o: ['ai parlé', 'suis parlé', 'ai parler', 'parlais'], tip: 'Động từ -er → participe passé là -é (ai parlé).' },
  { g: 'pc_avoir', v: 'manger', t: 'Passé composé', pre: 'Nous ', post: ' dans un bon restaurant.', ans: 'avons mangé', o: ['avons mangé', 'sommes mangé', 'avons manger', 'avions mangé'], tip: 'Nous avons + mangé.' },
  { g: 'pc_avoir', v: 'finir', t: 'Passé composé', pre: 'Tu ', post: ' ton devoir ?', ans: 'as fini', o: ['as fini', 'es fini', 'as finit', 'as finis'], tip: 'Động từ nhóm 2 (-ir) → participe passé là -i (as fini).' },
  { g: 'pc_avoir', v: 'choisir', t: 'Passé composé', pre: 'Elle ', post: ' une robe rouge.', ans: 'a choisi', o: ['a choisi', 'est choisie', 'a choisit', 'a choisie'], tip: 'Với avoir (khi không có COD đứng trước), participe passé KHÔNG hợp giống/số.' },
  { g: 'pc_avoir', v: 'faire', t: 'Passé composé', pre: 'Qu’est-ce que vous ', post: ' ce week-end ?', ans: 'avez fait', o: ['avez fait', 'avez fais', 'êtes fait', 'avez faire'], tip: 'Bất quy tắc quan trọng: faire → fait.' },
  { g: 'pc_avoir', v: 'prendre', t: 'Passé composé', pre: 'Ils ', post: ' le train de 8 heures.', ans: 'ont pris', o: ['ont pris', 'ont prendu', 'sont pris', 'ont prendre'], tip: 'Prendre → pris (cùng nhóm: comprendre → compris, apprendre → appris).' },
  { g: 'pc_avoir', v: 'voir', t: 'Passé composé', pre: 'J’', post: ' un film magnifique hier.', ans: 'ai vu', o: ['ai vu', 'ai voi', 'suis vu', 'ai voir'], tip: 'Voir → vu.' },
  { g: 'pc_avoir', v: 'boire', t: 'Passé composé', pre: 'Il ', post: ' deux cafés ce matin.', ans: 'a bu', o: ['a bu', 'a boit', 'est bu', 'a buvu'], tip: 'Boire → bu.' },
  { g: 'pc_avoir', v: 'lire', t: 'Passé composé', pre: 'Tu ', post: ' ce roman français ?', ans: 'as lu', o: ['as lu', 'as lis', 'es lu', 'as liru'], tip: 'Lire → lu.' },
  { g: 'pc_avoir', v: 'écrire', t: 'Passé composé', pre: 'Elle ', post: ' une carte postale à sa mère.', ans: 'a écrit', o: ['a écrit', 'a écris', 'est écrite', 'a écrire'], tip: 'Écrire → écrit.' },
  { g: 'pc_avoir', v: 'avoir', t: 'Passé composé', pre: 'Nous ', post: ' beaucoup de chance !', ans: 'avons eu', o: ['avons eu', 'sommes eu', 'avons avu', 'avons été'], tip: 'Avoir → eu (đọc là /y/).' },
  { g: 'pc_avoir', v: 'être', t: 'Passé composé', pre: 'J’', post: ' très content de te voir.', ans: 'ai été', o: ['ai été', 'suis été', 'ai eu', 'suis eu'], tip: 'Bẫy lớn! Passé composé của être dùng trợ động từ AVOIR: j’ai été.' },

  // 6. Passé composé với être + hợp giống/số (12 câu)
  { g: 'pc_etre', v: 'aller', t: 'Passé composé (nữ)', pre: 'Hier, Marie ', post: ' au marché.', ans: 'est allée', o: ['est allé', 'est allée', 'a allé', 'est aller'], tip: 'Aller đi với être; chủ ngữ Marie (nữ số ít) → thêm -e: est allée.' },
  { g: 'pc_etre', v: 'aller', t: 'Passé composé (nam)', pre: 'Paul ', post: ' à la pharmacie.', ans: 'est allé', o: ['est allé', 'est allée', 'a allé', 'sont allés'], tip: 'Paul (nam số ít) → est allé.' },
  { g: 'pc_etre', v: 'partir', t: 'Passé composé (nữ)', pre: 'Claire ', post: ' à Nice vendredi soir.', ans: 'est partie', o: ['est parti', 'est partie', 'a parti', 'est partis'], tip: 'Partir đi với être; Claire (nữ) → est partie.' },
  { g: 'pc_etre', v: 'arriver', t: 'Passé composé (số nhiều nữ)', pre: 'Les filles ', post: ' à l’hôtel à 22h.', ans: 'sont arrivées', o: ['sont arrivé', 'sont arrivés', 'sont arrivées', 'ont arrivé'], tip: 'Les filles (nữ số nhiều) → thêm -es: sont arrivées.' },
  { g: 'pc_etre', v: 'venir', t: 'Passé composé (số nhiều nam)', pre: 'Mes amis ', post: ' à ma fête.', ans: 'sont venus', o: ['sont venu', 'sont venus', 'ont venu', 'sont venis'], tip: 'Venir → venu; mes amis (số nhiều) → sont venus.' },
  { g: 'pc_etre', v: 'rester', t: 'Passé composé (nữ)', pre: 'Elle ', post: ' à la maison dimanche.', ans: 'est restée', o: ['a resté', 'est resté', 'est restée', 'est restées'], tip: 'Rester thuộc nhóm 14 động từ đi với être → est restée.' },
  { g: 'pc_etre', v: 'sortir', t: 'Passé composé (số nhiều)', pre: 'Nous ', post: ' (nam + nữ) samedi soir.', ans: 'sommes sortis', o: ['avons sorti', 'sommes sorti', 'sommes sortis', 'sommes sorties'], tip: 'Nhóm có cả nam và nữ → chia giống đực số nhiều: sommes sortis.' },
  { g: 'pc_etre', v: 'rentrer', t: 'Passé composé (nam)', pre: 'Il ', post: ' tard du bureau.', ans: 'est rentré', o: ['a rentré', 'est rentré', 'est rentrée', 'sont rentrés'], tip: 'Rentrer đi với être → est rentré.' },
  { g: 'pc_etre', v: 'tomber', t: 'Passé composé (nữ)', pre: 'Sophie ', post: ' dans l’escalier.', ans: 'est tombée', o: ['a tombé', 'est tombé', 'est tombée', 'est tombés'], tip: 'Tomber đi với être; Sophie (nữ) → est tombée.' },
  { g: 'pc_etre', v: 'naître', t: 'Passé composé (nữ)', pre: 'Ma sœur ', post: ' en 2002.', ans: 'est née', o: ['est né', 'est née', 'a né', 'est naît'], tip: 'Naître → né (nữ: est née).' },
  { g: 'pc_etre', v: 'se lever', t: 'Passé composé (nữ)', pre: 'Ce matin, elle ', post: ' à 7 heures.', ans: "s'est levée", o: ["s'a levé", "s'est levé", "s'est levée", 'est se levée'], tip: 'Mọi động từ phản thân đều đi với être → elle s’est levée.' },
  { g: 'pc_etre', v: 'se promener', t: 'Passé composé (số nhiều)', pre: 'Ils ', post: ' dans le parc.', ans: 'se sont promenés', o: ['se sont promené', 'se sont promenés', 'ont se promené', 'sont promenés'], tip: 'Ils se sont promenés (hợp số nhiều -s).' },
];
