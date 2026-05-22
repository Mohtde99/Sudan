"""
Static Islamic content for the app:
- Daily Islamic questions (Q&A)
- 99 Names of Allah (Asma Allah Al-Husna)
- Islamic lectures library
"""

# Daily Islamic Questions - rotated by day of year
DAILY_QUESTIONS = [
    {
        "question": "ما هي أركان الإسلام الخمسة؟",
        "answer": "أركان الإسلام خمسة: شهادة أن لا إله إلا الله وأن محمداً رسول الله، وإقام الصلاة، وإيتاء الزكاة، وصوم رمضان، وحج البيت لمن استطاع إليه سبيلاً.",
        "category": "الأركان"
    },
    {
        "question": "ما هي أركان الإيمان الستة؟",
        "answer": "أركان الإيمان ستة: الإيمان بالله، وملائكته، وكتبه، ورسله، واليوم الآخر، وبالقدر خيره وشره.",
        "category": "العقيدة"
    },
    {
        "question": "كم عدد سور القرآن الكريم؟",
        "answer": "عدد سور القرآن الكريم 114 سورة، أطولها سورة البقرة وأقصرها سورة الكوثر.",
        "category": "علوم القرآن"
    },
    {
        "question": "ما أسماء الصلوات الخمس وأوقاتها؟",
        "answer": "الفجر (من طلوع الفجر إلى طلوع الشمس)، الظهر (من زوال الشمس إلى أن يصير ظل كل شيء مثله)، العصر (إلى غروب الشمس)، المغرب (إلى مغيب الشفق الأحمر)، العشاء (إلى منتصف الليل).",
        "category": "الصلاة"
    },
    {
        "question": "ما هي الكبائر السبع الموبقات؟",
        "answer": "الشرك بالله، والسحر، وقتل النفس التي حرم الله إلا بالحق، وأكل الربا، وأكل مال اليتيم، والتولي يوم الزحف، وقذف المحصنات المؤمنات الغافلات.",
        "category": "الفقه"
    },
    {
        "question": "متى نزل القرآن الكريم؟",
        "answer": "بدأ نزول القرآن الكريم في ليلة القدر من شهر رمضان، عام 610 ميلادية، حين كان النبي ﷺ في غار حراء، واستمر نزوله 23 سنة.",
        "category": "علوم القرآن"
    },
    {
        "question": "ما هي أنواع المياه الطاهرة للوضوء؟",
        "answer": "المياه الطاهرة المطهرة: ماء المطر، ماء البحر، ماء البئر، ماء العين، ماء الثلج، ماء البَرَد. وكل ماء لم يتغير لونه أو طعمه أو رائحته بنجاسة.",
        "category": "الطهارة"
    },
    {
        "question": "ما هي شروط الصلاة؟",
        "answer": "شروط الصلاة: الإسلام، العقل، التمييز، رفع الحدث (الوضوء)، إزالة النجاسة، ستر العورة، دخول الوقت، استقبال القبلة، النية.",
        "category": "الصلاة"
    },
    {
        "question": "ما حكم صلاة الجماعة؟",
        "answer": "صلاة الجماعة واجبة على الرجال القادرين في المسجد، وفضلها عظيم: تفضل صلاة الفذ بسبع وعشرين درجة كما في الحديث الصحيح.",
        "category": "الصلاة"
    },
    {
        "question": "كم عدد الأنبياء والرسل؟",
        "answer": "ذكر القرآن الكريم 25 نبياً ورسولاً بأسمائهم، ومجموع عدد الأنبياء كما ورد في الحديث 124 ألف نبي، والرسل منهم 313.",
        "category": "العقيدة"
    },
    {
        "question": "ما فضل قراءة سورة الكهف يوم الجمعة؟",
        "answer": "قال النبي ﷺ: \"من قرأ سورة الكهف يوم الجمعة أضاء له من النور ما بين الجمعتين\" رواه الحاكم وصححه الألباني.",
        "category": "فضائل الأعمال"
    },
    {
        "question": "ما حكم الصيام في رمضان؟",
        "answer": "صيام رمضان فرض عين على كل مسلم مكلف قادر، وهو ركن من أركان الإسلام الخمسة. قال تعالى: \"كُتِبَ عَلَيْكُمُ الصِّيَامُ كَمَا كُتِبَ عَلَى الَّذِينَ مِنْ قَبْلِكُمْ\".",
        "category": "الصيام"
    },
    {
        "question": "ما الفرق بين الزكاة والصدقة؟",
        "answer": "الزكاة فريضة محددة بنصاب ومقدار وأصناف معينة، تجب على المال الذي بلغ النصاب وحال عليه الحول. أما الصدقة فهي تطوع غير محددة بمقدار ولا وقت.",
        "category": "الزكاة"
    },
    {
        "question": "كم عدد ركعات الصلوات الخمس؟",
        "answer": "الفجر ركعتان، الظهر أربع، العصر أربع، المغرب ثلاث، العشاء أربع. مجموع الفرائض 17 ركعة.",
        "category": "الصلاة"
    },
    {
        "question": "ما هي أسماء الجنة في القرآن؟",
        "answer": "من أسماء الجنة: جنة الفردوس، جنة عدن، جنة النعيم، جنة المأوى، دار السلام، دار المقامة، دار الخلد.",
        "category": "العقيدة"
    },
    {
        "question": "ما هي مبطلات الصلاة؟",
        "answer": "من مبطلات الصلاة: الأكل والشرب عمداً، الكلام عمداً، الحركة الكثيرة، انتقاض الوضوء، كشف العورة، استدبار القبلة، الضحك بصوت.",
        "category": "الصلاة"
    },
    {
        "question": "ما حكم بر الوالدين؟",
        "answer": "بر الوالدين فرض عين على كل مسلم، وقد قرنه الله بعبادته فقال: \"وَقَضَىٰ رَبُّكَ أَلَّا تَعْبُدُوا إِلَّا إِيَّاهُ وَبِالْوَالِدَيْنِ إِحْسَانًا\". وعقوقهما من أكبر الكبائر.",
        "category": "الأخلاق"
    },
    {
        "question": "ما فضل ذكر الله؟",
        "answer": "قال تعالى: \"فَاذْكُرُونِي أَذْكُرْكُمْ\". وقال النبي ﷺ: \"مثل الذي يذكر ربه والذي لا يذكر ربه مثل الحي والميت\". والذكر يطمئن القلب ويرضي الرب.",
        "category": "الأذكار"
    },
    {
        "question": "كم مرة ذُكر اسم محمد ﷺ في القرآن؟",
        "answer": "ذُكر اسم النبي محمد ﷺ في القرآن الكريم أربع مرات صراحة، وذُكر باسم \"أحمد\" مرة واحدة في سورة الصف.",
        "category": "علوم القرآن"
    },
    {
        "question": "ما هي السورة التي تُسمى قلب القرآن؟",
        "answer": "سورة \"يس\" تُسمى قلب القرآن. قال النبي ﷺ: \"إن لكل شيء قلباً، وقلب القرآن يس\" رواه الترمذي.",
        "category": "علوم القرآن"
    },
    {
        "question": "ما الفرق بين الفرض والواجب؟",
        "answer": "عند جمهور الفقهاء الفرض والواجب بمعنى واحد، وعند الأحناف الفرض ما ثبت بدليل قطعي (كالصلوات الخمس)، والواجب ما ثبت بدليل ظني (كصلاة الوتر).",
        "category": "الفقه"
    },
    {
        "question": "ما حكم الذكر بعد الصلاة؟",
        "answer": "الذكر بعد الصلاة سنة مؤكدة، ومنه: الاستغفار ثلاثاً، اللهم أنت السلام، سبحان الله 33، الحمد لله 33، الله أكبر 34، آية الكرسي، والمعوذتين.",
        "category": "الأذكار"
    },
    {
        "question": "ما حكم زيارة القبور؟",
        "answer": "زيارة القبور سنة للرجال، تذكر بالآخرة. قال النبي ﷺ: \"كنت نهيتكم عن زيارة القبور فزوروها، فإنها تذكركم الآخرة\". وأما للنساء فاختلف العلماء فيها.",
        "category": "الفقه"
    },
    {
        "question": "ما هي ليلة القدر؟",
        "answer": "ليلة القدر ليلة مباركة في رمضان، أنزل فيها القرآن، وهي خير من ألف شهر. قال تعالى: \"لَيْلَةُ الْقَدْرِ خَيْرٌ مِّنْ أَلْفِ شَهْرٍ\". تُلتمس في العشر الأواخر وخاصة الأوتار.",
        "category": "الصيام"
    },
    {
        "question": "ما هي شروط الحجاب الشرعي؟",
        "answer": "شروط الحجاب: ستر جميع البدن، عدم الشفافية، عدم الضيق، عدم التشبه بالكفار، عدم التطيب عند الخروج، عدم الزينة الظاهرة، عدم لباس الشهرة.",
        "category": "الفقه"
    },
    {
        "question": "ما حكم تارك الصلاة؟",
        "answer": "تارك الصلاة جحوداً وإنكاراً كافر بالإجماع. أما تركها تكاسلاً فاختلف العلماء، والراجح أنه كافر إذا تركها بالكلية، لقول النبي ﷺ: \"بين الرجل وبين الشرك والكفر ترك الصلاة\".",
        "category": "الصلاة"
    },
    {
        "question": "ما فضل صلة الرحم؟",
        "answer": "قال النبي ﷺ: \"من سره أن يُبسط له في رزقه وأن يُنسأ له في أثره، فليصل رحمه\". وقطع الرحم من كبائر الذنوب.",
        "category": "الأخلاق"
    },
    {
        "question": "ما هي صلاة الاستخارة؟",
        "answer": "صلاة الاستخارة سنة عند الإقدام على أمر مباح. تُصلى ركعتان من غير الفريضة، ثم يدعو بدعاء الاستخارة الوارد عن النبي ﷺ.",
        "category": "الصلاة"
    },
    {
        "question": "ما حكم الغيبة؟",
        "answer": "الغيبة محرمة بالإجماع، وهي ذكر الإنسان بما يكره في غيبته. قال تعالى: \"وَلَا يَغْتَب بَّعْضُكُم بَعْضًا أَيُحِبُّ أَحَدُكُمْ أَن يَأْكُلَ لَحْمَ أَخِيهِ مَيْتًا فَكَرِهْتُمُوهُ\".",
        "category": "الأخلاق"
    },
    {
        "question": "ما هي صفات المنافقين؟",
        "answer": "قال النبي ﷺ: \"آية المنافق ثلاث: إذا حدث كذب، وإذا وعد أخلف، وإذا اؤتمن خان\". وفي رواية: \"وإذا خاصم فجر\".",
        "category": "العقيدة"
    },
    {
        "question": "ما هو الإحسان؟",
        "answer": "قال النبي ﷺ: \"الإحسان أن تعبد الله كأنك تراه، فإن لم تكن تراه فإنه يراك\". وهو أعلى مراتب الدين.",
        "category": "العقيدة"
    },
]

