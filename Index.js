// ============================================================
// ÉTAT DU COMPTE UTILISATEUR
// ============================================================
let compteUtilisateur = null;
let champEnCoursDeModification = null;

// ============================================================
// 1. LES 20 MALADIES
// ============================================================
const MALADIES = [
  {
    titre: "1. Paludisme (Malaria)",
    definition: "C'est une infection grave mais courante qui touche les globules rouges et provoque souvent de la fièvre, des frissons, des maux de tête et des courbatures.",
    origine: "Il vient de parasites microscopiques (les Plasmodium) transmis par la piqûre de moustiques femelles infectés (les anophèles), très présents dans les zones tropicales.",
    guerison: "On peut en guérir grâce à un traitement antipaludéen adapté prescrit après un test médical. Cependant, des récidives ou rechutes restent possibles si l'on est piqué à nouveau ou si le traitement n'est pas bien suivi."
  },
  {
    titre: "2. Fièvre Typhoïde",
    definition: "C'est une infection bactérienne générale qui entraîne une fièvre qui monte progressivement, une grande fatigue, des maux de ventre, des maux de tête et parfois des troubles digestifs.",
    origine: "Elle vient de la bactérie Salmonella Typhi, transmise principalement par de l'eau ou des aliments souillés par des matières fécales, souvent liée à l'hygiène de l'eau et des mains.",
    guerison: "Elle se guérit avec des antibiotiques adaptés prescrits par un médecin, accompagnés d'une bonne hydratation et d'une bonne hygiène pour éviter de la recontracter."
  },
  {
    titre: "3. Grippe Saisonnière (Influenza)",
    definition: "C'est une infection respiratoire aiguë et contagieuse qui arrive brusquement, avec de la fièvre, de la toux, des courbatures, un mal de gorge et un fort épuisement.",
    origine: "Elle vient des virus de la grippe (principalement influenza A et B) qui circulent dans l'air lorsqu'une personne malade tousse, éternue ou parle, ou via des surfaces contaminées.",
    guerison: "La grippe saisonnière guérit généralement en une à deux semaines avec du repos, de l'hydratation et des soins contre la fièvre et la douleur (et parfois un antiviral sur avis médical)."
  },
  {
    titre: "4. Rhinopharyngite (Rhume Commun)",
    definition: "C'est une inflammation bénigne des fosses nasales et de la gorge, qui provoque le nez qui coule ou bouché, des éternuements, un peu de toux et une gêne légère.",
    origine: "Elle vient surtout de virus (comme les rhinovirus) qui se transmettent facilement d'une personne à l'autre par les gouttelettes respiratoires et les mains.",
    guerison: "Elle guérit spontanément en quelques jours (souvent 7 à 10 jours) avec des lavages de nez, du repos et de l'eau, sans besoin d'antibiotique dans la majorité des cas."
  },
  {
    titre: "5. Gastro-Entérite Aiguë",
    definition: "C'est une inflammation brutale de l'estomac et de l'intestin qui cause des diarrhées, des nausées, des vomissements, des crampes abdominales et parfois de la fièvre.",
    origine: "Elle vient le plus souvent de virus ou de bactéries (parfois de parasites) ingérés via de l'eau non potable, des aliments mal conservés ou des mains mal lavées.",
    guerison: "Elle guérit en général en quelques jours ; l'essentiel est de compenser la perte d'eau avec des solutés de réhydratation orale (SRO) et de consulter si les signes sont sévères."
  },
  {
    titre: "6. Infection Urinaire (Cystite)",
    definition: "C'est une inflammation ou infection de la vessie qui donne des brûlures en urinant, des envies fréquentes ou urgentes d'uriner et parfois une gêne dans le bas du ventre.",
    origine: "Elle vient surtout de bactéries (souvent Escherichia coli) venues de la zone digestive ou génitale qui remontent vers la vessie.",
    guerison: "Une cystite simple se guérit avec un traitement antibiotique adapté prescrit par un professionnel de santé, mais elle peut revenir chez certaines personnes si les facteurs favorisants persistent."
  },
  {
    titre: "7. Angine / Pharyngite",
    definition: "C'est une inflammation aiguë de la gorge et des amygdales qui rend la déglutition douloureuse, parfois accompagnée de fièvre, de rougeur ou de dépôts blanchâtres.",
    origine: "Elle vient majoritairement de virus, et plus rarement de bactéries (comme le streptocoque du groupe A), transmises par l'air ou le contact rapproché.",
    guerison: "Les angines virales guérissent en quelques jours avec des soins de confort, et les angines bactériennes guérissent avec un antibiotique prescrit après avis médical."
  },
  {
    titre: "8. Bronchite Aiguë",
    definition: "C'est une inflammation passagère des bronches qui provoque surtout une toux (d'abord sèche puis souvent grasse avec des sécrétions) et parfois une gêne thoracique légère.",
    origine: "Elle vient dans la grande majorité des cas de virus respiratoires (souvent après un rhume), parfois favorisée par la fumée, la poussière ou la pollution.",
    guerison: "Elle guérit généralement en deux à trois semaines avec du repos, une bonne hydratation et l'arrêt des irritants (comme la fumée), sans antibiotique sauf cas particulier évalué par un médecin."
  },
  {
    titre: "9. Pneumonie",
    definition: "C'est une infection aiguë des poumons (des alvéoles pulmonaires) qui peut provoquer de la fièvre, des frissons, une toux, de l'essoufflement et des douleurs en respirant.",
    origine: "Elle vient de bactéries, de virus ou plus rarement de champignons qui atteignent les tissus pulmonaires, souvent après une infection respiratoire ou chez une personne fragilisée.",
    guerison: "Elle peut se guérir avec une prise en charge médicale adaptée (antibiotiques si l'origine est bactérienne, repos, oxygène ou soins hospitaliers si nécessaire), car c'est une infection sérieuse à surveiller."
  },
  {
    titre: "10. Tuberculose",
    definition: "C'est une maladie infectieuse contagieuse qui touche le plus souvent les poumons, avec une toux prolongée, de la fièvre, des sueurs nocturnes, une fatigue et un amaigrissement.",
    origine: "Elle vient de la bactérie Mycobacterium tuberculosis, qui se propage dans l'air lorsqu'une personne atteinte d'une tuberculose pulmonaire active tousse, parle ou éternue.",
    guerison: "La tuberculose se guérit avec un traitement antituberculeux spécifique de plusieurs mois, suivi rigoureusement jusqu'au bout dans un centre de santé pour éviter les résistances."
  },
  {
    titre: "11. Parasitoses Intestinales (Amibiase, Oxyurose, Ascaridiose)",
    definition: "Ce sont des infections digestives causées par des parasites (amibes ou vers intestinaux), qui peuvent entraîner des douleurs abdominales, des diarrhées, des ballonnements ou des démangeaisons.",
    origine: "Elles viennent de l'ingestion d'œufs, de kystes ou de larves présents dans l'eau souillée, des aliments mal lavés, des sols contaminés ou par manque d'hygiène des mains.",
    guerison: "Elles se guérissent avec des antiparasitaires ciblés prescrits selon le parasite en cause, mais elles peuvent revenir si l'exposition aux sources contaminées continue."
  },
  {
    titre: "12. Mycoses Cutanées et Génitales (Candidoses, Dermatophyties)",
    definition: "Ce sont des infections superficielles de la peau, des plis, des ongles ou des muqueuses, qui provoquent souvent des rougeurs, des démangeaisons, des irritations ou une desquamation.",
    origine: "Elles viennent de champignons microscopiques (levures comme Candida ou dermatophytes) qui prolifèrent facilement avec l'humidité, la chaleur, les frottements ou un déséquilibre local.",
    guerison: "Les mycoses superficielles se soignent et se guérissent avec des antifongiques locaux ou oraux adaptés, mais elles peuvent récidiver si l'humidité ou les facteurs favorisants ne sont pas corrigés."
  },
  {
    titre: "13. Hypertension Artérielle (HTA)",
    definition: "C'est une élévation durable de la pression du sang dans les artères ; elle reste souvent silencieuse pendant longtemps avant d'augmenter le risque cardiaque ou rénal.",
    origine: "Elle vient d'une combinaison de facteurs génétiques, de l'âge, d'une alimentation trop riche en sel, du manque d'activité physique, du stress, du surpoids ou parfois d'une cause rénale ou hormonale.",
    guerison: "C'est généralement une maladie incurable mais gérable avec le temps : un suivi médical régulier, une bonne hygiène de vie et un traitement adapté permettent de la contrôler."
  },
  {
    titre: "14. Diabète Sucré (Surtout Type 2)",
    definition: "C'est un trouble chronique de la régulation du sucre dans le sang (glycémie), qui devient trop élevé lorsque l'organisme produit ou utilise mal l'insuline.",
    origine: "Il vient de mécanismes complexes mêlant prédisposition génétique, habitudes alimentaires, sédentarité, excès de poids ou, dans d'autres formes, une atteinte auto-immune du pancréas.",
    guerison: "C'est une maladie incurable mais gérable avec le temps : l'alimentation équilibrée, l'activité physique, le suivi de la glycémie et les traitements aident à vivre normalement."
  },
  {
    titre: "15. Asthme",
    definition: "C'est une maladie inflammatoire chronique des bronches qui évolue par crises, avec de l'essoufflement, une respiration sifflante, une sensation d'oppression ou de la toux.",
    origine: "Il vient d'une sensibilité particulière des bronches liée à l'hérédité et à l'environnement, avec des crises déclenchées par des allergènes (poussière, acariens), la fumée, le froid ou l'effort.",
    guerison: "C'est une maladie incurable mais gérable avec le temps : un traitement de fond, un inhalateur de secours si besoin et l'évitement des déclencheurs permettent de bien la maîtriser."
  },
  {
    titre: "16. Rhinite Allergique (Rhume des Foins)",
    definition: "C'est une inflammation des voies nasales qui provoque des crises d'éternuements, le nez qui coule ou se bouche, des picotements du nez ou des yeux, souvent à répétition.",
    origine: "Elle vient d'une réaction excessive du système immunitaire face à des substances normalement inoffensives (acariens, poussières, pollens, poils d'animaux).",
    guerison: "C'est une maladie incurable mais gérable avec le temps : en limitant l'exposition aux allergènes et en utilisant des soins nasaux ou antiallergiques adaptés, les symptômes diminuent nettement."
  },
  {
    titre: "17. Gastrite et Reflux Gastro-Œsophagien (RGO)",
    definition: "La gastrite est une irritation de la paroi de l'estomac et le RGO est la remontée de liquide acide dans l'œsophage, causant brûlures d'estomac, douleurs épigastriques ou remontées acides.",
    origine: "Ils viennent d'un déséquilibre entre l'acidité gastrique et les défenses de la muqueuse, favorisé par certains médicaments (comme les anti-inflammatoires), l'alimentation, l'alcool, le tabac ou le stress.",
    guerison: "Une gastrite ponctuelle ou un reflux léger peuvent s'apaiser durablement avec des mesures adaptées, mais lorsqu'ils deviennent chroniques, c'est souvent une affection incurable mais gérable avec le temps."
  },
  {
    titre: "18. Anémie (Carence en fer ou post-paludisme)",
    definition: "C'est une baisse du taux d'hémoglobine ou de globules rouges dans le sang, qui réduit l'oxygène transporté aux tissus et provoque fatigue, pâleur, essoufflement ou vertiges.",
    origine: "Elle vient d'un manque de fer, de vitamines (comme la B12 ou la B9), de pertes de sang, d'infections répétées (comme le paludisme) ou de maladies chroniques.",
    guerison: "Lorsqu'elle vient d'une carence ou d'une cause traitable, on peut en guérir en corrigeant la cause et en suivant une supplémentation adaptée ; si elle est liée à une maladie chronique, elle reste gérable avec le temps."
  },
  {
    titre: "19. Migraine",
    definition: "C'est un trouble neurologique qui provoque des crises répétitives de maux de tête souvent pulsatiles (souvent d'un côté), parfois avec nausées et gêne à la lumière ou au bruit.",
    origine: "Elle vient d'une hyperexcitabilité temporaire de certains circuits nerveux et vasculaires du cerveau, avec un terrain familial et des déclencheurs comme le manque de sommeil, le stress ou certains aliments.",
    guerison: "C'est une maladie incurable mais gérable avec le temps : on réduit la fréquence et l'intensité des crises grâce à des traitements adaptés et à l'identification des facteurs déclencheurs."
  },
  {
    titre: "20. Arthrose / Rhumatismes Chroniques",
    definition: "Ce sont des atteintes durables des articulations (usure du cartilage dans l'arthrose ou inflammation chronique dans certains rhumatismes) entraînant douleurs, raideurs et gêne à bouger.",
    origine: "Ils viennent du vieillissement articulaire, d'anciennes blessures ou surcharges mécaniques pour l'arthrose, et de dérèglements immunitaires ou inflammatoires pour les rhumatismes chroniques.",
    guerison: "Ce sont des maladies incurables mais gérables avec le temps : la kinésithérapie, une activité physique douce adaptée et un suivi médical aident à soulager la douleur et préserver la mobilité."
  }
];

