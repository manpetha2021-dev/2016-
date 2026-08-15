const questions = [
    {
        id: 1,
        question: "'වංසත්ථප්පකාසිනී' කවර වංශකතාවකට ලියන ලද ටීකාවක් ද?",
        options: [
            "දීපවංශය",
            "මහාවංශයේ මුල් කොටස",
            "ථූපවංශය",
            "බෝධිවංශය"
        ],
        answer: 2
    },
    {
        id: 2,
        question: "පුරාණ කාලයට අයත් සාහිත්‍ය, ආගමික තොරතුරු හා වාස්තුවිද්‍යාව ලියැවී ඇත්තේ,",
        options: [
            "පුස්කොළ පොත්වල ය.",
            "ගල් පුවරු මත ය.",
            "කටාරම්වල ය.",
            "රන් සහ තඹපත්වල ය."
        ],
        answer: 1
    },
    {
        id: 3,
        question: "තම අත්දැකීම් ඇසුරෙන් උඩරට රාජධානිය පිළිබඳව තොරතුරු ඇතුළත් ග්‍රන්ථයක් ලියා ඇත්තේ,",
        options: [
            "බැල්ඩියස් ය.",
            "රිබෙයිරෝ ය.",
            "රොබට් නොක්ස් ය.",
            "ක්වේරෝස් පියතුමා ය."
        ],
        answer: 3
    },
    {
        id: 4,
        question: "පොහොය දිනවල වෙළෙඳාම කළ අයට දඩ නියම කළ බවට තොරතුරු ලැබෙන මූලාශ්‍රය මින් කුමක් ද?",
        options: [
            "මිහින්තලා පුවරු ලිපිය",
            "වෙවෙල්කැටිය ශිලා ලිපිය",
            "ගල්පොත ශිලා ලිපිය",
            "සොරුබොරවැව ටැම් ලිපිය"
        ],
        answer: 4
    },
    {
        id: 5,
        question: "පුරාවිද්‍යාව ලෙස ඉතිහාස දැනුම වඩාත් ම ඵලදායී ලෙස භාවිත කළ යුතු වන්නේ,",
        options: [
            "අතීත ශ්‍රී ලාංකික ශ්‍රී විභූතිය හැදෑරීම සඳහා ය.",
            "පැරණි තාක්ෂණික දැනුම නවීකරණය කර භාවිතයට ගැනීම සඳහා ය.",
            "අතීතයේ කළ වැරදි නැවත සිදු නොකිරීම සඳහා ය.",
            "අතීතය තුළින් වර්තමානය අවබෝධ කරගෙන අනාගතය හැඩගස්වා ගැනීම සඳහා ය."
        ],
        answer: 4
    },
    {
        id: 6,
        question: "ශ්‍රී ලංකාවේ ජාතික උරුමයක් වූ පුරාවස්තු රැක ගැනීම කළ යුතු වන්නේ මින් කවර කරුණක් නිසා ද?",
        options: [
            "මතු පරපුරට පෙන්විය යුතු නිසා ය.",
            "ශ්‍රී ලාංකික අනන්‍යතාව පෙන්වුම් කිරීමට හේතු වන නිසා ය.",
            "සංචාරක ව්‍යාපාරයේ ප්‍රවර්ධනයට හේතු වන නිසා ය.",
            "අතීත පාලකයන්ගේ කටයුතු ගැන අවබෝධයක් ලබා ගත හැකි නිසා ය."
        ],
        answer: 2
    },
    {
        id: 7,
        question: "ප්‍රාග් ඓතිහාසික යුගයට අයත් ගල් මෙවලම් ලැබී ඇති පතිරාජවෙල ප්‍රදේශයේ ඉරණමඩු සැකැස්මට අයත් බොරළු තට්ටුව කාල නිර්ණය අනුව වසර,",
        options: [
            "එක් ලක්ෂ විසිපන් දහසක් පැරණි ය.",
            "අසූ දහසක් පැරණි ය.",
            "තිස්අට දහසක් පැරණි ය.",
            "විසිඅට දහසක් පැරණි ය."
        ],
        answer: 1
    },
    {
        id: 8,
        question: "ශ්‍රී ලංකාවේ ප්‍රාග් ඓතිහාසික යුගයේ විසු මානවයාගේ ජීවන රටාව පිළිබඳව තොරතුරු ලබා ගැනීමට ඉවහල් වන සාධක බොහොමයක් ලැබී ඇති ස්ථානයක් ලෙස සැලකෙනුයේ,",
        options: [
            "රිටිගල ය.",
            "කරුදන්ගොඩ (කන්දේගොඩ) ය.",
            "පාහියන්ගල ය.",
            "කතරගම ය."
        ],
        answer: 3
    },
    {
        id: 9,
        question: "ශ්‍රී ලංකාවේ යකඩ භාවිතය පිළිබඳව මුල්වරට පැහැදිලි පුරාවිද්‍යාත්මක සාධක හමුවන්නේ,",
        options: [
            "ප්‍රාග් ඓතිහාසික යුගයේ දී ය.",
            "පූර්ව ඓතිහාසික යුගයේ දී ය.",
            "මුල් ඓතිහාසික යුගයේ දී ය.",
            "ඓතිහාසික යුගයේ දී ය."
        ],
        answer: 2
    },
    {
        id: 10,
        question: "දඩයමින් ජීවත් වූ ප්‍රාග් ඓතිහාසික මානවයා, ගොවිතැන කෙරෙහි යොමු වීමට බලපෑ මූලික පරිසරාත්මක හේතුව මින් කුමක් ද?",
        options: [
            "පසෙහි සාරවත් බව වැඩි වීම",
            "දඩයමට සුදුසු සතුන් හිඟවීම",
            "පැවති ශීත දේශගුණය වෙනස් වී උණුසුම් දේශගුණයක් ඇරඹීම",
            "ජන සංඛ්‍යාව වැඩි වීම හා සංක්‍රමණ වීම"
        ],
        answer: 3
    },
    {
        id: 11,
        question: "මුල් ඓතිහාසික යුගයේ ශ්‍රී ලංකාවේ ජනාවාසවල ව්‍යාප්තිය පිළිබඳව අවබෝධයක් ලබා ගැනීමට වැදගත් වන සාධකය මින් කුමක් ද?",
        options: [
            "මැටි බඳුන්වල ව්‍යාප්තිය",
            "ලෙන්වල පිහිටීම",
            "රතු-දුඹුරු පස්වල ව්‍යාප්තිය",
            "තැනිතලා බිම්වල ව්‍යාප්තිය"
        ],
        answer: 3
    },
    {
        id: 12,
        question: "පරුමකවරුන්ට රජයේ ඉහළ තනතුරු ලබා දී දේශපාලන බලය මධ්‍යගත කිරීමට ක්‍රියාත්මක කළ රජතුමා වන්නේ,",
        options: [
            "පණ්ඩුකාභය ය.",
            "දේවානම්පිය තිස්ස ය.",
            "දුටුගැමුණු ය.",
            "වසභ ය."
        ],
        answer: 3
    },
    {
        id: 13,
        question: "අතීත ශ්‍රී ලංකාවේ දියුණු වෛද්‍ය තාක්ෂණයක් පැවති බවට ප්‍රබල සාධකයක් වන්නේ,",
        options: [
            "පැරණි වෛද්‍ය පොත් මෙරට භාවිතයේ පැවතීමයි.",
            "පුරාවිද්‍යාත්මක කැණීම්වලින් ශල්‍ය වෛද්‍ය උපකරණ හමුවීමයි.",
            "වෛද්‍යවරුන් ලෙස ප්‍රසිද්ධියට පත් රජවරුන් පිළිබඳව වංශකතාවල සඳහන් වීමයි.",
            "අතීත රෝහල් ගොඩනැගිලිවල නටබුන් හමුවීමයි."
        ],
        answer: 2
    },
    {
        id: 14,
        question: "ස්ථාන කිහිපයකින් ම අමුණු බැඳ දිගු දුරකට ඇළ මාර්ග මඟින් ජලය ගෙනයාම සඳහා යොදා ගත් ගංගාව මින් කුමක් ද?",
        options: [
            "මල්වතු ඔය",
            "කලා ඔය",
            "යාන් ඔය",
            "මහවැලි ගඟ"
        ],
        answer: 4
    },
    {
        id: 15,
        question: "තෙවරක් ම මෙරට පාලනය කළ රැජිනිය ලෙස ඉතිහාසයේ සඳහන් වන්නේ මින් කවර තැනැත්තියක් ද?",
        options: [
            "ලීලාවතී",
            "කළ්‍යාණවතී",
            "සුගලා",
            "චූල සීවලී"
        ],
        answer: 1
    },
    {
        id: 16,
        question: "කීර්ති ශ්‍රී නිශ්ශංකමල්ල රජතුමා සෙල්ලිපි බොහොමයක ම භාවිත කළ රාජ්‍යත්වය පිළිබඳ සංකල්පය මින් කුමක් ද?",
        options: [
            "දේවත්ව",
            "බෝධිසත්ත්ව",
            "පර්වතරාජ",
            "චක්‍රවර්ති"
        ],
        answer: 2
    },
    {
        id: 17,
        question: "අතීතයේ දී 'ගව්‍යුත' යන මිනුම භාවිත කරන ලද්දේ,",
        options: [
            "කාලය මැනීමට ය.",
            "දුර මැනීමට ය.",
            "බර මැනීමට ය.",
            "වපසරිය මැනීමට ය."
        ],
        answer: 2
    },
    {
        id: 18,
        question: "'දකපති' යනුවෙන් සෙල්ලිපි මූලාශ්‍රවල සඳහන් වන්නේ,",
        options: [
            "ජල බද්දකි.",
            "ධාන්‍ය බද්දකි.",
            "මත්ස්‍ය බද්දකි.",
            "තොටුපොළ බද්දකි."
        ],
        answer: 1
    },
    {
        id: 19,
        question: "පහත ප්‍රකාශ සලකන්න:\n• නගර නිර්මාණය ජනගහන සැලසුම් ආකෘතියෙන් මිදී නිදහස් ස්වරූපයකට පරිවර්තනය වීම.\n• නගර මහා පරිමාණ ස්වරූපයක් පෙන්නුම් නොකිරීම.\n\nඉහත ප්‍රකාශ හා සම්බන්ධ නගර යුගල වන්නේ මින් කුමක් ද?",
        options: [
            "අනුරාධපුරය හා පොළොන්නරුව",
            "අනුරාධපුරය හා දඹදෙණිය",
            "දඹදෙණිය හා යාපහුව",
            "පොළොන්නරුව හා කුරුණෑගල"
        ],
        answer: 3
    },
    {
        id: 20,
        question: "ඓතිහාසික සිදුවීම් කිහිපයක් පහතින් දක්වා ඇත:\nA - පංසියා පනස් ජාතක කතා පොත සිංහලට පරිවර්තනය කිරීම\nB - උඩරට සාමන්ත පාලක 'ජෝතිය සිටුවරයා' කැරැල්ලක් ඇති කිරීම\nC - චන්ද්‍රභානු ලංකාව ආක්‍රමණය කිරීම\nD - අරාබි ජාතික ඉබන් බතුතා ලංකාවට පැමිණීම\n\nඉහත දැක්වෙන ඓතිහාසික සිදුවීම් ඒවා සිදු වූ අනුපිළිවෙළ අනුව පෙළගැස්වූ විට නිවැරදි පිළිතුර වන්නේ කුමක් ද?",
        options: [
            "A, C, B හා D",
            "C, A, D හා B",
            "C, D, A හා B",
            "D, C, A හා B"
        ],
        answer: 2
    },
    {
        id: 21,
        question: "මහනුවර රාජධානිය පිළිබඳව පහත දැක්වෙන ප්‍රකාශ අතුරෙන් සාවද්‍ය ප්‍රකාශය තෝරන්න.",
        options: [
            "රටේ ඉහළ ම පාලන හා අධිකරණ බලතල රජතුමා සතු විය.",
            "පාලන කටයුතු සිදු වූයේ සම්ප්‍රදාය හා පෙර සිරිතට අනුව ය.",
            "සමාජ සම්බන්ධතා හා විවාහ කටයුතු කුල ක්‍රමය අනුව සිදු විය.",
            "රටේ සියලු ම පුරවැසියන් නීතිය හමුවේ සමාන ලෙස සැලකිණි."
        ],
        answer: 4
    },
    {
        id: 22,
        question: "ශ්‍රී ලංකාවට පෘතුගීසීන් පැමිණෙන විට යාපනයේ සිටි පාලකයා කවුරුන් ද?",
        options: [
            "සංකිලි",
            "පරරාජසේකරම්",
            "පුවිරාජසිංහම්",
            "එදිරිමාන්නසිංහම්"
        ],
        answer: 2
    },
    {
        id: 23,
        question: "රන්දෙනිවෙල සටනට සම්බන්ධ වූ උඩරට රජතුමා සහ පෘතුගීසි හමුදා ප්‍රධානියා දක්වෙන පිළිතුර කුමක් ද?",
        options: [
            "A හා G",
            "B හා H",
            "C හා H",
            "C හා J"
        ],
        hasTable: true,
        answer: 3
    },
    {
        id: 24,
        question: "පළමුවන විමලධර්මසූරිය රජතුමා පෘතුගීසීන් සමඟ සටන් කළ ස්ථානය හා එහිදී පෘතුගීසි හමුදාව මෙහෙයවූ ප්‍රධානියා දක්වෙන පිළිතුර කුමක් ද?",
        options: [
            "D හා G",
            "E හා H",
            "E හා J",
            "F හා G"
        ],
        hasTable: true,
        answer: 3
    },
    {
        id: 25,
        question: "රජතුමාට පුතෙකු නොසිටි විට බිසවගේ සහෝදරයාට රාජ්‍ය උරුමය දීමේ සම්ප්‍රදාය අනුගමනය කළේ පහත සඳහන් කවර රාජවංශය විසින් ද?",
        options: [
            "මෞර්ය",
            "ලම්බකර්ණ",
            "කාලිංග",
            "නායක්කාර්"
        ],
        answer: 4
    },
    {
        id: 26,
        question: "ලන්දේසීහු උඩරට රජවරුන් සමඟ කටයුතු කිරීමේ දී බොහෝ විට දැඩි ගැටුම් ඇතිකර ගැනීමෙන් වැළකී සිටීමට ප්‍රධාන හේතුව මින් කුමක් ද?",
        options: [
            "උඩරට රජවරුන් අභිබවා කර ගැනීම තම වෙළෙඳ කටයුතුවලට බාධාවක් විය හැකි නිසා",
            "උඩරට රජවරුන්ගේ යුධ ශක්තිය හමුවේ ලන්දේසි යුධ බලය දුර්වලව පැවති නිසා",
            "වියදම් අඩු කර ගැනීම ලන්දේසි ප්‍රතිපත්තියේ මූලික ලක්ෂණය වූ නිසා",
            "උඩරටට හමුදා යැවීමේ දී විවිධ දුෂ්කරතාවලට මුහුණ දීමට සිදු වූ නිසා"
        ],
        answer: 3
    },
    {
        id: 27,
        question: "ඩොනමෝර් ආණ්ඩුක්‍රම ප්‍රතිසංස්කරණය හා සෝල්බරි ආණ්ඩුක්‍රම ප්‍රතිසංස්කරණය සම්බන්ධ තොරතුරු පිළිවෙළින් දැක්වෙන පිළිතුර කුමක් ද?",
        options: [
            "A හා B",
            "A හා D",
            "B හා D",
            "C හා E"
        ],
        hasList27: true,
        answer: 2
    },
    {
        id: 28,
        question: "1978 ආණ්ඩුක්‍රම ව්‍යවස්ථාවට අදාළ තොරතුරු දැක්වෙන පිළිතුර කුමක් ද?",
        options: [
            "B හා C",
            "B හා D",
            "C හා D",
            "C හා E"
        ],
        hasList27: true,
        answer: 4
    },
    {
        id: 29,
        question: "ඉංග්‍රීසීන්ට, උඩරට යටත් කර ගැනීමේ ව්‍යාපාරයේ දී උපක්‍රමශීලී ලෙස කටයුතු කිරීමෙන් දායකත්වයක් සැපයූ පුද්ගලයා ලෙස සැලකෙනුයේ,",
        options: [
            "මේජර් හුක් ය.",
            "ඇහැලේපොල අධිකාරම් ය.",
            "ජෝන් ඩොයිලි ය.",
            "රොබට් බ්‍රවුන්රිග් ය."
        ],
        answer: 3
    },
    {
        id: 30,
        question: "ශ්‍රී ලංකාවේ බිහි වූ පැරණි ම දේශපාලන පක්ෂය වන්නේ,",
        options: [
            "ලංකා සමසමාජ පක්ෂයයි.",
            "එක්සත් ජාතික පක්ෂයයි.",
            "ලංකා කොමියුනිස්ට් පක්ෂයයි.",
            "ශ්‍රී ලංකා නිදහස් පක්ෂයයි."
        ],
        answer: 1
    },
    {
        id: 31,
        question: "ඉහත ගොවිජනපද අතුරෙන් ශ්‍රී ලංකාවට නිදහස ලැබීමට පෙර ආරම්භ කරන ලද ඒවා දක්වෙන පිළිතුර කුමක් ද?",
        options: [
            "A හා E",
            "B හා E",
            "B හා D",
            "C හා D"
        ],
        hasList31: true,
        answer: 2
    },
    {
        id: 32,
        question: "හෙන්රි ස්ටීල් ඕල්කට්, අනගාරික ධර්මපාල, ආරුමුග නාවලර් හා සිද්ධි ලෙබ්බේ යන පුද්ගලයන්ගේ කටයුතුවල පොදු ලක්ෂණය වන්නේ,",
        options: [
            "ආගමික හා අධ්‍යාපනික පුනරුදයට මූලිකත්වය දීම ය.",
            "ශ්‍රී ලංකික අතීත ශ්‍රී විභූතිය ලොවට පෙන්වීම ය.",
            "අමද්‍යප ව්‍යාපාරයේ මුලිකත්වය දැරීම ය.",
            "ආණ්ඩුක්‍රම ප්‍රතිසංස්කරණ ඉල්ලා උද්ඝෝෂණ කිරීම ය."
        ],
        answer: 1
    },
    {
        id: 33,
        question: "මධ්‍යතන යුගයේ දී යුරෝපයේ ඇති වූ පුනරුදය නිසා විවිධ ක්ෂේත්‍රවල බොහෝ වෙනස්කම් සිදු විය. ලියනාඩෝ ඩා වින්චි ප්‍රසිද්ධියට පත්වූයේ මින් කවර ක්ෂේත්‍රයක ද?",
        options: [
            "වෛද්‍ය විද්‍යාව",
            "චිත්‍ර කලාව",
            "දේශ ගවේෂණය",
            "සාහිත්‍යය"
        ],
        answer: 2
    },
    {
        id: 34,
        question: "ඉහත පුද්ගලයන් අතුරෙන් කාර්මික විප්ලව සමයේ සන්නිවේදන ක්ෂේත්‍රය හා සම්බන්ධ සොයා ගැනීම් කරන ලද පුද්ගලයන් දක්වෙන පිළිතුර වන්නේ,",
        options: [
            "A හා C",
            "A හා D",
            "B හා E",
            "C හා E"
        ],
        hasList34: true,
        answer: 2
    },
    {
        id: 35,
        question: "කාර්මික විප්ලවය නිසා වර්ධනය වූ සමාජ ප්‍රවණතාවක් දක්වන පිළිතුර තෝරන්න.",
        options: [
            "භාණ්ඩ හා සේවා, ලාභයටත් ඉක්මනටත් මහා පරිමාණයෙන් සැපයීමට හැකිවීම",
            "බහුජාතික ව්‍යාපාර ව්‍යාප්ත වීමට පටන් ගැනීම",
            "නාගරීකරණයේ වර්ධනය වේගවත් වීම",
            "මූල්‍ය හා බැංකු සේවා පුළුල් වීමට පටන් ගැනීම"
        ],
        answer: 3
    },
    {
        id: 36,
        question: "පළමුවැන්නෙන් වැඩි වීම දෙවැන්න ඉහළ යාමට හේතු වන බව පෙන්වන ප්‍රකාශ/පද යුගලය කුමක් ද?",
        options: [
            "A",
            "B",
            "C",
            "D"
        ],
        hasList36: true,
        answer: 1
    },
    {
        id: 37,
        question: "පළමුවැන්නේ වර්ධනයත් සමඟ දෙවැන්නේ බලවත් වීම පෙන්වන ප්‍රකාශ/පද යුගලය කුමක් ද?",
        options: [
            "A",
            "B",
            "C",
            "D"
        ],
        hasList36: true,
        answer: 2
    },
    {
        id: 38,
        question: "පළමුවැන්න හා දෙවැන්න අතර සම්බන්ධයක් නොපෙන්වන ප්‍රකාශ/පද යුගලය කුමක් ද?",
        options: [
            "A",
            "B",
            "C",
            "D"
        ],
        hasList36: true,
        answer: 4
    },
    {
        id: 39,
        question: "දෙවන ලෝක මහා සංග්‍රාම සමයේ දී කොළඹ හා ත්‍රිකුණාමලය යන නගරවලට ගුවන් ප්‍රහාර එල්ල කළ රට කුමක් ද?",
        options: [
            "ඇමරිකා එක්සත් ජනපදය",
            "ජර්මනිය",
            "ජපානය",
            "ඉතාලිය"
        ],
        answer: 3
    },
    {
        id: 40,
        question: "නොබැඳි ජාතීන්ගේ සංවිධානය පිහිටුවීමට මුලිකත්වය ගෙන කටයුතු කළ දකුණු ආසියානු රාජ්‍ය නායකයා මින් කවරෙක් ද?",
        options: [
            "මාෂල් ටිටෝ",
            "ජවහර්ලාල් නේරු",
            "අබ්දුල් ගමාල් නසාර්",
            "ලී ක්වාන් යූ"
        ],
        answer: 2
    }
];

