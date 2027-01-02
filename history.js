// Historia odcinków i rejestr tematów
const PODCAST_HISTORY = [
  {
    "episode": 1,
    "topic": "Sztuka słuchania się w związku",
    "date": "2026-10-26T05:27:24.306497",
    "duration_sec": 157.3,
    "duration_min": 2.62,
    "video_file": "podcast_ep1_20261026_052551.mp4",
    "thumbnail_file": "thumb_ep1_20261026_052551.jpg",
    "platform": "Local"
  },
  {
    "episode": 2,
    "topic": "Sekrety budowania intymności po latach razem",
    "date": "2026-10-29T02:42:41.502722",
    "duration_sec": 151.9,
    "duration_min": 2.53,
    "video_file": "podcast_ep2_20261029_024135.mp4",
    "thumbnail_file": "thumb_ep2_20261029_024135.jpg",
    "platform": "Facebook"
  },
  {
    "episode": 3,
    "topic": "Granice w miłości: jak powiedzieć 'nie', by wzmocnić 'tak'",
    "date": "2026-10-29T07:55:40.562308",
    "duration_sec": 1166.75,
    "duration_min": 19.45,
    "video_file": "podcast_ep3_20261029_074410.mp4",
    "thumbnail_file": "thumb_ep3_20261029_074410.jpg",
    "platform": "Facebook"
  },
  {
    "episode": 4,
    "topic": "Jak pielęgnować czułość, gdy codzienność przygniata?",
    "date": "2026-10-30T08:10:43.943289",
    "duration_sec": 1289.56,
    "duration_min": 21.49,
    "video_file": "podcast_ep4_20261030_075109.mp4",
    "thumbnail_file": "thumb_ep4_20261030_075109.jpg",
    "platform": "Facebook"
  },
  {
    "episode": 5,
    "topic": "Sztuka odpuszczania: Kiedy miłość wymaga lekkości?",
    "date": "2026-10-31T07:57:55.597505",
    "duration_sec": 1235.6,
    "duration_min": 20.59,
    "video_file": "podcast_ep5_20261031_073855.mp4",
    "thumbnail_file": "thumb_ep5_20261031_073855.jpg",
    "platform": "Facebook"
  },
  {
    "episode": 6,
    "topic": "Kiedy zranienia sięgają głęboko: sztuka prawdziwego pojednania",
    "date": "2026-11-01T08:39:35.867312",
    "duration_sec": 1334.56,
    "duration_min": 22.24,
    "video_file": "podcast_ep6_20261101_081846.mp4",
    "thumbnail_file": "thumb_ep6_20261101_081846.jpg",
    "platform": "Facebook"
  },
  {
    "episode": 7,
    "topic": "Sztuka tworzenia wspólnej przyszłości: Jak marzyć razem, gdy życie niesie niespodzianki?",
    "date": "2026-11-02T08:43:32.490788",
    "duration_sec": 1305.54,
    "duration_min": 21.76,
    "video_file": "podcast_ep7_20261102_083122.mp4",
    "thumbnail_file": "thumb_ep7_20261102_083122.jpg",
    "platform": "Facebook"
  },
  {
    "episode": 8,
    "topic": "Rozmowa, która nie rani: jak mówić prawdę z czułością",
    "date": "2026-11-03T09:01:07.301299",
    "duration_sec": 1247.22,
    "duration_min": 20.79,
    "video_file": "podcast_ep8_20261103_084500.mp4",
    "thumbnail_file": "thumb_ep8_20261103_084500.jpg",
    "platform": "Facebook"
  },
  {
    "episode": 9,
    "topic": "Sztuka prośby w miłości: jak poprosić, by być wysłuchanym",
    "date": "2026-11-04T08:33:12.573416",
    "duration_sec": 1243.23,
    "duration_min": 20.72,
    "video_file": "podcast_ep9_20261104_081359.mp4",
    "thumbnail_file": "thumb_ep9_20261104_081359.jpg",
    "platform": "Facebook"
  },
  {
    "episode": 10,
    "topic": "Sztuka naprawiania rozmów: gdy w złości rośnie dystans",
    "date": "2026-11-05T08:53:51.754942",
    "duration_sec": 1284.52,
    "duration_min": 21.41,
    "video_file": "podcast_ep10_20261105_084008.mp4",
    "thumbnail_file": "thumb_ep10_20261105_084008.jpg",
    "platform": "Facebook"
  },
  {
    "episode": 11,
    "topic": "Sztuka wdzięczności w związku: jak mówić „dziękuję” tak, by budować bliskość",
    "date": "2026-11-06T09:31:51.755101",
    "duration_sec": 1351.71,
    "duration_min": 22.53,
    "video_file": "podcast_ep11_20261106_091128.mp4",
    "thumbnail_file": "thumb_ep11_20261106_091128.jpg",
    "platform": "Facebook"
  },
  {
    "episode": 12,
    "topic": "Sztuka naprawiania bliskości, gdy przychodzi dystans",
    "date": "2026-11-07T08:07:52.177092",
    "duration_sec": 1268.46,
    "duration_min": 21.14,
    "video_file": "podcast_ep12_20261107_075519.mp4",
    "thumbnail_file": "thumb_ep12_20261107_075519.jpg",
    "platform": "Facebook"
  },
  {
    "episode": 13,
    "topic": "Sztuka czułego negocjowania: jak rozmawiać, gdy oboje macie rację",
    "date": "2026-11-08T08:33:57.560894",
    "duration_sec": 1302.88,
    "duration_min": 21.71,
    "video_file": "podcast_ep13_20261108_081238.mp4",
    "thumbnail_file": "thumb_ep13_20261108_081238.jpg",
    "platform": "Facebook"
  },
  {
    "episode": 14,
    "topic": "Jak wracać do siebie po trudnej rozmowie: regulacja emocji w związku",
    "date": "2026-11-09T09:07:19.519718",
    "duration_sec": 1306.84,
    "duration_min": 21.78,
    "video_file": "podcast_ep14_20261109_084803.mp4",
    "thumbnail_file": "thumb_ep14_20261109_084803.jpg",
    "platform": "Facebook"
  },
  {
    "episode": 15,
    "topic": "Miłość bez utraty siebie: jak stawiać granice czułością",
    "date": "2026-11-10T09:16:17.096665",
    "duration_sec": 1287.25,
    "duration_min": 21.45,
    "video_file": "podcast_ep15_20261110_090053.mp4",
    "thumbnail_file": "thumb_ep15_20261110_090053.jpg",
    "platform": "Facebook"
  },
  {
    "episode": 16,
    "topic": "Sztuka odpoczywania razem: jak budować bliskość bez presji",
    "date": "2026-11-11T08:53:16.023450",
    "duration_sec": 1259.0,
    "duration_min": 20.98,
    "video_file": "podcast_ep16_20261111_083252.mp4",
    "thumbnail_file": "thumb_ep16_20261111_083252.jpg",
    "platform": "Facebook"
  },
  {
    "episode": 17,
    "topic": "Sztuka bliskości po zawieszeniu: jak wracać do siebie, gdy nie wiadomo, od czego zacząć",
    "date": "2026-11-12T09:13:58.144201",
    "duration_sec": 1225.81,
    "duration_min": 20.43,
    "video_file": "podcast_ep17_20261112_085514.mp4",
    "thumbnail_file": "thumb_ep17_20261112_085514.jpg",
    "platform": "Facebook"
  },
  {
    "episode": 18,
    "topic": "Sztuka miękkich powrotów: jak naprawiać więź po drobnych pęknięciach",
    "date": "2026-11-13T09:11:43.920257",
    "duration_sec": 1305.47,
    "duration_min": 21.76,
    "video_file": "podcast_ep18_20261113_085144.mp4",
    "thumbnail_file": "thumb_ep18_20261113_085144.jpg",
    "platform": "Facebook"
  },
  {
    "episode": 19,
    "topic": "Sztuka bezpieczeństwa: jak budować związek, w którym chce się wracać",
    "date": "2026-11-14T08:34:13.191338",
    "duration_sec": 1257.83,
    "duration_min": 20.96,
    "video_file": "podcast_ep19_20261114_081435.mp4",
    "thumbnail_file": "thumb_ep19_20261114_081435.jpg",
    "platform": "Facebook"
  },
  {
    "episode": 20,
    "topic": "Sztuka czułego dystansu: kiedy się odchodzi, by nie ranić",
    "date": "2026-11-15T08:49:29.872627",
    "duration_sec": 1319.08,
    "duration_min": 21.98,
    "video_file": "podcast_ep20_20261115_083342.mp4",
    "thumbnail_file": "thumb_ep20_20261115_083342.jpg",
    "platform": "Facebook"
  },
  {
    "episode": 21,
    "topic": "Sztuka naprawiania siebie po kłótni: gdy wstyd mówi „uciekaj”",
    "date": "2026-11-16T08:59:20.510010",
    "duration_sec": 1210.21,
    "duration_min": 20.17,
    "video_file": "podcast_ep21_20261116_084318.mp4",
    "thumbnail_file": "thumb_ep21_20261116_084318.jpg",
    "platform": "Facebook"
  },
  {
    "episode": 22,
    "topic": "Sztuka czułego domykania: jak kończyć rozmowy, by nie pozostawały rany",
    "date": "2026-11-17T10:13:03.788047",
    "duration_sec": 1356.23,
    "duration_min": 22.6,
    "video_file": "podcast_ep22_20261117_095123.mp4",
    "thumbnail_file": "thumb_ep22_20261117_095123.jpg",
    "platform": "Facebook"
  },
  {
    "episode": 23,
    "topic": "Sztuka przepraszania, które goi: jak brać odpowiedzialność bez gaszenia siebie",
    "date": "2026-11-18T09:36:15.727496",
    "duration_sec": 1260.95,
    "duration_min": 21.02,
    "video_file": "podcast_ep23_20261118_092332.mp4",
    "thumbnail_file": "thumb_ep23_20261118_092332.jpg",
    "platform": "Facebook"
  },
  {
    "episode": 24,
    "topic": "Sztuka czułej szczerości: jak mówić trudne rzeczy bez odcinania bliskości",
    "date": "2026-11-19T09:53:25.707765",
    "duration_sec": 1266.15,
    "duration_min": 21.1,
    "video_file": "podcast_ep24_20261119_093646.mp4",
    "thumbnail_file": "thumb_ep24_20261119_093646.jpg",
    "platform": "Facebook"
  },
  {
    "episode": 25,
    "topic": "Sekrety więzi emocjonalnej",
    "date": "2026-11-20T09:39:44.947938",
    "duration_sec": 1250.32,
    "duration_min": 20.84,
    "video_file": "podcast_ep25_20261120_091941.mp4",
    "thumbnail_file": "thumb_ep25_20261120_091941.jpg",
    "platform": "Facebook"
  },
  {
    "episode": 26,
    "topic": "Sztuka czułego proszenia o bliskość: gdy tęsknota mówi „wróć”",
    "date": "2026-11-21T09:07:20.313984",
    "duration_sec": 1298.36,
    "duration_min": 21.64,
    "video_file": "podcast_ep26_20261121_085516.mp4",
    "thumbnail_file": "thumb_ep26_20261121_085516.jpg",
    "platform": "Facebook"
  },
  {
    "episode": 27,
    "topic": "Sztuka miękkiej naprawy: gdy jedno słowo potrafi zaboleć",
    "date": "2026-11-22T09:16:26.666148",
    "duration_sec": 1274.77,
    "duration_min": 21.25,
    "video_file": "podcast_ep27_20261122_085730.mp4",
    "thumbnail_file": "thumb_ep27_20261122_085730.jpg",
    "platform": "Facebook"
  },
  {
    "episode": 28,
    "topic": "Sztuka prostej naprawy: jak wracać do więzi po drobnych zranieniach",
    "date": "2026-11-23T10:12:47.509538",
    "duration_sec": 1294.91,
    "duration_min": 21.58,
    "video_file": "podcast_ep28_20261123_095622.mp4",
    "thumbnail_file": "thumb_ep28_20261123_095622.jpg",
    "platform": "Facebook"
  },
  {
    "episode": 29,
    "topic": "Sztuka łagodnego mówienia „zauważyłam” — jak rozmawiać o potrzebach bez oskarżeń",
    "date": "2026-11-24T12:03:12.683704",
    "duration_sec": 1255.71,
    "duration_min": 20.93,
    "video_file": "podcast_ep29_20261124_114410.mp4",
    "thumbnail_file": "thumb_ep29_20261124_114410.jpg",
    "platform": "Facebook"
  },
  {
    "episode": 30,
    "topic": "Sztuka miękkiego rozpoczynania rozmów: jak mówić „daj mi chwilę”, by nie gasnąć",
    "date": "2026-11-25T10:51:24.730880",
    "duration_sec": 1359.59,
    "duration_min": 22.66,
    "video_file": "podcast_ep30_20261125_103757.mp4",
    "thumbnail_file": "thumb_ep30_20261125_103757.jpg",
    "platform": "Facebook"
  },
  {
    "episode": 31,
    "topic": "Sztuka czułego dopytywania: jak prosić o jasność, żeby nie rosnął dystans",
    "date": "2026-11-26T10:40:53.641875",
    "duration_sec": 1199.7,
    "duration_min": 19.99,
    "video_file": "podcast_ep31_20261126_102609.mp4",
    "thumbnail_file": "thumb_ep31_20261126_102609.jpg",
    "platform": "Facebook"
  },
  {
    "episode": 32,
    "topic": "Sztuka czułego dopytywania: jak prosić o kontakt, gdy brakuje bliskości",
    "date": "2026-11-27T10:30:00.097881",
    "duration_sec": 1255.38,
    "duration_min": 20.92,
    "video_file": "podcast_ep32_20261127_101438.mp4",
    "thumbnail_file": "thumb_ep32_20261127_101438.jpg",
    "platform": "Facebook"
  },
  {
    "episode": 33,
    "topic": "Sztuka czułego zaczepienia: jak inicjować bliskość, kiedy trudno zacząć",
    "date": "2026-11-28T09:52:54.943659",
    "duration_sec": 1238.34,
    "duration_min": 20.64,
    "video_file": "podcast_ep33_20261128_093311.mp4",
    "thumbnail_file": "thumb_ep33_20261128_093311.jpg",
    "platform": "Local"
  },
  {
    "episode": 34,
    "topic": "Sztuka czułego „nie teraz”: jak odmówić bliskości bez porzucania więzi",
    "date": "2026-11-29T09:51:01.007638",
    "duration_sec": 1335.11,
    "duration_min": 22.25,
    "video_file": "podcast_ep34_20261129_093525.mp4",
    "thumbnail_file": "thumb_ep34_20261129_093525.jpg",
    "platform": "Local"
  },
  {
    "episode": 35,
    "topic": "Sztuka naprawiania ciszy: kiedy „nic nie mówię” zaczyna ranić",
    "date": "2026-11-30T10:59:17.090172",
    "duration_sec": 1221.2,
    "duration_min": 20.35,
    "video_file": "podcast_ep35_20261130_104355.mp4",
    "thumbnail_file": "thumb_ep35_20261130_104355.jpg",
    "platform": "Local"
  },
  {
    "episode": 36,
    "topic": "Sztuka czułego proszenia o zmianę: jak powiedzieć „potrzebuję inaczej”, żeby nie brzmiało jak zarzut",
    "date": "2026-12-01T18:27:03.949741",
    "duration_sec": 1193.84,
    "duration_min": 19.9,
    "video_file": "podcast_ep36_20261201_181357.mp4",
    "thumbnail_file": "thumb_ep36_20261201_181357.jpg",
    "platform": "Local"
  },
  {
    "episode": 37,
    "topic": "Sztuka czułej różnicy zdań: jak nie walczyć o rację, tylko o bliskość",
    "date": "2026-12-02T23:48:18.967047",
    "duration_sec": 1229.05,
    "duration_min": 20.48,
    "video_file": "podcast_ep37_20261202_232909.mp4",
    "thumbnail_file": "thumb_ep37_20261202_232909.jpg",
    "platform": "Local"
  },
  {
    "episode": 38,
    "topic": "Sztuka miękkiego wyznaczania granic w miłości: jak powiedzieć „stop”, żeby nie stracić bliskości",
    "date": "2026-12-04T02:54:08.914087",
    "duration_sec": 1280.65,
    "duration_min": 21.34,
    "video_file": "podcast_ep38_20261204_023806.mp4",
    "thumbnail_file": "thumb_ep38_20261204_023806.jpg",
    "platform": "Local"
  },
  {
    "episode": 39,
    "topic": "Sztuka łagodnego tłumaczenia się: jak mówić „nie wiem, ale chcę być blisko”",
    "date": "2026-12-05T10:14:50.273552",
    "duration_sec": 1238.8,
    "duration_min": 20.65,
    "video_file": "podcast_ep39_20261205_095523.mp4",
    "thumbnail_file": "thumb_ep39_20261205_095523.jpg",
    "platform": "Local"
  },
  {
    "episode": 40,
    "topic": "Sztuka czułego „spóźniam się”: jak wracać do bliskości, gdy coś nie idzie zgodnie z planem",
    "date": "2026-12-06T09:46:49.633838",
    "duration_sec": 1207.6,
    "duration_min": 20.13,
    "video_file": "podcast_ep40_20261206_093524.mp4",
    "thumbnail_file": "thumb_ep40_20261206_093524.jpg",
    "platform": "Local"
  },
  {
    "episode": 41,
    "topic": "Sztuka czułego odzyskiwania bliskości po rozczarowaniu",
    "date": "2026-12-07T10:58:59.196737",
    "duration_sec": 1258.84,
    "duration_min": 20.98,
    "video_file": "podcast_ep41_20261207_103917.mp4",
    "thumbnail_file": "thumb_ep41_20261207_103917.jpg",
    "platform": "Local"
  },
  {
    "episode": 42,
    "topic": "Sztuka czułego domyślania się: jak pytać zamiast zakładać, gdy nie wiemy",
    "date": "2026-12-08T12:48:05.492461",
    "duration_sec": 1257.52,
    "duration_min": 20.96,
    "video_file": "podcast_ep42_20261208_123117.mp4",
    "thumbnail_file": "thumb_ep42_20261208_123117.jpg",
    "platform": "Local"
  },
  {
    "episode": 43,
    "topic": "Sztuka czułego „zostań”: jak prosić o bliskość, gdy boisz się odrzucenia",
    "date": "2026-12-09T14:06:34.934822",
    "duration_sec": 1255.67,
    "duration_min": 20.93,
    "video_file": "podcast_ep43_20261209_135056.mp4",
    "thumbnail_file": "thumb_ep43_20261209_135056.jpg",
    "platform": "Local"
  },
  {
    "episode": 44,
    "topic": "Sztuka czułego „nie jestem twoim wrogiem”: jak rozbrajać napięcie w związku",
    "date": "2026-12-10T16:25:20.075718",
    "duration_sec": 1311.01,
    "duration_min": 21.85,
    "video_file": "podcast_ep44_20261210_160455.mp4",
    "thumbnail_file": "thumb_ep44_20261210_160455.jpg",
    "platform": "Local"
  },
  {
    "episode": 45,
    "topic": "Sztuka miękkiego nazywania dystansu: jak przerywać narastającą chłodność",
    "date": "2026-12-11T17:37:13.124658",
    "duration_sec": 1217.82,
    "duration_min": 20.3,
    "video_file": "podcast_ep45_20261211_171657.mp4",
    "thumbnail_file": "thumb_ep45_20261211_171657.jpg",
    "platform": "Local"
  },
  {
    "episode": 46,
    "topic": "Sztuka czułego „powiedz mi, jak mam cię usłyszeć”: proszenie o język w miłości",
    "date": "2026-12-12T16:30:56.924335",
    "duration_sec": 1278.32,
    "duration_min": 21.31,
    "video_file": "podcast_ep46_20261212_161123.mp4",
    "thumbnail_file": "thumb_ep46_20261212_161123.jpg",
    "platform": "Local"
  },
  {
    "episode": 47,
    "topic": "Sztuka czułego wyjaśniania milczenia: co naprawdę znaczy „nic”",
    "date": "2026-12-13T15:28:07.619969",
    "duration_sec": 1248.28,
    "duration_min": 20.8,
    "video_file": "podcast_ep47_20261213_150950.mp4",
    "thumbnail_file": "thumb_ep47_20261213_150950.jpg",
    "platform": "Local"
  },
  {
    "episode": 48,
    "topic": "Sztuka miękkiego proszenia o „zaopiekowanie”: kiedy słowa nie wystarczają",
    "date": "2026-12-14T16:50:31.735501",
    "duration_sec": 1295.91,
    "duration_min": 21.6,
    "video_file": "podcast_ep48_20261214_163026.mp4",
    "thumbnail_file": "thumb_ep48_20261214_163026.jpg",
    "platform": "Local"
  },
  {
    "episode": 49,
    "topic": "Sztuka czułego dźwigania napięcia: jak wracać do więzi, gdy w środku gotuje",
    "date": "2026-12-15T21:16:22.146691",
    "duration_sec": 1228.09,
    "duration_min": 20.47,
    "video_file": "podcast_ep49_20261215_205656.mp4",
    "thumbnail_file": "thumb_ep49_20261215_205656.jpg",
    "platform": "Local"
  },
  {
    "episode": 50,
    "topic": "Sztuka czułego „wracam”: jak wracać do więzi po dłuższej przerwie",
    "date": "2026-12-16T13:17:33.888607",
    "duration_sec": 1287.49,
    "duration_min": 21.46,
    "video_file": "podcast_ep50_20261216_125704.mp4",
    "thumbnail_file": "thumb_ep50_20261216_125704.jpg",
    "platform": "Local"
  },
  {
    "episode": 51,
    "topic": "Sztuka czułego odzyskiwania bliskości po emocjonalnym oddaleniu: kiedy „kocham” jest, ale kontakt znika",
    "date": "2026-12-17T08:10:59.327776",
    "duration_sec": 1255.19,
    "duration_min": 20.92,
    "video_file": "podcast_ep51_20261217_075223.mp4",
    "thumbnail_file": "thumb_ep51_20261217_075223.jpg",
    "platform": "Local"
  },
  {
    "episode": 52,
    "topic": "Sztuka czułego odraczania: jak powiedzieć „później”, gdy teraz boli",
    "date": "2026-12-18T07:42:26.344265",
    "duration_sec": 1294.71,
    "duration_min": 21.58,
    "video_file": "podcast_ep52_20261218_072649.mp4",
    "thumbnail_file": "thumb_ep52_20261218_072649.jpg",
    "platform": "Local"
  },
  {
    "episode": 53,
    "topic": "Sztuka czułego „ja to widzę inaczej”: jak rozmawiać, gdy macie inne prawdy",
    "date": "2026-12-19T07:24:12.265059",
    "duration_sec": 1195.16,
    "duration_min": 19.92,
    "video_file": "podcast_ep53_20261219_070918.mp4",
    "thumbnail_file": "thumb_ep53_20261219_070918.jpg",
    "platform": "Local"
  },
  {
    "episode": 54,
    "topic": "Sztuka czułego proszenia o obecność: kiedy mówisz „zostań ze mną” zamiast „zrozum mnie”",
    "date": "2026-12-20T07:29:49.751190",
    "duration_sec": 1284.42,
    "duration_min": 21.41,
    "video_file": "podcast_ep54_20261220_071655.mp4",
    "thumbnail_file": "thumb_ep54_20261220_071655.jpg",
    "platform": "Local"
  },
  {
    "episode": 55,
    "topic": "Sztuka czułego przepraszania, które naprawdę leczy",
    "date": "2026-12-21T08:16:41.881906",
    "duration_sec": 1280.7,
    "duration_min": 21.34,
    "video_file": "podcast_ep55_20261221_080043.mp4",
    "thumbnail_file": "thumb_ep55_20261221_080043.jpg",
    "platform": "Local"
  },
  {
    "episode": 56,
    "topic": "Sztuka czułego „nie do końca”: jak korygować siebie, zanim zranisz bliskość",
    "date": "2026-12-22T08:20:05.156478",
    "duration_sec": 1291.36,
    "duration_min": 21.52,
    "video_file": "podcast_ep56_20261222_080740.mp4",
    "thumbnail_file": "thumb_ep56_20261222_080740.jpg",
    "platform": "Local"
  },
  {
    "episode": 57,
    "topic": "Sztuka czułego dopytywania o intencje: kiedy „to na pewno przeciwko mnie” zamienia się w więź",
    "date": "2026-12-23T08:18:13.305679",
    "duration_sec": 1218.08,
    "duration_min": 20.3,
    "video_file": "podcast_ep57_20261223_075905.mp4",
    "thumbnail_file": "thumb_ep57_20261223_075905.jpg",
    "platform": "Local"
  },
  {
    "episode": 58,
    "topic": "Sztuka czułego domykania: jak wracać do rozmowy, kiedy temat sam się urwał",
    "date": "2026-12-24T08:14:42.258976",
    "duration_sec": 1269.95,
    "duration_min": 21.17,
    "video_file": "podcast_ep58_20261224_075933.mp4",
    "thumbnail_file": "thumb_ep58_20261224_075933.jpg",
    "platform": "Local"
  },
  {
    "episode": 59,
    "topic": "Sztuka czułego nazywania: jak mówić „to mnie boli” bez obrony i ataku",
    "date": "2026-12-25T08:27:30.054200",
    "duration_sec": 1246.12,
    "duration_min": 20.77,
    "video_file": "podcast_ep59_20261225_081605.mp4",
    "thumbnail_file": "thumb_ep59_20261225_081605.jpg",
    "platform": "Local"
  },
  {
    "episode": 60,
    "topic": "Sztuka czułego „niedopasowania”: gdy bliskość nie przychodzi w tym samym rytmie",
    "date": "2026-12-26T08:11:46.641378",
    "duration_sec": 1280.58,
    "duration_min": 21.34,
    "video_file": "podcast_ep60_20261226_075511.mp4",
    "thumbnail_file": "thumb_ep60_20261226_075511.jpg",
    "platform": "Local"
  },
  {
    "episode": 61,
    "topic": "Sztuka czułego domykania kłótni: jak wrócić do więzi, zamiast zostawić ją w zawieszeniu",
    "date": "2026-12-27T08:12:04.951051",
    "duration_sec": 1233.01,
    "duration_min": 20.55,
    "video_file": "podcast_ep61_20261227_075600.mp4",
    "thumbnail_file": "thumb_ep61_20261227_075600.jpg",
    "platform": "Local"
  },
  {
    "episode": 62,
    "topic": "Sztuka czułego odzyskiwania bezpieczeństwa: jak wracać do bliskości, gdy zaufanie się zachwiało",
    "date": "2026-12-28T09:12:53.382646",
    "duration_sec": 1268.82,
    "duration_min": 21.15,
    "video_file": "podcast_ep62_20261228_085748.mp4",
    "thumbnail_file": "thumb_ep62_20261228_085748.jpg",
    "platform": "Local"
  },
  {
    "episode": 63,
    "topic": "Sztuka czułego „potrzebuję dystansu”: jak zrobić miejsce, żeby związek nie rósł w napięcie",
    "date": "2026-12-29T09:15:31.582065",
    "duration_sec": 1355.82,
    "duration_min": 22.6,
    "video_file": "podcast_ep63_20261229_085440.mp4",
    "thumbnail_file": "thumb_ep63_20261229_085440.jpg",
    "platform": "Local"
  },
  {
    "episode": 64,
    "topic": "Sztuka czułego „nie zgadzam się”: jak zatrzymać eskalację, zanim zaboli",
    "date": "2026-12-30T09:02:25.951383",
    "duration_sec": 1269.23,
    "duration_min": 21.15,
    "video_file": "podcast_ep64_20261230_084637.mp4",
    "thumbnail_file": "thumb_ep64_20261230_084637.jpg",
    "platform": "Local"
  },
  {
    "episode": 65,
    "topic": "Sztuka czułego „muszę to przegadać”: jak wracać do trudnych tematów bez nacisku i wycofania",
    "date": "2026-12-31T08:58:19.225211",
    "duration_sec": 1228.69,
    "duration_min": 20.48,
    "video_file": "podcast_ep65_20261231_084321.mp4",
    "thumbnail_file": "thumb_ep65_20261231_084321.jpg",
    "platform": "Local"
  },
  {
    "episode": 66,
    "topic": "Sztuka czułej przerwy: jak powiedzieć „potrzebuję chwili”, żeby nie stracić bliskości",
    "date": "2027-01-01T09:14:32.116278",
    "duration_sec": 1300.5,
    "duration_min": 21.67,
    "video_file": "podcast_ep66_20270101_085916.mp4",
    "thumbnail_file": "thumb_ep66_20270101_085916.jpg",
    "platform": "Local"
  },
  {
    "episode": 67,
    "topic": "Sztuka czułego proszenia o wsparcie, kiedy jesteś „w środku załamania”",
    "date": "2027-01-02T08:53:11.615163",
    "duration_sec": 1224.99,
    "duration_min": 20.42,
    "video_file": "podcast_ep67_20270102_083826.mp4",
    "thumbnail_file": "thumb_ep67_20270102_083826.jpg",
    "platform": "Local"
  }
];
if (typeof module !== 'undefined' && module.exports) { module.exports = PODCAST_HISTORY; }
if (typeof window !== 'undefined') { window.PODCAST_HISTORY = PODCAST_HISTORY; }
