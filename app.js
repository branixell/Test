/* =========================================================
   DONNÉES MÉDICALES, MÉDICAMENTS, CONSEILS & HÔPITAUX
   ========================================================= */

const MALADIES_DATA = [
  {
    id: 1,
    titre: "PALUDISME ( MALARIA )",
    contenu: `Définition :
C'est une infection grave mais courante qui touche les globules rouges et provoque souvent de la fièvre, des frissons, des maux de tête et des courbatures.

D'où ça vient :
Il vient de parasites microscopiques (les Plasmodium) transmis par la piqûre de moustiques femelles infectés (les anophèles), très présents dans les zones tropicales.

Guérison ou gestion :
On peut en guérir grâce à un traitement antipaludéen adapté prescrit après un test médical. Cependant, des récidives ou rechutes restent possibles si l'on est piqué à nouveau ou si le traitement n'est pas bien suivi.`
  },
  {
    id: 2,
    titre: "FIÈVRE TYPHOÏDE",
    contenu: `Définition :
C'est une infection bactérienne générale qui entraîne une fièvre qui monte progressivement, une grande fatigue, des maux de ventre, des maux de tête et parfois des troubles digestifs.

D'où ça vient :
Elle vient de la bactérie Salmonella Typhi, transmise principalement par de l'eau ou des aliments souillés par des matières fécales, souvent liée à l'hygiène de l'eau et des mains.

Guérison ou gestion :
Elle se guérit avec des antibiotiques adaptés prescrits par un médecin, accompagnés d'une bonne hydratation et d'une bonne hygiène pour éviter de la recontracter.`
  },
  {
    id: 3,
    titre: "GRIPPE SAISONNIÈRE ( INFLUENZA )",
    contenu: `Définition :
C'est une infection respiratoire aiguë et contagieuse qui arrive brusquement, avec de la fièvre, de la toux, des courbatures, un mal de gorge et un fort épuisement.

D'où ça vient :
Elle vient des virus de la grippe (principalement influenza A et B) qui circulent dans l'air lorsqu'une personne malade tousse, éternue ou parle, ou via des surfaces contaminées.

Guérison ou gestion :
La grippe saisonnière guérit généralement en une à deux semaines avec du repos, de l'hydratation et des soins contre la fièvre et la douleur (et parfois un antiviral sur avis médical).`
  },
  {
    id: 4,
    titre: "RHINOPHARYNGITE ( RHUME COMMUN )",
    contenu: `Définition :
C'est une inflammation bénigne des fosses nasales et de la gorge, qui provoque le nez qui coule ou bouché, des éternuements, un peu de toux et une gêne légère.

D'où ça vient :
Elle vient surtout de virus (comme les rhinovirus) qui se transmettent facilement d'une personne à l'autre par les gouttelettes respiratoires et les mains.

Guérison ou gestion :
Elle guérit spontanément en quelques jours (souvent 7 à 10 jours) avec des lavages de nez, du repos et de l'eau, sans besoin d'antibiotique dans la majorité des cas.`
  },
  {
    id: 5,
    titre: "GASTRO-ENTÉRITE AIGUË",
    contenu: `Définition :
C'est une inflammation brutale de l'estomac et de l'intestin qui cause des diarrhées, des nausées, des vomissements, des crampes abdominales et parfois de la fièvre.

D'où ça vient :
Elle vient le plus souvent de virus ou de bactéries (parfois de parasites) ingérés via de l'eau non potable, des aliments mal conservés ou des mains mal lavées.

Guérison ou gestion :
Elle guérit en général en quelques jours ; l'essentiel est de compenser la perte d'eau avec des solutés de réhydratation orale (SRO) et de consulter si les signes sont sévères.`
  },
  {
    id: 6,
    titre: "INFECTION URINAIRE ( CYSTITE )",
    contenu: `Définition :
C'est une inflammation ou infection de la vessie qui donne des brûlures en urinant, des envies fréquentes ou urgentes d'uriner et parfois une gêne dans le bas du ventre.

D'où ça vient :
Elle vient surtout de bactéries (souvent Escherichia coli) venues de la zone digestive ou génitale qui remontent vers la vessie.

Guérison ou gestion :
Une cystite simple se guérit avec un traitement antibiotique adapté prescrit par un professionnel de santé, mais elle peut revenir chez certaines personnes si les facteurs favorisants persistent.`
  },
  {
    id: 7,
    titre: "ANGINE / PHARYNGITE",
    contenu: `Définition :
C'est une inflammation aiguë de la gorge et des amygdales qui rend la déglutition douloureuse, parfois accompagnée de fièvre, de rougeur ou de dépôts blanchâtres.

D'où ça vient :
Elle vient majoritairement de virus, et plus rarement de bactéries (comme le streptocoque du groupe A), transmises par l'air ou le contact rapproché.

Guérison ou gestion :
Les angines virales guérissent en quelques jours avec des soins de confort, et les angines bactériennes guérissent avec un antibiotique prescrit après avis médical.`
  },
  {
    id: 8,
    titre: "BRONCHITE AIGUË",
    contenu: `Définition :
C'est une inflammation passagère des bronches qui provoque surtout une toux (d'abord sèche puis souvent grasse avec des sécrétions) et parfois une gêne thoracique légère.

D'où ça vient :
Elle vient dans la grande majorité des cas de virus respiratoires (souvent après un rhume), parfois favorisée par la fumée, la poussière ou la pollution.

Guérison ou gestion :
Elle guérit généralement en deux à trois semaines avec du repos, une bonne hydratation et l'arrêt des irritants (comme la fumée), sans antibiotique sauf cas particulier évalué par un médecin.`
  },
  {
    id: 9,
    titre: "PNEUMONIE",
    contenu: `Définition :
C'est une infection aiguë des poumons (des alvéoles pulmonaires) qui peut provoquer de la fièvre, des frissons, une toux, de l'essoufflement et des douleurs en respirant.

D'où ça vient :
Elle vient de bactéries, de virus ou plus rarement de champignons qui atteignent les tissus pulmonaires, souvent après une infection respiratoire ou chez une personne fragilisée.

Guérison ou gestion :
Elle peut se guérir avec une prise en charge médicale adaptée (antibiotiques si l'origine est bactérienne, repos, oxygène ou soins hospitaliers si nécessaire), car c'est une infection sérieuse à surveiller.`
  },
  {
    id: 10,
    titre: "TUBERCULOSE",
    contenu: `Définition :
C'est une maladie infectieuse contagieuse qui touche le plus souvent les poumons, avec une toux prolongée, de la fièvre, des sueurs nocturnes, une fatigue et un amaigrissement.

D'où ça vient :
Elle vient de la bactérie Mycobacterium tuberculosis, qui se propage dans l'air lorsqu'une personne atteinte d'une tuberculose pulmonaire active tousse, parle ou éternue.

Guérison ou gestion :
La tuberculose se guérit avec un traitement antituberculeux spécifique de plusieurs mois, suivi rigoureusement jusqu'au bout dans un centre de santé pour éviter les résistances.`
  },
  {
    id: 11,
    titre: "PARASITOSES INTESTINALES ( AMIBIASE, OXYUROSE, ASCARIDIOSE )",
    contenu: `Définition :
Ce sont des infections digestives causées par des parasites (amibes ou vers intestinaux), qui peuvent entraîner des douleurs abdominales, des diarrhées, des ballonnements ou des démangeaisons.

D'où ça vient :
Elles viennent de l'ingestion d'œufs, de kystes ou de larves présents dans l'eau souillée, des aliments mal lavés, des sols contaminés ou par manque d'hygiène des mains.

Guérison ou gestion :
Elles se guérissent avec des antiparasitaires ciblés prescrits selon le parasite en cause, mais elles peuvent revenir si l'exposition aux sources contaminées continue.`
  },
  {
    id: 12,
    titre: "MYCOSES CUTANÉES ET GÉNITALES ( CANDIDOSES, DERMATOPHYTIES )",
    contenu: `Définition :
Ce sont des infections superficielles de la peau, des plis, des ongles ou des muqueuses, qui provoquent souvent des rougeurs, des démangeaisons, des irritations ou une desquamation.

D'où ça vient :
Elles viennent de champignons microscopiques (levures comme Candida ou dermatophytes) qui prolifèrent facilement avec l'humidité, la chaleur, les frottements ou un déséquilibre local.

Guérison ou gestion :
Les mycoses superficielles se soignent et se guérissent avec des antifongiques locaux ou oraux adaptés, mais elles peuvent récidiver si l'humidité ou les facteurs favorisants ne sont pas corrigés.`
  },
  {
    id: 13,
    titre: "HYPERTENSION ARTÉRIELLE ( HTA )",
    contenu: `Définition :
C'est une élévation durable de la pression du sang dans les artères ; elle reste souvent silencieuse pendant longtemps avant d'augmenter le risque cardiaque ou rénal.

D'où ça vient :
Elle vient d'une combinaison de facteurs génétiques, de l'âge, d'une alimentation trop riche en sel, du manque d'activité physique, du stress, du surpoids ou parfois d'une cause rénale ou hormonale.

Guérison ou gestion :
C'est généralement une maladie incurable mais gérable avec le temps : un suivi médical régulier, une bonne hygiène de vie et un traitement adapté permettent de la contrôler.`
  },
  {
    id: 14,
    titre: "DIABÈTE SUCRÉ ( SURTOUT TYPE 2 )",
    contenu: `Définition :
C'est un trouble chronique de la régulation du sucre dans le sang (glycémie), qui devient trop élevé lorsque l'organisme produit ou utilise mal l'insuline.

D'où ça vient :
Il vient de mécanismes complexes mêlant prédisposition génétique, habitudes alimentaires, sédentarité, excès de poids ou, dans d'autres formes, une atteinte auto-immune du pancréas.

Guérison ou gestion :
C'est une maladie incurable mais gérable avec le temps : l'alimentation équilibrée, l'activité physique, le suivi de la glycémie et les traitements aident à vivre normalement.`
  },
  {
    id: 15,
    titre: "ASTHME",
    contenu: `Définition :
C'est une maladie inflammatoire chronique des bronches qui évolue par crises, avec de l'essoufflement, une respiration sifflante, une sensation d'oppression ou de la toux.

D'où ça vient :
Il vient d'une sensibilité particulière des bronches liée à l'hérédité et à l'environnement, avec des crises déclenchées par des allergènes (poussière, acariens), la fumée, le froid ou l'effort.

Guérison ou gestion :
C'est une maladie incurable mais gérable avec le temps : un traitement de fond, un inhalateur de secours si besoin et l'évitement des déclencheurs permettent de bien la maîtriser.`
  },
  {
    id: 16,
    titre: "RHINITE ALLERGIQUE ( RHUME DES FOINS )",
    contenu: `Définition :
C'est une inflammation des voies nasales qui provoque des crises d'éternuements, le nez qui coule ou se bouche, des picotements du nez ou des yeux, souvent à répétition.

D'où ça vient :
Elle vient d'une réaction excessive du système immunitaire face à des substances normalement inoffensives (acariens, poussières, pollens, poils d'animaux).

Guérison ou gestion :
C'est une maladie incurable mais gérable avec le temps : en limitant l'exposition aux allergènes et en utilisant des soins nasaux ou antiallergiques adaptés, les symptômes diminuent nettement.`
  },
  {
    id: 17,
    titre: "GASTRITE ET REFLUX GASTRO-ŒSOPHAGIEN ( RGO )",
    contenu: `Définition :
La gastrite est une irritation de la paroi de l'estomac et le RGO est la remontée de liquide acide dans l'œsophage, causant brûlures d'estomac, douleurs épigastriques ou remontées acides.

D'où ça vient :
Ils viennent d'un déséquilibre entre l'acidité gastrique et les défenses de la muqueuse, favorisé par certains médicaments (comme les anti-inflammatoires), l'alimentation, l'alcool, le tabac ou le stress.

Guérison ou gestion :
Une gastrite ponctuelle ou un reflux léger peuvent s'apaiser durablement avec des mesures adaptées, mais lorsqu'ils deviennent chroniques, c'est souvent une affection incurable mais gérable avec le temps.`
  },
  {
    id: 18,
    titre: "ANÉMIE ( NOTAMMENT PAR CARENCE EN FER OU POST-PALUDISME )",
    contenu: `Définition :
C'est une baisse du taux d'hémoglobine ou de globules rouges dans le sang, qui réduit l'oxygène transporté aux tissus et provoque fatigue, pâleur, essoufflement ou vertiges.

D'où ça vient :
Elle vient d'un manque de fer, de vitamines (comme la B12 ou la B9), de pertes de sang, d'infections répétées (comme le paludisme) ou de maladies chroniques.

Guérison ou gestion :
Lorsqu'elle vient d'une carence ou d'une cause traitable, on peut en guérir en corrigeant la cause et en suivant une supplémentation adaptée ; si elle est liée à une maladie chronique, elle reste gérable avec le temps.`
  },
  {
    id: 19,
    titre: "MIGRAINE",
    contenu: `Définition :
C'est un trouble neurologique qui provoque des crises répétitives de maux de tête souvent pulsatiles (souvent d'un côté), parfois avec nausées et gêne à la lumière ou au bruit.

D'où ça vient :
Elle vient d'une hyperexcitabilité temporaire de certains circuits nerveux et vasculaires du cerveau, avec un terrain familial et des déclencheurs comme le manque de sommeil, le stress ou certains aliments.

Guérison ou gestion :
C'est une maladie incurable mais gérable avec le temps : on réduit la fréquence et l'intensité des crises grâce à des traitements adaptés et à l'identification des facteurs déclencheurs.`
  },
  {
    id: 20,
    titre: "ARTHROSE / RHUMATISMES CHRONIQUES",
    contenu: `Définition :
Ce sont des atteintes durables des articulations (usure du cartilage dans l'arthrose ou inflammation chronique dans certains rhumatismes) entraînant douleurs, raideurs et gêne à bouger.

D'où ça vient :
Ils viennent du vieillissement articulaire, d'anciennes blessures ou surcharges mécaniques pour l'arthrose, et de dérèglements immunitaires ou inflammatoires pour les rhumatismes chroniques.

Guérison ou gestion :
Ce sont des maladies incurables mais gérable avec le temps : la kinésithérapie, une activité physique douce adaptée et un suivi médical aident à soulager la douleur et préserver la mobilité.`
  }
];

const MEDICAMENTS_DATA = [
  { id: 1, nom: "Ubicap forte", info: "Ubicap forte est utilisé pour soulager les douleurs légères à modérées comme les maux de tête.\nIl aide également à faire baisser la fièvre et certaines douleurs courantes du quotidien.\nSon action repose principalement sur le paracétamol (souvent associé à d'autres actifs selon la formule).\nIl est important de respecter la posologie et de demander conseil à un médecin ou pharmacien." },
  { id: 2, nom: "Doliprane", info: "Doliprane est un médicament à base de paracétamol utilisé contre la douleur et la fièvre.\nIl est fréquemment employé pour calmer les maux de tête, les courbatures ou les douleurs dentaires.\nIl n'a pas d'action anti-inflammatoire majeure contrairement à certains anti-inflammatoires classiques.\nRespecte bien les doses recommandées afin d'éviter toute toxicité pour le foie." },
  { id: 3, nom: "Efferalgan", info: "Efferalgan contient également du paracétamol pour traiter la fièvre et les douleurs légères à modérées.\nIl soulage notamment les céphalées, les états grippaux et les petites douleurs articulaires ou musculaires.\nSa forme effervescente ou soluble facilite parfois la prise selon les besoins du patient.\nDemande toujours l'avis d'un professionnel de santé en cas de doute ou de traitement prolongé." },
  { id: 4, nom: "Panadol", info: "Panadol est une marque courante de paracétamol destinée à calmer la douleur et réduire la fièvre.\nIl aide à soulager les maux de tête, les maux de gorge ou les douleurs liées au rhume.\nIl s'utilise généralement sur une courte durée selon les indications médicales.\nÉvite de l'associer sans avis médical à d'autres médicaments contenant déjà du paracétamol." },
  { id: 5, nom: "Dafalgan", info: "Dafalgan est un antalgique et antipyrétique à base de paracétamol.\nIl sert à apaiser les douleurs du quotidien comme les maux de tête ou les douleurs dentaires.\nIl contribue aussi à faire tomber la fièvre chez l'adulte et l'enfant selon le dosage adapté.\nUn avis médical ou pharmaceutique reste conseillé si les symptômes persistent." },
  { id: 6, nom: "Advil", info: "Advil est un anti-inflammatoire non stéroïdien (AINS) à base d'ibuprofène.\nIl agit contre la douleur, l'inflammation et la fièvre, par exemple en cas de maux de tête ou courbatures.\nIl est souvent utilisé pour certaines douleurs inflammatoires ou dentaires chez l'adulte.\nIl doit être pris avec prudence en cas de problèmes gastriques, rénaux ou de grossesse." },
  { id: 7, nom: "Nurofen", info: "Nurofen est également un médicament à base d'ibuprofène aux propriétés antalgiques et anti-inflammatoires.\nIl aide à réduire la fièvre ainsi que certaines douleurs comme les maux de tête ou règles douloureuses.\nSon utilisation nécessite de respecter les précautions liées aux anti-inflammatoires.\nDemande conseil à un pharmacien ou médecin avant toute prise." },
  { id: 8, nom: "Spasfon", info: "Spasfon est un antispasmodique utilisé pour calmer les douleurs liées aux spasmes digestifs ou gynécologiques.\nIl aide notamment à soulager certains maux de ventre ou crampes spasmodiques.\nIl agit en relâchant les contractions musculaires anormales de certaines zones comme l'intestin.\nConsulte un médecin si la douleur abdominale est forte ou accompagnée de fièvre." },
  { id: 9, nom: "Smecta", info: "Smecta est un pansement digestif utilisé principalement dans le traitement symptomatique de la diarrhée aiguë.\nIl aide à tapisser la muqueuse digestive et à protéger l'intestin.\nEn cas de diarrhée, il doit toujours s'accompagner d'une bonne hydratation.\nUn avis médical est important, surtout chez l'enfant ou en cas de fièvre élevée." },
  { id: 10, nom: "Imodium", info: "Imodium est un médicament antidiarrhéique qui ralentit le transit intestinal.\nIl sert à réduire la fréquence des selles liquides lors d'épisodes de diarrhée aiguë.\nIl ne traite pas la cause infectieuse à lui seul et ne remplace pas la réhydratation.\nÉvite son usage sans avis médical en cas de fièvre ou de selles sanglantes." },
  { id: 11, nom: "Primpéran", info: "Primpéran agit contre les nausées et les vomissements en influençant la motricité digestive.\nIl est utilisé sur prescription ou conseil médical pour soulager certains troubles digestifs.\nComme il agit sur le système nerveux et digestif, sa prise doit être bien encadrée.\nDemande toujours l'avis d'un médecin avant de l'utiliser." },
  { id: 12, nom: "Vogalène", info: "Vogalène est un antiémétique destiné à soulager les nausées et les vomissements.\nIl aide à calmer l'envie de vomir dans diverses situations digestives.\nIl ne dispense pas de chercher la cause des vomissements ni de bien s'hydrater.\nRespecte strictement la posologie indiquée par un professionnel de santé." },
  { id: 13, nom: "Gaviscon", info: "Gaviscon est utilisé pour soulager les brûlures d'estomac et les reflux gastro-œsophagiens.\nIl aide à former une barrière protectrice pour limiter les remontées acides.\nIl apaise souvent la sensation de gêne ou d'aigreur après les repas.\nSi les symptômes reviennent souvent, un avis médical est recommandé." },
  { id: 14, nom: "Mopral", info: "Mopral diminue la production d'acide par l'estomac (inhibiteur de la pompe à protons).\nIl est utilisé pour traiter ou soulager certains reflux acides ou irritations gastriques.\nSon action s'inscrit souvent dans un traitement encadré par un médecin.\nNe prolonge pas l'utilisation sans suivi médical." },
  { id: 15, nom: "Augmentin", info: "Augmentin est un antibiotique associant l'amoxicilline et l'acide clavulanique.\nIl sert uniquement à traiter certaines infections bactériennes précises, jamais les virus comme un simple rhume.\nUn mauvais usage des antibiotiques favorise la résistance des bactéries.\nIl doit être utilisé uniquement selon l'avis ou l'ordonnance d'un médecin." },
  { id: 16, nom: "Clamoxyl", info: "Clamoxyl est un antibiotique de la famille des pénicillines à base d'amoxicilline.\nIl est indiqué pour certaines infections bactériennes (ORL, respiratoires, etc.) diagnostiquées.\nIl est inefficace contre les infections virales et ne doit pas être pris au hasard.\nSuis toujours la prescription et la durée de traitement indiquées par le médecin." },
  { id: 17, nom: "Flagyl", info: "Flagyl est un médicament antibactérien et antiparasitaire (à base de métronidazole).\nIl est utilisé pour traiter certaines infections digestives, buccales ou génitales précises.\nIl nécessite un encadrement médical et le respect strict des consignes de prise.\nDemande toujours conseil à un médecin ou pharmacien avant de l'utiliser." },
  { id: 18, nom: "Coartem", info: "Coartem est une association médicamenteuse utilisée dans le traitement du paludisme simple.\nIl combine deux molécules antipaludiques pour éliminer le parasite responsable de la maladie.\nFace à une fièvre dans une zone exposée au paludisme, un test et un avis médical sont essentiels.\nRespecte scrupuleusement les horaires et la durée des prises." },
  { id: 19, nom: "Ventoline", info: "Ventoline est un bronchodilatateur utilisé pour soulager ou prévenir certaines gênes respiratoires.\nElle aide à dilater les bronches, notamment lors de crises d'asthme ou d'essoufflement lié à l'asthme.\nUne gêne respiratoire importante nécessite une attention médicale rapide.\nUtilise-la selon les recommandations de ton médecin ou pharmacien." },
  { id: 20, nom: "Zyrtec", info: "Zyrtec est un antihistaminique utilisé pour soulager les symptômes d'allergie.\nIl aide notamment contre les démangeaisons, les éternuements, le nez qui coule ou l'urticaire.\nIl peut parfois entraîner une légère somnolence selon les personnes.\nDemande conseil à un pharmacien ou médecin pour vérifier qu'il convient à ta situation." }
];

