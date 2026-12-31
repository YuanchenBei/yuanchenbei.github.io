---
permalink: /
title: ""
excerpt: "Yuanchen Bei is a Ph.D. student at UIUC studying human-centered AI and personal agents."
author_profile: true
redirect_from: 
  - /about/
  - /about.html
---

{% comment %}
Google Scholar citation badge data. Keep this block commented until citations are
displayed on the page again.
{% if site.google_scholar_stats_use_cdn %}
{% assign gsDataBaseUrl = "https://cdn.jsdelivr.net/gh/" | append: site.repository | append: "@" %}
{% else %}
{% assign gsDataBaseUrl = "https://raw.githubusercontent.com/" | append: site.repository | append: "/" %}
{% endif %}
{% assign url = gsDataBaseUrl | append: "google-scholar-stats/gs_data_shieldsio.json" %}
{% endcomment %}

<div class="intro" id="about-me">
  <h2><i class="fas fa-user" aria-hidden="true"></i>About Me</h2>
  <p>I am a Ph.D. student at the University of Illinois Urbana-Champaign, advised by Prof. Hanghang Tong.</p>
  <div class="research-focus">
    <img src="images/personal-agent.svg" width="324" height="222" alt="Yuanchen’s personal AI assistant recommends a paper, a meal and a movie, then sends a reminder.">
    <p>My research interest lies in <strong>human-centered AI</strong>. My long-term goal is to build <strong class="agent-goal">personalized and interactive agents</strong> capable of omni-modal reasoning. Toward this goal, I currently focus on <strong>memory management</strong>, <strong>proactiveness</strong>, <strong>multimodal understanding</strong>, and <strong>long-horizon post&#8209;training</strong> for personalized agents.</p>
    <p class="contact-line">
      <svg class="contact-smile" width="19" height="19" viewBox="0 0 24 24" aria-hidden="true" fill="#402e1e">
        <circle cx="12" cy="12" r="10.6" fill="#ffda61" stroke="#483625" stroke-width="1.8"/>
        <ellipse cx="8.5" cy="10" rx="1.2" ry="1.7"/>
        <ellipse cx="15.5" cy="10" rx="1.2" ry="1.7"/>
        <path d="M7.5 14q4.5 6 9 0" fill="none" stroke="#402e1e" stroke-linecap="round" stroke-width="2"/>
      </svg> Feel free to get in touch if you’d like to connect or collaborate.&nbsp;<a href="mailto:{{ site.author.email }}" aria-label="Email Yuanchen Bei"><i class="fas fa-envelope" aria-hidden="true"></i></a>
    </p>
  </div>
</div>

{% comment %}
<span class='anchor' id='-news'></span>


## News

<ul class="news-list">
  <li>
    <span class="news-date">2026.01</span>
    <span class="news-content">Our new benchmark on <em>Multimodal Long-Term Memory for MLLM Agents</em> is available <a href="https://arxiv.org/pdf/2601.03515">here</a>.</span>
  </li>
</ul>


---
{% endcomment %}
<div class="section-divider" aria-hidden="true"><i class="fas fa-star"></i></div>
<div class="section-heading" id="-research-highlight">
  <h2 id="-publications"><i class="fas fa-book-open" aria-hidden="true"></i>Selected Papers</h2>
  <small class="pub-note"><sup>*</sup> Equal contribution.</small>
</div>

