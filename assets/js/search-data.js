// get the ninja-keys element
const ninja = document.querySelector('ninja-keys');

// add the home and posts menu items
ninja.data = [{id: "nav-about",
          title: "About",
          description: "",
          section: "Navigation",
          handler: () => {
            window.location.href = "/";
          },
        },{id: "nav-publications",
          title: "Publications",
          description: "",
          section: "Navigation",
          handler: () => {
            window.location.href = "/publications/";
          },
        },{id: "nav-projects",
          title: "Projects",
          description: "",
          section: "Navigation",
          handler: () => {
            window.location.href = "/projects/";
          },
        },{id: "nav-cv",
          title: "CV",
          description: "",
          section: "Navigation",
          handler: () => {
            window.location.href = "/cv/";
          },
        },{id: "nav-social-work",
          title: "Social Work",
          description: "Social practice, volunteer service, and community engagement.",
          section: "Navigation",
          handler: () => {
            window.location.href = "/social_work/";
          },
        },{id: "nav-teaching",
          title: "Teaching",
          description: "Teaching Assistant experience and course materials.",
          section: "Navigation",
          handler: () => {
            window.location.href = "/teaching/";
          },
        },{id: "news-received-hkbu-ph-d-offer",
          title: '🎓 Received HKBU Ph.D. Offer',
          description: "",
          section: "News",handler: () => {
              window.location.href = "/news/2026-01-16-hkbu-offer/";
            },},{id: "news-fincards-accepted-to-acl-2026-findings",
          title: '🎉 FinCARDS Accepted to ACL 2026 Findings',
          description: "",
          section: "News",handler: () => {
              window.location.href = "/news/2026-04-06-fincards-acl-findings/";
            },},{id: "news-finreporting-accepted-to-acl-2026-demo",
          title: '🎉 FinReporting Accepted to ACL 2026 Demo',
          description: "",
          section: "News",handler: () => {
              window.location.href = "/news/2026-05-06-finreporting-acl-demo/";
            },},{id: "news-life-trajectory-paper-accepted-to-icsc-2026-as-oral",
          title: '🎉 Life Trajectory Paper Accepted to ICSC 2026 as Oral',
          description: "",
          section: "News",handler: () => {
              window.location.href = "/news/2026-06-24-life-trajectories-icsc-oral/";
            },},{id: "news-️-attended-acl-2026",
          title: '✈️ Attended ACL 2026',
          description: "",
          section: "News",handler: () => {
              window.location.href = "/news/2026-07-07-acl-2026/";
            },},{id: "news-event-type-propagation-graphs-accepted-to-ieee-icdm-2026",
          title: '🎉 Event-Type Propagation Graphs Accepted to IEEE ICDM 2026',
          description: "",
          section: "News",handler: () => {
              window.location.href = "/news/2026-08-17-event-type-graphs-icdm/";
            },},{id: "news-prism-accepted-to-emnlp-2026-industry-track",
          title: '🎉 PRISM Accepted to EMNLP 2026 Industry Track',
          description: "",
          section: "News",handler: () => {
              window.location.href = "/news/2026-08-21-prism-emnlp-industry/";
            },},{id: "news-timeclaimbench-accepted-to-emnlp-2026-findings",
          title: '🎉 TimeClaimBench Accepted to EMNLP 2026 Findings',
          description: "",
          section: "News",handler: () => {
              window.location.href = "/news/2026-08-21-timeclaimbench-emnlp-findings/";
            },},{id: "news-sqlstructeval-accepted-to-aacl-ijcnlp-2026-findings",
          title: '🎉 SQLStructEval Accepted to AACL-IJCNLP 2026 Findings',
          description: "",
          section: "News",handler: () => {
              window.location.href = "/news/2026-09-08-sqlstructeval-aacl-findings/";
            },},{id: "news-accessroute-wins-gold-prize-at-hack-for-sdgs-2026",
          title: '🏆 AccessRoute Wins Gold Prize at Hack for SDGs 2026',
          description: "",
          section: "News",handler: () => {
              window.location.href = "/news/2026-10-24-accessroute-gold-prize/";
            },},{id: "news-metis-accepted-to-aaai-2027",
          title: '🎉 METIS Accepted to AAAI 2027',
          description: "",
          section: "News",handler: () => {
              window.location.href = "/news/2026-12-01-metis-aaai/";
            },},{id: "news-provenance-amnesia-accepted-to-aaai-2027-bench2evidence",
          title: '🎉 Provenance Amnesia Accepted to AAAI 2027 Bench2Evidence',
          description: "",
          section: "News",handler: () => {
              window.location.href = "/news/2026-12-15-provenance-amnesia-bench2evidence/";
            },},{id: "news-three-papers-accepted-to-frontierir-at-aaai-2027",
          title: '🎉 Three Papers Accepted to FrontierIR at AAAI 2027',
          description: "",
          section: "News",handler: () => {
              window.location.href = "/news/2026-12-15-frontierir-aaai/";
            },},{
      id: 'light-theme',
      title: 'Change theme to light',
      description: 'Change the theme of the site to Light',
      section: 'Theme',
      handler: () => {
        setThemeSetting("light");
      },
    },
    {
      id: 'dark-theme',
      title: 'Change theme to dark',
      description: 'Change the theme of the site to Dark',
      section: 'Theme',
      handler: () => {
        setThemeSetting("dark");
      },
    },
    {
      id: 'system-theme',
      title: 'Use system default theme',
      description: 'Change the theme of the site to System Default',
      section: 'Theme',
      handler: () => {
        setThemeSetting("system");
      },
    },];