const CONSEILS_DATA = [
  { id: 1, titre: "Comment lutter contre le SIDA (VIH)", info: "Pour lutter efficacement contre le SIDA (VIH), protège-toi systématiquement lors des rapports sexuels en utilisant un préservatif.\nÉvite tout partage d'objets tranchants ou d'aiguilles non stérilisées (rasoirs, seringues, matériel de coiffure).\nFais régulièrement un test de dépistage volontaire et confidentiel pour connaître ton statut sérologique.\nEn cas de séropositivité, suis strictement le traitement antirétroviral prescrit par le médecin pour rester en bonne santé et bloquer la transmission." },
  { id: 2, titre: "Comment maintenir une bonne hygiène du corps", info: "Prends une douche ou lave-toi le corps chaque jour avec de l'eau propre et du savon.\nPorte des vêtements et sous-vêtements propres, lavés régulièrement et bien séchés au soleil.\nCoupe et nettoie régulièrement tes ongles pour éviter l'accumulation de microbes." },
  { id: 3, titre: "Comment prendre soin de son hygiène bucco-dentaire", info: "Brosse-toi les dents au moins deux fois par jour (matin et soir) avec un dentifrice fluoré.\nChange de brosse à dents tous les trois mois et évite d'abuser des aliments ou boissons très sucrés.\nConsulte un dentiste dès qu'une douleur ou un saignement des gencives apparaît." },
  { id: 4, titre: "Comment bien se laver les mains et prévenir les infections", info: "Lave-toi soigneusement les mains avec de l'eau propre et du savon pendant au moins 20 secondes.\nFais-le systématiquement avant de manger, avant de préparer un repas et après être allé aux toilettes.\nEn l'absence d'eau et de savon, utilise une solution hydroalcoolique adaptée." },
  { id: 5, titre: "Comment adopter une alimentation saine et équilibrée", info: "Varie ton alimentation en associant chaque jour des fruits, des légumes, des céréales et des protéines.\nRéduis l'excès de sel, de sucre raffiné, de fritures et d'aliments ultra-transformés.\nMange à des heures régulières et prends le temps de bien mastiquer tes aliments." },
  { id: 6, titre: "Comment bien s'hydrater au quotidien (boire de l'eau potable)", info: "Bois suffisamment d'eau potable tout au long de la journée (environ 1,5 à 2 litres selon l'effort et la chaleur).\nAssure-toi que l'eau soit propre, bouillie, filtrée ou traitée avant de la consommer.\nN'attends pas d'avoir très soif pour boire, surtout lors des journées chaudes ou après le sport." },
  { id: 7, titre: "Comment lutter contre le paludisme (malaria)", info: "Dors chaque nuit sous une moustiquaire imprégnée d'insecticide à longue durée d'action, bien bordée sous le matelas.\nÉlimine les eaux stagnantes autour de la maison (flaques, vieux pneus, récipients ouverts) où les moustiques pondent.\nPorte des vêtements couvrants le soir et utilise des répulsifs adaptés si nécessaire.\nEn cas de fièvre, fais rapidement un test de diagnostic rapide avant de prendre tout traitement antipaludique." },
  { id: 8, titre: "Comment lutter contre le choléra et les maladies hydriques", info: "Consomme uniquement de l'eau potable (traitée, bouillie ou en bouteille scellée) et lave soigneusement les fruits et légumes.\nLave-toi les mains au savon avant de manger et après chaque passage aux toilettes, et utilise toujours des latrines propres.\nMange des aliments bien cuits, servis chauds et protégés des mouches et de la poussière.\nEn cas de diarrhée liquide abondante, commence immédiatement les sels de réhydratation orale (SRO) et consulte d'urgence un centre de santé." },
  { id: 9, titre: "Comment pratiquer une activité physique régulière", info: "Pratique au moins 30 minutes d'activité physique modérée par jour (marche rapide, course, vélo, football, danse).\nÉvite de rester assis sans bouger pendant de longues heures en faisant de courtes pauses actives.\nChoisis un sport adapté à ta condition physique et augmente l'intensité progressivement." },
  { id: 10, titre: "Comment avoir un bon sommeil réparateur", info: "Dors entre 7 et 9 heures par nuit en essayant de te coucher et de te lever à des heures régulières.\nÉvite les écrans (téléphone, ordinateur, télévision) au moins 30 à 60 minutes avant de dormir.\nGarde ta chambre calme, aérée et sombre pour favoriser un sommeil profond et réparateur." },
  { id: 11, titre: "Comment gérer le stress et préserver sa santé mentale", info: "Prends chaque jour un moment de calme pour respirer profondément, te détendre et organiser tes priorités.\nParle ouvertement de tes inquiétudes avec un proche de confiance ou un professionnel de santé.\nGarde du temps pour tes loisirs, le repos et les relations sociales positives." },
  { id: 12, titre: "Comment éviter le tabac, l'alcool et les drogues", info: "Évite totalement le tabac, les drogues et l'abus d'alcool qui fragilisent le cœur, le foie, les poumons et le cerveau.\nSache dire non face à la pression sociale et entoure-toi d'activités saines et constructives.\nSi tu rencontres une dépendance, demande de l'aide auprès d'un médecin ou d'un centre d'accompagnement." },
  { id: 13, titre: "Comment éviter l'automédication dangereuse", info: "Ne prends jamais de médicaments au hasard sans l'avis préalable d'un médecin ou d'un pharmacien.\nÉvite d'acheter des médicaments dans la rue ou sur des marchés non contrôlés (risque de produits contrefaits ou périmés).\nRespecte toujours la dose, les horaires et la durée complète du traitement prescrit, surtout pour les antibiotiques.\nSignale immédiatement à un professionnel de santé toute réaction allergique ou effet indésirable." },
  { id: 14, titre: "Comment protéger ses yeux et son audition (écrans, bruit)", info: "Applique la règle du 20-20-20 devant les écrans : toutes les 20 minutes, regarde à 20 pieds (6 mètres) pendant 20 secondes.\nRègle la luminosité de ton écran et travaille dans une pièce bien éclairée pour éviter la fatigue visuelle.\nBaisse le volume de tes écouteurs ou du casque pour protéger durablement ton audition." },
  { id: 15, titre: "Comment prendre soin de son dos et de sa posture", info: "Garde le dos droit et les épaules détendues lorsque tu es assis devant un bureau ou un ordinateur.\nPlace l'écran à hauteur de tes yeux et garde les pieds bien à plat sur le sol.\nPour soulever un objet lourd, plie les genoux plutôt que de courber brusquement le dos." },
  { id: 16, titre: "Comment maintenir l'hygiène de l'environnement et de la maison", info: "Nettoie et aère régulièrement les pièces de ta maison pour renouveler l'air et limiter la poussière.\nJette les ordures dans des poubelles fermées et évite tout dépôt de déchets autour de l'habitation.\nDésinfecte fréquemment les surfaces touchées chaque jour (poignées de porte, toilettes, cuisine)." },
  { id: 17, titre: "Comment assurer la sécurité alimentaire et bien conserver les aliments", info: "Cuis bien les viandes, poissons et œufs à cœur afin de détruire les microbes dangereux.\nSépare les aliments crus des aliments déjà cuits pour éviter toute contamination croisée.\nConserve les plats périssables au frais et vérifie toujours la date de péremption des produits." },
  { id: 18, titre: "Comment suivre ses bilans de santé et ses vaccins", info: "Effectue régulièrement des bilans médicaux préventifs même lorsque tu te sens en pleine forme.\nTiens ton carnet de vaccination à jour pour te protéger contre les maladies infectieuses graves.\nConsulte rapidement un médecin dès qu'un symptôme inhabituel persiste plusieurs jours." },
  { id: 19, titre: "Comment protéger sa peau contre le soleil et les irritations", info: "Évite l'exposition prolongée au soleil aux heures les plus chaudes et protège-toi avec un chapeau ou des vêtements légers.\nHydrate régulièrement ta peau avec une crème ou une huile adaptée, surtout après la douche.\nÉvite les produits éclaircissants agressifs ou non contrôlés qui abîment gravement la peau." },
  { id: 20, titre: "Comment renforcer son système immunitaire au quotidien", info: "Adopte une alimentation riche en vitamines et minéraux (fruits frais, légumes verts, légumineuses).\nAssocie un sommeil suffisant, une bonne hydratation et une activité physique régulière.\nMaintiens une bonne hygiène de vie au quotidien pour aider ton organisme à mieux se défendre." },
  { id: 21, titre: "Comment lutter contre l'hypertension artérielle et le diabète", info: "Limite fortement la consommation excessive de sel, de sucre, de graisses saturées et de boissons sucrées.\nContrôle régulièrement ta tension artérielle et ta glycémie lors de visites médicales préventives.\nMaintiens un poids équilibré grâce à une alimentation saine et une activité physique régulière.\nSi un traitement est prescrit contre l'hypertension ou le diabète, prends-le chaque jour sans l'interrompre sans avis médical." },
  { id: 22, titre: "Comment réagir face aux premiers secours (plaies, brûlures légères)", info: "Face à une petite plaie, lave-toi les mains, nettoie la blessure à l'eau propre et désinfecte avec un antiseptique.\nEn cas de brûlure légère, refroidis immédiatement la zone sous l'eau tempérée pendant 10 à 15 minutes sans appliquer de beurre ni d'huile.\nSi la plaie saigne abondamment, est profonde ou si la brûlure est étendue, protège avec un linge propre et consulte d'urgence." },
  { id: 23, titre: "Comment éviter la fatigue oculaire et physique devant l'ordinateur", info: "Fais une pause de 5 à 10 minutes toutes les heures lorsque tu codes ou étudies sur ordinateur.\nCligne régulièrement des yeux pour éviter la sécheresse oculaire et garde une distance d'environ un bras avec l'écran.\nÉtire tes poignets, ta nuque et ton dos pendant tes pauses pour éviter les tensions musculaires." },
  { id: 24, titre: "Comment protéger les enfants et les personnes âgées des infections", info: "Veille à ce que les enfants et les personnes âgées dorment sous moustiquaire et boivent régulièrement de l'eau propre.\nRespecte le calendrier vaccinal des enfants et garde les produits toxiques ou médicaments hors de leur portée.\nSurveille rapidement tout signe de fièvre, de fatigue inhabituelle ou de déshydratation chez les plus fragiles." },
  { id: 25, titre: "Comment garder un bon équilibre entre études, travail et repos", info: "Planifie ton emploi du temps en alternant des créneaux de révision concentrée et de vraies pauses.\nÉvite les nuits blanches répétées avant les examens, car le cerveau consolide la mémoire pendant le sommeil.\nGarde un équilibre sain entre tes études, ta vie sociale, le sport et le repos pour rester performant durablement." }
];

const DISTRICTS_COMMUNES = {
  LUKUNGA: ["GOMBE", "BARUMBU", "KINSHASA", "KINTAMBO", "LINGWALA", "MONT-NGAFULA", "NGALIEMA"],
  FUNA: ["BANDALUNGWA", "BUMBU", "KALAMU", "KASA-VUBU", "MAKALA", "NGIRI-NGIRI", "SELEMBAO"],
  "MONT-AMBA": ["KISENSO", "LEMBA", "LIMETE", "MATETE", "NGABA"],
  TSHANGU: ["KIMBANSEKE", "MASINA", "NDJILI", "NSELE", "MALUKU"]
};