<ul class="selected-papers">
  <li>
    <h3><a href="https://arxiv.org/abs/2601.03515">Mem-Gallery: Benchmarking Multimodal Long-Term Conversational Memory for MLLM Agents</a>&nbsp;<span class="paper-venue">ACL 2026</span></h3>
    <div class="pub-authors"><strong>Yuanchen Bei</strong>, Tianxin Wei, Xuying Ning, Yanjun Zhao, Zhining Liu, Xiao Lin, Yada Zhu, Hendrik Hamann, Jingrui He, Hanghang Tong</div>
    <div class="paper-impact"><img class="mini-icon" src="images/icons/star.svg" alt="">&nbsp;110+ GitHub stars · 3,000+ monthly downloads on Hugging Face</div>
  </li>
  <li>
    <h3><a href="https://arxiv.org/abs/2611.05731">Prospective Memory for Proactive LLM Agents</a>&nbsp;<span class="paper-venue">arXiv 2026</span></h3>
    <div class="pub-authors"><strong>Yuanchen Bei</strong>, Zhining Liu, Tianxin Wei, Weizhi Zhang, Zhichen Zeng, Philip S. Yu, Hendrik Hamann, Jingrui He, Hanghang Tong</div>
  </li>
  <li>
    <h3><a href="https://dl.acm.org/doi/10.1145/3711896.3737188">AliBoost: Ecological Boosting Framework in Alibaba Platform</a>&nbsp;<span class="paper-venue">KDD 2025</span></h3>
    <div class="pub-authors">Qijie Shen<sup>*</sup>, <strong>Yuanchen Bei</strong><sup>*</sup>, Zihong Huang, Jialin Zhu, Keqin Xu, Boya Du, Jiawei Tang, Yuning Jiang, Feiran Huang, Xiao Huang, Hao Chen</div>
    <div class="paper-impact">Applied at Alibaba</div>
  </li>
  <li>
    <h3><a href="https://dl.acm.org/doi/10.1145/3589334.3645517">Macro Graph Neural Networks for Online Billion-Scale Recommender Systems</a>&nbsp;<span class="paper-venue">WWW 2024</span></h3>
    <div class="pub-authors">Hao Chen<sup>*</sup>, <strong>Yuanchen Bei</strong><sup>*</sup>, Qijie Shen, Yue Xu, Sheng Zhou, Wenbing Huang, Feiran Huang, Senzhang Wang, Xiao Huang</div>
    <div class="paper-impact"><img class="mini-icon" src="images/icons/trophy.svg" alt="">&nbsp;<a href="https://resources.paperdigest.org/2024/09/most-influential-www-papers-2024-09/">Top-10 Influential Paper</a> · Applied at Alibaba</div>
  </li>
</ul>

<div class="section-divider" aria-hidden="true"><i class="fas fa-star"></i></div>
<h2 id="-open-source-projects"><i class="fas fa-code" aria-hidden="true"></i>Selected Open-Source Projects</h2>

<ul class="project-list">
  <li>
    <div class="project-list__header">
      <a class="project-list__name" href="https://github.com/YuanchenBei/ColdRec">ColdRec</a>
      <span class="project-list__tag">Toolkit</span>
      <img class="project-list__stars" src="https://img.shields.io/github/stars/YuanchenBei/ColdRec" alt="stars">
    </div>
    <p class="project-list__desc">A unified toolkit for cold-start recommendation. Includes 20+ models with comprehensive evaluations across multiple datasets.</p>
  </li>
  <li>
    <div class="project-list__header">
      <a class="project-list__name" href="https://github.com/DEEP-PolyU/Awesome-GraphRAG">Awesome-GraphRAG</a>
      <span class="project-list__tag">Reading List</span>
      <img class="project-list__stars" src="https://img.shields.io/github/stars/DEEP-PolyU/Awesome-GraphRAG" alt="stars">
    </div>
    <p class="project-list__desc">A curated reading list of papers on graph-based retrieval-augmented generation.</p>
  </li>
</ul>

{% comment %}
<span class='anchor' id='-honors-and-awards'></span>

## Honors and Awards

<ul class="info-list">
  <li><strong>Outstanding Reviewer</strong> <span class="info-list__note">KDD 2025, TNNLS</span></li>
  <li><strong>National Scholarship</strong> <span class="info-list__count">×2</span> <span class="info-list__note">Bachelor, Master</span></li>
  <li><strong>First Class Scholarship</strong> <span class="info-list__count">×2</span> <span class="info-list__note">Bachelor, Master</span></li>
  <li><strong>Outstanding Graduate</strong> <span class="info-list__note">Master</span></li>
  <li><strong>Outstanding Undergraduate</strong> <span class="info-list__note">Bachelor</span></li>
</ul>
{% endcomment %}

<div class="section-divider" aria-hidden="true"><i class="fas fa-star"></i></div>
<h2 id="-tutorial"><i class="fas fa-chalkboard-teacher" aria-hidden="true"></i>Tutorial</h2>

<p class="tutorial-entry">
  <span>IEEE BigData 2026</span>
  <a href="/tutorial/bigdata2026/">Cold-Start Recommendation and Personalization</a>
