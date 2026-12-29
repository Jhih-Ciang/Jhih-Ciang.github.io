---
layout: archive
permalink: /life/
author_profile: true
# Add each photo below with its date, filename, alt text, and caption.
photos:
  - date: "2026-12-28"
    image: "20261228.jpg"
    alt: "CVI Lab group photo at the 2026 year-end party"
    caption: "2026 CVI Lab year-end party."

  - date: "2026-12-17"
    image: "20261217.jpg"
    alt: "ACCV 2026 in Osaka, Japan"
    caption: "ACCV'26 @Osaka, Japan"

  - date: "2026-11-24"
    image: "20261124.jpg"
    alt: "BMVC 2026 in Lancaster, UK"
    caption: "BMVC'26 @Lancaster, UK"

  - date: "2026-07-07"
    image: "20260707.jpg"
    alt: "ICME 2026 in Bangkok, Thailand"
    caption: "ICME'26 @Bangkok, Thailand"

  - date: "2026-06-27"
    image: "20260627.jpg"
    alt: "NTNU CSIE 40th anniversary"
    caption: "NTNU CSIE 40th anniversary."

  - date: "2025-12-22"
    image: "20251222.jpg"
    alt: "2025 CVI Lab year-end party"
    caption: "2025 CVI Lab year-end party."

  - date: "2025-11-26"
    image: "20251126.jpg"
    alt: "Prof. Shuai talk"
    caption: "Prof. Hong-Han Shuai's talk at NTNU."

  - date: "2025-09-15"
    image: "20250915.jpg"
    alt: "Group meeting"
    caption: "Group meeting and prank to Jun-Ting."

  - date: "2025-05-07"
    image: "20250507.jpg"
    alt: "Prof. Cheng talk"
    caption: "Prof. Wen-Huang Cheng's talk at NTNU."

  - date: "2025-04-30"
    image: "20250430.jpg"
    alt: "Gathering"
    caption: "The gathering after Ling Lo's talk at NTNU."

  - date: "2025-04-23"
    image: "20250423.jpg"
    alt: "Fred talk"
    caption: "Fred's talk @NTNU"

  - date: "2025-04-16"
    image: "20250416.jpg"
    alt: "Prof. Peng talk"
    caption: "Prof. Yan-Tsung Peng's talk @NTNU"

  - date: "2025-01-05"
    image: "20250105.jpg"
    alt: "AIMMers gathering"
    caption: "AIMMers gathering @Gongguan Secondfloor Cafe"

  - date: "2024-10-12"
    image: "20241012.jpg"
    alt: "Tencent Lab"
    caption: "Visit Chengjie and Jiangning @Tencent Youtu Lab, Shanghai, China"

  - date: "2024-10-03"
    image: "20241003.jpg"
    alt: "ECCV 24"
    caption: "ECCV'24 @Milan, Italy"

  - date: "2023-10-10"
    image: "20231010.jpg"
    alt: "MICCAI 23"
    caption: "MICCAI'23 @Vancouver, Canada"

  - date: "2022-10-25"
    image: "20221025.jpg"
    alt: "ECCV 22"
    caption: "ECCV'22 @Tel Aviv, Israel"
---

<link rel="stylesheet" href="{{ '/assets/css/life.css' | relative_url }}">

Here are some memorable moments from our lab and academic life:

{% assign photos = page.photos | sort: 'date' | reverse %}
<div class="life-grid">
  {% for photo in photos %}
  <div class="life-card">
    <img src="{{ photo.image | prepend: '/images/life/' | relative_url }}"
         alt="{{ photo.alt | escape }}"{% if forloop.index > 2 %} loading="lazy"{% endif %} decoding="async">
    <div class="life-content">
      <span class="life-date">{{ photo.date }}</span>
      <p class="life-desc">{{ photo.caption | escape }}</p>
    </div>
  </div>
  {% endfor %}
</div>