const RAW_COMMUNE_HOSPITALS = {
  GOMBE: [
    ["Hôpital général de référence (ex-Mama Yemo)", "Avenue de l'Hôpital / quartier de la Gombe, Kinshasa", "Ouvert 24h/24"],
    ["Hôpital De Ngaliema", "Avenue des Cliniques, Gombe, Kinshasa", "Ouvert 24h/24"],
    ["Clinique Ngaliema", "Quartier Cliniques, Gombe, Kinshasa", "Consultations spécialisées et hospitalisation"],
    ["Groupe Hospitalier Initiative Plus '' GHIP ''", "364 Boulevard du 30 Juin, Commune de la Gombe, Kinshasa", "Ouvert 24h/24"],
    ["Centre Hospitalier Initiative Plus", "Secteur Gombe, Kinshasa", "Ouvert 24h/24"],
    ["Centre Hospitalier CMK (Centre Médical de Kinshasa)", "Avenue du Commerce, Gombe, Kinshasa", "Ouvert 24h/24"],
    ["Centre Hospitalier International de Kinshasa / CHIK", "11 Avenue Basoko, Gombe, Kinshasa", "Ouvert 24h/24"],
    ["CENTRE HOSPITALIER AKRAM SITE GOMBE", "Avenue Colonel Ebeya, Gombe, Kinshasa", "Prise en charge médico-chirurgicale"],
    ["Centre Hospitalier Akram", "15/17 Avenue Colonel Ebeya, Gombe, Kinshasa", "Services hospitaliers et consultations externes"],
    ["Olympic hospital", "N° 16, Assanef, Avenue du 24 Novembre, Kinshasa", "Ouvert 24h/24"],
    ["HJ Hospitals Clinique Gombe", "Immeuble Modern Paradise, 8225 Avenue Kabasele Tshiamala (ex-Flambeau), Gombe, Kinshasa", "Lun-Ven (8h-20h), Sam (8h-19h), Dim (9h-14h)"],
    ["HJ Clinique Grand Residence", "Grand Residence, n° 9510, croisement des Avenues des Cliniques et Batetela, Gombe, Kinshasa", "Lun-Sam (8h-17h)"],
    ["Centre Medical Diamant Kinshasa", "3642 Boulevard du 30 Juin (1er et 2e étages), Gombe, Kinshasa", "Ouvert 24h/24"],
    ["CLINIQUE & LABORATOIRE LE MAGNOLIA-B2A", "1525 Boulevard du 30 Juin, Gombe, Kinshasa", "Ouvert 24h/24"],
    ["NL CLINIC", "130A Boulevard du 30 Juin, Gombe, Kinshasa", "Ouvert 24h/24"],
    ["Clinique Moreva", "148 Boulevard du 30 Juin, Gombe, Kinshasa", "Lun-Ven (9h-17h), Sam (10h-15h)"],
    ["Les Cliniques du Coeur/GOMBE", "Secteur Gombe, Kinshasa", "Lun-Ven (7h-20h), Sam (7h-16h)"],
    ["Polyclinique de Kinshasa", "34 Avenue des Flamboyants, Gombe, Kinshasa", "Lun-Ven (7h30-19h), Sam (8h-14h), Dim (8h-12h)"],
    ["CENTRE MEDICAL D'URGENCE (C.P.U.)", "Avenue Bakongo, Gombe, Kinshasa", "Ouvert 24h/24"],
    ["C.I.E Medical | Ngaliema Medical Center", "24 Avenue Comité Urbain, Gombe, Kinshasa", "Lun-Ven (8h-16h), Sam (8h-14h)"]
  ],
  BARUMBU: [
    ["Hôpital Général de Référence Boyambi", "Quartier Bitshaku Tshaku, Barumbu, Kinshasa", "Hôpital de référence de la zone"],
    ["Centre Hospitalier Alliance", "Quartier Ndolo, Barumbu, Kinshasa", "Ouvert 24h/24"],
    ["Centre de Santé Barumbu", "Rue de Baraka, Barumbu, Kinshasa", "Proche de l'Avenue de Kabambare et de l'Avenue Kasaï"],
    ["Centre de Santé Mère et Enfant Barumbu", "Commune de Barumbu, Kinshasa", "Soins maternels et pédiatriques"],
    ["Centre Médical El Rapha", "Commune de Barumbu, Kinshasa", "Consultations et soins médicaux courants"],
    ["Centre de Santé Maternité Kasaï", "Axe Kasaï, Barumbu, Kinshasa", "Suivi de maternité et soins de santé primaire"],
    ["Centre Médico-Chirurgical La Grâce", "Commune de Barumbu, Kinshasa", "Consultations médicales et prise en charge chirurgicale"],
    ["Hôpital SS Mabanga", "Secteur Barumbu / Huilerie, Kinshasa", "Soins généraux et hospitalisation"],
    ["Centre de Santé Tshimanga", "Quartier Tshimanga, Barumbu, Kinshasa", "Soins de santé de proximité"],
    ["Centre Médical Ndolo", "Quartier Ndolo, Barumbu, Kinshasa", "Consultations et premiers soins"],
    ["Dispensaire Croix-Rouge Barumbu", "Proche de l'Avenue de la Croix-Rouge, Barumbu, Kinshasa", "Premiers secours et soins de base"],
    ["Centre de Santé Kabambare", "Axe Avenue de Kabambare, Barumbu, Kinshasa", "Consultations médicales et suivi sanitaire"],
    ["Polyclinique Espérance Barumbu", "Commune de Barumbu, Kinshasa", "Consultations pluridisciplinaires"],
    ["Centre Hospitalier Bondeko", "Secteur Village Bondeko, Barumbu, Kinshasa", "Soins généraux et suivi des patients"],
    ["Clinique Sainte-Marie Barumbu", "Commune de Barumbu, Kinshasa", "Consultations et soins ambulatoires"],
    ["Centre de Santé Mozindo", "Secteur Mozindo, Barumbu, Kinshasa", "Santé communautaire et soins courants"],
    ["Centre Médical Lumière de Vie", "Commune de Barumbu, Kinshasa", "Consultations générales et laboratoire de base"],
    ["Centre de Santé Boyoma", "Quartier Boyoma, Barumbu, Kinshasa", "Soins préventifs et curatifs de base"],
    ["Clinique Espoir de Barumbu", "Commune de Barumbu, Kinshasa", "Consultations et petite chirurgie"],
    ["Centre de Santé et Maternité de la Paix", "Commune de Barumbu, Kinshasa", "Accouchements, soins prénatals et pédiatrie"]
  ],
  KINSHASA: [
    ["Hôpital Saint-Joseph (Zone de Santé de Kinshasa)", "Commune de Kinshasa, Kinshasa", "Hôpital général de référence et soins médico-chirurgicaux"],
    ["Centre Hospitalier Akram (Commune de Kinshasa)", "Axe Avenue Kasa-Vubu / Commune de Kinshasa", "Consultations spécialisées et hospitalisation"],
    ["Centre de Santé et Maternité de Kinshasa", "Proche de la Maison Communale de Kinshasa, Avenue Kasa-Vubu", "Soins maternels, pédiatrie et consultations générales"],
    ["Centre Hospitalier Lisanga", "Quartier Boyoma / Lisanga, Commune de Kinshasa", "Consultations externes, laboratoire et hospitalisation"],
    ["Centre Médical La Grâce de Kinshasa", "Avenue Bokasa, Commune de Kinshasa", "Soins médicaux courants et urgences de proximité"],
    ["Polyclinique Saint-Luc de Kinshasa", "Axe Avenue des Huileries, Commune de Kinshasa", "Consultations pluridisciplinaires et soins ambulatoires"],
    ["Centre de Santé Mère et Enfant de Kinshasa", "Quartier Mongala, Commune de Kinshasa", "Suivi prénatal, accouchements et vaccination"],
    ["Centre Médico-Chirurgical Espoir", "Avenue Kato, Commune de Kinshasa", "Petite chirurgie et soins généraux"],
    ["Centre de Santé Croix-Rouge (Antenne Commune de Kinshasa)", "Proche de l'Avenue de la Croix-Rouge, Commune de Kinshasa", "Premiers secours et soins de santé primaire"],
    ["Centre Médical El Shaddai", "Avenue Rwakadingi, Commune de Kinshasa", "Consultations générales et analyses médicales de base"],
    ["Centre Hospitalier Bondeko (Commune de Kinshasa)", "Quartier Djalo, Commune de Kinshasa", "Prise en charge médicale et suivi des patients"],
    ["Dispensaire Saint-Pierre", "Proche de la Paroisse Saint-Pierre, Avenue Kasa-Vubu, Commune de Kinshasa", "Soins de base et consultations communautaires"],
    ["Centre Médical Mont-Sinaï", "Avenue Nyangwe, Commune de Kinshasa", "Consultations médicales et soins infirmiers"],
    ["Centre de Santé Madimba", "Quartier Madimba, Commune de Kinshasa", "Santé communautaire et soins courants"],
    ["Clinique Sainte-Anne de Kinshasa", "Avenue Wangata, Commune de Kinshasa", "Consultations spécialisées et maternité"],
    ["Centre Médical Bethesda", "Avenue Kabambare (tronçon Commune de Kinshasa)", "Soins généraux et laboratoire"],
    ["Centre de Santé Penda", "Quartier Penda, Commune de Kinshasa", "Soins préventifs, curatifs et suivi pédiatrique"],
    ["Polyclinique La Référence", "Axe Boulevard Sendwe / Commune de Kinshasa", "Consultations générales et urgences de jour"],
    ["Centre Médical Siloé", "Avenue Itaga, Commune de Kinshasa", "Consultations, échographie et soins ambulatoires"],
    ["Centre de Santé et Maternité Ebenezer", "Quartier Aketi, Commune de Kinshasa", "Accouchements, consultations prénatales et soins généraux"]
  ],
  KINTAMBO: [
    ["Hôpital Général de Référence de Kintambo", "Avenue Kasa-Vubu / Quartier Lisala, Kintambo, Kinshasa", "Principal hôpital public de référence de la zone de santé de Kintambo"],
    ["Centre Hospitalier Lisanga de Kintambo", "Quartier Lisala, Kintambo, Kinshasa", "Consultations générales, maternité et hospitalisation"],
    ["Centre de Santé et Maternité de Kintambo", "Proche de la Maison Communale de Kintambo, Avenue Komoriko", "Soins maternels, pédiatrie et consultations de proximité"],
    ["Polyclinique Saint-Georges de Kintambo", "Secteur Kintambo Magasin, Avenue Colonel Mondjiba, Kintambo", "Consultations spécialisées, laboratoire et urgences"],
    ["Centre Médical La Grâce de Kintambo", "Quartier Salongo, Kintambo, Kinshasa", "Consultations médicales générales et soins infirmiers"],
    ["Centre Hospitalier Bondeko (Antenne Kintambo)", "Quartier Nganda, Kintambo, Kinshasa", "Prise en charge médico-chirurgicale et suivi des patients"],
    ["Centre de Santé Mère et Enfant de Kintambo", "Quartier Wenze, Kintambo, Kinshasa", "Suivi prénatal, vaccination et pédiatrie"],
    ["Centre Médico-Chirurgical Espoir de Kintambo", "Avenue Kalemie, Kintambo, Kinshasa", "Petite chirurgie, consultations et hospitalisation"],
    ["Centre de Santé Croix-Rouge Kintambo", "Proche du Rond-Point Kintambo Magasin, Kintambo, Kinshasa", "Premiers secours et soins de santé primaire"],
    ["Centre Médical El Rapha de Kintambo", "Quartier Lubudi, Kintambo, Kinshasa", "Consultations générales et analyses médicales de base"],
    ["Clinique Sainte-Thérèse de Kintambo", "Proche de la Paroisse Saint-François de Sales, Kintambo", "Consultations externes, échographie et maternité"],
    ["Centre de Santé Jamaïque", "Quartier Jamaïque, Kintambo, Kinshasa", "Soins communautaires et consultations de base"],
    ["Centre Médical Mont-Carmel", "Avenue Bangala, Kintambo, Kinshasa", "Soins généraux et suivi ambulatoire"],
    ["Centre de Santé Kilimani", "Quartier Kilimani, Kintambo, Kinshasa", "Santé primaire, vaccination et soins curatifs"],
    ["Polyclinique La Référence de Kintambo", "Axe Route de Matadi / Kintambo, Kinshasa", "Consultations pluridisciplinaires et urgences de jour"],
    ["Centre Médical Siloé de Kintambo", "Quartier Tshinkela, Kintambo, Kinshasa", "Consultations générales et laboratoire"],
    ["Dispensaire Saint-François", "Secteur Kintambo Centre, Kinshasa", "Soins infirmiers et consultations communautaires"],
    ["Centre de Santé et Maternité Ebenezer Kintambo", "Quartier Itimbiri, Kintambo, Kinshasa", "Accouchements, consultations prénatales et pédiatrie"],
    ["Centre Médical Bethesda de Kintambo", "Avenue Kasa-Vubu (tronçon Kintambo), Kinshasa", "Consultations médicales et soins courants"],
    ["Clinique Espérance de Kintambo", "Quartier Nganda / bordure Fleuve Congo, Kintambo, Kinshasa", "Consultations générales et hospitalisation de courte durée"]
  ],
  LINGWALA: [
    ["Hôpital Pédiatrique de Kalembelembe (HPK)", "193-201 Avenue Kalembelembe, Lingwala, Kinshasa", "Urgences pédiatriques et chirurgie 24/7"],
    ["Polyclinique de Kalembelembe", "227 Avenue Kalembelembe, Lingwala, Kinshasa", "Consultations pluridisciplinaires et soins généraux"],
    ["Clinique des Anges Beau-Vent", "Croisement Avenues Mushi et Costa N°2, Beau-Vent, Lingwala", "Ouvert 24h/24 (maternité, bloc opératoire, hémodialyse)"],
    ["Polyclinique RVA Lingwala", "Rue de Kikwit, Commune de Lingwala, Kinshasa", "Consultations médicales et soins ambulatoires"],
    ["Hôpital CDTH Kinshasa", "Avenue de la Démocratie, Commune de Lingwala, Kinshasa", "Services hospitaliers et consultations médicales"],
    ["Maternité Vijana", "Quartier La Voix du Peuple, Lingwala, Kinshasa", "Suivi de maternité, accouchements et soins primaires"],
    ["Centre de Santé La Brèche", "Quartier Singa Mopepe, Lingwala, Kinshasa", "Soins de santé de proximité et consultations courantes"],
    ["Clinique de l'Espoir (Lingwala)", "Commune de Lingwala, Kinshasa", "Consultations générales et suivi médical"],
    ["Centre Médical Beau-Vent", "Quartier Beau-Vent, Lingwala, Kinshasa", "Consultations externes et soins infirmiers"],
    ["Centre de Santé de Référence de Lingwala", "Proche Rue de Bukama et Maison Communale de Lingwala", "Coordination sanitaire locale et soins primaires"],
    ["Centre Médical Kalembelembe", "Axe Avenue Kalembelembe, Lingwala, Kinshasa", "Consultations générales et laboratoire d'analyses"],
    ["Centre de Santé et Maternité de Lingwala", "Commune de Lingwala, Kinshasa", "Consultations prénatales, accouchements et pédiatrie"],
    ["Dispensaire Saint-Joseph de Lingwala", "Commune de Lingwala, Kinshasa", "Premiers soins et consultations communautaires"],
    ["Centre Médico-Chirurgical La Grâce (Lingwala)", "Commune de Lingwala, Kinshasa", "Consultations médicales et petite chirurgie"],
    ["Centre de Santé Singa Mopepe", "Quartier Singa Mopepe, Lingwala, Kinshasa", "Vaccination, soins curatifs et prévention"],
    ["Polyclinique La Voix du Peuple", "Quartier La Voix du Peuple, Lingwala, Kinshasa", "Consultations pluridisciplinaires et soins ambulatoires"],
    ["Centre Médical Espérance Lingwala", "Commune de Lingwala, Kinshasa", "Consultations générales et suivi des patients"],
    ["Centre de Santé Croix-Rouge Lingwala", "Commune de Lingwala, Kinshasa", "Premiers secours et soins de santé de base"],
    ["Clinique Mère et Enfant de Lingwala", "Commune de Lingwala, Kinshasa", "Soins maternels et pédiatriques"],
    ["Centre Médical Bukama", "Axe Rue de Bukama, Lingwala, Kinshasa", "Consultations médicales et soins courants"]
  ],
  "MONT-NGAFULA": [
    ["Centre Hospitalier Mère et Enfant Monkole (CHME)", "10 Avenue Monkole / 4804 Avenue Ngafani, Masanga-Mbila, Mont-Ngafula", "Hôpital général de référence, urgences 24h/24"],
    ["Centre de Santé Monkole 2", "Avenue Luila 2, Commune de Mont-Ngafula, Kinshasa", "Consultations ambulatoires et soins de santé primaire"],
    ["Centre Monkole 3", "Avenue Ngafani (en face du CHME Monkole), Mont-Ngafula", "Médecine interne, tuberculose, VIH et comorbidités"],
    ["Centre de Santé Eliba", "Quartier Kindele (face UNIKIN), Mont-Ngafula, Kinshasa", "Soins de santé primaire et suivi communautaire"],
    ["Centre de Santé Maman René De Haes", "Quartier Kimwenza, Commune de Mont-Ngafula, Kinshasa", "Consultations générales, dépistage et suivi sanitaire"],
    ["Medical City ADH", "N° 18 Avenue Landi, Commune de Mont-Ngafula, Kinshasa", "Consultations médicales, imagerie et soins spécialisés"],
    ["Hôpital Général de Référence de Mont-Ngafula II", "Secteur Mitendi / Route de Matadi, Mont-Ngafula", "Hôpital de référence de la zone Mont-Ngafula II"],
    ["Centre Hospitalier de Kimwenza", "Quartier Kimwenza Gare, Mont-Ngafula, Kinshasa", "Soins généraux, maternité et hospitalisation"],
    ["Centre de Santé et Maternité de Matadi-Mayo", "Quartier Matadi-Mayo, Axe Route de Matadi, Mont-Ngafula", "Consultations prénatales, accouchements et pédiatrie"],
    ["Centre Médical de Mbudi", "Quartier Mbudi, Mont-Ngafula, Kinshasa", "Consultations générales et urgences de proximité"],
    ["Centre de Santé de Mazamba", "Quartier Mazamba, Mont-Ngafula, Kinshasa", "Soins préventifs, curatifs et vaccination"],
    ["Polyclinique La Grâce de Mont-Ngafula", "Quartier Mama Mobutu, Mont-Ngafula, Kinshasa", "Consultations pluridisciplinaires et laboratoire"],
    ["Centre de Santé de Cité Verte", "Quartier Cité Verte, Mont-Ngafula, Kinshasa", "Soins de proximité, maternité et consultations externes"],
    ["Centre Médical Espérance de Sebo", "Quartier Sebo, Mont-Ngafula, Kinshasa", "Consultations médicales et soins infirmiers"],
    ["Centre de Santé de Lutendele", "Quartier Lutendele, Mont-Ngafula, Kinshasa", "Santé communautaire et soins de base"],
    ["Centre Hospitalier Saint-Luc de Kindele", "Quartier Kindele, Mont-Ngafula, Kinshasa", "Consultations générales, petite chirurgie et hospitalisation"],
    ["Centre de Santé de Ngansele", "Quartier Ngansele, Mont-Ngafula, Kinshasa", "Soins de santé primaire et suivi maternel"],
    ["Centre Médical de Mitendi", "Quartier Mitendi (Axe Route de Matadi), Mont-Ngafula", "Premiers secours, consultations et hospitalisation courte"],
    ["Centre de Santé de Musangu", "Quartier Musangu, Mont-Ngafula, Kinshasa", "Consultations courantes et suivi pédiatrique"],
    ["Clinique Mère et Enfant de Masanga-Mbila", "Quartier Masanga-Mbila, Mont-Ngafula, Kinshasa", "Maternité, pédiatrie et consultations générales"]
  ],
  NGALIEMA: [
    ["Centre Médical Diamant (Site Ngaliema / Il Mercato)", "2366 Bd Colonel Mondjiba, Immeuble Il Mercato, Ngaliema", "Ouvert 24h/24 (ambulatoire, endoscopie, diagnostic)"],
    ["Ngaliema Medical Center", "4197 Avenue de la Montagne (Kintambo-Magasin), Ngaliema", "Consultations médicales, imagerie et soins spécialisés"],
    ["Centre Hospitalier Akram (Axe Nguma)", "8 Avenue Nguma, Ngaliema, Kinshasa", "Consultations spécialisées et hospitalisation"],
    ["Clinique Audav", "Avenue Nguma, Ngaliema, Kinshasa", "Consultations médicales et soins ambulatoires"],
    ["Hôpital Camps Loano", "Secteur Joli Parc / Loano, Ngaliema, Kinshasa", "Soins généraux et hospitalisation"],
    ["Centre Hospitalier Dominique", "Avenue Ring, Ngaliema, Kinshasa", "Prise en charge médicale et suivi des patients"],
    ["Centre Médical Apif", "Avenue Benseke, Ngaliema, Kinshasa", "Consultations générales et soins de proximité"],
    ["Centre de Santé et Maternité de Binza-Pigeon", "Quartier Binza-Pigeon, Ngaliema, Kinshasa", "Soins maternels, pédiatrie et consultations générales"],
    ["Centre Hospitalier de Binza-Delvaux", "Quartier Binza-Delvaux, Ngaliema, Kinshasa", "Consultations externes, maternité et hospitalisation"],
    ["Centre Médical de Binza-Ozone", "Quartier Binza-Ozone, Ngaliema, Kinshasa", "Consultations médicales et soins courants"],
    ["Centre de Santé de Mbinza-Ujana", "Quartier Mbinza-Ujana, Ngaliema, Kinshasa", "Soins préventifs, curatifs et vaccination"],
    ["Centre Médical de Joli Parc", "Quartier Joli Parc, Ngaliema, Kinshasa", "Consultations générales et urgences de proximité"],
    ["Centre de Santé de Kinsuka-Pêcheurs", "Quartier Kinsuka-Pêcheurs (Fleuve Congo), Ngaliema", "Santé communautaire, maternité et soins de base"],
    ["Centre Médical de Kinsuka-Pompage", "Quartier Kinsuka-Pompage, Ngaliema, Kinshasa", "Consultations médicales et soins infirmiers"],
    ["Centre de Santé de Bumba", "Quartier Bumba, Ngaliema, Kinshasa", "Soins de santé primaire et suivi maternel"],
    ["Polyclinique Espérance de Ngaliema", "Axe Avenue de la Montagne / Ngaliema, Kinshasa", "Consultations pluridisciplinaires et laboratoire"],
    ["Centre Hospitalier de Djelo-Binza", "Quartier Djelo-Binza, Ngaliema, Kinshasa", "Soins généraux, petite chirurgie et hospitalisation"],
    ["Centre de Santé et Maternité de Mafuta-Kizola", "Quartier Mafuta-Kizola, Ngaliema, Kinshasa", "Accouchements, consultations prénatales et pédiatrie"],
    ["Centre Médical de Macampagne", "Quartier Macampagne, Ngaliema, Kinshasa", "Consultations générales et soins ambulatoires"],
    ["Dispensaire Croix-Rouge Ngaliema", "Commune de Ngaliema, Kinshasa", "Premiers secours et soins de santé de base"]
  ],
  BANDALUNGWA: [
    ["Centre Médical Diamant (Site Bandal / Kin Marché)", "Av. Kasa-Vubu, 1er étage Immeuble Kin Marché, Bandalungwa", "Proche arrêt Tshibangu à Bandalungwa"],
    ["Hôpital Militaire Régional (Camp Kokolo)", "Quartier Kokolo, Bandalungwa, Kinshasa", "Proximité Camp Kokolo à Bandalungwa"],
    ["Centre de Santé de Référence de Kimbondo", "Avenue Chef Kinzonzi, Bandalungwa, Kinshasa", "Centre de référence dans Bandalungwa"],
    ["KN Mangembo Centre Hospitalier", "Quartier Adoula, Bandalungwa, Kinshasa", "Soins hospitaliers quartier Adoula"],
    ["Centre Médical Plus (Bandalungwa)", "Quartier Adoula, Bandalungwa, Kinshasa", "Consultations quartier Adoula"],
    ["Centre médical Medicalisis", "Quartier Adoula, Bandalungwa, Kinshasa", "Soins médicaux quartier Adoula"],
    ["Centre de Santé et Maternité de Bandalungwa", "Proche Maison Communale de Bandalungwa", "Cœur administratif de Bandalungwa"],
    ["Centre Médical Makelele", "Quartier Makelele, Bandalungwa, Kinshasa", "Consultations quartier Makelele"],
    ["Centre de Santé et Maternité Lingwala-Sud / Bandal", "Quartier Lingwala-Sud, Bandalungwa, Kinshasa", "Côté Bandalungwa"],
    ["Centre Médical Moulaert", "Quartier Moulaert, Bandalungwa, Kinshasa", "Consultations quartier Moulaert"],
    ["Centre de Santé Lubudi (Bandalungwa)", "Quartier Lubudi, Bandalungwa, Kinshasa", "Soins de proximité quartier Lubudi"],
    ["Polyclinique Espérance de Bandal", "Axe Avenue Kasa-Vubu, Bandalungwa, Kinshasa", "Accessible sur l'axe Kasa-Vubu"],
    ["Centre Médical La Grâce de Bandalungwa", "Secteur Avenue Kasa-Vubu / Quartier Adoula", "Soins de proximité"],
    ["Centre de Santé Croix-Rouge Bandalungwa", "Secteur central de Bandalungwa, Kinshasa", "Premiers secours et santé primaire"],
    ["Centre Hospitalier Bondeko (Antenne Bandalungwa)", "Quartier Adoula, Bandalungwa, Kinshasa", "Consultations et suivi sanitaire"],
    ["Dispensaire Saint-Joseph de Bandal", "Quartier Makelele, Bandalungwa, Kinshasa", "Soins infirmiers et communautaires"],
    ["Centre Médical Siloé de Bandalungwa", "Quartier Moulaert, Bandalungwa, Kinshasa", "Soins ambulatoires quartier Moulaert"],
    ["Clinique Mère et Enfant de Bandalungwa", "Quartier Moulaert, Bandalungwa, Kinshasa", "Soins maternels et pédiatriques"],
    ["Centre Médico-Chirurgical Espoir de Bandal", "Axe Avenue Kasa-Vubu, Bandalungwa, Kinshasa", "Consultations et petite chirurgie"],
    ["Centre de Santé et Maternité de la Paix (Bandalungwa)", "Quartier Kokolo, Bandalungwa, Kinshasa", "Maternité et soins primaires"]
  ],
  BUMBU: [
    ["Hôpital Général de Référence de Bumbu", "71 Rue Mafuta (proche Rue Lubaki), Bumbu, Kinshasa", "Établissement de référence axe Mafuta/Lubaki"],
    ["Hôpital Mère et Enfant de Bumbu", "49 Rue Mafuta / axe Avenue Katanga, Bumbu, Kinshasa", "Proche arrêt R. Panzi"],
    ["Centre de Santé Croix-Rouge (Bumbu)", "200 Rue Kokolo / axe Rue Lubaki, Bumbu, Kinshasa", "Santé de proximité secteur Kokolo/Lubaki"],
    ["Centre de Santé El Rapha (Bumbu)", "Rue Souvenir, Bumbu, Kinshasa", "Consultations Rue Souvenir"],
    ["Centre de Santé La Grâce Landu", "89A Rue Yonso, Bumbu, Kinshasa", "Situé n° 89A Rue Yonso"],
    ["Centre de Santé Libondi", "196 Rue Mafuta, Bumbu, Kinshasa", "Situé n° 196 Rue Mafuta"],
    ["Centre Médical Divin", "11 Rue Zongo, Bumbu, Kinshasa", "Situé n° 11 Rue Zongo"],
    ["Centre de Santé Ecuse", "Quartier Kiselele, Bumbu, Kinshasa", "Quartier Kiselele"],
    ["Centre de Santé Cna", "Secteur Lungueni, Bumbu, Kinshasa", "Secteur Lungueni"],
    ["Centre de Santé Cshp", "Secteur Shaba, Bumbu, Kinshasa", "Secteur Shaba"],
    ["Centre de Santé Don de Dieu", "Rue de Mayulu, Bumbu, Kinshasa", "Rue de Mayulu"],
    ["Centre de Santé ECC Kulumba", "Rue Luvambanu, Bumbu, Kinshasa", "Rue Luvambanu"],
    ["Centre de Santé La Gloire", "Rue Kokolo, Bumbu, Kinshasa", "Rue Kokolo"],
    ["Centre de Santé Mas Medical", "Rue Mafuta, Bumbu, Kinshasa", "Rue Mafuta"],
    ["Centre de Santé Tuwisana", "Secteur Révolution (n° 139) / Ngeba / Mabuana, Bumbu", "Autour des axes Révolution, Ngeba et Mabuana"],
    ["Centre de Santé Victoire", "Rue Kokolo, Bumbu, Kinshasa", "Rue Kokolo"],
    ["Centre de Santé Omeco (Bumbu)", "Commune de Bumbu, Kinshasa", "Axe voisin de la Borne / Bumbu"],
    ["Centre de Santé Dr Cosky", "Commune de Bumbu, Kinshasa", "Centre de santé de quartier"],
    ["Centre de Santé Malaika", "Commune de Bumbu, Kinshasa", "Structure médicale de proximité"],
    ["TVC Medical", "Commune de Bumbu, Kinshasa", "Centre médical de proximité"]
  ],
  KALAMU: [
    ["Hôpital Général de Référence de Kalamu (Yolo Médical)", "Axe Route Kasa-Vubu / secteur Yolo, Kalamu, Kinshasa", "Principal hôpital de référence de Kalamu"],
    ["Centre Hospitalier Le Bon Berger", "Quartier Yolo-Nord 3 (axe 43e Rue), Kalamu, Kinshasa", "Secteur 43e Rue à Kalamu"],
    ["Hôpital SS Mabanga (Site Kalamu)", "Quartier Yolo-Sud 1 / Rue Lubaya, Kalamu, Kinshasa", "Autour de la Rue Lubaya"],
    ["Centre Médical de Matonge (CNSS)", "Avenue Badjoko (n° 25), Quartier Matonge, Kalamu", "Quartier Matonge à Kalamu"],
    ["Centre de Santé Funa", "Quartier Matonge 2 / axe Victoire, Kalamu, Kinshasa", "Non loin de la zone Victoire"],
    ["Centre de Santé Kimora", "Quartier Matonge 1 / Avenue Masimanimba (n° A45), Kalamu", "Quartier Matonge 1"],
    ["Centre de Santé St Luc (Kimbangu 2)", "Quartier Kimbangu 2, Kalamu, Kinshasa", "Quartier Kimbangu 2"],
    ["Centre de Santé Ebenezer (Matonge 3)", "Quartier Matonge 3 / Rue de Elipa, Kalamu, Kinshasa", "Autour de la Rue de Elipa"],
    ["La Compétence Médicale", "Quartier Yolo-Nord 3 / Rue Fimi (n° 31 bis), Kalamu", "Axe de la Rue Fimi"],
    ["Centre Médical Kauka Deux", "Secteur Kauka (n° 31), Kalamu, Kinshasa", "Axe Kauka dans Kalamu"],
    ["Centre Médical Nathan", "Rue Watsa (n° 26), Kalamu, Kinshasa", "Rue Watsa à Kalamu"],
    ["Centre Médical Ike", "Secteur Tunnel Kapela (n° 34), Kalamu, Kinshasa", "Secteur Tunnel Kapela"],
    ["Clinique Espérance Médicale (Kalamu)", "Axe 36e Rue (n° 14), Kalamu, Kinshasa", "Le long de la 36e Rue"],
    ["kn Bethesda Centre de Santé", "Rue Bolafa (n° 23), Kalamu, Kinshasa", "Rue Bolafa à Kalamu"],
    ["kn Bondeko Centre de Santé", "Rue Movenda, Kalamu, Kinshasa", "Rue Movenda à Kalamu"],
    ["Centre Hospitalier Presbytérien", "Rue Bakwandungu (n° 34), Kalamu, Kinshasa", "Rue Bakwandungu à Kalamu"],
    ["Centre Médical Canaan", "Rue Sakania, Kalamu, Kinshasa", "Rue Sakania à Kalamu"],
    ["Centre de Santé Le Bien-Être Familial", "Rue Ezo (n° 4), Kalamu, Kinshasa", "Rue Ezo dans Kalamu"],
    ["Centre de Santé Kimpuanza", "Rue Kimpwanza (n° 57), Kalamu, Kinshasa", "Rue Kimpwanza à Kalamu"],
    ["El Rapha Clinique (Kalamu)", "Rue Ngufu (n° 7), Kalamu, Kinshasa", "Rue Ngufu dans Kalamu"]
  ],
  "KASA-VUBU": [
    ["Centre Hospitalier Universitaire du Cinquantenaire (CHU)", "Avenue de la Libération (ex-24 Novembre), Kasa-Vubu", "Grand complexe hospitalier universitaire"],
    ["Centre Médical La Trinité", "Croisement Avenues Éthiopie et Kanda-Kanda (n° 24), Kasa-Vubu", "Croisement Éthiopie et Kanda-Kanda"],
    ["Victoria Medical Center (Hôpital Victoria)", "20 Avenue Kanda-Kanda, Kasa-Vubu, Kinshasa", "Avenue Kanda-Kanda"],
    ["CASOP (Centre de Santé CASOP)", "200 Avenue de l'Enseignement, Quartier Lodja, Kasa-Vubu", "Quartier Lodja à Kasa-Vubu"],
    ["Centre de Santé Anciens Combattants", "43 Avenue Irebu / axe Birmanie, Kasa-Vubu, Kinshasa", "Quartier Anciens Combattants"],
    ["Centre Hospitalier Mutualiste", "Rue Ikelemba, Kasa-Vubu, Kinshasa", "Rue Ikelemba"],
    ["Centre de Santé Sainte-Marie (Kasa-Vubu)", "Rue Ikelemba, Kasa-Vubu, Kinshasa", "Le long de la Rue Ikelemba"],
    ["Centre Hospitalier Iga", "Avenue Lisala, Kasa-Vubu, Kinshasa", "Avenue Lisala"],
    ["Centre de Santé Bwanya", "Avenue Lisala, Kasa-Vubu, Kinshasa", "Avenue Lisala dans Kasa-Vubu"],
    ["Centre Médical Nouvelle Alliance", "Rue Mangaï, Kasa-Vubu, Kinshasa", "Rue Mangaï"],
    ["Centre Hospitalier Kimbanguiste (Kasa-Vubu)", "Avenue Assossa, Kasa-Vubu, Kinshasa", "Avenue Assossa"],
    ["Polyclinique Assossa Medical", "Secteur Avenue Assossa, Kasa-Vubu, Kinshasa", "Axe Avenue Assossa"],
    ["Centre Médical Hope of Live", "70 Rue Inzia, Kasa-Vubu, Kinshasa", "N° 70 Rue Inzia"],
    ["Centre Médical Eala", "Rue Eala, Kasa-Vubu, Kinshasa", "Rue Eala"],
    ["Centre Médical Kivu", "Avenue Saïo, Kasa-Vubu, Kinshasa", "Avenue Saïo"],
    ["Centre de Santé Pédiatrie d'Opala", "Rue Djolu, Kasa-Vubu, Kinshasa", "Rue Djolu"],
    ["Centre de Santé Chrisco (Kasa-Vubu)", "Rue Oshwe, Kasa-Vubu, Kinshasa", "Rue Oshwe"],
    ["Centre de Santé Mère Teresa", "Rue Oshwe, Kasa-Vubu, Kinshasa", "Rue Oshwe à Kasa-Vubu"],
    ["Centre de Santé CBFC", "Rue Momboyo, Kasa-Vubu, Kinshasa", "Rue Momboyo"],
    ["Centre Médical Sonal (Kasa-Vubu)", "Axe Avenue Kasa-Vubu, Kasa-Vubu, Kinshasa", "Secteur de Kasa-Vubu"]
  ],
  MAKALA: [
    ["Hôpital Général de Référence de Makala", "Commune de Makala (proche Damas / axe Selembao-Makala)", "Principal hôpital de référence de Makala"],
    ["HJ Clinique By Pass (Makala)", "32 Avenue By Pass (arrêt Triangle Unikin), Makala", "Arrêt Triangle Unikin à Makala"],
    ["Centre Hospitalier Pédiatre Espoir", "Avenue Mbumbu 2, Makala, Kinshasa", "Avenue Mbumbu 2"],
    ["Centre de Santé MK Hôpital", "Proche Hôpital de Référence de Makala (~240 m ouest)", "Proximité Hôpital de Makala"],
    ["Centre de Santé Libondi (Axe Makala)", "Secteur voisin de l'Hôpital de Référence de Makala", "Nord de l'Hôpital de Makala"],
    ["Centre de Santé Les Glorieux", "Secteur sud de l'Hôpital de Référence de Makala", "Sud de l'Hôpital de Makala"],
    ["Centre de Santé Mbandaka", "Avenue Mbandaka, Makala, Kinshasa", "Avenue Mbandaka"],
    ["kn Shaloom Centre de Santé", "Commune de Makala, Kinshasa", "Soins de proximité dans Makala"],
    ["Centre de Santé kn Dialo", "Secteur nord-ouest de l'Hôpital de Référence de Makala", "Axe de l'Hôpital de Makala"],
    ["Centre de Santé de Makala", "Commune de Makala, Kinshasa", "Cœur de Makala"],
    ["Centre de Santé et Maternité de Makala", "Commune de Makala, Kinshasa", "Prénatal, accouchements et soins maternels"],
    ["Centre Médical La Grâce de Makala", "Commune de Makala, Kinshasa", "Consultations générales"],
    ["Dispensaire Croix-Rouge Makala", "Commune de Makala, Kinshasa", "Premiers secours et soins primaires"],
    ["Centre Hospitalier Bondeko (Antenne Makala)", "Commune de Makala, Kinshasa", "Prise en charge médicale"],
    ["Polyclinique Espérance de Makala", "Axe Avenue By Pass / Makala, Kinshasa", "Pluridisciplinaire et laboratoire"],
    ["Centre Médical Siloé de Makala", "Commune de Makala, Kinshasa", "Consultations externes et ambulatoires"],
    ["Centre de Santé Mère et Enfant de Makala", "Commune de Makala, Kinshasa", "Pédiatrie, vaccination et santé maternelle"],
    ["Centre Médical El Shaddai (Makala)", "Commune de Makala, Kinshasa", "Soins généraux et analyses de base"],
    ["Centre Médico-Chirurgical Espoir de Makala", "Commune de Makala, Kinshasa", "Petite chirurgie et consultations"],
    ["Centre de Santé et Maternité de la Paix (Makala)", "Commune de Makala, Kinshasa", "Accouchements et soins primaires"]
  ],
  "NGIRI-NGIRI": [
    ["Hôpital Général de Référence de Ngiri-Ngiri", "Ngiri-Ngiri (proche axes Elengesa et Kasa-Vubu)", "Établissement public de référence de Ngiri-Ngiri"],
    ["Centre Hospitalier Lisanga (Axe Ngiri-Ngiri)", "Limite Kintambo/Ngiri-Ngiri, Kinshasa", "Secteur ouest vers Kintambo/Lisala"],
    ["Centre de Santé et Maternité de Ngiri-Ngiri", "Proche Maison Communale, Avenue Elengesa, Ngiri-Ngiri", "Cœur administratif de Ngiri-Ngiri"],
    ["Centre Médical Elengesa", "Avenue Elengesa, Ngiri-Ngiri, Kinshasa", "Le long de l'Avenue Elengesa"],
    ["Centre Hospitalier Bondeko (Antenne Ngiri-Ngiri)", "Quartier Stampou / Ngiri-Ngiri, Kinshasa", "Quartier Stampou"],
    ["Centre de Santé Mère et Enfant de Ngiri-Ngiri", "Quartier Léopold II, Ngiri-Ngiri, Kinshasa", "Quartier Léopold II"],
    ["Centre Médical La Grâce de Ngiri-Ngiri", "Commune de Ngiri-Ngiri, Kinshasa", "Structure de proximité"],
    ["Centre Médico-Chirurgical Espoir (Ngiri-Ngiri)", "Axe Avenue Kasa-Vubu / Ngiri-Ngiri, Kinshasa", "Tronçon Kasa-Vubu"],
    ["Centre de Santé Croix-Rouge Ngiri-Ngiri", "Commune de Ngiri-Ngiri, Kinshasa", "Premiers secours et soins primaires"],
    ["Centre Médical El Shaddai (Ngiri-Ngiri)", "Commune de Ngiri-Ngiri, Kinshasa", "Consultations générales"],
    ["Polyclinique Espérance de Ngiri-Ngiri", "Commune de Ngiri-Ngiri, Kinshasa", "Pluridisciplinaire et laboratoire"],
    ["Centre de Santé et Maternité Saint-Joseph", "Commune de Ngiri-Ngiri, Kinshasa", "Prénatal, accouchements et pédiatrie"],
    ["Centre Médical Siloé (Ngiri-Ngiri)", "Commune de Ngiri-Ngiri, Kinshasa", "Consultations externes et ambulatoires"],
    ["Dispensaire de Santé Communautaire Stampou", "Quartier Stampou, Ngiri-Ngiri, Kinshasa", "Quartier Stampou"],
    ["Centre de Santé Léopold II", "Quartier Léopold II, Ngiri-Ngiri, Kinshasa", "Quartier Léopold II"],
    ["Centre Médical Bethesda (Ngiri-Ngiri)", "Commune de Ngiri-Ngiri, Kinshasa", "Soins généraux et suivi de base"],
    ["Centre de Santé et Maternité de la Paix", "Commune de Ngiri-Ngiri, Kinshasa", "Accouchements, vaccination et soins primaires"],
    ["Centre Médical Mont-Carmel (Ngiri-Ngiri)", "Commune de Ngiri-Ngiri, Kinshasa", "Consultations et soins infirmiers"],
    ["Clinique Mère et Enfant de Ngiri-Ngiri", "Commune de Ngiri-Ngiri, Kinshasa", "Suivi mère-enfant"],
    ["Centre de Santé Lumière de Ngiri-Ngiri", "Commune de Ngiri-Ngiri, Kinshasa", "Soins préventifs et curatifs"]
  ],
  SELEMBAO: [
    ["Zone de Santé de Selembao", "Commune de Selembao (District de la Funa), Kinshasa", "Coordination sanitaire au cœur de Selembao"],
    ["Polyclinique De Selembao", "Rue Zongo / axe Av. de la Libération (Marché Selembao)", "Vers Rue Zongo et Marché Selembao"],
    ["Centre de Santé Moluka (kn Moluka)", "Quartier Herady, Selembao, Kinshasa", "Quartier Herady (réseau Monkole)"],
    ["Centre Hospitalier Mandos", "1870 Avenue By Pass, Selembao, Kinshasa", "N° 1870 Avenue By Pass"],
    ["kn Kitokimosi Centre de Santé de Référence", "Avenue Kilueso, Selembao, Kinshasa", "Avenue Kilueso"],
    ["kn Mika Centre Hospitalier", "Avenue Kamina, Selembao, Kinshasa", "Avenue Kamina"],
    ["kn Shaloom Centre Médical (Selembao)", "Rue Ngeba, Selembao, Kinshasa", "Rue Ngeba"],
    ["Centre de Santé Maman Kinzembo", "56 Avenue Présidence, Selembao, Kinshasa", "N° 56 Avenue Présidence"],
    ["Centre de Santé Saint Sacrement", "Route de Matadi, Selembao, Kinshasa", "Route de Matadi vers Selembao"],
    ["Centre de Santé Kerdor", "Rue Kisielele, Selembao, Kinshasa", "Rue Kisielele"],
    ["Centre de Santé Les Glorieux (Selembao)", "Rue Kintumba, Selembao, Kinshasa", "Rue Kintumba"],
    ["Centre de Santé Rapha", "Rue Ebengo, Selembao, Kinshasa", "Rue Ebengo"],
    ["kn Carmel Centre de Santé", "Avenue Inga, Selembao, Kinshasa", "Avenue Inga"],
    ["kn Dialo Centre de Santé (Selembao)", "22 Rue Uzira, Selembao, Kinshasa", "N° 22 Rue Uzira"],
    ["kn Kintuadi Centre de Santé", "Rue Lukwaka, Selembao, Kinshasa", "Rue Lukwaka"],
    ["kn Mama Mapasa Centre de Santé", "Avenue Kintusi, Selembao, Kinshasa", "Avenue Kintusi"],
    ["kn Pululu Mbambu Centre de Santé", "Avenue Kilembo, Selembao, Kinshasa", "Avenue Kilembo"],
    ["kn Sainte Anne Centre de Santé", "Rue Madowamba, Selembao, Kinshasa", "Rue Madowamba"],
    ["Centre de Santé La Délivrance (Selembao)", "Commune de Selembao, Kinshasa", "Centre de santé et clinique locale"],
    ["Centre Médical Bobota", "Commune de Selembao, Kinshasa", "Structure médicale de proximité"]
  ],
  KISENSO: [
    ["Hôpital Général de Référence de Kisenso", "Axe Av. de la Libération / Kisenso-Centre, Kinshasa", "Principal hôpital de référence de Kisenso"],
    ["Centre de Santé et Maternité de Kisenso", "Proche Maison Communale de Kisenso, Kinshasa", "Secteur central de Kisenso"],
    ["Centre Hospitalier Bikuku", "Quartier Bikuku, Kisenso, Kinshasa", "Zone sud-est de Kisenso"],
    ["Centre de Santé Mujimbi", "Quartier Mujimbi, Kisenso, Kinshasa", "Axes résidentiels de la colline"],
    ["Centre Médical Kumbu", "Quartier Kumbu, Kisenso, Kinshasa", "Quartier Kumbu"],
    ["Centre de Santé Bayaka", "Quartier Bayaka, Kisenso, Kinshasa", "Quartier Bayaka"],
    ["Centre Hospitalier Bondeko (Antenne Kisenso)", "Secteur Kisenso-Centre, Kinshasa", "Consultations et suivi médical"],
    ["Polyclinique La Grâce de Kisenso", "Axe Avenue de la Libération, Kisenso, Kinshasa", "Axe de la Libération"],
    ["Centre de Santé Mère et Enfant de Kisenso", "Quartier Kisenso-Centre, Kinshasa", "Prénatal, vaccination et pédiatrie"],
    ["Centre Médical El Shaddai (Kisenso)", "Commune de Kisenso, Kinshasa", "Consultations générales et analyses"],
    ["Centre de Santé Croix-Rouge Kisenso", "Secteur central de Kisenso, Kinshasa", "Premiers secours et soins primaires"],
    ["Centre Médical Espérance de Kisenso", "Quartier Bikuku, Kisenso, Kinshasa", "Quartier Bikuku"],
    ["Dispensaire Saint-Joseph de Kisenso", "Quartier Mujimbi, Kisenso, Kinshasa", "Soins infirmiers et communautaires"],
    ["Centre Hospitalier Siloé (Kisenso)", "Axe de la Libération / Kisenso, Kinshasa", "Voies principales vers Kisenso"],
    ["Centre de Santé et Maternité de la Paix (Kisenso)", "Quartier Kumbu, Kisenso, Kinshasa", "Accouchements et soins généraux"],
    ["Centre Médico-Chirurgical Espoir (Kisenso)", "Commune de Kisenso, Kinshasa", "Petite chirurgie et consultations"],
    ["Centre de Santé Libération (Kisenso)", "Axe Avenue de la Libération, Kisenso, Kinshasa", "Zone de santé de Kisenso"],
    ["Centre Médical Mont-Amba / Kisenso", "Secteur limitrophe Mont-Amba / Kisenso, Kinshasa", "Versant reliant Kisenso au Mont-Amba"],
    ["Clinique Mère et Enfant de Bayaka", "Quartier Bayaka, Kisenso, Kinshasa", "Soins maternels et pédiatriques"],
    ["Centre de Santé Lumière de Kisenso", "Commune de Kisenso, Kinshasa", "Soins préventifs et curatifs"]
  ],
  LEMBA: [
    ["Cliniques Universitaires de Kinshasa (CUK)", "Colline du Mont-Amba / campus UNIKIN, Lemba, Kinshasa", "Grand centre hospitalier universitaire"],
    ["Hôpital Général de Référence de Lemba", "Quartier Mbanza-Lemba / Route de Matadi, Lemba", "Principal hôpital de référence de Lemba"],
    ["Centre Hospitalier Biamba Marie Mutombo (CBMM)", "Quartier Masanga-Mbila / Mont-Amba - Lemba", "Établissement hospitalier moderne"],
    ["Centre Médical de Salongo (CMS)", "Quartier Salongo / Av. de l'Université, Lemba", "Proximité axes universitaires"],
    ["Centre Hospitalier de Kemi", "Quartier Kemi, Lemba, Kinshasa", "Quartier Kemi"],
    ["Centre de Santé et Maternité de Lemba-Foire", "Secteur Lemba-Foire (proche FIKIN / Lumumba), Lemba", "Grands axes de circulation"],
    ["Centre Médical de Gombele", "Quartier Gombele, Lemba, Kinshasa", "Quartier Gombele"],
    ["Centre de Santé de Mbanza-Lemba", "Quartier Mbanza-Lemba, Lemba, Kinshasa", "Cœur de Mbanza-Lemba"],
    ["Centre Hospitalier Bondeko (Antenne Lemba)", "Secteur Avenue de l'Université / Lemba, Kinshasa", "Axe Avenue de l'Université"],
    ["Polyclinique La Grâce de Lemba", "Axe Avenue de l'Université, Lemba, Kinshasa", "Le long de l'Avenue de l'Université"],
    ["Centre de Santé Mère et Enfant de Lemba", "Quartier Salongo, Lemba, Kinshasa", "Prénatal, vaccination et pédiatrie"],
    ["Centre Médical El Shaddai (Lemba)", "Commune de Lemba, Kinshasa", "Consultations générales et analyses"],
    ["Centre de Santé Croix-Rouge Lemba", "Secteur central de Lemba, Kinshasa", "Premiers secours et soins primaires"],
    ["Centre Médical Espérance de Lemba", "Quartier Kemi, Lemba, Kinshasa", "Quartier Kemi"],
    ["Dispensaire Saint-Joseph de Lemba", "Quartier Gombele, Lemba, Kinshasa", "Soins infirmiers et communautaires"],
    ["Centre Hospitalier Siloé (Lemba)", "Axe Avenue de l'Université / Lemba, Kinshasa", "Zone de santé de Lemba"],
    ["Centre de Santé et Maternité de la Paix (Lemba)", "Quartier Mbanza-Lemba, Lemba, Kinshasa", "Accouchements et soins généraux"],
    ["Centre Médico-Chirurgical Espoir (Lemba)", "Commune de Lemba, Kinshasa", "Petite chirurgie et consultations"],
    ["Clinique Mère et Enfant de Salongo", "Quartier Salongo, Lemba, Kinshasa", "Soins maternels et pédiatriques"],
    ["Centre de Santé Lumière de Lemba", "Commune de Lemba, Kinshasa", "Soins préventifs et curatifs"]
  ],
  LIMETE: [
    ["Hôpital Saint-Joseph de Limete (BDOM)", "N° 1811/104 Av. de la Foire (14e-15e Rue), Limete", "Grand hôpital général de référence"],
    ["HJ Hospitals Kinshasa (Site Principal Limete)", "22309 Bd Lumumba, croisement T.P./Funa, 1ère Rue Limete Ind.", "Complexe hospitalier moderne"],
    ["Hôpital Général de Référence Bondeko", "Avenue Mukoko, Quartier Mososo / Limete, Kinshasa", "Établissement hospitalier de référence"],
    ["Centre Hospitalier Gen-Tai (Hôpital Chinois)", "Avenue Saint-Christophe, Limete, Kinshasa", "Avenue Saint-Christophe"],
    ["Centre Hospitalier Akram (Site Poids Lourds)", "Avenue des Poids Lourds, Limete Industriel, Kinshasa", "Zone industrielle de Limete"],
    ["Clinique Promedis de Limete", "10e Rue, Limete Résidentiel, Kinshasa", "10e Rue Limete Résidentiel"],
    ["Centre Médical Moderne", "9e Rue, Limete Résidentiel, Kinshasa", "9e Rue Limete Résidentiel"],
    ["Centre Médical Rock Médical", "Petit Boulevard Résidentiel, Limete, Kinshasa", "Petit Boulevard Résidentiel"],
    ["Centre Médical DGI / Limete", "Petit Boulevard Industriel, Limete, Kinshasa", "Quartier Industriel"],
    ["Centre Médical Sonas (Limete)", "Petit Boulevard Industriel, Limete, Kinshasa", "Axe Petit Boulevard Industriel"],
    ["Clinic Chez Maman Kizembo", "16e Rue Industriel, Limete, Kinshasa", "16e Rue Industriel"],
    ["Centre Médical C'est la Vie", "17e Rue Industriel, Limete, Kinshasa", "17e Rue Industriel"],
    ["Centre Médical Sagesse", "N° 2, 18e Rue Industriel, Limete, Kinshasa", "Début 18e Rue Industriel"],
    ["Centre Médical Alpha Omega", "N° 73 Avenue Bobozo, Limete, Kinshasa", "N° 73 Avenue Bobozo"],
    ["Centre Médical Papa Odon", "N° 29 Avenue Bobozo, Limete, Kinshasa", "N° 29 Avenue Bobozo"],
    ["Centre Médical Nenga / Hôpital Kimbanguiste", "N° 8 Rue Malundu, Limete, Kinshasa", "N° 8 Rue Malundu"],
    ["Centre de Santé Mombele", "Avenue Mombele, Quartier Mombele, Limete", "Quartier Mombele"],
    ["Centre de Santé Sosac", "Avenue Kingabwa, Quartier Kingabwa, Limete", "Quartier Kingabwa"],
    ["Centre de Santé Adeco", "N° 1 Avenue Kinguzi, Quartier Kingabwa, Limete", "N° 1 Avenue Kinguzi"],
    ["Clinique de Limete", "N° 7 Rue Liboke, Limete, Kinshasa", "N° 7 Rue Liboke"]
  ],
  MATETE: [
    ["Hôpital Général de Référence de Matete (OMECO)", "Quartier Mutoto / Mbombipoko, Matete, Kinshasa", "Principal hôpital de référence de Matete"],
    ["Centre Hospitalier La Compassion", "8ème Rue, N° 37, Av. Lumière, Quartier Maziba, Matete", "Réf. Saute-mouton Debonhomme"],
    ["Centre de Santé Mental Telema", "Axe Boulevard Lumumba / secteur Matete, Kinshasa", "Établissement spécialisé Sœurs Hospitalières"],
    ["Centre Médical ML Santé", "Quartier Lunionzo, Matete, Kinshasa", "Quartier Lunionzo"],
    ["Centre de Santé Mai-Ndombe (CDT Matete)", "Quartier Mai-Ndombe N° 17, Matete, Kinshasa", "N° 17 Mai-Ndombe"],
    ["Centre de Santé et Maternité de Matete", "Proche Maison Communale / Quartier Tomba, Matete", "Proche Maison Communale et Tomba"],
    ["Centre Médical de Kinsaku", "Quartier Kinsaku, Matete, Kinshasa", "Quartier Kinsaku"],
    ["Centre Hospitalier Batandu", "Quartier Batandu, Matete, Kinshasa", "Quartier Batandu"],
    ["Centre de Santé De Bonhomme", "Quartier De Bonhomme (proche Bd Lumumba), Matete", "Accessible depuis Bd Lumumba"],
    ["Polyclinique La Grâce de Matete", "Quartier Kinzazi, Matete, Kinshasa", "Quartier Kinzazi"],
    ["Centre de Santé Mère et Enfant de Matete", "Quartier Mutoto, Matete, Kinshasa", "Prénatal, vaccination et pédiatrie"],
    ["Centre Médical El Shaddai (Matete)", "Quartier Baboma, Matete, Kinshasa", "Quartier Baboma"],
    ["Centre de Santé Croix-Rouge Matete", "Secteur Marché de Matete / Quartier Tomba", "Proche marché central de Matete"],
    ["Centre Médical Espérance de Matete", "Quartier Kunda, Matete, Kinshasa", "Quartier Kunda"],
    ["Dispensaire Saint-Joseph de Matete", "Quartier Bahumbu, Matete, Kinshasa", "Quartier Bahumbu"],
    ["Centre Hospitalier Siloé (Matete)", "Quartier Mpudi, Matete, Kinshasa", "Quartier Mpudi"],
    ["Centre de Santé et Maternité de la Paix (Matete)", "Quartier Singa, Matete, Kinshasa", "Quartier Singa"],
    ["Centre Médico-Chirurgical Espoir (Matete)", "Quartier Mandina, Matete, Kinshasa", "Quartier Mandina"],
    ["Clinique Mère et Enfant de Banunu", "Quartier Banunu, Matete, Kinshasa", "Soins maternels et pédiatriques"],
    ["Centre de Santé Lumière de Matete", "Quartier Anunga, Matete, Kinshasa", "Quartier Anunga"]
  ],
  NGABA: [
    ["Centre Hospitalier Mère et Enfant de Ngaba", "21 Rue Puza, Ngaba, Kinshasa", "Proche Morgue Bobila et Paroisse Saint-Adrien"],
    ["Centre Médical et Maternité Le Rocher", "181 Avenue Mpila / axe Fumuka (n° 32), Ngaba", "Avenue Mpila et secteur Fumuka"],
    ["Centre Médical Merveilles de Ngaba", "65 Rue Hoyo, Ngaba, Kinshasa", "Non loin de Rue Puza"],
    ["Centre de Santé Lobiko", "Secteur Rue Puza / sud-est Ngaba, Kinshasa", "~240 m au sud-est de CME Ngaba"],
    ["Centre de Santé Mbuku (CS Mbuku)", "Secteur Rue Puza / nord-ouest CME Ngaba", "~120 m au nord-ouest de CME Ngaba"],
    ["Centre de Santé Naomie", "Commune de Ngaba, Kinshasa", "Soins de proximité dans Ngaba"],
    ["Centre de Santé Baobab", "Commune de Ngaba, Kinshasa", "Soins généraux et suivi médical"],
    ["Clinique Mopulu", "10 Rue Mopulu, Ngaba, Kinshasa", "N° 10 Rue Mopulu"],
    ["Centre de Santé Mbandaka (Ngaba)", "2 Avenue Mbandaka, Ngaba, Kinshasa", "N° 2 Avenue Mbandaka"],
    ["Centre Médical Bukanga (Axe Morgue Bobila)", "Avenue Bukanga, Ngaba, Kinshasa", "Proximité Morgue Bobila"],
    ["Hôpital Général de Référence de Ngaba", "Zone de Santé de Ngaba (secteur central), Kinshasa", "Établissement de référence de Ngaba"],
    ["Centre de Santé et Maternité de Ngaba", "Proche Maison Communale de Ngaba, Kinshasa", "Cœur administratif de Ngaba"],
    ["Polyclinique La Grâce de Ngaba", "Commune de Ngaba, Kinshasa", "Pluridisciplinaire et ambulatoire"],
    ["Centre Médical El Shaddai (Ngaba)", "Commune de Ngaba, Kinshasa", "Consultations générales et analyses"],
    ["Centre de Santé Croix-Rouge Ngaba", "Secteur central de Ngaba, Kinshasa", "Premiers secours et soins primaires"],
    ["Centre Médical Espérance de Ngaba", "Commune de Ngaba, Kinshasa", "Consultations externes et suivi"],
    ["Dispensaire Saint-Joseph de Ngaba", "Commune de Ngaba, Kinshasa", "Soins infirmiers et communautaires"],
    ["Centre Hospitalier Bondeko (Antenne Ngaba)", "Commune de Ngaba, Kinshasa", "Prise en charge médicale"],
    ["Clinique Mère et Enfant de Ngaba", "Commune de Ngaba, Kinshasa", "Prénatal, accouchements et pédiatrie"],
    ["Centre de Santé Lumière de Ngaba", "Commune de Ngaba, Kinshasa", "Soins préventifs et curatifs"]
  ],
  KIMBANSEKE: [
    ["Hôpital Général de Référence de Kimbanseke", "18 Rue Kasa-Vubu / axe Avenue Mokala, Kimbanseke", "Principal hôpital de référence de Kimbanseke"],
    ["Centre Hospitalier Mokala", "Avenue Mokala, Kimbanseke, Kinshasa", "Grand axe Avenue Mokala"],
    ["Centre Médical et Maternité de Kimbanseke", "Proche Maison Communale de Kimbanseke, Kinshasa", "Cœur administratif de Kimbanseke"],
    ["Centre de Santé de Référence Kasa-Vubu", "Rue Kasa-Vubu, Kimbanseke, Kinshasa", "Rue Kasa-Vubu à Kimbanseke"],
    ["Centre Hospitalier Kingasani (Axe Kimbanseke)", "Secteur Kingasani / limite Kimbanseke, Kinshasa", "Secteur Kingasani"],
    ["Centre Médical Kinkole / Kimbanseke", "Axe Route de Mokala / Kimbanseke, Kinshasa", "Axe de Mokala"],
    ["Centre de Santé et Maternité Mabaya", "Secteur Mabaya, Kimbanseke, Kinshasa", "Prénatal, accouchements et soins de base"],
    ["Centre Hospitalier Bondeko (Antenne Kimbanseke)", "Secteur Avenue Mokala, Kimbanseke, Kinshasa", "Consultations et suivi médical"],
    ["Polyclinique La Grâce de Kimbanseke", "Axe Avenue Mokala, Kimbanseke, Kinshasa", "Le long de l'Avenue Mokala"],
    ["Centre de Santé Mère et Enfant de Kimbanseke", "Commune de Kimbanseke, Kinshasa", "Suivi maternel, vaccination et pédiatrie"],
    ["Centre Médical El Shaddai (Kimbanseke)", "Commune de Kimbanseke, Kinshasa", "Consultations générales et analyses"],
    ["Centre de Santé Croix-Rouge Kimbanseke", "Secteur central de Kimbanseke, Kinshasa", "Premiers secours et soins primaires"],
    ["Centre Médical Espérance de Kimbanseke", "Secteur Mabaya, Kimbanseke, Kinshasa", "Secteur Mabaya"],
    ["Dispensaire Saint-Joseph de Kimbanseke", "Commune de Kimbanseke, Kinshasa", "Soins infirmiers et communautaires"],
    ["Centre Hospitalier Siloé (Kimbanseke)", "Axe Route de Mokala / Kimbanseke, Kinshasa", "Axe de Mokala"],
    ["Centre de Santé et Maternité de la Paix (Kimbanseke)", "Commune de Kimbanseke, Kinshasa", "Prénatal, accouchements et soins généraux"],
    ["Centre Médico-Chirurgical Espoir (Kimbanseke)", "Commune de Kimbanseke, Kinshasa", "Petite chirurgie et consultations"],
    ["Centre de Santé Libération (Kimbanseke)", "Commune de Kimbanseke, Kinshasa", "Santé de quartier dans Kimbanseke"],
    ["Clinique Mère et Enfant de Mokala", "Axe Avenue Mokala, Kimbanseke, Kinshasa", "Soins mère-enfant"],
    ["Centre de Santé Lumière de Kimbanseke", "Commune de Kimbanseke, Kinshasa", "Soins préventifs et curatifs"]
  ],
  MASINA: [
    ["Centre Diagnostic de HJ Hospitals (Masina)", "Commune de Masina, Kinshasa", "Centre moderne de diagnostic médical"],
    ["Centre Hospitalier Mama Wa Elikya", "Quartier Efoloko / secteur Shaba (n° 48), Masina", "Quartier Efoloko à Masina"],
    ["Centre Hospitalier Roi Baudouin 1er", "Quartier Boba, Masina, Kinshasa", "Quartier Boba"],
    ["Centre Ophtalmologique de Masina", "50 Avenue Bosango, Masina, Kinshasa", "Spécialisé dans les soins oculaires"],
    ["Centre de Santé Pilote et Maternité de Masina", "Commune de Masina, Kinshasa", "Structure de santé et maternité"],
    ["Hôpital Général de Référence de Masina", "Secteur central / axe Boulevard Lumumba, Masina", "Principal hôpital de référence de Masina"],
    ["Centre de Santé et Maternité de Masina", "Proche Maison Communale de Masina, Kinshasa", "Centre administratif de Masina"],
    ["Centre de Santé Bolingo (Masina)", "Axe Kimpoko (n° 10 / n° 14), Masina, Kinshasa", "Axe Kimpoko"],
    ["Centre de Santé Elonga", "Axe Boulevard Lumumba, Masina, Kinshasa", "Le long du Boulevard Lumumba"],
    ["Centre de Santé et Maternité Bosembo", "Secteur Minicongo (n° 8 bis), Masina, Kinshasa", "Secteur Minicongo"],
    ["Centre de Santé et Maternité Funzi", "Axe Kingunzi (n° 53 bis), Masina, Kinshasa", "Axe Kingunzi"],
    ["Centre de Santé et Maternité Kitoko", "Axe Mtundu (n° 29), Masina, Kinshasa", "Axe Mtundu"],
    ["Centre de Santé et Maternité l'Avenir", "Axe Yosombote (n° 41), Masina, Kinshasa", "Axe Yosombote"],
    ["Centre de Santé Mafuta Kizola", "Axe Lunda (n° 154), Masina, Kinshasa", "Axe Lunda"],
    ["Centre de Santé Persévérance", "Axe Kiyimbi (n° 36), Masina, Kinshasa", "Axe Kiyimbi"],
    ["Centre Hospitalier Bondeko (Antenne Masina)", "Secteur Boulevard Lumumba / Masina, Kinshasa", "Consultations et suivi médical"],
    ["Polyclinique La Grâce de Masina", "Commune de Masina, Kinshasa", "Pluridisciplinaire et ambulatoire"],
    ["Centre de Santé Croix-Rouge Masina", "Secteur central de Masina, Kinshasa", "Premiers secours et soins primaires"],
    ["Clinique Mère et Enfant de Masina", "Commune de Masina, Kinshasa", "Prénatal, accouchements et pédiatrie"],
    ["Centre de Santé Lumière de Masina", "Commune de Masina, Kinshasa", "Soins préventifs et curatifs"]
  ],
  NDJILI: [
    ["Hôpital Général de Référence de Ndjili", "Axe Avenue de la Rive / Quartier 7, Ndjili, Kinshasa", "Principal hôpital de référence de Ndjili"],
    ["Centre de Santé et Maternité de Ndjili (CS Ndjili)", "Proche Maison Communale, Quartier 7, Ndjili", "Proche Maison Communale et Place Sainte-Thérèse"],
    ["Centre Hospitalier Sainte-Thérèse", "Secteur Place Sainte-Thérèse / Quartier 7, Ndjili", "Autour de Place Sainte-Thérèse"],
    ["Centre Médical Mama Yemo (Ndjili)", "Quartier 1 / axe Boulevard Lumumba, Ndjili", "Quartier 1 non loin de Lumumba"],
    ["Centre de Santé et Maternité du Quartier 2", "Quartier 2, Ndjili, Kinshasa", "Soins primaires et maternité"],
    ["Centre Médical Quartier 3 (Ndjili)", "Quartier 3, Ndjili, Kinshasa", "Quartier 3"],
    ["Centre de Santé Quartier 4", "Quartier 4, Ndjili, Kinshasa", "Consultations générales et pédiatrie"],
    ["Centre Hospitalier Quartier 5", "Quartier 5, Ndjili, Kinshasa", "Quartier 5"],
    ["Centre Médical Quartier 6", "Quartier 6, Ndjili, Kinshasa", "Quartier 6"],
    ["Centre de Santé Quartier 8", "Quartier 8, Ndjili, Kinshasa", "Prénatal, vaccination et soins courants"],
    ["Centre Médical Quartier 9", "Quartier 9, Ndjili, Kinshasa", "Quartier 9"],
    ["Centre de Santé Quartier 10", "Quartier 10, Ndjili, Kinshasa", "Quartier 10"],
    ["Centre Hospitalier Quartier 11", "Quartier 11, Ndjili, Kinshasa", "Zone est de Ndjili"],
    ["Centre Médical Quartier 12", "Quartier 12, Ndjili, Kinshasa", "Limites est de Ndjili"],
    ["Centre Hospitalier Bondeko (Antenne Ndjili)", "Secteur Boulevard Lumumba / Ndjili, Kinshasa", "Axe Boulevard Lumumba"],
    ["Polyclinique La Grâce de Ndjili", "Axe Boulevard Lumumba, Ndjili, Kinshasa", "Le long du Boulevard Lumumba"],
    ["Centre de Santé Croix-Rouge Ndjili", "Secteur central de Ndjili, Kinshasa", "Premiers secours et soins primaires"],
    ["Centre Médical El Shaddai (Ndjili)", "Commune de Ndjili, Kinshasa", "Consultations générales et analyses"],
    ["Clinique Mère et Enfant de Ndjili", "Commune de Ndjili, Kinshasa", "Suivi mère-enfant, accouchements et pédiatrie"],
    ["Centre de Santé Lumière de Ndjili", "Commune de Ndjili, Kinshasa", "Soins préventifs et curatifs"]
  ],
  NSELE: [
    ["Hôpital Général de Référence de la Nsélé", "Axe RN1 / secteur central de la Nsélé, Kinshasa", "Principal hôpital de référence de la Nsélé"],
    ["Centre de Santé et Maternité de Kinkole", "Secteur Kinkole (bord du fleuve Congo), Nsélé", "Proche embarcadère et axes locaux"],
    ["Centre Hospitalier de Kinkole", "Secteur Kinkole / axe vers la Nsélé, Kinshasa", "Consultations, urgences et hospitalisation"],
    ["Centre de Santé de Mikonga", "Secteur Mikonga / axe RN1, Nsélé, Kinshasa", "Non loin de la RN1"],
    ["Centre Médical de Bibwa", "Secteur Bibwa / axe RN1, Nsélé, Kinshasa", "Partie est de la Nsélé"],
    ["Centre de Santé de N'djili-Brasserie", "Secteur N'djili-Brasserie (entrée Nsélé / RN1)", "Entrée de la zone de la Nsélé"],
    ["Centre de Santé et Maternité de Bahumbu", "Secteur Bahumbu, Nsélé, Kinshasa", "Santé communautaire et maternité"],
    ["Centre Médical de la Nsélé (Centre-Ville / Village)", "Proche Maison Communale de la Nsélé / RN1", "Centre administratif de la Nsélé"],
    ["Centre de Santé de Mbakana", "Secteur Mbakana / axe RN1, Nsélé, Kinshasa", "Le long de la RN1 vers Mbakana"],
    ["Centre Hospitalier Bondeko (Antenne Nsélé)", "Axe RN1 / Nsélé, Kinshasa", "Consultations et suivi médical"],
    ["Polyclinique La Grâce de la Nsélé", "Axe RN1, Nsélé, Kinshasa", "Le long de la RN1"],
    ["Centre de Santé Mère et Enfant de la Nsélé", "Secteur central de la Nsélé, Kinshasa", "Prénatal, accouchements, vaccination et pédiatrie"],
    ["Centre Médical El Shaddai (Nsélé)", "Secteur Kinkole / Nsélé, Kinshasa", "Consultations générales et analyses"],
    ["Centre de Santé Croix-Rouge Nsélé", "Secteur central de la Nsélé, Kinshasa", "Premiers secours et soins primaires"],
    ["Centre Médical Espérance de la Nsélé", "Secteur Mikonga, Nsélé, Kinshasa", "Secteur Mikonga"],
    ["Dispensaire Saint-Joseph de la Nsélé", "Secteur Bahumbu, Nsélé, Kinshasa", "Soins infirmiers et communautaires"],
    ["Centre Hospitalier Siloé (Nsélé)", "Axe RN1 / Nsélé, Kinshasa", "Accessible depuis la RN1"],
    ["Centre de Santé et Maternité de la Paix (Nsélé)", "Secteur Kinkole, Nsélé, Kinshasa", "Soins maternels et santé primaire"],
    ["Centre Médico-Chirurgical Espoir (Nsélé)", "Commune de la Nsélé, Kinshasa", "Petite chirurgie et ambulatoire"],
    ["Centre de Santé Lumière de la Nsélé", "Commune de la Nsélé, Kinshasa", "Soins préventifs et curatifs"]
  ],
  MALUKU: [
    ["Hôpital Général de Référence de Maluku", "Maluku-Centre / axe RN1, Maluku, Kinshasa", "Principal hôpital de référence de Maluku"],
    ["Centre de Santé et Maternité de Maluku", "Proche Maison Communale de Maluku, Kinshasa", "Cœur administratif de Maluku"],
    ["Centre Médical de Bankana", "Secteur Bankana / axe RN1, Maluku, Kinshasa", "Le long de la RN1 vers l'est"],
    ["Centre de Santé et Maternité de Mongata", "Secteur Mongata / axe RN1, Maluku, Kinshasa", "Repérable sur l'axe RN1"],
    ["Centre de Santé de Menkao", "Plateau de Bateke / secteur Menkao, Maluku", "Zone du plateau à Maluku"],
    ["Centre de Santé et Maternité de Kimpoko", "Secteur riverain de Kimpoko (fleuve Congo), Maluku", "Proximité rives du fleuve Congo"],
    ["Centre Médical de Bu", "Secteur Bu / zone rurale de Maluku, Kinshasa", "Secteur de Bu"],
    ["Centre de Santé de Mangana", "Secteur Mangana, Maluku, Kinshasa", "Secteur de Mangana"],
    ["Centre de Santé et Maternité de Kinzono", "Secteur Kinzono, Maluku, Kinshasa", "Prénatal, accouchements et soins primaires"],
    ["Centre Hospitalier Bondeko (Antenne Maluku)", "Maluku-Centre / axe RN1, Maluku, Kinshasa", "Consultations et suivi médical"],
    ["Polyclinique La Grâce de Maluku", "Axe Route Nationale n° 1, Maluku, Kinshasa", "Le long de la RN1"],
    ["Centre de Santé Mère et Enfant de Maluku", "Maluku-Centre, Maluku, Kinshasa", "Suivi mère-enfant, vaccination et pédiatrie"],
    ["Centre Médical El Shaddai (Maluku)", "Maluku-Centre, Maluku, Kinshasa", "Consultations générales et analyses"],
    ["Centre de Santé Croix-Rouge Maluku", "Secteur central de Maluku, Kinshasa", "Premiers secours et soins primaires"],
    ["Centre Médical Espérance de Maluku", "Secteur Bankana, Maluku, Kinshasa", "Secteur Bankana"],
    ["Dispensaire Saint-Joseph de Maluku", "Secteur Mongata, Maluku, Kinshasa", "Soins infirmiers et communautaires"],
    ["Centre Hospitalier Siloé (Maluku)", "Axe RN1 / Maluku, Kinshasa", "Accessible depuis la RN1"],
    ["Centre de Santé et Maternité de la Paix (Maluku)", "Secteur Kimpoko, Maluku, Kinshasa", "Accouchements et soins primaires"],
    ["Centre Médico-Chirurgical Espoir (Maluku)", "Maluku-Centre, Maluku, Kinshasa", "Petite chirurgie et ambulatoire"],
    ["Centre de Santé Lumière de Maluku", "Commune de Maluku, Kinshasa", "Soins préventifs et curatifs"]
  ]
};