// Context templates
const table23Template = `
<div class="table-view-card">
    <div class="table-view-title"><i class="fa-solid fa-table"></i> පහත වගුව ඇසුරින් 23 සහ 24 ප්‍රශ්නවලට පිළිතුරු සපයන්න:</div>
    <div class="custom-grid-table">
        <div class="grid-cell grid-header">රජතුමා</div>
        <div class="grid-cell grid-header">ස්ථානය</div>
        <div class="grid-cell grid-header">හමුදා ප්‍රධානියා</div>
        
        <div class="grid-cell">A - පළමුවන විමලධර්මසූරිය</div>
        <div class="grid-cell">D - රන්දෙනිවෙල</div>
        <div class="grid-cell">G - දියෝගු ද මෙලෝ</div>
        
        <div class="grid-cell">B - පළමුවන රාජසිංහ</div>
        <div class="grid-cell">E - දන්තුරේ</div>
        <div class="grid-cell">H - කොන්ස්තන්තිනු ද සා</div>
        
        <div class="grid-cell">C - දෙවන රාජසිංහ</div>
        <div class="grid-cell">F - මුල්ලේරියාව</div>
        <div class="grid-cell">J - ජෙරෝඩ් ලෝපෙස් ද සූසා</div>
    </div>
</div>
`;

