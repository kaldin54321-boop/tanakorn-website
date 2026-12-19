import type { Locale } from "./config";

export type FrostGuideCopy = {
  aboutEyebrow: string;
  aboutTitle: string;
  aboutP1: string;
  aboutP2: string;
  audienceTitle: string;
  audienceText: string;
  installTitle: string;
  installSteps: string[];
  changelogEyebrow: string;
  changelogTitle: string;
  changelogDesc: string;
  changelogEmpty: string;
  lastUpdated: string;
  viewRelease: string;
  releaseNotes: string;
};

const en: FrostGuideCopy = {
  aboutEyebrow: "ABOUT WINLATOR@FROST",
  aboutTitle: "What is Winlator@Frost?",
  aboutP1:
    "Winlator@Frost is an independently maintained, free Winlator mod that lets you run Windows applications and PC games on Android. Built on the official Winlator project by brunodev85, Frost adds performance tuning, extra graphics and sound driver options, built-in game stores and a customizable container system.",
  aboutP2:
    "Every release is developed by Tanakorn Phetsuan in Thailand and published only on this official website. The project is actively updated with new Wine versions, driver improvements, bug fixes and community-requested features, and every download remains free for everyone.",
  audienceTitle: "Who is Winlator@Frost for?",
  audienceText:
    "It is made for Android gamers, emulation enthusiasts and power users who want to play Windows titles or run desktop apps on a phone or tablet. The latest build supports a wide range of Snapdragon, MediaTek and other Android devices, with recommended hardware listed in the system requirements section above.",
  installTitle: "How to install and use Winlator@Frost",
  installSteps: [
    "Download the latest Winlator@Frost APK from the Downloads page and wait for the file to finish saving.",
    "Open the APK on your Android device and allow installation from this source if Android asks for permission.",
    "Launch Winlator@Frost, follow the first-run setup and create a container with an architecture, Wine version and graphics driver that match your device.",
    "Copy or install your Windows game or application into the container, create a shortcut, and launch it. Read the requirements and changelog first, then report any issues on Discord or by email.",
  ],
  changelogEyebrow: "FRESH UPDATES",
  changelogTitle: "Latest changelog & version notes",
  changelogDesc:
    "Recent Winlator@Frost releases and their changelogs are pulled directly from the official release database, so this page always shows the newest version notes.",
  changelogEmpty:
    "Release notes will appear here as soon as a public build is published.",
  lastUpdated: "Last updated",
  viewRelease: "View release details",
  releaseNotes: "Changelog",
};

const de: FrostGuideCopy = {
  aboutEyebrow: "ÜBER WINLATOR@FROST",
  aboutTitle: "Was ist Winlator@Frost?",
  aboutP1:
    "Winlator@Frost ist ein unabhängig gepflegter, kostenloser Winlator-Mod, mit dem du Windows-Anwendungen und PC-Spiele auf Android ausführen kannst. Er basiert auf dem offiziellen Winlator-Projekt von brunodev85 und ergänzt Leistungsoptimierungen, zusätzliche Grafik- und Soundtreiber, integrierte Spielestores sowie ein anpassbares Container-System.",
  aboutP2:
    "Jede Version wird von Tanakorn Phetsuan in Thailand entwickelt und ausschließlich auf dieser offiziellen Website veröffentlicht. Das Projekt wird laufend mit neuen Wine-Versionen, Treiberverbesserungen, Fehlerbehebungen und Wünschen der Community aktualisiert – alle Downloads bleiben dauerhaft kostenlos.",
  audienceTitle: "Für wen ist Winlator@Frost?",
  audienceText:
    "Es richtet sich an Android-Spieler, Emulationsfans und Power-User, die Windows-Titel oder Desktop-Apps auf Smartphone oder Tablet nutzen möchten. Die aktuelle Version unterstützt viele Snapdragon-, MediaTek- und weitere Android-Geräte; die empfohlene Hardware findest du in den Systemanforderungen oben.",
  installTitle: "So installierst und nutzt du Winlator@Frost",
  installSteps: [
    "Lade die neueste Winlator@Frost-APK auf der Download-Seite herunter und warte, bis die Datei gespeichert ist.",
    "Öffne die APK auf deinem Android-Gerät und erlaube die Installation aus dieser Quelle, falls Android danach fragt.",
    "Starte Winlator@Frost, folge der Ersteinrichtung und erstelle einen Container mit Architektur, Wine-Version und Grafiktreiber passend zu deinem Gerät.",
    "Kopiere oder installiere dein Windows-Spiel bzw. deine Anwendung im Container, erstelle eine Verknüpfung und starte sie. Lies zuerst Anforderungen und Changelog und melde Probleme gern über Discord oder E-Mail.",
  ],
  changelogEyebrow: "AKTUELLE UPDATES",
  changelogTitle: "Neuestes Changelog & Versionshinweise",
  changelogDesc:
    "Die neuesten Winlator@Frost-Versionen und ihre Changelogs stammen direkt aus der offiziellen Release-Datenbank, damit hier immer die aktuellen Versionshinweise stehen.",
  changelogEmpty:
    "Versionshinweise erscheinen hier, sobald ein öffentlicher Build veröffentlicht wird.",
  lastUpdated: "Zuletzt aktualisiert",
  viewRelease: "Versionsdetails ansehen",
  releaseNotes: "Changelog",
};

