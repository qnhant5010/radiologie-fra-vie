/// <reference path="./types.d.ts" />
// @ts-check

/** @type {VocabularyTerm[]} */
const vocabularyTerms = [
    { category: 'Thorax', french: 'Épanchement pleural cloisonné', vietnamese: 'Tràn dịch màng phổi có vách ngăn', example: "Présence d'un épanchement pleural cloisonné de moyenne abondance." },
    { category: 'Thorax', french: 'Condensation alvéolaire', vietnamese: 'Đông đặc phế nang', example: 'Foyer de condensation alvéolaire du lobe inférieur droit.' },
    { category: 'Thorax', french: 'Verre dépoli', vietnamese: 'Hình kính mờ', example: 'Plages en verre dépoli bilatérales à prédominance basale.' },
    { category: 'Thorax', french: 'Atélectasie passive', vietnamese: 'Xẹp phổi thụ động do chèn ép', example: "Atélectasie passive du parenchyme pulmonaire adjacent à l'épanchement." },
    { category: 'Abdomen', french: 'Coulée ganglionnaire rétropéritonéale', vietnamese: 'Chuỗi hạch sau phúc mạc', example: "Présence d'une coulée ganglionnaire latéro-aortique." },
    { category: 'Abdomen', french: 'Infiltration de la graisse', vietnamese: 'Thâm nhiễm mô mỡ', example: 'Infiltration de la graisse périlésionnelle.' },
    { category: 'Abdomen', french: 'Lésion hypodense', vietnamese: 'Tổn thương giảm tỷ trọng', example: 'Formation hépatique hypodense après injection.' },
    { category: 'Rachis', french: 'Spondylodiscite infectieuse', vietnamese: 'Viêm đĩa đệm – đốt sống nhiễm khuẩn', example: "Remaniements discovertébraux évocateurs d'une spondylodiscite infectieuse." },
    { category: 'Rachis', french: 'Érosion des plateaux vertébraux', vietnamese: 'Bào mòn mâm tận đốt sống', example: 'Érosions irrégulières des plateaux vertébraux adjacents.' },
    { category: 'Rachis', french: 'Collection épidurale', vietnamese: 'Ổ dịch ngoài màng cứng', example: "Recherche d'une éventuelle collection épidurale." },
    { category: 'Neuro', french: 'Effacement des sillons corticaux', vietnamese: 'Xóa các rãnh vỏ não', example: 'Effacement diffus des sillons corticaux.' },
    { category: 'Général', french: 'Prise de contraste', vietnamese: 'Ngấm thuốc cản quang', example: 'Rehaussement après injection de produit de contraste.' },
    { category: 'Général', french: 'En faveur de', vietnamese: 'Hướng đến, gợi ý chẩn đoán', example: "Aspect en faveur d'un processus infectieux." },
    { category: 'Général', french: 'Sans caractère spécifique', vietnamese: 'Không có đặc điểm đặc hiệu', example: 'Quelques adénopathies de petite taille, sans caractère spécifique.' },

    // IRM du rachis lombaire – lexique ajouté à partir des cas pédagogiques étudiés.
    { category: 'Rachis lombaire', french: 'Discopathie dégénérative', vietnamese: 'Thoái hóa đĩa đệm', example: 'Discopathie dégénérative étagée, prédominant en L4-L5 et L5-S1.' },
    { category: 'Rachis lombaire', french: 'Déshydratation discale', vietnamese: 'Mất nước đĩa đệm', example: 'Hypersignal T2 discal diminué en rapport avec une déshydratation discale.' },
    { category: 'Rachis lombaire', french: 'Pincement discal', vietnamese: 'Hẹp khe đĩa đệm', example: 'Pincement discal marqué en L5-S1.' },
    { category: 'Rachis lombaire', french: 'Débord discal circonférentiel', vietnamese: 'Phình đĩa đệm lan tỏa chu vi', example: 'Débord discal circonférentiel sans conflit radiculaire évident.' },
    { category: 'Rachis lombaire', french: 'Protrusion discale', vietnamese: 'Lồi đĩa đệm khu trú', example: 'Protrusion discale médiane venant au contact du sac dural.' },
    { category: 'Rachis lombaire', french: 'Extrusion discale', vietnamese: 'Thoát vị đĩa đệm dạng extrusion', example: 'Extrusion discale avec migration caudale dans le canal rachidien.' },
    { category: 'Rachis lombaire', french: 'Migration caudale', vietnamese: 'Di trú xuống dưới', example: 'Fragment discal avec migration caudale sur environ 9 mm.' },
    { category: 'Rachis lombaire', french: 'Conflit disco-radiculaire', vietnamese: 'Xung đột đĩa đệm – rễ thần kinh', example: 'Conflit disco-radiculaire avec la racine S1 gauche dans le récessus latéral.' },
    { category: 'Rachis lombaire', french: 'Contact radiculaire', vietnamese: 'Tiếp xúc với rễ thần kinh', example: 'Le débord discal vient au contact de la racine L5, sans déplacement évident.' },
    { category: 'Rachis lombaire', french: 'Refoulement radiculaire', vietnamese: 'Đẩy lệch rễ thần kinh', example: 'La hernie refoule la racine S1 au niveau de son émergence durale.' },
    { category: 'Rachis lombaire', french: 'Sténose canalaire', vietnamese: 'Hẹp ống sống', example: 'Sténose canalaire constitutionnelle et dégénérative.' },
    { category: 'Rachis lombaire', french: 'Récessus latéral', vietnamese: 'Ngách bên ống sống', example: 'Réduction du calibre des récessus latéraux au contact des racines traversantes.' },
    { category: 'Rachis lombaire', french: 'Sténose foraminale', vietnamese: 'Hẹp lỗ liên hợp', example: 'Sténose foraminale bilatérale, prédominant à droite.' },
    { category: 'Rachis lombaire', french: 'Classification de Schizas', vietnamese: 'Phân độ hẹp ống sống theo Schizas', example: 'Sténose canalaire sévère de grade D selon la classification de Schizas.' },
    { category: 'Rachis lombaire', french: 'Arthrose interapophysaire postérieure', vietnamese: 'Thoái hóa khớp liên mỏm sau', example: 'Arthrose interapophysaire postérieure bilatérale, prédominant en L4-L5.' },
    { category: 'Rachis lombaire', french: 'Hypertrophie du ligament jaune', vietnamese: 'Phì đại dây chằng vàng', example: 'Hypertrophie des ligaments jaunes participant au rétrécissement canalaire.' },
    { category: 'Rachis lombaire', french: 'Remaniements Modic de type 1', vietnamese: 'Biến đổi Modic type 1 (phù viêm)', example: 'Remaniements inflammatoires des plateaux adjacents de type Modic 1.' },
    { category: 'Rachis lombaire', french: 'Remaniements Modic de type 2', vietnamese: 'Biến đổi Modic type 2 (thoái hóa mỡ)', example: 'Remaniements graisseux des plateaux vertébraux de type Modic 2.' },
    { category: 'Rachis lombaire', french: 'Antélisthésis', vietnamese: 'Trượt đốt sống ra trước', example: 'Discret antélisthésis de L5 sur S1.' },
    { category: 'Rachis lombaire', french: 'Rétrolisthésis', vietnamese: 'Trượt đốt sống ra sau', example: 'Rétrolisthésis de faible grade de L5 sur S1.' },
    { category: 'Rachis lombaire', french: 'Lyse isthmique', vietnamese: 'Khuyết eo cung sau đốt sống', example: 'Lyse isthmique bilatérale de L5.' },
    { category: 'Rachis lombaire', french: 'Vertèbre transitionnelle', vietnamese: 'Đốt sống chuyển tiếp thắt lưng – cùng', example: 'Vertèbre transitionnelle avec sacralisation partielle de la dernière vertèbre lombaire.' },
    { category: 'Rachis lombaire', french: 'Cône médullaire', vietnamese: 'Nón tủy', example: 'Cône médullaire de terminaison habituelle en regard de L1.' },
    { category: 'Rachis lombaire', french: 'Fibrose épidurale', vietnamese: 'Xơ hóa ngoài màng cứng sau phẫu thuật', example: 'Discret rehaussement épidural au contact du site opératoire, pouvant correspondre à une fibrose.' },
    { category: 'Rachis lombaire', french: 'Infiltration graisseuse musculaire', vietnamese: 'Thâm nhiễm mỡ cơ cạnh sống', example: 'Infiltration graisseuse modérée des muscles paravertébraux.' },
];