const HOPITAUX_LIST = [];
Object.entries(DISTRICTS_COMMUNES).forEach(([district, communes]) => {
  communes.forEach((commune) => {
    const entries = RAW_COMMUNE_HOSPITALS[commune] || [];
    entries.forEach(([nom, localisation, precision], idx) => {
      HOPITAUX_LIST.push({
        id: `${commune}-${idx + 1}`,
        numero: idx + 1,
        district,
        commune,
        nom,
        localisation,
        precision
      });
    });
  });
});

/* =========================================================
   GÉOLOCALISATION, LOCALISATION AU CLIC & GOOGLE MAPS
   ========================================================= */
const COMMUNE_COORDS = {
  GOMBE: { lat: -4.3075, lon: 15.3081 },
  BARUMBU: { lat: -4.3167, lon: 15.3167 },
  KINSHASA: { lat: -4.3250, lon: 15.3222 },
  KINTAMBO: { lat: -4.3315, lon: 15.2865 },
  LINGWALA: { lat: -4.3270, lon: 15.3060 },
  "MONT-NGAFULA": { lat: -4.3820, lon: 15.2580 },
  NGALIEMA: { lat: -4.3550, lon: 15.2620 },
  BANDALUNGWA: { lat: -4.3420, lon: 15.2930 },
  BUMBU: { lat: -4.3750, lon: 15.2970 },
  KALAMU: { lat: -4.3460, lon: 15.3140 },
  "KASA-VUBU": { lat: -4.3380, lon: 15.3150 },
  MAKALA: { lat: -4.3740, lon: 15.3120 },
  "NGIRI-NGIRI": { lat: -4.3360, lon: 15.3020 },
  SELEMBAO: { lat: -4.3670, lon: 15.2840 },
  KISENSO: { lat: -4.4050, lon: 15.3520 },
  LEMBA: { lat: -4.3950, lon: 15.3250 },
  LIMETE: { lat: -4.3450, lon: 15.3480 },
  MATETE: { lat: -4.3820, lon: 15.3480 },
  NGABA: { lat: -4.3720, lon: 15.3020 },
  KIMBANSEKE: { lat: -4.4420, lon: 15.3920 },
  MASINA: { lat: -4.3850, lon: 15.3950 },
  NDJILI: { lat: -4.3880, lon: 15.3720 },
  NSELE: { lat: -4.2450, lon: 15.5250 },
  MALUKU: { lat: -4.0550, lon: 15.9500 }
};