const fr: FrostGuideCopy = {
  aboutEyebrow: "À PROPOS DE WINLATOR@FROST",
  aboutTitle: "Qu'est-ce que Winlator@Frost ?",
  aboutP1:
    "Winlator@Frost est un mod Winlator gratuit et maintenu indépendamment qui permet d'exécuter des applications Windows et des jeux PC sur Android. Basé sur le projet officiel Winlator de brunodev85, Frost ajoute des optimisations de performances, des pilotes graphiques et audio supplémentaires, des boutiques de jeux intégrées et un système de conteneurs personnalisable.",
  aboutP2:
    "Chaque version est développée par Tanakorn Phetsuan en Thaïlande et publiée uniquement sur ce site officiel. Le projet est régulièrement mis à jour avec de nouvelles versions de Wine, des améliorations de pilotes, des corrections de bugs et des fonctions demandées par la communauté, et tous les téléchargements restent gratuits.",
  audienceTitle: "À qui s'adresse Winlator@Frost ?",
  audienceText:
    "Il est conçu pour les joueurs Android, les passionnés d'émulation et les utilisateurs avancés qui souhaitent jouer à des jeux Windows ou utiliser des applications de bureau sur téléphone ou tablette. La version actuelle prend en charge de nombreux appareils Snapdragon, MediaTek et autres ; le matériel recommandé est indiqué dans la section des configurations requises ci-dessus.",
  installTitle: "Comment installer et utiliser Winlator@Frost",
  installSteps: [
    "Téléchargez le dernier APK Winlator@Frost depuis la page Téléchargements et attendez la fin de l'enregistrement.",
    "Ouvrez l'APK sur votre appareil Android et autorisez l'installation depuis cette source si Android le demande.",
    "Lancez Winlator@Frost, suivez l'assistant de première utilisation et créez un conteneur avec l'architecture, la version de Wine et le pilote graphique adaptés à votre appareil.",
    "Copiez ou installez votre jeu ou application Windows dans le conteneur, créez un raccourci puis lancez-le. Consultez d'abord les prérequis et le changelog, puis signalez tout problème sur Discord ou par e-mail.",
  ],
  changelogEyebrow: "MISES À JOUR RÉCENTES",
  changelogTitle: "Dernier changelog et notes de version",
  changelogDesc:
    "Les dernières versions de Winlator@Frost et leurs changelogs proviennent directement de la base officielle des versions, afin d'afficher ici les notes les plus récentes.",
  changelogEmpty:
    "Les notes de version apparaîtront ici dès la publication d'une version publique.",
  lastUpdated: "Dernière mise à jour",
  viewRelease: "Voir les détails de la version",
  releaseNotes: "Changelog",
};

const it: FrostGuideCopy = {
  aboutEyebrow: "INFORMAZIONI SU WINLATOR@FROST",
  aboutTitle: "Cos'è Winlator@Frost?",
  aboutP1:
    "Winlator@Frost è una mod gratuita di Winlator mantenuta in modo indipendente che permette di eseguire applicazioni Windows e giochi PC su Android. Basata sul progetto ufficiale Winlator di brunodev85, Frost aggiunge ottimizzazioni delle prestazioni, driver grafici e audio aggiuntivi, store di giochi integrati e un sistema di container personalizzabile.",
  aboutP2:
    "Ogni versione è sviluppata da Tanakorn Phetsuan in Thailandia e pubblicata solo su questo sito ufficiale. Il progetto viene aggiornato regolarmente con nuove versioni di Wine, miglioramenti dei driver, correzioni di bug e funzioni richieste dalla comunità, e tutti i download restano gratuiti.",
  audienceTitle: "A chi è rivolto Winlator@Frost?",
  audienceText:
    "È pensato per i giocatori Android, gli appassionati di emulazione e gli utenti avanzati che vogliono giocare a titoli Windows o usare app desktop su smartphone e tablet. L'ultima versione supporta molti dispositivi Snapdragon, MediaTek e altri; l'hardware consigliato è indicato nella sezione requisiti di sistema qui sopra.",
  installTitle: "Come installare e usare Winlator@Frost",
  installSteps: [
    "Scarica l'ultimo APK di Winlator@Frost dalla pagina Download e attendi il completamento del salvataggio.",
    "Apri l'APK sul dispositivo Android e consenti l'installazione da questa origine se Android lo richiede.",
    "Avvia Winlator@Frost, segui la configurazione iniziale e crea un container con architettura, versione di Wine e driver grafico adatti al tuo dispositivo.",
    "Copia o installa il gioco o l'applicazione Windows nel container, crea un collegamento e avvialo. Leggi prima requisiti e changelog, poi segnala eventuali problemi su Discord o via email.",
  ],
  changelogEyebrow: "AGGIORNAMENTI RECENTI",
  changelogTitle: "Ultimo changelog e note di versione",
  changelogDesc:
    "Le versioni più recenti di Winlator@Frost e i relativi changelog vengono letti direttamente dal database ufficiale delle release, così qui compaiono sempre le note più aggiornate.",
  changelogEmpty:
    "Le note di versione appariranno qui non appena sarà pubblicata una build pubblica.",
  lastUpdated: "Ultimo aggiornamento",
  viewRelease: "Vedi dettagli versione",
  releaseNotes: "Changelog",
};