// ============================================================
// 2. LES 20 MÉDICAMENTS
// ============================================================
const MEDICAMENTS = [
  { titre: "1. Ubicap Forte", description: "Ubicap forte est utilisé pour soulager les douleurs légères à modérées comme les maux de tête. Il aide également à faire baisser la fièvre et certaines douleurs courantes du quotidien. Son action repose principalement sur le paracétamol. Il est important de respecter la posologie et de demander conseil à un médecin ou pharmacien." },
  { titre: "2. Doliprane", description: "Doliprane est un médicament à base de paracétamol utilisé contre la douleur et la fièvre. Il est fréquemment employé pour calmer les maux de tête, les courbatures ou les douleurs dentaires. Respecte bien les doses recommandées afin d'éviter toute toxicité pour le foie." },
  { titre: "3. Efferalgan", description: "Efferalgan contient également du paracétamol pour traiter la fièvre et les douleurs légères à modérées. Il soulage notamment les céphalées, les états grippaux et les petites douleurs articulaires ou musculaires." },
  { titre: "4. Panadol", description: "Panadol est une marque courante de paracétamol destinée à calmer la douleur et réduire la fièvre. Il aide à soulager les maux de tête, les maux de gorge ou les douleurs liées au rhume." },
  { titre: "5. Dafalgan", description: "Dafalgan est un antalgique et antipyrétique à base de paracétamol. Il sert à apaiser les douleurs du quotidien comme les maux de tête ou les douleurs dentaires et à faire tomber la fièvre." },
  { titre: "6. Advil", description: "Advil est un anti-inflammatoire non stéroïdien (AINS) à base d'ibuprofène. Il agit contre la douleur, l'inflammation et la fièvre. Il doit être pris avec prudence en cas de problèmes gastriques, rénaux ou de grossesse." },
  { titre: "7. Nurofen", description: "Nurofen est un médicament à base d'ibuprofène aux propriétés antalgiques et anti-inflammatoires. Il aide à réduire la fièvre ainsi que certaines douleurs comme les maux de tête ou règles douloureuses." },
  { titre: "8. Spasfon", description: "Spasfon est un antispasmodique utilisé pour calmer les douleurs liées aux spasmes digestifs ou gynécologiques (maux de ventre ou crampes spasmodiques)." },
  { titre: "9. Smecta", description: "Smecta est un pansement digestif utilisé principalement dans le traitement symptomatique de la diarrhée aiguë. Il doit toujours s'accompagner d'une bonne hydratation." },
  { titre: "10. Imodium", description: "Imodium est un médicament antidiarrhéique qui ralentit le transit intestinal. Il ne remplace pas la réhydratation et doit être évité sans avis médical en cas de fièvre ou de selles sanglantes." },
  { titre: "11. Primpéran", description: "Primpéran agit contre les nausées et les vomissements en influençant la motricité digestive. Sa prise doit être encadrée par un médecin." },
  { titre: "12. Vogalène", description: "Vogalène est un antiémétique destiné à soulager les nausées et les vomissements. Il ne dispense pas de chercher la cause des vomissements ni de bien s'hydrater." },
  { titre: "13. Gaviscon", description: "Gaviscon est utilisé pour soulager les brûlures d'estomac et les reflux gastro-œsophagiens en formant une barrière protectrice contre les remontées acides." },
  { titre: "14. Mopral", description: "Mopral diminue la production d'acide par l'estomac (inhibiteur de la pompe à protons) pour traiter certains reflux acides ou irritations gastriques." },
  { titre: "15. Augmentin", description: "Augmentin est un antibiotique associant l'amoxicilline et l'acide clavulanique. Il sert uniquement à traiter certaines infections bactériennes précises sur ordonnance médicale." },
  { titre: "16. Clamoxyl", description: "Clamoxyl est un antibiotique de la famille des pénicillines à base d'amoxicilline, indiqué pour certaines infections bactériennes diagnostiquées." },
  { titre: "17. Flagyl", description: "Flagyl est un médicament antibactérien et antiparasitaire (métronidazole) utilisé pour traiter certaines infections digestives, buccales ou génitales précises." },
  { titre: "18. Coartem", description: "Coartem est une association médicamenteuse antipaludique utilisée dans le traitement du paludisme simple après test et avis médical." },
  { titre: "19. Ventoline", description: "Ventoline est un bronchodilatateur utilisé pour soulager ou prévenir les gênes respiratoires, notamment lors de crises d'asthme." },
  { titre: "20. Zyrtec", description: "Zyrtec est un antihistaminique utilisé pour soulager les symptômes d'allergie (démangeaisons, éternuements, nez qui coule ou urticaire)." }
];

