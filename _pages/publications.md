---
layout: archive
permalink: /publications/
author_profile: true
---

{% if author.googlescholar %}
  You can also find my articles on <u><a href="{{author.googlescholar}}">my Google Scholar profile</a>.</u>
{% endif %}

{% include base_path %}

<style>
.pub-item {
  display: flex;
  align-items: center;
  gap: 20px;
  margin-bottom: 25px;
}

.pub-image {
  flex: 0 0 280px;
  width: 280px;
  height: 200px;
}

.pub-image img {
  display: block;
  width: 100%;
  height: 100%;
  object-fit: contain;
}

.pub-info {
  flex: 1;
  min-width: 0;
}

.pub-title {
  font-weight: bold;
}

@media (max-width: 600px) {
  .pub-item {
    flex-direction: column;
    align-items: flex-start;
  }

  .pub-image {
    flex: none;
    width: 100%;
    max-width: 280px;
    height: 175px;
  }
}
</style>

## Preprints

<div class="pub-item">
  <div class="pub-image">
    <img src="{{ '/images/publications/scanpath_ROG.svg' | relative_url }}"
         alt="Object-Level Scanpath Prediction"
         loading="lazy">
  </div>
  <div class="pub-info">
    <span class="pub-title">
      Learning to Match Latent Features for Object-Level Scanpath Prediction
    </span><br>
    Shih-Yao Su, I-Han Cho, Ting-Wei Lai, and
    <strong>Jhih-Ciang Wu</strong><br>
    <em>arXiv preprint, 2026</em>
    <a href="https://arxiv.org/abs/2612.11060">[paper]</a>
  </div>
</div>

<div class="pub-item">
  <div class="pub-image">
    <img src="{{ '/images/publications/3D-Reconstruction_SE3R.svg' | relative_url }}"
         alt="SE3R framework for parameter-efficient multiview 3D reconstruction"
         loading="lazy">
  </div>
  <div class="pub-info">
    <span class="pub-title">
      SE3R: Multiview-Aware Squeeze-and-Excitation for Parameter-Efficient 3D Reconstruction
    </span><br>
    I-Han Cho, Shih-Yao Su, Ming-Ching Chang, and <strong>Jhih-Ciang Wu</strong><br>
    <em>SSRN preprint, 2026</em>
    <a href="https://papers.ssrn.com/sol3/papers.cfm?abstract_id=7583653">[paper]</a>
    <a href="https://github.com/max52015/se3r">[code]</a>
  </div>
</div>

## Conference Papers

<div class="pub-item">
  <div class="pub-image">
    <img src="{{ '/images/publications/lora_TBCS.svg' | relative_url }}"
         alt="Comparison of the base merger and TBCS for LoRA model merging"
         loading="lazy">
  </div>
  <div class="pub-info">
    <span class="pub-title">
      When Consensus Hurts: Task-Balanced Consensus Subtraction for LoRA Model Merging
    </span><br>
    Ting-Kai Chou, I-Han Cho, Eric Wei, and <strong>Jhih-Ciang Wu</strong><br>
    <em>WACV 2027</em>
    <a href="https://openaccess.thecvf.com/content/WACV2027/papers/Chou_When_Consensus_Hurts_Task-Balanced_Consensus_Subtraction_for_LoRA_Model_Merging_WACV_2027_paper.pdf">[paper]</a>
    <a href="https://openaccess.thecvf.com/content/WACV2027/supplemental/Chou_When_Consensus_Hurts_WACV_2027_supplemental.pdf">[supp]</a>
  </div>
</div>

<div class="pub-item">
  <div class="pub-image">
    <img src="{{ '/images/publications/3DAD_Sym3D-AD.svg' | relative_url }}"
         alt="Sym3D-AD: symmetry for training-free point cloud anomaly detection"
         loading="lazy">
  </div>
  <div class="pub-info">
    <span class="pub-title">
      Reflect for Free: Symmetry for Training-Free Point Cloud 3D Anomaly Detection
    </span><br>
    Jun-Ting Wu, Yuan-Chiun Lo, Chao-Yu Chen, Kuan-Hung Chen, Ming-Ching Chang,
    and <strong>Jhih-Ciang Wu</strong><br>
    <em>ACCV 2026</em>
    <a href="https://openaccess.thecvf.com/content/ACCV2026/papers/Wu_Reflect_for_Free_Symmetry_for_Training-Free_Point_Cloud_3D_Anomaly_ACCV_2026_paper.pdf">[paper]</a>
    <a href="https://openaccess.thecvf.com/content/ACCV2026/supplemental/Wu_Reflect_for_Free_ACCV_2026_supplemental.pdf">[supp]</a>
    <a href="https://happylittle7.github.io/Sym3D-AD/">[project website]</a>
    <a href="https://github.com/happylittle7/Sym3D-AD">[code]</a>
  </div>