const es: FrostGuideCopy = {
  aboutEyebrow: "SOBRE WINLATOR@FROST",
  aboutTitle: "¿Qué es Winlator@Frost?",
  aboutP1:
    "Winlator@Frost es un mod gratuito de Winlator mantenido de forma independiente que permite ejecutar aplicaciones de Windows y juegos de PC en Android. Basado en el proyecto oficial Winlator de brunodev85, Frost añade optimizaciones de rendimiento, opciones extra de controladores gráficos y de sonido, tiendas de juegos integradas y un sistema de contenedores personalizable.",
  aboutP2:
    "Cada versión la desarrolla Tanakorn Phetsuan en Tailandia y se publica únicamente en este sitio oficial. El proyecto se actualiza con frecuencia con nuevas versiones de Wine, mejoras de controladores, correcciones de errores y funciones pedidas por la comunidad, y todas las descargas siguen siendo gratuitas.",
  audienceTitle: "¿Para quién es Winlator@Frost?",
  audienceText:
    "Está pensado para jugadores de Android, aficionados a la emulación y usuarios avanzados que quieren jugar a títulos de Windows o usar aplicaciones de escritorio en un móvil o tableta. La versión actual es compatible con muchos dispositivos Snapdragon, MediaTek y otros; el hardware recomendado aparece en la sección de requisitos del sistema.",
  installTitle: "Cómo instalar y usar Winlator@Frost",
  installSteps: [
    "Descarga el APK más reciente de Winlator@Frost desde la página de Descargas y espera a que termine de guardarse.",
    "Abre el APK en tu dispositivo Android y permite la instalación desde esta fuente si Android lo solicita.",
    "Inicia Winlator@Frost, sigue la configuración inicial y crea un contenedor con la arquitectura, versión de Wine y controlador gráfico adecuados para tu dispositivo.",
    "Copia o instala tu juego o aplicación de Windows en el contenedor, crea un acceso directo y ejecútalo. Lee primero los requisitos y el changelog y, si tienes problemas, repórtalos en Discord o por correo.",
  ],
  changelogEyebrow: "ACTUALIZACIONES RECIENTES",
  changelogTitle: "Último changelog y notas de versión",
  changelogDesc:
    "Las versiones recientes de Winlator@Frost y sus changelogs se obtienen directamente de la base de datos oficial de versiones, por lo que aquí siempre aparecen las notas más nuevas.",
  changelogEmpty:
    "Las notas de versión aparecerán aquí en cuanto se publique una versión pública.",
  lastUpdated: "Última actualización",
  viewRelease: "Ver detalles de la versión",
  releaseNotes: "Changelog",
};

const ru: FrostGuideCopy = {
  aboutEyebrow: "О WINLATOR@FROST",
  aboutTitle: "Что такое Winlator@Frost?",
  aboutP1:
    "Winlator@Frost — это бесплатная модификация Winlator с независимой поддержкой, позволяющая запускать приложения Windows и игры для ПК на Android. Она основана на официальном проекте Winlator от brunodev85 и добавляет оптимизацию производительности, дополнительные графические и звуковые драйверы, встроенные игровые магазины и настраиваемую систему контейнеров.",
  aboutP2:
    "Каждую версию разрабатывает Танакорн Пхетсуан в Таиланде, и публикуется она только на этом официальном сайте. Проект регулярно обновляется: новые версии Wine, улучшения драйверов, исправления ошибок и функции по просьбам сообщества. Все загрузки остаются бесплатными.",
  audienceTitle: "Для кого создан Winlator@Frost?",
  audienceText:
    "Он подходит Android-геймерам, энтузиастам эмуляции и опытным пользователям, которые хотят запускать игры Windows или настольные программы на телефоне или планшете. Актуальная сборка поддерживает множество устройств Snapdragon, MediaTek и других; рекомендуемое оборудование указано в разделе системных требований выше.",
  installTitle: "Как установить и использовать Winlator@Frost",
  installSteps: [
    "Скачайте последний APK Winlator@Frost на странице загрузок и дождитесь окончания сохранения файла.",
    "Откройте APK на устройстве Android и разрешите установку из этого источника, если система попросит.",
    "Запустите Winlator@Frost, пройдите первичную настройку и создайте контейнер с архитектурой, версией Wine и графическим драйвером, подходящими для вашего устройства.",
    "Скопируйте или установите игру либо приложение Windows в контейнер, создайте ярлык и запустите его. Сначала ознакомьтесь с требованиями и списком изменений, а о проблемах сообщайте в Discord или по электронной почте.",
  ],
  changelogEyebrow: "СВЕЖИЕ ОБНОВЛЕНИЯ",
  changelogTitle: "Последние изменения и примечания к версиям",
  changelogDesc:
    "Свежие выпуски Winlator@Frost и их списки изменений загружаются напрямую из официальной базы релизов, поэтому здесь всегда отображаются актуальные примечания.",
  changelogEmpty:
    "Примечания к версиям появятся здесь, как только будет опубликована общедоступная сборка.",
  lastUpdated: "Последнее обновление",
  viewRelease: "Подробнее о версии",
  releaseNotes: "Список изменений",
};