# 99 Names of Allah (Asma Allah Al-Husna)
ASMA_ALLAH = [
    {"name": "الرَّحْمَنُ", "transliteration": "Ar-Rahman", "meaning": "الذي وسعت رحمته كل شيء"},
    {"name": "الرَّحِيمُ", "transliteration": "Ar-Raheem", "meaning": "ذو الرحمة الواسعة لعباده المؤمنين"},
    {"name": "الْمَلِكُ", "transliteration": "Al-Malik", "meaning": "المالك المتصرف في ملكه"},
    {"name": "الْقُدُّوسُ", "transliteration": "Al-Quddus", "meaning": "المنزه عن كل نقص"},
    {"name": "السَّلَامُ", "transliteration": "As-Salam", "meaning": "السالم من كل عيب وآفة"},
    {"name": "الْمُؤْمِنُ", "transliteration": "Al-Mu'min", "meaning": "الذي أمَّن عباده من ظلمه"},
    {"name": "الْمُهَيْمِنُ", "transliteration": "Al-Muhaymin", "meaning": "الرقيب على كل شيء"},
    {"name": "الْعَزِيزُ", "transliteration": "Al-Aziz", "meaning": "القوي الذي لا يُغلب"},
    {"name": "الْجَبَّارُ", "transliteration": "Al-Jabbar", "meaning": "الذي يجبر مخلوقاته على ما أراد"},
    {"name": "الْمُتَكَبِّرُ", "transliteration": "Al-Mutakabbir", "meaning": "العظيم الذي تكبر عن كل سوء"},
    {"name": "الْخَالِقُ", "transliteration": "Al-Khaliq", "meaning": "المبدع لجميع المخلوقات"},
    {"name": "الْبَارِئُ", "transliteration": "Al-Bari'", "meaning": "المنشئ المخترع المظهر"},
    {"name": "الْمُصَوِّرُ", "transliteration": "Al-Musawwir", "meaning": "الذي صور المخلوقات وأعطاها صورها"},
    {"name": "الْغَفَّارُ", "transliteration": "Al-Ghaffar", "meaning": "الذي يستر الذنوب ويعفو عنها"},
    {"name": "الْقَهَّارُ", "transliteration": "Al-Qahhar", "meaning": "الذي قهر كل شيء"},
    {"name": "الْوَهَّابُ", "transliteration": "Al-Wahhab", "meaning": "كثير الهبة والعطاء"},
    {"name": "الرَّزَّاقُ", "transliteration": "Ar-Razzaq", "meaning": "الذي خلق الرزق وتكفل به"},
    {"name": "الْفَتَّاحُ", "transliteration": "Al-Fattah", "meaning": "الذي يفتح أبواب الرحمة والرزق"},
    {"name": "الْعَلِيمُ", "transliteration": "Al-Aleem", "meaning": "العالم بكل شيء"},
    {"name": "الْقَابِضُ", "transliteration": "Al-Qabid", "meaning": "الذي يقبض الرزق ويبسطه بحكمته"},
    {"name": "الْبَاسِطُ", "transliteration": "Al-Basit", "meaning": "الذي يبسط الرزق لمن يشاء"},
    {"name": "الْخَافِضُ", "transliteration": "Al-Khafid", "meaning": "الذي يخفض من يستحق الخفض"},
    {"name": "الرَّافِعُ", "transliteration": "Ar-Rafi'", "meaning": "الذي يرفع المؤمنين بالطاعة"},
    {"name": "الْمُعِزُّ", "transliteration": "Al-Mu'izz", "meaning": "الذي يعز من يشاء"},
    {"name": "الْمُذِلُّ", "transliteration": "Al-Muzill", "meaning": "الذي يذل من يشاء"},
    {"name": "السَّمِيعُ", "transliteration": "As-Sami'", "meaning": "الذي يسمع كل شيء"},
    {"name": "الْبَصِيرُ", "transliteration": "Al-Basir", "meaning": "الذي يبصر كل شيء"},
    {"name": "الْحَكَمُ", "transliteration": "Al-Hakam", "meaning": "الحاكم العادل بين عباده"},
    {"name": "الْعَدْلُ", "transliteration": "Al-Adl", "meaning": "الذي لا يجور في حكمه"},
    {"name": "اللَّطِيفُ", "transliteration": "Al-Latif", "meaning": "البر الرفيق بعباده"},
    {"name": "الْخَبِيرُ", "transliteration": "Al-Khabir", "meaning": "العليم ببواطن الأمور"},
    {"name": "الْحَلِيمُ", "transliteration": "Al-Haleem", "meaning": "الذي لا يعجل بعقوبة العاصين"},
    {"name": "الْعَظِيمُ", "transliteration": "Al-Azeem", "meaning": "العظيم الذي لا أعظم منه"},
    {"name": "الْغَفُورُ", "transliteration": "Al-Ghafur", "meaning": "الذي يغفر الذنوب جميعاً"},
    {"name": "الشَّكُورُ", "transliteration": "Ash-Shakur", "meaning": "الذي يُثيب على القليل بالكثير"},
    {"name": "الْعَلِيُّ", "transliteration": "Al-Aliyy", "meaning": "العالي على خلقه بذاته وقهره"},
    {"name": "الْكَبِيرُ", "transliteration": "Al-Kabir", "meaning": "الكبير الذي لا أكبر منه"},
    {"name": "الْحَفِيظُ", "transliteration": "Al-Hafiz", "meaning": "الحافظ لخلقه ومن يحفظ من يشاء"},
    {"name": "الْمُقِيتُ", "transliteration": "Al-Muqit", "meaning": "خالق الأقوات ومقدرها"},
    {"name": "الْحَسِيبُ", "transliteration": "Al-Hasib", "meaning": "الكافي عباده"},
    {"name": "الْجَلِيلُ", "transliteration": "Al-Jaleel", "meaning": "الموصوف بنعوت الجلال"},
    {"name": "الْكَرِيمُ", "transliteration": "Al-Kareem", "meaning": "الجواد المعطي الذي لا ينفد عطاؤه"},
    {"name": "الرَّقِيبُ", "transliteration": "Ar-Raqib", "meaning": "الحافظ المراقب لخلقه"},
    {"name": "الْمُجِيبُ", "transliteration": "Al-Mujib", "meaning": "الذي يجيب الدعاء"},
    {"name": "الْوَاسِعُ", "transliteration": "Al-Wasi'", "meaning": "الواسع الفضل والرحمة"},
    {"name": "الْحَكِيمُ", "transliteration": "Al-Hakeem", "meaning": "ذو الحكمة البالغة"},
    {"name": "الْوَدُودُ", "transliteration": "Al-Wadud", "meaning": "المحب لأوليائه"},
    {"name": "الْمَجِيدُ", "transliteration": "Al-Majid", "meaning": "ذو المجد والشرف"},
    {"name": "الْبَاعِثُ", "transliteration": "Al-Ba'ith", "meaning": "الذي يبعث الخلق يوم القيامة"},
    {"name": "الشَّهِيدُ", "transliteration": "Ash-Shaheed", "meaning": "الحاضر العالم بكل شيء"},
    {"name": "الْحَقُّ", "transliteration": "Al-Haqq", "meaning": "الموجود بلا شك"},
    {"name": "الْوَكِيلُ", "transliteration": "Al-Wakeel", "meaning": "الكفيل بأرزاق العباد"},
    {"name": "الْقَوِيُّ", "transliteration": "Al-Qawiyy", "meaning": "صاحب القوة المطلقة"},
    {"name": "الْمَتِينُ", "transliteration": "Al-Mateen", "meaning": "الشديد القوي الذي لا يلحقه إعياء"},
    {"name": "الْوَلِيُّ", "transliteration": "Al-Waliyy", "meaning": "النصير المحب لأوليائه"},
    {"name": "الْحَمِيدُ", "transliteration": "Al-Hameed", "meaning": "المحمود في كل حال"},
    {"name": "الْمُحْصِي", "transliteration": "Al-Muhsi", "meaning": "الذي أحصى كل شيء بعلمه"},
    {"name": "الْمُبْدِئُ", "transliteration": "Al-Mubdi'", "meaning": "الذي أنشأ الأشياء ابتداء"},
    {"name": "الْمُعِيدُ", "transliteration": "Al-Mu'eed", "meaning": "الذي يعيد الخلق بعد الموت"},
    {"name": "الْمُحْيِي", "transliteration": "Al-Muhyi", "meaning": "الذي يحيي الموتى"},
    {"name": "الْمُمِيتُ", "transliteration": "Al-Mumeet", "meaning": "الذي يميت الأحياء"},
    {"name": "الْحَيُّ", "transliteration": "Al-Hayy", "meaning": "الدائم الحياة"},
    {"name": "الْقَيُّومُ", "transliteration": "Al-Qayyum", "meaning": "القائم بنفسه المقيم لغيره"},
    {"name": "الْوَاجِدُ", "transliteration": "Al-Wajid", "meaning": "الغني الذي لا يفتقر"},
    {"name": "الْمَاجِدُ", "transliteration": "Al-Majid", "meaning": "ذو الكرم والمجد"},
    {"name": "الْوَاحِدُ", "transliteration": "Al-Wahid", "meaning": "المتفرد بالذات والصفات"},
    {"name": "الْأَحَدُ", "transliteration": "Al-Ahad", "meaning": "الفرد المتوحد بالألوهية"},
    {"name": "الصَّمَدُ", "transliteration": "As-Samad", "meaning": "السيد المقصود في الحوائج"},
    {"name": "الْقَادِرُ", "transliteration": "Al-Qadir", "meaning": "الذي يقدر على كل شيء"},
    {"name": "الْمُقْتَدِرُ", "transliteration": "Al-Muqtadir", "meaning": "صاحب القدرة الكاملة"},
    {"name": "الْمُقَدِّمُ", "transliteration": "Al-Muqaddim", "meaning": "الذي يقدم ما يشاء"},
    {"name": "الْمُؤَخِّرُ", "transliteration": "Al-Mu'akhkhir", "meaning": "الذي يؤخر ما يشاء"},
    {"name": "الْأَوَّلُ", "transliteration": "Al-Awwal", "meaning": "الأول قبل كل شيء"},
    {"name": "الْآخِرُ", "transliteration": "Al-Akhir", "meaning": "الباقي بعد كل شيء"},
    {"name": "الظَّاهِرُ", "transliteration": "Az-Zahir", "meaning": "الظاهر بآياته وعلامات قدرته"},
    {"name": "الْبَاطِنُ", "transliteration": "Al-Batin", "meaning": "العالم ببواطن الأمور"},
    {"name": "الْوَالِي", "transliteration": "Al-Waliy", "meaning": "المتولي لأمور الخلق"},
    {"name": "الْمُتَعَالِي", "transliteration": "Al-Muta'ali", "meaning": "المنزه عن صفات المخلوقين"},
    {"name": "الْبَرُّ", "transliteration": "Al-Barr", "meaning": "العطوف على عباده ببره ولطفه"},
    {"name": "التَّوَّابُ", "transliteration": "At-Tawwab", "meaning": "الذي يقبل توبة عباده"},
    {"name": "الْمُنْتَقِمُ", "transliteration": "Al-Muntaqim", "meaning": "الذي ينتقم من العصاة"},
    {"name": "الْعَفُوُّ", "transliteration": "Al-Afuww", "meaning": "الذي يعفو عن الذنوب"},
    {"name": "الرَّءُوفُ", "transliteration": "Ar-Ra'uf", "meaning": "العطوف الرحيم بعباده"},
    {"name": "مَالِكُ الْمُلْكِ", "transliteration": "Malik-ul-Mulk", "meaning": "المتصرف في الملك كيف يشاء"},
    {"name": "ذُو الْجَلَالِ وَالْإِكْرَامِ", "transliteration": "Dhul-Jalali wal-Ikram", "meaning": "ذو العظمة والكرم"},
    {"name": "الْمُقْسِطُ", "transliteration": "Al-Muqsit", "meaning": "العادل في حكمه"},
    {"name": "الْجَامِعُ", "transliteration": "Al-Jami'", "meaning": "الذي يجمع الخلائق ليوم لا ريب فيه"},
    {"name": "الْغَنِيُّ", "transliteration": "Al-Ghaniyy", "meaning": "المستغني عن كل شيء"},
    {"name": "الْمُغْنِي", "transliteration": "Al-Mughni", "meaning": "الذي يغني من يشاء من خلقه"},
    {"name": "الْمَانِعُ", "transliteration": "Al-Mani'", "meaning": "الذي يمنع من يشاء"},
    {"name": "الضَّارُّ", "transliteration": "Ad-Darr", "meaning": "الذي يقدر الضر على من يشاء"},
    {"name": "النَّافِعُ", "transliteration": "An-Nafi'", "meaning": "الذي يقدر النفع لمن يشاء"},
    {"name": "النُّورُ", "transliteration": "An-Nur", "meaning": "الذي بنوره استنارت السماوات والأرض"},
    {"name": "الْهَادِي", "transliteration": "Al-Hadi", "meaning": "الذي يهدي عباده لمصالحهم"},
    {"name": "الْبَدِيعُ", "transliteration": "Al-Badi'", "meaning": "المبدع للأشياء بلا مثال"},
    {"name": "الْبَاقِي", "transliteration": "Al-Baqi", "meaning": "الذي لا نهاية لوجوده"},
    {"name": "الْوَارِثُ", "transliteration": "Al-Warith", "meaning": "الباقي بعد فناء خلقه"},
    {"name": "الرَّشِيدُ", "transliteration": "Ar-Rasheed", "meaning": "الذي أرشد الخلق إلى مصالحهم"},
    {"name": "الصَّبُورُ", "transliteration": "As-Sabur", "meaning": "الذي لا يعاجل بالعقوبة"},
]

