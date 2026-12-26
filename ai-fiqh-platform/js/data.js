/* ============================================================
   js/data.js — المحتوى المركزي الكامل للمنصة
   الإصدار 2.0 — جميع المراحل 0–13 مكتملة
   ============================================================ */

const BOOK_DATA = {
  meta: {
    title: "منصة الذكاء الاصطناعي الهندسية والفقه المالكي",
    subtitle: "موسوعة تنفيذية من المعمارية إلى الإنتاج",
    version: "2.0",
    date: "2026",
    totalPhases: 14,
    totalChapters: 28
  },

  project: {
    vision: "منظومة واحدة تجمع ثلاثة أهداف: (1) أكاديمية تعلّم Data/AI/LLM Engineering من الصفر إلى الإنتاج، (2) مختبر حقيقي لتدريب النماذج وتقييمها ونشرها، (3) منظومة فقه مالكي تبني قاعدة معرفة مترابطة وتحلل المسائل وتقيّم الملكة الفقهية وتُبقي القرار الشرعي بيد الإنسان.",
    principle: "Databricks مرجع معماري أول، وليست منصة تشغيل وحيدة. نفصل ما يُدرَّس عن ما يُشغَّل، ونمنع الارتباط بمزوّد واحد. هذا هو ADR-001.",
    goals: [
      { key: "academy", title: "أكاديمية AI Engineering", desc: "Data Engineering + AI Engineering + LLM Engineering من الصفر إلى الإنتاج" },
      { key: "lab", title: "مختبر تدريب النماذج", desc: "تدريب QLoRA/IRT وتقييم RAGAS وتتبع MLflow ونشر عبر API" },
      { key: "fiqh", title: "منظومة الفقه المالكي", desc: "رسم بياني ثلاثي الطبقات + محرك استدلال بعشر خطوات + Rubrics سبعة أبعاد" }
    ]
  },

  skillLevels: [
    { key: "beginner", name: "مبتدئ", min: 0, max: 24, color: "secondary" },
    { key: "intermediate", name: "متوسط", min: 24, max: 36, color: "info" },
    { key: "advanced", name: "متقدم", min: 36, max: 48, color: "warning" },
    { key: "master", name: "متقن", min: 48, max: 60, color: "success" }
  ],

  phases: [
    /* ============================================================
       المرحلة 0 — Databricks كمرجع معماري (محفوظة كما هي)
       ============================================================ */
    {
      id: "phase-00",
      number: 0,
      title: "Databricks كمرجع معماري",
      subtitle: "دراسة قبل أي تصميم",
      icon: "bi-hdd-stack",
      status: "available",
      prerequisites: [],
      duration: { quick: "5 أيام", deep: "4 أسابيع", practical: "أسبوعان" },
      quizTotalScore: 54,
      quizPassScore: 32,

      overview: {
        what: "دراسة تقنية معمارية لمنصة Databricks: Control Plane / Compute Plane، و17 مكوّنًا، وعلاقاتها، وكيف تُستفاد في التدريب والتقييم والنشر.",
        why: "لا يُبدأ بتصميم الواجهة ولا بمعمارية مستقلة قبل دراسة Databricks. الدراسة تُنتج ستة قرارات (ADRs 001–006) تحكم المشروع كله.",
        relation: "هذه المرحلة صفر: مخرجها قرارات لا كود. تُستفاد مباشرة في المرحلة 1 (اختيار المكوّنات المفتوحة)، والمرحلة 7 (طبقة الفقه)، والمرحلة 8 (الامتناع)، والمرحلة 12 (الأمن)."
      },

      concepts: [
        { name: "Control Plane", desc: "خدمات خلفية تديرها Databricks: واجهة ويب، هوية، جدولة، بيانات وصفية للمساحة." },
        { name: "Compute Plane", desc: "معالجة فعلية (Spark executors، محركات SQL) في حسابك أو Serverless تديره Databricks." },
        { name: "Lakehouse", desc: "معمارية تجمع مزايا Data Warehouse وData Lake: Delta Lake + Spark + Unity Catalog." },
        { name: "Delta Lake", desc: "طبقة تخزين ACID بصلاحيات فرض/تطور المخطط وTime Travel." },
        { name: "Unity Catalog", desc: "حوكمة موحّدة: صلاحيات، Lineage، تدقيق، كتالوج بثلاثة مستويات (Metastore → Catalog → Schema)." },
        { name: "MLflow", desc: "تتبع التجارب، تسجيل النماذج، نشرها. النماذج المُسجَّلة تصبح أصولاً بحوكمة Unity Catalog." },
        { name: "Model Serving", desc: "REST API مُدار للنماذج، Serverless مع توسّع تلقائي، محكوم عبر Unity AI Gateway." },
        { name: "AI Search", desc: "استرجاع متجهي مُدار لطبقة RAG/الوكلاء." },
        { name: "Mosaic AI", desc: "مجموعة قدرات GenAI: Pre-training، Fine-tuning، RAG، Agents داخل Lakehouse دون إخراج البيانات." },
        { name: "Unity AI Gateway", desc: "طبقة تحكم لحركة LLM/Agent/MCP: Guardrails، حدود المعدل، تتبع التكلفة." },
        { name: "Lakeflow Jobs/Pipelines", desc: "تنسيق خطوط الأنابيب الدفعية والتدفقية (كانت Workflows وDLT)." },
        { name: "DBU", desc: "Databricks Unit: وحدة التسعير ثنائية الطبقة (DBUs + تكلفة السحابة التحتية)." }
      ],

      tools: [
        { name: "وثائق Databricks الرسمية", desc: "المصدر الأول للدراسة", url: "https://docs.databricks.com/" },
        { name: "حاسبة التسعير", desc: "تقدير DBUs + السحابة", url: "https://www.databricks.com/product/pricing" },
        { name: "MLflow OSS", desc: "البديل المفتوح لتتبع التجارب", url: "https://mlflow.org/" },
        { name: "Delta Lake OSS", desc: "طبقة التخزين المفتوحة", url: "https://delta.io/" },
        { name: "Apache Iceberg", desc: "بديل تخزين محايد للمزوّد", url: "https://iceberg.apache.org/" },
        { name: "Apache Gravitino", desc: "كتالوج بيانات مفتوح", url: "https://gravitino.apache.org/" },
        { name: "pgvector", desc: "بديل AI Search مفتوح على PostgreSQL", url: "https://github.com/pgvector/pgvector" },
        { name: "Milvus", desc: "بديل Vector DB للتوسع", url: "https://milvus.io/" },
        { name: "vLLM / TGI", desc: "بديل Model Serving للاستدلال عالي الأداء", url: "https://docs.vllm.ai/" }
      ],

      recommendations: [
        "لا تبدأ بالواجهة. ابدأ بدراسة المكوّنات ومقارنة البدائل.",
        "اكتب ADR لكل قرار (السياق، الخيارات، القرار، النتائج).",
        "قدّر التكلفة قبل التجربة: DBUs + تكلفة السحابة + وقت المهندس.",
        "حدّد ما تُدرّسه وما تُشغّله: Databricks للتعليم والمختبرات المتقدمة، والمفتوح للتشغيل اليومي.",
        "لا تجعل Databricks شرطاً لتشغيل المنصة؛ اجعلها مرجعاً تعليمياً.",
        "اعتبر الحوكمة نسيجاً عبر الطبقات لا طبقة منفصلة."
      ],

      steps: [
        { n: 1, title: "قراءة وثائق Databricks الرسمية", detail: "المعمارية، Unity Catalog، MLflow، Model Serving، AI Search" },
        { n: 2, title: "رسم خريطة المكوّنات والعلاقات", detail: "مخطط معماري يوضّح من يقرأ/يكتب في من" },
        { n: 3, title: "مقارنة كل مكوّن ببديل مفتوح", detail: "Iceberg, Gravitino/Polaris, MLflow OSS, vLLM, pgvector/Milvus" },
        { n: 4, title: "تقدير التكلفة لثلاثة سيناريوهات", detail: "فردي/صفّي/إنتاج" },
        { n: 5, title: "كتابة ADRs 001–006", detail: "قرارات موثقة: ما نستخدمه/نحاكيه/نطوّره/نستبدله/لا نحتاجه" },
        { n: 6, title: "تحديد حدود الطبقات الثلاث", detail: "Databricks مرجع + Open Lakehouse تشغيل + Fiqh Layer ابتكار" }
      ],

      examples: [
        { title: "Reference Architecture لـDatabricks", detail: "مسارات: Source، Ingest، Transform، Query/Process، Serve، Analysis، Storage، مع Unity Catalog كنقطة حوكمة واحدة." },
        { title: "حساب تكلفة تقديري", detail: "SQL Serverless ~$0.70/DBU؛ Jobs ~$0.15/DBU؛ Serving ~$0.07–$0.95/DBU؛ مختبر فردي 10–30 DBU/ساعة ≈ $50–$150 شهرياً قبل السحابة. [متوقع — لم يُقس]" }
      ],

      commonMistakes: [
        { mistake: "تصميم الواجهة قبل المعمارية", fix: "ابدأ بالدراسة وADRs ثم المعمارية ثم الواجهة" },
        { mistake: "افتراض أن Databricks = الحل الوحيد", fix: "قارن البدائل وحدد ما يُدرَّس/يُشغَّل" },
        { mistake: "تجاهل التكلفة", fix: "احسب DBUs + السحابة + الوقت" },
        { mistake: "خلط RAG وFine-tuning وPretraining", fix: "افصل المفاهيم في التصميم والتعليم" },
        { mistake: "اعتبار Unity Catalog طبقة منفصلة", fix: "الحوكمة نسيج عبر التخزين والحوسبة والنماذج" }
      ],

      kpis: [
        "وجود 6 ADRs مكتوبة",
        "جدول مقارنة لكل مكوّن ببديل مفتوح",
        "تقدير تكلفة لثلاثة سيناريوهات",
        "وثيقة حدود الطبقات الثلاث",
        "قرار صريح 'ما لا نحتاجه في البداية'"
      ],

      outputs: [
        "تقرير معماري (15–20 صفحة)",
        "ADRs 001–006",
        "جدول مقارنة المكوّنات",
        "تقدير تكلفة 3 سيناريوهات",
        "مخطط الطبقات الثلاث"
      ],

      contribution: "المرحلة تُنتج المرجعية المعمارية وADRs 001–006 والوعي بالتكلفة وحدود الطبقات. تُستفاد مباشرة في المرحلة 1 (اختيار المكوّنات)، والمرحلة 7 (طبقة الفقه)، والمرحلة 8 (الامتناع)، والمرحلة 12 (الأمن). القيمة: منع Lock-in، خفض التكلفة التعليمية، وضوح الحدود بين التعليم والتشغيل.",

      learningPaths: {
        quick: {
          title: "المسار السريع",
          duration: "5 أيام",
          focus: "أهم 20% التي تحقق أكبر فائدة",
          content: [
            "يوم 1: وثائق Databricks (نظرة عامة على Lakehouse وUnity Catalog)",
            "يوم 2: MLflow وModel Serving (نظرة عملية)",
            "يوم 3: جدول مقارنة 5 مكوّنات ببدائل مفتوحة",
            "يوم 4: ADRs 001–006",
            "يوم 5: مراجعة + الاختبار"
          ],
          deliverables: ["مذكرة قرار من 3 صفحات", "جدول مقارنة", "اجتياز الاختبار ≥32/54"]
        },
        deep: {
          title: "المسار المتعمق",
          duration: "4 أسابيع",
          focus: "دراسة شاملة ومنهجية",
          content: [
            "أسبوع 1: Lakehouse Architecture + Spark + Delta Lake",
            "أسبوع 2: Unity Catalog + Governance + Lineage + AI Gateway",
            "أسبوع 3: MLflow + Model Serving + AI Search + Mosaic AI",
            "أسبوع 4: مقارنة بدائل + تكلفة + كتابة ADRs"
          ],
          deliverables: ["تقرير معماري 15–20 صفحة", "ADRs 001–006", "تقدير تكلفة 3 سيناريوهات", "اختبار ≥43/54"]
        },
        practical: {
          title: "المسار العملي",
          duration: "أسبوعان",
          focus: "التعلم من خلال التنفيذ",
          content: [
            "أسبوع 1: حساب Databricks Community + Cluster + Delta table + MLflow experiment",
            "أسبوع 2: Model Serving endpoint + تقرير تكلفة فعلي + مقارنة ببدائل"
          ],
          deliverables: ["عرض توضيحي (Demo)", "تقرير تكلفة فعلي", "مقارنة عملية مع البدائل"]
        }
      },

      quiz: [
        { id: 1, type: "mcq", question: "ما الفرق بين Control Plane وCompute Plane؟", points: 2, options: ["Control Plane يشغّل الخدمات، Compute Plane يخزّن البيانات", "Control Plane تديره Databricks (واجهة، هوية، جدولة)، Compute Plane معالجة فعلية (Spark، SQL) في حسابك أو Serverless", "Control Plane للبيانات، Compute Plane للنماذج", "لا فرق، مصطلحان مترادفان"], correctIndex: 1, explanation: "Control Plane يشمل الواجهة، الهوية، الجدولة، البيانات الوصفية للمساحة. Compute Plane يشمل المعالجة الفعلية. الفصل يسمح بالاستخدام التعليمي الآمن." },
        { id: 2, type: "mcq", question: "اشرح علاقة Spark بـDelta Lake:", points: 2, options: ["Spark يخزّن، Delta يعالج", "Spark يقرأ/يكتب، Delta تضيف ACID وTime Travel وSchema Evolution فوق Object Storage", "Delta بديل كامل لـSpark", "لا علاقة بينهما"], correctIndex: 1, explanation: "Spark محرك معالجة موزّع؛ Delta طبقة تخزين ACID. Delta تبني فوق Object Storage وتضيف خصائص تشبه قواعد البيانات." },
        { id: 3, type: "mcq", question: "ما وظيفة Unity Catalog؟", points: 2, options: ["استرجاع متجهي فقط", "حوكمة موحّدة: صلاحيات، Lineage، تدقيق، كتالوج بثلاثة مستويات", "تخزين Delta فقط", "نشر النماذج كـREST API"], correctIndex: 1, explanation: "Unity Catalog هي طبقة الحوكمة الموحّدة. مستوياتها: Metastore → Catalog → Schema. تشمل الصلاحيات والـLineage والتدقيق." },
        { id: 4, type: "mcq", question: "كيف يسجّل MLflow النماذج داخل Unity Catalog؟", points: 2, options: ["يخزّنها في مجلد منفصل", "Models in UC: تسجيل النموذج كأصل مُدار بحوكمة وصلاحيات", "يرسلها إلى S3 فقط", "لا يسجّل نماذج"], correctIndex: 1, explanation: "النماذج تُسجَّل كأصول في Unity Catalog، فتُطبق عليها الصلاحيات والـLineage نفسهما المطبقين على الجداول." },
        { id: 5, type: "mcq", question: "ما الفرق بين Model Serving وAI Search؟", points: 3, options: ["الأول للنماذج، الثاني للجداول", "الأول ينشر نموذجاً كـREST API؛ الثاني استرجاع متجهي مُدار", "الأول للتدريب، الثاني للتقييم", "لا فرق"], correctIndex: 1, explanation: "Model Serving: REST API مُدار للنماذج مع توسّع تلقائي. AI Search: استرجاع متجهي مُدار، يُستخدم كطبقة استرجاع في RAG/الوكلاء." },
        { id: 6, type: "mcq", question: "لماذا لا يكفي RAG المسطّح للفقه؟", points: 3, options: ["لأنه بطيء", "لأنه لا يميّز المتن/الشرح/الحاشية ولا المعتمد/المشهور؛ يحتاج KG دلالي", "لأنه لا يدعم العربية", "لأنه لا يعمل مع Databricks"], correctIndex: 1, explanation: "RAG المسطّح يفتقد التراتب المعرفي الفقهي. المطلوب KG يربط الكتاب بالباب بالمسألة بالحكم بالدليل بالأصل بالقاعدة، ويميّز المعتمد من المشهور." },
        { id: 7, type: "mcq", question: "ما مضمون ADR-001؟", points: 2, options: ["Databricks = الحل الوحيد", "Databricks مرجع تعليمي لا منصة تشغيل وحيدة؛ منع Vendor Lock-in", "التخلي عن Databricks", "استخدام AWS فقط"], correctIndex: 1, explanation: "ADR-001: نفصل ما يُدرَّس عن ما يُشغَّل. Databricks مرجع معماري أول، وليست المنصة الوحيدة. هذا يمنع Lock-in ويخفض التكلفة التعليمية." },
        { id: 8, type: "mcq", question: "لماذا MLflow OSS كطبقة تتبع موحدة؟", points: 3, options: ["لأنه مجاني فقط", "لأنه معيار صناعي مفتوح يعمل على أي منصة؛ يربط التجارب عبر الطبقتين", "لأنه بديل Unity Catalog", "لأنه أسرع من MLflow المُدار"], correctIndex: 1, explanation: "MLflow OSS معيار صناعي مفتوح، يعمل أينما شُغّل التدريب (Databricks أو مفتوح). هذا يحقق استمرارية التتبع بين الطبقتين." },
        { id: 9, type: "mcq", question: "لماذا Iceberg/Delta OSS في التشغيل اليومي؟", points: 3, options: ["لأن Databricks لا تدعمها", "مرونة المزوّد وتكلفة أقل؛ Delta يبقى مرجعاً تعليمياً", "لأنها أسرع من Delta المُدارة", "لأنها أرخص فقط"], correctIndex: 1, explanation: "Iceberg محايد للمزوّد؛ Delta OSS مفتوح. التشغيل اليومي بهما يخفّض التكلفة ويسمح بالانتقال دون احتكاك. Delta المُدارة تبقى مرجعاً تعليمياً." },
        { id: 10, type: "mcq", question: "ما مخاطر Vendor Lock-in؟", points: 3, options: ["زيادة السرعة فقط", "احتكاك نقل البيانات/النماذج + تكلفة خروج + اعتماد على تسعير مزوّد واحد", "لا مخاطر", "تخفيض التكلفة"], correctIndex: 1, explanation: "Lock-in يعني صعوبة نقل البيانات والنماذج إلى مزوّد آخر، واعتماداً على تسعير مزوّد واحد، وارتفاع تكلفة الخروج." },
        { id: 11, type: "mcq", question: "قدّر تكلفة مختبر تدريب صغير شهرياً (تقديرياً):", points: 4, options: ["$5–$10", "$50–$150 قبل تكلفة السحابة", "$500–$1000", "أكثر من $5000"], correctIndex: 1, explanation: "10–30 DBU/ساعة × ساعات × سعر DBU + سحابة. التقدير: $50–$150 شهرياً قبل تكلفة السحابة. [متوقع — لم يُقس]" },
        { id: 12, type: "mcq", question: "ما بدائل Unity Catalog المفتوحة؟", points: 2, options: ["Presto وTrino", "Gravitino، Polaris، Lakekeeper، UC OSS", "Kafka وRabbitMQ", "Airflow وPrefect"], correctIndex: 1, explanation: "البدائل المفتوحة للكتالوج: Gravitino، Polaris، Lakekeeper، Unity Catalog OSS. كلها تتطلب جهد تشغيل أعلى من UC المُدار." },
        { id: 13, type: "mcq", question: "ما بدائل Model Serving؟", points: 2, options: ["Spark وFlink", "FastAPI + vLLM/TGI + KServe", "Kafka وRedis", "MLflow فقط"], correctIndex: 1, explanation: "البديل المفتوح: FastAPI/vLLM/TGI/KServe. تحكّم كامل لكنك تدير autoscaling وcold start بنفسك." },
        { id: 14, type: "mcq", question: "ما بدائل AI Search؟", points: 2, options: ["MySQL وOracle", "pgvector، Milvus، Qdrant، Weaviate", "S3 وGCS", "Elasticsearch فقط"], correctIndex: 1, explanation: "بدائل Vector Search: pgvector (على PostgreSQL)، Milvus، Qdrant، Weaviate. pgvector يندمج مع SQL JOINs والفلاتر." },
        { id: 15, type: "mcq", question: "متى تستخدم Databricks فعلياً؟", points: 4, options: ["دائماً", "عند توفر ميزانية/حساب لمختبر متقدم أو مشروع تخرج؛ لا كشرط تشغيل يومي", "أبداً", "فقط عند الحاجة إلى Vector Search"], correctIndex: 1, explanation: "Databricks للمختبرات المتقدمة ومشاريع التخرج عند توفر الميزانية. التشغيل اليومي على الطبقة المفتوحة." },
        { id: 16, type: "mcq", question: "كيف تربط Databricks بمنظومة الفقه؟", points: 4, options: ["Databricks تحل محل محرك الاستدلال", "تستضيف البيانات والحوكمة والتدريب داخل Lakehouse؛ طبقة الفقه تُبنى فوقها", "لا علاقة", "Databricks للواجهة فقط"], correctIndex: 1, explanation: "Databricks تستضيف البيانات والحوكمة والتدريب (دون إخراج البيانات). طبقة الفقه (KG + محرك الاستدلال + Rubrics) تُبنى فوقها كابتكار أصلي." },
        { id: 17, type: "mcq", question: "ما الذي يُحاكى تعليمياً ولا يُشترى؟", points: 3, options: ["Spark وDelta", "Lakeflow/DLT وCluster Policies وأنماط الحوكمة", "MLflow", "Unity Catalog"], correctIndex: 1, explanation: "Lakeflow/DLT وCluster Policies وأنماط الحوكمة تُحاكى تعليمياً بأدوات مفتوحة، دون شراء Databricks." },
        { id: 18, type: "mcq", question: "ما الذي يُطوَّر مستقلاً (ابتكار أصلي)؟", points: 3, options: ["Spark وDelta", "Fiqh KG، محرك الاستدلال، Rubrics، طبقة الامتناع", "Unity Catalog", "Model Serving"], correctIndex: 1, explanation: "الابتكار الأصلي: Fiqh Knowledge Graph، محرك الاستدلال بعشر خطوات، Rubrics السبعة، طبقة الامتناع ودرجة اليقين." },
        { id: 19, type: "mcq", question: "كيف تقيس نجاح الدراسة؟", points: 3, options: ["بعدد الصفحات المقروءة", "6 ADRs + جدول مقارنة + تقدير تكلفة + وثيقة حدود + قرار 'ما لا نحتاجه'", "بعدد المكوّنات فقط", "بسرعة القراءة"], correctIndex: 1, explanation: "مخرجات الدراسة قرارات ومواثيق: ADRs، جدول مقارنة، تقدير تكلفة، وثيقة حدود، قرار صريح بما لا نحتاجه." },
        { id: 20, type: "mcq", question: "ما الخطوة التالية بعد الدراسة؟", points: 2, options: ["تصميم الواجهة", "المرحلة 1: Open Lakehouse Foundation وفق ADRs 007–010", "الانتقال إلى النشر", "بناء النماذج"], correctIndex: 1, explanation: "بعد الدراسة والـADRs 001–006، تبدأ المرحلة 1: Open Lakehouse Foundation (Docker/Spark/Delta/UC OSS/MLflow) وفق ADRs 007–010." }
      ],

      tasks: [
        { id: "t0-1", title: "قراءة وثائق Databricks الرسمية", desc: "المعمارية، Unity Catalog، MLflow، Model Serving، AI Search", steps: ["زيارة docs.databricks.com", "قراءة Overview لكل قسم", "تدوين ملاحظات مقارنة"], output: "ملاحظات مقارنة" },
        { id: "t0-2", title: "كتابة ADRs 001–006", desc: "قرارات موثقة بصيغة السياق/الخيارات/القرار/النتائج", steps: ["إنشاء ملف markdown", "كتابة 6 ADRs", "مراجعة الاتساق"], output: "6 ADRs مكتوبة" },
        { id: "t0-3", title: "جدول مقارنة 5 مكوّنات", desc: "مقارنة Databricks ببدائل مفتوحة", steps: ["اختيار 5 مكوّنات", "البحث عن بديل مفتوح", "جدول مقارنة"], output: "جدول مقارنة" },
        { id: "t0-4", title: "تقدير تكلفة 3 سيناريوهات", desc: "فردي / صفّي / إنتاج", steps: ["حساب DBUs", "تقدير السحابة", "حساب الإجمالي"], output: "جدول تكلفة" },
        { id: "t0-5", title: "وثيقة حدود الطبقات", desc: "ما نستخدمه/نحاكيه/نطوّره/نستبدله/لا نحتاجه", steps: ["تصنيف المكوّنات", "كتابة الوثيقة", "مراجعة"], output: "وثيقة حدود" }
      ]
    },

    /* ============================================================
       المرحلة 1 — Open Lakehouse Foundation
       ============================================================ */
    {
      id: "phase-01",
      number: 1,
      title: "Open Lakehouse Foundation",
      subtitle: "البنية التحتية الدنيا",
      icon: "bi-diagram-3",
      status: "pending",
      prerequisites: ["phase-00"],
      duration: { quick: "3 أيام", deep: "أسبوعان", practical: "أسبوع" },
      quizTotalScore: 60,
      quizPassScore: 36,

      overview: {
        what: "بناء الطبقة التحتية الدنيا التي تعمل بـDocker Compose: PostgreSQL (pgvector)، MinIO كـObject Storage، Spark 4.x + Delta Lake، Unity Catalog OSS، MLflow OSS، وFastAPI skeleton. خط أنابيب Bronze→Silver يكتب Delta من MinIO.",
        why: "Databricks مرجع تعليمي، والتشغيل اليومي يحتاج طبقة مفتوحة منخفضة التكلفة. هذه المرحلة تُنشئ تلك الطبقة وتتحقق أن كل مكوّن يعمل قبل بناء أي شيء فوقها.",
        relation: "تلي المرحلة 0 (تحمل قراراتها ADRs 007–010) وتُهيّئ للمرحلة 2 (نموذج الفقه)، والمرحلة 3 (RAG)، والمرحلة 4 (QLoRA)."
      },

      concepts: [
        { name: "Docker Compose", desc: "أداة لتشغيل عدة حاويات بخدمة واحدة (docker compose up). كل خدمة معرّفة في docker-compose.yml." },
        { name: "PostgreSQL + pgvector", desc: "قاعدة بيانات علائقية مع امتداد المتجهات. تُستخدم لبيانات التطبيق وللمتجهات معاً في المرحلة 1." },
        { name: "MinIO", desc: "خدمة تخزين كائني متوافقة مع S3. تحاكي Object Storage السحابي محلياً." },
        { name: "Spark Connect", desc: "بروتوكول يفصل عميل Python عن عنقود Spark. العميل خفيف، لا يحتاج JARs محلية." },
        { name: "Delta Lake", desc: "طبقة تخزين ACID فوق Object Storage. تدعم Time Travel وSchema Evolution وUpdate/Delete." },
        { name: "Unity Catalog OSS", desc: "نسخة مفتوحة من كتالوج Databricks. توفر API متوافقاً للكتالوجات والجداول." },
        { name: "MLflow OSS", desc: "تتبع التجارب وتسجيل النماذج. يعمل مع PostgreSQL (backend store) وMinIO (artifacts)." },
        { name: "FastAPI", desc: "إطار Python لبناء APIs. يُستخدم في كل المراحل اللاحقة كنقطة دخول للخدمات." },
        { name: "Bronze → Silver", desc: "نمط بحيرة بيانات: Bronze خام، Silver نظيف، Gold مبني للتحليل. يبدأ من المرحلة 1." }
      ],

      tools: [
        { name: "Docker & Docker Compose", desc: "تشغيل الخدمات", url: "https://docs.docker.com/compose/" },
        { name: "PostgreSQL 17 (ParadeDB)", desc: "قاعدة + pgvector + pg_search", url: "https://www.paradedb.com/" },
        { name: "MinIO", desc: "S3-compatible object storage", url: "https://min.io/" },
        { name: "Spark 4.x", desc: "محرك معالجة موزّع", url: "https://spark.apache.org/" },
        { name: "Delta Lake", desc: "طبقة تخزين ACID", url: "https://delta.io/" },
        { name: "Unity Catalog OSS", desc: "كتالوج بيانات مفتوح", url: "https://unitycatalog.io/" },
        { name: "MLflow", desc: "تتبع تجارب ونماذج", url: "https://mlflow.org/" },
        { name: "FastAPI", desc: "إطار API", url: "https://fastapi.tiangolo.com/" }
      ],

      recommendations: [
        "ابدأ بـdocker compose up -d --build ثم تحقق من الخدمات قبل كتابة أي كود.",
        "استخدم Spark Connect (لا SparkSubmit) لعزل العميل عن عمر العنقود.",
        "أضف healthcheck لكل خدمة، خاصة PostgreSQL، لتأجيل الخدمات التابعة.",
        "أنشئ حاويات MinIO (warehouse, mlflow, checkpoints) في خدمة minio-init.",
        "ثبّت إصدارات Spark/Delta/Connect في متغيرات بيئة بدل أرقام صريحة في الكود."
      ],

      steps: [
        { n: 1, title: "كتابة docker-compose.yml", detail: "PostgreSQL/ParadeDB، MinIO، Spark master/worker/Connect، Unity Catalog OSS، MLflow، FastAPI" },
        { n: 2, title: "تهيئة متغيرات البيئة", detail: "ملف .env بقيم JWT، DATABASE_URL، SPARK_CONNECT_URL، MLFLOW_TRACKING_URI" },
        { n: 3, title: "تشغيل الخدمات والتحقق", detail: "docker compose up -d، ثم make verify لفحص الصحة" },
        { n: 4, title: "بناء FastAPI skeleton", detail: "هيكل feature-based، main.py، core/config.py، db.py" },
        { n: 5, title: "تشغيل Bronze→Silver", detail: "سكربت spark يكتب DataFrame خام ثم ينظّفه إلى جدول Delta" },
        { n: 6, title: "تسجيل الجدول في الكتالوج", detail: "CREATE CATALOG/SCHEMA/TABLE، ثم SHOW TABLES للتحقق" }
      ],

      examples: [
        { title: "docker-compose.yml — مثال مختصر", detail: "services: postgres (pgvector/pgvector:pg16)، minio (minio/minio)، spark-master (deltaio/delta-docker)، spark-connect (يبدأ بـ--packages spark-connect)، unitycatalog، mlflow، api (FastAPI). volumes: pgdata، miniodata." },
        { title: "Bronze→Silver — مثال", detail: "spark.createDataFrame(...).write.format('delta').mode('overwrite').save('s3a://warehouse/bronze/books') ثم silver = bronze.withColumn('title_clean', trim(col('title'))).withColumn('is_large', col('pages') > 200).write.format('delta').save('s3a://warehouse/silver/books')" }
      ],

      commonMistakes: [
        { mistake: "Spark Connect لا يبدأ دون --host 0.0.0.0", fix: "أضف --host 0.0.0.0 في أمر البدء" },
        { mistake: "توافق إصدارات Spark/Delta/Connect", fix: "ثبّت إصدارات متوافقة: Delta 4.x لـSpark 4.0، spark-connect_2.13:4.0.1" },
        { mistake: "MLflow بلا مصادقة في الإعداد", fix: "في الإنتاج: اعزل المنافذ بـ127.0.0.1 أو أضف طبقة مصادقة" },
        { mistake: "استخدام create_all بدل Alembic", fix: "أدخل Alembic قبل أي نشر؛ create_all للتجربة فقط" },
        { mistake: "تجاهل healthcheck لـPostgreSQL", fix: "أضف healthcheck: test pg_isready، وcondition: service_healthy في depends_on" }
      ],

      kpis: [
        "make verify ينجح لـAPI + MLflow + Unity Catalog",
        "make pipeline يكتب جدولين Delta (Bronze + Silver)",
        "make catalog يُدرج الجدول في Unity Catalog",
        "اختبارات الوحدة تمر (test_auth, test_pipeline)"
      ],

      outputs: [
        "docker-compose.yml قابل للتشغيل",
        "FastAPI skeleton مع /health",
        "سكربت Bronze→Silver يعمل",
        "سكربت register_catalog.py",
        "Makefile بأوامر up/down/verify/pipeline"
      ],

      contribution: "المرحلة تُنتج البنية التحتية القابلة للتشغيل التي تعتمد عليها كل المراحل التالية. القيمة: خفض تكلفة التشغيل اليومي، استقلال عن مزوّد واحد، وبيئة تعليمية متكاملة على جهاز واحد.",

      learningPaths: {
        quick: {
          title: "المسار السريع",
          duration: "3 أيام",
          focus: "تشغيل الحد الأدنى من الخدمات",
          content: [
            "يوم 1: docker-compose.yml + .env + make up",
            "يوم 2: Spark Connect + Bronze→Silver",
            "يوم 3: FastAPI skeleton + make verify"
          ],
          deliverables: ["make up يعمل", "make verify ناجح", "اختبار الاختبار"]
        },
        deep: {
          title: "المسار المتعمق",
          duration: "أسبوعان",
          focus: "فهم كل مكوّن وخياراته",
          content: [
            "أسبوع 1: PostgreSQL/pgvector، MinIO، Spark/Delta — تشغيل وتحقق",
            "أسبوع 2: Unity Catalog OSS، MLflow، FastAPI — تكامل كامل"
          ],
          deliverables: ["فهم معماري كامل", "كتابة ADRs 007–010", "اختبار ≥48/60"]
        },
        practical: {
          title: "المسار العملي",
          duration: "أسبوع",
          focus: "بناء الخط كاملاً من الصفر",
          content: [
            "يوم 1-2: من Dockerfile إلى docker compose up",
            "يوم 3-4: Spark Connect + Delta + Bronze/Silver",
            "يوم 5-7: FastAPI + MLflow + اختبارات"
          ],
          deliverables: ["مشروع قابل للتشغيل", "Makefile", "تقرير تشغيل"]
        }
      },

      quiz: [
        { id: 1, type: "mcq", question: "ما وظيفة Spark Connect في المعمارية؟", points: 2, options: ["تخزين البيانات", "فصل عميل Python عن عنقود Spark عبر بروتوكول خفيف", "كتالوج البيانات", "تتبع التجارب"], correctIndex: 1, explanation: "Spark Connect يفصل العميل عن العنقود؛ العميل خفيف ولا يحتاج JARs محلية. هذا يسمح بتطوير مستقل عن عمر العنقود." },
        { id: 2, type: "mcq", question: "ما البديل المفتوح لـS3 الذي نستخدمه محلياً؟", points: 2, options: ["MinIO", "PostgreSQL", "Redis", "Kafka"], correctIndex: 0, explanation: "MinIO خدمة تخزين كائني متوافقة مع S3. تُحاكي Object Storage السحابي وتُستخدم لـDelta وMLflow artifacts." },
        { id: 3, type: "mcq", question: "لماذا نستخدم صورة ParadeDB بدل pgvector العادية؟", points: 3, options: ["لأنها أسرع", "لأنها تحمل pgvector + pg_search (BM25) مثبتتين، فنتفادى محرك بحث منفصل", "لأنها تخزن Delta", "لأنها بديل Spark"], correctIndex: 1, explanation: "ParadeDB صورة PostgreSQL تحمل pgvector وpg_search. هذا يسمح بـVector Search وBM25 في قاعدة واحدة." },
        { id: 4, type: "mcq", question: "ما وظيفة minio-init في docker-compose؟", points: 2, options: ["تهيئة PostgreSQL", "إنشاء حاويات MinIO (warehouse, mlflow, checkpoints) تلقائياً", "تشغيل Spark", "تسجيل النماذج"], correctIndex: 1, explanation: "minio-init خدمة مساعدة تستخدم mc (MinIO Client) لإنشاء الحاويات المطلوبة قبل بدء الخدمات التابعة." },
        { id: 5, type: "mcq", question: "ما الفرق بين Bronze وSilver؟", points: 2, options: ["Bronze خام، Silver نظيف", "Bronze نظيف، Silver خام", "لا فرق", "Bronze للتحليل، Silver للأرشفة"], correctIndex: 0, explanation: "Bronze يحمل البيانات الخام كما وصلت. Silver بعد التنظيف والتحقق وإضافة الأعمدة المشتقة." },
        { id: 6, type: "mcq", question: "لماذا نستخدم Spark Connect بدل SparkSubmit؟", points: 3, options: ["SparkSubmit أبطأ", "Spark Connect يفصل العميل عن العنقود؛ العميل خفيف ولا يحتاج JARs", "SparkSubmit لا يدعم Delta", "لا فرق"], correctIndex: 1, explanation: "Spark Connect يجعل العميل خفيفاً (gRPC) ويفصل تطوير Python عن عمر العنقود، فيسهل إعادة التشغيل والتطوير." },
        { id: 7, type: "mcq", question: "ما وظيفة spark.sql.extensions في إعداد Spark؟", points: 2, options: ["تمكين DeltaSparkSessionExtension", "تسجيل Unity Catalog", "تعطيل Delta", "إضافة Spark Connect"], correctIndex: 0, explanation: "spark.sql.extensions = io.delta.sql.DeltaSparkSessionExtension يفعّل خصائص Delta (ACID, Time Travel)." },
        { id: 8, type: "mcq", question: "ما وظيفة spark.sql.catalog.spark_catalog؟", points: 2, options: ["تسجيل Unity Catalog", "تعيين DeltaCatalog ككتالوج افتراضي لـSpark", "إضافة MinIO", "تعطيل الكتالوج"], correctIndex: 1, explanation: "DeltaCatalog يمكّن Spark من إنشاء جداول Delta عبر Spark SQL دون كتابة مسارات كاملة." },
        { id: 9, type: "mcq", question: "لماذا نستخدم s3a:// بدل s3:// مع MinIO؟", points: 3, options: ["s3a:// لـHadoop S3A connector الذي يفهم endpoint مخصص", "s3:// لا يعمل في Spark", "s3a:// أسرع", "لا فرق"], correctIndex: 0, explanation: "s3a:// هو بروتوكول Hadoop S3A الذي يقبل fs.s3a.endpoint. s3:// للـAWS الأصلي فقط." },
        { id: 10, type: "mcq", question: "ما وظيفة condition: service_healthy في depends_on؟", points: 2, options: ["تأجيل بدء الخدمة حتى تصبح التابعة healthy", "تعطيل الخدمة", "إعادة تشغيل الخدمة", "تسجيل الخدمة"], correctIndex: 0, explanation: "condition: service_healthy يؤجل بدء الخدمة حتى يجتاز الـhealthcheck للخدمة التابعة. يمنع فشل الاتصال في وقت البدء." },
        { id: 11, type: "mcq", question: "ما المكوّن الذي نحفظ فيه نتائج MLflow؟", points: 2, options: ["PostgreSQL (backend store) + MinIO (artifacts)", "Spark فقط", "Unity Catalog فقط", "MinIO فقط"], correctIndex: 0, explanation: "MLflow يستخدم PostgreSQL كـbackend store (تجارب، runs، metrics) وMinIO كـartifact store (ملفات النماذج)." },
        { id: 12, type: "mcq", question: "ماذا يتطلب MLflow ليُخزّن artifacts على MinIO؟", points: 3, options: ["لا شيء", "MLFLOW_S3_ENDPOINT_URL + AWS_ACCESS_KEY_ID + AWS_SECRET_ACCESS_KEY", "PostgreSQL فقط", "Redis"], correctIndex: 1, explanation: "MLflow يستخدم boto3 للكتابة إلى S3/MinIO، فيحتاج MLFLOW_S3_ENDPOINT_URL وبيانات الاعتماد." },
        { id: 13, type: "mcq", question: "ما فائدة Makefile في المشروع؟", points: 2, options: ["تسريع الكود", "تجميع أوامر التشغيل (up, verify, pipeline) في أوامر مختصرة", "نشر تلقائي", "إدارة الأسرار"], correctIndex: 1, explanation: "Makefile يجمّع الأوامر المتكررة: docker compose up, curl /health, curl /mlflow/health, curl /uc/catalogs." },
        { id: 14, type: "mcq", question: "لماذا نضع FastAPI في docker-compose وليس على المضيف؟", points: 3, options: ["لأنه أسرع", "ليكون ضمن الشبكة نفسها مع الخدمات، والوصول داخلياً بـDNS الخدمات", "لأنه لا يعمل على المضيف", "لا سبب"], correctIndex: 1, explanation: "داخل الشبكة، api يتصل بـpostgres:5432 وminio:9000 وspark-connect:15002 بأسماء الخدمات، بلا إعدادات شبكة معقدة." },
        { id: 15, type: "mcq", question: "ما اختبار الوحدة المناسب في هذه المرحلة؟", points: 2, options: ["test_pipeline (Bronze→Silver) + test_health", "test_auth (JWT)", "test_rag (هجين)", "test_qlora"], correctIndex: 0, explanation: "في هذه المرحلة، الاختباران المناسبان: تدفق Bronze→Silver (كتابة Delta) وفحص /health للـAPI." },
        { id: 16, type: "mcq", question: "ما وظيفة healthcheck في خدمة PostgreSQL؟", points: 2, options: ["قياس الأداء", "التحقق من جهوزية القاعدة عبر pg_isready", "إعادة التشغيل", "تسجيل الأخطاء"], correctIndex: 1, explanation: "healthcheck ينفّذ pg_isready دورياً؛ إذا نجح، تصبح الخدمة healthy ويمكن للخدمات التابعة (condition: service_healthy) البدء." },
        { id: 17, type: "mcq", question: "لماذا نضع قيماً افتراضية للمتغيرات في .env.example؟", points: 2, options: ["لتسريع النسخ", "لتوثيق المتغيرات المطلوبة وتشغيل المشروع بسرعة", "لتشفير الأسرار", "لتقليل حجم الصور"], correctIndex: 1, explanation: ".env.example يحمل قيماً افتراضية توضيحية. المستخدم ينسخه إلى .env ويعدّله. لا تضع أسراراً حقيقية فيه." },
        { id: 18, type: "mcq", question: "متى نلجأ إلى Unity Catalog OSS بدل Databricks UC؟", points: 3, options: ["دائماً", "في التشغيل اليومي والتعليمي (تكلفة أقل، تشغيل محلي، تعلم المفهوم)", "عند الحاجة لأداء عالٍ", "عند الحاجة لـLineage متقدم"], correctIndex: 1, explanation: "UC OSS للتشغيل اليومي والتعليم (تكلفة أقل، محلي). UC المُدار عند الحاجة لأداء/حوكمة متقدمة (ميزانية Databricks)." },
        { id: 19, type: "mcq", question: "ما وظيفة mlflow server في docker-compose؟", points: 2, options: ["تدريب النماذج", "خدمة API لتتبع التجارب وتسجيل النماذج", "تشغيل Spark", "تخزين البيانات"], correctIndex: 1, explanation: "mlflow server يوفّر واجهة ويب وAPI REST لـlog_params, log_metrics, log_artifacts، مع backend (PostgreSQL) وartifact (MinIO)." },
        { id: 20, type: "mcq", question: "ما الذي يجب أن يتضمنه make verify؟", points: 2, options: ["فحص API /health، MLflow /health، Unity Catalog /api/2.1/.../catalogs", "اختبار كل الصفحات", "تدريب نموذج", "نشر الموقع"], correctIndex: 0, explanation: "make verify يفحص الخدمات الجوهرية: /health للـAPI، /health لـMLflow، و/api/2.1/unity-catalog/catalogs لـUC." }
      ],

      tasks: [
        { id: "t1-1", title: "كتابة docker-compose.yml كامل", desc: "كل الخدمات مع healthchecks وvolumes", steps: ["خدمة PostgreSQL (ParadeDB)", "خدمة MinIO + minio-init", "Spark master/worker/Connect", "Unity Catalog OSS", "MLflow", "FastAPI"], output: "docker-compose.yml قابل للتشغيل" },
        { id: "t1-2", title: "كتابة .env.example و Makefile", desc: "متغيرات البيئة والأوامر الأساسية", steps: ["متغيرات JWT, DATABASE_URL, SPARK_CONNECT_URL", "أوامر up, down, verify, pipeline"], output: ".env.example + Makefile" },
        { id: "t1-3", title: "تشغيل الخدمات والتحقق", desc: "docker compose up -d --build ثم make verify", steps: ["docker compose up", "make verify", "فحص السجلات"], output: "3 فحوص ناجحة" },
        { id: "t1-4", title: "سكربت Bronze→Silver", desc: "Spark Connect يكتب DataFrame ثم ينظّفه", steps: ["spark_session.py", "bronze_to_silver.py", "تشغيل make pipeline"], output: "جدولان Delta (bronze + silver)" },
        { id: "t1-5", title: "تسجيل الجدول في الكتالوج", desc: "CREATE CATALOG/SCHEMA/TABLE", steps: ["register_catalog.py", "تشغيل make catalog", "SHOW TABLES"], output: "الجدول مرئي في Unity Catalog" }
      ]
    },

    /* ============================================================
       المرحلة 2 — Fiqh Data Model & Graph
       ============================================================ */
    {
      id: "phase-02",
      number: 2,
      title: "Fiqh Data Model & Graph",
      subtitle: "نموذج بيانات دلالي ورسم بياني",
      icon: "bi-graph-up",
      status: "pending",
      prerequisites: ["phase-01"],
      duration: { quick: "4 أيام", deep: "أسبوعان", practical: "أسبوع" },
      quizTotalScore: 60,
      quizPassScore: 36,

      overview: {
        what: "بناء نموذج بيانات دلالي يربط: الكتاب ← الباب ← الفصل ← المسألة ← الحكم ← الدليل ← وجه الاستدلال ← الأصل ← القاعدة ← القول ← العالم ← المصدر. مع رسم بياني (kg_nodes/kg_edges) للاستعلام بالعلاقات. يُحمَّل بنص حقيقي من مختصر خليل (باب الطهارة، فرائض الوضوء).",
        why: "RAG المسطّح لا يميّز المتن من الشرح ولا المعتمد من المشهور. النموذج الدلالي هو جوهر الاختلاف في منظومة الفقه، وهو ما يجعل التحليل والترجيح ممكنين.",
        relation: "تلي المرحلة 1 (تستخدم البنية التحتية) وتُهيّئ للمرحلة 3 (RAG) والمرحلة 7 (شروح) والمرحلة 8 (محرك الاستدلال)."
      },

      concepts: [
        { name: "Book", desc: "الكتاب: slug، title، genre (matn/sharh/hashiyah/mukhtasar/asl)، author_name، edition، publisher، year، source_ref." },
        { name: "Chapter", desc: "الباب: عنوان، ترتيب، مصدر." },
        { name: "Section", desc: "الفصل داخل الباب." },
        { name: "Issue", desc: "المسألة: statement (نص المسألة)، framing (التصوير)، locus_of_dispute (محل النزاع)." },
        { name: "Ruling", desc: "الحكم: value (فرض/سنة/...)، authority (mutamad/mashhur/rajih/marjuh/shadh)، note، source_ref." },
        { name: "Evidence", desc: "الدليل: kind (quran/hadith/ijma/qiyas)، reference، text_excerpt، wujuh_al_istidlal." },
        { name: "Opinion", desc: "القول: scholar، position (المشهور/قول آخر)، text، authority." },
        { name: "Scholar", desc: "العالم: name، death_year، madhhab." },
        { name: "KgNode", desc: "عقدة في الرسم البياني: node_type (book/chapter/issue/ruling/evidence/quotation)، ref_id، label." },
        { name: "KgEdge", desc: "حافة: src_id، dst_id، relation (HAS_CHAPTER/HAS_ISSUE/CITES_DALIL/SHARH_OF/...)، properties." },
        { name: "Recursive CTE", desc: "استعلام SQL لجلب العلاقات عبر عمق محدد (depth 2-5) — بديل خفيف عن Neo4j." }
      ],

      tools: [
        { name: "SQLAlchemy 2.0 (async)", desc: "ORM حديث مع async" },
        { name: "Alembic", desc: "ترحيلات قاعدة البيانات" },
        { name: "PostgreSQL 17", desc: "قاعدة البيانات" },
        { name: "FastAPI", desc: "API للاستعلام" },
        { name: "Pydantic", desc: "schemas" },
        { name: "shamela", desc: "مصدر نصوص الفقه (ترخيص مكتبة)" }
      ],

      recommendations: [
        "استخدم نموذجاً هجيناً: جداول علائقية للكيانات + kg_nodes/kg_edges للعلاقات.",
        "أضف source_ref إلزامياً لكل عقدة/حافة — لا توجد معلومة بلا توثيق.",
        "اربط كل كتاب بعلاقات SHARH_OF/DEPENDS_ON — لا مجرد حقول نصية.",
        "الاستعلام عن العلاقات عبر Recursive CTE — لا تحتاج Neo4j قبل آلاف العقد.",
        "أدخل نصاً حقيقياً من مختصر خليل لا نصاً مُخترعاً."
      ],

      steps: [
        { n: 1, title: "تعريف جداول الكيانات (8 جداول)", detail: "fiqh_books, chapters, sections, issues, rulings, evidences, scholars, opinions" },
        { n: 2, title: "تعريف جداول الرسم (kg_nodes, kg_edges)", detail: "node_type, ref_id, label; src_id, dst_id, relation, properties" },
        { n: 3, title: "سكربت تحميل مسألة فرائض الوضوء", detail: "نص حقيقي + حكم + دليل (quran:5:6) + قولان (المشهور، المرجوح)" },
        { n: 4, title: "API: GET /fiqh/issues/{id}", detail: "يعيد المسألة مع الأحكام والأدلة والأقوال" },
        { n: 5, title: "API: GET /fiqh/graph/lineage", detail: "يعيد حواف العلاقات بين الكتب" },
        { n: 6, title: "اختبار الاستعلام", detail: "curl /fiqh/issues/1 يعيد المسألة كاملة" }
      ],

      examples: [
        { title: "نص مسألة حقيقي من مختصر خليل", detail: "«فرائض الوضوء: غسل ما بين الأذنين ومنابت شعر الرأس المعتاد، والذقن، وظاهر اللحية، فيغسل الوترة، وأسارير جبهته، وظاهر شفتيه... ويديه بمرفقيه...»" },
        { title: "دليل + وجه استدلال", detail: "الدليل: ﴿وَأَيْدِيَكُمْ إِلَى الْمَرَافِقِ﴾ (quran:5:6). وجه الاستدلال: «إلى» للغاية، والغاية تدخل في المغيا على المشهور." }
      ],

      commonMistakes: [
        { mistake: "استخدام نص مُخترع للمسألة", fix: "أدخل نصاً من المكتبة الشاملة/مختصر خليل مع source_ref" },
        { mistake: "حفظ العلاقات في حقول JSON بدل kg_edges", fix: "استخدم جدول kg_edges للـLineage عبر Recursive CTE" },
        { mistake: "إغفال source_ref", fix: "كل عقدة/حافة تحمل source_ref إلزامياً (ADR-013)" },
        { mistake: "عدم تقييد authority بـEnum", fix: "قيّد authority بقائمة: mutamad/mashhur/rajih/marjuh/shadh" },
        { mistake: "الرسم بلا فهرس على src_id/dst_id", fix: "أضف فهارس على kg_edges(src_id) وkg_edges(dst_id)" }
      ],

      kpis: [
        "GET /fiqh/issues/1 يعيد المسألة مع الأحكام والأدلة",
        "GET /fiqh/graph/lineage يعيد الحواف",
        "المسألة تحمل source_ref صحيح",
        "الاختبارات تمر (test_issue, test_graph)"
      ],

      outputs: [
        "8 جداول علائقية + جدولا رسم",
        "سكربت ingest_fiqh_sample.py",
        "API: GET /fiqh/issues/{id} + GET /fiqh/graph/lineage",
        "بيانات بذرة لمسألة فرائض الوضوء"
      ],

      contribution: "المرحلة تُنتج نموذج البيانات الدلالي والرسم البياني — أساس كل ما يليه في منظومة الفقه. تُستفاد في المرحلة 3 (توسيع الرسم)، المرحلة 7 (الشروح)، المرحلة 8 (محرك الاستدلال)، المرحلة 9 (الأصول والقواعد).",

      learningPaths: {
        quick: {
          title: "المسار السريع",
          duration: "4 أيام",
          focus: "نموذج + API يعمل",
          content: [
            "يوم 1: الجداول الثمانية + kg_nodes/kg_edges",
            "يوم 2: تحميل مسألة فرائض الوضوء",
            "يوم 3: GET /fiqh/issues/{id}",
            "يوم 4: اختبار + مراجعة"
          ],
          deliverables: ["API يعمل", "بيانات بذرة", "اجتياز الاختبار ≥36/60"]
        },
        deep: {
          title: "المسار المتعمق",
          duration: "أسبوعان",
          focus: "فهم كل علاقة وكل جدول",
          content: [
            "أسبوع 1: تصميم الجداول + العلاقات + Recursive CTE",
            "أسبوع 2: إدخال مسائل متعددة + اختبارات + تحليل الأداء"
          ],
          deliverables: ["3 مسائل على الأقل", "اختبار ≥48/60"]
        },
        practical: {
          title: "المسار العملي",
          duration: "أسبوع",
          focus: "بناء نموذج كامل من الصفر",
          content: [
            "يوم 1-3: الجداول + الرسم",
            "يوم 4-5: التحميل + API",
            "يوم 6-7: اختبارات + تحقق"
          ],
          deliverables: ["API + قاعدة بيانات", "تقرير أداء"]
        }
      },

      quiz: [
        { id: 1, type: "mcq", question: "ما وظيفة kg_nodes في النموذج؟", points: 2, options: ["تخزين النصوص", "تمثيل الكيانات كعقد (book, issue, ruling, evidence...)", "تخزين المتجهات", "تتبع التجارب"], correctIndex: 1, explanation: "kg_nodes تمثل الكيانات كعقد في الرسم. كل عقدة لها node_type وref_id (مفتاح الجدول العلائقي) وlabel." },
        { id: 2, type: "mcq", question: "ما وظيفة kg_edges؟", points: 2, options: ["تمثيل العلاقات بين العقد", "تخزين النصوص", "تخزين الأحكام", "إدارة الصلاحيات"], correctIndex: 0, explanation: "kg_edges تمثل العلاقات (HAS_CHAPTER, CITES_DALIL, SHARH_OF...). كل حافة: src_id, dst_id, relation, properties." },
        { id: 3, type: "mcq", question: "لماذا نحتاج source_ref في كل عقدة/حافة؟", points: 3, options: ["لتحسين الأداء", "لأن التوثيق شرط علمي: كل معلومة يجب أن تحمل مصدرها (كتاب/طبعة/صفحة)", "لتوفير المساحة", "لا سبب"], correctIndex: 1, explanation: "ADR-013: التوثيق إلزامي. كل عقدة/حافة تحمل source_ref (shamela:book/...). لا يمكن قبول معلومة بلا مصدر." },
        { id: 4, type: "mcq", question: "ما الفرق بين القول المشهور والمرجوح؟", points: 3, options: ["لا فرق", "المشهور: ما عليه الأكثرية في المذهب؛ المرجوح: قول ضعيف خلاف المشهور", "المشهور للفقهاء، المرجوح للطلاب", "المشهور للقديم، المرجوح للجديد"], correctIndex: 1, explanation: "المشهور: ما عليه الأكثرية في المذهب. المرجوح: قول خلاف المشهور. يُخزَّن في authority (mutamad/mashhur/rajih/marjuh)." },
        { id: 5, type: "mcq", question: "ما وظيفة Recursive CTE في الاستعلام؟", points: 3, options: ["تسريع INSERT", "اجتياز الرسم البياني بعمق محدد (depth 2-5) بديلاً عن Neo4j", "تخزين النصوص", "تسجيل التجارب"], correctIndex: 1, explanation: "Recursive CTE ينفّذ اجتيازاً في PostgreSQL (expand_from_issue). depth-2 ينفّذ في <100ms. يكفي لآلاف العقد." },
        { id: 6, type: "mcq", question: "ما وظيفة wujuh_al_istidlal في Evidence؟", points: 2, options: ["نص الحديث", "وجه الاستدلال: كيف يُستخرج الحكم من الدليل", "اسم الراوي", "رقم الصفحة"], correctIndex: 1, explanation: "وجه الاستدلال هو شرح كيف يدل الدليل على الحكم (مثلاً: «إلى» للغاية والغاية تدخل في المغيا)." },
        { id: 7, type: "mcq", question: "لماذا نصف قولين في مسألة فرائض الوضوء؟", points: 3, options: ["لأن المسألة فيها خلاف", "لأن المصادر تذكر «المشهور» و«قول آخر» — يجب عكس ذلك في البيانات", "لأن النص خاطئ", "لإكمال البيانات"], correctIndex: 1, explanation: "المصادر الفقهية تذكر القول المشهور وغيره. النموذج يجب أن يحمل القولين بدرجتيهما (mashhur / marjuh) لا قولاً واحداً." },
        { id: 8, type: "mcq", question: "ما مضمون ADR-011؟", points: 3, options: ["نستخدم Neo4j فقط", "نموذج هجين: جداول علائقية للكيانات + جدول kg_edges للعلاقات", "نستخدم Spark", "نستخدم S3 فقط"], correctIndex: 1, explanation: "ADR-011: نموذج هجين — الجداول للكيانات (JOINs)، والرسم (kg_edges) للاجتياز الحرّ. الاثنان معاً." },
        { id: 9, type: "mcq", question: "ما مضمون ADR-012؟", points: 3, options: ["نستخدم Neo4j من البداية", "kg_nodes/kg_edges بنمط Property Graph في PostgreSQL بدل Neo4j في المرحلة الأولى", "نستخدم MongoDB", "نستخدم Redis"], correctIndex: 1, explanation: "ADR-012: PostgreSQL يكفي لآلاف العقد. Neo4j يُضاف عند الحاجة. تفادي خدمة إضافية في البداية." },
        { id: 10, type: "mcq", question: "ما القيمة المسموحة لـauthority في Ruling؟", points: 2, options: ["أي نص", "mutamad, mashhur, rajih, marjuh, shadh", "فقط mutamad", "أرقام"], correctIndex: 1, explanation: "authority مقيّد بـ: mutamad (معتمد) / mashhur (مشهور) / rajih (راجح) / marjuh (مرجوح) / shadh (شاذ)." },
        { id: 11, type: "mcq", question: "ما وظيفة Ingestion script؟", points: 2, options: ["قراءة JSON وإدخال المسألة + الأحكام + الأدلة + الأقوال + بناء العقد والحواف", "تسريع الاستعلام", "تشفير البيانات", "نشر الموقع"], correctIndex: 0, explanation: "ingest_fiqh_sample.py يقرأ بيانات المسألة (عبر JSON أو قيم مباشرة)، يُدخلها في الجداول، يبني kg_nodes وkg_edges." },
        { id: 12, type: "mcq", question: "ما وظيفة get_issue() في API؟", points: 2, options: ["يُعيد المسألة مع كل الأحكام والأدلة والأقوال", "يُعيد قائمة الكتب", "يُعيد الإحصائيات", "يُعيد الرسم البياني فقط"], correctIndex: 0, explanation: "GET /fiqh/issues/{id} يستعلم بـselectinload لجلب الأحكام والأدلة والأقوال معاً (nested response)." },
        { id: 13, type: "mcq", question: "لماذا نستخدم selectinload في SQLAlchemy؟", points: 3, options: ["لتقليل عدد الاستعلامات (تفادي N+1)", "لتشفير البيانات", "لزيادة حجم البيانات", "لا فائدة"], correctIndex: 0, explanation: "selectinload يجلب العلاقات بـSELECT IN واحد بدل N+1 استعلام. يقلل زمن الاستجابة عند جلب العلاقات المتعددة." },
        { id: 14, type: "mcq", question: "ما وظيفة edition في Book؟", points: 2, options: ["اسم المؤلف", "وصف الطبعة (الناشر، المحقق، السنة) للتوثيق", "رقم الكتاب", "تاريخ الميلاد"], correctIndex: 1, explanation: "edition يحمل وصف الطبعة (دار الحديث، تحقيق أحمد جاد، 1425/2005). ضروري للتوثيق الدقيق." },
        { id: 15, type: "mcq", question: "لماذا نربط Scholar بـOpinion لا بـRuling؟", points: 3, options: ["لأن لكل قول عالماً قد يختلف عن قول العالم الآخر", "لتوفير المساحة", "لتسريع الاستعلام", "لا سبب"], correctIndex: 0, explanation: "في المسألة قد يكون قولان لعالمين مختلفين (مالك وابن القاسم). Scholar يُربط بـOpinion لتمثيل ذلك." },
        { id: 16, type: "mcq", question: "ما وظيفة KgNode.node_type؟", points: 2, options: ["نوع العقدة (book/chapter/issue/ruling/evidence/quotation)", "لون العقدة", "رقم العقدة", "حجم العقدة"], correctIndex: 0, explanation: "node_type يميّز نوع العقدة في الرسم. يسمح بالاستعلام: «أعطني كل الأدلة» أو «كل المسائل»." },
        { id: 17, type: "mcq", question: "ما وظيفة KgEdge.relation؟", points: 2, options: ["لون الحافة", "نوع العلاقة (HAS_CHAPTER, HAS_ISSUE, CITES_DALIL, SHARH_OF...)", "وزن الحافة", "رقم الحافة"], correctIndex: 1, explanation: "relation يصف العلاقة: HAS_CHAPTER, HAS_SECTION, HAS_ISSUE, HAS_RULING, CITES_DALIL, SHARH_OF, HASHSHIYAH_OF, DEPENDS_ON." },
        { id: 18, type: "mcq", question: "ما وظيفة kg_edges.properties (JSON)؟", points: 2, options: ["لون الحافة", "بيانات وصفية إضافية (ملاحظات، weight)", "نوع العقدة", "رقم الحافة"], correctIndex: 1, explanation: "properties JSON يخزّن بيانات إضافية على الحافة (ملاحظة، weight، review_status) دون إضافة أعمدة." },
        { id: 19, type: "mcq", question: "ما وظيفة source_ref في KgNode/KgEdge؟", points: 2, options: ["لون", "توثيق (shamela:book/...)", "وزن", "رقم"], correctIndex: 1, explanation: "source_ref يحمل توثيق العقدة/الحافة. مثال: «shamela:mukhtasar-khalil/1/1#p18»." },
        { id: 20, type: "mcq", question: "ما الخطوة التالية بعد المرحلة 2؟", points: 2, options: ["النشر", "المرحلة 3: RAG + Graph Retrieval", "تدريب QLoRA", "الواجهة"], correctIndex: 1, explanation: "بعد نموذج البيانات والرسم، ننتقل إلى RAG + Graph Retrieval (المرحلة 3) لبناء الاسترجاع الهجين." }
      ],

      tasks: [
        { id: "t2-1", title: "تعريف نماذج SQLAlchemy", desc: "8 جداول علائقية + kg_nodes + kg_edges", steps: ["fiqh_models.py مع Base", "تعريف كل جدول مع العلاقات", "إنشاء الجداول"], output: "جداول في قاعدة البيانات" },
        { id: "t2-2", title: "سكربت تحميل مسألة فرائض الوضوء", desc: "نص حقيقي + حكم + دليل + قولان", steps: ["إنشاء السكربت", "إدخال البيانات", "بناء kg_nodes/kg_edges"], output: "المسألة في قاعدة البيانات" },
        { id: "t2-3", title: "API: GET /fiqh/issues/{id}", desc: "يعيد المسألة مع الأحكام والأدلة والأقوال", steps: ["router", "selectinload", "اختبار بـcurl"], output: "endpoint يعمل" },
        { id: "t2-4", title: "API: GET /fiqh/graph/lineage", desc: "يعيد حواف العلاقات", steps: ["استعلام kg_edges", "فلترة بالعلاقة", "اختبار"], output: "endpoint يعمل" },
        { id: "t2-5", title: "اختبارات", desc: "test_issue + test_graph", steps: ["اختبار GET /fiqh/issues/1", "اختبار /fiqh/graph/lineage"], output: "pytest ناجح" }
      ]
    },

    /* ============================================================
       المرحلة 3 — RAG + Graph Retrieval
       ============================================================ */
    {
      id: "phase-03",
      number: 3,
      title: "RAG + Graph Retrieval",
      subtitle: "استرجاع هجين BM25 + متجهات + RRF",
      icon: "bi-search",
      status: "pending",
      prerequisites: ["phase-02"],
      duration: { quick: "4 أيام", deep: "أسبوعان", practical: "أسبوع" },
      quizTotalScore: 60,
      quizPassScore: 36,

      overview: {
        what: "نظام استرجاع هجين فوق نموذج الفقه: BM25 (pg_search) + متجهات (pgvector/bge-m3) + دمج RRF k=60 + Parent-Child + تطبيع عربي + HNSW + توسيع بالرسم البياني عبر Recursive CTE.",
        why: "الفقه يحتاج استرجاعاً بالمعنى واللفظ معاً. BM25 يلتقط المصطلحات الدقيقة (فرض/سنة/مكروه)، والمتجهات تلتقط المعنى. RRF يدمج القائمتين بلا تطبيع درجات (الرتب وحدها قابلة للجمع).",
        relation: "تلي المرحلة 2 (تستخدم المسائل والرسم) وتُهيّئ للمرحلة 5 (RAG→LLM) والمرحلة 6 (Agentic RAG)."
      },

      concepts: [
        { name: "BM25 (pg_search)", desc: "محرك بحث لفظي عبر امتداد pg_search. يلتقط المصطلحات الدقيقة التي تُخطئ فيها المتجهات." },
        { name: "pgvector + HNSW", desc: "فهرس متجهات على PostgreSQL. HNSW للبحث السريع التقريبي. cosine_ops للمسافة." },
        { name: "RRF (Reciprocal Rank Fusion)", desc: "دمج قوائم مرتبة بـ1/(k + rank). k=60. لا يحتاج تطبيع درجات." },
        { name: "Parent-Child Retrieval", desc: "الاسترجاع على شظايا صغيرة (child) والعرض على النص الكامل (parent). يحسّن التماسك." },
        { name: "تطبيع عربي", desc: "توحيد الهمزة (أ/إ/آ→ا)، التاء المربوطة (ة→ه)، الألف المقصورة (ى→ي)، حذف التشكيل والتطويل. تُستخدم الدالة نفسها للفهرسة والاستعلام." },
        { name: "bge-m3", desc: "نموذج متجهات متعدد اللغات، 1024 بعداً، سياق 8192. بديل خفيف: multilingual-e5-small (384)." },
        { name: "HNSW", desc: "Hierarchical Navigable Small World: فهرس متجهات للبحث التقريبي السريع." },
        { name: "Graph expansion", desc: "توسيع النتائج عبر kg_edges (issue → ruling → evidence) بـRecursive CTE بعمق 2." },
        { name: "ParadeDB", desc: "صورة PostgreSQL تحمل pgvector + pg_search. نستخدمها بدل تشغيل محرك بحث منفصل." }
      ],

      tools: [
        { name: "ParadeDB", desc: "PostgreSQL + pgvector + pg_search", url: "https://www.paradedb.com/" },
        { name: "bge-m3", desc: "نموذج متجهات متعدد اللغات", url: "https://huggingface.co/BAAI/bge-m3" },
        { name: "sentence-transformers", desc: "توليد المتجهات" },
        { name: "pgvector", desc: "امتداد المتجهات", url: "https://github.com/pgvector/pgvector" },
        { name: "FastAPI", desc: "API للاسترجاع" }
      ],

      recommendations: [
        "طبّع النص العربي بنفس الدالة عند الفهرسة والاستعلام — وإلا فشل BM25.",
        "استخدم Parent-Child: الاسترجاع على الشظايا، والعرض على النص الكامل للمسألة.",
        "اجمع BM25 وVector بـRRF k=60 — درجات لا تتوافق لكن الرتب قابلة للجمع.",
        "أضف توسيع الرسم البياني اختيارياً (expand_graph: true) — ليس دائماً.",
        "أنشئ فهرس HNSW بعد تحميل البيانات — ليس فارغاً."
      ],

      steps: [
        { n: 1, title: "تبديل صورة PostgreSQL إلى ParadeDB", detail: "pgvector + pg_search مثبتتين مسبقاً" },
        { n: 2, title: "إنشاء جداول RAG", detail: "rag_parent_chunks + rag_child_chunks" },
        { n: 3, title: "دالة التطبيع العربي", detail: "normalize_arabic() تُستخدم عند الفهرسة والاستعلام" },
        { n: 4, title: "التقسيم الهيكلي", detail: "child_chunks() يقسّم النص لجملتين بتداخل 1، بلا عبور حدود المسألة" },
        { n: 5, title: "تحميل البذرة + Embeddings", detail: "ingest_fiqh_corpus.py ينشئ Parent/Child ويحسب bge-m3" },
        { n: 6, title: "فهارس BM25 وHNSW", detail: "CREATE INDEX rag_child_bm25_idx + rag_child_hnsw_idx" },
        { n: 7, title: "خدمة البحث الهجين", detail: "hybrid_search: BM25 arm + Vector arm + RRF + Select parent" },
        { n: 8, title: "توسيع الرسم البياني", detail: "expand_from_issue: Recursive CTE depth=2" }
      ],

      examples: [
        { title: "normalize_arabic", detail: "text.replace('أ','ا').replace('إ','ا').replace('آ','ا').replace('ة','ه').replace('ى','ي').replace('ؤ','و').replace('ئ','ي')؛ حذف التشكيل والتطويل." },
        { title: "RRF fusion", detail: "ranks[cid] = 0 (vector_rank) + 0 (bm25_rank). ranks[cid] += 1/(60 + rank) لكل ذراع. ثم sort desc وtop_k." },
        { title: "Parent-Child", detail: "Child: 2 جملة بتداخل 1. Parent: نص المسألة الكامل. الاسترجاع على Child، العرض من Parent." }
      ],

      commonMistakes: [
        { mistake: "استخدام تطبيع مختلف عند الاستعلام", fix: "استخدم الدالة نفسها normalize_arabic في الطرفين" },
        { mistake: "إنشاء HNSW قبل تحميل البيانات", fix: "أنشئه بعد التحميل أو أعد REINDEX INDEX rag_child_hnsw_idx" },
        { mistake: "استخدام pgvector/pgvector:pg16 بدون BM25", fix: "استخدم ParadeDB أو pg_search image" },
        { mistake: "دمج الدرجات بلا تطبيع", fix: "استخدم RRF بالرتب لا بالدرجات" },
        { mistake: "أخذ التقسيم على مستوى الحرف", fix: "قسّم على الجمل (regex sentences) بتداخل، ولا تعبر حدود المسألة" }
      ],

      kpis: [
        "POST /rag/search لـ«ما هي فرائض الوضوء؟» يعيد المسألة الأولى",
        "النتيجة الأولى تحمل parent_text الكامل",
        "كل نتيجة تحمل source_ref",
        "expand_graph: true يعيد عقد: issue → ruling → evidence"
      ],

      outputs: [
        "جداول rag_parent_chunks + rag_child_chunks",
        "دالة normalize_arabic",
        "دالة child_chunks",
        "خدمة hybrid_search",
        "expand_from_issue (Recursive CTE)",
        "POST /rag/search مع expand_graph"
      ],

      contribution: "المرحلة تُنتج طبقة الاسترجاع الهجين — أساس RAG وAgentic RAG. تُستفاد في المرحلة 5 (RAG→LLM) والمرحلة 6 (Agentic RAG) والمرحلة 8 (محرك الاستدلال).",

      learningPaths: {
        quick: {
          title: "المسار السريع",
          duration: "4 أيام",
          focus: "استرجاع هجين يعمل",
          content: [
            "يوم 1: ParadeDB + جداول RAG",
            "يوم 2: normalize_arabic + child_chunks + ingest",
            "يوم 3: hybrid_search (BM25 + Vector + RRF)",
            "يوم 4: expand_from_issue + اختبار"
          ],
          deliverables: ["POST /rag/search يعمل", "expand_graph: true يعمل", "اجتياز الاختبار"]
        },
        deep: {
          title: "المسار المتعمق",
          duration: "أسبوعان",
          focus: "فهم كل خيار",
          content: [
            "أسبوع 1: BM25، Vector، RRF، Parent-Child، HNSW",
            "أسبوع 2: توسيع الرسم البياني، تقييم Hit@k/MRR، مقارنة نماذج Embeddings"
          ],
          deliverables: ["تقييم على 20 سؤالاً", "اختبار ≥48/60"]
        },
        practical: {
          title: "المسار العملي",
          duration: "أسبوع",
          focus: "بناء من الصفر",
          content: [
            "يوم 1-2: Database + Indexes",
            "يوم 3-4: Ingest + Embeddings",
            "يوم 5-7: hybrid_search + expand + اختبارات"
          ],
          deliverables: ["API يعمل", "تقرير Hit@k"]
        }
      },

      quiz: [
        { id: 1, type: "mcq", question: "لماذا نحتاج BM25 إلى جانب Embeddings؟", points: 2, options: ["لأن Embeddings بطيئة", "لأن BM25 يلتقط المصطلحات الدقيقة (فرض/سنة/مكروه) التي تُخطئ فيها المتجهات", "لأن BM25 أرخص", "لأن Embeddings لا تدعم العربية"], correctIndex: 1, explanation: "الفقه ألفاظ حدّية (فرض، سنة، مكروه) لا تُستبدل بالمعنى. BM25 يلتقطها؛ Embeddings يلتقط المعنى." },
        { id: 2, type: "mcq", question: "ما وظيفة RRF؟", points: 3, options: ["دمج قوائم مرتبة بـ1/(k+rank) دون تطبيع درجات", "تطبيع الدرجات", "توليد المتجهات", "تسريع BM25"], correctIndex: 0, explanation: "RRF يجمع القوائم بالرتب: ranks[cid] += 1/(k+rank). k=60. لا يحتاج تطبيع درجات غير متوافقة المقياس." },
        { id: 3, type: "mcq", question: "ما وظيفة normalize_arabic؟", points: 2, options: ["تلخيص النص", "توحيد الهمزة والتاء المربوطة والألف المقصورة، وحذف التشكيل والتطويل", "ترجمة", "تشفير"], correctIndex: 1, explanation: "normalize_arabic يوحّد الهمزة (أ/إ/آ→ا)، التاء المربوطة (ة→ه)، الألف المقصورة (ى→ي)، ويحذف التشكيل والتطويل." },
        { id: 4, type: "mcq", question: "لماذا تطبّع النص عند الفهرسة والاستعلام معاً؟", points: 3, options: ["لتوفير المساحة", "لأن BM25 يقارن نص الاستعلام المُطبَّع بنص الفهرس المُطبَّع؛ اختلافهما يفشل البحث", "لتحسين المتجهات", "لا سبب"], correctIndex: 1, explanation: "إذا طبّعت عند الفهرسة ولم تطبّع عند الاستعلام، لن يتطابق «الوضوء» (فهرس) مع «الوُضوء» (استعلام)." },
        { id: 5, type: "mcq", question: "ما وظيفة Parent-Child Retrieval؟", points: 3, options: ["تقليل الحجم", "الاسترجاع على شظايا صغيرة، والعرض على النص الكامل للمسألة", "تسريع BM25", "تحسين المتجهات"], correctIndex: 1, explanation: "Child: 2 جملة بتداخل 1. Parent: النص الكامل. الاسترجاع على Child، والعرض من Parent — يحسّن التماسك." },
        { id: 6, type: "mcq", question: "لماذا نستخدم bge-m3 بدل multilingual-e5-small؟", points: 3, options: ["bge-m3 أعلى جودة (1024 بعداً) لكنه أثقل (~2GB)", "bge-m3 أرخص", "bge-m3 أسرع", "لا فرق"], correctIndex: 0, explanation: "bge-m3: 1024 بعداً، سياق 8192، جودة أعلى. e5-small: 384، أخف. الاختيار يعتمد على الموارد." },
        { id: 7, type: "mcq", question: "ما وظيفة HNSW؟", points: 2, options: ["فهرس متجهات للبحث التقريبي السريع", "محرك بحث لفظي", "تخزين", "تشفير"], correctIndex: 0, explanation: "HNSW فهرس متجهات. يقلل زمن البحث من O(n) إلى O(log n) تقريبياً. يُنشأ بعد تحميل البيانات." },
        { id: 8, type: "mcq", question: "ما وظيفة expand_from_issue؟", points: 3, options: ["توسيع النتائج عبر kg_edges بعمق محدد (issue → ruling → evidence)", "توليد Embeddings", "تطبيع النص", "تسريع BM25"], correctIndex: 0, explanation: "expand_from_issue يستعلم kg_edges عبر Recursive CTE depth=2 لجلب العقد المرتبطة. يُستخدم مع expand_graph: true." },
        { id: 9, type: "mcq", question: "لماذا نستخدم ParadeDB بدل pgvector العادية؟", points: 3, options: ["لأنها أسرع", "لأنها تحمل pgvector + pg_search (BM25) مثبتتين", "لأنها تخزن Delta", "لأنها بديل Spark"], correctIndex: 1, explanation: "ParadeDB صورة PostgreSQL تحمل pgvector وpg_search. نتفادى تشغيل محرك بحث منفصل ومزامنته." },
        { id: 10, type: "mcq", question: "ما مضمون ADR-017؟", points: 3, options: ["نستخدم Full-Text Search فقط", "Parent-Child Retrieval: الاسترجاع على الشظايا، والعرض على النص الكامل", "نستخدم BM25 فقط", "لا حاجة للـEmbeddings"], correctIndex: 1, explanation: "ADR-017: Parent-Child Retrieval — يحسّن التماسك ويمنع اجتزاء الحكم عن دليله." },
        { id: 11, type: "mcq", question: "ما وظيفة create index rag_child_bm25_idx؟", points: 2, options: ["فهرس BM25 على search_text", "فهرس متجهات", "فهرس عادي", "فهرس فريد"], correctIndex: 0, explanation: "CREATE INDEX ... USING bm25 (id, search_text) WITH (key_field='id') — فهرس BM25 على النص المُطبَّع." },
        { id: 12, type: "mcq", question: "ماذا يحدث إن أنشأت HNSW قبل تحميل البيانات؟", points: 3, options: ["لا شيء", "الفهرس يبقى فارغاً؛ أعد REINDEX INDEX rag_child_hnsw_idx بعد التحميل", "يفشل الإنشاء", "يُحذف تلقائياً"], correctIndex: 1, explanation: "HNSW يُنشأ فارغاً إن لم تكن البيانات موجودة. أعد REINDEX بعد التحميل." },
        { id: 13, type: "mcq", question: "ما وظيفة child_chunks(text, sentences_per_chunk=2, overlap=1)؟", points: 2, options: ["يقسّم النص لجمل بتداخل، بلا عبور حدود المسألة", "يلخص النص", "يطبّع النص", "يحذف النص"], correctIndex: 0, explanation: "child_chunks يقسّم النص لجملة-جملتين بتداخل 1. لا يعبر حدود المسألة (Parent)." },
        { id: 14, type: "mcq", question: "لماذا نستخدم s3a:// في Spark مع MinIO؟", points: 3, options: ["s3a:// للـHadoop S3A connector الذي يقبل endpoint مخصص", "s3:// لا يعمل", "s3a:// أسرع", "لا فرق"], correctIndex: 0, explanation: "s3a:// بروتوكول Hadoop S3A. يقبل fs.s3a.endpoint → MinIO. s3:// للـAWS الأصلي." },
        { id: 15, type: "mcq", question: "ما وظيفة embed() في خدمة Embeddings؟", points: 2, options: ["توليد متجهات (embedding) للنصوص", "تلخيص", "ترجمة", "بحث"], correctIndex: 0, explanation: "embed(texts) يستدعي bge-m3 ويعيد قائمة متجهات. normalize_embeddings=True." },
        { id: 16, type: "mcq", question: "ما وظيفة hybrid_search؟", points: 3, options: ["دمج BM25 + Vector + RRF + Parent", "توليد Embeddings", "تطبيع النص", "حفظ النتائج"], correctIndex: 0, explanation: "hybrid_search ينفّذ BM25 arm + Vector arm + RRF fusion، ثم يجلب parent_text لكل child." },
        { id: 17, type: "mcq", question: "لماذا نستخدم CAST(:v AS vector) في الاستعلام؟", points: 2, options: ["لتحويل السلسلة النصية إلى نوع vector", "لتحويل vector إلى نص", "للأمان", "لا سبب"], correctIndex: 0, explanation: "pgvector يحتاج نوع vector. CAST(:v AS vector) يحوّل السلسلة الممثلة للمتجه." },
        { id: 18, type: "mcq", question: "ما وظيفة paradedb.score()؟", points: 2, options: ["تُعيد درجة BM25 للمستند", "تُعيد متجه", "تُعيد تطبيع", "تُعيد طول النص"], correctIndex: 0, explanation: "paradedb.score(id) تُعيد درجة BM25. تستخدم لترتيب نتائج BM25." },
        { id: 19, type: "mcq", question: "ما وظيفة expand_graph: true في /rag/search؟", points: 2, options: ["تفعيل توسيع الرسم البياني لأول نتيجة", "توسيع البحث", "توسيع المتجهات", "لا شيء"], correctIndex: 0, explanation: "expand_graph: true يستدعي expand_from_issue لأول نتيجة ويعرض العقد المرتبطة." },
        { id: 20, type: "mcq", question: "ما الخطوة التالية بعد المرحلة 3؟", points: 2, options: ["النشر", "المرحلة 4: LLM Lab (QLoRA)", "الواجهة", "الأمن"], correctIndex: 1, explanation: "بعد RAG+Graph Retrieval، ننتقل إلى LLM Lab (المرحلة 4): QLoRA على Jais-2-8B-Chat." }
      ],

      tasks: [
        { id: "t3-1", title: "تبديل PostgreSQL إلى ParadeDB", desc: "pgvector + pg_search مثبتتين", steps: ["تعديل docker-compose.yml", "docker compose down -v", "docker compose up -d --build"], output: "pgvector + pg_search يعملان" },
        { id: "t3-2", title: "جداول RAG", desc: "rag_parent_chunks + rag_child_chunks", steps: ["rag_models.py", "create_all", "فهارس BM25 + HNSW"], output: "الجداول جاهزة" },
        { id: "t3-3", title: "دالة التطبيع العربي", desc: "normalize_arabic", steps: ["arabic.py", "اختبار: أ→ا, ة→ه, ى→ي"], output: "دالة تعمل" },
        { id: "t3-4", title: "التقسيم الهيكلي", desc: "child_chunks", steps: ["chunking.py", "اختبار على نص مسألة"], output: "child chunks جاهزة" },
        { id: "t3-5", title: "خدمة Embeddings + Ingest", desc: "bge-m3 + ingest_fiqh_corpus.py", steps: ["embedding.py", "ingest", "تشغيل"], output: "Parent/Child + Embeddings محفوظة" },
        { id: "t3-6", title: "خدمة hybrid_search", desc: "BM25 + Vector + RRF", steps: ["service.py", "اختبار بـ«ما هي فرائض الوضوء؟»"], output: "POST /rag/search يعمل" }
      ]
    },

    /* ============================================================
       المرحلة 4 — LLM Lab (QLoRA)
       ============================================================ */
    {
      id: "phase-04",
      number: 4,
      title: "LLM Lab (QLoRA)",
      subtitle: "أول تدريب فعلي",
      icon: "bi-cpu",
      status: "pending",
      prerequisites: ["phase-03"],
      duration: { quick: "3 أيام", deep: "أسبوع", practical: "أسبوع" },
      quizTotalScore: 60,
      quizPassScore: 36,

      overview: {
        what: "أول تدريب فعلي: QLoRA (4-bit NF4) على Jais-2-8B-Chat. LoRA all-linear r=16/α=32. SFTTrainer + MLflow. فصل Train/Val حسب issue_id. تقييم قبل/بعد على أسئلة التقييم.",
        why: "إتقان الدورة الهندسية كاملة (بيانات → تدريب → تتبع → تقييم → قرار) قبل توسيع البيانات. Dataset صغير لن يُنتج عالماً، لكن الدورة الهندسية تُتقن أولاً.",
        relation: "تلي المرحلة 3 (تستخدم Dataset Fiqh) وتُهيّئ للمرحلة 5 (توسيع Dataset + RAG→LLM) والمرحلة 6 (Agentic RAG)."
      },

      concepts: [
        { name: "QLoRA", desc: "Quantized LoRA: quantization 4-bit NF4 + LoRA (adapters). يخفض VRAM من 112GB (7B full FT) إلى 12–16GB." },
        { name: "4-bit NF4", desc: "NormalFloat 4-bit: quantization عصبية توزيعية. compute_dtype bfloat16. double_quant=True." },
        { name: "LoRA", desc: "Low-Rank Adaptation: مصفوفات صغيرة (r×d) تُدرَّب. target_modules='all-linear'. r=16, alpha=32." },
        { name: "SFTTrainer", desc: "Trainer من TRL للـSFT. يوفّر formatting_func، max_seq_length، callbacks (EarlyStopping)." },
        { name: "MLflow", desc: "تتبع: report_to='mlflow' + mlflow.transformers.log_model." },
        { name: "EarlyStopping", desc: "إيقاف عند عدم تحسّن eval_loss (patience=2)." },
        { name: "issue_id split", desc: "فصل Train/Val حسب issue_id لا حسب الجملة — لمنع تسرب المسألة الواحدة." },
        { name: "bfloat16", desc: "نصف دقة (bf16). SGD مع optim='paged_adamw_8bit'." },
        { name: "gradient_checkpointing", desc: "توفير VRAM على حساب الوقت. ضروري لـQLoRA على 8B." },
        { name: "formatting_func", desc: "دالة تحوّل messages إلى نص chat template. أو dataset_text_field." }
      ],

      tools: [
        { name: "Jais-2-8B-Chat", desc: "نموذج عربي-إنجليزي مفتوح (Apache 2.0)", url: "https://huggingface.co/inceptionai/Jais-2-8B-Chat" },
        { name: "transformers", desc: "تحميل النموذج" },
        { name: "peft", desc: "LoRA/PEFT" },
        { name: "trl", desc: "SFTTrainer" },
        { name: "bitsandbytes", desc: "4-bit NF4" },
        { name: "datasets", desc: "JSONL → Dataset" },
        { name: "MLflow", desc: "تتبع" }
      ],

      recommendations: [
        "افصل Train/Val حسب issue_id — لا حسب الجملة.",
        "طبّق LoRA على all-linear — أدبيات 2026: ~4 نقاط أفضل من attention-only.",
        "استخدم EarlyStopping — Dataset صغير قد يُفرط.",
        "لا تنشر قبل التقييم — النشر بعد قياس hit_rate_before/after.",
        "لاحظ: QLoRA على 10 مسائل لن يُنتج عالماً؛ الهدف الدورة الهندسية."
      ],

      steps: [
        { n: 1, title: "بناء SFT dataset", detail: "build_sft_dataset.py: issue_to_example() يحوّل مسألة إلى messages (system/user/assistant)" },
        { n: 2, title: "فصل Train/Val", detail: "random.shuffle(ids); val_ids=ids[:max(1, len(ids)//5)]; train=not in val_ids" },
        { n: 3, title: "إعداد QLoRA", detail: "BitsAndBytesConfig(load_in_4bit, nf4, bf16, double_quant)" },
        { n: 4, title: "إعداد LoRAConfig", detail: "r=16, alpha=32, dropout=0.05, target_modules='all-linear'" },
        { n: 5, title: "SFTTrainer", detail: "TrainingArguments(report_to='mlflow', eval_strategy='steps', load_best_model_at_end=True)" },
        { n: 6, title: "تتبع MLflow", detail: "mlflow.log_params({base_model, lora_r, ...}); mlflow.transformers.log_model" },
        { n: 7, title: "تقييم قبل/بعد", detail: "eval_llm_before_after.py: same 20 questions, hit_rate_before vs after" }
      ],

      examples: [
        { title: "BitsAndBytesConfig", detail: "BitsAndBytesConfig(load_in_4bit=True, bnb_4bit_quant_type='nf4', bnb_4bit_compute_dtype=torch.bfloat16, bnb_4bit_use_double_quant=True)" },
        { title: "LoRAConfig", detail: "LoraConfig(r=16, lora_alpha=32, lora_dropout=0.05, bias='none', task_type='CAUSAL_LM', target_modules='all-linear')" },
        { title: "TrainingArguments", detail: "per_device_train_batch_size=1, gradient_accumulation_steps=8, num_train_epochs=3, learning_rate=2e-4, report_to='mlflow', bf16=True, optim='paged_adamw_8bit', gradient_checkpointing=True" }
      ],

      commonMistakes: [
        { mistake: "فصل Train/Val حسب الجملة", fix: "فصل حسب issue_id — لمنع تسرب المسألة" },
        { mistake: "LoRA على attention فقط", fix: "target_modules='all-linear' — ~4 نقاط أفضل" },
        { mistake: "لا EarlyStopping", fix: "EarlyStoppingCallback(patience=2) + load_best_model_at_end" },
        { mistake: "نشر قبل التقييم", fix: "eval_llm_before_after.py قبل أي نشر" },
        { mistake: "Jais يتطلب transformers حديث", fix: "ثبّت فرعاً حديثاً أو اتبع وثيقة النموذج" }
      ],

      kpis: [
        "تجربة MLflow واحدة تحمل final_train_loss + final_eval_loss + hit_rate_before + hit_rate_after",
        "محوّل LoRA مسجّل كـArtifact في MLflow",
        "لا تسرب issue_id بين Train/Val (اختبار)",
        "delta موثق (سالب أو صفر مسموح — ليس فشلاً)"
      ],

      outputs: [
        "data/sft/train.jsonl + val.jsonl",
        "outputs/jais2-8b-fiqh-lora/ (المحوّل)",
        "MLflow Run مع params/metrics/artifact",
        "تقرير قبل/بعد"
      ],

      contribution: "المرحلة تُنتج أول تجربة تدريب حقيقية — تُثبت أن الدورة الهندسية كاملة تعمل. تُستفاد في المرحلة 5 (توسيع Dataset) والمرحلة 6 (Agentic RAG مع النموذج المُخصَّص).",

      learningPaths: {
        quick: {
          title: "المسار السريع",
          duration: "3 أيام",
          focus: "تجربة QLoRA تعمل",
          content: [
            "يوم 1: build_sft_dataset + فصل issue_id",
            "يوم 2: train_qlora + MLflow",
            "يوم 3: eval_llm_before_after"
          ],
          deliverables: ["Run في MLflow", "hit_rate_before/after", "اجتياز الاختبار"]
        },
        deep: {
          title: "المسار المتعمق",
          duration: "أسبوع",
          focus: "فهم كل معامل",
          content: [
            "أيام 1-2: QLoRA/NF4/LoRA all-linear — نظرية وتطبيق",
            "أيام 3-4: MLflow — تتبع كامل",
            "أيام 5-7: تقييم قبل/بعد + تحليل الفارق"
          ],
          deliverables: ["تقرير تحليلي", "اختبار ≥48/60"]
        },
        practical: {
          title: "المسار العملي",
          duration: "أسبوع",
          focus: "تشغيل حقيقي على GPU",
          content: [
            "أيام 1-2: إعداد بيئة GPU (L4/A100)",
            "أيام 3-5: تشغيل التدريب",
            "أيام 6-7: تقييم + قرار"
          ],
          deliverables: ["Run على GPU فعلي", "تقرير تكلفة GPU"]
        }
      },

      quiz: [
        { id: 1, type: "mcq", question: "ما الفرق بين Full Fine-Tuning وQLoRA؟", points: 2, options: ["لا فرق", "QLoRA يخفض VRAM (4-bit + LoRA) من ~112GB إلى 12–16GB لنموذج 7B", "QLoRA أبطأ", "QLoRA يحتاج GPU أعلى"], correctIndex: 1, explanation: "Full FT على 7B يحتاج ~112GB VRAM. QLoRA (4-bit NF4 + LoRA) يخفضه إلى 12–16GB." },
        { id: 2, type: "mcq", question: "ما وظيفة LoRAConfig.target_modules='all-linear'؟", points: 3, options: ["تطبيق LoRA على Attention فقط", "تطبيق LoRA على كل الطبقات الخطية (~4 نقاط أفضل من attention-only في أدبيات 2026)", "تطبيق LoRA على Embedding", "لا فائدة"], correctIndex: 1, explanation: "all-linear يطبق LoRA على كل الطبقات الخطية. أدبيات 2026: ~4 نقاط أفضل من attention-only." },
        { id: 3, type: "mcq", question: "لماذا 4-bit NF4 بدل 8-bit؟", points: 3, options: ["NF4 أكثر دقة توزيعية (NormalFloat 4-bit) ويوفر VRAM أكثر", "NF4 أسرع", "NF4 أرخص", "لا فرق"], correctIndex: 0, explanation: "NF4 مصمّم للتوزيع الطبيعي للأوزان. أكثر دقة من int4 العادي. double_quant=True للمزيد." },
        { id: 4, type: "mcq", question: "ما وظيفة bf16 في QLoRA؟", points: 2, options: ["نصف دقة (bfloat16) للحسابات — توازن بين VRAM والسرعة", "تشفير", "ضغط", "لا فائدة"], correctIndex: 0, explanation: "bfloat16 (bf16) نصف دقة. يستخدم في compute_dtype للحسابات. يوفّر VRAM بلا فقدان كبير في الجودة." },
        { id: 5, type: "mcq", question: "لماذا نفصل Train/Val حسب issue_id؟", points: 3, options: ["لتوفير البيانات", "لمنع تسرب المسألة الواحدة بين التدريب والتقييم", "لتسريع التدريب", "لا سبب"], correctIndex: 1, explanation: "فصل حسب الجملة يسمح بظهور جمل من مسألة في Train وأخرى في Val → تسرب. الفصل حسب issue_id يمنع ذلك." },
        { id: 6, type: "mcq", question: "ما وظيفة SFTTrainer.formatting_func؟", points: 2, options: ["تحويل messages إلى نص chat template", "تنسيق الملفات", "طباعة النتائج", "تشفير"], correctIndex: 0, explanation: "formatting_func(ex) يحوّل dict {messages: [...]} إلى نص chat (System/User/Assistant) يُدرَّب عليه النموذج." },
        { id: 7, type: "mcq", question: "ما وظيفة EarlyStoppingCallback؟", points: 2, options: ["إيقاف التدريب عند عدم تحسّن eval_loss (patience)", "إيقاف النموذج", "إيقاف MLflow", "إيقاف GPU"], correctIndex: 0, explanation: "EarlyStoppingCallback(patience=2) يوقف التدريب إذا لم يتحسّن eval_loss لمدة patience خطوات." },
        { id: 8, type: "mcq", question: "ما وظيفة load_best_model_at_end=True؟", points: 2, options: ["تحميل أفضل نموذج (metric_for_best_model) في النهاية", "تحميل النموذج الأساسي", "تحميل البيانات", "لا شيء"], correctIndex: 0, explanation: "load_best_model_at_end=True يحمّل أفضل checkpoint وفق metric_for_best_model (مثلاً eval_loss) عند نهاية التدريب." },
        { id: 9, type: "mcq", question: "ما وظيفة gradient_checkpointing=True؟", points: 3, options: ["توفير VRAM على حساب الوقت (إعادة حساب التنشيطات)", "تسريع التدريب", "زيادة الحجم", "لا فائدة"], correctIndex: 0, explanation: "gradient_checkpointing يعيد حساب التنشيطات في الـbackward بدل تخزينها. يوفّر VRAM (مهم لـQLoRA على 8B) لكن يبطئ التدريب." },
        { id: 10, type: "mcq", question: "ما وظيفة mlflow.transformers.log_model؟", points: 2, options: ["تسجيل النموذج/المحوّل كـArtifact في MLflow", "تشغيل النموذج", "تقييم النموذج", "حذف النموذج"], correctIndex: 0, explanation: "mlflow.transformers.log_model(model, tokenizer, artifact_path) يسجّل النموذج/المحوّل كـArtifact. يدعم PEFT." },
        { id: 11, type: "mcq", question: "لماذا learning_rate=2e-4 لـLoRA (أعلى من full FT)؟", points: 3, options: ["لأن LoRA يحمل مصفوفات صغيرة تحتاج معدل تعلم أعلى (~10× من full FT)", "لأن GPU أسرع", "لأن النموذج أصغر", "لا سبب"], correctIndex: 0, explanation: "LoRA يدرّب مصفوفات صغيرة (r×d). المعدل 2e-4 (~10× من full FT 2e-5) يناسبها." },
        { id: 12, type: "mcq", question: "ما وظيفة optim='paged_adamw_8bit'؟", points: 2, options: ["محسّن AdamW مع paged memory (8-bit) لتوفير VRAM", "محسّن بسيط", "مجدول معدل التعلم", "لا فائدة"], correctIndex: 0, explanation: "paged_adamw_8bit من bitsandbytes. يقلل ذاكرة المحسّن (states) عبر 8-bit وتقسيم pages." },
        { id: 13, type: "mcq", question: "ما وظيفة eval_llm_before_after.py؟", points: 2, options: ["قياس hit_rate_before (النموذج الأساسي) وhit_rate_after (بعد LoRA) على نفس 20 سؤالاً", "تدريب النموذج", "تسجيل النموذج", "حذف النموذج"], correctIndex: 0, explanation: "eval_llm_before_after.py يقيس أداء النموذج الأساسي ثم بعد تطبيق LoRA على نفس الأسئلة. delta = after - before." },
        { id: 14, type: "mcq", question: "ماذا يعني delta سالب؟", points: 3, options: ["فشل تام", "نتيجة مشروعة (Dataset صغير، إفراط في التخصيص) تُسجَّل وتُدرس", "خطأ في الكود", "يجب إعادة التدريب فوراً"], correctIndex: 1, explanation: "delta سالب أو صفر نتيجة مشروعة مع Dataset صغير. تُسجَّل في MLflow وتُدرس، لا تُعاد محاولات عشوائية." },
        { id: 15, type: "mcq", question: "ما مخاطر QLoRA على 10 مسائل؟", points: 3, options: ["لا مخاطر", "Overfitting + إضعاف القدرات العامة — النموذج لن يُصبح عالماً", "تحسين دقة عامة", "لا تأثير"], correctIndex: 1, explanation: "QLoRA على 10 مسائل سيُفرط في التخصيص وقد يُضعف القدرات العامة. الغرض إتقان الدورة الهندسية." },
        { id: 16, type: "mcq", question: "ما وظيفة prepare_model_for_kbit_training؟", points: 2, options: ["تجهيز النموذج للتدريب بـbitsandbytes (freeze الأصلي، prepare LoRA)", "تحميل النموذج", "تقييم النموذج", "لا شيء"], correctIndex: 0, explanation: "prepare_model_for_kbit_training يجمّد الأوزان الأصلية ويجهّز النموذج لاستقبال LoRA." },
        { id: 17, type: "mcq", question: "ما وظيفة get_peft_model(model, lora_config)؟", points: 2, options: ["يلفّ النموذج بـLoRA ويُدرّب المصفوفات الصغيرة", "يحفظ النموذج", "يقيّم النموذج", "لا شيء"], correctIndex: 0, explanation: "get_peft_model يُطبّق LoRA على النموذج. الأوزان الأصلية مجمّدة؛ LoRA تُدرَّب." },
        { id: 18, type: "mcq", question: "ما وظيفة mlflow.start_run(run_name=...)؟", points: 2, options: ["بدء تجربة MLflow مسماة", "إنهاء التجربة", "حذف التجربة", "لا شيء"], correctIndex: 0, explanation: "mlflow.start_run يبدأ تجربة جديدة. report_to='mlflow' يسجّل تلقائياً." },
        { id: 19, type: "mcq", question: "ما وظيفة tokenizer.apply_chat_template؟", points: 2, options: ["تحويل messages إلى نص chat template", "تشفير", "ترجمة", "تلخيص"], correctIndex: 0, explanation: "apply_chat_template يحوّل [{role, content}] إلى نص بصيغة النموذج. ضروري للاستدلال بـchat." },
        { id: 20, type: "mcq", question: "ما الخطوة التالية بعد المرحلة 4؟", points: 2, options: ["النشر", "المرحلة 5: توسيع Dataset + RAG→LLM", "الواجهة", "الأمن"], correctIndex: 1, explanation: "بعد QLoRA، نوسّع Dataset (المرحلة 5) ونبني RAG→LLM للتقـييم." }
      ],

      tasks: [
        { id: "t4-1", title: "build_sft_dataset.py", desc: "تحويل المسائل إلى messages SFT + فصل issue_id", steps: ["issue_to_example()", "random.shuffle(ids)", "val_ids", "كتابة train.jsonl + val.jsonl"], output: "data/sft/train.jsonl + val.jsonl" },
        { id: "t4-2", title: "train_qlora.py", desc: "QLoRA كامل + MLflow", steps: ["BitsAndBytesConfig", "LoraConfig(all-linear)", "SFTTrainer", "mlflow.log_params + log_model"], output: "محوّل LoRA + MLflow Run" },
        { id: "t4-3", title: "eval_llm_before_after.py", desc: "تقييم قبل/بعد", steps: ["load base", "evaluate base", "load adapter", "evaluate LoRA", "log_metric"], output: "hit_rate_before/after" },
        { id: "t4-4", title: "اختبارات", desc: "test_sft_dataset + test_lora_config", steps: ["لا تسرب issue_id", "كل مثال له source_ref", "LoraConfig r=16 alpha=32"], output: "pytest ناجح" }
      ]
    },

    /* ============================================================
       المرحلة 5 — توسيع Dataset + RAG→LLM
       ============================================================ */
    {
      id: "phase-05",
      number: 5,
      title: "توسيع Dataset + RAG→LLM",
      subtitle: "تقارير RAGAS موثقة",
      icon: "bi-database-add",
      status: "pending",
      prerequisites: ["phase-04"],
      duration: { quick: "4 أيام", deep: "أسبوعان", practical: "أسبوع" },
      quizTotalScore: 60,
      quizPassScore: 36,

      overview: {
        what: "توسيع Dataset من 10 مسائل إلى 60–100 مسألة عبر مصادر مفتوحة (Masadir-Maliki, Istilah_Maliki, fiqh-maliki-talqin) + بناء RAG→LLM + تقييم RAGAS بمحكّم مختلف العائلة + قياس Citation Accuracy وAbstention.",
        why: "QLoRA على 10 مسائل لا يكفي. نحتاج Dataset أكبر + دمج RAG مع النموذج المُخصَّص + قياس Faithfulness وCitation Accuracy (هل كل استشهاد يدعم الادعاء؟).",
        relation: "تلي المرحلة 4 (توسّع Dataset) وتُهيّئ للمرحلة 6 (Agentic RAG)."
      },

      concepts: [
        { name: "RAGAS", desc: "إطار تقييم RAG: faithfulness, answer_relevancy, context_precision, context_recall." },
        { name: "LLM-as-Judge", desc: "محكّم LLM من عائلة مختلفة عن المولّد (مثلاً gpt-oss:120b) لتجنّب التقييم الذاتي." },
        { name: "Citation Accuracy", desc: "نسبة الاستشهادات التي يدعم مقطعها الادعاء المرتبط. تُقاس على مستوى (ادعاء، استشهاد) لا الإجابة كاملة." },
        { name: "Abstention Rate", desc: "نسبة الامتناع عند نقص الدليل. الأدبيات: أنظمة الفقه تفشل في الامتناع — فشل معماري." },
        { name: "Ground Truth", desc: "إجابة مرجعية لكل سؤال في eval_questions_v2.json. بدونها context_recall/answer_relevancy تفقد معناها." },
        { name: "Masadir-Maliki", desc: "مجموعة بيانات مالكية مفتوحة (CC-BY-SA-4.0) — تحتاج تحققاً." },
        { name: "fiqh-maliki-talqin", desc: "مجموعة بيانات فقه مالكي — تحتاج تحققاً." },
        { name: "RAG→LLM", desc: "خط: hybrid_search → context builder → prompt template → generate → citation extraction." }
      ],

      tools: [
        { name: "RAGAS", desc: "تقييم RAG", url: "https://docs.ragas.io/" },
        { name: "langchain-openai", desc: "لمزوّد المحكّم" },
        { name: "datasets", desc: "تحميل JSONL" },
        { name: "FastAPI", desc: "POST /rag/ask" },
        { name: "Jais + LoRA", desc: "المولّد" }
      ],

      recommendations: [
        "استخدم محكّماً من عائلة مختلفة — لا تقيّم النموذج بنفسه.",
        "قيّم Citation Accuracy على مستوى (ادعاء، استشهاد) — المتوسط العام يُخفي الفشل الموضعي.",
        "أدرج Abstention كمقياس مستقل — الفشل في الامتناع أخطر من انخفاض الدقة.",
        "اكتب ground_truth لكل سؤال يدوياً — التوليد الآلي ينتهك قاعدة «لا اختلاق».",
        "لا تُنشئ 50 سؤالاً آلياً — راجعها بشرياً."
      ],

      steps: [
        { n: 1, title: "توسيع Dataset", detail: "build_sft_dataset_v2.py يدمج Masadir + Istilah + fiqh-maliki-talqin + fiqh_seed" },
        { n: 2, title: "RAG→LLM service", detail: "answer_service.py: hybrid_search → context → prompt → generate_with_context → citation extraction" },
        { n: 3, title: "POST /rag/ask", detail: "endpoint يعيد answer + citations + abstained + retrieved" },
        { n: 4, title: "RAGAS eval", detail: "eval_rag_pipeline.py: faithfulness + answer_relevancy + context_precision + context_recall" },
        { n: 5, title: "Citation Accuracy", detail: "eval_citations.py: judge_citation لكل (ادعاء، استشهاد)" },
        { n: 6, title: "Abstention", detail: "تضمين in eval_answers.json; قياس abstention_rate" }
      ],

      examples: [
        { title: "RAG→LLM — answer_service", detail: "chunks = hybrid_search(db, question); context = '\\n\\n'.join(f'[{c.source_ref}] {c.text}'); prompt = SYSTEM_PROMPT + context + question; answer = generate_with_context(prompt)" },
        { title: "SYSTEM_PROMPT", detail: "«أنت مساعد بحثي في الفقه المالكي. اعتمد فقط على النصوص المرفقة. إذا لم يكفِ السياق، قل صراحة: لا يوجد في النصوص المسترجعة ما يكفي للإجابة. أرفق كل ادعاء بـ[source_ref]. لا تُصدر فتوى.»" }
      ],

      commonMistakes: [
        { mistake: "استخدام نفس النموذج كمحكّم", fix: "استخدم عائلة مختلفة (gpt-oss:120b / Qwen3-32B)" },
        { mistake: "لا ground_truth", fix: "اكتب 30–50 سؤالاً مرجعياً يدوياً مع إجابات مرجعية ومصدر صحيح" },
        { mistake: "قياس Citation Accuracy على مستوى الإجابة كاملة", fix: "قيّم (ادعاء، استشهاد) — أدقّ" },
        { mistake: "إغفال Abstention", fix: "قس abstention_rate على أسئلة خارج النطاق" },
        { mistake: "توليد أسئلة تقييم آلياً", fix: "راجعها بشرياً — التوليد الآلي ينتهك قاعدة «لا اختلاق»" }
      ],

      kpis: [
        "faithfulness: 0.50–0.65 [متوقع — لم يُقس]",
        "context_recall: 0.70–0.80 [متوقع]",
        "citation_accuracy: 0.55–0.70 [متوقع]",
        "abstention_rate > 0 على أسئلة خارج النطاق",
        "تقرير MLflow يحمل كل المقاييس"
      ],

      outputs: [
        "data/sft_v2/ (Dataset موسّع)",
        "data/eval_questions_v2.json (30–50 سؤالاً مع ground_truth)",
        "answer_service.py + POST /rag/ask",
        "eval_rag_pipeline.py + eval_citations.py",
        "تقرير MLflow"
      ],

      contribution: "المرحلة تُنتج تقييم RAG بمقاييس RAGAS + Citation Accuracy + Abstention. تُستفاد في المرحلة 6 (Agentic RAG يقارَن بـRAG القياسي).",

      learningPaths: {
        quick: {
          title: "المسار السريع",
          duration: "4 أيام",
          focus: "RAG→LLM + تقييم موثق",
          content: [
            "يوم 1: توسيع Dataset + eval_questions_v2",
            "يوم 2: answer_service + POST /rag/ask",
            "يوم 3: RAGAS + Citation Accuracy",
            "يوم 4: مراجعة + قرار"
          ],
          deliverables: ["POST /rag/ask يعمل", "تقرير RAGAS", "اجتياز الاختبار"]
        },
        deep: {
          title: "المسار المتعمق",
          duration: "أسبوعان",
          focus: "فهم كل مقياس",
          content: [
            "أسبوع 1: RAGAS + Citation + Abstention",
            "أسبوع 2: تحليل الفوارق + ضجيج الحاكم + مقارنة إعدادات"
          ],
          deliverables: ["تقرير تحليلي", "اختبار ≥48/60"]
        },
        practical: {
          title: "المسار العملي",
          duration: "أسبوع",
          focus: "تشغيل تقييم كامل",
          content: [
            "أيام 1-2: Dataset + eval_questions",
            "أيام 3-5: RAGAS + Citation",
            "أيام 6-7: تقرير + قرار"
          ],
          deliverables: ["تقرير MLflow", "قرار موثق"]
        }
      },

      quiz: [
        { id: 1, type: "mcq", question: "ما وظيفة RAGAS؟", points: 2, options: ["إطار تقييم RAG: faithfulness, answer_relevancy, context_precision, context_recall", "تدريب نموذج", "بناء قاعدة بيانات", "نشر API"], correctIndex: 0, explanation: "RAGAS إطار تقييم RAG. يقيس faithfulness (هل يلتزم النموذج بالسياق)، relevancy، precision، recall." },
        { id: 2, type: "mcq", question: "لماذا نستخدم محكّماً من عائلة مختلفة؟", points: 3, options: ["لتجنّب التقييم الذاتي الذي يُضخّم الدرجات", "لتسريع التقييم", "لتوفير التكلفة", "لا سبب"], correctIndex: 0, explanation: "التقييم الذاتي (نفس النموذج مولّداً ومحكّماً) يُضخّم الدرجات. محكّم من عائلة مختلفة يقلل التحيز." },
        { id: 3, type: "mcq", question: "ما وظيفة Citation Accuracy؟", points: 2, options: ["نسبة الاستشهادات التي يدعم مقطعها الادعاء", "عدد الاستشهادات", "طول الإجابة", "سرعة الاستجابة"], correctIndex: 0, explanation: "Citation Accuracy تقيس هل كل استشهاد يدعم الادعاء المرتبط به. تُقاس على مستوى (ادعاء، استشهاد)." },
        { id: 4, type: "mcq", question: "لماذا نقيس Citation Accuracy على مستوى (ادعاء، استشهاد)؟", points: 3, options: ["لأن الإجابة الكاملة قد تحمل استشهاداً صحيحاً وآخر خاطئاً؛ المتوسط يُخفي الفشل الموضعي", "لتسريع القياس", "لتوفير الرموز", "لا سبب"], correctIndex: 0, explanation: "قياس الإجابة كاملة يُخفي الفشل الموضعي. مستوى (ادعاء، استشهاد) يكشف كل استشهاد على حدة." },
        { id: 5, type: "mcq", question: "ما وظيفة Abstention Rate؟", points: 2, options: ["نسبة الامتناع عند نقص الدليل", "عدد الأسئلة", "سرعة الاستجابة", "طول السياق"], correctIndex: 0, explanation: "Abstention Rate: نسبة الامتناع. الأدبيات: أنظمة الفقه تفشل في الامتناع (~0%) — فشل معماري." },
        { id: 6, type: "mcq", question: "لماذا نكتب ground_truth يدوياً؟", points: 3, options: ["لأن التوليد الآلي ينتهك قاعدة «لا اختلاق»", "لتوفير الوقت", "لتسريع التقييم", "لا سبب"], correctIndex: 0, explanation: "ground_truth إجابة مرجعية. توليدها آلياً قد يُدخل أخطاء تُضلل التقييم. الكتابة اليدوية تضمن الصحة." },
        { id: 7, type: "mcq", question: "ما وظيفة SYSTEM_PROMPT في answer_service؟", points: 2, options: ["تعليمات إلزامية: اعتمد فقط على السياق، قل صراحة إن لم يكفِ، أرفق استشهاداً، لا فتوى", "ترجمة", "تلخيص", "تشفير"], correctIndex: 0, explanation: "SYSTEM_PROMPT يحدد القواعد: اعتماد السياق، الامتناع، الاستشهاد، لا فتوى." },
        { id: 8, type: "mcq", question: "ما وظيفة answer_service.answer_question()؟", points: 2, options: ["hybrid_search → context → prompt → generate → citation extraction → abstained check", "تخزين البيانات", "تدريب النموذج", "تسجيل الدخول"], correctIndex: 0, explanation: "answer_question يُنفّذ الخط كاملاً: استرجاع، بناء سياق، توليد، استخراج استشهادات، فحص امتناع." },
        { id: 9, type: "mcq", question: "لماذا نقيس abstention_rate على أسئلة خارج النطاق؟", points: 3, options: ["لأن النظام يجب أن يمتنع لا أن يجيب بثقة على ما لا يعلم", "لتسريع التقييم", "لتوفير الرموز", "لا سبب"], correctIndex: 0, explanation: "الامتناع على أسئلة خارج النطاق علامة نضج. نظام يجيب بثقة على ما لا يعلم أخطر من نظام منخفض الدقة." },
        { id: 10, type: "mcq", question: "ما ضجيج الحاكم (judge noise)؟", points: 3, options: ["تفاوت درجات المحكّم بين تشغيلين متطابقين (~0.21 فرقاً)", "خطأ في الكود", "بطء الاستجابة", "لا شيء"], correctIndex: 0, explanation: "ضجيج الحاكم: ~0.21 فرقاً بين تشغيلين متطابقين. الحل: تشغيل التقييم مرتين وحساب المتوسط." },
        { id: 11, type: "mcq", question: "ما وظيفة eval_rag_pipeline.py؟", points: 2, options: ["تشغيل RAGAS على eval_questions_v2 وتسجيل المقاييس في MLflow", "تدريب النموذج", "تسجيل الدخول", "حذف البيانات"], correctIndex: 0, explanation: "eval_rag_pipeline.py يبني Dataset من eval_questions_v2 (سؤال + إجابة + contexts + ground_truth) ثم RAGAS." },
        { id: 12, type: "mcq", question: "ما وظيفة eval_citations.py؟", points: 2, options: ["قياس Citation Accuracy وAbstention Rate", "تدريب النموذج", "بناء قاعدة", "نشر API"], correctIndex: 0, explanation: "eval_citations.py يقرأ eval_answers.json ويقيس citation_accuracy (لكل ادعاء واستشهاد) وabstention_rate." },
        { id: 13, type: "mcq", question: "ما وظيفة gen_with_context()؟", points: 2, options: ["توليد إجابة من النموذج مع السياق (Jais + LoRA)", "تشفير", "ترجمة", "تلخيص"], correctIndex: 0, explanation: "gen_with_context يستدعي Jais + LoRA بـchat template لبناء إجابة من السياق." },
        { id: 14, type: "mcq", question: "ما وظيفة mlflow.log_metric('faithfulness', ...)؟", points: 2, options: ["تسجيل المقياس في MLflow", "حذف المقياس", "طباعة", "لا شيء"], correctIndex: 0, explanation: "mlflow.log_metric يسجّل رقماً في MLflow. يُستخدم لمقارنة الإعدادات." },
        { id: 15, type: "mcq", question: "لماذا ندمج RAG مع النموذج المُخصَّص؟", points: 3, options: ["لأن RAG يوفر السياق والنموذج المُخصَّص يفهم النمط الفقهي — دمج يُحسّن Faithfulness", "لتسريع التوليد", "لتوفير VRAM", "لا سبب"], correctIndex: 0, explanation: "RAG يوفر السياق الصحيح. النموذج المُخصَّص يفهم الأسلوب الفقهي. الدمج يُحسّن Faithfulness." },
        { id: 16, type: "mcq", question: "ما وظيفة eval_questions_v2.json؟", points: 2, options: ["30–50 سؤالاً مع ground_truth + expected_source_ref + should_abstain", "ملف إعدادات", "ملف نموذج", "ملف كود"], correctIndex: 0, explanation: "eval_questions_v2.json يحمل الأسئلة + الإجابات المرجعية + المصدر + علامة should_abstain." },
        { id: 17, type: "mcq", question: "لماذا نحتاج 30–50 سؤالاً (لا 10)؟", points: 3, options: ["لأن 10 أسئلة تُعطي نتائج مضللة إحصائياً؛ 30–50 تعطي تقديراً ذا معنى", "لتسريع التقييم", "لتوفير التكلفة", "لا سبب"], correctIndex: 0, explanation: "10 أسئلة تُعطي نتائج مضللة إحصائياً. 30–50 تعطي فاصل ثقة معقولاً." },
        { id: 18, type: "mcq", question: "ما وظيفة مسار «citation extraction» في answer_service؟", points: 2, options: ["استخراج الاستشهادات المذكورة فعلاً في الإجابة (source_ref في answer)", "توليد استشهادات جديدة", "حذف الاستشهادات", "لا شيء"], correctIndex: 0, explanation: "citation extraction يستخرج [source_ref] المذكورة في الإجابة، للتحقق من دعمها." },
        { id: 19, type: "mcq", question: "ما مضمون ADR-027؟", points: 3, options: ["المحكّم من عائلة مختلفة عن المولّد", "المحكّم = المولّد", "لا محكّم", "المحكّم بشري فقط"], correctIndex: 0, explanation: "ADR-027: محكّم من عائلة مختلفة عن المولّد (gpt-oss:120b مثلاً). يمنع التقييم الذاتي." },
        { id: 20, type: "mcq", question: "ما الخطوة التالية بعد المرحلة 5؟", points: 2, options: ["النشر", "المرحلة 6: AI Agents & Agentic RAG", "الواجهة", "الأمن"], correctIndex: 1, explanation: "بعد تقييم RAG→LLM، ننتقل إلى Agentic RAG (المرحلة 6) الذي يستخدم أدوات + حلقة تحقق." }
      ],

      tasks: [
        { id: "t5-1", title: "build_sft_dataset_v2.py", desc: "دمج مصادر مفتوحة + fiqh_seed", steps: ["from_hf_maliki()", "from_fiqh_seed()", "issue_id split", "كتابة train/val/all"], output: "data/sft_v2/ موسّع" },
        { id: "t5-2", title: "answer_service + /rag/ask", desc: "RAG→LLM + citation extraction", steps: ["answer_question()", "SYSTEM_PROMPT", "router POST /rag/ask"], output: "endpoint يعمل" },
        { id: "t5-3", title: "eval_rag_pipeline.py", desc: "RAGAS + MLflow", steps: ["build_dataset()", "evaluate(metrics=[faithfulness, ...])", "log_metric"], output: "تقرير RAGAS" },
        { id: "t5-4", title: "eval_citations.py", desc: "Citation Accuracy + Abstention", steps: ["judge_citation()", "قياس citation_accuracy", "قياس abstention_rate"], output: "تقرير Citation" },
        { id: "t5-5", title: "eval_questions_v2.json", desc: "30–50 سؤالاً مع ground_truth", steps: ["كتابة يدوية", "مراجعة بشرية", "اعتماد"], output: "ملف جاهز" }
      ]
    },

    /* ============================================================
       المرحلة 6 — AI Agents & Agentic RAG
       ============================================================ */
    {
      id: "phase-06",
      number: 6,
      title: "AI Agents & Agentic RAG",
      subtitle: "LangGraph بحالة صريحة",
      icon: "bi-robot",
      status: "pending",
      prerequisites: ["phase-05"],
      duration: { quick: "4 أيام", deep: "أسبوعان", practical: "أسبوعان" },
      quizTotalScore: 60,
      quizPassScore: 36,

      overview: {
        what: "وكيل LangGraph بحالة صريحة (AgentState): StateGraph بعشر عقد (classify_intent, plan_retrieval, hybrid_retrieve, graph_expand, evidence_audit, draft_answer, citation_audit, abstain_gate, human_review, finalize). أدوات retrieve/expand/judge. حلقة تحقق تكرارية. HITL gate.",
        why: "التوجيه حسب النية + حلقة تحقق تكرارية + بوابة امتناع. الأدبيات: Agentic RAG يحسّن Citation F1 (0.13→0.25) ويخفض No-Citation Rate (34%→13%).",
        relation: "تلي المرحلة 5 (تقارن بـRAG القياسي) وتُهيّئ للمرحلة 9 (أصول وقواعد)."
      },

      concepts: [
        { name: "LangGraph", desc: "إطار لتنسيق الوكلاء. StateGraph مع عقد وحواف شرطية. Observability أصلية." },
        { name: "AgentState", desc: "TypedDict بحالة الوكيل: query, intent, complexity, plan, retrieved, graph_context, draft, citations, iterations, needs_human, trace." },
        { name: "StateGraph", desc: "رسم بياني للتنفيذ: العقد تُنفَّذ، الحواف تُوجّه. يمكن أن تكون شرطية (after_plan, after_audit, after_citation)." },
        { name: "Intent classification", desc: "fiqh_ruling / definition / evidence_lookup / verse_lookup / out_of_scope / fatwa_request. فتوى تُرفع للإنسان." },
        { name: "Complexity router", desc: "simple vs complex — Agentic RAG اختياري بشرط التعقيد (ADR-032)." },
        { name: "Tool calling", desc: "استدعاء أدوات: retrieve(), expand_graph(), judge_citation(), evidence_coverage()." },
        { name: "Citation audit", desc: "استخراج (ادعاء، استشهاد) والتحقق بـjudge_citation. pass/fail." },
        { name: "HITL gate", desc: "Human-in-the-Loop: فتوى أو فشل استشهاد × 3 محاولات → enqueue للمراجعة." },
        { name: "trace", desc: "أثر الاستدلال لكل عقدة (node, extra) — لتتبع وقياس RTC." },
        { name: "RTC / ACS", desc: "Reasoning Trace Completeness / Audit Coverage Score — مقاييس HITL." }
      ],

      tools: [
        { name: "LangGraph", desc: "تنسيق الوكلاء", url: "https://langchain-ai.github.io/langgraph/" },
        { name: "OpenAI-compatible judge", desc: "gpt-oss:120b-cloud / Qwen3-32B", url: "https://ollama.com/" },
        { name: "FastAPI", desc: "endpoint" },
        { name: "MLflow", desc: "تتبع" }
      ],

      recommendations: [
        "اجعل Agentic RAG اختيارياً بشرط التعقيد — ليس أفضل عالمياً.",
        "استخدم LangGraph (StateGraph صريح) لا CrewAI/AutoGen — تنسيق أوضح وأقل استهلاكاً للرموز.",
        "احفظ trace لكل عقدة — لقياس RTC وACS.",
        "بوابة HITL إلزامية لفتوى ولأي فشل استشهاد × 3 محاولات.",
        "لا تفتح الوكيل على كل الأسئلة — قصره على complex."
      ],

      steps: [
        { n: 1, title: "تعريف AgentState", detail: "TypedDict بحقول الحالة" },
        { n: 2, title: "تعريف الأدوات", detail: "tool_retrieve, tool_expand_graph, tool_judge_citation, tool_evidence_coverage" },
        { n: 3, title: "عقد الرسم (nodes)", detail: "classify_intent, plan_retrieval, hybrid_retrieve, graph_expand, evidence_audit, draft_answer, citation_audit, abstain_gate, human_review, finalize" },
        { n: 4, title: "بناء StateGraph", detail: "add_node + add_edge + add_conditional_edges (after_plan, after_audit, after_citation)" },
        { n: 5, title: "POST /agent/run", detail: "run_agent: graph.ainvoke({query, iterations: 0, trace: []})" },
        { n: 6, title: "eval_agent.py", detail: "compare RAG vs Agentic: hit_rate, tool_call_accuracy, citation_f1, no_citation_rate, abstention_accuracy" }
      ],

      examples: [
        { title: "after_audit routing", detail: "if needs_human: human_review; elif citation_audit_passed: draft_answer; elif iterations < 3: plan_retrieval (retry); else: abstain_gate" },
        { title: "after_citation routing", detail: "if citation_audit_passed: abstain_gate; elif iterations < 3: plan_retrieval (retry); else: abstain_gate" }
      ],

      commonMistakes: [
        { mistake: "استخدام CrewAI/AutoGen بدل LangGraph", fix: "LangGraph: StateGraph صريح + Observability + أقل رموزاً" },
        { mistake: "Agentic على كل الأسئلة", fix: "complexity router: simple → RAG قياسي، complex → Agentic" },
        { mistake: "لا trace", fix: "trace لكل عقدة — يقيس RTC/ACS" },
        { mistake: "لا HITL لفتوى", fix: "intent=fatwa_request → needs_human=True → enqueue" },
        { mistake: "حلقة غير منتهية", fix: "iterations < 3 شرط؛ أضف عدّاداً في plan_retrieval أيضاً" }
      ],

      kpis: [
        "Citation F1: 0.25–0.40 [متوقع — L-MARS حقق 0.25]",
        "No-Citation Rate: 13–20% [متوقع — L-MARS حقق 13%]",
        "Abstention Accuracy أعلى من RAG قياسي",
        "Tool Call Accuracy: 0.70–0.85",
        "RTC: 0.85–0.95، ACS: 0.90–1.00"
      ],

      outputs: [
        "state.py (AgentState)",
        "tools.py (4 أدوات)",
        "nodes.py (10 عقد)",
        "graph.py (StateGraph + conditional edges)",
        "router.py (POST /agent/run)",
        "eval_agent.py + eval_agent_questions.json"
      ],

      contribution: "المرحلة تُنتج وكيلاً بحلقة تحقق ومقاييس Citation F1 وNo-Citation Rate. تُستفاد في المرحلة 9 (أصول وقواعد) والمرحلة 10 (تتبع التقدم).",

      learningPaths: {
        quick: {
          title: "المسار السريع",
          duration: "4 أيام",
          focus: "وكيل يعمل مع الأدوات",
          content: [
            "يوم 1: AgentState + tools",
            "يوم 2: nodes + StateGraph",
            "يوم 3: POST /agent/run + eval_agent",
            "يوم 4: مراجعة + قرار"
          ],
          deliverables: ["POST /agent/run يعمل", "تقرير Citation F1", "اجتياز الاختبار"]
        },
        deep: {
          title: "المسار المتعمق",
          duration: "أسبوعان",
          focus: "فهم كل عقدة وحافة",
          content: [
            "أسبوع 1: StateGraph + conditional edges + retry",
            "أسبوع 2: HITL + RTC/ACS + مقارنة مع RAG"
          ],
          deliverables: ["تقرير تحليلي", "اختبار ≥48/60"]
        },
        practical: {
          title: "المسار العملي",
          duration: "أسبوعان",
          focus: "وكيل على 30 سؤالاً",
          content: [
            "أيام 1-3: StateGraph كامل",
            "أيام 4-7: eval على 30 سؤالاً",
            "أيام 8-14: تحليل + قرار (Agentic اختياري؟)"
          ],
          deliverables: ["تقرير Agentic vs RAG", "قرار موثق"]
        }
      },

      quiz: [
        { id: 1, type: "mcq", question: "ما وظيفة LangGraph؟", points: 2, options: ["تنسيق وكلاء (StateGraph مع عقد وحواف)", "تخزين البيانات", "تدريب النموذج", "تسجيل الدخول"], correctIndex: 0, explanation: "LangGraph إطار لتنسيق الوكلاء. StateGraph صريح + حواف شرطية + Observability." },
        { id: 2, type: "mcq", question: "ما وظيفة StateGraph؟", points: 2, options: ["تحديد العقد والحواف (شرطية) التي ينفّذها الوكيل", "تخزين الحالة", "تقييم النتائج", "لا شيء"], correctIndex: 0, explanation: "StateGraph يحدد: add_node (العقد)، add_edge (حواف صريحة)، add_conditional_edges (حواف شرطية)." },
        { id: 3, type: "mcq", question: "ما وظيفة classify_intent؟", points: 2, options: ["تصنيف نية السؤال (fiqh_ruling / definition / fatwa_request / ...)", "توليد الإجابة", "حفظ النتائج", "تسريع البحث"], correctIndex: 0, explanation: "classify_intent يصنّف نية السؤال. فتوى → needs_human. الباقي يُوجَّه لخطوط مختلفة." },
        { id: 4, type: "mcq", question: "لماذا Agentic RAG اختياري بشرط التعقيد؟", points: 3, options: ["لأنه ليس أفضل عالمياً — يفيد في الأسئلة المعقدة فقط", "لأنه أبطأ دائماً", "لأنه أرخص", "لا سبب"], correctIndex: 0, explanation: "ADR-032: الأدبيات تُظهر أن Agentic RAG ليس أفضل عالمياً. يُفعَّل على complex فقط." },
        { id: 5, type: "mcq", question: "ما وظيفة citation_audit؟", points: 2, options: ["التحقق من أن كل استشهاد يدعم الادعاء المرتبط", "توليد استشهادات", "حذف الاستشهادات", "لا شيء"], correctIndex: 0, explanation: "citation_audit يستخرج (ادعاء، استشهاد) ويتحقق بـjudge_citation. pass/fail." },
        { id: 6, type: "mcq", question: "ما وظيفة HITL gate؟", points: 3, options: ["بوابة إنسان-في-الحلقة: فتوى أو فشل استشهاد × 3 → enqueue للمراجعة", "بوابة API", "بوابة بيانات", "لا شيء"], correctIndex: 0, explanation: "HITL gate: إذا fatwa_request أو فشل citation_audit × 3 محاولات → human_review." },
        { id: 7, type: "mcq", question: "ما وظيفة trace؟", points: 2, options: ["أثر الاستدلال لكل عقدة (node, extra) لقياس RTC", "تخزين البيانات", "تشفير", "لا شيء"], correctIndex: 0, explanation: "trace يُسجَّل في AgentState. يُستخدم لقياس RTC (نسبة العقد الظاهرة) وACS (التدقيق)." },
        { id: 8, type: "mcq", question: "ما وظيفة RTC؟", points: 3, options: ["Reasoning Trace Completeness — نسبة العقد المتوقعة الظاهرة في trace", "وقت الاستجابة", "حجم الذاكرة", "لا شيء"], correctIndex: 0, explanation: "RTC = |seen ∩ expected| / |expected|. يقيس اكتمال الأثر." },
        { id: 9, type: "mcq", question: "ما وظيفة ACS؟", points: 3, options: ["Audit Coverage Score — نسبة الأحداث عالية المخاطر التي خضعت لتدقيق مسجّل", "حجم البيانات", "سرعة", "لا شيء"], correctIndex: 0, explanation: "ACS = |audited ∩ risky| / |risky|. يقيس تغطية التدقيق." },
        { id: 10, type: "mcq", question: "ما وظيفة after_audit routing؟", points: 2, options: ["if needs_human: human; elif pass: draft; elif iters < 3: retry; else: gate", "no routing", "only draft", "only human"], correctIndex: 0, explanation: "after_audit routes: human_review / draft_answer / retry / abstain_gate." },
        { id: 11, type: "mcq", question: "لماذا iterations < 3 شرط؟", points: 2, options: ["لمنع حلقة غير منتهية", "لتسريع", "لتوفير الرموز", "لا سبب"], correctIndex: 0, explanation: "iterations < 3 يمنع حلقة غير منتهية. بعد 3 محاولات → abstain_gate (امتناع أو human)." },
        { id: 12, type: "mcq", question: "ما وظيفة evidence_coverage؟", points: 2, options: ["نسبة النتائج التي تحمل source_ref صالحاً", "عدد النتائج", "طول السياق", "لا شيء"], correctIndex: 0, explanation: "evidence_coverage = |results with source_ref| / |results|. شرط ≥ 0.5 لكفاية الأدلة." },
        { id: 13, type: "mcq", question: "ما وظيفة draft_answer؟", points: 2, options: ["توليد مسودة إجابة من السياق + السؤال", "تسجيل الدخول", "حذف السياق", "لا شيء"], correctIndex: 0, explanation: "draft_answer يبني prompt (SYSTEM + السياق + السؤال) ويستدعي generate_with_context." },
        { id: 14, type: "mcq", question: "ما وظيفة abstain_gate؟", points: 2, options: ["قرار: إجابة نهائية / امتناع / تصعيد بشري", "بوابة API", "بوابة بيانات", "لا شيء"], correctIndex: 0, explanation: "abstain_gate: إذا needs_human → human_review. وإلا → finalize." },
        { id: 15, type: "mcq", question: "ما وظيفة eval_agent.py؟", points: 2, options: ["مقارنة RAG vs Agentic: hit_rate, tool_call_accuracy, citation_f1, no_citation_rate, abstention_accuracy", "توليد الإجابات", "حفظ البيانات", "لا شيء"], correctIndex: 0, explanation: "eval_agent.py يقيس المقاييس على مجموعتين (RAG + Agentic) ويقارن." },
        { id: 16, type: "mcq", question: "ما وظيفة eval_agent_questions.json؟", points: 2, options: ["30 سؤالاً مصنّفاً (expected_source_ref, should_abstain, expected_tools, is_fatwa)", "ملف كود", "ملف إعداد", "ملف نموذج"], correctIndex: 0, explanation: "eval_agent_questions.json يحمل الأسئلة + التصنيف المتوقع + الأدوات المتوقعة." },
        { id: 17, type: "mcq", question: "ما وظيفة tool_judge_citation؟", points: 2, options: ["استدعاء محكّم LLM للتحقق من (ادعاء، استشهاد)", "توليد استشهاد", "حذف استشهاد", "لا شيء"], correctIndex: 0, explanation: "tool_judge_citation يستدعي OpenAI-compatible client (gpt-oss:120b) للتحقق من دعم المقطع للادعاء." },
        { id: 18, type: "mcq", question: "ما وظيفة human_review؟", points: 2, options: ["تسجيل الحالة في trace وإنشاء عنصر في طابور المراجعة (المرحلة 7)", "توليد إجابة", "حذف البيانات", "لا شيء"], correctIndex: 0, explanation: "human_review في المرحلة 6 يسجّل trace. في المرحلة 7 يُدمج مع طابور المراجعة (enqueue)." },
        { id: 19, type: "mcq", question: "ما مضمون ADR-031؟", points: 3, options: ["نستخدم LangGraph (StateGraph صريح) لا CrewAI/AutoGen", "نستخدم CrewAI", "لا وكيل", "نستخدم AutoGen"], correctIndex: 0, explanation: "ADR-031: LangGraph لأن StateGraph صريح + Observability + أقل استهلاكاً للرموز." },
        { id: 20, type: "mcq", question: "ما الخطوة التالية بعد المرحلة 6؟", points: 2, options: ["النشر", "المرحلة 7: Fiqh KG Expansion + Review Queue", "الواجهة", "الأمن"], correctIndex: 1, explanation: "بعد Agentic RAG، نوسّع الرسم البياني (شروح + طابور مراجعة) في المرحلة 7." }
      ],

      tasks: [
        { id: "t6-1", title: "state.py", desc: "AgentState TypedDict", steps: ["حقول: query, intent, complexity, plan, retrieved, ...", "trace: list"], output: "state.py" },
        { id: "t6-2", title: "tools.py", desc: "4 أدوات", steps: ["retrieve", "expand_graph", "judge_citation", "evidence_coverage"], output: "tools.py" },
        { id: "t6-3", title: "nodes.py", desc: "10 عقد", steps: ["classify, plan, retrieve, expand, audit, draft, citation_audit, gate, human, finalize"], output: "nodes.py" },
        { id: "t6-4", title: "graph.py", desc: "StateGraph + حواف شرطية", steps: ["add_node × 10", "add_edge", "add_conditional_edges (3)"], output: "graph.py" },
        { id: "t6-5", title: "router.py + eval_agent.py", desc: "endpoint + تقييم", steps: ["POST /agent/run", "eval_agent.py (RAG vs Agentic)"], output: "endpoint + تقرير" }
      ]
    },

    /* ============================================================
       المرحلة 7 — Fiqh KG Expansion + Review Queue
       ============================================================ */
    {
      id: "phase-07",
      number: 7,
      title: "Fiqh KG Expansion + Review Queue",
      subtitle: "كتب الشروح والحواشي + طابور مراجعة",
      icon: "bi-collection",
      status: "pending",
      prerequisites: ["phase-02"],
      duration: { quick: "3 أيام", deep: "أسبوع", practical: "أسبوع" },
      quizTotalScore: 60,
      quizPassScore: 36,

      overview: {
        what: "توسيع الرسم البياني الفقهي إلى منظومة الشروح والحواشي: الشرح الكبير، حاشية الدسوقي، شرح الخرشي، مواهب الجليل، منح الجليل، المدونة. تمثيل التراتب الثلاثي (متن ← شرح ← حاشية) بعلاقات صريحة. 7 اقتباسات حقيقية (6 معتمد، 1 معلّق). طابور مراجعة بحالات وSLA.",
        why: "منع النقول غير المعتمدة من الوصول إلى الاسترجاع. شفافية علمية بحفظ ما رُفض. طابور مراجعة بلا SLA يتوقف.",
        relation: "تلي المرحلة 2 (توسّع الرسم) وتُهيّئ للمرحلة 8 (محرك الاستدلال)."
      },

      concepts: [
        { name: "BookRelation", desc: "علاقة بين كتابين: src_book_id, dst_book_id, relation (SHARH_OF/HASHSHIYAH_OF/DEPENDS_ON), source_ref." },
        { name: "Quotation", desc: "اقتباس: book_id, issue_id, quote_type (matn/sharh/hashiyah/asl), text, page, edition, source_ref, review_status." },
        { name: "review_status", desc: "pending / approved / rejected / changes_requested. لا يدخل الاسترجاع إلا approved." },
        { name: "HumanReviewItem", desc: "عنصر في طابور المراجعة: entity_type, entity_id, payload, reason, priority, status, assigned_to, decision_notes." },
        { name: "ReviewEvent", desc: "سجل تدقيق: item_id, event (created/claimed/approved/rejected), actor, note." },
        { name: "SLA", desc: "حد زمني للمراجعة: priority 1 (24 ساعة)، priority 2 (72 ساعة)، priority 3 (168 ساعة)." },
        { name: "lineage", desc: "سلسلة الكتب: الشرح الكبير → مختصر خليل → المدونة (Recursive CTE)." },
        { name: "commentaries_on", desc: "الشروح والحواشي المباشرة وغير المباشرة على كتاب (Recursive CTE)." }
      ],

      tools: [
        { name: "PostgreSQL", desc: "جداول جديدة" },
        { name: "SQLAlchemy", desc: "نماذج" },
        { name: "FastAPI", desc: "/review/* + /fiqh/books/*/lineage + /commentaries" },
        { name: "Alembic", desc: "ترحيلات" }
      ],

      recommendations: [
        "اربط الشروح بعلاقات SHARH_OF/HASHSHIYAH_OF — لا حقول نصية.",
        "اجعل review_status شرطاً في استعلام الاسترجاع (WHERE review_status = 'approved').",
        "طابور مراجعة بحالات + SLA — وليس trace فقط.",
        "قرار المراجع يُحدّث review_status على الاقتباس وشظاياه في نفس المعاملة.",
        "الرفض لا يحذف النص؛ rejected يخفيه ويُبقيه للتدقيق."
      ],

      steps: [
        { n: 1, title: "جداول جديدة", detail: "fiqh_book_relations, fiqh_quotations, human_review_queue, review_events" },
        { n: 2, title: "أعمدة جديدة في rag_parent_chunks", detail: "quotation_id, ref_type, review_status" },
        { n: 3, title: "بذرة 7 كتب + 6 علاقات + 7 اقتباسات", detail: "data/commentary_seed.json" },
        { n: 4, title: "ingest_commentary.py", detail: "تحميل الكتب + العلاقات + الاقتباسات (6 معتمد + 1 معلّق)" },
        { n: 5, title: "طابور المراجعة", detail: "enqueue, claim, decide, metrics (SLA + approval_rate)" },
        { n: 6, title: "تحديث الاسترجاع", detail: "WHERE p.review_status = 'approved' في الذراعين" },
        { n: 7, title: "ربط الوكيل بالطابور", detail: "human_review node → enqueue" }
      ],

      examples: [
        { title: "بيانات موثقة للشرح الكبير", detail: "book: al-sharh-al-kabir (sharh, الدردير, دار الفكر, تحقيق محمد عليش). quotation: ج1 ص85, «والمصنف ذكرها سبعة فقط...»" },
        { title: "اقتباس معلّق (المدونة)", detail: "quote: «قال: وسألت مالكاً عمن نكس وضوءه...» review_status=pending، reason: «رقم الصفحة في طبعة المكتبة العصرية 1999 لم يُتحقق»" }
      ],

      commonMistakes: [
        { mistake: "دمج الشروح في حقل نصي", fix: "BookRelation بـSHARH_OF/HASHSHIYAH_OF" },
        { mistake: "رفع اقتباس إلى «معتمد» بالتخمين", fix: "pending حتى مراجعة بشرية + صفحة متحققة" },
        { mistake: "حذف النص عند الرفض", fix: "rejected يخفيه من الاسترجاع ويُبقيه للتدقيق" },
        { mistake: "طابور مراجعة بلا SLA", fix: "priority + SLA_HOURS + overdue metric" },
        { mistake: "تحديث review_status على الاقتباس دون شظاياه", fix: "UPDATE rag_parent_chunks في نفس المعاملة" }
      ],

      kpis: [
        "GET /fiqh/books/al-sharh-al-kabir/lineage يعيد: الشرح → المختصر → المدونة",
        "GET /fiqh/books/mukhtasar-khalil/commentaries يعيد الشروح + الحاشية",
        "GET /review/metrics قبل الاعتماد: pending=1, approved=6",
        "الاسترجاع لا يعيد الاقتباس المعلّق",
        "بعد الاعتماد: approved=7، ويصبح قابلاً للاسترجاع"
      ],

      outputs: [
        "4 جداول جديدة + 3 أعمدة في rag_parent_chunks",
        "data/commentary_seed.json (7 كتب + 6 علاقات + 7 اقتباسات)",
        "ingest_commentary.py",
        "review/service.py + router.py",
        "book_graph.py (lineage + commentaries_on)"
      ],

      contribution: "المرحلة تُنتج الرسم البياني الثلاثي (شروح + حواشي) وطابور مراجعة بحالات. تُستفاد في المرحلة 8 (محرك الاستدلال) والمرحلة 9 (أصول وقواعد) والمرحلة 10 (تتبع).",

      learningPaths: {
        quick: {
          title: "المسار السريع",
          duration: "3 أيام",
          focus: "شروح + طابور يعمل",
          content: [
            "يوم 1: جداول + بذرة",
            "يوم 2: ingest + lineage + commentaries",
            "يوم 3: طابور مراجعة + اختبار"
          ],
          deliverables: ["lineage يعمل", "طابور يعمل", "اجتياز الاختبار"]
        },
        deep: {
          title: "المسار المتعمق",
          duration: "أسبوع",
          focus: "فهم كل علاقة وحالة",
          content: [
            "أيام 1-2: BookRelation + Quotation + SLA",
            "أيام 3-4: recusive CTE + الاسترجاع",
            "أيام 5-7: مراجعة بشرية + اختبارات"
          ],
          deliverables: ["تقرير تحليلي", "اختبار ≥48/60"]
        },
        practical: {
          title: "المسار العملي",
          duration: "أسبوع",
          focus: "طابور على بيانات حقيقية",
          content: [
            "أيام 1-2: إدخال اقتباسات",
            "أيام 3-5: مراجعة + قرارات",
            "أيام 6-7: تحديث الاسترجاع + اختبار"
          ],
          deliverables: ["طابور يعمل", "قرارات موثقة"]
        }
      },

      quiz: [
        { id: 1, type: "mcq", question: "ما وظيفة BookRelation؟", points: 2, options: ["علاقة بين كتابين (SHARH_OF/HASHSHIYAH_OF/DEPENDS_ON)", "اقتباس", "طابور مراجعة", "سجل تدقيق"], correctIndex: 0, explanation: "BookRelation يربط كتابين بعلاقة صريحة: SHARH_OF (شرح)، HASHSHIYAH_OF (حاشية)، DEPENDS_ON (اعتماد)." },
        { id: 2, type: "mcq", question: "ما وظيفة Quotation؟", points: 2, options: ["اقتباس بنص + صفحة + طبعة + review_status", "علاقة", "طابور", "سجل"], correctIndex: 0, explanation: "Quotation يخزّن اقتباساً: book_id, issue_id, quote_type, text, page, edition, review_status." },
        { id: 3, type: "mcq", question: "لماذا review_status = 'pending' للاقتباس المدونة؟", points: 3, options: ["لأن رقم الصفحة في طبعة المكتبة العصرية 1999 لم يُتحقق منه بعد", "لأن النص خاطئ", "لأن الكتاب محذوف", "لا سبب"], correctIndex: 0, explanation: "الاقتباس موجود لكن رقم الصفحة غير متحقق في طبعة محددة. pending حتى المراجعة." },
        { id: 4, type: "mcq", question: "ما وظيفة HumanReviewItem؟", points: 2, options: ["عنصر في طابور المراجعة بحالات (pending/claimed/approved/rejected)", "سجل", "علاقة", "اقتباس"], correctIndex: 0, explanation: "HumanReviewItem: entity_type, entity_id, payload, reason, priority, status, assigned_to." },
        { id: 5, type: "mcq", question: "ما وظيفة ReviewEvent؟", points: 2, options: ["سجل تدقيق لكل حدث (created/claimed/approved/rejected)", "طابور", "علاقة", "اقتباس"], correctIndex: 0, explanation: "ReviewEvent: item_id, event, actor, note. سجل كامل لكل خطوة في المراجعة." },
        { id: 6, type: "mcq", question: "ما وظيفة SLA في طابور المراجعة؟", points: 3, options: ["حد زمني للمراجعة حسب الأولوية (24/72/168 ساعة)", "نظام تشغيل", "مرجع", "كتاب"], correctIndex: 0, explanation: "SLA: priority 1 → 24h، 2 → 72h، 3 → 168h. overdue metric يكشف التجاوزات." },
        { id: 7, type: "mcq", question: "لماذا نستخدم Recursive CTE في lineage؟", points: 3, options: ["لأن سلسلة الشروح-المتن-الأصل ثلاثية الطبقة؛ Recursive CTE يجلبها بالعمق", "لأنه أسرع", "لأنه أبسط", "لا سبب"], correctIndex: 0, explanation: "الشرح الكبير → مختصر خليل → المدونة. Recursive CTE يجلب السلسلة بالعمق (max_depth=5)." },
        { id: 8, type: "mcq", question: "ما وظيفة commentaries_on؟", points: 2, options: ["يعيد الشروح والحواشي المباشرة وغير المباشرة على كتاب", "يعيد الكتب", "يعيد الطابور", "يعيد الاقتباسات"], correctIndex: 0, explanation: "commentaries_on(mukhtasar-khalil) يعيد 5 شروح + 1 حاشية (بعمق 2)." },
        { id: 9, type: "mcq", question: "لماذا نستخدم WHERE p.review_status = 'approved' في الاسترجاع؟", points: 2, options: ["لمنع الاقتباسات المعلّقة/المرفوضة من الظهور", "لتسريع الاسترجاع", "لتوفير المساحة", "لا سبب"], correctIndex: 0, explanation: "ADR-037: لا يدخل الاسترجاع إلا approved. يمنع النقول غير المتحقق منها." },
        { id: 10, type: "mcq", question: "ما وظيفة enqueue()؟", points: 2, options: ["إضافة عنصر للطابور (idempotent — لا يُكرَّر)", "حذف عنصر", "تحديث عنصر", "قراءة"], correctIndex: 0, explanation: "enqueue يضيف عنصراً لـhuman_review_queue إذا لم يكن موجوداً. idempotent." },
        { id: 11, type: "mcq", question: "ما وظيفة claim()؟", points: 2, options: ["استلام عنصر (pending → claimed)", "قرار", "قراءة", "حذف"], correctIndex: 0, explanation: "claim(item_id, reviewer): يحوّل pending → claimed، يُسجّل assigned_to وclaimed_at." },
        { id: 12, type: "mcq", question: "ما وظيفة decide()؟", points: 2, options: ["قرار المراجع (approved/rejected/changes_requested) + تحديث status على الاقتباس وشظاياه", "claim", "enqueue", "قراءة"], correctIndex: 0, explanation: "decide: يحدّث status، يُسجّل decision_notes، يُحدّث review_status على Quotation وعلى RagParentChunk." },
        { id: 13, type: "mcq", question: "لماذا نحدّث rag_parent_chunks في نفس المعاملة؟", points: 3, options: ["لضمان ظهور الاعتماد/الرفض فوراً في الاسترجاع", "لتسريع", "لتوفير المساحة", "لا سبب"], correctIndex: 0, explanation: "ADR-039: القرار يظهر فوراً في الاسترجاع. الرفض يُخفي، الاعتماد يُظهر — في نفس المعاملة." },
        { id: 14, type: "mcq", question: "ما وظيفة get_reviewer()؟", points: 2, options: ["استخراج دور reviewer من JWT (403 إن لم يوجد)", "إضافة reviewer", "حذف reviewer", "لا شيء"], correctIndex: 0, explanation: "get_reviewer يتحقق من وجود دور reviewer في JWT. يُستخدم في /review/*." },
        { id: 15, type: "mcq", question: "ما وظيفة /review/metrics؟", points: 2, options: ["إحصائيات: pending, claimed, approved, rejected, approval_rate, avg_latency, overdue", "قراءة الطابور", "إضافة عنصر", "لا شيء"], correctIndex: 0, explanation: "/review/metrics يعيد الإحصائيات. approval_rate = approved/(approved+rejected). overdue = عدد المتجاوزين SLA." },
        { id: 16, type: "mcq", question: "لماذا نُدخل 6 اقتباسات معتمدة و7 فقط؟", points: 3, options: ["لأن بذرة صغيرة للاختبار — 7 اقتباسات تكفي لاختبار المنطق، ليس للاسترجاع ذي المعنى", "لأنها كل المتاح", "لأن غيرها مرفوض", "لا سبب"], correctIndex: 0, explanation: "7 اقتباسات للاختبار. للتوسيع: 50–100 اقتباساً من أبواب متعددة (المرحلة 8+)." },
        { id: 17, type: "mcq", question: "ما مضمون ADR-038؟", points: 3, options: ["طابور المراجعة جدول أولي بحالات وSLA، لا مجرد سطر في trace", "طابور في الذاكرة", "لا طابور", "طابور في MinIO"], correctIndex: 0, explanation: "ADR-038: HITL بلا طابور = لا مسؤولية ولا قياس. طابور بحالات + SLA." },
        { id: 18, type: "mcq", question: "ما مضمون ADR-042؟", points: 3, options: ["الرفض لا يحذف النص؛ rejected يخفيه ويُبقيه للتدقيق", "الرفض يحذف النص", "الرفض يساوي الاعتماد", "لا رفض"], correctIndex: 0, explanation: "ADR-042: الشفافية العلمية تقتضي حفظ ما رُفض وسببه." },
        { id: 19, type: "mcq", question: "ما وظيفة book_lineage()؟", points: 2, options: ["يصعد من الفرع إلى الأصل: الشرح → المتن → الأصل المعتمد", "يسقط إلى الأبناء", "يعيد الكتب فقط", "لا شيء"], correctIndex: 0, explanation: "book_lineage(slug, max_depth=5): Recursive CTE يصعد من src_book_id إلى dst_book_id." },
        { id: 20, type: "mcq", question: "ما الخطوة التالية بعد المرحلة 7؟", points: 2, options: ["النشر", "المرحلة 8: Fiqh Reasoning Engine & Rubrics", "الواجهة", "الأمن"], correctIndex: 1, explanation: "بعد الرسم البياني الثلاثي وطابور المراجعة، ننتقل إلى محرك الاستدلال بعشر خطوات + Rubrics (المرحلة 8)." }
      ],

      tasks: [
        { id: "t7-1", title: "جداول جديدة", desc: "fiqh_book_relations + fiqh_quotations + human_review_queue + review_events", steps: ["commentary_models.py", "review/models.py", "create_all"], output: "الجداول جاهزة" },
        { id: "t7-2", title: "أعمدة جديدة في rag_parent_chunks", desc: "quotation_id + ref_type + review_status", steps: ["ALTER TABLE", "CREATE INDEX"], output: "الأعمدة جاهزة" },
        { id: "t7-3", title: "بذرة 7 كتب + 6 علاقات + 7 اقتباسات", desc: "data/commentary_seed.json", steps: ["books + relations + quotations", "1 معلّق (المدونة)"], output: "الملف جاهز" },
        { id: "t7-4", title: "ingest_commentary.py", desc: "تحميل كامل", steps: ["كتب + علاقات + اقتباسات + Parent/Child + embeddings"], output: "البيانات محمّلة" },
        { id: "t7-5", title: "review/service.py + router.py", desc: "enqueue, claim, decide, metrics", steps: ["service", "router", "اختبارات"], output: "الطابور يعمل" },
        { id: "t7-6", title: "book_graph.py + تحديث الاسترجاع", desc: "lineage + commentaries + WHERE approved", steps: ["book_graph", "تحديث hybrid_search"], output: "الاسترجاع يحترم review_status" }
      ]
    },

    /* ============================================================
       المرحلة 8 — Fiqh Reasoning Engine & Rubrics
       ============================================================ */
    {
      id: "phase-08",
      number: 8,
      title: "Fiqh Reasoning Engine & Rubrics",
      subtitle: "عشر خطوات موسومة + سبعة أبعاد",
      icon: "bi-lightbulb",
      status: "pending",
      prerequisites: ["phase-07"],
      duration: { quick: "4 أيام", deep: "أسبوعان", practical: "أسبوع" },
      quizTotalScore: 60,
      quizPassScore: 36,

      overview: {
        what: "محرك تحليل المسألة الفقهية بعشر خطوات موسومة بأنواعها الأربعة (quoted/analysis/inference/tarjih). Rubrics علمية بسبعة أبعاد × خمسة مستويات. محكّم من عائلة مختلفة. فصل صريح بين النص المنقول والتحليل والاستنتاج والترجيح.",
        why: "الفصل بين النقل والتحليل شرط علمي. الترجيح ليس فتوى — الآلة تعرض المواد فقط. Rubrics تشخيصية (0–4) لا ثنائية (صحيح/خطأ).",
        relation: "تلي المرحلة 7 (تستخدم الرسم والاقتباسات) وتُهيّئ للمرحلة 9 (أصول وقواعد)."
      },

      concepts: [
        { name: "الخطوات العشر", desc: "تصوير → تحرير محل النزاع → حكم → أقوال → أدلة → وجه استدلال → أصول/قواعد → ترجيح → اعتراضات → خلاصة." },
        { name: "step_type", desc: "quoted (نص منقول) / analysis (تحليل) / inference (استنتاج) / tarjih (ترجيح)." },
        { name: "Rubrics (7 أبعاد)", desc: "تصوير، فهم النص، سلامة الاستدلال، صحة التوثيق، إدراك الخلاف، أسباب الاختيار، القدرة على التطبيق." },
        { name: "5 مستويات", desc: "0 (لم يُصوّر) → 4 (تصوير تام). معايير وصفية لكل مستوى." },
        { name: "LLM-as-Judge", desc: "محكّم من عائلة مختلفة (gpt-oss:120b) — لا يقيّم النموذج نفسه." },
        { name: "ADR-043", desc: "كل خطوة تحمل step_type إلزامياً — فصل النقل من التحليل." },
        { name: "ADR-044", desc: "الترجيح لا يُنتج حكماً بل مقارنة أقوال مع authority من قاعدة البيانات." },
        { name: "ADR-045", desc: "Rubrics بـ7 أبعاد × 5 مستويات مع معايير وصفية لكل مستوى." },
        { name: "ReasoningRun/Step", desc: "تخزين كل تحليل + خطواته — لإعادة الإنتاج والاعتراض." },
        { name: "confidence", desc: "high/medium/low — تُحسب من تغطية الأدلة + اتفاق النقول + وضوح الدلالة." }
      ],

      tools: [
        { name: "FastAPI", desc: "POST /fiqh/reason + /fiqh/rubrics/grade" },
        { name: "SQLAlchemy", desc: "reasoning_runs + reasoning_steps + rubric_dimensions + rubric_assessments" },
        { name: "OpenAI-compatible", desc: "المحكّم" }
      ],

      recommendations: [
        "وسّم كل خطوة بـstep_type — لا تخلط النقل بالتحليل.",
        "الترجيح مقارنة أقوال لا حكم — لا تُسمِّ قولاً «معتمداً» إلا بـmutamad.",
        "Rubrics بمستويات وصفية (0–4) — لا تقييم ثنائي.",
        "المحكّم من عائلة مختلفة — لا تقييم ذاتي.",
        "confidence: high/medium/low — لا رقم زائف."
      ],

      steps: [
        { n: 1, title: "جداول Reasoning", detail: "reasoning_runs (issue_id, confidence, step_completion, citation_grounding), reasoning_steps" },
        { n: 2, title: "جداول Rubrics", detail: "rubric_dimensions (7), rubric_assessments" },
        { n: 3, title: "build_reasoning()", detail: "10 خطوات + step_type + confidence + step_completion + citation_grounding" },
        { n: 4, title: "بذرة RubricDimensions", detail: "data/rubric_dimensions.json — 7 أبعاد × 5 مستويات" },
        { n: 5, title: "grade_answer()", detail: "استدعاء المحكّم لكل بُعد (7 استدعاءات أو دفعة واحدة)" },
        { n: 6, title: "تخزين ReasoningRun/Step", detail: "persist_run() — كل تحليل مخزَّن" }
      ],

      examples: [
        { title: "build_reasoning — خطوة 1 (quoted)", detail: "if issue.framing: step_no=1, step_type='quoted', content=issue.framing, source_refs=[...]" },
        { title: "build_reasoning — خطوة 8 (tarjih)", detail: "if mutamad: step_type='tarjih', content='المعتمد: ... — وهذا ترجيح منقول من المصدر، لا ترجيح أنشأه المحرك'" },
        { title: "rubric_dimensions — بعد taswir", detail: "levels: 0 «لم يُصوّر المسألة»، 1 «تصوير ناقص»، 2 «صحيح في الجملة»، 3 «دقيق يستوفي معظم القيود»، 4 «تام يشمل الحدود والقيود»" }
      ],

      commonMistakes: [
        { mistake: "خلط النقل بالتحليل", fix: "step_type إلزامي: quoted/analysis/inference/tarjih" },
        { mistake: "المحرك يُصدر فتوى", fix: "الترجيح مقارنة أقوال لا حكم. لا يُسمّى معتمداً إلا بـmutamad" },
        { mistake: "تقييم ثنائي (صحيح/خطأ)", fix: "Rubrics بـ7 أبعاد × 5 مستويات (0–4)" },
        { mistake: "المحكّم هو النموذج نفسه", fix: "محكّم من عائلة مختلفة" },
        { mistake: "درجة يقين رقمية بلا معيار", fix: "high/medium/low — لا رقم" }
      ],

      kpis: [
        "POST /fiqh/reason يعيد 10 خطوات + step_type + confidence",
        "POST /fiqh/rubrics/grade يعيد 7 أبعاد × 0–4 + total_weighted",
        "step_completion = 1.0 (كل الخطوات)",
        "citation_grounding = 0.6–0.7 (6 من 10 منقولة)",
        "confidence = high (إن mutamad) أو medium"
      ],

      outputs: [
        "reasoning/models.py + engine.py (10 خطوات)",
        "rubrics/models.py + service.py (7 أبعاد)",
        "data/rubric_dimensions.json",
        "POST /fiqh/reason + POST /fiqh/rubrics/grade"
      ],

      contribution: "المرحلة تُنتج محرك الاستدلال بعشر خطوات وRubrics السبعة. تُستفاد في المرحلة 9 (تخزين + تقارير الضعف) والمرحلة 10 (التتبع) والمرحلة 11 (combined_mastery).",

      learningPaths: {
        quick: {
          title: "المسار السريع",
          duration: "4 أيام",
          focus: "تحليل + تقييم يعملان",
          content: [
            "يوم 1: جداول + build_reasoning",
            "يوم 2: بذرة RubricDimensions",
            "يوم 3: grade_answer + المحكّم",
            "يوم 4: اختبار + مراجعة"
          ],
          deliverables: ["POST /fiqh/reason يعمل", "POST /fiqh/rubrics/grade يعمل", "اجتياز الاختبار"]
        },
        deep: {
          title: "المسار المتعمق",
          duration: "أسبوعان",
          focus: "فهم كل خطوة وكل بُعد",
          content: [
            "أسبوع 1: العشر خطوات + الأنواع الأربعة",
            "أسبوع 2: Rubrics + المحكّم + المعايرة"
          ],
          deliverables: ["تقرير تحليلي", "اختبار ≥48/60"]
        },
        practical: {
          title: "المسار العملي",
          duration: "أسبوع",
          focus: "تقييم إجابات حقيقية",
          content: [
            "أيام 1-2: build_reasoning + grade_answer",
            "أيام 3-5: تقييم 10 إجابات",
            "أيام 6-7: تحليل النتائج"
          ],
          deliverables: ["تقرير Rubrics", "قرار"]
        }
      },

      quiz: [
        { id: 1, type: "mcq", question: "ما الخطوات العشر لمحرك الاستدلال؟", points: 3, options: ["تصوير → محل نزاع → حكم → أقوال → أدلة → وجه استدلال → أصول/قواعد → ترجيح → اعتراضات → خلاصة", "بحث → قراءة → كتابة", "تصميم → تنفيذ → اختبار", "جمع → تنظيف → تدريب"], correctIndex: 0, explanation: "الخطوات العشر: تصوير، تحرير محل النزاع، حكم، أقوال، أدلة، وجه استدلال، أصول/قواعد، ترجيح، اعتراضات، خلاصة." },
        { id: 2, type: "mcq", question: "ما الأنواع الأربعة للمخرجات؟", points: 2, options: ["quoted / analysis / inference / tarjih", "text / image / audio", "read / write / update", "input / output / process"], correctIndex: 0, explanation: "quoted (نص منقول)، analysis (تحليل)، inference (استنتاج)، tarjih (ترجيح)." },
        { id: 3, type: "mcq", question: "لماذا فصل النقل من التحليل؟", points: 3, options: ["لأن الخلط يُفقد التمييز بين كلام الله وكلام الآلة — شرط علمي", "لتسريع", "لتوفير المساحة", "لا سبب"], correctIndex: 0, explanation: "ADR-043: الفصل شرط علمي. بدون وسم صريح يختلط كلام الله بكلام الآلة." },
        { id: 4, type: "mcq", question: "ما وظيفة ADR-044؟", points: 3, options: ["الترجيح لا يُنتج حكماً بل مقارنة أقوال مع authority من قاعدة البيانات", "الترجيح حكم نهائي", "لا ترجيح", "الترجيح للطالب"], correctIndex: 0, explanation: "ADR-044: المحرك ليس مجتهداً. الترجيح قرار بشري، والآلة تعرض المواد فقط." },
        { id: 5, type: "mcq", question: "لماذا لا يُسمّى قول «معتمداً» إلا بـmutamad؟", points: 3, options: ["لأن «المعتمد» قرار علمي يحتاج موافقة مرجع معتمد مسجّل", "لتسريع", "لتوفير", "لا سبب"], correctIndex: 0, explanation: "المعتمد قرار بشري. الآلة لا تُصدره إلا إذا كان مسجلاً بـmutamad في قاعدة البيانات بمرجع معتمد." },
        { id: 6, type: "mcq", question: "ما وظيفة Rubrics السبعة؟", points: 2, options: ["تقييم إجابات الطلاب بأبعاد: تصوير، فهم النص، سلامة الاستدلال، توثيق، إدراك خلاف، أسباب اختيار، تطبيق", "توليد الإجابات", "تخزين البيانات", "لا شيء"], correctIndex: 0, explanation: "Rubrics: 7 أبعاد. كل بُعد 0–4. تشخيصية (تكشف أين يفشل الطالب)." },
        { id: 7, type: "mcq", question: "لماذا 5 مستويات (0–4) بدل ثنائي (صحيح/خطأ)؟", points: 3, options: ["لأن السلّم الخماسي يكشف «أين» يفشل الطالب بدل «هل» فشل", "لتسريع", "لتوفير", "لا سبب"], correctIndex: 0, explanation: "التقييم الثنائي يفقد القدرة على التشخيص. السلّم الخماسي (0–4) يكشف مستوى الإتقان." },
        { id: 8, type: "mcq", question: "ما وظيفة المحكّم (LLM-as-Judge)؟", points: 2, options: ["تقييم الإجابة على كل بُعد (0–4) مع تعليل", "توليد الإجابة", "تخزين", "لا شيء"], correctIndex: 0, explanation: "المحكّم (gpt-oss:120b من عائلة مختلفة) يقيّم إجابة الطالب على كل بُعد بـ0–4 + rationale." },
        { id: 9, type: "mcq", question: "لماذا المحكّم من عائلة مختلفة؟", points: 3, options: ["لتجنّب التقييم الذاتي الذي يُضخّم الدرجات", "لأنه أسرع", "لأنه أرخص", "لا سبب"], correctIndex: 0, explanation: "التقييم الذاتي (نفس النموذج) يُضخّم الدرجات. محكّم من عائلة مختلفة يقلل التحيز." },
        { id: 10, type: "mcq", question: "ما وظيفة confidence؟", points: 2, options: ["high/medium/low — تُحسب من تغطية الأدلة + اتفاق النقول + وضوح الدلالة", "رقم 0–100", "نص حر", "لا شيء"], correctIndex: 0, explanation: "confidence: high/medium/low. لا رقم زائف يوحي بدقة غير موجودة." },
        { id: 11, type: "mcq", question: "ما وظيفة step_completion؟", points: 2, options: ["0..1 — نسبة الخطوات الموجودة من 10", "طول النص", "عدد الكلمات", "لا شيء"], correctIndex: 0, explanation: "step_completion = |steps| / 10. 1.0 = كل الخطوات موجودة." },
        { id: 12, type: "mcq", question: "ما وظيفة citation_grounding؟", points: 2, options: ["نسبة الخطوات من نوع quoted من إجمالي الخطوات", "عدد الاستشهادات", "طول الإجابة", "لا شيء"], correctIndex: 0, explanation: "citation_grounding = |quoted steps| / |total steps|. يقيس كيف يعتمد التحليل على النقول." },
        { id: 13, type: "mcq", question: "ما وظيفة ReasoningRun/Step في قاعدة البيانات؟", points: 2, options: ["تخزين كل تحليل + خطواته لإعادة الإنتاج والاعتراض", "تخزين الإجابات", "تخزين البيانات", "لا شيء"], correctIndex: 0, explanation: "ADR-047: حفظ ReasoningRun/Step مع trace كامل قابل للتدقيق. يسمح بإعادة الإنتاج." },
        { id: 14, type: "mcq", question: "ما وظيفة build_reasoning()؟", points: 2, options: ["بناء الخطوات العشر من المسألة (استعلام عن الأحكام والأدلة والاقتباسات)", "تدريب النموذج", "نشر API", "لا شيء"], correctIndex: 0, explanation: "build_reasoning يستعلم عن Issue + Rulings + Evidences + Opinions + Quotations المعتمدة، ثم يبني 10 خطوات." },
        { id: 15, type: "mcq", question: "ما وظيفة grade_answer()؟", points: 2, options: ["تقييم إجابة الطالب بـ7 أبعاد + total_weighted", "توليد الإجابة", "تخزين", "لا شيء"], correctIndex: 0, explanation: "grade_answer يستدعي المحكّم لكل بُعد (7 استدعاءات)، يحسب total_weighted = sum(score*weight)/sum(4*weight)." },
        { id: 16, type: "mcq", question: "ما وظيفة total_weighted؟", points: 2, options: ["0..1 — مجموع مرجّح للدرجات", "عدد صحيح", "نص", "لا شيء"], correctIndex: 0, explanation: "total_weighted = sum(score_i * weight_i) / sum(4 * weight_i). قيمة في [0, 1]." },
        { id: 17, type: "mcq", question: "لماذا المُحكّم قد يخطئ؟", points: 3, options: ["لا معايرة بشرية — الدرجات قد تختلف بين تشغيلين", "لأنه بطيء", "لأنه غالٍ", "لا سبب"], correctIndex: 0, explanation: "calibrated=False افتراضياً. يجب تقييم عينة 20% بشرياً ومقارنة درجات المحكّم قبل الاعتماد." },
        { id: 18, type: "mcq", question: "ما وظيفة data/rubric_dimensions.json؟", points: 2, options: ["بذرة 7 أبعاد × 5 مستويات (بمعايير وصفية)", "ملف كود", "ملف إعداد", "ملف نموذج"], correctIndex: 0, explanation: "rubric_dimensions.json يحمل: key, name_ar, description, weight, levels (0–4)." },
        { id: 19, type: "mcq", question: "ما مضمون ADR-048؟", points: 3, options: ["لا درجة يقين رقمية بلا معيار — high/medium/low", "درجة رقمية 0–100", "لا confidence", "confidence=0"], correctIndex: 0, explanation: "ADR-048: confidence high/medium/low من تغطية الأدلة + اتفاق النقول + وضوح الدلالة." },
        { id: 20, type: "mcq", question: "ما الخطوة التالية بعد المرحلة 8؟", points: 2, options: ["النشر", "المرحلة 9: Usul & Qawaid + Persistence + LMS", "الواجهة", "الأمن"], correctIndex: 1, explanation: "بعد محرك الاستدلال وRubrics، نربط الأصول والقواعد ونخزّن الأثر ونبني LMS (المرحلة 9)." }
      ],

      tasks: [
        { id: "t8-1", title: "جداول Reasoning + Rubrics", desc: "4 جداول", steps: ["reasoning_runs + reasoning_steps", "rubric_dimensions + rubric_assessments"], output: "الجداول جاهزة" },
        { id: "t8-2", title: "build_reasoning()", desc: "10 خطوات + step_type", steps: ["استعلام عن Issue + Rulings + Evidences", "بناء 10 خطوات", "confidence + step_completion + citation_grounding"], output: "build_reasoning يعمل" },
        { id: "t8-3", title: "بذرة RubricDimensions", desc: "data/rubric_dimensions.json", steps: ["7 أبعاد × 5 مستويات", "تحميلها في القاعدة"], output: "7 أبعاد محمّلة" },
        { id: "t8-4", title: "grade_answer()", desc: "تقييم بـ7 أبعاد", steps: ["load_dimensions", "استدعاء المحكّم لكل بُعد", "total_weighted"], output: "grade_answer يعمل" },
        { id: "t8-5", title: "POST /fiqh/reason + /rubrics/grade", desc: "endpoints", steps: ["router", "اختبار"], output: "endpoints تعمل" }
      ]
    },

    /* ============================================================
       المرحلة 9 — Usul & Qawaid + Persistence + LMS
       ============================================================ */
    {
      id: "phase-09",
      number: 9,
      title: "Usul & Qawaid + Persistence + LMS",
      subtitle: "ربط الأصول والقواعد وتخزين الأثر",
      icon: "bi-bookshelf",
      status: "pending",
      prerequisites: ["phase-06", "phase-08"],
      duration: { quick: "4 أيام", deep: "أسبوعان", practical: "أسبوع" },
      quizTotalScore: 60,
      quizPassScore: 36,

      overview: {
        what: "ربط الأصول (10) والقواعد (7) بالمسائل عبر issue_usul_links (BASED_ON/DERIVED_FROM). تخزين ReasoningRun/Step. جداول LMS (students, learning_units, enrollments, submissions). weakness_reports من متوسطات Rubrics.",
        why: "إكمال الخطوة 7 من محرك الاستدلال (أصول/قواعد). تخزين الأثر لإعادة الإنتاج. تقارير ضعف تكيفية تُغذّي Learning Path Builder.",
        relation: "تلي المرحلة 6 و8 (تكمل ما بدأ) وتُهيّئ للمرحلة 10 (مسار + تكيف)."
      },

      concepts: [
        { name: "UsulPrinciple", desc: "أصل: key, name_ar, definition, rank, source_ref. 10 أصول: عمل أهل المدينة، القياس، الاستحسان، المصالح المرسلة، سد الذرائع، الاستصحاب، العرف، قول الصحابي، شرع من قبلنا، مراعاة الخلاف." },
        { name: "QawaidRule", desc: "قاعدة: key, text_ar, explanation, tier (kubra/sughra). 7 قواعد: الأمور بمقاصدها، اليقين لا يزول بالشك، الضرر يزال، المشقة تجلب التيسير، العادة محكمة، المشقة لا تبطل العبادة، المعدوم شرعاً كالمعدوم حساً." },
        { name: "IssueUsulLink", desc: "رابط بين مسألة وأصل/قاعدة: entity_type (usul/qaidah), entity_id, relation (BASED_ON/DERIVED_FROM), review_status." },
        { name: "ReasoningRun", desc: "تخزين تحليل: issue_id, confidence, step_completion, citation_grounding, trace." },
        { name: "ReasoningStep", desc: "تخزين كل خطوة: run_id, step_no, step_name, step_type, content, source_refs, confidence." },
        { name: "Student", desc: "طالب: username, display_name, level, user_id." },
        { name: "LearningUnit", desc: "وحدة تعليمية: key, title, track, order_index." },
        { name: "Enrollment", desc: "تسجيل طالب في وحدة." },
        { name: "Submission", desc: "تقديم إجابة: student_id, issue_id, unit_id, answer_text." },
        { name: "WeaknessReport", desc: "تقرير ضعف: student_id, dimension_key, avg_score, n_assessments, suggested_unit_keys." }
      ],

      tools: [
        { name: "PostgreSQL", desc: "جداول جديدة" },
        { name: "SQLAlchemy", desc: "نماذج" },
        { name: "FastAPI", desc: "endpoints" }
      ],

      recommendations: [
        "الروابط الأصولية تمرّ بطابور المراجعة (ADR-049).",
        "خزّن ReasoningRun/Step — لا إعادة حساب.",
        "تقارير الضعف تشترط ≥ 3 محاولات — متوسط محاولة واحدة ضجيج.",
        "اقتراح الدروس rule-based (خريطة _UNIT_MAP) — لا LLM.",
        "خزّن 10 أصول + 7 قواعد في البذرة — لا تبنِ الآن كل الأصول."
      ],

      steps: [
        { n: 1, title: "جداول جديدة", detail: "usul_principles, qawaid_rules, issue_usul_links, reasoning_runs, reasoning_steps, students, learning_units, enrollments, submissions, weakness_reports" },
        { n: 2, title: "بذرة 10 أصول + 7 قواعد + 3 روابط", detail: "data/usul_qawaid_seed.json" },
        { n: 3, title: "ingest_usul_qawaid.py", detail: "تحميل + enqueue للروابط المعلّقة" },
        { n: 4, title: "تحديث build_reasoning (خطوة 7)", detail: "_step7_usul_qawaid — استعلام عن الروابط المعتمدة فقط" },
        { n: 5, title: "تخزين ReasoningRun/Step", detail: "_persist_run — حفظ كل تحليل" },
        { n: 6, title: "weakness_service", detail: "compute_weaknesses — تقارير ضعف + suggested_units" },
        { n: 7, title: "GET /lms/students/{id}/weaknesses + /lms/reason/runs/{id}", detail: "endpoints" }
      ],

      examples: [
        { title: "قاعدة الأمور بمقاصدها", detail: "text_ar: «الأمور بمقاصدها»، explanation: «تعليق الأحكام بالقصد»، tier: kubra" },
        { title: "رابط أصولي", detail: "issue: فرائض الوضوء، entity: amal_ahl_al_madinah، relation: BASED_ON، note: «دخول المرفقين مبني على عمل أهل المدينة»" }
      ],

      commonMistakes: [
        { mistake: "ربط مسألة بأصل بلا review", fix: "issue_usul_links.review_status + enqueue" },
        { mistake: "إعادة حساب التحليل كل طلب", fix: "خزّن ReasoningRun/Step — استرجع لا أعد الحساب" },
        { mistake: "تقرير ضعف بمحاولة واحدة", fix: "MIN_ATTEMPTS=3 (أو 2 مع وسم «مبدئي»)" },
        { mistake: "اقتراح دروس بـLLM", fix: "rule-based (خريطة) — LLM لاحقاً" },
        { mistake: "بذرة 3 روابط فقط للاختبار", fix: "وسّع إلى 30–50 رابطاً موثقاً" }
      ],

      kpis: [
        "POST /fiqh/reason: الخطوة 7 quoted بمحتوى أصولي حقيقي",
        "GET /lms/reason/runs/{id} يعيد الخطوات المخزَّنة",
        "GET /lms/students/{id}/weaknesses يعيد أبعاداً + units مقترحة",
        "test_step7_usul_linked + test_reasoning_run_persisted"
      ],

      outputs: [
        "10 جداول جديدة",
        "data/usul_qawaid_seed.json (10 أصول + 7 قواعد + 3 روابط)",
        "ingest_usul_qawaid.py",
        "تحديث build_reasoning (_step7_usul_qawaid + _persist_run)",
        "weakness_service + endpoints"
      ],

      contribution: "المرحلة تُكمل محرك الاستدلال (خطوة 7) وتخزّن الأثر وتبني LMS. تُستفاد في المرحلة 10 (مسار + تكيف) والمرحلة 11 (combined_mastery).",

      learningPaths: {
        quick: {
          title: "المسار السريع",
          duration: "4 أيام",
          focus: "خطوة 7 + تخزين",
          content: [
            "يوم 1: جداول + بذرة",
            "يوم 2: _step7_usul_qawaid",
            "يوم 3: _persist_run",
            "يوم 4: اختبار + مراجعة"
          ],
          deliverables: ["خطوة 7 quoted", "ReasoningRun مخزّن", "اجتياز الاختبار"]
        },
        deep: {
          title: "المسار المتعمق",
          duration: "أسبوعان",
          focus: "فهم كل أصل وقاعدة + LMS",
          content: [
            "أسبوع 1: 10 أصول + 7 قواعد + روابط",
            "أسبوع 2: تخزين + weakness_reports + LMS"
          ],
          deliverables: ["تقرير تحليلي", "اختبار ≥48/60"]
        },
        practical: {
          title: "المسار العملي",
          duration: "أسبوع",
          focus: "من الأصول إلى تقارير الضعف",
          content: [
            "أيام 1-3: أصول + قواعد + روابط",
            "أيام 4-5: تخزين + استرجاع",
            "أيام 6-7: weakness_reports + اختبار"
          ],
          deliverables: ["طابور يعمل", "تقرير ضعف"]
        }
      },

      quiz: [
        { id: 1, type: "mcq", question: "ما الأصول العشرة المالكية؟", points: 3, options: ["عمل أهل المدينة، القياس، الاستحسان، المصالح المرسلة، سد الذرائع، الاستصحاب، العرف، قول الصحابي، شرع من قبلنا، مراعاة الخلاف", "القول، الفعل، التقرير", "الفرض، السنة، المندوب", "الإجماع، القياس، العرف"], correctIndex: 0, explanation: "الأصول العشرة: عمل أهل المدينة، القياس، الاستحسان، المصالح المرسلة، سد الذرائع، الاستصحاب، العرف، قول الصحابي، شرع من قبلنا، مراعاة الخلاف." },
        { id: 2, type: "mcq", question: "ما القواعد الخمس الكبرى؟", points: 2, options: ["الأمور بمقاصدها، اليقين لا يزول بالشك، الضرر يزال، المشقة تجلب التيسير، العادة محكمة", "الفرض، السنة، المندوب، المكروه، الحرام", "التوحيد، الصلاة، الزكاة، الصوم، الحج", "القياس، الإجماع، السنة، القرآن"], correctIndex: 0, explanation: "القواعد الكبرى الخمس: الأمور بمقاصدها، اليقين لا يزول بالشك، الضرر يزال، المشقة تجلب التيسير، العادة محكمة." },
        { id: 3, type: "mcq", question: "ما وظيفة issue_usul_links؟", points: 2, options: ["ربط مسألة بأصل أو قاعدة (BASED_ON/DERIVED_FROM)", "ربط كتاب بكتاب", "ربط اقتباس بكتاب", "ربط طالب بوحدة"], correctIndex: 0, explanation: "issue_usul_links: issue_id, entity_type (usul/qaidah), entity_id, relation (BASED_ON/DERIVED_FROM), review_status." },
        { id: 4, type: "mcq", question: "لماذا نمرّر الروابط الأصولية بطابور المراجعة؟", points: 3, options: ["لأن ربط مسألة بأصل ادعاء علمي يحتاج توثيقاً ومراجعة", "لتسريع", "لتوفير", "لا سبب"], correctIndex: 0, explanation: "ADR-049: ربط مسألة بأصل ادعاء علمي. لا يُقبل بلا توثيق ومراجعة. المحرك يستعلم عن approved فقط." },
        { id: 5, type: "mcq", question: "ما وظيفة _step7_usul_qawaid؟", points: 2, options: ["جلب الروابط المعتمدة فقط للمسألة، وإلا إعلان عدم الربط", "توليد الأصول", "حذف الروابط", "لا شيء"], correctIndex: 0, explanation: "_step7_usul_qawaid يجلب issue_usul_links بreview_status='approved'. إن لم توجد → خطوة analysis بثقة low." },
        { id: 6, type: "mcq", question: "ما وظيفة _persist_run؟", points: 2, options: ["حفظ ReasoningRun + ReasoningStep في قاعدة البيانات", "حذف", "قراءة", "لا شيء"], correctIndex: 0, explanation: "_persist_run يُنشئ ReasoningRun (issue_id, confidence, step_completion, citation_grounding) + ReasoningStep لكل خطوة." },
        { id: 7, type: "mcq", question: "ما وظيفة weakness_service.compute_weaknesses؟", points: 2, options: ["حساب متوسطات Rubrics للطالب + اقتراح وحدات للأبعاد الضعيفة (avg < 2.0)", "توليد Rubrics", "حذف", "لا شيء"], correctIndex: 0, explanation: "compute_weaknesses يجمع RubricAssessments للطالب، يحسب متوسطات الأبعاد، يقترح وحدات عبر _UNIT_MAP إذا avg < 2.0." },
        { id: 8, type: "mcq", question: "لماذا MIN_ATTEMPTS = 3؟", points: 3, options: ["لأن متوسط محاولة واحدة ضجيج — 3 حد أدنى إحصائي معقول", "لتسريع", "لتوفير", "لا سبب"], correctIndex: 0, explanation: "MIN_ATTEMPTS=3. متوسط محاولة واحدة لا يكفي لتقرير ضعف. 3 حد أدنى." },
        { id: 9, type: "mcq", question: "ما وظيفة _UNIT_MAP؟", points: 2, options: ["خريطة بُعد → قائمة وحدات مقترحة (rule-based)", "قائمة طلاب", "قائمة مسائل", "لا شيء"], correctIndex: 0, explanation: "_UNIT_MAP: taswir→[fiqh:masail:taswir]، fahm_nass→[fiqh:masail:fahm-nass]، salam..."] },
        { id: 10, type: "mcq", question: "لماذا rule-based للاقتراحات (لا LLM)؟", points: 3, options: ["لتجنّب توصيات غير قابلة للتفسير — LLM لاحقاً كطبقة تحسين", "لأن LLM بطيء", "لأن LLM غالٍ", "لا سبب"], correctIndex: 0, explanation: "ADR-053: rule-based. LLM يُضاف لاحقاً كطبقة تحسين لا كأساس." },
        { id: 11, type: "mcq", question: "ما وظيفة Student + LearningUnit + Enrollment؟", points: 2, options: ["جداول LMS: طالب، وحدة، تسجيل", "جداول فقهية", "جداول أمنية", "لا شيء"], correctIndex: 0, explanation: "Student + LearningUnit + Enrollment: أساس LMS. تسمح للتسجيل والتتبع." },
        { id: 12, type: "mcq", question: "ما وظيفة Submission؟", points: 2, options: ["تقديم إجابة من طالب (student_id, issue_id, unit_id, answer_text)", "حفظ النتيجة", "حذف", "لا شيء"], correctIndex: 0, explanation: "Submission: تقديم إجابة. يُربط بـRubricAssessment (submission_id)." },
        { id: 13, type: "mcq", question: "ما وظيفة WeaknessReport؟", points: 2, options: ["تقرير ضعف: student_id, dimension_key, avg_score, n_assessments, suggested_unit_keys", "تقرير Rubric", "تقرير مراجعة", "لا شيء"], correctIndex: 0, explanation: "WeaknessReport: تقرير عن بُعد ضعيف. يُولَّد عبر compute_weaknesses." },
        { id: 14, type: "mcq", question: "ما وظيفة GET /lms/reason/runs/{id}؟", points: 2, options: ["إرجاع التحليل المخزَّن كاملاً (run + steps)", "حساب جديد", "حذف", "لا شيء"], correctIndex: 0, explanation: "GET /lms/reason/runs/{id} يجلب ReasoningRun + ReasoningStep من قاعدة البيانات (لا إعادة حساب)." },
        { id: 15, type: "mcq", question: "ما وظيفة review_status في IssueUsulLink؟", points: 2, options: ["pending/approved — فقط approved يدخل build_reasoning", "لا شيء", "وزن", "رقم"], correctIndex: 0, explanation: "review_status: pending/approved. _step7_usul_qawaid يستعلم WHERE review_status = 'approved'." },
        { id: 16, type: "mcq", question: "لماذا نوسّع بذرة الروابط إلى 30–50؟", points: 3, options: ["لأن 3 روابط لا تكفي لتغطية الخطوة 7 في كل المسائل", "لتسريع", "لتوفير", "لا سبب"], correctIndex: 0, explanation: "3 روابط للاختبار. 30–50 لتغطية الخطوة 7 في مسائل متعددة (المرحلة 8+)." },
        { id: 17, type: "mcq", question: "ما مضمون ADR-050؟", points: 3, options: ["تخزين ReasoningRun/Step مع trace كامل", "لا تخزين", "تخزين مؤقت", "تخزين في MinIO"], correctIndex: 0, explanation: "ADR-050: تخزين كل تحليل. إعادة الإنتاج والاعتراض على خطوة بعينها يتطلبان حفظاً لا إعادة حساب." },
        { id: 18, type: "mcq", question: "ما مضمون ADR-051؟", points: 3, options: ["Rubrics مرتبطة بـstudent_id وunit_id لا بـissue_id فقط", "Rubrics مرتبطة بـissue_id فقط", "لا رابط", "Rubrics في الذاكرة"], correctIndex: 0, explanation: "ADR-051: تقارير الضعف تحتاج تجميعاً على مستوى الطالب والوحدة، لا المسألة المفردة." },
        { id: 19, type: "mcq", question: "ما وظيفة compute_weaknesses()؟", points: 2, options: ["يجمع RubricAssessments للطالب ويحسب متوسطات الأبعاد", "توليد Rubrics", "حذف", "لا شيء"], correctIndex: 0, explanation: "compute_weaknesses(query): يجلب assessments للطالب، يحسب agg[dim][], متوسطات، يقترح units." },
        { id: 20, type: "mcq", question: "ما الخطوة التالية بعد المرحلة 9؟", points: 2, options: ["النشر", "المرحلة 10: Learning Path + Adaptive Assessment + Supervisor", "الواجهة", "الأمن"], correctIndex: 1, explanation: "بعد ربط الأصول والقواعد وتخزين الأثر، نبني Learning Path + Adaptive Assessment + Supervisor (المرحلة 10)." }
      ],

      tasks: [
        { id: "t9-1", title: "جداول جديدة", desc: "10 جداول (usul, qawaid, links, reasoning, lms)", steps: ["usul/models.py", "lms/models.py", "create_all"], output: "الجداول جاهزة" },
        { id: "t9-2", title: "بذرة 10 أصول + 7 قواعد + 3 روابط", desc: "data/usul_qawaid_seed.json", steps: ["usul", "qawaid", "links مع review_status"], output: "الملف جاهز" },
        { id: "t9-3", title: "ingest_usul_qawaid.py", desc: "تحميل + enqueue للروابط المعلّقة", steps: ["تحميل usul/qawaid/links", "enqueue links pending"], output: "البيانات محمّلة" },
        { id: "t9-4", title: "تحديث build_reasoning (خطوة 7)", desc: "_step7_usul_qawaid", steps: ["استعلام عن links approved", "بناء المحتوى"], output: "خطوة 7 quoted" },
        { id: "t9-5", title: "_persist_run", desc: "حفظ ReasoningRun/Step", steps: ["إنشاء run", "إنشاء steps", "commit"], output: "التخزين يعمل" },
        { id: "t9-6", title: "weakness_service + endpoints", desc: "compute_weaknesses + /lms/students/{id}/weaknesses + /lms/reason/runs/{id}", steps: ["service", "router"], output: "endpoints تعمل" }
      ]
    },

    /* ============================================================
       المرحلة 10 — Learning Path + Adaptive Assessment + Supervisor
       ============================================================ */
    {
      id: "phase-10",
      number: 10,
      title: "Learning Path + Adaptive Assessment + Supervisor",
      subtitle: "DAG + BKT + لوحة مشرف",
      icon: "bi-signpost-split",
      status: "pending",
      prerequisites: ["phase-09"],
      duration: { quick: "4 أيام", deep: "أسبوعان", practical: "أسبوعان" },
      quizTotalScore: 60,
      quizPassScore: 36,

      overview: {
        what: "Learning Path Builder (DAG مع كشف دورة، Kahn topological sort، reverse closure) + نظام اختبار تكيفي (سلّم صعوبة v1، BKT مبسّط، واجهة IRT/CAT v2 جاهزة للمعايرة) + لوحة مشرف (at_risk مفسّر، bottlenecks، overview).",
        why: "المسار التعليمي يجب أن يكون محسوباً (DAG) لا ثابتاً. الاختبار تكيفي مع حالة الإتقان. لوحة المشرف تكشف الطلاب المتعثرين بأسباب مفسّرة.",
        relation: "تلي المرحلة 9 (تستخدم WeaknessReports + LMS) وتُهيّئ للمرحلة 11 (واجهة RTL)."
      },

      concepts: [
        { name: "DAG", desc: "Directed Acyclic Graph: رسم موجّه غير دوري للوحدات والمتطلبات." },
        { name: "3-color DFS", desc: "كشف الدور: أبيض (غير مُزار)، رمادي (قيد المعالجة)، أسود (انتهى). رمادي→رمادي = دورة." },
        { name: "Kahn topological sort", desc: "ترتيب الوحدات بحيث تسبق المتطلبات التابعات. indeg=0 → queue." },
        { name: "reverse_closure", desc: "جلب كل المتطلبات (المباشرة وغير المباشرة) لوحدة هدف." },
        { name: "BKT (Bayesian Knowledge Tracing)", desc: "نموذج إتقان كامن: prior → posterior بعد ملاحظة → transition." },
        { name: "Difficulty ladder", desc: "v1: easy (<0.4) / medium (<0.75) / hard (≥0.75). v2: IRT/CAT بعد معايرة." },
        { name: "IRT/CAT", desc: "Item Response Theory / Computerized Adaptive Testing. يحتاج بنك أسئلة مُعاير (a, b, c)." },
        { name: "at_risk", desc: "كشف الطلاب المتعثرين بأداء + تفاعل: انقطاع + إتقان متدنٍ + تكرار فشل." },
        { name: "bottlenecks", desc: "الوحدات ذات أقل معدل نجاح (مصدر للاختناقات)." },
        { name: "estimated_hours", desc: "تقدير خشن (1.5 ساعة/وحدة) — يُستبدل بـestimated_minutes في المرحلة 11." }
      ],

      tools: [
        { name: "PostgreSQL", desc: "جداول DAG + ItemBank + QuizAttempt + MasteryState" },
        { name: "FastAPI", desc: "/lms/path + /assessment/next + /supervisor/*" },
        { name: "mirt (اختياري)", desc: "IRT (v2) — بعد المعايرة", url: "https://mirt.readthedocs.io/" },
        { name: "adaptivetesting (اختياري)", desc: "CAT (v2) — بعد المعايرة", url: "https://adaptivetesting.readthedocs.io/" }
      ],

      recommendations: [
        "DAG بـ3-color DFS + Kahn + reverse_closure.",
        "BKT مبسّط: update_mastery(prior, correct, learn, slip, guess).",
        "v1 سلّم صعوبة — لا CAT قبل معايرة بنك الأسئلة.",
        "at_risk مفسّر (أسباب مكتوبة) — لا مصنّف صندوق أسود.",
        "استبعد attempts=0 من at_risk (جديد لا متعثر)."
      ],

      steps: [
        { n: 1, title: "جداول DAG + ItemBank + BKT", detail: "unit_prerequisites, item_bank, quiz_attempts, mastery_state" },
        { n: 2, title: "graph_engine", detail: "detect_cycle (3-color DFS), topological_sort (Kahn), reverse_closure" },
        { n: 3, title: "curriculum_seed.json", detail: "10 وحدات + 11 متطلباً (DAG)" },
        { n: 4, title: "adaptive_engine", detail: "next_difficulty, select_next_item, update_mastery (BKT)" },
        { n: 5, title: "path_service", detail: "build_path: reverse_closure → filter mastered → topological_sort" },
        { n: 6, title: "supervisor_service", detail: "overview, at_risk (reasons), bottlenecks" },
        { n: 7, title: "endpoints", detail: "GET /lms/path + POST /assessment/next + GET /supervisor/*" }
      ],

      examples: [
        { title: "update_mastery (BKT)", detail: "if correct: post = (prior*(1-slip)) / (prior*(1-slip) + (1-prior)*guess); else: post = (prior*slip) / (prior*slip + (1-prior)*(1-guess)); return post + (1-post)*learn" },
        { title: "at_risk reasons", detail: "if last_active is None or < cutoff: 'انقطاع عن التفاعل'; if avg_mastery < 0.5: 'إتقان متدنٍ'" }
      ],

      commonMistakes: [
        { mistake: "CAT قبل معايرة بنك الأسئلة", fix: "v1: سلّم صعوبة. v2: IRT/CAT بعد 100+ سؤالاً مُعايراً" },
        { mistake: "at_risk يشمل الطلاب الجدد", fix: "استبعد attempts=0" },
        { mistake: "BKT بلا معايرة", fix: "learn/slip/guess قيم افتراضية — عاير بعد 100+ محاولة" },
        { mistake: "estimated_hours ثابت", fix: "استبدل بـestimated_minutes في LearningUnit" },
        { mistake: "DAG يُبنى في كل طلب", fix: "خزّن الرسم أو استخدم materialized view" }
      ],

      kpis: [
        "GET /lms/path يعيد مساراً طوبولوجياً يتخطى المُتقن",
        "POST /assessment/next يعيد سؤالاً بصعوبة مناسبة",
        "GET /supervisor/at-risk: كل طالب مع reasons",
        "GET /supervisor/bottlenecks: الوحدات بأقل success_rate",
        "test_dag_cycle_detection + test_path_skips_mastered + test_bkt_update"
      ],

      outputs: [
        "graph_engine.py (DFS + Kahn + reverse)",
        "data/curriculum_seed.json (10 وحدات + 11 علاقة)",
        "adaptive_engine.py (BKT + ladder)",
        "path_service.py + supervisor_service.py",
        "endpoints"
      ],

      contribution: "المرحلة تُنتج Learning Path Builder + Adaptive Assessment + Supervisor Dashboard. تُستفاد في المرحلة 11 (واجهة RTL) والمرحلة 13 (الإنتاج).",

      learningPaths: {
        quick: {
          title: "المسار السريع",
          duration: "4 أيام",
          focus: "DAG + BKT + لوحة",
          content: [
            "يوم 1: DAG (DFS + Kahn)",
            "يوم 2: BKT + ladder",
            "يوم 3: path + supervisor",
            "يوم 4: اختبار"
          ],
          deliverables: ["GET /lms/path يعمل", "at_risk يعمل", "اجتياز الاختبار"]
        },
        deep: {
          title: "المسار المتعمق",
          duration: "أسبوعان",
          focus: "فهم كل خوارزمية",
          content: [
            "أسبوع 1: DFS, Kahn, reverse_closure, BKT",
            "أسبوع 2: v2 IRT/CAT + معايرة + supervisor"
          ],
          deliverables: ["تقرير تحليلي", "اختبار ≥48/60"]
        },
        practical: {
          title: "المسار العملي",
          duration: "أسبوعان",
          focus: "مسار حقيقي لطالب",
          content: [
            "أيام 1-3: DAG + مسار",
            "أيام 4-7: BKT + اختبار تكيفي",
            "أيام 8-14: supervisor + تقارير"
          ],
          deliverables: ["مسار كامل", "تقرير مشرف"]
        }
      },

      quiz: [
        { id: 1, type: "mcq", question: "ما وظيفة 3-color DFS في DAG؟", points: 2, options: ["كشف الدور (أبيض/رمادي/أسود) — رمادي→رمادي = دورة", "ترتيب الوحدات", "حساب الإتقان", "لا شيء"], correctIndex: 0, explanation: "3-color DFS: أبيض (غير مُزار)، رمادي (قيد المعالجة)، أسود (انتهى). إذا وصلنا لرمادي = دورة." },
        { id: 2, type: "mcq", question: "ما وظيفة Kahn topological sort؟", points: 2, options: ["ترتيب الوحدات بحيث تسبق المتطلبات التابعات (indeg=0 → queue)", "كشف الدور", "حساب الإتقان", "لا شيء"], correctIndex: 0, explanation: "Kahn: indeg[unit] = عدد المتطلبات. ابدأ من indeg=0. إن كان |order| != |units| → دورة." },
        { id: 3, type: "mcq", question: "ما وظيفة reverse_closure؟", points: 2, options: ["جلب كل المتطلبات (المباشرة وغير المباشرة) لوحدة هدف", "ترتيب الوحدات", "كشف الدور", "لا شيء"], correctIndex: 0, explanation: "reverse_closure(target, prereq_map): DFS عكسي. يعيد كل الوحدات التي يحتاجها الطالب للوصول إلى target." },
        { id: 4, type: "mcq", question: "ما وظيفة BKT في التكيّف؟", points: 3, options: ["نموذج إتقان كامن: prior → posterior بعد ملاحظة → transition", "ترتيب الأسئلة", "حساب الدرجات", "لا شيء"], correctIndex: 0, explanation: "BKT: prior (احتمال الإتقان) → posterior بعد ملاحظة (correct/wrong) → transition (learn)." },
        { id: 5, type: "mcq", question: "ما وظيفة update_mastery(prior, correct)؟", points: 2, options: ["تحديث احتمال الإتقان: posterior + transition (learn)", "حساب الدرجة", "ترتيب", "لا شيء"], correctIndex: 0, explanation: "update_mastery: if correct: post = (prior*(1-slip))/(prior*(1-slip)+(1-prior)*guess); else ...; return post + (1-post)*learn." },
        { id: 6, type: "mcq", question: "ما وظيفة difficulty ladder v1؟", points: 2, options: ["easy (<0.4) / medium (<0.75) / hard (≥0.75) — بدون IRT", "IRT", "CAT", "لا شيء"], correctIndex: 0, explanation: "v1: سلّم صعوبة بسيط. v2: IRT/CAT بعد معايرة بنك الأسئلة." },
        { id: 7, type: "mcq", question: "لماذا لا نستخدم IRT/CAT في البداية؟", points: 3, options: ["لأن CAT يحتاج بنك أسئلة مُعايراً (a, b, c) — إطلاقه على بنك صغير يعطي تقديرات قدرة زائفة", "لأن IRT بطيء", "لأنه غالٍ", "لا سبب"], correctIndex: 0, explanation: "ADR-055: لا CAT قبل المعايرة. v1 سلّم صعوبة؛ v2 IRT/CAT بعد 100+ سؤالاً مُعايراً." },
        { id: 8, type: "mcq", question: "ما وظيفة select_next_item(student_id, unit_id)؟", points: 2, options: ["اختيار سؤال بالصعوبة المناسبة + استبعاد آخر 5", "توليد سؤال", "حذف سؤال", "لا شيء"], correctIndex: 0, explanation: "select_next_item: يحدد target صعوبة من mastery، يستبعد آخر 5 quiz_attempts للطالب، يختار." },
        { id: 9, type: "mcq", question: "ما وظيفة at_risk()؟", points: 3, options: ["كشف الطلاب المتعثرين بأداء + تفاعل (انقطاع + إتقان متدنٍ)", "ترتيب الطلاب", "إحصائيات عامة", "لا شيء"], correctIndex: 0, explanation: "at_risk: يجمع إشارات الأداء (avg_mastery < 0.5) + التفاعل (last_active < cutoff). يعيد reasons." },
        { id: 10, type: "mcq", question: "لماذا at_risk يجب أن يكون مفسّراً؟", points: 3, options: ["لأن كشف التعثر يجب أن يُظهر «لماذا» لكل طالب (reasons)، لا صندوق أسود", "لتسريع", "لتوفير", "لا سبب"], correctIndex: 0, explanation: "كل طالب متعثر يحمل reasons (انقطاع، إتقان متدنٍ...). يسمح بتدخل موجّه." },
        { id: 11, type: "mcq", question: "ما وظيفة bottlenecks()؟", points: 2, options: ["الوحدات ذات أقل معدل نجاح (مصدر للاختناقات)", "الطلاب المتعثرون", "الإحصائيات العامة", "لا شيء"], correctIndex: 0, explanation: "bottlenecks: GROUP BY unit_id، success_rate، HAVING count >= 20، ORDER BY success ASC." },
        { id: 12, type: "mcq", question: "ما وظيفة /supervisor/overview؟", points: 2, options: ["إحصائيات: total_students, active_14d, avg_mastery", "كشف تعثر", "اختناقات", "لا شيء"], correctIndex: 0, explanation: "/supervisor/overview: 3 مقاييس. مفيد للوحة المشرف." },
        { id: 13, type: "mcq", question: "ما وظيفة /lms/path؟", points: 2, options: ["مسار تعليمي طوبولوجي نحو وحدة هدف (يتخطى المُتقن)", "مسار الطالب", "إحصائيات", "لا شيء"], correctIndex: 0, explanation: "/lms/path?student_id=X&target_unit=usul:qiyas: reverse_closure → filter mastered → topological_sort." },
        { id: 14, type: "mcq", question: "لماذا reverse_closure يعيد مجموعة (لا ترتيب)؟", points: 3, options: ["لأن الترتيب يأتي من topological_sort على المجموعة الفرعية — يعيد المجموعة كفكرة", "لأنه أسرع", "لأنه أبسط", "لا سبب"], correctIndex: 0, explanation: "reverse_closure يعيد مجموعة. topological_sort على (remaining) يعطي الترتيب." },
        { id: 15, type: "mcq", question: "ما وظيفة topological_sort إذا كان الرسم فيه دورة؟", points: 2, options: ["يرمي CycleError", "يعيد empty", "يعيد original", "لا شيء"], correctIndex: 0, explanation: "Kahn: |order| != |units| → CycleError. كشف الدورة قبل الحفظ." },
        { id: 16, type: "mcq", question: "ما وظيفة estimated_hours؟", points: 2, options: ["تقدير خشن (1.5 ساعة/وحدة) — يُستبدل بـestimated_minutes في المرحلة 11", "عدد دقيق", "ثابت", "لا شيء"], correctIndex: 0, explanation: "estimated_hours=1.5 (تقدير خشن). استبدله بحقل estimated_minutes في LearningUnit." },
        { id: 17, type: "mcq", question: "ما وظيفة AT-RISK cutoff=14 days؟", points: 3, options: ["اعتبار الطالب منقطعاً إن لم يتفاعل 14 يوماً", "14 ساعة", "14 دقيقة", "لا شيء"], correctIndex: 0, explanation: "at_risk(days_inactive=14): cutoff = now - 14 days. الطالب الذي لم يتفاعل بعدها = «انقطاع»." },
        { id: 18, type: "mcq", question: "ما وظيفة MIN_ATTEMPTS في weakness_report (من المرحلة 9)؟", points: 2, options: ["الحد الأدنى للمحاولات (3) لحساب تقرير ضعف", "الحد الأقصى", "عدد الأبعاد", "لا شيء"], correctIndex: 0, explanation: "MIN_ATTEMPTS=3: تقارير الضعف تحتاج 3 محاولات على الأقل. متوسط محاولة واحدة ضجيج." },
        { id: 19, type: "mcq", question: "ما مضمون ADR-054؟", points: 3, options: ["فتح الوحدة التابعة يتطلب إتقان كل المتطلبات المباشرة (min_mastery)", "فتح أي وحدة", "لا قيود", "فتح بمشاهدة درس"], correctIndex: 0, explanation: "ADR-054: فتح الوحدة التابعة يتطلب إتقان كل المتطلبات المباشرة. لا يُفتح بمشاهدة درس." },
        { id: 20, type: "mcq", question: "ما الخطوة التالية بعد المرحلة 10؟", points: 2, options: ["النشر", "المرحلة 11: Frontend RTL + React Flow + Combined Mastery", "الواجهة", "الأمن"], correctIndex: 1, explanation: "بعد DAG + BKT + Supervisor، نبني الواجهة العربية RTL + React Flow + combined_mastery (المرحلة 11)." }
      ],

      tasks: [
        { id: "t10-1", title: "جداول DAG + BKT + ItemBank", desc: "unit_prerequisites + item_bank + quiz_attempts + mastery_state", steps: ["models", "create_all"], output: "الجداول جاهزة" },
        { id: "t10-2", title: "graph_engine", desc: "detect_cycle + topological_sort + reverse_closure", steps: ["3-color DFS", "Kahn", "reverse"], output: "graph_engine.py" },
        { id: "t10-3", title: "curriculum_seed.json", desc: "10 وحدات + 11 متطلباً", steps: ["units", "prerequisites"], output: "الملف جاهز" },
        { id: "t10-4", title: "adaptive_engine", desc: "next_difficulty + select_next_item + update_mastery", steps: ["ladder v1", "BKT", "select"], output: "adaptive_engine.py" },
        { id: "t10-5", title: "path_service + supervisor_service", desc: "build_path + at_risk + bottlenecks", steps: ["build_path", "at_risk مفسّر", "bottlenecks"], output: "services جاهزة" },
        { id: "t10-6", title: "endpoints", desc: "/lms/path + /assessment/next + /supervisor/*", steps: ["router", "اختبار"], output: "endpoints تعمل" }
      ]
    },

    /* ============================================================
       المرحلة 11 — Frontend RTL + React Flow + Combined Mastery
       ============================================================ */
    {
      id: "phase-11",
      number: 11,
      title: "Frontend RTL + React Flow + Combined Mastery",
      subtitle: "واجهة عربية وإتقان مركّب",
      icon: "bi-window",
      status: "pending",
      prerequisites: ["phase-10"],
      duration: { quick: "4 أيام", deep: "أسبوعان", practical: "أسبوعان" },
      quizTotalScore: 60,
      quizPassScore: 36,

      overview: {
        what: "Next.js App Router + Tailwind v4 (logical properties) + @xyflow/react (DAG تفاعلي) + combined_mastery = 0.5 quiz + 0.5 rubric. لوحة مشرف مرئية. اختبار ثابت يمنع الفئات الفيزيائية. صفحة دخول RTL.",
        why: "الإتقان لم يعد من الاختبار فقط. الواجهة RTL بخصائص منطقية (لا ml-/mr-). React Flow لرسم DAG. combined_mastery يجمع الاختبار وRubrics.",
        relation: "تلي المرحلة 10 (تستخدم /lms/curriculum/graph + /quiz/submit) وتُهيّئ للمرحلة 12 (Auth + RBAC)."
      },

      concepts: [
        { name: "Next.js App Router", desc: "app/layout.tsx يملك <html lang='ar' dir='rtl'>. RTL على الخادم لا في useEffect." },
        { name: "Tailwind logical properties", desc: "ms-/me-/ps-/pe-/start-/end-/text-start/ — بدل ml-/mr-/pr-/pl-/text-left." },
        { name: "React Flow", desc: "@xyflow/react — عقد مخصّصة + Background + Controls + MiniMap." },
        { name: "UnitNode", desc: "عقدة مخصّصة تعرض الحالة (mastered/in_progress/locked/available) + mastery + progress bar." },
        { name: "combined_mastery", desc: "0.5 × quiz + 0.5 × rubric (أو quiz فقط إن لم توجد rubric). weights في env." },
        { name: "خط عربي", desc: "IBM Plex Sans Arabic / Noto Kufi. line-height أعلى للعربية. لا letter-spacing." },
        { name: "RTL numerals", desc: "أرقام لاتينية داخل نص عربي تُغلَّف بـ<span dir='ltr'>." },
        { name: "static test", desc: "فحص ثابت يمنع الفئات الفيزيائية (ml-, mr-, text-left...)." },
        { name: "ICS (Inline CSS)", desc: "CSS مضمّن لضمان RTL عند تعذّر تحميل CSS." },
        { name: "useSession", desc: "لاحقاً (المرحلة 12): جلب /auth/me وتحديد student_id." }
      ],

      tools: [
        { name: "Next.js", desc: "App Router", url: "https://nextjs.org/" },
        { name: "Tailwind CSS v4", desc: "logical properties", url: "https://tailwindcss.com/" },
        { name: "@xyflow/react", desc: "React Flow", url: "https://reactflow.dev/" },
        { name: "next/font", desc: "تحميل الخط العربي" },
        { name: "TanStack Query (اختياري)", desc: "تخزين مؤقت" }
      ],

      recommendations: [
        "RTL بـlogical properties (ms-/me-/start-/end-) — لا ml-/mr-/text-left.",
        "اتجاه الصفحة على الخادم (layout.tsx) — لا useEffect.",
        "React Flow لـDAG، D3 للتحليلات الإحصائية فقط.",
        "combined_mastery = 0.5 quiz + 0.5 rubric (وزنان في env).",
        "اختبار ثابت يمنع الفئات الفيزيائية — يمنع عودة الأخطاء."
      ],

      steps: [
        { n: 1, title: "إعداد RTL في layout.tsx", detail: "<html lang='ar' dir='rtl'>. الخط العربي. line-height أعلى. لا letter-spacing." },
        { n: 2, title: "UnitNode مخصّص", detail: "4 حالات بألوان: mastered (أخضر)، in_progress (أصفر)، locked (رمادي)، available (أزرق)." },
        { n: 3, title: "صفحة /learning-path", detail: "fetch /api/lms/curriculum/graph?student_id=1، ReactFlow مع nodeTypes={{unit: UnitNode}}, Background, Controls, MiniMap." },
        { n: 4, title: "GET /lms/curriculum/graph", detail: "backend: وحدات + حالات (mastered/in_progress/locked/available) + حواف." },
        { n: 5, title: "combined_mastery", detail: "W_QUIZ=0.5, W_RUBRIC=0.5 (env). rubric_mastery من RubricAssessments." },
        { n: 6, title: "POST /quiz/submit", detail: "يُحدّث MasteryState (BKT) ويُعيد combined_mastery." },
        { n: 7, title: "لوحة المشرف", detail: "/supervisor — overview + atRisk (بطاقات + جدول)." },
        { n: 8, title: "اختبار ثابت RTL", detail: "rtl-physical-classes.test.ts: منع ml-/mr-/text-left/rounded-l." }
      ],

      examples: [
        { title: "layout.tsx", detail: "export default function RootLayout({children}) { return (<html lang='ar' dir='rtl'><body className='min-h-screen...'>{children}</body></html>) }" },
        { title: "UnitNode", detail: "COLORS = {mastered: 'border-emerald-500 bg-emerald-50', in_progress: 'border-amber-500 bg-amber-50', locked: 'border-slate-300 bg-slate-100', available: 'border-blue-500 bg-blue-50'}" },
        { title: "combined_mastery", detail: "if rubric is None: combined = quiz; basis='quiz_only'; else: combined = 0.5*quiz + 0.5*rubric; basis='combined'" }
      ],

      commonMistakes: [
        { mistake: "استخدام ml-/mr-/text-left", fix: "استخدم ms-/me-/start-/end-/text-start" },
        { mistake: "RTL في useEffect", fix: "على الخادم (layout.tsx) — تجنّب FOUC" },
        { mistake: "letter-spacing على النص العربي", fix: "letter-spacing: 0 — يفصل الحروف الموصولة" },
        { mistake: "خط عربي بارتفاع سطر إنجليزي", fix: "line-height 1.8 للعربية" },
        { mistake: "combined_mastery من مصدر واحد", fix: "0.5 quiz + 0.5 rubric (أو quiz فقط مع وسم basis)" }
      ],

      kpis: [
        "/learning-path يعرض 10 عقد بألوان حسب الحالة",
        "GET /lms/curriculum/graph يعيد حواف مطابقة للـDAG",
        "POST /quiz/submit يعيد basis='combined' إن وُجدت rubric",
        "/supervisor يعرض الإتمام والمتعثرين",
        "rtl-physical-classes.test.ts يمنع الفئات الفيزيائية"
      ],

      outputs: [
        "app/layout.tsx + globals.css (RTL + خط عربي)",
        "components/UnitNode.tsx",
        "app/learning-path/page.tsx (React Flow)",
        "app/supervisor/page.tsx",
        "mastery_service.py (combined_mastery)",
        "GET /lms/curriculum/graph + POST /quiz/submit",
        "tests/rtl-physical-classes.test.ts"
      ],

      contribution: "المرحلة تُنتج واجهة RTL + React Flow + combined_mastery + لوحة مشرف مرئية. تُستفاد في المرحلة 12 (Auth + RBAC) والمرحلة 13 (الإنتاج).",

      learningPaths: {
        quick: {
          title: "المسار السريع",
          duration: "4 أيام",
          focus: "واجهة + combined_mastery",
          content: [
            "يوم 1: layout + RTL + unit node",
            "يوم 2: /learning-path (React Flow)",
            "يوم 3: combined_mastery + /quiz/submit",
            "يوم 4: /supervisor + اختبار"
          ],
          deliverables: ["/learning-path يعمل", "combined_mastery يعمل", "اجتياز الاختبار"]
        },
        deep: {
          title: "المسار المتعمق",
          duration: "أسبوعان",
          focus: "فهم RTL + React Flow + combined",
          content: [
            "أسبوع 1: RTL + Tailwind logical properties + React Flow",
            "أسبوع 2: combined_mastery + supervisor + اختبار"
          ],
          deliverables: ["تقرير تحليلي", "اختبار ≥48/60"]
        },
        practical: {
          title: "المسار العملي",
          duration: "أسبوعان",
          focus: "واجهة كاملة",
          content: [
            "أيام 1-3: RTL + React Flow",
            "أيام 4-7: combined_mastery + supervisor",
            "أيام 8-14: اختبارات + مراجعة"
          ],
          deliverables: ["واجهة تعمل", "تقرير"]
        }
      },

      quiz: [
        { id: 1, type: "mcq", question: "ما وظيفة layout.tsx؟", points: 2, options: ["يملك <html lang='ar' dir='rtl'>. RTL على الخادم لا في useEffect.", "تخطيط الصفحة فقط", "لا شيء", "الوسوم"], correctIndex: 0, explanation: "layout.tsx يملك <html lang='ar' dir='rtl'>. RTL على الخادم — تجنّب FOUC." },
        { id: 2, type: "mcq", question: "ما الفرق بين ml-4 وms-4؟", points: 2, options: ["ml-4 فيزيائي (يسار)، ms-4 منطقي (بداية) — يتبدّل في RTL", "لا فرق", "ms-4 فيزيائي", "ml-4 منطقي"], correctIndex: 0, explanation: "ml-4 (margin-left) فيزيائي. ms-4 (margin-inline-start) منطقي — يتبدّل في RTL." },
        { id: 3, type: "mcq", question: "لماذا لا نستخدم letter-spacing على النص العربي؟", points: 3, options: ["لأن letter-spacing يفصل الحروف الموصولة ويُفسد الكلمة", "لأنه غير مدعوم", "لأنه بطيء", "لا سبب"], correctIndex: 0, explanation: "letter-spacing يفصل الحروف العربية الموصولة. عيّن letter-spacing: 0." },
        { id: 4, type: "mcq", question: "ما وظيفة React Flow؟", points: 2, options: ["رسم DAG تفاعلي بعقد مخصّصة + Background + Controls + MiniMap", "رسم إحصائي", "لا شيء", "شبكة عصبية"], correctIndex: 0, explanation: "@xyflow/react: رسم DAG. Controls للتحكم، MiniMap للتنقل، Background للخلفية." },
        { id: 5, type: "mcq", question: "ما وظيفة UnitNode؟", points: 2, options: ["عقدة مخصّصة تعرض حالة الوحدة (mastered/in_progress/locked/available) + mastery + progress bar", "عقدة افتراضية", "لا شيء", "قالب"], correctIndex: 0, explanation: "UnitNode: COLORS بألوان حسب الحالة، Handle للـedges، progress bar." },
        { id: 6, type: "mcq", question: "ما وظيفة combined_mastery؟", points: 2, options: ["0.5 quiz + 0.5 rubric — (أو quiz فقط إن لم توجد rubric)", "average", "max", "لا شيء"], correctIndex: 0, explanation: "combined_mastery: W_QUIZ=0.5، W_RUBRIC=0.5 (env). إذا rubric None → quiz_only." },
        { id: 7, type: "mcq", question: "لماذا combined_mastery؟", points: 3, options: ["لأن Rubrics تقيس مهارة لا يحملها اختبار اختيار من متعدد", "لتسريع", "لتوفير", "لا سبب"], correctIndex: 0, explanation: "ADR-062: Rubrics تقيس مهارة لا يحملها اختبار اختيار من متعدد. الوزن قابل للمعايرة." },
        { id: 8, type: "mcq", question: "ما وظيفة GET /lms/curriculum/graph؟", points: 2, options: ["يعيد وحدات + حالات (mastered/in_progress/locked/available) + حواف", "مسار", "إحصائيات", "لا شيء"], correctIndex: 0, explanation: "GET /lms/curriculum/graph: units (key, title, track, mastery, state) + edges (source, target)." },
        { id: 9, type: "mcq", question: "ما وظيفة locked state في graph؟", points: 3, options: ["الوحدة مقفلة إن لم تُتقن متطلباتها (min_mastery)", "لا شيء", "وزن", "رقم"], correctIndex: 0, explanation: "locked: any(m_by_unit[req] < 0.8 for req in prereqs). available: لا prereqs أو كلها مُتقنة." },
        { id: 10, type: "mcq", question: "ما وظيفة POST /quiz/submit؟", points: 2, options: ["يُحدّث MasteryState (BKT) ويُعيد combined_mastery", "تسجيل الدخول", "قراءة", "لا شيء"], correctIndex: 0, explanation: "POST /quiz/submit: insert QuizAttempt → update mastery بـBKT → combined_mastery." },
        { id: 11, type: "mcq", question: "ما وظيفة rtl-physical-classes.test.ts؟", points: 3, options: ["فحص ثابت يمنع الفئات الفيزيائية (ml-/mr-/pl-/pr-/text-left/right)", "اختبار وحدة", "اختبار تكامل", "لا شيء"], correctIndex: 0, explanation: "الفحص الثابت يمنع عودة ml-4/text-left مع كل تعديل. يفحص components/." },
        { id: 12, type: "mcq", question: "ما وظيفة ReactFlow's MiniMap؟", points: 2, options: ["خريطة مصغّرة للتنقل + pannable + zoomable", "لا شيء", "قائمة", "لا شيء"], correctIndex: 0, explanation: "MiniMap: pannable, zoomable. تُظهر نظرة عامة على الرسم." },
        { id: 13, type: "mcq", question: "ما وظيفة fitView prop؟", points: 2, options: ["ملاءمة الرسم في النافذة تلقائياً", "إلغاء الرسم", "تصغير", "لا شيء"], correctIndex: 0, explanation: "fitView يضبط zoom/pan ليُظهر كل العقد." },
        { id: 14, type: "mcq", question: "ما وظيفة App.escapeHtml؟", points: 2, options: ["تهريب HTML (& < > \" ') لمنع XSS", "ترجمة", "تلخيص", "لا شيء"], correctIndex: 0, explanation: "escapeHtml يُهرّب الأحرف الخاصة. لا يُدخل HTML من مصدر غير موثوق." },
        { id: 15, type: "mcq", question: "لماذا نستخدم useMemo مع graph؟", points: 3, options: ["لتجنّب إعادة حساب nodes/edges في كل render — يقلل زمن الأداء", "لا شيء", "تشفير", "لا شيء"], correctIndex: 0, explanation: "useMemo يحسب nodes/edges مرة واحدة حسب graph. يمنع re-renders." },
        { id: 16, type: "mcq", question: "ما مضمون ADR-060؟", points: 3, options: ["RTL بـlogical properties حصراً؛ منع الفئات الفيزيائية", "RTL بـflex-row-reverse", "لا RTL", "RTL في JS"], correctIndex: 0, explanation: "ADR-060: ms-/me-/start-/end-. منع ml-/mr-/text-left. اختبار ثابت يمنع." },
        { id: 17, type: "mcq", question: "ما مضمون ADR-061؟", points: 3, options: ["React Flow لـDAG الوحدات، D3 للتحليلات الإحصائية فقط", "D3 فقط", "لا رسم", "Canvas"], correctIndex: 0, explanation: "ADR-061: React Flow يوفر عقداً مخصّصة + MiniMap. D3 أدنى مستوى ويحتاج بناء تفاعلية من الصفر." },
        { id: 18, type: "mcq", question: "ما مضمون ADR-065؟", points: 3, options: ["اتجاه الصفحة يُحسب على الخادم من الـlocale، لا في useEffect", "useEffect", "لا اتجاه", "في CSS"], correctIndex: 0, explanation: "ADR-065: RTL على الخادم. تجنّب FOUC واختلاف SSR/CSR." },
        { id: 19, type: "mcq", question: "ما وظيفة /supervisor/page.tsx؟", points: 2, options: ["لوحة مشرف: overview (3 بطاقات) + atRisk (قائمة)", "واجهة طالب", "لوحة فقهية", "لا شيء"], correctIndex: 0, explanation: "/supervisor: fetch /supervisor/overview + /supervisor/at-risk. يعرض بطاقات + قائمة بأسباب." },
        { id: 20, type: "mcq", question: "ما الخطوة التالية بعد المرحلة 11؟", points: 2, options: ["النشر", "المرحلة 12: Auth + RBAC + API Integration", "الواجهة", "الأمن فقط"], correctIndex: 1, explanation: "بعد الواجهة + combined_mastery، ننتقل إلى المصادقة والأدوار (المرحلة 12)." }
      ],

      tasks: [
        { id: "t11-1", title: "إعداد RTL + الخط", desc: "layout.tsx + globals.css", steps: ["<html lang='ar' dir='rtl'>", "خط IBM Plex Sans Arabic", "letter-spacing: 0"], output: "RTL + خط جاهز" },
        { id: "t11-2", title: "UnitNode مخصّص", desc: "4 حالات بألوان + Handle", steps: ["COLORS", "Handle", "progress bar"], output: "UnitNode.tsx" },
        { id: "t11-3", title: "/learning-path", desc: "React Flow DAG", steps: ["fetch /lms/curriculum/graph", "nodeTypes={{unit: UnitNode}}", "Background + Controls + MiniMap"], output: "صفحة تعمل" },
        { id: "t11-4", title: "GET /lms/curriculum/graph + combined_mastery", desc: "backend", steps: ["curriculum_graph endpoint", "combined_mastery service", "POST /quiz/submit"], output: "backend يعمل" },
        { id: "t11-5", title: "/supervisor", desc: "لوحة مشرف مرئية", steps: ["overview + atRisk", "بطاقات + قائمة"], output: "صفحة تعمل" },
        { id: "t11-6", title: "rtl-physical-classes.test.ts", desc: "فحص ثابت", steps: ["read components/", "regex الفئات الفيزيائية"], output: "فحص يعمل" }
      ]
    },

    /* ============================================================
       المرحلة 12 — Auth + RBAC + API Integration
       ============================================================ */
    {
      id: "phase-12",
      number: 12,
      title: "Auth + RBAC + API Integration",
      subtitle: "مصادقة وأدوار وCSRF",
      icon: "bi-shield-lock",
      status: "pending",
      prerequisites: ["phase-11"],
      duration: { quick: "4 أيام", deep: "أسبوعان", practical: "أسبوعان" },
      quizTotalScore: 60,
      quizPassScore: 36,

      overview: {
        what: "مصادقة كاملة: JWT HS256 (30 دقيقة) بـaud/iss/tv + refresh opaque متناوب مع family_id وكشف إعادة الاستخدام + CSRF double-submit + RBAC resource:action + قفل 5/15 + سجل تدقيق. Route Handler للكوكيز + proxy.ts تفاؤلي + صفحة دخول RTL.",
        why: "إغلاق الفجوة الأمنية + حد حقيقي في الخادم (لا middleware فقط). إبطال فوري للجلسات عند تغيير الدور/تسجيل الخروج الشامل.",
        relation: "تلي المرحلة 11 (تحمي الواجهة) وتُهيّئ للمرحلة 13 (الإنتاج)."
      },

      concepts: [
        { name: "JWT (HS256)", desc: "Access token: sub, roles, tv (token_version), aud, iss, iat, exp, jti. 30 دقيقة. الخوارزمية مثبّتة." },
        { name: "Refresh opaque", desc: "توكن عشوائي (secrets.token_urlsafe(48)). لا JWT. hash في القاعدة. متناوب مع family_id." },
        { name: "family_id + reuse detection", desc: "إعادة استخدام رمز سبق تدويره تُبطل العائلة كلها. with_for_update() للتزامن." },
        { name: "CSRF double-submit", desc: "كوكي csrf_token + ترويسة X-CSRF-Token. متساويان. لا يُتخطى إلا لـBearer." },
        { name: "RBAC", desc: "Resource:action. require_permission(perm). دور له permissions. admin → '*'." },
        { name: "Roles + Inheritance", desc: "admin > supervisor > instructor/reviewer > student. rank + inherit." },
        { name: "Lock account", desc: "5 محاولات فاشلة → قفل 15 دقيقة." },
        { name: "AuditLog", desc: "login, login_failed, logout, refresh_reuse_detected, logout_all. actor, action, ip, ua, detail." },
        { name: "Route Handler", desc: "app/api/auth/[...path]/route.ts — يمرّر Set-Cookie. BACKEND_ORIGIN وقت التشغيل." },
        { name: "proxy.ts / middleware.ts", desc: "توجيه تفاؤلي فقط — لا حد أمني. CVE-2025-29927." },
        { name: "DAL (lib/auth.ts)", desc: "requireUser — التحقق الحقيقي عبر /auth/me + redirect." },
        { name: "Tab lock", desc: "navigator.locks — تجديد refresh متزامن يبدو كإعادة استخدام. Lock عبر التبويبات." }
      ],

      tools: [
        { name: "python-jose", desc: "JWT" },
        { name: "passlib (argon2)", desc: "تشفير كلمات المرور" },
        { name: "FastAPI", desc: "endpoints + dependencies" },
        { name: "Next.js Route Handler", desc: "API proxy للكوكيز" },
        { name: "cookie (Next)", desc: "قراءة الكوكيز" }
      ],

      recommendations: [
        "JWT بـaud/iss/tv — لا تقبل alg=none أو audience مختلفة.",
        "refresh opaque متناوب + كشف إعادة استخدام + إبطال العائلة.",
        "CSRF double-submit للطلبات المغيّرة المصادَقة بالكوكي.",
        "RBAC طبقي (dependencies) + صلاحيات resource:action.",
        "proxy.ts تفاؤلي فقط — الفحص الحقيقي في الخادم + DAL.",
        "قفل التجديد عبر التبويبات — navigator.locks."
      ],

      steps: [
        { n: 1, title: "نماذج Auth", detail: "User, Role, Permission, RefreshSession, AuditLog" },
        { n: 2, title: "security.py", detail: "hash_password, verify_password, create_access_token, decode_access_token (alg/aud/iss)" },
        { n: 3, title: "session_service.py", detail: "login (lockout), rotate (reuse detection), logout, logout_all, revoke_family" },
        { n: 4, title: "deps.py", detail: "get_current_user, require_permission, require_csrf" },
        { n: 5, title: "router.py", detail: "register, login, refresh, logout, logout-all, me + كوكيز" },
        { n: 6, title: "seed_auth.py", detail: "9 صلاحيات + 5 أدوار + وراثة + admin (env)" },
        { n: 7, title: "الواجهة", detail: "Route Handler + next.config rewrites + lib/auth.ts DAL + proxy.ts + login page" },
        { n: 8, title: "اختبارات", detail: "test_refresh_rotation_reuse + test_jwt_validation + test_rbac + test_csrf + test_lockout" }
      ],

      examples: [
        { title: "decode_access_token", detail: "jwt.decode(token, SECRET, algorithms=[ALGORITHM], audience=AUDIENCE, issuer=ISSUER)" },
        { title: "refresh rotate", detail: "sess = select(RefreshSession).where(token_hash==h).with_for_update(); if sess.revoked_at: revoke_family(reuse_detected); raise; new session with same family_id." },
        { title: "CSRF check", detail: "cookie = request.cookies.get('csrf_token'); header = request.headers.get('x-csrf-token'); secrets.compare_digest(cookie, header)" },
        { title: "Route Handler", detail: "async function forward(req, ctx) { const target = `${BACKEND}/auth/${path.join('/')}${search}`; ... }" }
      ],

      commonMistakes: [
        { mistake: "jwt.decode بلا algorithms", fix: "حدّد algorithms=[ALGORITHM] — يمنع alg=none" },
        { mistake: "refresh JWT طويل العمر", fix: "opaque + rotation + reuse detection" },
        { mistake: "اعتماد middleware كحد أمني", fix: "DAL + FastAPI. middleware تفاؤلي فقط (CVE-2025-29927)" },
        { mistake: "لا CSRF", fix: "double-submit cookie + header" },
        { mistake: "student_id من body", fix: "من user.student_id (JWT)" },
        { mistake: "تسجيل الخروج لا يُبطل الجلسات", fix: "logout-all: token_version++" }
      ],

      kpis: [
        "POST /auth/login يعيد 200 + 3 كوكيز + csrf_token",
        "GET /auth/me يعيد roles + permissions + student_id",
        "POST /auth/refresh يُدوّر؛ إعادة استخدام القديم → 401 + family revoked",
        "طالب يطلب /review/queue → 403",
        "POST /quiz/submit بلا CSRF → 403؛ بها → 200"
      ],

      outputs: [
        "backend: auth/models, security, session_service, deps, router",
        "seed_auth.py (9 صلاحيات + 5 أدوار)",
        "frontend: route handler, next.config rewrites, lib/auth.ts, proxy.ts, login page",
        "اختبارات (5)"
      ],

      contribution: "المرحلة تُنتج نظام مصادقة وأدوار كامل + حد أمني حقيقي. تُستفاد في المرحلة 13 (الإنتاج) وكل ما بعدها.",

      learningPaths: {
        quick: {
          title: "المسار السريع",
          duration: "4 أيام",
          focus: "login + refresh + RBAC",
          content: [
            "يوم 1: security.py + session_service",
            "يوم 2: deps + router",
            "يوم 3: seed_auth + اختبار",
            "يوم 4: الواجهة (Route Handler + login page)"
          ],
          deliverables: ["login + refresh + CSRF", "RBAC يعمل", "اجتياز الاختبار"]
        },
        deep: {
          title: "المسار المتعمق",
          duration: "أسبوعان",
          focus: "فهم كل ثغرة وكل حماية",
          content: [
            "أسبوع 1: JWT + refresh rotation + reuse detection",
            "أسبوع 2: CSRF + RBAC + DAL + tab lock"
          ],
          deliverables: ["تقرير تحليلي", "اختبار ≥48/60"]
        },
        practical: {
          title: "المسار العملي",
          duration: "أسبوعان",
          focus: "نظام مصادقة على خدمة حقيقية",
          content: [
            "أيام 1-3: backend auth",
            "أيام 4-7: frontend + DAL",
            "أيام 8-14: اختبارات + معالجة ثغرات"
          ],
          deliverables: ["نظام مصادقة كامل", "تقرير أمني"]
        }
      },

      quiz: [
        { id: 1, type: "mcq", question: "لماذا JWT قصير العمر (30 دقيقة)؟", points: 2, options: ["لتقليل نافذة إساءة الاستخدام إن سُرِّب", "لتسريع", "لتوفير", "لا سبب"], correctIndex: 0, explanation: "Access JWT 30 دقيقة. Refresh opaque متناوب. نافذة إساءة الاستخدام 30 دقيقة لا سنة." },
        { id: 2, type: "mcq", question: "ما وظيفة token_version (tv)؟", points: 3, options: ["إبطال كل access tokens فوراً عند logout-all (tv غير مطابق → 401)", "رقم إصدار", "لا شيء", "وزن"], correctIndex: 0, explanation: "tv في JWT. عند logout-all: user.token_version += 1. الرموز القديمة tv != token_version → 401." },
        { id: 3, type: "mcq", question: "لماذا refresh opaque لا JWT؟", points: 3, options: ["لأن JWT بلا تدوير ولا قائمة إبطال = access token طويل العمر", "لأنه أسرع", "لأنه أرخص", "لا سبب"], correctIndex: 0, explanation: "ADR-067: refresh JWT طويل العمر = access token بلا إبطال. opaque + hash في القاعدة يسمح بالإبطال." },
        { id: 4, type: "mcq", question: "ما وظيفة family_id + reuse detection؟", points: 3, options: ["إعادة استخدام رمز سبق تدويره تُبطل العائلة كلها", "تشفير", "ترتيب", "لا شيء"], correctIndex: 0, explanation: "عائلة الرموز. إعادة استخدام رمز قديم = سرقة محتملة → إبطال كل جلسات العائلة." },
        { id: 5, type: "mcq", question: "لماذا with_for_update() في rotate؟", points: 3, options: ["لقفل صف الجلسة — طلبان متزامنان لا يُنتجان جلستين من رمز واحد", "لتسريع", "لا شيء", "تشفير"], correctIndex: 0, explanation: "with_for_update() يقفل الصف. التناوب كاتب واحد — يمنع السباق." },
        { id: 6, type: "mcq", question: "ما وظيفة CSRF double-submit؟", points: 2, options: ["كوكي csrf_token + ترويسة X-CSRF-Token متساويان — يمنع CSRF", "تشفير", "ترتيب", "لا شيء"], correctIndex: 0, explanation: "double-submit: cookie == header. متساويان في القيمة (compare_digest). لا يُتخطى إلا لـBearer." },
        { id: 7, type: "mcq", question: "لماذا CSRF لا يُتخطى إلا لـBearer؟", points: 3, options: ["لأن Bearer في الترويسة لا يُرسَل تلقائياً مثل الكوكيز", "لأن Bearer أسرع", "لا شيء", "تشفير"], correctIndex: 0, explanation: "الكوكي تُرسل تلقائياً — CSRF ممكن. Bearer في الترويسة — لا. لا CSRF للـBearer." },
        { id: 8, type: "mcq", question: "ما وظيفة require_permission(perm)؟", points: 2, options: ["dependence تتحقق من وجود perm في user.permissions (أو '*')", "تسجيل", "تشفير", "لا شيء"], correctIndex: 0, explanation: "require_permission('review:read'): إذا perm not in user.permissions و'*' not in → 403." },
        { id: 9, type: "mcq", question: "لماذا proxy.ts تفاؤلي فقط؟", points: 3, options: ["لأن CVE-2025-29927 أثبت أن middleware ليس حداً أمنياً", "لأنه بطيء", "لا شيء", "تشفير"], correctIndex: 0, explanation: "ADR-069: proxy.ts يوجّه (redirect)، لكن الفحص الحقيقي في FastAPI + DAL." },
        { id: 10, type: "mcq", question: "ما وظيفة DAL (lib/auth.ts)؟", points: 2, options: ["requireUser — التحقق الحقيقي عبر /auth/me + redirect", "تشفير", "ترتيب", "لا شيء"], correctIndex: 0, explanation: "DAL: getSession (fetch /auth/me) + requireUser (redirect إن لم توجد جلسة أو صلاحية)." },
        { id: 11, type: "mcq", question: "لماذا قفل التجديد عبر التبويبات (navigator.locks)؟", points: 3, options: ["لأن تبويبين يجدّدان الرمز نفسه → إعادة استخدام → إبطال العائلة", "لتسريع", "لا شيء", "تشفير"], correctIndex: 0, explanation: "القفل يحوّل التزامن إلى تسلسل. tab 1 يُدوّر، tab 2 يستخدم الرمز الجديد." },
        { id: 12, type: "mcq", question: "ما وظيفة decode_access_token بلا algorithms؟", points: 3, options: ["يقبل alg=none — ثغرة حرجة", "لا شيء", "تشفير", "أسرع"], correctIndex: 0, explanation: "jwt.decode بلا algorithms قد يقبل alg=none. الحل: algorithms=[ALGORITHM] مثبّت." },
        { id: 13, type: "mcq", question: "ما وظيفة lock account (5/15)؟", points: 2, options: ["5 محاولات فاشلة → قفل 15 دقيقة", "قفل دائم", "لا شيء", "تسريع"], correctIndex: 0, explanation: "LOCK_THRESHOLD=5، LOCK_MINUTES=15. بعد 5 فشل → قفل. بعد 15 → مسموح." },
        { id: 14, type: "mcq", question: "ما وظيفة AuditLog؟", points: 2, options: ["سجل تدقيق: login, login_failed, logout, refresh_reuse_detected, logout_all", "لا شيء", "تشفير", "ترتيب"], correctIndex: 0, explanation: "AuditLog: actor_user_id, action, entity, ip, ua, detail, created_at. لا يُعدَّل." },
        { id: 15, type: "mcq", question: "ما وظيفة Route Handler in Next.js؟", points: 2, options: ["يمرّر Set-Cookie بدقة (Backend → Frontend)", "لا شيء", "تشفير", "ترتيب"], correctIndex: 0, explanation: "Route Handler: يقرأ BACKEND_ORIGIN، يمرّر الطلب، ينسخ Set-Cookie يدوياً (headers.getSetCookie)." },
        { id: 16, type: "mcq", question: "لماذا rewrites في next.config للـ/api/*؟", points: 2, options: ["لتمرير /api/* إلى backend (الـRoute Handler للأولوية للملفات)", "لا شيء", "تشفير", "أمان"], correctIndex: 0, explanation: "next.config rewrites: /api/* → BACKEND/:path*. Route Handler للأولوية على الملفات (/api/auth/*)." },
        { id: 17, type: "mcq", question: "ما وظيفة login page's dir='ltr' على الحقول؟", points: 3, options: ["لأن اسم المستخدم وكلمة المرور لاتينيان — RTL يشوّش الإدخال", "RTL فقط", "لا شيء", "ترتيب"], correctIndex: 0, explanation: "ADR-072: حقول الاعتماد dir='ltr'. label + autoComplete + aria-describedby." },
        { id: 18, type: "mcq", question: "ما وظيفة role inheritance؟", points: 3, options: ["admin > supervisor > instructor/reviewer > student — يرث الصلاحيات", "لا وراثة", "ترتيب أبجدي", "لا شيء"], correctIndex: 0, explanation: "INHERIT: admin → supervisor → instructor/reviewer → student. admin يحصل على '*'." },
        { id: 19, type: "mcq", question: "ما مضمون ADR-066؟", points: 3, options: ["جلسة المتصفح بكوكيز httpOnly + SameSite=Lax؛ والعملاء الآليون بـBearer", "Bearer فقط", "كوكيز فقط", "لا مصادقة"], correctIndex: 0, explanation: "ADR-066: الكوكيز تحمي من سرقة الرمز بـXSS. Bearer للاختبارات والخدمات الداخلية." },
        { id: 20, type: "mcq", question: "ما الخطوة التالية بعد المرحلة 12؟", points: 2, options: ["النشر", "المرحلة 13: الإنتاج والتشغيل", "الواجهة", "الأمن فقط"], correctIndex: 1, explanation: "بعد Auth + RBAC، ننتقل إلى الإنتاج والتشغيل (المرحلة 13): Docker multi-stage + TLS + CI + Monitoring." }
      ],

      tasks: [
        { id: "t12-1", title: "نماذج Auth", desc: "User, Role, Permission, RefreshSession, AuditLog", steps: ["auth/models.py", "create_all"], output: "الجداول جاهزة" },
        { id: "t12-2", title: "security.py + session_service.py", desc: "JWT + refresh + reuse detection", steps: ["hash_password", "create/decode_access_token", "rotate (with_for_update)", "revoke_family"], output: "services تعمل" },
        { id: "t12-3", title: "deps.py + router.py", desc: "get_current_user, require_permission, require_csrf + endpoints", steps: ["deps", "router", "كوكيز httpOnly"], output: "endpoints تعمل" },
        { id: "t12-4", title: "seed_auth.py", desc: "9 صلاحيات + 5 أدوار + وراثة + admin", steps: ["seed", "تشغيل"], output: "أدوار جاهزة" },
        { id: "t12-5", title: "الواجهة (Route Handler + DAL + proxy + login)", desc: "Next.js", steps: ["route handler", "next.config rewrites", "lib/auth.ts", "proxy.ts", "login page"], output: "الواجهة جاهزة" },
        { id: "t12-6", title: "اختبارات (5)", desc: "refresh_rotation + jwt_validation + rbac + csrf + lockout", steps: ["pytest"], output: "5 اختبارات ناجحة" }
      ]
    },

    /* ============================================================
       المرحلة 13 — الإنتاج والتشغيل
       ============================================================ */
    {
      id: "phase-13",
      number: 13,
      title: "الإنتاج والتشغيل",
      subtitle: "نشر وCI/CD ومراقبة",
      icon: "bi-rocket-takeoff",
      status: "pending",
      prerequisites: ["phase-12"],
      duration: { quick: "3 أيام", deep: "أسبوعان", practical: "أسبوعان" },
      quizTotalScore: 60,
      quizPassScore: 36,

      overview: {
        what: "صور Docker محسّنة (multi-stage للواجهة، API بلا أدوات بناء)، reverse proxy بـTLS (Caddy/nginx)، إدارة الأسرار (Docker secrets/Vault)، نسخ احتياطي (PostgreSQL + MinIO)، ترحيلات Alembic بدل create_all، Prometheus/Grafana، CI يشغّل الاختبارات والترحيلات، smoke tests بعد النشر.",
        why: "الانتقال من تطوير إلى نشر فعلي. ضمان صحة الترحيلات، الأمان (TLS + أسرار)، المراقبة (مقاييس + تنبيهات)، والاستعادة (نسخ احتياطي).",
        relation: "تلي المرحلة 12 (تُغلق الدورة) — أول منشور كامل."
      },

      concepts: [
        { name: "Multi-stage Docker", desc: "مرحلة build (node install + npm build) → مرحلة runtime (nginx/next start). تقليل الحجم." },
        { name: "TLS proxy", desc: "Caddy (تلقائي Let's Encrypt) أو nginx + certbot. HTTPS فقط." },
        { name: "Secrets", desc: "Docker secrets / Vault / cloud secrets manager. لا أسرار في env أو git." },
        { name: "Backup", desc: "pg_dump يومياً + mc mirror لـMinIO. RPO/RTO موثّقان." },
        { name: "Alembic", desc: "ترحيلات آمنة. create_all للتجربة فقط." },
        { name: "Prometheus + Grafana", desc: "مقاييس (latency, error rate, DB connections, Redis, queue) + dashboards." },
        { name: "CI", desc: "GitHub Actions (أو GitLab CI): lint + pytest + build + smoke tests." },
        { name: "Smoke tests", desc: "فحوص بعد النشر: /health, /auth/login, /rag/search, /lms/path." },
        { name: "Staging", desc: "بيئة مطابقة للإنتاج قبل الترقية. لا اختبار في الإنتاج." },
        { name: "Blue-green / Canary", desc: "نشر تدريجي — إمكانية التراجع." }
      ],

      tools: [
        { name: "Docker (multi-stage)", desc: "بناء الصور" },
        { name: "Caddy / nginx", desc: "TLS proxy" },
        { name: "Alembic", desc: "ترحيلات" },
        { name: "Prometheus", desc: "مقاييس" },
        { name: "Grafana", desc: "لوحات" },
        { name: "GitHub Actions", desc: "CI/CD" },
        { name: "pgBackRest / pg_dump", desc: "نسخ احتياطي" }
      ],

      recommendations: [
        "صور multi-stage — لا تحمل أدوات البناء في runtime.",
        "TLS بـCaddy (أسهل) أو nginx + certbot.",
        "الأسرّة في secrets — لا env ولا git.",
        "Alembic بدل create_all — قبل أي ترقية.",
        "نسخ احتياطي موثّق (RPO/RTO) — لا «سنعملها لاحقاً».",
        "CI يشغّل lint + pytest + build + smoke.",
        "Staging قبل الإنتاج — لا اختبار على الإنتاج."
      ],

      steps: [
        { n: 1, title: "صور Docker محسّنة", detail: "multi-stage للواجهة، API بلا أدوات بناء، .dockerignore" },
        { n: 2, title: "TLS proxy", detail: "Caddyfile: reverse_proxy + Let's Encrypt تلقائي" },
        { n: 3, title: "إدارة الأسرار", detail: "Docker secrets أو Vault أو cloud secrets manager" },
        { n: 4, title: "نسخ احتياطي", detail: "سكربت pg_dump + mc mirror + cron. RPO/RTO موثّقان." },
        { n: 5, title: "ترحيلات Alembic", detail: "alembic init + revision + upgrade head في الإنتاج" },
        { n: 6, title: "Prometheus + Grafana", detail: "مقاييس + dashboards + تنبيهات (Alertmanager)" },
        { n: 7, title: "CI/CD", detail: "GitHub Actions: lint + pytest + build + push + deploy + smoke" },
        { n: 8, title: "Smoke tests", detail: "سكربت بعد النشر: curl /health, /auth/login, /rag/search, /lms/path" }
      ],

      examples: [
        { title: "Caddyfile", detail: "api.example.com { reverse_proxy api:8000; } app.example.com { reverse_proxy frontend:3000; } — Let's Encrypt تلقائي." },
        { title: "pg_dump cron", detail: "0 3 * * * docker compose exec -T postgres pg_dump -U $POSTGRES_USER $POSTGRES_DB > /backups/db_$(date +\\%Y\\%m\\%d).sql" }
      ],

      commonMistakes: [
        { mistake: "صور Docker ضخمة", fix: "multi-stage + .dockerignore" },
        { mistake: "create_all في الإنتاج", fix: "Alembic" },
        { mistake: "لا نسخ احتياطي", fix: "pg_dump يومي + mc mirror" },
        { mistake: "أسرار في env/git", fix: "secrets manager" },
        { mistake: "لا staging", fix: "staging مطابق للإنتاج" },
        { mistake: "لا smoke tests", fix: "سكربت بعد النشر" }
      ],

      kpis: [
        "صور Docker ≤ 500MB للواجهة، ≤ 1GB للـAPI",
        "TLS يعمل (HTTPS فقط)",
        "Alembic upgrade head يعمل في الإنتاج",
        "نسخ احتياطي يومي + RPO/RTO موثّقان",
        "CI يمنع دمج أي PR يفشل pytest",
        "smoke tests تعمل بعد النشر"
      ],

      outputs: [
        "Dockerfile (multi-stage) + .dockerignore",
        "Caddyfile / nginx.conf",
        "alembic.ini + migrations/",
        "backup/ + cron + restore script",
        "monitoring/ (Prometheus + Grafana)",
        ".github/workflows/ci.yml",
        "scripts/smoke.sh"
      ],

      contribution: "المرحلة تُغلق الدورة: من تطوير إلى نشر فعلي. تُنتج أول نسخة إنتاجية كاملة. القيمة: استمرارية الخدمة + أمان + قابلية التعافي.",

      learningPaths: {
        quick: {
          title: "المسار السريع",
          duration: "3 أيام",
          focus: "نشر يعمل",
          content: [
            "يوم 1: صور + TLS",
            "يوم 2: Alembic + نسخ احتياطي",
            "يوم 3: CI + smoke"
          ],
          deliverables: ["نشر يعمل", "HTTPS", "CI يمر", "اجتياز الاختبار"]
        },
        deep: {
          title: "المسار المتعمق",
          duration: "أسبوعان",
          focus: "فهم كل مكوّن",
          content: [
            "أسبوع 1: Docker + TLS + secrets + backup",
            "أسبوع 2: Alembic + monitoring + CI + blue-green"
          ],
          deliverables: ["تقرير تحليلي", "اختبار ≥48/60"]
        },
        practical: {
          title: "المسار العملي",
          duration: "أسبوعان",
          focus: "نشر كامل + اختبار استعادة",
          content: [
            "أيام 1-5: نشر + TLS + backup",
            "أيام 6-10: monitoring + CI",
            "أيام 11-14: اختبار استعادة + مراجعة"
          ],
          deliverables: ["نشر كامل", "تقرير استعادة"]
        }
      },

      quiz: [
        { id: 1, type: "mcq", question: "ما وظيفة multi-stage Docker؟", points: 2, options: ["build (install/build) → runtime (nginx/next start) — تقليل الحجم", "تسريع", "تشفير", "لا شيء"], correctIndex: 0, explanation: "multi-stage: مرحلة build تحمل الأدوات، مرحلة runtime تحمل فقط المخرجات. الحجم أصغر." },
        { id: 2, type: "mcq", question: "لماذا Alembic في الإنتاج؟", points: 3, options: ["ترحيلات آمنة بدل create_all (الذي لا يتعامل مع تغييرات المخطط)", "تسريع", "تشفير", "لا شيء"], correctIndex: 0, explanation: "create_all للتجربة فقط. Alembic يدير الترحيلات مع upgrade/downgrade." },
        { id: 3, type: "mcq", question: "ما وظيفة Caddy/nginx كـTLS proxy؟", points: 2, options: ["HTTPS endpoint + reverse proxy إلى الخدمات الداخلية", "قاعدة بيانات", "لا شيء", "تشفير"], correctIndex: 0, explanation: "Caddy: Let's Encrypt تلقائي. nginx: certbot. يوجّه إلى api:8000 وfrontend:3000." },
        { id: 4, type: "mcq", question: "لماذا لا نضع الأسرار في env/git؟", points: 3, options: ["لتجنّب تسريبها في السجلات/النسخ الاحتياطية", "لتسريع", "لا شيء", "تشفير"], correctIndex: 0, explanation: "أسرار في env/git تظهر في السجلات/النسخ. الحل: Docker secrets/Vault/cloud secrets." },
        { id: 5, type: "mcq", question: "ما وظيفة pg_dump + mc mirror كنسخ احتياطي؟", points: 2, options: ["نسخ احتياطي يومي لقاعدة البيانات + MinIO", "تشفير", "لا شيء", "ترحيل"], correctIndex: 0, explanation: "pg_dump: نسخة القاعدة. mc mirror: نسخة MinIO. Cron يومي. RPO/RTO موثّقان." },
        { id: 6, type: "mcq", question: "ما وظيفة Prometheus + Grafana؟", points: 2, options: ["مقاييس (latency, error rate, DB, queue) + dashboards + تنبيهات", "قاعدة بيانات", "تشفير", "لا شيء"], correctIndex: 0, explanation: "Prometheus: scrape metrics. Grafana: dashboards. Alertmanager: تنبيهات." },
        { id: 7, type: "mcq", question: "ما وظيفة CI (GitHub Actions)؟", points: 2, options: ["lint + pytest + build + push + deploy + smoke — يمنع دمج PR فاشل", "تشفير", "لا شيء", "ترحيل"], correctIndex: 0, explanation: "CI: يشغّل الاختبارات والبناء على كل PR. لا دمج إن فشل." },
        { id: 8, type: "mcq", question: "ما وظيفة smoke tests؟", points: 2, options: ["فحوص بعد النشر: /health, /auth/login, /rag/search, /lms/path", "اختبارات وحدة", "لا شيء", "تشفير"], correctIndex: 0, explanation: "smoke tests: فحوص سريعة بعد النشر. إن فشلت → rollback." },
        { id: 9, type: "mcq", question: "لماذا staging؟", points: 3, options: ["بيئة مطابقة للإنتاج — اختبار قبل الترقية", "تسريع", "لا شيء", "تشفير"], correctIndex: 0, explanation: "staging مطابق للإنتاج. لا اختبار في الإنتاج. الترقية staging → production." },
        { id: 10, type: "mcq", question: "ما وظيفة blue-green / canary؟", points: 3, options: ["نشر تدريجي + إمكانية rollback", "تشفير", "لا شيء", "ترحيل"], correctIndex: 0, explanation: "blue-green: بيئتان. canary: نسبة من traffic للنسخة الجديدة. rollback إن فشل." },
        { id: 11, type: "mcq", question: "ما وظيفة .dockerignore؟", points: 2, options: ["استبعاد node_modules, .git, __pycache__ من build context", "تشفير", "لا شيء", "ترحيل"], correctIndex: 0, explanation: ".dockerignore يقلل build context ويسرّع البناء." },
        { id: 12, type: "mcq", question: "ما RPO وRTO؟", points: 3, options: ["RPO = مقدار البيانات المفقودة المقبول؛ RTO = زمن التعافي", "مصطلحات تشفير", "لا شيء", "ترحيل"], correctIndex: 0, explanation: "RPO (Recovery Point Objective): كم بيانات مقبول فقدانها. RTO (Recovery Time Objective): كم وقت مقبول للتعافي." },
        { id: 13, type: "mcq", question: "لماذا نسخ احتياطي موثّق (RPO/RTO)؟", points: 3, options: ["لأن «سنعملها لاحقاً» يعني لا نسخ احتياطي", "لتسريع", "لا شيء", "تشفير"], correctIndex: 0, explanation: "بلا RPO/RTO موثّقين، النسخ الاحتياطي وهمي. يجب اختبار الاستعادة." },
        { id: 14, type: "mcq", question: "ما وظيفة alembic upgrade head؟", points: 2, options: ["تطبيق كل الترحيلات على قاعدة البيانات", "تراجع", "لا شيء", "تشفير"], correctIndex: 0, explanation: "alembic upgrade head: ينفّذ migrations من الحالة الحالية إلى head." },
        { id: 15, type: "mcq", question: "لماذا لا نختبر على الإنتاج؟", points: 3, options: ["لأن الإنتاج للمستخدمين الحقيقيين — الاختبار في staging", "لتسريع", "لا شيء", "تشفير"], correctIndex: 0, explanation: "الإنتاج للمستخدمين. الاختبار في staging. النشر: staging → smoke → production." },
        { id: 16, type: "mcq", question: "ما وظيفة rollback؟", points: 2, options: ["العودة إلى نسخة سابقة إن فشل النشر", "تشفير", "لا شيء", "ترحيل"], correctIndex: 0, explanation: "rollback: alembic downgrade + image سابقة. إمكانية العودة إن فشل smoke." },
        { id: 17, type: "mcq", question: "ما وظيفة healthchecks في Prometheus؟", points: 2, options: ["فحص دوري لصحة الخدمات — إشعار عند الفشل", "تشفير", "لا شيء", "ترحيل"], correctIndex: 0, explanation: "Prometheus scrape دوري. Alertmanager: تنبيه. Grafana: dashboard." },
        { id: 18, type: "mcq", question: "ما وظيفة monitoring (latency, error rate)؟", points: 2, options: ["مقاييس الأداء والموثوقية", "تشفير", "لا شيء", "ترحيل"], correctIndex: 0, explanation: "latency p50/p95/p99، error rate، DB connections، queue depth. أساس التنبيهات." },
        { id: 19, type: "mcq", question: "ما وظيفة اختيار Caddy بدل nginx؟", points: 3, options: ["Let's Encrypt تلقائي + تكوين أبسط", "أسرع", "لا شيء", "تشفير"], correctIndex: 0, explanation: "Caddy: TLS تلقائي. nginx: certbot يدوي. كلاهما يعمل." },
        { id: 20, type: "mcq", question: "ما الخطوة التالية بعد المرحلة 13؟", points: 2, options: ["لا شيء — الدورة اكتملت", "المرحلة 1 (إعادة)", "الواجهة", "لا شيء"], correctIndex: 0, explanation: "المرحلة 13 تُغلق الدورة: من Databricks → Open Lakehouse → RAG → QLoRA → Agentic → Fiqh → LMS → Frontend → Auth → Production." }
      ],

      tasks: [
        { id: "t13-1", title: "Dockerfile (multi-stage) + .dockerignore", desc: "صور أصغر", steps: ["multi-stage للواجهة", "API بلا أدوات بناء", ".dockerignore"], output: "صور Docker" },
        { id: "t13-2", title: "Caddyfile / nginx.conf", desc: "TLS + reverse proxy", steps: ["Caddy أو nginx", "Let's Encrypt", "reverse_proxy إلى api/frontend"], output: "TLS يعمل" },
        { id: "t13-3", title: "Alembic", desc: "ترحيلات", steps: ["alembic init", "alembic revision --autogenerate", "alembic upgrade head"], output: "migrations/ جاهز" },
        { id: "t13-4", title: "backup/ + cron + restore", desc: "نسخ احتياطي + استعادة", steps: ["pg_dump", "mc mirror", "cron", "restore script"], output: "نسخ احتياطي يعمل" },
        { id: "t13-5", title: "Prometheus + Grafana", desc: "مراقبة", steps: ["prometheus.yml", "dashboards", "alertmanager"], output: "مراقبة تعمل" },
        { id: "t13-6", title: "CI + smoke", desc: "CI/CD + فحوص", steps: ["ci.yml", "lint + pytest + build + push + deploy + smoke", "scripts/smoke.sh"], output: "CI يعمل + smoke" }
      ]
    }
  ],

  glossary: [
    { term: "Lakehouse", def: "معمارية تجمع مزايا Data Warehouse وData Lake فوق Object Storage." },
    { term: "Delta Lake", def: "طبقة تخزين ACID بصلاحيات Time Travel وSchema Evolution." },
    { term: "Unity Catalog", def: "حوكمة موحّدة للبيانات والنماذج والملفات." },
    { term: "MLflow", def: "تتبع تجارب تسجيل نماذج نشر." },
    { term: "DBU", def: "Databricks Unit: وحدة تسعير." },
    { term: "RRF", def: "Reciprocal Rank Fusion: دمج قوائم مرتبة بـ1/(k+rank)." },
    { term: "QLoRA", def: "Quantized LoRA: تخصيص نموذج بـ4-bit NF4 + LoRA." },
    { term: "BKT", def: "Bayesian Knowledge Tracing: نموذج إتقان كامن." },
    { term: "Rubric", def: "معيار تقييم بأبعاد ومستويات." },
    { term: "HITL", def: "Human-in-the-Loop: تدخل بشري في القرار." },
    { term: "DAG", def: "Directed Acyclic Graph: رسم موجّه غير دوري للوحدات والمتطلبات." },
    { term: "Kahn", def: "خوارزمية ترتيب طوبولوجي: indeg=0 → queue." },
    { term: "BKT", def: "Bayesian Knowledge Tracing: prior → posterior → transition." },
    { term: "IRT/CAT", def: "Item Response Theory / Computerized Adaptive Testing." },
    { term: "CSRF", def: "Cross-Site Request Forgery — هجوم على الكوكيز. يُمنع بـdouble-submit." },
    { term: "JWT", def: "JSON Web Token: sub, roles, tv, aud, iss, iat, exp, jti." },
    { term: "RBAC", def: "Role-Based Access Control: صلاحيات resource:action." },
    { term: "SLA", def: "Service Level Agreement: حد زمني للمراجعة (24/72/168 ساعة)." },
    { term: "RPO/RTO", def: "Recovery Point/Time Objective: فقدان البيانات/وقت التعافي المقبولان." }
  ],

  references: [
    { title: "Databricks Documentation", url: "https://docs.databricks.com/", note: "المصدر الأول للمرحلة 0" },
    { title: "MLflow Documentation", url: "https://mlflow.org/", note: "تتبع التجارب وتسجيل النماذج" },
    { title: "Delta Lake", url: "https://delta.io/", note: "طبقة التخزين" },
    { title: "Apache Iceberg", url: "https://iceberg.apache.org/", note: "بديل محايد للتخزين" },
    { title: "pgvector", url: "https://github.com/pgvector/pgvector", note: "بديل مفتوح لـAI Search" },
    { title: "vLLM", url: "https://docs.vllm.ai/", note: "بديل Model Serving" },
    { title: "ParadeDB", url: "https://www.paradedb.com/", note: "PostgreSQL + pgvector + pg_search" },
    { title: "bge-m3", url: "https://huggingface.co/BAAI/bge-m3", note: "نموذج متجهات متعدد اللغات" },
    { title: "Jais-2-8B-Chat", url: "https://huggingface.co/inceptionai/Jais-2-8B-Chat", note: "نموذج عربي-إنجليزي مفتوح" },
    { title: "RAGAS", url: "https://docs.ragas.io/", note: "تقييم RAG" },
    { title: "LangGraph", url: "https://langchain-ai.github.io/langgraph/", note: "تنسيق الوكلاء" },
    { title: "React Flow", url: "https://reactflow.dev/", note: "رسم DAG تفاعلي" },
    { title: "Next.js", url: "https://nextjs.org/", note: "App Router" },
    { title: "mirt", url: "https://mirt.readthedocs.io/", note: "IRT (v2)" }
  ]
};

       //  window.BOOK_DATA=BOOK_DATA
