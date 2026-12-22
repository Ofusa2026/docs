Saysay の書類の書体（2026-12-22）
- ipam.ttf（IPA明朝）・ipamp.ttf（IPAP明朝）：IPA（独立行政法人 情報処理推進機構）のフォントを、変更せずにそのまま置いています。
  使用・再配布の条件は IPA_Font_License_Agreement_v1.0.txt（IPAフォントライセンスv1.0）のとおりです。
- noto/：IPA明朝に無い字のための Noto Serif／Noto Sans（Google・SIL Open Font License 1.1。noto/OFL.txt）。@fontsource のファイルをそのまま置いています。
  ベトナム語の一部・キリル文字（モンゴル語）・タイ語・クメール語・ミャンマー語・シンハラ語・ネパール語（デーヴァナーガリー）・中国語（簡体字）・韓国語（ハングル）。
- どのPC（Windows・Mac）・AIで出しても同じ字になるよう、saysay_fonts.css（ofusa_common.css から読み込む）の
  'Saysay Mincho'／'Saysay PMincho'／'Saysay Thai' で使います。書類に出てくる字の分のファイルだけ読み込みます。
- 印刷・PDFは、書体が届いてから出します（ofusa_common.js の saysayFontsReady）。