const list27Template = `
<div class="table-view-card">
    <div class="table-view-title"><i class="fa-solid fa-list-ol"></i> පහත තොරතුරු ඇසුරින් 27 සහ 28 ප්‍රශ්නවලට පිළිතුරු සපයන්න:</div>
    <div style="font-size: 0.95rem; line-height: 1.6; padding-left: 0.5rem;">
        <strong>A</strong> - සර්ව ජන ඡන්ද බලය <br>
        <strong>B</strong> - රාජ්‍ය මන්ත්‍රණ සභාව <br>
        <strong>C</strong> - ජනමත විචාරණය <br>
        <strong>D</strong> - සෙනෙට් සභාව <br>
        <strong>E</strong> - සමානුපාතික නියෝජන ක්‍රමය
    </div>
</div>
`;

const list31Template = `
<div class="table-view-card">
    <div class="table-view-title"><i class="fa-solid fa-list-check"></i> පහත ගොවිජනපද ලැයිස්තුව ඇසුරින් 31 ප්‍රශ්නයට පිළිතුරු සපයන්න:</div>
    <div style="font-size: 0.95rem; line-height: 1.6; padding-left: 0.5rem; display: grid; grid-template-columns: repeat(auto-fit, minmax(120px, 1fr)); gap: 0.5rem;">
        <div><strong>A</strong> - ගල්ඔය</div>
        <div><strong>B</strong> - මින්නේරිය</div>
        <div><strong>C</strong> - කන්තලේ</div>
        <div><strong>D</strong> - මීගහජඳුර</div>
        <div><strong>E</strong> - ගිරිතිලේ</div>
    </div>
</div>
`;

