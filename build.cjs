// Génère index.html du site public GeoMaster, en 8 langues.
// Les noms de catégories sont repris tels quels des traductions de l'application
// (/tmp/cats.json), pour que le site et le jeu disent exactement la même chose.
const fs = require('fs');

// ⇩ À compléter quand les comptes existeront. Vide = l'icône n'est pas affichée.
const SOCIAL = {
  youtube: '',
  tiktok: '',
  facebook: '',
};

const STORE = 'https://play.google.com/store/apps/details?id=app.geomaster.quiz';
const SB_URL = 'https://ewomehgasutwvwpsolua.supabase.co';
const SB_KEY = 'sb_publishable_p-mmE8nYM-oa7x31KoG-IA_35AIJ2xX';
const CATS = JSON.parse(fs.readFileSync('/tmp/cats.json', 'utf8'));
const ICONS = ['🚩', '🏛️', '💰', '🗣️', '🗺️', '🛡️', '🗿', '👤', '🏔️', '🍜', '⚔️', '🏴'];

const L = {
  fr: { name: 'Français', dir: 'ltr',
    title: 'Deviens le maître de la géographie',
    sub: '197 pays, 13 catégories et un mode conquête pour colorier ta carte du monde.',
    cta: 'Télécharger sur Google Play', trust: 'Gratuit · Hors-ligne · Sans inscription',
    catsT: 'Douze façons de connaître un pays',
    catsS: 'Des drapeaux aux plats nationaux, en passant par les reliefs et les personnalités.',
    shotsT: 'À quoi ça ressemble',
    c1: 'Une partie en deux minutes', c2: 'Des photos réelles, pas des dessins', c4: 'Ta progression, catégorie par catégorie',
    conqT: 'Conquiers le monde, un pays à la fois',
    conqB: 'Maîtrise les catégories d’un pays et il passe au vert sur ta carte. 197 à conquérir.',
    langT: 'Dans ta langue', langB: 'L’application et ses questions existent en huit langues.',
    modesT: "Six façons d’y jouer",
    modes: [["Défi du jour", "10 questions, les mêmes pour tous, chaque jour."], ["Blitz 60 s", "Le maximum de points en une minute."], ["Défis entre amis", "Envoie un lien : vous avez les mêmes questions."], ["Ligues hebdomadaires", "Six paliers, du Bronze à la Légende."], ["Mode conquête", "Maîtrise un pays et colorie-le sur ta carte."], ["Révision des erreurs", "Tes erreurs reviennent jusqu’à ce qu’elles rentrent."]],
    ctT: "Nous écrire", ctS: "Une question, un bug, une erreur dans une question ? Écris-nous.",
    ctN: "Ton nom", ctE: "Ton adresse e-mail", ctM: "Ton message",
    ctQ: "Pour prouver que tu n’es pas un robot : quelle est la capitale de la France ?", ctB: "Envoyer",
    ctOK: "Message envoyé. Merci !", ctKO: "Envoi impossible. Réessaie plus tard.", ctBad: "Mauvaise réponse à la question.",
    priv: 'Confidentialité', terms: 'Conditions d’utilisation', cred: 'Crédits des images', pick: 'Langue' },
  en: { name: 'English', dir: 'ltr',
    title: 'Become a geography master',
    sub: '197 countries, 13 categories, and a conquest mode that colours in your world map.',
    cta: 'Get it on Google Play', trust: 'Free · Works offline · No sign-up',
    catsT: 'Twelve ways to know a country',
    catsS: 'From flags to national dishes, by way of landscapes and famous faces.',
    shotsT: 'What it looks like',
    c1: 'A game in two minutes', c2: 'Real photographs, not drawings', c4: 'Your progress, category by category',
    conqT: 'Conquer the world, one country at a time',
    conqB: 'Master a country’s categories and it turns green on your map. 197 to conquer.',
    langT: 'In your language', langB: 'The app and its questions exist in eight languages.',
    modesT: "Six ways to play",
    modes: [["Daily challenge", "10 questions, the same for everyone, every day."], ["Blitz 60s", "As many points as you can in one minute."], ["Friend challenges", "Send a link: you both get the same questions."], ["Weekly leagues", "Six tiers, from Bronze to Legend."], ["Conquest mode", "Master a country and colour it in on your map."], ["Mistake review", "Your mistakes come back until they stick."]],
    ctT: "Write to us", ctS: "A question, a bug, a wrong answer somewhere? Tell us.",
    ctN: "Your name", ctE: "Your email address", ctM: "Your message",
    ctQ: "To prove you are not a robot: what is the capital of France?", ctB: "Send",
    ctOK: "Message sent. Thank you!", ctKO: "Could not send. Try again later.", ctBad: "Wrong answer to the question.",
    priv: 'Privacy', terms: 'Terms of use', cred: 'Image credits', pick: 'Language' },
  es: { name: 'Español', dir: 'ltr',
    title: 'Conviértete en un maestro de la geografía',
    sub: '197 países, 13 categorías y un modo conquista para colorear tu mapa del mundo.',
    cta: 'Descargar en Google Play', trust: 'Gratis · Sin conexión · Sin registro',
    catsT: 'Doce formas de conocer un país',
    catsS: 'De las banderas a los platos nacionales, pasando por los relieves y las personalidades.',
    shotsT: 'Así se ve',
    c1: 'Una partida en dos minutos', c2: 'Fotos reales, no dibujos', c4: 'Tu progreso, categoría por categoría',
    conqT: 'Conquista el mundo, país a país',
    conqB: 'Domina las categorías de un país y se vuelve verde en tu mapa. 197 por conquistar.',
    langT: 'En tu idioma', langB: 'La aplicación y sus preguntas existen en ocho idiomas.',
    modesT: "Seis formas de jugar",
    modes: [["Reto diario", "10 preguntas, las mismas para todos, cada día."], ["Blitz 60 s", "El máximo de puntos en un minuto."], ["Retos entre amigos", "Envía un enlace: tenéis las mismas preguntas."], ["Ligas semanales", "Seis niveles, de Bronce a Leyenda."], ["Modo conquista", "Domina un país y coloréalo en tu mapa."], ["Repaso de errores", "Tus errores vuelven hasta que los aciertas."]],
    ctT: "Escríbenos", ctS: "¿Una duda, un fallo, un error en una pregunta? Escríbenos.",
    ctN: "Tu nombre", ctE: "Tu correo electrónico", ctM: "Tu mensaje",
    ctQ: "Para demostrar que no eres un robot: ¿cuál es la capital de Francia?", ctB: "Enviar",
    ctOK: "Mensaje enviado. ¡Gracias!", ctKO: "No se pudo enviar. Inténtalo más tarde.", ctBad: "Respuesta incorrecta.",
    priv: 'Privacidad', terms: 'Condiciones de uso', cred: 'Créditos de las imágenes', pick: 'Idioma' },
  pt: { name: 'Português', dir: 'ltr',
    title: 'Vire um mestre da geografia',
    sub: '197 países, 13 categorias e um modo conquista para colorir o seu mapa-múndi.',
    cta: 'Baixar no Google Play', trust: 'Grátis · Offline · Sem cadastro',
    catsT: 'Doze formas de conhecer um país',
    catsS: 'Das bandeiras aos pratos nacionais, passando pelos relevos e pelas personalidades.',
    shotsT: 'Como é o jogo',
    c1: 'Uma partida em dois minutos', c2: 'Fotos reais, não desenhos', c4: 'O seu progresso, categoria por categoria',
    conqT: 'Conquiste o mundo, um país de cada vez',
    conqB: 'Domine as categorias de um país e ele fica verde no seu mapa. 197 para conquistar.',
    langT: 'No seu idioma', langB: 'O aplicativo e as perguntas existem em oito idiomas.',
    modesT: "Seis formas de jogar",
    modes: [["Desafio do dia", "10 perguntas, as mesmas para todos, todos os dias."], ["Blitz 60 s", "O máximo de pontos em um minuto."], ["Desafios entre amigos", "Envie um link: vocês recebem as mesmas perguntas."], ["Ligas semanais", "Seis níveis, do Bronze à Lenda."], ["Modo conquista", "Domine um país e pinte-o no seu mapa."], ["Revisão de erros", "Seus erros voltam até você acertar."]],
    ctT: "Fale com a gente", ctS: "Uma dúvida, um erro, uma pergunta errada? Escreva para nós.",
    ctN: "Seu nome", ctE: "Seu e-mail", ctM: "Sua mensagem",
    ctQ: "Para provar que você não é um robô: qual é a capital da França?", ctB: "Enviar",
    ctOK: "Mensagem enviada. Obrigado!", ctKO: "Não foi possível enviar. Tente mais tarde.", ctBad: "Resposta incorreta.",
    priv: 'Privacidade', terms: 'Termos de uso', cred: 'Créditos das imagens', pick: 'Idioma' },
  de: { name: 'Deutsch', dir: 'ltr',
    title: 'Werde zum Geografie-Meister',
    sub: '197 Länder, 13 Kategorien und ein Eroberungsmodus, der deine Weltkarte einfärbt.',
    cta: 'Bei Google Play laden', trust: 'Kostenlos · Offline · Ohne Anmeldung',
    catsT: 'Zwölf Wege, ein Land kennenzulernen',
    catsS: 'Von Flaggen bis zu Nationalgerichten, über Landschaften und Persönlichkeiten.',
    shotsT: 'So sieht es aus',
    c1: 'Eine Runde in zwei Minuten', c2: 'Echte Fotos, keine Zeichnungen', c4: 'Dein Fortschritt, Kategorie für Kategorie',
    conqT: 'Erobere die Welt, Land für Land',
    conqB: 'Meistere die Kategorien eines Landes und es wird grün auf deiner Karte. 197 warten.',
    langT: 'In deiner Sprache', langB: 'Die App und ihre Fragen gibt es in acht Sprachen.',
    modesT: "Sechs Arten zu spielen",
    modes: [["Tägliche Challenge", "10 Fragen, für alle dieselben, jeden Tag."], ["Blitz 60 s", "So viele Punkte wie möglich in einer Minute."], ["Freunde herausfordern", "Schick einen Link: ihr bekommt dieselben Fragen."], ["Wöchentliche Ligen", "Sechs Stufen, von Bronze bis Legende."], ["Eroberungsmodus", "Meistere ein Land und färbe es auf deiner Karte ein."], ["Fehler wiederholen", "Deine Fehler kommen wieder, bis sie sitzen."]],
    ctT: "Schreib uns", ctS: "Eine Frage, ein Fehler, eine falsche Antwort? Schreib uns.",
    ctN: "Dein Name", ctE: "Deine E-Mail-Adresse", ctM: "Deine Nachricht",
    ctQ: "Zum Beweis, dass du kein Roboter bist: Wie heißt die Hauptstadt von Frankreich?", ctB: "Senden",
    ctOK: "Nachricht gesendet. Danke!", ctKO: "Senden nicht möglich. Versuch es später.", ctBad: "Falsche Antwort.",
    priv: 'Datenschutz', terms: 'Nutzungsbedingungen', cred: 'Bildnachweise', pick: 'Sprache' },
  it: { name: 'Italiano', dir: 'ltr',
    title: 'Diventa un maestro di geografia',
    sub: '197 paesi, 13 categorie e una modalità conquista che colora la tua mappa del mondo.',
    cta: 'Scarica su Google Play', trust: 'Gratis · Offline · Senza registrazione',
    catsT: 'Dodici modi di conoscere un paese',
    catsS: 'Dalle bandiere ai piatti nazionali, passando per i rilievi e le personalità.',
    shotsT: 'Che aspetto ha',
    c1: 'Una partita in due minuti', c2: 'Foto vere, non disegni', c4: 'I tuoi progressi, categoria per categoria',
    conqT: 'Conquista il mondo, un paese alla volta',
    conqB: 'Padroneggia le categorie di un paese e diventa verde sulla tua mappa. 197 da conquistare.',
    langT: 'Nella tua lingua', langB: 'L’app e le sue domande esistono in otto lingue.',
    modesT: "Sei modi di giocare",
    modes: [["Sfida del giorno", "10 domande, le stesse per tutti, ogni giorno."], ["Blitz 60 s", "Il massimo dei punti in un minuto."], ["Sfide tra amici", "Manda un link: avete le stesse domande."], ["Leghe settimanali", "Sei livelli, da Bronzo a Leggenda."], ["Modalità conquista", "Padroneggia un paese e coloralo sulla tua mappa."], ["Ripasso degli errori", "I tuoi errori tornano finché non li correggi."]],
    ctT: "Scrivici", ctS: "Una domanda, un errore, una risposta sbagliata? Scrivici.",
    ctN: "Il tuo nome", ctE: "La tua email", ctM: "Il tuo messaggio",
    ctQ: "Per dimostrare che non sei un robot: qual è la capitale della Francia?", ctB: "Invia",
    ctOK: "Messaggio inviato. Grazie!", ctKO: "Invio non riuscito. Riprova più tardi.", ctBad: "Risposta sbagliata.",
    priv: 'Privacy', terms: 'Termini d’uso', cred: 'Crediti immagini', pick: 'Lingua' },
  ar: { name: 'العربية', dir: 'rtl',
    title: 'كن خبير الجغرافيا',
    sub: '197 دولة، و13 فئة، ووضع غزو يلوّن خريطة عالمك.',
    cta: 'حمّله من Google Play', trust: 'مجاني · يعمل دون اتصال · بدون تسجيل',
    catsT: 'اثنتا عشرة طريقة للتعرف على بلد',
    catsS: 'من الأعلام إلى الأطباق الوطنية، مرورًا بالتضاريس والشخصيات.',
    shotsT: 'كيف يبدو',
    c1: 'جولة في دقيقتين', c2: 'صور حقيقية، لا رسوم', c4: 'تقدّمك، فئة بفئة',
    conqT: 'اغزُ العالم، دولة تلو الأخرى',
    conqB: 'أتقن فئات دولة فتتحول إلى الأخضر على خريطتك. 197 بانتظارك.',
    langT: 'بلغتك', langB: 'التطبيق وأسئلته متوفران بثماني لغات.',
    modesT: "ست طرق للعب",
    modes: [["تحدي اليوم", "10 أسئلة، نفسها للجميع، كل يوم."], ["بليتز 60 ثانية", "أكبر عدد من النقاط في دقيقة واحدة."], ["تحدّي الأصدقاء", "أرسل رابطًا: تحصلون على الأسئلة نفسها."], ["دوريات أسبوعية", "ستة مستويات، من البرونزي إلى الأسطوري."], ["وضع الغزو", "أتقن دولة فتتلوّن على خريطتك."], ["مراجعة الأخطاء", "أخطاؤك تعود حتى ترسخ."]],
    ctT: "راسلنا", ctS: "سؤال، خلل، أو خطأ في أحد الأسئلة؟ راسلنا.",
    ctN: "اسمك", ctE: "بريدك الإلكتروني", ctM: "رسالتك",
    ctQ: "لإثبات أنك لست روبوتًا: ما عاصمة فرنسا؟", ctB: "إرسال",
    ctOK: "تم إرسال الرسالة. شكرًا!", ctKO: "تعذّر الإرسال. حاول لاحقًا.", ctBad: "إجابة خاطئة.",
    priv: 'الخصوصية', terms: 'شروط الاستخدام', cred: 'حقوق الصور', pick: 'اللغة' },
  zh: { name: '中文', dir: 'ltr',
    title: '成为地理大师',
    sub: '197 个国家、13 个类别，还有点亮世界地图的征服模式。',
    cta: '在 Google Play 下载', trust: '免费 · 离线可玩 · 无需注册',
    catsT: '认识一个国家的十二种方式',
    catsS: '从国旗到国民美食，还有地貌与名人。',
    shotsT: '游戏画面',
    c1: '两分钟一局', c2: '真实照片，而非插画', c4: '分类查看你的进度',
    conqT: '征服世界，一次一个国家',
    conqB: '掌握一个国家的各个类别，它就会在地图上变绿。共 197 个等你征服。',
    langT: '用你的语言', langB: '应用和题目支持八种语言。',
    modesT: "六种玩法",
    modes: [["每日挑战", "10 道题，所有人相同，每天更新。"], ["闪电 60 秒", "一分钟内拿下尽可能多的分数。"], ["好友对战", "发个链接，你们拿到相同的题目。"], ["每周联赛", "六个段位，从青铜到传奇。"], ["征服模式", "掌握一个国家，它就会在地图上点亮。"], ["错题复习", "做错的题会再出现，直到你记住。"]],
    ctT: "联系我们", ctS: "有疑问、发现问题，或题目有误？告诉我们。",
    ctN: "你的名字", ctE: "你的邮箱", ctM: "你的留言",
    ctQ: "请证明你不是机器人：法国的首都是哪里？", ctB: "发送",
    ctOK: "已发送，谢谢！", ctKO: "发送失败，请稍后再试。", ctBad: "回答不正确。",
    priv: '隐私政策', terms: '使用条款', cred: '图片版权', pick: '语言' },
};