const tr: FrostGuideCopy = {
  aboutEyebrow: "WINLATOR@FROST HAKKINDA",
  aboutTitle: "Winlator@Frost nedir?",
  aboutP1:
    "Winlator@Frost, Android üzerinde Windows uygulamaları ve PC oyunları çalıştırmanızı sağlayan bağımsız olarak sürdürülen ücretsiz bir Winlator modudur. brunodev85'in resmi Winlator projesi temel alınarak geliştirilen Frost; performans iyileştirmeleri, ek grafik ve ses sürücüsü seçenekleri, yerleşik oyun mağazaları ve özelleştirilebilir kapsayıcı sistemi ekler.",
  aboutP2:
    "Her sürüm Tayland'da Tanakorn Phetsuan tarafından geliştirilir ve yalnızca bu resmi web sitesinde yayınlanır. Proje yeni Wine sürümleri, sürücü geliştirmeleri, hata düzeltmeleri ve topluluk istekleriyle düzenli olarak güncellenir; tüm indirmeler ücretsiz kalır.",
  audienceTitle: "Winlator@Frost kimler için?",
  audienceText:
    "Windows oyunlarını oynamak veya masaüstü uygulamalarını telefon ya da tablette kullanmak isteyen Android oyuncuları, emülasyon meraklıları ve ileri düzey kullanıcılar için tasarlanmıştır. Güncel sürüm birçok Snapdragon, MediaTek ve diğer Android cihazı destekler; önerilen donanım yukarıdaki sistem gereksinimleri bölümünde yer alır.",
  installTitle: "Winlator@Frost nasıl kurulur ve kullanılır?",
  installSteps: [
    "İndirilenler sayfasından en son Winlator@Frost APK dosyasını indirin ve kaydetme işleminin bitmesini bekleyin.",
    "APK dosyasını Android cihazınızda açın ve Android isterse bu kaynaktan yüklemeye izin verin.",
    "Winlator@Frost'u başlatın, ilk kurulum adımlarını izleyin ve cihazınıza uygun mimari, Wine sürümü ve grafik sürücüsüyle bir kapsayıcı oluşturun.",
    "Windows oyununuzu veya uygulamanızı kapsayıcıya kopyalayın ya da kurun, ardından kısayol oluşturup başlatın. Önce gereksinimleri ve değişiklik listesini okuyun; sorunları Discord veya e-posta ile bildirin.",
  ],
  changelogEyebrow: "GÜNCEL DEĞİŞİKLİKLER",
  changelogTitle: "Son değişiklik listesi ve sürüm notları",
  changelogDesc:
    "Son Winlator@Frost sürümleri ve değişiklik listeleri doğrudan resmi sürüm veritabanından alınır; bu sayede burada her zaman en yeni sürüm notları görünür.",
  changelogEmpty:
    "Herkese açık bir sürüm yayınlandığında sürüm notları burada görünecek.",
  lastUpdated: "Son güncelleme",
  viewRelease: "Sürüm ayrıntılarını gör",
  releaseNotes: "Değişiklik listesi",
};

const ko: FrostGuideCopy = {
  aboutEyebrow: "WINLATOR@FROST 소개",
  aboutTitle: "Winlator@Frost란 무엇인가요?",
  aboutP1:
    "Winlator@Frost는 Android에서 Windows 애플리케이션과 PC 게임을 실행할 수 있게 해 주는 무료 Winlator 모드입니다. brunodev85의 공식 Winlator 프로젝트를 기반으로 하며 성능 최적화, 추가 그래픽 및 사운드 드라이버 옵션, 내장 게임 스토어, 사용자 지정 가능한 컨테이너 시스템을 제공합니다.",
  aboutP2:
    "모든 버전은 태국의 Tanakorn Phetsuan이 개발하며 이 공식 웹사이트에서만 배포됩니다. 새로운 Wine 버전, 드라이버 개선, 버그 수정, 커뮤니티 요청 기능으로 꾸준히 업데이트되며 모든 다운로드는 무료입니다.",
  audienceTitle: "Winlator@Frost는 누구를 위한 것인가요?",
  audienceText:
    "Windows 게임을 즐기거나 휴대폰과 태블릿에서 데스크톱 앱을 사용하고 싶은 Android 게이머, 에뮬레이션 애호가, 고급 사용자를 위해 만들어졌습니다. 최신 버전은 다양한 Snapdragon, MediaTek 및 기타 Android 기기를 지원하며 권장 하드웨어는 위의 시스템 요구 사항에서 확인할 수 있습니다.",
  installTitle: "Winlator@Frost 설치 및 사용 방법",
  installSteps: [
    "다운로드 페이지에서 최신 Winlator@Frost APK를 내려받고 파일 저장이 완료될 때까지 기다리세요.",
    "Android 기기에서 APK를 열고 Android가 요청하면 이 출처의 설치를 허용하세요.",
    "Winlator@Frost를 실행하고 첫 실행 설정을 따라 기기에 맞는 아키텍처, Wine 버전, 그래픽 드라이버로 컨테이너를 만드세요.",
    "Windows 게임이나 앱을 컨테이너에 복사하거나 설치한 뒤 바로 가기를 만들어 실행하세요. 먼저 요구 사항과 변경 로그를 확인하고 문제가 있으면 Discord나 이메일로 알려 주세요.",
  ],
  changelogEyebrow: "최신 업데이트",
  changelogTitle: "최신 변경 로그 및 버전 노트",
  changelogDesc:
    "최근 Winlator@Frost 릴리스와 변경 로그는 공식 릴리스 데이터베이스에서 직접 가져오므로 이 페이지에는 항상 최신 버전 노트가 표시됩니다.",
  changelogEmpty:
    "공개 빌드가 게시되는 즉시 릴리스 노트가 여기에 표시됩니다.",
  lastUpdated: "마지막 업데이트",
  viewRelease: "릴리스 세부 정보 보기",
  releaseNotes: "변경 로그",
};