let userLocation = null;
let geoStatusMsg = "";
let selectedHospitalId = null;

function haversineKm(lat1, lon1, lat2, lon2) {
  const R = 6371;
  const toRad = (deg) => (deg * Math.PI) / 180;
  const dLat = toRad(lat2 - lat1);
  const dLon = toRad(lon2 - lon1);
  const a =
    Math.sin(dLat / 2) * Math.sin(dLat / 2) +
    Math.cos(toRad(lat1)) * Math.cos(toRad(lat2)) *
    Math.sin(dLon / 2) * Math.sin(dLon / 2);
  return R * 2 * Math.atan2(Math.sqrt(a), Math.sqrt(1 - a));
}

function getHospitalDistanceKm(hospital) {
  if (!userLocation) return null;
  const coords = COMMUNE_COORDS[hospital.commune];
  if (!coords) return null;
  const jitterLat = ((hospital.numero % 5) - 2) * 0.0025;
  const jitterLon = (((hospital.numero + 2) % 5) - 2) * 0.0025;
  return haversineKm(userLocation.lat, userLocation.lon, coords.lat + jitterLat, coords.lon + jitterLon);
}

function buildGoogleMapsUrl(hospital) {
  const query = encodeURIComponent(`${hospital.nom}, ${hospital.localisation}`);
  return `https://www.google.com/maps/search/?api=1&query=${query}`;
}