const LANGS = Object.keys(L);
const esc = (s) => String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');

const social = Object.entries(SOCIAL).filter(([, v]) => v);
const socialHTML = social.map(([k, v]) =>
  `<a href="${esc(v)}" rel="noopener" aria-label="${k}">${{ youtube: 'YouTube', tiktok: 'TikTok', facebook: 'Facebook' }[k]}</a>`).join('');

const html = `<!doctype html>
<html lang="fr" dir="ltr">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width,initial-scale=1">
<title>GeoMaster — Quiz de géographie</title>
<meta name="description" content="197 pays, 13 catégories, 8 langues. Un quiz de géographie qui vous fait vraiment voyager. Gratuit sur Google Play.">
<link rel="icon" href="img/icon.png">
<meta property="og:title" content="GeoMaster — Quiz de géographie">
<meta property="og:description" content="197 pays, 13 catégories, 8 langues.">
<meta property="og:image" content="img/icon.png">
<link rel="preconnect" href="https://fonts.googleapis.com">
<link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
<link href="https://fonts.googleapis.com/css2?family=Nunito:wght@400;700;900&display=swap" rel="stylesheet">
<style>
:root{
  /* Vert-noir de toile d'atlas, pas un noir teinté : la couleur vient du sujet. */
  --ink:#0E2A22; --ink-soft:#1B3B31;
  --paper:#F5F7F2; --paper-dim:#E7EBE3;
  --green:#46A302; --lime:#58CC02; --gold:#FFC800;
  --slate:#5A6B63; --line:#CFD8CE;
  --wrap:1080px;
}
*{box-sizing:border-box;}
html{scroll-behavior:smooth;}
body{margin:0;background:var(--paper);color:var(--ink);
  font-family:Nunito,-apple-system,Segoe UI,Roboto,Arial,sans-serif;
  font-size:17px;line-height:1.6;-webkit-font-smoothing:antialiased;}
img{max-width:100%;display:block;}
a{color:inherit;}
.wrap{max-width:var(--wrap);margin:0 auto;padding:0 20px;}

/* ---------- en-tête ---------- */
header{position:sticky;top:0;z-index:20;background:rgba(14,42,34,.92);
  backdrop-filter:blur(8px);color:var(--paper);}
.bar{display:flex;align-items:center;gap:12px;height:62px;}
.brand{display:flex;align-items:center;gap:10px;font-weight:900;font-size:19px;letter-spacing:-.02em;text-decoration:none;}
.brand img{width:30px;height:30px;border-radius:8px;}
.bar .sp{flex:1;}
select{font:inherit;font-weight:700;color:var(--paper);background:transparent;
  border:1px solid rgba(245,247,242,.35);border-radius:999px;padding:7px 12px;cursor:pointer;}
select option{color:var(--ink);}

/* ---------- héros ---------- */
.hero{position:relative;background:var(--ink);color:var(--paper);overflow:hidden;}
.hero svg.grid{position:absolute;inset:0;width:100%;height:100%;opacity:.72;}
.hero::after{content:'';position:absolute;inset:0;pointer-events:none;
  background:radial-gradient(70% 90% at 72% 42%, rgba(88,204,2,.16), transparent 62%);}
.hero .wrap{position:relative;display:grid;grid-template-columns:1.15fr .85fr;gap:48px;
  align-items:center;padding-top:72px;padding-bottom:72px;}
h1{font-size:clamp(34px,5.6vw,60px);line-height:1.04;font-weight:900;
  letter-spacing:-.03em;margin:0 0 18px;max-width:14ch;}
.lede{font-size:clamp(17px,2.1vw,21px);color:#C6D6CC;margin:0 0 30px;max-width:46ch;}
.cta{display:inline-block;background:var(--lime);color:#13350B;font-weight:900;font-size:18px;
  text-decoration:none;padding:16px 30px;border-radius:14px;
  box-shadow:0 5px 0 var(--green);transition:transform .12s,box-shadow .12s;}
.cta:hover,.cta:focus-visible{transform:translateY(2px);box-shadow:0 3px 0 var(--green);}
.trust{margin-top:16px;font-size:14px;color:#9FB6A8;}
.shot{border-radius:22px;box-shadow:0 22px 50px rgba(0,0,0,.4);margin-inline:auto;
  max-width:300px;height:520px;object-fit:cover;object-position:top;-webkit-mask-image:linear-gradient(to bottom,#000 72%,transparent);mask-image:linear-gradient(to bottom,#000 72%,transparent);}

/* ---------- sections ---------- */
section{padding:72px 0;}
h2{font-size:clamp(25px,3.4vw,36px);font-weight:900;letter-spacing:-.02em;line-height:1.15;margin:0 0 12px;max-width:20ch;}
.sub{color:var(--slate);margin:0 0 32px;max-width:52ch;}

.chips{display:flex;flex-wrap:wrap;gap:10px;}
.chip{display:inline-flex;align-items:center;gap:8px;background:#fff;border:1px solid var(--line);
  border-radius:999px;padding:9px 17px;font-weight:700;font-size:15px;}
.chip span{font-size:17px;}

.gallery{display:grid;grid-template-columns:repeat(3,1fr);gap:28px;}
.gallery figure{margin:0;}
.gallery img{border-radius:18px;border:1px solid var(--line);height:400px;object-fit:cover;object-position:top;}
.gallery figcaption{margin-top:12px;font-size:15px;color:var(--slate);}

.conquest{background:var(--ink-soft);color:var(--paper);}
.conquest .wrap{display:grid;grid-template-columns:1fr 1fr;gap:48px;align-items:center;}
.conquest h2{max-width:16ch;} .conquest p{color:#C6D6CC;margin:0;}
.conquest img{border-radius:18px;max-width:300px;height:430px;object-fit:cover;object-position:top;
  margin-inline:auto;-webkit-mask-image:linear-gradient(to bottom,#000 72%,transparent);mask-image:linear-gradient(to bottom,#000 72%,transparent);}

.modes{display:grid;grid-template-columns:repeat(3,1fr);gap:30px 36px;}
.mode h3{font-size:19px;font-weight:900;margin:0 0 5px;letter-spacing:-.01em;}
.mode p{margin:0;color:var(--slate);font-size:15.5px;}
.mode{border-top:2px solid var(--green);padding-top:14px;}

form{max-width:470px;display:grid;gap:14px;}
label.f{font-weight:700;font-size:15px;display:grid;gap:6px;}
input,textarea{font:inherit;padding:12px 14px;border:1px solid var(--line);border-radius:11px;
  background:#fff;color:var(--ink);width:100%;}
input:focus-visible,textarea:focus-visible{outline:2px solid var(--green);outline-offset:1px;}
textarea{min-height:120px;resize:vertical;}
.hp{position:absolute;left:-9999px;opacity:0;height:0;overflow:hidden;}
[dir=rtl] .hp{left:auto;right:-9999px;}
button.send{font:inherit;font-weight:900;font-size:17px;color:#13350B;background:var(--lime);
  border:0;border-radius:12px;padding:14px 28px;cursor:pointer;box-shadow:0 4px 0 var(--green);justify-self:start;}
button.send:hover{transform:translateY(2px);box-shadow:0 2px 0 var(--green);}
button.send[disabled]{opacity:.55;cursor:default;transform:none;}
.note{font-size:15px;font-weight:700;min-height:22px;}
.note.ok{color:var(--green);} .note.ko{color:#C0392B;}

.langs{display:flex;flex-wrap:wrap;gap:10px;}
.langs b{font-weight:700;font-size:15px;color:var(--ink);background:#fff;
  border:1px solid var(--line);border-radius:10px;padding:8px 15px;}

footer{background:var(--ink);color:#9FB6A8;padding:44px 0;font-size:15px;}
footer a{color:var(--paper);text-decoration:none;border-bottom:1px solid rgba(245,247,242,.25);padding-bottom:1px;}
footer a:hover{border-bottom-color:var(--lime);}
.foot{display:flex;flex-wrap:wrap;gap:14px 26px;align-items:center;}
.foot .sp{flex:1;}
.copy{margin-top:22px;font-size:13.5px;color:#73897C;}

[dir=rtl] h1,[dir=rtl] .lede,[dir=rtl] .sub,[dir=rtl] h2{margin-inline:0;}
/* masquage visuel sans décalage : left:-9999px crée un débordement en RTL */
.sr{position:absolute;width:1px;height:1px;margin:-1px;padding:0;overflow:hidden;
  clip:rect(0 0 0 0);white-space:nowrap;border:0;}

@media (max-width:860px){
  .hero .wrap,.conquest .wrap{grid-template-columns:1fr;gap:34px;}
  .hero .wrap{padding-top:52px;padding-bottom:56px;}
  h1{max-width:100%;}
  .gallery{grid-template-columns:1fr;gap:34px;max-width:330px;margin-inline:auto;}
  .modes{grid-template-columns:1fr;gap:26px;}
  .cta{display:block;width:100%;text-align:center;}
  section{padding:56px 0;}
}
@media (prefers-reduced-motion:reduce){*{transition:none!important;scroll-behavior:auto;}}
</style>
</head>
<body>

<header>
  <div class="wrap bar">
    <a class="brand" href="#top"><img src="img/icon.png" alt=""><span>GeoMaster</span></a>
    <div class="sp"></div>
    <label class="sr" for="lang" id="t-pick">Langue</label>
    <select id="lang">${LANGS.map(c => `<option value="${c}">${esc(L[c].name)}</option>`).join('')}</select>
  </div>
</header>

<main id="top">
  <div class="hero">
    <!-- Méridiens et parallèles : le seul geste graphique fort de la page. -->
    <svg class="grid" viewBox="0 0 1200 600" preserveAspectRatio="none" aria-hidden="true">
      <g fill="none" stroke="#58CC02" stroke-width="1.4" vector-effect="non-scaling-stroke">
        ${[...Array(13)].map((_, i) => `<line x1="${i * 100}" y1="0" x2="${i * 100}" y2="600" opacity=".5"/>`).join('')}
        ${[...Array(7)].map((_, i) => `<path d="M0 ${i * 100} Q600 ${i * 100 - 44} 1200 ${i * 100}" opacity=".62"/>`).join('')}
        <circle cx="600" cy="300" r="250" opacity=".7"/><circle cx="600" cy="300" r="160" opacity=".5"/>
      </g>
    </svg>
    <div class="wrap">
      <div>
        <h1 id="t-title">${esc(L.fr.title)}</h1>
        <p class="lede" id="t-sub">${esc(L.fr.sub)}</p>
        <a class="cta" id="t-cta" href="${STORE}" rel="noopener">${esc(L.fr.cta)}</a>
        <p class="trust" id="t-trust">${esc(L.fr.trust)}</p>
      </div>
      <img class="shot" id="s0" src="img/fr-1.webp" width="540" height="1080" alt="">
    </div>
  </div>

  <section>
    <div class="wrap">
      <h2 id="t-catsT">${esc(L.fr.catsT)}</h2>
      <p class="sub" id="t-catsS">${esc(L.fr.catsS)}</p>
      <div class="chips" id="chips"></div>
    </div>
  </section>

  <section style="background:var(--paper-dim);">
    <div class="wrap">
      <h2 id="t-modesT">${esc(L.fr.modesT)}</h2>
      <div class="modes" id="modes"></div>
    </div>
  </section>

  <section>
    <div class="wrap">
      <h2 id="t-shotsT">${esc(L.fr.shotsT)}</h2>
      <div class="gallery">
        <figure><img id="s1" src="img/fr-1.webp" width="540" height="1080" alt="" loading="lazy"><figcaption id="t-c1">${esc(L.fr.c1)}</figcaption></figure>
        <figure><img id="s2" src="img/fr-2.webp" width="540" height="1080" alt="" loading="lazy"><figcaption id="t-c2">${esc(L.fr.c2)}</figcaption></figure>
        <figure><img id="s4" src="img/fr-4.webp" width="540" height="1080" alt="" loading="lazy"><figcaption id="t-c4">${esc(L.fr.c4)}</figcaption></figure>
      </div>
    </div>
  </section>

  <section class="conquest">
    <div class="wrap">
      <div>
        <h2 id="t-conqT">${esc(L.fr.conqT)}</h2>
        <p id="t-conqB">${esc(L.fr.conqB)}</p>
      </div>
      <img id="s3" src="img/fr-3.webp" width="540" height="1080" alt="" loading="lazy">
    </div>
  </section>

  <section>
    <div class="wrap">
      <h2 id="t-langT">${esc(L.fr.langT)}</h2>
      <p class="sub" id="t-langB">${esc(L.fr.langB)}</p>
      <div class="langs">${LANGS.map(c => '<b>' + esc(L[c].name) + '</b>').join('')}</div>
    </div>
  </section>
  <section style="background:var(--paper-dim);">
    <div class="wrap">
      <h2 id="t-ctT">${esc(L.fr.ctT)}</h2>
      <p class="sub" id="t-ctS">${esc(L.fr.ctS)}</p>
      <form id="contact" novalidate>
        <label class="f"><span id="t-ctN">${esc(L.fr.ctN)}</span><input name="name" maxlength="80" required></label>
        <label class="f"><span id="t-ctE">${esc(L.fr.ctE)}</span><input name="email" type="email" maxlength="160" required></label>
        <label class="f"><span id="t-ctM">${esc(L.fr.ctM)}</span><textarea name="body" maxlength="4000" required></textarea></label>
        <label class="f"><span id="t-ctQ">${esc(L.fr.ctQ)}</span><input name="human" maxlength="40" autocomplete="off" required></label>
        <div class="hp" aria-hidden="true"><label>Website<input name="website" tabindex="-1" autocomplete="off"></label></div>
        <button class="send" type="submit" id="t-ctB">${esc(L.fr.ctB)}</button>
        <p class="note" id="note" role="status" aria-live="polite"></p>
      </form>
    </div>
  </section>
</main>

<footer>
  <div class="wrap">
    <div class="foot">
      <a href="privacy.html" id="t-priv">${esc(L.fr.priv)}</a>
      <a href="terms.html" id="t-terms">${esc(L.fr.terms)}</a>
      <a href="credits.html" id="t-cred">${esc(L.fr.cred)}</a>
      <div class="sp"></div>
      ${socialHTML}
    </div>
    <p class="copy">© 2026 GeoMaster Apps</p>
  </div>
</footer>

<script>
const L = ${JSON.stringify(L)};
const CATS = ${JSON.stringify(CATS)};
const ICONS = ${JSON.stringify(ICONS)};
const KEYS = ['title','sub','cta','trust','catsT','catsS','modesT','shotsT','c1','c2','c4','conqT','conqB','langT','langB','priv','terms','cred','pick','ctT','ctS','ctN','ctE','ctM','ctQ','ctB'];
const SB_URL = 'https://ewomehgasutwvwpsolua.supabase.co';
const SB_KEY = 'sb_publishable_p-mmE8nYM-oa7x31KoG-IA_35AIJ2xX';
const ANSWERS = ['paris','parís','باريس','巴黎'];
let LANG = 'fr';

function apply(code){
  const d = L[code] || L.fr;
  document.documentElement.lang = code;
  document.documentElement.dir = d.dir;
  for (const k of KEYS){ const el = document.getElementById('t-' + k); if (el) el.textContent = d[k]; }
  for (const i of [0,1,2,3,4]){ const el = document.getElementById('s' + i); if (el) el.src = 'img/' + code + '-' + (i || 1) + '.webp'; }
  document.getElementById('chips').innerHTML = CATS[code].map((n,i) =>
    '<div class="chip"><span>' + ICONS[i] + '</span>' + n.replace(/[<>&]/g,'') + '</div>').join('');
  document.getElementById('modes').innerHTML = d.modes.map(m =>
    '<div class="mode"><h3></h3><p></p></div>').join('');
  [...document.querySelectorAll('#modes .mode')].forEach((el,i) => {
    el.querySelector('h3').textContent = d.modes[i][0];
    el.querySelector('p').textContent = d.modes[i][1];
  });
  LANG = code;
  document.getElementById('lang').value = code;
  try { localStorage.setItem('gm_site_lang', code); } catch(e){}
}

const saved = (() => { try { return localStorage.getItem('gm_site_lang'); } catch(e){ return null; } })();
const guess = (navigator.languages || [navigator.language || 'fr'])
  .map(l => String(l).slice(0,2).toLowerCase()).find(l => L[l]);
apply(saved && L[saved] ? saved : (guess || 'fr'));
document.getElementById('lang').addEventListener('change', e => apply(e.target.value));

// Formulaire de contact : le site est statique, on écrit directement dans la base.
// Deux garde-fous contre les robots : un champ piège invisible et une question.
document.getElementById('contact').addEventListener('submit', async (e) => {
  e.preventDefault();
  const f = e.target, d = L[LANG] || L.fr, note = document.getElementById('note');
  const val = (n) => (f.elements[n].value || '').trim();
  note.className = 'note';
  if (val('website')) return;                                   // robot : on ne dit rien
  const a = val('human').toLowerCase().replace(/[^\\p{L}]/gu, '');
  if (!ANSWERS.some(x => a === x.toLowerCase().replace(/[^\\p{L}]/gu, ''))) {
    note.textContent = d.ctBad; note.classList.add('ko'); return;
  }
  const btn = f.querySelector('button'); btn.disabled = true;
  try {
    const r = await fetch(SB_URL + '/rest/v1/messages', {
      method: 'POST',
      headers: { apikey: SB_KEY, 'Content-Type': 'application/json', Prefer: 'return=minimal' },
      body: JSON.stringify([{ name: val('name'), email: val('email'), body: val('body'), lang: LANG }]),
    });
    if (!r.ok) throw new Error(r.status);
    note.textContent = d.ctOK; note.classList.add('ok'); f.reset();
  } catch (err) {
    note.textContent = d.ctKO; note.classList.add('ko');
  } finally { btn.disabled = false; }
});
</script>
</body>
</html>
`;

fs.writeFileSync('index.html', html);
console.log('index.html écrit ·', (html.length / 1024).toFixed(0), 'Ko ·', LANGS.length, 'langues');
if (!social.length) console.log('réseaux sociaux : aucun lien renseigné (bloc SOCIAL en haut du fichier)');
