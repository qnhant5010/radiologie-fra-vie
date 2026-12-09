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
    { category: 'Général', french: 'Sans caractère spécifique', vietnamese: 'Không có đặc điểm đặc hiệu', example: 'Quelques adénopathies de petite taille, sans caractère spécifique.' }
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
    }
];

/** @type {RadiologieData} */
window.RadiologieData = {
    terms: vocabularyTerms,
    termCategories: [...new Set(vocabularyTerms.map(term => term.category))],
    reports: reportTemplates
};