</div>

<div class="pub-item">
  <div class="pub-image">
    <img src="{{ '/images/publications/dehaze_CoDehaze.svg' | relative_url }}"
         alt="CoDehaze illustration for image dehazing"
         loading="lazy">
  </div>
  <div class="pub-info">
    <span class="pub-title">
      CoDehaze: Color-Driven Diffusion with Structured Haze Guidance for Image Dehazing
    </span><br>
    Yu-Chiao Cheng*, Chia-Hsin Chang*, Chiou-Shann Fuh, and <strong>Jhih-Ciang Wu</strong><br>
    <em>BMVC 2026</em> *Equal contribution
    <a href="https://www.bmva-archive.org.uk/bmvc/2026/assets/papers/00152.pdf">[paper]</a>
    <a href="https://github.com/u-chow/CoDehaze">[code]</a> <!-- (Acceptance rate = 27.9% (404/1448)) -->
  </div>
</div>

<div class="pub-item">
  <div class="pub-image">
    <img src="{{ '/images/publications/MVAD_GeoMAD.svg' | relative_url }}"
         alt="GeoMAD architecture for geometry-aware multi-view anomaly detection"
         loading="lazy">
  </div>
  <div class="pub-info">
    <span class="pub-title">
      GeoMAD: Geometry-Aware Multi-View Anomaly Detection via Deformable Fusion and Distributional Alignment
    </span><br>
    Shang-Fu Chen, <strong>Jhih-Ciang Wu</strong>, Kuan-Chuan Peng, Wen-Huang Cheng, and Kailung Hua<br>
    <em>BMVC 2026</em>
    <a href="https://www.bmva-archive.org.uk/bmvc/2026/assets/papers/00127.pdf">[paper]</a>
    <a href="https://arxiv.org/pdf/2608.26724">[arXiv]</a> <!-- (Acceptance rate = 27.9% (404/1448)) -->
  </div>
</div>

<div class="pub-item">
  <div class="pub-image">
    <img src="{{ '/images/publications/MVAD_GLAD.svg' | relative_url }}"
         alt="Comparison of unrestricted multi-view fusion and GLAD fusion with gated attention"
         loading="lazy">
  </div>
  <div class="pub-info">
    <span class="pub-title">
      See More, Detect Less? Taming Information Leakage in Multi-View Anomaly Detection
    </span><br>
    Shang-Fu Chen, Kuan-Chuan Peng, <strong>Jhih-Ciang Wu</strong>, Wen-Huang Cheng, and Kailung Hua<br>
    <em>ACM MM 2026</em>
    <a href="https://dl.acm.org/doi/10.1145/3767308.3835123">[paper]</a>
  </div>
</div>

<div class="pub-item">
  <div class="pub-image">
    <img src="{{ '/images/publications/3D-animal_RA.svg' | relative_url }}"
         alt="Residual adapter with offset correction for 3D animal mesh recovery"
         loading="lazy">
  </div>
  <div class="pub-info">
    <span class="pub-title">
      Residual Adapter with Offset Correction for Accurate 3D Animal Mesh Recovery
    </span><br>
    Tzu-Chien Huang and <strong>Jhih-Ciang Wu</strong><br>
    <em>ICME 2026</em>
    <a href="https://ieeexplore.ieee.org/document/11791512">[paper]</a> <!-- (Acceptance rate = 28.89% (1101/3810)) -->
  </div>
</div>

<div class="pub-item">
  <div class="pub-image">
    <img src="{{ '/images/publications/FAS_InstructFLIP.svg' | relative_url }}"
         alt="InstructFLIP vision-language model for face anti-spoofing"
         loading="lazy">
  </div>
  <div class="pub-info">
    <span class="pub-title">
      InstructFLIP: Exploring Unified Vision-Language Model for Face Anti-spoofing
    </span><br>
    Kun-Hsiang Lin, Yu-Wen Tseng, Kang-Yang Huang, <strong>Jhih-Ciang Wu</strong>, and Wen-Huang Cheng<br>
    <em>ACM MM 2025</em>
    <a href="https://dl.acm.org/doi/10.1145/3746027.3754939">[paper]</a>
    <a href="https://kunkunlin1221.github.io/InstructFLIP/">[project website]</a>
    <a href="https://github.com/kunkunlin1221/InstructFLIP">[code]</a>
  </div>
