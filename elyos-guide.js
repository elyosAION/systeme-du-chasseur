/* ==========================================================================
   GUIDE COMPLET — tout ce que propose Elyos System, expliqué simplement
   (p : l’essentiel, compréhensible même sans jamais avoir fait de sport ; x : « Pour aller plus loin », chiffres exacts).
   Daminu reçoit tout ce guide dans son contexte.
   ========================================================================== */
const GUIDE_PARTS = [{"id": "start", "t": "Commencer", "icon": "sparkles"}, {"id": "muscu", "t": "Musculation", "icon": "dumbbell"}, {"id": "nutri", "t": "Nutrition", "icon": "apple"}, {"id": "aides", "t": "Aides et suivi", "icon": "sparkles"}, {"id": "heros", "t": "Ton héros", "icon": "user-pen"}, {"id": "lore", "t": "L’histoire et le lore", "icon": "book-open"}, {"id": "royaume", "t": "Combats, objets et boutique", "icon": "swords"}, {"id": "monde", "t": "Le monde ouvert", "icon": "map"}, {"id": "plus", "t": "Lexique et questions", "icon": "circle-help"}];
const GUIDE = [
{
"id": "principe",
"part": "start",
"icon": "sparkles",
"t": "Elyos en une minute",
"p": [
"Elyos System transforme ta vraie vie en jeu vidéo. Dans le jeu, tu es un Chasseur. Dans la vraie vie, tu fais du sport et tu manges bien. Les deux sont liés : plus tu progresses pour de vrai, plus ton héros devient fort.",
"Chaque jour, le Système te donne une quête : faire ta séance de sport (si c’est un jour d’entraînement) et atteindre tes 4 objectifs de nourriture (calories, protéines, glucides, lipides).",
"Une séance complète rapporte 375 XP. Une nutrition complète (4 objectifs sur 4) rapporte aussi 375 XP. Le sport et l’assiette comptent autant : c’est voulu.",
"L’XP fait monter ton niveau. Les niveaux donnent des points pour rendre ton héros plus fort. Tu gagnes aussi des kinahs (la monnaie du jeu) pour acheter des armes, des tenues, des montures, des maisons…",
"La règle la plus importante : l’XP ne vient QUE de tes vrais efforts. Les combats du jeu donnent des kinahs et des objets, jamais d’XP. Pour devenir fort dans le jeu, il faut devenir fort pour de vrai."
],
"x": [
"Quand tu fais ta séance en entier, tu gagnes 375 XP. Quand tu atteins tes 4 objectifs de nourriture (calories, protéines, glucides, lipides), tu gagnes 375 XP aussi. Le sport et l’assiette comptent autant : c’est fait exprès.",
"L’XP te fait monter de niveau. Chaque niveau te donne des points de statistiques : 3 au rang E, puis 3 de plus à chaque nouveau rang (6 au rang D, 9 au C, 12 au B, 15 au A, 18 au S). Tu gagnes aussi des kinahs, la monnaie du jeu, pour acheter des choses dans la boutique.",
"Le plus important : l’XP ne vient que de tes vrais efforts. Les combats du jeu donnent des kinahs et des objets, jamais d’XP. Pour devenir fort dans le jeu, il faut devenir fort pour de vrai."
]
},
{
"id": "jour1",
"part": "start",
"icon": "footprints",
"t": "Ta première journée, pas à pas",
"p": [
"1. Ouvre l’onglet « Statut ». Tu vois ta quête du jour : la séance prévue et tes objectifs de nourriture.",
"2. Va dans « Donjon ». C’est ta séance. Pour chaque exercice, fais tes séries, coche chaque série faite, écris le poids utilisé. Quand tous les exercices sont validés, la séance est réussie.",
"3. Va dans « Nutrition ». À chaque repas, ajoute ce que tu manges avec le poids en grammes. Les barres se remplissent. Le but : finir la journée avec les 4 barres dans le vert.",
"4. Toujours dans « Nutrition », note l’eau que tu bois et tes heures de sommeil : ce sont des bonus de kinahs.",
"5. Le soir, reviens sur « Statut » : si tout est vert, la quête est accomplie. Bravo, tu viens de faire ta première journée de Chasseur !",
"Astuce : lis aussi « Les règles de la quête » juste en dessous, pour savoir ce qui se passe si tu rates une journée."
],
"x": [
"4. Toujours dans « Nutrition », note l’eau que tu bois et tes heures de sommeil. Entre 2,5 et 3 litres d’eau : +75 kinahs. 8 heures de sommeil ou plus : +75 kinahs. Tes bonus de kinahs en % (Maison, équipement, puces) s’ajoutent aussi à ces primes."
]
},
{
"id": "onglets",
"part": "start",
"icon": "map",
"t": "Les 5 onglets de l’appli",
"p": [
"En bas de l’écran, il y a 5 onglets. Voici à quoi sert chacun.",
"Statut : ta fiche de héros. Niveau, rang, XP, kinahs, statistiques, quête du jour, quêtes de la semaine, ton personnage en 3D et le bouton pour entrer dans le monde ouvert.",
"Donjon : tes séances de musculation. La séance du jour, le minuteur de repos, le suivi de tes charges, tes records, tes défis et ton calendrier de l’année.",
"Nutrition : ce que tu manges. Le journal du jour, la base d’aliments, les repas types, les repas express, l’eau, le sommeil, la semaine alimentaire et l’aide pour faire tes courses.",
"Royaume : la partie jeu. Le Récit (l’histoire), le Conseil (parler aux personnages), les Expéditions (combats), la Maison (tes compagnons), l’Arsenal (ton équipement), la Boutique, l’Arène et le Codex (l’encyclopédie du jeu).",
"Réglages : ton programme, tes objectifs de nourriture, la pause, le mode souple, les rappels, la musique, la sauvegarde, l’installation de l’appli et ce guide.",
"En haut de l’écran : tes kinahs, ton prestige, la Salle de musique (♪) et le bouton « ? » qui ouvre ce guide."
],
"x": []
},
{
"id": "regles",
"part": "start",
"icon": "scale",
"t": "Les règles de la quête : récompenses et pénalités",
"p": [
"Un jour d’entraînement, la quête est réussie si ta séance est complète ET si tes 4 objectifs de nourriture sont atteints. Un jour de repos, seule la nourriture compte.",
"Ce que tu gagnes chaque jour : l’XP de la séance et de la nutrition (même partielle : 3 exercices sur 5, c’est déjà une partie de l’XP), autant de kinahs que d’XP de base, +100 kinahs si la quête est accomplie, +75 kinahs pour l’eau, +75 pour le sommeil, +60 pour un Repas d’élite.",
"Tu gagnes aussi des clés de Faille (pour les combats d’expédition) : +3 par quête accomplie, +1 par séance complète, +1 par journée de nourriture 4 sur 4.",
"Et du prestige : seuls le Donjon et la Nutrition en donnent (jusqu’à 60 points par jour). Il s’échange dans la Boutique du prestige.",
"Si tu rates ta quête (séance prévue pas finie, aucun repas noté, ou nourriture pas à 4 sur 4), le Système l’enregistre le lendemain : tu perds 40 points de prestige et 400 XP de prestige. Ton XP normale et tes kinahs ne baissent jamais.",
"Pour éviter une pénalité quand tu as besoin de souffler : mets le jeu en pause ou active le mode souple (voir la fiche « Pause, repos et mode souple »). Un sceau d’Ysolde (Boutique du prestige) peut aussi absorber une pénalité."
],
"x": [
"Détail : la pénalité est réduite d’un tiers si Ysolde est dans ta Maison, et encore réduite par les bonus de « garde » (jusqu’à −60 %). Les pénalités sont listées dans le « Registre des pénalités ». Le Système ne regarde que les 7 derniers jours au moment où tu ouvres l’appli.",
"Tous les bonus en % (Maison, équipement, puces, Dame Odile +10 %, Gaspard +30 kinahs par quête) s’appliquent sur les kinahs de la journée, primes comprises.",
"La séance complète et la nutrition complète rapportent chacune au moins autant d’XP que ta meilleure journée d’arène. Exemple : si ton record est de 4 000 XP en une journée d’arène, la séance rapporte 4 000 XP et la nutrition 4 000 XP, soit 8 000 XP pour les deux. Une séance ou une nutrition partielle rapporte la même proportion.",
"Ce record ne redescend pas les jours où tu ne vas pas à l’arène. Il ne s’applique qu’à partir du jour où tu l’as atteint. Les kinahs de la séance et de la nutrition gardent leur barème habituel.",
"Prestige : seuls le Donjon et la Nutrition en donnent (jusqu’à 60 points par jour, et autant d’XP de prestige que d’XP de base). Il s’affiche en haut à côté des kinahs, et son niveau dans le Statut. Les pénalités retirent maintenant 40 points et 400 XP de prestige, et plus rien d’autre. Les points se dépensent dans la Boutique du prestige (Royaume → Boutique → Prestige, ou toucher le compteur en haut) : sceaux d’Ysolde qui absorbent une pénalité, titres, aura, ailes, lettres inédites, skin d’arme et armure De toute éternité au choix."
]
},
{
"id": "muscu",
"part": "muscu",
"icon": "dumbbell",
"t": "La musculation expliquée simplement",
"p": [
"Un exercice, c’est un mouvement : par exemple le développé couché (tu pousses une barre allongé sur un banc) ou le squat (tu t’accroupis et tu te relèves avec un poids).",
"Une répétition (on dit « rép »), c’est faire le mouvement une fois : descendre puis remonter. Une série, c’est un paquet de répétitions à la suite, sans t’arrêter. Exemple : « 3 × 10 » veut dire 3 séries de 10 répétitions.",
"Entre deux séries, tu te reposes. En général 1 à 3 minutes. Plus l’exercice est lourd, plus tu te reposes longtemps.",
"Le bon poids : à la fin de ta série, les 1 ou 2 dernières répétitions doivent être difficiles, mais tu dois pouvoir les faire proprement. Si tu dois tordre ton corps pour finir, c’est trop lourd.",
"Le bon effort : les 3 ou 4 dernières répétitions doivent être dures, mais le mouvement doit rester propre. Pas besoin d’aller jusqu’à ne plus pouvoir bouger.",
"Échauffe-toi toujours : 5 minutes de marche ou de vélo, puis une ou deux séries très légères du premier exercice.",
"La technique d’abord, le poids ensuite. Si tu ne connais pas un mouvement, regarde une vidéo et commence très léger, même avec une barre vide.",
"Le muscle grandit pendant le repos, pas pendant la séance. Dormir et manger assez de protéines, c’est aussi de l’entraînement.",
"Si tu as une douleur dans une articulation (pas une simple fatigue musculaire), arrête l’exercice. Si elle revient, parles-en à un médecin ou un kiné.",
"Si tu débutes, commence léger, demande au besoin à un coach de la salle de te montrer le mouvement, et soigne surtout ta technique. Le sommeil et les repas comptent autant que la séance."
],
"x": []
},
{
"id": "progression",
"part": "muscu",
"icon": "trending-up",
"t": "Progresser : la double progression",
"p": [
"L’appli te donne une fourchette de répétitions, par exemple 8 à 12.",
"Étape 1 : choisis un poids avec lequel tu fais 8 répétitions propres.",
"Étape 2 : à chaque séance, essaie de faire une répétition de plus.",
"Étape 3 : quand tu arrives en haut de la fourchette (12) sur toutes tes séries, ajoute un peu de poids (1 à 2 kg) et repars à 8.",
"Exemple : semaine 1, 50 kg, 12/11/10. Semaine 2, 50 kg, 13/12/11. Semaine 3, 50 kg, 15/14/12. Semaine 4, 52 kg, 12/11/10. C’est simple, et ça marche.",
"Ce tableau est rappelé dans le Donjon, dans « Règles du Système »."
],
"x": []
},
{
"id": "donjon",
"part": "muscu",
"icon": "swords",
"t": "Le Donjon : faire ta séance",
"p": [
"Le Donjon montre la séance du jour : chaque exercice avec ses séries, ses répétitions et son temps de repos.",
"Coche chaque série dès qu’elle est faite (ce sont les « vraies séries »). Le minuteur de repos se lance tout seul avec la pause prévue pour l’exercice. Encore essoufflé ? Prends plus de temps.",
"Écris le poids utilisé et, si tu veux, le nombre de répétitions faites. La prochaine fois, l’appli te rappellera ce que tu as fait.",
"Quand tous les exercices sont validés, un résumé de fin de séance s’affiche, avec tes records battus (★).",
"Un jour sans séance prévue est un jour de repos : ta quête ce jour-là, c’est seulement la nourriture."
],
"x": [
"Le Donjon montre la séance du jour. Chaque exercice a ses séries, ses répétitions et son temps de repos. Écris le poids utilisé : la prochaine fois, l’appli te le rappellera.",
"Pour ajouter un exercice facilement, ouvre une séance et appuie sur « Bibliothèque ». Les exercices y sont rangés par muscle : dos, pectoraux, triceps, biceps, épaules, cuisses, fessiers. Il y en a 7 par muscle, choisis parce qu’ils sont simples et efficaces."
]
},
{
"id": "programme",
"part": "muscu",
"icon": "list-checks",
"t": "Ton programme d’entraînement",
"p": [
"Ton programme, c’est la liste de tes séances et le jour où tombe chacune. Il se règle dans « Réglages → Programme », et le Donjon a aussi un bouton « Programme sur mesure ».",
"Le plus simple : « Programme sur mesure ». Tu choisis ton objectif (Galbe des fessiers et cuisses, Masse « Push / Pull / Legs », Force, ou Remise en forme), ton nombre de jours de salle (2 à 6), ton niveau (débutant ou confirmé) et si tu veux travailler les pectoraux. Le Système choisit les exercices et vérifie que chaque muscle a 48 h de repos.",
"Tu peux aussi partir d’un modèle tout prêt, ou tout faire toi-même : créer des séances, choisir les jours, régler séries et répétitions.",
"Pour ajouter un exercice, ouvre une séance et appuie sur « Bibliothèque » : les exercices y sont rangés par muscle (dos, pectoraux, triceps, biceps, épaules, cuisses, fessiers), 7 par muscle, choisis parce qu’ils sont simples et efficaces.",
"Chaque modification est gardée dans « Historique du programme » (Réglages) : tu peux voir ce qui a changé et quand."
],
"x": [
"Pour changer ton programme : va dans « Réglages → Programme ». Tu peux choisir un programme d’exemple : le programme d’origine (PPL 5 jours), un programme Jambes (3 séances par semaine) ou un programme Fessiers (5 séances par semaine).",
"Tu peux aussi tout faire toi-même : créer des séances, choisir quelle séance tombe quel jour de la semaine, régler les séries et les répétitions de chaque exercice."
]
},
{
"id": "suivi",
"part": "muscu",
"icon": "trending-up",
"t": "Suivre tes progrès",
"p": [
"Suivi des charges (en bas du Donjon) : pour chaque exercice, ta dernière charge, ton record (★), ta progression depuis le début et tes 10 dernières séances.",
"1RM estimé : le poids que tu pourrais soulever une seule fois, calculé à partir de tes séries (formule d’Epley). Tu n’as jamais besoin de le tester pour de vrai !",
"Charges de travail : à partir de ton 1RM estimé, l’appli te propose le poids à utiliser selon le nombre de répétitions.",
"Défis personnels (Donjon) : choisis un exercice et un objectif (par exemple 60 kg au développé couché). L’appli suit ta progression et estime en combien de semaines tu y arriveras.",
"Ton année d’entraînement (Statut) : un calendrier avec une case par jour, plus ou moins colorée selon le nombre de séries faites.",
"Progression (Statut) : ton XP, ta régularité et ton poids sur plusieurs semaines. Note ton poids du jour pour voir la courbe.",
"Semaine de décharge : après environ 6 semaines d’entraînement d’affilée, le Système te propose une semaine plus légère pour que ton corps récupère. Ce n’est pas de la paresse : c’est comme ça qu’on progresse longtemps."
],
"x": [
"En bas du Donjon, « Suivi des charges » garde la charge notée à chaque séance, exercice par exercice : dernière charge, record (★), progression depuis le début et historique des 10 dernières séances."
]
},
{
"id": "nutri",
"part": "nutri",
"icon": "apple",
"t": "La nutrition expliquée simplement",
"p": [
"Les calories (kcal), c’est l’énergie que tu manges. Pour prendre du muscle, on mange un peu plus que ce qu’on dépense. Pour perdre du gras, un peu moins.",
"Les protéines construisent et réparent les muscles. On en trouve dans la viande, le poisson, les œufs, le fromage blanc, le yaourt grec, les lentilles, le tofu.",
"Les glucides donnent de l’énergie pour l’entraînement : riz, pâtes, pain, pommes de terre, flocons d’avoine, fruits.",
"Les lipides (les graisses) sont utiles aussi, en quantité raisonnable : huile d’olive, beurre de cacahuète, avocat, noix, poissons gras.",
"Les 4 objectifs de l’appli : les calories (kcal), les protéines (P), les glucides (G) et les lipides (L). On les appelle les « macros ».",
"Pour bien compter, pèse tes aliments avec une petite balance de cuisine, au moins les premières semaines. Après, tu sauras à l’œil.",
"Tu n’es pas obligé de manger matin, midi et soir. Tu peux faire 1, 2, 3, 4 repas ou plus : ce qui compte, c’est d’atteindre tes macros à la fin de la journée.",
"Si tu as un rapport difficile avec la nourriture, ou un problème de santé, demande conseil à un médecin ou un diététicien avant de suivre des chiffres."
],
"x": []
},
{
"id": "journal",
"part": "nutri",
"icon": "utensils",
"t": "Noter ce que tu manges",
"p": [
"Dans « Nutrition », appuie sur « Ajouter » et cherche ton aliment. Indique le poids en grammes : l’appli calcule tout.",
"Certains aliments se comptent à l’unité (un œuf, une banane, une tranche de pain) : l’appli connaît le poids d’une unité.",
"Ton aliment n’existe pas ? Crée-le : son nom et ses valeurs pour 100 g (elles sont sur l’étiquette). Tu peux aussi indiquer son temps de préparation. Il sera gardé pour la prochaine fois.",
"Les barres de couleur montrent où tu en es pour chaque objectif. Vert : c’est bon.",
"Repas types : enregistre un repas que tu manges souvent (par exemple ton petit-déjeuner) pour l’ajouter en un geste. Tu peux aussi créer un repas type à partir du journal du jour.",
"Il te manque des protéines ou des calories le soir ? Le Système propose des aliments pour combler ce qui reste.",
"Semaine alimentaire (en bas) : ce que tu as mangé chaque jour de la semaine. Tu peux reprendre un aliment ou une journée entière en un geste."
],
"x": [
"En bas de la Nutrition, « Semaine alimentaire » montre ce que tu as mangé chaque jour de la semaine. Tu peux reprendre un aliment ou toute une journée en un geste. Le bilan des macros de la semaine (kcal, protéines, glucides, lipides comparés à 7 fois l’objectif) s’affiche seulement quand les 7 jours sont renseignés."
]
},
{
"id": "objectifs",
"part": "nutri",
"icon": "target",
"t": "Régler tes objectifs",
"p": [
"Tes objectifs se règlent dans « Réglages → Objectifs nutritionnels » : calories, protéines, glucides, lipides.",
"Chaque objectif a un type : « Cible » (il faut être proche du chiffre, avec un écart en % que tu choisis), « Minimum » (au moins ce chiffre) ou « Maximum » (pas plus que ce chiffre).",
"Jours d’entraînement et de repos (facultatif) : plus de glucides les jours de séance pour avoir de l’énergie, un peu moins les jours de repos. Tu choisis l’écart en %. Si tu coches « garder la même semaine », le total de la semaine reste le même.",
"Si tu ne sais pas quoi mettre, demande à Pernos dans le Conseil, ou à un professionnel de santé."
],
"x": [
"Les objectifs se règlent dans « Réglages → Nutrition ». Chaque objectif a un type : « Cible » (il faut être proche du chiffre, avec un écart en % que tu choisis, jusqu’à ±250 %), « Minimum » (au moins ce chiffre), « Maximum » (pas plus que ce chiffre). Pour les protéines seulement, il existe « Cible personnalisée » : tu choisis l’écart en dessous et l’écart au-dessus séparément, par exemple −5 % et +80 %."
]
},
{
"id": "proteines",
"part": "nutri",
"icon": "zap",
"t": "Les protéines malignes et le Repas d’élite",
"p": [
"Densité protéique : c’est le nombre de grammes de protéines pour 100 kcal. Plus il est haut, plus l’aliment te donne de protéines sans trop de calories. Chaque aliment a un petit badge, par exemple « 9,3 g P/100 kcal ».",
"Repères : à partir de 8, c’est excellent (blanc de poulet, thon, skyr, blanc d’œuf). Entre 4 et 8, c’est bien. En dessous de 4, l’aliment apporte surtout de l’énergie (pâtes, riz, huile).",
"Le coût de 100 g de protéines : l’appli calcule combien te coûtent 100 g de protéines avec chaque aliment. Pratique pour bien manger sans se ruiner.",
"Dans la recherche, deux tris : « Plus protéiné » et « Protéine la moins chère ».",
"Repas d’élite : une journée où ta densité protéique est d’au moins 8 g pour 100 kcal, en mangeant au moins 85 % de tes calories. Récompense : +60 kinahs. Il y a des trophées pour 3, 7 et 30 jours d’élite.",
"Le soir, si ta journée n’est pas encore d’élite, le Système te propose des idées pour y arriver. Tu peux aussi activer un rappel à l’heure de ton choix.",
"Optimiseur : sur un repas type ou sur ton journal, il remplace des aliments par d’autres de la même famille, plus protéinés, pour les mêmes calories. Tu acceptes ou non chaque changement.",
"Un graphique montre ta densité protéique semaine par semaine."
],
"x": []
},
{
"id": "prefs",
"part": "nutri",
"icon": "heart",
"t": "Tes préférences et les repas express",
"p": [
"Dans « Mes préférences alimentaires », dis au Système ce que tu manges ou pas : régimes (sans porc, sans bœuf, végétarien, végétalien, sans produits laitiers, sans gluten, sans arachide…), aliments exclus et aliments aimés.",
"Sur la fiche d’un aliment : boutons « J’aime » et « Exclure ».",
"« Ne me proposer que mes favoris » : le Système ne propose plus que ce que tu aimes.",
"Mode « Express » : seulement des aliments prêts vite, 1 à 3 minutes au micro-ondes ou à la poêle, ou à manger tels quels (badge ⚡). Parfait si tu n’aimes pas cuisiner.",
"Repas express tout faits (dans Repas types) : 15 repas de 5 minutes au plus, riches en protéines, filtrés selon ton régime. Ajoute-les au journal ou garde-les comme repas type.",
"Le Système tient compte de tes préférences partout : suggestions, optimiseur, idées du soir, courses.",
"Dans la recherche, taper « thon » ou « wrap » montre aussi les repas qui en contiennent."
],
"x": []
},
{
"id": "courses",
"part": "nutri",
"icon": "shopping-cart",
"t": "Préparer tes courses",
"p": [
"« Préparer mes courses » (Nutrition) t’aide à organiser ta semaine et te donne la liste de courses.",
"1. Mes repas : pour chaque moment de la journée (matin, midi, soir, collations), crée un ou plusieurs menus (A, B, C…). Laisse les quantités sur « auto » : le Système calcule les grammes pour atteindre tes objectifs. Une quantité que tu écris toi-même reste fixe (par exemple 5 g de créatine).",
"2. Ma semaine : choisis quel menu tu manges chaque jour.",
"3. Grammages calculés : jour par jour, les grammes de chaque aliment et si le jour atteint tes objectifs (✓).",
"4. Qu’as-tu déjà à la maison ? Coche ce qu’il te reste : c’est retiré de la liste.",
"5. Budget : l’appli estime le prix de ta semaine (les prix se modifient) et propose des économies.",
"Ensuite : la liste de courses, à partager ou télécharger, pour 1 semaine, 2, 3 ou un mois.",
"Si un aliment que tu as exclu se trouve dans ton plan, l’appli te le signale et propose des remplaçants."
],
"x": []
},
{
"id": "express-semaine",
"part": "nutri",
"icon": "calendar-days",
"t": "Semaine express, profils et partage",
"p": [
"Semaine express automatique : d’un geste, le Système remplit tes menus avec des repas express adaptés à tes objectifs et à tes goûts.",
"Semaine express à la carte : c’est toi qui choisis. D’abord « Combien de repas par jour ? » (1, 2, 3, 4, 5 ou 6 et plus) et lesquels (matin, midi, soir, collations). Puis les repas de chaque moment : ils alternent d’un jour à l’autre (A, B, C…). Un aperçu montre combien de jours atteignent tes objectifs, les calories par repas et le prix de la semaine.",
"Moins de repas = des portions plus grosses. C’est ton choix : l’important, ce sont les macros.",
"Profils de repas : sauvegarde ta sélection avec un nom (par exemple « Semaine 2 repas »). Jusqu’à 8 profils. Un toucher les recharge, dans la fenêtre ou directement dans « Préparer mes courses ».",
"Selon mon programme : choisis un profil pour les jours de séance et un pour les jours de repos (par exemple 4 repas quand tu t’entraînes, 2 quand tu te reposes). Si tu changes ton planning d’entraînement, le plan suit tout seul.",
"Partager un profil : le bouton Partager crée un lien et un code (« ER1.… ») à envoyer à un ami. En ouvrant le lien, ou en collant le code dans « Importer », ton ami ajoute ta semaine type. Les grammes sont recalculés pour SES objectifs."
],
"x": []
},
{
"id": "eau",
"part": "nutri",
"icon": "droplets",
"t": "Eau et sommeil",
"p": [
"Note chaque jour l’eau que tu bois (en litres) et tes heures de sommeil, en bas de « Nutrition ».",
"Entre 2,5 et 3 litres d’eau : +75 kinahs. 8 heures de sommeil ou plus : +75 kinahs.",
"Ce ne sont pas des obligations de la quête : ce sont des bonus. Mais bien dormir et bien boire, c’est aussi de l’entraînement : c’est pendant le sommeil que le muscle se reconstruit.",
"Il existe aussi des quêtes de la semaine sur l’eau et le sommeil."
],
"x": []
},
{
"id": "aides",
"part": "aides",
"icon": "sparkles",
"t": "Toutes les aides du Système",
"p": [
"Quêtes de la semaine (Statut) : trois objectifs réels, renouvelés chaque lundi (par exemple « Terminer 3 séances complètes », « Boire assez d’eau 5 jours », « Battre 1 record »). Récompense : des kinahs et des matériaux.",
"Rappel du soir (Réglages) : une notification si ta quête du jour n’est pas encore accomplie, à l’heure que tu choisis.",
"Rappel Repas d’élite : une notification le soir si ta journée n’est pas encore d’élite.",
"Rapport de la semaine : chaque lundi, le bilan de ta semaine passée (séances, nourriture, XP). Tu peux le rouvrir dans les Réglages.",
"Bilan du mois : ton poids, tes 1RM, ta régularité, tes trophées, et « Nutrition du mois » (densité protéique, Repas d’élite, jours 4 sur 4, coût).",
"Conseil du Système : à la fin du bilan du mois, des conseils concrets (par exemple un repas type à améliorer). Un bouton les applique, un autre les annule.",
"Profil du Chasseur (Donjon, sous les défis) : une belle image de ton héros (rang, classe, records, trophées) à partager.",
"Export tableur (Réglages → Sauvegarde) : ton entraînement et ton journal quotidien dans des fichiers .csv qui s’ouvrent dans Excel.",
"Pernos et Daminu dans le Conseil : pose-leur tes questions (voir la fiche « Parler aux personnages »).",
"Quiz du Chasseur (Statut) : chaque jour, 3 questions tirées de ce guide. +50 kinahs par bonne réponse, +100 si tout est juste. Après chaque réponse, une explication et un lien vers la fiche du guide.",
"Réviser un thème (carte du quiz ou haut du guide) : 10 questions sur un seul thème (Nutrition, Musculation, Règles et aides, Héros et combats, Histoire, Monde ouvert), autant de fois que tu veux. Un sans-faute 10/10 rapporte 200 kinahs, une fois par jour et par thème.",
"Trophées du savoir : « Apprenti érudit » (7 jours de quiz), « Érudit du Système » (30 jours) et « Mémoire de Daminu » (chaque question réussie au moins une fois). Chacun donne son titre.",
"Astuce du jour (en haut de Statut) : une phrase de ce guide, avec un lien vers sa fiche. « une autre » en affiche une nouvelle.",
"Fiches lues : chaque fiche du guide que tu ouvres reçoit une coche verte, et le haut du guide compte tes fiches lues (par partie aussi). Quand tu as ouvert toutes les fiches, tu gagnes 500 kinahs, une seule fois.",
"Visite guidée : au premier lancement, des bulles présentent chaque onglet. Pour la revoir : Réglages → « Revoir la visite guidée », ou le bouton en haut de ce guide."
],
"x": []
},
{
"id": "pause",
"part": "aides",
"icon": "pause",
"t": "Pause, repos et mode souple",
"p": [
"Le repos fait partie de l’entraînement. Dans « Réglages → Pause », tu peux mettre le jeu en pause pour aujourd’hui, pour le week-end, pour 7 ou 14 jours, ou pour les dates que tu veux.",
"Pendant une pause, pas de pénalité et ta série de jours n’est pas cassée. Si tu fais quand même du sport ou si tu notes tes repas, tu gagnes quand même ton XP et tes kinahs.",
"Le mode souple (Réglages → Mode souple, facultatif) : les jours sans séance obligatoire (seulement le week-end, ou tous les jours de repos, au choix), tu manges plus librement. Si tu notes tes repas et atteins tes macros, tu gagnes les récompenses habituelles. Sinon tu ne gagnes rien, mais tu ne perds rien et ta série continue.",
"Malade, blessé, en vacances, en période d’examens ? Mets le jeu en pause sans hésiter. Ce jeu est fait pour t’aider, pas pour te stresser."
],
"x": []
},
{
"id": "conseil",
"part": "aides",
"icon": "messages-square",
"t": "Parler aux personnages (le Conseil)",
"p": [
"Dans Royaume → Conseil, tu peux discuter avec des personnages animés par une intelligence artificielle.",
"Pernos, ton mentor : un vieux maître d’armes. Il te donne de vrais conseils de musculation, de nutrition, de motivation et de récupération, en regardant tes vraies données (séances, charges, repas, eau, sommeil).",
"Daminu, l’Arbre séculaire : il connaît TOUT. L’histoire, les secrets du lore, toutes les règles du jeu et tout ce guide. Pose-lui n’importe quelle question : « Comment marche le Repas d’élite ? », « Que veut dire ce verset ? », « Comment obtenir telle fin ? ». S’il s’agit d’un secret de l’histoire que tu n’as pas encore découvert, il te prévient d’abord et te demande si tu veux vraiment savoir.",
"Les membres de ta Maison : une fois recrutés, tu peux leur parler. Chacun a sa personnalité et son histoire.",
"Il faut une clé personnelle (une clé API Anthropic) : suis les 4 étapes dans « Réglages → Discussion IA ». Les messages utilisent les crédits de ton compte.",
"Depuis ce guide, le bouton « Demander à Daminu » t’emmène directement vers lui.",
"Les personnages donnent des conseils généraux : pour une douleur, une blessure ou un souci de santé, parles-en à un médecin ou à un kiné."
],
"x": [
"Conseil : discute avec Pernos (ton coach de sport et de nutrition), Daminu (il connaît toute l’histoire et toutes les règles du jeu) et les membres de ta Maison. Il faut une clé personnelle : suis les 4 étapes dans « Réglages → Discussion IA »."
]
},
{
"id": "save",
"part": "aides",
"icon": "hard-drive",
"t": "Sauvegarde et installation",
"p": [
"Tout est enregistré dans ton navigateur, sur ton appareil. Pense à exporter une sauvegarde de temps en temps dans « Réglages → Sauvegarde » (bouton « Fichier .json »), surtout avant de changer de téléphone.",
"Tu peux installer l’appli comme une vraie application : sur Android ou un ordinateur, avec le bouton « Installer » ; sur iPhone, avec Safari → Partager → « Sur l’écran d’accueil ».",
"Tes données restent sur ton appareil : rien n’est envoyé ailleurs (sauf les messages que tu écris aux personnages du Conseil, envoyés à l’intelligence artificielle)."
],
"x": []
},
{
"id": "stats",
"part": "heros",
"icon": "chart-column",
"t": "Niveaux, rangs et statistiques",
"p": [
"Ton niveau monte avec ton XP. Chaque niveau te donne des points de statistiques à placer dans l’onglet « Statut ».",
"Les rangs : E (niveau 1), D (10), C (20), B (30), A (40), S (50), Nation (60), puis Divin à partir du niveau 65. Le niveau maximum est 999.",
"Force : la puissance de tes coups. Agilité : tes coups critiques et ton esquive. Endurance : tes points de vie et ta défense. Intelligence : +0,25 % d’XP et de kinahs par point.",
"Pour placer tes points : écris le nombre à côté d’une statistique et touche +. Tu t’es trompé ? La flèche qui tourne te rend tous tes points, gratuitement, autant de fois que tu veux.",
"Pas envie de calculer ? Le bouton « Répartir pour le plus de dégâts » ou l’optimisation automatique le font pour toi.",
"Ta séance fait monter ta Force, ton Agilité ou ton Endurance (selon la séance) ; ta nutrition fait monter ton Intelligence."
],
"x": [
"Chaque niveau te donne des points à placer dans tes statistiques, dans l’onglet « Statut » : 3 par niveau au rang E, 6 au rang D, 9 au C, 12 au B, 15 au A et 18 au S. Tes bonus d’XP en % (Intelligence, puces, monture, trophées…) s’appliquent à toute l’XP gagnée : séance et nutrition.",
"Force : la puissance de tes coups, physiques ou magiques. Plus de Force, plus de dégâts.",
"Endurance : tes points de vie (10 par point), ta défense (1 par point) et ta ténacité. Plus d’Endurance, tu tiens plus longtemps.",
"Agilité : tes coups critiques (plus souvent, et plus forts) et ton esquive.",
"Intelligence : +0,25 % d’XP et de kinahs gagnés par point. Utile pour progresser plus vite.",
"Niveaux et rangs : la courbe suit Aion Classic. Rang E du niveau 1 à 10, D de 10 à 20, C de 20 à 30, B de 30 à 40, A de 40 à 50, S de 50 à 60, Nation (badge N) de 60 à 65, puis Divin (badge Ω, « Monarque · Rang Divin ») à partir de 65. Chaque niveau demande de plus en plus d’XP (2,75 milliards au total pour le 65), et au-delà la hausse continue jusqu’au niveau 999, qui remplace le numéro par le titre « Au-delà de l’Échelle ». Ta puissance (points de statistiques, multiplicateur) se calcule sur ton XP totale : changer de courbe ne t’a rien retiré, et les points arrivent avec l’XP, même entre deux niveaux.",
"Répartir ses points pour le plus de dégâts : seules la Force et l’Agilité comptent. La Force donne l’Attaque (1,1 par point) ; l’Agilité donne le critique (0,18 % par point, plafonné à 50 % au total) et la force des critiques (+0,4 % par point, sans plafond). L’Endurance donne des PV et de la Défense, l’Intelligence des gains d’XP et de kinahs : rien pour les dégâts. La règle : 1) tout en Force au début ; 2) quand la Force dépasse environ 400, monte l’Agilité jusqu’au plafond de critique (environ 195 d’Agilité avec une dague, 220 avec les autres armes, moins avec des puces Critique) ; 3) ensuite, garde la Force au-dessus de l’Agilité d’un écart fixe et monte les deux au même rythme : 820 avec une dague, 770 avec épée, masse ou pistolet, 700 avec espadon, guisarme, bâton, arc ou anneaux, 620 avec orbe, grimoire, répercuteur, harpe ou lame-clé. Le bouton « Répartir pour le plus de dégâts », dans le Statut, fait ce calcul exactement avec ton arme, tes puces, tes cosmétiques et ta monture.",
"Points de statistiques : dans le Statut, écris le nombre de points voulu à côté de la statistique, puis touche + (ou Entrée) : tout est attribué d’un coup.",
"Puissance de combat (Statut, classement du Codex, barre de l’ennemi) : une seule échelle pour tout l’univers, la vague d’arène la plus haute que l’on tient. Elle ne mesure que ce qui décide d’un combat : les dégâts par seconde (attaques par seconde, part des PV de la cible retirée à chaque attaque, exécution), les coups critiques, la vitesse d’attaque et la résistance (PV, ténacité, esquive). La carte du Statut affiche aussi le DPS : les dégâts bruts par seconde (Attaque × critique moyen × attaques par seconde) et la part des PV d’une cible retirée chaque seconde. Aux vagues hautes, les PV ennemis sont si grands que seule cette part compte : la Force n’y change presque plus rien, l’Agilité plafonne vite (critique 50 %, esquive 30 %), et l’Endurance fait la ténacité (armure × (0,9 + 1,5 × Endurance / (Endurance + 20 × niveau + 200))). Pour monter sa puissance : optimiseur → « Puissance de combat »."
]
},
{
"id": "classes",
"part": "heros",
"icon": "shield",
"t": "Les 12 classes",
"p": [
"Ta classe, c’est ton style de combat. Tu la choisis au début et tu peux en changer.",
"Gladiateur : grosse arme à deux mains, coups de zone (bonus de Force). Templier : le tank, bouclier et armure (Endurance). Assassin : deux lames très rapides, frappe dans le dos (Agilité). Rôdeur : arc et pièges, attaque de loin (Agilité).",
"Sorcier : magie de destruction, sorts lents mais très puissants (Intelligence). Spiritualiste : invoque des esprits (Intelligence). Clerc : soigne et protège (Endurance). Aède : chante en frappant (Force).",
"Pistolero : deux pistolets ou un canon à éther (Agilité). Éthertech : pilote une armure mécanique, le Mecha (Force). Barde : la musique comme arme (Intelligence). Peintre : peint le champ de bataille (Agilité).",
"Les plus fortes en dégâts : Assassin, Gladiateur, Sorcier. Mais toutes les classes peuvent tout faire : choisis celle qui te plaît !"
],
"x": [
"Douze classes, douze façons de jouer. Templier : le tank, garde permanente et bouclier qui bloque, il attire l’ennemi à lui (Capture), le jette à terre et brise son armure. Gladiateur : grands coups de zone, l’ennemi tombe sur un coup critique, enchaînement de trois coups, posture de rage. Rôdeur : arc uniquement (plus de double lame), pièges posés au sol (enracinent, ralentissent, font taire), tir de précision toujours critique, camouflage court. Assassin : lames très rapides qui gravent des runes sur la cible (5 au plus) ; Embuscade le place dans le dos de la cible et étourdit tout le groupe autour, puis le même bouton devient Balayage (tout le monde à terre) ; Frappe runique étourdit le groupe trois fois, puis le même bouton devient Explosion de runes (étourdit d’autant plus longtemps qu’il y a de runes) ; frapper de dos donne +25 % de chance de critique et des critiques plus lourds ; longue dissimulation dont le premier coup frappe triple. Sorcier : incantations lentes et lourdes (tu avances au ralenti pendant le sort), Sommeil, Racines de glace, Métamorphose en arbre, Météore. Spiritualiste : dégâts qui durent, quatre esprits géants à tour de rôle (Feu, Terre qui encaisse, Vent, Eau qui te soigne), Peur, Absorption. Clerc : soins instantanés et continus, grande guérison à incanter sans bouger, paralysie, et une résurrection toutes les 90 secondes. Aède : mantra permanent (attaque +10 %, PV qui remontent), bâton au corps à corps, Jugement inéluctable qui étourdit à distance, chant qui augmente tes critiques et ralentit les gestes ennemis. Pistolero : tir en courant, balles à ricochets, Canon magique, tir entravant, saut de recul. Éthertech : il invoque un Mecha et monte dedans ; le Mecha frappe fort et encaisse à sa place pendant 20 secondes, avec grappin et champ d’entrave. Barde : chaque note s’accumule sur la cible et la blesse en continu (5 au plus), l’Accord final les fait éclater, Berceuse endort, Mélodie de vie soigne et remplit la jauge. Peintre : mi-distance, un coup de sangle sur trois qui te fige un instant, Marque de couleur (la cible subit +35 %), Lien gravitationnel qui attire et immobilise, Toile d’absorption.",
"Puissance des classes (dégâts sur 30 secondes contre une cible ; cet ordre vaut à tous les niveaux, car la part en % des PV se compte à la seconde : 2 × la puissance de classe par seconde, plus la vitesse de la ceinture, quelle que soit l’arme) : Assassin 110 %, Gladiateur 109 %, Sorcier 108 %, Pistolero 99 %, Rôdeur 98 %, Spiritualiste 97 %, Barde et Peintre 95 %, toutes les autres classes 90 %. L’Assassin, le Gladiateur et le Sorcier frappent par gros coups soudains capables d’effacer un groupe : l’Assassin avec Embuscade, Balayage, Explosion de runes et sa sortie de Dissimulation (×4) ; le Gladiateur avec Enchaînement (trois coups tournoyants de zone) et Onde entravante ; le Sorcier avec Racines de glace et Météore, au prix d’incantations lentes. Leurs ultimes sont 35 à 40 % plus forts. Le Spiritualiste empoisonne : une grande partie de ses dégâts arrive sur la durée. Pour l’assassin, la meilleure combinaison est la dague en main droite et l’épée en main gauche ; deux dagues ou épée et dague : 95 % de celle-ci ; deux épées : 93 %. Dans les combats du Système (au tour par tour), les dégâts suivent les mêmes pourcentages. Au corps à corps, chaque coup de base qui touche te rend des PV.",
"Sorcier : temps d’incantation longs, à la manière d’Aion, et des sorts d’autant plus lourds. Flèche de feu (attaque de base) 2 s, Sommeil 2 s, Chaîne de glace 2 s, Métamorphose 1,5 s, Feu de l’enfer (ultime) 4 s, Néant 3 s. Pendant l’incantation on avance au ralenti ; la vitesse d’incantation (ceinture) les raccourcit. Il reste la 3e classe en dégâts.",
"Rôdeur : ses coups critiques étourdissent l’ennemi (environ 1 s dans le monde ouvert, un tour au tour par tour).",
"Chaque classe a sa signature visuelle, inspirée d’Aion : tourbillons d’acier, fissures et rage rouge du gladiateur ; sceaux dorés, chaînes, ailes et barrières du templier ; toxines bleues et pourpres et rémanences de l’assassin ; flèches de feu, de givre et de foudre et runes de pièges du rôdeur ; cercles runiques et explosions élémentaires du sorcier ; esprits immenses, fumées et mains fantomatiques du spiritualiste ; vagues harmoniques et bannières de l’aède ; rayons du ciel, pétales et dômes du clerc ; pigments, cadres et calligraphie du peintre ; traînées d’éther et bras chauffés au rouge du pistolero ; vapeur, missiles, lasers et boucliers hexagonaux de l’éthertech ; ondes arc-en-ciel, clés de sol et partitions du barde.",
"Les armes ont chacune leur caractère, repris d’Aion : vitesse, nombre de coups par attaque, critique de base, force des coups critiques et régularité des dégâts. Dague : très rapide (1,2), 1 coup, critique +10 %, critiques ×2,3, dégâts très réguliers. Épée : rapide (1,4), 2 coups, +5 %, ×2,1. Masse : 1,5, 2 coups, +1 %, ×2,1. Espadon : lent (2,4), 3 coups, +5 %, ×1,85, peut jeter à terre sur critique. Guisarme : très lente (2,8), 4 coups, +5 %, ×1,85, dégâts très variables, longue allonge, jette souvent à terre. Bâton : 2,0, 3 coups, +5 %, ×1,85, peut jeter à terre. Lame-clé : 2,4, 3 coups, +5 %, ×1,5, peut jeter à terre. Anneaux de peinture : 2,0, 2 coups, +5 %, ×1,85, portée 15 m. Arc : 2,4, 2 coups, +5 %, ×1,85, portée 25 m, repousse sur critique. Orbe : 2,2, 1 coup, ×1,5, portée 15 m, dégâts variables. Grimoire : 2,2, 1 coup, ×1,5, portée 25 m, dégâts réguliers. Pistolet : rapide (1,8), 1 coup, ×2,1, portée 15 m. Répercuteur (canon) : très lent (2,8), 1 coup, ×1,5, portée 25 m. Harpe : 2,4, 1 coup, ×1,5, portée 25 m. Chaque coup en plus du premier ajoute 10 % de l’attaque. Avec deux armes, la main gauche frappe aussi, aussi fort que la droite. Dans le monde ouvert, une attaque dure la vitesse de l’arme divisée par 6 (une dague : 0,2 seconde). Plafonds : critique 50 %, vitesse d’attaque +50 %, esquive 30 %, blocage 50 %. La fiche de chaque arme, dans l’Arsenal, rappelle ses chiffres. Dans les combats du Système (au tour par tour), l’arme compte aussi : critique de base, force des critiques, régularité, coups en plus sur l’attaque de base."
]
},
{
"id": "perso",
"part": "heros",
"icon": "user-pen",
"t": "Ton personnage en 3D",
"p": [
"Dans « Statut », le cadre « Personnage » montre ton héros en 3D, avec ton équipement. Fais-le tourner avec le doigt.",
"Créer / Modifier : tu choisis homme ou femme, la taille, la carrure, le visage, la coiffure, les couleurs… « Au hasard » propose un personnage tout fait. C’est gratuit et modifiable à tout moment.",
"Affichage : montre ou cache chaque élément (tenue, casque, armes, ailes, aura, titre). Un élément caché garde ses bonus.",
"Allure : choisis ta position d’attente (16 au choix : ninja, souverain, timide…) et ta façon de te déplacer (course, ninja, lévitation).",
"Tu peux aussi importer ton propre modèle 3D (fichier .vrm) : il reste sur ton appareil."
],
"x": [
"Ton personnage : dans l’onglet « Statut », le cadre « Personnage » montre ton héros en 3D. Fais-le tourner avec le doigt. Il porte ce que tu as équipé dans l’Arsenal (arme, bouclier, casque, plastron, jambières) par-dessus la tenue choisie dans Codex → Cosmétiques, avec ton aura. Le bouton « Armure visible / Tenue seule » cache ou montre l’armure ; « Dégainer » lui met l’arme en main. Le dessin est de style manga : aplats de couleur, trait de contour, grands yeux, mèches.",
"Création : « Créer » ou « Modifier » ouvre l’atelier. Tu choisis homme ou femme, puis tu règles la taille (de tout petit à immense), la carrure, les épaules, le torse, le tour de taille, les hanches, l’épaisseur des membres, la longueur des bras et des jambes, la tête, le visage (yeux, sourcils, nez, bouche, mâchoire), la coiffure, la barbe et les couleurs (peau, cheveux, yeux, lèvres). « Au hasard » propose un personnage tout fait. C’est gratuit et modifiable à tout moment. Les tenues ont une coupe différente pour l’homme et pour la femme.",
"Images : chaque objet a son illustration, dans l’Arsenal, la Boutique et le Codex : armes et armures (le dessin change avec la rareté), montures, instruments, demeures, tenues, accessoires, auras, puces et matériaux.",
"Affichage du personnage : dans sa fiche, bouton « Affichage ». Chaque élément s’affiche ou se masque : tenue, casque, plastron, jambières, bouclier, armes, skin d’arme, ailes, aura, titre. Un élément masqué garde tous ses bonus.",
"Positions d’attente et déplacement : dans l’atelier du personnage, onglet « Allure » (ou dans le Menu du monde), choisis ta position d’attente parmi seize (neutre, ninja, souverain, digne avec aura, humble, timide, main sur la hanche, détendu, guerrier, pensif, martial, recueilli, nonchalant, vigilant, élégant, impatient) et ta façon de te déplacer (course, ninja penché en avant, lévitation : le personnage vole un peu au-dessus du sol et de l’eau, sans bouger les jambes, avec une petite flamme rouge sous chaque pied).",
"Pseudo et titre : Statut → Personnage → Affichage, pour montrer ou cacher votre pseudo et votre titre au-dessus de votre personnage.",
"Titres : le titre porté s’affiche au-dessus de ton personnage, avec ton nom, dans sa fiche et dans le monde ouvert (il se masque avec « Affichage »)."
]
},
{
"id": "histoire",
"part": "lore",
"icon": "book-open",
"t": "L’histoire en bref (sans gâcher la surprise)",
"p": [
"Le monde : la ville de Vespérane. Depuis des années, des Failles s’ouvrent : des passages vers des donjons remplis de monstres. Des Chasseurs, classés du rang E (le plus faible) au rang S, y entrent pour les fermer. Ils sont regroupés dans l’Association des Chasseurs.",
"Toi : au début, tu es un Chasseur de rang E. Le plus faible. Celui qu’on appelle pour porter les sacs. Une nuit, dans la Faille sous l’ancienne gare, ton équipe t’abandonne et tu es en train de mourir.",
"Alors une lumière bleue apparaît : le Système. Il te dit que tu as rempli des conditions secrètes pour devenir un « Joueur ». Il te donne des quêtes, de l’expérience, des niveaux… et un pouvoir étrange : relever les ombres des morts.",
"Dès le premier chapitre, tu as un choix : commander les ombres, ou les laisser reposer. Tes choix, tout au long de l’histoire, changent qui tu deviens et la fin que tu obtiens.",
"Les grands ennemis sont les neuf Monarques : chacun est un désir bon (le pain, protéger, être aimé, ne pas souffrir…) devenu absolu, tellement poussé à l’extrême qu’il fait du mal. Chaque Monarque garde une clé. Au bout : la Porte, l’Architecte et l’Être absolu.",
"Tu ne seras pas seul : tu rencontres des personnages qui peuvent rejoindre ta Maison de l’Ombre, chacun avec son passé et ses blessures.",
"Chaque chapitre s’ouvre par un verset de la Bible. Le récit parle de force, de faiblesse, de pardon et de grâce : le héros, qui a toujours porté les autres, découvre peu à peu qu’il est lui-même porté. Daminu peut t’expliquer chaque verset."
],
"x": []
},
{
"id": "tomes",
"part": "lore",
"icon": "library",
"t": "Les 11 tomes",
"p": [
"L’histoire est découpée en tomes. Chaque chapitre s’ouvre à un certain niveau : plus tu t’entraînes, plus tu avances dans l’histoire.",
"Tome I « Le Livre de l’Ombre » : l’éveil du Joueur, la Porte et l’Architecte (prologue et 7 chapitres, niveaux 1 à 18, 12 fins).",
"Tome II « Le Pain de chaque jour » (Monarque des Crocs) · Tome III « Le Cœur de givre » (Monarque des Glaces) · Tome IV « Les Inutiles » (Monarque de la Peste) · Tome V « Mille visages » (Monarque des Murmures).",
"Tome VI « Le Septième Jour » (Monarque de Fer) · Tome VII « La Mer qui oublie » (Monarque des Abysses) · Tome VIII « Le Comte qui avait peur » (Monarque du Sang) · Tome IX « La Balance » (Monarque des Chaînes) · Tome X « Les Cendres d’avant » (Monarque des Cendres).",
"Tome XI « Celui qui porte les sacs » : l’Être absolu et les neuf clés (niveaux 58 à 65).",
"Dans quel ordre ? Les tomes II à X se passent entre les chapitres IV et VII du Tome I. Le Tome II s’ouvre au chapitre IV du Tome I, le III au chapitre V, le IV au chapitre VI, le V au chapitre VII ; ensuite chaque tome s’ouvre après une fin du précédent. Le Tome XI est la version longue de la descente vers la Porte.",
"Chaque tome terminé (quelle que soit la fin) donne des récompenses « De toute éternité », la rareté la plus haute du jeu."
],
"x": [
"Chapitres du Tome I : Prologue — L’Éveil (niv. 1) ; I — Les Mains vides (2) ; II — Le Gardien de mon frère (4) ; III — Le Chant sous la terre (6) ; IV — Les Comptes (9) ; V — L’Architecte (12) ; VI — Les Cendres (15) ; VII — La Porte (18). Ses 12 fins : A Le Monarque, B Cendres, C Le Gardien de mon frère, D Babel, E Le Dernier Ordre, F Le Grain de blé, G L’Oubli, H Celle qui attend, I Poussière, J Sans visage, K Le Désert, L Il y a plusieurs demeures.",
"Niveaux des tomes : II 10 à 18, III 14 à 22, IV 18 à 25, V 22 à 29, VI 26 à 33, VII 30 à 37, VIII 34 à 41, IX 42 à 49, X 50 à 57, XI 58 à 65. Chaque tome a 8 chapitres et 4 issues (A à D).",
"Les neuf Monarques (niveau de leur Faille) : Ruben Kask, Monarque des Crocs (20) ; Ilse Varga, des Glaces (25) ; Malachie Oste, de la Peste (30) ; Célestin Vey, des Murmures (35) ; Hadrien Coll, de Fer (40) ; Morgane Lys, des Abysses (45) ; Isaïe Dravo, du Sang (50) ; Oran Thule, des Chaînes (55) ; Abel Roch, des Cendres (60).",
"Rareté « De toute éternité » : au-dessus de l’Éternel, elle ne se vend nulle part ; elle se reçoit dans le récit, à la fin de chaque tome (quelle que soit la fin). Tomes I à III : casque, plastron, jambières. Tome IV : une arme de ta classe et la monture « Destrier d’avant le monde ». Tome V : la seconde arme ou le bouclier. Tome VI : un bijou ; tome VII : une ceinture. Tomes VI à XI : tenue, accessoire, aura, titre, skin d’arme et ailes ; le tome VIII donne aussi le « Dragon de l’origine », le tome XI la « Bête de toute éternité ». Chaque tome donne en plus une puce « De toute éternité » (+50 %). Chaque pièce, cosmétique ou monture de cette rareté portée donne +1 000 % à toutes les statistiques. La liste est dans Codex → Cosmétiques."
]
},
{
"id": "lire",
"part": "lore",
"icon": "scroll",
"t": "Lire le récit, faire des choix",
"p": [
"Royaume → Récit. Lis le passage, puis choisis. Certains choix mènent à des combats.",
"Tes choix comptent : ils changent la fin. Le Tome I a 12 fins, les autres tomes 4 issues chacun. Pour tout voir, il faut rejouer avec d’autres choix.",
"« Relire depuis le début » te fait relire ce que tu as déjà lu (sans changer tes choix). Le bouton « Aa » change la police, la taille du texte et le papier.",
"Lecture immersive : le texte s’écrit sous tes yeux, en plein écran, avec cinq ambiances. Touche l’écran pour avancer.",
"Hélène, l’archiviste (si elle est dans ta Maison), t’indique les conditions des fins. Daminu aussi, si tu lui demandes."
],
"x": [
"Récit : une histoire dont tu es le héros, découpée en tomes. Chaque chapitre s’ouvre à un certain niveau : plus tu t’entraînes, plus tu avances. Tes choix changent la fin. Le bouton « Relire depuis le début » te fait relire tout ce que tu as lu, sans pouvoir changer tes choix. Le bouton « Aa » change la police, la taille du texte et le papier (clair ou sombre). Le petit nombre en % en haut à droite montre ton avancée dans le tome.",
"Lecture immersive : dans le Récit, le bouton « Lecture immersive » ouvre le texte en plein écran. Il s’écrit sous tes yeux, paragraphe après paragraphe. Touche l’écran (ou Espace) pour finir le paragraphe puis passer au suivant ; ← revient en arrière. À la fin du passage, les choix apparaissent dans le même cadre. En haut : avance automatique, vitesse d’écriture, petit son de frappe et cinq ambiances (Système, Nuit, Sable, Parchemin, Céleste). Les combats se jouent dans la vue normale."
]
},
{
"id": "maison",
"part": "lore",
"icon": "users",
"t": "La Maison de l’Ombre (tes compagnons)",
"p": [
"Dans le récit, tu rencontres des personnages. Une fois rencontrés, tu peux les recruter dans ta Maison (Royaume → Maison) avec des kinahs.",
"Chacun t’apporte un bonus et t’écrit 3 lettres quand votre lien grandit (le lien monte avec tes quêtes accomplies). Leurs lettres racontent leur passé.",
"Mira, espionne : montre la faiblesse de chaque ennemi et tes chances de victoire. Théo Brasse, forgeron : −15 % sur les équipements et montures. Hélène Varenne, archiviste : indique les conditions des fins. Séraphine Roch, lame : +15 de puissance (Force).",
"Frère Anselme, aumônier : après une défaite, tu peux retenter un combat tout de suite. Nour, chantre : chaque quête accomplie compte double pour les liens. Kaël, éclaireur : +15 de puissance (Agilité). Dame Odile Fauré, intendante : +10 % de kinahs.",
"Yanis Okoro, stratège : +10 % de puissance en combat. Ysolde, gardienne : +15 de puissance (Endurance) et pénalités réduites. Gaspard Lenoir, alchimiste : +30 kinahs par quête accomplie. Zacharie, passeur : +3 de lien avec tous les membres.",
"Du plus puissant au moins puissant : Zacharie, Séraphine, Mira, Hélène, Nour, Gaspard, Odile, Ysolde, Kaël, Yanis, Anselme, Théo."
],
"x": [
"Maison : recrute les personnages rencontrés dans le récit. Chacun te donne un bonus et t’écrit des lettres quand votre lien grandit."
]
},
{
"id": "codex",
"part": "lore",
"icon": "library",
"t": "Le Codex : l’encyclopédie du jeu",
"p": [
"Royaume → Codex rassemble tout ce que tu as découvert.",
"Bible du lore : les secrets découverts dans l’histoire et les liens entre eux. Personnages : les fiches des gens rencontrés. Bestiaire : les monstres. Monarques. Fins : celles que tu as vues. Archives : les documents trouvés.",
"Exploration : tout ce que tu as ramassé dans le monde ouvert (affiches, lettres, livres, photos, vins rares). Cosmétiques : pour porter tes tenues, auras, titres, ailes. Trophées : tes succès.",
"Classement de puissance : tous les personnages du jeu, toi compris, rangés par force."
],
"x": [
"Codex : le bestiaire, les Monarques, les fins, les archives, les cosmétiques, les trophées, la Bible du lore (les secrets que tu as découverts et les liens entre eux) et le classement de puissance de tous les personnages, toi compris."
]
},
{
"id": "combats",
"part": "royaume",
"icon": "swords",
"t": "Combats et expéditions",
"p": [
"Dans le récit et les expéditions, les combats se jouent au tour par tour : tu choisis tes compétences. Les compétences ultimes se chargent pendant le combat et font d’énormes dégâts.",
"Expéditions (Royaume → Expéditions) : dépense une clé de Faille pour combattre et gagner des objets, des matériaux et des kinahs. Si ça tourne mal, « Battre en retraite » ne coûte pas de clé.",
"Six zones, du rang E au rang S : Faille de la gare et égouts des Brèches (niveau 1), galeries des Murmures et cimetière Saint-Roch (6), Clairval en cendres et forêt de Vaumoise (12), Pont-de-l’Est et observatoire des Vents (20), col de Haute-Brume et catacombes de Sainte-Claire (30), fond de la Miséricorde et Mer de verre (42).",
"Il y a aussi des Calamités (S+), puis les Failles hors norme des neuf Monarques (3 clés chacune, dans l’ordre) et enfin l’Être absolu (5 clés, niveau 70 et les neuf Monarques vaincus).",
"Les combats ne donnent jamais d’XP, seulement du butin. L’XP, c’est pour tes efforts réels."
],
"x": [
"Combats : au tour par tour. Tu choisis tes compétences. Les compétences ultimes se chargent pendant le combat : quand la jauge est pleine, elles font d’énormes dégâts. De nouvelles compétences se débloquent avec ton niveau, différentes pour chaque classe.",
"Expéditions : dépense une clé de Faille pour combattre des monstres et gagner des objets, des matériaux et des kinahs. Tu gagnes des clés en accomplissant tes quêtes."
]
},
{
"id": "equipement",
"part": "royaume",
"icon": "backpack",
"t": "L’équipement (l’Arsenal), simplement",
"p": [
"Dans l’Arsenal, tu équipes ton arme, ton armure (casque, plastron, jambières, bottes), ton bijou, ta ceinture et tes puces.",
"Les raretés, de la plus commune à la plus rare : Commun, Raffiné, Rare, Épique, Légendaire, Mythique, Éternel, et De toute éternité (seulement dans le récit). Plus c’est rare, plus c’est fort et plus c’est beau.",
"Amélioration : chaque objet monte jusqu’à +4 avec des matériaux (ferraille, éther, cœur de Faille, cendre de Monarque).",
"Puces : de petits bonus en % (XP, kinahs, attaque, critique, régénération…). Fusionne-les pour en faire de meilleures.",
"Runes : très chères, elles se sertissent pour toujours dans un objet Légendaire ou mieux. Conseil important : mets-les sur l’armure, jamais sur l’arme (l’arme change si tu changes de classe).",
"Le plus simple : « Optimisation automatique » équipe tout seul ce que tu as de mieux, et propose d’acheter ce qui manque."
],
"x": [
"Arsenal : équipe tes armes, armures et puces. Améliore-les jusqu’à +4 avec des matériaux. Fusionne les puces pour en faire de meilleures.",
"Optimisation automatique (Arsenal) : tout s’équipe avec ce que vous possédez — points, arme, armures, bottes, bijou, ceinture, puces, runes (serties sur les armures seulement, dans l’ordre de « Optimisation de stuff » : Ricochet, Fracture, Égide, une Céleste, une Lacération pour le corps à corps ; jamais une rune de moins de Mythique), cosmétiques (le plus rare de chaque catégorie : chacun ajoute un % à toutes les statistiques), skins d’armes et monture. Ce qui manque au plan idéal (pièces, puces, runes, cosmétiques, skin, monture) est proposé à l’achat et s’équipe tout seul. Changer de classe relance l’optimisation. La carte Puissance de combat montre, sous « Pourquoi ma puissance a changé », chaque variation : ce qui a changé (pièce, rune, points, classe, cosmétique, monture, niveau) et l’effet sur les attaques par seconde, la part des PV, le critique, l’exécution, la ténacité et l’esquive.",
"Optimisation automatique (fiche du personnage et Arsenal) : quatre objectifs. Dégâts maximum ; Combat équilibré (le meilleur produit dégâts × résistance : PV, défense, esquive, régénération) ; Polyvalent (dégâts, résistance et gains d’XP et de kinahs à parts égales) ; Progression rapide (XP, kinahs et dégâts, sans résistance, pensé pour le combat automatique). Un toucher redistribue tous tes points, équipe la meilleure arme, les armures, le bijou, la ceinture et les puces que tu possèdes. Si le plan idéal demande des pièces ou des puces Éternelles que tu n’as pas, elles sont listées avec leur prix : un bouton les achète et les équipe aussitôt.",
"Équipement de grande rareté : tout ce que tu portes ou montes de rareté Légendaire et plus (arme, armure, bijou, ceinture, cosmétique, monture) augmente toutes tes statistiques : Légendaire +25 %, Mythique +50 %, Éternel +100 %, De toute éternité +1 000 %, cumulés pièce par pièce.",
"Bijou et ceinture : deux nouveaux emplacements dans l’Arsenal. Le bijou réduit le temps de recharge des techniques et accélère d’autant la jauge des ultimes : de −5 % en Commun à −70 % en Éternel (jauge 3,3 fois plus rapide), −100 % (plus aucune recharge, ultimes prêts presque aussitôt) en De toute éternité. Si tu changes d’équipement dans le monde ouvert, l’effet s’applique en y revenant. La ceinture augmente la vitesse d’attaque, ou la vitesse d’incantation pour le Sorcier, le Spiritualiste, le Clerc et le Barde : de +5 % à +70 % en Éternel, +100 % (deux fois plus vite) en De toute éternité. Les deux s’achètent à l’Armurerie et se trouvent en expédition ; ceux de rareté De toute éternité se gagnent aux tomes VI et VII.",
"Dégâts en % des PV : chaque attaque ou technique retire en plus un pourcentage des PV actuels de la cible (une fois par cible). Une arme en donne selon sa rareté (Légendaire 1,5 %, Mythique 3 %, Éternel 6 %, De toute éternité 15 %) et selon son amélioration (+1 : 0,75 %, +2 : 1,5 %, +3 : 3 %, +4 : 6 %) ; une arme à deux mains compte double (elle ne laisse pas de place pour une seconde arme) ; une armure (casque, plastron, jambières, bouclier) en donne la moitié. Les pourcentages s’additionnent, jusqu’à 95 % des PV restants de la cible par attaque ; la fiche de chaque objet les indique.",
"Exécution : toute arme Légendaire ou mieux tue l’ennemi sur le coup dès que ses PV passent sous un seuil — Légendaire 3 %, Mythique 5 %, Éternel 10 %, De toute éternité 20 %. Avec deux armes, c’est la meilleure des deux qui compte. Vaut dans le monde ouvert, l’arène, les expéditions et le récit (pas sur les mannequins).",
"Ténacité (Arsenal, sous les statistiques) : dans le monde ouvert et l’arène, un coup ennemi ne peut retirer qu’une part de vos PV max, qui grandit doucement avec la vague. Avec une ténacité de 1 (casque, plastron et jambières Éternels), vous encaissez 12 coups normaux à la vague 1000 et 6 à la vague 2500 ; bien davantage aux vagues basses. La ténacité monte avec la rareté et l’amélioration des armures (+4 : +15 %), un bouclier, et la part de l’Endurance dans vos statistiques (tout en Endurance : environ ×2,5). Les coups lourds et les boss frappent un peu plus fort. L’Endurance donne aussi davantage de PV (10 par point) et de défense (1 par point).",
"Apparence des armes : plus une arme est rare, plus elle est grande et somptueuse. Rare : un éclat lumineux ; Épique : runes et éclats violets ; Légendaire : plus grande, poussière d’or et halo ; Mythique : flammes et braises ; Éternel : gigantesque, couronnée d’une auréole et d’une étoile, baignée de lumière et de flammes lumineuses dorées ; De toute éternité : plus grande encore, flammes de lumière cyan, double auréole et poussière d’étoiles.",
"Runes (Boutique → Runes) : six runes, de Commun à De toute éternité, très chères (25 000 à 6 millions de kinahs ; la De toute éternité coûte 150 000 gloire de l’arène). Elles se sertissent dans une arme ou une armure Légendaire et plus (Arsenal → l’objet → Sertir une rune), pour toujours : une rune sertie ne se retire plus. Un objet +4 reçoit deux runes. Les effets de même type s’additionnent.",
"Fracture : les dégâts en % des PV deviennent critiques avec ton critique, mais d’un bonus fixe (+5 % en Commun, +60 % en Éternel, +100 % en De toute éternité, 150 % au plus avec plusieurs runes), sans tenir compte de tes dégâts critiques. Écho : chaque critique réduit les recharges. Égide : un bouclier égal à une part des dégâts infligés. Ricochet : chaque attaque rebondit sur tous les ennemis autour de la cible (monde ouvert). Lacération : les classes de corps à corps lancent aussi leurs attaques à distance, comme une lame d’éther (monde ouvert). Céleste : on peut combattre en vol, intouchable par les ennemis de corps à corps, avec des dégâts en plus dans les airs (monde ouvert).",
"Parures de rareté : plus un équipement est rare, plus il est somptueux. Épique : éclats violets. Légendaire : poussière et halo d’or. Mythique : flammes. Éternel : lumière céleste, auréole, étoiles, et des ailes de lumière pour le plastron. C’est visible sur le personnage et sur les images des objets."
]
},
{
"id": "stuff",
"part": "royaume",
"icon": "gem",
"t": "Optimisation de l’équipement (pour les experts)",
"p": [
"Cette fiche est pour ceux qui veulent la puissance maximale. Si tu débutes, l’optimisation automatique suffit.",
"La règle d’or : sertis tes runes sur les armures, jamais sur l’arme. Le casque, le plastron, les jambières, les bottes, le bijou et la ceinture sont les mêmes pour toutes les classes ; l’arme, elle, change quand tu changes de classe. Une rune sertie ne se retire plus : sur une arme, elle est perdue le jour où tu prends une autre classe. En +4, les 6 pièces d’armure t’offrent 12 emplacements, assez pour tout ce qui compte.",
"Le plus simple : Arsenal → Optimisation automatique → « Puissance de combat ». Tout s’équipe seul (points, pièces, puces, runes sur les armures dans l’ordre ci-dessus, cosmétiques, skin, monture) et ce qui manque est proposé à l’achat. Si ta puissance bouge, la carte Puissance de combat (Statut) explique pourquoi, sous « Pourquoi ma puissance a changé »."
],
"x": [
"Pourquoi la puissance peut s’effondrer en changeant de classe : trois choses se multiplient. Perdre la rune de Ricochet (restée sur l’ancienne arme) divise la puissance par environ 2,5 : sans elle, il faut abattre les ennemis un par un. Passer d’une arme De toute éternité (exécution sous 20 %) à une arme Éternelle (exécution sous 10 %) peut doubler le nombre de coups pour abattre un ennemi. Et la classe elle-même change un peu la vitesse (Sorcier → Rôdeur : environ −10 %, c’est l’ordre normal des classes). Exemple réel : 1 / (2,5 × 2 × 1,1) ≈ 0,18, soit −82 %.",
"Rune 1 — Ricochet (plafond 100 %) : 1 De toute éternité, ou 2 Éternelles. Chaque attaque touche tous les ennemis à 7 m. C’est la plus importante.",
"Rune 2 — Fracture (plafond 150 %) : 1 De toute éternité + 1 Éternelle, ou 3 Éternelles. La part de PV retirée devient critique ; au plafond de 50 % de critique, c’est énorme. Au-delà de 150 %, inutile.",
"Rune 3 — Égide (plafond 60 %) : 2 De toute éternité, ou 3 Éternelles. Un bouclier tiré de tes dégâts, jusqu’à la moitié de tes PV. Elle ne change pas le chiffre de puissance, mais c’est ta survie contre les Éternels.",
"Rune 4 — Céleste : 1 suffit (De toute éternité de préférence). Sans elle, impossible de combattre en vol. Avec elle : les ennemis de corps à corps ne te touchent plus en vol, et +60 % de dégâts dans les airs (De toute éternité). Les suivantes ajoutent encore des dégâts en vol, sans plafond.",
"Rune 5 — Lacération : 1, seulement pour une classe de corps à corps (Assassin, Gladiateur…) : tes coups partent aussi jusqu’à 20 m. Inutile pour le Rôdeur et le Sorcier, déjà à distance.",
"En dernier — Écho : une technique gagne sa valeur avec le temps écoulé depuis son dernier lancer ; la relancer plus vite n’ajoute presque plus de dégâts (seulement plus de contrôles et de soins).",
"Plan type sur 12 emplacements. Avec des runes De toute éternité : 1 Ricochet, 2 Fracture, 2 Égide, 1 Céleste = 6 ; 6 emplacements libres. Avec des Éternelles seulement : 2 Ricochet, 3 Fracture, 3 Égide, 1 Céleste = 9 ; 3 libres. Les emplacements libres : d’autres Céleste si tu combats souvent en vol, sinon garde-les pour de meilleures runes.",
"L’arme : la plus rare possible. La rareté de l’arme fixe le seuil d’exécution (Légendaire 3 %, Mythique 5 %, Éternel 10 %, De toute éternité 20 %), et chaque pièce De toute éternité ajoute +1 000 % à toutes les statistiques (Éternelle +100 %). Les armes De toute éternité ne se vendent pas : coffres à 40 clés et Éternels du monde ouvert.",
"Cosmétiques, skin d’arme et monture : chacun ajoute un % à toutes les statistiques selon sa rareté (De toute éternité +1 000 %). Le skin d’arme ne compte que pour le type d’arme en main.",
"Budget d’achat : choisis la monnaie (kinahs seulement, ou kinahs + gloire de l’arène) et la rareté visée, de Commun à Éternel. Le jeu calcule alors le meilleur équipement à cette rareté : pièces améliorées à +4 (matériaux compris), puces, runes, cosmétiques et monture. Avec la gloire, les runes et le skin d’arme sont De toute éternité. Débutant : vise Rare ou Épique, puis monte d’un cran quand le panier est fini.",
"Tout acheter : le jeu affiche le total en kinahs et en gloire et demande ta confirmation, puis achète, améliore, sertit et équipe tout. S’il te manque de l’argent : « Enregistrer comme panier ». Le panier reste dans l’Arsenal ; achète ligne par ligne quand tu as les kinahs, chaque achat s’équipe aussitôt. Les runes attendent que les pièces qui les porteront soient achetées, pour ne jamais être serties sur une pièce que tu vas remplacer. « Recalculer » met le panier à jour si tu as trouvé des objets entre-temps.",
"Techniques et ultimes à haut niveau : une ultime ajoute à chaque cible touchée la part de PV que retireraient 7 secondes d’attaques de base (lancée à son rythme normal ; davantage si on l’a gardée, moins si on l’enchaîne). Les techniques de dégâts valent ensemble le même poids pour toutes les classes : chacune vaut 0,62 × sa recharge ÷ le nombre de techniques de dégâts de la classe (2,8 s d’attaques de base pour une recharge de 9 s dans une classe à deux techniques de dégâts). Le temps d’incantation s’ajoute : un sort long ne fait jamais perdre de dégâts. La valeur s’accumule depuis le dernier lancer (jusqu’à 2 minutes) : une classe qui ne peut pas tout lancer dès que c’est prêt libère des coups plus lourds. Résultat, vérifié par simulation de 0 à 90 % de réduction de recharge : l’ordre des classes (Assassin, Gladiateur, Sorcier, Pistolero, Rôdeur, Spiritualiste, Barde et Peintre, puis les autres) tient pour l’attaque de base, l’ultime et le total, à tous les niveaux. Le combat automatique ne lance plus Sommeil ni Métamorphose sur une cible seule."
]
},
{
"id": "boutique",
"part": "royaume",
"icon": "store",
"t": "Boutique, marchands et prestige",
"p": [
"Boutique (Royaume → Boutique) : armes et armures (Armurerie), puces, runes, matériaux, cosmétiques, montures, instruments de musique et demeures, à acheter avec tes kinahs.",
"Marchand itinérant : le samedi et le dimanche seulement, quelques offres spéciales qui changent chaque semaine. Encore moins cher si tu as fini ta quête de la semaine « séances ».",
"Boutique du prestige : avec tes points de prestige (gagnés au Donjon et à la Nutrition) : sceaux d’Ysolde (qui absorbent une pénalité), titres, aura, ailes, lettres inédites, skin d’arme et armure De toute éternité.",
"Le marchand louche : caché dans les galeries souterraines du monde ouvert, derrière un rideau rouge. Quatre objets introuvables ailleurs, chaque jour.",
"Montures et cosmétiques : en plus d’être beaux, ils augmentent tes gains d’XP et de kinahs et toutes tes statistiques."
],
"x": [
"Boutique : achète équipement, cosmétiques, montures, instruments et demeures avec tes kinahs.",
"Boutique : toutes les armes et toutes les armures se vendent dans l’Armurerie, du Commun à l’Éternel, sans condition de niveau ; celles de ta classe sont en tête. Toutes les puces se vendent aussi, du Commun (+2 %) à l’Éternel (+25 %). Tous les matériaux d’amélioration s’achètent, Cendre de Monarque comprise, à l’unité ou par lots de 10 (−10 %) et de 100 (−20 %) ; dans l’Arsenal, « Acheter ce qui manque » complète d’un coup ce qu’il faut pour l’amélioration suivante.",
"Montures : 40, de toutes les raretés (loups, chevaux, ours, cerfs, félins, sangliers, salamandre, griffons, wyverne, dragons, licornes, pégase, phénix, motos). La monture montée augmente les gains d’XP et de kinahs et toutes tes statistiques, comme un cosmétique : +2 % en Commun jusqu’à +25 % en Éternel, +100 % pour les trois montures « De toute éternité » du récit. Plus elle est rare, plus elle va vite.",
"Cosmétiques : six catégories de 40 (tenues, accessoires, auras, titres, skins d’armes, ailes), dont 28 ou 29 de rareté Légendaire ou plus dans chacune. Chaque cosmétique porté augmente les gains d’XP et de kinahs (+10 % en Commun, jusqu’à +1 000 % en Éternel) et toutes tes statistiques : +2 % en Commun, +4 % Raffiné, +6 % Rare, +9 % Épique, +25 % Légendaire, +50 % Mythique, +100 % Éternel, +1 000 % De toute éternité. Force, Agilité, Endurance et Intelligence montent, donc aussi l’Attaque, les PV, la Défense, le critique et l’esquive. Les skins d’armes habillent tes armes d’un élément (feu, lave, glace, ombre, lumière, eau, foudre, sang, vent, étoiles, prisme…), plus fourni avec la rareté. Les ailes grandissent avec la rareté : moins d’un mètre par aile en Commun, plus de trois mètres en Éternel, une deuxième paire dès le Légendaire, une troisième en Éternel. On les trouve en boutique, en expédition et sur les Monarques ; elles se portent dans Codex → Cosmétiques.",
"Skins par type d’arme (Boutique → Cosmétiques, puis Codex → Cosmétiques) : un skin pour chacun des 14 types d’arme et chacune des 8 raretés (rouille, corail, sylve, jade, givre, abîme, aurore, origine : chacun a sa couleur, différente de celle de la rareté). Porté, il donne à l’arme de ce type l’apparence de sa rareté et son thème, en plus grand et plus orné que l’arme de base : gaine d’énergie, cristaux le long de l’arme, sceau qui tourne autour, gemmes en orbite et, à partir d’Épique, ailes d’énergie ; il se porte type par type. Seul le meilleur des skins des armes en main compte pour les statistiques. Le « De toute éternité » coûte 100 000 gloire de l’arène.",
"Le marchand louche : quelque part dans les galeries souterraines, derrière un rideau rouge. Quatre objets par jour, introuvables ailleurs : runes De toute éternité contre des kinahs, une armure De toute éternité par semaine, l’orgue de Barbarie, une aura, un titre, une boussole qui montre les trésors sur la carte, un passe-partout.",
"Les montures et les cosmétiques augmentent aussi tes gains d’XP et de kinahs : +10 % pour un Commun jusqu’à +1000 % pour un Éternel. Tu peux porter une monture et un cosmétique de chaque sorte (aura, titre, tenue, accessoire)."
]
},
{
"id": "trophees",
"part": "royaume",
"icon": "trophy",
"t": "Trophées et titres",
"p": [
"Les trophées récompensent tes exploits : séances, régularité, records, nourriture, Repas d’élite, histoire, collection… Il y en a plus de 70, et l’arène a ses propres trophées.",
"Chaque trophée donne un bonus permanent, et certains donnent un titre ou un cosmétique.",
"Tu les vois dans Codex → Trophées, avec la condition pour les obtenir.",
"Le titre que tu portes s’affiche au-dessus de ton personnage."
],
"x": []
},
{
"id": "entrer",
"part": "monde",
"icon": "map",
"t": "Entrer dans le monde et se déplacer",
"p": [
"Dans « Statut », le bouton « Entrer dans le monde ouvert » t’emmène à Vespérane, la ville de l’histoire, en 3D.",
"Mode mobile : joystick à gauche, caméra avec le doigt, boutons à droite. Mode PC : ZQSD ou flèches pour bouger, souris pour la caméra, Espace pour sauter, E pour agir, K pour la carte.",
"Tu peux marcher, courir, sprinter, sauter deux fois, escalader n’importe quel mur, marcher sur les toits et voler (bouton Vol ou B) aussi haut que tu veux.",
"Tes montures te font aller beaucoup plus vite (M pour monter, C pour changer). Plus elles sont rares, plus elles sont rapides.",
"La carte (K, ou toucher la mini-carte) montre les régions, les quartiers, tes demeures et les lieux importants. Le Menu permet de se téléporter.",
"Si ton téléphone rame, choisis le mode mobile, même sur ordinateur."
],
"x": [
"Monde ouvert : le bouton « Entrer dans le monde ouvert » (onglet Statut) t’emmène à Vespérane, la ville du récit, en 3D. Choisis « Mode mobile » (manette tactile à gauche, caméra au doigt, à droite le gros bouton d’attaque entouré de tes techniques, puis Arme, Monture, Courir, Saut ; le jeu se joue à la verticale ou à l’horizontale : tourne le téléphone, ou Menu → « Plein écran horizontal ») ou « Mode PC » (ZQSD ou flèches, Maj pour courir, Espace pour sauter, E pour agir, M pour la monture, C pour changer de monture, souris pour la caméra, molette pour le zoom ; clic pour attaquer, touches 1 à 5 pour les techniques, R pour dégainer ou rengainer).",
"Commandes : sur PC, Menu → Touches du clavier pour changer chaque touche. Sur mobile, Menu → Disposition et taille des boutons : glissez un bouton pour le déplacer, réglez sa taille ou celle de tous les boutons.",
"Allures : trois façons de se déplacer, Marche, Course et Sprint. Sur téléphone, le bouton d’allure passe de l’une à l’autre ; sur PC, Maj (maintenue) fait sprinter et Ctrl bascule entre marche et course. L’allure compte aussi à cheval (marche lente, course, sprint +20 %) et en vol. Montures : plus elles sont rares, plus elles vont vite (× la course : Commun 1,8, Peu commun 2,2, Rare 2,8, Épique 3,6, Légendaire 5, Mythique 7,5, Éternel 12, De toute éternité 20). Bottes (emplacement « Bottes ») : vitesse à pied de +4 % (Commun) à +210 % (De toute éternité), en vol de +10 % à +500 %, +10 % de ces valeurs par amélioration.",
"Escalader : à pied comme à cheval (tu mets pied à terre tout seul), avance contre n’importe quel mur (maison, église, muret) et ton personnage grimpe le long de la façade, plus vite avec Sprint, puis se hisse sur le toit. Tu peux marcher sur les toits et en sauter. Saut pendant l’escalade : tu te détaches du mur. Les pentes du terrain se montent sans rien faire.",
"Voler : bouton « Vol » (ou B) depuis n’importe où dehors, autant que tu veux et aussi haut que tu veux (jusqu’à 1 500 m). Maintiens Monter pour prendre de la hauteur, Descendre pour redescendre (au clavier : Espace et C) ; avec Sprint, tu montes et tu files deux fois plus vite. Si tu voles contre un mur, tu montes le long de la façade jusqu’au toit ; au-dessus d’un toit ou d’un clocher, tu planes sans te poser. Plus tu montes, plus la vue porte loin. En vol, on ne combat pas et les ombres ne t’atteignent pas ; redescends jusqu’au sol pour te poser. Les ailes équipées se déploient et battent en vol ; au sol, elles restent repliées dans ton dos.",
"Vitesse et esquive : ton personnage court vite (Sprint pour aller encore plus vite), saute deux fois de suite, même en pleine course (le second saut est un salto arrière), et esquive autant qu’il veut : bouton « Esquive » sur mobile, clic droit ou V sur PC. Pendant l’esquive, les coups te traversent. Les attaques s’enchaînent vite et te projettent vers la cible.",
"Carte : bouton « Carte » (touche K), ou touche la mini-carte. Trois vues : le monde entier, la ville, ou les environs. On y voit les régions, les quartiers, tes demeures, l’arène, les lieux à visiter, les bouches d’égout, les manèges et les quinze Éternels (gris et cochés une fois vaincus).",
"Téléportation : Menu → les boutons marqués ✦ mènent directement à l’intérieur de chacune de vos demeures. Depuis la cave de chaque demeure, une grille descend dans les galeries souterraines, et une échelle des galeries remonte dans chacune de vos demeures.",
"Son : le monde ouvert a désormais un moteur audio, sans aucun fichier à télécharger (tous les sons sont synthétisés). Coups d’épée et d’acier, tirs, arcs, explosions, sorts, carillons et soins, chaînes, harpes et tambours, pistons, vapeur, lasers, missiles et moteur du Mecha, alertes, fin de vague. Bouton « Son » (touche N) pour couper ou rallumer ; le choix est gardé.",
"Le monde ouvert demande un appareil assez récent. S’il est lent, choisis le mode mobile, même sur ordinateur."
]
},
{
"id": "combat-monde",
"part": "monde",
"icon": "sword",
"t": "Combattre dans le monde ouvert",
"p": [
"Ton arme se dégaine partout. Le gros bouton lance ton attaque de base ; les 5 autres sont tes techniques (elles s’ouvrent aux niveaux 1, 3, 6, 10 et 20). Les deux dernières sont des ultimes : il faut que la jauge soit pleine.",
"Pas besoin de viser : tes coups se verrouillent tout seuls sur l’ennemi le plus proche. Mais il faut appuyer pour attaquer.",
"Esquive : quand un « ! » apparaît au-dessus d’un ennemi et devient rouge, esquive ! L’esquive est illimitée.",
"Auto : ton personnage combat tout seul et esquive tout. Verrou : la caméra reste fixée sur l’ennemi.",
"Pour t’entraîner : des mannequins t’attendent rue du Four et devant l’arène."
],
"x": [
"Combattre dans le monde : ton arme se dégaine partout, à tout moment. Le bouton d’attaque lance l’attaque de base de ta classe ; les cinq autres boutons sont ses techniques, propres au monde ouvert (elles s’ouvrent aux niveaux 1, 3, 6, 10 et 20). Les trois premières ont un temps de recharge ; les deux dernières sont des ultimes, qui demandent une jauge pleine. La jauge monte toute seule pendant le combat, au même rythme pour toutes les classes (environ 30 secondes). Aucune attaque ne part toute seule : il faut appuyer sur le bouton (ou le garder enfoncé), au corps à corps comme à distance. En revanche tu n’as jamais besoin de viser : le coup ou le tir se verrouille tout seul sur l’ennemi le plus proche, quelle que soit l’orientation de la caméra. Des mannequins d’entraînement t’attendent rue du Four et devant l’arène ; des ombres errantes rôdent hors de la ville (elles ne rapportent rien ; seules les vagues de l’arène paient).",
"Options de combat (boutons Auto, Verrou et Vol en haut de l’écran ; au clavier G, T et B) : « Verrou » fixe la caméra sur l’ennemi le plus proche (un anneau doré le marque) et tes attaques le visent en priorité ; appuie de nouveau dans la seconde et demie pour passer à l’ennemi suivant. « Auto » fait combattre ton personnage tout seul : il se place, enchaîne ses meilleures techniques et ses ultimes, et esquive chaque coup ; en combat automatique, tu ne prends aucun dégât. Les deux réglages sont gardés d’une visite à l’autre.",
"Esquiver : quand un ennemi arme son coup, un « ! » apparaît au-dessus de sa tête, son corps rougeoie, un cercle rouge grandit au sol et ton bouton Esquive s’allume en rouge. Le « ! » est jaune au début, puis rouge juste avant l’impact : c’est le moment d’esquiver. L’esquive est illimitée et te rend intouchable un court instant.",
"Régénération : dans l’arène, tes PV ne remontent pas tout seuls (sauf 30 % entre deux vagues). La puce « Régénération » (Arsenal → Puces, Boutique, butin) te rend des PV en continu, pour toutes les classes : +2 % toutes les 10 secondes pour une Commune, jusqu’à +25 % pour une Éternelle, et elles s’additionnent. Une puce Commune t’est offerte à ta première entrée dans le monde. En combat au tour par tour, elle rend un quart de sa valeur à chaque action."
]
},
{
"id": "explorer",
"part": "monde",
"icon": "compass",
"t": "Explorer Vespérane",
"p": [
"La ville est immense : 3,5 km de côté. Au nord les Monts du Silence (neige), à l’est le Désert d’Ocre, au sud la Forêt de Brune-Lande, à l’ouest l’Ancienne Cité abandonnée.",
"Dans la ville : le Parc des Lanternes (grande roue, carrousel), la Grande Bibliothèque, la cathédrale Sainte-Claire, l’arène.",
"Presque toutes les maisons se visitent, de la cave au grenier. Certaines caves mènent à des galeries souterraines.",
"Trésors à trouver : 130 archives (affiches, lettres, livres, photos, vins rares), 40 clés et 60 coffres. Les coffres à 40 clés contiennent des trésors énormes. Un ✦ après le nom d’une maison veut dire qu’il y reste quelque chose.",
"Le week-end, un boss de passage apparaît quelque part en ville, à ta mesure."
],
"x": [
"Vespérane agrandie : la carte fait maintenant 3,5 km de côté (environ 15 fois la surface d’avant). Autour de la ville : au nord les Monts du Silence (neige, lac gelé, hameau du Col, monastère), à l’est le Désert d’Ocre (dunes, arches, temple, oasis, caravane), au sud la Forêt de Brune-Lande (cercle de pierres, cabanes), à l’ouest l’Ancienne Cité, une ville abandonnée que la nature a reprise. Dans la ville : une seconde couronne de maisons, le Parc des Lanternes (grande roue, carrousel et chaises volantes : on peut monter dedans) et la Grande Bibliothèque. Menu → déplacements rapides vers chaque lieu.",
"Visiter : chaque maison se visite (E devant la porte). Rez-de-chaussée avec salon, cuisine et bibliothèque ; escalier vers l’étage (chambres, salle d’eau) ; trappe de la cuisine vers la cave (vins, tonneaux). Certaines caves ouvrent sur les galeries souterraines : on y descend, on suit les couloirs, et une échelle fait remonter dans la cave d’une autre maison, ou dans la rue par une bouche d’égout. La cathédrale Sainte-Claire et la Grande Bibliothèque se visitent aussi. Sur les toits, on marche partout, pas seulement au bord.",
"Exploration : 130 archives à trouver (30 affiches sur les murs, 30 lettres, 30 livres, 20 photos, 20 vins rares), 40 clés et 60 coffres (10 de chaque : à 1, 5, 10, 20, 30 et 40 clés). Les clés ne s’usent pas : un coffre s’ouvre dès que tu en possèdes assez. Les coffres à 40 clés contiennent un objet De toute éternité, une rune Éternelle et 2 millions de kinahs. Un ✦ après le nom d’une maison signale qu’il y reste quelque chose. Tout ce que tu ramasses se relit dans Codex → Exploration.",
"Plan des intérieurs : dans une maison, une demeure, la cathédrale, la bibliothèque ou les galeries, la mini-carte devient le plan de l’étage. La carte (K, ou toucher la mini-carte) montre le plan complet avec le nom des pièces, les sorties, les escaliers, les instruments, la salle du trésor, et un bouton par étage.",
"À faire dans le monde : te promener (les Brèches, Sainte-Claire, la Miséricorde, la Faille de la gare, le quai des Pêcheurs, la colline des Vents, Haute-Brume, la route de Vaumoise, la Mer de verre) ; entrer dans les demeures que tu as achetées (tes instruments et les membres de ta Maison s’y trouvent) ; parler aux personnages rencontrés dans le récit avec qui tu as un lien (plus le lien est fort, plus ils se confient) ; chevaucher tes montures, de plus en plus rapides avec la rareté. À la Faille de la gare, tu peux partir en expédition."
]
},
{
"id": "arene",
"part": "monde",
"icon": "trophy",
"t": "L’arène des Chasseurs",
"p": [
"À l’ouest de la ville. Va au centre et lance le défi : des ombres arrivent par vagues, de plus en plus fortes.",
"Beaucoup de vagues sont des duels contre une ombre d’une des 12 classes. Toutes les 5 vagues, un champion ; toutes les 10, un drake.",
"Chaque vague rapporte de l’XP et des kinahs (plein tarif une fois par jour), et de la gloire.",
"La gloire se dépense dans les Autels (bonus permanents) et la boutique. Ton record te fait monter de ligue : Fer, Bronze, Argent, Or, Platine, Diamant… jusqu’à l’Abîme.",
"Un classement d’un million de Chasseurs simulés, une saison chaque semaine, un rival du jour et trois défis de l’Arbitre par jour.",
"Ta meilleure journée d’arène augmente aussi l’XP que te rapportent tes séances et ta nutrition."
],
"x": [
"L’arène des Chasseurs : à l’ouest de la ville (Menu → « Aller à l’arène »). Va au centre et lance le défi : les ombres arrivent par vagues, de plus en plus fortes. Six vagues sur dix sont des duels contre un Daeva d’ombre d’une des douze classes, comme en JcJ : le Templier bloque de face et assomme au bouclier, le Gladiateur tournoie avec sa guisarme, l’Assassin réapparaît dans ton dos, le Rôdeur tire de loin et pose des pièges, le Sorcier fait tomber des météores (sors du cercle rouge), le Spiritualiste invoque des esprits, le Clerc se soigne, l’Aède étourdit à distance, le Pistolero roule sur le côté, l’Éthertech t’attire à lui, le Barde et le Peintre te ralentissent. Leurs tirs partent vers l’endroit où tu étais : bouge ou esquive. Les autres vagues opposent un groupe : 4 ombres au début, une de plus toutes les 3 vagues, jusqu’à 16. Chaque ombre a sa propre allure : ombres vives qui frappent vite, ombres bondissantes qui sautent sur toi de loin, ombres tireuses, ombres armées, ombres massives. Le champion arrive toutes les 5 vagues, le drake toutes les 10. Une vague donnée est toujours composée de la même façon. Tu choisis la vague de départ (de 1 jusqu’à ton record + 1) et tu peux cocher « Rejouer cette vague en boucle ». Chaque vague paie plein tarif une fois par jour, puis 10 % si tu la refais le même jour : vague 1, 5 XP et 12 kinahs ; vague 5 (champion), environ 120 XP et 290 kinahs ; vague 10 (drake), environ 500 XP et 1 200 kinahs ; vague 20, environ 1 230 XP et 2 950 kinahs, plus tes bonus en %. Le panneau t’indique si la vague a déjà été gagnée aujourd’hui.",
"Arène : une fois le défi lancé, l’arène est verrouillée : ni l’esquive ni le combat automatique ne peuvent vous en faire sortir. Pour partir : Menu → « Abandonner le défi de l’arène », ou une téléportation.",
"Royaume → Arène : tout ce que l’arène apporte en plus de l’XP et des kinahs. Ligues selon ton record (Fer, Bronze à la vague 10, Argent 20, Or 35, Platine 50, Diamant 75, Maître 100, Grand Maître 150, Légende 250, Mythe 400, Éternité 600, puis Abîme I à 850 et un nouvel Abîme toutes les 250 vagues, sans fin), chacune avec son titre.",
"Panthéon : chaque champion (toutes les 5 vagues) porte le nom d’un Chasseur tombé dans la Faille sous le sable. Le vaincre lui rend son nom et sa fiche. Chroniques : 65 archives, classées en trois fils — l’histoire de l’Arène, des passages profonds de l’Écriture (Louis Segond 1910) et ce qu’il faut savoir du monde (rangs, Failles, classes, quartiers de Vespérane, le Système) — sans rien dévoiler des tomes. La plupart s’ouvrent avec ton record (de la vague 1 à 1000), huit par d’autres exploits (noms rendus, vagues sans une égratignure, rivaux, saisons, défis, autels). Au-delà de la vague 1000, un Écho de l’Abîme toutes les 250 vagues.",
"Gloire : gagnée à chaque vague (plus pour les vagues hautes, ×3 pour un champion, ×5 pour un drake, ×1,5 sans une égratignure, moitié si la vague est déjà jouée aujourd’hui), avec les trois défis de l’Arbitre du jour, le rival du jour et la fin de chaque saison. Elle se dépense dans les Autels : +2 % à toutes les statistiques, +3 % d’XP et de kinahs, ou +3 % d’Endurance par niveau, sans niveau maximal.",
"Classement des Chasseurs : un million de Chasseurs du Système (simulés, ce ne sont pas d’autres joueurs). Au départ, le n° 1 est à la vague 2500, le 100e à 157, le 10 000e à 10, et tous progressent chaque jour. Saison chaque semaine, du lundi au dimanche : ta meilleure vague de la semaine est classée, et la place finale rapporte de la gloire (6 000 pour la 1re place). 32 trophées d’arène donnent des bonus et des titres.",
"La séance complète et la nutrition complète rapportent chacune au moins autant d’XP que ta meilleure journée d’arène. Exemple : si ton record est de 4 000 XP en une journée d’arène, la séance rapporte 4 000 XP et la nutrition 4 000 XP, soit 8 000 XP pour les deux. Une séance ou une nutrition partielle rapporte la même proportion."
]
},
{
"id": "eternels",
"part": "monde",
"icon": "crown",
"t": "Les Éternels",
"p": [
"Seize gardiens très puissants sont cachés dans les régions : quinze Éternels et l’Éternel du Sommet, tout en haut des Monts du Silence.",
"Ils sont marqués sur la carte. Ils lancent des ondes au sol (sors du cercle !), appellent des ombres et deviennent furieux quand ils sont presque vaincus.",
"Les battre donne de grosses récompenses. Les battre « sans filet » (sans jamais activer le combat automatique) donne en plus un titre, une aura, des ailes ou une monture uniques."
],
"x": [
"Les Éternels : quinze gardiens dispersés dans les régions, de la puissance de la vague 200 (le Veilleur de Brune-Lande) à celle de la vague 10 000 (le Roi des Ruines), et l’Éternel du Sommet, tout en haut des Monts du Silence, puissance 100 000. Ils résistent aux dégâts en % des PV et à l’exécution, ne se laissent pas enchaîner par les contrôles, ne s’esquivent pas en combat automatique, lancent des ondes au sol (sors du cercle), appellent des ombres aux deux tiers et au tiers de leur vie, et entrent en fureur sous 35 %. En combat automatique, ton personnage esquive absolument tout (même l’Éternel du Sommet) et cible l’Éternel en priorité, mais la victoire ne compte pas « sans filet ». Vaincu sans jamais activer le combat automatique pendant l’affrontement, chaque Éternel donne en plus une archive inédite (Codex → Exploration → Éternels), un trophée, une rune et de la gloire supplémentaires, et une récompense unique : un titre (I à V), une aura (VI à X), des ailes (XI à XV), la monture Cerf aux mille bois (V), et pour l’Éternel du Sommet un titre, une aura, des ailes et la monture Le Silence du Sommet. Les seize sans filet : titre « Les Seize sans filet ». Si tu t’enfuis trop loin, ils se soignent. Première victoire : kinahs, gloire, objets Mythiques à De toute éternité et runes ; ensuite 10 % une fois par jour. Ils reviennent 5 minutes après leur chute."
]
},
{
"id": "demeures",
"part": "monde",
"icon": "house",
"t": "Tes demeures, le refuge et la musique",
"p": [
"Tu peux acheter des demeures dans la Boutique : de la maison de maître au palais au-dessus des nuages. Elles se visitent dans le monde ouvert, et les membres de ta Maison y vivent.",
"Chaque demeure cache un refuge secret derrière la bibliothèque : cherche le livre rouge qui dépasse ! Dedans, « Se ressourcer » lance un exercice de respiration calme.",
"Instruments : dans la salle de musique, joue un morceau sur les instruments que tu possèdes."
],
"x": [
"Demeures : de vraies maisons, sur le plan des grandes demeures françaises. Un vestibule à l’entrée, un long couloir sur toute la largeur, les pièces de part et d’autre, un immense salon côté jardin avec le piano à queue et vos instruments, une bibliothèque, une salle à manger ; à l’étage, les chambres le long du couloir ; en bas, les caves. Les escaliers se montent et se descendent en marchant, sans bouton. Le jardin s’ouvre derrière le grand salon. Plus la demeure est rare, plus tout est grand : Raffiné (maison de maître), Rare (abbaye en ruine et cloître des fleurs de lune), Épique (hôtel particulier et jardin à la française, façon Vaux-le-Vicomte), Légendaire (château, trois niveaux), Mythique (forteresse), Éternel (palais, façon Versailles, au-dessus des nuages).",
"Le refuge : chaque demeure cache une pièce secrète, derrière la bibliothèque du rez-de-chaussée : contre son mur ouest, un livre rouge dépasse des autres, approchez-vous et « Tirez le livre rouge ». Dans la plus petite demeure, c’est l’armoire contre le mur ouest de la chambre du maître, à l’étage. Le registre posé dans le vestibule le rappelle. On en ressort par « Remonter par le passage secret », près de la cheminée. Un feu, des fauteuils, un ciel d’étoiles au plafond, une fontaine. « Se ressourcer » : votre personnage s’assoit près du feu, une harpe joue, et un guide de respiration en cohérence cardiaque (5 secondes pour inspirer, 5 pour expirer) s’affiche. Bougez pour revenir.",
"Instruments : dans la salle de musique de vos demeures, approchez-vous d’un instrument que vous possédez et choisissez un morceau (quatre par instrument, œuvres du domaine public), joué en solo avec le son enregistré de l’instrument (échantillons Musyng Kite, licence CC BY-SA 3.0). La première fois, l’instrument met quelques secondes à se charger. La musique d’accueil des demeures se règle dans la Salle de musique (♪) : morceau intégré, aucune, ou l’un de vos fichiers.",
"Jouer d’un instrument : choisissez un morceau, votre personnage va s’asseoir, prend l’instrument et joue (la caméra se place devant lui). Bougez ou sautez pour vous lever : la musique s’arrête."
]
},
{
"id": "habitants",
"part": "monde",
"icon": "heart-handshake",
"t": "Les habitants et tes liens",
"p": [
"Des centaines d’habitants vivent dans le monde. Approche-toi et appuie sur E pour leur parler : chacun a un métier et une histoire.",
"Ils te posent des questions sur la vie et sur ce que tu penses. Tes réponses dessinent ton « profil intérieur » (dans Statut) : un miroir pour réfléchir, pas un test.",
"Le lien monte en parlant chaque jour, en offrant des cadeaux (fleuriste, confiseur, papetier…) et en partageant les mêmes valeurs. Les secrets ne se confient qu’aux amis.",
"Avec un habitant adulte et un lien très fort, une histoire d’amour, un mariage et une famille sont possibles dans le jeu (tout reste pudique)."
],
"x": [
"Le monde ouvert compte environ 400 habitants : en ville, dans la campagne, le désert, les montagnes, la forêt et l’Ancienne Cité. Chacun a un métier utile au monde et sa propre histoire. « Faire connaissance » la raconte peu à peu. Les secrets ne se confient qu’aux amis (lien de 40 et plus).",
"Ils vous posent des questions sur la vie, la mort, le sens, vos ambitions et vos projets (deux par jour et par personne). Chaque réponse fait évoluer votre profil intérieur sur quatre axes : tourné vers les autres ou vers soi, concret ou intuitif, raison ou cœur, organisé ou ouvert. Cela donne 16 profils, à retrouver dans Statut. C’est un miroir pour réfléchir, pas un diagnostic.",
"On se rapproche de ceux qui partagent nos valeurs. Le lien monte aussi en parlant chaque jour et en offrant des cadeaux. Six marchands de la ville en vendent : fleuriste, joaillier, confiseur, papetier, marchand de jouets, parfumeur. Chaque habitant a ses goûts.",
"Avec un adulte dont le lien atteint 70, « Déclarer mes sentiments » peut faire naître une histoire d’amour (il faut un lien d’au moins 75 pour un oui). Avec une bague de fiançailles et un lien de 90, vous pouvez demander sa main. Votre époux ou épouse vient alors vivre dans votre demeure.",
"« Lui prendre la main » : la personne vous suit, en ville comme dans la demeure. Dans la chambre du maître, la nuit ensemble se passe en fondu au noir. Elle rend le foyer plus heureux, et un enfant peut s’annoncer : il naît 9 jours plus tard et vit dans la demeure.",
"L’humeur du foyer baisse les jours où vous ne passez pas voir votre époux ou épouse. Elle remonte avec les visites, les cadeaux, les réponses sincères et le temps passé ensemble.",
"Habitants : une centaine de personnes vivent à Vespérane (rues, parc, hameaux) ; des enfants jouent au ballon ou au chat. Approche-toi et appuie sur E : chacun parle de son métier, de sa vie et de ce qu’il pense de l’existence."
]
},
{
"id": "musique",
"part": "monde",
"icon": "music",
"t": "Musique et écran d’accueil",
"p": [
"À l’ouverture, l’écran d’accueil d’Elyos System montre le ciel profond et un homme tout petit sous les étoiles. Touche l’écran pour t’éveiller : la musique démarre et la cinématique commence. Pour aller plus vite, touche l’écran une seconde fois : tu arrives tout de suite sur « Entrer dans le Système ».",
"La Salle de musique (♪ en haut de l’écran) : choisis ton style (épique, orchestre, synthwave, électro…), la musique de l’écran d’accueil, ou ajoute tes propres fichiers.",
"Toutes les musiques sont composées par des humains, libres de droits. Il faut une connexion internet."
],
"x": [
"La Salle de musique (icône ♪ en haut de l’écran, ou « Réglages → Salle de musique ») te laisse choisir ton style : épique fantasy, orchestre symphonique, violon et violoncelle, harpe douce, rétro synthwave, futuriste, électro, instrumental core (rock et métal) ou contemplatif. Sous le lecteur, choisis « Playlist en boucle », « Ce morceau en boucle » ou « Sans boucle », et active « Aléatoire » si tu veux.",
"Toutes ces musiques sont composées et jouées par des humains (Kevin MacLeod, orchestres et quatuors Musopen, et d’autres musiciens), libres de droits ou dans le domaine public. Aucune n’est générée par IA. Elles sont lues depuis Wikimedia Commons : il faut une connexion internet. Les crédits complets sont en bas de la Salle de musique.",
"Tu choisis toi-même la musique de l’écran d’accueil : dans la Salle de musique, cadre « Musique de l’écran d’accueil », touche « Changer » et choisis une piste : elle se lance tout de suite. Le petit soleil levant à côté d’un titre fait la même chose. Sur l’écran d’accueil, le bouton « Choisir la musique », sous « Entrer dans le Système », ouvre directement la Salle de musique. Par défaut, c’est « On the Passing of Time » (Kevin MacLeod) qui joue, en boucle, de l’écran titre jusque dans l’appli.",
"Le cadre « Mes musiques », en haut de la Salle de musique, a un bouton « Ajouter des fichiers » : il te permet d’ajouter tes propres fichiers audio (un titre que tu as acheté, par exemple). Ils restent sur ton appareil, ne sont envoyés nulle part, et peuvent aussi servir de musique d’accueil. Ils ne sont pas inclus dans la sauvegarde exportée.",
"Par défaut, quitter l’appli la met en veille : la musique s’arrête, et quand tu reviens, l’écran de connexion s’affiche. Si tu préfères que la musique continue quand tu quittes l’appli et qu’elle reprenne là où tu étais, active « Rester active en arrière-plan » dans les Réglages (ou dans les options de la Salle de musique).",
"Tu peux couper la musique, retirer la musique d’ouverture ou désactiver l’écran d’accueil dans les options de la Salle de musique."
]
},
{
"id": "lexique",
"part": "plus",
"icon": "book-open",
"t": "Lexique : les mots du jeu et du sport",
"p": [
"1RM : le poids maximum que tu pourrais soulever une seule fois. L’appli l’estime pour toi.",
"Arsenal : l’endroit où tu équipes tes objets. Aura : un effet lumineux autour de ton héros.",
"Chasseur : un combattant qui entre dans les Failles. Classe : ton style de combat (12 au choix).",
"Clé de Faille : sert à lancer une expédition. Codex : l’encyclopédie du jeu.",
"Collation : un petit repas entre les repas. Décharge : une semaine plus légère pour récupérer.",
"Densité protéique : grammes de protéines pour 100 kcal. Double progression : d’abord plus de répétitions, puis plus de poids.",
"Faille : un passage vers un donjon plein de monstres. Glucides (G) : l’énergie (riz, pâtes, pain, fruits).",
"Gloire : la monnaie de l’arène. Kcal : les calories, l’énergie de ce que tu manges.",
"Kinahs : la monnaie du jeu. Lipides (L) : les graisses (huile, noix, avocat).",
"Macros : les 4 objectifs de nourriture (kcal, protéines, glucides, lipides).",
"Maison de l’Ombre : tes compagnons recrutés. Monarque : un des neuf grands ennemis de l’histoire.",
"Prestige : points gagnés au Donjon et à la Nutrition. Protéines (P) : elles construisent les muscles.",
"Puce : un petit bonus en % à équiper. Rang : E, D, C, B, A, S, Nation, Divin.",
"Rareté : Commun, Raffiné, Rare, Épique, Légendaire, Mythique, Éternel, De toute éternité.",
"Rép (répétition) : faire le mouvement une fois. Série : plusieurs répétitions d’affilée.",
"Repas d’élite : une journée très riche en protéines (8 g pour 100 kcal ou plus). Rune : une pierre puissante sertie pour toujours.",
"Système : la voix bleue qui donne les quêtes. XP : l’expérience, gagnée seulement par tes vrais efforts."
],
"x": []
},
{
"id": "faq",
"part": "plus",
"icon": "circle-help",
"t": "Questions fréquentes",
"p": [
"Je n’ai pas fait ma séance, je perds quoi ? Seulement du prestige (40 points et 400 XP de prestige). Ton niveau et tes kinahs ne baissent pas. Et en pause ou en mode souple, rien du tout.",
"Je mange seulement 2 fois par jour, c’est grave ? Non. Ce qui compte, ce sont tes macros à la fin de la journée.",
"Je ne trouve pas un aliment. Crée-le avec les valeurs de l’étiquette (pour 100 g).",
"Comment gagner plus de kinahs ? Accomplis ta quête (+100), bois assez (+75), dors assez (+75), fais un Repas d’élite (+60), et monte ton Intelligence, ta monture, tes cosmétiques et ta Maison (Odile, Gaspard).",
"Comment avancer plus vite dans l’histoire ? En montant de niveau, donc en faisant tes séances et ta nutrition. Chaque chapitre s’ouvre à un niveau.",
"Je perds un combat. Améliore ton équipement (optimisation automatique), place tes points, ou reviens plus fort. Frère Anselme permet de retenter tout de suite.",
"Mon téléphone change : comment garder ma partie ? Réglages → Sauvegarde → exporte le fichier .json, puis importe-le sur le nouveau téléphone.",
"Une question à laquelle ce guide ne répond pas ? Demande à Daminu dans le Conseil : il connaît tout le jeu et toute l’histoire.",
"J’ai mal quelque part en faisant du sport. Arrête l’exercice. Si la douleur revient, parles-en à un médecin ou à un kiné."
],
"x": []
}
];
/* Quiz du Chasseur : questions tirées du guide (g = fiche du guide) */
const QUIZ = [
{
"id": "r1",
"cat": "regles",
"g": "principe",
"q": "Combien d’XP rapporte une séance complète ?",
"a": "375 XP",
"w": [
"100 XP",
"1 000 XP",
"Aucune, seuls les combats donnent de l’XP"
],
"e": "Une séance complète rapporte 375 XP, autant qu’une nutrition complète (4 objectifs sur 4)."
},
{
"id": "r2",
"cat": "regles",
"g": "principe",
"q": "D’où vient l’XP dans Elyos ?",
"a": "Seulement de tes vrais efforts : séances et nutrition",
"w": [
"Des combats et des expéditions",
"Des achats en boutique",
"Du temps passé dans le monde ouvert"
],
"e": "L’XP ne vient que de tes efforts réels. Les combats donnent des kinahs et des objets, jamais d’XP."
},
{
"id": "r3",
"cat": "regles",
"g": "regles",
"q": "Tu rates ta quête un jour sans pause. Que perds-tu ?",
"a": "Seulement du prestige (40 points et 400 XP de prestige)",
"w": [
"150 XP et 100 kinahs",
"Un niveau",
"Tout ton équipement"
],
"e": "Les pénalités ne touchent plus ton XP ni tes kinahs : seulement le prestige."
},
{
"id": "r4",
"cat": "regles",
"g": "regles",
"q": "Un jour de repos (sans séance prévue), qu’est-ce qui compte pour la quête ?",
"a": "Seulement la nourriture (4 objectifs)",
"w": [
"Rien du tout",
"Une séance de remplacement",
"Seulement l’eau et le sommeil"
],
"e": "Un jour sans séance prévue est un jour de repos : la quête, c’est la nourriture."
},
{
"id": "r5",
"cat": "regles",
"g": "regles",
"q": "Combien de clés de Faille gagnes-tu pour une quête quotidienne accomplie ?",
"a": "3 clés",
"w": [
"1 clé",
"10 clés",
"Aucune"
],
"e": "+3 par quête accomplie, +1 par séance complète, +1 par journée de nourriture 4 sur 4."
},
{
"id": "r6",
"cat": "regles",
"g": "regles",
"q": "Combien de kinahs en plus si la quête du jour est accomplie ?",
"a": "+100 kinahs",
"w": [
"+10 kinahs",
"+1 000 kinahs",
"Aucun"
],
"e": "La quête accomplie ajoute 100 kinahs, en plus des kinahs gagnés avec l’XP et des primes."
},
{
"id": "r7",
"cat": "regles",
"g": "regles",
"q": "Où gagne-t-on des points de prestige ?",
"a": "Au Donjon et à la Nutrition",
"w": [
"À l’arène",
"En expédition",
"En achetant des cosmétiques"
],
"e": "Seuls le Donjon et la Nutrition donnent du prestige, jusqu’à 60 points par jour."
},
{
"id": "r8",
"cat": "regles",
"g": "pause",
"q": "Tu pars en vacances une semaine. Que faire pour ne rien perdre ?",
"a": "Mettre le jeu en pause dans les Réglages",
"w": [
"Supprimer l’appli",
"Rien, c’est automatique",
"Acheter une monture"
],
"e": "Pendant une pause, pas de pénalité et ta série n’est pas cassée."
},
{
"id": "r9",
"cat": "regles",
"g": "pause",
"q": "Que fait le mode souple ?",
"a": "Les jours sans séance obligatoire, tu ne perds rien si tu ne tiens pas tes macros",
"w": [
"Il double l’XP",
"Il supprime les séances",
"Il rend les combats plus faciles"
],
"e": "En mode souple, si tu tiens tes macros tu gagnes les récompenses ; sinon tu ne gagnes rien mais tu ne perds rien."
},
{
"id": "r10",
"cat": "regles",
"g": "principe",
"q": "Une nutrition complète, c’est…",
"a": "Atteindre les 4 objectifs : calories, protéines, glucides, lipides",
"w": [
"Manger 3 repas",
"Boire 3 litres d’eau",
"Manger 5 fruits et légumes"
],
"e": "Les 4 barres de la Nutrition doivent finir dans le vert."
},
{
"id": "m1",
"cat": "muscu",
"g": "muscu",
"q": "Que veut dire « 3 × 10 » ?",
"a": "3 séries de 10 répétitions",
"w": [
"10 séries de 3 répétitions",
"3 minutes de repos, 10 fois",
"30 kg"
],
"e": "Une série, c’est un paquet de répétitions à la suite. 3 × 10 = 3 séries de 10."
},
{
"id": "m2",
"cat": "muscu",
"g": "muscu",
"q": "Une répétition, c’est…",
"a": "Faire le mouvement une fois",
"w": [
"Faire tout l’exercice",
"Une pause entre deux séries",
"Une séance complète"
],
"e": "Une « rép », c’est descendre puis remonter une fois."
},
{
"id": "m3",
"cat": "muscu",
"g": "progression",
"q": "Ta fourchette est 8 à 12 répétitions. Tu fais 12 sur toutes tes séries. Que faire ?",
"a": "Ajouter un peu de poids et repartir vers 8",
"w": [
"Arrêter l’exercice",
"Faire 20 répétitions",
"Baisser le poids"
],
"e": "C’est la double progression : d’abord plus de répétitions, puis plus de poids."
},
{
"id": "m4",
"cat": "muscu",
"g": "muscu",
"q": "Quand le muscle grandit-il ?",
"a": "Pendant le repos (sommeil et récupération)",
"w": [
"Seulement pendant la séance",
"Quand on transpire",
"Quand on a des courbatures"
],
"e": "Le muscle se reconstruit pendant le repos : dormir et manger assez de protéines, c’est aussi s’entraîner."
},
{
"id": "m5",
"cat": "muscu",
"g": "muscu",
"q": "Le bon poids pour une série, c’est un poids où…",
"a": "Les dernières répétitions sont dures, mais restent propres",
"w": [
"Tu ne sens rien",
"Tu dois tordre ton corps pour finir",
"Tu ne peux faire qu’une répétition"
],
"e": "Si tu dois te tordre pour finir, c’est trop lourd."
},
{
"id": "m6",
"cat": "muscu",
"g": "muscu",
"q": "Tu sens une douleur dans une articulation pendant un exercice. Que faire ?",
"a": "Arrêter l’exercice, et consulter si ça revient",
"w": [
"Continuer plus fort",
"Ajouter du poids",
"Ignorer, ça passe toujours"
],
"e": "Une douleur articulaire n’est pas une fatigue musculaire : arrête, et parles-en à un médecin ou un kiné si elle revient."
},
{
"id": "m7",
"cat": "muscu",
"g": "suivi",
"q": "Que signifie « 1RM » ?",
"a": "Le poids max que tu pourrais soulever une seule fois",
"w": [
"Une répétition par minute",
"Un repos de 1 minute",
"Le premier record du mois"
],
"e": "L’appli l’estime à partir de tes séries : pas besoin de le tester."
},
{
"id": "m8",
"cat": "muscu",
"g": "suivi",
"q": "À quoi sert une semaine de décharge ?",
"a": "À laisser le corps récupérer pour progresser longtemps",
"w": [
"À doubler le poids",
"À arrêter le sport",
"À gagner plus de kinahs"
],
"e": "Après environ 6 semaines d’affilée, une semaine plus légère aide à récupérer."
},
{
"id": "m9",
"cat": "muscu",
"g": "donjon",
"q": "Que se passe-t-il quand tu coches une série dans le Donjon ?",
"a": "Le minuteur de repos se lance tout seul",
"w": [
"La séance est terminée",
"Tu perds des kinahs",
"L’exercice est supprimé"
],
"e": "Le minuteur démarre avec la pause prévue pour l’exercice."
},
{
"id": "m10",
"cat": "muscu",
"g": "programme",
"q": "Combien d’heures de repos le Programme sur mesure laisse-t-il à chaque muscle entre deux séances ?",
"a": "48 heures",
"w": [
"2 heures",
"1 semaine",
"Aucune"
],
"e": "Le Système vérifie que chaque muscle a 48 h de repos entre deux séances."
},
{
"id": "m11",
"cat": "muscu",
"g": "muscu",
"q": "Avant une séance, il faut…",
"a": "S’échauffer : 5 minutes de cardio léger puis des séries légères",
"w": [
"Manger un gros repas",
"Faire directement sa série la plus lourde",
"Dormir"
],
"e": "L’échauffement prépare les muscles et les articulations."
},
{
"id": "n1",
"cat": "nutri",
"g": "nutri",
"q": "Que sont les « macros » ?",
"a": "Calories, protéines, glucides, lipides",
"w": [
"Les vitamines",
"Les repas du jour",
"Les minéraux"
],
"e": "Ce sont les 4 objectifs de la Nutrition."
},
{
"id": "n2",
"cat": "nutri",
"g": "nutri",
"q": "Quel nutriment construit et répare les muscles ?",
"a": "Les protéines",
"w": [
"Les glucides",
"Les lipides",
"L’eau"
],
"e": "Viande, poisson, œufs, fromage blanc, skyr, lentilles, tofu…"
},
{
"id": "n3",
"cat": "nutri",
"g": "nutri",
"q": "Lequel de ces aliments est surtout une source de glucides ?",
"a": "Le riz",
"w": [
"Le blanc de poulet",
"L’huile d’olive",
"Le thon"
],
"e": "Riz, pâtes, pain, pommes de terre, flocons d’avoine et fruits donnent l’énergie."
},
{
"id": "n4",
"cat": "nutri",
"g": "nutri",
"q": "Lequel est surtout une source de lipides (graisses) ?",
"a": "L’huile d’olive",
"w": [
"Le skyr",
"Le riz",
"La pomme"
],
"e": "Huile, beurre de cacahuète, avocat, noix, poissons gras : utiles en quantité raisonnable."
},
{
"id": "n5",
"cat": "nutri",
"g": "nutri",
"q": "Pour prendre du muscle, en général on mange…",
"a": "Un peu plus de calories que ce qu’on dépense",
"w": [
"Beaucoup moins que ce qu’on dépense",
"Seulement des protéines",
"Un seul repas par semaine"
],
"e": "Pour perdre du gras, c’est l’inverse : un peu moins."
},
{
"id": "n6",
"cat": "nutri",
"g": "proteines",
"q": "La densité protéique, c’est…",
"a": "Les grammes de protéines pour 100 kcal",
"w": [
"Le poids de l’aliment",
"Le prix au kilo",
"Le nombre de repas par jour"
],
"e": "Plus elle est haute, plus l’aliment donne de protéines sans trop de calories."
},
{
"id": "n7",
"cat": "nutri",
"g": "proteines",
"q": "À partir de quelle densité protéique un aliment est-il excellent ?",
"a": "8 g de protéines pour 100 kcal",
"w": [
"1 g pour 100 kcal",
"50 g pour 100 kcal",
"0,5 g pour 100 kcal"
],
"e": "À partir de 8 : blanc de poulet, thon, skyr, blanc d’œuf…"
},
{
"id": "n8",
"cat": "nutri",
"g": "proteines",
"q": "Que faut-il pour valider un Repas d’élite ?",
"a": "Densité de la journée ≥ 8 g/100 kcal ET au moins 85 % de tes calories",
"w": [
"Manger un steak",
"Manger avant midi",
"Ne manger que des protéines"
],
"e": "Les 85 % évitent de valider une journée où l’on ne mange qu’une boîte de thon."
},
{
"id": "n9",
"cat": "nutri",
"g": "proteines",
"q": "Combien rapporte un Repas d’élite ?",
"a": "+60 kinahs",
"w": [
"+6 kinahs",
"+600 kinahs",
"+375 XP"
],
"e": "Et des trophées pour 3, 7 et 30 jours d’élite."
},
{
"id": "n10",
"cat": "nutri",
"g": "nutri",
"q": "Faut-il obligatoirement manger matin, midi et soir ?",
"a": "Non : 1, 2, 3 repas ou plus, l’important ce sont les macros",
"w": [
"Oui, sinon la quête échoue",
"Oui, plus une collation",
"Non, il faut 6 repas"
],
"e": "Tu choisis ton nombre de repas : seul compte le total de la journée."
},
{
"id": "n11",
"cat": "nutri",
"g": "eau",
"q": "Combien d’eau pour la prime de +75 kinahs ?",
"a": "Entre 2,5 et 3 litres",
"w": [
"50 cl",
"5 litres ou plus",
"1 verre"
],
"e": "Entre 2,5 et 3 litres : +75 kinahs."
},
{
"id": "n12",
"cat": "nutri",
"g": "eau",
"q": "Combien d’heures de sommeil pour la prime de +75 kinahs ?",
"a": "8 heures ou plus",
"w": [
"4 heures",
"6 heures",
"12 heures exactement"
],
"e": "8 heures de sommeil ou plus : +75 kinahs."
},
{
"id": "n13",
"cat": "nutri",
"g": "journal",
"q": "Ton aliment n’est pas dans la base. Que faire ?",
"a": "Le créer avec les valeurs pour 100 g de l’étiquette",
"w": [
"Ne pas le noter",
"Noter un autre aliment au hasard",
"Attendre une mise à jour"
],
"e": "Il sera gardé pour la prochaine fois."
},
{
"id": "n14",
"cat": "nutri",
"g": "objectifs",
"q": "Un objectif de type « Minimum » veut dire…",
"a": "Au moins ce chiffre",
"w": [
"Pas plus que ce chiffre",
"Exactement ce chiffre",
"Que l’objectif est désactivé"
],
"e": "Cible = proche du chiffre, Minimum = au moins, Maximum = pas plus."
},
{
"id": "n15",
"cat": "nutri",
"g": "prefs",
"q": "Que fait le mode « Express » des préférences ?",
"a": "Il ne propose que des aliments prêts en quelques minutes",
"w": [
"Il accélère le jeu",
"Il supprime les repas",
"Il double les kinahs"
],
"e": "Aliments prêts à manger ou 1 à 3 min au micro-ondes ou à la poêle (badge ⚡)."
},
{
"id": "n16",
"cat": "nutri",
"g": "proteines",
"q": "Que fait l’optimiseur de repas ?",
"a": "Il remplace des aliments par d’autres plus protéinés, pour les mêmes calories",
"w": [
"Il cuisine à ta place",
"Il supprime les glucides",
"Il achète tes courses"
],
"e": "Même famille d’aliments, plus de protéines, et tu acceptes ou non chaque changement."
},
{
"id": "n17",
"cat": "nutri",
"g": "courses",
"q": "Dans « Préparer mes courses », que veut dire une quantité laissée sur « auto » ?",
"a": "Le Système calcule les grammes pour tes objectifs",
"w": [
"L’aliment est retiré",
"Tu en manges 100 g",
"L’aliment est gratuit"
],
"e": "Une quantité écrite à la main reste fixe ; « auto » est calculée."
},
{
"id": "n18",
"cat": "nutri",
"g": "express-semaine",
"q": "Comment partager ta semaine type avec un ami ?",
"a": "Avec le bouton Partager d’un profil de repas (lien ou code ER1)",
"w": [
"En lui envoyant ta sauvegarde",
"C’est impossible",
"En lui prêtant ton téléphone"
],
"e": "Chez ton ami, les grammes sont recalculés pour ses propres objectifs."
},
{
"id": "n19",
"cat": "nutri",
"g": "objectifs",
"q": "Avec l’option « jours d’entraînement et de repos », les jours de séance on mange…",
"a": "Plus de glucides",
"w": [
"Moins de protéines",
"Aucune graisse",
"Rien"
],
"e": "Plus de glucides pour l’énergie les jours de séance, un peu moins les jours de repos."
},
{
"id": "a1",
"cat": "aides",
"g": "aides",
"q": "Quand les quêtes de la semaine sont-elles renouvelées ?",
"a": "Chaque lundi",
"w": [
"Chaque jour",
"Chaque mois",
"Jamais"
],
"e": "Trois objectifs réels, renouvelés chaque lundi, qui rapportent kinahs et matériaux."
},
{
"id": "a2",
"cat": "aides",
"g": "conseil",
"q": "Quel personnage du Conseil est le coach de sport et de nutrition ?",
"a": "Pernos",
"w": [
"Daminu",
"Mira",
"Théo"
],
"e": "Pernos donne de vrais conseils en regardant tes données. Daminu, lui, connaît tout le jeu et l’histoire."
},
{
"id": "a3",
"cat": "aides",
"g": "conseil",
"q": "Qui connaît tout le lore et toutes les règles du jeu ?",
"a": "Daminu, l’Arbre séculaire",
"w": [
"Le marchand louche",
"Pernos",
"Personne"
],
"e": "Pose-lui n’importe quelle question ; pour un secret pas encore découvert, il te prévient d’abord."
},
{
"id": "a4",
"cat": "aides",
"g": "save",
"q": "Tu changes de téléphone. Comment garder ta partie ?",
"a": "Exporter la sauvegarde (.json) puis l’importer",
"w": [
"C’est automatique dans le cloud",
"Recommencer à zéro",
"Envoyer un mail au Système"
],
"e": "Tout est sur ton appareil : pense à exporter de temps en temps."
},
{
"id": "a5",
"cat": "aides",
"g": "aides",
"q": "Où se trouve le Conseil du Système (conseils concrets à appliquer) ?",
"a": "À la fin du bilan du mois",
"w": [
"Dans la boutique",
"Dans l’arène",
"Dans le récit"
],
"e": "Un bouton applique chaque conseil, un autre l’annule."
},
{
"id": "h1",
"cat": "heros",
"g": "stats",
"q": "À quoi sert l’Intelligence ?",
"a": "+0,25 % d’XP et de kinahs gagnés par point",
"w": [
"Plus de points de vie",
"Plus de coups critiques",
"Courir plus vite"
],
"e": "Force = dégâts, Agilité = critiques et esquive, Endurance = vie et défense."
},
{
"id": "h2",
"cat": "heros",
"g": "stats",
"q": "À quel niveau atteint-on le rang D ?",
"a": "Niveau 10",
"w": [
"Niveau 2",
"Niveau 50",
"Niveau 100"
],
"e": "E au 1, D au 10, C au 20, B au 30, A au 40, S au 50, Nation au 60, Divin au 65."
},
{
"id": "h3",
"cat": "heros",
"g": "stats",
"q": "Tu t’es trompé en plaçant tes points. Que faire ?",
"a": "Utiliser la flèche qui tourne : tes points te sont rendus gratuitement",
"w": [
"Recommencer la partie",
"Payer 10 000 kinahs",
"Rien, c’est définitif"
],
"e": "Autant de fois que tu veux."
},
{
"id": "h4",
"cat": "heros",
"g": "classes",
"q": "Quelle classe soigne et protège ?",
"a": "Le Clerc",
"w": [
"L’Assassin",
"Le Gladiateur",
"Le Pistolero"
],
"e": "Le Clerc a des soins instantanés et continus, et même une résurrection."
},
{
"id": "h5",
"cat": "heros",
"g": "classes",
"q": "Quelle classe attaque uniquement à l’arc ?",
"a": "Le Rôdeur",
"w": [
"Le Templier",
"Le Barde",
"L’Éthertech"
],
"e": "Arc et pièges posés au sol."
},
{
"id": "h6",
"cat": "heros",
"g": "classes",
"q": "Combien de classes compte le jeu ?",
"a": "12",
"w": [
"4",
"6",
"30"
],
"e": "Gladiateur, Templier, Assassin, Rôdeur, Sorcier, Spiritualiste, Clerc, Aède, Pistolero, Éthertech, Barde, Peintre."
},
{
"id": "h7",
"cat": "heros",
"g": "classes",
"q": "Quelle classe pilote une armure mécanique, le Mecha ?",
"a": "L’Éthertech",
"w": [
"Le Peintre",
"Le Sorcier",
"L’Aède"
],
"e": "Le Mecha frappe fort et encaisse à sa place."
},
{
"id": "l1",
"cat": "lore",
"g": "histoire",
"q": "Comment s’appelle la ville où se passe l’histoire ?",
"a": "Vespérane",
"w": [
"Clairval",
"Babel",
"Haute-Brume"
],
"e": "Clairval et Haute-Brume sont des lieux autour ; Vespérane est la ville."
},
{
"id": "l2",
"cat": "lore",
"g": "histoire",
"q": "Au début de l’histoire, quel est ton rang de Chasseur ?",
"a": "Rang E, le plus faible",
"w": [
"Rang S",
"Rang A",
"Monarque"
],
"e": "Celui qu’on appelle pour porter les sacs."
},
{
"id": "l3",
"cat": "lore",
"g": "histoire",
"q": "Qu’est-ce qu’une Faille ?",
"a": "Un passage vers un donjon rempli de monstres",
"w": [
"Une boutique",
"Une classe de personnage",
"Un type de monture"
],
"e": "Les Chasseurs y entrent pour les fermer."
},
{
"id": "l4",
"cat": "lore",
"g": "histoire",
"q": "Combien y a-t-il de Monarques ?",
"a": "Neuf",
"w": [
"Trois",
"Douze",
"Un seul"
],
"e": "Chacun est un désir bon devenu absolu, et garde une clé."
},
{
"id": "l5",
"cat": "lore",
"g": "tomes",
"q": "Comment s’appelle le Tome I ?",
"a": "« Le Livre de l’Ombre »",
"w": [
"« La Balance »",
"« Mille visages »",
"« Le Cœur de givre »"
],
"e": "Il raconte l’éveil du Joueur, la Porte et l’Architecte."
},
{
"id": "l6",
"cat": "lore",
"g": "tomes",
"q": "Combien de fins compte le Tome I ?",
"a": "12",
"w": [
"1",
"4",
"100"
],
"e": "Les autres tomes ont 4 issues chacun."
},
{
"id": "l7",
"cat": "lore",
"g": "tomes",
"q": "Comment débloque-t-on un nouveau chapitre ?",
"a": "En atteignant son niveau, donc en s’entraînant",
"w": [
"En l’achetant",
"En gagnant à l’arène",
"En attendant une semaine"
],
"e": "Chaque chapitre s’ouvre à un certain niveau."
},
{
"id": "l8",
"cat": "lore",
"g": "histoire",
"q": "Par quoi s’ouvre chaque chapitre du récit ?",
"a": "Un verset de la Bible",
"w": [
"Un combat",
"Une recette",
"Une chanson"
],
"e": "Daminu peut t’expliquer chaque verset."
},
{
"id": "l9",
"cat": "lore",
"g": "maison",
"q": "Quel compagnon de la Maison réduit le prix des équipements et montures ?",
"a": "Théo Brasse, le forgeron",
"w": [
"Mira, l’espionne",
"Nour, le chantre",
"Kaël, l’éclaireur"
],
"e": "Théo : −15 % sur les équipements et les montures."
},
{
"id": "l10",
"cat": "lore",
"g": "maison",
"q": "Quelle compagne indique les conditions des fins ?",
"a": "Hélène Varenne, l’archiviste",
"w": [
"Séraphine Roch",
"Dame Odile Fauré",
"Ysolde"
],
"e": "Hélène connaît les archives : elle t’indique les conditions des fins."
},
{
"id": "l11",
"cat": "lore",
"g": "maison",
"q": "Qui donne +10 % de kinahs sur tous les gains ?",
"a": "Dame Odile Fauré, l’intendante",
"w": [
"Gaspard Lenoir",
"Yanis Okoro",
"Frère Anselme"
],
"e": "Gaspard, lui, donne +30 kinahs par quête accomplie."
},
{
"id": "l12",
"cat": "lore",
"g": "tomes",
"q": "Comment s’appelle le Tome XI ?",
"a": "« Celui qui porte les sacs »",
"w": [
"« Le Pain de chaque jour »",
"« Les Inutiles »",
"« La Mer qui oublie »"
],
"e": "Le dernier tome : l’Être absolu et les neuf clés."
},
{
"id": "c1",
"cat": "royaume",
"g": "combats",
"q": "Combien coûte une expédition dans une zone ?",
"a": "1 clé de Faille",
"w": [
"3 clés",
"100 kinahs",
"Rien"
],
"e": "Une Faille hors norme de Monarque coûte 3 clés, l’Être absolu 5."
},
{
"id": "c2",
"cat": "royaume",
"g": "equipement",
"q": "Quelle est la rareté la plus haute du jeu ?",
"a": "De toute éternité",
"w": [
"Légendaire",
"Mythique",
"Épique"
],
"e": "Elle ne se vend pas : on la reçoit en finissant les tomes du récit."
},
{
"id": "c3",
"cat": "royaume",
"g": "equipement",
"q": "Où vaut-il mieux sertir ses runes ?",
"a": "Sur les armures, jamais sur l’arme",
"w": [
"Sur l’arme uniquement",
"Sur la monture",
"Nulle part"
],
"e": "L’arme change quand tu changes de classe ; une rune sertie ne se retire plus."
},
{
"id": "c4",
"cat": "royaume",
"g": "equipement",
"q": "Jusqu’à quel niveau peut-on améliorer un objet ?",
"a": "+4",
"w": [
"+1",
"+10",
"+99"
],
"e": "Avec de la ferraille, de l’éther, des cœurs de Faille et de la cendre de Monarque."
},
{
"id": "c5",
"cat": "royaume",
"g": "boutique",
"q": "Quand passe le marchand itinérant ?",
"a": "Le samedi et le dimanche",
"w": [
"Tous les jours à midi",
"Le lundi",
"Une fois par an"
],
"e": "Ses offres changent chaque semaine."
},
{
"id": "c6",
"cat": "royaume",
"g": "equipement",
"q": "Tu ne sais pas comment t’équiper. Que faire ?",
"a": "Lancer l’optimisation automatique",
"w": [
"Tout revendre",
"Équiper au hasard",
"Changer de classe"
],
"e": "Elle équipe le meilleur de ce que tu as et propose ce qui manque."
},
{
"id": "w1",
"cat": "monde",
"g": "entrer",
"q": "Comment entrer dans le monde ouvert ?",
"a": "Bouton « Entrer dans le monde ouvert » dans Statut",
"w": [
"Dans la Nutrition",
"En finissant le Tome XI",
"Ce n’est pas possible"
],
"e": "Puis choisis le mode mobile ou le mode PC."
},
{
"id": "w2",
"cat": "monde",
"g": "combat-monde",
"q": "Un « ! » rouge apparaît au-dessus d’un ennemi. Que faire ?",
"a": "Esquiver",
"w": [
"Attendre",
"Ranger son arme",
"Ouvrir la carte"
],
"e": "L’esquive est illimitée et te rend intouchable un court instant."
},
{
"id": "w3",
"cat": "monde",
"g": "explorer",
"q": "Que signifie un ✦ après le nom d’une maison ?",
"a": "Il y reste quelque chose à trouver",
"w": [
"Elle est à vendre",
"Elle est fermée",
"C’est ta maison"
],
"e": "Archives, clés ou coffres."
},
{
"id": "w4",
"cat": "monde",
"g": "demeures",
"q": "Où se cache le refuge secret d’une demeure ?",
"a": "Derrière la bibliothèque : tire le livre rouge",
"w": [
"Sous le lit",
"Dans le jardin",
"Sur le toit"
],
"e": "Dedans, « Se ressourcer » lance une respiration calme."
},
{
"id": "w5",
"cat": "monde",
"g": "arene",
"q": "Dans l’arène, qu’arrive-t-il toutes les 5 vagues ?",
"a": "Un champion",
"w": [
"Une pause",
"Un marchand",
"Rien"
],
"e": "Et un drake toutes les 10 vagues."
},
{
"id": "w6",
"cat": "monde",
"g": "entrer",
"q": "Sur PC, quelle touche ouvre la carte ?",
"a": "K",
"w": [
"M",
"Espace",
"Entrée"
],
"e": "Tu peux aussi toucher la mini-carte."
},
{
"id": "w7",
"cat": "monde",
"g": "eternels",
"q": "Que veut dire battre un Éternel « sans filet » ?",
"a": "Sans jamais activer le combat automatique",
"w": [
"Sans arme",
"Sans monture",
"En moins d’une minute"
],
"e": "Cela donne en plus un titre, une aura, des ailes ou une monture uniques."
},
{
"id": "w8",
"cat": "monde",
"g": "explorer",
"q": "Quand apparaît le boss de passage en ville ?",
"a": "Le week-end",
"w": [
"Chaque nuit",
"Le lundi",
"Jamais"
],
"e": "Un boss à ta mesure, différent selon la semaine."
},
{
"id": "w9",
"cat": "monde",
"g": "entrer",
"q": "Comment voler dans le monde ouvert ?",
"a": "Avec le bouton « Vol » (ou la touche B)",
"w": [
"C’est impossible",
"Il faut une monture de rareté Éternel",
"En sautant trois fois"
],
"e": "Tu peux voler depuis n’importe où dehors, aussi haut que tu veux."
},
{
"id": "w10",
"cat": "monde",
"g": "explorer",
"q": "Combien de coffres sont cachés dans le monde ouvert ?",
"a": "60",
"w": [
"6",
"600",
"1"
],
"e": "10 coffres à chaque palier : 1, 5, 10, 20, 30 et 40 clés."
},
{
"id": "w11",
"cat": "monde",
"g": "arene",
"q": "Où se trouve l’arène des Chasseurs ?",
"a": "À l’ouest de la ville",
"w": [
"Sous la cathédrale",
"Au sommet des Monts du Silence",
"Dans le Désert d’Ocre"
],
"e": "Menu → « Aller à l’arène » pour y aller directement."
},
{
"id": "n20",
"cat": "nutri",
"g": "nutri",
"q": "Où trouve-t-on des protéines végétales ?",
"a": "Dans les lentilles et le tofu",
"w": [
"Dans l’huile d’olive",
"Dans le sucre",
"Dans le beurre"
],
"e": "Lentilles, pois chiches, tofu, soja : de bonnes sources de protéines sans viande."
},
{
"id": "n21",
"cat": "nutri",
"g": "nutri",
"q": "Que mesurent les calories (kcal) ?",
"a": "L’énergie apportée par ce que tu manges",
"w": [
"Le poids des aliments",
"La quantité d’eau",
"Le nombre de vitamines"
],
"e": "Pour prendre du muscle on en mange un peu plus que ce qu’on dépense, pour perdre du gras un peu moins."
},
{
"id": "n22",
"cat": "nutri",
"g": "nutri",
"q": "Pour perdre du gras, en général on mange…",
"a": "Un peu moins de calories que ce qu’on dépense",
"w": [
"Beaucoup plus de sucre",
"Aucune protéine",
"Seulement le soir"
],
"e": "Un léger déficit, pas un régime extrême."
},
{
"id": "n23",
"cat": "nutri",
"g": "nutri",
"q": "Quel outil aide le plus à bien compter au début ?",
"a": "Une petite balance de cuisine",
"w": [
"Un mètre ruban",
"Un chronomètre",
"Une calculatrice de poche"
],
"e": "Pèse tes aliments les premières semaines ; après, tu sauras à l’œil."
},
{
"id": "n24",
"cat": "nutri",
"g": "nutri",
"q": "Les lipides, c’est…",
"a": "Les graisses",
"w": [
"Les sucres",
"Les protéines",
"Les fibres"
],
"e": "Utiles en quantité raisonnable : huile d’olive, noix, avocat, poissons gras."
},
{
"id": "n25",
"cat": "nutri",
"g": "nutri",
"q": "À quoi servent surtout les glucides pour le sportif ?",
"a": "À donner de l’énergie pour l’entraînement",
"w": [
"À réparer les os",
"À remplacer l’eau",
"À rien du tout"
],
"e": "Riz, pâtes, pain, pommes de terre, flocons d’avoine, fruits."
},
{
"id": "n26",
"cat": "nutri",
"g": "nutri",
"q": "Lequel de ces aliments est une bonne source de protéines ?",
"a": "Le fromage blanc",
"w": [
"La confiture",
"Le jus d’orange",
"Les chips"
],
"e": "Fromage blanc, skyr, yaourt grec : riches en protéines."
},
{
"id": "n27",
"cat": "nutri",
"g": "journal",
"q": "Comment ajouter un aliment au journal ?",
"a": "« Ajouter », chercher l’aliment, puis indiquer le poids en grammes",
"w": [
"Le photographier",
"Le dire à voix haute",
"Attendre la fin de la journée"
],
"e": "L’appli calcule tout à partir des grammes."
},
{
"id": "n28",
"cat": "nutri",
"g": "journal",
"q": "Que montrent les barres de couleur de la Nutrition ?",
"a": "Où tu en es pour chaque objectif",
"w": [
"Ton niveau",
"Ta vitesse dans le monde ouvert",
"Ton nombre de trophées"
],
"e": "Vert : l’objectif est atteint."
},
{
"id": "n29",
"cat": "nutri",
"g": "journal",
"q": "Qu’est-ce qu’un repas type ?",
"a": "Un repas enregistré pour l’ajouter en un geste",
"w": [
"Un repas obligatoire",
"Un repas offert par le jeu",
"Un repas sans calories"
],
"e": "Pratique pour ton petit-déjeuner habituel, par exemple."
},
{
"id": "n30",
"cat": "nutri",
"g": "journal",
"q": "Peut-on créer un repas type à partir du journal du jour ?",
"a": "Oui",
"w": [
"Non, jamais",
"Seulement le dimanche",
"Seulement au rang S"
],
"e": "Le journal du jour peut devenir un repas type."
},
{
"id": "n31",
"cat": "nutri",
"g": "journal",
"q": "Il te reste des protéines à manger le soir. Que propose le Système ?",
"a": "Des aliments pour combler ce qui manque",
"w": [
"De sauter le repas",
"D’abandonner la quête",
"De boire du soda"
],
"e": "Les suggestions tiennent compte de ce qui reste et de tes préférences."
},
{
"id": "n32",
"cat": "nutri",
"g": "journal",
"q": "Que montre la « Semaine alimentaire » ?",
"a": "Ce que tu as mangé chaque jour de la semaine",
"w": [
"Les menus des restaurants",
"Ta liste de courses",
"Tes records de musculation"
],
"e": "Tu peux y reprendre un aliment ou une journée entière en un geste."
},
{
"id": "n33",
"cat": "nutri",
"g": "journal",
"q": "Quand le bilan des macros de la semaine s’affiche-t-il ?",
"a": "Quand les 7 jours sont renseignés",
"w": [
"Chaque matin",
"Jamais",
"Après 2 jours"
],
"e": "Sur une semaine incomplète, il ne voudrait rien dire."
},
{
"id": "n34",
"cat": "nutri",
"g": "objectifs",
"q": "Où règle-t-on ses objectifs de nourriture ?",
"a": "Réglages → Objectifs nutritionnels",
"w": [
"Dans l’Arsenal",
"Dans le Codex",
"Dans l’arène"
],
"e": "Calories, protéines, glucides, lipides."
},
{
"id": "n35",
"cat": "nutri",
"g": "objectifs",
"q": "Un objectif de type « Cible » veut dire…",
"a": "Être proche du chiffre, avec un écart en % choisi",
"w": [
"Ne jamais l’atteindre",
"Le dépasser d’au moins 50 %",
"Qu’il ne compte pas"
],
"e": "Cible = proche, Minimum = au moins, Maximum = pas plus."
},
{
"id": "n36",
"cat": "nutri",
"g": "objectifs",
"q": "Un objectif de type « Maximum » veut dire…",
"a": "Pas plus que ce chiffre",
"w": [
"Au moins ce chiffre",
"Exactement ce chiffre",
"Le double de ce chiffre"
],
"e": "Pratique pour les lipides, par exemple."
},
{
"id": "n37",
"cat": "nutri",
"g": "objectifs",
"q": "Avec l’option séance/repos et « garder la même semaine », que devient le total de la semaine ?",
"a": "Il reste le même",
"w": [
"Il double",
"Il est divisé par deux",
"Il disparaît"
],
"e": "Les glucides en plus les jours de séance sont retirés des jours de repos."
},
{
"id": "n38",
"cat": "nutri",
"g": "proteines",
"q": "Que montre le badge « 9,3 g P/100 kcal » d’un aliment ?",
"a": "Sa densité protéique",
"w": [
"Son prix",
"Son poids",
"Sa date de péremption"
],
"e": "9,3 g de protéines pour 100 kcal : excellent."
},
{
"id": "n39",
"cat": "nutri",
"g": "proteines",
"q": "Une densité protéique sous 4 g pour 100 kcal signifie que l’aliment…",
"a": "Apporte surtout de l’énergie",
"w": [
"Est interdit",
"Est très protéiné",
"Ne contient rien"
],
"e": "Pâtes, riz, huile : utiles, mais pas pour les protéines."
},
{
"id": "n40",
"cat": "nutri",
"g": "proteines",
"q": "Lequel est un aliment à très haute densité protéique ?",
"a": "Le blanc d’œuf",
"w": [
"Les pâtes",
"Le beurre de cacahuète",
"La banane"
],
"e": "Blanc de poulet, thon, skyr, blanc d’œuf : 8 et plus."
},
{
"id": "n41",
"cat": "nutri",
"g": "proteines",
"q": "Quels sont les deux tris spéciaux de la recherche d’aliments ?",
"a": "« Plus protéiné » et « Protéine la moins chère »",
"w": [
"« Plus sucré » et « Plus gras »",
"« Plus rare » et « Plus beau »",
"« Plus lourd » et « Plus léger »"
],
"e": "Pour bien manger sans se ruiner."
},
{
"id": "n42",
"cat": "nutri",
"g": "proteines",
"q": "Combien de jours de Repas d’élite pour le trophée le plus difficile ?",
"a": "30 jours",
"w": [
"3 jours",
"7 jours",
"365 jours"
],
"e": "Des trophées pour 3 jours d’affilée, 7 et 30 jours."
},
{
"id": "n43",
"cat": "nutri",
"g": "proteines",
"q": "Que fait l’optimiseur quand il propose un changement ?",
"a": "Tu acceptes ou non chaque changement",
"w": [
"Il l’applique sans demander",
"Il supprime le repas",
"Il change ta classe"
],
"e": "Tu gardes toujours la main."
},
{
"id": "n44",
"cat": "nutri",
"g": "proteines",
"q": "Peut-on recevoir un rappel le soir pour le Repas d’élite ?",
"a": "Oui, à l’heure de ton choix",
"w": [
"Non",
"Seulement le lundi",
"Seulement par courrier"
],
"e": "Une notification si ta journée n’est pas encore d’élite."
},
{
"id": "n45",
"cat": "nutri",
"g": "prefs",
"q": "Où indiquer que tu ne manges pas de porc ?",
"a": "Dans « Mes préférences alimentaires »",
"w": [
"Dans l’Arsenal",
"Dans la Salle de musique",
"Dans l’arène"
],
"e": "Régimes, aliments exclus et aliments aimés."
},
{
"id": "n46",
"cat": "nutri",
"g": "prefs",
"q": "Que fait le bouton « Exclure » sur la fiche d’un aliment ?",
"a": "Le Système ne te le propose plus",
"w": [
"Il le supprime du monde",
"Il le rend gratuit",
"Il double ses protéines"
],
"e": "Il est aussi signalé s’il apparaît dans ton plan de courses."
},
{
"id": "n47",
"cat": "nutri",
"g": "prefs",
"q": "Que fait « Ne me proposer que mes favoris » ?",
"a": "Le Système ne propose plus que les aliments que tu aimes",
"w": [
"Il cache tous les aliments",
"Il commande à manger",
"Il change tes objectifs"
],
"e": "Idéal si tu n’aimes que peu d’aliments."
},
{
"id": "n48",
"cat": "nutri",
"g": "prefs",
"q": "Combien de temps au plus prennent les repas express tout faits ?",
"a": "5 minutes",
"w": [
"30 minutes",
"1 heure",
"2 heures"
],
"e": "15 repas, riches en protéines, filtrés selon ton régime."
},
{
"id": "n49",
"cat": "nutri",
"g": "prefs",
"q": "Quel badge marque un aliment express ?",
"a": "⚡",
"w": [
"★",
"♪",
"✦"
],
"e": "Prêt à manger ou 1 à 3 minutes au micro-ondes ou à la poêle."
},
{
"id": "n50",
"cat": "nutri",
"g": "prefs",
"q": "Tu cherches « thon » dans la base. Que s’affiche en plus des aliments ?",
"a": "Les repas qui contiennent du thon",
"w": [
"Des pêcheurs",
"Des recettes de dessert",
"Rien de plus"
],
"e": "Repas types et repas express qui en contiennent."
},
{
"id": "n51",
"cat": "nutri",
"g": "courses",
"q": "Dans « Préparer mes courses », que sont les menus A, B, C ?",
"a": "Différents menus pour un même moment de la journée",
"w": [
"Des niveaux de difficulté",
"Des magasins",
"Des classes"
],
"e": "Ils alternent d’un jour à l’autre."
},
{
"id": "n52",
"cat": "nutri",
"g": "courses",
"q": "Une quantité écrite à la main dans un menu (ex. 5 g de créatine)…",
"a": "Reste fixe",
"w": [
"Est doublée",
"Est ignorée",
"Est recalculée chaque jour"
],
"e": "Seules les quantités « auto » sont calculées."
},
{
"id": "n53",
"cat": "nutri",
"g": "courses",
"q": "Que fait « Qu’as-tu déjà à la maison ? »",
"a": "Retire ou déduit de la liste ce que tu as déjà",
"w": [
"Te vend des aliments",
"Compte tes meubles",
"Ajoute des aliments"
],
"e": "Sans quantité : retiré ; avec une quantité : déduite."
},
{
"id": "n54",
"cat": "nutri",
"g": "courses",
"q": "Pour quelle durée peut-on faire la liste de courses ?",
"a": "1, 2 ou 3 semaines, ou 1 mois",
"w": [
"Seulement 1 jour",
"1 an",
"10 ans"
],
"e": "La liste se partage ou se télécharge."
},
{
"id": "n55",
"cat": "nutri",
"g": "courses",
"q": "Un aliment exclu se trouve dans ton plan de courses. Que fait l’appli ?",
"a": "Elle le signale et propose des remplaçants",
"w": [
"Elle bloque l’appli",
"Elle l’achète quand même",
"Rien"
],
"e": "Tu choisis le remplaçant."
},
{
"id": "n56",
"cat": "nutri",
"g": "courses",
"q": "Les prix de la liste de courses…",
"a": "Sont estimés et modifiables",
"w": [
"Sont fixés par la loi",
"Sont toujours à zéro",
"Ne s’affichent jamais"
],
"e": "Le budget de la semaine s’ajuste à tes prix."
},
{
"id": "n57",
"cat": "nutri",
"g": "express-semaine",
"q": "Que fait « Semaine express automatique » ?",
"a": "Remplit tes menus avec des repas express adaptés à tes objectifs",
"w": [
"Supprime tes menus",
"Te fait gagner un niveau",
"Commande tes courses"
],
"e": "Ensuite, la liste de courses se génère."
},
{
"id": "n58",
"cat": "nutri",
"g": "express-semaine",
"q": "Dans « Semaine express à la carte », combien de repas par jour peux-tu choisir ?",
"a": "De 1 à 6 et plus",
"w": [
"Toujours 3",
"Toujours 5",
"Seulement 2"
],
"e": "Le Système calcule les grammes pour atteindre tes macros."
},
{
"id": "n59",
"cat": "nutri",
"g": "express-semaine",
"q": "Moins de repas par jour, c’est…",
"a": "Des portions plus grosses à chaque repas",
"w": [
"Moins de protéines au total",
"Une pénalité",
"Impossible"
],
"e": "C’est ton choix : l’important, ce sont les macros."
},
{
"id": "n60",
"cat": "nutri",
"g": "express-semaine",
"q": "Combien de profils de repas peut-on sauvegarder ?",
"a": "8",
"w": [
"1",
"3",
"100"
],
"e": "Un toucher les recharge."
},
{
"id": "n61",
"cat": "nutri",
"g": "express-semaine",
"q": "Que permet « Selon mon programme » ?",
"a": "Un profil de repas pour les jours de séance et un autre pour les jours de repos",
"w": [
"De changer de classe",
"De sauter des séances",
"De doubler l’XP"
],
"e": "Si ton planning change, le plan suit tout seul."
},
{
"id": "n62",
"cat": "nutri",
"g": "express-semaine",
"q": "Ton ami importe ton profil de repas. Les grammes sont calculés pour…",
"a": "Ses propres objectifs",
"w": [
"Tes objectifs",
"Un adulte moyen",
"Personne"
],
"e": "Le profil ne contient que les repas choisis."
},
{
"id": "n63",
"cat": "nutri",
"g": "eau",
"q": "L’eau et le sommeil sont-ils obligatoires pour réussir la quête ?",
"a": "Non, ce sont des bonus de kinahs",
"w": [
"Oui, sinon pénalité",
"Oui, seulement le lundi",
"Non, ils ne servent à rien"
],
"e": "Mais ils comptent beaucoup pour récupérer."
},
{
"id": "n64",
"cat": "nutri",
"g": "eau",
"q": "Tu bois 4 litres d’eau. Gagnes-tu la prime d’eau ?",
"a": "Non, il faut être entre 2,5 et 3 litres",
"w": [
"Oui, plus on boit mieux c’est",
"Oui, le double",
"Non, il faut 10 litres"
],
"e": "La prime demande entre 2,5 et 3 litres."
},
{
"id": "n65",
"cat": "nutri",
"g": "eau",
"q": "Il existe aussi des quêtes de la semaine sur…",
"a": "L’eau et le sommeil",
"w": [
"Les jeux vidéo",
"Le shopping",
"La météo"
],
"e": "Par exemple : boire assez 5 jours, ou dormir 8 h 4 nuits."
},
{
"id": "m12",
"cat": "muscu",
"g": "muscu",
"q": "Combien de temps de repos entre deux séries, en général ?",
"a": "1 à 3 minutes",
"w": [
"5 secondes",
"20 minutes",
"1 heure"
],
"e": "Plus l’exercice est lourd, plus tu te reposes longtemps."
},
{
"id": "m13",
"cat": "muscu",
"g": "muscu",
"q": "Qu’est-ce qu’un « exercice » ?",
"a": "Un mouvement, par exemple le squat",
"w": [
"Une séance entière",
"Un repas",
"Un muscle"
],
"e": "Le développé couché, le squat, le rowing… sont des exercices."
},
{
"id": "m14",
"cat": "muscu",
"g": "muscu",
"q": "Le squat, c’est…",
"a": "S’accroupir et se relever, souvent avec un poids",
"w": [
"Pousser une barre allongé",
"Courir sur place",
"Tirer une corde"
],
"e": "Un grand classique pour les cuisses et les fessiers."
},
{
"id": "m15",
"cat": "muscu",
"g": "muscu",
"q": "Le développé couché, c’est…",
"a": "Pousser une barre allongé sur un banc",
"w": [
"S’accroupir",
"Sauter",
"Nager"
],
"e": "Un exercice pour les pectoraux."
},
{
"id": "m16",
"cat": "muscu",
"g": "muscu",
"q": "Tu ne connais pas un mouvement. Que faire ?",
"a": "Regarder une vidéo et commencer très léger",
"w": [
"Prendre le plus lourd possible",
"L’ignorer pour toujours",
"Le faire les yeux fermés"
],
"e": "La technique d’abord, le poids ensuite."
},
{
"id": "m17",
"cat": "muscu",
"g": "muscu",
"q": "Faut-il aller jusqu’à l’échec complet à chaque série ?",
"a": "Non, les dernières répétitions doivent être dures mais propres",
"w": [
"Oui, toujours",
"Oui, sinon la séance ne compte pas",
"Il faut s’arrêter à la première répétition"
],
"e": "L’échec complet n’est pas obligatoire."
},
{
"id": "m18",
"cat": "muscu",
"g": "progression",
"q": "Dans la double progression, que fait-on d’abord ?",
"a": "Ajouter des répétitions",
"w": [
"Ajouter du poids",
"Retirer des séries",
"Changer d’exercice"
],
"e": "Le poids augmente seulement quand le haut de la fourchette est atteint."
},
{
"id": "m19",
"cat": "muscu",
"g": "progression",
"q": "Combien de poids ajouter quand on monte de charge ?",
"a": "Un peu : 1 à 2 kg",
"w": [
"Le double",
"20 kg d’un coup",
"Rien"
],
"e": "Puis on repart vers le bas de la fourchette."
},
{
"id": "m20",
"cat": "muscu",
"g": "progression",
"q": "Où trouver le tableau de la double progression dans l’appli ?",
"a": "Dans le Donjon, « Règles du Système »",
"w": [
"Dans la Boutique",
"Dans la Salle de musique",
"Dans le Codex"
],
"e": "Avec un exemple sur 4 semaines."
},
{
"id": "m21",
"cat": "muscu",
"g": "donjon",
"q": "Que sont les « vraies séries » ?",
"a": "Les séries que tu coches une par une dès qu’elles sont faites",
"w": [
"Des séries imaginaires",
"Des séries offertes",
"Des séries sans poids"
],
"e": "Le minuteur de repos se lance à chaque série cochée."
},
{
"id": "m22",
"cat": "muscu",
"g": "donjon",
"q": "Quand une séance est-elle validée ?",
"a": "Quand tous les exercices sont validés",
"w": [
"Après 5 minutes",
"Dès le premier exercice",
"Quand on ouvre l’appli"
],
"e": "Un résumé de fin de séance s’affiche alors."
},
{
"id": "m23",
"cat": "muscu",
"g": "donjon",
"q": "Que signifie l’étoile ★ dans le suivi ?",
"a": "Un record",
"w": [
"Un exercice raté",
"Un jour de pause",
"Une rune"
],
"e": "Les records battus apparaissent aussi dans le résumé de fin de séance."
},
{
"id": "m24",
"cat": "muscu",
"g": "donjon",
"q": "Pourquoi écrire le poids utilisé ?",
"a": "Pour que l’appli te le rappelle la prochaine fois",
"w": [
"Pour perdre de l’XP",
"Pour changer de classe",
"Ça ne sert à rien"
],
"e": "Et pour suivre ta progression."
},
{
"id": "m25",
"cat": "muscu",
"g": "programme",
"q": "Quels objectifs propose le Programme sur mesure ?",
"a": "Galbe, Masse (Push/Pull/Legs), Force, Remise en forme",
"w": [
"Vitesse, Natation, Danse, Yoga",
"Seulement Force",
"Aucun"
],
"e": "Puis le nombre de jours, le niveau et les pectoraux."
},
{
"id": "m26",
"cat": "muscu",
"g": "programme",
"q": "Combien de jours de salle par semaine peut-on choisir dans le Programme sur mesure ?",
"a": "De 2 à 6",
"w": [
"Toujours 7",
"Seulement 1",
"De 10 à 12"
],
"e": "Le Système répartit les séances sur la semaine."
},
{
"id": "m27",
"cat": "muscu",
"g": "programme",
"q": "Combien d’exercices par muscle dans la Bibliothèque ?",
"a": "7",
"w": [
"1",
"50",
"3"
],
"e": "Choisis parce qu’ils sont simples et efficaces."
},
{
"id": "m28",
"cat": "muscu",
"g": "programme",
"q": "Que veut dire « Push / Pull / Legs » ?",
"a": "Poussée, tirage et jambes dans des séances séparées",
"w": [
"Courir, sauter, nager",
"Matin, midi, soir",
"Lundi, mardi, mercredi"
],
"e": "Le grand classique pour prendre du muscle partout."
},
{
"id": "m29",
"cat": "muscu",
"g": "programme",
"q": "Où voir les changements faits à ton programme ?",
"a": "Dans « Historique du programme »",
"w": [
"Dans l’arène",
"Dans la Boutique",
"Nulle part"
],
"e": "Tu vois ce qui a changé et quand."
},
{
"id": "m30",
"cat": "muscu",
"g": "programme",
"q": "L’objectif « Remise en forme » est fait pour…",
"a": "Débuter ou reprendre",
"w": [
"Les champions olympiques",
"Les jours de pause",
"Les combats"
],
"e": "Tout le corps, mouvements simples et sûrs."
},
{
"id": "m31",
"cat": "muscu",
"g": "suivi",
"q": "Que proposent les « charges de travail » ?",
"a": "Le poids à utiliser selon le nombre de répétitions",
"w": [
"Des horaires de travail",
"Des tenues",
"Des montures"
],
"e": "Calculées à partir de ton 1RM estimé."
},
{
"id": "m32",
"cat": "muscu",
"g": "suivi",
"q": "Faut-il tester son 1RM pour de vrai ?",
"a": "Non, l’appli l’estime à partir de tes séries",
"w": [
"Oui, chaque jour",
"Oui, sinon pas d’XP",
"Oui, à chaque séance"
],
"e": "Avec la formule d’Epley."
},
{
"id": "m33",
"cat": "muscu",
"g": "suivi",
"q": "Que fait un défi personnel ?",
"a": "Il suit ta progression vers un objectif de charge et estime le temps restant",
"w": [
"Il change ta classe",
"Il t’oblige à t’entraîner 7 jours sur 7",
"Il retire des kinahs"
],
"e": "Par exemple 60 kg au développé couché."
},
{
"id": "m34",
"cat": "muscu",
"g": "suivi",
"q": "Que montre « Ton année d’entraînement » ?",
"a": "Une case par jour, colorée selon les séries faites",
"w": [
"Les anniversaires",
"La météo",
"Les fêtes"
],
"e": "Dans l’onglet Statut."
},
{
"id": "m35",
"cat": "muscu",
"g": "suivi",
"q": "Après combien de semaines d’affilée le Système propose-t-il une décharge ?",
"a": "Environ 6",
"w": [
"1",
"52",
"Jamais"
],
"e": "Une semaine plus légère pour récupérer."
},
{
"id": "m36",
"cat": "muscu",
"g": "suivi",
"q": "Pourquoi noter ton poids du jour ?",
"a": "Pour voir la courbe de ton poids dans Progression",
"w": [
"Pour gagner un niveau",
"Pour débloquer une classe",
"Ça ne sert à rien"
],
"e": "Il y a aussi une quête de la semaine : te peser 3 fois."
},
{
"id": "m37",
"cat": "muscu",
"g": "muscu",
"q": "Le sommeil, pour la musculation, c’est…",
"a": "Une partie de l’entraînement",
"w": [
"Une perte de temps",
"Interdit avant une séance",
"Sans effet"
],
"e": "Le muscle grandit pendant le repos."
},
{
"id": "m38",
"cat": "muscu",
"g": "suivi",
"q": "Où sont gardées tes 10 dernières séances pour chaque exercice ?",
"a": "Dans « Suivi des charges »",
"w": [
"Dans l’arène",
"Dans la Maison",
"Dans les Réglages"
],
"e": "Avec ta dernière charge, ton record et ta progression."
},
{
"id": "m39",
"cat": "muscu",
"g": "programme",
"q": "Avec l’option « Pectoraux : ne pas travailler », le haut du corps travaille…",
"a": "Dos, épaules, biceps, triceps et abdos",
"w": [
"Rien du tout",
"Seulement les pectoraux",
"Seulement les jambes"
],
"e": "Le programme reste équilibré."
},
{
"id": "r11",
"cat": "regles",
"g": "regles",
"q": "Combien de kinahs gagnes-tu en plus de l’XP de base ?",
"a": "Autant de kinahs que d’XP de base",
"w": [
"Aucun",
"Toujours 1 kinah",
"Dix fois moins"
],
"e": "Puis +100 si la quête est accomplie, et les primes."
},
{
"id": "r12",
"cat": "regles",
"g": "regles",
"q": "Une séance faite à moitié rapporte…",
"a": "Une partie de l’XP",
"w": [
"Rien",
"Une pénalité",
"Le double"
],
"e": "3 exercices sur 5, c’est déjà une partie de l’XP."
},
{
"id": "r13",
"cat": "regles",
"g": "regles",
"q": "Combien de points de prestige au maximum par jour ?",
"a": "60",
"w": [
"6",
"600",
"Aucun"
],
"e": "Seuls le Donjon et la Nutrition en donnent."
},
{
"id": "r14",
"cat": "regles",
"g": "regles",
"q": "Que fait un sceau d’Ysolde ?",
"a": "Il absorbe une pénalité",
"w": [
"Il ouvre un coffre",
"Il double l’XP",
"Il change de classe"
],
"e": "Il s’achète dans la Boutique du prestige."
},
{
"id": "r15",
"cat": "regles",
"g": "regles",
"q": "Quand le Système enregistre-t-il une quête ratée ?",
"a": "Le lendemain",
"w": [
"Une semaine après",
"Jamais",
"À la fin du mois"
],
"e": "Il ne regarde que les 7 derniers jours quand tu ouvres l’appli."
},
{
"id": "r16",
"cat": "regles",
"g": "regles",
"q": "Combien de clés de Faille pour une journée de nourriture 4 sur 4 ?",
"a": "+1",
"w": [
"+3",
"+10",
"Aucune"
],
"e": "+3 par quête accomplie, +1 par séance complète, +1 par nourriture 4/4."
},
{
"id": "r17",
"cat": "regles",
"g": "regles",
"q": "Aucun repas noté un jour sans pause : que se passe-t-il ?",
"a": "La quête est ratée",
"w": [
"Rien, c’est un jour de repos",
"Tu gagnes un bonus",
"Le jeu se met en pause"
],
"e": "Il faut noter ses repas pour la nourriture."
},
{
"id": "r18",
"cat": "regles",
"g": "regles",
"q": "Ta meilleure journée d’arène influence…",
"a": "L’XP de tes séances et de ta nutrition",
"w": [
"Tes objectifs de calories",
"Ta classe",
"La météo du monde"
],
"e": "Elles rapportent au moins autant que ta meilleure journée d’arène."
},
{
"id": "r19",
"cat": "regles",
"g": "regles",
"q": "Ysolde dans ta Maison…",
"a": "Réduit les pénalités d’un tiers",
"w": [
"Supprime les séances",
"Double les kinahs",
"Ouvre l’arène"
],
"e": "Et donne +15 de puissance en approche Endurance."
},
{
"id": "r20",
"cat": "regles",
"g": "pause",
"q": "Peut-on gagner de l’XP pendant une pause ?",
"a": "Oui, si on fait quand même sa séance ou ses repas",
"w": [
"Non, jamais",
"Seulement le dimanche",
"Seulement en arène"
],
"e": "Pendant une pause, pas de pénalité, mais les efforts comptent."
},
{
"id": "r21",
"cat": "regles",
"g": "pause",
"q": "Quelles durées de pause sont proposées ?",
"a": "Aujourd’hui, le week-end, 7 ou 14 jours, ou des dates au choix",
"w": [
"Seulement 1 heure",
"Seulement 1 an",
"Aucune"
],
"e": "Dans Réglages → Pause."
},
{
"id": "r22",
"cat": "regles",
"g": "pause",
"q": "En mode souple, sur quels jours peut-il s’appliquer ?",
"a": "Seulement le week-end, ou tous les jours de repos, au choix",
"w": [
"Tous les jours d’entraînement",
"Le lundi seulement",
"Jamais"
],
"e": "Les jours sans séance obligatoire."
},
{
"id": "r23",
"cat": "regles",
"g": "pause",
"q": "Pendant une pause, ta série de jours…",
"a": "N’est pas cassée",
"w": [
"Est remise à zéro",
"Est doublée",
"Est supprimée"
],
"e": "Le repos fait partie de l’entraînement."
},
{
"id": "r24",
"cat": "regles",
"g": "principe",
"q": "Combien d’XP rapporte une nutrition complète (4 sur 4) ?",
"a": "375 XP",
"w": [
"50 XP",
"10 000 XP",
"Aucune"
],
"e": "Autant qu’une séance complète."
},
{
"id": "r25",
"cat": "regles",
"g": "principe",
"q": "À quoi servent les kinahs ?",
"a": "À acheter équipement, tenues, montures, maisons…",
"w": [
"À monter de niveau",
"À sauter des séances",
"À rien"
],
"e": "Ce sont la monnaie du jeu."
},
{
"id": "a6",
"cat": "aides",
"g": "aides",
"q": "Que contient le bilan du mois ?",
"a": "Poids, 1RM, régularité, trophées et Nutrition du mois",
"w": [
"Les résultats sportifs mondiaux",
"Des publicités",
"Les horaires de la salle"
],
"e": "Avec le Conseil du Système à la fin."
},
{
"id": "a7",
"cat": "aides",
"g": "aides",
"q": "Que fait le rappel du soir ?",
"a": "Une notification si la quête du jour n’est pas accomplie",
"w": [
"Il réveille le matin",
"Il éteint le téléphone",
"Il commande à manger"
],
"e": "À l’heure que tu choisis, dans les Réglages."
},
{
"id": "a8",
"cat": "aides",
"g": "aides",
"q": "Que montre le Profil du Chasseur ?",
"a": "Une image de ton héros à partager",
"w": [
"Ta carte d’identité",
"Tes mots de passe",
"Ton adresse"
],
"e": "Rang, classe, records et trophées."
},
{
"id": "a9",
"cat": "aides",
"g": "aides",
"q": "Dans quel format est l’export tableur ?",
"a": ".csv, qui s’ouvre dans Excel",
"w": [
".mp3",
".jpg",
".exe"
],
"e": "Réglages → Sauvegarde."
},
{
"id": "a10",
"cat": "aides",
"g": "aides",
"q": "Un conseil du Système appliqué peut-il être annulé ?",
"a": "Oui",
"w": [
"Non, jamais",
"Seulement après un an",
"Seulement en payant"
],
"e": "Un bouton l’applique, un autre l’annule."
},
{
"id": "a11",
"cat": "aides",
"g": "aides",
"q": "Quand s’affiche le rapport de la semaine ?",
"a": "Chaque lundi",
"w": [
"Chaque jour",
"Chaque année",
"Jamais"
],
"e": "Tu peux le rouvrir dans les Réglages."
},
{
"id": "a12",
"cat": "aides",
"g": "conseil",
"q": "Que faut-il pour parler aux personnages du Conseil ?",
"a": "Une clé API personnelle (Réglages → Discussion IA)",
"w": [
"Un niveau 99",
"Une monture",
"Rien du tout"
],
"e": "Les messages utilisent les crédits de ton compte."
},
{
"id": "a13",
"cat": "aides",
"g": "conseil",
"q": "Daminu, c’est…",
"a": "Un Arbre séculaire qui connaît tout",
"w": [
"Un marchand",
"Un monstre",
"Une monture"
],
"e": "Le gardien du lore."
},
{
"id": "a14",
"cat": "aides",
"g": "conseil",
"q": "Daminu va te révéler un secret que tu n’as pas découvert. Que fait-il d’abord ?",
"a": "Il te prévient et te demande si tu veux vraiment savoir",
"w": [
"Il le dit sans prévenir",
"Il refuse toujours",
"Il te fait payer"
],
"e": "Il ne gâche rien sans ton accord."
},
{
"id": "a15",
"cat": "aides",
"g": "conseil",
"q": "Peut-on parler à un compagnon de la Maison ?",
"a": "Oui, une fois recruté",
"w": [
"Non, jamais",
"Seulement au rang S",
"Seulement dans l’arène"
],
"e": "Chacun a sa personnalité et son histoire."
},
{
"id": "a16",
"cat": "aides",
"g": "conseil",
"q": "Pour une douleur ou une blessure, les personnages du Conseil…",
"a": "Conseillent de voir un professionnel de santé",
"w": [
"Font un diagnostic",
"Prescrivent des médicaments",
"Disent d’ignorer"
],
"e": "Ils donnent seulement des conseils généraux."
},
{
"id": "a17",
"cat": "aides",
"g": "save",
"q": "Où sont enregistrées tes données ?",
"a": "Sur ton appareil, dans le navigateur",
"w": [
"Sur un serveur public",
"Dans le Codex",
"Nulle part"
],
"e": "Pense à exporter une sauvegarde de temps en temps."
},
{
"id": "a18",
"cat": "aides",
"g": "save",
"q": "Comment installer l’appli sur iPhone ?",
"a": "Safari → Partager → « Sur l’écran d’accueil »",
"w": [
"Par l’App Store uniquement",
"Impossible",
"Avec un câble"
],
"e": "Sur Android ou ordinateur : bouton « Installer »."
},
{
"id": "a19",
"cat": "aides",
"g": "aides",
"q": "Combien d’objectifs propose chaque semaine la liste des quêtes de la semaine ?",
"a": "3",
"w": [
"1",
"10",
"20"
],
"e": "Renouvelés chaque lundi."
},
{
"id": "a20",
"cat": "aides",
"g": "aides",
"q": "Que rapporte une quête de la semaine ?",
"a": "Des kinahs et des matériaux",
"w": [
"Un niveau",
"Une classe",
"Rien"
],
"e": "Par exemple de la ferraille ou de l’éther."
},
{
"id": "h8",
"cat": "heros",
"g": "stats",
"q": "À quoi sert la Force ?",
"a": "À la puissance de tes coups",
"w": [
"À gagner des kinahs",
"À dormir",
"À courir plus vite"
],
"e": "Plus de Force, plus de dégâts."
},
{
"id": "h9",
"cat": "heros",
"g": "stats",
"q": "À quoi sert l’Endurance ?",
"a": "À tes points de vie et ta défense",
"w": [
"À tes critiques",
"À tes kinahs",
"À ta vitesse de lecture"
],
"e": "10 points de vie et 1 de défense par point."
},
{
"id": "h10",
"cat": "heros",
"g": "stats",
"q": "À quoi sert l’Agilité ?",
"a": "Aux coups critiques et à l’esquive",
"w": [
"Aux points de vie",
"À l’XP",
"Aux kinahs"
],
"e": "Le critique plafonne à 50 %, l’esquive à 30 %."
},
{
"id": "h11",
"cat": "heros",
"g": "stats",
"q": "Quel est le rang au-dessus de S ?",
"a": "Nation",
"w": [
"Z",
"SS",
"Titan"
],
"e": "Puis Divin à partir du niveau 65."
},
{
"id": "h12",
"cat": "heros",
"g": "stats",
"q": "À partir de quel niveau devient-on Divin ?",
"a": "65",
"w": [
"10",
"30",
"999"
],
"e": "Badge Ω, « Monarque · Rang Divin »."
},
{
"id": "h13",
"cat": "heros",
"g": "stats",
"q": "Quel est le niveau maximum ?",
"a": "999",
"w": [
"50",
"100",
"65"
],
"e": "Le titre « Au-delà de l’Échelle » remplace alors le numéro."
},
{
"id": "h14",
"cat": "heros",
"g": "stats",
"q": "Ta nutrition fait monter quelle statistique ?",
"a": "L’Intelligence",
"w": [
"La Force",
"L’Agilité",
"Aucune"
],
"e": "Ta séance fait monter Force, Agilité ou Endurance selon la séance."
},
{
"id": "h15",
"cat": "heros",
"g": "stats",
"q": "Que fait le bouton « Répartir pour le plus de dégâts » ?",
"a": "Il place tes points au mieux pour tes dégâts",
"w": [
"Il supprime tes points",
"Il change ta classe",
"Il achète une arme"
],
"e": "Il tient compte de ton arme, tes puces, cosmétiques et monture."
},
{
"id": "h16",
"cat": "heros",
"g": "classes",
"q": "Quelle classe est le « tank », avec bouclier et armure ?",
"a": "Le Templier",
"w": [
"Le Sorcier",
"Le Barde",
"Le Rôdeur"
],
"e": "Il bloque, attire l’ennemi et brise son armure."
},
{
"id": "h17",
"cat": "heros",
"g": "classes",
"q": "Quelle classe invoque des esprits ?",
"a": "Le Spiritualiste",
"w": [
"Le Gladiateur",
"Le Pistolero",
"Le Clerc"
],
"e": "Quatre esprits géants : Feu, Terre, Vent, Eau."
},
{
"id": "h18",
"cat": "heros",
"g": "classes",
"q": "Quelle classe utilise la musique comme arme ?",
"a": "Le Barde",
"w": [
"L’Assassin",
"Le Templier",
"L’Éthertech"
],
"e": "Ses notes s’accumulent sur la cible."
},
{
"id": "h19",
"cat": "heros",
"g": "classes",
"q": "Quelle classe peint le champ de bataille ?",
"a": "Le Peintre",
"w": [
"Le Clerc",
"Le Sorcier",
"Le Gladiateur"
],
"e": "Marque de couleur, Lien gravitationnel…"
},
{
"id": "h20",
"cat": "heros",
"g": "classes",
"q": "Quelle classe chante en frappant ?",
"a": "L’Aède",
"w": [
"Le Rôdeur",
"Le Pistolero",
"Le Spiritualiste"
],
"e": "Mantra permanent et bâton au corps à corps."
},
{
"id": "h21",
"cat": "heros",
"g": "classes",
"q": "Quelles sont les trois classes les plus fortes en dégâts ?",
"a": "Assassin, Gladiateur, Sorcier",
"w": [
"Clerc, Barde, Peintre",
"Templier, Aède, Clerc",
"Toutes pareilles"
],
"e": "Mais toutes les classes peuvent tout faire."
},
{
"id": "h22",
"cat": "heros",
"g": "classes",
"q": "Quelle classe tire avec deux pistolets ou un canon à éther ?",
"a": "Le Pistolero",
"w": [
"Le Rôdeur",
"Le Templier",
"Le Barde"
],
"e": "Tir en courant et balles à ricochets."
},
{
"id": "h23",
"cat": "heros",
"g": "classes",
"q": "Le Sorcier lance des sorts…",
"a": "Lents mais très puissants",
"w": [
"Instantanés et faibles",
"Seulement de soin",
"Seulement en vol"
],
"e": "Pendant l’incantation, il avance au ralenti."
},
{
"id": "h24",
"cat": "heros",
"g": "classes",
"q": "Quelle classe frappe plus fort dans le dos de la cible ?",
"a": "L’Assassin",
"w": [
"Le Clerc",
"L’Aède",
"Le Templier"
],
"e": "+25 % de chance de critique et des critiques plus lourds de dos."
},
{
"id": "h25",
"cat": "heros",
"g": "perso",
"q": "Le personnage 3D est-il modifiable gratuitement ?",
"a": "Oui, à tout moment",
"w": [
"Non, une seule fois",
"Oui, pour 1 million de kinahs",
"Non, jamais"
],
"e": "« Au hasard » propose même un personnage tout fait."
},
{
"id": "h26",
"cat": "heros",
"g": "perso",
"q": "Un élément caché avec « Affichage » perd-il ses bonus ?",
"a": "Non, il garde ses bonus",
"w": [
"Oui, tous",
"Oui, la moitié",
"Il disparaît de l’inventaire"
],
"e": "Tu choisis juste ce qui se voit."
},
{
"id": "h27",
"cat": "heros",
"g": "perso",
"q": "Combien de positions d’attente au choix ?",
"a": "16",
"w": [
"2",
"4",
"100"
],
"e": "Ninja, souverain, timide, pensif…"
},
{
"id": "h28",
"cat": "heros",
"g": "perso",
"q": "Quel format de modèle 3D peut-on importer ?",
"a": ".vrm",
"w": [
".pdf",
".mp3",
".docx"
],
"e": "Il reste sur ton appareil."
},
{
"id": "h29",
"cat": "heros",
"g": "perso",
"q": "Quelle façon de se déplacer fait flotter le personnage au-dessus du sol ?",
"a": "La lévitation",
"w": [
"La course",
"Le ninja",
"La marche"
],
"e": "Avec une petite flamme sous chaque pied."
},
{
"id": "c7",
"cat": "royaume",
"g": "combats",
"q": "Comment se jouent les combats du récit et des expéditions ?",
"a": "Au tour par tour",
"w": [
"En temps réel uniquement",
"Aux cartes",
"Aux dés"
],
"e": "Tu choisis tes compétences."
},
{
"id": "c8",
"cat": "royaume",
"g": "combats",
"q": "Une expédition tourne mal. « Battre en retraite »…",
"a": "Ne coûte pas de clé",
"w": [
"Coûte 10 clés",
"Fait perdre un niveau",
"Supprime ton arme"
],
"e": "Tu peux revenir plus fort."
},
{
"id": "c9",
"cat": "royaume",
"g": "combats",
"q": "Combien de clés pour affronter un Monarque ?",
"a": "3",
"w": [
"1",
"5",
"100"
],
"e": "Dans l’ordre des neuf Monarques."
},
{
"id": "c10",
"cat": "royaume",
"g": "combats",
"q": "Que faut-il pour affronter l’Être absolu ?",
"a": "Niveau 70 et les neuf Monarques vaincus",
"w": [
"Niveau 5",
"Une monture rare",
"Rien"
],
"e": "Il coûte 5 clés."
},
{
"id": "c11",
"cat": "royaume",
"g": "combats",
"q": "Quel est le palier spécial au-dessus du rang S ?",
"a": "Les Calamités (S+)",
"w": [
"Les Lutins",
"Les Gardiens Z",
"Il n’y en a pas"
],
"e": "Puis les Failles hors norme des Monarques."
},
{
"id": "c12",
"cat": "royaume",
"g": "combats",
"q": "Quelle zone d’expédition est de rang E (niveau 1) ?",
"a": "La Faille de la gare et les égouts des Brèches",
"w": [
"La Mer de verre",
"Le col de Haute-Brume",
"Le fond de la Miséricorde"
],
"e": "La Mer de verre et la Miséricorde sont de rang S."
},
{
"id": "c13",
"cat": "royaume",
"g": "combats",
"q": "Les combats rapportent-ils de l’XP ?",
"a": "Non, seulement du butin",
"w": [
"Oui, beaucoup",
"Oui, le double",
"Seulement le dimanche"
],
"e": "L’XP reste le reflet de tes efforts réels."
},
{
"id": "c14",
"cat": "royaume",
"g": "equipement",
"q": "Dans l’ordre, quelle rareté vient juste après Rare ?",
"a": "Épique",
"w": [
"Commun",
"Mythique",
"Éternel"
],
"e": "Commun, Raffiné, Rare, Épique, Légendaire, Mythique, Éternel, De toute éternité."
},
{
"id": "c15",
"cat": "royaume",
"g": "equipement",
"q": "Dans l’ordre, quelle rareté vient juste après Légendaire ?",
"a": "Mythique",
"w": [
"Épique",
"Raffiné",
"Rare"
],
"e": "Puis Éternel, et De toute éternité."
},
{
"id": "c16",
"cat": "royaume",
"g": "equipement",
"q": "Quels matériaux servent à améliorer un objet ?",
"a": "Ferraille, éther, cœur de Faille, cendre de Monarque",
"w": [
"Bois, pierre, sable",
"Or, argent, bronze",
"Eau, feu, air"
],
"e": "Jusqu’à +4."
},
{
"id": "c17",
"cat": "royaume",
"g": "equipement",
"q": "Que fait la fusion de puces ?",
"a": "Elle en fait de meilleures",
"w": [
"Elle les détruit",
"Elle les vend",
"Elle les cache"
],
"e": "Les puces donnent de petits bonus en %."
},
{
"id": "c18",
"cat": "royaume",
"g": "equipement",
"q": "Une rune sertie peut-elle être retirée ?",
"a": "Non, jamais",
"w": [
"Oui, gratuitement",
"Oui, contre 10 kinahs",
"Seulement le lundi"
],
"e": "D’où le conseil : les sertir sur l’armure."
},
{
"id": "c19",
"cat": "royaume",
"g": "equipement",
"q": "Sur quels objets peut-on sertir une rune ?",
"a": "Les objets Légendaires ou mieux",
"w": [
"Tous les objets Communs",
"Les montures",
"Les tenues"
],
"e": "Un objet +4 reçoit deux runes."
},
{
"id": "c20",
"cat": "royaume",
"g": "equipement",
"q": "Que réduit le bijou ?",
"a": "Le temps de recharge des techniques",
"w": [
"Ta vitesse",
"Tes points de vie",
"Tes kinahs"
],
"e": "Et il accélère la jauge des ultimes."
},
{
"id": "c21",
"cat": "royaume",
"g": "equipement",
"q": "Qu’augmente la ceinture ?",
"a": "La vitesse d’attaque (ou d’incantation)",
"w": [
"Le prix des objets",
"La faim",
"Le temps de repos"
],
"e": "Vitesse d’incantation pour le Sorcier, le Spiritualiste, le Clerc et le Barde."
},
{
"id": "c22",
"cat": "royaume",
"g": "equipement",
"q": "Une arme Légendaire ou mieux peut…",
"a": "Exécuter l’ennemi sous un seuil de PV",
"w": [
"Voler",
"Parler",
"Soigner tout le monde"
],
"e": "Légendaire 3 %, Mythique 5 %, Éternel 10 %, De toute éternité 20 %."
},
{
"id": "c23",
"cat": "royaume",
"g": "stuff",
"q": "Quelle rune fait toucher tous les ennemis autour de la cible ?",
"a": "Ricochet",
"w": [
"Égide",
"Céleste",
"Écho"
],
"e": "C’est la plus importante."
},
{
"id": "c24",
"cat": "royaume",
"g": "stuff",
"q": "Quelle rune permet de combattre en vol ?",
"a": "Céleste",
"w": [
"Fracture",
"Ricochet",
"Lacération"
],
"e": "Une seule suffit."
},
{
"id": "c25",
"cat": "royaume",
"g": "stuff",
"q": "Quelle rune donne un bouclier tiré de tes dégâts ?",
"a": "Égide",
"w": [
"Céleste",
"Ricochet",
"Fracture"
],
"e": "C’est ta survie contre les Éternels."
},
{
"id": "c26",
"cat": "royaume",
"g": "stuff",
"q": "La rune Lacération est utile pour…",
"a": "Les classes de corps à corps",
"w": [
"Le Rôdeur",
"Le Sorcier",
"Les montures"
],
"e": "Leurs coups partent aussi jusqu’à 20 m."
},
{
"id": "c27",
"cat": "royaume",
"g": "boutique",
"q": "Que vend la Boutique du prestige ?",
"a": "Sceaux d’Ysolde, titres, aura, ailes, lettres inédites…",
"w": [
"Des aliments",
"Des vraies chaussures",
"Des clés de voiture"
],
"e": "Avec les points de prestige."
},
{
"id": "c28",
"cat": "royaume",
"g": "boutique",
"q": "Où se cache le marchand louche ?",
"a": "Dans les galeries souterraines, derrière un rideau rouge",
"w": [
"Dans la Boutique",
"Dans l’arène",
"Au sommet d’une montagne"
],
"e": "Quatre objets par jour, introuvables ailleurs."
},
{
"id": "c29",
"cat": "royaume",
"g": "boutique",
"q": "Les montures et cosmétiques augmentent…",
"a": "Tes gains d’XP et de kinahs, et tes statistiques",
"w": [
"Seulement ta taille",
"Rien du tout",
"Tes calories"
],
"e": "Plus ils sont rares, plus le bonus est fort."
},
{
"id": "c30",
"cat": "royaume",
"g": "trophees",
"q": "Où voir la condition d’un trophée ?",
"a": "Dans Codex → Trophées",
"w": [
"Dans la Nutrition",
"Dans la Salle de musique",
"Nulle part"
],
"e": "Chaque trophée donne un bonus permanent."
},
{
"id": "c31",
"cat": "royaume",
"g": "trophees",
"q": "Où s’affiche le titre que tu portes ?",
"a": "Au-dessus de ton personnage",
"w": [
"Sur ta liste de courses",
"Dans tes repas",
"Nulle part"
],
"e": "Il peut se masquer avec « Affichage »."
},
{
"id": "c32",
"cat": "royaume",
"g": "boutique",
"q": "Le marchand itinérant est moins cher si…",
"a": "Tu as fini ta quête de la semaine « séances »",
"w": [
"Tu ne t’es pas entraîné",
"Il pleut",
"Tu changes de classe"
],
"e": "Il passe le samedi et le dimanche."
},
{
"id": "l13",
"cat": "lore",
"g": "histoire",
"q": "Comment s’appelle la voix bleue qui donne les quêtes ?",
"a": "Le Système",
"w": [
"L’Arbitre",
"Le Marchand",
"Le Monarque"
],
"e": "Il fait du héros un « Joueur »."
},
{
"id": "l14",
"cat": "lore",
"g": "histoire",
"q": "Où le héros est-il en train de mourir au début ?",
"a": "Dans la Faille sous l’ancienne gare",
"w": [
"Dans l’arène",
"À la cathédrale",
"Dans un château"
],
"e": "Son équipe l’a abandonné."
},
{
"id": "l15",
"cat": "lore",
"g": "histoire",
"q": "Quel pouvoir étrange le Système donne-t-il au héros ?",
"a": "Relever les ombres des morts",
"w": [
"Voler dans le temps",
"Lire les pensées",
"Devenir invisible"
],
"e": "Et dès le premier chapitre, un choix : les commander ou les laisser reposer."
},
{
"id": "l16",
"cat": "lore",
"g": "histoire",
"q": "Comment s’appelle l’association qui regroupe les Chasseurs ?",
"a": "L’Association des Chasseurs",
"w": [
"La Ligue des Ombres",
"Le Conseil des Rois",
"La Guilde du Sable"
],
"e": "Les Chasseurs y sont classés du rang E au rang S."
},
{
"id": "l17",
"cat": "lore",
"g": "histoire",
"q": "Que garde chaque Monarque ?",
"a": "Une clé",
"w": [
"Un dragon",
"Une épée",
"Une couronne"
],
"e": "Au bout : la Porte, l’Architecte et l’Être absolu."
},
{
"id": "l18",
"cat": "lore",
"g": "histoire",
"q": "Comment le récit décrit-il les Monarques ?",
"a": "Des désirs bons devenus absolus",
"w": [
"Des robots",
"Des extraterrestres",
"Des animaux"
],
"e": "Tellement poussés à l’extrême qu’ils font du mal."
},
{
"id": "l19",
"cat": "lore",
"g": "histoire",
"q": "Que découvre peu à peu le héros, qui a toujours porté les autres ?",
"a": "Qu’il est lui-même porté",
"w": [
"Qu’il est un robot",
"Qu’il est roi",
"Qu’il rêve"
],
"e": "Le récit parle de force, de faiblesse, de pardon et de grâce."
},
{
"id": "l20",
"cat": "lore",
"g": "tomes",
"q": "Comment s’appelle le Tome II ?",
"a": "« Le Pain de chaque jour »",
"w": [
"« La Balance »",
"« Le Septième Jour »",
"« Mille visages »"
],
"e": "Le Monarque des Crocs, clé I."
},
{
"id": "l21",
"cat": "lore",
"g": "tomes",
"q": "Quel Monarque est au cœur du Tome III « Le Cœur de givre » ?",
"a": "Le Monarque des Glaces",
"w": [
"Le Monarque de Fer",
"Le Monarque du Sang",
"Le Monarque des Cendres"
],
"e": "Clé II."
},
{
"id": "l22",
"cat": "lore",
"g": "tomes",
"q": "Comment s’appelle le Tome IV ?",
"a": "« Les Inutiles »",
"w": [
"« La Mer qui oublie »",
"« Le Pain de chaque jour »",
"« Le Cœur de givre »"
],
"e": "Le Monarque de la Peste."
},
{
"id": "l23",
"cat": "lore",
"g": "tomes",
"q": "Quel Monarque est au cœur du Tome V « Mille visages » ?",
"a": "Le Monarque des Murmures",
"w": [
"Le Monarque des Chaînes",
"Le Monarque des Crocs",
"Le Monarque des Abysses"
],
"e": "Clé IV."
},
{
"id": "l24",
"cat": "lore",
"g": "tomes",
"q": "Quel Monarque est au cœur du Tome VI « Le Septième Jour » ?",
"a": "Le Monarque de Fer",
"w": [
"Le Monarque des Glaces",
"Le Monarque de la Peste",
"Le Monarque du Sang"
],
"e": "Clé V."
},
{
"id": "l25",
"cat": "lore",
"g": "tomes",
"q": "Comment s’appelle le Tome VII ?",
"a": "« La Mer qui oublie »",
"w": [
"« Les Inutiles »",
"« La Balance »",
"« Le Livre de l’Ombre »"
],
"e": "Le Monarque des Abysses."
},
{
"id": "l26",
"cat": "lore",
"g": "tomes",
"q": "Comment s’appelle le Tome VIII ?",
"a": "« Le Comte qui avait peur »",
"w": [
"« Le Septième Jour »",
"« Mille visages »",
"« Le Cœur de givre »"
],
"e": "Le Monarque du Sang."
},
{
"id": "l27",
"cat": "lore",
"g": "tomes",
"q": "Quel Monarque est au cœur du Tome IX « La Balance » ?",
"a": "Le Monarque des Chaînes",
"w": [
"Le Monarque de Fer",
"Le Monarque des Murmures",
"Le Monarque des Crocs"
],
"e": "Clé VIII."
},
{
"id": "l28",
"cat": "lore",
"g": "tomes",
"q": "Comment s’appelle le Tome X ?",
"a": "« Les Cendres d’avant »",
"w": [
"« Le Pain de chaque jour »",
"« La Mer qui oublie »",
"« Les Inutiles »"
],
"e": "Le Monarque des Cendres, clé IX."
},
{
"id": "l29",
"cat": "lore",
"g": "tomes",
"q": "Combien de tomes compte l’histoire ?",
"a": "11",
"w": [
"3",
"7",
"20"
],
"e": "Du Livre de l’Ombre à Celui qui porte les sacs."
},
{
"id": "l30",
"cat": "lore",
"g": "tomes",
"q": "Les tomes II à X se passent…",
"a": "Entre les chapitres IV et VII du Tome I",
"w": [
"Avant le Tome I",
"Après le Tome XI",
"Dans le futur lointain"
],
"e": "Le Tome XI est la version longue de la descente vers la Porte."
},
{
"id": "l31",
"cat": "lore",
"g": "tomes",
"q": "Combien d’issues ont les tomes II à XI ?",
"a": "4 chacun",
"w": [
"12 chacun",
"1 chacun",
"100 chacun"
],
"e": "Le Tome I en a 12."
},
{
"id": "l32",
"cat": "lore",
"g": "tomes",
"q": "Que donne la fin d’un tome, quelle que soit la fin ?",
"a": "Des récompenses « De toute éternité »",
"w": [
"Une pénalité",
"Rien",
"Une nouvelle classe"
],
"e": "La rareté la plus haute du jeu."
},
{
"id": "l33",
"cat": "lore",
"g": "tomes",
"q": "Quel est le titre du prologue du Tome I ?",
"a": "« L’Éveil »",
"w": [
"« La Porte »",
"« Les Cendres »",
"« Babel »"
],
"e": "Prologue — L’Éveil, au niveau 1."
},
{
"id": "l34",
"cat": "lore",
"g": "tomes",
"q": "Quel est le titre du dernier chapitre du Tome I ?",
"a": "« La Porte »",
"w": [
"« L’Éveil »",
"« Les Mains vides »",
"« Les Comptes »"
],
"e": "Chapitre VII — La Porte, au niveau 18."
},
{
"id": "l35",
"cat": "lore",
"g": "lire",
"q": "Que fait « Relire depuis le début » ?",
"a": "Tu relis ce que tu as lu, sans changer tes choix",
"w": [
"Tu effaces ta partie",
"Tu changes tous tes choix",
"Tu sautes au dernier tome"
],
"e": "Pour revivre l’histoire."
},
{
"id": "l36",
"cat": "lore",
"g": "lire",
"q": "Que change le bouton « Aa » du récit ?",
"a": "La police, la taille du texte et le papier",
"w": [
"Ta classe",
"Ta monture",
"Tes objectifs"
],
"e": "Papier clair ou sombre."
},
{
"id": "l37",
"cat": "lore",
"g": "lire",
"q": "Que fait la lecture immersive ?",
"a": "Le texte s’écrit sous tes yeux, en plein écran",
"w": [
"Elle lit l’histoire à voix haute d’une star",
"Elle résume tout",
"Elle saute les choix"
],
"e": "Avec cinq ambiances : Système, Nuit, Sable, Parchemin, Céleste."
},
{
"id": "l38",
"cat": "lore",
"g": "maison",
"q": "Où recrute-t-on les compagnons rencontrés dans le récit ?",
"a": "Royaume → Maison",
"w": [
"Dans la Nutrition",
"Dans l’arène",
"Dans les Réglages"
],
"e": "Avec des kinahs."
},
{
"id": "l39",
"cat": "lore",
"g": "maison",
"q": "Combien de lettres écrit chaque compagnon ?",
"a": "3",
"w": [
"1",
"10",
"Aucune"
],
"e": "Elles s’ouvrent quand votre lien grandit."
},
{
"id": "l40",
"cat": "lore",
"g": "maison",
"q": "Quelle compagne montre la faiblesse de chaque ennemi ?",
"a": "Mira, l’espionne",
"w": [
"Hélène",
"Ysolde",
"Odile"
],
"e": "Et tes chances de victoire."
},
{
"id": "l41",
"cat": "lore",
"g": "maison",
"q": "Quel compagnon permet de retenter un combat juste après une défaite ?",
"a": "Frère Anselme",
"w": [
"Kaël",
"Zacharie",
"Théo"
],
"e": "L’aumônier."
},
{
"id": "l42",
"cat": "lore",
"g": "maison",
"q": "Quel compagnon fait compter double chaque quête accomplie pour les liens ?",
"a": "Nour, le chantre",
"w": [
"Gaspard",
"Yanis",
"Séraphine"
],
"e": "Les liens grandissent plus vite."
},
{
"id": "l43",
"cat": "lore",
"g": "maison",
"q": "Qui est le plus puissant de la Maison de l’Ombre ?",
"a": "Zacharie",
"w": [
"Théo",
"Anselme",
"Yanis"
],
"e": "Puis Séraphine, Mira, Hélène…"
},
{
"id": "l44",
"cat": "lore",
"g": "maison",
"q": "Quel compagnon donne +10 % de puissance dans tous les combats ?",
"a": "Yanis Okoro, le stratège",
"w": [
"Gaspard Lenoir",
"Dame Odile",
"Nour"
],
"e": "Un esprit tactique."
},
{
"id": "l45",
"cat": "lore",
"g": "codex",
"q": "Que contient la Bible du lore du Codex ?",
"a": "Les secrets découverts et les liens entre eux",
"w": [
"Des recettes",
"Des exercices",
"Des prix"
],
"e": "Elle grandit avec ta lecture."
},
{
"id": "l46",
"cat": "lore",
"g": "codex",
"q": "Où voir tous les personnages rangés par puissance ?",
"a": "Codex → Classement de puissance",
"w": [
"Dans l’Arsenal",
"Dans la Nutrition",
"Dans la Pause"
],
"e": "Toi compris."
},
{
"id": "l47",
"cat": "lore",
"g": "histoire",
"q": "Qui peut t’expliquer le sens d’un verset du récit ?",
"a": "Daminu",
"w": [
"Le marchand louche",
"Les mannequins",
"Personne"
],
"e": "Il cite la Bible mot pour mot et la relie aux personnages."
},
{
"id": "w12",
"cat": "monde",
"g": "entrer",
"q": "Quelle touche, sur PC, permet d’agir (ouvrir une porte, parler) ?",
"a": "E",
"w": [
"Q",
"K",
"Échap"
],
"e": "ZQSD pour bouger, Espace pour sauter."
},
{
"id": "w13",
"cat": "monde",
"g": "entrer",
"q": "Comment le personnage monte-t-il sur un toit ?",
"a": "En avançant contre le mur : il escalade",
"w": [
"Avec une échelle payante",
"C’est impossible",
"En changeant de classe"
],
"e": "Puis il se hisse sur le toit."
},
{
"id": "w14",
"cat": "monde",
"g": "entrer",
"q": "Combien de fois peut-on sauter d’affilée ?",
"a": "Deux (le second est un salto arrière)",
"w": [
"Une seule",
"Dix",
"Aucune"
],
"e": "Même en pleine course."
},
{
"id": "w15",
"cat": "monde",
"g": "entrer",
"q": "Quelles sont les trois allures de déplacement ?",
"a": "Marche, Course et Sprint",
"w": [
"Lent, Moyen, Rapide",
"Ramper, Nager, Voler",
"Aucune"
],
"e": "Elles comptent aussi à cheval et en vol."
},
{
"id": "w16",
"cat": "monde",
"g": "entrer",
"q": "Plus une monture est rare…",
"a": "Plus elle va vite",
"w": [
"Plus elle est lente",
"Moins elle sert",
"Plus elle mange"
],
"e": "Commun ×1,8 la course, jusqu’à ×20 en De toute éternité."
},
{
"id": "w17",
"cat": "monde",
"g": "entrer",
"q": "Ton appareil rame dans le monde ouvert. Que faire ?",
"a": "Choisir le mode mobile, même sur ordinateur",
"w": [
"Acheter une monture",
"Changer de classe",
"Rien à faire"
],
"e": "Le monde ouvert demande un appareil assez récent."
},
{
"id": "w18",
"cat": "monde",
"g": "combat-monde",
"q": "À quels niveaux s’ouvrent les 5 techniques du monde ouvert ?",
"a": "1, 3, 6, 10 et 20",
"w": [
"1, 2, 3, 4 et 5",
"50, 60, 70, 80 et 90",
"Toutes au niveau 1"
],
"e": "Les deux dernières sont des ultimes."
},
{
"id": "w19",
"cat": "monde",
"g": "combat-monde",
"q": "Faut-il viser ses coups dans le monde ouvert ?",
"a": "Non, ils se verrouillent sur l’ennemi le plus proche",
"w": [
"Oui, toujours très précisément",
"Oui, avec la souris seulement",
"Il n’y a pas de combat"
],
"e": "Mais il faut appuyer pour attaquer."
},
{
"id": "w20",
"cat": "monde",
"g": "combat-monde",
"q": "Que fait le mode « Auto » ?",
"a": "Ton personnage combat seul et esquive tout",
"w": [
"Il éteint le jeu",
"Il vend ton équipement",
"Il te téléporte"
],
"e": "Mais une victoire en Auto ne compte pas « sans filet »."
},
{
"id": "w21",
"cat": "monde",
"g": "combat-monde",
"q": "Que fait le « Verrou » ?",
"a": "Il fixe la caméra sur l’ennemi le plus proche",
"w": [
"Il ferme les portes",
"Il bloque la boutique",
"Il met le jeu en pause"
],
"e": "Appuie de nouveau pour passer à l’ennemi suivant."
},
{
"id": "w22",
"cat": "monde",
"g": "combat-monde",
"q": "Où t’entraîner sur des mannequins ?",
"a": "Rue du Four et devant l’arène",
"w": [
"Dans la cathédrale",
"Au sommet des Monts",
"Dans ta cave"
],
"e": "Ils ne se battent pas."
},
{
"id": "w23",
"cat": "monde",
"g": "combat-monde",
"q": "L’esquive est-elle limitée ?",
"a": "Non, elle est illimitée",
"w": [
"Oui, 3 par jour",
"Oui, 1 par combat",
"Elle coûte des kinahs"
],
"e": "Elle rend intouchable un court instant."
},
{
"id": "w24",
"cat": "monde",
"g": "explorer",
"q": "Quelle région se trouve au nord de Vespérane ?",
"a": "Les Monts du Silence",
"w": [
"Le Désert d’Ocre",
"La Forêt de Brune-Lande",
"L’Ancienne Cité"
],
"e": "Neige, lac gelé, monastère."
},
{
"id": "w25",
"cat": "monde",
"g": "explorer",
"q": "Quelle région se trouve à l’est de la ville ?",
"a": "Le Désert d’Ocre",
"w": [
"Les Monts du Silence",
"L’Ancienne Cité",
"La Forêt de Brune-Lande"
],
"e": "Dunes, arches, temple, oasis."
},
{
"id": "w26",
"cat": "monde",
"g": "explorer",
"q": "Qu’est-ce que l’Ancienne Cité, à l’ouest ?",
"a": "Une ville abandonnée reprise par la nature",
"w": [
"Un centre commercial",
"Une arène",
"Une plage"
],
"e": "À explorer avec prudence."
},
{
"id": "w27",
"cat": "monde",
"g": "explorer",
"q": "Que trouve-t-on au Parc des Lanternes ?",
"a": "Une grande roue, un carrousel et des chaises volantes",
"w": [
"Une piscine",
"Un aéroport",
"Une salle de sport"
],
"e": "On peut monter dedans."
},
{
"id": "w28",
"cat": "monde",
"g": "explorer",
"q": "Combien d’archives à trouver dans le monde ?",
"a": "130",
"w": [
"13",
"1 300",
"3"
],
"e": "Affiches, lettres, livres, photos et vins rares."
},
{
"id": "w29",
"cat": "monde",
"g": "explorer",
"q": "Les clés ramassées dans le monde s’usent-elles quand on ouvre un coffre ?",
"a": "Non, un coffre s’ouvre dès que tu en as assez",
"w": [
"Oui, toutes",
"Oui, la moitié",
"Les coffres ne s’ouvrent pas"
],
"e": "40 clés à trouver."
},
{
"id": "w30",
"cat": "monde",
"g": "explorer",
"q": "Que contiennent les coffres à 40 clés ?",
"a": "Un objet De toute éternité, une rune Éternelle et 2 millions de kinahs",
"w": [
"Une pomme",
"Rien",
"Une pénalité"
],
"e": "Les plus grands trésors du monde."
},
{
"id": "w31",
"cat": "monde",
"g": "explorer",
"q": "Où relire tout ce que tu as ramassé dans le monde ?",
"a": "Codex → Exploration",
"w": [
"Dans la Nutrition",
"Dans le Donjon",
"Nulle part"
],
"e": "Affiches, lettres, livres, photos, vins."
},
{
"id": "w32",
"cat": "monde",
"g": "explorer",
"q": "Comment rejoindre les galeries souterraines ?",
"a": "Par certaines caves, ou les bouches d’égout",
"w": [
"Par la Boutique",
"Par l’arène",
"Impossible"
],
"e": "Une échelle fait remonter ailleurs."
},
{
"id": "w33",
"cat": "monde",
"g": "arene",
"q": "Que gagne-t-on en refaisant une vague le même jour ?",
"a": "10 % de la récompense",
"w": [
"Le double",
"Rien du tout",
"Une pénalité"
],
"e": "Chaque vague paie plein tarif une fois par jour."
},
{
"id": "w34",
"cat": "monde",
"g": "arene",
"q": "Que se passe-t-il toutes les 10 vagues ?",
"a": "Un drake apparaît",
"w": [
"L’arène ferme",
"Tu gagnes un niveau",
"Il pleut"
],
"e": "Et un champion toutes les 5 vagues."
},
{
"id": "w35",
"cat": "monde",
"g": "arene",
"q": "Quelle est la première ligue de l’arène ?",
"a": "Fer",
"w": [
"Or",
"Diamant",
"Légende"
],
"e": "Puis Bronze, Argent, Or, Platine, Diamant…"
},
{
"id": "w36",
"cat": "monde",
"g": "arene",
"q": "À quoi sert la gloire ?",
"a": "Aux Autels (bonus permanents) et à certains achats",
"w": [
"À rien",
"À payer ses courses",
"À changer de tome"
],
"e": "+2 % à toutes les statistiques, +3 % d’XP et de kinahs…"
},
{
"id": "w37",
"cat": "monde",
"g": "arene",
"q": "Combien de Chasseurs dans le classement de l’arène ?",
"a": "Un million (simulés)",
"w": [
"Dix",
"Cent",
"Un seul"
],
"e": "Ce ne sont pas d’autres joueurs."
},
{
"id": "w38",
"cat": "monde",
"g": "arene",
"q": "Combien de défis de l’Arbitre par jour ?",
"a": "3",
"w": [
"1",
"10",
"Aucun"
],
"e": "Ils rapportent de la gloire."
},
{
"id": "w39",
"cat": "monde",
"g": "arene",
"q": "Comment quitter l’arène une fois le défi lancé ?",
"a": "Menu → « Abandonner le défi de l’arène », ou une téléportation",
"w": [
"En sautant",
"En esquivant",
"En combat automatique"
],
"e": "L’arène est verrouillée pendant le défi."
},
{
"id": "w40",
"cat": "monde",
"g": "arene",
"q": "Que porte chaque champion de l’arène ?",
"a": "Le nom d’un Chasseur tombé dans la Faille",
"w": [
"Une couronne en or",
"Un numéro de téléphone",
"Rien"
],
"e": "Le vaincre lui rend son nom, dans le Panthéon."
},
{
"id": "w41",
"cat": "monde",
"g": "eternels",
"q": "Combien de gardiens Éternels en tout ?",
"a": "16 (15 Éternels et l’Éternel du Sommet)",
"w": [
"3",
"100",
"1"
],
"e": "Ils sont marqués sur la carte."
},
{
"id": "w42",
"cat": "monde",
"g": "eternels",
"q": "Où se trouve l’Éternel du Sommet ?",
"a": "Tout en haut des Monts du Silence",
"w": [
"Dans l’arène",
"Dans une cave",
"Dans le Désert d’Ocre"
],
"e": "Le plus puissant de tous."
},
{
"id": "w43",
"cat": "monde",
"g": "eternels",
"q": "Un Éternel lance une onde au sol. Que faire ?",
"a": "Sortir du cercle",
"w": [
"Rester au centre",
"Ranger son arme",
"Ouvrir la carte"
],
"e": "Ils appellent aussi des ombres et deviennent furieux sous 35 %."
},
{
"id": "w44",
"cat": "monde",
"g": "demeures",
"q": "Que fait « Se ressourcer » dans le refuge ?",
"a": "Un exercice de respiration calme près du feu",
"w": [
"Te soigner en combat",
"Te donner un niveau",
"Ouvrir un coffre"
],
"e": "Cohérence cardiaque : 5 secondes pour inspirer, 5 pour expirer."
},
{
"id": "w45",
"cat": "monde",
"g": "demeures",
"q": "Qui vit dans tes demeures ?",
"a": "Les membres de ta Maison",
"w": [
"Des monstres",
"Personne",
"Les marchands"
],
"e": "Tes instruments s’y trouvent aussi."
},
{
"id": "w46",
"cat": "monde",
"g": "demeures",
"q": "Quelle est la demeure la plus rare ?",
"a": "Le palais au-dessus des nuages (Éternel)",
"w": [
"La maison de maître",
"L’abbaye en ruine",
"La cabane"
],
"e": "De la maison de maître au palais."
},
{
"id": "w47",
"cat": "monde",
"g": "habitants",
"q": "Comment parler à un habitant ?",
"a": "S’approcher et appuyer sur E",
"w": [
"Lui écrire une lettre",
"L’attaquer",
"Impossible"
],
"e": "Chacun a un métier et une histoire."
},
{
"id": "w48",
"cat": "monde",
"g": "habitants",
"q": "Qu’est-ce que le « profil intérieur » ?",
"a": "Un miroir dessiné par tes réponses aux habitants",
"w": [
"Un test médical",
"Ta fiche de paie",
"Un niveau de difficulté"
],
"e": "16 profils, dans Statut. Pas un diagnostic."
},
{
"id": "w49",
"cat": "monde",
"g": "habitants",
"q": "Comment faire monter un lien avec un habitant ?",
"a": "Parler chaque jour, offrir des cadeaux, partager les mêmes valeurs",
"w": [
"L’ignorer",
"Lui voler des objets",
"Le battre en duel"
],
"e": "Les secrets ne se confient qu’aux amis."
},
{
"id": "w50",
"cat": "monde",
"g": "musique",
"q": "Les musiques de l’appli sont…",
"a": "Composées par des humains, libres de droits",
"w": [
"Générées par une IA",
"Payantes",
"Enregistrées au hasard"
],
"e": "Il faut une connexion internet pour les lire."
},
{
"id": "w51",
"cat": "monde",
"g": "musique",
"q": "Peut-on ajouter ses propres fichiers de musique ?",
"a": "Oui, dans « Mes musiques »",
"w": [
"Non",
"Seulement des vidéos",
"Seulement en payant"
],
"e": "Ils restent sur ton appareil."
},
{
"id": "w52",
"cat": "monde",
"g": "explorer",
"q": "Que signifie le ✦ dans le Menu de téléportation ?",
"a": "Un accès direct à l’intérieur de tes demeures",
"w": [
"Un trésor",
"Un danger",
"Une boutique"
],
"e": "Pratique pour rentrer chez soi."
}
];
