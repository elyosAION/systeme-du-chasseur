/* Fiches technique des exercices : p = placement avant le mouvement, e = exécution, g = pour plus de gain musculaire,
   x = erreurs fréquentes, v = variantes [nom, description du placement et du mouvement]. Clés = id de EXDB. */
window.EXTECH = {
  /* ---------- Squat et presse ---------- */
  presse_h: {
    p: ['Pieds en haut du plateau, écartés un peu plus que les hanches, pointes légèrement ouvertes.', 'Bas du dos et fessiers plaqués au dossier, mains sur les poignées pour te tenir.'],
    e: ['Descends lentement jusqu’à ce que les cuisses approchent du ventre, sans que le bassin s’enroule.', 'Pousse dans les talons, genoux dans l’axe des pieds, jusqu’à presque tendre les jambes.'],
    g: ['Pense « pousser le plateau avec les talons » : les fessiers prennent le relais des quadriceps.', 'Marque 1 s de pause en bas : tu supprimes le rebond et le fessier travaille étiré.', 'Ne verrouille pas les genoux en haut : la tension reste dans le muscle.'],
    x: ['Bassin qui décolle du dossier en bas (le dos s’arrondit) : réduis l’amplitude.', 'Genoux qui rentrent vers l’intérieur en poussant.'],
    v: [['Pieds hauts et larges', 'Pieds encore plus écartés, pointes à 30° : plus d’adducteurs et de fessiers.'], ['Unilatérale', 'Un seul pied au centre du plateau, l’autre au sol : corrige les déséquilibres gauche/droite.']]
  },
  presse: {
    p: ['Pieds au milieu du plateau, largeur des hanches, pointes légèrement ouvertes.', 'Dos et bassin collés au dossier, tête posée.'],
    e: ['Déverrouille, descends en 2 à 3 s jusqu’à environ 90° aux genoux (plus si ton bassin reste collé).', 'Pousse avec tout le pied, genoux dans l’axe des orteils, sans verrouiller en haut.'],
    g: ['Descente lente et contrôlée : c’est là que se fait une grande partie du gain.', 'Garde une amplitude identique d’une série à l’autre pour mesurer tes progrès.', 'Pieds bas sur le plateau = plus de quadriceps ; pieds hauts = plus de fessiers.'],
    x: ['Verrouiller les genoux en haut sous une charge lourde.', 'Descendre si bas que le bas du dos décolle.'],
    v: [['Pieds bas et serrés', 'Pieds en bas du plateau, écart des hanches : genoux qui avancent davantage, quadriceps très ciblés.'], ['Unilatérale', 'Une jambe à la fois, pied au centre : plus de stabilité à gérer, même travail par jambe.']]
  },
  squat_gob: {
    p: ['Haltère tenu à la verticale contre la poitrine, coudes pointés vers le bas.', 'Pieds un peu plus larges que les hanches, pointes ouvertes de 15 à 30°.', 'Inspire, gaine le ventre comme pour encaisser un coup.'],
    e: ['Descends en t’asseyant entre tes talons, coudes qui passent entre les genoux.', 'Buste le plus droit possible, poids réparti sur tout le pied.', 'Remonte en poussant le sol, souffle en fin de montée.'],
    g: ['Descends le plus bas possible en gardant le dos neutre : l’amplitude complète développe plus les fessiers et quadriceps.', 'Écarte les genoux avec les coudes en bas : tu ouvres les hanches et descends plus profond.', '1 à 2 s de pause en bas pour les premières séances : excellent pour apprendre la position.'],
    x: ['Talons qui décollent : écarte un peu plus les pieds ou surélève les talons.', 'Genoux qui rentrent en remontant.'],
    v: [['Talons surélevés', 'Talons sur une petite cale (2–3 cm) : genoux plus en avant, quadriceps davantage sollicités et buste plus droit.'], ['Tempo 3-1-1', '3 s de descente, 1 s de pause en bas, montée normale : beaucoup plus dur avec une charge légère.']]
  },
  hack: {
    p: ['Épaules sous les coussins, dos plaqué au dossier.', 'Pieds au milieu du plateau, largeur des hanches (plus bas pour les quadriceps).'],
    e: ['Déverrouille la sécurité, descends lentement aussi bas que possible en gardant le dos collé.', 'Pousse dans tout le pied et remonte sans verrouiller les genoux.'],
    g: ['Laisse les genoux avancer au-delà des orteils : c’est ce qui fait travailler les quadriceps en étirement.', 'Pause de 1 s en bas : effet très fort sur les quadriceps.', 'Remonte jusqu’aux 3/4 seulement sur les dernières reps pour garder la tension continue.'],
    x: ['Talons qui décollent en bas : remonte légèrement les pieds.', 'Rebondir en bas avec une charge lourde.'],
    v: [['Pieds bas et serrés', 'Quadriceps au maximum, surtout le vaste interne.'], ['Hack inversé (face à la machine)', 'Ventre contre le dossier : le bassin part en arrière, fessiers et ischios davantage sollicités.']]
  },
  squat_smith: {
    p: ['Barre sur le haut du dos (trapèzes), mains un peu plus larges que les épaules.', 'Pieds 20 à 30 cm devant la barre, largeur des hanches.', 'Gaine le ventre avant de déverrouiller.'],
    e: ['Descends en t’asseyant, dos contre la trajectoire guidée, jusqu’aux cuisses parallèles ou plus bas.', 'Remonte en poussant dans les talons et le milieu du pied.'],
    g: ['Pieds plus en avant = plus de fessiers ; pieds sous la barre = plus de quadriceps.', 'Descente en 3 s : la barre guidée permet de contrôler sans risque de déséquilibre.'],
    x: ['Pieds trop en arrière : le dos et les genoux souffrent.', 'Oublier de verrouiller les crochets en fin de série.'],
    v: [['Squat bulgare à la Smith', 'Pied arrière sur un banc derrière toi : un exercice unilatéral très stable.'], ['Sumo à la Smith', 'Pieds très larges, pointes ouvertes : adducteurs et fessiers.']]
  },
  squat_bar: {
    p: ['Barre posée sur les trapèzes (pas sur la nuque), mains serrées sur la barre, coudes sous la barre.', 'Recule de deux pas, pieds largeur des épaules, pointes ouvertes de 15 à 30°.', 'Grande inspiration, ventre gainé, regard droit devant.'],
    e: ['Hanches et genoux plient en même temps, genoux qui suivent les pointes de pieds.', 'Descends au moins jusqu’aux cuisses parallèles en gardant le dos neutre.', 'Remonte en poussant le sol, hanches et épaules qui montent ensemble ; souffle en haut.'],
    g: ['« Écarte le sol » avec tes pieds : les genoux restent ouverts et les fessiers s’activent.', 'Garde la même profondeur à chaque rep : c’est la base pour progresser en charge.', 'Les séries de 6 à 10 reps proches de l’échec sont aussi efficaces que les très lourdes pour la masse.'],
    x: ['Bassin qui s’enroule en bas (« butt wink ») : arrête-toi juste avant.', 'Hanches qui montent plus vite que les épaules : le squat devient un good morning.', 'Talons qui décollent.'],
    v: [['Pause squat', '2 s immobile en bas, gainage maintenu : apprend à remonter sans rebond.'], ['Barre basse', 'Barre plus bas sur le dos, buste plus penché : plus de fessiers et d’ischios, charges plus lourdes.']]
  },
  sumo: {
    p: ['Pieds très écartés (1,5 fois la largeur des épaules), pointes ouvertes à 30–45°.', 'Haltère tenu à bout de bras entre les jambes, par une tête.', 'Buste droit, poitrine sortie.'],
    e: ['Descends en poussant les genoux vers l’extérieur, dans l’axe des pieds.', 'Remonte en serrant les fessiers en haut.'],
    g: ['Monte sur deux petites cales (une sous chaque pied) : l’haltère descend plus bas, plus d’étirement des adducteurs et fessiers.', 'Contraction volontaire des fessiers 1 s en haut.'],
    x: ['Genoux qui rentrent.', 'Buste qui s’effondre vers l’avant.'],
    v: [['Sur cales', 'Un pied sur chaque step : amplitude augmentée.'], ['Kettlebell', 'Même mouvement avec une kettlebell : prise plus facile.']]
  },
  bulgare: {
    p: ['Dos à un banc, pose le dessus du pied arrière dessus.', 'Pied avant assez loin : en bas, le genou avant est à peu près au-dessus de la cheville.', 'Haltères le long du corps, buste légèrement penché vers l’avant pour les fessiers.'],
    e: ['Descends à la verticale jusqu’à ce que le genou arrière frôle le sol.', 'Pousse dans le talon avant pour remonter ; la jambe arrière ne fait que l’équilibre.'],
    g: ['Buste penché à 30° et pied avant loin = fessiers ; buste droit et pied plus près = quadriceps.', 'Descente lente (3 s) : très forte sollicitation en étirement.', 'Commence par la jambe la plus faible, fais le même nombre de reps avec l’autre.'],
    x: ['Pousser avec la jambe arrière.', 'Genou avant qui rentre vers l’intérieur.'],
    v: [['Orientée fessiers', 'Pied avant loin, buste penché, haltère tenu du côté opposé à la jambe qui travaille.'], ['Orientée quadriceps', 'Pied avant proche, buste droit, genou qui avance au-dessus des orteils.']]
  },
  fente_r: {
    p: ['Debout, pieds largeur des hanches, haltères le long du corps.', 'Gaine le ventre, regard droit.'],
    e: ['Recule un pied d’un grand pas et descends jusqu’à ce que le genou arrière frôle le sol.', 'Pousse dans le talon avant pour revenir à la position de départ.'],
    g: ['Penche légèrement le buste vers l’avant : les fessiers du pied avant travaillent plus.', 'Plus douce pour les genoux que la fente avant : idéale si tu as des douleurs.'],
    x: ['Pas trop court : le genou avant part loin devant.', 'Perdre l’équilibre latéralement : écarte un peu les pieds (comme sur des rails).'],
    v: [['Déficit', 'Pied avant sur un step de 5–10 cm : plus d’amplitude, fessiers étirés.'], ['Fente croisée (curtsy)', 'Le pied recule en diagonale derrière l’autre : plus de moyen fessier.']]
  },
  fente_m: {
    p: ['Haltères en main, espace libre devant toi d’au moins 10 m.', 'Buste droit, ventre gainé.'],
    e: ['Grand pas en avant, descends jusqu’à ce que le genou arrière frôle le sol.', 'Pousse avec la jambe avant pour amener le pied arrière devant, sans t’arrêter.'],
    g: ['Grands pas = plus de fessiers ; pas courts = plus de quadriceps.', 'Garde un rythme régulier, sans te relever complètement entre deux pas.'],
    x: ['Pas qui rétrécissent avec la fatigue.', 'Genou avant qui rentre.'],
    v: [['Fente marchée arrière', 'On recule pas à pas : plus d’équilibre, genoux préservés.']]
  },
  stepup: {
    p: ['Banc ou box à hauteur de genou environ.', 'Pied entier posé sur le banc, haltères le long du corps.'],
    e: ['Monte en poussant uniquement avec la jambe posée sur le banc, sans élan de la jambe du bas.', 'Redescends lentement en contrôlant, le pied du bas touche à peine le sol.'],
    g: ['Penche légèrement le buste et pousse dans le talon : fessiers à fond.', 'La descente lente (3 s) est la partie la plus efficace.'],
    x: ['Rebondir sur la jambe au sol pour s’aider.'],
    v: [['Step-up latéral', 'Banc sur le côté : plus de moyen fessier.'], ['Step-up déficit', 'Banc plus haut : amplitude et difficulté accrues.']]
  },
  /* ---------- Charnière de hanche ---------- */
  rdl_db: {
    p: ['Debout, pieds largeur des hanches, haltères devant les cuisses.', 'Genoux légèrement fléchis (et ils le restent), épaules en arrière, ventre gainé.'],
    e: ['Pousse les fesses vers l’arrière en gardant le dos plat, haltères qui glissent le long des cuisses.', 'Descends jusqu’à sentir un fort étirement des ischios (souvent mi-tibias).', 'Remonte en poussant les hanches vers l’avant, serre les fessiers en haut.'],
    g: ['Pense « fermer une porte avec les fesses » : le mouvement vient des hanches, pas du dos.', 'Descente en 3 s : les ischios progressent surtout étirés sous charge.', 'Ne cherche pas à toucher le sol : arrête-toi quand le dos va s’arrondir.'],
    x: ['Dos arrondi.', 'Haltères qui s’éloignent des jambes.', 'Plier les genoux comme un squat.'],
    v: [['Unilatéral', 'Sur une jambe, l’autre part en arrière en balancier : équilibre, fessiers et ischios très sollicités.'], ['Pieds sur cale', 'Talons ou avant-pieds surélevés pour augmenter l’étirement.']]
  },
  rdl: {
    p: ['Barre tenue devant les cuisses, mains juste à l’extérieur des jambes.', 'Pieds largeur des hanches, genoux légèrement déverrouillés.', 'Omoplates serrées, gainage abdominal.'],
    e: ['Pousse les hanches vers l’arrière, barre qui frôle les cuisses puis les tibias.', 'Descends jusqu’à l’étirement maximal des ischios, dos plat.', 'Remonte en poussant les hanches vers la barre.'],
    g: ['Garde les lats contractés (« protège tes aisselles ») : la barre reste collée.', 'Tempo 3 s de descente, 1 s de pause dans l’étirement.', 'Des sangles permettent de ne pas être limité par la prise.'],
    x: ['Arrondir le bas du dos pour descendre plus.', 'Regarder en l’air : garde la nuque dans l’alignement.'],
    v: [['Stiff-leg', 'Jambes presque tendues : encore plus d’ischios, amplitude plus courte.'], ['Prise large', 'Mains très écartées : trapèzes et haut du dos davantage engagés.']]
  },
  hyper: {
    p: ['Règle le coussin juste sous le pli des hanches (pas sur le ventre).', 'Pieds légèrement écartés et tournés vers l’extérieur, haut du dos arrondi, menton rentré.'],
    e: ['Descends en pliant les hanches, dos légèrement arrondi.', 'Remonte en poussant les hanches dans le coussin et en serrant les fessiers, jusqu’à l’alignement du corps (pas au-delà).'],
    g: ['Dos arrondi et pointes ouvertes : les lombaires se mettent en retrait, les fessiers font le travail.', 'Tiens un disque contre la poitrine quand 20 reps deviennent faciles.', 'Contraction de 2 s en haut.'],
    x: ['Hyper-cambrer en haut : ce sont les lombaires qui travaillent.', 'Coussin trop haut : le bassin ne peut pas plier.'],
    v: [['Classique (lombaires)', 'Dos plat, pieds droits : renforce le bas du dos.'], ['Unilatérale', 'Un seul pied sur le support : fessier très sollicité.']]
  },
  pullthr: {
    p: ['Dos à une poulie basse, corde passée entre les jambes.', 'Avance de deux pas, pieds un peu plus larges que les hanches, genoux légèrement fléchis.'],
    e: ['Pousse les fesses vers la poulie en gardant le dos plat, la corde passe entre les jambes.', 'Reviens debout en poussant les hanches vers l’avant, serre fort les fessiers en haut.'],
    g: ['Les bras ne tirent pas : ce sont juste des crochets.', 'La poulie garde de la tension en haut : contraction de 2 s.'],
    x: ['Plier les genoux comme un squat.', 'Tirer avec les bras.'],
    v: [['À l’élastique', 'Même mouvement avec un élastique accroché bas : faisable à la maison.']]
  },
  deadlift: {
    p: ['Barre au-dessus du milieu des pieds, pieds largeur des hanches.', 'Penche-toi, attrape la barre juste à l’extérieur des jambes, tibias contre la barre.', 'Dos plat, poitrine sortie, épaules légèrement devant la barre ; inspire et gaine.'],
    e: ['Pousse le sol avec les jambes, barre collée aux tibias puis aux cuisses.', 'Dès que la barre passe les genoux, pousse les hanches vers l’avant jusqu’à être debout.', 'Redescends en inversant le mouvement, hanches d’abord.'],
    g: ['« Tire le mou » de la barre avant de soulever : bras tendus, dos verrouillé.', 'Chaque rep repart d’un arrêt complet au sol : technique plus propre.', 'Peu de reps (3 à 6), technique parfaite : c’est un exercice de force très fatigant.'],
    x: ['Dos qui s’arrondit au décollage.', 'Hanches qui montent avant la barre.', 'Barre qui s’éloigne du corps.'],
    v: [['Sumo', 'Pieds très larges, mains entre les jambes : plus d’adducteurs et de quadriceps, dos plus droit.'], ['Trap bar', 'Barre hexagonale : plus facile à apprendre, moins de contrainte sur le dos.']]
  },
  goodm: {
    p: ['Barre légère sur les trapèzes, pieds largeur des hanches.', 'Genoux légèrement fléchis, ventre gainé.'],
    e: ['Penche le buste en poussant les fesses en arrière, dos plat, jusqu’à presque l’horizontale (ou avant que le dos s’arrondisse).', 'Remonte en poussant les hanches vers l’avant.'],
    g: ['Commence très léger : c’est l’étirement des ischios qui compte, pas la charge.'],
    x: ['Arrondir le dos.', 'Charger trop vite.'],
    v: [['Assis', 'Sur un banc, jambes écartées : plus de lombaires, travail de mobilité.']]
  },
  hipthrust: {
    p: ['Haut du dos appuyé sur le bord d’un banc (sous les omoplates), barre au pli des hanches avec une mousse.', 'Pieds à plat, largeur des hanches : en haut, les tibias sont verticaux.', 'Menton rentré, regard vers l’avant (pas au plafond).'],
    e: ['Pousse dans les talons pour monter le bassin jusqu’à ce que le buste soit aligné avec les cuisses.', 'En haut, bascule le bassin (rentre le coccyx) et serre les fessiers 1 à 2 s.', 'Redescends lentement sans poser les fesses au sol.'],
    g: ['La bascule du bassin en haut (« rétroversion ») : c’est elle qui envoie tout le travail dans les fessiers au lieu des lombaires.', 'Garde le regard vers l’avant : la cage reste basse et le dos ne se cambre pas.', 'Pieds légèrement ouverts et genoux poussés vers l’extérieur : plus de moyen fessier.'],
    x: ['Se cambrer en haut au lieu de serrer les fessiers.', 'Pieds trop loin (ischios) ou trop près (quadriceps).'],
    v: [['B-stance', 'Un pied à plat qui travaille, l’autre en appui léger sur le talon un peu en avant : presque unilatéral.'], ['Avec élastique aux genoux', 'Élastique au-dessus des genoux, pousse vers l’extérieur pendant tout le mouvement.'], ['Pause en haut', '3 s de contraction maximale à chaque rep.']]
  },
  hipthrust_m: {
    p: ['Dos contre le dossier, ceinture ou coussin au pli des hanches.', 'Pieds à plat, tibias verticaux en position haute.'],
    e: ['Monte le bassin en poussant dans les talons, rétroversion du bassin en haut et contraction 1 à 2 s.', 'Redescends lentement en gardant la tension.'],
    g: ['Pense « coccyx vers le plafond » en haut, côtes basses.', 'Idéal pour des séries longues (12–20 reps) jusqu’à la brûlure.'],
    x: ['Cambrer le bas du dos.'],
    v: [['Unilatéral', 'Un pied posé, l’autre levé : chaque fessier séparément.']]
  },
  bridge_1: {
    p: ['Allongé sur le dos, un pied à plat près des fesses, l’autre jambe tendue en l’air ou genou ramené contre la poitrine.', 'Bras au sol pour la stabilité.'],
    e: ['Pousse dans le talon pour monter le bassin, sans le laisser pencher d’un côté.', 'Contraction 2 s en haut, descente lente.'],
    g: ['Genou opposé tenu contre la poitrine : le bassin ne peut plus se cambrer, isolation maximale du fessier.', 'Dos sur un banc pour plus d’amplitude.'],
    x: ['Bassin qui bascule sur le côté.'],
    v: [['Sur banc', 'Épaules sur un banc comme un hip thrust : plus d’amplitude.']]
  },
  bridge: {
    p: ['Allongé sur le dos, pieds à plat largeur des hanches, talons à 20–30 cm des fesses.', 'Bras au sol, menton rentré.'],
    e: ['Pousse dans les talons pour monter le bassin jusqu’à l’alignement épaules-hanches-genoux.', 'Rétroversion du bassin et contraction des fessiers en haut, descente lente.'],
    g: ['Ajoute un élastique aux genoux et pousse vers l’extérieur.', 'Haltère ou disque sur les hanches pour progresser.'],
    x: ['Cambrer au lieu de serrer.'],
    v: [['Pieds surélevés', 'Talons sur un step : plus d’amplitude et d’ischios.'], ['Frog pump', 'Plantes de pieds collées, genoux ouverts : moyen fessier, séries très longues.']]
  },
  /* ---------- Fessiers en isolation ---------- */
  kick_m: {
    p: ['Règle l’appui pour que ta hanche soit bien dans l’axe ; bras tendus sur les poignées.', 'Buste penché, ventre gainé, dos plat.'],
    e: ['Pousse la jambe vers l’arrière et le haut en partant du fessier, sans cambrer le dos.', 'Contraction 1 s en haut, retour lent jusqu’à l’étirement.'],
    g: ['Pense « talon vers le plafond » plutôt que « pied loin » : le fessier travaille plus que les ischios.', 'Arrête-toi quand le bas du dos commence à se cambrer : c’est la fin de l’amplitude utile.'],
    x: ['Cambrer pour monter plus haut.', 'Élan.'],
    v: [['Jambe tendue', 'Plus de travail des ischios et du haut du fessier.'], ['Genou plié', 'Fessier très isolé, ischios en retrait.']]
  },
  kick_c: {
    p: ['Sangle à la cheville, face à la poulie basse, mains sur la machine.', 'Buste penché vers l’avant (30 à 45°), genou de la jambe d’appui légèrement fléchi.', 'Ventre gainé : le dos ne bouge pas de toute la série.'],
    e: ['Pousse la jambe vers l’arrière en serrant le fessier, sans pivoter le bassin.', 'Contraction 1 s en arrière, puis reviens lentement jusqu’à sentir l’étirement.'],
    g: ['Pense « pousser le talon vers le mur derrière toi » et non « lever le pied ».', 'Le bassin reste face à la poulie : s’il s’ouvre, ce sont les lombaires qui compensent.', 'Fais d’abord la jambe la plus faible, même nombre de reps de l’autre côté.'],
    x: ['Cambrer le bas du dos en fin de mouvement.', 'Balancer la jambe : si tu as besoin d’élan, la charge est trop lourde.'],
    v: [
      ['En scoop (classique)', 'Départ jambe en avant, genou fléchi sous la hanche. Ramène la jambe vers l’arrière en dessinant un arc de cercle vers le bas puis vers le haut (comme une cuillère qui « ramasse »), et tends la jambe seulement en fin de course, derrière toi. Le retour suit le même arc. Amplitude maximale : le fessier travaille de l’étirement complet jusqu’à la contraction.'],
      ['Jambes croisées', 'Avant de commencer, croise les pieds : la jambe qui ne travaille pas passe devant la jambe qui travaille. Pousse ensuite la jambe qui travaille vers l’arrière et légèrement vers l’extérieur, en diagonale, avant de revenir en position croisée. Le départ croisé met le fessier en étirement sur le côté : plus de haut et de côté du fessier (moyen fessier).'],
      ['Buste très penché', 'Mains basses sur la machine, buste presque horizontal : la jambe part vers le haut, plus d’étirement du grand fessier en bas.'],
      ['Jambe tendue', 'Jambe quasi tendue tout le mouvement : plus d’ischios et de bas du fessier.']
    ]
  },
  quadru: {
    p: ['À quatre pattes, mains sous les épaules, genoux sous les hanches.', 'Dos plat, ventre rentré.'],
    e: ['Monte une jambe genou plié à 90°, plante du pied vers le plafond, jusqu’à ce que la cuisse soit dans l’alignement du dos.', 'Contraction 1 s, descente lente.'],
    g: ['Ajoute une chevillère lestée ou un élastique autour des pieds.', 'Coudes au sol au lieu des mains : le bassin se cambre moins.'],
    x: ['Cambrer le dos en haut.', 'Pivoter le bassin.'],
    v: [['Jambe tendue', 'Jambe tendue vers l’arrière : plus d’ischios.'], ['Fire hydrant', 'Genou monte sur le côté : moyen fessier.']]
  },
  abd_lean: {
    p: ['Assis sur la machine, buste penché vers l’avant à 45°, mains sur les poignées ou le siège.', 'Fesses tout au fond du siège.'],
    e: ['Écarte les genoux en poussant avec l’extérieur des cuisses, jusqu’au maximum.', 'Contraction 1 s, retour lent sans laisser les plaques se toucher.'],
    g: ['Le buste penché étire le haut des fessiers : c’est la version la plus efficace pour l’arrondi du fessier.', 'Finis par des demi-reps en position ouverte quand tu n’arrives plus aux reps complètes.'],
    x: ['Se redresser pendant la série.'],
    v: [['Bascule progressive', 'Commence buste droit, puis penche-toi un peu plus toutes les 5 reps.']]
  },
  abd_m: {
    p: ['Assis, dos contre le dossier, coussins à l’extérieur des genoux.'],
    e: ['Écarte les genoux au maximum, contraction 1 s, retour lent.'],
    g: ['Penche-toi vers l’avant pour viser plus le grand fessier, reste droit pour le moyen fessier.', 'Séries longues (15–25) : ces muscles aiment le volume.'],
    x: ['Laisser les plaques retomber entre les reps.'],
    v: [['Penché en avant', 'Voir « Abducteurs à la machine, buste penché ».']]
  },
  abd_c: {
    p: ['Sangle à la cheville extérieure, côté opposé à la poulie.', 'Debout de profil, main sur la machine, légère inclinaison du buste vers la poulie.'],
    e: ['Écarte la jambe sur le côté et légèrement vers l’arrière, pointe de pied tournée vers l’avant ou un peu vers le bas.', 'Retour lent en croisant légèrement devant la jambe d’appui.'],
    g: ['Ne monte pas trop haut : au-delà de 45°, c’est le flanc qui travaille.', 'Pointe de pied légèrement vers le bas : plus de moyen fessier.'],
    x: ['Pencher le buste du côté opposé pour monter plus haut.'],
    v: [['Légèrement vers l’arrière', 'Jambe en diagonale arrière : haut du fessier.']]
  },
  bandwalk: {
    p: ['Élastique au-dessus des genoux (ou aux chevilles, plus dur).', 'Demi-squat, pieds écartés, buste légèrement penché.'],
    e: ['Pas latéraux en gardant l’élastique tendu à chaque instant, sans que les pieds se rejoignent.'],
    g: ['Pointes de pieds légèrement vers l’intérieur : plus de moyen fessier.', 'Parfait en échauffement avant squats et hip thrusts.'],
    x: ['Se redresser et relâcher la tension.'],
    v: [['Monster walk', 'Pas en diagonale vers l’avant.']]
  },
  abd_side: {
    p: ['Allongé sur le côté, jambes tendues dans l’alignement du corps, tête posée sur le bras.', 'Bassin bien empilé, sans basculer vers l’arrière.'],
    e: ['Monte la jambe du dessus, légèrement en arrière, talon en premier ; descente lente.'],
    g: ['Talon qui mène le mouvement : pas de compensation par les fléchisseurs de hanche.', 'Chevillère lestée pour progresser.'],
    x: ['Pivoter le bassin vers l’arrière.'],
    v: [['Genoux pliés (clamshell)', 'Pieds collés, ouvre le genou du dessus : très bon en échauffement.']]
  },
  add_m: {
    p: ['Assis, coussins à l’intérieur des genoux, écartement de départ confortable.'],
    e: ['Serre les jambes jusqu’à ce que les coussins se touchent, contraction 1 s, retour lent jusqu’à l’étirement.'],
    g: ['Penche le buste vers l’avant : plus d’étirement et de grand adducteur.'],
    x: ['Départ trop écarté et lâcher brutalement : risque d’élongation.'],
    v: [['Buste penché', 'Grand adducteur plus étiré.']]
  },
  copenhague: {
    p: ['Sur le côté, avant-bras au sol, jambe du dessus posée sur un banc (genou pour la version facile, cheville pour la version dure).'],
    e: ['Monte le bassin pour aligner le corps, tiens la position ; la jambe du dessous peut se coller au banc.'],
    g: ['Exercice protecteur des adducteurs : idéal pour ceux qui courent ou font des sports de pivot.'],
    x: ['Bassin qui s’affaisse.'],
    v: [['Genou sur le banc', 'Version débutante.'], ['Dynamique', 'Monte et descends le bassin en continu.']]
  },
  /* ---------- Quadriceps et ischios en isolation ---------- */
  legext: {
    p: ['Dossier réglé pour que l’axe de la machine soit au niveau de tes genoux.', 'Coussin sur le bas des tibias, mains sur les poignées, fesses collées au siège.'],
    e: ['Tends les jambes jusqu’à l’extension complète, contraction 1 s.', 'Redescends lentement en 2–3 s, jusqu’à environ 90°.'],
    g: ['Penche-toi légèrement en arrière ou incline le dossier : le droit fémoral est plus étiré.', 'Pointes de pieds vers le plafond (ne tourne pas les pieds).', 'Quelques demi-reps en bas en fin de série : très efficace pour l’hypertrophie.'],
    x: ['Décoller les fesses du siège.', 'Lancer la charge.'],
    v: [['Unilatérale', 'Une jambe à la fois : corrige les déséquilibres.']]
  },
  sissy: {
    p: ['Talons calés (machine sissy, ou talons surélevés et main sur un support).'],
    e: ['Penche-toi en arrière et laisse les genoux avancer loin devant, corps aligné des genoux aux épaules.', 'Remonte en tirant avec les quadriceps.'],
    g: ['Quadriceps étirés à l’extrême : petit volume, très efficace.'],
    x: ['Casser les hanches (fesses en arrière).'],
    v: [['Assistée', 'Tiens-toi à un support avec les deux mains.']]
  },
  curl_lying: {
    p: ['Allongé sur le ventre, genoux juste au-delà du bord du banc, coussin au-dessus des talons.', 'Hanches plaquées au banc, mains sur les poignées.'],
    e: ['Ramène les talons vers les fesses, contraction 1 s, retour lent jusqu’à presque tendre les jambes.'],
    g: ['Pointes de pieds vers toi (flexion de cheville) : les ischios sont plus forts et les mollets aident moins.', 'Hanches collées : si elles se soulèvent, la charge est trop lourde.'],
    x: ['Soulever le bassin.', 'Tendre complètement en bas avec une charge lourde.'],
    v: [['Unilatéral', 'Une jambe : plus de contrôle.']]
  },
  curl_seat: {
    p: ['Assis, genoux alignés avec l’axe de la machine, coussin de cuisse bien serré.', 'Buste penché vers l’avant : les ischios sont plus étirés.'],
    e: ['Ramène les talons sous le siège, contraction 1 s, retour lent jusqu’à l’extension.'],
    g: ['Le leg curl assis étire plus les ischios que l’allongé : souvent meilleur pour la masse.', 'Penche le buste en avant pendant toute la série.'],
    x: ['Coussin de cuisse trop lâche.'],
    v: [['Unilatéral', 'Une jambe à la fois.']]
  },
  curl_stand: {
    p: ['Sangle à la cheville, face à la poulie basse, mains sur la machine.', 'Cuisse de la jambe qui travaille fixe, légèrement en avant.'],
    e: ['Plie le genou pour ramener le talon vers la fesse, contraction, retour lent.'],
    g: ['Penche le buste vers l’avant pour plus d’étirement.'],
    x: ['Bouger la cuisse.'],
    v: []
  },
  nordic: {
    p: ['À genoux sur un tapis, talons bloqués (partenaire, barre chargée, banc).', 'Corps aligné des genoux aux épaules, mains prêtes devant la poitrine.'],
    e: ['Descends le plus lentement possible vers l’avant en gardant les hanches tendues.', 'Rattrape-toi avec les mains et repousse pour remonter.'],
    g: ['Seule la descente compte au début : 3 à 5 descentes très lentes suffisent.', 'Excellent pour prévenir les blessures des ischios.'],
    x: ['Plier les hanches pour se faciliter la descente.'],
    v: [['Avec élastique', 'Élastique accroché en hauteur sous la poitrine pour aider.']]
  },
  calf_press: {
    p: ['Assis à la presse, avant des pieds sur le bord bas du plateau, talons dans le vide.', 'Jambes tendues mais genoux non verrouillés.'],
    e: ['Laisse le plateau descendre pour étirer les mollets au maximum, pause 1 à 2 s.', 'Pousse avec l’avant du pied jusqu’à la contraction complète, pause 1 s.'],
    g: ['La pause en étirement est la clé : les mollets progressent surtout étirés.', 'Pousse avec le gros orteil.'],
    x: ['Rebondir.', 'Plier les genoux.'],
    v: []
  },
  calf_seat: {
    p: ['Assis, coussin sur le bas des cuisses, avant des pieds sur la marche.'],
    e: ['Descends au maximum, pause 2 s, monte au plus haut, pause 1 s.'],
    g: ['Genoux pliés : c’est le soléaire (muscle sous le mollet) qui travaille le plus.', 'Séries de 12–20 reps.'],
    x: ['Amplitude réduite et rebond.'],
    v: []
  },
  calf_st: {
    p: ['Épaules sous les coussins, avant des pieds sur la marche, talons dans le vide.', 'Jambes tendues, genoux légèrement déverrouillés.'],
    e: ['Descends lentement jusqu’à l’étirement maximal, pause 2 s, puis monte sur la pointe des pieds le plus haut possible.'],
    g: ['Jambes tendues : les jumeaux (la partie visible du mollet) travaillent le plus.', 'Pas de rebond : la pause en bas supprime l’effet ressort du tendon d’Achille.'],
    x: ['Plier les genoux pour aider.'],
    v: [['Unilatéral', 'Sur une marche, un pied à la fois, haltère en main.']]
  },
};
Object.assign(window.EXTECH, {
  /* ---------- Pectoraux ---------- */
  close_bench: {
    p: ['Allongé, mains écartées de la largeur des épaules (pas plus serré : les poignets souffrent).', 'Omoplates serrées et basses, pieds au sol.'],
    e: ['Descends la barre vers le bas des pectoraux, coudes le long du corps (environ 30°).', 'Pousse en tendant les bras, triceps contractés en haut.'],
    g: ['Coudes près du corps : les triceps font la majorité du travail.', 'Descente contrôlée en 2 s, sans rebond sur la poitrine.'],
    x: ['Mains trop serrées.', 'Coudes ouverts à 90°.'],
    v: [['Aux haltères, prise neutre', 'Paumes face à face, haltères collés : plus doux pour les épaules.']]
  },
  incl_m: {
    p: ['Siège réglé pour que les poignées soient au niveau du haut des pectoraux.', 'Omoplates serrées contre le dossier, poitrine sortie.'],
    e: ['Pousse vers le haut et l’avant sans décoller les omoplates, retour lent jusqu’à l’étirement.'],
    g: ['Pense « rapprocher les coudes » en poussant : plus de contraction des pectoraux.', 'Va loin en arrière au retour : l’étirement des pectoraux est très productif.'],
    x: ['Épaules qui avancent en fin de poussée.'],
    v: [['Unilatéral', 'Un bras à la fois si la machine le permet.']]
  },
  incl_db: {
    p: ['Banc incliné à 30° (au-delà, ce sont surtout les épaules).', 'Haltères posés sur les cuisses, allonge-toi en les montant avec les genoux.', 'Omoplates serrées et basses, petite cambrure naturelle, pieds au sol.'],
    e: ['Descends les haltères sur les côtés du haut de la poitrine, coudes à 45–60° du corps.', 'Pousse en arc de cercle vers le haut, les haltères se rapprochent sans se cogner.'],
    g: ['Descends bas : l’étirement des pectoraux est ce qui fait le plus de gain.', 'Garde les omoplates serrées pendant toute la série : les épaules restent protégées.', 'Paumes légèrement tournées l’une vers l’autre si tes épaules sont sensibles.'],
    x: ['Banc trop incliné.', 'Haltères qui s’entrechoquent en haut (perte de tension).'],
    v: [['Banc à 15°', 'Inclinaison faible : bon compromis haut et milieu des pectoraux.'], ['Prise neutre', 'Paumes face à face : plus de triceps, épaules ménagées.']]
  },
  incl_bar: {
    p: ['Banc à 30°, yeux sous la barre, mains un peu plus larges que les épaules.', 'Omoplates serrées et basses, pieds au sol.'],
    e: ['Descends la barre jusqu’au haut de la poitrine (sous les clavicules), coudes à 45–60°.', 'Pousse vers le haut, barre au-dessus des épaules en fin de mouvement.'],
    g: ['Touche légèrement la poitrine sans rebondir : amplitude complète, plus de gain.'],
    x: ['Décoller les fesses du banc.'],
    v: [['À la Smith machine', 'Trajectoire guidée : plus facile de charger en sécurité.']]
  },
  bench_db: {
    p: ['Haltères sur les cuisses, allonge-toi en les montant avec les genoux.', 'Omoplates serrées et basses, petite cambrure, pieds bien ancrés.'],
    e: ['Descends les haltères sur les côtés de la poitrine, coudes à 45–60° du corps, jusqu’à un bon étirement.', 'Pousse en arc vers le haut et le centre.'],
    g: ['Les haltères descendent plus bas que la barre : profite de cet étirement supplémentaire.', 'Tempo 3 s de descente, montée explosive.'],
    x: ['Coudes à 90° (épaules agressées).', 'Descente trop courte.'],
    v: [['Prise neutre', 'Paumes face à face : épaules ménagées.'], ['Unilatéral', 'Un seul haltère : gainage très sollicité.']]
  },
  chest_m: {
    p: ['Siège réglé pour que les poignées arrivent au milieu de la poitrine.', 'Dos plaqué, omoplates serrées.'],
    e: ['Pousse jusqu’à presque tendre les bras, en rapprochant les mains (convergence).', 'Retour lent jusqu’à un bon étirement.'],
    g: ['La convergence permet de serrer fort les pectoraux en fin de poussée : pause de 1 s.', 'Idéal pour aller près de l’échec en sécurité.'],
    x: ['Décoller les omoplates.'],
    v: [['Unilatéral', 'Un bras à la fois : contraction plus intense.']]
  },
  bench_bar: {
    p: ['Yeux sous la barre, mains un peu plus larges que les épaules, barre au creux de la paume.', 'Omoplates serrées et rentrées « dans les poches arrière », petite cambrure, pieds bien ancrés au sol.', 'Décroche la barre bras tendus au-dessus des épaules.'],
    e: ['Descends la barre vers le bas des pectoraux (ligne des mamelons), coudes à 45–70° du corps.', 'Touche légèrement la poitrine, puis pousse en diagonale vers le haut et un peu vers l’arrière.'],
    g: ['Pousse les pieds dans le sol (« leg drive ») : plus de stabilité, plus de force.', 'Garde les omoplates serrées jusqu’à la dernière rep.', 'Garde 1 à 2 reps en réserve sans partenaire.'],
    x: ['Rebondir sur la poitrine.', 'Coudes à 90°.', 'Fesses qui décollent.'],
    v: [['Pause bench', '1 s d’arrêt sur la poitrine : supprime le rebond, très efficace.'], ['Prise large', 'Mains plus écartées : plus de pectoraux, amplitude réduite.']]
  },
  pushup_inc: {
    p: ['Pieds sur un banc, mains au sol un peu plus larges que les épaules.', 'Corps gainé, aligné des talons à la tête.'],
    e: ['Descends la poitrine vers le sol, coudes à 45°, puis repousse.'],
    g: ['Pieds en hauteur : plus de haut des pectoraux et d’épaules.', 'Mains sur des poignées ou des haltères pour descendre plus bas.'],
    x: ['Bassin qui s’affaisse.'],
    v: []
  },
  pushup: {
    p: ['Mains un peu plus larges que les épaules, doigts vers l’avant.', 'Corps gainé et aligné : fessiers et abdominaux serrés.'],
    e: ['Descends jusqu’à ce que la poitrine frôle le sol, coudes à 45° du corps.', 'Repousse le sol en gardant l’alignement.'],
    g: ['Pense « visser les mains dans le sol » vers l’extérieur : épaules stables, pectoraux plus engagés.', 'Trop facile ? Ralentis la descente (3 s) ou ajoute une pause en bas.'],
    x: ['Bassin qui s’affaisse ou fesses en l’air.', 'Amplitude partielle.'],
    v: [['Sur les genoux', 'Version facile, même technique du haut du corps.'], ['Mains surélevées', 'Mains sur un banc : version plus facile.'], ['Prise serrée (diamant)', 'Mains rapprochées : plus de triceps.']]
  },
  dips_ch: {
    p: ['Mains sur les barres parallèles, bras tendus, épaules basses.', 'Buste penché vers l’avant, jambes légèrement en arrière.'],
    e: ['Descends jusqu’à ce que les épaules soient au niveau des coudes (pas plus bas si tu ressens une gêne).', 'Remonte en poussant, sans verrouiller brutalement.'],
    g: ['Buste penché = pectoraux ; buste droit = triceps.', 'Ajoute une ceinture lestée quand 12 reps deviennent faciles.'],
    x: ['Épaules qui montent vers les oreilles.', 'Descendre trop bas avec des épaules fragiles.'],
    v: [['Assistés', 'Machine à dips assistés ou élastique sous les genoux.']]
  },
  rev_deck: {
    p: ['Face au dossier, poignées réglées à hauteur des épaules.', 'Poitrine plaquée, bras tendus devant toi.'],
    e: ['Ouvre les bras vers l’arrière en arc, jusqu’à l’alignement avec le corps.', 'Retour lent.'],
    g: ['Pense « mains loin du corps » et non « serrer les omoplates » : l’arrière d’épaule travaille plus que les trapèzes.', 'Pouces vers le bas : plus d’arrière d’épaule.'],
    x: ['Hausser les épaules.'],
    v: [['Unilatéral', 'Un bras à la fois, de côté : très bonne isolation.']]
  },
  fly_low: {
    p: ['Poulies en bas, une poignée dans chaque main, un pas en avant.', 'Bras légèrement fléchis, mains au niveau des hanches.'],
    e: ['Monte les mains en arc vers l’avant et le haut jusqu’à les rapprocher à hauteur du menton.', 'Retour lent.'],
    g: ['Cible le haut des pectoraux.', 'Pause 1 s mains jointes.'],
    x: ['Plier les coudes pour pousser.'],
    v: []
  },
  fly_c: {
    p: ['Poulies à hauteur des épaules ou un peu plus haut, une poignée dans chaque main.', 'Un pas en avant, buste légèrement penché, coudes un peu fléchis (et fixes).'],
    e: ['Rapproche les mains en arc devant toi, comme pour enlacer un arbre.', 'Ouvre lentement jusqu’à un bon étirement des pectoraux.'],
    g: ['La poulie garde de la tension là où l’haltère n’en a plus : contraction de 1 s mains jointes.', 'Croise légèrement les mains en fin de course pour une contraction maximale.', 'Hauteur des poulies : haute = bas des pectoraux ; basse = haut des pectoraux.'],
    x: ['Transformer l’écarté en développé en pliant les coudes.'],
    v: [['Unilatéral', 'Un bras à la fois : contraction plus intense.']]
  },
  pec_deck: {
    p: ['Siège réglé pour que les poignées soient à hauteur des pectoraux.', 'Dos plaqué, omoplates serrées, coudes légèrement fléchis.'],
    e: ['Rapproche les bras devant toi, contraction 1 s.', 'Ouvre lentement jusqu’à l’étirement, sans relâcher la tension.'],
    g: ['Garde la poitrine sortie : les pectoraux travaillent, les épaules restent en retrait.'],
    x: ['Avancer les épaules pour fermer.'],
    v: []
  },
  fly_db: {
    p: ['Allongé sur le banc, haltères au-dessus de la poitrine, paumes face à face.', 'Coudes légèrement fléchis et verrouillés dans cette position.'],
    e: ['Ouvre les bras en arc jusqu’à ce que les coudes soient au niveau du banc.', 'Remonte en arc comme pour enlacer un arbre.'],
    g: ['Charge modérée et étirement maximal : c’est un exercice d’étirement.'],
    x: ['Descendre trop bas avec des épaules fragiles.', 'Plier les coudes en remontant.'],
    v: [['Incliné', 'Banc à 30° : haut des pectoraux.']]
  },
  /* ---------- Épaules ---------- */
  shoulder_m: {
    p: ['Siège réglé pour que les poignées soient au niveau des épaules.', 'Dos plaqué au dossier.'],
    e: ['Pousse vers le haut sans verrouiller les coudes, retour lent jusqu’au niveau des oreilles.'],
    g: ['Charge lourde en sécurité : parfait pour approcher l’échec.'],
    x: ['Décoller le dos et cambrer.'],
    v: []
  },
  ohp_db: {
    p: ['Banc à 80–90°, haltères posés sur les cuisses puis montés à hauteur des épaules.', 'Dos plaqué au dossier, coudes légèrement devant le corps.'],
    e: ['Pousse les haltères au-dessus de la tête en les rapprochant légèrement.', 'Redescends jusqu’au niveau des oreilles ou un peu plus bas.'],
    g: ['Coudes légèrement en avant (pas complètement sur les côtés) : épaules mieux protégées.', 'Descente lente, montée puissante.'],
    x: ['Cambrer fortement.', 'Amplitude trop courte.'],
    v: [['Prise neutre', 'Paumes face à face : plus doux pour les épaules.']]
  },
  arnold: {
    p: ['Assis, haltères devant les épaules, paumes vers toi.'],
    e: ['Pousse vers le haut en tournant les paumes vers l’avant, puis inverse à la descente.'],
    g: ['La rotation sollicite davantage l’avant de l’épaule.'],
    x: ['Aller trop vite et perdre le contrôle.'],
    v: []
  },
  landmine: {
    p: ['Barre calée dans un coin ou une landmine, extrémité tenue à l’épaule.', 'Debout ou à genoux, ventre gainé.'],
    e: ['Pousse la barre vers le haut et l’avant, bras presque tendu, retour contrôlé.'],
    g: ['Trajectoire en diagonale : souvent indolore pour les épaules sensibles.'],
    x: ['Se pencher en arrière.'],
    v: [['À genoux', 'Un genou au sol : le bassin ne peut plus compenser.']]
  },
  ohp: {
    p: ['Barre sur le haut de la poitrine, mains un peu plus larges que les épaules, avant-bras verticaux.', 'Pieds largeur des hanches, fessiers et abdominaux serrés.'],
    e: ['Pousse la barre à la verticale en reculant légèrement la tête, puis avance la tête sous la barre une fois passée.', 'Bras tendus au-dessus de la nuque, redescends sur le haut de la poitrine.'],
    g: ['Serre fort les fessiers : le bas du dos ne se cambre pas.', 'Trajectoire droite : la barre ne fait pas le tour de la tête.'],
    x: ['Se cambrer pour finir la rep.'],
    v: [['Assis', 'Sur un banc avec dossier : moins de triche possible.']]
  },
  lat_c: {
    p: ['Poulie basse sur le côté, poignée tenue par la main opposée (le câble passe devant ou derrière toi).', 'Légère inclinaison du buste, main libre sur la machine.'],
    e: ['Monte le bras sur le côté jusqu’à la hauteur de l’épaule, coude légèrement fléchi.', 'Retour lent jusqu’à ce que la main passe devant la hanche.'],
    g: ['La poulie charge le bas du mouvement, où l’haltère est trop léger : complément idéal.', 'Câble derrière le dos : plus d’étirement du deltoïde latéral.'],
    x: ['Hausser l’épaule.'],
    v: [['Câble derrière le dos', 'Plus d’étirement en bas du mouvement.']]
  },
  lat_m: {
    p: ['Siège réglé pour aligner tes épaules avec l’axe de la machine, coussins à l’extérieur des coudes.'],
    e: ['Monte les coudes sur les côtés jusqu’à la hauteur des épaules, retour lent.'],
    g: ['Pense « pousser les coudes loin sur les côtés » et non « monter les mains ».'],
    x: ['Hausser les épaules.'],
    v: []
  },
  lat_db: {
    p: ['Debout, haltères le long du corps ou légèrement devant les cuisses.', 'Buste très légèrement penché vers l’avant, coudes un peu fléchis, épaules basses.'],
    e: ['Monte les haltères sur les côtés jusqu’à la hauteur des épaules, coudes qui mènent le mouvement.', 'Redescends lentement en 2–3 s.'],
    g: ['Pense « écarter les mains loin de toi » comme pour toucher les murs : le deltoïde latéral fait le travail, pas les trapèzes.', 'Coudes légèrement plus hauts que les poignets en haut.', 'Charge légère et séries longues (12–20) : ce muscle répond au volume plus qu’à la charge.'],
    x: ['Élan avec le corps.', 'Hausser les épaules vers les oreilles.', 'Monter au-dessus des épaules.'],
    v: [['Penché sur un banc incliné', 'Couché de côté sur un banc à 30° : tension constante sur toute l’amplitude.'], ['Partielles', 'Demi-reps en haut après l’échec pour finir le muscle.']]
  },
  upright: {
    p: ['Barre ou poulie tenue prise large (largeur des épaules ou plus).'],
    e: ['Monte la barre le long du corps jusqu’au bas de la poitrine, coudes qui mènent.'],
    g: ['Prise large et montée pas trop haute : deltoïdes latéraux ciblés, épaules préservées.'],
    x: ['Prise serrée et barre jusqu’au menton : douloureux pour beaucoup d’épaules.'],
    v: [['À la poulie basse', 'Mouvement plus fluide.']]
  },
  front: {
    p: ['Debout, haltères ou disque devant les cuisses.'],
    e: ['Monte les bras devant toi jusqu’à hauteur des yeux, retour lent.'],
    g: ['Souvent inutile si tu fais déjà des développés : l’avant d’épaule y travaille beaucoup.'],
    x: ['Élan avec le dos.'],
    v: [['À la poulie', 'Tension plus constante.']]
  },
  face_pull: {
    p: ['Poulie à hauteur du visage, corde tenue paumes face à face (ou pouces vers toi).', 'Un pas en arrière, bras tendus, buste droit.'],
    e: ['Tire la corde vers ton front en écartant les mains, coudes hauts.', 'Finis en tournant les mains vers l’arrière, comme pour montrer tes biceps. Retour lent.'],
    g: ['La rotation en fin de mouvement renforce les rotateurs de l’épaule : excellent pour la santé des épaules.', 'Séries de 15–20, charge légère.'],
    x: ['Tirer avec le dos en se penchant en arrière.'],
    v: [['Assis au sol', 'Assis, poulie au niveau des yeux : plus strict.']]
  },
  oiseau_c: {
    p: ['Deux poulies hautes croisées : main gauche sur le câble droit et inversement.', 'Debout au centre, bras tendus devant toi.'],
    e: ['Ouvre les bras en arrière et vers l’extérieur, à hauteur des épaules.', 'Retour lent en croisant.'],
    g: ['Pense « mains loin » plutôt que « serrer les omoplates ».'],
    x: ['Plier les coudes.'],
    v: []
  },
  oiseau: {
    p: ['Buste penché presque à l’horizontale (debout ou assis, poitrine sur les cuisses).', 'Haltères sous la poitrine, coudes légèrement fléchis.'],
    e: ['Ouvre les bras sur les côtés jusqu’à l’alignement des épaules.', 'Retour lent.'],
    g: ['Pouces légèrement vers le bas : plus d’arrière d’épaule.', 'Poitrine sur un banc incliné : aucune triche possible.'],
    x: ['Se redresser avec la fatigue.', 'Serrer les omoplates (le dos prend le relais).'],
    v: [['Poitrine sur banc incliné', 'Banc à 30–45°, ventre contre le dossier : isolation stricte.']]
  },
  shrug: {
    p: ['Haltères le long du corps, bras tendus.'],
    e: ['Monte les épaules vers les oreilles, pause 1–2 s, descente lente.'],
    g: ['Monte droit vers le haut (pas de rotation des épaules).', 'Pause en haut : les trapèzes adorent la contraction tenue.'],
    x: ['Plier les bras.'],
    v: [['À la barre derrière le dos', 'Plus de milieu des trapèzes.']]
  },
});
Object.assign(window.EXTECH, {
  /* ---------- Dos ---------- */
  pullup: {
    p: ['Mains en pronation, un peu plus larges que les épaules.', 'Suspendu bras tendus, épaules engagées (descends-les légèrement vers les hanches avant de tirer).', 'Jambes croisées ou tendues, abdominaux serrés.'],
    e: ['Tire les coudes vers les hanches jusqu’à ce que le menton passe la barre.', 'Redescends lentement jusqu’aux bras presque tendus.'],
    g: ['Pense « coudes dans les poches arrière » : le grand dorsal fait le travail, pas les biceps.', 'Descente en 3 s : même une seule traction lente vaut plus que trois avec élan.', 'Pas encore de traction ? Fais des descentes lentes depuis le haut (saute pour monter).'],
    x: ['Élan avec les jambes (kipping).', 'Demi-amplitude en bas.'],
    v: [['Supination (paumes vers toi)', 'Plus de biceps, souvent plus facile.'], ['Prise neutre', 'Paumes face à face : doux pour les épaules.'], ['Assistées', 'Machine ou élastique sous les pieds.']]
  },
  pulldown_c: {
    p: ['Poignée en V ou prise serrée, cuisses calées sous les coussins.', 'Buste légèrement penché en arrière, poitrine sortie.'],
    e: ['Tire la poignée vers le haut de la poitrine en gardant les coudes près du corps.', 'Remonte lentement jusqu’à l’étirement complet des dorsaux.'],
    g: ['En haut, laisse les épaules monter un peu : étirement maximal des dorsaux.'],
    x: ['Tirer avec les biceps en avançant les coudes.'],
    v: []
  },
  pulldown: {
    p: ['Cuisses calées sous les coussins, mains un peu plus larges que les épaules.', 'Buste légèrement penché en arrière (10–20°), poitrine sortie.'],
    e: ['Tire la barre vers le haut de la poitrine en abaissant les coudes vers les hanches.', 'Remonte lentement jusqu’aux bras tendus, en laissant les dorsaux s’étirer.'],
    g: ['Commence chaque rep en abaissant les épaules, puis tire les coudes.', 'Pouces au-dessus de la barre (prise « sans pouce ») : les avant-bras participent moins.', 'Étirement complet en haut à chaque rep.'],
    x: ['Se pencher très en arrière et tirer avec le dos (rowing).', 'Barre tirée derrière la nuque.'],
    v: [['Unilatéral', 'Poignée à une main : plus d’amplitude et d’étirement.'], ['Prise neutre large', 'Barre à poignées parallèles : épaules ménagées.']]
  },
  pullover: {
    p: ['Face à une poulie haute, corde ou barre droite, bras tendus.', 'Recule d’un pas, buste penché à 30°, genoux légèrement fléchis.'],
    e: ['Descends les mains en arc jusqu’aux cuisses, bras presque tendus.', 'Remonte lentement jusqu’à sentir l’étirement des dorsaux.'],
    g: ['Exercice d’isolation des dorsaux sans biceps : parfait en fin de séance dos.'],
    x: ['Plier les coudes pour tirer.'],
    v: []
  },
  row_chest: {
    p: ['Poitrine plaquée sur le support, pieds au sol.', 'Bras tendus, poignées en main.'],
    e: ['Tire les coudes vers l’arrière en serrant les omoplates, pause 1 s.', 'Retour lent jusqu’à l’étirement complet (laisse les omoplates s’écarter).'],
    g: ['Le support supprime toute triche du bas du dos : idéal pour aller à l’échec.', 'Coudes près du corps = dorsaux ; coudes écartés = haut du dos.'],
    x: ['Décoller la poitrine.'],
    v: [['Coudes écartés', 'Prise large, coudes à 60–90° : trapèzes et arrière d’épaule.']]
  },
  row_m: {
    p: ['Poitrine contre le support, prise réglée selon la cible.'],
    e: ['Tire les coudes vers l’arrière, pause, retour lent jusqu’à l’étirement.'],
    g: ['Pense « tirer avec les coudes », les mains ne sont que des crochets.'],
    x: ['Amplitude réduite à l’étirement.'],
    v: [['Unilatéral', 'Un bras à la fois : plus d’amplitude.']]
  },
  row_db: {
    p: ['Un genou et une main sur le banc, dos plat et parallèle au sol.', 'Haltère dans l’autre main, bras tendu sous l’épaule.'],
    e: ['Tire l’haltère vers la hanche (pas vers l’épaule), coude près du corps.', 'Redescends lentement en laissant l’épaule s’étirer vers le bas.'],
    g: ['Trajectoire en arc vers la hanche : le grand dorsal travaille plus.', 'Ne tourne pas le buste pour monter plus haut.', 'Des sangles aident si la prise lâche avant le dos.'],
    x: ['Rotation du buste.', 'Tirer vers l’épaule avec le biceps.'],
    v: [['Pieds au sol (sans banc)', 'Buste penché, main libre sur un support : plus de gainage.']]
  },
  row_c: {
    p: ['Assis, pieds sur les appuis, genoux légèrement fléchis.', 'Poignée en V, dos droit, poitrine sortie.'],
    e: ['Tire la poignée vers le nombril en serrant les omoplates, buste immobile.', 'Retour lent en laissant les bras et les épaules s’allonger vers l’avant.'],
    g: ['Penche-toi très légèrement en avant au retour (dos droit) : plus d’étirement des dorsaux.', 'Pause de 1 s poignée contre le ventre.'],
    x: ['Balancer le buste d’avant en arrière.'],
    v: [['Prise large', 'Barre large, coudes écartés : haut du dos et arrière d’épaule.'], ['Unilatéral', 'Poignée à une main : rotation légère possible, plus d’amplitude.']]
  },
  tbar: {
    p: ['Pieds de chaque côté de la barre, buste penché à 45°, dos plat.', 'Poignées en main, bras tendus.'],
    e: ['Tire les poignées vers le bas de la poitrine, coudes près du corps.', 'Retour lent bras tendus.'],
    g: ['Version avec support poitrine : plus stricte, moins de fatigue lombaire.'],
    x: ['Se redresser pour tirer.'],
    v: []
  },
  row_bar: {
    p: ['Barre tenue en pronation, mains largeur des épaules.', 'Buste penché à 45° ou plus, dos plat, genoux fléchis.'],
    e: ['Tire la barre vers le bas du ventre, coudes le long du corps.', 'Redescends lentement bras tendus.'],
    g: ['Supination (paumes vers le haut) : plus de dorsaux et de biceps.', 'Garde le buste fixe : si tu te redresses, la charge est trop lourde.'],
    x: ['Dos arrondi.', 'Élan avec les jambes.'],
    v: [['Pendlay', 'Barre reposée au sol à chaque rep, buste horizontal : plus strict.']]
  },
  /* ---------- Bras ---------- */
  hammer: {
    p: ['Debout, haltères le long du corps, paumes face à face (prise marteau).', 'Coudes collés aux flancs.'],
    e: ['Plie le bras en gardant la prise neutre, jusqu’à la contraction.', 'Redescends lentement jusqu’à l’extension complète.'],
    g: ['Développe le brachial et le brachio-radial : le bras paraît plus épais.', 'Croise vers la poitrine (« cross-body ») pour varier.'],
    x: ['Élan avec le dos.'],
    v: [['Cross-body', 'L’haltère monte en diagonale vers l’épaule opposée.'], ['À la corde', 'Poulie basse, corde : tension constante.']]
  },
  curl_incl: {
    p: ['Banc incliné à 45–60°, dos plaqué, bras pendants à la verticale.', 'Paumes vers l’avant.'],
    e: ['Plie les bras sans avancer les coudes, jusqu’à la contraction.', 'Redescends lentement jusqu’à l’extension complète.'],
    g: ['Les bras derrière le corps étirent fortement le biceps : une des meilleures variantes pour la masse.', 'Ne laisse pas les coudes avancer : l’étirement disparaîtrait.'],
    x: ['Décoller les épaules du dossier.'],
    v: []
  },
  preacher: {
    p: ['Aisselles calées en haut du pupitre, arrière des bras à plat sur le coussin.'],
    e: ['Plie le bras jusqu’à ce que l’avant-bras soit presque vertical.', 'Redescends lentement presque jusqu’à l’extension (sans verrouiller brutalement).'],
    g: ['Le biceps est très sollicité bras presque tendu : contrôle le bas du mouvement.'],
    x: ['Lâcher la charge en bas : risque pour le tendon.'],
    v: [['Unilatéral à l’haltère', 'Un bras à la fois : meilleure concentration.']]
  },
  concentr: {
    p: ['Assis, coude calé contre l’intérieur de la cuisse.'],
    e: ['Monte l’haltère vers l’épaule, petite rotation du poignet vers l’extérieur en haut, contraction 1 s.', 'Redescends lentement.'],
    g: ['Exercice de contraction maximale : charge modérée, sensation avant tout.'],
    x: ['Bouger le coude.'],
    v: []
  },
  curl_c: {
    p: ['Face à la poulie basse, barre ou poignées, coudes collés aux flancs.'],
    e: ['Plie les bras jusqu’à la contraction, retour lent.'],
    g: ['Recule d’un pas : la tension reste présente en bas du mouvement.', 'Bayesian curl : dos à la poulie, bras tiré vers l’arrière, étirement maximal.'],
    x: ['Avancer les coudes.'],
    v: [['Bayesian (dos à la poulie)', 'Un bras, câble qui part derrière toi : biceps étiré au départ.']]
  },
  curl_ez: {
    p: ['Barre EZ tenue sur les angles, largeur des épaules.', 'Debout, coudes collés aux flancs, genoux légèrement fléchis.'],
    e: ['Monte la barre vers les épaules sans avancer les coudes.', 'Redescends lentement jusqu’aux bras tendus.'],
    g: ['Pas de balancement : si tu en as besoin, la charge est trop lourde.', 'Descente en 2–3 s.'],
    x: ['Élan avec le dos.', 'Amplitude partielle en bas.'],
    v: [['Prise serrée', 'Plus de longue portion (pic du biceps).'], ['Prise large', 'Plus de courte portion.']]
  },
  curl_db: {
    p: ['Debout ou assis, haltères le long du corps, paumes vers les cuisses.'],
    e: ['Monte l’haltère en tournant la paume vers le haut (supination), coude fixe.', 'Redescends lentement en tournant la paume vers la cuisse.'],
    g: ['La rotation de la paume est ce qui contracte pleinement le biceps : finis petit doigt vers le haut.'],
    x: ['Avancer le coude.'],
    v: [['Alterné', 'Un bras après l’autre : plus de concentration.']]
  },
  tri_low: {
    p: ['Dos à la poulie basse, corde tenue derrière la tête, buste penché vers l’avant, un pied devant l’autre.'],
    e: ['Tends les bras vers l’avant et le haut en gardant les coudes fixes, retour lent derrière la tête.'],
    g: ['Bras au-dessus de la tête = longue portion du triceps étirée : excellent pour la masse.'],
    x: ['Ouvrir les coudes.'],
    v: []
  },
  tri_rope: {
    p: ['Face à la poulie haute, corde tenue paumes face à face.', 'Coudes collés aux flancs, buste légèrement penché.'],
    e: ['Pousse la corde vers le bas en écartant les mains en fin de mouvement.', 'Remonte lentement jusqu’à ce que les avant-bras dépassent l’horizontale.'],
    g: ['Écarter la corde en bas = contraction plus forte.', 'Coudes immobiles : seuls les avant-bras bougent.'],
    x: ['Coudes qui avancent et reculent.', 'Utiliser le poids du corps.'],
    v: [['Barre droite', 'Plus de charge.'], ['Unilatéral en supination', 'Une poignée, paume vers le haut.']]
  },
  skull: {
    p: ['Allongé, barre EZ tenue au-dessus du front, bras verticaux ou légèrement inclinés vers la tête.'],
    e: ['Plie les coudes pour descendre la barre derrière le haut du crâne.', 'Tends les bras en gardant les coudes serrés.'],
    g: ['Descends la barre derrière la tête (et non sur le front) : la longue portion est plus étirée.'],
    x: ['Écarter les coudes.'],
    v: [['Aux haltères', 'Prise neutre : poignets et coudes ménagés.']]
  },
  tri_oh: {
    p: ['Assis, dos droit, haltère tenu à deux mains par une tête au-dessus de la tête.'],
    e: ['Descends l’haltère derrière la nuque en gardant les coudes vers le haut, remonte bras tendus.'],
    g: ['Étirement maximal de la longue portion : un des meilleurs pour la masse des triceps.'],
    x: ['Coudes qui s’écartent.', 'Cambrer le dos.'],
    v: [['À la poulie', 'Voir extension dos à la poulie basse.']]
  },
  tri_kick: {
    p: ['Un genou et une main sur le banc, dos plat.', 'Bras collé au corps, coude à hauteur du flanc et immobile.'],
    e: ['Tends l’avant-bras vers l’arrière jusqu’à l’extension complète, contraction 1 s.', 'Retour lent jusqu’à 90°.'],
    g: ['Monte le coude un peu au-dessus du dos : le triceps reste en tension plus longtemps.', 'Charge légère, contraction appuyée.'],
    x: ['Coude qui descend pendant le mouvement.', 'Élan.'],
    v: [['À la poulie', 'Tension constante, même en position fléchie.']]
  },
  dips_bench: {
    p: ['Mains sur le bord d’un banc derrière toi, doigts vers l’avant.', 'Jambes tendues devant (plus dur) ou pliées (plus facile).'],
    e: ['Descends en pliant les coudes vers l’arrière jusqu’à 90°, puis remonte.'],
    g: ['Garde le dos près du banc.'],
    x: ['Descendre trop bas : épaules en danger.'],
    v: [['Pieds surélevés', 'Pieds sur un second banc : plus dur.']]
  },
  /* ---------- Abdominaux ---------- */
  cable_crunch: {
    p: ['À genoux face à la poulie haute, corde tenue de chaque côté de la tête.', 'Hanches fixes, légèrement en arrière des genoux.'],
    e: ['Enroule le buste en rapprochant les côtes du bassin, coudes vers les cuisses.', 'Remonte lentement jusqu’à l’étirement des abdominaux.'],
    g: ['Pense « enrouler la colonne vertèbre par vertèbre » : ce n’est pas une flexion de hanche.', 'Souffle en descendant.'],
    x: ['Tirer avec les bras.', 'S’asseoir sur les talons.'],
    v: []
  },
  legraise: {
    p: ['Suspendu à une barre, épaules engagées, corps immobile.'],
    e: ['Monte les genoux (ou les jambes tendues) en enroulant le bassin vers la poitrine.', 'Redescends lentement sans te balancer.'],
    g: ['L’important est d’enrouler le bassin : monter les jambes sans bascule travaille surtout les fléchisseurs de hanche.'],
    x: ['Se balancer.'],
    v: [['Genoux pliés', 'Version plus facile.'], ['Sur chaise romaine', 'Avant-bras en appui : plus stable.']]
  },
  wheel: {
    p: ['À genoux, mains sur la roulette sous les épaules.', 'Bassin en rétroversion (fesses serrées), dos légèrement arrondi.'],
    e: ['Roule vers l’avant aussi loin que possible sans cambrer.', 'Reviens en tirant avec les abdominaux.'],
    g: ['Dès que le dos se creuse, arrête-toi : c’est ta limite.'],
    x: ['Cambrer le bas du dos.'],
    v: [['Vers un mur', 'Roule jusqu’à un mur pour limiter l’amplitude.']]
  },
  crunch: {
    p: ['Allongé, genoux pliés, pieds au sol, mains derrière la tête sans tirer.'],
    e: ['Enroule le haut du dos en décollant les omoplates, souffle, pause, redescends lentement.'],
    g: ['Pense « rapprocher les côtes du bassin » plutôt que « monter ».'],
    x: ['Tirer sur la nuque.'],
    v: [['Lesté', 'Disque sur la poitrine.']]
  },
  pallof: {
    p: ['De profil à une poulie à hauteur de poitrine, poignée tenue à deux mains contre le sternum.', 'Pieds largeur des hanches, genoux légèrement fléchis.'],
    e: ['Tends les bras devant toi en résistant à la rotation, tiens 2 s, ramène.'],
    g: ['Anti-rotation : renforce le gainage profond, utile pour tous les exercices lourds.'],
    x: ['Laisser le buste tourner.'],
    v: [['À genoux', 'Plus stable.']]
  },
  plank: {
    p: ['Avant-bras au sol, coudes sous les épaules, pieds joints ou légèrement écartés.'],
    e: ['Corps aligné, fessiers et abdominaux contractés, respiration calme.'],
    g: ['Serre fort les fessiers et tire les coudes vers les pieds : 20 s intenses valent plus qu’1 min relâchée.'],
    x: ['Bassin trop haut ou qui s’affaisse.'],
    v: [['Latérale', 'Sur un avant-bras : obliques.'], ['Avec bras levé', 'Lever alternativement un bras : plus d’instabilité.']]
  },
});
