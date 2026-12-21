/* 研究英単語のデータ。修論英語表現集（統合版）の4章の表と付録から作成。
   複合材料英語表現集（原典抽出500, rm501〜rm1000）を追加。
   cloze: 例文の穴埋め / mean: 英語と日本語の対応（4章の500表現）/ reph: 付録Bの言い換え */
window.RESEARCH = {
 "cats": [
  {
   "k": "intro",
   "label": "導入 Introduction",
   "sub": "1章"
  },
  {
   "k": "exp",
   "label": "実験 Experimental",
   "sub": "2章"
  },
  {
   "k": "result",
   "label": "結果と考察",
   "sub": "3章"
  },
  {
   "k": "abstract",
   "label": "要旨・考察・限界",
   "sub": "4-1,4-2"
  },
  {
   "k": "stats",
   "label": "測定精度・統計",
   "sub": "4-3"
  },
  {
   "k": "analysis",
   "label": "分析・観察手法",
   "sub": "4-4"
  },
  {
   "k": "powder",
   "label": "粉末・成形・含浸",
   "sub": "4-5"
  },
  {
   "k": "debind",
   "label": "脱脂・熱分解",
   "sub": "4-6"
  },
  {
   "k": "thermal",
   "label": "熱拡散率・熱伝導",
   "sub": "4-7"
  },
  {
   "k": "irrad",
   "label": "照射損傷・核融合",
   "sub": "4-8"
  },
  {
   "k": "diffusion",
   "label": "拡散・第一原理計算",
   "sub": "4-9"
  },
  {
   "k": "oxid",
   "label": "酸化・界面反応",
   "sub": "4-10"
  },
  {
   "k": "figure",
   "label": "図表・キャプション",
   "sub": "4-11"
  },
  {
   "k": "cm1",
   "label": "繊維・強化材・織物",
   "sub": "複合材料 C-1"
  },
  {
   "k": "cm2",
   "label": "マトリックス樹脂・硬化・環境",
   "sub": "複合材料 C-2"
  },
  {
   "k": "cm3",
   "label": "成形・製造プロセス",
   "sub": "複合材料 C-3"
  },
  {
   "k": "cm4",
   "label": "積層板・積層理論・弾性",
   "sub": "複合材料 C-4"
  },
  {
   "k": "cm5",
   "label": "強度・破壊基準・信頼性",
   "sub": "複合材料 C-5"
  },
  {
   "k": "cm6",
   "label": "損傷・破壊靭性・疲労・衝撃",
   "sub": "複合材料 C-6"
  },
  {
   "k": "cm7",
   "label": "界面・微視力学・熱特性",
   "sub": "複合材料 C-7"
  },
  {
   "k": "cm8",
   "label": "接合・補修",
   "sub": "複合材料 C-8"
  },
  {
   "k": "cm9",
   "label": "試験・検査・品質管理",
   "sub": "複合材料 C-9"
  },
  {
   "k": "cm10",
   "label": "金属基・セラミックス基・炭素基複合材料",
   "sub": "複合材料 C-10"
  },
  {
   "k": "cm11",
   "label": "設計・構造・認証",
   "sub": "複合材料 C-11"
  },
  {
   "k": "cm12",
   "label": "論文で使える定型連語",
   "sub": "複合材料 C-12"
  },
  {
   "k": "append",
   "label": "付録 つなぎ言葉・言い換え",
   "sub": "付録"
  }
 ],
 "cloze": [
  {
   "id": "rc001",
   "c": "intro",
   "w": "inherently",
   "p": "be inherently brittle",
   "j": "本質的に脆い",
   "s": "Monolithic ceramics are ___ brittle and fail without warning.",
   "t": "モノリシックセラミックスは本質的に脆く、予兆なく破壊します。",
   "d": [
    "barely",
    "recently",
    "roughly"
   ]
  },
  {
   "id": "rc002",
   "c": "intro",
   "w": "refractory",
   "p": "refractory ceramics",
   "j": "耐火性のセラミックス",
   "s": "Because of their high melting points, ___ ceramics are used in furnace linings.",
   "t": "融点が高いため、耐火性セラミックスは炉の内張りに使われます。",
   "d": [
    "ductile",
    "flexible",
    "transparent"
   ]
  },
  {
   "id": "rc003",
   "c": "intro",
   "w": "catastrophic",
   "p": "catastrophic failure",
   "j": "壊滅的な破壊",
   "s": "Flaws in a brittle ceramic can trigger ___ failure under tensile load.",
   "t": "脆いセラミックスでは、欠陥が引張荷重下で壊滅的な破壊を引き起こすことがあります。",
   "d": [
    "harmless",
    "elastic",
    "ductile"
   ]
  },
  {
   "id": "rc004",
   "c": "intro",
   "w": "compensate",
   "p": "compensate for the shortcomings of",
   "j": "〜の欠点を補う",
   "s": "Adding a ductile phase can ___ for the brittleness of the ceramic matrix.",
   "t": "延性相を加えると、セラミックスマトリックスの脆さを補えます。",
   "d": [
    "depend",
    "rely",
    "wait"
   ]
  },
  {
   "id": "rc005",
   "c": "intro",
   "w": "complement",
   "p": "complement each other",
   "j": "互いに補い合う",
   "s": "The strength of the fibers and the stiffness of the matrix ___ each other.",
   "t": "繊維の強度とマトリックスの剛性は互いに補い合います。",
   "d": [
    "contradict",
    "repel",
    "replace"
   ]
  },
  {
   "id": "rc006",
   "c": "intro",
   "w": "advantage",
   "p": "take advantage of",
   "j": "〜の長所を活かす",
   "s": "Hybrid composites take ___ of the high thermal conductivity of metals.",
   "t": "ハイブリッド複合材料は、金属の高い熱伝導率という長所を活かします。",
   "d": [
    "benefit",
    "profit",
    "merit"
   ]
  },
  {
   "id": "rc007",
   "c": "intro",
   "w": "synergistic",
   "p": "a synergistic effect",
   "j": "相乗効果",
   "s": "A ___ effect between the fibers and the interphase improves toughness.",
   "t": "繊維と界面相の相乗効果が靭性を高めます。",
   "d": [
    "negative",
    "random",
    "opposite"
   ]
  },
  {
   "id": "rc008",
   "c": "intro",
   "w": "embedded",
   "p": "SiC fibers embedded in a SiC matrix",
   "j": "SiCマトリックスに埋め込まれたSiC繊維",
   "s": "Continuous SiC fibers are ___ in a SiC matrix.",
   "t": "連続SiC繊維がSiCマトリックス中に埋め込まれています。",
   "d": [
    "dissolved",
    "evaporated",
    "printed"
   ]
  },
  {
   "id": "rc009",
   "c": "intro",
   "w": "interphase",
   "p": "a fiber/matrix interphase",
   "j": "繊維とマトリックスの間の界面相",
   "s": "A BN ___ was deposited on the fiber surface by CVD.",
   "t": "繊維表面にCVDでBN界面相を堆積させました。",
   "d": [
    "impurity",
    "electrode",
    "solvent"
   ]
  },
  {
   "id": "rc010",
   "c": "intro",
   "w": "harsh",
   "p": "harsh environments",
   "j": "過酷な環境",
   "s": "SiC/SiC composites are expected to serve in ___ environments such as jet engines.",
   "t": "SiC/SiC複合材料は、ジェットエンジンのような過酷な環境での使用が期待されています。",
   "d": [
    "mild",
    "gentle",
    "friendly"
   ]
  },
  {
   "id": "rc011",
   "c": "intro",
   "w": "covalently",
   "p": "a covalently bonded ceramic",
   "j": "共有結合性のセラミックス",
   "s": "SiC is a ___ bonded ceramic with low atomic diffusivity.",
   "t": "SiCは原子の拡散が遅い、共有結合性のセラミックスです。",
   "d": [
    "weakly",
    "ionically",
    "metallically"
   ]
  },
  {
   "id": "rc012",
   "c": "intro",
   "w": "withstand",
   "p": "withstand high temperatures",
   "j": "高温に耐える",
   "s": "Nickel-based superalloys cannot ___ temperatures above about 1100 °C.",
   "t": "ニッケル基超合金は約1100 °Cを超える温度には耐えられません。",
   "d": [
    "absorb",
    "produce",
    "require"
   ]
  },
  {
   "id": "rc013",
   "c": "intro",
   "w": "reduce",
   "p": "reduce the amount of cooling air",
   "j": "冷却空気の量を減らす",
   "s": "Ceramic parts tolerate hotter gas, so engines can ___ the amount of cooling air and improve efficiency.",
   "t": "セラミックス部品はより高温のガスに耐えるため、冷却空気の量を減らして効率を高められます。",
   "d": [
    "double",
    "increase",
    "multiply"
   ]
  },
  {
   "id": "rc014",
   "c": "intro",
   "w": "replace",
   "p": "replace A with B",
   "j": "AをBに置き換える",
   "s": "Engineers aim to ___ metallic components with ceramic ones to reduce weight.",
   "t": "技術者は軽量化のために、金属部品をセラミックス部品に置き換えることを目指しています。",
   "d": [
    "combine",
    "compare",
    "remove"
   ]
  },
  {
   "id": "rc015",
   "c": "intro",
   "w": "sputtering",
   "p": "a low sputtering yield",
   "j": "低いスパッタリング収率",
   "s": "Tungsten has a high melting point and a low ___ yield.",
   "t": "タングステンは融点が高く、スパッタリング収率が低い材料です。",
   "d": [
    "tunneling",
    "swelling",
    "bonding"
   ]
  },
  {
   "id": "rc016",
   "c": "intro",
   "w": "retention",
   "p": "low tritium retention",
   "j": "トリチウム保持量が少ない",
   "s": "Low tritium ___ is desirable for plasma-facing materials.",
   "t": "プラズマ対向材料には、トリチウムの保持量が少ないことが望まれます。",
   "d": [
    "formation",
    "collision",
    "rotation"
   ]
  },
  {
   "id": "rc017",
   "c": "intro",
   "w": "trade-off",
   "p": "a trade-off between A and B",
   "j": "AとBのトレードオフ",
   "s": "There is a ___ between thermal conductivity and mechanical strength.",
   "t": "熱伝導率と機械的強度の間にはトレードオフがあります。",
   "d": [
    "coincidence",
    "agreement",
    "reaction"
   ]
  },
  {
   "id": "rc018",
   "c": "intro",
   "w": "sacrificing",
   "p": "without sacrificing",
   "j": "〜を犠牲にすることなく",
   "s": "The hybrid design improves toughness without ___ strength.",
   "t": "このハイブリッド設計は、強度を犠牲にせずに靭性を高めます。",
   "d": [
    "predicting",
    "sintering",
    "coating"
   ]
  },
  {
   "id": "rc019",
   "c": "intro",
   "w": "unresolved",
   "p": "remain unresolved",
   "j": "未解決のままである",
   "s": "Despite recent progress, the reliability issue remains ___.",
   "t": "最近の進歩にもかかわらず、信頼性の問題は未解決のままです。",
   "d": [
    "negligible",
    "transparent",
    "isotropic"
   ]
  },
  {
   "id": "rc020",
   "c": "intro",
   "w": "precursory",
   "p": "without precursory signs",
   "j": "予兆なしに",
   "s": "The fracture occurred without any ___ signs of damage.",
   "t": "破壊は、損傷の予兆なしに起こりました。",
   "d": [
    "elastic",
    "thermal",
    "recursive"
   ]
  },
  {
   "id": "rc021",
   "c": "intro",
   "w": "scatter",
   "p": "a large scatter in strength",
   "j": "強度の大きなばらつき",
   "s": "Monolithic ceramics show a large ___ in strength because of random flaws.",
   "t": "モノリシックセラミックスは、ランダムな欠陥のため強度のばらつきが大きくなります。",
   "d": [
    "increase",
    "decrease",
    "gradient"
   ]
  },
  {
   "id": "rc022",
   "c": "intro",
   "w": "track",
   "p": "a proven track record",
   "j": "確かな実績",
   "s": "The material has no proven ___ record in long-term service.",
   "t": "この材料には、長期使用での確かな実績がありません。",
   "d": [
    "truck",
    "trace",
    "trial"
   ]
  },
  {
   "id": "rc023",
   "c": "intro",
   "w": "stringent",
   "p": "stringent requirements",
   "j": "厳しい要求",
   "s": "The aerospace industry imposes ___ requirements on reliability.",
   "t": "航空宇宙産業は信頼性に厳しい要求を課しています。",
   "d": [
    "lenient",
    "optional",
    "casual"
   ]
  },
  {
   "id": "rc024",
   "c": "intro",
   "w": "novel",
   "p": "a novel design concept",
   "j": "新しい設計概念",
   "s": "In this study, we propose a ___ design concept for SiC/SiC composites.",
   "t": "本研究では、SiC/SiC複合材料の新しい設計概念を提案します。",
   "d": [
    "obsolete",
    "ordinary",
    "ancient"
   ]
  },
  {
   "id": "rc025",
   "c": "intro",
   "w": "incorporate",
   "p": "incorporate metal wires into",
   "j": "〜に金属ワイヤーを組み込む",
   "s": "We ___ tungsten wires into the SiC matrix to improve toughness.",
   "t": "靭性を高めるため、SiCマトリックスにタングステンワイヤーを組み込みました。",
   "d": [
    "evaporate",
    "dissolve",
    "calibrate"
   ]
  },
  {
   "id": "rc026",
   "c": "intro",
   "w": "ductile",
   "p": "ductile reinforcement",
   "j": "延性のある強化材",
   "s": "Tungsten wires act as a ___ reinforcement that deforms plastically.",
   "t": "タングステンワイヤーは、塑性変形する延性強化材として働きます。",
   "d": [
    "brittle",
    "porous",
    "amorphous"
   ]
  },
  {
   "id": "rc027",
   "c": "intro",
   "w": "gap",
   "p": "fill this gap",
   "j": "この空白を埋める",
   "s": "To help fill this ___, we examine the influence of oxygen content on strength.",
   "t": "この研究の空白を埋めるため、酸素量が強度に与える影響を調べます。",
   "d": [
    "crack",
    "pore",
    "gas"
   ]
  },
  {
   "id": "rc028",
   "c": "intro",
   "w": "comprehensive",
   "p": "a comprehensive understanding",
   "j": "包括的な理解",
   "s": "A ___ understanding of the oxidation mechanism is therefore sought.",
   "t": "そのため、酸化機構の包括的な理解が求められています。",
   "d": [
    "accidental",
    "scattered",
    "fragile"
   ]
  },
  {
   "id": "rc029",
   "c": "intro",
   "w": "scarcely",
   "p": "have scarcely been obtained",
   "j": "ほとんど得られていない",
   "s": "Reliable experimental data on this phenomenon have ___ been obtained.",
   "t": "この現象に関する信頼できる実験データは、ほとんど得られていません。",
   "d": [
    "frequently",
    "easily",
    "widely"
   ]
  },
  {
   "id": "rc030",
   "c": "intro",
   "w": "systematically",
   "p": "has not been systematically studied",
   "j": "系統的に研究されていない",
   "s": "The effect of fiber orientation has not been ___ studied.",
   "t": "繊維の配向の影響は、系統的には研究されていません。",
   "d": [
    "accidentally",
    "suddenly",
    "nearly"
   ]
  },
  {
   "id": "rc031",
   "c": "intro",
   "w": "elucidate",
   "p": "elucidate the mechanism",
   "j": "機構を解明する",
   "s": "This work aims to ___ the factors governing densification.",
   "t": "本研究は、緻密化を支配する因子を解明することを目的とします。",
   "d": [
    "evaporate",
    "cancel",
    "postpone"
   ]
  },
  {
   "id": "rc032",
   "c": "intro",
   "w": "considerable",
   "p": "attracted considerable attention",
   "j": "大きな注目を集めた",
   "s": "SiC/SiC composites have attracted ___ attention as structural materials.",
   "t": "SiC/SiC複合材料は構造材料として大きな注目を集めています。",
   "d": [
    "negligible",
    "scarce",
    "minimal"
   ]
  },
  {
   "id": "rc033",
   "c": "intro",
   "w": "extensively",
   "p": "have been extensively studied",
   "j": "広く研究されてきた",
   "s": "The oxidation of SiC has been ___ studied for decades, and many papers are available.",
   "t": "SiCの酸化は数十年にわたって広く研究され、多くの論文があります。",
   "d": [
    "rarely",
    "reluctantly",
    "secretly"
   ]
  },
  {
   "id": "rc034",
   "c": "intro",
   "w": "drawback",
   "p": "a major drawback",
   "j": "大きな欠点",
   "s": "A major ___ of this process is its long processing time.",
   "t": "このプロセスの大きな欠点は、処理時間が長いことです。",
   "d": [
    "benefit",
    "advantage",
    "merit"
   ]
  },
  {
   "id": "rc035",
   "c": "intro",
   "w": "virtue",
   "p": "by virtue of",
   "j": "〜のおかげで",
   "s": "By ___ of its covalent bonds, SiC keeps its strength at high temperature.",
   "t": "共有結合のおかげで、SiCは高温でも強度を保ちます。",
   "d": [
    "cause",
    "habit",
    "right"
   ]
  },
  {
   "id": "rc036",
   "c": "intro",
   "w": "counterpart",
   "p": "compared with its counterpart",
   "j": "対応するものと比べて",
   "s": "Compared with its dense ___, the porous material has a lower thermal conductivity.",
   "t": "緻密な同種材料と比べると、多孔質材料は熱伝導率が低くなります。",
   "d": [
    "contract",
    "content",
    "context"
   ]
  },
  {
   "id": "rc037",
   "c": "intro",
   "w": "ductility",
   "p": "lack of ductility",
   "j": "延性の欠如",
   "s": "Ceramics suffer from a lack of ___, so they cannot deform plastically.",
   "t": "セラミックスは延性に欠けるため、塑性変形できません。",
   "d": [
    "hardness",
    "density",
    "stiffness"
   ]
  },
  {
   "id": "rc038",
   "c": "intro",
   "w": "hybrid",
   "p": "a hybrid composite",
   "j": "ハイブリッド複合材料",
   "s": "A ceramic–metal ___ composite combines the advantages of both.",
   "t": "セラミックスと金属のハイブリッド複合材料は、両者の長所を併せ持ちます。",
   "d": [
    "random",
    "identical",
    "isolated"
   ]
  },
  {
   "id": "rc039",
   "c": "intro",
   "w": "sliding",
   "p": "frictional sliding",
   "j": "摩擦による滑り",
   "s": "Energy is dissipated by interfacial debonding and frictional ___.",
   "t": "エネルギーは、界面の剥離と摩擦による滑りで散逸します。",
   "d": [
    "melting",
    "oxidation",
    "sintering"
   ]
  },
  {
   "id": "rc040",
   "c": "intro",
   "w": "embrittlement",
   "p": "oxidation embrittlement",
   "j": "酸化による脆化",
   "s": "Oxygen penetration along cracks causes oxidation ___ of the interphase.",
   "t": "き裂に沿った酸素の侵入が、界面相の酸化脆化を引き起こします。",
   "d": [
    "softening",
    "swelling",
    "melting"
   ]
  },
  {
   "id": "rc041",
   "c": "exp",
   "w": "nominal",
   "p": "a nominal purity of",
   "j": "公称純度",
   "s": "A powder with a ___ purity of 99.9% was purchased from the supplier.",
   "t": "公称純度99.9%の粉末を供給元から購入しました。",
   "d": [
    "accidental",
    "negative",
    "visual"
   ]
  },
  {
   "id": "rc042",
   "c": "exp",
   "w": "ultrasonically",
   "p": "ultrasonically cleaned",
   "j": "超音波洗浄した",
   "s": "The specimens were ___ cleaned in ethanol for 10 min.",
   "t": "試験片をエタノール中で10分間、超音波洗浄しました。",
   "d": [
    "spontaneously",
    "conceptually",
    "statistically"
   ]
  },
  {
   "id": "rc043",
   "c": "exp",
   "w": "mirror",
   "p": "mirror-polished",
   "j": "鏡面研磨した",
   "s": "One surface of each specimen was ___-polished.",
   "t": "各試験片の片面を鏡面研磨しました。",
   "d": [
    "rough",
    "dry",
    "hot"
   ]
  },
  {
   "id": "rc044",
   "c": "exp",
   "w": "annealed",
   "p": "The samples were annealed",
   "j": "試料を焼きなました",
   "s": "The samples were ___ in a tube furnace at 1000 °C for 2 h under flowing argon.",
   "t": "試料を管状炉で、Ar気流中1000 °Cで2時間焼きなましました。",
   "d": [
    "etched",
    "dissolved",
    "indexed"
   ]
  },
  {
   "id": "rc045",
   "c": "exp",
   "w": "pyrolyzed",
   "p": "pyrolyzed in an inert atmosphere",
   "j": "不活性雰囲気で熱分解した",
   "s": "The polymer precursor was ___ in an argon atmosphere at 1200 °C.",
   "t": "高分子前駆体をAr雰囲気中1200 °Cで熱分解しました。",
   "d": [
    "polished",
    "sectioned",
    "calibrated"
   ]
  },
  {
   "id": "rc046",
   "c": "exp",
   "w": "dropwise",
   "p": "added dropwise",
   "j": "滴下した",
   "s": "The reagent was added ___ to the solution under stirring.",
   "t": "試薬を撹拌しながら溶液に滴下しました。",
   "d": [
    "violently",
    "invisibly",
    "permanently"
   ]
  },
  {
   "id": "rc047",
   "c": "exp",
   "w": "embedded",
   "p": "embedded in resin",
   "j": "樹脂に埋め込んだ",
   "s": "The samples were ___ in epoxy resin and polished with diamond paste.",
   "t": "試料をエポキシ樹脂に埋め込み、ダイヤモンドペーストで研磨しました。",
   "d": [
    "vaporized",
    "crystallized",
    "extruded"
   ]
  },
  {
   "id": "rc048",
   "c": "exp",
   "w": "etched",
   "p": "etched in reagent prior to observation",
   "j": "観察前にエッチングした",
   "s": "The polished surfaces were ___ to reveal the grain boundaries.",
   "t": "粒界を現出させるため、研磨面をエッチングしました。",
   "d": [
    "quenched",
    "doped",
    "indexed"
   ]
  },
  {
   "id": "rc049",
   "c": "exp",
   "w": "threshold",
   "p": "a threshold value",
   "j": "しきい値",
   "s": "A ___ value was set to convert the micrograph into a binary image.",
   "t": "組織写真を二値画像にするため、しきい値を設定しました。",
   "d": [
    "moisture",
    "density",
    "velocity"
   ]
  },
  {
   "id": "rc050",
   "c": "exp",
   "w": "calibrated",
   "p": "calibrated against a certified standard",
   "j": "認証標準で校正した",
   "s": "The thermocouple was ___ against a certified reference material.",
   "t": "熱電対を認証標準物質で校正しました。",
   "d": [
    "synthesized",
    "sintered",
    "dispersed"
   ]
  },
  {
   "id": "rc051",
   "c": "exp",
   "w": "gauge",
   "p": "gauge area",
   "j": "標点部",
   "s": "The strain was recorded by an extensometer attached to the ___ section.",
   "t": "ひずみは、標点部に取り付けた伸び計で記録しました。",
   "d": [
    "loose",
    "warm",
    "bright"
   ]
  },
  {
   "id": "rc052",
   "c": "exp",
   "w": "reproducibility",
   "p": "to assess reproducibility",
   "j": "再現性を評価するために",
   "s": "Each test was repeated three times to assess ___.",
   "t": "再現性を評価するため、各試験を3回繰り返しました。",
   "d": [
    "solubility",
    "viscosity",
    "porosity"
   ]
  },
  {
   "id": "rc053",
   "c": "exp",
   "w": "ambient",
   "p": "under ambient conditions",
   "j": "常温常圧の環境で",
   "s": "All tests were conducted under ___ conditions.",
   "t": "すべての試験を常温常圧の環境で行いました。",
   "d": [
    "hostile",
    "arbitrary",
    "fictional"
   ]
  },
  {
   "id": "rc054",
   "c": "result",
   "w": "function",
   "p": "as a function of",
   "j": "〜の関数として",
   "s": "Fig. 3 shows the relative density as a ___ of sintering temperature.",
   "t": "図3は、相対密度を焼結温度の関数として示しています。",
   "d": [
    "factor",
    "cause",
    "part"
   ]
  },
  {
   "id": "rc055",
   "c": "result",
   "w": "summarized",
   "p": "summarized in Table",
   "j": "表にまとめた",
   "s": "The results are ___ in Table 2.",
   "t": "結果は表2にまとめています。",
   "d": [
    "stirred",
    "sintered",
    "etched"
   ]
  },
  {
   "id": "rc056",
   "c": "result",
   "w": "respectively",
   "p": "respectively",
   "j": "それぞれ",
   "s": "The densities of A and B were 3.1 and 3.2 g/cm³, ___.",
   "t": "AとBの密度は、それぞれ3.1と3.2 g/cm³でした。",
   "d": [
    "however",
    "moreover",
    "therefore"
   ]
  },
  {
   "id": "rc057",
   "c": "result",
   "w": "whereas",
   "p": "whereas",
   "j": "一方〜",
   "s": "The hardness increased, ___ the toughness decreased.",
   "t": "硬さは増加した一方、靭性は低下しました。",
   "d": [
    "unless",
    "until",
    "once"
   ]
  },
  {
   "id": "rc058",
   "c": "result",
   "w": "linearly",
   "p": "increase linearly",
   "j": "直線的に増加する",
   "s": "The weight gain increases ___ with time, indicating a constant reaction rate.",
   "t": "重量増加は時間とともに直線的に増え、反応速度が一定であることを示します。",
   "d": [
    "exponentially",
    "randomly",
    "abruptly"
   ]
  },
  {
   "id": "rc059",
   "c": "result",
   "w": "depends",
   "p": "depends on",
   "j": "〜に依存する",
   "s": "The flexural strength strongly ___ on the grain size.",
   "t": "曲げ強度は結晶粒径に強く依存します。",
   "d": [
    "consists",
    "belongs",
    "differs"
   ]
  },
  {
   "id": "rc060",
   "c": "result",
   "w": "evidence",
   "p": "There is no evidence of",
   "j": "〜の証拠はない",
   "s": "There is no ___ of degradation caused by cyclic loading.",
   "t": "繰返し荷重による劣化の証拠はありません。",
   "d": [
    "reason",
    "result",
    "speed"
   ]
  },
  {
   "id": "rc061",
   "c": "result",
   "w": "deflected",
   "p": "were deflected by",
   "j": "〜で偏向された",
   "s": "The cracks propagated inwards and were ___ by the BN interphase.",
   "t": "き裂は内側へ進展し、BN界面相で偏向されました。",
   "d": [
    "melted",
    "oxidized",
    "polished"
   ]
  },
  {
   "id": "rc062",
   "c": "result",
   "w": "predominantly",
   "p": "predominantly",
   "j": "主として",
   "s": "XRD patterns indicate that the samples are ___ β-SiC.",
   "t": "XRDパターンから、試料は主としてβ-SiCであることが分かります。",
   "d": [
    "hardly",
    "barely",
    "never"
   ]
  },
  {
   "id": "rc063",
   "c": "result",
   "w": "unreacted",
   "p": "the presence of unreacted",
   "j": "未反応の〜の存在",
   "s": "The diffraction patterns showed the presence of ___ SiC and a newly formed silicide.",
   "t": "回折パターンには、未反応のSiCと新たに生成したケイ化物が見られました。",
   "d": [
    "unmeasured",
    "unfocused",
    "unfiltered"
   ]
  },
  {
   "id": "rc064",
   "c": "result",
   "w": "correspond",
   "p": "peaks corresponded to",
   "j": "ピークは〜に対応した",
   "s": "The strongest peaks ___ to β-SiC.",
   "t": "最も強いピークはβ-SiCに対応します。",
   "d": [
    "depend",
    "adhere",
    "listen"
   ]
  },
  {
   "id": "rc065",
   "c": "result",
   "w": "agreement",
   "p": "in good agreement with",
   "j": "〜とよく一致して",
   "s": "The calculated values are in good ___ with the experimental data.",
   "t": "計算値は実験データとよく一致しています。",
   "d": [
    "contrast",
    "conflict",
    "opposition"
   ]
  },
  {
   "id": "rc066",
   "c": "result",
   "w": "deviations",
   "p": "relative deviations",
   "j": "相対偏差",
   "s": "The relative ___ between the model and the data were below 5%.",
   "t": "モデルとデータの相対偏差は5%未満でした。",
   "d": [
    "directions",
    "durations",
    "distances"
   ]
  },
  {
   "id": "rc067",
   "c": "result",
   "w": "discrepancies",
   "p": "These discrepancies can be explained by",
   "j": "これらの食い違いは〜で説明できる",
   "s": "These ___ can be explained by differences in test conditions.",
   "t": "これらの食い違いは、試験条件の違いで説明できます。",
   "d": [
    "agreements",
    "similarities",
    "coincidences"
   ]
  },
  {
   "id": "rc068",
   "c": "result",
   "w": "implying",
   "p": "implying that",
   "j": "〜ということを示唆して",
   "s": "The strength was reduced by the addition of carbon, ___ that carbon weakens the grain boundaries.",
   "t": "炭素の添加で強度が低下したことは、炭素が粒界を弱めることを示唆しています。",
   "d": [
    "denying",
    "ignoring",
    "requesting"
   ]
  },
  {
   "id": "rc069",
   "c": "result",
   "w": "plausible",
   "p": "a plausible explanation",
   "j": "妥当な説明",
   "s": "Oxygen segregation is a ___ explanation for the observed grain growth.",
   "t": "酸素の偏析は、観察された粒成長の妥当な説明です。",
   "d": [
    "hostile",
    "porous",
    "gaseous"
   ]
  },
  {
   "id": "rc070",
   "c": "result",
   "w": "ruled",
   "p": "cannot be ruled out",
   "j": "否定できない",
   "s": "The influence of impurities cannot be ___ out at this stage.",
   "t": "現段階では、不純物の影響は否定できません。",
   "d": [
    "rolled",
    "pulled",
    "blown"
   ]
  },
  {
   "id": "rc071",
   "c": "result",
   "w": "densification",
   "p": "enhanced densification",
   "j": "緻密化の促進",
   "s": "The addition of 3 wt% Y2O3 led to enhanced ___: the relative density reached 98% at 1700 °C.",
   "t": "3 wt%のY2O3の添加で緻密化が進み、1700 °Cで相対密度が98%に達しました。",
   "d": [
    "oxidation",
    "corrosion",
    "erosion"
   ]
  },
  {
   "id": "rc072",
   "c": "result",
   "w": "abnormal",
   "p": "abnormal grain growth",
   "j": "異常粒成長",
   "s": "Excess additive caused ___ grain growth, producing a few very large grains.",
   "t": "添加剤が過剰だと異常粒成長が起こり、ごく少数の巨大な粒ができました。",
   "d": [
    "uniform",
    "isotropic",
    "suppressed"
   ]
  },
  {
   "id": "rc073",
   "c": "result",
   "w": "pinning",
   "p": "grain boundary pinning",
   "j": "粒界のピン止め",
   "s": "Fine second-phase particles cause grain boundary ___ and inhibit coarsening.",
   "t": "微細な第二相粒子が粒界をピン止めし、粗大化を抑えます。",
   "d": [
    "melting",
    "wetting",
    "cracking"
   ]
  },
  {
   "id": "rc074",
   "c": "result",
   "w": "segregation",
   "p": "grain boundary segregation",
   "j": "粒界偏析",
   "s": "Solute ___ at grain boundaries was confirmed by EDS line scans.",
   "t": "粒界での溶質の偏析が、EDS線分析で確認されました。",
   "d": [
    "evaporation",
    "oxidation",
    "sublimation"
   ]
  },
  {
   "id": "rc075",
   "c": "result",
   "w": "equiaxed",
   "p": "equiaxed grain morphology",
   "j": "等軸粒の形態",
   "s": "The grains were nearly spherical and ___, with an aspect ratio close to 1.",
   "t": "粒はほぼ球状の等軸粒で、アスペクト比は1に近い値でした。",
   "d": [
    "elongated",
    "lamellar",
    "columnar"
   ]
  },
  {
   "id": "rc076",
   "c": "result",
   "w": "heterogeneous",
   "p": "heterogeneous phase distribution",
   "j": "不均一な相分布",
   "s": "EDS maps revealed a ___ distribution of the secondary phase, with clusters near triple points.",
   "t": "EDSマップから、第二相は三重点付近に集まる不均一な分布を示しました。",
   "d": [
    "uniform",
    "homogeneous",
    "identical"
   ]
  },
  {
   "id": "rc077",
   "c": "result",
   "w": "residual",
   "p": "residual porosity",
   "j": "残留気孔率",
   "s": "The ___ porosity was below 2% after hot pressing.",
   "t": "ホットプレス後の残留気孔率は2%未満でした。",
   "d": [
    "visual",
    "nominal",
    "ambient"
   ]
  },
  {
   "id": "rc078",
   "c": "result",
   "w": "dissolution",
   "p": "dissolution and reprecipitation",
   "j": "溶解・再析出",
   "s": "Densification proceeded by ___ and reprecipitation in the transient liquid phase.",
   "t": "緻密化は、一時的な液相中での溶解と再析出によって進みました。",
   "d": [
    "evaporation",
    "oxidation",
    "sublimation"
   ]
  },
  {
   "id": "rc079",
   "c": "result",
   "w": "solubility",
   "p": "exceed the solubility limit",
   "j": "固溶限を超える",
   "s": "When the dopant content exceeded the ___ limit, a secondary phase precipitated.",
   "t": "ドーパント量が固溶限を超えると、第二相が析出しました。",
   "d": [
    "melting",
    "elastic",
    "safety"
   ]
  },
  {
   "id": "rc080",
   "c": "result",
   "w": "intergranular",
   "p": "intergranular fracture",
   "j": "粒界破壊",
   "s": "The fracture surface showed ___ fracture, with grains clearly visible along the crack path.",
   "t": "破面は粒界破壊を示し、き裂の経路に沿って粒がはっきり見えました。",
   "d": [
    "transgranular",
    "dimpled",
    "fibrous"
   ]
  },
  {
   "id": "rc081",
   "c": "result",
   "w": "pull-out",
   "p": "fiber pull-out",
   "j": "繊維の引き抜け",
   "s": "Long fiber ___ lengths on the fracture surface indicate weak interfacial bonding.",
   "t": "破面の繊維引き抜け長さが長いことは、界面結合が弱いことを示します。",
   "d": [
    "push-in",
    "tear-up",
    "drop-off"
   ]
  },
  {
   "id": "rc082",
   "c": "result",
   "w": "bridging",
   "p": "crack bridging",
   "j": "き裂の架橋",
   "s": "Crack ___ by intact fibers behind the crack tip reduces the stress intensity at the tip.",
   "t": "き裂先端の後ろで無傷の繊維がき裂を架橋し、先端の応力拡大を小さくします。",
   "d": [
    "melting",
    "doping",
    "tilting"
   ]
  },
  {
   "id": "rc083",
   "c": "result",
   "w": "toughness",
   "p": "improve fracture toughness",
   "j": "破壊靭性を向上させる",
   "s": "Crack deflection at the interface improves fracture ___.",
   "t": "界面でのき裂偏向は破壊靭性を高めます。",
   "d": [
    "conductivity",
    "solubility",
    "porosity"
   ]
  },
  {
   "id": "rc084",
   "c": "result",
   "w": "flexural",
   "p": "flexural strength",
   "j": "曲げ強度",
   "s": "The ___ strength was measured by three-point bending.",
   "t": "曲げ強度は3点曲げ試験で測定しました。",
   "d": [
    "thermal",
    "magnetic",
    "optical"
   ]
  },
  {
   "id": "rc085",
   "c": "result",
   "w": "Weibull",
   "p": "Weibull modulus",
   "j": "ワイブル係数",
   "s": "A high ___ modulus indicates a narrow scatter in strength.",
   "t": "ワイブル係数が高いことは、強度のばらつきが小さいことを示します。",
   "d": [
    "bulk",
    "shear",
    "storage"
   ]
  },
  {
   "id": "rc086",
   "c": "result",
   "w": "anisotropic",
   "p": "anisotropic thermal conductivity",
   "j": "異方性のある熱伝導率",
   "s": "The composite shows ___ thermal conductivity, higher along the fibers than through the thickness.",
   "t": "この複合材料は異方性のある熱伝導率を示し、繊維方向のほうが厚さ方向より高くなります。",
   "d": [
    "isotropic",
    "uniform",
    "constant"
   ]
  },
  {
   "id": "rc087",
   "c": "result",
   "w": "mismatch",
   "p": "thermal expansion mismatch",
   "j": "熱膨張の不整合",
   "s": "Microcracks formed on cooling because of the thermal expansion ___ between the fiber and the matrix.",
   "t": "繊維とマトリックスの熱膨張の不整合により、冷却中にマイクロクラックが生じました。",
   "d": [
    "agreement",
    "balance",
    "match"
   ]
  },
  {
   "id": "rc088",
   "c": "result",
   "w": "shock",
   "p": "thermal shock resistance",
   "j": "耐熱衝撃性",
   "s": "Good thermal ___ resistance is needed for rapid heating and cooling cycles.",
   "t": "急速な加熱・冷却の繰返しには、優れた耐熱衝撃性が必要です。",
   "d": [
    "wave",
    "noise",
    "tune"
   ]
  },
  {
   "id": "rc089",
   "c": "result",
   "w": "correlation",
   "p": "a strong correlation between",
   "j": "〜の強い相関",
   "s": "There is a strong ___ between density and strength.",
   "t": "密度と強度の間には強い相関があります。",
   "d": [
    "collision",
    "reaction",
    "solution"
   ]
  },
  {
   "id": "rc090",
   "c": "result",
   "w": "marginal",
   "p": "a marginal decrease",
   "j": "わずかな低下",
   "s": "Adding 1 wt% of the additive caused only a ___ decrease in hardness.",
   "t": "添加剤を1 wt%加えても、硬さはわずかに低下しただけでした。",
   "d": [
    "dramatic",
    "substantial",
    "drastic"
   ]
  },
  {
   "id": "rc091",
   "c": "result",
   "w": "pronounced",
   "p": "a pronounced dependence",
   "j": "顕著な依存性",
   "s": "The strength showed a ___ dependence on porosity.",
   "t": "強度は気孔率に顕著に依存しました。",
   "d": [
    "negligible",
    "random",
    "hidden"
   ]
  },
  {
   "id": "rc092",
   "c": "result",
   "w": "uncertainty",
   "p": "within experimental uncertainty",
   "j": "実験誤差の範囲内で",
   "s": "The two values agree within experimental ___.",
   "t": "2つの値は、実験誤差の範囲内で一致しています。",
   "d": [
    "certainty",
    "absence",
    "success"
   ]
  },
  {
   "id": "rc093",
   "c": "result",
   "w": "detection",
   "p": "beyond the detection limit",
   "j": "検出限界を超えて",
   "s": "Impurities were below the ___ limit of EDS.",
   "t": "不純物はEDSの検出限界未満でした。",
   "d": [
    "melting",
    "elastic",
    "safety"
   ]
  },
  {
   "id": "rc094",
   "c": "result",
   "w": "stem",
   "p": "stem from microstructural defects",
   "j": "微細構造の欠陥に由来する",
   "s": "The large scatter in strength may ___ from microstructural defects.",
   "t": "強度の大きなばらつきは、微細構造の欠陥に由来するかもしれません。",
   "d": [
    "escape",
    "depart",
    "retreat"
   ]
  },
  {
   "id": "rc095",
   "c": "result",
   "w": "governed",
   "p": "primarily governed by",
   "j": "主に〜に支配される",
   "s": "The creep rate is primarily ___ by grain boundary sliding.",
   "t": "クリープ速度は、主に粒界すべりに支配されます。",
   "d": [
    "painted",
    "dissolved",
    "scheduled"
   ]
  },
  {
   "id": "rc096",
   "c": "result",
   "w": "Contrary",
   "p": "contrary to the expected trend",
   "j": "予想された傾向に反して",
   "s": "___ to the expected trend, the strength increased with porosity.",
   "t": "予想された傾向に反して、強度は気孔率とともに増加しました。",
   "d": [
    "Equal",
    "Close",
    "Next"
   ]
  },
  {
   "id": "rc097",
   "c": "result",
   "w": "poorly",
   "p": "remains poorly understood",
   "j": "依然として十分に解明されていない",
   "s": "The mechanism of interfacial reaction remains ___ understood.",
   "t": "界面反応の機構は、依然として十分に解明されていません。",
   "d": [
    "fully",
    "well",
    "widely"
   ]
  },
  {
   "id": "rc098",
   "c": "append",
   "w": "Consequently",
   "p": "Therefore, / Thus, / Consequently,",
   "j": "したがって",
   "s": "The pores were closed by 1600 °C. ___, the relative density exceeded 98%.",
   "t": "気孔は1600 °Cまでに閉じました。その結果、相対密度は98%を超えました。",
   "d": [
    "Nevertheless",
    "In contrast",
    "For example"
   ]
  },
  {
   "id": "rc099",
   "c": "append",
   "w": "Nevertheless",
   "p": "However, / Nevertheless, / Nonetheless,",
   "j": "それでもなお",
   "s": "The model has limitations. ___, it reproduces the main trend well.",
   "t": "このモデルには限界があります。それでも、主な傾向はよく再現します。",
   "d": [
    "Consequently",
    "Therefore",
    "Furthermore"
   ]
  },
  {
   "id": "rc100",
   "c": "append",
   "w": "Furthermore",
   "p": "In addition, / Moreover, / Furthermore,",
   "j": "さらに",
   "s": "The process reduces cost. ___, it shortens the processing time.",
   "t": "このプロセスはコストを下げます。さらに、処理時間も短縮します。",
   "d": [
    "However",
    "In contrast",
    "Nevertheless"
   ]
  },
  {
   "id": "rc101",
   "c": "append",
   "w": "Subsequently",
   "p": "Then, / Subsequently,",
   "j": "その後",
   "s": "The powder was dried and ___ sintered at 1800 °C.",
   "t": "粉末を乾燥し、その後1800 °Cで焼結しました。",
   "d": [
    "previously",
    "nevertheless",
    "alternatively"
   ]
  },
  {
   "id": "rc102",
   "c": "append",
   "w": "Unlike",
   "p": "Unlike A, B",
   "j": "Aと違って、B",
   "s": "___ metals, ceramics are inherently brittle.",
   "t": "金属と違って、セラミックスは本質的に脆い材料です。",
   "d": [
    "Because",
    "Although",
    "Whereas"
   ]
  },
  {
   "id": "rc103",
   "c": "append",
   "w": "Owing",
   "p": "Because of / Due to / Owing to",
   "j": "〜のため",
   "s": "___ to its low density, SiC is attractive for aerospace use.",
   "t": "密度が低いため、SiCは航空宇宙用途で魅力的です。",
   "d": [
    "Prior",
    "Next",
    "Similar"
   ]
  },
  {
   "id": "rc104",
   "c": "append",
   "w": "Given",
   "p": "Given that / Considering that",
   "j": "〜を考えると",
   "s": "___ that the sample is thin, radiative heat loss is negligible.",
   "t": "試料が薄いことを考えると、放射による熱損失は無視できます。",
   "d": [
    "Unless",
    "Until",
    "Whether"
   ]
  },
  {
   "id": "rc105",
   "c": "append",
   "w": "exhibit",
   "p": "exhibit / show / display",
   "j": "〜を示す",
   "s": "The composite ___ pseudo-ductile behavior under tensile loading.",
   "t": "この複合材料は、引張荷重下で擬似延性的な挙動を示します。",
   "d": [
    "prevent",
    "withstand",
    "satisfy"
   ]
  },
  {
   "id": "rc106",
   "c": "append",
   "w": "suppress",
   "p": "prevent / suppress / inhibit",
   "j": "〜を抑える",
   "s": "A BN coating can ___ crack propagation into the fibers.",
   "t": "BNコーティングは、き裂が繊維へ進展するのを抑えられます。",
   "d": [
    "achieve",
    "exhibit",
    "meet"
   ]
  },
  {
   "id": "rc107",
   "c": "append",
   "w": "mitigate",
   "p": "overcome / mitigate / alleviate",
   "j": "〜を緩和する",
   "s": "Adding a ductile phase can ___ the brittleness problem.",
   "t": "延性相を加えると、脆さの問題を緩和できます。",
   "d": [
    "meet",
    "bear",
    "achieve"
   ]
  },
  {
   "id": "rc108",
   "c": "append",
   "w": "withstand",
   "p": "withstand / endure / tolerate",
   "j": "〜に耐える",
   "s": "The component must ___ a heat flux of 10 MW/m² without cracking.",
   "t": "この部材は、割れずに10 MW/m²の熱流束に耐えなければなりません。",
   "d": [
    "propose",
    "achieve",
    "address"
   ]
  },
  {
   "id": "rc109",
   "c": "append",
   "w": "ensure",
   "p": "ensure / guarantee",
   "j": "〜を確実にする",
   "s": "Proof testing is used to ___ the reliability of ceramic components.",
   "t": "セラミックス部品の信頼性を確実にするため、保証試験が行われます。",
   "d": [
    "induce",
    "trigger",
    "absorb"
   ]
  },
  {
   "id": "rc110",
   "c": "append",
   "w": "meet",
   "p": "meet / satisfy",
   "j": "〜を満たす",
   "s": "The material must ___ the requirements for aerospace use.",
   "t": "この材料は、航空宇宙用途の要求を満たす必要があります。",
   "d": [
    "bear",
    "arrest",
    "bridge"
   ]
  },
  {
   "id": "rc111",
   "c": "append",
   "w": "address",
   "p": "address / tackle",
   "j": "〜に取り組む",
   "s": "This study aims to ___ the issue of unpredictable failure.",
   "t": "本研究は、予測できない破壊という問題に取り組むことを目的とします。",
   "d": [
    "arrest",
    "bridge",
    "dissipate"
   ]
  },
  {
   "id": "rc112",
   "c": "append",
   "w": "dissipate",
   "p": "dissipate / absorb",
   "j": "〜を散逸させる",
   "s": "Fiber pull-out can ___ fracture energy.",
   "t": "繊維の引き抜けは、破壊エネルギーを散逸させます。",
   "d": [
    "propose",
    "satisfy",
    "tackle"
   ]
  },
  {
   "id": "rc113",
   "c": "append",
   "w": "induce",
   "p": "induce / cause / trigger",
   "j": "〜を引き起こす",
   "s": "Thermal mismatch can ___ microcracks in the matrix.",
   "t": "熱的な不整合は、マトリックスにマイクロクラックを生じさせます。",
   "d": [
    "ensure",
    "tackle",
    "satisfy"
   ]
  },
  {
   "id": "rc114",
   "c": "append",
   "w": "attained",
   "p": "achieve / attain / realize",
   "j": "〜を達成する",
   "s": "A relative density of 99% was ___ by hot pressing at 1800 °C.",
   "t": "1800 °Cのホットプレスで、相対密度99%を達成しました。",
   "d": [
    "absorbed",
    "arrested",
    "bridged"
   ]
  },
  {
   "id": "rc115",
   "c": "append",
   "w": "bear",
   "p": "withstand / bear / carry",
   "j": "〜を負担する",
   "s": "The fibers ___ most of the load after matrix cracking.",
   "t": "マトリックスが割れたあとは、繊維が荷重の大部分を負担します。",
   "d": [
    "arrest",
    "deflect",
    "bridge"
   ]
  }
 ],
 "mean": [
  {
   "id": "rm001",
   "c": "abstract",
   "e": "this study aims to clarify",
   "j": "本研究は〜を明らかにすることを目的とする"
  },
  {
   "id": "rm002",
   "c": "abstract",
   "e": "with a particular focus on [X]",
   "j": "特に[X]に着目して"
  },
  {
   "id": "rm003",
   "c": "abstract",
   "e": "a systematic investigation was conducted",
   "j": "系統的な検討を行った"
  },
  {
   "id": "rm004",
   "c": "abstract",
   "e": "a combined experimental and computational approach",
   "j": "実験と計算を組み合わせた手法"
  },
  {
   "id": "rm005",
   "c": "abstract",
   "e": "the key findings are summarized as follows",
   "j": "主な知見を以下にまとめる"
  },
  {
   "id": "rm006",
   "c": "abstract",
   "e": "the main conclusions are as follows",
   "j": "主な結論は次のとおりである"
  },
  {
   "id": "rm007",
   "c": "abstract",
   "e": "taken as a whole",
   "j": "全体として"
  },
  {
   "id": "rm008",
   "c": "abstract",
   "e": "these findings shed light on [X]",
   "j": "これらの知見は[X]の理解に役立つ"
  },
  {
   "id": "rm009",
   "c": "abstract",
   "e": "offers new insight into [X]",
   "j": "[X]に新たな知見を与える"
  },
  {
   "id": "rm010",
   "c": "abstract",
   "e": "lays the groundwork for [X]",
   "j": "[X]の基礎を築く"
  },
  {
   "id": "rm011",
   "c": "abstract",
   "e": "paves the way for [X]",
   "j": "[X]への道を開く"
  },
  {
   "id": "rm012",
   "c": "abstract",
   "e": "has practical implications for [X]",
   "j": "[X]に実用上の意味をもつ"
  },
  {
   "id": "rm013",
   "c": "abstract",
   "e": "provides a design guideline for [X]",
   "j": "[X]の設計指針を与える"
  },
  {
   "id": "rm014",
   "c": "abstract",
   "e": "a promising route toward [X]",
   "j": "[X]への有望な手段"
  },
  {
   "id": "rm015",
   "c": "abstract",
   "e": "a viable alternative to [X]",
   "j": "[X]の実用的な代替"
  },
  {
   "id": "rm016",
   "c": "abstract",
   "e": "feasibility was successfully demonstrated",
   "j": "実現可能性を実証した"
  },
  {
   "id": "rm017",
   "c": "abstract",
   "e": "a proof of concept",
   "j": "概念実証"
  },
  {
   "id": "rm018",
   "c": "abstract",
   "e": "scope of the present study",
   "j": "本研究の範囲"
  },
  {
   "id": "rm019",
   "c": "abstract",
   "e": "beyond the scope of this work",
   "j": "本研究の範囲外である"
  },
  {
   "id": "rm020",
   "c": "abstract",
   "e": "remains to be clarified",
   "j": "今後の解明が必要である"
  },
  {
   "id": "rm021",
   "c": "abstract",
   "e": "warrants further investigation",
   "j": "さらに検討する価値がある"
  },
  {
   "id": "rm022",
   "c": "abstract",
   "e": "an open question",
   "j": "未解決の問題"
  },
  {
   "id": "rm023",
   "c": "abstract",
   "e": "future work should address [X]",
   "j": "今後の研究では[X]に取り組むべきである"
  },
  {
   "id": "rm024",
   "c": "abstract",
   "e": "a natural next step",
   "j": "自然な次の段階"
  },
  {
   "id": "rm025",
   "c": "abstract",
   "e": "long-term performance under service conditions",
   "j": "使用環境下の⻑期性能"
  },
  {
   "id": "rm026",
   "c": "abstract",
   "e": "scale-up to practical components",
   "j": "実用部材への大型化"
  },
  {
   "id": "rm027",
   "c": "abstract",
   "e": "industrial applicability of the process",
   "j": "プロセスの工業的適用性"
  },
  {
   "id": "rm028",
   "c": "abstract",
   "e": "further optimization is required",
   "j": "さらなる最適化が必要である"
  },
  {
   "id": "rm029",
   "c": "abstract",
   "e": "should be validated experimentally",
   "j": "実験で検証する必要がある"
  },
  {
   "id": "rm030",
   "c": "abstract",
   "e": "extends previous knowledge of [X]",
   "j": "[X]の従来の知見を拡張する"
  },
  {
   "id": "rm031",
   "c": "abstract",
   "e": "bridges the gap between [X] and [Y]",
   "j": "[X]と[Y]の隔たりを埋める"
  },
  {
   "id": "rm032",
   "c": "abstract",
   "e": "reconciles the conflicting reports on [X]",
   "j": "[X]の相反する報告を矛盾なく説明する"
  },
  {
   "id": "rm033",
   "c": "abstract",
   "e": "to the best of our knowledge",
   "j": "著者の知る限り"
  },
  {
   "id": "rm034",
   "c": "abstract",
   "e": "has not been reported to date",
   "j": "これまで報告されていない"
  },
  {
   "id": "rm035",
   "c": "abstract",
   "e": "the novelty of this work lies in [X]",
   "j": "本研究の新規性は[X]にある"
  },
  {
   "id": "rm036",
   "c": "abstract",
   "e": "the central hypothesis is that [X]",
   "j": "中心となる仮説は[X]である"
  },
  {
   "id": "rm037",
   "c": "abstract",
   "e": "we hypothesized that [X]",
   "j": "[X]という仮説を立てた"
  },
  {
   "id": "rm038",
   "c": "abstract",
   "e": "the hypothesis was tested by [X]",
   "j": "[X]により仮説を検証した"
  },
  {
   "id": "rm039",
   "c": "abstract",
   "e": "this hypothesis was not supported",
   "j": "この仮説は支持されなかった"
  },
  {
   "id": "rm040",
   "c": "abstract",
   "e": "answers the research question",
   "j": "研究上の問いに答える"
  },
  {
   "id": "rm041",
   "c": "abstract",
   "e": "in light of these results",
   "j": "これらの結果を踏まえて"
  },
  {
   "id": "rm042",
   "c": "abstract",
   "e": "from a materials design perspective",
   "j": "材料設計の観点から"
  },
  {
   "id": "rm043",
   "c": "abstract",
   "e": "from a practical standpoint",
   "j": "実用の観点から"
  },
  {
   "id": "rm044",
   "c": "abstract",
   "e": "the overall picture that emerges",
   "j": "浮かび上がる全体像"
  },
  {
   "id": "rm045",
   "c": "abstract",
   "e": "the most striking result is [X]",
   "j": "最も顕著な結果は[X]である"
  },
  {
   "id": "rm046",
   "c": "abstract",
   "e": "a key enabling factor",
   "j": "鍵となる要因"
  },
  {
   "id": "rm047",
   "c": "abstract",
   "e": "strikes a balance between [X] and [Y]",
   "j": "[X]と[Y]を両立させる"
  },
  {
   "id": "rm048",
   "c": "abstract",
   "e": "meets the target value of [X]",
   "j": "目標値[X]を満たす"
  },
  {
   "id": "rm049",
   "c": "abstract",
   "e": "these results should be interpreted cautiously",
   "j": "これらの結果は慎重に解釈する必要がある"
  },
  {
   "id": "rm050",
   "c": "abstract",
   "e": "with some caveats",
   "j": "いくつかの留保つきで"
  },
  {
   "id": "rm051",
   "c": "abstract",
   "e": "a major limitation of this study",
   "j": "本研究の主な限界"
  },
  {
   "id": "rm052",
   "c": "abstract",
   "e": "is subject to several limitations",
   "j": "いくつかの制約がある"
  },
  {
   "id": "rm053",
   "c": "abstract",
   "e": "cannot be conclusively determined",
   "j": "断定はできない"
  },
  {
   "id": "rm054",
   "c": "abstract",
   "e": "the evidence is inconclusive",
   "j": "証拠は決定的ではない"
  },
  {
   "id": "rm055",
   "c": "abstract",
   "e": "direct evidence is still lacking",
   "j": "直接的な証拠はまだない"
  },
  {
   "id": "rm056",
   "c": "abstract",
   "e": "should be regarded as tentative",
   "j": "暫定的とみなすべきである"
  },
  {
   "id": "rm057",
   "c": "abstract",
   "e": "a tentative explanation",
   "j": "暫定的な説明"
  },
  {
   "id": "rm058",
   "c": "abstract",
   "e": "a plausible explanation for [X]",
   "j": "[X]の妥当な説明"
  },
  {
   "id": "rm059",
   "c": "abstract",
   "e": "one possible interpretation is that [X]",
   "j": "一つの解釈として[X]が考えられる"
  },
  {
   "id": "rm060",
   "c": "abstract",
   "e": "an alternative interpretation",
   "j": "別の解釈"
  },
  {
   "id": "rm061",
   "c": "abstract",
   "e": "appears to be consistent with [X]",
   "j": "[X]と整合するように見える"
  },
  {
   "id": "rm062",
   "c": "abstract",
   "e": "seems to play a minor role",
   "j": "影響は小さいとみられる"
  },
  {
   "id": "rm063",
   "c": "abstract",
   "e": "it is reasonable to assume that [X]",
   "j": "[X]と仮定するのは妥当である"
  },
  {
   "id": "rm064",
   "c": "abstract",
   "e": "under the assumption that [X]",
   "j": "[X]という仮定の下で"
  },
  {
   "id": "rm065",
   "c": "abstract",
   "e": "this assumption may not hold",
   "j": "この仮定は成り立たない可能性がある"
  },
  {
   "id": "rm066",
   "c": "abstract",
   "e": "holds only within a limited range",
   "j": "限られた範囲でのみ成り立つ"
  },
  {
   "id": "rm067",
   "c": "abstract",
   "e": "should not be extrapolated beyond [X]",
   "j": "[X]を超えて外挿すべきでない"
  },
  {
   "id": "rm068",
   "c": "abstract",
   "e": "to a first approximation",
   "j": "第一近似として"
  },
  {
   "id": "rm069",
   "c": "abstract",
   "e": "as a rough estimate",
   "j": "概算として"
  },
  {
   "id": "rm070",
   "c": "abstract",
   "e": "serves only as an upper bound",
   "j": "上限値を示すにすぎない"
  },
  {
   "id": "rm071",
   "c": "abstract",
   "e": "provides a lower limit for [X]",
   "j": "[X]の下限を与える"
  },
  {
   "id": "rm072",
   "c": "abstract",
   "e": "an order-of-magnitude estimate",
   "j": "桁の見積もり"
  },
  {
   "id": "rm073",
   "c": "abstract",
   "e": "may have been underestimated",
   "j": "過小評価された可能性がある"
  },
  {
   "id": "rm074",
   "c": "abstract",
   "e": "is likely overestimated",
   "j": "過大評価されているとみられる"
  },
  {
   "id": "rm075",
   "c": "abstract",
   "e": "a potential source of error",
   "j": "考えられる誤差要因"
  },
  {
   "id": "rm076",
   "c": "abstract",
   "e": "introduces a systematic bias",
   "j": "系統的な偏りを生じる"
  },
  {
   "id": "rm077",
   "c": "abstract",
   "e": "cannot be excluded at this stage",
   "j": "現段階では否定できない"
  },
  {
   "id": "rm078",
   "c": "abstract",
   "e": "does not necessarily imply causality",
   "j": "因果関係を意味するとは限らない"
  },
  {
   "id": "rm079",
   "c": "abstract",
   "e": "correlation alone is insufficient",
   "j": "相関だけでは不十分である"
  },
  {
   "id": "rm080",
   "c": "abstract",
   "e": "confounding effects of [X]",
   "j": "[X]の交絡の影響"
  },
  {
   "id": "rm081",
   "c": "abstract",
   "e": "were not independently controlled",
   "j": "独立には制御していない"
  },
  {
   "id": "rm082",
   "c": "abstract",
   "e": "is difficult to isolate",
   "j": "切り分けが難しい"
  },
  {
   "id": "rm083",
   "c": "abstract",
   "e": "the relative contributions remain unclear",
   "j": "寄与の割合は不明である"
  },
  {
   "id": "rm084",
   "c": "abstract",
   "e": "more data are needed",
   "j": "さらにデータが必要である"
  },
  {
   "id": "rm085",
   "c": "abstract",
   "e": "a limited number of specimens",
   "j": "限られた試験片数"
  },
  {
   "id": "rm086",
   "c": "abstract",
   "e": "caution is required when comparing [X]",
   "j": "[X]の比較には注意が必要である"
  },
  {
   "id": "rm087",
   "c": "abstract",
   "e": "a direct comparison is not straightforward",
   "j": "単純な直接比較はできない"
  },
  {
   "id": "rm088",
   "c": "abstract",
   "e": "owing to differences in test conditions",
   "j": "試験条件が異なるため"
  },
  {
   "id": "rm089",
   "c": "abstract",
   "e": "is at variance with [X]",
   "j": "[X]と食い違う"
  },
  {
   "id": "rm090",
   "c": "abstract",
   "e": "a marked discrepancy between [X] and [Y]",
   "j": "[X]と[Y]の明らかな不一致"
  },
  {
   "id": "rm091",
   "c": "abstract",
   "e": "this discrepancy may arise from [X]",
   "j": "この不一致は[X]に起因する可能性がある"
  },
  {
   "id": "rm092",
   "c": "abstract",
   "e": "qualitatively but not quantitatively consistent",
   "j": "定性的には一致するが定量的には異なる"
  },
  {
   "id": "rm093",
   "c": "stats",
   "e": "mean value and standard deviation",
   "j": "平均値と標準偏差"
  },
  {
   "id": "rm094",
   "c": "stats",
   "e": "standard error of the mean",
   "j": "平均の標準誤差"
  },
  {
   "id": "rm095",
   "c": "stats",
   "e": "95% confidence interval",
   "j": "95%信頼区間"
  },
  {
   "id": "rm096",
   "c": "stats",
   "e": "coefficient of variation",
   "j": "変動係数"
  },
  {
   "id": "rm097",
   "c": "stats",
   "e": "relative measurement uncertainty",
   "j": "測定の相対不確かさ"
  },
  {
   "id": "rm098",
   "c": "stats",
   "e": "combined standard uncertainty",
   "j": "合成標準不確かさ"
  },
  {
   "id": "rm099",
   "c": "stats",
   "e": "propagation of measurement errors",
   "j": "測定誤差の伝播"
  },
  {
   "id": "rm100",
   "c": "stats",
   "e": "error bars represent [X]",
   "j": "誤差棒は[X]を表す"
  },
  {
   "id": "rm101",
   "c": "stats",
   "e": "averaged over [n] measurements",
   "j": "[n]回の測定を平均した"
  },
  {
   "id": "rm102",
   "c": "stats",
   "e": "repeated at least three times",
   "j": "少なくとも3回繰り返した"
  },
  {
   "id": "rm103",
   "c": "stats",
   "e": "good reproducibility was confirmed",
   "j": "良好な再現性を確認した"
  },
  {
   "id": "rm104",
   "c": "stats",
   "e": "specimen-to-specimen variation",
   "j": "試験片間のばらつき"
  },
  {
   "id": "rm105",
   "c": "stats",
   "e": "batch-to-batch variability",
   "j": "バッチ間のばらつき"
  },
  {
   "id": "rm106",
   "c": "stats",
   "e": "statistically significant difference",
   "j": "統計的な有意差"
  },
  {
   "id": "rm107",
   "c": "stats",
   "e": "no statistically meaningful difference",
   "j": "統計的に意味のある差はない"
  },
  {
   "id": "rm108",
   "c": "stats",
   "e": "a significance level of 0.05",
   "j": "有意水準0.05"
  },
  {
   "id": "rm109",
   "c": "stats",
   "e": "analysis of variance",
   "j": "分散分析"
  },
  {
   "id": "rm110",
   "c": "stats",
   "e": "least-squares fitting",
   "j": "最小二乗フィッティング"
  },
  {
   "id": "rm111",
   "c": "stats",
   "e": "a linear regression analysis",
   "j": "線形回帰分析"
  },
  {
   "id": "rm112",
   "c": "stats",
   "e": "coefficient of determination",
   "j": "決定係数"
  },
  {
   "id": "rm113",
   "c": "stats",
   "e": "goodness of fit",
   "j": "当てはまりの良さ"
  },
  {
   "id": "rm114",
   "c": "stats",
   "e": "residuals of the fit",
   "j": "フィッティングの残差"
  },
  {
   "id": "rm115",
   "c": "stats",
   "e": "the fitted curve reproduces [X]",
   "j": "近似曲線は[X]を再現する"
  },
  {
   "id": "rm116",
   "c": "stats",
   "e": "the slope of the regression line",
   "j": "回帰直線の傾き"
  },
  {
   "id": "rm117",
   "c": "stats",
   "e": "extrapolated to zero [X]",
   "j": "[X]がゼロの点へ外挿した"
  },
  {
   "id": "rm118",
   "c": "stats",
   "e": "obtained by interpolation",
   "j": "内挿により求めた"
  },
  {
   "id": "rm119",
   "c": "stats",
   "e": "data points were excluded",
   "j": "データ点を除外した"
  },
  {
   "id": "rm120",
   "c": "stats",
   "e": "an obvious outlier",
   "j": "明らかな外れ値"
  },
  {
   "id": "rm121",
   "c": "stats",
   "e": "criteria for outlier rejection",
   "j": "外れ値の棄却基準"
  },
  {
   "id": "rm122",
   "c": "stats",
   "e": "the signal-to-noise ratio",
   "j": "SN比"
  },
  {
   "id": "rm123",
   "c": "stats",
   "e": "background subtraction was applied",
   "j": "バックグラウンドを差し引いた"
  },
  {
   "id": "rm124",
   "c": "stats",
   "e": "baseline correction",
   "j": "ベースライン補正"
  },
  {
   "id": "rm125",
   "c": "stats",
   "e": "calibrated against a certified standard",
   "j": "認証標準で校正した"
  },
  {
   "id": "rm126",
   "c": "stats",
   "e": "instrumental resolution limit",
   "j": "装置の分解能限界"
  },
  {
   "id": "rm127",
   "c": "stats",
   "e": "below the quantification limit",
   "j": "定量下限未満"
  },
  {
   "id": "rm128",
   "c": "stats",
   "e": "within the detection sensitivity",
   "j": "検出感度の範囲内"
  },
  {
   "id": "rm129",
   "c": "stats",
   "e": "normalized with respect to [X]",
   "j": "[X]で規格化した"
  },
  {
   "id": "rm130",
   "c": "stats",
   "e": "plotted on a logarithmic scale",
   "j": "対数目盛で示した"
  },
  {
   "id": "rm131",
   "c": "stats",
   "e": "expressed as a percentage of [X]",
   "j": "[X]に対する百分率で表した"
  },
  {
   "id": "rm132",
   "c": "stats",
   "e": "rounded to two significant figures",
   "j": "有効数字2桁に丸めた"
  },
  {
   "id": "rm133",
   "c": "stats",
   "e": "Weibull statistical analysis",
   "j": "ワイブル統計解析"
  },
  {
   "id": "rm134",
   "c": "stats",
   "e": "characteristic strength and shape parameter",
   "j": "特性強度と形状母数"
  },
  {
   "id": "rm135",
   "c": "stats",
   "e": "a narrow scatter in [X]",
   "j": "[X]のばらつきが小さい"
  },
  {
   "id": "rm136",
   "c": "stats",
   "e": "a broad distribution of [X]",
   "j": "[X]の広い分布"
  },
  {
   "id": "rm137",
   "c": "stats",
   "e": "a median particle size of [X]",
   "j": "メジアン径[X]"
  },
  {
   "id": "rm138",
   "c": "stats",
   "e": "a representative data set",
   "j": "代表的なデータ一式"
  },
  {
   "id": "rm139",
   "c": "analysis",
   "e": "X-ray diffraction patterns",
   "j": "X線回折図形"
  },
  {
   "id": "rm140",
   "c": "analysis",
   "e": "Rietveld refinement",
   "j": "リートベルト解析"
  },
  {
   "id": "rm141",
   "c": "analysis",
   "e": "full width at half maximum",
   "j": "半値全幅"
  },
  {
   "id": "rm142",
   "c": "analysis",
   "e": "peak shift toward lower angles",
   "j": "低角側へのピークシフト"
  },
  {
   "id": "rm143",
   "c": "analysis",
   "e": "peak broadening due to [X]",
   "j": "[X]によるピークの広がり"
  },
  {
   "id": "rm144",
   "c": "analysis",
   "e": "the Scherrer equation",
   "j": "シェラーの式"
  },
  {
   "id": "rm145",
   "c": "analysis",
   "e": "no detectable impurity phases",
   "j": "不純物相は検出されない"
  },
  {
   "id": "rm146",
   "c": "analysis",
   "e": "reference diffraction data",
   "j": "回折の参照データ"
  },
  {
   "id": "rm147",
   "c": "analysis",
   "e": "quantitative phase analysis",
   "j": "定量相分析"
  },
  {
   "id": "rm148",
   "c": "analysis",
   "e": "scanning electron microscopy observations",
   "j": "SEM観察"
  },
  {
   "id": "rm149",
   "c": "analysis",
   "e": "backscattered electron images",
   "j": "反射電子像"
  },
  {
   "id": "rm150",
   "c": "analysis",
   "e": "secondary electron images",
   "j": "二次電子像"
  },
  {
   "id": "rm151",
   "c": "analysis",
   "e": "compositional contrast in [X]",
   "j": "[X]の組成コントラスト"
  },
  {
   "id": "rm152",
   "c": "analysis",
   "e": "energy-dispersive X-ray spectroscopy",
   "j": "エネルギー分散型X線分光"
  },
  {
   "id": "rm153",
   "c": "analysis",
   "e": "wavelength-dispersive spectroscopy",
   "j": "波⻑分散型分光"
  },
  {
   "id": "rm154",
   "c": "analysis",
   "e": "elemental line scan",
   "j": "元素線分析"
  },
  {
   "id": "rm155",
   "c": "analysis",
   "e": "point analysis at [X]",
   "j": "[X]の点分析"
  },
  {
   "id": "rm156",
   "c": "analysis",
   "e": "electron backscatter diffraction",
   "j": "電子後方散乱回折"
  },
  {
   "id": "rm157",
   "c": "analysis",
   "e": "inverse pole figure maps",
   "j": "逆極点図マップ"
  },
  {
   "id": "rm158",
   "c": "analysis",
   "e": "kernel average misorientation",
   "j": "局所方位差(KAM)"
  },
  {
   "id": "rm159",
   "c": "analysis",
   "e": "grain boundary misorientation angle",
   "j": "粒界の方位差角"
  },
  {
   "id": "rm160",
   "c": "analysis",
   "e": "transmission electron microscopy",
   "j": "透過電子顕微鏡法"
  },
  {
   "id": "rm161",
   "c": "analysis",
   "e": "high-resolution lattice images",
   "j": "高分解能格子像"
  },
  {
   "id": "rm162",
   "c": "analysis",
   "e": "selected area electron diffraction",
   "j": "制限視野電子回折"
  },
  {
   "id": "rm163",
   "c": "analysis",
   "e": "high-angle annular dark-field imaging",
   "j": "高角環状暗視野像"
  },
  {
   "id": "rm164",
   "c": "analysis",
   "e": "electron energy loss spectroscopy",
   "j": "電子エネルギー損失分光"
  },
  {
   "id": "rm165",
   "c": "analysis",
   "e": "focused ion beam milling",
   "j": "FIB加工"
  },
  {
   "id": "rm166",
   "c": "analysis",
   "e": "cross-sectional specimen preparation",
   "j": "断面試料の作製"
  },
  {
   "id": "rm167",
   "c": "analysis",
   "e": "ion-milling damage",
   "j": "イオンミリング損傷"
  },
  {
   "id": "rm168",
   "c": "analysis",
   "e": "X-ray photoelectron spectroscopy",
   "j": "X線光電子分光"
  },
  {
   "id": "rm169",
   "c": "analysis",
   "e": "chemical bonding states of [X]",
   "j": "[X]の化学結合状態"
  },
  {
   "id": "rm170",
   "c": "analysis",
   "e": "peak deconvolution of spectra",
   "j": "スペクトルのピーク分離"
  },
  {
   "id": "rm171",
   "c": "analysis",
   "e": "depth profiling by argon sputtering",
   "j": "Arスパッタによる深さ方向分析"
  },
  {
   "id": "rm172",
   "c": "analysis",
   "e": "Raman spectroscopy analysis",
   "j": "ラマン分光分析"
  },
  {
   "id": "rm173",
   "c": "analysis",
   "e": "intensity ratio of the D and G bands",
   "j": "DバンドとGバンドの強度比"
  },
  {
   "id": "rm174",
   "c": "analysis",
   "e": "Fourier-transform infrared spectroscopy",
   "j": "フーリエ変換赤外分光"
  },
  {
   "id": "rm175",
   "c": "analysis",
   "e": "atom probe tomography",
   "j": "アトムプローブトモグラフィー"
  },
  {
   "id": "rm176",
   "c": "analysis",
   "e": "secondary ion mass spectrometry",
   "j": "二次イオン質量分析"
  },
  {
   "id": "rm177",
   "c": "analysis",
   "e": "glow discharge mass spectrometry",
   "j": "グロー放電質量分析"
  },
  {
   "id": "rm178",
   "c": "analysis",
   "e": "inductively coupled plasma emission spectrometry",
   "j": "ICP発光分光分析"
  },
  {
   "id": "rm179",
   "c": "analysis",
   "e": "combustion infrared absorption method",
   "j": "燃焼赤外線吸収法"
  },
  {
   "id": "rm180",
   "c": "analysis",
   "e": "inert gas fusion analysis",
   "j": "不活性ガス融解分析"
  },
  {
   "id": "rm181",
   "c": "analysis",
   "e": "X-ray computed tomography",
   "j": "X線CT"
  },
  {
   "id": "rm182",
   "c": "analysis",
   "e": "three-dimensional reconstruction of [X]",
   "j": "[X]の三次元再構築"
  },
  {
   "id": "rm183",
   "c": "analysis",
   "e": "mercury intrusion porosimetry",
   "j": "水銀圧入法"
  },
  {
   "id": "rm184",
   "c": "analysis",
   "e": "nitrogen adsorption isotherms",
   "j": "窒素吸着等温線"
  },
  {
   "id": "rm185",
   "c": "analysis",
   "e": "specific surface area measurement",
   "j": "比表面積測定"
  },
  {
   "id": "rm186",
   "c": "analysis",
   "e": "laser diffraction particle sizing",
   "j": "レーザー回折式粒度測定"
  },
  {
   "id": "rm187",
   "c": "analysis",
   "e": "the Archimedes method",
   "j": "アルキメデス法"
  },
  {
   "id": "rm188",
   "c": "analysis",
   "e": "nanoindentation mapping",
   "j": "ナノインデンテーションマッピング"
  },
  {
   "id": "rm189",
   "c": "analysis",
   "e": "in situ observation during heating",
   "j": "加熱中のその場観察"
  },
  {
   "id": "rm190",
   "c": "analysis",
   "e": "post-mortem examination of fractured specimens",
   "j": "破断後試験片の調査"
  },
  {
   "id": "rm191",
   "c": "analysis",
   "e": "polished to a mirror finish",
   "j": "鏡面研磨した"
  },
  {
   "id": "rm192",
   "c": "analysis",
   "e": "chemically etched to reveal grain boundaries",
   "j": "粒界を現出させるため化学エッチングした"
  },
  {
   "id": "rm193",
   "c": "analysis",
   "e": "plasma etching of polished surfaces",
   "j": "研磨面のプラズマエッチング"
  },
  {
   "id": "rm194",
   "c": "powder",
   "e": "as-received starting powders",
   "j": "受け入れたままの出発粉末"
  },
  {
   "id": "rm195",
   "c": "powder",
   "e": "surface oxide layer on particles",
   "j": "粒子表面の酸化層"
  },
  {
   "id": "rm196",
   "c": "powder",
   "e": "mean particle diameter",
   "j": "平均粒径"
  },
  {
   "id": "rm197",
   "c": "powder",
   "e": "bimodal particle size distribution",
   "j": "二峰性の粒度分布"
  },
  {
   "id": "rm198",
   "c": "powder",
   "e": "aqueous slurry preparation",
   "j": "水系スラリーの調製"
  },
  {
   "id": "rm199",
   "c": "powder",
   "e": "binder-free aqueous processing",
   "j": "バインダーレス水系プロセス"
  },
  {
   "id": "rm200",
   "c": "powder",
   "e": "solids loading of the slurry",
   "j": "スラリーの固相濃度"
  },
  {
   "id": "rm201",
   "c": "powder",
   "e": "slurry viscosity measurement",
   "j": "スラリー粘度の測定"
  },
  {
   "id": "rm202",
   "c": "powder",
   "e": "shear-thinning flow behavior",
   "j": "ずり流動化挙動"
  },
  {
   "id": "rm203",
   "c": "powder",
   "e": "rheological properties of suspensions",
   "j": "懸濁液のレオロジー特性"
  },
  {
   "id": "rm204",
   "c": "powder",
   "e": "zeta potential as a function of pH",
   "j": "pHに対するゼータ電位"
  },
  {
   "id": "rm205",
   "c": "powder",
   "e": "isoelectric point of [X]",
   "j": "[X]の等電点"
  },
  {
   "id": "rm206",
   "c": "powder",
   "e": "electrostatic stabilization of particles",
   "j": "粒子の静電安定化"
  },
  {
   "id": "rm207",
   "c": "powder",
   "e": "steric hindrance by polymeric dispersants",
   "j": "高分子分散剤の立体障害"
  },
  {
   "id": "rm208",
   "c": "powder",
   "e": "heterocoagulation of oppositely charged particles",
   "j": "反対電荷粒子のヘテロ凝集"
  },
  {
   "id": "rm209",
   "c": "powder",
   "e": "pH adjustment with [X]",
   "j": "[X]によるpH調整"
  },
  {
   "id": "rm210",
   "c": "powder",
   "e": "dispersion stability over time",
   "j": "分散安定性の経時変化"
  },
  {
   "id": "rm211",
   "c": "powder",
   "e": "sedimentation behavior of suspensions",
   "j": "懸濁液の沈降挙動"
  },
  {
   "id": "rm212",
   "c": "powder",
   "e": "ultrasonic dispersion treatment",
   "j": "超音波分散処理"
  },
  {
   "id": "rm213",
   "c": "powder",
   "e": "planetary ball milling",
   "j": "遊星ボールミル混合"
  },
  {
   "id": "rm214",
   "c": "powder",
   "e": "contamination from milling media",
   "j": "粉砕媒体からの汚染"
  },
  {
   "id": "rm215",
   "c": "powder",
   "e": "deagglomeration of fine powders",
   "j": "微粉末の解砕"
  },
  {
   "id": "rm216",
   "c": "powder",
   "e": "homogeneous mixing of sintering additives",
   "j": "焼結助剤の均一混合"
  },
  {
   "id": "rm217",
   "c": "powder",
   "e": "sol-derived additive precursors",
   "j": "ゾル由来の助剤前駆体"
  },
  {
   "id": "rm218",
   "c": "powder",
   "e": "in situ formation of oxide additives",
   "j": "酸化物助剤のその場生成"
  },
  {
   "id": "rm219",
   "c": "powder",
   "e": "vacuum-assisted slurry impregnation",
   "j": "真空含浸"
  },
  {
   "id": "rm220",
   "c": "powder",
   "e": "pressure-assisted infiltration",
   "j": "加圧含浸"
  },
  {
   "id": "rm221",
   "c": "powder",
   "e": "repeated impregnation cycles",
   "j": "含浸の繰り返し"
  },
  {
   "id": "rm222",
   "c": "powder",
   "e": "infiltration into fiber bundles",
   "j": "繊維束内への浸透"
  },
  {
   "id": "rm223",
   "c": "powder",
   "e": "intra-bundle and inter-bundle pores",
   "j": "束内気孔と束間気孔"
  },
  {
   "id": "rm224",
   "c": "powder",
   "e": "incomplete filling of narrow gaps",
   "j": "狭い隙間の充填不足"
  },
  {
   "id": "rm225",
   "c": "powder",
   "e": "wettability of the fiber surface",
   "j": "繊維表面のぬれ性"
  },
  {
   "id": "rm226",
   "c": "powder",
   "e": "capillary force during drying",
   "j": "乾燥中の毛管力"
  },
  {
   "id": "rm227",
   "c": "powder",
   "e": "drying-induced cracking",
   "j": "乾燥割れ"
  },
  {
   "id": "rm228",
   "c": "powder",
   "e": "critical cracking thickness",
   "j": "臨界割れ厚さ"
  },
  {
   "id": "rm229",
   "c": "powder",
   "e": "controlled humidity drying",
   "j": "調湿乾燥"
  },
  {
   "id": "rm230",
   "c": "powder",
   "e": "freeze drying of green bodies",
   "j": "成形体の凍結乾燥"
  },
  {
   "id": "rm231",
   "c": "powder",
   "e": "migration of additives during drying",
   "j": "乾燥中の助剤の偏析移動"
  },
  {
   "id": "rm232",
   "c": "powder",
   "e": "green density of compacts",
   "j": "成形体密度"
  },
  {
   "id": "rm233",
   "c": "powder",
   "e": "handling strength of green bodies",
   "j": "成形体のハンドリング強度"
  },
  {
   "id": "rm234",
   "c": "powder",
   "e": "packing density of particles",
   "j": "粒子の充填密度"
  },
  {
   "id": "rm235",
   "c": "powder",
   "e": "uniaxial pressing followed by cold isostatic pressing",
   "j": "一軸成形後のCIP"
  },
  {
   "id": "rm236",
   "c": "powder",
   "e": "slip casting in plaster molds",
   "j": "石膏型による鋳込み成形"
  },
  {
   "id": "rm237",
   "c": "powder",
   "e": "tape casting of thin sheets",
   "j": "テープ成形"
  },
  {
   "id": "rm238",
   "c": "powder",
   "e": "prepreg sheet fabrication",
   "j": "プリプレグシートの作製"
  },
  {
   "id": "rm239",
   "c": "powder",
   "e": "stacked in a unidirectional arrangement",
   "j": "一方向に積層した"
  },
  {
   "id": "rm240",
   "c": "powder",
   "e": "cross-ply lay-up sequence",
   "j": "直交積層の順序"
  },
  {
   "id": "rm241",
   "c": "powder",
   "e": "fiber preform architecture",
   "j": "繊維プリフォームの構造"
  },
  {
   "id": "rm242",
   "c": "powder",
   "e": "boron nitride coating on fibers",
   "j": "繊維のBN被覆"
  },
  {
   "id": "rm243",
   "c": "powder",
   "e": "hot pressing under uniaxial pressure",
   "j": "一軸加圧下のホットプレス"
  },
  {
   "id": "rm244",
   "c": "powder",
   "e": "spark plasma sintering",
   "j": "放電プラズマ焼結"
  },
  {
   "id": "rm245",
   "c": "powder",
   "e": "graphite die lined with BN",
   "j": "BNを塗布した黒鉛型"
  },
  {
   "id": "rm246",
   "c": "powder",
   "e": "a soaking time of [X] min",
   "j": "保持時間[X]分"
  },
  {
   "id": "rm247",
   "c": "powder",
   "e": "heating and cooling rates",
   "j": "昇温‧降温速度"
  },
  {
   "id": "rm248",
   "c": "powder",
   "e": "under a flowing argon atmosphere",
   "j": "Ar気流中で"
  },
  {
   "id": "rm249",
   "c": "debind",
   "e": "binder burnout schedule",
   "j": "脱脂スケジュール"
  },
  {
   "id": "rm250",
   "c": "debind",
   "e": "thermal decomposition of organic additives",
   "j": "有機添加剤の熱分解"
  },
  {
   "id": "rm251",
   "c": "debind",
   "e": "pyrolysis in an inert atmosphere",
   "j": "不活性雰囲気中の熱分解"
  },
  {
   "id": "rm252",
   "c": "debind",
   "e": "oxidative removal of organics",
   "j": "有機物の酸化除去"
  },
  {
   "id": "rm253",
   "c": "debind",
   "e": "thermogravimetric analysis curves",
   "j": "熱重量曲線"
  },
  {
   "id": "rm254",
   "c": "debind",
   "e": "differential thermal analysis",
   "j": "示差熱分析"
  },
  {
   "id": "rm255",
   "c": "debind",
   "e": "evolved gas analysis",
   "j": "発生ガス分析"
  },
  {
   "id": "rm256",
   "c": "debind",
   "e": "mass spectrometry of volatile products",
   "j": "揮発生成物の質量分析"
  },
  {
   "id": "rm257",
   "c": "debind",
   "e": "onset temperature of decomposition",
   "j": "分解開始温度"
  },
  {
   "id": "rm258",
   "c": "debind",
   "e": "a sharp mass loss at [X]",
   "j": "[X]での急な質量減少"
  },
  {
   "id": "rm259",
   "c": "debind",
   "e": "a two-stage weight loss behavior",
   "j": "2段階の重量減少挙動"
  },
  {
   "id": "rm260",
   "c": "debind",
   "e": "char yield of the polymer",
   "j": "高分子の残炭率"
  },
  {
   "id": "rm261",
   "c": "debind",
   "e": "carbonaceous residue after debinding",
   "j": "脱脂後の炭素質残渣"
  },
  {
   "id": "rm262",
   "c": "debind",
   "e": "residual carbon content",
   "j": "残留炭素量"
  },
  {
   "id": "rm263",
   "c": "debind",
   "e": "free carbon at grain boundaries",
   "j": "粒界の遊離炭素"
  },
  {
   "id": "rm264",
   "c": "debind",
   "e": "trace carbon contamination",
   "j": "微量の炭素汚染"
  },
  {
   "id": "rm265",
   "c": "debind",
   "e": "carbon pickup from graphite tooling",
   "j": "黒鉛治具からの炭素混入"
  },
  {
   "id": "rm266",
   "c": "debind",
   "e": "reaction of carbon with surface silica",
   "j": "炭素と表面シリカの反応"
  },
  {
   "id": "rm267",
   "c": "debind",
   "e": "carbothermal reduction of oxides",
   "j": "酸化物の炭素熱還元"
  },
  {
   "id": "rm268",
   "c": "debind",
   "e": "evolution of CO and SiO gases",
   "j": "COとSiOガスの発生"
  },
  {
   "id": "rm269",
   "c": "debind",
   "e": "gas entrapment in closed pores",
   "j": "閉気孔へのガス閉じ込め"
  },
  {
   "id": "rm270",
   "c": "debind",
   "e": "bloating caused by trapped gases",
   "j": "閉じ込めガスによる膨れ"
  },
  {
   "id": "rm271",
   "c": "debind",
   "e": "delamination during debinding",
   "j": "脱脂中の層間剥離"
  },
  {
   "id": "rm272",
   "c": "debind",
   "e": "a slow heating rate to avoid cracking",
   "j": "割れを防ぐ低速昇温"
  },
  {
   "id": "rm273",
   "c": "debind",
   "e": "an intermediate dwell for degassing",
   "j": "脱ガスのための中間保持"
  },
  {
   "id": "rm274",
   "c": "debind",
   "e": "complete removal of organic species",
   "j": "有機成分の完全除去"
  },
  {
   "id": "rm275",
   "c": "debind",
   "e": "catalytic effect of ceramic surfaces",
   "j": "セラミックス表面の触媒作用"
  },
  {
   "id": "rm276",
   "c": "debind",
   "e": "dependent on the debinding atmosphere",
   "j": "脱脂雰囲気に依存する"
  },
  {
   "id": "rm277",
   "c": "debind",
   "e": "carbon-free processing route",
   "j": "炭素を持ち込まない作製法"
  },
  {
   "id": "rm278",
   "c": "debind",
   "e": "organic-free binder system",
   "j": "有機物を含まないバインダー系"
  },
  {
   "id": "rm279",
   "c": "debind",
   "e": "inorganic binder derived from sols",
   "j": "ゾル由来の無機バインダー"
  },
  {
   "id": "rm280",
   "c": "debind",
   "e": "dehydroxylation of boehmite",
   "j": "ベーマイトの脱水酸基反応"
  },
  {
   "id": "rm281",
   "c": "debind",
   "e": "phase transformation of transition aluminas",
   "j": "遷移アルミナの相変態"
  },
  {
   "id": "rm282",
   "c": "debind",
   "e": "weight loss due to volatilization",
   "j": "揮発による重量減少"
  },
  {
   "id": "rm283",
   "c": "debind",
   "e": "decomposition of nitrate species",
   "j": "硝酸塩の分解"
  },
  {
   "id": "rm284",
   "c": "debind",
   "e": "removal of adsorbed water",
   "j": "吸着水の除去"
  },
  {
   "id": "rm285",
   "c": "debind",
   "e": "a heat treatment in vacuum",
   "j": "真空熱処理"
  },
  {
   "id": "rm286",
   "c": "debind",
   "e": "partial pressure of oxygen",
   "j": "酸素分圧"
  },
  {
   "id": "rm287",
   "c": "debind",
   "e": "residual nitrogen and oxygen content",
   "j": "残留する窒素と酸素の量"
  },
  {
   "id": "rm288",
   "c": "debind",
   "e": "a ceramic yield of [X]%",
   "j": "セラミック収率[X]%"
  },
  {
   "id": "rm289",
   "c": "debind",
   "e": "accompanied by volume shrinkage",
   "j": "体積収縮を伴う"
  },
  {
   "id": "rm290",
   "c": "debind",
   "e": "suppresses densification at higher temperatures",
   "j": "高温での緻密化を妨げる"
  },
  {
   "id": "rm291",
   "c": "debind",
   "e": "left behind as a solid residue",
   "j": "固体残渣として残る"
  },
  {
   "id": "rm292",
   "c": "debind",
   "e": "quantified before and after sintering",
   "j": "焼結前後で定量した"
  },
  {
   "id": "rm293",
   "c": "thermal",
   "e": "laser flash analysis",
   "j": "レーザーフラッシュ法"
  },
  {
   "id": "rm294",
   "c": "thermal",
   "e": "thermal diffusivity in the in-plane direction",
   "j": "面内方向の熱拡散率"
  },
  {
   "id": "rm295",
   "c": "thermal",
   "e": "through-thickness thermal diffusivity",
   "j": "厚さ方向の熱拡散率"
  },
  {
   "id": "rm296",
   "c": "thermal",
   "e": "half-rise time of the temperature signal",
   "j": "温度信号のハーフタイム"
  },
  {
   "id": "rm297",
   "c": "thermal",
   "e": "rear-face temperature response",
   "j": "裏面の温度応答"
  },
  {
   "id": "rm298",
   "c": "thermal",
   "e": "front-face pulse heating",
   "j": "表面のパルス加熱"
  },
  {
   "id": "rm299",
   "c": "thermal",
   "e": "finite pulse width correction",
   "j": "有限パルス幅の補正"
  },
  {
   "id": "rm300",
   "c": "thermal",
   "e": "heat loss correction model",
   "j": "熱損失補正モデル"
  },
  {
   "id": "rm301",
   "c": "thermal",
   "e": "radiative heat loss at high temperatures",
   "j": "高温での放射熱損失"
  },
  {
   "id": "rm302",
   "c": "thermal",
   "e": "a blackening treatment with graphite spray",
   "j": "黒鉛スプレーによる黒化処理"
  },
  {
   "id": "rm303",
   "c": "thermal",
   "e": "emissivity of the specimen surface",
   "j": "試料表面の放射率"
  },
  {
   "id": "rm304",
   "c": "thermal",
   "e": "a translucent specimen",
   "j": "透光性の試料"
  },
  {
   "id": "rm305",
   "c": "thermal",
   "e": "thickness dependence of the measured value",
   "j": "測定値の厚さ依存性"
  },
  {
   "id": "rm306",
   "c": "thermal",
   "e": "a dedicated in-plane sample holder",
   "j": "面内測定用の専用ホルダー"
  },
  {
   "id": "rm307",
   "c": "thermal",
   "e": "radial heat flow analysis",
   "j": "径方向熱流の解析"
  },
  {
   "id": "rm308",
   "c": "thermal",
   "e": "sample thickness and diameter",
   "j": "試料の厚さと直径"
  },
  {
   "id": "rm309",
   "c": "thermal",
   "e": "non-uniform laser irradiation",
   "j": "レーザーの不均一照射"
  },
  {
   "id": "rm310",
   "c": "thermal",
   "e": "fitting of the detector signal",
   "j": "検出器信号のフィッティング"
  },
  {
   "id": "rm311",
   "c": "thermal",
   "e": "calculated as the product of density and [X]",
   "j": "密度と[X]の積として算出した"
  },
  {
   "id": "rm312",
   "c": "thermal",
   "e": "Neumann-Kopp additivity rule",
   "j": "ノイマン‧コップの加成則"
  },
  {
   "id": "rm313",
   "c": "thermal",
   "e": "differential scanning calorimetry",
   "j": "示差走査熱量測定"
  },
  {
   "id": "rm314",
   "c": "thermal",
   "e": "heat capacity determined by the comparison method",
   "j": "比較法で求めた比熱"
  },
  {
   "id": "rm315",
   "c": "thermal",
   "e": "temperature-dependent density correction",
   "j": "密度の温度補正"
  },
  {
   "id": "rm316",
   "c": "thermal",
   "e": "porosity correction of thermal conductivity",
   "j": "熱伝導率の気孔補正"
  },
  {
   "id": "rm317",
   "c": "thermal",
   "e": "Maxwell-Eucken relationship",
   "j": "マクスウェル‧オイケンの式"
  },
  {
   "id": "rm318",
   "c": "thermal",
   "e": "effective medium approximation",
   "j": "有効媒質近似"
  },
  {
   "id": "rm319",
   "c": "thermal",
   "e": "series and parallel models",
   "j": "直列‧並列モデル"
  },
  {
   "id": "rm320",
   "c": "thermal",
   "e": "interfacial thermal conductance",
   "j": "界面熱コンダクタンス"
  },
  {
   "id": "rm321",
   "c": "thermal",
   "e": "Kapitza resistance at interfaces",
   "j": "界面のカピッツァ抵抗"
  },
  {
   "id": "rm322",
   "c": "thermal",
   "e": "an anisotropy ratio of [X]",
   "j": "異方性比[X]"
  },
  {
   "id": "rm323",
   "c": "thermal",
   "e": "preferential heat conduction along fibers",
   "j": "繊維方向の優先的な熱伝導"
  },
  {
   "id": "rm324",
   "c": "thermal",
   "e": "disrupted by interfacial gaps",
   "j": "界面の隙間で遮られる"
  },
  {
   "id": "rm325",
   "c": "thermal",
   "e": "Wiedemann-Franz law",
   "j": "ウィーデマン‧フランツ則"
  },
  {
   "id": "rm326",
   "c": "thermal",
   "e": "the electronic and lattice components",
   "j": "電子成分と格子成分"
  },
  {
   "id": "rm327",
   "c": "thermal",
   "e": "phonon-defect scattering rate",
   "j": "フォノン欠陥散乱率"
  },
  {
   "id": "rm328",
   "c": "thermal",
   "e": "Umklapp scattering at elevated temperatures",
   "j": "高温でのウムクラップ散乱"
  },
  {
   "id": "rm329",
   "c": "thermal",
   "e": "inversely proportional to temperature",
   "j": "温度に反比例する"
  },
  {
   "id": "rm330",
   "c": "thermal",
   "e": "saturates above [X] K",
   "j": "[X] K以上で飽和する"
  },
  {
   "id": "rm331",
   "c": "thermal",
   "e": "a thermal conductivity of [X] W/(m·K)",
   "j": "熱伝導率[X] W/(m·K)"
  },
  {
   "id": "rm332",
   "c": "thermal",
   "e": "measured from room temperature to [X]",
   "j": "室温から[X]まで測定した"
  },
  {
   "id": "rm333",
   "c": "irrad",
   "e": "neutron irradiation damage",
   "j": "中性子照射損傷"
  },
  {
   "id": "rm334",
   "c": "irrad",
   "e": "ion irradiation as a surrogate",
   "j": "代替としてのイオン照射"
  },
  {
   "id": "rm335",
   "c": "irrad",
   "e": "displacements per atom",
   "j": "はじき出し損傷量(dpa)"
  },
  {
   "id": "rm336",
   "c": "irrad",
   "e": "damage depth profile",
   "j": "損傷の深さ分布"
  },
  {
   "id": "rm337",
   "c": "irrad",
   "e": "primary knock-on atoms",
   "j": "一次はじき出し原子"
  },
  {
   "id": "rm338",
   "c": "irrad",
   "e": "displacement cascade formation",
   "j": "はじき出しカスケードの形成"
  },
  {
   "id": "rm339",
   "c": "irrad",
   "e": "irradiation-induced point defects",
   "j": "照射誘起点欠陥"
  },
  {
   "id": "rm340",
   "c": "irrad",
   "e": "defect cluster accumulation",
   "j": "欠陥クラスターの蓄積"
  },
  {
   "id": "rm341",
   "c": "irrad",
   "e": "dislocation loop formation",
   "j": "転位ループの形成"
  },
  {
   "id": "rm342",
   "c": "irrad",
   "e": "void swelling behavior",
   "j": "ボイドスエリング挙動"
  },
  {
   "id": "rm343",
   "c": "irrad",
   "e": "volumetric swelling under irradiation",
   "j": "照射下の体積膨張"
  },
  {
   "id": "rm344",
   "c": "irrad",
   "e": "irradiation-induced hardening",
   "j": "照射硬化"
  },
  {
   "id": "rm345",
   "c": "irrad",
   "e": "irradiation embrittlement",
   "j": "照射脆化"
  },
  {
   "id": "rm346",
   "c": "irrad",
   "e": "a shift in ductile-to-brittle transition temperature",
   "j": "延性脆性遷移温度の移行"
  },
  {
   "id": "rm347",
   "c": "irrad",
   "e": "irradiation creep strain",
   "j": "照射クリープひずみ"
  },
  {
   "id": "rm348",
   "c": "irrad",
   "e": "radiation-induced amorphization",
   "j": "照射誘起非晶質化"
  },
  {
   "id": "rm349",
   "c": "irrad",
   "e": "radiation-induced segregation",
   "j": "照射誘起偏析"
  },
  {
   "id": "rm350",
   "c": "irrad",
   "e": "thermal annealing of defects",
   "j": "欠陥の熱回復"
  },
  {
   "id": "rm351",
   "c": "irrad",
   "e": "recovery of thermal conductivity",
   "j": "熱伝導率の回復"
  },
  {
   "id": "rm352",
   "c": "irrad",
   "e": "saturation at higher doses",
   "j": "高線量での飽和"
  },
  {
   "id": "rm353",
   "c": "irrad",
   "e": "dose and temperature dependence",
   "j": "線量‧温度依存性"
  },
  {
   "id": "rm354",
   "c": "irrad",
   "e": "transmutation gas production",
   "j": "核変換ガスの生成"
  },
  {
   "id": "rm355",
   "c": "irrad",
   "e": "helium bubble nucleation",
   "j": "ヘリウム気泡の核生成"
  },
  {
   "id": "rm356",
   "c": "irrad",
   "e": "hydrogen isotope retention",
   "j": "水素同位体の保持"
  },
  {
   "id": "rm357",
   "c": "irrad",
   "e": "tritium permeation barrier",
   "j": "トリチウム透過障壁"
  },
  {
   "id": "rm358",
   "c": "irrad",
   "e": "deuterium trapping sites",
   "j": "重水素の捕獲サイト"
  },
  {
   "id": "rm359",
   "c": "irrad",
   "e": "divertor armor components",
   "j": "ダイバータ保護部材"
  },
  {
   "id": "rm360",
   "c": "irrad",
   "e": "first wall and blanket structures",
   "j": "第一壁とブランケット構造"
  },
  {
   "id": "rm361",
   "c": "irrad",
   "e": "steady-state and transient heat loads",
   "j": "定常‧非定常熱負荷"
  },
  {
   "id": "rm362",
   "c": "irrad",
   "e": "surface melting and recrystallization",
   "j": "表面溶融と再結晶"
  },
  {
   "id": "rm363",
   "c": "irrad",
   "e": "recrystallization-induced embrittlement",
   "j": "再結晶脆化"
  },
  {
   "id": "rm364",
   "c": "irrad",
   "e": "nuclear decay heat",
   "j": "原子核崩壊熱"
  },
  {
   "id": "rm365",
   "c": "irrad",
   "e": "long-lived radioactive isotopes",
   "j": "⻑寿命放射性同位体"
  },
  {
   "id": "rm366",
   "c": "irrad",
   "e": "waste disposal considerations",
   "j": "廃棄物処分上の考慮"
  },
  {
   "id": "rm367",
   "c": "irrad",
   "e": "low-activation characteristics",
   "j": "低放射化特性"
  },
  {
   "id": "rm368",
   "c": "irrad",
   "e": "high-fluence exposure",
   "j": "高フルエンス照射"
  },
  {
   "id": "rm369",
   "c": "irrad",
   "e": "post-irradiation examination",
   "j": "照射後試験"
  },
  {
   "id": "rm370",
   "c": "irrad",
   "e": "irradiation temperature regime",
   "j": "照射温度領域"
  },
  {
   "id": "rm371",
   "c": "irrad",
   "e": "degradation of the fiber-matrix interphase",
   "j": "界面層の照射劣化"
  },
  {
   "id": "rm372",
   "c": "irrad",
   "e": "dimensional mismatch between constituents",
   "j": "構成相間の寸法変化の差"
  },
  {
   "id": "rm373",
   "c": "irrad",
   "e": "radiation tolerance of [X]",
   "j": "[X]の耐照射性"
  },
  {
   "id": "rm374",
   "c": "irrad",
   "e": "defect sinks such as grain boundaries",
   "j": "粒界などの欠陥シンク"
  },
  {
   "id": "rm375",
   "c": "irrad",
   "e": "a fusion-relevant environment",
   "j": "核融合炉相当の環境"
  },
  {
   "id": "rm376",
   "c": "irrad",
   "e": "extreme heat and particle fluxes",
   "j": "過酷な熱流束と粒子束"
  },
  {
   "id": "rm377",
   "c": "irrad",
   "e": "neutron cross section of [X]",
   "j": "[X]の中性子断面積"
  },
  {
   "id": "rm378",
   "c": "diffusion",
   "e": "lattice diffusion coefficient",
   "j": "格子拡散係数"
  },
  {
   "id": "rm379",
   "c": "diffusion",
   "e": "tracer diffusion measurements",
   "j": "トレーサー拡散測定"
  },
  {
   "id": "rm380",
   "c": "diffusion",
   "e": "interstitial diffusion mechanism",
   "j": "格子間拡散機構"
  },
  {
   "id": "rm381",
   "c": "diffusion",
   "e": "vacancy-mediated diffusion",
   "j": "空孔を介した拡散"
  },
  {
   "id": "rm382",
   "c": "diffusion",
   "e": "pipe diffusion along dislocations",
   "j": "転位芯に沿うパイプ拡散"
  },
  {
   "id": "rm383",
   "c": "diffusion",
   "e": "short-circuit diffusion paths",
   "j": "高速拡散経路"
  },
  {
   "id": "rm384",
   "c": "diffusion",
   "e": "Arrhenius plot of diffusivity",
   "j": "拡散係数のアレニウスプロット"
  },
  {
   "id": "rm385",
   "c": "diffusion",
   "e": "pre-exponential factor",
   "j": "頻度因子"
  },
  {
   "id": "rm386",
   "c": "diffusion",
   "e": "activation energy for migration",
   "j": "移動の活性化エネルギー"
  },
  {
   "id": "rm387",
   "c": "diffusion",
   "e": "apparent activation energy",
   "j": "見かけの活性化エネルギー"
  },
  {
   "id": "rm388",
   "c": "diffusion",
   "e": "concentration depth profiles",
   "j": "濃度の深さ分布"
  },
  {
   "id": "rm389",
   "c": "diffusion",
   "e": "Fick's second law",
   "j": "フィックの第二法則"
  },
  {
   "id": "rm390",
   "c": "diffusion",
   "e": "a semi-infinite boundary condition",
   "j": "半無限の境界条件"
  },
  {
   "id": "rm391",
   "c": "diffusion",
   "e": "effective diffusivity with trapping",
   "j": "トラップを考慮した実効拡散係数"
  },
  {
   "id": "rm392",
   "c": "diffusion",
   "e": "binding energy between solute and defect",
   "j": "溶質と欠陥の結合エネルギー"
  },
  {
   "id": "rm393",
   "c": "diffusion",
   "e": "detrapping from defect sites",
   "j": "欠陥サイトからの脱捕獲"
  },
  {
   "id": "rm394",
   "c": "diffusion",
   "e": "solubility limit of interstitial impurities",
   "j": "格子間不純物の固溶限"
  },
  {
   "id": "rm395",
   "c": "diffusion",
   "e": "solution energy of [X]",
   "j": "[X]の固溶エネルギー"
  },
  {
   "id": "rm396",
   "c": "diffusion",
   "e": "formation energy of point defects",
   "j": "点欠陥の形成エネルギー"
  },
  {
   "id": "rm397",
   "c": "diffusion",
   "e": "vacancy-solute complexes",
   "j": "空孔‧溶質複合体"
  },
  {
   "id": "rm398",
   "c": "diffusion",
   "e": "segregation energy at grain boundaries",
   "j": "粒界偏析エネルギー"
  },
  {
   "id": "rm399",
   "c": "diffusion",
   "e": "impurity-induced grain boundary decohesion",
   "j": "不純物による粒界凝集力の低下"
  },
  {
   "id": "rm400",
   "c": "diffusion",
   "e": "symmetric tilt grain boundaries",
   "j": "対称傾角粒界"
  },
  {
   "id": "rm401",
   "c": "diffusion",
   "e": "first-principles calculations",
   "j": "第一原理計算"
  },
  {
   "id": "rm402",
   "c": "diffusion",
   "e": "density functional theory",
   "j": "密度汎関数理論"
  },
  {
   "id": "rm403",
   "c": "diffusion",
   "e": "exchange-correlation functional",
   "j": "交換相関汎関数"
  },
  {
   "id": "rm404",
   "c": "diffusion",
   "e": "generalized gradient approximation",
   "j": "一般化勾配近似"
  },
  {
   "id": "rm405",
   "c": "diffusion",
   "e": "plane-wave cutoff energy",
   "j": "平面波のカットオフエネルギー"
  },
  {
   "id": "rm406",
   "c": "diffusion",
   "e": "k-point sampling mesh",
   "j": "k点メッシュ"
  },
  {
   "id": "rm407",
   "c": "diffusion",
   "e": "convergence tests were performed",
   "j": "収束テストを行った"
  },
  {
   "id": "rm408",
   "c": "diffusion",
   "e": "a supercell containing [n] atoms",
   "j": "[n]原子を含むスーパーセル"
  },
  {
   "id": "rm409",
   "c": "diffusion",
   "e": "periodic boundary conditions",
   "j": "周期境界条件"
  },
  {
   "id": "rm410",
   "c": "diffusion",
   "e": "structural relaxation of atomic positions",
   "j": "原子位置の構造緩和"
  },
  {
   "id": "rm411",
   "c": "diffusion",
   "e": "residual forces below [X]",
   "j": "残留力[X]未満"
  },
  {
   "id": "rm412",
   "c": "diffusion",
   "e": "nudged elastic band method",
   "j": "NEB法"
  },
  {
   "id": "rm413",
   "c": "diffusion",
   "e": "minimum energy path",
   "j": "最小エネルギー経路"
  },
  {
   "id": "rm414",
   "c": "diffusion",
   "e": "transition state along the path",
   "j": "経路上の遷移状態"
  },
  {
   "id": "rm415",
   "c": "diffusion",
   "e": "zero-point energy correction",
   "j": "零点エネルギー補正"
  },
  {
   "id": "rm416",
   "c": "diffusion",
   "e": "the lowest-energy configuration",
   "j": "最安定配置"
  },
  {
   "id": "rm417",
   "c": "diffusion",
   "e": "tetrahedral and octahedral interstitial sites",
   "j": "四面体‧八面体格子間位置"
  },
  {
   "id": "rm418",
   "c": "diffusion",
   "e": "charge density difference",
   "j": "差電荷密度"
  },
  {
   "id": "rm419",
   "c": "diffusion",
   "e": "partial density of states",
   "j": "部分状態密度"
  },
  {
   "id": "rm420",
   "c": "diffusion",
   "e": "Bader charge analysis",
   "j": "Bader電荷解析"
  },
  {
   "id": "rm421",
   "c": "diffusion",
   "e": "orbital hybridization between [X] and [Y]",
   "j": "[X]と[Y]の軌道混成"
  },
  {
   "id": "rm422",
   "c": "diffusion",
   "e": "elastic interaction with strain fields",
   "j": "ひずみ場との弾性相互作用"
  },
  {
   "id": "rm423",
   "c": "diffusion",
   "e": "molecular dynamics simulations",
   "j": "分子動力学シミュレーション"
  },
  {
   "id": "rm424",
   "c": "diffusion",
   "e": "interatomic potential accuracy",
   "j": "原子間ポテンシャルの精度"
  },
  {
   "id": "rm425",
   "c": "diffusion",
   "e": "kinetic Monte Carlo simulation",
   "j": "キネティックモンテカルロ法"
  },
  {
   "id": "rm426",
   "c": "diffusion",
   "e": "finite element analysis",
   "j": "有限要素解析"
  },
  {
   "id": "rm427",
   "c": "diffusion",
   "e": "mesh convergence study",
   "j": "メッシュ収束性の確認"
  },
  {
   "id": "rm428",
   "c": "diffusion",
   "e": "input parameters taken from literature",
   "j": "文献値を用いた入力パラメータ"
  },
  {
   "id": "rm429",
   "c": "diffusion",
   "e": "simplifying assumptions of the model",
   "j": "モデルの簡略化仮定"
  },
  {
   "id": "rm430",
   "c": "diffusion",
   "e": "computational cost of the calculation",
   "j": "計算コスト"
  },
  {
   "id": "rm431",
   "c": "diffusion",
   "e": "agrees with reported calculations",
   "j": "報告された計算と一致する"
  },
  {
   "id": "rm432",
   "c": "diffusion",
   "e": "thermodynamically favorable site",
   "j": "熱力学的に安定な位置"
  },
  {
   "id": "rm433",
   "c": "oxid",
   "e": "isothermal oxidation tests",
   "j": "等温酸化試験"
  },
  {
   "id": "rm434",
   "c": "oxid",
   "e": "cyclic oxidation exposure",
   "j": "繰返し酸化"
  },
  {
   "id": "rm435",
   "c": "oxid",
   "e": "parabolic rate constant",
   "j": "放物線速度定数"
  },
  {
   "id": "rm436",
   "c": "oxid",
   "e": "linear oxidation kinetics",
   "j": "直線則の酸化速度"
  },
  {
   "id": "rm437",
   "c": "oxid",
   "e": "passive-to-active oxidation transition",
   "j": "パッシブ‧アクティブ酸化遷移"
  },
  {
   "id": "rm438",
   "c": "oxid",
   "e": "silica scale on silicon carbide",
   "j": "SiC上のシリカ皮膜"
  },
  {
   "id": "rm439",
   "c": "oxid",
   "e": "spallation of the oxide layer",
   "j": "酸化層の剥落"
  },
  {
   "id": "rm440",
   "c": "oxid",
   "e": "inward diffusion of oxygen",
   "j": "酸素の内方拡散"
  },
  {
   "id": "rm441",
   "c": "oxid",
   "e": "outward diffusion of cations",
   "j": "陽イオンの外方拡散"
  },
  {
   "id": "rm442",
   "c": "oxid",
   "e": "recession of the surface",
   "j": "表面の減肉"
  },
  {
   "id": "rm443",
   "c": "oxid",
   "e": "water vapor corrosion",
   "j": "水蒸気腐食"
  },
  {
   "id": "rm444",
   "c": "oxid",
   "e": "environmental barrier coatings",
   "j": "耐環境コーティング"
  },
  {
   "id": "rm445",
   "c": "oxid",
   "e": "Gibbs free energy of reaction",
   "j": "反応のギブズ自由エネルギー"
  },
  {
   "id": "rm446",
   "c": "oxid",
   "e": "thermodynamic equilibrium calculations",
   "j": "熱力学平衡計算"
  },
  {
   "id": "rm447",
   "c": "oxid",
   "e": "computed phase diagrams",
   "j": "計算状態図"
  },
  {
   "id": "rm448",
   "c": "oxid",
   "e": "equilibrium vapor pressure of [X]",
   "j": "[X]の平衡蒸気圧"
  },
  {
   "id": "rm449",
   "c": "oxid",
   "e": "eutectic temperature of the system",
   "j": "系の共晶温度"
  },
  {
   "id": "rm450",
   "c": "oxid",
   "e": "chemical reaction between [X] and [Y]",
   "j": "[X]と[Y]の化学反応"
  },
  {
   "id": "rm451",
   "c": "oxid",
   "e": "formation of carbides and silicides",
   "j": "炭化物とケイ化物の生成"
  },
  {
   "id": "rm452",
   "c": "oxid",
   "e": "reaction layer growth kinetics",
   "j": "反応層の成⻑速度論"
  },
  {
   "id": "rm453",
   "c": "oxid",
   "e": "interdiffusion across the interface",
   "j": "界面を介した相互拡散"
  },
  {
   "id": "rm454",
   "c": "oxid",
   "e": "a diffusion couple experiment",
   "j": "拡散対実験"
  },
  {
   "id": "rm455",
   "c": "oxid",
   "e": "chemically stable up to [X]",
   "j": "[X]まで化学的に安定"
  },
  {
   "id": "rm456",
   "c": "oxid",
   "e": "thermodynamically unstable in contact with [X]",
   "j": "[X]との接触で熱力学的に不安定"
  },
  {
   "id": "rm457",
   "c": "oxid",
   "e": "reaction barrier coating",
   "j": "反応防止コーティング"
  },
  {
   "id": "rm458",
   "c": "oxid",
   "e": "coherent interface with low mismatch",
   "j": "不整合の小さい整合界面"
  },
  {
   "id": "rm459",
   "c": "oxid",
   "e": "crystallographic orientation relationship",
   "j": "結晶方位関係"
  },
  {
   "id": "rm460",
   "c": "oxid",
   "e": "misfit dislocations at the interface",
   "j": "界面の不整合転位"
  },
  {
   "id": "rm461",
   "c": "oxid",
   "e": "work of adhesion",
   "j": "付着仕事"
  },
  {
   "id": "rm462",
   "c": "oxid",
   "e": "contact angle of the melt",
   "j": "融液の接触角"
  },
  {
   "id": "rm463",
   "c": "oxid",
   "e": "spreading of the liquid phase",
   "j": "液相のぬれ広がり"
  },
  {
   "id": "rm464",
   "c": "oxid",
   "e": "reaction products identified as [X]",
   "j": "反応生成物は[X]と同定された"
  },
  {
   "id": "rm465",
   "c": "oxid",
   "e": "consumption of the reactants",
   "j": "反応物の消費"
  },
  {
   "id": "rm466",
   "c": "oxid",
   "e": "an endothermic peak at [X]",
   "j": "[X]の吸熱ピーク"
  },
  {
   "id": "rm467",
   "c": "oxid",
   "e": "an exothermic reaction",
   "j": "発熱反応"
  },
  {
   "id": "rm468",
   "c": "oxid",
   "e": "driving force for the reaction",
   "j": "反応の駆動力"
  },
  {
   "id": "rm469",
   "c": "oxid",
   "e": "kinetically controlled process",
   "j": "速度論支配の過程"
  },
  {
   "id": "rm470",
   "c": "oxid",
   "e": "rate constant follows Arrhenius behavior",
   "j": "速度定数はアレニウス則に従う"
  },
  {
   "id": "rm471",
   "c": "figure",
   "e": "schematic illustration of [X]",
   "j": "[X]の模式図"
  },
  {
   "id": "rm472",
   "c": "figure",
   "e": "schematic diagram of the experimental setup",
   "j": "実験装置の概略図"
  },
  {
   "id": "rm473",
   "c": "figure",
   "e": "flowchart of the fabrication process",
   "j": "作製工程のフローチャート"
  },
  {
   "id": "rm474",
   "c": "figure",
   "e": "typical micrographs of [X]",
   "j": "[X]の典型的な組織写真"
  },
  {
   "id": "rm475",
   "c": "figure",
   "e": "the inset shows [X]",
   "j": "挿入図は[X]を示す"
  },
  {
   "id": "rm476",
   "c": "figure",
   "e": "arrows indicate [X]",
   "j": "矢印は[X]を示す"
  },
  {
   "id": "rm477",
   "c": "figure",
   "e": "dashed lines are guides for the eye",
   "j": "破線は目安の線である"
  },
  {
   "id": "rm478",
   "c": "figure",
   "e": "the solid line represents the fit",
   "j": "実線は近似曲線を表す"
  },
  {
   "id": "rm479",
   "c": "figure",
   "e": "open and filled symbols denote [X]",
   "j": "白抜きと塗りの記号は[X]を表す"
  },
  {
   "id": "rm480",
   "c": "figure",
   "e": "the shaded area indicates [X]",
   "j": "網掛け部は[X]を示す"
  },
  {
   "id": "rm481",
   "c": "figure",
   "e": "the enlarged view of [X]",
   "j": "[X]の拡大図"
  },
  {
   "id": "rm482",
   "c": "figure",
   "e": "the boxed region in panel (a)",
   "j": "(a)の枠内の領域"
  },
  {
   "id": "rm483",
   "c": "figure",
   "e": "panels (a) and (b) compare [X]",
   "j": "(a)と(b)は[X]を比較する"
  },
  {
   "id": "rm484",
   "c": "figure",
   "e": "scale bars correspond to [X]",
   "j": "スケールバーは[X]に相当する"
  },
  {
   "id": "rm485",
   "c": "figure",
   "e": "color coding according to [X]",
   "j": "[X]に応じた色分け"
  },
  {
   "id": "rm486",
   "c": "figure",
   "e": "in the top left corner",
   "j": "左上隅に"
  },
  {
   "id": "rm487",
   "c": "figure",
   "e": "along the horizontal axis",
   "j": "横軸に沿って"
  },
  {
   "id": "rm488",
   "c": "figure",
   "e": "plotted against [X]",
   "j": "[X]に対してプロットした"
  },
  {
   "id": "rm489",
   "c": "figure",
   "e": "summarized in tabular form",
   "j": "表にまとめた"
  },
  {
   "id": "rm490",
   "c": "figure",
   "e": "listed in the rightmost column",
   "j": "右端の列に示す"
  },
  {
   "id": "rm491",
   "c": "figure",
   "e": "values in parentheses denote [X]",
   "j": "括弧内の値は[X]を示す"
  },
  {
   "id": "rm492",
   "c": "figure",
   "e": "asterisks mark significant differences",
   "j": "アスタリスクは有意差を示す"
  },
  {
   "id": "rm493",
   "c": "figure",
   "e": "adapted with permission from [X]",
   "j": "[X]の許可を得て改変"
  },
  {
   "id": "rm494",
   "c": "figure",
   "e": "reproduced from the data of [X]",
   "j": "[X]のデータから作成"
  },
  {
   "id": "rm495",
   "c": "figure",
   "e": "shown in the supporting information",
   "j": "補足資料に示す"
  },
  {
   "id": "rm496",
   "c": "figure",
   "e": "for clarity of presentation",
   "j": "見やすくするために"
  },
  {
   "id": "rm497",
   "c": "figure",
   "e": "offset vertically for clarity",
   "j": "見やすさのため縦にずらした"
  },
  {
   "id": "rm498",
   "c": "figure",
   "e": "drawn to the same scale",
   "j": "同じ縮尺で描いた"
  },
  {
   "id": "rm499",
   "c": "figure",
   "e": "a side-by-side comparison of [X]",
   "j": "[X]の並置比較"
  },
  {
   "id": "rm500",
   "c": "figure",
   "e": "key features highlighted in [X]",
   "j": "[X]で強調した主な特徴"
  },
  {
   "id": "rm501",
   "c": "cm1",
   "e": "carbon fibers",
   "j": "炭素繊維"
  },
  {
   "id": "rm502",
   "c": "cm1",
   "e": "glass fibers",
   "j": "ガラス繊維"
  },
  {
   "id": "rm503",
   "c": "cm1",
   "e": "aramid fibers",
   "j": "アラミド繊維"
  },
  {
   "id": "rm504",
   "c": "cm1",
   "e": "graphite fibers",
   "j": "黒鉛繊維"
  },
  {
   "id": "rm505",
   "c": "cm1",
   "e": "silicon carbide fibers",
   "j": "炭化ケイ素繊維"
  },
  {
   "id": "rm506",
   "c": "cm1",
   "e": "reinforcing fibers",
   "j": "強化繊維"
  },
  {
   "id": "rm507",
   "c": "cm1",
   "e": "continuous fibers",
   "j": "連続繊維"
  },
  {
   "id": "rm508",
   "c": "cm1",
   "e": "chopped fibers",
   "j": "短繊維（チョップド繊維）"
  },
  {
   "id": "rm509",
   "c": "cm1",
   "e": "chopped strand mat",
   "j": "チョップドストランドマット"
  },
  {
   "id": "rm510",
   "c": "cm1",
   "e": "discontinuous-fiber composites",
   "j": "不連続繊維複合材料"
  },
  {
   "id": "rm511",
   "c": "cm1",
   "e": "continuous-fiber composites",
   "j": "連続繊維複合材料"
  },
  {
   "id": "rm512",
   "c": "cm1",
   "e": "short-fiber composites",
   "j": "短繊維複合材料"
  },
  {
   "id": "rm513",
   "c": "cm1",
   "e": "fiber length",
   "j": "繊維長"
  },
  {
   "id": "rm514",
   "c": "cm1",
   "e": "fiber diameter",
   "j": "繊維径"
  },
  {
   "id": "rm515",
   "c": "cm1",
   "e": "fiber content",
   "j": "繊維含有率"
  },
  {
   "id": "rm516",
   "c": "cm1",
   "e": "fiber direction",
   "j": "繊維方向"
  },
  {
   "id": "rm517",
   "c": "cm1",
   "e": "fiber axis",
   "j": "繊維軸"
  },
  {
   "id": "rm518",
   "c": "cm1",
   "e": "fiber strength",
   "j": "繊維強度"
  },
  {
   "id": "rm519",
   "c": "cm1",
   "e": "fiber breakage",
   "j": "繊維破断"
  },
  {
   "id": "rm520",
   "c": "cm1",
   "e": "fiber failure",
   "j": "繊維の破壊"
  },
  {
   "id": "rm521",
   "c": "cm1",
   "e": "fiber areal weight",
   "j": "繊維目付"
  },
  {
   "id": "rm522",
   "c": "cm1",
   "e": "fiber bed",
   "j": "繊維層（ファイバーベッド）"
  },
  {
   "id": "rm523",
   "c": "cm1",
   "e": "critical fiber length",
   "j": "臨界繊維長"
  },
  {
   "id": "rm524",
   "c": "cm1",
   "e": "woven fabrics",
   "j": "織物"
  },
  {
   "id": "rm525",
   "c": "cm1",
   "e": "woven cloth",
   "j": "織布"
  },
  {
   "id": "rm526",
   "c": "cm1",
   "e": "glass cloth",
   "j": "ガラスクロス"
  },
  {
   "id": "rm527",
   "c": "cm1",
   "e": "glass mat",
   "j": "ガラスマット"
  },
  {
   "id": "rm528",
   "c": "cm1",
   "e": "warp yarns",
   "j": "経糸"
  },
  {
   "id": "rm529",
   "c": "cm1",
   "e": "fill yarns",
   "j": "緯糸"
  },
  {
   "id": "rm530",
   "c": "cm1",
   "e": "tow sizes",
   "j": "トウの太さ"
  },
  {
   "id": "rm531",
   "c": "cm1",
   "e": "unidirectional tape",
   "j": "一方向テープ"
  },
  {
   "id": "rm532",
   "c": "cm1",
   "e": "high strength and stiffness",
   "j": "高強度・高剛性"
  },
  {
   "id": "rm533",
   "c": "cm1",
   "e": "specific strength and stiffness",
   "j": "比強度・比剛性"
  },
  {
   "id": "rm534",
   "c": "cm1",
   "e": "hybrid composites",
   "j": "ハイブリッド複合材料"
  },
  {
   "id": "rm535",
   "c": "cm1",
   "e": "hybrid laminates",
   "j": "ハイブリッド積層板"
  },
  {
   "id": "rm536",
   "c": "cm1",
   "e": "reinforced plastics",
   "j": "強化プラスチック"
  },
  {
   "id": "rm537",
   "c": "cm1",
   "e": "reinforcing filaments",
   "j": "強化フィラメント"
  },
  {
   "id": "rm538",
   "c": "cm1",
   "e": "fiber composites",
   "j": "繊維複合材料"
  },
  {
   "id": "rm539",
   "c": "cm1",
   "e": "carbon fiber composites",
   "j": "炭素繊維複合材料"
  },
  {
   "id": "rm540",
   "c": "cm1",
   "e": "glass fiber composites",
   "j": "ガラス繊維複合材料"
  },
  {
   "id": "rm541",
   "c": "cm1",
   "e": "aramid fiber composites",
   "j": "アラミド繊維複合材料"
  },
  {
   "id": "rm542",
   "c": "cm1",
   "e": "ultra-high molecular weight polyethylene",
   "j": "超高分子量ポリエチレン"
  },
  {
   "id": "rm543",
   "c": "cm1",
   "e": "bundles of fibres",
   "j": "繊維束"
  },
  {
   "id": "rm544",
   "c": "cm2",
   "e": "matrix resin systems",
   "j": "マトリックス樹脂系"
  },
  {
   "id": "rm545",
   "c": "cm2",
   "e": "epoxy resins",
   "j": "エポキシ樹脂"
  },
  {
   "id": "rm546",
   "c": "cm2",
   "e": "vinyl esters",
   "j": "ビニルエステル"
  },
  {
   "id": "rm547",
   "c": "cm2",
   "e": "polyester resins",
   "j": "ポリエステル樹脂"
  },
  {
   "id": "rm548",
   "c": "cm2",
   "e": "phenolic resins",
   "j": "フェノール樹脂"
  },
  {
   "id": "rm549",
   "c": "cm2",
   "e": "cyanate esters",
   "j": "シアネートエステル"
  },
  {
   "id": "rm550",
   "c": "cm2",
   "e": "thermoset resins",
   "j": "熱硬化性樹脂"
  },
  {
   "id": "rm551",
   "c": "cm2",
   "e": "thermoset composites",
   "j": "熱硬化性樹脂複合材料"
  },
  {
   "id": "rm552",
   "c": "cm2",
   "e": "thermoplastic composites",
   "j": "熱可塑性樹脂複合材料"
  },
  {
   "id": "rm553",
   "c": "cm2",
   "e": "polymer matrix composites",
   "j": "高分子基複合材料"
  },
  {
   "id": "rm554",
   "c": "cm2",
   "e": "glass transition temperature",
   "j": "ガラス転移温度"
  },
  {
   "id": "rm555",
   "c": "cm2",
   "e": "cured glass transition temperature",
   "j": "硬化後のガラス転移温度"
  },
  {
   "id": "rm556",
   "c": "cm2",
   "e": "degree of cure",
   "j": "硬化度"
  },
  {
   "id": "rm557",
   "c": "cm2",
   "e": "cure cycle",
   "j": "硬化サイクル"
  },
  {
   "id": "rm558",
   "c": "cm2",
   "e": "cure temperature",
   "j": "硬化温度"
  },
  {
   "id": "rm559",
   "c": "cm2",
   "e": "curing agents",
   "j": "硬化剤"
  },
  {
   "id": "rm560",
   "c": "cm2",
   "e": "condensation curing systems",
   "j": "縮合硬化系"
  },
  {
   "id": "rm561",
   "c": "cm2",
   "e": "heat of reaction",
   "j": "反応熱"
  },
  {
   "id": "rm562",
   "c": "cm2",
   "e": "molecular weight",
   "j": "分子量"
  },
  {
   "id": "rm563",
   "c": "cm2",
   "e": "low molecular weight",
   "j": "低分子量"
  },
  {
   "id": "rm564",
   "c": "cm2",
   "e": "high molecular weight",
   "j": "高分子量"
  },
  {
   "id": "rm565",
   "c": "cm2",
   "e": "crosslink density",
   "j": "架橋密度"
  },
  {
   "id": "rm566",
   "c": "cm2",
   "e": "highly crosslinked",
   "j": "高度に架橋した"
  },
  {
   "id": "rm567",
   "c": "cm2",
   "e": "polymer chains",
   "j": "高分子鎖"
  },
  {
   "id": "rm568",
   "c": "cm2",
   "e": "neat resin",
   "j": "樹脂単体"
  },
  {
   "id": "rm569",
   "c": "cm2",
   "e": "resin content",
   "j": "樹脂含有率"
  },
  {
   "id": "rm570",
   "c": "cm2",
   "e": "net resin content",
   "j": "正味樹脂含有率"
  },
  {
   "id": "rm571",
   "c": "cm2",
   "e": "resin viscosity",
   "j": "樹脂粘度"
  },
  {
   "id": "rm572",
   "c": "cm2",
   "e": "low viscosity",
   "j": "低粘度"
  },
  {
   "id": "rm573",
   "c": "cm2",
   "e": "resin flow",
   "j": "樹脂流動"
  },
  {
   "id": "rm574",
   "c": "cm2",
   "e": "resin pressure",
   "j": "樹脂圧力"
  },
  {
   "id": "rm575",
   "c": "cm2",
   "e": "hydrostatic resin pressure",
   "j": "静水樹脂圧"
  },
  {
   "id": "rm576",
   "c": "cm2",
   "e": "pot life",
   "j": "ポットライフ"
  },
  {
   "id": "rm577",
   "c": "cm2",
   "e": "shelf life",
   "j": "保存期間"
  },
  {
   "id": "rm578",
   "c": "cm2",
   "e": "working life",
   "j": "可使時間"
  },
  {
   "id": "rm579",
   "c": "cm2",
   "e": "heat-up rate",
   "j": "昇温速度"
  },
  {
   "id": "rm580",
   "c": "cm2",
   "e": "cure at room temperature",
   "j": "室温での硬化"
  },
  {
   "id": "rm581",
   "c": "cm2",
   "e": "volatile vapor pressure",
   "j": "揮発分の蒸気圧"
  },
  {
   "id": "rm582",
   "c": "cm2",
   "e": "toughened epoxy",
   "j": "強靭化エポキシ"
  },
  {
   "id": "rm583",
   "c": "cm2",
   "e": "epoxy matrix",
   "j": "エポキシマトリックス"
  },
  {
   "id": "rm584",
   "c": "cm2",
   "e": "matrix material",
   "j": "マトリックス材料"
  },
  {
   "id": "rm585",
   "c": "cm2",
   "e": "polymer composites",
   "j": "高分子複合材料"
  },
  {
   "id": "rm586",
   "c": "cm2",
   "e": "thermal mechanical analysis",
   "j": "熱機械分析"
  },
  {
   "id": "rm587",
   "c": "cm2",
   "e": "usage temperature",
   "j": "使用温度"
  },
  {
   "id": "rm588",
   "c": "cm2",
   "e": "maximum usage temperature",
   "j": "最高使用温度"
  },
  {
   "id": "rm589",
   "c": "cm2",
   "e": "moisture absorption",
   "j": "吸湿"
  },
  {
   "id": "rm590",
   "c": "cm2",
   "e": "moisture content",
   "j": "含水率"
  },
  {
   "id": "rm591",
   "c": "cm2",
   "e": "relative humidity",
   "j": "相対湿度"
  },
  {
   "id": "rm592",
   "c": "cm2",
   "e": "absorbed moisture",
   "j": "吸収した水分"
  },
  {
   "id": "rm593",
   "c": "cm2",
   "e": "temperature and moisture",
   "j": "温度と水分"
  },
  {
   "id": "rm594",
   "c": "cm3",
   "e": "composite fabrication processes",
   "j": "複合材料の成形プロセス"
  },
  {
   "id": "rm595",
   "c": "cm3",
   "e": "processing science of polymer matrix composites",
   "j": "高分子基複合材料の成形加工科学"
  },
  {
   "id": "rm596",
   "c": "cm3",
   "e": "manufacturing process",
   "j": "製造プロセス"
  },
  {
   "id": "rm597",
   "c": "cm3",
   "e": "process control",
   "j": "プロセス制御"
  },
  {
   "id": "rm598",
   "c": "cm3",
   "e": "fabrication tooling",
   "j": "成形用型・治工具"
  },
  {
   "id": "rm599",
   "c": "cm3",
   "e": "prepreg lay-up",
   "j": "プリプレグ積層"
  },
  {
   "id": "rm600",
   "c": "cm3",
   "e": "hand lay-up",
   "j": "ハンドレイアップ"
  },
  {
   "id": "rm601",
   "c": "cm3",
   "e": "wet lay-up",
   "j": "ウェットレイアップ"
  },
  {
   "id": "rm602",
   "c": "cm3",
   "e": "filament winding",
   "j": "フィラメントワインディング"
  },
  {
   "id": "rm603",
   "c": "cm3",
   "e": "wet winding",
   "j": "ウェットワインディング"
  },
  {
   "id": "rm604",
   "c": "cm3",
   "e": "automated tape laying",
   "j": "自動テープ積層"
  },
  {
   "id": "rm605",
   "c": "cm3",
   "e": "fiber placement",
   "j": "ファイバープレースメント"
  },
  {
   "id": "rm606",
   "c": "cm3",
   "e": "resin transfer molding",
   "j": "樹脂トランスファー成形"
  },
  {
   "id": "rm607",
   "c": "cm3",
   "e": "vacuum-assisted resin transfer molding",
   "j": "真空補助樹脂トランスファー成形"
  },
  {
   "id": "rm608",
   "c": "cm3",
   "e": "resin film infusion",
   "j": "レジンフィルムインフュージョン"
  },
  {
   "id": "rm609",
   "c": "cm3",
   "e": "reaction injection molding",
   "j": "反応射出成形"
  },
  {
   "id": "rm610",
   "c": "cm3",
   "e": "structural reaction injection molding",
   "j": "構造反応射出成形"
  },
  {
   "id": "rm611",
   "c": "cm3",
   "e": "injection molding",
   "j": "射出成形"
  },
  {
   "id": "rm612",
   "c": "cm3",
   "e": "compression molding",
   "j": "圧縮成形"
  },
  {
   "id": "rm613",
   "c": "cm3",
   "e": "sheet molding compound",
   "j": "シートモールディングコンパウンド"
  },
  {
   "id": "rm614",
   "c": "cm3",
   "e": "bulk molding compound",
   "j": "バルクモールディングコンパウンド"
  },
  {
   "id": "rm615",
   "c": "cm3",
   "e": "liquid molding processes",
   "j": "液状成形プロセス"
  },
  {
   "id": "rm616",
   "c": "cm3",
   "e": "matched die molds",
   "j": "対向金型"
  },
  {
   "id": "rm617",
   "c": "cm3",
   "e": "heated platen press",
   "j": "加熱プラテンプレス"
  },
  {
   "id": "rm618",
   "c": "cm3",
   "e": "autoclave curing",
   "j": "オートクレーブ成形"
  },
  {
   "id": "rm619",
   "c": "cm3",
   "e": "applied autoclave pressure",
   "j": "付加オートクレーブ圧力"
  },
  {
   "id": "rm620",
   "c": "cm3",
   "e": "vacuum bag pressure",
   "j": "真空バッグ圧力"
  },
  {
   "id": "rm621",
   "c": "cm3",
   "e": "vacuum bag",
   "j": "真空バッグ"
  },
  {
   "id": "rm622",
   "c": "cm3",
   "e": "caul plate",
   "j": "キャルプレート"
  },
  {
   "id": "rm623",
   "c": "cm3",
   "e": "peel ply",
   "j": "ピールプライ"
  },
  {
   "id": "rm624",
   "c": "cm3",
   "e": "ply collation",
   "j": "プライの積層・集積"
  },
  {
   "id": "rm625",
   "c": "cm3",
   "e": "entrapped air",
   "j": "巻き込み空気"
  },
  {
   "id": "rm626",
   "c": "cm3",
   "e": "void formation",
   "j": "ボイド形成"
  },
  {
   "id": "rm627",
   "c": "cm3",
   "e": "voids and porosity",
   "j": "ボイドと気孔"
  },
  {
   "id": "rm628",
   "c": "cm3",
   "e": "excess resin",
   "j": "余剰樹脂"
  },
  {
   "id": "rm629",
   "c": "cm3",
   "e": "resin injection",
   "j": "樹脂注入"
  },
  {
   "id": "rm630",
   "c": "cm3",
   "e": "hot melt impregnation",
   "j": "ホットメルト含浸"
  },
  {
   "id": "rm631",
   "c": "cm3",
   "e": "tool surface",
   "j": "型表面"
  },
  {
   "id": "rm632",
   "c": "cm3",
   "e": "cured part",
   "j": "硬化後の部品"
  },
  {
   "id": "rm633",
   "c": "cm3",
   "e": "removed from the mandrel",
   "j": "マンドレルから取り外す"
  },
  {
   "id": "rm634",
   "c": "cm3",
   "e": "machining and assembly",
   "j": "機械加工と組立"
  },
  {
   "id": "rm635",
   "c": "cm3",
   "e": "abrasive water jet",
   "j": "アブレイシブウォータージェット"
  },
  {
   "id": "rm636",
   "c": "cm3",
   "e": "nondestructive inspection",
   "j": "非破壊検査"
  },
  {
   "id": "rm637",
   "c": "cm4",
   "e": "laminate stacking sequence",
   "j": "積層構成"
  },
  {
   "id": "rm638",
   "c": "cm4",
   "e": "stacking sequence",
   "j": "積層順序"
  },
  {
   "id": "rm639",
   "c": "cm4",
   "e": "laminate thickness",
   "j": "積層板厚さ"
  },
  {
   "id": "rm640",
   "c": "cm4",
   "e": "ply thickness",
   "j": "プライ厚さ"
  },
  {
   "id": "rm641",
   "c": "cm4",
   "e": "number of plies",
   "j": "プライ数"
  },
  {
   "id": "rm642",
   "c": "cm4",
   "e": "number of layers",
   "j": "層数"
  },
  {
   "id": "rm643",
   "c": "cm4",
   "e": "symmetric laminates",
   "j": "対称積層板"
  },
  {
   "id": "rm644",
   "c": "cm4",
   "e": "balanced and symmetric laminate",
   "j": "均衡対称積層板"
  },
  {
   "id": "rm645",
   "c": "cm4",
   "e": "quasi-isotropic laminate",
   "j": "擬似等方性積層板"
  },
  {
   "id": "rm646",
   "c": "cm4",
   "e": "classical lamination theory",
   "j": "古典積層理論"
  },
  {
   "id": "rm647",
   "c": "cm4",
   "e": "lamination theory",
   "j": "積層理論"
  },
  {
   "id": "rm648",
   "c": "cm4",
   "e": "unidirectional ply",
   "j": "一方向プライ"
  },
  {
   "id": "rm649",
   "c": "cm4",
   "e": "unidirectional composite",
   "j": "一方向複合材料"
  },
  {
   "id": "rm650",
   "c": "cm4",
   "e": "unidirectional laminate",
   "j": "一方向積層板"
  },
  {
   "id": "rm651",
   "c": "cm4",
   "e": "composite laminate",
   "j": "複合材料積層板"
  },
  {
   "id": "rm652",
   "c": "cm4",
   "e": "plane of the laminate",
   "j": "積層板の面内"
  },
  {
   "id": "rm653",
   "c": "cm4",
   "e": "thickness of the laminate",
   "j": "積層板の厚さ"
  },
  {
   "id": "rm654",
   "c": "cm4",
   "e": "strength of the laminate",
   "j": "積層板の強度"
  },
  {
   "id": "rm655",
   "c": "cm4",
   "e": "extensional and bending stiffnesses",
   "j": "引張・曲げ剛性"
  },
  {
   "id": "rm656",
   "c": "cm4",
   "e": "stiffness coefficients",
   "j": "剛性係数"
  },
  {
   "id": "rm657",
   "c": "cm4",
   "e": "principal material coordinates",
   "j": "材料主軸座標"
  },
  {
   "id": "rm658",
   "c": "cm4",
   "e": "principal material axes",
   "j": "材料主軸"
  },
  {
   "id": "rm659",
   "c": "cm4",
   "e": "material axes",
   "j": "材料軸"
  },
  {
   "id": "rm660",
   "c": "cm4",
   "e": "coordinate system",
   "j": "座標系"
  },
  {
   "id": "rm661",
   "c": "cm4",
   "e": "reference plane",
   "j": "基準面"
  },
  {
   "id": "rm662",
   "c": "cm4",
   "e": "plane stress state",
   "j": "平面応力状態"
  },
  {
   "id": "rm663",
   "c": "cm4",
   "e": "constitutive equations",
   "j": "構成式"
  },
  {
   "id": "rm664",
   "c": "cm4",
   "e": "state of stress",
   "j": "応力状態"
  },
  {
   "id": "rm665",
   "c": "cm4",
   "e": "stress state",
   "j": "応力状態"
  },
  {
   "id": "rm666",
   "c": "cm4",
   "e": "forces and moments",
   "j": "力とモーメント"
  },
  {
   "id": "rm667",
   "c": "cm4",
   "e": "interlaminar stresses",
   "j": "層間応力"
  },
  {
   "id": "rm668",
   "c": "cm4",
   "e": "interlaminar free-edge stresses",
   "j": "層間自由端応力"
  },
  {
   "id": "rm669",
   "c": "cm4",
   "e": "free edge",
   "j": "自由端"
  },
  {
   "id": "rm670",
   "c": "cm4",
   "e": "edge delamination",
   "j": "端部層間はく離"
  },
  {
   "id": "rm671",
   "c": "cm4",
   "e": "in-plane shear modulus",
   "j": "面内せん断弾性率"
  },
  {
   "id": "rm672",
   "c": "cm4",
   "e": "transverse shear",
   "j": "横せん断"
  },
  {
   "id": "rm673",
   "c": "cm4",
   "e": "transverse modulus",
   "j": "横弾性率"
  },
  {
   "id": "rm674",
   "c": "cm4",
   "e": "shear modulus",
   "j": "せん断弾性率"
  },
  {
   "id": "rm675",
   "c": "cm4",
   "e": "shear stiffness",
   "j": "せん断剛性"
  },
  {
   "id": "rm676",
   "c": "cm4",
   "e": "bending stiffness",
   "j": "曲げ剛性"
  },
  {
   "id": "rm677",
   "c": "cm4",
   "e": "tensile modulus",
   "j": "引張弾性率"
  },
  {
   "id": "rm678",
   "c": "cm4",
   "e": "elastic constants",
   "j": "弾性定数"
  },
  {
   "id": "rm679",
   "c": "cm4",
   "e": "elastic properties",
   "j": "弾性特性"
  },
  {
   "id": "rm680",
   "c": "cm4",
   "e": "Poisson's ratio",
   "j": "ポアソン比"
  },
  {
   "id": "rm681",
   "c": "cm4",
   "e": "Hooke's law",
   "j": "フックの法則"
  },
  {
   "id": "rm682",
   "c": "cm5",
   "e": "tensile strength",
   "j": "引張強さ"
  },
  {
   "id": "rm683",
   "c": "cm5",
   "e": "compression strength",
   "j": "圧縮強さ"
  },
  {
   "id": "rm684",
   "c": "cm5",
   "e": "interlaminar shear strength",
   "j": "層間せん断強さ"
  },
  {
   "id": "rm685",
   "c": "cm5",
   "e": "in-plane shear strength",
   "j": "面内せん断強さ"
  },
  {
   "id": "rm686",
   "c": "cm5",
   "e": "bearing strength",
   "j": "ベアリング強さ"
  },
  {
   "id": "rm687",
   "c": "cm5",
   "e": "bearing stress",
   "j": "ベアリング応力"
  },
  {
   "id": "rm688",
   "c": "cm5",
   "e": "lap shear strength",
   "j": "ラップせん断強さ"
  },
  {
   "id": "rm689",
   "c": "cm5",
   "e": "static strength",
   "j": "静的強度"
  },
  {
   "id": "rm690",
   "c": "cm5",
   "e": "residual strength",
   "j": "残存強度"
  },
  {
   "id": "rm691",
   "c": "cm5",
   "e": "residual strength curve",
   "j": "残存強度曲線"
  },
  {
   "id": "rm692",
   "c": "cm5",
   "e": "material strength",
   "j": "材料強度"
  },
  {
   "id": "rm693",
   "c": "cm5",
   "e": "laminate strength",
   "j": "積層板強度"
  },
  {
   "id": "rm694",
   "c": "cm5",
   "e": "composite strength",
   "j": "複合材料強度"
  },
  {
   "id": "rm695",
   "c": "cm5",
   "e": "failure criteria",
   "j": "破壊基準"
  },
  {
   "id": "rm696",
   "c": "cm5",
   "e": "maximum stress criterion",
   "j": "最大応力説"
  },
  {
   "id": "rm697",
   "c": "cm5",
   "e": "maximum strain",
   "j": "最大ひずみ"
  },
  {
   "id": "rm698",
   "c": "cm5",
   "e": "maximum shear stress",
   "j": "最大せん断応力"
  },
  {
   "id": "rm699",
   "c": "cm5",
   "e": "stress criterion",
   "j": "応力基準"
  },
  {
   "id": "rm700",
   "c": "cm5",
   "e": "failure strain",
   "j": "破断ひずみ"
  },
  {
   "id": "rm701",
   "c": "cm5",
   "e": "failure stress",
   "j": "破壊応力"
  },
  {
   "id": "rm702",
   "c": "cm5",
   "e": "failure modes",
   "j": "破壊モード"
  },
  {
   "id": "rm703",
   "c": "cm5",
   "e": "mode of failure",
   "j": "破壊の様式"
  },
  {
   "id": "rm704",
   "c": "cm5",
   "e": "failure mechanisms",
   "j": "破壊機構"
  },
  {
   "id": "rm705",
   "c": "cm5",
   "e": "tension and compression",
   "j": "引張と圧縮"
  },
  {
   "id": "rm706",
   "c": "cm5",
   "e": "tensile and compressive",
   "j": "引張および圧縮の"
  },
  {
   "id": "rm707",
   "c": "cm5",
   "e": "tensile failure",
   "j": "引張破壊"
  },
  {
   "id": "rm708",
   "c": "cm5",
   "e": "transverse tension",
   "j": "横方向引張"
  },
  {
   "id": "rm709",
   "c": "cm5",
   "e": "uniaxial tension",
   "j": "一軸引張"
  },
  {
   "id": "rm710",
   "c": "cm5",
   "e": "stress concentration factor",
   "j": "応力集中係数"
  },
  {
   "id": "rm711",
   "c": "cm5",
   "e": "stress level",
   "j": "応力レベル"
  },
  {
   "id": "rm712",
   "c": "cm5",
   "e": "applied stress",
   "j": "負荷応力"
  },
  {
   "id": "rm713",
   "c": "cm5",
   "e": "stress transfer",
   "j": "応力伝達"
  },
  {
   "id": "rm714",
   "c": "cm5",
   "e": "load path",
   "j": "荷重経路"
  },
  {
   "id": "rm715",
   "c": "cm5",
   "e": "load redistribution",
   "j": "荷重の再配分"
  },
  {
   "id": "rm716",
   "c": "cm5",
   "e": "limit load",
   "j": "限界荷重"
  },
  {
   "id": "rm717",
   "c": "cm5",
   "e": "ultimate load",
   "j": "終局荷重"
  },
  {
   "id": "rm718",
   "c": "cm5",
   "e": "design limit load",
   "j": "設計限界荷重"
  },
  {
   "id": "rm719",
   "c": "cm5",
   "e": "design ultimate load",
   "j": "設計終局荷重"
  },
  {
   "id": "rm720",
   "c": "cm5",
   "e": "margin of safety",
   "j": "安全余裕"
  },
  {
   "id": "rm721",
   "c": "cm5",
   "e": "probability of failure",
   "j": "破壊確率"
  },
  {
   "id": "rm722",
   "c": "cm5",
   "e": "Weibull shape parameter",
   "j": "ワイブル形状パラメータ"
  },
  {
   "id": "rm723",
   "c": "cm5",
   "e": "Weibull distribution",
   "j": "ワイブル分布"
  },
  {
   "id": "rm724",
   "c": "cm5",
   "e": "two-parameter Weibull",
   "j": "2母数ワイブル"
  },
  {
   "id": "rm725",
   "c": "cm5",
   "e": "design allowables",
   "j": "設計許容値"
  },
  {
   "id": "rm726",
   "c": "cm5",
   "e": "effects of variability",
   "j": "ばらつきの影響"
  },
  {
   "id": "rm727",
   "c": "cm6",
   "e": "damage resistance",
   "j": "損傷抵抗"
  },
  {
   "id": "rm728",
   "c": "cm6",
   "e": "durability and damage tolerance",
   "j": "耐久性と損傷許容性"
  },
  {
   "id": "rm729",
   "c": "cm6",
   "e": "impact damage",
   "j": "衝撃損傷"
  },
  {
   "id": "rm730",
   "c": "cm6",
   "e": "barely visible impact damage",
   "j": "目視困難な衝撃損傷（BVID）"
  },
  {
   "id": "rm731",
   "c": "cm6",
   "e": "low-velocity impact damage",
   "j": "低速衝撃損傷"
  },
  {
   "id": "rm732",
   "c": "cm6",
   "e": "low velocity impact",
   "j": "低速衝撃"
  },
  {
   "id": "rm733",
   "c": "cm6",
   "e": "impact energy",
   "j": "衝撃エネルギー"
  },
  {
   "id": "rm734",
   "c": "cm6",
   "e": "impact resistance",
   "j": "耐衝撃性"
  },
  {
   "id": "rm735",
   "c": "cm6",
   "e": "compression after impact",
   "j": "衝撃後圧縮"
  },
  {
   "id": "rm736",
   "c": "cm6",
   "e": "compression strength after impact",
   "j": "衝撃後圧縮強さ"
  },
  {
   "id": "rm737",
   "c": "cm6",
   "e": "susceptible to impact damage",
   "j": "衝撃損傷を受けやすい"
  },
  {
   "id": "rm738",
   "c": "cm6",
   "e": "resistance to impact damage",
   "j": "衝撃損傷への抵抗"
  },
  {
   "id": "rm739",
   "c": "cm6",
   "e": "damage growth",
   "j": "損傷成長"
  },
  {
   "id": "rm740",
   "c": "cm6",
   "e": "damage growth under cyclic loading",
   "j": "繰返し荷重下での損傷成長"
  },
  {
   "id": "rm741",
   "c": "cm6",
   "e": "damage accumulation",
   "j": "損傷蓄積"
  },
  {
   "id": "rm742",
   "c": "cm6",
   "e": "damage mechanisms",
   "j": "損傷機構"
  },
  {
   "id": "rm743",
   "c": "cm6",
   "e": "damage zone",
   "j": "損傷域"
  },
  {
   "id": "rm744",
   "c": "cm6",
   "e": "matrix cracks",
   "j": "マトリックスき裂"
  },
  {
   "id": "rm745",
   "c": "cm6",
   "e": "matrix microcracking",
   "j": "マトリックスの微小き裂"
  },
  {
   "id": "rm746",
   "c": "cm6",
   "e": "matrix damage",
   "j": "マトリックス損傷"
  },
  {
   "id": "rm747",
   "c": "cm6",
   "e": "cracks and delaminations",
   "j": "き裂とはく離"
  },
  {
   "id": "rm748",
   "c": "cm6",
   "e": "delamination growth",
   "j": "層間はく離の進展"
  },
  {
   "id": "rm749",
   "c": "cm6",
   "e": "delaminations can occur",
   "j": "層間はく離が生じうる"
  },
  {
   "id": "rm750",
   "c": "cm6",
   "e": "transverse-ply cracking",
   "j": "横方向プライのき裂"
  },
  {
   "id": "rm751",
   "c": "cm6",
   "e": "crack spacing",
   "j": "き裂間隔"
  },
  {
   "id": "rm752",
   "c": "cm6",
   "e": "crack length",
   "j": "き裂長さ"
  },
  {
   "id": "rm753",
   "c": "cm6",
   "e": "crack plane",
   "j": "き裂面"
  },
  {
   "id": "rm754",
   "c": "cm6",
   "e": "crack coupling",
   "j": "き裂の連成"
  },
  {
   "id": "rm755",
   "c": "cm6",
   "e": "fracture mechanics",
   "j": "破壊力学"
  },
  {
   "id": "rm756",
   "c": "cm6",
   "e": "application of fracture mechanics",
   "j": "破壊力学の適用"
  },
  {
   "id": "rm757",
   "c": "cm6",
   "e": "strain-energy release rate",
   "j": "ひずみエネルギー解放率"
  },
  {
   "id": "rm758",
   "c": "cm6",
   "e": "stored elastic energy",
   "j": "蓄積された弾性エネルギー"
  },
  {
   "id": "rm759",
   "c": "cm6",
   "e": "fracture energies",
   "j": "破壊エネルギー"
  },
  {
   "id": "rm760",
   "c": "cm6",
   "e": "composite toughness",
   "j": "複合材料の靭性"
  },
  {
   "id": "rm761",
   "c": "cm6",
   "e": "notch sensitivity",
   "j": "切欠き感受性"
  },
  {
   "id": "rm762",
   "c": "cm6",
   "e": "fatigue life",
   "j": "疲労寿命"
  },
  {
   "id": "rm763",
   "c": "cm6",
   "e": "fatigue strength",
   "j": "疲労強度"
  },
  {
   "id": "rm764",
   "c": "cm6",
   "e": "fatigue failure",
   "j": "疲労破壊"
  },
  {
   "id": "rm765",
   "c": "cm6",
   "e": "fatigue loading",
   "j": "疲労負荷"
  },
  {
   "id": "rm766",
   "c": "cm6",
   "e": "fatigue testing",
   "j": "疲労試験"
  },
  {
   "id": "rm767",
   "c": "cm6",
   "e": "fatigue damage",
   "j": "疲労損傷"
  },
  {
   "id": "rm768",
   "c": "cm6",
   "e": "fatigue behaviour",
   "j": "疲労挙動"
  },
  {
   "id": "rm769",
   "c": "cm6",
   "e": "fatigue response",
   "j": "疲労応答"
  },
  {
   "id": "rm770",
   "c": "cm6",
   "e": "fatigue properties",
   "j": "疲労特性"
  },
  {
   "id": "rm771",
   "c": "cm6",
   "e": "fatigue critical",
   "j": "疲労上重要な"
  },
  {
   "id": "rm772",
   "c": "cm6",
   "e": "number of cycles",
   "j": "サイクル数"
  },
  {
   "id": "rm773",
   "c": "cm6",
   "e": "static and fatigue",
   "j": "静的および疲労"
  },
  {
   "id": "rm774",
   "c": "cm6",
   "e": "creep rate",
   "j": "クリープ速度"
  },
  {
   "id": "rm775",
   "c": "cm6",
   "e": "creep behaviour",
   "j": "クリープ挙動"
  },
  {
   "id": "rm776",
   "c": "cm6",
   "e": "acoustic emission",
   "j": "アコースティックエミッション"
  },
  {
   "id": "rm777",
   "c": "cm6",
   "e": "stress range",
   "j": "応力範囲"
  },
  {
   "id": "rm778",
   "c": "cm7",
   "e": "interfacial bond strength",
   "j": "界面結合強さ"
  },
  {
   "id": "rm779",
   "c": "cm7",
   "e": "matrix bond strength",
   "j": "マトリックスとの結合強さ"
  },
  {
   "id": "rm780",
   "c": "cm7",
   "e": "interfacial coatings",
   "j": "界面コーティング"
  },
  {
   "id": "rm781",
   "c": "cm7",
   "e": "matrix and interface",
   "j": "マトリックスと界面"
  },
  {
   "id": "rm782",
   "c": "cm7",
   "e": "fibers and matrix",
   "j": "繊維とマトリックス"
  },
  {
   "id": "rm783",
   "c": "cm7",
   "e": "fiber and resin",
   "j": "繊維と樹脂"
  },
  {
   "id": "rm784",
   "c": "cm7",
   "e": "stress in the matrix",
   "j": "マトリックス中の応力"
  },
  {
   "id": "rm785",
   "c": "cm7",
   "e": "stiffness of the matrix",
   "j": "マトリックスの剛性"
  },
  {
   "id": "rm786",
   "c": "cm7",
   "e": "failure of the matrix",
   "j": "マトリックスの破壊"
  },
  {
   "id": "rm787",
   "c": "cm7",
   "e": "failure of the fibers",
   "j": "繊維の破壊"
  },
  {
   "id": "rm788",
   "c": "cm7",
   "e": "strength of the fibre",
   "j": "繊維の強さ"
  },
  {
   "id": "rm789",
   "c": "cm7",
   "e": "matrix yield stress",
   "j": "マトリックス降伏応力"
  },
  {
   "id": "rm790",
   "c": "cm7",
   "e": "fiber volume fraction",
   "j": "繊維体積率"
  },
  {
   "id": "rm791",
   "c": "cm7",
   "e": "efficiency factor",
   "j": "効率係数"
  },
  {
   "id": "rm792",
   "c": "cm7",
   "e": "coefficient of thermal expansion",
   "j": "熱膨張係数"
  },
  {
   "id": "rm793",
   "c": "cm7",
   "e": "residual stresses",
   "j": "残留応力"
  },
  {
   "id": "rm794",
   "c": "cm7",
   "e": "degree of anisotropy",
   "j": "異方性の程度"
  },
  {
   "id": "rm795",
   "c": "cm7",
   "e": "planes of weakness",
   "j": "弱面"
  },
  {
   "id": "rm796",
   "c": "cm7",
   "e": "level of stress",
   "j": "応力レベル"
  },
  {
   "id": "rm797",
   "c": "cm7",
   "e": "share of the load",
   "j": "荷重の分担"
  },
  {
   "id": "rm798",
   "c": "cm8",
   "e": "bonded joints",
   "j": "接着継手"
  },
  {
   "id": "rm799",
   "c": "cm8",
   "e": "bonded joint design",
   "j": "接着継手設計"
  },
  {
   "id": "rm800",
   "c": "cm8",
   "e": "adhesively bonded joints",
   "j": "接着接合継手"
  },
  {
   "id": "rm801",
   "c": "cm8",
   "e": "adhesive bonding",
   "j": "接着接合"
  },
  {
   "id": "rm802",
   "c": "cm8",
   "e": "adhesive joints",
   "j": "接着継手"
  },
  {
   "id": "rm803",
   "c": "cm8",
   "e": "adhesive bond",
   "j": "接着結合"
  },
  {
   "id": "rm804",
   "c": "cm8",
   "e": "adhesive film",
   "j": "接着フィルム"
  },
  {
   "id": "rm805",
   "c": "cm8",
   "e": "film adhesives",
   "j": "フィルム接着剤"
  },
  {
   "id": "rm806",
   "c": "cm8",
   "e": "epoxy film adhesives",
   "j": "エポキシフィルム接着剤"
  },
  {
   "id": "rm807",
   "c": "cm8",
   "e": "paste adhesives",
   "j": "ペースト接着剤"
  },
  {
   "id": "rm808",
   "c": "cm8",
   "e": "adhesive shear stress-strain",
   "j": "接着剤のせん断応力‒ひずみ"
  },
  {
   "id": "rm809",
   "c": "cm8",
   "e": "mechanically fastened joints",
   "j": "機械的締結継手"
  },
  {
   "id": "rm810",
   "c": "cm8",
   "e": "mechanical fastening",
   "j": "機械的締結"
  },
  {
   "id": "rm811",
   "c": "cm8",
   "e": "mechanical fasteners",
   "j": "機械式ファスナー"
  },
  {
   "id": "rm812",
   "c": "cm8",
   "e": "fastened joints",
   "j": "締結継手"
  },
  {
   "id": "rm813",
   "c": "cm8",
   "e": "bolted composite joints",
   "j": "ボルト締結複合材継手"
  },
  {
   "id": "rm814",
   "c": "cm8",
   "e": "bolted and bonded",
   "j": "ボルト締結と接着"
  },
  {
   "id": "rm815",
   "c": "cm8",
   "e": "bolted joints",
   "j": "ボルト継手"
  },
  {
   "id": "rm816",
   "c": "cm8",
   "e": "structural joints",
   "j": "構造継手"
  },
  {
   "id": "rm817",
   "c": "cm8",
   "e": "composite joints",
   "j": "複合材継手"
  },
  {
   "id": "rm818",
   "c": "cm8",
   "e": "joint design",
   "j": "継手設計"
  },
  {
   "id": "rm819",
   "c": "cm8",
   "e": "joint strength",
   "j": "継手強度"
  },
  {
   "id": "rm820",
   "c": "cm8",
   "e": "structural behavior of joints",
   "j": "継手の構造挙動"
  },
  {
   "id": "rm821",
   "c": "cm8",
   "e": "single lap joint",
   "j": "単純重ね継手"
  },
  {
   "id": "rm822",
   "c": "cm8",
   "e": "double lap",
   "j": "二重重ね"
  },
  {
   "id": "rm823",
   "c": "cm8",
   "e": "scarf and stepped-lap joints",
   "j": "スカーフおよび階段重ね継手"
  },
  {
   "id": "rm824",
   "c": "cm8",
   "e": "lap joints",
   "j": "重ね継手"
  },
  {
   "id": "rm825",
   "c": "cm8",
   "e": "lap shear",
   "j": "ラップせん断"
  },
  {
   "id": "rm826",
   "c": "cm8",
   "e": "lap shear test",
   "j": "ラップせん断試験"
  },
  {
   "id": "rm827",
   "c": "cm8",
   "e": "thick adherend test",
   "j": "厚肉被着体試験"
  },
  {
   "id": "rm828",
   "c": "cm8",
   "e": "adherend thickness",
   "j": "被着体厚さ"
  },
  {
   "id": "rm829",
   "c": "cm8",
   "e": "bondline thickness",
   "j": "接着層厚さ"
  },
  {
   "id": "rm830",
   "c": "cm8",
   "e": "peel stresses",
   "j": "はく離応力"
  },
  {
   "id": "rm831",
   "c": "cm8",
   "e": "peel test",
   "j": "はく離試験"
  },
  {
   "id": "rm832",
   "c": "cm8",
   "e": "climbing drum peel test",
   "j": "クライミングドラムピール試験"
  },
  {
   "id": "rm833",
   "c": "cm8",
   "e": "surface preparation",
   "j": "表面処理"
  },
  {
   "id": "rm834",
   "c": "cm8",
   "e": "grit blasting",
   "j": "グリットブラスト"
  },
  {
   "id": "rm835",
   "c": "cm8",
   "e": "phosphoric acid anodize",
   "j": "リン酸陽極酸化"
  },
  {
   "id": "rm836",
   "c": "cm8",
   "e": "bond durability",
   "j": "接着耐久性"
  },
  {
   "id": "rm837",
   "c": "cm8",
   "e": "shear stress in the bond",
   "j": "接着層内のせん断応力"
  },
  {
   "id": "rm838",
   "c": "cm8",
   "e": "prior to bonding",
   "j": "接着前に"
  },
  {
   "id": "rm839",
   "c": "cm8",
   "e": "bonded repairs",
   "j": "接着補修"
  },
  {
   "id": "rm840",
   "c": "cm8",
   "e": "bolted repairs",
   "j": "ボルト補修"
  },
  {
   "id": "rm841",
   "c": "cm8",
   "e": "injection repairs",
   "j": "注入補修"
  },
  {
   "id": "rm842",
   "c": "cm8",
   "e": "repair area",
   "j": "補修領域"
  },
  {
   "id": "rm843",
   "c": "cm8",
   "e": "fastener hole",
   "j": "ファスナー穴"
  },
  {
   "id": "rm844",
   "c": "cm8",
   "e": "fastener hole defects",
   "j": "ファスナー穴の欠陥"
  },
  {
   "id": "rm845",
   "c": "cm8",
   "e": "hole preparation",
   "j": "穴の加工準備"
  },
  {
   "id": "rm846",
   "c": "cm8",
   "e": "interference-fit fasteners",
   "j": "締まりばめファスナー"
  },
  {
   "id": "rm847",
   "c": "cm8",
   "e": "blind fasteners",
   "j": "ブラインドファスナー"
  },
  {
   "id": "rm848",
   "c": "cm8",
   "e": "galvanic corrosion",
   "j": "ガルバニック腐食"
  },
  {
   "id": "rm849",
   "c": "cm8",
   "e": "edge of the hole",
   "j": "穴の縁"
  },
  {
   "id": "rm850",
   "c": "cm8",
   "e": "net section",
   "j": "有効断面"
  },
  {
   "id": "rm851",
   "c": "cm9",
   "e": "test methods",
   "j": "試験方法"
  },
  {
   "id": "rm852",
   "c": "cm9",
   "e": "mechanical property test methods",
   "j": "機械的特性の試験方法"
  },
  {
   "id": "rm853",
   "c": "cm9",
   "e": "property test methods",
   "j": "特性試験方法"
  },
  {
   "id": "rm854",
   "c": "cm9",
   "e": "test results",
   "j": "試験結果"
  },
  {
   "id": "rm855",
   "c": "cm9",
   "e": "test data",
   "j": "試験データ"
  },
  {
   "id": "rm856",
   "c": "cm9",
   "e": "test program",
   "j": "試験計画"
  },
  {
   "id": "rm857",
   "c": "cm9",
   "e": "shear test",
   "j": "せん断試験"
  },
  {
   "id": "rm858",
   "c": "cm9",
   "e": "tension test",
   "j": "引張試験"
  },
  {
   "id": "rm859",
   "c": "cm9",
   "e": "compression testing",
   "j": "圧縮試験"
  },
  {
   "id": "rm860",
   "c": "cm9",
   "e": "flatwise tension test",
   "j": "フラットワイズ引張試験"
  },
  {
   "id": "rm861",
   "c": "cm9",
   "e": "short beam shear",
   "j": "ショートビームせん断"
  },
  {
   "id": "rm862",
   "c": "cm9",
   "e": "Iosipescu shear test",
   "j": "イオシペスクせん断試験"
  },
  {
   "id": "rm863",
   "c": "cm9",
   "e": "strain gages",
   "j": "ひずみゲージ"
  },
  {
   "id": "rm864",
   "c": "cm9",
   "e": "gauge length",
   "j": "標点距離"
  },
  {
   "id": "rm865",
   "c": "cm9",
   "e": "building block approach",
   "j": "ビルディングブロック手法"
  },
  {
   "id": "rm866",
   "c": "cm9",
   "e": "building block test",
   "j": "ビルディングブロック試験"
  },
  {
   "id": "rm867",
   "c": "cm9",
   "e": "full scale substantiation testing",
   "j": "実大実証試験"
  },
  {
   "id": "rm868",
   "c": "cm9",
   "e": "element tests",
   "j": "要素試験"
  },
  {
   "id": "rm869",
   "c": "cm9",
   "e": "visual inspection",
   "j": "目視検査"
  },
  {
   "id": "rm870",
   "c": "cm9",
   "e": "ultrasonic inspection",
   "j": "超音波探傷検査"
  },
  {
   "id": "rm871",
   "c": "cm9",
   "e": "pulse echo",
   "j": "パルスエコー"
  },
  {
   "id": "rm872",
   "c": "cm9",
   "e": "nondestructive testing",
   "j": "非破壊検査（試験）"
  },
  {
   "id": "rm873",
   "c": "cm9",
   "e": "inspection methods",
   "j": "検査方法"
  },
  {
   "id": "rm874",
   "c": "cm9",
   "e": "quality control",
   "j": "品質管理"
  },
  {
   "id": "rm875",
   "c": "cm9",
   "e": "quality assurance",
   "j": "品質保証"
  },
  {
   "id": "rm876",
   "c": "cm9",
   "e": "control of production",
   "j": "生産管理"
  },
  {
   "id": "rm877",
   "c": "cm9",
   "e": "materials and processes",
   "j": "材料とプロセス"
  },
  {
   "id": "rm878",
   "c": "cm9",
   "e": "physical and mechanical",
   "j": "物理的・機械的な"
  },
  {
   "id": "rm879",
   "c": "cm9",
   "e": "composite mechanical properties",
   "j": "複合材料の機械的特性"
  },
  {
   "id": "rm880",
   "c": "cm9",
   "e": "mechanical property",
   "j": "機械的特性"
  },
  {
   "id": "rm881",
   "c": "cm9",
   "e": "material property",
   "j": "材料特性"
  },
  {
   "id": "rm882",
   "c": "cm9",
   "e": "measured values",
   "j": "測定値"
  },
  {
   "id": "rm883",
   "c": "cm9",
   "e": "data sets",
   "j": "データセット"
  },
  {
   "id": "rm884",
   "c": "cm9",
   "e": "agreement with experimental data",
   "j": "実験データとの一致"
  },
  {
   "id": "rm885",
   "c": "cm9",
   "e": "agreement with experimental results",
   "j": "実験結果との一致"
  },
  {
   "id": "rm886",
   "c": "cm10",
   "e": "metal matrix composites",
   "j": "金属基複合材料"
  },
  {
   "id": "rm887",
   "c": "cm10",
   "e": "ceramic matrix composites",
   "j": "セラミックス基複合材料"
  },
  {
   "id": "rm888",
   "c": "cm10",
   "e": "reinforced ceramic composites",
   "j": "強化セラミックス複合材料"
  },
  {
   "id": "rm889",
   "c": "cm10",
   "e": "titanium matrix composites",
   "j": "チタン基複合材料"
  },
  {
   "id": "rm890",
   "c": "cm10",
   "e": "aluminum matrix composites",
   "j": "アルミニウム基複合材料"
  },
  {
   "id": "rm891",
   "c": "cm10",
   "e": "discontinuously reinforced aluminum",
   "j": "不連続強化アルミニウム"
  },
  {
   "id": "rm892",
   "c": "cm10",
   "e": "chemical vapor infiltration",
   "j": "化学気相含浸"
  },
  {
   "id": "rm893",
   "c": "cm10",
   "e": "chemical vapor deposition",
   "j": "化学気相堆積"
  },
  {
   "id": "rm894",
   "c": "cm10",
   "e": "infiltration and pyrolysis",
   "j": "含浸と熱分解"
  },
  {
   "id": "rm895",
   "c": "cm10",
   "e": "liquid metal infiltration",
   "j": "溶湯含浸"
  },
  {
   "id": "rm896",
   "c": "cm10",
   "e": "liquid silicon infiltration",
   "j": "溶融シリコン含浸"
  },
  {
   "id": "rm897",
   "c": "cm10",
   "e": "pressure infiltration casting",
   "j": "加圧含浸鋳造"
  },
  {
   "id": "rm898",
   "c": "cm10",
   "e": "squeeze casting",
   "j": "スクイズキャスティング"
  },
  {
   "id": "rm899",
   "c": "cm10",
   "e": "stir casting",
   "j": "撹拌鋳造"
  },
  {
   "id": "rm900",
   "c": "cm10",
   "e": "spray deposition",
   "j": "スプレー堆積"
  },
  {
   "id": "rm901",
   "c": "cm10",
   "e": "powder metallurgy",
   "j": "粉末冶金"
  },
  {
   "id": "rm902",
   "c": "cm10",
   "e": "powder processing",
   "j": "粉末プロセス"
  },
  {
   "id": "rm903",
   "c": "cm10",
   "e": "vacuum hot pressing",
   "j": "真空ホットプレス"
  },
  {
   "id": "rm904",
   "c": "cm10",
   "e": "hot isostatic pressing",
   "j": "熱間等方圧加圧"
  },
  {
   "id": "rm905",
   "c": "cm10",
   "e": "diffusion bonding",
   "j": "拡散接合"
  },
  {
   "id": "rm906",
   "c": "cm10",
   "e": "directed metal oxidation",
   "j": "直接金属酸化"
  },
  {
   "id": "rm907",
   "c": "cm10",
   "e": "slurry infiltration and consolidation",
   "j": "スラリー含浸・固化"
  },
  {
   "id": "rm908",
   "c": "cm10",
   "e": "green tape method",
   "j": "グリーンテープ法"
  },
  {
   "id": "rm909",
   "c": "cm10",
   "e": "titanium matrix",
   "j": "チタンマトリックス"
  },
  {
   "id": "rm910",
   "c": "cm10",
   "e": "aluminum matrix",
   "j": "アルミニウムマトリックス"
  },
  {
   "id": "rm911",
   "c": "cm10",
   "e": "aluminum alloy",
   "j": "アルミニウム合金"
  },
  {
   "id": "rm912",
   "c": "cm10",
   "e": "monolithic graphite",
   "j": "モノリシック黒鉛"
  },
  {
   "id": "rm913",
   "c": "cm10",
   "e": "C-C composites",
   "j": "C/C複合材料"
  },
  {
   "id": "rm914",
   "c": "cm10",
   "e": "fiber metal laminates",
   "j": "ファイバーメタルラミネート"
  },
  {
   "id": "rm915",
   "c": "cm10",
   "e": "liquid metal",
   "j": "溶融金属"
  },
  {
   "id": "rm916",
   "c": "cm10",
   "e": "metal infiltration",
   "j": "金属含浸"
  },
  {
   "id": "rm917",
   "c": "cm10",
   "e": "processing temperatures",
   "j": "処理温度"
  },
  {
   "id": "rm918",
   "c": "cm10",
   "e": "interfacial reactions",
   "j": "界面反応"
  },
  {
   "id": "rm919",
   "c": "cm10",
   "e": "TMC consolidation procedures",
   "j": "TMCの固化手順"
  },
  {
   "id": "rm920",
   "c": "cm10",
   "e": "foil-fiber-foil",
   "j": "箔-繊維-箔法"
  },
  {
   "id": "rm921",
   "c": "cm11",
   "e": "design and certification considerations",
   "j": "設計・認証上の考慮事項"
  },
  {
   "id": "rm922",
   "c": "cm11",
   "e": "design and analysis",
   "j": "設計と解析"
  },
  {
   "id": "rm923",
   "c": "cm11",
   "e": "design guidelines",
   "j": "設計指針"
  },
  {
   "id": "rm924",
   "c": "cm11",
   "e": "design process",
   "j": "設計プロセス"
  },
  {
   "id": "rm925",
   "c": "cm11",
   "e": "design requirements",
   "j": "設計要件"
  },
  {
   "id": "rm926",
   "c": "cm11",
   "e": "design values",
   "j": "設計値"
  },
  {
   "id": "rm927",
   "c": "cm11",
   "e": "structural analysis",
   "j": "構造解析"
  },
  {
   "id": "rm928",
   "c": "cm11",
   "e": "structural efficiency",
   "j": "構造効率"
  },
  {
   "id": "rm929",
   "c": "cm11",
   "e": "analysis methods",
   "j": "解析手法"
  },
  {
   "id": "rm930",
   "c": "cm11",
   "e": "analytical methods",
   "j": "解析的手法"
  },
  {
   "id": "rm931",
   "c": "cm11",
   "e": "mechanics of composite materials",
   "j": "複合材料の力学"
  },
  {
   "id": "rm932",
   "c": "cm11",
   "e": "analysis of composite materials",
   "j": "複合材料の解析"
  },
  {
   "id": "rm933",
   "c": "cm11",
   "e": "aircraft structure",
   "j": "航空機構造"
  },
  {
   "id": "rm934",
   "c": "cm11",
   "e": "composite aircraft",
   "j": "複合材航空機"
  },
  {
   "id": "rm935",
   "c": "cm11",
   "e": "composite structure",
   "j": "複合材構造"
  },
  {
   "id": "rm936",
   "c": "cm11",
   "e": "composite components",
   "j": "複合材部品"
  },
  {
   "id": "rm937",
   "c": "cm11",
   "e": "sandwich structure",
   "j": "サンドイッチ構造"
  },
  {
   "id": "rm938",
   "c": "cm11",
   "e": "sandwich construction",
   "j": "サンドイッチ構成"
  },
  {
   "id": "rm939",
   "c": "cm11",
   "e": "honeycomb core",
   "j": "ハニカムコア"
  },
  {
   "id": "rm940",
   "c": "cm11",
   "e": "honeycomb assemblies",
   "j": "ハニカム組立品"
  },
  {
   "id": "rm941",
   "c": "cm11",
   "e": "foam cores",
   "j": "フォームコア"
  },
  {
   "id": "rm942",
   "c": "cm11",
   "e": "syntactic core",
   "j": "シンタクティックコア"
  },
  {
   "id": "rm943",
   "c": "cm11",
   "e": "core density",
   "j": "コア密度"
  },
  {
   "id": "rm944",
   "c": "cm11",
   "e": "core materials",
   "j": "コア材"
  },
  {
   "id": "rm945",
   "c": "cm11",
   "e": "composite skin",
   "j": "複合材スキン"
  },
  {
   "id": "rm946",
   "c": "cm11",
   "e": "integral cocured structure",
   "j": "一体共硬化構造"
  },
  {
   "id": "rm947",
   "c": "cm11",
   "e": "cocured unitized structure",
   "j": "共硬化ユニット構造"
  },
  {
   "id": "rm948",
   "c": "cm11",
   "e": "pressure vessel",
   "j": "圧力容器"
  },
  {
   "id": "rm949",
   "c": "cm11",
   "e": "space shuttle",
   "j": "スペースシャトル"
  },
  {
   "id": "rm950",
   "c": "cm11",
   "e": "control surface",
   "j": "操縦翼面"
  },
  {
   "id": "rm951",
   "c": "cm11",
   "e": "lightning strike",
   "j": "雷撃"
  },
  {
   "id": "rm952",
   "c": "cm11",
   "e": "environmental effects",
   "j": "環境影響"
  },
  {
   "id": "rm953",
   "c": "cm11",
   "e": "lessons learned",
   "j": "教訓"
  },
  {
   "id": "rm954",
   "c": "cm11",
   "e": "future use",
   "j": "将来の使用"
  },
  {
   "id": "rm955",
   "c": "cm12",
   "e": "taken into account",
   "j": "考慮に入れる"
  },
  {
   "id": "rm956",
   "c": "cm12",
   "e": "used to determine",
   "j": "〜を決定するのに用いられる"
  },
  {
   "id": "rm957",
   "c": "cm12",
   "e": "used to predict",
   "j": "〜を予測するのに用いられる"
  },
  {
   "id": "rm958",
   "c": "cm12",
   "e": "used to obtain",
   "j": "〜を得るために用いられる"
  },
  {
   "id": "rm959",
   "c": "cm12",
   "e": "used to make",
   "j": "〜を作るのに用いられる"
  },
  {
   "id": "rm960",
   "c": "cm12",
   "e": "used to produce",
   "j": "〜を製造するのに用いられる"
  },
  {
   "id": "rm961",
   "c": "cm12",
   "e": "used to fabricate",
   "j": "〜を作製するのに用いられる"
  },
  {
   "id": "rm962",
   "c": "cm12",
   "e": "used to provide",
   "j": "〜を提供するために用いられる"
  },
  {
   "id": "rm963",
   "c": "cm12",
   "e": "used to control",
   "j": "〜を制御するのに用いられる"
  },
  {
   "id": "rm964",
   "c": "cm12",
   "e": "used to improve",
   "j": "〜を改善するために用いられる"
  },
  {
   "id": "rm965",
   "c": "cm12",
   "e": "used to bond",
   "j": "〜を接着するのに用いられる"
  },
  {
   "id": "rm966",
   "c": "cm12",
   "e": "used in conjunction",
   "j": "併用される"
  },
  {
   "id": "rm967",
   "c": "cm12",
   "e": "used in the aerospace industry",
   "j": "航空宇宙産業で用いられる"
  },
  {
   "id": "rm968",
   "c": "cm12",
   "e": "commonly used",
   "j": "一般的に使われる"
  },
  {
   "id": "rm969",
   "c": "cm12",
   "e": "frequently used",
   "j": "頻繁に使われる"
  },
  {
   "id": "rm970",
   "c": "cm12",
   "e": "capable of making",
   "j": "〜を作ることができる"
  },
  {
   "id": "rm971",
   "c": "cm12",
   "e": "capable of withstanding",
   "j": "〜に耐えうる"
  },
  {
   "id": "rm972",
   "c": "cm12",
   "e": "difficult to process",
   "j": "加工が難しい"
  },
  {
   "id": "rm973",
   "c": "cm12",
   "e": "necessary to use",
   "j": "使用する必要がある"
  },
  {
   "id": "rm974",
   "c": "cm12",
   "e": "necessary to ensure",
   "j": "確保するのに必要である"
  },
  {
   "id": "rm975",
   "c": "cm12",
   "e": "common practice to use",
   "j": "使用が一般的な慣行である"
  },
  {
   "id": "rm976",
   "c": "cm12",
   "e": "care must be taken",
   "j": "注意が必要である"
  },
  {
   "id": "rm977",
   "c": "cm12",
   "e": "need to be considered",
   "j": "考慮する必要がある"
  },
  {
   "id": "rm978",
   "c": "cm12",
   "e": "should be considered",
   "j": "考慮すべきである"
  },
  {
   "id": "rm979",
   "c": "cm12",
   "e": "depending on the application",
   "j": "用途によって"
  },
  {
   "id": "rm980",
   "c": "cm12",
   "e": "due to the presence",
   "j": "〜の存在による"
  },
  {
   "id": "rm981",
   "c": "cm12",
   "e": "due to the high",
   "j": "高い〜のため"
  },
  {
   "id": "rm982",
   "c": "cm12",
   "e": "based on the assumption",
   "j": "仮定に基づいて"
  },
  {
   "id": "rm983",
   "c": "cm12",
   "e": "in terms of stresses",
   "j": "応力で表すと"
  },
  {
   "id": "rm984",
   "c": "cm12",
   "e": "expressed in terms of",
   "j": "〜の形で表される"
  },
  {
   "id": "rm985",
   "c": "cm12",
   "e": "written in the form",
   "j": "〜の形で書かれる"
  },
  {
   "id": "rm986",
   "c": "cm12",
   "e": "arrive at the following",
   "j": "次式が得られる"
  },
  {
   "id": "rm987",
   "c": "cm12",
   "e": "allow us to determine",
   "j": "〜を決定できる"
  },
  {
   "id": "rm988",
   "c": "cm12",
   "e": "in more detail",
   "j": "より詳細に"
  },
  {
   "id": "rm989",
   "c": "cm12",
   "e": "shown in figs",
   "j": "図に示される"
  },
  {
   "id": "rm990",
   "c": "cm12",
   "e": "function of the ratio",
   "j": "比の関数として"
  },
  {
   "id": "rm991",
   "c": "cm12",
   "e": "equal to zero",
   "j": "ゼロに等しい"
  },
  {
   "id": "rm992",
   "c": "cm12",
   "e": "period of time",
   "j": "期間"
  },
  {
   "id": "rm993",
   "c": "cm12",
   "e": "state of the art",
   "j": "最新技術"
  },
  {
   "id": "rm994",
   "c": "cm12",
   "e": "percent by weight",
   "j": "重量パーセント"
  },
  {
   "id": "rm995",
   "c": "cm12",
   "e": "volume percent",
   "j": "体積パーセント"
  },
  {
   "id": "rm996",
   "c": "cm12",
   "e": "amount of resin",
   "j": "樹脂量"
  },
  {
   "id": "rm997",
   "c": "cm12",
   "e": "interesting to note",
   "j": "注目に値する"
  },
  {
   "id": "rm998",
   "c": "cm12",
   "e": "able to predict",
   "j": "予測できる"
  },
  {
   "id": "rm999",
   "c": "cm12",
   "e": "effect of temperature",
   "j": "温度の影響"
  },
  {
   "id": "rm1000",
   "c": "cm12",
   "e": "effect of moisture",
   "j": "水分の影響"
  }
 ],
 "reph": [
  {
   "id": "ra001",
   "c": "append",
   "j": "構造材料",
   "e": "structural material(s)",
   "bad": [
    "constructional material"
   ]
  },
  {
   "id": "ra002",
   "c": "append",
   "j": "低放射化",
   "e": "low activation / low induced radioactivity",
   "bad": [
    "low radiation"
   ]
  },
  {
   "id": "ra003",
   "c": "append",
   "j": "過酷な環境",
   "e": "severe / harsh / extreme environment",
   "bad": [
    "sever environment"
   ]
  },
  {
   "id": "ra004",
   "c": "append",
   "j": "脆い",
   "e": "brittle",
   "bad": [
    "brittel",
    "brittal"
   ]
  },
  {
   "id": "ra005",
   "c": "append",
   "j": "直線的に",
   "e": "linearly",
   "bad": [
    "linealy",
    "lineally"
   ]
  },
  {
   "id": "ra006",
   "c": "append",
   "j": "界面での剥離",
   "e": "interfacial debonding",
   "bad": [
    "layer peeling"
   ]
  },
  {
   "id": "ra007",
   "c": "append",
   "j": "層状構造内の剥離",
   "e": "delamination",
   "bad": [
    "layer peeling"
   ]
  },
  {
   "id": "ra008",
   "c": "append",
   "j": "予兆なしに",
   "e": "without (any) warning / precursory signs",
   "bad": []
  },
  {
   "id": "ra009",
   "c": "append",
   "j": "実績",
   "e": "track record / service record",
   "bad": [
    "high record"
   ]
  },
  {
   "id": "ra010",
   "c": "append",
   "j": "本質的に",
   "e": "inherently / intrinsically",
   "bad": [
    "essential"
   ]
  },
  {
   "id": "ra011",
   "c": "append",
   "j": "融点",
   "e": "melting point",
   "bad": [
    "meltting point"
   ]
  },
  {
   "id": "ra012",
   "c": "append",
   "j": "共有結合",
   "e": "covalent bond(ing)",
   "bad": [
    "covalence bond"
   ]
  },
  {
   "id": "ra013",
   "c": "append",
   "j": "信頼性",
   "e": "reliability",
   "bad": [
    "reliabilty",
    "reliablity"
   ]
  },
  {
   "id": "ra014",
   "c": "append",
   "j": "〜の可能性がある",
   "e": "have the potential to / be likely to",
   "bad": [
    "have possibility to"
   ]
  },
  {
   "id": "ra015",
   "c": "append",
   "j": "AをBに置き換える",
   "e": "replace A with B / substitute B for A",
   "bad": [
    "replace into"
   ]
  },
  {
   "id": "ra016",
   "c": "append",
   "j": "〜の長所を活かす",
   "e": "take advantage of ~",
   "bad": [
    "take advantages of ~"
   ]
  },
  {
   "id": "ra017",
   "c": "append",
   "j": "〜への需要・要求",
   "e": "a demand for ~ / ~ is required",
   "bad": [
    "a demand of ~"
   ]
  },
  {
   "id": "ra018",
   "c": "append",
   "j": "利点・恩恵",
   "e": "benefit / advantage",
   "bad": [
    "endorsement"
   ]
  },
  {
   "id": "ra019",
   "c": "append",
   "j": "近ごろ",
   "e": "In recent years / Recently",
   "bad": [
    "these days"
   ]
  },
  {
   "id": "ra020",
   "c": "append",
   "j": "耐えられない",
   "e": "cannot withstand",
   "bad": [
    "cannot stand against"
   ]
  },
  {
   "id": "ra021",
   "c": "append",
   "j": "分散・散逸させる",
   "e": "disperse / dissipate",
   "bad": [
    "dispel"
   ]
  },
  {
   "id": "ra022",
   "c": "append",
   "j": "〜をもたらす",
   "e": "bring about / lead to / result in",
   "bad": [
    "bring up"
   ]
  }
 ]
};