const list34Template = `
<div class="table-view-card">
    <div class="table-view-title"><i class="fa-solid fa-users-gear"></i> පහත සොයාගැනීම් සිදුකල පුද්ගල නාම ඇසුරින් 34 ප්‍රශ්නයට පිළිතුරු සපයන්න:</div>
    <div style="font-size: 0.95rem; line-height: 1.6; padding-left: 0.5rem;">
        <strong>A</strong> - සැමුවෙල් මෝර්ස් <br>
        <strong>B</strong> - රොබට් ෆුල්ටන් <br>
        <strong>C</strong> - හම්ප්‍රි ඩේවි <br>
        <strong>D</strong> - ගුග්ලි මාර්කෝනි <br>
        <strong>E</strong> - ජෝන් මැකඩම්
    </div>
</div>
`;

const list36Template = `
<div class="table-view-card">
    <div class="table-view-title"><i class="fa-solid fa-circle-nodes"></i> පහත දැක්වෙන ප්‍රකාශ/පද යුගල අධ්‍යයනය කර 36, 37 සහ 38 ප්‍රශ්නවලට පිළිතුරු සපයන්න:</div>
    <div style="font-size: 0.95rem; line-height: 1.6; padding-left: 0.5rem;">
        <strong>A</strong> &nbsp;⇒&nbsp; 1. යුද ගැටුම් &nbsp;|&nbsp; 2. පරිසර දූෂණය <br>
        <strong>B</strong> &nbsp;⇒&nbsp; 1. නාසිවාදය &nbsp;|&nbsp; 2. හිට්ලර් <br>
        <strong>C</strong> &nbsp;⇒&nbsp; 1. මාර්ෂල් සැලැස්ම &nbsp;|&nbsp; 2. ඇමරිකා එක්සත් ජනපදය <br>
        <strong>D</strong> &nbsp;⇒&nbsp; 1. පළමුවන ලෝක මහා සංග්‍රාමය &nbsp;|&nbsp; 2. එක්සත් ජාතීන්ගේ සංවිධානය
    </div>
</div>
`;

// App State
let currentQuestionIndex = 0;
let userAnswers = Array(40).fill(null); // stores index of chosen option (1, 2, 3, 4) or null
let quizMode = 'practice'; // 'practice' or 'exam'
let studentName = '';
let studentIndex = '';
let timerInterval = null;
let secondsElapsed = 0;
const EXAM_TIME_LIMIT = 3600; // 60 minutes
let importStudentList = [];

