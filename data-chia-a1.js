/* Bài tập Chia động từ tương tác A1 (Conjugaison interactive)
   Phủ đủ 6 nhóm trọng tâm A1:
   1. Nhóm 1 (-er) & phản thân ở hiện tại
   2. Nhóm 2 (-ir: finir, choisir, remplir, réussir) ở hiện tại
   3. 12 động từ nhóm 3 cốt lõi ở hiện tại
   4. Tương lai gần (Futur proche), Quá khứ gần (Passé récent) & Tiếp diễn (Être en train de)
   5. Passé composé với avoir
   6. Passé composé với être (kèm hợp giống & số) */
const CHIA_GROUPS = [
  { id: 'all', name: 'Trộn tất cả (A1–B2 · 13 nhóm)' },
  { id: 'er', name: 'A1 · Nhóm 1 (-er) & Phản thân' },
  { id: 'ir', name: 'A1 · Nhóm 2 (-ir)' },
  { id: 'irr', name: 'A1 · Nhóm 3 cốt lõi (Hiện tại)' },
  { id: 'proche', name: 'A1 · Futur proche · Passé récent · Tiếp diễn' },
  { id: 'pc_avoir', name: 'A1 · Passé composé (avoir)' },
  { id: 'pc_etre', name: 'A1 · Passé composé (être + hợp giống/số)' },
  { id: 'imparfait', name: 'A2 · Imparfait (Quá khứ miêu tả)' },
  { id: 'futur', name: 'A2 · Futur simple (Tương lai đơn)' },
  { id: 'cond', name: 'A2–B1 · Conditionnel présent (Điều kiện)' },
  { id: 'subj', name: 'B1–B2 · Subjonctif présent (Giả định)' },
  { id: 'pqp', name: 'B1 · Plus-que-parfait (Quá khứ hoàn thành)' },
  { id: 'gerondif', name: 'B1 · Gérondif (en + -ant) & Hiện tại phân từ' },
  { id: 'passif', name: 'B1–B2 · Thể bị động (Voix passive) & Giả định quá khứ' },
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

  // 7. A2 · Imparfait (8 câu)
  { g: 'imparfait', v: 'être', t: 'Imparfait (A2)', pre: 'Quand j’', post: ' enfant, je vivais à la campagne.', ans: 'étais', o: ['étais', 'suis', 'serai', 'ai été'], tip: 'Être là ngoại lệ duy nhất ở Imparfait: gốc ét- + -ais/-ait/-ions/-iez/-aient.' },
  { g: 'imparfait', v: 'avoir', t: 'Imparfait (A2)', pre: 'Nous ', post: ' un petit chien très drôle.', ans: 'avions', o: ['avons', 'avions', 'aurons', 'ayons'], tip: 'Gốc ngôi nous (avons → av-) + -ions → nous avions.' },
  { g: 'imparfait', v: 'faire', t: 'Imparfait (A2)', pre: 'Il ', post: ' beau quand nous sommes sortis.', ans: 'faisait', o: ['fait', 'faisait', 'fera', 'a fait'], tip: 'Faire → gốc fais- → il faisait (đọc [fəzɛ]).' },
  { g: 'imparfait', v: 'finir', t: 'Imparfait (A2)', pre: 'Autrefois, ils ', post: ' l’école à 16 heures.', ans: 'finissaient', o: ['finaient', 'finissaient', 'finiront', 'finissent'], tip: 'Nhóm 2 (-ir) giữ -iss- từ nous finissons → ils finissaient.' },
  { g: 'imparfait', v: 'prendre', t: 'Imparfait (A2)', pre: 'Chaque été, nous ', post: ' le train pour la mer.', ans: 'prenions', o: ['prendions', 'prenions', 'prendrons', 'prenons'], tip: 'Nous prenons → gốc pren- + -ions → nous prenions.' },
  { g: 'imparfait', v: 'manger', t: 'Imparfait (A2)', pre: 'Tu ', post: ' souvent des crêpes chez ta grand-mère.', ans: 'mangeais', o: ['mangais', 'mangeais', 'mangeras', 'manges'], tip: 'Động từ -ger giữ chữ e trước a: je mangeais, tu mangeais.' },
  { g: 'imparfait', v: 'voir', t: 'Imparfait (A2)', pre: 'De ma fenêtre, je ', post: ' toute la vallée.', ans: 'voyais', o: ['voiais', 'voyais', 'verrai', 'vois'], tip: 'Nous voyons → gốc voy- → je voyais.' },
  { g: 'imparfait', v: 'pouvoir', t: 'Imparfait (A2)', pre: 'Avant, on ne ', post: ' pas réserver en ligne.', ans: 'pouvait', o: ['peut', 'pouvait', 'pourra', 'puisse'], tip: 'Nous pouvons → gốc pouv- → on pouvait.' },

  // 8. A2 · Futur simple (8 câu)
  { g: 'futur', v: 'parler', t: 'Futur simple (A2)', pre: 'Dans un an, je ', post: ' français couramment.', ans: 'parlerai', o: ['parlerai', 'parlerais', 'parlais', 'parle'], tip: 'Futur simple = nguyên mẫu + -ai/-as/-a/-ons/-ez/-ont.' },
  { g: 'futur', v: 'être', t: 'Futur simple (A2)', pre: 'Demain, nous ', post: ' très occupés.', ans: 'serons', o: ['sommes', 'étions', 'serons', 'serions'], tip: 'Bất quy tắc: être → gốc ser- → nous serons.' },
  { g: 'futur', v: 'avoir', t: 'Futur simple (A2)', pre: 'Tu ', post: ' vite de ses nouvelles.', ans: 'auras', o: ['as', 'avais', 'auras', 'aurais'], tip: 'Bất quy tắc: avoir → gốc aur- → tu auras.' },
  { g: 'futur', v: 'aller', t: 'Futur simple (A2)', pre: 'L’été prochain, ils ', post: ' en Bretagne.', ans: 'iront', o: ['vont', 'allaient', 'iront', 'iraient'], tip: 'Bất quy tắc: aller → gốc ir- → ils iront.' },
  { g: 'futur', v: 'faire', t: 'Futur simple (A2)', pre: 'Qu’est-ce que vous ', post: ' ce week-end ?', ans: 'ferez', o: ['faites', 'ferez', 'feriez', 'faisiez'], tip: 'Bất quy tắc: faire → gốc fer- → vous ferez.' },
  { g: 'futur', v: 'pouvoir', t: 'Futur simple (A2)', pre: 'Elle ', post: ' venir nous voir samedi.', ans: 'pourra', o: ['peut', 'pouvait', 'pourra', 'pourrait'], tip: 'Pouvoir → gốc pourr- (2 chữ r) → elle pourra.' },
  { g: 'futur', v: 'venir', t: 'Futur simple (A2)', pre: 'Je te promets que je ', post: ' à ta fête.', ans: 'viendrai', o: ['venirai', 'viendrai', 'viendrais', 'viens'], tip: 'Venir → gốc viendr- → je viendrai.' },
  { g: 'futur', v: 'voir', t: 'Futur simple (A2)', pre: 'Nous ', post: ' bien ce qui se passera.', ans: 'verrons', o: ['voirons', 'verrons', 'verrions', 'voyons'], tip: 'Voir → gốc verr- (2 chữ r) → nous verrons.' },

  // 9. A2–B1 · Conditionnel présent (8 câu)
  { g: 'cond', v: 'vouloir', t: 'Conditionnel (A2–B1)', pre: 'Je ', post: ' réserver une table pour deux.', ans: 'voudrais', o: ['veux', 'voudrai', 'voudrais', 'voulais'], tip: 'Gốc Futur (voudr-) + đuôi Imparfait (-ais) → je voudrais.' },
  { g: 'cond', v: 'pouvoir', t: 'Conditionnel (A2–B1)', pre: '', post: '-vous me renseigner, s’il vous plaît ?', ans: 'Pourriez', o: ['Pouvez', 'Pourrez', 'Pourriez', 'Pouviez'], tip: 'Yêu cầu lịch sự: pouvoir → Pourriez-vous… ?' },
  { g: 'cond', v: 'devoir', t: 'Conditionnel (A2–B1)', pre: 'À ta place, tu ', post: ' te reposer un peu.', ans: 'devrais', o: ['dois', 'devras', 'devrais', 'devais'], tip: 'Lời khuyên nhẹ nhàng: devoir → tu devrais.' },
  { g: 'cond', v: 'être', t: 'Conditionnel (A2–B1)', pre: 'Si tu venais samedi, ce ', post: ' génial !', ans: 'serait', o: ['est', 'sera', 'serait', 'soit'], tip: 'Si + Imparfait → Conditionnel présent: ce serait.' },
  { g: 'cond', v: 'avoir', t: 'Conditionnel (A2–B1)', pre: 'Sans voiture, nous ', post: ' moins de dépenses.', ans: 'aurions', o: ['avons', 'aurons', 'aurions', 'ayons'], tip: 'Avoir → gốc aur- + -ions → nous aurions.' },
  { g: 'cond', v: 'aimer', t: 'Conditionnel (A2–B1)', pre: 'J’', post: ' découvrir le Québec un jour.', ans: 'aimerais', o: ['aime', 'aimerai', 'aimerais', 'aimais'], tip: 'Ước muốn: j’aimerais (nhớ có chữ -s cuối).' },
  { g: 'cond', v: 'faire', t: 'Conditionnel (A2–B1)', pre: 'Si j’avais le temps, je ', post: ' du théâtre.', ans: 'ferais', o: ['fais', 'ferai', 'ferais', 'faisais'], tip: 'Si + avais → je ferais.' },
  { g: 'cond', v: 'aller', t: 'Conditionnel (A2–B1)', pre: 'Au cas où il pleuvrait, nous ', post: ' au musée.', ans: 'irions', o: ['allons', 'irons', 'irions', 'allions'], tip: 'Au cas où + Conditionnel → nous irions.' },

  // 10. B1–B2 · Subjonctif présent (8 câu)
  { g: 'subj', v: 'être', t: 'Subjonctif (B1–B2)', pre: 'Je suis ravi que vous ', post: ' présents ce soir.', ans: 'soyez', o: ['êtes', 'serez', 'soyez', 'seriez'], tip: 'Être bất quy tắc ở Subjonctif: que je sois, que nous soyons, que vous soyez.' },
  { g: 'subj', v: 'avoir', t: 'Subjonctif (B1–B2)', pre: 'Bien qu’il ', post: ' peu de temps, il s’engage.', ans: 'ait', o: ['a', 'aura', 'ait', 'avait'], tip: 'Bien que + Subjonctif: avoir → qu’il ait.' },
  { g: 'subj', v: 'faire', t: 'Subjonctif (B1–B2)', pre: 'Il faut que nous ', post: ' un effort ensemble.', ans: 'fassions', o: ['faisons', 'ferons', 'fassions', 'ferions'], tip: 'Faire ở Subjonctif gốc fass- → que nous fassions.' },
  { g: 'subj', v: 'pouvoir', t: 'Subjonctif (B1–B2)', pre: 'Je doute qu’ils ', post: ' tout finir avant midi.', ans: 'puissent', o: ['peuvent', 'pourront', 'puissent', 'pouvaient'], tip: 'Douter que + Subjonctif: pouvoir → qu’ils puissent.' },
  { g: 'subj', v: 'aller', t: 'Subjonctif (B1–B2)', pre: 'Il est urgent que tu ', post: ' voir un médecin.', ans: 'ailles', o: ['vas', 'iras', 'ailles', 'allais'], tip: 'Aller ở Subjonctif: que j’aille, que tu ailles, qu’il aille (nhưng que nous allions).' },
  { g: 'subj', v: 'savoir', t: 'Subjonctif (B1–B2)', pre: 'Je te préviens pour que tu ', post: ' la vérité.', ans: 'saches', o: ['sais', 'sauras', 'saches', 'savais'], tip: 'Pour que + Subjonctif: savoir → gốc sach- → que tu saches.' },
  { g: 'subj', v: 'venir', t: 'Subjonctif (B1–B2)', pre: 'Nous souhaitons qu’elle ', post: ' à la réunion.', ans: 'vienne', o: ['vient', 'viendra', 'vienne', 'venait'], tip: 'Gốc ils viennent → qu’elle vienne.' },
  { g: 'subj', v: 'prendre', t: 'Subjonctif (B1–B2)', pre: 'Avant que nous ', post: ' une décision, discutons-en.', ans: 'prenions', o: ['prenons', 'prendrons', 'prenions', 'prennions'], tip: 'Avant que + Subjonctif: ngôi nous/vous giống Imparfait → que nous prenions.' },

  // 11. B1 · Plus-que-parfait (8 câu)
  { g: 'pqp', v: 'finir', t: 'Plus-que-parfait (B1)', pre: 'Quand il est arrivé, j’', post: ' déjà mon travail.', ans: 'avais fini', o: ['ai fini', 'avais fini', 'finissais', 'aurais fini'], tip: 'Plus-que-parfait = Imparfait của avoir/être + phân từ quá khứ: j’avais fini.' },
  { g: 'pqp', v: 'partir', t: 'Plus-que-parfait (B1)', pre: 'Le train ', post: ' avant notre arrivée à la gare.', ans: 'était parti', o: ['est parti', 'était parti', 'avait parti', 'partait'], tip: 'Partir chia với être → il était parti (diễn tả hành động xảy ra trước một mốc quá khứ).' },
  { g: 'pqp', v: 'oublier', t: 'Plus-que-parfait (B1)', pre: 'Elle a réalisé qu’elle ', post: ' ses clés au bureau.', ans: 'avait oublié', o: ['a oublié', 'avait oublié', 'oubliait', 'était oubliée'], tip: 'Oublier chia với avoir → elle avait oublié.' },
  { g: 'pqp', v: 'se lever', t: 'Plus-que-parfait (B1)', pre: 'Nous ', post: ' très tôt ce matin-là.', ans: 'nous étions levés', o: ['nous sommes levés', 'nous étions levés', 'avions levé', 'nous levions'], tip: 'Động từ phản thân chia với être ở Imparfait + hợp giống số.' },
  { g: 'pqp', v: 'prendre', t: 'Plus-que-parfait (B1)', pre: 'Si tu ', post: ' un parapluie, tu ne serais pas mouillé.', ans: 'avais pris', o: ['as pris', 'avais pris', 'prendrais', 'prenais'], tip: 'Câu điều kiện loại 3: Si + Plus-que-parfait → Conditionnel passé.' },
  { g: 'pqp', v: 'venir', t: 'Plus-que-parfait (B1)', pre: 'Elles ', post: ' nous voir l’année précédente.', ans: 'étaient venues', o: ['sont venues', 'étaient venues', 'avaient venu', 'venaient'], tip: 'Venir chia với être + hợp giống cái số nhiều → elles étaient venues.' },
  { g: 'pqp', v: 'lire', t: 'Plus-que-parfait (B1)', pre: 'Vous ', post: ' déjà ce roman avant de voir le film ?', ans: 'aviez lu', o: ['avez lu', 'aviez lu', 'lisiez', 'auriez lu'], tip: 'Lire → phân từ quá khứ lu → vous aviez lu.' },
  { g: 'pqp', v: 'faire', t: 'Plus-que-parfait (B1)', pre: 'Ils ont regretté ce qu’ils ', post: '.', ans: 'avaient fait', o: ['ont fait', 'avaient fait', 'faisaient', 'auraient fait'], tip: 'Faire → phân từ quá khứ fait → ils avaient fait.' },

  // 12. B1 · Gérondif (en + -ant) & Hiện tại phân từ (8 câu)
  { g: 'gerondif', v: 'écouter', t: 'Gérondif (B1)', pre: 'Je fais la cuisine ', post: ' la radio.', ans: 'en écoutant', o: ['en écouter', 'en écoutant', 'en écouté', 'écoutant'], tip: 'Gérondif = en + gốc ngôi nous (écoutons → écout-) + -ant.' },
  { g: 'gerondif', v: 'finir', t: 'Gérondif (B1)', pre: 'Il s’est reposé ', post: ' son projet plus tôt.', ans: 'en finissant', o: ['en finant', 'en finissant', 'en fini', 'finissant'], tip: 'Nhóm 2: nous finissons → en finissant.' },
  { g: 'gerondif', v: 'faire', t: 'Gérondif (B1)', pre: 'On progresse ', post: ' des erreurs.', ans: 'en faisant', o: ['en fairant', 'en faisant', 'en fait', 'en fasant'], tip: 'Nous faisons → en faisant (đọc [ɑ̃ fəzɑ̃]).' },
  { g: 'gerondif', v: 'être', t: 'Gérondif (B1)', pre: '', post: ' attentif, on comprend tout de suite.', ans: 'En étant', o: ['En sont', 'En étant', 'En soyant', 'Été'], tip: '3 động từ bất quy tắc ở Gérondif: être → en étant, avoir → en ayant, savoir → en sachant.' },
  { g: 'gerondif', v: 'avoir', t: 'Gérondif (B1)', pre: '', post: ' plus d’expérience, tu trouveras vite un poste.', ans: 'En ayant', o: ['En avant', 'En ayant', 'En eu', 'En aie'], tip: 'Bất quy tắc: avoir → en ayant.' },
  { g: 'gerondif', v: 'savoir', t: 'Gérondif (B1)', pre: '', post: ' parler français, elle a obtenu cette bourse.', ans: 'En sachant', o: ['En savant', 'En sachant', 'En su', 'Saché'], tip: 'Bất quy tắc: savoir → en sachant.' },
  { g: 'gerondif', v: 'prendre', t: 'Gérondif (B1)', pre: 'Tu gagneras du temps ', post: ' le métro.', ans: 'en prenant', o: ['en prendant', 'en prenant', 'en pris', 'en prenons'], tip: 'Nous prenons → en prenant (chỉ phương tiện / cách thức).' },
  { g: 'gerondif', v: 'manger', t: 'Gérondif (B1)', pre: 'Il lit le journal ', post: ' son croissant.', ans: 'en mangeant', o: ['en mangant', 'en mangeant', 'en mangé', 'en mange'], tip: 'Động từ -ger giữ chữ e trước -ant: en mangeant.' },

  // 13. B1–B2 · Thể bị động (Voix passive) & Giả định quá khứ (8 câu)
  { g: 'passif', v: 'construire', t: 'Voix passive (B1–B2)', pre: 'La tour Eiffel ', post: ' en 1889.', ans: 'a été construite', o: ['est construit', 'a été construite', 'a construit', 'était construire'], tip: 'Thể bị động ở Passé composé: a été + phân từ hợp giống cái theo la tour Eiffel.' },
  { g: 'passif', v: 'traduire', t: 'Voix passive (B1–B2)', pre: 'Ce roman ', post: ' en trente langues.', ans: 'est traduit', o: ['est traduit', 'a traduit', 'est traduire', 'sont traduits'], tip: 'Bị động hiện tại: être (présent) + phân từ quá khứ.' },
  { g: 'passif', v: 'inviter', t: 'Voix passive (B1–B2)', pre: 'Les candidats ', post: ' à un entretien la semaine prochaine.', ans: 'seront invités', o: ['sont invités', 'seront invités', 'auront invités', 'seraient invité'], tip: 'Bị động tương lai: seront + phân từ hợp giống số (invités).' },
  { g: 'passif', v: 'adopter', t: 'Voix passive (B1–B2)', pre: 'Cette loi ', post: ' par le Parlement hier.', ans: 'a été adoptée', o: ['a adopté', 'a été adoptée', 'est adopté', 'avait adoptée'], tip: 'Chủ ngữ nữ (cette loi) → a été adoptée.' },
  { g: 'passif', v: 'partir', t: 'Subjonctif passé (B2)', pre: 'Je regrette qu’elle ', post: ' sans dire au revoir.', ans: 'soit partie', o: ['est partie', 'soit partie', 'ait parti', 'fût parti'], tip: 'Subjonctif passé = Subjonctif của avoir/être + phân từ: qu’elle soit partie.' },
  { g: 'passif', v: 'réussir', t: 'Subjonctif passé (B2)', pre: 'Nous sommes fiers que tu ', post: ' cet examen.', ans: 'aies réussi', o: ['as réussi', 'aies réussi', 'sois réussi', 'aurais réussi'], tip: 'Être fier que + Subjonctif passé: que tu aies réussi.' },
  { g: 'passif', v: 'comprendre', t: 'Conditionnel passé (B2)', pre: 'À ma place, vous ', post: ' sa réaction.', ans: 'auriez compris', o: ['avez compris', 'auriez compris', 'comprendriez', 'aviez compris'], tip: 'Conditionnel passé = Conditionnel của avoir/être + phân từ: vous auriez compris.' },
  { g: 'passif', v: 'devoir', t: 'Conditionnel passé (B2)', pre: 'Tu ', post: ' me prévenir plus tôt !', ans: 'aurais dû', o: ['as dû', 'aurais dû', 'devrais', 'avais dû'], tip: 'Diễn tả sự tiếc nuối / trách nhẹ: tu aurais dû + nguyên mẫu.' },
];

