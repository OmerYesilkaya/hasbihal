# Değişiklikler

Her sürümde neler değişti. Yeni sürüm çıkarken buraya `## <sürüm>` başlığıyla yazılır; sürüm
sayfasındaki notlar buradan alınır (`.github/workflows/release.yml`). Kurulum için:
[docs/KURULUM.md](docs/KURULUM.md).

## 0.11.0

- Simgeler artık canlı: ayarlar çarkı, zil, panel düğmeleri ve mesajlardaki **Yanıtla**,
  **Düzenle**, **Sil** gibi simgeler üzerine gelince kısaca kıpırdıyor. Mikrofonu kapatıp açınca
  ya da sesli mesajı oynatınca simgesi de bu değişimi gösteriyor. Simgeler kendiliğinden hiç
  oynamaz; işletim sisteminde hareketi azalttıysan hiç kıpırdamaz.

## 0.10.0

- **+1 ver:** sesli sohbette biri güzel bir şey söyleyince ya da yapınca ona +1 verebilirsin.
  Kamerasının ya da paylaşımının üstündeki **+1** düğmesine bas. Konuşan kişiye (ya da son 5
  saniyede konuşana) vermek için **+** tuşuna ya da alttaki **+1** düğmesine basman yeter.
- +1 kutunun altından yükselip kaybolur. Arka arkaya birkaç kişi verirse köşede altın renkli bir
  sayaç çıkar ve verenlerin fotoğraflarını gösterir. +1'ler yalnızca görüşmedekilere gider, hiçbir
  yere kaydedilmez; sohbette de görünmez.
- Hasbihal'in sürümü artık pencerenin başlığında ve Ayarlar → Genel'in en altında yazıyor. Bir
  sorun bildirirken hangi sürümü kullandığını oradan görebilirsin.

## 0.9.0

- **Geri bildirim gönder:** sol alttaki adına ya da fotoğrafına tıklayınca açılan menüde yeni bir
  seçenek var. Bir hata bildir, bir öneride bulun ya da aklındakini yaz; Hasbihal'i birlikte
  geliştirelim. Gönderdiğin GitHub'da herkese açık olarak yayımlanır, ama adın yazmaz. İstersen
  uygulamanın ve işletim sisteminin sürümünü de eklersin, hatayı bulmak kolaylaşır.
- Yeni bir mesaj gelince sohbet bir an yukarı zıplayıp sonra aşağı inmiyor; doğrudan yeni mesaja
  kayıyor.
- Hiçbir oda açık değilken üstteki **Bağlı** yazısı artık üyeler düğmesinin üstüne binmiyor.

## 0.8.0

- **Ekran paylaşımı büyük gelir:** biri ekranını paylaşınca, paylaşım sesli sohbet alanını kendiliğinden
  doldurur; herkes altta küçük bir şeritte durur. Henüz izlemiyorsan büyük alanda **İzle** düğmesi
  çıkar.
- **Sabitle:** bir kameranın ya da paylaşımın üstüne gelip **Sabitle**'ye basarsan o büyük alana geçer.
  **Sabitlemeyi kaldır** ile geri alırsın. Sabitlemeyi yalnızca sen görürsün.
- Kendi paylaşımın artık büyümez ve tam ekran olmaz; küçük bir kutu olarak kalır. Büyük alandaki bir
  kamerayı da çift tıklayıp tam ekran yapabilirsin.
- **Yeni etkinlikler penceresi:** her etkinlik bir davetiye kartı. Solda takvim yaprağı, altta kimlerin
  geldiği ve **Geliyorum / Gelemiyorum** düğmeleri. Diğer tarihler kartın üstünde; birine basınca kart
  o tarihe geçer.
- Odanın başlığındaki etkinlik düğmesi incelip renklendi: sürüyorsa yeşil, bugünse kırmızı, daha
  sonraysa altın renk. Davetliysen ve cevap vermediysen yanında küçük bir nokta çıkar.
- Sesli sohbete girerken çalan ses artık cızırdamıyor.

## 0.7.0

- **Mahrem odalar:** bir odanın sesli sohbetini belirli kişilere ayırabilirsin. Odanın **⋯**
  menüsünden **Mahremiyet…**'i seç, listeyi belirle ve **Mahrem yap**'a bas. Mahrem odalar
  kilitle görünür; yazışma herkese açık kalır.
- Listede olmayanlar sesli sohbete doğrudan giremez, **Kapıyı çal**'a basar. Listedekiler kapı
  sesini duyar; biri **İçeri al** derse o görüşmeye katılırlar.
