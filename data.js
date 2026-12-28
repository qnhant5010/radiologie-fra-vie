/// <reference path="./types.d.ts" />
// @ts-check

/** @type {VocabularyTerm[]} */
const vocabularyTerms = [
    { category: 'Thorax', french: 'Épanchement pleural cloisonné', group: 'Spécialisé', vietnamese: 'Tràn dịch màng phổi có vách ngăn', example: "Présence d'un épanchement pleural cloisonné de moyenne abondance." },
    { category: 'Thorax', french: 'Condensation alvéolaire', group: 'Spécialisé', vietnamese: 'Đông đặc phế nang', example: 'Foyer de condensation alvéolaire du lobe inférieur droit.' },
    { category: 'Thorax', french: 'Atélectasie passive', group: 'Spécialisé', vietnamese: 'Xẹp phổi thụ động do chèn ép', example: "Atélectasie passive du parenchyme pulmonaire adjacent à l'épanchement." },
    { category: 'Abdomen', french: 'Coulée ganglionnaire rétropéritonéale', group: 'Spécialisé', vietnamese: 'Chuỗi hạch sau phúc mạc', example: "Présence d'une coulée ganglionnaire latéro-aortique." },
    { category: 'Abdomen', french: 'Infiltration de la graisse', group: 'Spécialisé', vietnamese: 'Thâm nhiễm mô mỡ', example: 'Infiltration de la graisse périlésionnelle.' },
    { category: 'Neuro', french: 'Effacement des sillons corticaux', group: 'Spécialisé', vietnamese: 'Xóa các rãnh vỏ não', example: 'Effacement diffus des sillons corticaux.' },

    // IRM du rachis lombaire – lexique ajouté à partir des cas pédagogiques étudiés.
    { category: 'Rachis', french: 'Discopathie dégénérative', group: 'Spécialisé', vietnamese: 'Thoái hóa đĩa đệm', example: 'Discopathie dégénérative étagée, prédominant en L4-L5 et L5-S1.' },
    { category: 'Rachis', french: 'Déshydratation discale', group: 'Spécialisé', vietnamese: 'Mất nước đĩa đệm', example: 'Hypersignal T2 discal diminué en rapport avec une déshydratation discale.' },
    { category: 'Rachis', french: 'Pincement discal', group: 'Spécialisé', vietnamese: 'Hẹp khe đĩa đệm', example: 'Pincement discal marqué en L5-S1.' },
    { category: 'Rachis', french: 'Débord discal circonférentiel', group: 'Spécialisé', vietnamese: 'Phình đĩa đệm lan tỏa chu vi', example: 'Débord discal circonférentiel sans conflit radiculaire évident.' },
    { category: 'Rachis', french: 'Protrusion discale', group: 'Spécialisé', vietnamese: 'Lồi đĩa đệm khu trú', example: 'Protrusion discale médiane venant au contact du sac dural.' },
    { category: 'Rachis', french: 'Extrusion discale', group: 'Spécialisé', vietnamese: 'Thoát vị đĩa đệm dạng extrusion', example: 'Extrusion discale avec migration caudale dans le canal rachidien.' },
    { category: 'Rachis', french: 'Migration caudale', group: 'Spécialisé', vietnamese: 'Di trú xuống dưới', example: 'Fragment discal avec migration caudale sur environ 9 mm.' },
    { category: 'Rachis', french: 'Conflit disco-radiculaire', group: 'Spécialisé', vietnamese: 'Xung đột đĩa đệm – rễ thần kinh', example: 'Conflit disco-radiculaire avec la racine S1 gauche dans le récessus latéral.' },
    { category: 'Rachis', french: 'Contact radiculaire', group: 'Spécialisé', vietnamese: 'Tiếp xúc với rễ thần kinh', example: 'Le débord discal vient au contact de la racine L5, sans déplacement évident.' },
    { category: 'Rachis', french: 'Refoulement radiculaire', group: 'Spécialisé', vietnamese: 'Đẩy lệch rễ thần kinh', example: 'La hernie refoule la racine S1 au niveau de son émergence durale.' },
    { category: 'Rachis', french: 'Récessus latéral', group: 'Spécialisé', vietnamese: 'Ngách bên ống sống', example: 'Réduction du calibre des récessus latéraux au contact des racines traversantes.' },
    { category: 'Rachis', french: 'Arthrose interapophysaire postérieure', group: 'Spécialisé', vietnamese: 'Thoái hóa khớp liên mỏm sau', example: 'Arthrose interapophysaire postérieure bilatérale, prédominant en L4-L5.' },
    { category: 'Rachis', french: 'Hypertrophie du ligament jaune', group: 'Spécialisé', vietnamese: 'Phì đại dây chằng vàng', example: 'Hypertrophie des ligaments jaunes participant au rétrécissement canalaire.' },
    { category: 'Rachis', french: 'Lyse isthmique', group: 'Spécialisé', vietnamese: 'Khuyết eo cung sau đốt sống', example: 'Lyse isthmique bilatérale de L5.' },
    { category: 'Rachis', french: 'Vertèbre transitionnelle', group: 'Spécialisé', vietnamese: 'Đốt sống chuyển tiếp thắt lưng – cùng', example: 'Vertèbre transitionnelle avec sacralisation partielle de la dernière vertèbre lombaire.' },
    // 10 formulations à retenir – IRM du rachis lombaire.
    { category: 'Rachis', french: 'Perte partielle du signal hydrique intradiscal', group: 'Spécialisé', vietnamese: 'Giảm một phần tín hiệu nước trong đĩa đệm', example: 'Perte partielle du signal hydrique intradiscal.' },
    { category: 'Rachis', french: 'Étalement discal circonférentiel', group: 'Spécialisé', vietnamese: 'Phình đĩa đệm lan tỏa chu vi', example: 'Étalement discal circonférentiel.' },
    { category: 'Rachis', french: 'Protrusion discale médiane et paramédiane', group: 'Spécialisé', vietnamese: 'Lồi đĩa đệm trung tâm và cạnh trung tâm', example: 'Protrusion discale médiane et paramédiane.' },
    { category: 'Rachis', french: 'Hernie discale avec migration caudale', group: 'Spécialisé', vietnamese: 'Thoát vị đĩa đệm di trú xuống dưới', example: 'Hernie discale avec migration caudale.' },
    { category: 'Rachis', french: 'Pas de rétrécissement canalaire significatif', group: 'Spécialisé', vietnamese: 'Không có hẹp ống sống đáng kể', example: 'Pas de rétrécissement canalaire significatif.' },
    { category: 'Rachis', french: 'Sténose canalaire Schizas C-D', group: 'Spécialisé', vietnamese: 'Hẹp ống sống độ Schizas C-D', example: 'Sténose canalaire Schizas C-D.' },
    { category: 'Rachis', french: 'Pas de rétrécissement foraminal significatif', group: 'Spécialisé', vietnamese: 'Không có hẹp lỗ liên hợp đáng kể', example: 'Pas de rétrécissement foraminal significatif.' },
    { category: 'Rachis', french: 'Venant au contact de la racine S1 à son émergence durale', group: 'Spécialisé', vietnamese: 'Tiếp xúc với rễ S1 tại vị trí rễ xuất phát từ túi màng cứng', example: 'La protrusion discale vient au contact de la racine S1 à son émergence durale.' },
    { category: 'Rachis', french: 'Conflit disco-radiculaire avec la racine S1 gauche', group: 'Spécialisé', vietnamese: 'Xung đột đĩa đệm – rễ thần kinh với rễ S1 trái', example: 'Conflit disco-radiculaire avec la racine S1 gauche.' },
    { category: 'Rachis', french: 'Arthrose interapophysaire postérieure modérée bilatérale', group: 'Spécialisé', vietnamese: 'Thoái hóa khớp liên mỏm sau mức độ vừa hai bên', example: 'Arthrose interapophysaire postérieure modérée bilatérale.' },
    { category: 'Rachis', french: "Absence d'arthrose interapophysaire postérieure significative", group: 'Spécialisé', vietnamese: 'Không có thoái hóa khớp liên mỏm sau đáng kể', example: "Absence d'arthrose interapophysaire postérieure significative." },
    { category: 'Rachis', french: 'Hypertrophie des articulations interapophysaires postérieures responsable d’un rétrécissement des récessus latéraux', group: 'Spécialisé', vietnamese: 'Phì đại các khớp liên mỏm sau gây hẹp các ngách bên ống sống', example: 'Hypertrophie des articulations interapophysaires postérieures responsable d’un rétrécissement des récessus latéraux.' },
    { category: 'Rachis', french: 'Hernie discale paramédiane gauche L5-S1 avec migration caudale', group: 'Spécialisé', vietnamese: 'Thoát vị đĩa đệm cạnh trung tâm bên trái L5-S1, di trú xuống dưới', example: "Hernie discale paramédiane gauche L5-S1 avec migration caudale, responsable d'un conflit avec la racine S1 gauche." },
    { category: 'Rachis', french: 'Discopathie dégénérative L5-S1 avec rétrécissement foraminal bilatéral sévère', group: 'Spécialisé', vietnamese: 'Thoái hóa đĩa đệm L5-S1 kèm hẹp nặng hai lỗ liên hợp', example: 'Discopathie dégénérative L5-S1 avec rétrécissement foraminal bilatéral sévère, prédominant à droite, au contact de la racine L5 droite.' },
    { category: 'Rachis', french: 'Discopathie dégénérative L3-L4 et L4-L5 responsable d’une sténose canalaire sévère', group: 'Spécialisé', vietnamese: 'Thoái hóa đĩa đệm L3-L4 và L4-L5 gây hẹp ống sống nặng', example: "Discopathie dégénérative L3-L4 et L4-L5, responsable d'une sténose canalaire sévère prédominant en L4-L5." },
    { category: 'Rachis', french: 'Discopathie dégénérative étagée prédominant en L4-L5 sans sténose significative', group: 'Spécialisé', vietnamese: 'Thoái hóa đĩa đệm nhiều tầng, ưu thế L4-L5, không hẹp ống sống hoặc lỗ liên hợp đáng kể', example: 'Discopathie dégénérative étagée, prédominant en L4-L5, sans sténose canalaire ni foraminale significative.' },
    { category: 'Rachis', french: 'Rétrécissement canalaire', group: 'Spécialisé', vietnamese: 'Hẹp ống sống', example: "Le canal osseux cervical est rétréci par des saillies disco-ostéophytiques étagées." },
    { category: 'Rachis', french: 'Rétrécissement canalaire cervical central modéré', group: 'Spécialisé', vietnamese: 'Hẹp trung tâm ống sống cổ mức độ vừa', example: "Rétrécissement canalaire cervical central modéré, sans signe de myélopathie cervicarthrosique." },
    { category: 'Rachis', french: 'Rétrécissement foraminal', group: 'Spécialisé', vietnamese: 'Hẹp lỗ liên hợp', example: 'Protrusion discale médiane et foraminale droite rétrécissant le foramen correspondant.' },
    { category: 'Rachis', french: 'Rétrécissement foraminal prédominant à gauche', group: 'Spécialisé', vietnamese: 'Hẹp lỗ liên hợp ưu thế bên trái', example: 'Barre disco-ostéophytique avec rétrécissement foraminal prédominant à gauche.' },
    { category: 'Rachis', french: 'Réduction des espaces liquidiens périmédullaires', group: 'Spécialisé', vietnamese: 'Giảm các khoang dịch não tủy quanh tủy', example: 'Réduction des espaces liquidiens périmédullaires aux étages C5-C6 et C6-C7.' },
    { category: 'Rachis', french: 'Canal osseux cervical de dimensions normales', group: 'Spécialisé', vietnamese: 'Ống sống cổ bằng xương có kích thước bình thường', example: 'Le canal osseux cervical est de dimensions normales.' },
    { category: 'Rachis', french: 'Racine C6 gauche', group: 'Spécialisé', vietnamese: 'Rễ thần kinh C6 bên trái', example: 'La barre disco-ostéophytique vient au contact de la racine C6 gauche.' },
    { category: 'Rachis', french: 'Au contact de la racine C6 gauche', group: 'Spécialisé', vietnamese: 'Tiếp xúc với rễ thần kinh C6 bên trái', example: 'La barre disco-ostéophytique vient au contact de la racine C6 gauche.' },
    { category: 'Rachis', french: 'Myélopathie cervicarthrosique', group: 'Spécialisé', vietnamese: 'Bệnh lý tủy do thoái hóa cột sống cổ', example: 'Sans signe de myélopathie cervicarthrosique.' },
    { category: 'Rachis', french: 'Sans signe de myélopathie cervicarthrosique', group: 'Spécialisé', vietnamese: 'Không có dấu hiệu bệnh lý tủy do thoái hóa cột sống cổ', example: 'Rétrécissement canalaire cervical central modéré, sans signe de myélopathie cervicarthrosique.' },
    { category: 'Communication au scanner', group: 'Vie professionnelle', french: "En fait, ma question, c'est : est-ce qu'il serait possible de nous rappeler un peu avant le scanner ?\nParce que la dame est intubée, elle est sous équipement, elle est dialysée, donc il va nous falloir du temps pour restituer la dialyse avant qu'on ne parte au scanner.\nDonc, il va nous falloir à peu près une quarantaine de minutes de préparation avant de descendre.\nOui, j'ai réservé votre demande et je vais vous rappeler rapidement. Il y a une patiente de réa cardio qui va mal, qu'il faudrait faire dans la matinée. Par contre, ils ont prévenu que, vu qu'elle était intubée, ventilée, enfin, il leur faudrait une quarantaine de minutes pour descendre. Donc, il faut les prévenir longtemps à l'avance.", vietnamese: "Thực ra, câu hỏi của tôi là: liệu anh/chị có thể gọi báo cho chúng tôi một chút trước khi chụp CT được không? Vì bệnh nhân đang đặt nội khí quản, đang được hỗ trợ thiết bị và đang lọc máu, nên chúng tôi sẽ cần thời gian để hoàn tất việc lọc máu trước khi đưa bệnh nhân xuống phòng chụp. Vì vậy, chúng tôi sẽ cần khoảng 40 phút chuẩn bị trước khi đưa bệnh nhân xuống. Vâng, tôi đã ghi nhận yêu cầu của anh/chị và sẽ sớm gọi lại. Có một bệnh nhân ở khoa hồi sức tim mạch đang trong tình trạng xấu, cần được chụp trong buổi sáng. Tuy nhiên, họ đã báo trước rằng do bệnh nhân được đặt nội khí quản và thở máy, họ sẽ cần khoảng 40 phút để đưa bệnh nhân xuống. Vì vậy, cần báo cho họ trước thật lâu.", example: 'Dialogue téléphonique pour coordonner la préparation et la descente d’une patiente intubée et dialysée au scanner.' },
    { category: 'Abdomen', french: 'Cholécystite emphysémateuse perforée', group: 'Spécialisé', vietnamese: 'Viêm túi mật sinh hơi có biến chứng thủng', example: 'Aspect scanographique de cholécystite emphysémateuse perforée.' },
    { category: 'Abdomen', french: `Il y a pas d'hyperdensité parce que l'hyperdensité c'est surtout en fait finalement une congestion qui donne quelque chose d'hémorragique. Ça peut se voir sur en fait une occlusion reperfusion ou alors des petites branches qui se sont reperfusées. Ça se retrouve plutôt sur les ischémies artérielles non occlusives et encore plus sur les veineuses.`, group: 'Vie professionnelle', vietnamese: `Không có tăng đậm độ, bởi vì tăng đậm độ thực chất chủ yếu là biểu hiện của tình trạng sung huyết gây xuất huyết. Điều này có thể thấy trong trường hợp tắc mạch được tái tưới máu hoặc khi các nhánh mạch nhỏ được tái tưới máu. Dấu hiệu này thường gặp hơn trong thiếu máu ruột do động mạch không gây tắc nghẽn, và còn gặp nhiều hơn trong thiếu máu ruột do nguyên nhân tĩnh mạch.`, example: 'Ischémie mésentérique : discussion de la congestion, des phénomènes de reperfusion et des aspects hyperdenses au scanner.' },
    { category: 'Abdomen', group: 'Vie professionnelle', french: "Des fois justement ils biopsient un coup, comme ça ils sont sûrs de ce que c'est. C'est juste sur le 4 cm de la plus grosse où ils risquent d'être un peu plus frileux, juste parce que t'es jeune et qu'ils veulent pas prendre de risques (HNF).", vietnamese: "Đôi khi, họ tiến hành sinh thiết một lần để chắc chắn tổn thương đó là gì. Riêng đối với tổn thương lớn nhất, kích thước 4 cm, họ có thể sẽ dè dặt hơn một chút, đơn giản vì bạn còn trẻ và họ không muốn chấp nhận rủi ro (HNF – tăng sản nốt khu trú ở gan).", example: "Discussion de la biopsie éventuelle d'une HNF, avec prudence concernant la lésion la plus volumineuse de 4 cm." },
    { category: 'Abdomen', french: 'Environ 75 % de l’apport sanguin hépatique provient de la veine porte, et les 25 % restants de l’artère hépatique.', group: 'Vie professionnelle', vietnamese: 'Khoảng 75% lượng máu đến gan xuất phát từ tĩnh mạch cửa, 25% còn lại đến từ động mạch gan.', example: 'Environ 75 % de l’apport sanguin hépatique provient de la veine porte, et les 25 % restants de l’artère hépatique.' },
    { category: 'Communication médicale', group: 'Vie professionnelle', french: 'Ils risquent de + infinitif', vietnamese: 'Họ có khả năng sẽ… / Có thể họ sẽ…', example: "Ils risquent d'être un peu frileux. (Họ có thể sẽ hơi dè dặt.)\nIls risquent de refuser la biopsie. (Có khả năng họ sẽ từ chối sinh thiết.)\nIls risquent de demander un examen complémentaire. (Có thể họ sẽ yêu cầu làm thêm một xét nghiệm.)" },
    { category: 'Abdomen', group: 'Vie professionnelle', french: "Parce que justement j'avais demandé un avis de Fouard avant de tomber enceinte.\n\nParce que je savais pas si ça pouvait causer problème ou pas et il m'a dit non, en vrai, je pense que c'est des HNF.\nEt puis au final, je suis passée à RCP sans savoir.\n\nEt ils ont dit on vérifie à 6 mois, un an de base et du coup moi je suis tombée enceinte, le 6 mois c'était mort et il m'a dit bah un an  il y a pas de problème.", vietnamese: "Bởi vì trước đó, tôi đã xin ý kiến của bác sĩ Fouard trước khi mang thai.\n\nVì tôi không biết liệu tình trạng đó có thể gây ra vấn đề gì hay không, và ông ấy nói với tôi rằng không, thực ra ông ấy nghĩ đó là các HNF (tăng sản nốt khu trú ở gan).\nRồi cuối cùng, tôi đã được đưa ra hội chẩn RCP mà không hề biết.\n\nHọ nói rằng theo kế hoạch ban đầu sẽ kiểm tra lại sau 6 tháng hoặc 1 năm. Thế là tôi mang thai, nên mốc 6 tháng không còn khả thi nữa; ông ấy bảo tôi rằng đợi đến 1 năm cũng không có vấn đề gì.", example: "Dialogue professionnel autour d'un avis spécialisé avant une grossesse, d'une discussion en RCP et du suivi à 6 mois ou à 1 an de lésions hépatiques considérées comme des HNF." },
    { category: 'Communication au scanner', group: 'Vie quotidienne', french: "Les manips ils m'ont appris qu'on aurait pas de drive finalement au Scan HMB parce que la production était arrêtée depuis 50 ans, et que ça serait un autre Siemens.", vietnamese: "Các kỹ thuật viên chụp chiếu đã báo với tôi rằng cuối cùng chúng tôi sẽ không có máy Drive ở khu Scan HMB, vì việc sản xuất dòng máy đó đã bị dừng từ 50 năm trước, và thay vào đó sẽ là một máy Siemens khác.", example: "Les manips ils m'ont appris qu'on aurait pas de drive finalement au Scan HMB parce que la production était arrêtée depuis 50 ans, et que ça serait un autre Siemens." },
    { category: 'Abdomen', french: `Lésion mesurable, elle doit faire plus de 10 millimètres au scan, plus de 20 millimètres en radio.
Personne ne va jamais faire de RECIST sur une radio thoracique, mais ça existe.
Et pour les ganglions, c'est un petit axe à plus de 15 millimètres.

Les lésions non mesurables, c'est tout ce qui va être inférieur au centimètre, ou alors tout ce qui est un peu flou, pas de vraie mesure comme l'épanchement, la carcinose leptoméningée.
C'est dès que vous êtes pas vraiment sûr que vous allez pouvoir remesurer cette lésion, vaut mieux pas la prendre en lésion.
Vous additionnez tous les grands axes et vous comparez par rapport au scanner prétraitement qui est le scanner baseline et par rapport au scanner où la somme des grands axes est le plus bas après notre introduction du traitement donc c'est le Nadir.
Hésitez pas vraiment à rouvrir le dossier Easily pour essayer de savoir à quel moment la chimio a été commencée et à quel moment le scanner baseline a été fait.`, group: 'Vie professionnelle', vietnamese: `Tổn thương đo lường được: phải có kích thước lớn hơn 10 mm trên CT và lớn hơn 20 mm trên X-quang.
Không ai lại thực hiện RECIST trên phim X-quang ngực, nhưng việc đó vẫn tồn tại.
Đối với các hạch, đường kính trục ngắn phải lớn hơn 15 mm.

Các tổn thương không đo lường được là những tổn thương có kích thước dưới 1 cm, hoặc những tổn thương hơi không rõ ràng, không có số đo thực sự xác định được, chẳng hạn như tràn dịch hoặc tình trạng gieo rắc ung thư màng mềm.
Khi bạn không thực sự chắc chắn rằng mình có thể đo lại được tổn thương này, thì tốt hơn hết là không chọn nó làm tổn thương đích.
Bạn cộng tất cả các đường kính trục lớn lại, sau đó so sánh với phim CT trước điều trị (CT baseline), đồng thời so sánh với phim CT sau khi bắt đầu điều trị, tại thời điểm mà tổng các đường kính trục lớn đạt giá trị thấp nhất; đó chính là Nadir.
Đừng ngần ngại mở lại hồ sơ Easily để cố gắng xác định thời điểm bắt đầu hóa trị và thời điểm thực hiện phim CT baseline.`, example: 'Discussion des critères RECIST : distinction entre lésions mesurables et non mesurables, choix des lésions cibles et mesure des ganglions.' },
    { category: 'Communication au quotidien', group: 'Vie quotidienne', french: "Il est en panne jusqu'à 16 h.", vietnamese: "Thiết bị đó bị hỏng cho đến 16 giờ.", example: "Le scanner est en panne jusqu'à 16 h." },
    { category: 'Communication médicale', group: 'Vie professionnelle', french: "Personne va lui en parler, mais allez en parler à Sébastien.\nParce que le problème des semestres d'avant, c'est que tout le monde subit un peu en off, tout le monde se plaint mais il entend juste des bruits de couloirs.", vietnamese: "Không ai định nói chuyện này với ông ấy, nhưng anh/chị hãy trao đổi với Sébastien. Vấn đề của các học kỳ trước là mọi người đều âm thầm chịu đựng; ai cũng phàn nàn, nhưng ông ấy chỉ nghe được những lời đồn đại ngoài hành lang.", example: "Dialogue professionnel sur les retours des semestres précédents et la nécessité d'en parler directement à Sébastien." },
    { category: 'Abdomen', group: 'Vie professionnelle', french: "Au niveau de l'ischémie veineuse, soit ça va être sur un contexte de thrombophilie, soit de façon aléatoire chez les femmes jeunes, et il peut y avoir aussi sur les tumeurs pancréatiques ou les autres choses comme ça.\nEt par contre, moins de 50% des thromboses vont se compliquer d'une ischémie.", vietnamese: "Trong thiếu máu do nguyên nhân tĩnh mạch, tình trạng này có thể xảy ra trong bối cảnh tăng đông hoặc ngẫu nhiên ở phụ nữ trẻ; cũng có thể gặp trong các khối u tụy hoặc những bệnh lý khác tương tự. Tuy nhiên, dưới 50% các trường hợp huyết khối sẽ biến chứng thành thiếu máu.", example: "Discussion des contextes associés à l'ischémie veineuse et de la proportion de thromboses compliquées d'ischémie." },
    { category: 'Communication médicale', group: 'Vie professionnelle', french: "Les paramètres sont super, donc tant qu'il se sent pas bien, qu'il reste allongé.\nIl n'y a pas à s'inquiéter, mais tant qu'il ne se sent pas bien, il ne faut pas qu'il se relève parce qu'il va repartir.\nEt c'est bien s'il finit le jus et qu'il reprenne même de la compote, s'il y en a.", vietnamese: "Các chỉ số đều rất tốt, vì vậy chừng nào anh ấy còn cảm thấy không khỏe thì cứ để anh ấy nằm.\nKhông có gì đáng lo, nhưng chừng nào anh ấy chưa thấy khỏe thì không nên để anh ấy đứng dậy, vì tình trạng có thể tái diễn.\nTốt nhất là anh ấy uống hết nước ép và ăn thêm một ít trái cây nghiền nếu có.", example: "Consigne de surveillance : maintenir le patient allongé et proposer une boisson et de la compote tant qu'il ne se sent pas bien." },
    { category: 'Communication médicale', group: 'Vie professionnelle', french: "Il s'est cogné ?\nNon, il était debout, il posait à peine le pied au sol et en fait, il s'est senti partir.\nEt il a déjà marché avec le déambulateur qui est là avec le kiné.\nVous avez déjeuné, monsieur, ce matin ?\nNon. J'ai que de l'eau.\nVoulez-vous vous relever ?\nNon, pour l'instant, on reste allongé.\nOn va attendre que vous repreniez un peu vos esprits.\nOn peut lui mettre de l'oxygène en lunettes. C'est pas la peine.\nTant qu'il ne se sent pas bien, qu'il reste allongé pour qu'il ne reparte pas.\nVous prenez du jus, monsieur, ça va vous rafraîchir un peu, ça va vous faire du bien.", vietnamese: "Ông ấy có bị va đập không?\nKhông, ông ấy đang đứng, gần như vừa đặt chân xuống đất thì cảm thấy sắp ngất.\nÔng ấy đã tập đi với chiếc khung tập đi ở kia cùng với chuyên viên vật lý trị liệu.\nSáng nay ông đã ăn sáng chưa, thưa ông?\nChưa. Tôi chỉ uống nước.\nÔng có muốn ngồi dậy không?\nKhông, lúc này tôi cứ nằm đã.\nChúng tôi sẽ đợi đến khi ông tỉnh táo hơn một chút.\nCó thể cho ông ấy thở oxy qua gọng kính mũi. Không cần đâu.\nChừng nào ông ấy còn thấy không khỏe thì cứ để ông ấy nằm để tránh cơn choáng tái diễn.\nÔng uống chút nước ép nhé, như vậy sẽ giúp ông sảng khoái và cảm thấy dễ chịu hơn.", example: "Dialogue de surveillance d'un patient après un malaise lors de la mise en charge, avec aide à la mobilisation et proposition de boissons." },
    { category: 'Biologie médicale', group: 'Vie professionnelle', french: "Glycémie à jeun normale : 70 à 100 mg/dL (jusqu'à 110 mg/dL selon certaines références françaises).\nSeuil diagnostique du diabète : ≥ 126 mg/dL (1,26 g/L) à jeun, confirmé à deux reprises.\nHypoglycémie : < 70 mg/dL (0,70 g/L), à interpréter selon les symptômes et le contexte clinique.", vietnamese: "Đường huyết lúc đói bình thường: 70–100 mg/dL (một số tài liệu tại Pháp lấy ngưỡng đến 110 mg/dL).\nNgưỡng chẩn đoán đái tháo đường: ≥ 126 mg/dL (1,26 g/L) lúc đói, được xác nhận qua hai lần đo.\nHạ đường huyết: < 70 mg/dL (0,70 g/L), cần được diễn giải theo triệu chứng và bối cảnh lâm sàng.", example: "Repères pédagogiques sur la glycémie à jeun, le seuil diagnostique du diabète et l'hypoglycémie." },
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
        context: 'Dégénératif',
        content: `IRM DU RACHIS CERVICAL

INDICATION :
Paresthésie distale des quatre membres dans un contexte d'arthrose cervicale connue.
Suspicion de syndrome pyramidal.

TECHNIQUE :
Séquences sagittales STIR, sagittale 3D T2 CUBE et sagittales T1 sans injection de gadolinium, centrées sur le rachis cervical.

RÉSULTAT :
Absence d'anomalie de signal osseuse suspecte.

La courbure sagittale et le mur vertébral postérieur sont respectés.
Le canal osseux cervical est de dimensions normales. Il est rétréci par des saillies disco-ostéophytiques étagées de C4-C5, C5-C6 et C6-C7, associées à une arthrose interapophysaire postérieure, réduisant les espaces liquidiens périmédullaires aux étages C5-C6 et C6-C7, sans signe de myélopathie cervicarthrosique.
Le cordon médullaire est de morphologie et de signal normaux.

Étage C4-C5 : protrusion discale médiane et foraminale droite rétrécissant le foramen correspondant, sans signe de conflit disco-radiculaire.

Étage C5-C6 : barre disco-ostéophytique avec rétrécissement foraminal prédominant à gauche, venant au contact de la racine C6 gauche.

Étage C6-C7 : légère protrusion médiane sans rétrécissement foraminal significatif. Atteinte œdémateuse Modic 1 des plateaux vertébraux sus- et sous-jacents.

CONCLUSION :
Cervicarthrose aux étages C4-C5, C5-C6 et C6-C7, avec composante congestive à l'étage C6-C7, responsable d'un rétrécissement canalaire cervical central modéré, sans signe de myélopathie cervicarthrosique.`,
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
        context: 'Dégénératif',
        content: `IRM DU RACHIS LOMBAIRE

Indication : Lombalgies chroniques [avec/sans] radiculalgie.

Technique : Séquences sagittales T1, T2 et STIR, séquence 3D T2 avec reconstructions axiales.

Résultats :
Remaniements dégénératifs discovertébraux étagés, prédominant en [niveau].
Diminution du signal T2 du disque en rapport avec une déshydratation discale.
Pincement discal [discret / modéré / marqué] en [niveau].
Débord discal circonférentiel [discret / modéré], venant [au contact du sac dural / réduire les récessus latéraux / rétrécir les foramens].
Remaniements des plateaux vertébraux de type Modic [1 / 2], en regard de [niveau].
Arthrose interapophysaire postérieure [droite / gauche / bilatérale], pouvant contribuer au rétrécissement canalaire ou foraminal.
Formulations utiles : « hauteur discale diminuée » ; « perte du signal T2 discal » ; « débord discal à base large » ; « fissure annulaire postérieure » (si identifiable).
Préciser pour chaque étage le calibre du canal, des récessus latéraux et des foramens ainsi que les rapports avec les racines.
Cône médullaire de morphologie et de signal habituels.

Conclusion :
Discopathie dégénérative prédominant en [niveau], associée à [débord discal / arthrose interapophysaire postérieure], sans / avec [préciser] conflit disco-radiculaire.

Exemple de compte rendu – discopathie mécanique commune :

IRM DU RACHIS LOMBAIRE

Indication :
Bilan complémentaire d'une lombo-radiculalgie à bascule avec hypoesthésie des 3e, 4e et 5e orteils du pied gauche, sans déficit moteur.

Technique :
Séquence sagittale T2 Dixon, séquence axiale 3D T2 SPACE.

Résultats :
Absence de lésion osseuse focale suspecte.
Pas d'anomalie du cône médullaire, qui se termine en L1.
Infiltration graisseuse modérée des muscles paravertébraux.

On note en revanche la présence de six vertèbres de morphologie lombaire, avec sacralisation gauche de la sixième vertèbre. Pour ce compte rendu, la sixième vertèbre est dénommée L5.

L5-S1 : pas de discopathie mise en évidence. Pas de rétrécissement foraminal ni de rétrécissement canalaire significatif. Arthrose articulaire postérieure modérée, prédominant à droite.

L4-L5 : discopathie avec perte partielle du signal hydrique intradiscal. Réaction ostéophytique postérieure associée à un pincement minime. Minime réaction œdémateuse du plateau vertébral supérieur de L5, du côté droit, de type Modic I. Rétrécissement foraminal bilatéral non serré, a priori non conflictuel. Arthrose articulaire postérieure assez prononcée, modérément congestive à gauche comme à droite. Présence d'un rétrécissement canalaire, Schizas C-D, en rapport avec un épaississement ligamentaire postérieur, un étalement discal circonférentiel et une ostéophytose minime.

L3-L4 : présence également d'une perte très modérée du signal hydrique intradiscal. Étalement discal circonférentiel moins marqué. Sténose canalaire Schizas C. Pas de rétrécissement foraminal significatif. Arthrose articulaire postérieure prédominant du côté droit.

L2-L3 : pas de sténose canalaire. Pas de sténose foraminale.

Conclusion :
Discopathie mécanique commune avec étalement discal global, prédominant aux étages L4-L5 et L3-L4, avec sténose canalaire en regard, prédominant en L4-L5.
Pas de sténose foraminale significative.`,
    },
    {
        region: 'Rachis lombaire',
        context: 'Protrusion discale',
        content: `IRM DU RACHIS LOMBAIRE

INDICATION :
Lombalgies et fessalgies droites persistantes depuis plusieurs mois résistant au traitement médical.

TECHNIQUE :
Séquences sagittales T1, sagittales STIR et sagittale 3D T2.

RÉSULTAT :
La trame osseuse est indemne de lésion focale suspecte sur le volume exploré.
Raideur du rachis lombaire sur cet examen réalisé en décubitus dorsal.
Discret rétrolisthésis de L5 sur S1 vraisemblablement en lien avec une lyse isthmique gauche de L5.
Le canal osseux lombaire est de mensuration normale.
Le cône terminal est situé à la hauteur de T12, de morphologie et de signal normaux.
Pas d'anomalie des parties molles périrachidiennes.

À l'étage L4-L5 :
Le disque est légèrement pincé et déshydraté, siège d'un bombement circonférentiel modéré avec discrète protrusion médiane.
Les foramens de conjugaison sont libres.

À l'étage L5-S1 :
Remaniements dégénératifs des plateaux vertébraux inférieur de L5 et supérieur de S1 de type inflammatoire Modic 1.
Important pincement du disque apparaissant déshydraté et bombé de manière globale, siège d'une protrusion paramédiane gauche effaçant la graisse épidurale antérieure et venant donner un effet de masse sur le sac dural et sur la racine S1 gauche à son émergence du sac dural, qui apparaît légèrement tuméfiée et œdématiée.
Discret rétrécissement foraminal bilatéral à cet étage sans signe de conflit disco-radiculaire L5.

Absence d'anomalie morphologique ou de signal des autres disques étudiés avec liberté des foramens de conjugaison.

En limite de champ, volumineuses formations kystiques en projection du rein droit : dilatation des voies urinaires ou masse kystique ?

CONCLUSION :
Discret spondylolisthésis L5-S1 sur très probable lyse isthmique gauche de L5.
Remaniements dégénératifs disco-vertébraux d'aspect inflammatoire à cet étage avec protrusion paramédiane gauche conflictuelle avec la racine S1 gauche à son émergence du sac dural.
Nécessité d'une exploration par échographie rénale : masse kystique ou hydronéphrose du rein droit ?`,
    },
    {
        region: 'Rachis lombaire',
        context: 'Hernie discale',
        content: `IRM DU RACHIS LOMBAIRE

Indication :
Lombosciatalgie / lomboradiculalgie [droite / gauche].

Technique :
Séquences sagittales T1, STIR et 3D T2. Séquences axiales adaptées au niveau étudié. Après injection de gadolinium si indiquée.

Résultats :
Absence de lésion osseuse focale suspecte.
Cône terminal de morphologie et de signal habituels, se terminant à hauteur de [T12-L1 / L1].

À l'étage [niveau] :
Hernie discale [médiane / paramédiane droite / paramédiane gauche / foraminale], de type [protrusion / extrusion], [sans migration / avec migration crâniale / caudale].
Elle vient au contact de la racine [nom], [sans déplacement évident / qu'elle refoule / qu'elle comprime].
Préciser le retentissement sur le sac dural, le récessus latéral et le canal rachidien.
Décrire séparément les foramens et les rapports avec les racines émergentes.
En cas de fragment exclu : préciser sa hauteur, son extension et sa migration.

Formulations descriptives issues des exemples :
- Protrusion discale médiane ou paramédiane, effaçant la graisse épidurale antérieure et exerçant un effet de masse sur le sac dural.
- Hernie discale avec migration caudale, venant au contact des racines [S1 bilatérales], surtout à gauche, sans conflit disco-radiculaire évident.
- Volumineuse protrusion discale médiane et paramédiane bilatérale, en cours d'exclusion, responsable d'un rétrécissement canalaire sévère et d'un conflit avec l'émergence durale des racines [L5].
- Discret rétrécissement foraminal bilatéral, sans signe de conflit disco-radiculaire avec les racines [L5].

Conclusion :
Hernie discale [niveau], [médiane / paramédiane droite / paramédiane gauche / foraminale], [au contact de / refoulant / comprimant] la racine [nom].
[Sans / avec] migration [crâniale / caudale].
[Absence / présence] de sténose canalaire ou foraminale significative.`,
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