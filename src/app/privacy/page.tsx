'use client'

// aftertext.net/privacy — source of truth is u-demiroz/aftertext-web (src/app/privacy/page.tsx).
// Updated 16 Dec 2026 to match what app 1.4.7 / iOS 1.8.2 actually does (docs/PRIVACY_DATA_MAP.md).
// 22 Dec 2026: Meta App Events removed from current versions (Android 1.4.9, iOS 1.8.4; SDK dropped 19 Dec).
// 27 Dec 2026: push notifications disclosed (Firebase Cloud Messaging; asked after the first result from Android 1.4.10 / iOS 1.8.5).
// 29 Dec 2026: Firebase App Check disclosed (Play Integrity / DeviceCheck, monitoring mode from the ~10 Jan 2027 app release).

import Link from 'next/link'
import Image from 'next/image'
import { useState } from 'react'

const LINK = 'style="color:#FF2D78" class="underline"'

const content = {
  en: {
    label: '🇬🇧 English',
    title: 'Privacy Policy',
    updated: 'Last updated: 29 December 2026',
    sections: [
      {
        title: '1. Overview',
        body: `AfterText ("we", "our", or "us") is an entertainment-only AI chat analyzer made by Tulpara. We are committed to protecting your privacy. This policy explains what data we collect, how we use it, who processes it and your rights.`,
      },
      {
        title: '2. Data We Collect',
        items: [
          `<strong>Chat text:</strong> The text you paste, or that is read from your screenshots, is sent through our server (Google Firebase) to Google Gemini to produce your analysis. We do not store or log chat text on our servers.`,
          `<strong>Screenshots:</strong> Screenshots are read on your device with Google ML Kit text recognition. Only if on-device recognition cannot read a screenshot, the image itself is sent to Google Gemini to extract the chat text. Images are not stored or logged.`,
          `<strong>Analysis history:</strong> Stored locally on your device only. You can delete single entries or clear all history in Settings.`,
          `<strong>Account (optional):</strong> You can use AfterText without an account. If you choose Sign in with Google or Apple in Settings, we receive the email address and name of that account (Google Firebase Authentication).`,
          `<strong>Usage data:</strong> Daily counts linked to a random installation ID, not to your name or email: platform, device model, language and region, app version and how often screens and buttons are used. You can turn this off with "Share usage data" in Settings. We also use AppMetrica (Yandex) for app analytics and crash reports. Older app versions (Android before 1.4.9, iOS before 1.8.4) also used Meta App Events; current versions do not include it.`,
          `<strong>Ad data:</strong> Our ad provider, Google AdMob, may collect device identifiers, IP address and device information to show and measure ads. In the EU, UK and Switzerland we ask for your consent first (Google consent form); you can change your choice in Settings › Ad privacy choices.`,
          `<strong>Purchases:</strong> Payments are handled by the App Store or Google Play. RevenueCat processes your purchase history under an anonymous ID so Pro can be unlocked and restored. We never see your payment details.`,
          `<strong>Feedback and reports:</strong> If you send feedback or a safety report, your message and the email address you enter (optional) are delivered to our team.`,
          `<strong>Notifications:</strong> If you allow notifications, Google Firebase Cloud Messaging gives the app a random installation token so we can send occasional reminders (for example, that your free analyses are ready again). The token is not linked to your name, email or chats. You can turn notifications off at any time in your phone's settings.`,
          `<strong>App integrity (newer versions):</strong> To protect our servers from abuse, newer app versions use Google Firebase App Check, which asks Google Play Integrity (Android) or Apple DeviceCheck (iOS) to confirm that requests come from the genuine app. This sends an integrity token and basic device information (such as model and OS version) to Google or Apple. It is not linked to your name, email or chats and is not used for advertising.`,
        ],
      },
      {
        title: '3. How We Use Your Data',
        items: [
          'To provide and improve the AI analysis feature.',
          'To display and measure advertisements via Google AdMob.',
          'To unlock and restore Pro purchases.',
          'To understand usage patterns, fix bugs and crashes.',
          'To answer your feedback and handle safety reports.',
          'To send occasional reminders, only if you allow notifications.',
        ],
      },
      {
        title: '4. Data Sharing',
        body: `We do not sell your personal data. We share data only with the service providers that run the app: Google (Firebase, Gemini, ML Kit, AdMob), Apple (DeviceCheck, newer versions), Yandex (AppMetrica), RevenueCat and Slack (feedback messages only); older app versions also Meta (App Events). We do not use your chats or screenshots to train AI models.`,
      },
      {
        title: "5. Children's Privacy",
        body: 'AfterText is intended for users aged 17 and older. We do not knowingly collect data from children under 17. If you believe a child has provided us with data, please contact us immediately.',
      },
      {
        title: '6. Data Security',
        body: 'Data in transit is encrypted (HTTPS). Chat text and screenshots are processed in real time and are not kept beyond the analysis request.',
      },
      {
        title: '7. Your Rights',
        body: `You can delete your account and the cloud data linked to it at any time in Settings › Delete Account, or as described on our <a href="/delete-account/" ${LINK}>account deletion page</a>. Deleting your account does not cancel a subscription; manage it in your App Store or Google Play account. History is stored on your device and can be deleted in Settings. For any other request about your data, contact us.`,
      },
      {
        title: '8. Entertainment Disclaimer',
        body: 'AfterText is for entertainment purposes only. All AI-generated analysis is fictional and should not be taken as real advice, therapy, or relationship guidance.',
      },
      {
        title: '9. Changes to This Policy',
        body: 'We may update this policy from time to time. Continued use of the app after changes constitutes acceptance of the updated policy.',
      },
      {
        title: '10. Child Safety Standards',
        body: 'AfterText has a zero-tolerance policy for Child Sexual Abuse and Exploitation (CSAE). We strictly prohibit any content or behavior that endangers children, including uploading, sharing, or distributing child sexual abuse material (CSAM), grooming or soliciting minors, or using the app to facilitate harm to children. Users must be 17 or older. Violations will result in immediate account termination and may be reported to law enforcement and the NCMEC. To report a concern: <a href="mailto:hello@tulpara.com" style="color:#FF2D78">hello@tulpara.com</a>',
      },
      {
        title: '11. Contact',
        body: 'Questions? Reach us at <a href="mailto:hello@tulpara.com" class="underline" style="color:#FF2D78">hello@tulpara.com</a>',
      },
    ],
  },
  tr: {
    label: '🇹🇷 Türkçe',
    title: 'Gizlilik Politikası',
    updated: 'Son güncelleme: 29 Aralık 2026',
    sections: [
      {
        title: '1. Genel Bakış',
        body: `AfterText ("biz", "bizim"), Tulpara tarafından geliştirilen, yalnızca eğlence amaçlı bir yapay zeka sohbet analiz uygulamasıdır. Gizliliğinizi korumayı taahhüt ediyoruz. Bu politika, hangi verileri topladığımızı, nasıl kullandığımızı, kimlerin işlediğini ve haklarınızı açıklamaktadır.`,
      },
      {
        title: '2. Topladığımız Veriler',
        items: [
          `<strong>Sohbet metni:</strong> Yapıştırdığınız ya da ekran görüntülerinizden okunan metin, analiz için sunucumuz (Google Firebase) üzerinden Google Gemini'ye gönderilir. Sohbet metnini sunucularımızda saklamaz ve kaydetmeyiz.`,
          `<strong>Ekran görüntüleri:</strong> Ekran görüntüleri cihazınızda Google ML Kit metin tanıma ile okunur. Cihazdaki tanıma bir ekran görüntüsünü okuyamazsa, yalnızca o durumda görselin kendisi sohbet metnini çıkarmak için Google Gemini'ye gönderilir. Görseller saklanmaz ve kaydedilmez.`,
          `<strong>Analiz geçmişi:</strong> Yalnızca cihazınızda saklanır. Ayarlar'dan tek tek ya da tamamen silebilirsiniz.`,
          `<strong>Hesap (isteğe bağlı):</strong> AfterText'i hesap olmadan kullanabilirsiniz. Ayarlar'da Google veya Apple ile giriş yaparsanız o hesabın e-posta adresi ve adı bize iletilir (Google Firebase Authentication).`,
          `<strong>Kullanım verileri:</strong> Adınıza veya e-postanıza değil, rastgele bir kurulum kimliğine bağlı günlük sayılar: platform, cihaz modeli, dil ve bölge, uygulama sürümü, ekran ve düğmelerin ne sıklıkta kullanıldığı. Ayarlar'daki "Share usage data" ile kapatabilirsiniz. Uygulama istatistikleri ve çökme raporları için AppMetrica (Yandex) da kullanılır. Eski uygulama sürümleri (Android 1.4.9 ve iOS 1.8.4 öncesi) Meta App Events de kullanıyordu; güncel sürümlerde yoktur.`,
          `<strong>Reklam verileri:</strong> Reklam sağlayıcımız Google AdMob, reklam göstermek ve ölçmek için cihaz tanımlayıcıları, IP adresi ve cihaz bilgisi toplayabilir. AB, İngiltere ve İsviçre'de önce onayınızı isteriz (Google onay formu); tercihinizi Ayarlar › Ad privacy choices bölümünden değiştirebilirsiniz.`,
          `<strong>Satın almalar:</strong> Ödemeleri App Store veya Google Play alır. RevenueCat, Pro'nun açılıp geri yüklenebilmesi için satın alma geçmişinizi anonim bir kimlikle işler. Ödeme bilgilerinizi hiçbir zaman görmeyiz.`,
          `<strong>Geri bildirim ve bildirimler:</strong> Geri bildirim veya güvenlik bildirimi gönderirseniz mesajınız ve girdiğiniz e-posta adresi (isteğe bağlı) ekibimize iletilir.`,
          `<strong>Bildirimler:</strong> Bildirimlere izin verirseniz Google Firebase Cloud Messaging uygulamaya rastgele bir kurulum anahtarı verir; böylece ara sıra hatırlatma gönderebiliriz (ör. ücretsiz analizlerinizin yeniden hazır olduğu). Bu anahtar adınıza, e-postanıza veya sohbetlerinize bağlanmaz. Bildirimleri istediğiniz an telefonunuzun ayarlarından kapatabilirsiniz.`,
          `<strong>Uygulama bütünlüğü (yeni sürümler):</strong> Sunucularımızı kötüye kullanıma karşı korumak için yeni uygulama sürümleri Google Firebase App Check kullanır; isteklerin gerçek uygulamadan geldiğini Google Play Integrity (Android) veya Apple DeviceCheck (iOS) ile doğrular. Bunun için Google'a veya Apple'a bir bütünlük anahtarı ve temel cihaz bilgisi (model, işletim sistemi sürümü gibi) gider. Bu bilgi adınıza, e-postanıza veya sohbetlerinize bağlanmaz ve reklam için kullanılmaz.`,
        ],
      },
      {
        title: '3. Verilerinizi Nasıl Kullanıyoruz',
        items: [
          'Yapay zeka analiz özelliğini sağlamak ve geliştirmek için.',
          'Google AdMob aracılığıyla reklam göstermek ve ölçmek için.',
          'Pro satın almalarını açmak ve geri yüklemek için.',
          'Kullanım kalıplarını anlamak, hataları ve çökmeleri düzeltmek için.',
          'Geri bildirimlerinizi yanıtlamak ve güvenlik bildirimlerini incelemek için.',
          'Yalnızca bildirimlere izin verdiyseniz ara sıra hatırlatma göndermek için.',
        ],
      },
      {
        title: '4. Veri Paylaşımı',
        body: `Kişisel verilerinizi satmıyoruz. Verileri yalnızca uygulamayı çalıştıran hizmet sağlayıcılarla paylaşırız: Google (Firebase, Gemini, ML Kit, AdMob), Apple (DeviceCheck, yeni sürümler), Yandex (AppMetrica), RevenueCat ve Slack (yalnızca geri bildirim mesajları); eski uygulama sürümlerinde ayrıca Meta (App Events). Sohbetlerinizi veya ekran görüntülerinizi yapay zeka modeli eğitmek için kullanmayız.`,
      },
      {
        title: '5. Çocukların Gizliliği',
        body: 'AfterText, 17 yaş ve üzeri kullanıcılara yöneliktir. 17 yaşın altındaki çocuklardan bilerek veri toplamıyoruz. Bir çocuğun bize veri sağladığını düşünüyorsanız lütfen bize hemen ulaşın.',
      },
      {
        title: '6. Veri Güvenliği',
        body: 'İletim sırasındaki veriler şifrelenir (HTTPS). Sohbet metni ve ekran görüntüleri gerçek zamanlı işlenir ve analiz isteğinin ötesinde saklanmaz.',
      },
      {
        title: '7. Haklarınız',
        body: `Hesabınızı ve ona bağlı bulut verilerini istediğiniz zaman Ayarlar › Delete Account bölümünden ya da <a href="/delete-account/" ${LINK}>hesap silme sayfamızda</a> anlatıldığı şekilde silebilirsiniz. Hesabı silmek aboneliği iptal etmez; aboneliğinizi App Store veya Google Play hesabınızdan yönetin. Geçmiş cihazınızda saklanır ve Ayarlar'dan silinebilir. Verilerinizle ilgili diğer talepleriniz için bize ulaşın.`,
      },
      {
        title: '8. Eğlence Feragatnamesi',
        body: 'AfterText yalnızca eğlence amaçlıdır. Yapay zeka tarafından üretilen tüm analizler kurgusaldır ve gerçek tavsiye, terapi veya ilişki rehberliği olarak yorumlanamaz.',
      },
      {
        title: '9. Politika Değişiklikleri',
        body: 'Bu politikayı zaman zaman güncelleyebiliriz. Değişikliklerden sonra uygulamayı kullanmaya devam etmek, güncellenmiş politikayı kabul ettiğiniz anlamına gelir.',
      },
      {
        title: '10. Çocuk Güvenliği Standartları',
        body: 'AfterText, Çocuk Cinsel İstismarı ve Sömürüsü (CSAE) konusunda sıfır tolerans politikasına sahiptir. Çocukları tehlikeye atan her türlü içerik veya davranışı kesinlikle yasaklarız; buna çocuk cinsel istismar materyali (CSAM) yükleme/paylaşma, küçükleri kandırma veya uygulamayı çocuklara zarar vermek amacıyla kullanma dahildir. Kullanıcıların 17 yaşında veya daha büyük olması gerekmektedir. İhlaller hesabın derhal kapatılmasıyla sonuçlanır ve kolluk kuvvetlerine bildirilebilir. Endişelerinizi bildirmek için: <a href="mailto:hello@tulpara.com" style="color:#FF2D78">hello@tulpara.com</a>',
      },
      {
        title: '11. KVKK Aydınlatma Metni',
        items: [
          `<strong>Veri sorumlusu:</strong> 6698 sayılı Kişisel Verilerin Korunması Kanunu ("KVKK") kapsamında veri sorumlusu Uğur Demiröz'dür (Tulpara Studio). İletişim: <a href="mailto:hello@tulpara.com" ${LINK}>hello@tulpara.com</a>.`,
          `<strong>İşlenen veriler ve amaçlar:</strong> Hangi verilerin hangi amaçla işlendiği yukarıdaki 2. ve 3. bölümlerde yazılıdır. Sohbet metni ve ekran görüntüleri yalnızca istediğiniz analizi üretmek için işlenir ve sunucularımızda saklanmaz.`,
          `<strong>Hukuki sebepler:</strong> Analiz hizmetinin sunulması ve satın almaların açılması, sizinle kurulan sözleşmenin ifası için gereklidir (KVKK m.5/2-c). Hata ve çökme takibi, güvenlik, kötüye kullanımın önlenmesi ve kullanım istatistikleri meşru menfaatimize dayanır (m.5/2-f); kullanım verilerini Ayarlar'daki "Share usage data" ile kapatabilirsiniz. Reklam gösterimi ve ölçümü meşru menfaatimize dayanır; AB, İngiltere ve İsviçre'de Google onay formunda, iPhone'da uygulamalar arası izleme isteminde verdiğiniz izin ayrıca aranır ve bu izni Ayarlar'dan geri alabilirsiniz. Hatırlatma bildirimleri yalnızca telefonunuzun bildirim izni penceresinde izin verdiyseniz gönderilir; izni telefon ayarlarından geri alabilirsiniz.`,
          `<strong>Toplama yöntemi:</strong> Veriler uygulama üzerinden, elektronik ortamda ve otomatik yollarla toplanır.`,
          `<strong>Aktarım ve yurt dışı:</strong> Veriler, 4. bölümde sayılan hizmet sağlayıcılara (Google, Yandex, RevenueCat, Slack; eski sürümlerde Meta) yalnızca yukarıdaki amaçlarla aktarılır. Bu sağlayıcıların sunucuları Türkiye dışında bulunduğundan aktarım yurt dışına yapılır ve KVKK m.9 kapsamında gerçekleştirilir.`,
          `<strong>Haklarınız (KVKK m.11):</strong> Kişisel verilerinizin işlenip işlenmediğini öğrenme, işlenmişse bilgi talep etme, işlenme amacını ve amaca uygun kullanılıp kullanılmadığını öğrenme, yurt içinde veya yurt dışında aktarıldığı üçüncü kişileri bilme, eksik veya yanlış işlenmişse düzeltilmesini, KVKK m.7 şartlarıyla silinmesini veya yok edilmesini ve bu işlemlerin aktarıldığı üçüncü kişilere bildirilmesini isteme, münhasıran otomatik sistemlerle analiz edilmesi sonucu aleyhinize bir sonuç çıkmasına itiraz etme ve kanuna aykırı işleme nedeniyle zarara uğramanız hâlinde zararın giderilmesini talep etme haklarına sahipsiniz.`,
          `<strong>Başvuru:</strong> Taleplerinizi <a href="mailto:hello@tulpara.com" ${LINK}>hello@tulpara.com</a> adresine iletebilirsiniz. Başvurunuz en geç 30 gün içinde ücretsiz olarak sonuçlandırılır (KVKK m.13). Hesabınızı ve bulut verilerinizi uygulamada Ayarlar › Delete Account ile kendiniz de silebilirsiniz.`,
        ],
      },
      {
        title: '12. İletişim',
        body: 'Sorularınız için: <a href="mailto:hello@tulpara.com" class="underline" style="color:#FF2D78">hello@tulpara.com</a>',
      },
    ],
  },
  ru: {
    label: '🇷🇺 Русский',
    title: 'Политика конфиденциальности',
    updated: 'Последнее обновление: 29 декабря 2026',
    sections: [
      {
        title: '1. Обзор',
        body: `AfterText («мы», «нас») — развлекательное приложение для анализа переписок на основе искусственного интеллекта от Tulpara. Мы обязуемся защищать вашу конфиденциальность. Настоящая политика объясняет, какие данные мы собираем, как их используем, кто их обрабатывает и каковы ваши права.`,
      },
      {
        title: '2. Данные, которые мы собираем',
        items: [
          `<strong>Текст переписки:</strong> Текст, который вы вставляете или который распознан на ваших скриншотах, отправляется через наш сервер (Google Firebase) в Google Gemini для анализа. Мы не храним и не записываем текст переписки на наших серверах.`,
          `<strong>Скриншоты:</strong> Скриншоты распознаются на вашем устройстве с помощью Google ML Kit. Только если распознавание на устройстве не смогло прочитать скриншот, само изображение отправляется в Google Gemini, чтобы извлечь текст переписки. Изображения не хранятся и не записываются.`,
          `<strong>История анализов:</strong> Хранится только на вашем устройстве. Вы можете удалить отдельные записи или всю историю в Настройках.`,
          `<strong>Аккаунт (по желанию):</strong> AfterText можно использовать без аккаунта. Если вы входите через Google или Apple в Настройках, мы получаем адрес электронной почты и имя этого аккаунта (Google Firebase Authentication).`,
          `<strong>Данные об использовании:</strong> Ежедневные счётчики, привязанные к случайному идентификатору установки, а не к вашему имени или почте: платформа, модель устройства, язык и регион, версия приложения и частота использования экранов и кнопок. Это можно отключить переключателем «Share usage data» в Настройках. Для статистики и отчётов о сбоях также используется AppMetrica (Яндекс). Старые версии приложения (Android до 1.4.9, iOS до 1.8.4) также использовали Meta App Events; в текущих версиях его нет.`,
          `<strong>Рекламные данные:</strong> Наш рекламный провайдер Google AdMob может собирать идентификаторы устройства, IP-адрес и сведения об устройстве для показа и измерения рекламы. В ЕС, Великобритании и Швейцарии мы сначала запрашиваем ваше согласие (форма согласия Google); изменить выбор можно в Настройках › Ad privacy choices.`,
          `<strong>Покупки:</strong> Платежи обрабатывают App Store или Google Play. RevenueCat обрабатывает историю покупок под анонимным идентификатором, чтобы открыть и восстановить Pro. Мы никогда не видим ваши платёжные данные.`,
          `<strong>Отзывы и жалобы:</strong> Если вы отправляете отзыв или жалобу, ваше сообщение и указанный адрес почты (по желанию) передаются нашей команде.`,
          `<strong>Уведомления:</strong> Если вы разрешите уведомления, Google Firebase Cloud Messaging выдаёт приложению случайный токен установки, чтобы мы могли иногда присылать напоминания (например, что бесплатные анализы снова доступны). Токен не связан с вашим именем, почтой или переписками. Уведомления можно отключить в любой момент в настройках телефона.`,
          `<strong>Целостность приложения (новые версии):</strong> Чтобы защитить наши серверы от злоупотреблений, новые версии приложения используют Google Firebase App Check: он с помощью Google Play Integrity (Android) или Apple DeviceCheck (iOS) подтверждает, что запросы приходят из настоящего приложения. Для этого в Google или Apple передаётся токен целостности и базовые сведения об устройстве (например, модель и версия ОС). Эти данные не связаны с вашим именем, почтой или переписками и не используются для рекламы.`,
        ],
      },
      {
        title: '3. Как мы используем ваши данные',
        items: [
          'Для предоставления и улучшения функции ИИ-анализа.',
          'Для показа и измерения рекламы через Google AdMob.',
          'Для открытия и восстановления покупок Pro.',
          'Для понимания паттернов использования, исправления ошибок и сбоев.',
          'Для ответов на отзывы и рассмотрения жалоб.',
          'Для редких напоминаний, только если вы разрешили уведомления.',
        ],
      },
      {
        title: '4. Передача данных',
        body: `Мы не продаём ваши личные данные. Мы передаём данные только поставщикам услуг, которые обеспечивают работу приложения: Google (Firebase, Gemini, ML Kit, AdMob), Apple (DeviceCheck, новые версии), Яндекс (AppMetrica), RevenueCat и Slack (только сообщения обратной связи); в старых версиях приложения также Meta (App Events). Мы не используем ваши переписки или скриншоты для обучения моделей ИИ.`,
      },
      {
        title: '5. Конфиденциальность детей',
        body: 'AfterText предназначен для пользователей от 17 лет. Мы сознательно не собираем данные детей до 17 лет. Если вы считаете, что ребёнок предоставил нам свои данные, немедленно свяжитесь с нами.',
      },
      {
        title: '6. Безопасность данных',
        body: 'Данные при передаче шифруются (HTTPS). Текст переписки и скриншоты обрабатываются в реальном времени и не хранятся дольше, чем требуется для запроса анализа.',
      },
      {
        title: '7. Ваши права',
        body: `Вы можете в любой момент удалить аккаунт и связанные с ним облачные данные в Настройках › Delete Account или способом, описанным на <a href="/delete-account/" ${LINK}>странице удаления аккаунта</a>. Удаление аккаунта не отменяет подписку; управляйте ею в аккаунте App Store или Google Play. История хранится на устройстве и удаляется в Настройках. По другим вопросам о ваших данных свяжитесь с нами.`,
      },
      {
        title: '8. Развлекательный дисклеймер',
        body: 'AfterText предназначен исключительно для развлечения. Весь анализ, сгенерированный ИИ, является вымышленным и не должен восприниматься как реальный совет, терапия или руководство по отношениям.',
      },
      {
        title: '9. Изменения в политике',
        body: 'Мы можем периодически обновлять эту политику. Продолжение использования приложения после изменений означает принятие обновлённой политики.',
      },
      {
        title: '10. Стандарты защиты детей',
        body: 'AfterText придерживается политики нулевой терпимости к сексуальному насилию и эксплуатации детей (CSAE). Мы строго запрещаем любой контент или поведение, угрожающее детям: загрузку, распространение материалов сексуального насилия над детьми (CSAM), домогательства к несовершеннолетним или использование приложения для причинения вреда детям. Пользователи должны быть не моложе 17 лет. Нарушения влекут немедленную блокировку аккаунта и могут быть переданы в правоохранительные органы. Сообщить о нарушении: <a href="mailto:hello@tulpara.com" style="color:#FF2D78">hello@tulpara.com</a>',
      },
      {
        title: '11. Контакты',
        body: 'Есть вопросы? Напишите нам: <a href="mailto:hello@tulpara.com" class="underline" style="color:#FF2D78">hello@tulpara.com</a>',
      },
    ],
  },
  es: {
    label: '🇪🇸 Español',
    title: 'Política de Privacidad',
    updated: 'Última actualización: 29 de diciembre de 2026',
    sections: [
      {
        title: '1. Resumen',
        body: `AfterText ("nosotros") es una aplicación de análisis de chats por IA, solo para entretenimiento, creada por Tulpara. Estamos comprometidos con la protección de tu privacidad. Esta política explica qué datos recopilamos, cómo los usamos, quién los procesa y tus derechos.`,
      },
      {
        title: '2. Datos que Recopilamos',
        items: [
          `<strong>Texto del chat:</strong> El texto que pegas, o que se lee de tus capturas, se envía a través de nuestro servidor (Google Firebase) a Google Gemini para generar tu análisis. No almacenamos ni registramos el texto del chat en nuestros servidores.`,
          `<strong>Capturas de pantalla:</strong> Las capturas se leen en tu dispositivo con el reconocimiento de texto de Google ML Kit. Solo si el reconocimiento en el dispositivo no puede leer una captura, la imagen se envía a Google Gemini para extraer el texto del chat. Las imágenes no se almacenan ni se registran.`,
          `<strong>Historial de análisis:</strong> Se guarda solo en tu dispositivo. Puedes borrar entradas sueltas o todo el historial en Ajustes.`,
          `<strong>Cuenta (opcional):</strong> Puedes usar AfterText sin cuenta. Si eliges iniciar sesión con Google o Apple en Ajustes, recibimos el correo electrónico y el nombre de esa cuenta (Google Firebase Authentication).`,
          `<strong>Datos de uso:</strong> Recuentos diarios vinculados a un ID de instalación aleatorio, no a tu nombre ni correo: plataforma, modelo de dispositivo, idioma y región, versión de la app y con qué frecuencia se usan pantallas y botones. Puedes desactivarlo con "Share usage data" en Ajustes. También usamos AppMetrica (Yandex) para estadísticas e informes de fallos. Las versiones anteriores de la app (Android antes de 1.4.9, iOS antes de 1.8.4) también usaban Meta App Events; las versiones actuales no lo incluyen.`,
          `<strong>Datos publicitarios:</strong> Nuestro proveedor de anuncios, Google AdMob, puede recopilar identificadores del dispositivo, dirección IP e información del dispositivo para mostrar y medir anuncios. En la UE, el Reino Unido y Suiza pedimos primero tu consentimiento (formulario de consentimiento de Google); puedes cambiar tu elección en Ajustes › Ad privacy choices.`,
          `<strong>Compras:</strong> Los pagos los gestionan App Store o Google Play. RevenueCat procesa tu historial de compras con un ID anónimo para activar y restaurar Pro. Nunca vemos tus datos de pago.`,
          `<strong>Comentarios y reportes:</strong> Si envías un comentario o un reporte de seguridad, tu mensaje y el correo que indiques (opcional) llegan a nuestro equipo.`,
          `<strong>Notificaciones:</strong> Si permites las notificaciones, Google Firebase Cloud Messaging le da a la app un token de instalación aleatorio para que podamos enviarte recordatorios ocasionales (por ejemplo, que tus análisis gratis vuelven a estar listos). El token no está vinculado a tu nombre, correo ni chats. Puedes desactivar las notificaciones cuando quieras en los ajustes del teléfono.`,
          `<strong>Integridad de la app (versiones nuevas):</strong> Para proteger nuestros servidores frente a abusos, las versiones nuevas de la app usan Google Firebase App Check, que pide a Google Play Integrity (Android) o Apple DeviceCheck (iOS) que confirme que las solicitudes vienen de la app original. Para ello se envía a Google o Apple un token de integridad e información básica del dispositivo (como modelo y versión del sistema). No está vinculado a tu nombre, correo ni chats y no se usa para publicidad.`,
        ],
      },
      {
        title: '3. Cómo Usamos tus Datos',
        items: [
          'Para proporcionar y mejorar la función de análisis por IA.',
          'Para mostrar y medir anuncios a través de Google AdMob.',
          'Para activar y restaurar compras de Pro.',
          'Para entender los patrones de uso y corregir errores y fallos.',
          'Para responder a tus comentarios y gestionar reportes de seguridad.',
          'Para enviarte recordatorios ocasionales, solo si permites las notificaciones.',
        ],
      },
      {
        title: '4. Compartición de Datos',
        body: `No vendemos tus datos personales. Solo compartimos datos con los proveedores que hacen funcionar la app: Google (Firebase, Gemini, ML Kit, AdMob), Apple (DeviceCheck, versiones nuevas), Yandex (AppMetrica), RevenueCat y Slack (solo mensajes de comentarios); en versiones anteriores de la app, también Meta (App Events). No usamos tus chats ni tus capturas para entrenar modelos de IA.`,
      },
      {
        title: '5. Privacidad de Menores',
        body: 'AfterText está destinado a usuarios de 17 años o más. No recopilamos datos de menores de 17 años a sabiendas. Si crees que un menor nos ha proporcionado datos, contáctanos de inmediato.',
      },
      {
        title: '6. Seguridad de Datos',
        body: 'Los datos en tránsito están cifrados (HTTPS). El texto del chat y las capturas se procesan en tiempo real y no se conservan más allá de la solicitud de análisis.',
      },
      {
        title: '7. Tus Derechos',
        body: `Puedes eliminar tu cuenta y los datos en la nube vinculados a ella en cualquier momento en Ajustes › Delete Account, o como se explica en nuestra <a href="/delete-account/" ${LINK}>página de eliminación de cuenta</a>. Eliminar la cuenta no cancela una suscripción; gestiónala en tu cuenta de App Store o Google Play. El historial se guarda en tu dispositivo y se puede borrar en Ajustes. Para cualquier otra solicitud sobre tus datos, contáctanos.`,
      },
      {
        title: '8. Aviso de Entretenimiento',
        body: 'AfterText es solo para entretenimiento. Todo análisis generado por IA es ficticio y no debe interpretarse como consejo real, terapia o guía de relaciones.',
      },
      {
        title: '9. Cambios en esta Política',
        body: 'Podemos actualizar esta política ocasionalmente. El uso continuado de la app tras los cambios implica la aceptación de la política actualizada.',
      },
      {
        title: '10. Estándares de Seguridad Infantil',
        body: 'AfterText tiene una política de tolerancia cero ante el Abuso y Explotación Sexual Infantil (CSAE). Prohibimos estrictamente cualquier contenido o comportamiento que ponga en peligro a menores: subir, compartir o distribuir material de abuso sexual infantil (CSAM), acosar o solicitar a menores, o usar la app para causar daño a niños. Los usuarios deben tener 17 años o más. Las infracciones resultarán en el cierre inmediato de la cuenta y pueden ser reportadas a las autoridades. Para reportar una preocupación: <a href="mailto:hello@tulpara.com" style="color:#FF2D78">hello@tulpara.com</a>',
      },
      {
        title: '11. Contacto',
        body: '¿Preguntas? Contáctanos en <a href="mailto:hello@tulpara.com" class="underline" style="color:#FF2D78">hello@tulpara.com</a>',
      },
    ],
  },
}