// DOM Elements
const studentDashboard = document.getElementById('student-dashboard');
const quizContainer = document.getElementById('quiz-container');
const resultsContainer = document.getElementById('results-container');
const teacherContainer = document.getElementById('teacher-container');

const studentNameInput = document.getElementById('student-name');
const studentIndexInput = document.getElementById('student-index');
const modePracticeCard = document.getElementById('mode-practice');
const modeExamCard = document.getElementById('mode-exam');

const teacherViewBtn = document.getElementById('teacher-view-btn');
const studentViewBtn = document.getElementById('student-view-btn');

const quizStudentInfo = document.getElementById('quiz-student-info');
const quizModeBadge = document.getElementById('quiz-mode-badge');
const quizTimerBox = document.getElementById('quiz-timer-box');
const timerDisplay = document.getElementById('timer-display');
const quizProgressBar = document.getElementById('quiz-progress-bar');
const questionArea = document.getElementById('question-area');
const questionCounter = document.getElementById('question-counter');
const prevBtn = document.getElementById('prev-btn');
const nextBtn = document.getElementById('next-btn');
const submitQuizBtn = document.getElementById('submit-quiz-btn');

const resultMeta = document.getElementById('result-meta');
const scorePercentage = document.getElementById('score-percentage');
const scoreFraction = document.getElementById('score-fraction');
const resultVerdict = document.getElementById('result-verdict');
const statCorrect = document.getElementById('stat-correct');
const statIncorrect = document.getElementById('stat-incorrect');
const statUnanswered = document.getElementById('stat-unanswered');
const statTime = document.getElementById('stat-time');

const btnShowReview = document.getElementById('btn-show-review');
const reviewSection = document.getElementById('review-section');
const reviewCardsContainer = document.getElementById('review-cards-container');
const btnShareResults = document.getElementById('btn-share-results');
const btnDownloadJson = document.getElementById('btn-download-json');
const btnRestart = document.getElementById('btn-restart');

const themeToggle = document.getElementById('theme-toggle');

const shareModal = document.getElementById('share-modal');
const shareTextVal = document.getElementById('share-text-val');
const btnCopyText = document.getElementById('btn-copy-text');
const btnCloseModal = document.getElementById('btn-close-modal');

// History logs elements
const historySection = document.getElementById('history-section');
const historyList = document.getElementById('history-list');
const clearHistoryBtn = document.getElementById('clear-history-btn');

// Teacher Elements
const dropZone = document.getElementById('drop-zone');
const fileInput = document.getElementById('file-input');
const teacherAnalytics = document.getElementById('teacher-analytics');
const teacherTableContainer = document.getElementById('teacher-table-container');
const teacherTableBody = document.getElementById('teacher-table-body');
const btnExportCsv = document.getElementById('btn-export-csv');

const tTotalStudents = document.getElementById('t-total-students');
const tAvgScore = document.getElementById('t-avg-score');
const tMaxScore = document.getElementById('t-max-score');
const tPassRate = document.getElementById('t-pass-rate');

// Theme toggler
themeToggle.addEventListener('click', () => {
    const body = document.body;
    const isDark = body.getAttribute('data-theme') === 'dark';
    body.setAttribute('data-theme', isDark ? 'light' : 'dark');
    themeToggle.innerHTML = isDark ? '<i class="fa-solid fa-sun"></i>' : '<i class="fa-solid fa-moon"></i>';
});

// Load Attempts History from LocalStorage
function getLocalAttempts() {
    const attempts = localStorage.getItem('ol_history_attempts');
    return attempts ? JSON.parse(attempts) : [];
}

function saveLocalAttempt(attempt) {
    const attempts = getLocalAttempts();
    attempts.push(attempt);
    localStorage.setItem('ol_history_attempts', JSON.stringify(attempts));
}

function renderHistory() {
    const attempts = getLocalAttempts();
    if (attempts.length === 0) {
        historySection.style.display = 'none';
        return;
    }
    historySection.style.display = 'block';
    historyList.innerHTML = '';
    
    attempts.slice().reverse().forEach((attempt, index) => {
        const item = document.createElement('div');
        item.className = 'history-item';
        
        const dateStr = new Date(attempt.date).toLocaleString('si-LK');
        const passBadge = attempt.score >= 20 ? 
            `<span class="history-badge pass">සමත්</span>` : 
            `<span class="history-badge" style="background-color: var(--error-bg); color: var(--error);">නිර්දේශිතයි</span>`;
        
        item.innerHTML = `
            <div class="history-item-details">
                <strong style="color: var(--accent);">${attempt.studentName}</strong> (${attempt.studentIndex})<br>
                <span style="font-size: 0.8rem; color: var(--text-secondary);">${dateStr} | ක්‍රමය: ${attempt.mode === 'practice' ? 'අභ්‍යාස' : 'විභාග'} | කාලය: ${formatTime(attempt.timeElapsed)}</span>
            </div>
            <div style="display: flex; align-items: center; gap: 1rem;">
                ${passBadge}
                <div class="history-score">${attempt.score} / 40</div>
            </div>
        `;
        historyList.appendChild(item);
    });
}

clearHistoryBtn.addEventListener('click', () => {
    if (confirm("ඔබට සියලු පෙර උත්සාහයන්ගේ වාර්තා මැකීමට අවශ්‍යද?")) {
        localStorage.removeItem('ol_history_attempts');
        renderHistory();
    }
});

// View mode switchers
teacherViewBtn.addEventListener('click', () => {
    studentDashboard.style.display = 'none';
    quizContainer.style.display = 'none';
    resultsContainer.style.display = 'none';
    teacherContainer.style.display = 'block';
    
    teacherViewBtn.style.display = 'none';
    studentViewBtn.style.display = 'inline-flex';
});

studentViewBtn.addEventListener('click', () => {
    teacherContainer.style.display = 'none';
    studentDashboard.style.display = 'block';
    
    teacherViewBtn.style.display = 'inline-flex';
    studentViewBtn.style.display = 'none';
    renderHistory();
});

// Initial Setup
renderHistory();

// Welcome Screen actions
modePracticeCard.addEventListener('click', () => startQuiz('practice'));
modeExamCard.addEventListener('click', () => startQuiz('exam'));

function startQuiz(mode) {
    studentName = studentNameInput.value.trim();
    studentIndex = studentIndexInput.value.trim();
    
    if (!studentName) {
        alert("කරුණාකර ශිෂ්‍යයාගේ නම ඇතුළත් කරන්න.");
        studentNameInput.focus();
        return;
    }
    if (!studentIndex) {
        alert("කරුණාකර විභාග අංකය ඇතුළත් කරන්න.");
        studentIndexInput.focus();
        return;
    }
    
    quizMode = mode;
    currentQuestionIndex = 0;
    userAnswers = Array(40).fill(null);
    secondsElapsed = 0;
    
    quizStudentInfo.innerText = `ශිෂ්‍යයා: ${studentName} | අංකය: ${studentIndex}`;
    quizModeBadge.innerText = mode === 'practice' ? 'අභ්‍යාස ක්‍රමය' : 'විභාග ක්‍රමය';
    quizModeBadge.style.backgroundColor = mode === 'practice' ? 'var(--success-bg)' : 'var(--accent)';
    quizModeBadge.style.color = mode === 'practice' ? 'var(--success)' : '#ffffff';
    
    if (mode === 'exam') {
        quizTimerBox.style.display = 'flex';
        timerDisplay.innerText = "60:00";
        startTimer(true);
    } else {
        quizTimerBox.style.display = 'flex';
        timerDisplay.innerText = "00:00";
        startTimer(false);
    }
    
    studentDashboard.style.display = 'none';
    resultsContainer.style.display = 'none';
    teacherContainer.style.display = 'none';
    quizContainer.style.display = 'block';
    
    renderQuestion();
}