const ja: FrostGuideCopy = {
  aboutEyebrow: "WINLATOR@FROST について",
  aboutTitle: "Winlator@Frostとは？",
  aboutP1:
    "Winlator@Frostは、Android上でWindowsアプリケーションやPCゲームを動かせる、独立して維持されている無料のWinlatorモッドです。brunodev85氏の公式Winlatorプロジェクトをベースに、パフォーマンス最適化、追加のグラフィック・サウンドドライバー、内蔵ゲームストア、カスタマイズ可能なコンテナシステムを備えています。",
  aboutP2:
    "各リリースはタイのTanakorn Phetsuan氏によって開発され、この公式サイトでのみ公開されています。新しいWineバージョン、ドライバーの改善、バグ修正、コミュニティの要望による機能追加で継続的に更新され、すべてのダウンロードは無料です。",
  audienceTitle: "Winlator@Frostはどんな人向け？",
  audienceText:
    "スマートフォンやタブレットでWindowsゲームを遊んだりデスクトップアプリを使いたいAndroidゲーマー、エミュレーション愛好家、上級ユーザー向けです。最新版は多数のSnapdragon、MediaTek、その他のAndroid端末に対応しており、推奨ハードウェアは上記のシステム要件に記載しています。",
  installTitle: "Winlator@Frostのインストールと使い方",
  installSteps: [
    "ダウンロードページから最新のWinlator@Frost APKをダウンロードし、保存が完了するまで待ちます。",
    "Android端末でAPKを開き、Androidから求められたらこの提供元からのインストールを許可します。",
    "Winlator@Frostを起動し、初回セットアップに従って端末に合ったアーキテクチャ、Wineバージョン、グラフィックドライバーでコンテナを作成します。",
    "Windowsゲームやアプリをコンテナにコピーまたはインストールし、ショートカットを作成して起動します。まず要件と変更履歴を確認し、問題があればDiscordまたはメールで報告してください。",
  ],
  changelogEyebrow: "最新の更新",
  changelogTitle: "最新の変更履歴とバージョンノート",
  changelogDesc:
    "最近のWinlator@Frostリリースと変更履歴は公式リリースデータベースから直接取得されるため、このページには常に最新のバージョンノートが表示されます。",
  changelogEmpty:
    "公開ビルドがリリースされ次第、リリースノートがここに表示されます。",
  lastUpdated: "最終更新",
  viewRelease: "リリース詳細を見る",
  releaseNotes: "変更履歴",
};

const zh: FrostGuideCopy = {
  aboutEyebrow: "关于 WINLATOR@FROST",
  aboutTitle: "什么是 Winlator@Frost？",
  aboutP1:
    "Winlator@Frost 是一个独立维护的免费 Winlator 模组，可让你在 Android 上运行 Windows 应用和 PC 游戏。它基于 brunodev85 的官方 Winlator 项目，加入了性能优化、更多图形与声音驱动选项、内置游戏商店以及可自定义的容器系统。",
  aboutP2:
    "每个版本都由泰国的 Tanakorn Phetsuan 开发，并仅在本官方网站发布。项目会持续更新新的 Wine 版本、驱动改进、错误修复和社区请求的功能，所有下载始终免费。",
  audienceTitle: "Winlator@Frost 适合谁？",
  audienceText:
    "它面向希望在手机或平板上玩 Windows 游戏或使用桌面应用的 Android 玩家、模拟器爱好者以及进阶用户。最新版本支持众多 Snapdragon、MediaTek 及其他 Android 设备，推荐硬件请查看上方的系统要求部分。",
  installTitle: "如何安装和使用 Winlator@Frost",
  installSteps: [
    "在下载页面获取最新的 Winlator@Frost APK，并等待文件保存完成。",
    "在 Android 设备上打开 APK，如果系统提示，请允许从此来源安装。",
    "启动 Winlator@Frost，按照首次设置向导创建与设备匹配的架构、Wine 版本和图形驱动的容器。",
    "将 Windows 游戏或应用复制或安装到容器中，创建快捷方式后启动。请先阅读系统要求和更新日志，如有问题可通过 Discord 或电子邮件反馈。",
  ],
  changelogEyebrow: "最新更新",
  changelogTitle: "最新更新日志与版本说明",
  changelogDesc:
    "最近的 Winlator@Frost 版本及其更新日志直接来自官方发布数据库，因此这里始终显示最新的版本说明。",
  changelogEmpty: "公开发布版本后，版本说明会显示在这里。",
  lastUpdated: "最后更新",
  viewRelease: "查看版本详情",
  releaseNotes: "更新日志",
};