/** @type {ReportTemplates} */
const reportTemplates = [
    {
        region: 'Thorax',
        context: 'Normal',
        content: `SCANNER THORACIQUE

Technique : Acquisition volumique thoracique [avec/sans] injection de produit de contraste iodé.

Résultats :
Absence de foyer de condensation pulmonaire.
Absence d'épanchement pleural ou péricardique.
Absence d'adénopathie médiastinale significative.

Conclusion :
Absence d'anomalie thoracique significative décelable sur cet examen.`,
    },
    {
        region: 'Thorax',
        context: 'Pathologique – exemple infectieux',
        content: `SCANNER THORACIQUE

Technique : Acquisition volumique après injection de produit de contraste iodé, au temps adapté à l'indication.

Résultats :
Épanchement pleural cloisonné de topographie [à préciser], associé à un épaississement et un rehaussement des feuillets pleuraux.
Condensation parenchymateuse adjacente [à préciser].

Conclusion :
Aspect pouvant évoquer un processus infectieux pleuro-pulmonaire, à confronter aux données clinico-biologiques.`
    },
    {
        region: 'Abdomen – Pelvis',
        context: 'Normal',
        content: `SCANNER ABDOMINO-PELVIEN

Technique : Acquisition volumique abdomino-pelvienne [avec/sans] injection de produit de contraste iodé.

Résultats :
Foie de morphologie et de densité habituelles.
Pas de dilatation des voies biliaires.
Pancréas, rate, surrénales et reins sans anomalie significative décelable.
Absence d'épanchement péritonéal.

Conclusion :
Pas d'anomalie abdomino-pelvienne significative.`,
    },
    {
        region: 'Abdomen – Pelvis',
        context: 'Pathologique – exemple infectieux',
        content: `SCANNER ABDOMINO-PELVIEN

Technique : Acquisition volumique après injection de produit de contraste iodé.

Résultats :
Description des anomalies en précisant leur siège, dimensions, densité et rehaussement.
Recherche d'une infiltration de la graisse, d'une collection et d'adénopathies.

Conclusion :
Synthèse des anomalies observées et orientation diagnostique à confronter au contexte clinico-biologique.`
    },
    {
        region: 'Rachis cervical et dorsal',
        context: 'Normal',
        content: `SCANNER DU RACHIS CERVICAL ET DORSAL

Technique : Acquisition volumique avec reconstructions multiplanaires en fenêtres osseuses et parties molles.

Résultats :
Respect des hauteurs somatiques vertébrales.
Alignement des structures osseuses conservé.
Absence de lésion osseuse focale suspecte décelable.

Conclusion :
Pas d'anomalie osseuse significative décelable au scanner.`,
    },
    {
        region: 'Rachis cervical et dorsal',
        context: 'Pathologique – exemple infectieux',
        content: `SCANNER DU RACHIS CERVICAL ET DORSAL

Technique : Acquisition volumique [avec injection selon indication], reconstructions multiplanaires.

Résultats :
À décrire : irrégularités ou érosions des plateaux vertébraux, atteinte discale, infiltration des parties molles paravertébrales et éventuelle collection.

Conclusion :
Anomalies discovertébrales pouvant évoquer une spondylodiscite infectieuse. Une IRM est à privilégier pour le bilan d'extension, notamment épidurale.`
    },
    {
        region: 'Encéphale',
        context: 'Normal',
        content: `SCANNER CÉRÉBRAL

Technique : Acquisition volumique cérébrale [sans/avec] injection selon l'indication.

Résultats :
Absence d'hémorragie intracrânienne décelable.
Absence d'effet de masse ou de déplacement de la ligne médiane.
Système ventriculaire de taille habituelle.

Conclusion :
Pas d'anomalie intracrânienne aiguë décelable au scanner.`,
    },
    {
        region: 'Encéphale',
        context: 'Pathologique – exemple infectieux',
        content: `IRM ENCÉPHALIQUE – EXEMPLE DE STRUCTURE

Technique : Séquences multiplanaires et multiséquentielles, diffusion et séquences après injection si indiquées.

Résultats :
Décrire précisément la topographie, le signal, la diffusion, le rehaussement et les éventuels effets de masse.

Conclusion :
Synthèse descriptive et diagnostique à adapter aux images et au contexte clinique.`
    },
    {
        region: 'Rachis lombaire',
        context: 'Normal',
        content: `IRM DU RACHIS LOMBAIRE

Indication : Lombalgies [avec/sans] irradiation radiculaire.

Technique : Séquences sagittales T1, T2 et STIR, complétées par une séquence 3D T2 et des coupes axiales selon le protocole.

Résultats :
Respect de la hauteur des corps vertébraux et de l'alignement sagittal.
Absence de lésion osseuse focale suspecte.
Pas de sténose canalaire significative ni de rétrécissement foraminal significatif.
Disques intervertébraux de hauteur et de signal conservés, sans protrusion significative.
Cône médullaire de terminaison habituelle, de signal normal.
Absence d'anomalie significative des parties molles paravertébrales.

Conclusion :
IRM du rachis lombaire sans anomalie significative.`,
    },
    {
        region: 'Rachis lombaire',
        context: 'Discopathie dégénérative',
        content: `IRM DU RACHIS LOMBAIRE

Indication : Lombalgies chroniques [avec/sans] radiculalgie.

Technique : Séquences sagittales T1, T2 et STIR, séquence 3D T2 avec reconstructions axiales.

Résultats :
Remaniements dégénératifs discovertébraux étagés, prédominant en [niveau].
Diminution du signal T2 discal en rapport avec une déshydratation, associée à un [pincement discal / débord discal circonférentiel].
Éventuels remaniements des plateaux vertébraux de type Modic [1 / 2 / 3].
Arthrose interapophysaire postérieure [à préciser].
Préciser pour chaque étage le calibre du canal, des récessus latéraux et des foramens ainsi que les rapports avec les racines.
Cône médullaire de morphologie et de signal habituels.

Conclusion :
Discopathie dégénérative prédominant en [niveau], associée à [débord discal / arthrose interapophysaire postérieure], sans / avec [préciser] conflit disco-radiculaire.`,
    },
    {
        region: 'Rachis lombaire',
        context: 'Hernie discale / conflit radiculaire',
        content: `IRM DU RACHIS LOMBAIRE

Indication : Lombosciatalgie [droite / gauche / bilatérale].

Technique : Séquences sagittales T1, T2 et STIR, séquence 3D T2 avec analyse axiale des étages discaux.

Résultats :
En [niveau], hernie discale [médiane / paramédiane droite / paramédiane gauche / foraminale], de type [protrusion / extrusion], avec éventuelle migration [crâniale / caudale] sur [x] mm.
La hernie [vient au contact / refoule / comprime] la racine [nom de la racine] dans [le récessus latéral / sa zone d'émergence durale / le foramen].
Préciser le retentissement sur le sac dural, le canal central et les foramens.
Étudier les autres étages et signaler les éventuels remaniements dégénératifs associés.

Conclusion :
Hernie discale [niveau et topographie], [au contact de / conflictuelle avec] la racine [racine], avec [absence / présence] de sténose canalaire significative.`,
    },
    {
        region: 'Rachis lombaire',
        context: 'Sténose canalaire',
        content: `IRM DU RACHIS LOMBAIRE

Indication : Suspicion de canal lombaire étroit / claudication neurogène.

Technique : Séquences sagittales T1, T2 et STIR, séquence 3D T2 avec reconstructions axiales.

Résultats :
Rétrécissement du canal rachidien en [niveau], lié à l'association de [débord discal circonférentiel], [hypertrophie des ligaments jaunes] et [arthrose interapophysaire postérieure].
Réduction des espaces liquidien périmédullaire / périradiculaire avec sténose canalaire cotée [A / B / C / D] selon Schizas.
Préciser le retentissement sur les récessus latéraux et les foramens ainsi que les éventuels conflits radiculaires.

Conclusion :
Sténose canalaire [modérée / sévère] en [niveau], grade [x] selon Schizas, d'origine dégénérative, avec [absence / présence] de conflit radiculaire associé.`,
    },
    {
        region: 'Rachis lombaire',
        context: 'Postopératoire',
        content: `IRM DU RACHIS LOMBAIRE

Indication : Radiculalgie [droite / gauche] persistante ou récidivante après chirurgie discale en [niveau].

Technique : Séquences sagittales T1, T2 et STIR, séquence 3D T2 ; séquences T1 avec saturation de graisse après injection de gadolinium si indiquées.

Résultats :
Modifications postopératoires en regard de [niveau].
Rechercher une formation discale résiduelle ou récidivante et préciser ses rapports avec la racine.
Décrire tout rehaussement épidural au contact du site opératoire ; un rehaussement fibreux peut évoquer une fibrose épidurale, à interpréter selon la morphologie et les examens antérieurs.
Préciser l'évolution des remaniements dégénératifs et le calibre du canal et des foramens.

Conclusion :
Aspect postopératoire en [niveau], avec [absence de récidive herniaire identifiable / anomalie discale à préciser].
Discret rehaussement épidural pouvant correspondre à une fibrose postopératoire, à confronter aux données cliniques et aux examens antérieurs.`,
    },
];

/** @type {RadiologieData} */
window.RadiologieData = {
    terms: vocabularyTerms,
    termCategories: [...new Set(vocabularyTerms.map(term => term.category))],
    reports: reportTemplates
};