function startTimer(isCountDown) {
    if (timerInterval) clearInterval(timerInterval);
    
    timerInterval = setInterval(() => {
        secondsElapsed++;
        
        if (isCountDown) {
            let timeLeft = EXAM_TIME_LIMIT - secondsElapsed;
            if (timeLeft <= 0) {
                clearInterval(timerInterval);
                alert("කාලය අවසන්! ඔබේ පිළිතුරු ස්වයංක්‍රීයව ඇගයීමට ලක්වේ.");
                finishQuiz();
                return;
            }
            let mins = Math.floor(timeLeft / 60);
            let secs = timeLeft % 60;
            timerDisplay.innerText = `${mins.toString().padStart(2, '0')}:${secs.toString().padStart(2, '0')}`;
            if (timeLeft < 300) {
                // blink timer when less than 5 mins remaining
                timerDisplay.style.color = 'var(--error)';
            } else {
                timerDisplay.style.color = 'var(--accent)';
            }
        } else {
            let mins = Math.floor(secondsElapsed / 60);
            let secs = secondsElapsed % 60;
            timerDisplay.innerText = `${mins.toString().padStart(2, '0')}:${secs.toString().padStart(2, '0')}`;
        }
    }, 1000);
}

// Render dynamic MCQ card
function renderQuestion() {
    const q = questions[currentQuestionIndex];
    questionArea.innerHTML = '';
    
    // Check if context layout needs to be rendered
    if (q.hasTable) {
        questionArea.innerHTML += table23Template;
    } else if (q.hasList27) {
        questionArea.innerHTML += list27Template;
    } else if (q.hasList31) {
        questionArea.innerHTML += list31Template;
    } else if (q.hasList34) {
        questionArea.innerHTML += list34Template;
    } else if (q.hasList36) {
        questionArea.innerHTML += list36Template;
    }
    
    const card = document.createElement('div');
    card.className = 'question-card';
    
    // Replacing carriage returns with breaks for display
    const formattedQuestionText = q.question.replace(/\n/g, '<br>');
    
    card.innerHTML = `
        <div class="question-number">ප්‍රශ්නය ${q.id}</div>
        <div class="question-text">${formattedQuestionText}</div>
        <div class="options-container" id="options-box"></div>
    `;
    
    questionArea.appendChild(card);
    
    const optionsBox = document.getElementById('options-box');
    const selectedAnswer = userAnswers[currentQuestionIndex];
    
    q.options.forEach((opt, idx) => {
        const optionNum = idx + 1;
        const btn = document.createElement('button');
        btn.className = 'option-btn';
        if (selectedAnswer === optionNum) {
            btn.classList.add('selected');
        }
        
        btn.innerHTML = `
            <span class="option-number">${optionNum}</span>
            <span>${opt}</span>
        `;
        
        // Handle click event
        btn.addEventListener('click', () => selectOption(btn, optionNum));
        
        // If in practice mode and question has already been answered, lock buttons and color correctly
        if (quizMode === 'practice' && selectedAnswer !== null) {
            btn.disabled = true;
            if (optionNum === q.answer) {
                btn.classList.add('correct');
            } else if (selectedAnswer === optionNum) {
                btn.classList.add('incorrect');
            }
        }
        
        optionsBox.appendChild(btn);
    });
    
    // Update progress bar
    const progress = ((currentQuestionIndex + 1) / questions.length) * 100;
    quizProgressBar.style.width = `${progress}%`;
    
    // Update counter
    questionCounter.innerText = `ප්‍රශ්න ${currentQuestionIndex + 1} / ${questions.length}`;
    
    // Handle nav buttons states
    prevBtn.disabled = currentQuestionIndex === 0;
    
    if (currentQuestionIndex === questions.length - 1) {
        nextBtn.style.display = 'none';
        submitQuizBtn.style.display = 'inline-flex';
    } else {
        nextBtn.style.display = 'inline-flex';
        submitQuizBtn.style.display = 'none';
    }
}

function selectOption(btn, num) {
    // Visual click indicator
    btn.classList.add('clicked');
    setTimeout(() => btn.classList.remove('clicked'), 150);

    const q = questions[currentQuestionIndex];
    userAnswers[currentQuestionIndex] = num;
    
    if (quizMode === 'practice') {
        // Show correct / incorrect immediately
        const optionsBox = document.getElementById('options-box');
        const buttons = optionsBox.getElementsByClassName('option-btn');
        
        for (let b of buttons) {
            b.disabled = true;
            const currentNum = parseInt(b.querySelector('.option-number').innerText);
            if (currentNum === q.answer) {
                b.classList.add('correct');
            } else if (currentNum === num) {
                b.classList.add('incorrect');
            }
        }
    } else {
        // Exam mode - just select
        const optionsBox = document.getElementById('options-box');
        const buttons = optionsBox.getElementsByClassName('option-btn');
        for (let b of buttons) {
            b.classList.remove('selected');
        }
        btn.classList.add('selected');
    }
}

// Navigation Events
nextBtn.addEventListener('click', () => {
    if (currentQuestionIndex < questions.length - 1) {
        currentQuestionIndex++;
        renderQuestion();
    }
});

prevBtn.addEventListener('click', () => {
    if (currentQuestionIndex > 0) {
        currentQuestionIndex--;
        renderQuestion();
    }
});

submitQuizBtn.addEventListener('click', () => {
    let unansweredCount = userAnswers.filter(ans => ans === null).length;
    if (unansweredCount > 0) {
        if (!confirm(`ඔබ තවමත් ප්‍රශ්න ${unansweredCount} කට පිළිතුරු සපයා නැත. අවසන් කිරීමට අවශ්‍ය බව විශ්වාසද?`)) {
            return;
        }
    }
    finishQuiz();
});

function formatTime(secs) {
    let m = Math.floor(secs / 60);
    let s = secs % 60;
    return `${m.toString().padStart(2, '0')}:${s.toString().padStart(2, '0')}`;
}