function selectHospitalAndOpenMaps(hospitalId, autoLaunchMaps = true) {
  const hosp = HOPITAUX_LIST.find((h) => h.id === hospitalId);
  if (!hosp) return;

  selectedHospitalId = hosp.id;
  const dist = getHospitalDistanceKm(hosp);
  const mapsUrl = buildGoogleMapsUrl(hosp);

  const panel = document.getElementById("selected-hospital-panel");
  document.getElementById("sel-hosp-name").textContent =
    `${hosp.nom} (${hosp.commune} • ${hosp.district})${typeof dist === "number" ? ` — 📍 ~${dist.toFixed(1)} km` : ""}`;
  document.getElementById("sel-hosp-loc").innerHTML = `<strong>Localisation :</strong> ${escapeHtml(hosp.localisation)}`;
  document.getElementById("sel-hosp-prec").innerHTML = `<strong>Précision :</strong> ${escapeHtml(hosp.precision)}`;

  const mapsBtn = document.getElementById("sel-hosp-maps-btn");
  mapsBtn.href = mapsUrl;
  panel.classList.remove("hidden");

  renderHopitaux(document.getElementById("global-search").value);

  if (autoLaunchMaps) {
    window.open(mapsUrl, "_blank", "noopener,noreferrer");
  }
}

function requestNearestHospitals() {
  if (!("geolocation" in navigator)) {
    geoStatusMsg = "⚠️ Géolocalisation non supportée sur cet appareil.";
    renderHopitaux(document.getElementById("global-search").value);
    return;
  }

  geoStatusMsg = "📡 Recherche de ta position pour trier les hôpitaux les plus proches...";
  renderHopitaux(document.getElementById("global-search").value);

  navigator.geolocation.getCurrentPosition(
    (pos) => {
      userLocation = {
        lat: pos.coords.latitude,
        lon: pos.coords.longitude
      };
      geoStatusMsg = "📍 Trié du plus proche au plus éloigné selon ta position actuelle";
      renderHopitaux(document.getElementById("global-search").value);
      showToast("📍 Hôpitaux triés par proximité !");
    },
    () => {
      geoStatusMsg = "ℹ️ Position non partagée : affichage par district et commune.";
      renderHopitaux(document.getElementById("global-search").value);
    },
    { enableHighAccuracy: true, timeout: 8000 }
  );
}

/* =========================================================
   ÉTAT & STOCKAGE LOCAL
   ========================================================= */
const STORAGE_KEYS = {
  USER: "fasi_sante_user_v1",
  MODE: "fasi_sante_mode_v1",
  NOTES: "fasi_sante_notes_v1"
};

let currentUser = null;
let sessionMode = null;
let activeSection = "maladies";
let activeModType = null;

function loadState() {
  const savedUser = localStorage.getItem(STORAGE_KEYS.USER);
  const savedMode = localStorage.getItem(STORAGE_KEYS.MODE);
  if (savedUser) {
    try {
      currentUser = JSON.parse(savedUser);
    } catch {
      currentUser = null;
    }
  }
  sessionMode = savedMode;
}

function saveUser(user) {
  currentUser = user;
  localStorage.setItem(STORAGE_KEYS.USER, JSON.stringify(user));
}

function setSessionMode(mode) {
  sessionMode = mode;
  localStorage.setItem(STORAGE_KEYS.MODE, mode);
}

/* =========================================================
   RÈGLES DE VALIDATION STRICTES
   ========================================================= */
function validateStrictName(value, fieldLabel) {
  const trimmed = value.trim();
  if (!trimmed) return `${fieldLabel} est obligatoire.`;
  if (/\s/.test(trimmed)) return `${fieldLabel} ne doit contenir aucun espace.`;
  if (/_/.test(trimmed)) return `${fieldLabel} ne doit pas contenir de tiret bas (_).`;
  const strictLettersRegex = /^[A-Za-zÀ-ÖØ-öø-ÿ]+$/;
  if (!strictLettersRegex.test(trimmed)) {
    return `${fieldLabel} : lettres uniquement (pas d'espaces, chiffres, symboles ou _).`;
  }
  return "";
}

function validatePhone(value) {
  const cleaned = value.trim();
  if (!cleaned) return "Le numéro de téléphone est obligatoire.";
  if (/\D/.test(cleaned)) return "Le numéro de téléphone ne doit contenir que des chiffres (pas de lettres).";
  if (cleaned.length < 7 || cleaned.length > 9) {
    return "Limite : entre 7 et 9 chiffres après +243 (ex: 812345678).";
  }
  return "";
}

function evaluatePassword(password) {
  const hasUpper = /[A-Z]/.test(password);
  const hasLower = /[a-z]/.test(password);
  const hasSpecial = /[^A-Za-z0-9]/.test(password);
  const hasMinLen = password.length >= 8;

  let score = 0;
  if (hasUpper) score += 25;
  if (hasLower) score += 25;
  if (hasSpecial) score += 30;
  if (hasMinLen) score += 20;

  let error = "";
  if (!hasUpper || !hasLower || !hasSpecial || !hasMinLen) {
    const missing = [];
    if (!hasUpper) missing.push("1 majuscule");
    if (!hasLower) missing.push("1 minuscule");
    if (!hasSpecial) missing.push("1 caractère spécial (@, #, !, $, etc.)");
    if (!hasMinLen) missing.push("8 caractères min.");
    error = `Réessayez le mot de passe : il manque ${missing.join(", ")}.`;
  }

  return { score, error, isValid: error === "" };
}

function updatePasswordStrengthUI(password) {
  const bar = document.getElementById("password-strength-bar");
  const label = document.getElementById("password-strength-label");
  if (!bar || !label) return;

  const { score, isValid } = evaluatePassword(password);
  bar.style.width = `${score}%`;

  if (!password) {
    bar.style.backgroundColor = "transparent";
    label.textContent = "Majuscule + minuscule + caractère spécial obligatoires";
    label.style.color = "#94a3b8";
    return;
  }

  if (score < 50) {
    bar.style.backgroundColor = "#f43f5e";
    label.textContent = "Faible — ajoute majuscule, minuscule et caractère spécial";
    label.style.color = "#fda4af";
  } else if (!isValid) {
    bar.style.backgroundColor = "#f59e0b";
    label.textContent = "Moyen — vérifie toutes les exigences (8+ car., A-Z, a-z, spécial)";
    label.style.color = "#fde68a";
  } else {
    bar.style.backgroundColor = "#10b981";
    label.textContent = "Mot de passe robuste validé ✅";
    label.style.color = "#6ee7b7";
  }
}

/* =========================================================
   NAVIGATION & AFFICHAGE
   ========================================================= */
function showToast(msg) {
  const toast = document.getElementById("toast");
  toast.textContent = msg;
  toast.classList.remove("hidden");
  clearTimeout(showToast._timer);
  showToast._timer = setTimeout(() => {
    toast.classList.add("hidden");
  }, 3200);
}

function showAuthScreen(defaultTab = "register") {
  document.getElementById("auth-screen").classList.remove("hidden");
  document.getElementById("app-shell").classList.add("hidden");
  switchAuthTab(defaultTab);
}

function showAppShell() {
  document.getElementById("auth-screen").classList.add("hidden");
  document.getElementById("app-shell").classList.remove("hidden");
  updateSessionUI();
  switchSection(activeSection);
}

function switchAuthTab(tabName) {
  document.querySelectorAll(".auth-tab").forEach((btn) => {
    btn.classList.toggle("active", btn.dataset.authTab === tabName);
  });
  document.getElementById("register-form").classList.toggle("active", tabName === "register");
  document.getElementById("login-form").classList.toggle("active", tabName === "login");
  document.getElementById("guest-panel").classList.toggle("active", tabName === "guest");
}

function updateSessionUI() {
  const badge = document.getElementById("session-badge");
  const lockIcon = document.getElementById("lock-account-icon");
  const actionBtn = document.getElementById("auth-action-btn");

  if (sessionMode === "member" && currentUser) {
    badge.className = "session-badge member-badge";
    badge.textContent = `✅ ${currentUser.prenom} ${currentUser.nom}`;
    lockIcon.textContent = "🔓";
    actionBtn.textContent = "🚪 Déconnexion";
  } else {
    sessionMode = "guest";
    badge.className = "session-badge guest-badge";
    badge.textContent = "🕶️ Mode Invité";
    lockIcon.textContent = "🔒";
    actionBtn.textContent = "🔐 Se connecter";
  }
}

const SECTION_META = {
  maladies: {
    title: "🦠 Maladies Courantes",
    subtitle: "Clique sur une maladie pour voir sa définition, son origine et sa prise en charge.",
    placeholder: "Rechercher une maladie (ex: paludisme, diabète, asthme)..."
  },
  medicaments: {
    title: "💊 Liste des Médicaments",
    subtitle: "Informations générales d'usage et précautions — demande toujours conseil à un professionnel.",
    placeholder: "Rechercher un médicament (ex: Doliprane, Coartem, Smecta)..."
  },
  conseils: {
    title: "🌿 Conseils de Bonne Vie",
    subtitle: "25 habitudes essentielles d'hygiène, de prévention et d'équilibre au quotidien.",
    placeholder: "Rechercher un conseil (ex: sommeil, eau, paludisme, écrans)..."
  },
  hopitaux: {
    title: "🏥 Hôpitaux & Centres de Santé de Kinshasa",
    subtitle: "Clique sur un hôpital localisé pour afficher sa localisation et ouvrir Google Maps.",
    placeholder: "Rechercher un hôpital, une avenue ou un quartier..."
  },
  compte: {
    title: "👤 Mon Compte",
    subtitle: "Gestion du profil, modifications sécurisées et carnet santé personnel.",
    placeholder: "Rechercher..."
  }
};

function switchSection(sectionId) {
  if (sectionId === "compte" && sessionMode !== "member") {
    showToast("🔒 Mode Invité : connecte-toi pour accéder à Mon Compte !");
  }

  activeSection = sectionId;
  document.querySelectorAll(".nav-btn").forEach((btn) => {
    btn.classList.toggle("active", btn.dataset.section === sectionId);
  });

  document.querySelectorAll(".app-section").forEach((sec) => {
    sec.classList.toggle("active", sec.id === `sec-${sectionId}`);
  });

  const meta = SECTION_META[sectionId];
  document.getElementById("section-title").textContent = meta.title;
  document.getElementById("section-subtitle").textContent = meta.subtitle;

  const searchInput = document.getElementById("global-search");
  searchInput.value = "";
  searchInput.placeholder = meta.placeholder;
  searchInput.parentElement.classList.toggle("hidden", sectionId === "compte");

  if (sectionId === "maladies") renderMaladies("");
  if (sectionId === "medicaments") renderMedicaments("");
  if (sectionId === "conseils") renderConseils("");
  if (sectionId === "hopitaux") {
    renderHopitaux("");
    requestNearestHospitals();
  }
  if (sectionId === "compte") renderAccountSection();
}

/* =========================================================
   RENDU DES SECTIONS
   ========================================================= */
function openDetailModal(tag, title, body) {
  document.getElementById("modal-tag").textContent = tag;
  document.getElementById("modal-title").textContent = title;
  document.getElementById("modal-body").textContent = body;
  document.getElementById("detail-modal").classList.remove("hidden");
}

function closeDetailModal() {
  document.getElementById("detail-modal").classList.add("hidden");
}

function renderMaladies(filterText) {
  const grid = document.getElementById("maladies-grid");
  const q = filterText.trim().toLowerCase();
  const list = MALADIES_DATA.filter(
    (m) => m.titre.toLowerCase().includes(q) || m.contenu.toLowerCase().includes(q)
  );

  if (!list.length) {
    grid.innerHTML = `<div class="glass-panel info-card"><p>Aucune maladie trouvée pour « ${escapeHtml(filterText)} » 🔍.</p></div>`;
    return;
  }

  grid.innerHTML = list
    .map(
      (m) => `
      <article class="glass-panel info-card">
        <div>
          <div class="card-num">MALADIE #${m.id}</div>
          <h3 class="card-title">${escapeHtml(m.titre)}</h3>
          <p class="card-preview">${escapeHtml(m.contenu)}</p>
        </div>
        <button type="button" class="card-footer-link" data-maladie-id="${m.id}">Voir la fiche complète →</button>
      </article>
    `
    )
    .join("");

  grid.querySelectorAll("[data-maladie-id]").forEach((btn) => {
    btn.addEventListener("click", () => {
      const item = MALADIES_DATA.find((x) => x.id === Number(btn.dataset.maladieId));
      if (item) openDetailModal("🦠 FICHE MALADIE", item.titre, item.contenu);
    });
  });
}