</div>

<div class="pub-item">
  <div class="pub-image">
    <img src="{{ '/images/publications/VIC_SSL.svg' | relative_url }}"
         alt="Self-supervised framework for counting individuals in video"
         loading="lazy">
  </div>
  <div class="pub-info">
    <span class="pub-title">
      Flowing Crowd to Count Flows: A Self-Supervised Framework for Video Individual Counting
    </span><br>
    Feng-Kai Huang, Bo-Lun Huang, Li-Wu Tsao, <strong>Jhih-Ciang Wu</strong>, Hong-Han Shuai, and Wen-Huang Cheng<br>
    <em>ACM MM 2025</em>
    <a href="https://dl.acm.org/doi/10.1145/3746027.3755385">[paper]</a>
    <a href="https://leohuang0511.github.io/vic-ssl/">[project website]</a>
    <a href="https://github.com/LeoHuang0511/VICSSL">[code]</a>
  </div>
</div>

<div class="pub-item">
  <div class="pub-image">
    <img src="{{ '/images/publications/SSC_VP.svg' | relative_url }}"
         alt="Vanishing point and tiny object calibration for semantic scene completion"
         loading="lazy">
  </div>
  <div class="pub-info">
    <span class="pub-title">
      Unraveling Vanishing Point and Calibrating Tiny Objects for Semantic Scene Completion
    </span><br>
    Sheng-Ping Yang, Yu-Wen Tseng, Yung-Chieh Yang, I-Bin Liao, Chi-En Huang,
    Shen-Hsuan Liu, Yung-Hui Li, <strong>Jhih-Ciang Wu</strong>, Hong-Han Shuai, and Wen-Huang Cheng<br>
    <em>ICIP 2025</em>
    <a href="https://ieeexplore.ieee.org/document/11084569">[paper]</a>
  </div>
</div>

<div class="pub-item">
  <div class="pub-image">
    <img src="{{ '/images/publications/Mono3D_MonoTAKD.svg' | relative_url }}"
         alt="MonoTAKD knowledge distillation for monocular 3D object detection"
         loading="lazy">
  </div>
  <div class="pub-info">
    <span class="pub-title">
      MonoTAKD: Teaching Assistant Knowledge Distillation for Monocular 3D Object Detection
    </span><br>
    Hou-I Liu, Christine Wu, Jen-Hao Cheng, Wenhao Chai, Shian-yun Wang, Gaowen Liu,
    Hugo Latapie, <strong>Jhih-Ciang Wu</strong>, Jenq-Neng Hwang, Hong-Han Shuai, and Wen-Huang Cheng<br>
    <em>CVPR 2025</em>
    <a href="https://openaccess.thecvf.com/content/CVPR2025/papers/Liu_MonoTAKD_Teaching_Assistant_Knowledge_Distillation_for_Monocular_3D_Object_Detection_CVPR_2025_paper.pdf">[paper]</a>
    <a href="https://github.com/hoiliu-0801/MonoTAKD">[code]</a>
  </div>
</div>

<div class="pub-item">
  <div class="pub-image">
    <img src="{{ '/images/publications/SSC_MARE.svg' | relative_url }}"
         alt="MARE memory-augmented framework for 3D semantic scene completion"
         loading="lazy">
  </div>
  <div class="pub-info">
    <span class="pub-title">
      Memory-augmented Re-completion for 3D Semantic Scene Completion
    </span><br>
    Yu-Wen Tseng, Sheng-Ping Yang, <strong>Jhih-Ciang Wu</strong>, I-Bin Liao,
    Yung-Hui Li, Hong-Han Shuai, and Wen-Huang Cheng<br>
    <em>AAAI 2025</em>
    <a href="https://ojs.aaai.org/index.php/AAAI/article/view/32801">[paper]</a>
    <a href="https://github.com/ywtseng0226/MARE">[code]</a>
  </div>
</div>

<div class="pub-item">
  <div class="pub-image">
    <img src="{{ '/images/publications/HOI-generation_ReCorD.svg' | relative_url }}"
         alt="ReCorD diffusion framework for generating human–object interactions"
         loading="lazy">
  </div>
  <div class="pub-info">
    <span class="pub-title">
      ReCorD: Reasoning and Correcting Diffusion for HOI Generation
    </span><br>
    Jian-Yu Jiang-Lin*, Kang-Yang Huang*, Ling Lo, Yi-Ning Huang, Terence Lin,
    <strong>Jhih-Ciang Wu</strong>, Hong-Han Shuai, and Wen-Huang Cheng<br>
    <em>ACM MM 2024</em> *Equal contribution
    <a href="https://dl.acm.org/doi/10.1145/3664647.3680936">[paper]</a>
    <a href="https://alberthkyhky.github.io/ReCorD/">[project website]</a>
    <a href="https://github.com/j1anglin/ReCorD">[code]</a>
  </div>