const vi: FrostGuideCopy = {
  aboutEyebrow: "GIỚI THIỆU WINLATOR@FROST",
  aboutTitle: "Winlator@Frost là gì?",
  aboutP1:
    "Winlator@Frost là bản mod Winlator miễn phí được duy trì độc lập, cho phép chạy ứng dụng Windows và game PC trên Android. Dựa trên dự án Winlator chính thức của brunodev85, Frost bổ sung tối ưu hiệu năng, thêm tùy chọn driver đồ họa và âm thanh, cửa hàng game tích hợp và hệ thống container có thể tùy chỉnh.",
  aboutP2:
    "Mỗi bản phát hành đều do Tanakorn Phetsuan tại Thái Lan phát triển và chỉ được công bố trên trang web chính thức này. Dự án được cập nhật thường xuyên với phiên bản Wine mới, cải tiến driver, sửa lỗi và tính năng do cộng đồng yêu cầu; mọi lượt tải đều miễn phí.",
  audienceTitle: "Winlator@Frost dành cho ai?",
  audienceText:
    "Công cụ này dành cho game thủ Android, người yêu thích giả lập và người dùng nâng cao muốn chơi game Windows hoặc dùng ứng dụng máy tính trên điện thoại, máy tính bảng. Bản mới nhất hỗ trợ nhiều thiết bị Snapdragon, MediaTek và các thiết bị Android khác; cấu hình khuyến nghị có trong mục yêu cầu hệ thống ở trên.",
  installTitle: "Cách cài đặt và sử dụng Winlator@Frost",
  installSteps: [
    "Tải APK Winlator@Frost mới nhất từ trang Tải xuống và chờ file lưu xong.",
    "Mở APK trên thiết bị Android và cho phép cài đặt từ nguồn này nếu Android yêu cầu.",
    "Khởi chạy Winlator@Frost, làm theo hướng dẫn thiết lập ban đầu và tạo container với kiến trúc, phiên bản Wine và driver đồ họa phù hợp với thiết bị.",
    "Sao chép hoặc cài game, ứng dụng Windows vào container, tạo lối tắt rồi khởi chạy. Hãy đọc yêu cầu và nhật ký thay đổi trước, sau đó báo lỗi qua Discord hoặc email.",
  ],
  changelogEyebrow: "CẬP NHẬT MỚI",
  changelogTitle: "Nhật ký thay đổi và ghi chú phiên bản mới nhất",
  changelogDesc:
    "Các bản phát hành Winlator@Frost gần đây và nhật ký thay đổi được lấy trực tiếp từ cơ sở dữ liệu phát hành chính thức, nên trang này luôn hiển thị ghi chú phiên bản mới nhất.",
  changelogEmpty:
    "Ghi chú phát hành sẽ xuất hiện ở đây ngay khi có bản build công khai.",
  lastUpdated: "Cập nhật lần cuối",
  viewRelease: "Xem chi tiết bản phát hành",
  releaseNotes: "Nhật ký thay đổi",
};

const th: FrostGuideCopy = {
  aboutEyebrow: "เกี่ยวกับ WINLATOR@FROST",
  aboutTitle: "Winlator@Frost คืออะไร?",
  aboutP1:
    "Winlator@Frost คือม็อด Winlator ฟรีที่ดูแลอย่างอิสระ ช่วยให้คุณรันแอป Windows และเกม PC บน Android ได้ พัฒนาต่อยอดจากโปรเจกต์ Winlator ทางการของ brunodev85 โดยเพิ่มการปรับแต่งประสิทธิภาพ ตัวเลือกไดรเวอร์กราฟิกและเสียงเพิ่มเติม ร้านเกมในตัว และระบบคอนเทนเนอร์ที่ปรับแต่งได้",
  aboutP2:
    "ทุกเวอร์ชันพัฒนาโดย Tanakorn Phetsuan ในประเทศไทย และเผยแพร่เฉพาะบนเว็บไซต์ทางการนี้เท่านั้น โปรเจกต์ได้รับการอัปเดตอย่างต่อเนื่องด้วย Wine เวอร์ชันใหม่ การปรับปรุงไดรเวอร์ การแก้บั๊ก และฟีเจอร์ที่ชุมชนขอ และทุกการดาวน์โหลดยังคงฟรี",
  audienceTitle: "Winlator@Frost เหมาะกับใคร?",
  audienceText:
    "เหมาะสำหรับเกมเมอร์ Android ผู้ที่ชื่นชอบการจำลองระบบ และผู้ใช้ขั้นสูงที่ต้องการเล่นเกม Windows หรือใช้งานแอปเดสก์ท็อปบนโทรศัพท์หรือแท็บเล็ต เวอร์ชันล่าสุดรองรับอุปกรณ์ Snapdragon, MediaTek และ Android อื่น ๆ มากมาย ดูฮาร์ดแวร์ที่แนะนำได้ในส่วนความต้องการของระบบด้านบน",
  installTitle: "วิธีติดตั้งและใช้งาน Winlator@Frost",
  installSteps: [
    "ดาวน์โหลด APK Winlator@Frost ล่าสุดจากหน้าดาวน์โหลด และรอให้บันทึกไฟล์เสร็จสมบูรณ์",
    "เปิด APK บนอุปกรณ์ Android แล้วอนุญาตให้ติดตั้งจากแหล่งนี้หาก Android ถาม",
    "เปิด Winlator@Frost ทำตามขั้นตอนตั้งค่าครั้งแรก และสร้างคอนเทนเนอร์ด้วยสถาปัตยกรรม เวอร์ชัน Wine และไดรเวอร์กราฟิกที่เหมาะกับอุปกรณ์ของคุณ",
    "คัดลอกหรือติดตั้งเกมหรือแอป Windows ลงในคอนเทนเนอร์ สร้างทางลัดแล้วเปิดใช้งาน อ่านข้อกำหนดและบันทึกการเปลี่ยนแปลงก่อน จากนั้นรายงานปัญหาผ่าน Discord หรืออีเมล",
  ],
  changelogEyebrow: "อัปเดตล่าสุด",
  changelogTitle: "บันทึกการเปลี่ยนแปลงและหมายเหตุเวอร์ชันล่าสุด",
  changelogDesc:
    "เวอร์ชัน Winlator@Frost ล่าสุดและบันทึกการเปลี่ยนแปลงดึงมาจากฐานข้อมูลการเผยแพร่ทางการโดยตรง หน้านี้จึงแสดงหมายเหตุเวอร์ชันล่าสุดเสมอ",
  changelogEmpty: "หมายเหตุการเผยแพร่จะแสดงที่นี่ทันทีที่มีบิลด์สาธารณะ",
  lastUpdated: "อัปเดตล่าสุด",
  viewRelease: "ดูรายละเอียดเวอร์ชัน",
  releaseNotes: "บันทึกการเปลี่ยนแปลง",
};

