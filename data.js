// Everything you may want to edit lives here: the calendar, the recordings, the text.
// Margazhi 1 for the current season (year, month, day). Change this each year.
const START = [2026, 12, 16];

// "yt" is a YouTube video id, streamed from the Devotional TV channel's own upload.
// "mean" summarises the commentary of Srimath Andavan Sri Gopaladesika Mahadesikan, translated by C.G. Balaji (sadagopan.org).
// "iast" is Sunder Kidambi's text (prapatti.com), regrouped so its lines pair one to one with "verse" lines.
const PASURAMS = [
 {
  "n": 1,
  "ta": "மார்கழித் திங்கள்",
  "en": "Margazhi Thingal",
  "place": "The river steps",
  "mean": "It is the full-moon day of Margazhi, the month Sri Krishna calls his own in the Bhagavad Gita. Andal imagines herself as a cowherd girl in Ayarpadi, the village where Krishna grew up. She calls her friends to take a vow: for the whole month they will rise before dawn, bathe in the river, give up small luxuries and sing to Krishna.\n\nThe girls worry that he won't be allowed to join them, because his foster father Nandagopa guards him with a sharp spear. Don't be afraid, Andal says. He is the lion cub of his mother Yashoda, with skin like a rain cloud and eyes like a lotus. His face is as fierce as the sun to those who do wrong, and as gentle as the full moon to those who love him. He is Narayana, Vishnu himself, and he will give them what they seek.",
  "friend": null,
  "verse": [
   "மார்கழித் திங்கள் மதிநிறைந்த நன்னாளால்",
   "நீராடப் போதுவீர் போதுமினோ நேரிழையீர்",
   "சீர்மல்கும் ஆய்ப்பாடிச் செல்வச் சிறுமீர்காள்",
   "கூர்வேல் கொடுந்தொழிலன் நந்தகோபன் குமரன்",
   "ஏரார்ந்த கண்ணி யசோதை இளஞ்சிங்கம்",
   "கார்மேனிச் செங்கண் கதிர்மதியம் போல் முகத்தான்",
   "நாராயணனே நமக்கே பறை தருவான்",
   "பாரோர் புகழப் படிந்தேலோர் எம்பாவாய்"
  ],
  "iast": [
   "mārgazi ttiṅgaḻ madi niṟainda nannāḻāl",
   "nīrāḍa ppōduvīr pōduminō nēr izaiyīr",
   "śīr malgum āyppāḍi ccelva cciṟumīrgāḻ",
   "kūr vēl koḍun tozilan nandagōban kumaran",
   "ērārnda kaṇṇi yaśōdai iḻam śiṅgam",
   "kārmēni cceṅgaṇ kadirmadiyam pōl mugattān",
   "nārāyaṇanē namakkē paṟai taruvān",
   "pārōr pugaza ppaḍindēlōr em pāvāy"
  ],
  "yt": "KUx73gogWx0"
 },
 {
  "n": 2,
  "ta": "வையத்து",
  "en": "Vaiyathu Vazhveergal",
  "place": "The village street",
  "mean": "Andal explains how she and her friends will keep their vow. They will bathe early each morning and sing of Vishnu, who rests on the ocean of milk. They will not eat ghee, drink milk, line their eyes with kajal or wear flowers in their hair.\n\nThe vow is also about how they treat other people. They will do nothing forbidden and say nothing that hurts anyone. They will give to those who ask, and even to those who are too shy to ask. If they have nothing to give, they will guide the person to someone who can help. Giving things up is not meant to feel like a punishment: when the mind is full of Krishna, Andal says, you hardly notice what you are missing.",
  "friend": null,
  "verse": [
   "வையத்து வாழ்வீர்காள்! நாமும் நம் பாவைக்குச்",
   "செய்யும் கிரிசைகள் கேளீரோ, பாற்கடலுள்",
   "பையத் துயின்ற பரமன் அடி பாடி",
   "நெய்யுண்ணோம் பாலுண்ணோம் நாட்காலே நீராடி",
   "மையிட்டு எழுதோம் மலரிட்டு நாம் முடியோம்",
   "செய்யாதன செய்யோம் தீக்குறளை சென்றோதோம்",
   "ஐயமும் பிச்சையும் ஆந்தனையும் கை காட்டி",
   "உய்யுமாறு எண்ணி உகந்தேலோர் எம்பாவாய்"
  ],
  "iast": [
   "vaiyattu vāzvīrgāḻ! nāmum nam pāvaikku",
   "śeyyum kiriśaigaḻ kēḻīrō pāṟkaḍaluḻ",
   "paiya ttuyinṟa paraman aḍi pāḍi",
   "ney uṇṇōm pāl uṇṇōm nāṭkālē nīr āḍi",
   "maiyiṭṭezudōm malariṭṭu nām muḍiyōm",
   "śeyyādana śeyyōm tīkkuṟaḻai śenṟōdōm",
   "aiyamum piccaiyum āndanaiyum kai kāṭṭi",
   "uyyumāṟeṇṇi ugandēlōr em pāvāy"
  ],
  "yt": "MB6Cwr0Tk2s"
 },
 {
  "n": 3,
  "ta": "ஓங்கி உலகளந்த",
  "en": "Ongi Ulagalandha",
  "place": "The paddy fields",
  "mean": "Andal sings of Vamana, a form Vishnu took as a small boy. King Mahabali had taken over the worlds of the Devas, the celestial beings. Vamana asked him for just three steps of land, and the generous king agreed. The boy then grew so large that one step covered the earth and the next covered the sky. With no room left for the third, Mahabali offered his own head.\n\nSing his name and keep the vow, Andal says, and the whole land will do well. Rain will fall three times a month, without floods or drought. Fish will leap among the tall rice plants, bees will sleep in the water lilies, and healthy cows will fill every pot with milk. The greatest gift of all is Sri Krishna himself.",
  "friend": null,
  "verse": [
   "ஓங்கி உலகளந்த உத்தமன் பேர் பாடி",
   "நாங்கள் நம் பாவைக்குச் சாற்றி நீராடினால்",
   "தீங்கின்றி நாடெல்லாம் திங்கள் மும்மாரி பெய்து",
   "ஓங்கு பெருஞ்செந்நெல் ஊடு கயல் உகளப்",
   "பூங்குவளைப் போதில் பொறிவண்டு கண்படுப்பத்",
   "தேங்காதே புக்கிருந்து சீர்த்த முலை பற்றி",
   "வாங்கக் குடம் நிறைக்கும் வள்ளல் பெரும்பசுக்கள்",
   "நீங்காத செல்வம் நிறைந்தேலோர் எம்பாவாய்"
  ],
  "iast": [
   "ōṅgi ulagaḻanda uttaman pēr pāḍi",
   "nāṅgaḻ nam pāvaikku ccāṭri nīr āḍināl",
   "tīṅginṟi nāḍellām tiṅgaḻ mummāri peydu",
   "ōṅgu peṟuñjennel ūḍu kayal ugaḻa",
   "pūṅguvaḻai ppōdil poṟivaṇḍu kaṇ paḍuppa",
   "tēṅgādē pukkirundu śīrtta mulai paṭri",
   "vāṅga kuḍam niṟaikkum vaḻḻal perum paśukkaḻ",
   "nīṅgāda śelvam niṟaindēlōr em pāvāy"
  ],
  "yt": "RkhnRj36Abw"
 },
 {
  "n": 4,
  "ta": "ஆழி மழைக்கண்ணா",
  "en": "Aazhi Mazhai Kanna",
  "place": "Under the rain clouds",
  "mean": "The Deva of rain, Indra, comes to the girls and asks how he can serve them. Andal tells him exactly what to do. Drink deeply from the ocean, rise into the sky and turn as dark as Vishnu. Flash like the bright discus in his right hand, and rumble like the conch in his left. Then pour down like the arrows from his bow, but gently, so that the world may live and the girls can enjoy their Margazhi bath.\n\nShe asks for rain for everyone, not only for her own village. The commentary compares a good teacher to this cloud. A cloud takes salty water from the sea and gives it back sweet and fresh. In the same way, a teacher travels from place to place, turns deep learning into something people can use, and asks for nothing in return.",
  "friend": null,
  "verse": [
   "ஆழி மழைக் கண்ணா! ஒன்று நீ கை கரவேல்",
   "ஆழியுள் புக்கு முகந்து கொடார்த்தேறி",
   "ஊழி முதல்வன் உருவம் போல் மெய் கறுத்துப்",
   "பாழியந்தோள் உடைப் பத்மநாபன் கையில்",
   "ஆழி போல் மின்னி வலம்புரி போல் நின்றதிர்ந்து",
   "தாழாதே சார்ங்கம் உதைத்த சரமழை போல்",
   "வாழ உலகினில் பெய்திடாய் நாங்களும்",
   "மார்கழி நீராட மகிழ்ந்தேலோர் எம்பாவாய்"
  ],
  "iast": [
   "āzi mazaikkaṇṇā! onṟu nī kai karavēl",
   "āzi uḻ pukku mugandu koḍārttēṟi",
   "ūzi mudalvan uruvam pōl mey kaṟuttu",
   "pāziyan tōḻuḍai ppaṟpanāban kaiyil",
   "āzi pōl minni valamburi pōl ninṟadirndu",
   "tāzādē śārṅgam udaitta śaramazai pōl",
   "vāza ulaginil peydiḍāy nāṅgaḻum",
   "mārgazi nīrāḍa magizndēlōr em pāvāy"
  ],
  "yt": "EAXKEXygrtk"
 },
 {
  "n": 5,
  "ta": "மாயனை",
  "en": "Maayanai",
  "place": "The flower ghat",
  "mean": "One of the girls is worried. Good deeds often run into trouble, she says, so what if something stops them from keeping their vow? Another friend tells her to think of Sri Krishna, who was born in Mathura and played on the banks of the river Yamuna. He is full of surprises. He once let his mother Yashoda tie him up with a rope for being naughty, and the marks it left on his waist gave him the name Damodara.\n\nCome to him with a clean heart, she says. Offer fresh flowers with your hands, sing his names with your voice and hold him in your mind. When all three work together, the mistakes of the past, and even those still to come, burn away like cotton in a fire. Nothing will then stand in the way of the vow.",
  "friend": null,
  "verse": [
   "மாயனை மன்னு வடமதுரை மைந்தனைத்",
   "தூய பெருநீர் யமுனைத் துறைவனை",
   "ஆயர் குலத்தினில் தோன்றும் அணிவிளக்கைத்",
   "தாயைக் குடல் விளக்கம் செய்த தாமோதரனைத்",
   "தூயோமாய் வந்து நாம் தூமலர் தூவித் தொழுது",
   "வாயினால் பாடி மனத்தினால் சிந்திக்கப்",
   "போய பிழையும் புகுதருவான் நின்றனவும்",
   "தீயினில் தூசாகும் செப்பேலோர் எம்பாவாய்"
  ],
  "iast": [
   "māyanai mannu vaḍamadurai maindanai",
   "tūya perunīr yamunai ttuṟaivanai",
   "āyar kulattinil tōnṟum aṇi viḻakkai",
   "tāyai kkuḍal viḻakkam śeyda tāmōdaranai",
   "tūyōmāy vandu nām tūmalar tūvi ttozudu",
   "vāyināl pāḍi manattināl śindikka",
   "pōya pizaiyum pugudaruvān ninṟanavum",
   "tīyinil tūśāgum śeppēlōr em pāvāy"
  ],
  "yt": "jXrrnCUVFAM"
 },
 {
  "n": 6,
  "ta": "புள்ளும் சிலம்பின",
  "en": "Pullum Silambina",
  "place": "The first friend's house",
  "mean": "Andal and her friends reach the first house, where a girl is still asleep. She wants proof that it is really morning. Listen, they say: the birds are chirping, and the white conch is sounding at the temple of Vishnu, who rides the great eagle Garuda. The sages are waking too, softly saying “Hari”, one of Vishnu's names, so as not to disturb him in their hearts.\n\nAndal reminds her of how baby Krishna overcame two demons sent by his cruel uncle, King Kamsa. Putana came disguised as a loving mother to feed him poisoned milk, but he drank away her life and still granted her liberation. Another hid in a cart, and Krishna broke it with a kick of his tiny foot. Andal calls her friend to get up and come and worship him.",
  "friend": "The little one",
  "verse": [
   "புள்ளும் சிலம்பின காண் புள்ளரையன் கோயிலில்",
   "வெள்ளை விளிசங்கின் பேரரவம் கேட்டிலையோ",
   "பிள்ளாய் எழுந்திராய் பேய்முலை நஞ்சுண்டு",
   "கள்ளச் சகடம் கலக்கழியக் காலோச்சி",
   "வெள்ளத்தரவில் துயிலமர்ந்த வித்தினை",
   "உள்ளத்துக் கொண்டு முனிவர்களும் யோகிகளும்",
   "மெள்ள எழுந்து அரியென்ற பேரரவம்",
   "உள்ளம் புகுந்து குளிர்ந்தேலோர் எம்பாவாய்"
  ],
  "iast": [
   "puḻḻum śilambina kāṇ puḻḻaraiyan kōyil",
   "veḻḻai viḻi śaṅgin pēr aravam kēṭṭilaiyō",
   "piḻḻāy! ezundirāy pēymulai nañjuṇḍu",
   "kaḻḻa ccagaḍam kalakkaziya kkālōcci",
   "veḻḻattaravil tuyil amarnda vittinai",
   "uḻḻattu kkoṇḍu munivargaḻum yōgigaḻum",
   "meḻḻa ezundari enṟa pēr aravam",
   "uḻḻam pugundu kuḻirndēlōr em pāvāy"
  ],
  "yt": "27ti-gJLSRE"
 },
 {
  "n": 7,
  "ta": "கீசு கீசு",
  "en": "Keesu Keesu",
  "place": "The house of churning curd",
  "mean": "The girl in this house is the leader of the group, and she had planned to be up early. Now she is the one still in bed. Can't you hear the sparrows chattering, her friends ask, as they part for the day? The women of the village are churning curd into butter, and their bangles and necklaces are jingling. The scent of their hair is drifting through the streets.\n\nShe answers sleepily that people churn butter at all hours here, because the cows give so much milk now that Sri Krishna has come. So her friends try something else. They sing of how Krishna fought Keshi, a demon who came as a wild horse, and won. Through the window they see her face light up at the news. She gets up at once and comes out to join them.",
  "friend": "The leader who overslept",
  "verse": [
   "கீசு கீசென்று எங்கும் ஆனைச்சாத்தன் கலந்து",
   "பேசின பேச்சரவம் கேட்டிலையோ பேய்ப்பெண்ணே",
   "காசும் பிறப்பும் கலகலப்பக் கைபேர்த்து",
   "வாச நறுங்குழல் ஆய்ச்சியர் மத்தினால்",
   "ஓசை படுத்த தயிரரவம் கேட்டிலையோ",
   "நாயகப் பெண்பிள்ளாய் நாராயணன் மூர்த்தி",
   "கேசவனைப் பாடவும் நீ கேட்டே கிடத்தியோ",
   "தேசமுடையாய் திறவேலோர் எம்பாவாய்"
  ],
  "iast": [
   "kīśu kīśenṟeṅgum ānaiccāttan kalandu",
   "pēśina pēccaravam kēṭṭilaiyō pēy ppeṇṇē",
   "kāśum piṟappum kala kalappa kkai pērttu",
   "vāśa naṟum kuzal āycciyar mattināl",
   "ōśai paḍutta tayir aravam kēṭṭilaiyō",
   "nāyaga ppeṇ piḻḻāy! nārāyaṇan mūrtti",
   "kēśavanai ppāḍavum nī kēṭṭē kiḍattiyō",
   "tēśam uḍaiyāy! tiṟavēlōr em pāvāy"
  ],
  "yt": "leyGCupi4jo"
 },
 {
  "n": 8,
  "ta": "கீழ்வானம்",
  "en": "Keezhvaanam",
  "place": "The buffalo pasture",
  "mean": "The girl in this house is especially dear to Sri Krishna, and her friends don't want to go without her. The eastern sky is already bright, they call. She teases them from inside: that is only the glow of your own lovely faces. No, they say, the buffaloes are already out, grazing on the dewy grass.\n\nThe other girls were in a hurry to reach Krishna, but Andal has asked them to wait. Going together matters, she says, and the group isn't complete without this friend. They will sing of Krishna, who defeated the horse demon Keshi and the wrestlers sent by King Kamsa. With someone he loves so much walking in front, they feel sure he will listen to them, ask what they need and be kind.",
  "friend": "The eager one they waited for",
  "verse": [
   "கீழ்வானம் வெள்ளென்று எருமை சிறுவீடு",
   "மேய்வான் பரந்தன காண் மிக்குள்ள பிள்ளைகளும்",
   "போவான் போகின்றாரைப் போகாமல் காத்துன்னைக்",
   "கூவுவான் வந்து நின்றோம் கோதுகலமுடைய",
   "பாவாய் எழுந்திராய் பாடிப் பறைகொண்டு",
   "மாவாய் பிளந்தானை மல்லரை மாட்டிய",
   "தேவாதி தேவனைச் சென்றுநாம் சேவித்தால்",
   "ஆவாவென்று ஆராய்ந்து அருளேலோர் எம்பாவாய்"
  ],
  "iast": [
   "kīzvānam veḻḻenṟerumai śiṟu vīḍu",
   "mēyvān parandana kāṇ mikkuḻḻa piḻḻaigaḻum",
   "pōvān pōginṟārai ppōgāmal kāttu unnai",
   "kkūvuvān vandu ninṟōm kōdu kalam uḍaiya",
   "pāvāy! ezundirāy pāḍi ppaṟai koṇḍu",
   "māvāy piḻandānai mallarai māṭṭiya",
   "tēvādidēvanai ccenṟu nām śēvittāl",
   "āvā enṟārāyndaruḻēlōr em pāvāy"
  ],
  "yt": "x1HvHpzBo4k"
 },
 {
  "n": 9,
  "ta": "தூமணி மாடத்து",
  "en": "Thoomani Maadathu",
  "place": "The jewelled house",
  "mean": "This is a wealthy home, shining with gems. Lamps glow all around, incense scents the air, and a girl sleeps on a soft bed. Her friends outside miss Sri Krishna so much that no bed feels comfortable to them. They ask her to unlatch the door, but she doesn't stir.\n\nSo they call to her mother. Aunt, please wake her! Is your daughter mute, or deaf, or has someone put her under a sleeping spell? Andal suggests singing the many names of Vishnu, and at last the girl wakes and joins them. His names are said to be even more powerful than he is. When Draupadi, a queen in the Mahabharata, was being shamed in front of a royal court, she called out his names, and the cloth that covered her became endless.",
  "friend": "The cousin on the soft bed",
  "verse": [
   "தூமணி மாடத்துச் சுற்றும் விளக்கெரியத்",
   "தூபம் கமழத் துயிலணைமேல் கண்வளரும்",
   "மாமான் மகளே மணிக்கதவம் தாள் திறவாய்",
   "மாமீர் அவளை எழுப்பீரோ உன்மகள்தான்",
   "ஊமையோ அன்றிச் செவிடோ அனந்தலோ",
   "ஏமப் பெருந்துயில் மந்திரப்பட்டாளோ",
   "மாமாயன் மாதவன் வைகுந்தன் என்றென்று",
   "நாமம் பலவும் நவின்றேலோர் எம்பாவாய்"
  ],
  "iast": [
   "tūmaṇi māḍattu ccuṭrum viḻakkeriya",
   "tūpam kamaza ttuyil aṇaimēl kaṇ vaḻarum",
   "māmān magaḻē! maṇi kkadavam tāḻ tiṟavāy",
   "māmīr! avaḻai ezuppīrō un magaḻ tān",
   "ūmaiyō anṟi cceviḍō anandalō",
   "ēma pperun tuyil mandira ppaṭṭāḻō",
   "māmāyan mādavan vaigundan enṟenṟu",
   "nāmam palavum navinṟēlōr em pāvāy"
  ],
  "yt": "auxvjum9eGo"
 },
 {
  "n": 10,
  "ta": "நோற்றுச் சுவர்க்கம்",
  "en": "Notru Suvargam",
  "place": "The tulasi courtyard",
  "mean": "The girl in this house has already placed her life in Sri Krishna's hands, so she sleeps without a worry. Her friends don't know this. If you won't open the door, they ask, could you at least answer us? They can smell tulasi, the sacred basil that Krishna wears, and they suspect he has been visiting her.\n\nShe pretends to snore. Then they tease her about Kumbhakarna, the giant in the Ramayana who slept for months at a time. Did he lose a sleeping contest to you, they ask, and hand over all his sleep as the prize? She gets up at once and comes down, and they tell her to mind the stairs. The teaching behind the joke is that when people truly surrender to Vishnu, he takes care of everything else.",
  "friend": "The champion sleeper",
  "verse": [
   "நோற்றுச் சுவர்க்கம் புகுகின்ற அம்மனாய்",
   "மாற்றமும் தாராரோ வாசல் திறவாதார்",
   "நாற்றத் துழாய் முடி நாராயணன் நம்மால்",
   "போற்றப் பறை தரும் புண்ணியனால் பண்டொருநாள்",
   "கூற்றத்தின் வாய்வீழ்ந்த கும்பகரணனும்",
   "தோற்றும் உனக்கே பெருந்துயில்தான் தந்தானோ",
   "ஆற்ற அனந்தலுடையாய் அருங்கலமே",
   "தேற்றமாய் வந்து திறவேலோர் எம்பாவாய்"
  ],
  "iast": [
   "nōṭru ccuvarkkam puguginṟa ammanāy",
   "māṭramum tārārō vāśal tiṟavādār",
   "nāṭra ttuzāy muḍi nārāyaṇan nammāl",
   "pōṭra ppaṟai tarum puṇṇiyanāl paṇḍoru nāḻ",
   "kūṭrattin vāy vīznda kumbagaraṇanum",
   "tōṭrum unakkē perun tuyil tān tandānō",
   "āṭra anandal uḍaiyāy! aruṅgalamē",
   "tēṭramāy vandu tiṟavēlōr em pāvāy"
  ],
  "yt": "0Wj45AKZ3uE"
 },
 {
  "n": 11,
  "ta": "கற்றுக் கறவை",
  "en": "Katru Karavai",
  "place": "The peacock's courtyard",
  "mean": "The girl here comes from a family of brave cowherds with more cows than anyone can count. Her friends call her a golden creeper, as graceful as a peacock. All of them have come and are standing in her courtyard. They are singing of Sri Krishna, whose skin is the colour of a rain cloud.\n\nShe hears his name and is so filled with joy that she sinks back into bed, lost in thoughts of him. Andal asks what use that is. Loving Krishna quietly by yourself is good, she says, but it is far better to celebrate him together with others who love him. The commentary adds a thought about wealth. Riches give pleasure only for a while, but his names are a treasure that stays with you.",
  "friend": "The golden creeper",
  "verse": [
   "கற்றுக் கறவைக் கணங்கள் பல கறந்து",
   "செற்றார் திறலழியச் சென்று செருச்செய்யும்",
   "குற்றமொன்றில்லாத கோவலர்தம் பொற்கொடியே",
   "புற்றரவு அல்குல் புனமயிலே போதராய்",
   "சுற்றத்துத் தோழிமார் எல்லாரும் வந்துநின்",
   "முற்றம் புகுந்து முகில்வண்ணன் பேர்பாட",
   "சிற்றாதே பேசாதே செல்வப் பெண்டாட்டி நீ",
   "எற்றுக்கு உறங்கும் பொருளேலோர் எம்பாவாய்"
  ],
  "iast": [
   "kaṭru kkaṟavai kkaṇaṅgaḻ pala kaṟandu",
   "śeṭrār tiṟal aziya ccenṟu śeru cceyyum",
   "kuṭram onṟillāda kōvalar tam poṟ koḍiyē",
   "puṭraravalgul punamayilē! pōdarāy",
   "śuṭrattu ttōzimār ellārum vandu nin",
   "muṭram pugundu mugilvaṇṇan pēr pāḍa",
   "śiṭrādē pēśādē śelva ppeṇḍāṭṭi nī",
   "eṭrukkuṟaṅgum poruḻēlōr em pāvāy"
  ],
  "yt": "H8dFfoQdY8Y"
 },
 {
  "n": 12,
  "ta": "கனைத்திளம்",
  "en": "Kanaithilam",
  "place": "The house wet with milk",
  "mean": "This girl's brother, Sudama, is Sri Krishna's devoted companion. He is always away with Krishna, so nobody has milked his buffaloes. They think of their calves, and the milk flows by itself until the floor of the house is wet and muddy. Andal and her friends stand in it, holding on to the door frame, while the cold dew drips on their heads.\n\nThe sister won't come. She is annoyed with Krishna and his mischief, and says he doesn't understand a girl's heart. So the friends sing of Sri Rama instead, the prince of the Ramayana. Rama and Krishna are both forms of Vishnu. Rama was faithful to one wife, Sita, and crossed the sea to Lanka to rescue her from the demon king Ravana. That wins her over, and she agrees to come.",
  "friend": "The good cowherd's sister",
  "verse": [
   "கனைத்திளங் கற்றெருமை கன்றுக்கு இரங்கி",
   "நினைத்து முலைவழியே நின்று பால் சோர",
   "நனைத்தில்லம் சேறாக்கும் நற்செல்வன் தங்காய்",
   "பனித்தலை வீழநின் வாசல் கடைபற்றிச்",
   "சினத்தினால் தென்னிலங்கைக் கோமானைச் செற்ற",
   "மனத்துக்கு இனியானைப் பாடவும் நீ வாய்திறவாய்",
   "இனித்தான் எழுந்திராய் ஈதென்ன பேருறக்கம்",
   "அனைத்தில்லத்தாரும் அறிந்தேலோர் எம்பாவாய்"
  ],
  "iast": [
   "kanaittiḻam kaṭrerumai kanṟukkiraṅgi",
   "ninaittu mulai vaziyē ninṟu pāl śōra",
   "nanaittillam śēṟākkum naṟcelvan taṅgāy",
   "pani ttalai vīza nin vāśaṟ kaḍai paṭri",
   "śinattināl ten ilaṅgai kkōmānai cceṭra",
   "manattukkiniyānai ppāḍavum nī vāy tiṟavāy",
   "ini ttān ezundirāy īdenna pēr uṟakkam",
   "anaittillattārum aṟindēlōr em pāvāy"
  ],
  "yt": "IMCy6wR4kuY"
 },
 {
  "n": 13,
  "ta": "புள்ளின் வாய்",
  "en": "Pullin Vaai",
  "place": "Under the morning star",
  "mean": "Some of the girls love Sri Krishna best, and others love Sri Rama. Andal sings of both so that no one feels left out. Krishna tore open the beak of Bakasura, a demon who came as a giant crane. Rama plucked off the ten heads of Ravana, the demon king of Lanka. Both are Vishnu, Andal says, so there is nothing to argue about.\n\nIt must be morning, because Venus has risen and Jupiter has set. The birds are singing, and the other girls have already reached the river. But this friend, whose eyes are as lovely as flowers, is still in bed, dreaming of Krishna all by herself. Don't miss this day, Andal tells her. Leave your solitary dreaming and come and splash in the cold water with us.",
  "friend": "The flower-eyed one",
  "verse": [
   "புள்ளின் வாய் கீண்டானைப் பொல்லா அரக்கனைக்",
   "கிள்ளிக் களைந்தானைக் கீர்த்திமை பாடிப்போய்ப்",
   "பிள்ளைகள் எல்லாரும் பாவைக் களம்புக்கார்",
   "வெள்ளி எழுந்து வியாழம் உறங்கிற்று",
   "புள்ளும் சிலம்பின காண் போதரிக் கண்ணினாய்",
   "குள்ளக் குளிரக் குடைந்து நீராடாதே",
   "பள்ளிக்கிடத்தியோ பாவாய் நீ நன்னாளால்",
   "கள்ளம் தவிர்ந்து கலந்தேலோர் எம்பாவாய்"
  ],
  "iast": [
   "puḻḻin vāy kīṇḍānai ppollā arakkanai",
   "kiḻḻi kkaḻaindānai kkīrttimai pāḍi ppōy",
   "piḻḻaigaḻ ellārum pāvai kkaḻam pukkār",
   "veḻḻi ezundu viyāzam uṟaṅgiṭru",
   "puḻḻum śilambina kāṇ pōdari kkaṇṇināy",
   "kuḻḻa kkuḻira kkuḍaindu nīr āḍādē",
   "paḻḻi kkiḍattiyō pāvāy! nī nannāḻāl",
   "kaḻḻam tavirndu kalandēlōr em pāvāy"
  ],
  "yt": "LYkHaWoc-As"
 },
 {
  "n": 14,
  "ta": "உங்கள் புழக்கடை",
  "en": "Ungal Puzhakkadai",
  "place": "The backyard pond",
  "mean": "Yesterday this friend promised to wake everyone up. Today she is the one who is still asleep. In the pond behind her house, the red lilies that open by day have bloomed, and the lilies that open at night have closed. Ascetics in saffron robes are on their way to the temple to sound the conch. Every sign says it is morning.\n\nHer friends can't resist teasing her. It is easy to make a promise, they say, and harder to keep one. Aren't you a little embarrassed? But they also know how beautifully she speaks, and they don't want to go without her. They ask her to lead them in singing of Sri Krishna, whose eyes are like lotuses and who holds the conch and the discus. When she hears that, she hurries out to join them.",
  "friend": "The one who promised to wake everyone",
  "verse": [
   "உங்கள் புழக்கடைத் தோட்டத்து வாவியுள்",
   "செங்கழுநீர் வாய் நெகிழ்ந்து ஆம்பல் வாய் கூம்பின காண்",
   "செங்கல் பொடிக்கூறை வெண்பல் தவத்தவர்",
   "தங்கள் திருக்கோயில் சங்கிடுவான் போதந்தார்",
   "எங்களை முன்னம் எழுப்புவான் வாய்பேசும்",
   "நங்காய் எழுந்திராய் நாணாதாய் நாவுடையாய்",
   "சங்கொடு சக்கரம் ஏந்தும் தடக்கையன்",
   "பங்கயக் கண்ணானைப் பாடேலோர் எம்பாவாய்"
  ],
  "iast": [
   "uṅgaḻ puzaikkaḍai ttōṭṭattu vāviyuḻ",
   "śeṅgazunīr vāy negizndāmbal vāy kūmbina kāṇ",
   "śeṅgal poḍi kkūrai veṇbaṟ tavattavar",
   "taṅgaḻ tirukkōyiṟ caṅgiḍuvān pōdandār",
   "eṅgaḻai munnam ezuppuvān vāy pēśum",
   "naṅgāy! ezundirāy nāṇādāy! nāvuḍaiyāy",
   "śaṅgoḍu śakkaram ēndum taḍakkaiyan",
   "paṅgaya kkaṇṇānai ppāḍēlōr em pāvāy"
  ],
  "yt": "9IOfyC8a_To"
 },
 {
  "n": 15,
  "ta": "எல்லே இளங்கிளியே",
  "en": "Elle Ilangiliye",
  "place": "The parrot's house",
  "mean": "This verse is a conversation at the door. “Young parrot, are you still asleep?” the girls call, because their friend has such a sweet voice. She was awake all along, singing softly to Sri Krishna, and their shouting has broken her concentration. “Don't call so loudly, I'm coming,” she snaps. They tell her they know all about her sharp tongue.\n\nThen she does something lovely. She says the fault is hers and apologises. The commentary praises this as the mark of a true devotee: someone who takes the blame gently instead of arguing. “Has everyone come?” she asks. “Come out and count,” they answer. Together they will sing of Krishna, who defeated a mighty elephant and the wrestlers of King Kamsa. She is the last of the ten friends, and now the group is complete.",
  "friend": "The young parrot",
  "verse": [
   "எல்லே இளங்கிளியே இன்னம் உறங்குதியோ",
   "சில்லென்று அழையேன்மின் நங்கைமீர் போதருகின்றேன்",
   "வல்லை உன் கட்டுரைகள் பண்டே உன் வாயறிதும்",
   "வல்லீர்கள் நீங்களே நானேதான் ஆயிடுக",
   "ஒல்லை நீ போதாய் உனக்கென்ன வேறுடையை",
   "எல்லாரும் போந்தாரோ போந்தார் போந்து எண்ணிக்கொள்",
   "வல்லானை கொன்றானை மாற்றாரை மாற்றழிக்க",
   "வல்லானை மாயனைப் பாடேலோர் எம்பாவாய்"
  ],
  "iast": [
   "ellē! iḻam kiḻiyē! innam uṟaṅgudiyō",
   "śil enṟazaiyēnmin naṅgaimīr! pōdaruginṟēn",
   "vallai un kaṭṭuraigaḻ paṇḍē un vāyaṟidum",
   "vallīrgaḻ nīṅgaḻē nānē tān āyiḍuga",
   "ollai nī pōdāy unakkenna vēṟuḍaiyai",
   "ellārum pōndārō pōndār pōndeṇṇikkoḻ",
   "vallānai konṟānai māṭrārai māṭrazikka",
   "vallānai māyanai ppāḍēlōr em pāvāy"
  ],
  "yt": "Qcnqo1p9m1E"
 },
 {
  "n": 16,
  "ta": "நாயகனாய்",
  "en": "Naayaganaai",
  "place": "Nandagopa's gate",
  "mean": "With all ten friends awake, the girls arrive at the great house of Nandagopa, Sri Krishna's foster father. Flags and garlands hang over the gate, and the door is set with jewels. The guards are suspicious. King Kamsa has sent demons in disguise before, and one of them, Putana, came as a kind woman.\n\nWe are only young cowherd girls, they answer. Krishna gave us his word yesterday, and we have come with pure hearts to sing him awake. Please don't turn us away. The guards are won over and let them in. The commentary says this is how to approach a temple too: you greet those who stand at the door before you go inside. People reach Vishnu with the help of those who already serve him.",
  "friend": null,
  "verse": [
   "நாயகனாய் நின்ற நந்தகோபனுடைய",
   "கோயில் காப்பானே கொடித்தோன்றும் தோரண",
   "வாயில் காப்பானே மணிக்கதவம் தாள் திறவாய்",
   "ஆயர் சிறுமியரோமுக்கு அறைபறை",
   "மாயன் மணிவண்ணன் நென்னலே வாய்நேர்ந்தான்",
   "தூயோமாய் வந்தோம் துயிலெழப் பாடுவான்",
   "வாயால் முன்னம் முன்னம் மாற்றாதே அம்மா நீ",
   "நேயநிலைக் கதவம் நீக்கேலோர் எம்பாவாய்"
  ],
  "iast": [
   "nāyaganāy ninṟa nandagōbanuḍaiya",
   "kōyil kāppānē! koḍi ttōnṟum tōraṇa",
   "vāyil kāppānē! maṇikkadavam tāḻ tiṟavāy",
   "āyar śiṟumiyarōmukku aṟai paṟai",
   "māyan maṇivaṇṇan nennalē vāy nērndān",
   "tūyōmāy vandōm tuyil eza ppāḍuvān",
   "vāyāl munnam munnam māṭrādē ammā nī",
   "nēya nilai kkadavam nīkkēlōr em pāvāy"
  ],
  "yt": "EM9xu_dlUX8"
 },
 {
  "n": 17,
  "ta": "அம்பரமே",
  "en": "Ambarame",
  "place": "The palace hall",
  "mean": "Inside the house, the girls wake the family one at a time. First is Nandagopa, who gives away clothes, water and food to anyone who needs them. Next is Yashoda, the mother who raised Sri Krishna, and whom they call the light of all the women of the village. Then they come to Krishna, and remember how he once grew tall enough to cross the sky and measure the worlds.\n\nHe doesn't wake, and they realise their mistake. They should have called his older brother Balarama first. Balarama is a form of Adisesha, the great serpent on whom Vishnu rests, and he was born first so that he could serve Krishna. They turn to him, with his golden anklets, and ask both brothers to wake up.",
  "friend": null,
  "verse": [
   "அம்பரமே தண்ணீரே சோறே அறஞ்செய்யும்",
   "எம்பெருமான் நந்தகோபாலா எழுந்திராய்",
   "கொம்பனார்க்கெல்லாம் கொழுந்தே குலவிளக்கே",
   "எம்பெருமாட்டி யசோதாய் அறிவுறாய்",
   "அம்பரம் ஊடறுத்து ஓங்கி உலகளந்த",
   "உம்பர் கோமானே உறங்காது எழுந்திராய்",
   "செம்பொற்கழலடிச் செல்வா பலதேவா",
   "உம்பியும் நீயும் உறங்கேலோர் எம்பாவாய்"
  ],
  "iast": [
   "ambaramē taṇṇīrē śōṟē aṟam śeyyum",
   "em perumān nandagōbālā! ezundirāy",
   "kombanārkkellām kozundē! kula viḻakkē",
   "em perumāṭṭi yaśōdāy! aṟivuṟāy",
   "ambaram ūḍaṟuttōṅgi ulagaḻanda",
   "umbar kōmānē! uṟaṅgādezundirāy",
   "śem poṟ kazal aḍi ccelvā paladēvā!",
   "umbiyum nīyum uṟaṅgēlōr em pāvāy"
  ],
  "yt": "hVcedKd5ji0"
 },
 {
  "n": 18,
  "ta": "உந்து மதகளிற்றன்",
  "en": "Undhu Madhakalitran",
  "place": "Nappinnai's bower",
  "mean": "The girls still haven't managed to wake Sri Krishna, so they turn to his beloved, Nappinnai. In this tradition she is an incarnation of Neela Devi, another of Vishnu's consorts. They call her the daughter-in-law of Nandagopa, who is as strong as an elephant and never backs away from a fight.\n\nIt is morning, they tell her. Roosters are crowing everywhere, and flocks of cuckoos are singing on the bower of flowering creepers. She has fallen asleep still holding the ball from a game that she and Krishna were playing, and he lost. Come and open the door with your lotus hand, they ask, and let us hear your bangles ring. The commentary explains why they go to her: she is like a mother, and her kindness brings people closer to him.",
  "friend": null,
  "verse": [
   "உந்து மதகளிற்றன் ஓடாத தோள்வலியன்",
   "நந்தகோபாலன் மருமகளே நப்பின்னாய்",
   "கந்தம் கமழும் குழலி கடை திறவாய்",
   "வந்தெங்கும் கோழி அழைத்தனகாண் மாதவிப்",
   "பந்தல்மேல் பல்கால் குயிலினங்கள் கூவினகாண்",
   "பந்தார் விரலி உன் மைத்துனன் பேர்பாடச்",
   "செந்தாமரைக் கையால் சீரார் வளையொலிப்ப",
   "வந்து திறவாய் மகிழ்ந்தேலோர் எம்பாவாய்"
  ],
  "iast": [
   "undu mada kaḻiṭran ōḍāda tōḻ valiyan",
   "nandagōbālan marumagaḻē! nappinnāy!",
   "kandam kamazum kuzali! kaḍai tiṟavāy",
   "vandeṅgum kōzi azaittana kāṇ mādavi",
   "ppandal mēl pal kāl kuyil inaṅgaḻ kūvina kāṇ",
   "pandār virali! un maittunan pēr pāḍa",
   "śendāmarai kkaiyāl śīrār vaḻai olippa",
   "vandu tiṟavāy magizndēlōr em pāvāy"
  ],
  "yt": "V-q3HW5Tm7k"
 },
 {
  "n": 19,
  "ta": "குத்து விளக்கு",
  "en": "Kuthu Vilakku",
  "place": "The lamplit chamber",
  "mean": "A tall brass lamp is burning in the room. Sri Krishna is resting on a soft bed with ivory legs, and Nappinnai is beside him with fresh flowers in her hair. She had got up to open the door, but he gently pulled her back. The girls call out to him: won't you at least say something to us?\n\nHe is about to answer when Nappinnai stops him with a look from her beautiful dark eyes. So the girls complain to her instead. You can't bear to be away from him even for a moment, they say, but is it fair to keep him all to yourself? We came to you because we thought you would help us. The commentary says that Krishna and Nappinnai belong together, and people should pray to both of them.",
  "friend": null,
  "verse": [
   "குத்துவிளக்கெரியக் கோட்டுக்கால் கட்டில்மேல்",
   "மெத்தென்ற பஞ்சசயனத்தின் மேலேறிக்",
   "கொத்தலர் பூங்குழல் நப்பின்னை கொங்கைமேல்",
   "வைத்துக் கிடந்த மலர்மார்பா வாய்திறவாய்",
   "மைத்தடங்கண்ணினாய் நீயுன் மணாளனை",
   "எத்தனை போதும் துயிலெழ ஒட்டாய்காண்",
   "எத்தனையேலும் பிரிவாற்றகில்லாயால்",
   "தத்துவம் அன்று தகவேலோர் எம்பாவாய்"
  ],
  "iast": [
   "kuttu viḻakkeriya kōṭṭukkāl kaṭṭil mēl",
   "mettenṟa pañja śayanattin mēl ēṟi",
   "kottalar pūṅguzal nappinnai koṅgai mēl",
   "vaittu kkiḍanda malar mārbā! vāy tiṟavāy!",
   "mai ttaḍam kaṇṇināy! nī un maṇāḻanai",
   "ettanai pōdum tuyil eza oṭṭāy kāṇ!",
   "ettanai yēlum pirivāṭragillāyāl",
   "tattuvam anṟu tagavēlōr em pāvāy"
  ],
  "yt": "ZxOmG2v6OmQ"
 },
 {
  "n": 20,
  "ta": "முப்பத்து மூவர்",
  "en": "Muppathu Moovar",
  "place": "The mirror room",
  "mean": "The girls try again, first with Sri Krishna. When the Devas, the celestial beings, are in danger, you rush ahead to protect them, they say. You once ran to save an elephant caught by a crocodile. Surely it isn't hard to help a few girls standing at your door. The Devas ask you for power and kingdoms, but we want only you.\n\nStill there is no answer, so they turn back to Nappinnai. They praise her beauty and call her Sri, the name of Lakshmi, who is the goddess of good fortune and Vishnu's consort. Please wake up, they ask. Give us a fan and a mirror, which are used in the ceremony, and send your beloved with us, so that we can bathe together and complete our vow.",
  "friend": null,
  "verse": [
   "முப்பத்து மூவர் அமரர்க்கு முன்சென்று",
   "கப்பம் தவிர்க்கும் கலியே துயிலெழாய்",
   "செப்பமுடையாய் திறலுடையாய் செற்றார்க்கு",
   "வெப்பம் கொடுக்கும் விமலா துயிலெழாய்",
   "செப்பன்ன மென்முலைச் செவ்வாய்ச் சிறுமருங்குல்",
   "நப்பின்னை நங்காய் திருவே துயிலெழாய்",
   "உக்கமும் தட்டொளியும் தந்துன் மணாளனை",
   "இப்போதே எம்மை நீராட்டேலோர் எம்பாவாய்"
  ],
  "iast": [
   "muppattu mūvar amararkku mun śenṟu",
   "kappam tavirkkum kaliyē! tuyil ezāy",
   "śeppam uḍaiyāy! tiṟal uḍaiyāy śeṭrārkku",
   "veppam koḍukkum vimalā! tuyil ezāy",
   "śeppanna men mulai ccevvāy cciṟu maruṅgul",
   "nappinnai naṅgāy! tiruvē! tuyil ezāy",
   "ukkamum taṭṭoḻiyum tandun maṇāḻanai",
   "ippōdē emmai nīrāṭṭēlōr em pāvāy"
  ],
  "yt": "bJHHk_6Q-Eo"
 },
 {
  "n": 21,
  "ta": "ஏற்ற கலங்கள்",
  "en": "Yetra Kalangal",
  "place": "The overflowing cowshed",
  "mean": "Nappinnai has woken up, and she is on the girls' side. Let us all ask him together, she says. So they call to Sri Krishna as the son of Nandagopa, whose cows are famous. The cows are so generous that every pot overflows, and still the milk keeps coming.\n\nWake up, they sing, you who are too great for even the Vedas, the oldest sacred texts, to describe. Yet you chose to be born among us, like a bright lamp that everyone can see. Your enemies lose their strength and come to your door because they have nowhere else to go. We have come too, but not because we were defeated. Your goodness drew us here, and we have come to sing your praise.",
  "friend": null,
  "verse": [
   "ஏற்ற கலங்கள் எதிர்பொங்கி மீதளிப்ப",
   "மாற்றாதே பால் சொரியும் வள்ளல் பெரும்பசுக்கள்",
   "ஆற்றப் படைத்தான் மகனே அறிவுறாய்",
   "ஊற்றமுடையாய் பெரியாய் உலகினில்",
   "தோற்றமாய் நின்ற சுடரே துயிலெழாய்",
   "மாற்றார் உனக்கு வலிதொலைந்து உன் வாசற்கண்",
   "ஆற்றாது வந்து உன் அடிபணியுமா போலே",
   "போற்றியாம் வந்தோம் புகழ்ந்தேலோர் எம்பாவாய்"
  ],
  "iast": [
   "ēṭra kalaṅgaḻ edir poṅgi mīdaḻippa",
   "māṭrādē pāl śoriyum vaḻḻal perum paśukkaḻ",
   "āṭra ppaḍaittān maganē! aṟivuṟāy",
   "ūṭram uḍaiyāy! periyāy! ulaginil",
   "tōṭramāy ninṟa śuḍarē! tuyil ezāy",
   "māṭrār unakku vali tolaindun vāśaṟ kaṇ",
   "āṭrādu vandun aḍi paṇiyumā pōlē",
   "pōṭriyām vandōm pugazndēlōr em pāvāy"
  ],
  "yt": "F4QY2eS5OVY"
 },
 {
  "n": 22,
  "ta": "அங்கண் மா ஞாலத்து",
  "en": "Angan Maa Gnaalathu",
  "place": "The lotus tank",
  "mean": "Great kings once ruled wide lands and were proud of them. In the end they gave up their pride and gathered at the foot of Sri Krishna's bed. We have come in the same way, the girls tell him. We have let go of “I” and “mine”, and we only want to be near you.\n\nThey ask him to open his eyes and look at them, but slowly, the way a lotus opens at sunrise. A dry field needs its water a little at a time, and they have missed him so much that his full gaze all at once might overwhelm them. One of his eyes is like the sun, which burns away what is harmful. The other is like the moon, cool and kind. If both of them rest on us, they say, all our sadness will end.",
  "friend": null,
  "verse": [
   "அங்கண்மா ஞாலத்து அரசர் அபிமான",
   "பங்கமாய் வந்து நின் பள்ளிக்கட்டிற்கீழே",
   "சங்கமிருப்பார் போல் வந்து தலைப்பெய்தோம்",
   "கிங்கிணி வாய்ச்செய்த தாமரைப்பூப்போலே",
   "செங்கண் சிறுச்சிறிதே எம்மேல் விழியாவோ",
   "திங்களும் ஆதித்தியனும் எழுந்தாற்போல்",
   "அங்கணிரண்டும் கொண்டு எங்கள் மேல் நோக்குதியேல்",
   "எங்கள் மேல் சாபம் இழிந்தேலோர் எம்பாவாய்"
  ],
  "iast": [
   "aṅgaṇ mā ñālattaraśar abimāna",
   "paṅgamāy vandu nin paḻḻikkaṭṭiṟ kīzē",
   "śaṅgam iruppār pōl vandu talai ppeydōm",
   "kiṅgiṇi vāy cceyda tāmarai ppū ppōlē",
   "śeṅgaṇ śiṟu cciṟidē emmēl viziyāvō",
   "tiṅgaḻum ādittiyanum ezundāṟ pōl",
   "aṅgaṇ iraṇḍum koṇḍeṅgaḻ mēl nōkkudiyēl",
   "eṅgaḻ mēl śābam izindēlōr em pāvāy"
  ],
  "yt": "5hkFtHcQ9mM"
 },
 {
  "n": 23,
  "ta": "மாரி மலை",
  "en": "Maari Malai",
  "place": "The lion's cave",
  "mean": "Sri Krishna is awake at last. The girls have seen how beautiful he is when he sleeps, and now they want to see him walk and sit on his throne. They compare him to a lion who has slept in a mountain cave through the rainy season. The lion wakes, opens his fiery eyes, shakes out his mane, stretches, roars and strides into the open.\n\nCome out just like that, they ask, you whose skin is as dark as the kaya flower. Sit on your splendid throne, and then listen to why we have come. They want him on the throne because a promise made from there is one he will surely keep. Krishna knows they have walked through the dark and the cold mist to find him. He gets up and walks to the great hall, and the girls watch every step.",
  "friend": null,
  "verse": [
   "மாரிமலை முழைஞ்சில் மன்னிக் கிடந்துறங்கும்",
   "சீரிய சிங்கம் அறிவுற்றுத் தீவிழித்து",
   "வேரிமயிர் பொங்க எப்பாடும் பேர்ந்துதறி",
   "மூரிநிமிர்ந்து முழங்கிப் புறப்பட்டுப்",
   "போதருமா போலே நீ பூவைப்பூ வண்ணா உன்",
   "கோயில் நின்று இங்ஙனே போந்தருளிக் கோப்புடைய",
   "சீரிய சிங்காசனத்திருந்து யாம் வந்த",
   "காரியம் ஆராய்ந்து அருளேலோர் எம்பாவாய்"
  ],
  "iast": [
   "māri malai muzaiñjil manni kkiḍanduṟaṅgum",
   "śīriya śiṅgam aṟivuṭru ttī vizittu",
   "vēri mayir poṅga eppāḍum pērndudaṟi",
   "mūri nimirndu muzaṅgi ppuṟappaṭṭu",
   "pōdarumā pōlē nī pūvaippū vaṇṇā un",
   "kōyil ninṟiṅṅanē pōndaruḻi kōppuḍaiya",
   "śīriya śiṅgāśanattirundu yām vanda",
   "kāriyam ārāyndaruḻēlōr em pāvāy"
  ],
  "yt": "yudAg5yZqbM"
 },
 {
  "n": 24,
  "ta": "அன்று இவ்வுலகம்",
  "en": "Andru Ivvulagam",
  "place": "The hill of praise",
  "mean": "When Sri Krishna sits down on his throne, the girls forget what they came to ask for. Instead they sing “potri”, which means “praise be”, six times. They praise the feet that measured the worlds when he came as Vamana. They praise the courage that defeated Ravana in Lanka when he came as Sri Rama.\n\nThe other four praises are for Krishna himself. As a baby he kicked apart a demon hiding in a cart. Later he flung away another who came disguised as a calf. When storms threatened his village, he lifted Govardhana hill on one finger and held it up like an umbrella for seven days, sheltering the people and their cows. Last of all, they praise the spear he carries to protect them. Now, they say, please be kind to us.",
  "friend": null,
  "verse": [
   "அன்று இவ்வுலகம் அளந்தாய் அடிபோற்றி",
   "சென்றங்குத் தென்னிலங்கை செற்றாய் திறல்போற்றி",
   "பொன்றச் சகடம் உதைத்தாய் புகழ்போற்றி",
   "கன்று குணிலா எறிந்தாய் கழல்போற்றி",
   "குன்று குடையாய் எடுத்தாய் குணம்போற்றி",
   "வென்று பகைகெடுக்கும் நின்கையில் வேல்போற்றி",
   "என்றென்றுன் சேவகமே ஏத்திப் பறைகொள்வான்",
   "இன்றுயாம் வந்தோம் இரங்கேலோர் எம்பாவாய்"
  ],
  "iast": [
   "anṟivvulagam aḻandāy aḍi pōṭri",
   "śenṟaṅgu tten ilaṅgai śeṭrāy tiṟal pōṭri",
   "ponṟa ccagaḍam udaittāy pugaz pōṭri",
   "kanṟu kuṇilā eṟindāy kazal pōṭri",
   "kunṟu kuḍaiyāy eḍuttāy kuṇam pōṭri",
   "venṟu pagai keḍukkum nin kaiyil vēl pōṭri",
   "enṟenṟun śēvagamē ētti ppaṟai koḻvān",
   "inṟu yām vandōm iraṅgēlōr em pāvāy"
  ],
  "yt": "67P_UDIEWJs"
 },
 {
  "n": 25,
  "ta": "ஒருத்தி மகனாய்",
  "en": "Oruthi Maganaai",
  "place": "The midnight cradle",
  "mean": "The girls sing the story of Sri Krishna's birth. A voice from the sky had warned King Kamsa that the eighth child of Devaki would end his life. So on the night Krishna was born, he was carried secretly to another village, where Yashoda raised him as her own son. Andal doesn't name either mother. She says only “one woman” and “another”, as if Kamsa might still be listening.\n\nKamsa sent one demon after another to find the child, but Krishna defeated them all. The commentary says he was like a cool stream to his two mothers and like a fire in Kamsa's belly. Now Krishna asks the girls what they would like. We came for you, they tell him. If you give us that, we will sing of your greatness, and all our sorrow will turn to joy.",
  "friend": null,
  "verse": [
   "ஒருத்தி மகனாய்ப் பிறந்து ஓரிரவில்",
   "ஒருத்தி மகனாய் ஒளித்து வளரத்",
   "தரிக்கிலானாகித் தான் தீங்கு நினைந்த",
   "கருத்தைப் பிழைப்பித்துக் கஞ்சன் வயிற்றில்",
   "நெருப்பென்ன நின்ற நெடுமாலே உன்னை",
   "அருத்தித்து வந்தோம் பறை தருதியாகில்",
   "திருத்தக்க செல்வமும் சேவகமும் யாம்பாடி",
   "வருத்தமும் தீர்ந்து மகிழ்ந்தேலோர் எம்பாவாய்"
  ],
  "iast": [
   "orutti maganāy ppiṟandu ōr iravil",
   "orutti maganāy oḻittu vaḻara",
   "tarikkilān āgi ttān tīṅgu ninainda",
   "karuttai ppizaippittu kkañjan vayiṭril",
   "neruppenna ninṟa neḍumālē unnai",
   "aruttittu vandōm paṟai tarudi yāgil",
   "tiruttakka śelvamum śēvagamum yām pāḍi",
   "varuttamum tīrndu magizndēlōr em pāvāy"
  ],
  "yt": "A9eum-mhtuI"
 },
 {
  "n": 26,
  "ta": "மாலே மணிவண்ணா",
  "en": "Maale Manivanna",
  "place": "The festival gate",
  "mean": "Sri Krishna asks what the girls need for their vow. Our elders have always bathed at dawn in Margazhi, they explain, and we are following their example. They give him a list: conches as white as his own, which is called Panchajanya, big drums, people to sing blessings, lamps, banners, and a canopy to keep off the morning mist.\n\nKrishna teases them that he doesn't have all these things. The girls remind him of an old story. When the whole universe was under water, he floated on a banyan leaf as a tiny baby, with all the worlds safe inside him. Is there anything you don't have, they ask? He gives them everything. But what they really want is for him to come with them, because without him it would be like a day without the sun.",
  "friend": null,
  "verse": [
   "மாலே மணிவண்ணா மார்கழி நீராடுவான்",
   "மேலையார் செய்வனகள் வேண்டுவன கேட்டியேல்",
   "ஞாலத்தை எல்லாம் நடுங்க முரல்வன",
   "பாலன்ன வண்ணத்துன் பாஞ்சசன்னியமே",
   "போல்வன சங்கங்கள் போய்ப்பாடு உடையனவே",
   "சாலப் பெரும்பறையே பல்லாண்டிசைப்பாரே",
   "கோல விளக்கே கொடியே விதானமே",
   "ஆலின் இலையாய் அருளேலோர் எம்பாவாய்"
  ],
  "iast": [
   "mālē! maṇivaṇṇā! mārgazi nīr āḍuvān",
   "mēlaiyār śeyvanagaḻ vēṇḍuvana kēṭṭiyēl",
   "ñālattai ellām naḍuṅga muralvana",
   "pālanna vaṇṇattun pāñjajanniyamē",
   "pōlvana śaṅgaṅgaḻ pōy ppāḍuḍaiyanavē",
   "śāla pperum paṟaiyē pallāṇḍiśaippārē",
   "kōla viḻakkē koḍiyē vidānamē",
   "ālin ilaiyāy! aruḻēlōr em pāvāy"
  ],
  "yt": "-eh8b6T6O0A"
 },
 {
  "n": 27,
  "ta": "கூடாரை வெல்லும்",
  "en": "Koodarai Vellum",
  "place": "The Koodarai kitchen",
  "mean": "This is the best-loved day of the month, known as Koodarai. The girls call Sri Krishna Govinda, the one who cares for the cows, and say he wins over even those who don't want to be his friends. He wins some with his strength and others with his kindness and beauty. Now he has won these girls too, and their fast is over.\n\nThey ask for bangles, armlets, earrings, flowers for their ears, anklets and new clothes. After weeks without milk or ghee, they will share a feast of rice cooked in milk, with so much ghee that it runs down to their elbows. Many homes and temples still make sweet pongal on this day. The food isn't the best part, though. What makes them happy is sitting down to eat together, with Krishna among them.",
  "friend": null,
  "verse": [
   "கூடாரை வெல்லும் சீர் கோவிந்தா உன்தன்னைப்",
   "பாடிப் பறைகொண்டு யாம் பெறும் சம்மானம்",
   "நாடு புகழும் பரிசினால் நன்றாகச்",
   "சூடகமே தோள்வளையே தோடே செவிப்பூவே",
   "பாடகமே என்றனைய பல்கலனும் யாம் அணிவோம்",
   "ஆடை உடுப்போம் அதன் பின்னே பாற்சோறு",
   "மூடநெய் பெய்து முழங்கை வழிவாரக்",
   "கூடியிருந்து குளிர்ந்தேலோர் எம்பாவாய்"
  ],
  "iast": [
   "kūḍārai vellum śīr kōvindā! un tannaippāḍi",
   "ppaṟai koṇḍu yām peṟu śammānam",
   "nāḍu pugazum pariśināl nanṟāga",
   "śūḍagamē tōḻ vaḻaiyē tōḍē śevi ppūvē",
   "pāḍagamē enṟanaiya pal kalanum yām aṇivōm",
   "āḍai uḍuppōm adan pinnē pāl śōṟu",
   "mūḍa ney peydu muzaṅgai vazivāra",
   "kūḍi irundu kuḻirndēlōr em pāvāy"
  ],
  "yt": "ABImcjwGVY8"
 },
 {
  "n": 28,
  "ta": "கறவைகள் பின் சென்று",
  "en": "Karavaigal Pin Sendru",
  "place": "The grazing woods",
  "mean": "Sri Krishna asks the girls what good they have done to earn such a great gift. They answer honestly. We are simple cowherds, they say. We follow our cows into the forest, eat our food there and come home in the evening. We haven't studied, and we don't know the sacred texts.\n\nBut we have one piece of good fortune: you were born in our family. You lack nothing, so you can make up for whatever we lack. The bond between us can't be broken, not by you and not by us. Then they say sorry. They didn't always realise who he was, and out of love they called him by little names, the way friends do. Please don't be angry with us, they ask, and give us what we came for.",
  "friend": null,
  "verse": [
   "கறவைகள் பின்சென்று கானம் சேர்ந்து உண்போம்",
   "அறிவொன்றும் இல்லாத ஆய்க்குலத்து உன்தன்னைப்",
   "பிறவி பெறுந்தனைப் புண்ணியம் யாம் உடையோம்",
   "குறைவொன்றும் இல்லாத கோவிந்தா உன்தன்னோடு",
   "உறவேல் நமக்கு இங்கு ஒழிக்க ஒழியாது",
   "அறியாத பிள்ளைகளோம் அன்பினால் உன்தன்னைச்",
   "சிறுபேரழைத்தனவும் சீறி அருளாதே",
   "இறைவா நீ தாராய் பறையேலோர் எம்பாவாய்"
  ],
  "iast": [
   "kaṟavaigaḻ pin śenṟu kānañjērnduṇbōm",
   "aṟivonṟum illāda āykkulattu un tannai",
   "ppiṟavi peṟundanai ppuṇṇiyam yām uḍaiyōm",
   "kuṟai onṟum illāda kōvindā",
   "un tannōḍuṟavēl namakkiṅgozikka oziyādu",
   "aṟiyāda piḻḻaigaḻōm anbināl un tannai",
   "cciṟupēr azaittanavum śīṟi aruḻādē",
   "iṟaivā! nī tārāy paṟai ēlōr em pāvāy"
  ],
  "yt": "vW7_jmtMi9s"
 },
 {
  "n": 29,
  "ta": "சிற்றஞ்சிறு காலே",
  "en": "Sitranjiru Kaale",
  "place": "The boat landing",
  "mean": "It is very early, before the day has properly begun. The girls have walked through the mist to bow at Sri Krishna's feet, which they say are like golden lotuses. You were born among people who won't eat until their cows have eaten, they tell him, so you can't turn us away.\n\nAll month they have been asking for a drum, called a parai. Krishna offers them one, and at last they tell him what they really mean. Did you think we came for a drum, Govinda? We want to belong to you and to serve you, in this life and in every life to come. If we ever wish for anything else, please change our hearts. The commentary calls this the best prayer of all: to ask for nothing except the chance to serve.",
  "friend": null,
  "verse": [
   "சிற்றஞ்சிறு காலே வந்துன்னைச் சேவித்து உன்",
   "பொற்றாமரை அடியே போற்றும் பொருள் கேளாய்",
   "பெற்றம் மேய்த்துண்ணும் குலத்தில் பிறந்து நீ",
   "குற்றேவல் எங்களைக் கொள்ளாமல் போகாது",
   "இற்றைப் பறைகொள்வான் அன்று காண் கோவிந்தா",
   "எற்றைக்கும் ஏழேழ் பிறவிக்கும் உன்தன்னோடு",
   "உற்றோமே ஆவோம் உனக்கே நாம் ஆட்செய்வோம்",
   "மற்றை நம் காமங்கள் மாற்றேலோர் எம்பாவாய்"
  ],
  "iast": [
   "śiṭram śiṟugālē vandunnai ccēvittu un",
   "poṭrāmarai aḍiyē pōṭrum poruḻ kēḻāy",
   "peṭram mēyttuṇṇum kulattil piṟandu nī",
   "kuṭrēval eṅgaḻai kkoḻḻāmal pōgādu",
   "iṭrai ppaṟai koḻvān anṟu kāṇ kōvindā!",
   "eṭraikkum ēzēz piṟavikkum un tannōḍuṭrōmē",
   "āvōm unakkē nām āṭ ceyvōm",
   "maṭrai nam kāmaṅgaḻ māṭrēlōr em pāvāy"
  ],
  "yt": "XHTgt7f2GvM"
 },
 {
  "n": 30,
  "ta": "வங்கக் கடல்",
  "en": "Vangak Kadal",
  "place": "Srirangam",
  "mean": "In the last verse Andal steps out of the story and gives her own name. She is Kodhai of Srivilliputhur, the daughter of Periyalvar, who made garlands of lotus and tulasi for the temple every day. Her own garland is made of words: thirty songs in beautiful Tamil. She ends it with the story of how Vishnu helped to churn the ocean of milk and won Lakshmi, who rose from the waves and chose him.\n\nThe girls' wish came true, and the whole village received rain and happiness because of their vow. Andal says the same joy is open to everyone. A necklace is spoiled if even one gem is missing, so all thirty verses should be sung. Those who sing them will receive the blessings of Vishnu and Lakshmi wherever they are. Here the walk ends, at the temple of Sri Ranganatha in Srirangam.",
  "friend": null,
  "verse": [
   "வங்கக் கடல் கடைந்த மாதவனைக் கேசவனைத்",
   "திங்கள் திருமுகத்துச் சேயிழையார் சென்றிறைஞ்சி",
   "அங்கப் பறைகொண்ட ஆற்றை அணிபுதுவைப்",
   "பைங்கமலத் தண் தெரியல் பட்டர்பிரான் கோதை சொன்ன",
   "சங்கத் தமிழ்மாலை முப்பதும் தப்பாமே",
   "இங்குஇப் பரிசுரைப்பார் ஈரிரண்டு மால்வரைத்தோள்",
   "செங்கண் திருமுகத்துச் செல்வத் திருமாலால்",
   "எங்கும் திருவருள் பெற்றின்புறுவர் எம்பாவாய்"
  ],
  "iast": [
   "vaṅga kkaḍal kaḍainda mādavanai kkēśavanai",
   "tiṅgaḻ tirumugattu ccēyizaiyār śenṟiṟaiñji",
   "aṅga ppaṟai koṇḍavāṭrai aṇi puduvai",
   "ppaiṅgamala ttaṇ teriyal paṭṭar pirān kōdai śonna",
   "śaṅga ttamiz mālai muppadum tappāmē",
   "iṅgippariśuraippār īr iraṇḍu māl varai ttōḻ",
   "śeṅgaṇ tirumugattu ccelva ttirumālāl",
   "eṅgum tiruvaruḻ peṭrinbuṟuvar em pāvāy"
  ],
  "yt": "HPKQV1ENP9Y"
 }
];