type Lang = 'en' | 'tr' | 'es' | 'ru'

export default function Privacy() {
  const [lang, setLang] = useState<Lang>('en')
  const c = content[lang]

  return (
    <main
      className="min-h-screen px-6 py-16 max-w-3xl mx-auto"
      style={{ background: '#07000F' }}
    >
      {/* Nav */}
      <div className="flex items-center gap-3 mb-16">
        <Link href="/" className="flex items-center gap-3 group">
          <Image src="/logo.png" alt="AfterText" width={36} height={36} className="rounded-xl" />
          <span className="font-black text-lg tracking-tight text-white/80 group-hover:text-white transition-colors">
            After<span style={{ color: '#FF2D78' }}>Text</span>
          </span>
        </Link>
      </div>

      {/* Language Tabs */}
      <div className="flex gap-2 mb-10 p-1 rounded-2xl w-fit border border-white/10"
        style={{ background: 'rgba(255,255,255,0.04)' }}>
        {(Object.keys(content) as Lang[]).map((l) => (
          <button
            key={l}
            onClick={() => setLang(l)}
            className="px-5 py-2 rounded-xl text-sm font-bold transition-all duration-200"
            style={
              lang === l
                ? {
                    background: 'linear-gradient(135deg, #FF2D78, #9B30FF)',
                    color: '#fff',
                    boxShadow: '0 0 15px rgba(255,45,120,0.4)',
                  }
                : { color: 'rgba(255,255,255,0.4)' }
            }
          >
            {content[l].label}
          </button>
        ))}
      </div>

      {/* Title */}
      <h1 className="text-4xl font-black text-white mb-2">{c.title}</h1>
      <p className="text-white/30 mb-12 text-sm">{c.updated}</p>

      {/* Sections */}
      <div className="space-y-10 text-white/60 leading-relaxed">
        {c.sections.map((s, i) => (
          <section key={i}>
            <h2 className="text-xl font-bold text-white mb-3">{s.title}</h2>
            {'items' in s && s.items ? (
              <ul className="space-y-2 list-disc list-inside">
                {s.items.map((item, j) => (
                  <li key={j} dangerouslySetInnerHTML={{ __html: item }} />
                ))}
              </ul>
            ) : (
              <p dangerouslySetInnerHTML={{ __html: (s as { title: string; body: string }).body }} />
            )}
          </section>
        ))}
      </div>

      <div className="mt-16 pt-8 border-t border-white/5 text-center space-y-3">
        <Link href="/" className="text-white/30 hover:text-white/60 transition-colors text-sm block">
          ← Back to AfterText
        </Link>
        <p className="text-white/20 text-xs">
          Made with ♥ by{' '}
          <a
            href="https://www.tulpara.com"
            target="_blank"
            rel="noopener noreferrer"
            className="hover:text-white/50 transition-colors"
            style={{ color: 'rgba(255,45,120,0.6)' }}
          >
            Tulpara
          </a>
        </p>
      </div>
    </main>
  )
}