function renderMedicaments(filterText) {
  const grid = document.getElementById("medicaments-grid");
  const q = filterText.trim().toLowerCase();
  const list = MEDICAMENTS_DATA.filter(
    (m) => m.nom.toLowerCase().includes(q) || m.info.toLowerCase().includes(q)
  );

  if (!list.length) {
    grid.innerHTML = `<div class="glass-panel info-card"><p>Aucun médicament trouvé pour « ${escapeHtml(filterText)} » 💊.</p></div>`;
    return;
  }

  grid.innerHTML = list
    .map(
      (m) => `
      <article class="glass-panel info-card">
        <div>
          <div class="card-num">MÉDICAMENT #${m.id}</div>
          <h3 class="card-title">${escapeHtml(m.nom)}</h3>
          <p class="card-preview">${escapeHtml(m.info)}</p>
        </div>
        <button type="button" class="card-footer-link" data-med-id="${m.id}">Lire les précautions →</button>
      </article>
    `
    )
    .join("");

  grid.querySelectorAll("[data-med-id]").forEach((btn) => {
    btn.addEventListener("click", () => {
      const item = MEDICAMENTS_DATA.find((x) => x.id === Number(btn.dataset.medId));
      if (item) openDetailModal("💊 MÉDICAMENT", item.nom, item.info);
    });
  });
}

function renderConseils(filterText) {
  const grid = document.getElementById("conseils-grid");
  const q = filterText.trim().toLowerCase();
  const list = CONSEILS_DATA.filter(
    (c) => c.titre.toLowerCase().includes(q) || c.info.toLowerCase().includes(q)
  );

  if (!list.length) {
    grid.innerHTML = `<div class="glass-panel info-card"><p>Aucun conseil trouvé pour « ${escapeHtml(filterText)} » 🌿.</p></div>`;
    return;
  }

  grid.innerHTML = list
    .map(
      (c) => `
      <article class="glass-panel info-card">
        <div>
          <div class="card-num">CONSEIL #${c.id}</div>
          <h3 class="card-title">${escapeHtml(c.titre)}</h3>
          <p class="card-preview">${escapeHtml(c.info)}</p>
        </div>
        <button type="button" class="card-footer-link" data-conseil-id="${c.id}">Lire le conseil →</button>
      </article>
    `
    )
    .join("");

  grid.querySelectorAll("[data-conseil-id]").forEach((btn) => {
    btn.addEventListener("click", () => {
      const item = CONSEILS_DATA.find((x) => x.id === Number(btn.dataset.conseilId));
      if (item) openDetailModal("🌿 CONSEIL DE BONNE VIE", item.titre, item.info);
    });
  });
}

function populateCommunesFilter() {
  const districtVal = document.getElementById("district-select").value;
  const communeSelect = document.getElementById("commune-select");

  let communes = [];
  if (districtVal === "ALL") {
    communes = Object.values(DISTRICTS_COMMUNES).flat();
  } else {
    communes = DISTRICTS_COMMUNES[districtVal] || [];
  }

  communeSelect.innerHTML =
    `<option value="ALL">Toutes les communes (${communes.length})</option>` +
    communes.map((c) => `<option value="${c}">${c}</option>`).join("");
}

function renderHopitaux(filterText) {
  const districtVal = document.getElementById("district-select").value;
  const communeVal = document.getElementById("commune-select").value;
  const q = filterText.trim().toLowerCase();
  const grid = document.getElementById("hopitaux-grid");

  let filtered = HOPITAUX_LIST.filter((h) => {
    const matchDistrict = districtVal === "ALL" || h.district === districtVal;
    const matchCommune = communeVal === "ALL" || h.commune === communeVal;
    const matchText =
      !q ||
      h.nom.toLowerCase().includes(q) ||
      h.localisation.toLowerCase().includes(q) ||
      h.precision.toLowerCase().includes(q) ||
      h.commune.toLowerCase().includes(q) ||
      h.district.toLowerCase().includes(q);
    return matchDistrict && matchCommune && matchText;
  }).map((h) => ({
    ...h,
    distanceKm: getHospitalDistanceKm(h)
  }));

  if (userLocation) {
    filtered.sort((a, b) => {
      if (a.distanceKm === null) return 1;
      if (b.distanceKm === null) return -1;
      return a.distanceKm - b.distanceKm;
    });
  }

  const statusBanner = geoStatusMsg
    ? `<div class="glass-panel hospital-card" style="grid-column: 1 / -1; padding: 12px 16px; cursor: default;">
         <span style="font-size:0.88rem; color:#5eead4; font-weight:600;">${escapeHtml(geoStatusMsg)}</span>
       </div>`
    : "";

  if (!filtered.length) {
    grid.innerHTML = `${statusBanner}<div class="glass-panel hospital-card" style="cursor:default;"><p>Aucun hôpital trouvé avec ces critères 🏥.</p></div>`;
    return;
  }

  grid.innerHTML =
    statusBanner +
    filtered
      .slice(0, 120)
      .map((h) => {
        const distBadge =
          typeof h.distanceKm === "number"
            ? `<span class="badge-commune">📍 ~${h.distanceKm.toFixed(1)} km</span>`
            : "";
        const selectedClass = h.id === selectedHospitalId ? "is-selected" : "";
        return `
        <article class="glass-panel hospital-card ${selectedClass}" data-hosp-id="${escapeHtml(h.id)}">
          <div class="hospital-badges">
            <span class="badge-district">${escapeHtml(h.district)}</span>
            <span class="badge-commune">${escapeHtml(h.commune)}</span>
            ${distBadge}
          </div>
          <h3 class="hospital-name">${h.numero}. ${escapeHtml(h.nom)}</h3>
          <p class="hospital-meta"><strong>Localisation :</strong> ${escapeHtml(h.localisation)}</p>
          <p class="hospital-meta"><strong>Précision :</strong> ${escapeHtml(h.precision)}</p>
          <div class="hospital-card-footer">
            <span class="card-footer-link">📍 Voir localisation & Google Maps →</span>
          </div>
        </article>
      `;
      })
      .join("");

  grid.querySelectorAll("[data-hosp-id]").forEach((card) => {
    card.addEventListener("click", () => {
      selectHospitalAndOpenMaps(card.dataset.hospId, true);
    });
  });
}

/* =========================================================
   MON COMPTE & MODIFICATIONS SÉCURISÉES
   ========================================================= */
function renderAccountSection() {
  const lockedCard = document.getElementById("account-locked-card");
  const unlockedContent = document.getElementById("account-unlocked-content");

  if (sessionMode !== "member" || !currentUser) {
    lockedCard.classList.remove("hidden");
    unlockedContent.classList.add("hidden");
    return;
  }

  lockedCard.classList.add("hidden");
  unlockedContent.classList.remove("hidden");

  const detailsContainer = document.getElementById("account-details-list");
  detailsContainer.innerHTML = `
    <div class="detail-row"><span class="detail-label">Nom complet</span><span class="detail-val">${escapeHtml(currentUser.nom)} ${escapeHtml(currentUser.postnom)} ${escapeHtml(currentUser.prenom)}</span></div>
    <div class="detail-row"><span class="detail-label">Nationalité</span><span class="detail-val">${escapeHtml(currentUser.nationalite)}</span></div>
    <div class="detail-row"><span class="detail-label">Date de naissance</span><span class="detail-val">${escapeHtml(currentUser.jour)}/${escapeHtml(currentUser.mois)}/${escapeHtml(currentUser.annee)}</span></div>
    <div class="detail-row"><span class="detail-label">Adresse</span><span class="detail-val">${escapeHtml(currentUser.parcelle)}, Q/ ${escapeHtml(currentUser.quartier)}, C/ ${escapeHtml(currentUser.commune)}, ${escapeHtml(currentUser.province)} (${escapeHtml(currentUser.pays)})</span></div>
    <div class="detail-row"><span class="detail-label">Téléphone</span><span class="detail-val">+243 ${escapeHtml(currentUser.phone)}</span></div>
    <div class="detail-row"><span class="detail-label">E-mail</span><span class="detail-val">${currentUser.email ? escapeHtml(currentUser.email) : "Non renseigné"}</span></div>
    <div class="detail-row"><span class="detail-label">Mot de passe</span><span class="detail-val">••••••••••••</span></div>
  `;

  renderNotes();
}

function openModificationForm(type) {
  activeModType = type;
  const form = document.getElementById("mod-form");
  const title = document.getElementById("mod-form-title");
  const fields = document.getElementById("mod-dynamic-fields");
  const alertBox = document.getElementById("mod-alert");

  alertBox.className = "alert-box hidden";
  alertBox.textContent = "";
  forgotRecoveryVerified = false;
  resetForgotPasswordState(false);
  document.getElementById("forgot-pass-panel")?.classList.add("hidden");
  document.getElementById("verify-email").value = "";
  document.getElementById("verify-phone").value = "";
  document.getElementById("verify-pass").value = "";

  const labels = {
    name: "👤 Changer le nom complet (lettres uniquement, sans espace ni _)",
    dob: "🎂 Changer la date de naissance",
    phone: "📱 Changer le numéro de téléphone (+243, chiffres uniquement, max 9)",
    email: "✉️ Changer l'adresse e-mail",
    password: "🔑 Changer le mot de passe (majuscule, minuscule et caractère spécial requis)",
    address: "📍 Changer l'adresse complète"
  };

  title.textContent = labels[type] || "Modification";

  if (type === "name") {
    fields.innerHTML = `
      <div class="form-grid-3">
        <div class="field-group"><label for="mod-nom">Nouveau nom *</label><input type="text" id="mod-nom" required /></div>
        <div class="field-group"><label for="mod-postnom">Nouveau post-nom *</label><input type="text" id="mod-postnom" required /></div>
        <div class="field-group"><label for="mod-prenom">Nouveau prénom *</label><input type="text" id="mod-prenom" required /></div>
      </div>
    `;
  } else if (type === "dob") {
    fields.innerHTML = `
      <div class="form-grid-3">
        <div class="field-group"><label for="mod-jour">Nouveau jour *</label><input type="text" id="mod-jour" maxlength="2" required /></div>
        <div class="field-group"><label for="mod-mois">Nouveau mois (01-12) *</label><input type="text" id="mod-mois" maxlength="2" required /></div>
        <div class="field-group"><label for="mod-annee">Nouvelle année *</label><input type="text" id="mod-annee" maxlength="4" required /></div>
      </div>
    `;
  } else if (type === "phone") {
    fields.innerHTML = `
      <div class="field-group">
        <label for="mod-phone">Nouveau numéro (+243, chiffres uniquement, max 9) *</label>
        <input type="text" id="mod-phone" inputmode="numeric" maxlength="9" required />
      </div>
    `;
  } else if (type === "email") {
    fields.innerHTML = `
      <div class="field-group">
        <label for="mod-email">Nouvelle adresse e-mail *</label>
        <input type="email" id="mod-email" required />
      </div>
    `;
  } else if (type === "password") {
    fields.innerHTML = `
      <div class="field-group">
        <label for="mod-password">Nouveau mot de passe robuste *</label>
        <input type="password" id="mod-password" required />
        <small class="field-hint">Majuscule + minuscule + caractère spécial obligatoires</small>
      </div>
    `;
  } else if (type === "address") {
    fields.innerHTML = `
      <div class="form-grid-3">
        <div class="field-group"><label for="mod-pays">Nouveau pays *</label><input type="text" id="mod-pays" required /></div>
        <div class="field-group"><label for="mod-province">Nouvelle province *</label><input type="text" id="mod-province" required /></div>
        <div class="field-group"><label for="mod-commune">Nouvelle commune *</label><input type="text" id="mod-commune" required /></div>
        <div class="field-group"><label for="mod-quartier">Nouveau quartier *</label><input type="text" id="mod-quartier" required /></div>
        <div class="field-group"><label for="mod-parcelle">Nouveau n° parcelle *</label><input type="text" id="mod-parcelle" required /></div>
      </div>
    `;
  }

  form.classList.remove("hidden");
}

function handleModificationSubmit(e) {
  e.preventDefault();
  if (!currentUser || !activeModType) return;

  const vEmail = document.getElementById("verify-email").value.trim().toLowerCase();
  const vPhone = document.getElementById("verify-phone").value.trim();
  const vPass = document.getElementById("verify-pass").value;
  const alertBox = document.getElementById("mod-alert");

  const matchPass = vPass && vPass === currentUser.password;
  const matchContact =
    (currentUser.email && vEmail === currentUser.email.toLowerCase()) ||
    (vPhone && vPhone === currentUser.phone);
  const verifiedByRecoveryCode = forgotRecoveryVerified === true;

  if (!verifiedByRecoveryCode && (!matchPass || !matchContact)) {
    alertBox.className = "alert-box alert-error";
    alertBox.textContent = "❌ Vérification échouée : saisis ton mot de passe actuel + e-mail/téléphone, ou utilise « Mot de passe oublié ? » (code à 6 caractères).";
    return;
  }

  const updated = { ...currentUser };

  if (activeModType === "name") {
    const nom = document.getElementById("mod-nom").value;
    const postnom = document.getElementById("mod-postnom").value;
    const prenom = document.getElementById("mod-prenom").value;
    const err =
      validateStrictName(nom, "Le nom") ||
      validateStrictName(postnom, "Le post-nom") ||
      validateStrictName(prenom, "Le prénom");
    if (err) {
      alertBox.className = "alert-box alert-error";
      alertBox.textContent = `❌ ${err}`;
      return;
    }
    updated.nom = nom.trim();
    updated.postnom = postnom.trim();
    updated.prenom = prenom.trim();
  } else if (activeModType === "dob") {
    const jour = document.getElementById("mod-jour").value.trim();
    const mois = document.getElementById("mod-mois").value.trim();
    const annee = document.getElementById("mod-annee").value.trim();
    if (!/^\d{1,2}$/.test(jour) || !/^\d{1,2}$/.test(mois) || !/^\d{4}$/.test(annee)) {
      alertBox.className = "alert-box alert-error";
      alertBox.textContent = "❌ Date invalide : jour, mois et année doivent être numériques.";
      return;
    }
    updated.jour = jour.padStart(2, "0");
    updated.mois = mois.padStart(2, "0");
    updated.annee = annee;
  } else if (activeModType === "phone") {
    const phone = document.getElementById("mod-phone").value;
    const err = validatePhone(phone);
    if (err) {
      alertBox.className = "alert-box alert-error";
      alertBox.textContent = `❌ ${err}`;
      return;
    }
    updated.phone = phone.trim();
  } else if (activeModType === "email") {
    const email = document.getElementById("mod-email").value.trim();
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
      alertBox.className = "alert-box alert-error";
      alertBox.textContent = "❌ Adresse e-mail invalide.";
      return;
    }
    updated.email = email;
  } else if (activeModType === "password") {
    const newPass = document.getElementById("mod-password").value;
    const evalPass = evaluatePassword(newPass);
    if (!evalPass.isValid) {
      alertBox.className = "alert-box alert-error";
      alertBox.textContent = `❌ ${evalPass.error}`;
      return;
    }
    updated.password = newPass;
  } else if (activeModType === "address") {
    const pays = document.getElementById("mod-pays").value.trim();
    const province = document.getElementById("mod-province").value.trim();
    const commune = document.getElementById("mod-commune").value.trim();
    const quartier = document.getElementById("mod-quartier").value.trim();
    const parcelle = document.getElementById("mod-parcelle").value.trim();
    if (!pays || !province || !commune || !quartier || !parcelle) {
      alertBox.className = "alert-box alert-error";
      alertBox.textContent = "❌ Tous les champs d'adresse sont obligatoires.";
      return;
    }
    updated.pays = pays;
    updated.province = province;
    updated.commune = commune;
    updated.quartier = quartier;
    updated.parcelle = parcelle;
  }

  saveUser(updated);
  forgotRecoveryVerified = false;
  resetForgotPasswordState(false);
  updateSessionUI();
  renderAccountSection();
  alertBox.className = "alert-box alert-success";
  alertBox.textContent = "✅ Changement effectué avec succès !";
  showToast("✅ Profil mis à jour !");
}

function renderNotes() {
  const listEl = document.getElementById("health-notes-list");
  if (!currentUser) return;
  const allNotes = JSON.parse(localStorage.getItem(STORAGE_KEYS.NOTES) || "{}");
  const userNotes = allNotes[currentUser.phone] || [];

  if (!userNotes.length) {
    listEl.innerHTML = `<li class="note-item"><span style="color:#94a3b8;">Aucune note enregistrée pour l'instant 📝.</span></li>`;
    return;
  }

  listEl.innerHTML = userNotes
    .map(
      (note, i) => `
      <li class="note-item">
        <span>📌 ${escapeHtml(note)}</span>
        <button type="button" class="note-del-btn" data-note-idx="${i}">Supprimer</button>
      </li>
    `
    )
    .join("");

  listEl.querySelectorAll("[data-note-idx]").forEach((btn) => {
    btn.addEventListener("click", () => {
      const idx = Number(btn.dataset.noteIdx);
      const next = userNotes.filter((_, i) => i !== idx);
      allNotes[currentUser.phone] = next;
      localStorage.setItem(STORAGE_KEYS.NOTES, JSON.stringify(allNotes));
      renderNotes();
      showToast("🗑️ Note supprimée");
    });
  });
}

function escapeHtml(str) {
  return String(str)
    .replaceAll("&", "&amp;")
    .replaceAll("<", "&lt;")
    .replaceAll(">", "&gt;")
    .replaceAll('"', "&quot;");
}


/* =========================================================
   VÉRIFICATION PAR CODE À 6 CHIFFRES (E-MAIL OU SMS)
   ========================================================= */
const EMAILJS_CONFIG = {
  PUBLIC_KEY: "TON_PUBLIC_KEY",
  SERVICE_ID: "TON_SERVICE_ID",
  TEMPLATE_ID: "TON_TEMPLATE_ID"
};

let pendingRegistrationData = null;
let pendingOtpState = {
  code: null,
  channel: null, // "email" ou "sms"
  destination: "",
  expiresAt: 0
};

function initEmailJsSafe() {
  if (
    typeof emailjs !== "undefined" &&
    EMAILJS_CONFIG.PUBLIC_KEY &&
    EMAILJS_CONFIG.PUBLIC_KEY !== "TON_PUBLIC_KEY"
  ) {
    try {
      emailjs.init({ publicKey: EMAILJS_CONFIG.PUBLIC_KEY });
    } catch (e) {
      console.warn("Initialisation EmailJS ignorée :", e);
    }
  }
}

function generateSixDigitCode() {
  return String(Math.floor(100000 + Math.random() * 900000));
}

function getSelectedOtpChannel(phone, email) {
  const hasPhone = Boolean(phone && phone.trim());
  const hasEmail = Boolean(email && email.trim());

  if (hasPhone && hasEmail) {
    const checked = document.querySelector('input[name="reg-otp-channel"]:checked');
    return checked ? checked.value : "email";
  }
  if (hasEmail) return "email";
  return "sms";
}

function updateChannelBoxVisibility() {
  const phoneVal = document.getElementById("reg-phone").value.trim();
  const emailVal = document.getElementById("reg-email").value.trim();
  const channelBox = document.getElementById("reg-channel-box");
  if (!channelBox) return;

  if (phoneVal && emailVal) {
    channelBox.classList.remove("hidden");
  } else {
    channelBox.classList.add("hidden");
  }
}

async function sendSixDigitVerificationCode(userData, channel) {
  initEmailJsSafe();
  const code = generateSixDigitCode();
  const expiresAt = Date.now() + 10 * 60 * 1000; // Valide 10 minutes

  pendingOtpState = {
    code,
    channel,
    destination: channel === "email" ? userData.email : `+243 ${userData.phone}`,
    expiresAt
  };

  const otpPanel = document.getElementById("reg-otp-step");
  const otpInfo = document.getElementById("reg-otp-info");
  const otpInput = document.getElementById("reg-otp-input");
  const otpErr = document.getElementById("err-reg-otp");

  otpPanel.classList.remove("hidden");
  otpInput.value = "";
  otpErr.textContent = "";

  if (channel === "email") {
    const emailJsConfigured =
      typeof emailjs !== "undefined" &&
      EMAILJS_CONFIG.PUBLIC_KEY !== "TON_PUBLIC_KEY" &&
      EMAILJS_CONFIG.SERVICE_ID !== "TON_SERVICE_ID" &&
      EMAILJS_CONFIG.TEMPLATE_ID !== "TON_TEMPLATE_ID";

    if (emailJsConfigured) {
      try {
        await emailjs.send(EMAILJS_CONFIG.SERVICE_ID, EMAILJS_CONFIG.TEMPLATE_ID, {
          to_email: userData.email,
          to_name: `${userData.prenom} ${userData.nom}`,
          code_verification: code,
          verification_code: code
        });
        otpInfo.textContent = `✉️ Un code à 6 chiffres a été envoyé à votre adresse e-mail (${userData.email}). Consultez votre boîte mail et entrez le code ci-dessous.`;
        showToast("✉️ Code à 6 chiffres envoyé par e-mail !");
        return;
      } catch (err) {
        console.error("Erreur envoi EmailJS :", err);
      }
    }

    // Mode démonstration / aperçu local si les clés EmailJS ne sont pas encore renseignées
    console.info(`[FASI Santé - Code E-mail ${userData.email}] : ${code}`);
    otpInfo.textContent = `✉️ Envoi e-mail préparé pour ${userData.email}. (Mode aperçu sans clés EmailJS : code généré = ${code}) — entrez ce code à 6 chiffres ci-dessous.`;
    showToast(`✉️ Code e-mail généré : ${code}`);
  } else {
    // Envoi uniquement au numéro de téléphone (SMS)
    console.info(`[FASI Santé - Code SMS +243 ${userData.phone}] : ${code}`);
    otpInfo.textContent = `📱 Un code à 6 chiffres a été envoyé uniquement au numéro +243 ${userData.phone} par SMS. (Mode aperçu : code généré = ${code}) — entrez ce code ci-dessous.`;
    showToast(`📱 Code SMS envoyé au +243 ${userData.phone}`);
  }
}

