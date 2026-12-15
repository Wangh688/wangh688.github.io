/* Edit the homepage content here. Keep unavailable information empty. */
window.SITE_DATA = {
  profile: {
    name: "Hao Wang",
    nameChinese: "王昊",
    role: "Undergraduate Student",
    school: "School of Computer and Artificial Intelligence",
    schoolUrl: "https://www7.zzu.edu.cn/csai/index.htm",
    affiliation: "Zhengzhou University",
    affiliationUrl: "https://www.zzu.edu.cn/",
    // Example photo path: ./assets/portrait.jpg. Leave empty to hide the portrait.
    portrait: "./assets/portrait-approved.png",
    portraitAlt: "Hao Wang",
    advisor: { name: "Prof. Yi Xiao", url: "https://www7.zzu.edu.cn/csai/info/1234/3595.htm" },
    // Additional paragraphs below the introduction.
    biography: [
      "My research interests focus on developing generalizable and interpretable models for image restoration, enhancement, and generation. My long-term objective is to build unified visual foundation models capable of understanding diverse image degradations, adaptively restoring visual content, and generating high-quality images. Currently, I am working on all-in-one image restoration, with a particular interest in causal learning and unified visual representation learning."
    ],
    email: "haow28729@gmail.com",
    github: "https://github.com/Wangh688",
    scholar: "",
    cv: ""
  },
  researchInterests: [
    "Low-level Vision, Image Fusion, All-in-One Image Restoration",
    "Causal Disentanglement, Counterfactual Learning",
    "Visual Foundation Models, Representation Learning, Contrastive Learning"
  ],
  projects: [],
  // Publications appear in this order. See README.md for the data format.
  publications: [
    {
      title: "CFI-MEF: Causal Factor Intervention for Multi-Exposure Image Fusion",
      authors: [
        { name: "Hao Wang", isSelf: true, marker: "†" },
        { name: "Dexuan Zhao", marker: "†" },
        { name: "Yi Xiao", marker: "*" },
        { name: "Tingting Zheng" },
        { name: "Laibin Chang" },
        { name: "Kui Jiang" }
      ],
      year: "2027",
      venue: "AAAI Conference on Artificial Intelligence",
      shortVenue: "AAAI",
      badges: ["CCF-A"],
      image: "./assets/papers/cfi-mef/pipeline.png",
      imageAlt: "CFI-MEF pipeline showing causal interventions, factor disentanglement, reliability calibration, and reliability-aware fusion",
      imageWidth: 1800,
      imageHeight: 1013,
      url: "https://github.com/Wangh688/CFI-MEF",
      links: { pdf: "", code: "https://github.com/Wangh688/CFI-MEF" }
    },
    {
      title: "CoDe-MVC: Counterfactual Debiased Multi-View Clustering via Causal Disentanglement",
      authors: [
        { name: "Dexuan Zhao", marker: "†" },
        { name: "Hao Wang", isSelf: true, marker: "†" },
        { name: "Yufeng Ling" },
        { name: "Bowen Dai" },
        { name: "Yujun Wang" },
        { name: "Wei Song", marker: "*" },
        { name: "Shizhe Hu", marker: "*" }
      ],
      status: "Under Review",
      year: "",
      venue: "",
      shortVenue: "",
      badges: [],
      image: "./assets/papers/code-mvc/pipeline.png",
      imageAlt: "CoDe-MVC pipeline showing causal disentangled representation learning, counterfactual debiasing, and cross-view fusion and clustering",
      imageWidth: 1800,
      imageHeight: 1013,
      url: "",
      links: { pdf: "", code: "" }
    },
    {
      title: "NightPilot: Interpretable Control and Utility-Driven Selection for Low-Light Image Enhancement",
      authors: [
        { name: "Hao Wang", isSelf: true },
        { name: "Yi Xiao", marker: "*" },
        { name: "Dexuan Zhao" },
        { name: "Tingting Zheng" },
        { name: "Mingliang Xu" }
      ],
      status: "Under Review",
      year: "",
      venue: "",
      shortVenue: "",
      badges: [],
      image: "./assets/papers/nightpilot/motivation.png",
      imageAlt: "NightPilot motivation comparing conventional low-light image enhancement with interpretable control, multi-agent collaboration, and utility-driven selection",
      imageWidth: 1800,
      imageHeight: 928,
      url: "",
      links: { pdf: "", code: "" }
    }
  ],
  publicationNote: "† Equal Contribution    * Corresponding Author",
  news: [
    { date: "[12/2026]", text: "One paper is accepted to AAAI 2027! 🎉", url: "" }
  ],
  experience: [
    {
      period: "2024.09~Now",
      title: "B.S.",
      preposition: "in",
      organization: "Zhengzhou University, School of Computer and Artificial Intelligence"
    },
    {
      period: "2021.09~2024.06",
      organization: "Xinzheng Second High School"
    }
  ],
  awards: [
    {
      title: "University Scholarship and Merit Student",
      year: "2025, 2026",
      organization: "Zhengzhou University, China"
    }
  ]
};