</div>

<div class="pub-item">
  <div class="pub-image">
    <img src="{{ '/images/publications/Trajectory_TrajPrompt.svg' | relative_url }}"
         alt="TrajPrompt aligns color trajectories with vision-language representations"
         loading="lazy">
  </div>
  <div class="pub-info">
    <span class="pub-title">
      TrajPrompt: Aligning Color Trajectory with Vision-Language Representations
    </span><br>
    Li-Wu Tsao, Hao-Tang Tsui, Yu Rou Tuan, Pei-Chi Chen, Kuan-Lin Wang,
    <strong>Jhih-Ciang Wu</strong>, Hong-Han Shuai, and Wen-Huang Cheng<br>
    <em>ECCV 2024</em>
    <a href="https://www.ecva.net/papers/eccv_2024/papers_ECCV/papers/05758.pdf">[paper]</a>
    <a href="https://trajprompt.github.io/">[project website]</a>
  </div>
</div>

<div class="pub-item">
  <div class="pub-image">
    <img src="{{ '/images/publications/wAD_DMPM.svg' | relative_url }}"
         alt="Dual memory-guided probabilistic model for weakly supervised anomaly detection"
         loading="lazy">
  </div>
  <div class="pub-info">
    <span class="pub-title">
      Dual Memory-guided Probabilistic Model for Weakly-supervised Anomaly Detection
    </span><br>
    Hsiu-Hua Chou, Ruyi Xu, Kang-Yang Huang, <strong>Jhih-Ciang Wu</strong>, Hong-Han Shuai, and Wen-Huang Cheng<br>
    <em>IJCAI Workshop 2024</em>
    <a href="https://link.springer.com/book/9789819790029">[paper]</a>
  </div>
</div>

<div class="pub-item">
  <div class="pub-image">
    <img src="{{ '/images/publications/HOI_interaction-anchor.svg' | relative_url }}"
         alt="Interaction anchors for human-object interaction detection"
         loading="lazy">
  </div>
  <div class="pub-info">
    <span class="pub-title">
      Learning Efficient Interaction Anchor for HOI Detection
    </span><br>
    Lirong Xue, Kang-Yang Huang, Rong Chao, <strong>Jhih-Ciang Wu</strong>,
    Hong-Han Shuai, Yung-Hui Li, and Wen-Huang Cheng<br>
    <em>ICME 2024 Oral</em>
    <a href="https://ieeexplore.ieee.org/document/10687459">[paper]</a>
  </div>
</div>

<div class="pub-item">
  <div class="pub-image">
    <img src="{{ '/images/publications/trajectory_TrajFine.svg' | relative_url }}"
         alt="TrajFine refinement for pedestrian trajectory forecasting"
         loading="lazy">
  </div>
  <div class="pub-info">
    <span class="pub-title">
      TrajFine: Predicted Trajectory Refinement for Pedestrian Trajectory Forecasting
    </span><br>
    Kuan-Lin Wang, Li-Wu Tsao, <strong>Jhih-Ciang Wu</strong>, Hong-Han Shuai, and Wen-Huang Cheng<br>
    <em>CVPR Workshop 2024</em>
    <a href="https://openaccess.thecvf.com/content/CVPR2024W/WAD/papers/Wang_TrajFine_Predicted_Trajectory_Refinement_for_Pedestrian_Trajectory_Forecasting_CVPRW_2024_paper.pdf">[paper]</a>
  </div>
</div>

<div class="pub-item">
  <div class="pub-image">
    <img src="{{ '/images/publications/disease-detection_CFD.svg' | relative_url }}"
         alt="Contrastive feature decoupling for weakly supervised disease detection"
         loading="lazy">
  </div>
  <div class="pub-info">
    <span class="pub-title">
      Contrastive Feature Decoupling for Weakly-supervised Disease Detection
    </span><br>
    <strong>Jhih-Ciang Wu</strong>, Ding-Jie Chen, and Chiou-Shann Fuh<br>
    <em>MICCAI 2023</em> Early Accept (top 14%)
    <a href="https://link.springer.com/content/pdf/10.1007/978-3-031-43904-9_25.pdf?pdf=inline%20link">[paper]</a>
  </div>