// ============================================================
// 3. LES 25 CONSEILS DE BONNE VIE
// ============================================================
const CONSEILS = [
  { titre: "1. Comment lutter contre le SIDA (VIH)", description: "Protège-toi systématiquement lors des rapports sexuels en utilisant un préservatif. Évite tout partage d'objets tranchants ou d'aiguilles non stérilisées. Fais régulièrement un test de dépistage volontaire et confidentiel." },
  { titre: "2. Comment maintenir une bonne hygiène du corps", description: "Prends une douche ou lave-toi le corps chaque jour avec de l'eau propre et du savon. Porte des vêtements propres et coupe régulièrement tes ongles." },
  { titre: "3. Comment prendre soin de son hygiène bucco-dentaire", description: "Brosse-toi les dents au moins deux fois par jour avec un dentifrice fluoré et change de brosse tous les trois mois." },
  { titre: "4. Comment bien se laver les mains", description: "Lave-toi les mains avec de l'eau propre et du savon pendant au moins 20 secondes avant de manger et après être allé aux toilettes." },
  { titre: "5. Comment adopter une alimentation saine", description: "Varie ton alimentation avec des fruits, des légumes, des céréales et des protéines tout en réduisant l'excès de sel et de sucre." },
  { titre: "6. Comment bien s'hydrater au quotidien", description: "Bois 1,5 à 2 litres d'eau potable (bouillie, filtrée ou traitée) chaque jour." },
  { titre: "7. Comment lutter contre le paludisme", description: "Dors chaque nuit sous une moustiquaire imprégnée d'insecticide, élimine les eaux stagnantes autour de la maison et fais un test rapide en cas de fièvre." },
  { titre: "8. Comment lutter contre le choléra", description: "Consomme uniquement de l'eau potable, lave les fruits et légumes, mange chaud et utilise immédiatement les SRO en cas de diarrhée liquide." },
  { titre: "9. Comment pratiquer une activité physique régulière", description: "Pratique au moins 30 minutes de marche rapide ou de sport modéré chaque jour." },
  { titre: "10. Comment avoir un bon sommeil réparateur", description: "Dors entre 7 et 9 heures par nuit à heures