- Listeyi yalnızca listedekiler değiştirir ya da mahremiyeti kaldırır. Yöneticiler dahil başka
  kimse değiştiremez.

## 0.6.0

- **Kendi kendine güncelleme:** yeni sürüm çıkınca Hasbihal sol tarafta haber verir. **Güncelle**'ye
  bas; indirir, kurar ve yeniden açılır. Sesli sohbetteysen önce sorar. Bu sürümü bir kereliğine
  yine elle kurman gerekiyor; sonrakiler kendiliğinden gelir.
- **Mac'te** Hasbihal'in **Uygulamalar** klasöründe olması gerekir; değilse güncellemeden önce oraya
  taşımayı önerir. Güncellemeden sonra Mac bir kez bilgisayar parolanı isteyebilir: parolanı gir ve
  **Her Zaman İzin Ver**'e bas.
- **Windows'ta** kurulum dosyasının adı artık **Hasbihal-Setup-….exe**.

## 0.5.0

- **Google ile giriş:** parola, kullanıcı adı ve davet bağlantısı yok. **Google ile giriş yap**'a
  bas, hesabını seç, hepsi bu. Adın ve fotoğrafın Google'dan gelir.
- **Zaten hesabın varsa** değişen bir şey yok: hesabın, mesajların ve adın yerinde. Oturumun
  açıksa hiçbir şey yapman gerekmez; değilse bir kez Google ile giriş yap.
- **Yöneticiler** kimlerin katılabileceğini Yönetim → Erişim'de Gmail adresleriyle belirler.
  Listede olmayan biri **Erişim iste**'ye basınca yöneticilere bildirim gider.

## 0.4.0

- **Sesler:** sesli sohbete girince ve çıkınca (sen ya da başkası), mikrofonu ya da sesi kapatıp
  açınca, bildirimlerde ve hatalarda kısa bir ses. Biri seni sohbete çağırınca zil çalar.
  Ayarlar → Sesler'de ses düzeyini ayarla ya da sesleri kapat, zil sesini seç.
- **Mesaj kutusunda tek düğme:** dosya ekle, sesli mesaj kaydet ve emojiler sağdaki ⋯ düğmesinde.
  Seçtiğin emoji imlecin olduğu yere girer.
- **Etkinlikler** her etkinliği bir kez, sıradaki tarihiyle ve nasıl tekrarlandığıyla gösterir;
  sonraki tarihler bir tıkla açılır.
- **Konuşma halkası** konuşur konuşmaz yanar, kamera açıkken de görünür. Sol taraftaki oda
  listesinde, bulunduğun sohbetteki kişilerin fotoğraflarında da çıkar.
- **Paylaşılan ekran** tam ekran açılabilir.
- Pencerelerin başlıkları yeniden doğru boyutta.

## 0.3.0

- **Durumun adının altında.** Sol alttaki adına ya da fotoğrafına tıklayınca bir menü açılır:
  Müsait / Meşgul, profilini düzenle, ayarlar ve çıkış.
- **Mikrofonu dene:** Ayarlar → Ses ve görüntü'de kendini sohbette duyulacağın gibi duyarsın;
  hassasiyeti kulakla ayarlamak için. Kulaklık takmak iyi olur.
- **Kamerayı göster:** aynı yerde, seçili kameradan önizleme.
- **Dil seçimi** artık tek bir açılır liste.
- **Hareket:** açılır pencereler, menüler, ipuçları ve pencereler yumuşakça açılıp kapanır;
  üzerine gelince düğmeler de. Bilgisayarında "hareketi azalt" açıksa hepsi kapalı kalır.

## 0.2.0

- **Ayarlar sayfası:** sol alttaki ⚙ ya da ⌘, (Windows'ta Ctrl+,). Dil (Türkçe / English ya da
  bilgisayarla aynı), bilgisayar açılınca başlatma, mikrofon, kamera ve konuşma ayarları.
- **Oda menüsü:** bir odanın üzerine gelince çıkan "⋯" ile odayı favorilere ekle ya da sessize al;
  yöneticiler odayı buradan silebilir. Favoriler listenin en üstünde durur.
- **Kenar çubuklarını gizle:** oda başlığındaki düğmelerle oda listesini ve üye listesini
  kapatıp sohbete daha çok yer aç.
- **Bütün emojiler:** tepki verirken + ile hepsine ulaş; Türkçe ya da İngilizce ara
  ("kaplumbağa" 🐢).
- **Açılır pencereler** dışına tıklayınca kapanır ve her şeyin üstünde durur. Onay soruları ve
  kısa bildirimler artık uygulamanın kendi görünümünde.
- **Listelerde** satırlar arasında boşluk var.