// Finish Quiz & Show Results
function finishQuiz() {
    if (timerInterval) clearInterval(timerInterval);
    
    // Calculate results
    let correct = 0;
    let incorrect = 0;
    let unanswered = 0;
    
    questions.forEach((q, idx) => {
        const uAns = userAnswers[idx];
        if (uAns === null) {
            unanswered++;
        } else if (uAns === q.answer) {
            correct++;
        } else {
            incorrect++;
        }
    });
    
    const percentage = Math.round((correct / questions.length) * 100);
    
    // Generate result verdict
    let verdict = "";
    if (percentage >= 75) {
        verdict = "විශිෂ්ට සාමාර්ථයක්! (A සාමාර්ථයකි) 🎉";
    } else if (percentage >= 65) {
        verdict = "ඉතා හොඳ සාමාර්ථයක්! (B සාමාර්ථයකි) 🌟";
    } else if (percentage >= 50) {
        verdict = "සාමාන්‍ය සාමාර්ථයක්! (C සාමාර්ථයකි) 👍";
    } else if (percentage >= 35) {
        verdict = "දුර්වල සාමාර්ථයක්! (S සාමාර්ථයකි) 📚";
    } else {
        verdict = "තවත් උත්සාහ කරන්න! (F සාමාර්ථයකි) 💪";
    }
    
    // Update DOM
    resultMeta.innerText = `ශිෂ්‍යයා: ${studentName} | විභාග අංකය: ${studentIndex} | ක්‍රමය: ${quizMode === 'practice' ? 'අභ්‍යාස' : 'විභාග'}`;
    scorePercentage.innerText = `${percentage}%`;
    scoreFraction.innerText = `${correct} / ${questions.length}`;
    resultVerdict.innerText = verdict;
    
    statCorrect.innerText = correct;
    statIncorrect.innerText = incorrect;
    statUnanswered.innerText = unanswered;
    statTime.innerText = formatTime(secondsElapsed);
    
    // Hide/Show containers
    quizContainer.style.display = 'none';
    resultsContainer.style.display = 'block';
    
    // Save to local storage attempts
    saveLocalAttempt({
        studentName,
        studentIndex,
        mode: quizMode,
        score: correct,
        timeElapsed: secondsElapsed,
        date: new Date().getTime()
    });
}

// Show Answers Review Cards
btnShowReview.addEventListener('click', () => {
    if (reviewSection.style.display === 'block') {
        reviewSection.style.display = 'none';
        btnShowReview.innerHTML = '<i class="fa-solid fa-magnifying-glass"></i> පිළිතුරු පත්‍රය පරීක්ෂා කරන්න';
        return;
    }
    
    reviewCardsContainer.innerHTML = '';
    
    questions.forEach((q, idx) => {
        const uAns = userAnswers[idx];
        const isCorrect = uAns === q.answer;
        
        const card = document.createElement('div');
        card.className = 'question-card';
        card.style.borderColor = isCorrect ? 'var(--success)' : (uAns === null ? 'var(--border-color)' : 'var(--error)');
        
        let statusBadge = '';
        if (uAns === null) {
            statusBadge = `<span class="history-badge" style="background-color: var(--border-color); margin-bottom: 0.5rem; display: inline-block;">පිළිතුරු සපයා නැත</span>`;
        } else if (isCorrect) {
            statusBadge = `<span class="history-badge pass" style="margin-bottom: 0.5rem; display: inline-block;"><i class="fa-solid fa-check"></i> නිවැරදියි</span>`;
        } else {
            statusBadge = `<span class="history-badge" style="background-color: var(--error-bg); color: var(--error); margin-bottom: 0.5rem; display: inline-block;"><i class="fa-solid fa-xmark"></i> වැරදියි</span>`;
        }
        
        let optionsHtml = '';
        q.options.forEach((opt, oIdx) => {
            const optNum = oIdx + 1;
            let optClass = 'option-btn';
            
            if (optNum === q.answer) {
                optClass += ' correct';
            } else if (optNum === uAns && !isCorrect) {
                optClass += ' incorrect';
            }
            
            optionsHtml += `
                <div class="${optClass}" style="pointer-events: none; margin-bottom: 0.5rem; width: 100%;">
                    <span class="option-number">${optNum}</span>
                    <span>${opt}</span>
                </div>
            `;
        });
        
        card.innerHTML = `
            <div>
                ${statusBadge}
                <div class="question-number">ප්‍රශ්නය ${q.id}</div>
                <div class="question-text" style="font-size: 1.05rem; margin-bottom: 1.5rem;">${q.question.replace(/\n/g, '<br>')}</div>
                <div>${optionsHtml}</div>
            </div>
        `;
        
        reviewCardsContainer.appendChild(card);
    });
    
    reviewSection.style.display = 'block';
    btnShowReview.innerHTML = '<i class="fa-solid fa-eye-slash"></i> පිළිතුරු පත්‍රය සඟවන්න';
    
    // Smooth scroll down to review
    reviewSection.scrollIntoView({ behavior: 'smooth' });
});

// Share results text popup
btnShareResults.addEventListener('click', () => {
    let correct = parseInt(statCorrect.innerText);
    let incorrect = parseInt(statIncorrect.innerText);
    let unanswered = parseInt(statUnanswered.innerText);
    let percentage = scorePercentage.innerText;
    
    let shareText = `📚 *ඉතිහාසය පියස - ප්‍රතිඵල වාර්තාව*\n\n`;
    shareText += `👤 ශිෂ්‍යයා: ${studentName}\n`;
    shareText += `🆔 විභාග අංකය: ${studentIndex}\n`;
    shareText += `📝 විභාගය: 2016 අ.පො.ස. (සා.පෙළ) ඉතිහාසය I\n`;
    shareText += `⚙️ ක්‍රමය: ${quizMode === 'practice' ? 'අභ්‍යාස' : 'විභාග'}\n`;
    shareText += `⏱️ ගතවූ කාලය: ${formatTime(secondsElapsed)}\n\n`;
    shareText += `✅ නිවැරදි පිළිතුරු: ${correct} / 40\n`;
    shareText += `❌ වැරදි පිළිතුරු: ${incorrect}\n`;
    shareText += `⚪ පිළිතුරු නොදුන්: ${unanswered}\n`;
    shareText += `📊 සාමාර්ථ ප්‍රතිශතය: ${percentage}\n`;
    shareText += `🏆 ප්‍රතිඵලය: ${resultVerdict.innerText.split('!')[0]}\n\n`;
    shareText += `_හිමිකම © ඉතිහාසය පියස_`;
    
    shareTextVal.value = shareText;
    shareModal.style.display = 'flex';
});

btnCopyText.addEventListener('click', () => {
    shareTextVal.select();
    document.execCommand('copy');
    btnCopyText.innerHTML = '<i class="fa-solid fa-check"></i> Copied!';
    setTimeout(() => {
        btnCopyText.innerHTML = '<i class="fa-solid fa-copy"></i> Copy Text';
    }, 2000);
});

btnCloseModal.addEventListener('click', () => {
    shareModal.style.display = 'none';
});