const id: FrostGuideCopy = {
  aboutEyebrow: "TENTANG WINLATOR@FROST",
  aboutTitle: "Apa itu Winlator@Frost?",
  aboutP1:
    "Winlator@Frost adalah mod Winlator gratis yang dikelola secara independen dan memungkinkan Anda menjalankan aplikasi Windows serta game PC di Android. Dibangun dari proyek Winlator resmi oleh brunodev85, Frost menambahkan optimasi performa, opsi driver grafis dan suara tambahan, toko game bawaan, serta sistem kontainer yang dapat disesuaikan.",
  aboutP2:
    "Setiap rilis dikembangkan oleh Tanakorn Phetsuan di Thailand dan hanya diterbitkan di situs resmi ini. Proyek ini diperbarui secara aktif dengan versi Wine baru, peningkatan driver, perbaikan bug, dan fitur permintaan komunitas, serta semua unduhan tetap gratis.",
  audienceTitle: "Untuk siapa Winlator@Frost?",
  audienceText:
    "Ditujukan bagi gamer Android, penggemar emulasi, dan pengguna mahir yang ingin memainkan game Windows atau menjalankan aplikasi desktop di ponsel maupun tablet. Versi terbaru mendukung banyak perangkat Snapdragon, MediaTek, dan Android lainnya; perangkat keras yang disarankan tercantum di bagian persyaratan sistem di atas.",
  installTitle: "Cara memasang dan menggunakan Winlator@Frost",
  installSteps: [
    "Unduh APK Winlator@Frost terbaru dari halaman Unduhan dan tunggu hingga file selesai disimpan.",
    "Buka APK di perangkat Android dan izinkan pemasangan dari sumber ini jika Android memintanya.",
    "Jalankan Winlator@Frost, ikuti pengaturan awal, dan buat kontainer dengan arsitektur, versi Wine, serta driver grafis yang sesuai dengan perangkat Anda.",
    "Salin atau pasang game atau aplikasi Windows ke dalam kontainer, buat pintasan, lalu jalankan. Baca persyaratan dan changelog terlebih dahulu, lalu laporkan masalah melalui Discord atau email.",
  ],
  changelogEyebrow: "PEMBARUAN TERBARU",
  changelogTitle: "Changelog dan catatan versi terbaru",
  changelogDesc:
    "Rilis Winlator@Frost terbaru dan changelog-nya diambil langsung dari basis data rilis resmi, sehingga halaman ini selalu menampilkan catatan versi terbaru.",
  changelogEmpty:
    "Catatan rilis akan muncul di sini segera setelah build publik diterbitkan.",
  lastUpdated: "Terakhir diperbarui",
  viewRelease: "Lihat detail rilis",
  releaseNotes: "Changelog",
};