# Islamic Lectures Library
LECTURES = [
    {
        "id": "1",
        "title": "تفسير سورة الفاتحة",
        "scholar": "الشيخ محمد متولي الشعراوي",
        "category": "تفسير",
        "duration": "45:30",
        "audio_url": "https://server7.mp3quran.net/shaarawy/001.mp3",
        "description": "تفسير ميسر لأم الكتاب سورة الفاتحة"
    },
    {
        "id": "2",
        "title": "قصة سيدنا يوسف عليه السلام",
        "scholar": "الشيخ نبيل العوضي",
        "category": "قصص الأنبياء",
        "duration": "1:02:15",
        "audio_url": "https://archive.org/download/IslamicLectures01/yousef.mp3",
        "description": "قصة سيدنا يوسف من القرآن الكريم"
    },
    {
        "id": "3",
        "title": "أحكام الصلاة",
        "scholar": "الشيخ محمد العثيمين",
        "category": "فقه",
        "duration": "55:20",
        "audio_url": "https://server6.mp3quran.net/othaimeen/salat.mp3",
        "description": "شرح وافٍ لأحكام الصلاة"
    },
    {
        "id": "4",
        "title": "الرحمة في الإسلام",
        "scholar": "الشيخ عمر عبد الكافي",
        "category": "أخلاق",
        "duration": "38:45",
        "audio_url": "https://archive.org/download/AbdelKafi/rahma.mp3",
        "description": "محاضرة عن الرحمة وأثرها في حياة المسلم"
    },
    {
        "id": "5",
        "title": "السيرة النبوية",
        "scholar": "الشيخ راغب السرجاني",
        "category": "سيرة",
        "duration": "1:15:30",
        "audio_url": "https://archive.org/download/Sira/sira01.mp3",
        "description": "السيرة العطرة للنبي ﷺ"
    },
    {
        "id": "6",
        "title": "تزكية النفس",
        "scholar": "الشيخ عائض القرني",
        "category": "تربية",
        "duration": "42:18",
        "audio_url": "https://archive.org/download/AlQarni/tazkiya.mp3",
        "description": "كيف تزكي نفسك وتهذبها"
    },
    {
        "id": "7",
        "title": "أركان الإيمان",
        "scholar": "الشيخ صالح المغامسي",
        "category": "عقيدة",
        "duration": "50:25",
        "audio_url": "https://archive.org/download/Maghamsi/arkan.mp3",
        "description": "شرح أركان الإيمان الستة"
    },
    {
        "id": "8",
        "title": "فضل قراءة القرآن",
        "scholar": "الشيخ مشاري العفاسي",
        "category": "علوم القرآن",
        "duration": "30:00",
        "audio_url": "https://server8.mp3quran.net/afs/quran-fadl.mp3",
        "description": "فضل قراءة القرآن وأهميتها"
    },
    {
        "id": "9",
        "title": "محبة النبي ﷺ",
        "scholar": "الدكتور محمد راتب النابلسي",
        "category": "سيرة",
        "duration": "1:10:00",
        "audio_url": "https://archive.org/download/Nabulsi/mahabba.mp3",
        "description": "كيف نحب النبي ﷺ ونتبعه"
    },
    {
        "id": "10",
        "title": "الجنة ونعيمها",
        "scholar": "الشيخ خالد الجليل",
        "category": "عقيدة",
        "duration": "48:30",
        "audio_url": "https://archive.org/download/AlJalil/janna.mp3",
        "description": "وصف الجنة والشوق إليها"
    },
]

# Categorized lectures for the UI
LECTURE_CATEGORIES = ["الكل", "تفسير", "فقه", "عقيدة", "سيرة", "أخلاق", "تربية", "قصص الأنبياء", "علوم القرآن"]
