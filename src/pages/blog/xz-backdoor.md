---
layout: ../../layouts/BlogPostLayout.astro
title: "XZ Backdoor"
pubDate: 2025-09-12
description: "The Linux hack!"
author: "Elshan"
image:
    url: '/images/computer.jpg'
    alt: 'A placeholder image'
tags: ["cyber security", "linux"]
readingTime: "2 Min Read"
---
XZ əsasən Linuxda “bzip” və “gzip”ə oxşar olaraq, məlumatların sıxlaşdırılması (data compression and also decompression) üçün istifadə olunur. Bu, böyük həcmli faylların həcminin kiçildilməsinə xidmət edir. Linux əməliyyat sisteminin həm ictimai (community), həm də kommersiya “distribution”larının haradasa hamısında yüklü olur.

Microsoftda çalışan Andres Freund adlı bir mühəndis Debian üzərində “PostgreSQL”dəki dəyişiklikləri benchmarkinq edərkən “sshd”nin həddən artıq CPU istifadə etdiyini görüb və bunu monitorinq edərkən CPU istifadəsini artıran paketin liblzma (XZ paketinin parçası) olduğu ortaya çıxıb. Həmçinin zərərli liblzma həm də ssh ilə login vaxtının da yavaşlamasına səbəb olub.

“XZ”nin rəsmi “github repo”su hələ ki bağlanılıb və zərərli kod “XZ”nin 5.6.0 və 5.6.1 versiyalarında istifadə olunub (yoxlamaq üçün “xz —version”). Zərərli kod Jia Tan adlı və həqiqi bir insan olub-olmadığı belə bilinməyən biri tərəfindən adicə bir test faylı kimi “XZ”nin göstərilmiş versiyalarında yüklənib.

SSH sistemlərə remote qoşulmaq üçün geniş şəkildə istifadə olunan bir protokoldur, sshd isə buna icazə verən servisin adıdır. Buradakı zərərli kodun yarada biləcəyi potensial təhlükə sshd autentifikasiyanı qırıb bütün sistemə icazəsiz remote **access qazandırmaqdır.**

Oxumaq üçün linklər:

- https://www.openwall.com/lists/oss-security/2024/03/29/4
- https://www.wired.com/story/xz-backdoor-everything-you-need-to-know/
- https://www.redhat.com/en/blog/urgent-security-alert-fedora-41-and-rawhide-users
- https://mastodon.social/@AndresFreundTec/112180406142695845