const pt: FrostGuideCopy = {
  aboutEyebrow: "SOBRE O WINLATOR@FROST",
  aboutTitle: "O que é o Winlator@Frost?",
  aboutP1:
    "Winlator@Frost é um mod gratuito do Winlator mantido de forma independente que permite executar aplicativos do Windows e jogos de PC no Android. Baseado no projeto oficial Winlator de brunodev85, o Frost adiciona otimizações de desempenho, opções extras de drivers gráficos e de som, lojas de jogos integradas e um sistema de contêineres personalizável.",
  aboutP2:
    "Cada versão é desenvolvida por Tanakorn Phetsuan na Tailândia e publicada somente neste site oficial. O projeto é atualizado regularmente com novas versões do Wine, melhorias de drivers, correções de bugs e recursos pedidos pela comunidade, e todos os downloads continuam gratuitos.",
  audienceTitle: "Para quem é o Winlator@Frost?",
  audienceText:
    "Foi feito para gamers de Android, entusiastas de emulação e usuários avançados que desejam jogar títulos do Windows ou usar aplicativos de desktop no celular ou tablet. A versão atual suporta muitos dispositivos Snapdragon, MediaTek e outros; o hardware recomendado está na seção de requisitos de sistema acima.",
  installTitle: "Como instalar e usar o Winlator@Frost",
  installSteps: [
    "Baixe o APK mais recente do Winlator@Frost na página de Downloads e aguarde o arquivo terminar de salvar.",
    "Abra o APK no seu dispositivo Android e permita a instalação a partir desta origem se o Android solicitar.",
    "Inicie o Winlator@Frost, siga a configuração inicial e crie um contêiner com a arquitetura, versão do Wine e driver gráfico adequados ao seu dispositivo.",
    "Copie ou instale seu jogo ou aplicativo do Windows no contêiner, crie um atalho e execute-o. Leia primeiro os requisitos e o changelog e depois relate problemas pelo Discord ou por e-mail.",
  ],
  changelogEyebrow: "ATUALIZAÇÕES RECENTES",
  changelogTitle: "Último changelog e notas da versão",
  changelogDesc:
    "As versões recentes do Winlator@Frost e seus changelogs vêm diretamente do banco de dados oficial de lançamentos, por isso esta página sempre mostra as notas mais novas.",
  changelogEmpty:
    "As notas da versão aparecerão aqui assim que uma build pública for publicada.",
  lastUpdated: "Última atualização",
  viewRelease: "Ver detalhes da versão",
  releaseNotes: "Changelog",
};

const ar: FrostGuideCopy = {
  aboutEyebrow: "حول WINLATOR@FROST",
  aboutTitle: "ما هو Winlator@Frost؟",
  aboutP1:
    "Winlator@Frost هو تعديل Winlator مجاني تتم صيانته بشكل مستقل ويتيح لك تشغيل تطبيقات Windows وألعاب الكمبيوتر على Android. بُني على مشروع Winlator الرسمي من brunodev85، ويضيف Frost تحسينات في الأداء وخيارات إضافية لبرامج تشغيل الرسوميات والصوت ومتاجر ألعاب مدمجة ونظام حاويات قابلًا للتخصيص.",
  aboutP2:
    "يطوّر كل إصدار Tanakorn Phetsuan في تايلاند ويُنشر فقط على هذا الموقع الرسمي. يُحدَّث المشروع باستمرار بإصدارات Wine الجديدة وتحسينات برامج التشغيل وإصلاحات الأخطاء والميزات التي يطلبها المجتمع، وتبقى جميع عمليات التنزيل مجانية.",
  audienceTitle: "لمن هذا التطبيق؟",
  audienceText:
    "صُمم للاعبين على Android ومحبي المحاكاة والمستخدمين المتقدمين الذين يريدون تشغيل ألعاب Windows أو تطبيقات سطح المكتب على الهاتف أو الجهاز اللوحي. يدعم الإصدار الأخير العديد من أجهزة Snapdragon وMediaTek وأجهزة Android الأخرى، وتجد العتاد الموصى به في قسم متطلبات النظام أعلاه.",
  installTitle: "كيفية تثبيت Winlator@Frost واستخدامه",
  installSteps: [
    "نزّل أحدث ملف APK لـ Winlator@Frost من صفحة التنزيلات وانتظر حتى يكتمل حفظ الملف.",
    "افتح ملف APK على جهاز Android واسمح بالتثبيت من هذا المصدر إذا طلب Android ذلك.",
    "شغّل Winlator@Frost واتبع إعداد التشغيل الأول وأنشئ حاوية بالبنية وإصدار Wine وبرنامج تشغيل الرسوميات المناسب لجهازك.",
    "انسخ أو ثبّت لعبة أو تطبيق Windows داخل الحاوية، ثم أنشئ اختصارًا وشغّله. اقرأ المتطلبات وسجل التغييرات أولًا، ثم أبلغ عن أي مشكلة عبر Discord أو البريد الإلكتروني.",
  ],
  changelogEyebrow: "أحدث التحديثات",
  changelogTitle: "أحدث سجل تغييرات وملاحظات الإصدارات",
  changelogDesc:
    "تُجلب إصدارات Winlator@Frost الحديثة وسجلات تغييراتها مباشرة من قاعدة بيانات الإصدارات الرسمية، لذا تعرض هذه الصفحة دائمًا أحدث ملاحظات الإصدارات.",
  changelogEmpty: "ستظهر ملاحظات الإصدار هنا فور نشر إصدار عام.",
  lastUpdated: "آخر تحديث",
  viewRelease: "عرض تفاصيل الإصدار",
  releaseNotes: "سجل التغييرات",
};

export const frostGuideCopy: Record<Locale, FrostGuideCopy> = {
  en,
  de,
  fr,
  it,
  es,
  ru,
  tr,
  ko,
  ja,
  zh,
  vi,
  th,
  id,
  pt,
  ar,
};

export function getFrostGuideCopy(locale: string): FrostGuideCopy {
  if (locale in frostGuideCopy) {
    return frostGuideCopy[locale as Locale];
  }
  return frostGuideCopy.en;
}