</div>

<div class="pub-item">
  <div class="pub-image">
    <img src="{{ '/images/publications/VAD_S3R.svg' | relative_url }}"
         alt="S3R framework for video anomaly detection using self-supervised sparse representation"
         loading="lazy">
  </div>
  <div class="pub-info">
    <span class="pub-title">
      Self-Supervised Sparse Representation for Video Anomaly Detection
    </span><br>
    <strong>Jhih-Ciang Wu</strong>*, He-Yen Hsieh*, Ding-Jie Chen, Chiou-Shann Fuh, and Tyng-Luh Liu<br>
    <em>ECCV 2022</em> *Equal contribution
    <a href="https://www.ecva.net/papers/eccv_2022/papers_ECCV/papers/136730727.pdf">[paper]</a>
    <a href="https://www.ecva.net/papers/eccv_2022/papers_ECCV/papers/136730727-supp.pdf">[supp]</a>
    <a href="https://github.com/louisYen/S3R">[code]</a>
  </div>
</div>

<div class="pub-item">
  <div class="pub-image">
    <img src="{{ '/images/publications/AD_Metaformer.svg' | relative_url }}"
         alt="Unsupervised Metaformer for anomaly detection"
         loading="lazy">
  </div>
  <div class="pub-info">
    <span class="pub-title">
      Learning Unsupervised Metaformer for Anomaly Detection
    </span><br>
    <strong>Jhih-Ciang Wu</strong>, Ding-Jie Chen, Chiou-Shann Fuh, and Tyng-Luh Liu<br>
    <em>ICCV 2021</em>
    <a href="https://openaccess.thecvf.com/content/ICCV2021/papers/Wu_Learning_Unsupervised_Metaformer_for_Anomaly_Detection_ICCV_2021_paper.pdf">[paper]</a>
    <a href="https://openaccess.thecvf.com/content/ICCV2021/supplemental/Wu_Learning_Unsupervised_Metaformer_ICCV_2021_supplemental.pdf">[supp]</a>
  </div>
</div>

<div class="pub-item">
  <div class="pub-image">
    <img src="{{ '/images/publications/CSP_two-stream.svg' | relative_url }}"
         alt="Two-stream label propagation for cast search"
         loading="lazy">
  </div>
  <div class="pub-info">
    <span class="pub-title">
      Cast Search via Two-Stream Label Propagation
    </span><br>
    <strong>Jhih-Ciang Wu</strong>, Bing-Jhang Lin, Bing-Yuan Zeng, Li-Chen Fu, Chiou-Shann Fuh, and Tyng-Luh Liu<br>
    <em>ICCV Workshop 2019</em>
    <a href="https://openaccess.thecvf.com/content_ICCVW_2019/html/WIDER/Wu_Cast_Search_via_Two-Stream_Label_Propagation_ICCVW_2019_paper.html">[paper]</a>
  </div>
</div>

## Journal Papers

<div class="pub-item">
  <div class="pub-image">
    <img src="{{ '/images/publications/VIC_DAANet.svg' | relative_url }}"
         alt="DAANet architecture for video individual counting"
         loading="lazy">
  </div>
  <div class="pub-info">
    <span class="pub-title">
      Density-assisted Adaptive Alignment Network for Video Individual Counting
    </span><br>
    Feng-Kai Huang, Kai-Jui Weng, <strong>Jhih-Ciang Wu</strong>, Yung-Hui Li,
    Wen-Huang Cheng, and Hong-Han Shuai<br>
    <em>ACM TIST 2026</em>
    <a href="https://dl.acm.org/doi/10.1145/3856806">[paper]</a>
    <a href="https://github.com/LeoHuang0511/DAANet">[code]</a>
  </div>
</div>

<div class="pub-item">
  <div class="pub-image">
    <img src="{{ '/images/publications/AD_novelty-normalization.svg' | relative_url }}"
         alt="Novelty normalization for one-class anomaly detection"
         loading="lazy">
  </div>
  <div class="pub-info">
    <span class="pub-title">
      One-class Anomaly Detection via Novelty Normalization
    </span><br>
    <strong>Jhih-Ciang Wu</strong>, Sherman Lu, Chiou-Shann Fuh, and Tyng-Luh Liu<br>
    <em>CVIU 2021</em>
    <a href="https://www.sciencedirect.com/science/article/abs/pii/S1077314221000709">[paper]</a>
  </div>
</div>