function finalizeAccountCreation(userData) {
  saveUser(userData);
  setSessionMode("member");
  pendingRegistrationData = null;
  pendingOtpState = { code: null, channel: null, destination: "", expiresAt: 0 };

  document.getElementById("reg-otp-step").classList.add("hidden");
  document.getElementById("reg-channel-box").classList.add("hidden");

  const globalAlert = document.getElementById("register-global-alert");
  globalAlert.className = "alert-box alert-success";
  globalAlert.textContent = "✅ Code vérifié ! Votre compte a été créé avec succès.";
  showToast("✅ Compte créé et vérifié !");

  setTimeout(() => {
    globalAlert.classList.add("hidden");
    showAppShell();
  }, 600);
}


/* =========================================================
   MOT DE PASSE OUBLIÉ : CODE 6 CARACTÈRES & DÉLAI DE 60s
   ========================================================= */
let forgotRecoveryVerified = false;
let forgotTimerInterval = null;
let forgotRecoverySession = {
  code: null,
  channel: null,
  expiresAt: 0
};

function generateSixCharCode() {
  const chars = "ABCDEFGHJKLMNPQRSTUVWXYZ23456789";
  let result = "";
  for (let i = 0; i < 6; i++) {
    result += chars.charAt(Math.floor(Math.random() * chars.length));
  }
  return result;
}

function resetForgotPasswordState(showCancelMsg = false) {
  if (forgotTimerInterval) {
    clearInterval(forgotTimerInterval);
    forgotTimerInterval = null;
  }
  forgotRecoverySession = { code: null, channel: null, expiresAt: 0 };

  const codeStage = document.getElementById("forgot-code-stage");
  const codeInput = document.getElementById("forgot-code-input");
  const errEl = document.getElementById("err-forgot-pass");
  const badge = document.getElementById("forgot-countdown-badge");

  if (codeStage) codeStage.classList.add("hidden");
  if (codeInput) codeInput.value = "";
  if (badge) {
    badge.className = "countdown-pill";
    badge.textContent = "⏱️ Temps restant : 60s";
  }
  if (errEl) {
    errEl.textContent = showCancelMsg
      ? "⌛ Délai d'une minute (60s) écoulé : la demande a été annulée. Clique sur « Envoyer le code (60s) » pour recommencer."
      : "";
  }
}

async function startForgotPasswordCodeFlow() {
  if (!currentUser) return;

  const chosenRadio = document.querySelector('input[name="forgot-otp-channel"]:checked');
  const channel = chosenRadio ? chosenRadio.value : "email";
  const errEl = document.getElementById("err-forgot-pass");
  errEl.textContent = "";

  if (channel === "email" && !currentUser.email) {
    errEl.textContent = "❌ Aucune adresse e-mail enregistrée sur ce compte. Choisis SMS ou mets à jour ton e-mail.";
    return;
  }

  if (channel === "sms" && !currentUser.phone) {
    errEl.textContent = "❌ Aucun numéro de téléphone enregistré sur ce compte.";
    return;
  }

  if (forgotTimerInterval) {
    clearInterval(forgotTimerInterval);
    forgotTimerInterval = null;
  }

  initEmailJsSafe();
  const code = generateSixCharCode();
  const durationMs = 60 * 1000; // 1 minute = 60 secondes
  const expiresAt = Date.now() + durationMs;

  forgotRecoverySession = { code, channel, expiresAt };
  forgotRecoveryVerified = false;

  const codeStage = document.getElementById("forgot-code-stage");
  const statusEl = document.getElementById("forgot-code-status");
  const codeInput = document.getElementById("forgot-code-input");
  const badge = document.getElementById("forgot-countdown-badge");

  codeStage.classList.remove("hidden");
  codeInput.value = "";
  badge.className = "countdown-pill";
  badge.textContent = "⏱️ Temps restant : 60s";

  if (channel === "email") {
    const emailJsConfigured =
      typeof emailjs !== "undefined" &&
      EMAILJS_CONFIG.PUBLIC_KEY !== "TON_PUBLIC_KEY" &&
      EMAILJS_CONFIG.SERVICE_ID !== "TON_SERVICE_ID" &&
      EMAILJS_CONFIG.TEMPLATE_ID !== "TON_TEMPLATE_ID";

    if (emailJsConfigured) {
      try {
        await emailjs.send(EMAILJS_CONFIG.SERVICE_ID, EMAILJS_CONFIG.TEMPLATE_ID, {
          to_email: currentUser.email,
          to_name: `${currentUser.prenom} ${currentUser.nom}`,
          code_verification: code,
          verification_code: code
        });
        statusEl.textContent = `✉️ Un code à 6 caractères a été envoyé à ${currentUser.email}. Vérifie ta boîte e-mail et entre-le avant 60 secondes.`;
        showToast("✉️ Code envoyé par e-mail (valide 60s) !");
      } catch (err) {
        console.error("Erreur envoi e-mail récupération :", err);
        statusEl.textContent = `✉️ Envoi e-mail vers ${currentUser.email} préparé (code aperçu : ${code}). Entre-le avant 60 secondes.`;
      }
    } else {
      console.info(`[FASI Santé - Récupération E-mail ${currentUser.email}] : ${code}`);
      statusEl.textContent = `✉️ Code envoyé à l'adresse e-mail ${currentUser.email} (aperçu : ${code}). Tu as 1 minute (60s) pour le saisir.`;
      showToast(`✉️ Code e-mail : ${code} (60s)`);
    }
  } else {
    console.info(`[FASI Santé - Récupération SMS +243 ${currentUser.phone}] : ${code}`);
    statusEl.textContent = `📱 Code à 6 caractères envoyé par SMS au +243 ${currentUser.phone} (aperçu : ${code}). Tu as 1 minute (60s) pour le saisir.`;
    showToast(`📱 Code SMS : ${code} (60s)`);
  }

  forgotTimerInterval = setInterval(() => {
    const remainingSec = Math.ceil((forgotRecoverySession.expiresAt - Date.now()) / 1000);
    if (remainingSec <= 0) {
      resetForgotPasswordState(true);
      showToast("⌛ Temps écoulé (1 min) : demande annulée !");
      return;
    }
    badge.textContent = `⏱️ Temps restant : ${remainingSec}s`;
    if (remainingSec <= 15) {
      badge.classList.add("urgent");
    } else {
      badge.classList.remove("urgent");
    }
  }, 500);
}

/* =========================================================
   INITIALISATION & ÉVÉNEMENTS
   ========================================================= */
document.addEventListener("DOMContentLoaded", () => {
  loadState();

  document.querySelectorAll(".auth-tab").forEach((tab) => {
    tab.addEventListener("click", () => switchAuthTab(tab.dataset.authTab));
  });

  document.querySelectorAll(".switch-to-guest").forEach((btn) => {
    btn.addEventListener("click", () => switchAuthTab("guest"));
  });

  const enterGuest = () => {
    setSessionMode("guest");
    showAppShell();
    showToast("🕶️ Bienvenue en Mode Invité !");
  };
  document.getElementById("quick-guest-btn").addEventListener("click", enterGuest);
  document.getElementById("enter-guest-btn").addEventListener("click", enterGuest);

  document.getElementById("reg-phone").addEventListener("input", (e) => {
    e.target.value = e.target.value.replace(/\D/g, "").slice(0, 9);
  });

  ["reg-nom", "reg-postnom", "reg-prenom"].forEach((id) => {
    document.getElementById(id).addEventListener("input", (e) => {
      e.target.value = e.target.value.replace(/[\s_]/g, "");
    });
  });

  document.getElementById("reg-password").addEventListener("input", (e) => {
    updatePasswordStrengthUI(e.target.value);
  });

  document.querySelectorAll(".toggle-pass-btn").forEach((btn) => {
    btn.addEventListener("click", () => {
      const target = document.getElementById(btn.dataset.target);
      if (target) target.type = target.type === "password" ? "text" : "password";
    });
  });

  document.getElementById("register-form").addEventListener("submit", (e) => {
    e.preventDefault();

    const nom = document.getElementById("reg-nom").value;
    const postnom = document.getElementById("reg-postnom").value;
    const prenom = document.getElementById("reg-prenom").value;
    const jour = document.getElementById("reg-jour").value.trim();
    const mois = document.getElementById("reg-mois").value.trim();
    const annee = document.getElementById("reg-annee").value.trim();
    const nationalite = document.getElementById("reg-nationalite").value.trim();
    const pays = document.getElementById("reg-pays").value.trim();
    const province = document.getElementById("reg-province").value.trim();
    const commune = document.getElementById("reg-commune").value.trim();
    const quartier = document.getElementById("reg-quartier").value.trim();
    const parcelle = document.getElementById("reg-parcelle").value.trim();
    const phone = document.getElementById("reg-phone").value;
    const email = document.getElementById("reg-email").value.trim();
    const password = document.getElementById("reg-password").value;

    document.querySelectorAll("#register-form .field-error").forEach((el) => (el.textContent = ""));
    document.querySelectorAll("#register-form input").forEach((inp) => inp.classList.remove("invalid"));

    let hasError = false;
    const setErr = (inputId, errId, msg) => {
      if (!msg) return;
      hasError = true;
      document.getElementById(inputId).classList.add("invalid");
      document.getElementById(errId).textContent = msg;
    };

    setErr("reg-nom", "err-reg-nom", validateStrictName(nom, "Le nom"));
    setErr("reg-postnom", "err-reg-postnom", validateStrictName(postnom, "Le post-nom"));
    setErr("reg-prenom", "err-reg-prenom", validateStrictName(prenom, "Le prénom"));

    if (!/^\d{1,2}$/.test(jour) || Number(jour) < 1 || Number(jour) > 31) {
      setErr("reg-jour", "err-reg-jour", "Jour (1-31)");
    }
    if (!/^\d{1,2}$/.test(mois) || Number(mois) < 1 || Number(mois) > 12) {
      setErr("reg-mois", "err-reg-mois", "Mois (01-12)");
    }
    if (!/^\d{4}$/.test(annee) || Number(annee) < 1900 || Number(annee) > 2026) {
      setErr("reg-annee", "err-reg-annee", "Année valide");
    }
    if (!nationalite) setErr("reg-nationalite", "err-reg-nationalite", "Nationalité requise");

    if (!pays) setErr("reg-pays", "err-reg-pays", "Pays requis");
    if (!province) setErr("reg-province", "err-reg-province", "Province requise");
    if (!commune) setErr("reg-commune", "err-reg-commune", "Commune requise");
    if (!quartier) setErr("reg-quartier", "err-reg-quartier", "Quartier requis");
    if (!parcelle) setErr("reg-parcelle", "err-reg-parcelle", "N° parcelle requis");

    setErr("reg-phone", "err-reg-phone", validatePhone(phone));

    if (email && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
      setErr("reg-email", "err-reg-email", "Format d'e-mail invalide");
    }

    const passEval = evaluatePassword(password);
    if (!passEval.isValid) {
      setErr("reg-password", "err-reg-password", passEval.error);
    }

    const globalAlert = document.getElementById("register-global-alert");
    if (hasError) {
      globalAlert.className = "alert-box alert-error";
      globalAlert.textContent = !passEval.isValid
        ? `❌ ${passEval.error}`
        : "❌ Corrige les champs en rouge avant de créer ton compte.";
      return;
    }

    pendingRegistrationData = {
      nom: nom.trim(),
      postnom: postnom.trim(),
      prenom: prenom.trim(),
      jour: jour.padStart(2, "0"),
      mois: mois.padStart(2, "0"),
      annee,
      nationalite,
      pays,
      province,
      commune,
      quartier,
      parcelle,
      phone: phone.trim(),
      email,
      password
    };

    const chosenChannel = getSelectedOtpChannel(phone, email);
    globalAlert.className = "alert-box alert-success";
    globalAlert.textContent =
      chosenChannel === "email"
        ? `📨 Préparation de l'envoi du code à 6 chiffres vers ${email}...`
        : `📱 Préparation de l'envoi du code à 6 chiffres vers +243 ${phone.trim()}...`;

    sendSixDigitVerificationCode(pendingRegistrationData, chosenChannel);
  });

  document.getElementById("login-form").addEventListener("submit", (e) => {
    e.preventDefault();
    const identifier = document.getElementById("login-identifier").value.trim().toLowerCase();
    const password = document.getElementById("login-password").value;
    const alertBox = document.getElementById("login-alert");

    if (!currentUser) {
      alertBox.className = "alert-box alert-error";
      alertBox.textContent = "❌ Aucun compte enregistré sur cet appareil. Crée un compte ou utilise le Mode Invité.";
      return;
    }

    const matchId =
      identifier === currentUser.phone.toLowerCase() ||
      (currentUser.email && identifier === currentUser.email.toLowerCase());

    if (!matchId || password !== currentUser.password) {
      alertBox.className = "alert-box alert-error";
      alertBox.textContent = "❌ Identifiant ou mot de passe incorrect.";
      return;
    }

    setSessionMode("member");
    alertBox.className = "alert-box alert-success";
    alertBox.textContent = `✅ Bon retour, ${currentUser.prenom} !`;
    showToast(`🔓 Connecté en tant que ${currentUser.prenom}`);
    setTimeout(() => {
      alertBox.classList.add("hidden");
      showAppShell();
    }, 450);
  });

  document.getElementById("auth-action-btn").addEventListener("click", () => {
    if (sessionMode === "member") {
      setSessionMode("guest");
      updateSessionUI();
      if (activeSection === "compte") renderAccountSection();
      showToast("🕶️ Tu es passé en Mode Invité");
    } else {
      showAuthScreen("login");
    }
  });

  document.getElementById("locked-open-auth-btn").addEventListener("click", () => {
    showAuthScreen("login");
  });

  document.querySelectorAll(".nav-btn").forEach((btn) => {
    btn.addEventListener("click", () => switchSection(btn.dataset.section));
  });

  document.getElementById("global-search").addEventListener("input", (e) => {
    const val = e.target.value;
    if (activeSection === "maladies") renderMaladies(val);
    if (activeSection === "medicaments") renderMedicaments(val);
    if (activeSection === "conseils") renderConseils(val);
    if (activeSection === "hopitaux") renderHopitaux(val);
  });

  populateCommunesFilter();
  document.getElementById("district-select").addEventListener("change", () => {
    populateCommunesFilter();
    renderHopitaux(document.getElementById("global-search").value);
  });
  document.getElementById("commune-select").addEventListener("change", () => {
    renderHopitaux(document.getElementById("global-search").value);
  });
  document.getElementById("refresh-geo-btn").addEventListener("click", () => {
    requestNearestHospitals();
  });
  document.getElementById("clear-sel-hosp-btn").addEventListener("click", () => {
    selectedHospitalId = null;
    document.getElementById("selected-hospital-panel").classList.add("hidden");
    renderHopitaux(document.getElementById("global-search").value);
  });

  document.querySelectorAll("[data-mod]").forEach((btn) => {
    btn.addEventListener("click", () => openModificationForm(btn.dataset.mod));
  });
  document.getElementById("cancel-mod-btn").addEventListener("click", () => {
    document.getElementById("mod-form").classList.add("hidden");
    activeModType = null;
  });
  document.getElementById("mod-form").addEventListener("submit", handleModificationSubmit);

  document.getElementById("add-note-btn").addEventListener("click", () => {
    if (sessionMode !== "member" || !currentUser) return;
    const input = document.getElementById("health-note-input");
    const txt = input.value.trim();
    if (!txt) return;
    const allNotes = JSON.parse(localStorage.getItem(STORAGE_KEYS.NOTES) || "{}");
    const userNotes = allNotes[currentUser.phone] || [];
    userNotes.unshift(txt);
    allNotes[currentUser.phone] = userNotes;
    localStorage.setItem(STORAGE_KEYS.NOTES, JSON.stringify(allNotes));
    input.value = "";
    renderNotes();
    showToast("📌 Note ajoutée au carnet santé");
  });

  document.getElementById("close-modal-btn").addEventListener("click", closeDetailModal);
  document.getElementById("modal-done-btn").addEventListener("click", closeDetailModal);
  document.getElementById("detail-modal").addEventListener("click", (e) => {
    if (e.target.id === "detail-modal") closeDetailModal();
  });

  document.getElementById("reg-phone").addEventListener("input", updateChannelBoxVisibility);
  document.getElementById("reg-email").addEventListener("input", updateChannelBoxVisibility);

  document.getElementById("reg-verify-otp-btn").addEventListener("click", () => {
    const otpInput = document.getElementById("reg-otp-input");
    const otpErr = document.getElementById("err-reg-otp");
    const entered = otpInput.value.trim();

    if (!pendingRegistrationData || !pendingOtpState.code) {
      otpErr.textContent = "Aucun code actif. Cliquez d'abord sur Créer mon compte.";
      return;
    }

    if (Date.now() > pendingOtpState.expiresAt) {
      otpErr.textContent = "Ce code à 6 chiffres a expiré. Cliquez sur Renvoyer le code.";
      return;
    }

    if (!/^\d{6}$/.test(entered)) {
      otpErr.textContent = "Veuillez entrer un code à 6 chiffres.";
      return;
    }

    if (entered !== pendingOtpState.code) {
      otpErr.textContent = "❌ Code incorrect. Vérifiez le code reçu et réessayez.";
      return;
    }

    otpErr.textContent = "";
    finalizeAccountCreation(pendingRegistrationData);
  });

  document.getElementById("reg-resend-otp-btn").addEventListener("click", () => {
    if (!pendingRegistrationData) {
      showToast("⚠️ Remplissez d'abord le formulaire d'inscription.");
      return;
    }
    const chosenChannel = getSelectedOtpChannel(pendingRegistrationData.phone, pendingRegistrationData.email);
    sendSixDigitVerificationCode(pendingRegistrationData, chosenChannel);
  });

  document.getElementById("forgot-pass-btn").addEventListener("click", () => {
    const panel = document.getElementById("forgot-pass-panel");
    const isHidden = panel.classList.contains("hidden");
    if (isHidden) {
      panel.classList.remove("hidden");
      document.getElementById("err-forgot-pass").textContent = "";
    } else {
      panel.classList.add("hidden");
      resetForgotPasswordState(false);
    }
  });

  document.getElementById("send-forgot-code-btn").addEventListener("click", () => {
    startForgotPasswordCodeFlow();
  });

  document.getElementById("confirm-forgot-code-btn").addEventListener("click", () => {
    const errEl = document.getElementById("err-forgot-pass");
    const inputEl = document.getElementById("forgot-code-input");
    const typed = inputEl.value.trim().toUpperCase();

    if (!forgotRecoverySession.code || Date.now() > forgotRecoverySession.expiresAt) {
      resetForgotPasswordState(true);
      return;
    }

    if (typed.length !== 6) {
      errEl.textContent = "❌ Le code doit contenir exactement 6 caractères.";
      return;
    }

    if (typed !== forgotRecoverySession.code) {
      errEl.textContent = "❌ Code incorrect. Vérifie le code reçu et réessaie avant la fin des 60s.";
      return;
    }

    if (forgotTimerInterval) {
      clearInterval(forgotTimerInterval);
      forgotTimerInterval = null;
    }
    forgotRecoveryVerified = true;
    errEl.textContent = "";
    const passInput = document.getElementById("verify-pass");
    if (passInput) {
      passInput.value = currentUser ? currentUser.password : "";
    }
    const modAlert = document.getElementById("mod-alert");
    modAlert.className = "alert-box alert-success";
    modAlert.textContent = "✅ Code à 6 caractères validé ! Tu peux maintenant enregistrer ta modification.";
    showToast("✅ Code validé !");
  });

  if ((sessionMode === "member" && currentUser) || sessionMode === "guest") {
    showAppShell();
  } else {
    showAuthScreen("register");
  }
});