// Download JSON attempt file for teacher
btnDownloadJson.addEventListener('click', () => {
    const reportData = {
        studentName,
        studentIndex,
        examName: "2016 GCE O/L History I",
        mode: quizMode,
        timeElapsed: secondsElapsed,
        correctAnswers: parseInt(statCorrect.innerText),
        incorrectAnswers: parseInt(statIncorrect.innerText),
        unansweredAnswers: parseInt(statUnanswered.innerText),
        score: parseInt(statCorrect.innerText),
        percentage: scorePercentage.innerText,
        date: new Date().toISOString(),
        answers: userAnswers
    };
    
    const dataStr = "data:text/json;charset=utf-8," + encodeURIComponent(JSON.stringify(reportData, null, 2));
    const downloadAnchor = document.createElement('a');
    downloadAnchor.setAttribute("href", dataStr);
    
    const filename = `result_${studentName.replace(/\s+/g, '_')}_${studentIndex}.json`;
    downloadAnchor.setAttribute("download", filename);
    document.body.appendChild(downloadAnchor);
    downloadAnchor.click();
    downloadAnchor.remove();
});

// Restart Quiz
btnRestart.addEventListener('click', () => {
    resultsContainer.style.display = 'none';
    studentDashboard.style.display = 'block';
    reviewSection.style.display = 'none';
    btnShowReview.innerHTML = '<i class="fa-solid fa-magnifying-glass"></i> පිළිතුරු පත්‍රය පරීක්ෂා කරන්න';
    renderHistory();
});

// TEACHER ANALYTICS LOGIC (JSON File parsing & Drop-zone)
const dropZoneEvents = ['dragenter', 'dragover', 'dragleave', 'drop'];
dropZoneEvents.forEach(eventName => {
    dropZone.addEventListener(eventName, preventDefaults, false);
});

function preventDefaults(e) {
    e.preventDefault();
    e.stopPropagation();
}

['dragenter', 'dragover'].forEach(eventName => {
    dropZone.addEventListener(eventName, () => {
        dropZone.style.borderColor = 'var(--accent)';
        dropZone.style.backgroundColor = 'rgba(99, 102, 241, 0.05)';
    }, false);
});

['dragleave', 'drop'].forEach(eventName => {
    dropZone.addEventListener(eventName, () => {
        dropZone.style.borderColor = 'var(--border-color)';
        dropZone.style.backgroundColor = 'var(--bg-secondary)';
    }, false);
});

dropZone.addEventListener('drop', handleDrop, false);
fileInput.addEventListener('change', handleFileSelect, false);

function handleDrop(e) {
    const dt = e.dataTransfer;
    const files = dt.files;
    processFiles(files);
}

function handleFileSelect(e) {
    const files = e.target.files;
    processFiles(files);
}

function processFiles(files) {
    let filesLoaded = 0;
    const targetCount = files.length;
    
    for (let file of files) {
        if (file.type !== 'application/json' && !file.name.endsWith('.json')) {
            alert(`ප්‍රතික්ෂේප කරන ලදී: '${file.name}' JSON ගොනුවක් නොවේ.`);
            continue;
        }
        
        const reader = new FileReader();
        reader.onload = function(event) {
            try {
                const data = JSON.parse(event.target.result);
                // Basic validation
                if (data.studentName && data.studentIndex && data.percentage) {
                    // Check if duplicate student index
                    const existingIdx = importStudentList.findIndex(s => s.studentIndex === data.studentIndex);
                    if (existingIdx !== -1) {
                        importStudentList[existingIdx] = data; // overwrite
                    } else {
                        importStudentList.push(data);
                    }
                } else {
                    alert(`ගොනුව වැරදිය: '${file.name}' වල අවශ්‍ය දත්ත ඇතුළත් නොවේ.`);
                }
            } catch (e) {
                alert(`දෝෂයකි: '${file.name}' කියවීමට නොහැක.`);
            }
            
            filesLoaded++;
            if (filesLoaded === targetCount) {
                updateTeacherView();
            }
        };
        reader.readAsText(file);
    }
}

function updateTeacherView() {
    if (importStudentList.length === 0) return;
    
    // Sort students by score desc
    importStudentList.sort((a, b) => b.correctAnswers - a.correctAnswers);
    
    teacherAnalytics.style.display = 'block';
    teacherTableContainer.style.display = 'block';
    teacherTableBody.innerHTML = '';
    
    let totalScore = 0;
    let maxScore = 0;
    let passes = 0;
    
    importStudentList.forEach(student => {
        totalScore += student.correctAnswers;
        if (student.correctAnswers > maxScore) {
            maxScore = student.correctAnswers;
        }
        
        const percent = parseInt(student.percentage);
        if (percent >= 50) {
            passes++;
        }
        
        const tr = document.createElement('tr');
        const dateFormatted = student.date ? new Date(student.date).toLocaleDateString('si-LK') : '-';
        const modeText = student.mode === 'practice' ? 'අභ්‍යාස' : 'විභාග';
        
        tr.innerHTML = `
            <td><strong>${student.studentName}</strong></td>
            <td>${student.studentIndex}</td>
            <td><span class="history-badge">${modeText}</span></td>
            <td>${dateFormatted}</td>
            <td style="color: var(--success); font-weight: 500;">${student.correctAnswers}</td>
            <td style="color: var(--error); font-weight: 500;">${student.incorrectAnswers}</td>
            <td style="font-weight: 700; color: var(--accent);">${student.correctAnswers} / 40</td>
            <td><strong>${student.percentage}</strong></td>
            <td>${formatTime(student.timeElapsed)}</td>
        `;
        teacherTableBody.appendChild(tr);
    });
    
    const avgScoreVal = Math.round(((totalScore / importStudentList.length) / 40) * 100);
    const passRateVal = Math.round((passes / importStudentList.length) * 100);
    
    tTotalStudents.innerText = importStudentList.length;
    tAvgScore.innerText = `${avgScoreVal}%`;
    tMaxScore.innerText = `${maxScore} / 40`;
    tPassRate.innerText = `${passRateVal}%`;
}

// Export teacher table to CSV
btnExportCsv.addEventListener('click', () => {
    if (importStudentList.length === 0) return;
    
    let csvContent = "data:text/csv;charset=utf-8,";
    csvContent += "Name,Index No,Mode,Date,Correct,Incorrect,Score,Percentage,Time Elapsed\n";
    
    importStudentList.forEach(s => {
        const dateVal = s.date ? new Date(s.date).toLocaleDateString('en-US') : '-';
        const modeText = s.mode === 'practice' ? 'Practice' : 'Exam';
        const nameEscaped = s.studentName.replace(/"/g, '""');
        
        csvContent += `"${nameEscaped}","${s.studentIndex}","${modeText}","${dateVal}",${s.correctAnswers},${s.incorrectAnswers},${s.correctAnswers},"${s.percentage}","${formatTime(s.timeElapsed)}"\n`;
    });
    
    const encodedUri = encodeURI(csvContent);
    const link = document.createElement("a");
    link.setAttribute("href", encodedUri);
    link.setAttribute("download", "student_scores_history.csv");
    document.body.appendChild(link);
    link.click();
    link.remove();
});