</p>

<div class="section-divider" aria-hidden="true"><i class="fas fa-star"></i></div>
<h2 id="-academic-services"><i class="fas fa-clipboard-check" aria-hidden="true"></i>Academic Services</h2>

<ul class="info-list">
  <li><span class="info-list__label">Conference Program Committee Member:</span> KDD (2024–2027), ICLR (2025–2027), WWW (2026–2027), WSDM (2026–2027), AAAI 2027, ICML (2026–2027), NeurIPS 2026, ARR 2026, MM (2025–2027), CIKM (2025–2026), SIGIR 2025, SIGIR-AP 2025, ECAI 2024.</li>
  <li><span class="info-list__label">Journal Reviewer:</span> TMLR, IEEE TKDE, IEEE TNNLS, IEEE TII, IEEE TIP, ACM CSUR, ACM TKDD.</li>
</ul>


{% comment %}
Experiences is hidden for now. To show it again, remove this comment block
and restore the Experiences entry in _data/navigation.yml.

---
<span class='anchor' id='-experiences'></span>

## Experiences

<div class="exp-group">
<!--
<h3 class="exp-group__title">Internship</h3>
-->
<ul class="exp-list info-list">
  <li>
    <span class="exp-heading"><strong class="exp-company">NEC Laboratories America</strong><span class="exp-detail">Research Intern · 2026.05 – 2026.08 · Princeton, NJ, USA</span></span>
  </li>
  <li>
    <span class="exp-heading"><strong class="exp-company">Alibaba Group</strong><span class="exp-detail">Research Intern · 2023.05 – 2023.11, 2025.03 – 2025.06 · Hangzhou, China</span></span>
  </li>
  <li>
    <span class="exp-heading"><strong class="exp-company">The Hong Kong Polytechnic University</strong><span class="exp-detail">Research Assistant · 2024.06 – 2024.10 · Hong Kong SAR, China</span></span>
  </li>
  <li>
    <span class="exp-heading"><strong class="exp-company">Meituan</strong><span class="exp-detail">Research Intern · 2022.02 – 2022.08 · Beijing, China</span></span>
  </li>
</ul>
</div>

<!--
<div class="exp-group">
<h3 class="exp-group__title">Education</h3>
<ul class="exp-list">
  <li>
    <span class="exp-heading"><span class="exp-logo exp-logo--uiuc"><img src="images/uiuc-logo.svg" alt="University of Illinois Urbana-Champaign logo" width="42" height="16"></span><strong class="exp-company">University of Illinois Urbana-Champaign</strong><span class="exp-detail">Ph.D. Student</span></span>
  </li>
  <li>
    <span class="exp-heading"><span class="exp-logo exp-logo--zju"><img src="images/zju-logo.svg" alt="Zhejiang University logo" width="18" height="18"></span><strong class="exp-company">Zhejiang University</strong><span class="exp-detail">M.Eng.</span></span>
  </li>
  <li>
    <span class="exp-heading"><span class="exp-logo exp-logo--jnu"><img src="images/jnu-logo.svg" alt="Jinan University logo" width="18" height="18"></span><strong class="exp-company">Jinan University</strong><span class="exp-detail">B.S.</span></span>
  </li>
</ul>
</div>
-->
{% endcomment %}

<div class="section-divider" aria-hidden="true"><i class="fas fa-star"></i></div>
<h2 id="-misc"><i class="fas fa-coffee" aria-hidden="true"></i>Misc</h2>

<p>In my free time, I enjoy learning about finance and the global economy, and I highly recommend <a class="link-quiet" href="https://www.youtube.com/@xiao_lin_shuo">小Lin说</a> for its engaging and accessible explainer videos. I’m also a movie lover&nbsp;<img class="mini-icon" src="images/icons/popcorn.svg" alt=""> (especially mysteries), a fan of Jisoo&nbsp;<img class="mini-icon" src="images/icons/flower.svg" alt="">, and a dog lover&nbsp;<img class="mini-icon" src="images/icons/puppy.svg" alt="">.</p>

{% comment %}
<span class="research-collab">If you share any of these interests, feel free to reach out. I’d be happy to make new friends!</span>
{% endcomment %}

**Languages:** Chinese (native), English (fluent), and Cantonese (proficient listening).
