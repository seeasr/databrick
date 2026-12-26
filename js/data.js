/* ============================================================
   بيانات المنصة المركزية
   الإصدار 1.0 — المرحلة 0 مكتملة، بقية المراحل stubs
   البنية قابلة للانتقال إلى قاعدة بيانات: كل مفتاح مستقل
   ============================================================ */

const BOOK_DATA = {
  meta: {
    title: "منصة الذكاء الاصطناعي الهندسية والفقه المالكي",
    subtitle: "موسوعة تنفيذية من المعمارية إلى الإنتاج",
    version: "1.0",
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
    {
      id: "phase-00",
      number: 0,
      title: "Databricks كمرجع معماري",
      subtitle: "دراسة قبل أي تصميم",
      icon: "bi-hdd-stack",
      status: "available",
      prerequisites: [],
      duration: { quick: "5 أيام", deep: "4 أسابيع", practical: "أسبوعان" },
      quizTotalScore: 60,
      quizPassScore: 36,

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
          deliverables: ["مذكرة قرار من 3 صفحات", "جدول مقارنة", "اجتياز الاختبار ≥36/60"]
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
          deliverables: ["تقرير معماري 15–20 صفحة", "ADRs 001–006", "تقدير تكلفة 3 سيناريوهات", "اختبار ≥48/60"]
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

    /* ---------- المراحل 1–13: stubs (تُملأ في الدفعات التالية) ---------- */
    { id: "phase-01", number: 1, title: "Open Lakehouse Foundation", subtitle: "البنية التحتية الدنيا", icon: "bi-diagram-3", status: "pending", prerequisites: ["phase-00"], duration: { quick: "—", deep: "—", practical: "—" }, quizTotalScore: 60, quizPassScore: 36, overview: { what: "Docker Compose: PostgreSQL/pgvector، MinIO، Spark 4.x، Delta، Unity Catalog OSS، MLflow، FastAPI skeleton، Bronze→Silver.", why: "بناء التشغيل اليومي منخفض التكلفة.", relation: "تلي المرحلة 0 وتُهيّئ للمرحلة 2 (البيانات)." }, concepts: [], tools: [], recommendations: [], steps: [], examples: [], commonMistakes: [], kpis: [], outputs: [], contribution: "", learningPaths: { quick: {}, deep: {}, practical: {} }, quiz: [], tasks: [] },
    { id: "phase-02", number: 2, title: "Fiqh Data Model & Graph", subtitle: "نموذج بيانات دلالي ورسم بياني", icon: "bi-graph-up", status: "pending", prerequisites: ["phase-01"], duration: { quick: "—", deep: "—", practical: "—" }, quizTotalScore: 60, quizPassScore: 36, overview: { what: "8 جداول علائقية + kg_nodes/kg_edges، تحميل مسألة 'فرائض الوضوء'، API.", why: "أساس كل ما يليه في منظومة الفقه.", relation: "تلي المرحلة 1 وتُهيّئ للمرحلة 3 (RAG) والمرحلة 7 (شروح)." }, concepts: [], tools: [], recommendations: [], steps: [], examples: [], commonMistakes: [], kpis: [], outputs: [], contribution: "", learningPaths: { quick: {}, deep: {}, practical: {} }, quiz: [], tasks: [] },
    { id: "phase-03", number: 3, title: "RAG + Graph Retrieval", subtitle: "استرجاع هجين BM25 + متجهات + RRF", icon: "bi-search", status: "pending", prerequisites: ["phase-02"], duration: { quick: "—", deep: "—", practical: "—" }, quizTotalScore: 60, quizPassScore: 36, overview: { what: "ParadeDB، bge-m3، RRF k=60، Parent-Child، تطبيع عربي، HNSW، توسيع رسم بياني.", why: "استرجاع دلالي + لفظي + توسيع عبر KG.", relation: "تلي المرحلة 2 وتُهيّئ للمرحلة 5 (RAG→LLM)." }, concepts: [], tools: [], recommendations: [], steps: [], examples: [], commonMistakes: [], kpis: [], outputs: [], contribution: "", learningPaths: { quick: {}, deep: {}, practical: {} }, quiz: [], tasks: [] },
    { id: "phase-04", number: 4, title: "LLM Lab (QLoRA)", subtitle: "أول تدريب فعلي", icon: "bi-cpu", status: "pending", prerequisites: ["phase-03"], duration: { quick: "—", deep: "—", practical: "—" }, quizTotalScore: 60, quizPassScore: 36, overview: { what: "Jais-2-8B-Chat، NF4، LoRA all-linear r=16/α=32، SFTTrainer، MLflow، فصل issue_id.", why: "إتقان الدورة الهندسية كاملة قبل توسيع البيانات.", relation: "تلي المرحلة 3 وتُهيّئ للمرحلة 5." }, concepts: [], tools: [], recommendations: [], steps: [], examples: [], commonMistakes: [], kpis: [], outputs: [], contribution: "", learningPaths: { quick: {}, deep: {}, practical: {} }, quiz: [], tasks: [] },
    { id: "phase-05", number: 5, title: "توسيع Dataset + RAG→LLM", subtitle: "تقارير RAGAS موثقة", icon: "bi-database-add", status: "pending", prerequisites: ["phase-04"], duration: { quick: "—", deep: "—", practical: "—" }, quizTotalScore: 60, quizPassScore: 36, overview: { what: "دمج مصادر مفتوحة، RAGAS، Citation Accuracy، Abstention.", why: "قياس Faithfulness وContext Recall وCitations.", relation: "تلي المرحلة 4 وتُهيّئ للمرحلة 6." }, concepts: [], tools: [], recommendations: [], steps: [], examples: [], commonMistakes: [], kpis: [], outputs: [], contribution: "", learningPaths: { quick: {}, deep: {}, practical: {} }, quiz: [], tasks: [] },
    { id: "phase-06", number: 6, title: "AI Agents & Agentic RAG", subtitle: "LangGraph بحالة صريحة", icon: "bi-robot", status: "pending", prerequisites: ["phase-05"], duration: { quick: "—", deep: "—", practical: "—" }, quizTotalScore: 60, quizPassScore: 36, overview: { what: "StateGraph بعشر عقد، أدوات retrieve/expand/judge، citation audit، HITL gate.", why: "توجيه حسب النية + حلقة تحقق تكرارية.", relation: "تلي المرحلة 5 وتُهيّئ للمرحلة 9 (أصول وقواعد)." }, concepts: [], tools: [], recommendations: [], steps: [], examples: [], commonMistakes: [], kpis: [], outputs: [], contribution: "", learningPaths: { quick: {}, deep: {}, practical: {} }, quiz: [], tasks: [] },
    { id: "phase-07", number: 7, title: "Fiqh KG Expansion + Review Queue", subtitle: "كتب الشروح والحواشي + طابور مراجعة", icon: "bi-collection", status: "pending", prerequisites: ["phase-02"], duration: { quick: "—", deep: "—", practical: "—" }, quizTotalScore: 60, quizPassScore: 36, overview: { what: "7 كتب (متن/شرح/حاشية/أصل)، SHARH_OF/HASHSHIYAH_OF/DEPENDS_ON، اقتباسات موثقة، طابور بحالات وSLA.", why: "منع النقول غير المعتمدة + شفافية علمية.", relation: "تلي المرحلة 2 وتُهيّئ للمرحلة 8." }, concepts: [], tools: [], recommendations: [], steps: [], examples: [], commonMistakes: [], kpis: [], outputs: [], contribution: "", learningPaths: { quick: {}, deep: {}, practical: {} }, quiz: [], tasks: [] },
    { id: "phase-08", number: 8, title: "Fiqh Reasoning Engine & Rubrics", subtitle: "عشر خطوات موسومة + سبعة أبعاد", icon: "bi-lightbulb", status: "pending", prerequisites: ["phase-07"], duration: { quick: "—", deep: "—", practical: "—" }, quizTotalScore: 60, quizPassScore: 36, overview: { what: "10 خطوات (quoted/analysis/inference/tarjih)، 7 أبعاد Rubrics × 5 مستويات، محكّم مختلف العائلة.", why: "فصل النقل من التحليل + تقييم تشخيصي.", relation: "تلي المرحلة 7 وتُهيّئ للمرحلة 9." }, concepts: [], tools: [], recommendations: [], steps: [], examples: [], commonMistakes: [], kpis: [], outputs: [], contribution: "", learningPaths: { quick: {}, deep: {}, practical: {} }, quiz: [], tasks: [] },
    { id: "phase-09", number: 9, title: "Usul & Qawaid + Persistence + LMS", subtitle: "ربط الأصول والقواعد وتخزين الأثر", icon: "bi-bookshelf", status: "pending", prerequisites: ["phase-06", "phase-08"], duration: { quick: "—", deep: "—", practical: "—" }, quizTotalScore: 60, quizPassScore: 36, overview: { what: "10 أصول، 7 قواعد، 3 روابط معتمدة، ReasoningRun/Step، تقارير ضعف.", why: "إكمال الخطوة 7 وتخزين التحليل.", relation: "تلي المرحلة 6 و8 وتُهيّئ للمرحلة 10." }, concepts: [], tools: [], recommendations: [], steps: [], examples: [], commonMistakes: [], kpis: [], outputs: [], contribution: "", learningPaths: { quick: {}, deep: {}, practical: {} }, quiz: [], tasks: [] },
    { id: "phase-10", number: 10, title: "Learning Path + Adaptive Assessment + Supervisor", subtitle: "DAG + BKT + لوحة مشرف", icon: "bi-signpost-split", status: "pending", prerequisites: ["phase-09"], duration: { quick: "—", deep: "—", practical: "—" }, quizTotalScore: 60, quizPassScore: 36, overview: { what: "DAG (3-color DFS + Kahn + reverse closure)، BKT مبسّط، سلّم صعوبة، at_risk مفسّر، bottlenecks.", why: "مسار تعليمي محسوب + اختبار تكيفي.", relation: "تلي المرحلة 9 وتُهيّئ للمرحلة 11." }, concepts: [], tools: [], recommendations: [], steps: [], examples: [], commonMistakes: [], kpis: [], outputs: [], contribution: "", learningPaths: { quick: {}, deep: {}, practical: {} }, quiz: [], tasks: [] },
    { id: "phase-11", number: 11, title: "Frontend RTL + React Flow + Combined Mastery", subtitle: "واجهة عربية وإتقان مركّب", icon: "bi-window", status: "pending", prerequisites: ["phase-10"], duration: { quick: "—", deep: "—", practical: "—" }, quizTotalScore: 60, quizPassScore: 36, overview: { what: "Next.js App Router، Tailwind logical properties، React Flow DAG، combined_mastery = 0.5 quiz + 0.5 rubric.", why: "واجهة عربية + إتقان من مصدرين.", relation: "تلي المرحلة 10 وتُهيّئ للمرحلة 12." }, concepts: [], tools: [], recommendations: [], steps: [], examples: [], commonMistakes: [], kpis: [], outputs: [], contribution: "", learningPaths: { quick: {}, deep: {}, practical: {} }, quiz: [], tasks: [] },
    { id: "phase-12", number: 12, title: "Auth + RBAC + API Integration", subtitle: "مصادقة وأدوار وCSRF", icon: "bi-shield-lock", status: "pending", prerequisites: ["phase-11"], duration: { quick: "—", deep: "—", practical: "—" }, quizTotalScore: 60, quizPassScore: 36, overview: { what: "JWT HS256 بـaud/iss/tv، refresh opaque متناوب، CSRF double-submit، RBAC resource:action، قفل 5/15، سجل تدقيق.", why: "إغلاق الفجوة الأمنية + حد حقيقي في الخادم.", relation: "تلي المرحلة 11 وتُهيّئ للمرحلة 13." }, concepts: [], tools: [], recommendations: [], steps: [], examples: [], commonMistakes: [], kpis: [], outputs: [], contribution: "", learningPaths: { quick: {}, deep: {}, practical: {} }, quiz: [], tasks: [] },
    { id: "phase-13", number: 13, title: "الإنتاج والتشغيل", subtitle: "نشر وCI/CD ومراقبة", icon: "bi-rocket-takeoff", status: "pending", prerequisites: ["phase-12"], duration: { quick: "—", deep: "—", practical: "—" }, quizTotalScore: 60, quizPassScore: 36, overview: { what: "Docker multi-stage، TLS proxy، أسرار، نسخ احتياطي، Alembic، Prometheus/Grafana، CI، smoke tests.", why: "من تطوير إلى نشر فعلي.", relation: "تلي المرحلة 12 وتُغلق الدورة." }, concepts: [], tools: [], recommendations: [], steps: [], examples: [], commonMistakes: [], kpis: [], outputs: [], contribution: "", learningPaths: { quick: {}, deep: {}, practical: {} }, quiz: [], tasks: [] }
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
    { term: "HITL", def: "Human-in-the-Loop: تدخل بشري في القرار." }
  ],

  references: [
    { title: "Databricks Documentation", url: "https://docs.databricks.com/", note: "المصدر الأول للمرحلة 0" },
    { title: "MLflow Documentation", url: "https://mlflow.org/", note: "تتبع التجارب وتسجيل النماذج" },
    { title: "Delta Lake", url: "https://delta.io/", note: "طبقة التخزين" },
    { title: "Apache Iceberg", url: "https://iceberg.apache.org/", note: "بديل محايد للتخزين" },
    { title: "pgvector", url: "https://github.com/pgvector/pgvector", note: "بديل مفتوح لـAI Search" },
    { title: "vLLM", url: "https://docs.vllm.ai/", note: "بديل Model Serving" }
  ]
};
