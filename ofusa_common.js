/**
 * ofusa_common.js - OFUSA書類作成システム 共通モジュール
 * ver.20261226.01
 * - feat: 案シス（ansys.gyosei-cambo.com）から開かれたときの「橋」（ファイルの最後）。12/21 に案シスの住所が変わってから、
 *   案シスは Saysay の画面の中を読めず、電子署名のPDF作成・署名用HTML・直接編集版のプレビューが止まっていた。
 *   Saysay の中で作って postMessage で返す（受け取る・返すのは案シスの住所だけ。ログインの鍵は保存しない）。
 * - fix: 案シスから渡されたログインの鍵（window.__OFUSA_SB_TOKEN）も、ログイン待ちのときに見る。
 * ver.20261225.03
 * - fix: 書類の外の案内・バーが、紙・PDF・AIが作る書類に写り込んでいたのをまとめて直す（ofusa_common.css）。
 *   「🔑 ログインが切れています」「✏️ この書類は直接編集版です」「♻️ 編集版を破棄しました」
 *   「⚠️ 直接編集した書類に出ていないものがあります（黄色）」「✏️ 手直しを重ねています（紫）」
 *   「💾 自動保存中」「代表者えらび」など。.no-print はどこにも書かれておらず効いていなかった。
 *   AIの自動作成では画面からも消す（html.ss-ai）。人の画面では今までどおり出る。
 * ver.20261225.02
 * - fix: 「🔍 ページがぎりぎりだったので、印刷だけ97%に縮めました」などの画面のお知らせ（黒い帯）が、
 *   書類のPDF・紙に写り込んでいたのを直す。お客さんに渡る書類なので、どの作り方でも出さない。
 *   ①AIの自動作成（webdriver・HeadlessChrome・?ai=1 など／window.ofusaToastOff）では、お知らせ自体を出さない。
 *   ②人が印刷するときは画面には今までどおり出すが、紙・PDFには出さない。
 *     1-6号のように書類の中で showToast を作り直しているページは __toast の印が付かず、
 *     ofusa_common.css の「印刷では消す」が効いていなかったので、showToast を包んで印を付ける（_ofToastWrap）。
 *   印刷のとき縮める動きそのものは変えていない。
 * ver.20261224.05
 * - fix: 相談窓口・待遇相違窓口の担当者名と、申請人氏名も英語で書く欄に加えた（人の名前はローマ字）。
 *   出迎え空港は 1-17号のラベルが「（翻訳）」なので英語から外した（その言語に訳す）。
 *   1-6号・1-5号の入力欄のラベルを（ID）→（英）にそろえ、画面で英語の欄が分かるようにした。
 * ver.20261224.04
 * - feat: どの言語版でも「英語」で書く欄を _EN_FIX（1か所）にまとめ、1-6号・1-5号だけでなく
 *   1-16号・1-17号・重要事項事前説明書・15-6/15-7/15-9/15-10・thai_furoku もそろえた。
 *   会社・機関の名前と住所（所属機関・登録支援機関）、事業所名・所在地・都道府県・市区町村、
 *   代表者/支援責任者/作成責任者の氏名・役職、相談窓口と待遇相違窓口の部署名と担当者名、申請人氏名。
 *   出迎え空港は 1-17号のラベルが「（翻訳）」なので対象外（その言語に訳す）。
 *   空のときも英語で入れる（_efPairs）。英語でない字が入っていたら開いたときに英語で入れ直す（_wrongLangPairs）。
 * ver.20261224.02
 * - fix: 代表者役職の訳は、どの言語版でも英語にする（署名欄は機関名・代表者役職・代表者氏名を英語でそろえる）。
 *   会社に登録した英語（rep_title_en）をそのまま使い、登録が無ければ空の訳を入れるときに英語で訳す。
 *   ver.20261223.01 の「その言語の文字が無い訳＝別の言語」でミャンマー語などに訳し直されていた
 * - fix: 人材データにローマ字の氏名が無い人で、1-5号・1-6号の「氏名」の訳が空のまま出ていたのを直す（氏名（日）がローマ字ならそれを使う）
 * ver.20261221.03
 * - fix: AI翻訳・1-6号チェックのAI判定が「invalid x-api-key」で止まっていたのを修正。AIの鍵はブラウザに置かなくなったので、
 *   翻訳はサーバーのAI（translate-fields）、AI判定はログインした職員だけが使える中継（anken-ai-proxy）を通す
 * ver.20261217.04
 * - feat: 分野参考様式19-1（リネンサプライ）・20-1・20-2（物流倉庫）を追加
 * ver.20261217.01
 * - feat: 住所の英語は、日本郵便のデータの読みを見て訳す（読みにくい町名の読みまちがいを防ぐ）
 * ver.20261214.02
 * - fix: ログインの鍵が切れていたとき、書類が「ログインが切れています」で止まる前に自動で鍵を新しくする
 * - fix: パソコンの時計がずれていても、ログインしたのに「ログインが切れています」と出続けないようにする
 * ver.20261130.01
 * - fix: 所属機関が無い案件（家族滞在など）でDB保存・印刷（PDF化）ができなかったのを修正。案件ごとに保存する
 * ver.20261120.05
 * - feat: 書類名の一覧に「雇用契約書の付録（タイ大使館）」（thai_furoku）を追加
 * ver.20261120.04
 * - fix(直接編集が消える対策): 「♻️ 編集版破棄」の確認を「書類に直接打った文字は全部消えます／入力欄の値は残ります」とはっきり書く（これまでは何が消えるか分からず押されていた）
 * - feat: 破棄したあとに「↩️ 元に戻す」を出し、破棄する前の直接編集版に戻せるようにした
 * - change: 上の帯の「編集版破棄で最新にする」に「直接打った文字は消えます」と書き足した
 * ver.20261120.02
 * - fix(保存されない対策): 自動で訳や金額を直す処理が、手で直した欄（契約期間など）まで「直していない」扱いにしていたため、
 *   印刷前の「保存しますか？」や離れるときの警告が出ず、保存されないまま消えていた → 手で直した欄はそのまま「未保存」として残す
 * - feat: 1-6号のDB保存のあと、契約期間が雇用条件セットと案件（cases）に本当に入ったかDBを読み直して確かめ、違えばその場で知らせる
 * - feat: 書類に直接打った内容（直接編集）が未保存のまま印刷しようとしたら、保存してから印刷するか聞く
 * - fix: 「♻️ 編集版破棄」の前に、書類の変数欄（契約期間などの数字）に打った値を入力欄へ移す（破棄でいっしょに消えていた）
 * ver.20261119.01
 * - fix: スタイル編集で位置をmm指定の欄（申請書の対応可能言語など）を動かすと、ページの上へ飛ぶ不具合を修正
 * ver.20261118.15
 * - feat: 本国において定められた遵守すべき手続がないことに係る説明書（特定自動車運送業準備）の書類名を追加
 * ver.20261118.12
 * - feat: 特定自動車運送業準備の15-3・15-4・15-5・15-11・15-12号と説明書（特定活動用）の書類名（作成記録・印刷のファイル名）を追加
 * ver.20261118.10
 * - feat: 分野参考様式15-9号は1-16号、15-10号は1-17号と同じ扱いにする（訳の自動補完・1-17号専用の訳と確認項目・電話/郵便番号の整形・書類ジャーナルの書類名）
 * ver.20261118.06
 * - feat: 分野参考様式15-6号・15-7号（自動車運送業準備）を1-5号・1-6号と同じ扱いにする（税金・社保の自動計算、訳の自動補完、事業所英語名の自動入力、電話・郵便番号の整形、印刷前チェック、人ごとのセット、書類ジャーナルの書類名）
 * ver.20261117.27
 * - fix: DB保存で、書類の契約期間を案件（cases.contract_start／contract_end）にも保存する（呼び戻すと元の期間に戻っていたため）
 * ver.20261116.21
 * - feat: まとめPDFで指定した作成日を、案件の書類作成日の代わりに使う（案シスは変えない）
 * ver.20261116.19
 * - feat: 印刷で数mm（5mm以内）だけはみ出すときは、文字を少し小さくして自動で収める（印刷後に元に戻す）
 * ver.20261116.18
 * - feat: 重要事項説明書のタイ語版の業務内容
 * ver.20261116.16
 * - fix: 全書類チェックで外の文字（フォント）が読めないだけのときはエラーにしない
 * ver.20261116.15
 * - feat: 全書類チェック用にエラーを記録／チェックの枠では訳の自動修正・自動入力・利用ログをしない／重要事項説明書の中国語の業務内容
 * ver.20261116.01
 * - feat: 性別・生年月日が案シスに無い案件で、右上にお知らせを出してその場で入れられるように（案シスにも保存できる）
 * ver.20261113.03
 * - feat: シンハラ語（si）版の書類（1_6_si.html / 1_5_si.html）に対応
 * ver.20261113.02
 * - feat(1-6号): 社会保険料「不要（書類に記載しない）」のときは税金等の自動計算で社会保険料を入れない
 * ver.20261112.03
 * - change(1-6号): 換算月給を 時給×年間所定労働時間÷12／日給×年間所定労働日数÷12 に（年間が空なら月の値）。作成済みの書類の値は変えない
 * ver.20261112.02
 * - fix(1-6号): 手当を空欄のまま保存した直接編集版でも、別紙の金額・計算方法をあとから入れれば書類に出るようにした（欄が無ければ足す）
 * ver.20261111.02
 * - feat(1-6号): 税金（所得税＋住民税）・社会保険料・雇用保険料を自動計算（案シスと同じ OFUSA_TAXCALC。手で直した欄は上書きしない）
 * ver.20261113.01
 * - fix: 直接編集版・呼び戻した書類で、業務区分２（分野２）が空なのに「建築・es.category2」と出ていた → 空なら区切りの「・」ごと出さない
 * ver.20261029.01
 * - feat(利用ログ): saysay_logs に案シスで選んだ担当者名(user_name)も記録（共有アカウント mail@ でも人を区別）
 * ver.20261028.01
 * - feat(直接編集): 直接編集の後に、書類の形が変わる変更（チェック欄・シフト行など）をサイドバーでしたら、
 *   書類の上に黄色いお知らせを出す（「♻️ 破棄して作り直す」「このまま使う」）。印刷時も確認
 * ver.20261027.03
 * - change: 「❓ 使い方」はポップアップではなく、書類の上に開閉パネルで表示
 * ver.20261027.02
 * - feat: 「✏️ 直接編集」の横に「❓ 使い方」ボタン（正しい手順①〜④・やっていいこと／いけないこと）
 * ver.20261027.01
 * - fix(直接編集): 変数欄（es.xxx・差し込み値）の中に打った文字が、DB保存・読込・サイドバー変更で消えていた。
 *   編集終了・保存の前に、書き足しは変数欄の外へ移し、値の書き換えは入力欄へ反映する（_reconcileBindEdits）
 * - fix(直接編集): 直接編集後にサイドバーを変えると書類が作り直されて編集が全部消えていた → 変数欄の差し替えだけにする
 * - feat(編集HTMLの受け皿): 直接編集・スタイル編集（余白・枠線・文字移動）・文字サイズを、
 *   新テーブル saysay_html_store に「雇用条件（company_id＋雇用条件セットの固定ID _uid）×書類ファイル」単位で
 *   （_uid は編集版を初めて保存するときに DB関数 set_emp_set_uid で emp_sets[n] に1回だけ付ける。
 *    セット削除で番号がずれても紐づけが崩れない。複製で重複・古い画面の保存で消えた場合は付け直す）
 *   DB保存のたびに履歴保存し、同じ雇用条件の案件を開くと最新版を呼び戻す。
 *   ・これまでは案件ごと(extra._edited)にしか残らず、同じ雇用条件の別の申請人では呼び戻されなかった
 *   ・1-6号はスタイル編集だけでは保存対象にならなかった → 受け皿側はスタイル編集も対象
 *   ・上部の文字サイズ(A-/A+)もHTMLと一緒に保存・復元
 *   ・案件ごとの編集版と受け皿の新しい方を採用（最新優先）。変数欄(data-bind)は呼び戻し後に最新値で再描画
 *   ・「♻️ 編集版破棄」で破棄印(discarded)を入れ、それ以降は呼び戻さない
 *   ・直接編集中の10秒ごとの自動保存は下書きとして同じ1行を上書きし、DB保存・編集終了で確定（履歴を増やさない）
 * ver.20261026.03
 * - fix(利用ログ): user_email が空になる経路があった（書類タブ切替時はトークンが渡らない／
 *   親index.htmlの IDX_TOKEN は let 宣言で window から読めない）。
 *   Saysayログイン情報（localStorage の sb-<ref>-auth-token。同一ドメインなので読める）から
 *   メールを取るのを最優先にし、次に受け取ったトークン、最後に親画面を見る。
 * ver.20261026.02
 * - feat(doPrint): PDF印刷時に「案件読込から何分かかったか」をトーストで表示
 *   （印刷ダイアログを閉じたあとに出る）。所要時間を本人がその場で確認できる。
 * ver.20261026.01
 * - feat(利用ログ): だれが（ログインメール）・どの書類で・どの案件を読み込み（load）、
 *   いつPDF印刷（print）・DB保存（save）したかを Supabase saysay_logs に記録。
 *   session_id で同一画面を追跡し、ms_since_load（案件読込からの経過ミリ秒）で
 *   書類作成の所要時間を測れる。記録に失敗しても画面の動作には影響しない。
 * ver.20261023.04
 * - fix(resolveEmpSetIdx): 雇用条件セットが未選択のとき、1番目（や自動で選んだセット）を黙って使わない。
 *   「雇用条件セットを選んでください」の画面を出し、選んだセットを cases.emp_set_idx に保存して使う。
 *   キャンセル／見えない枠（まとめ印刷・案シスからの作成）では -1（雇用条件は空）を返す。
 *   これまでの自動選択は「おすすめ」の印として見せるだけ（empSetGuessIdx）。
 * - fix(saveEmpSetWithMode): 未選択のまま保存すると1番目のセットに上書きしていたのを、新しいセットとして保存するか聞くように。
 * - renderEmpSetSelector: 未選択なら「-- 選んでください --」と赤い注意を出す（先頭の仮表示はしない）
 * ver.20261020.04
 * - fix(loadFormGenericFromDB): 書類ごとの「💾 DB保存」値が、あとから案シスで直した雇用条件を
 *   常に上書きしていた（「DBが正」）。セキテックで7/20保存の「超過勤務」が10/20修正の
 *   「固定残業代」を潰して発覚。雇用条件と書類保存は相互に書き換わるため、
 *   「新しい方が勝つ」に変更（欄ごと）:
 *   ・保存時に、その時点の雇用条件の値(_empVals)を一緒に記録しておく
 *   ・読込時、雇用条件の値が記録時から変わっていれば → 案シス側が新しいので雇用条件を採用
 *     変わっていなければ → 書類で直した値（保存値）を採用
 *   ・記録の無い旧保存は、雇用条件の更新日時(updatedAt/_savedAt)と保存日時(_savedAt)を比べ、新しい方を採用
 *   ・雇用条件に無い書類固有の欄は、従来どおり保存値を採用。直接編集版の復元も従来どおり
 * ver.20260901.01
 * - feat(resolveEmpSetIdx): cases.emp_set_idx が空のとき emp_sets[0] 固定だったのを、
 *   申請人名/案件名/入力済み項目数でセットを自動選択し cases.emp_set_idx に書き戻すよう変更。
 *   [0] がヒアリング取込の未完成セットで本命が [1] にある会社で、分野・業務区分・事務所住所(英)・
 *   交代制などが空欄になる不具合を修正（case_1787220246147 前田精工で発覚。同状態の案件 1,600件超）。
 * ver.20260831.07
 * - fix(loadCaseToForm): 業務区分(category/categoryEn)の分割ブロックを skipFieldRestore でガード。
 *   1-6系で独自 setFormValues が入れた業務区分１が共通側で '' に上書きされ空欄になる不具合を修正。
 *   2つ目のフォームIDも es_categoryEn2 → es_category2En に修正。
 * ver.20260818.03
 * - fix(loadCaseToForm): 実費フラグ橋渡しで hasOwnProperty 判定に変更。
 *   案シス側で明示的にキー削除された案件は既存 saysay 側 Est/Jippi 状態を維持する。
 *   案シスと連動する形で、案シス側は「OFF時にキー削除」する仕様(ver.20260818.08)。
 * ver.20260818.02
 * - feat(loadCaseToForm): 案シスから渡される es.deductXxxType(boolean)を
 *   既存の実費フラグUI(es_deductXxxJippi/es_deductXxxEst)に橋渡し。
 *   案シス側で「実費」チェックした食費・居住費・水道光熱・その他①/②が
 *   書類の「（実費）」表記に自動反映されるようになった。
 *   従来はsaysay側でチェックしないと反映されず、案シスとの二重管理だった。
 * ver.20260811.02
 * - fix(loadCaseToForm): 契約期間・入国予定日(Y/M/D)欄が空欄になる不具合を追加修正。
 *   独自loadFromDB(1_6.html等)が cases.contract_start / cases.contract_end / persons.entry_date から
 *   Y/M/Dに分割して先にセットした値を、8/5導入の "es_* クリアループ" が消してしまい、
 *   emp_set側に contractStart / contractEnd の値が無い案件では空欄のまま残っていた。
 *   contractStartY/M/D / contractEndY/M/D / entryY/M/D を _ES_SKIP に追加し、
 *   案件由来の値をクリアループで保護。
 * ver.20260811.01
 * - fix(loadCaseToForm): 8/9 b289ab7 (ver.20260808.06) の loadFromDB → loadCaseToForm 順序変更で、
 *   後勝ちの loadCaseToForm 側が別名対応を持たず、独自loadFromDB(setFormValues)が正しく埋めた
 *   1-6等の欄(officeAddress・officeTel・weeklyMin/monthlyMin/yearlyMin・contractStartY/M/D・
 *   contractEndY/M/D 他)が空欄・古値焼付けになる不具合が発生していた。
 *   1_6.html の _FORM_TO_DB と同じ別名対応、および contractStart/End の Y/M/D 分割
 *   ("2026-08-20"・"2026年8月20日" 両対応)をここでも行うことで復旧。
 * ver.20260806.01
 * - loadCaseToForm: 業務区分2(category2/category2En)に emp_sets の生値「建築（建設分野・特定技能１号）」等が
 *   括弧付きのまま入り、fBunyaPair表示とサイドバー入力欄がズレる／サイドバーで消しても復活する不具合を修正。
 *   2つ目の区分は「categoryのカンマ2件目」優先、無ければ別フィールドcategory2を括弧除去して採用し、
 *   どちらも無ければ空にして生値の残存を防ぐようにした。
 * ver.20260805.01
 * - loadCaseToForm: 案件ID読込時の「前案件データ残存」バグを修正。emp_setsに手当等のキーが
 *   無い案件でも、前案件の es_a1Name/es_fixedOT* 等がフォームに残り雇用条件書に無い手当・別案件の
 *   金額が焼き付く事故があった（三谷総建で発覚）。emp_setsループ直前に es_* ・ f_* 入力欄を
 *   一旦クリア[氏名・職種・年齢性別経験・作成者、所属機関、代表者、住所など案件由来は除外]してから
 *   今の案件のemp_setsで再セットするよう変更。
 * ver.20260801.01
 * - DB復元時に直接編集版へ applyBindings() を適用し、サイド編集値が消える不具合を修正
 * - 書類プレビューの値クリックで対応入力欄へジャンプ＆フォーカス（全書類）
 * - sb() GET(読込)に cache:no-store を付与し、編集の即時反映を阻む約5分のHTTPキャッシュを解消
 * - 書類別の作成責任者(companies.extra.docAuthors)に対応。項目単位で無ければ既定author_*
 * - promptEmpSaveMode 保存モーダル: 上書き/新規作成の上下を入替、新規作成ボタンの青強調を解除し両ボタンを対等なグレー表示に
 */

// ver.20261116.15: 「全書類チェック」用に、この書類で起きたエラーを覚えておく（画面の表示は変えない）
//   案シスの全書類チェックの枠（data-doc-check）で開いたときは、訳の自動修正・自動入力をしない（チェックだけ）
(function(){ try{
  var E=window.__docErrs=window.__docErrs||[];
  var add=function(t){ t=String(t||'').slice(0,240); if(!t || /ResizeObserver/.test(t) || E.length>=20) return; if(E.indexOf(t)<0) E.push(t); };
  window.addEventListener('error', function(e){ try{
    var tg=e && e.target;
    if(tg && tg!==window && (tg.src||tg.href)){
      var _u=String(tg.src||tg.href), _a=(tg.getAttribute&&(tg.getAttribute('src')||tg.getAttribute('href')))||'';
      if(!_a || _u.split('#')[0]===location.href.split('#')[0] || /^(data|blob):/.test(_u)) return;   // 空の画像（写真なし）などは数えない
      if(/fonts\.(googleapis|gstatic)\.com/.test(_u)) return;   // 外の文字（フォント）が読めないだけなら、書類の問題ではない
      add('読み込めないファイル: '+_u.split('/').pop().split('?')[0]); return; }
    if(e && e.message) add(e.message+(e.filename?(' （'+String(e.filename).split('/').pop().split('?')[0]+' '+e.lineno+'行）'):''));
  }catch(_){} }, true);
  window.addEventListener('unhandledrejection', function(e){ try{ var r=e&&e.reason; add('Promise: '+String((r&&r.message)||r)); }catch(_){} });
  window._docCheckMode=false; try{ var fe=window.frameElement; window._docCheckMode=!!(fe && fe.getAttribute('data-doc-check')==='1'); }catch(_f){}
}catch(_e){} })();

// ver.20261116.21: まとめPDF（複数人）で「作成日をそろえる」を指定したときは、案件の書類作成日の代わりにその日付を使う
//   （案シスの案件は変えない。この画面で読む案件の doc_create_date だけを置き換える）
window._docDateOv='';
window.addEventListener('message', function(e){ try{ if(e.data && e.data.type==='SELECT_CASE' && e.data.info){ var d=String(e.data.info.docDate||''); window._docDateOv=/^\d{4}-\d{2}-\d{2}$/.test(d)?d:''; } }catch(_e){} });
// ===== Supabase =====
const SB_URL='https://ehwlgbwpycglmopiqyty.supabase.co';
const SB_KEY='sb_publishable_3ptyILIpGIcNA5sUBhFMbA_n0VxpY2u';
// ver.20260611: 親index.htmlのSupabase Authログインで保存されたセッショントークンを使う。
// cases/companies等がRLS(authenticated限定)のため、anonキーのままだと読めず会社が(none)になる。
// 同一オリジンなのでlocalStorageのsupabase-jsセッションを共有して読み取る。
function _b64urlJson(seg){
  var b=String(seg).replace(/-/g,'+').replace(/_/g,'/'); while(b.length%4) b+='=';
  var bin=atob(b), pct=''; for(var i=0;i<bin.length;i++){ pct+='%'+('00'+bin.charCodeAt(i).toString(16)).slice(-2); }
  return JSON.parse(decodeURIComponent(pct));
}
function _jwtExpMs(t){ try{ var p=_b64urlJson(String(t).split('.')[1]); return (p&&p.exp)?p.exp*1000:0; }catch(e){ return 0; } }
// localStorageのsupabase-jsセッション（親index.htmlが自動更新）から最新access_tokenを取得
function _sbTokenFromLS(){
  var best='';
  try{
    var keys = ['sb-ehwlgbwpycglmopiqyty-auth-token'];
    for(var i=0;i<localStorage.length;i++){
      var k=localStorage.key(i);
      if(k && k.indexOf('sb-')===0 && k.indexOf('-auth-token')>=0 && keys.indexOf(k)<0) keys.push(k);
    }
    for(var j=0;j<keys.length;j++){
      var raw = localStorage.getItem(keys[j]);
      if(!raw) continue;
      var p = JSON.parse(raw);
      var tok = (p && p.access_token) || (p && p.currentSession && p.currentSession.access_token);
      // ver.20261214.02: 古い鍵と新しい鍵が両方残っていることがあるので、いちばん長く使える鍵を選ぶ
      if(tok && (!best || _jwtExpMs(tok) > _jwtExpMs(best))) best = tok;
    }
  }catch(e){}
  return best;
}
// ver.20260710: window.__OFUSA_SB_TOKEN は案件読込時の一度きりのスナップショットで更新されない。
// 約1時間で失効すると、時間が経ってからの保存(PATCH)が401で失敗する。
// window側が有効期限内ならそれを、失効/期限間近なら localStorage(supabase-jsが自動更新する最新)を使う。
function _sbToken(){
  var now = Date.now();
  var wt=''; try{ wt = window.__OFUSA_SB_TOKEN || ''; }catch(e){}
  if(wt && _jwtExpMs(wt) > now + _sbSkewMs() + 30000) return wt;   // window側トークンが有効（時計のずれを直して比べる）
  var lt = _sbTokenFromLS();                          // 失効/不明 → 最新セッションへ
  if(lt) return lt;
  return wt || SB_KEY;                                // 最後の手段
}
// ver.20261103.01: ログインしていない（トークンが無い・切れた）ときは公開キーで読まず、ログインできるまで待つ（裏口対策）。
//   Saysay（または案シス）でログインすると、そのまま続きを読み込む。
// ver.20261214.02: パソコンの時計がずれていると、もらったばかりの鍵も「切れている」と見えてしまう。
//   鍵を新しくもらったときに、鍵に書いてある「作った時刻」とパソコンの時計の差を覚えて、その分を直して比べる。
function _sbSkewMs(){ try{ if(typeof window._sbSkew==='number') return window._sbSkew; var v=sessionStorage.getItem('_sbSkew'); return v?Number(v)||0:0; }catch(e){ return 0; } }
function _sbLearnSkew(t){ try{ var p=_b64urlJson(String(t).split('.')[1]); if(!p||!p.iat) return; var d=p.iat*1000-Date.now(); if(Math.abs(d)<60000) d=0; window._sbSkew=d; try{ sessionStorage.setItem('_sbSkew', String(d)); }catch(_s){} }catch(e){} }
function _sbUserTokOk(t){ return !!t && t!==SB_KEY && /^eyJ/.test(t) && _jwtExpMs(t) > Date.now() + _sbSkewMs() + 5000; }
function _sbNeedLoginNotice(on){
  try{
    var id='_sbNeedLoginBar', el=document.getElementById(id);
    if(!on){ if(el) el.remove(); return; }
    if(el || !document.body) return;
    el=document.createElement('div'); el.id=id;
    el.style.cssText='position:fixed;left:50%;top:12px;transform:translateX(-50%);z-index:2147483000;background:#1e3a5f;color:#fff;padding:10px 16px;border-radius:10px;font-size:13px;font-weight:700;box-shadow:0 6px 20px rgba(0,0,0,.25);';
    el.textContent='🔑 ログインが切れています。Saysay（または案シス）でログインすると、続きを読み込みます';
    document.body.appendChild(el);
  }catch(e){}
}
// ver.20261214.02: ログインの「鍵」は1時間で切れる。いつもは親の画面（Saysay・案シス）が自動で新しくするが、
//   パソコンがスリープしていた・画面を長く後ろにしていた などで新しくなっていないと、
//   書類が「ログインが切れています」のまま止まっていた。止まる前に、ここで鍵を新しくしてみる。
var _sbRefreshAt=0;
async function _sbTryRefresh(){
  if(Date.now()-_sbRefreshAt < 8000) return '';
  _sbRefreshAt=Date.now();
  // ① 親の画面（案シス）のログインに頼む
  var ws=[]; try{ if(window.parent && window.parent!==window) ws.push(window.parent); if(window.top && ws.indexOf(window.top)<0 && window.top!==window) ws.push(window.top); }catch(e){}
  for(var i=0;i<ws.length;i++){
    try{
      var c=ws[i]._sb; if(!c || !c.auth) continue;
      var g=await c.auth.getSession(); var t=g&&g.data&&g.data.session&&g.data.session.access_token;
      if(_sbUserTokOk(t)) return t;
      var r=await c.auth.refreshSession(); var t2=r&&r.data&&r.data.session&&r.data.session.access_token;
      if(t2 && /^eyJ/.test(t2)){ _sbLearnSkew(t2); if(_sbUserTokOk(t2)) return t2; }
    }catch(e){}
  }
  // ② 保存してある「続きの鍵」で、鍵を新しくする（ログインしなおさなくてよい）
  try{
    for(var k=0;k<localStorage.length;k++){
      var key=localStorage.key(k); if(!key || key.indexOf('sb-')!==0 || key.indexOf('-auth-token')<0) continue;
      var raw=localStorage.getItem(key); if(!raw) continue;
      var o=JSON.parse(raw); var ses=(o&&o.currentSession)?o.currentSession:o;
      var rt=ses&&ses.refresh_token; if(!rt) continue;
      var resp=await fetch(SB_URL+'/auth/v1/token?grant_type=refresh_token',{method:'POST',headers:{'apikey':SB_KEY,'Content-Type':'application/json'},body:JSON.stringify({refresh_token:rt})});
      if(!resp.ok) continue;
      var j=await resp.json(); if(!j || !j.access_token) continue;
      _sbLearnSkew(j.access_token); if(!_sbUserTokOk(j.access_token)) continue;
      ['access_token','refresh_token','expires_in','expires_at','token_type','user'].forEach(function(f){ if(j[f]!==undefined) ses[f]=j[f]; });
      if(!ses.expires_at && j.expires_in) ses.expires_at=Math.floor(Date.now()/1000)+Number(j.expires_in);
      localStorage.setItem(key, JSON.stringify(o));
      try{ window.__OFUSA_SB_TOKEN=j.access_token; }catch(_w){}
      return j.access_token;
    }
  }catch(e){}
  return '';
}
function _sbWaitUserToken(){
  return new Promise(function(res){
    var t=_sbToken(); if(_sbUserTokOk(t)){ res(t); return; }
    var done=false;
    var fin=function(tk){ if(done) return; done=true; clearInterval(iv); _sbNeedLoginNotice(false); res(tk); };
    var iv=setInterval(function(){
      var t2=_sbToken(); if(!_sbUserTokOk(t2)) t2=_sbTokenFromLS(); if(_sbUserTokOk(t2)){ fin(t2); return; }   // ver.20261226.01: 案シスから渡された鍵（window.__OFUSA_SB_TOKEN）も見る
      _sbTryRefresh().then(function(t3){ if(_sbUserTokOk(t3)) fin(t3); });
    }, 1500);
    _sbTryRefresh().then(function(t3){
      if(_sbUserTokOk(t3)){ fin(t3); return; }
      if(done) return;
      _sbNeedLoginNotice(true);   // 新しくできなかったときだけ「ログインが切れています」を出す
      try{ if(window.parent && window.parent!==window) window.parent.postMessage({type:'OFUSA_NEED_LOGIN'}, '*'); }catch(e){}
    });
  });
}
// ver.20261113.01: 直接編集版HTMLの読み書き（DBの company_edited_html。会社データ extra._edited からここへ移した）
//   保存は今までどおり extra._edited に入れて PATCH すれば、DBのトリガーが別テーブルへ移す（set_edited_html RPC でも可）
async function _getEditedHtml(companyId, doc, caseId){
  const r = await sb('rpc/get_edited_html', { method:'POST', body: JSON.stringify({ p_company_id: String(companyId), p_doc: doc||null, p_case_id: caseId||null }) });
  return (r && typeof r === 'object' && !Array.isArray(r)) ? r : {};
}
async function _delEditedHtml(companyId, doc, caseId){
  return sb('rpc/del_edited_html', { method:'POST', body: JSON.stringify({ p_company_id: String(companyId), p_doc: doc, p_case_id: String(caseId) }) });
}
async function sb(path,opts={}){
  let _tok = _sbToken();
  if(!_sbUserTokOk(_tok)) _tok = await _sbWaitUserToken();
  const headers = {
    'apikey': SB_KEY,
    'Authorization': 'Bearer ' + _tok,
    'Content-Type': 'application/json',
    ...(opts.headers || {})
  };
  // opts から headers を除外してから spread（headers が上書きされないように）
  const { headers: _hdr, ...restOpts } = opts;
  // ver.20260731: GET(読込)はHTTPキャッシュ（ブラウザ/CDN）で古い応答が最大約5分返り、
  // 案シスでの編集がSaySayに即時反映されない事象があったため、GETは常に最新をDBから取得する。
  // 書込(POST/PATCH/DELETE等)には影響しない。呼び出し側が cache を明示していればそれを優先。
  const _method = (restOpts.method || 'GET').toUpperCase();
  if(_method === 'GET' && restOpts.cache === undefined) restOpts.cache = 'no-store';
  const r = await fetch(SB_URL + '/rest/v1/' + path, { ...restOpts, headers });
  const t = await r.text();
  if(!r.ok){ const e = t ? JSON.parse(t) : {}; throw new Error(e.message || e.hint || ('HTTP ' + r.status)); }
  const _res = t ? JSON.parse(t) : null;
  try{ if(window._docDateOv && _method==='GET' && /^cases\?/.test(path) && Array.isArray(_res)) _res.forEach(function(r){ if(r && typeof r==='object') r.doc_create_date=window._docDateOv; }); }catch(_dd){}
  // ver.20261109.09: 「🔍 出どころ」表示のため、1件ずつ読んだ行（案件・会社・人材・登録支援機関など）を覚えておく
  try{ if(_method==='GET' && Array.isArray(_res) && _res.length && _res.length<=3){ const _tb=String(path).split('?')[0]; (window._srcRows=window._srcRows||{})[_tb]=_res[0]; } }catch(_sr){}
  return _res;
}

// ver.20260901.01: 雇用条件セット(emp_sets)のインデックス自動解決。
//   cases.emp_set_idx が空の案件が多数あり（1,600件超）、その場合 従来は emp_sets[0] を既定にしていた。
//   しかし [0] が「ヒアリング取込 (日時取得中)」等の未完成セットで、本命のセットが [1] 以降にある会社では
//   分野・業務区分・事務所住所(英)・交代制などが軒並み空欄になっていた（例: case_1787220246147 前田精工）。
//   優先順: ①cases.emp_set_idx（有効な数値）→ ②setName に申請人名を含む → ③setName に案件名を含む
//          → ④入力済み項目数が最多のセット → ⑤0。
//   ②〜④で決めた場合は cases.emp_set_idx に書き戻して、他書類（重要事項説明書・1-17等）とも揃える。

// ============================================================
// ver.20260911.07: 1-6号 AI判定（koyoujoukensho-check スキル移植）
//   雇用条件書の入力値を ⛔/⚡/✅ で提出前チェックする。
//   ・機械計算できる項目（最低賃金・控除合計・手取り・週=年÷52.14・休憩・年休）は JS で確定判定
//   ・文言や整合の総合判断は AI に委譲（ログインした職員だけが使える中継 anken-ai-proxy を通す）
//   ・過検知防止ルール（G4/G6/G8/G13/G16 相当）をプロンプトに埋め込み
// ============================================================
window.OFUSA_MIN_WAGE = { // 令和7年度(2025年10月改定)。毎年10月改定時に更新すること
  "北海道":1075,"青森":1029,"岩手":1031,"宮城":1038,"秋田":1031,"山形":1032,"福島":1033,
  "茨城":1074,"栃木":1068,"群馬":1063,"埼玉":1141,"千葉":1140,"東京":1226,"神奈川":1225,
  "新潟":1050,"富山":1062,"石川":1054,"福井":1053,"山梨":1052,"長野":1061,"岐阜":1065,
  "静岡":1097,"愛知":1140,"三重":1087,"滋賀":1080,"京都":1122,"大阪":1177,"兵庫":1116,
  "奈良":1051,"和歌山":1045,"鳥取":1030,"島根":1033,"岡山":1047,"広島":1085,"山口":1043,
  "徳島":1046,"香川":1036,"愛媛":1033,"高知":1023,"福岡":1057,"佐賀":1030,"長崎":1031,
  "熊本":1034,"大分":1035,"宮崎":1023,"鹿児島":1026,"沖縄":1023 };
window.OFUSA_MIN_WAGE_AVG = 1121; // 令和7年度 地域別最低賃金の全国加重平均（2025年10月）。毎年10月改定時に更新すること
// ver.20261112.08: 令和8年度（2026年10月〜12月に順次発効）。厚労省「令和8年度地域別最低賃金額答申状況」より。
//   判定には「今日」と「雇用契約の開始日」の遅い方の日付で、発効済みの額を使う（発効前は令和7年度の額）。
window.OFUSA_MIN_WAGE_R8 = {
  "北海道":[1131,"2026-10-01"],"青森":[1090,"2026-10-29"],"岩手":[1090,"2026-12-01"],"宮城":[1098,"2026-10-01"],"秋田":[1090,"2026-10-14"],"山形":[1092,"2026-10-30"],"福島":[1094,"2026-10-16"],
  "茨城":[1136,"2026-10-18"],"栃木":[1125,"2026-10-01"],"群馬":[1120,"2026-10-03"],"埼玉":[1196,"2026-10-01"],"千葉":[1195,"2026-10-01"],"東京":[1280,"2026-10-01"],"神奈川":[1279,"2026-10-01"],
  "新潟":[1108,"2026-10-01"],"富山":[1119,"2026-10-01"],"石川":[1113,"2026-10-03"],"福井":[1112,"2026-10-04"],"山梨":[1113,"2026-11-01"],"長野":[1117,"2026-10-02"],"岐阜":[1121,"2026-10-01"],
  "静岡":[1154,"2026-10-15"],"愛知":[1195,"2026-10-01"],"三重":[1143,"2026-10-01"],"滋賀":[1136,"2026-10-03"],"京都":[1180,"2026-11-16"],"大阪":[1231,"2026-10-01"],"兵庫":[1172,"2026-10-01"],
  "奈良":[1107,"2026-10-04"],"和歌山":[1101,"2026-10-03"],"鳥取":[1090,"2026-10-03"],"島根":[1092,"2026-10-10"],"岡山":[1104,"2026-10-02"],"広島":[1141,"2026-10-11"],"山口":[1101,"2026-10-08"],
  "徳島":[1103,"2026-11-01"],"香川":[1092,"2026-10-01"],"愛媛":[1093,"2026-11-01"],"高知":[1086,"2026-10-29"],"福岡":[1114,"2026-10-04"],"佐賀":[1095,"2026-11-15"],"長崎":[1087,"2026-11-02"],
  "熊本":[1092,"2026-12-01"],"大分":[1096,"2026-11-01"],"宮崎":[1085,"2026-10-24"],"鹿児島":[1090,"2026-10-25"],"沖縄":[1086,"2026-12-02"] };
window.OFUSA_MIN_WAGE_AVG_R8 = [1177, "2026-10-01"];   // 全国加重平均（令和8年度）。最初の発効日から使う
/* ver.20261112.17: 変形労働時間制の単位の訳（1-6号）。書類は「（　）単位の変形労働時間制」と単位の語を印字済みなので、
   訳の欄は「1 bulan」「1 tháng」のように期間だけにする。別の言語の訳（ベトナム語版に「1 bulan」など）や
   「Satuan Bulanan」「Đơn vị 1 năm」のように単位の語が入っているときは、その言語の決まった訳に直す */
var _FLEX_TR={ id:['1 bulan','1 tahun'], vi:['1 tháng','1 năm'], en:['1 month','1 year'], ne:['१ महिना','१ वर्ष'], my:['၁ လ','၁ နှစ်'],
  th:['1 เดือน','1 ปี'], zh:['1个月','1年'], ko:['1개월','1년'], km:['១ ខែ','១ ឆ្នាំ'], si:['මාස 1','වසර 1'], mn:['1 сар','1 жил'], tl:['1 buwan','1 taon'] };
function _flexUnitEnFix(lang, ja, en){
  var t=_FLEX_TR[lang]; ja=String(ja||'').normalize('NFKC'); en=String(en||'').trim();
  var kind = /年/.test(ja) ? 1 : (/(ヶ|か|カ|ケ|箇)?月/.test(ja) ? 0 : -1);
  if(!t || kind<0) return en.replace(/^(satuan|đơn vị|per)\s+/i,'').replace(/\s*(unit|単位|单位|단위|нэгжийн|нэгж)$/i,'').trim();
  if(!en) return t[kind];
  var known=false; Object.keys(_FLEX_TR).forEach(function(k){ _FLEX_TR[k].forEach(function(x){ if(x.replace(/\s/g,'').toLowerCase()===en.replace(/\s/g,'').toLowerCase()) known=true; }); });
  if(known || /satuan|bulanan|tahunan|đơn vị|unit|単位|单位|단위|нэгж|^bulan$|^tahun$|^1?\s*(nam|thang)$/i.test(en) || /[ぁ-んァ-ヶ一-龥]/.test(en) && lang!=='zh') return t[kind];
  return en;
}
window._flexUnitEnFix=_flexUnitEnFix;
/* ver.20261112.14: 雇用条件セットの会社名・所在地の訳が「英語でない」（別の言語の訳が入っている）か。
   全角の数字・記号は半角にしてから、英字・数字・記号以外の文字や、インドネシア語・ベトナム語などの住所の語があれば英語でないとみなす */
function _ofusaNotEnglish(s){
  s=String(s||'').normalize('NFKC').replace(/[・ー－―‐〜～「」『』（）、。]/g,'').replace(/[āáàâ]/gi,'a').replace(/[ēéèê]/gi,'e').replace(/[īíìî]/gi,'i').replace(/[ōóòô]/gi,'o').replace(/[ūúùû]/gi,'u').trim(); if(!s) return false;   // ローマ字の長音記号（ō など）は英語あつかい
  return /[^\x00-\x7F]/.test(s) || /\b(Kota|Prefektur|Kabupaten|Provinsi|Kecamatan|Jalan|Thanh pho|Tinh|Quan|Phuong|Distrik)\b/i.test(s);
}
// 会社の所在地（日本語）と雇用条件セットの所在地（日本語）が同じ場所か（空白・全角半角・「番地」などの違いは無視）
function _ofusaSameAddr(a,b){
  var n=function(x){ return String(x||'').normalize('NFKC').replace(/\s/g,'').replace(/[丁目番地号の－ー―‐-]/g,''); };
  return !!n(a) && n(a)===n(b);
}
// ver.20261112.08: 案シスの「min_wages」表（定期タスクが厚労省の発表から自動更新）を読み、上の表より優先して使う。読めなければ上の表を使う
window.OFUSA_MW_DB=null;
async function _mw16_loadDB(){
  try{
    var rows=await sb('min_wages?select=pref,wage,effective_date,fiscal_year&order=effective_date.asc');
    if(!Array.isArray(rows) || rows.length<40) return;
    var m={}; rows.forEach(function(r){ var k=String(r.pref||''); if(!k||!r.wage||!r.effective_date) return; (m[k]=m[k]||[]).push({v:Number(r.wage), eff:String(r.effective_date).slice(0,10), fy:Number(r.fiscal_year)}); });
    window.OFUSA_MW_DB=m;
  }catch(e){ console.warn('[min_wages]', e); }
}
setTimeout(function(){ try{ if(document.getElementById('es_salaryMonthly') || document.getElementById('es_salaryHourly')) _mw16_loadDB(); }catch(e){} }, 1500);
function _mw16_fmtD(d){ return String(d).replace(/^(\d+)-0?(\d+)-0?(\d+)$/,'$1年$2月$3日'); }
function _mw16_fyLabel(fy){ return fy ? ('令和'+(fy-2018)+'年度') : ''; }
// 案シスの表から「判定日に発効済みの最新」と「その次（まだ発効していない額）」を取る
function _mw16_fromDB(key){
  var list=(window.OFUSA_MW_DB||{})[key]; if(!list || !list.length) return null;
  var ref=_mw16_refDate(), cur=null, next=null;
  list.forEach(function(r){ if(r.eff<=ref) cur=r; else if(!next) next=r; });
  if(!cur) return null;
  return {v:cur.v, label:_mw16_fyLabel(cur.fy)+'・'+_mw16_fmtD(cur.eff)+'発効', next:next?{v:next.v, eff:_mw16_fmtD(next.eff), fy:next.fy}:null};
}
// 判定に使う日付：今日と雇用契約の開始日の遅い方（YYYY-MM-DD）
function _mw16_refDate(){
  var d=new Date(), today=d.getFullYear()+'-'+('0'+(d.getMonth()+1)).slice(-2)+'-'+('0'+d.getDate()).slice(-2);
  var y=_mw16_num('es_contractStartY'), m=_mw16_num('es_contractStartM'), dd=_mw16_num('es_contractStartD'), st='';
  if(y>=2000 && m>=1 && m<=12) st=y+'-'+('0'+m).slice(-2)+'-'+('0'+(dd||1)).slice(-2);
  return (st && st>today) ? st : today;
}
// その都道府県の最低賃金（{v:額, label:'令和8年度（2026-10-01発効）'}）
function _mw16_minWage(pref){
  var _db=_mw16_fromDB(pref); if(_db) return _db;
  var r8=(window.OFUSA_MIN_WAGE_R8||{})[pref], ref=_mw16_refDate();
  if(r8 && ref>=r8[1]) return {v:r8[0], label:'令和8年度・'+r8[1].replace(/^(\d+)-0?(\d+)-0?(\d+)$/,'$1年$2月$3日')+'発効'};
  var v=(window.OFUSA_MIN_WAGE||{})[pref];
  return {v:v, next:(r8?{v:r8[0], eff:r8[1].replace(/^(\d+)-0?(\d+)-0?(\d+)$/,'$1年$2月$3日'), fy:2026}:null), label:'令和7年度'+(r8?'（令和8年度 '+r8[0]+'円は'+r8[1].replace(/^(\d+)-0?(\d+)-0?(\d+)$/,'$1年$2月$3日')+'発効）':'')};
}
function _mw16_avg(){
  var _db=_mw16_fromDB('全国加重平均'); if(_db) return {v:_db.v, label:_db.label};
  var a=window.OFUSA_MIN_WAGE_AVG_R8; if(a && _mw16_refDate()>=a[1]) return {v:a[0], label:'令和8年度'};
  return {v:window.OFUSA_MIN_WAGE_AVG||0, label:'令和7年度'};
}
// ver.20261109.07: 建設の報酬基準用の所定内賃金（基本給＋毎月固定の手当。最低賃金法で除く通勤・精皆勤・家族手当と、時間外・深夜・休日の手当、固定残業代は除く）
function _mw16_shoteinai(){
  var base=_mw16_num('es_salaryMonthly'), sum=base, parts=[base?('基本給'+base):''];
  for(var i=1;i<=6;i++){
    var nm=_mw16_val('es_a'+i+'Name'), am=_mw16_num('es_a'+i+'Amt'); if(!am) continue;
    if(/通勤|皆勤|精勤|残業|時間外|深夜|休日|家族/.test(nm) || (window._ofAllowUnit&&window._ofAllowUnit(i))) { parts.push(nm+am+'(除外)'); continue; }
    sum+=am; parts.push((nm||('手当'+i))+am);
  }
  return {sum:sum, detail:parts.filter(Boolean).join('＋')};
}
function _mw16_num(id){
  var e=document.getElementById(id); if(!e) return 0;
  var t=String(e.value||'').replace(/[０-９]/g,function(c){return String.fromCharCode(c.charCodeAt(0)-0xFEE0);}).replace(/[,，、\s　円]/g,'');
  var n=parseFloat(t); return isNaN(n)?0:n;
}
function _mw16_val(id){ var e=document.getElementById(id); return e?String(e.value||'').trim():''; }
function _mw16_pref(){
  var src=(_mw16_val('es_officeAddress')||_mw16_val('es_orgAddress')||'');
  for(var k in OFUSA_MIN_WAGE){ if(src.indexOf(k)>=0) return k; }
  return '';
}
function _mw16_jippi(base){
  var cb=document.getElementById(base+'Jippi'); var est=document.getElementById(base+'Est');
  return !!(cb&&cb.checked)||/実費/.test((est&&est.value)||'');
}
function _aiCheck16Local(rules){
  var checks=[];
  function add(sev,cat,title,detail,page){ checks.push({severity:sev,category:cat,title:title,detail:detail,src:'計算',page:page||''}); }
  // D/E. 最低賃金（基本給ベース）
  var pref=_mw16_pref();
  var th=(typeof _p16AvgMonthHours==='function') ? _p16AvgMonthHours().h : (_mw16_num('es_monthlyH')+_mw16_num('es_monthlyMin')/60);   // ver.20261119.10: 年間の所定労働時間があれば ÷12 の1か月平均（労基則19条・最賃則2条）
  var hourly=_mw16_num('es_salaryHourly');
  var monthly=_mw16_num('es_salaryMonthly');
  // ver.20261109.09: 最低賃金は基本給だけでなく、算入される手当も足して判定（精皆勤・通勤・家族・固定残業や夜勤などの割増・臨時・賞与は除く＝最低賃金法の除外賃金）
  var _mwAllow=0, _mwAllowNames=[];
  for(var _mi=1; _mi<=6; _mi++){ var _mn=_mw16_val('es_a'+_mi+'Name'), _ma=_mw16_num('es_a'+_mi+'Amt'); if(_ma && !(window._ofAllowUnit&&window._ofAllowUnit(_mi)) && !/固定残業|みなし|残業|時間外|深夜|夜勤|休日出勤|通勤|家族|扶養|精勤|皆勤|臨時|賞与/.test(_mn)){ _mwAllow+=_ma; _mwAllowNames.push(_mn||('手当'+_mi)); } }
  if(!hourly && monthly && th>0) hourly=Math.round((monthly+_mwAllow)/th);
  var isKensetsu=/建設/.test(_mw16_val('es_applicantField')+_mw16_val('es_applicantFieldEn'));
  if(pref && hourly){
    var _mwo=_mw16_minWage(pref), mw=_mwo.v;
    if(hourly<mw) add('out','最低賃金','最低賃金割れ（'+pref+'）','時給換算 '+hourly+'円 < 最低賃金 '+mw+'円（'+_mwo.label+'）。（月給'+(_mwAllow?'＋算入手当［'+_mwAllowNames.join('・')+'］':'')+'）÷月所定労働時間で判定。','P5');
    else add('ok','最低賃金','最低賃金クリア（'+pref+'）','時給換算 '+hourly+'円 ≥ '+mw+'円（'+_mwo.label+'）。','P5');
    if(_mwo.next && hourly>=mw && hourly<_mwo.next.v) add('warn','最低賃金','もうすぐ最低賃金を下回ります（'+pref+'）','時給換算 '+hourly+'円。'+_mwo.next.eff+'から最低賃金が '+_mwo.next.v+'円'+(_mwo.next.fy?'（'+_mw16_fyLabel(_mwo.next.fy)+'）':'')+'に上がるため、それ以降は下回ります。','P5');   // ver.20261112.08
    // ver.20261124.02: 換算時給が最低賃金と同じか数円上だけのとき、入管から「説明書と求人票」を求められた例がある（追完6件）
    else if(hourly>=mw && hourly-mw<=4) add('warn','最低賃金','最低賃金とほぼ同じです（'+pref+'）','時給換算 '+hourly+'円・最低賃金 '+mw+'円（差 '+(hourly-mw)+'円）。入管から「日本人と同等以上であることの説明書」と求人票（近くの同じ仕事でも可）を求められた例があります。説明できるか確認してください。','P5');
    if(isKensetsu){
      // ver.20261109.07: 建設は「所定内賃金÷月所定労働時間」が、地域別最低賃金×1.1 と 全国加重平均×1.1 のどちらも下回らないこと（国交省 受入計画の認定基準）
      var stn=_mw16_shoteinai(), _avo=_mw16_avg(), avg=_avo.v;
      var _hr=(!monthly)?_mw16_num('es_salaryHourly'):0, hk;
      if(_hr){ var _al=stn.sum; hk=th>0 ? Math.floor(_hr+_al/th) : _hr; stn.detail='時給'+_hr+(_al?'＋手当（'+stn.detail+'）÷月'+th.toFixed(1)+'h':''); }   // ver.20261109.08: 時給は 時給＋手当÷月時間
      else hk=(th>0 ? Math.floor(stn.sum/th) : hourly);
      var needR=Math.ceil(mw*1.1), needA=Math.ceil(avg*1.1), need=Math.max(needR,needA);
      var basis=(needA>needR?'全国加重平均（'+_avo.label+'）'+avg+'円×1.1＝'+needA+'円':pref+'最賃（'+_mwo.label+'）'+mw+'円×1.1＝'+needR+'円')+'（地域別×1.1＝'+needR+'円／全国加重平均×1.1＝'+needA+'円の高い方）';
      if(hk<need) add('out','建設報酬基準','建設の報酬基準を下回っています','時給換算 '+hk+'円 < '+need+'円。'+basis+'。'+(_hr?stn.detail+' で計算。':'所定内賃金 '+stn.detail+' ÷ 月'+th.toFixed(1)+'h で計算。'),'P5');
      else add('ok','建設報酬基準','建設の報酬基準クリア','時給換算 '+hk+'円 ≥ '+need+'円。'+basis+'。','P5');
    }
  } else if(!pref){
    add('warn','最低賃金','就業場所の都道府県を判定できません','事業所所在地・所属機関住所から都道府県を読めませんでした。手動で最低賃金を確認してください。','P5');
  }
  // G. 控除合計・手取り
  var parts=[['es_deductTax','税金'],['es_deductSocialIns','社会保険料'],['es_deductEmpIns','雇用保険料']];
  var jparts=[['es_deductFood','食費'],['es_deductHousing','居住費'],['es_deductUtility','水道光熱費'],['es_deductOther1Amount','その他①'],['es_deductOther2Amount','その他②'],['es_deductOther3Amount','その他③'],['es_deductOther4Amount','その他④']];
  var sum=0, detail=[];
  parts.forEach(function(x){ var n=_mw16_num(x[0]); if(n){sum+=n; detail.push(x[1]+n);} });
  jparts.forEach(function(x){ var n=_mw16_num(x[0]); if(!n) return; if(_mw16_jippi(x[0])){ detail.push(x[1]+n+'(実費・除外)'); } else { sum+=n; detail.push(x[1]+n);} });
  var dt=_mw16_num('es_deductTotal');
  if(dt||sum){
    if(Math.abs(sum-dt)<=1) add('ok','控除整合','控除内訳の合計と控除合計が一致','内訳計 '+sum+'円 ＝ 控除合計 '+dt+'円。','P7');
    else add('out','控除整合','控除内訳の合計と控除合計が不一致','内訳計 '+sum+'円 ≠ 控除合計 '+dt+'円（差 '+(sum-dt)+'円）。['+detail.join(' / ')+']','P7');
  }
  var st=_mw16_num('es_salaryTotal')||monthly; var np=_mw16_num('es_netPay');
  // 手取り＝支払概算総額−控除合計（実費は入れない）。控除合計は実費除外の内訳計を正とし、内訳が無ければ欄の値を使う
  var deductBase=(sum>0)?sum:dt;
  if(st&&np&&deductBase){
    var expectedNet=st-deductBase;
    var baseLabel=(sum>0)?'控除(実費除外の内訳計) '+deductBase:'控除合計欄 '+deductBase;
    if(Math.abs(expectedNet-np)<=1) add('ok','手取り整合','手取り＝支払概算総額−控除合計（実費除外）が一致','支払概算 '+st+' − '+baseLabel+' ＝ '+np+'円。','P7');
    else add('out','手取り整合','手取り額が計算と不一致','支払概算 '+st+' − '+baseLabel+' ＝ '+expectedNet+'円 のはずが、手取り欄は '+np+'円（差 '+(np-expectedNet)+'円）。','P7');
  }
  // B. 週＝年÷52.14（G13）
  var yh=_mw16_num('es_yearlyH')+_mw16_num('es_yearlyMin')/60;
  var wh=_mw16_num('es_weeklyH')+_mw16_num('es_weeklyMin')/60;
  var isNogyo=/農業|漁業/.test(_mw16_val('es_applicantField'));
  if(yh&&wh){
    var calc=yh/52.14;
    if(Math.abs(calc-wh)>0.6) add('warn','労働時間','週所定労働時間が年間÷52.14と乖離','年間'+yh.toFixed(1)+'h÷52.14＝'+calc.toFixed(2)+'h に対し週欄 '+wh.toFixed(2)+'h。（週＝1日×日数では判定しません）','P2');
    else add('ok','労働時間','週所定労働時間は年間÷52.14と整合','週 '+wh.toFixed(2)+'h ≒ 年間÷52.14（'+calc.toFixed(2)+'h）。','P2');
    if(calc>40.05 && !isNogyo) add('out','労働時間','週の法定労働時間40hを超過','年間÷52.14＝'+calc.toFixed(2)+'h。変形労働時間制の要件を確認してください。','P2');
    if(calc>40.05 && isNogyo) add('ok','労働時間','週40h超だが農業・漁業のため適用除外','労基法41条により労働時間・休日規定は適用除外（年休は通常どおり）。','P2');
  }
  // C. 休憩・年休
  var dh=_mw16_num('es_dailyHours')+_mw16_num('es_dailyMins')/60; var br=_mw16_num('es_breakTime');
  if(dh>8&&br<60) add('out','休憩','休憩が不足（8h超は60分必要）','1日 '+dh.toFixed(2)+'h に対し休憩 '+br+'分。','P4');
  else if(dh>6&&br<45) add('out','休憩','休憩が不足（6h超は45分必要）','1日 '+dh.toFixed(2)+'h に対し休憩 '+br+'分。','P4');
  else if(dh&&br) add('ok','休憩','休憩時間は法定を満たす','1日 '+dh.toFixed(2)+'h／休憩 '+br+'分。','P4');
  var pl=_mw16_num('es_paidLeave');
  if(pl&&pl<10) add('out','年休','年次有給休暇が法定（10日）未満','6か月継続勤務後 '+pl+'日。10日以上必要。','P4');
  // 年間休日＋年間所定労働日数＝365（うるう年は考慮しない・365日固定）
  var ah=_mw16_num('es_annualHolidays'); var yd=_mw16_num('es_yearlyDays');
  if(ah&&yd){
    var expectDays=365-ah;
    if(yd===expectDays) add('ok','年間日数','年間休日と労働日数の整合（365日基準）','365 − 年間休日 '+ah+'日 ＝ 労働日 '+expectDays+'日。','P4');
    else add('out','年間日数','年間休日と年間所定労働日数が365日基準と不一致','365 − 年間休日 '+ah+'日 ＝ '+expectDays+'日 のはずが、年間所定労働日数欄は '+yd+'日（差 '+(yd-expectDays)+'日）。うるう年は考慮せず365日で統一してください。','P4');
  }
  // 業務区分: 分野×業務区分のマスタ照合（案シス FIELD_CATEGORY_MAP と同一。DBのfield_categoriesから）
  var fcMap=(rules&&rules.field_categories)||null;
  var fldRaw=_mw16_val('es_applicantField');
  var catRaw=_mw16_val('es_category');
  if(fcMap&&fldRaw&&catRaw){
    var norm=function(t){return String(t||'').replace(/[\s　]/g,'');};
    var head=function(t){return norm(t).split('（')[0];};
    var fld=norm(fldRaw), cat=norm(catRaw);
    var fldKey=null;
    for(var k in fcMap){ if(norm(k)===fld){ fldKey=k; break; } }
    if(!fldKey){ for(var k2 in fcMap){ if(head(k2)===head(fldRaw) && (norm(k2).indexOf('１号')>=0)===(fld.indexOf('１号')>=0) && (norm(k2).indexOf('２号')>=0)===(fld.indexOf('２号')>=0)){ fldKey=k2; break; } } }
    if(!fldKey){
      add('warn','業務区分','分野名がマスタに見つかりません','分野「'+fldRaw+'」が分野別業務区分マスタに無いため照合できませんでした。分野名の表記を確認してください。','P2');
    } else {
      var list=fcMap[fldKey]||[];
      var hit=list.some(function(c){ return norm(c)===cat; });
      // 省略形（「土木」など括弧なし）のみ先頭一致を許可。括弧つきで不一致＝号数違い等は許可しない
      if(!hit && cat.indexOf('（')<0) hit=list.some(function(c){ return head(c)===head(catRaw) && head(catRaw)!==''; });
      if(hit) add('ok','業務区分','分野×業務区分の組み合わせはマスタと一致','分野「'+fldKey+'」の区分として「'+catRaw+'」を確認。','P2');
      else add('out','業務区分','業務区分が分野のマスタにありません','分野「'+fldKey+'」に「'+catRaw+'」は登録されていません（号数違いを含む）。有効な区分: '+list.map(function(c){return c.split('（')[0];}).join('／'),'P2');
    }
  }
  // E/H. 建設の昇給要件
  if(isKensetsu){
    var rc=_mw16_val('es_raiseCondition');
    if(rc && !/1[,，]?000円/.test(rc)) add('warn','昇給','建設の昇給要件（月1,000円以上）が文言から読めません','昇給条件:「'+rc.substring(0,60)+'…」。年1回・1,000円/月以上の明記を推奨。','P5');
  }
  // ver.20261109.09: 差戻しの多い項目を計算チェックに追加（時給換算・固定残業代・契約期間・変形労働）
  //   手当のうち、割増賃金の計算に入れないもの（固定残業・通勤・家族・住宅・別居・子女教育・精皆勤・臨時）は時給換算から除く
  var _exAllow=/固定残業|みなし|残業|時間外|深夜|夜勤|休日出勤|通勤|家族|扶養|住宅|別居|子女|精勤|皆勤|臨時|賞与/;
  var allowIn=0, allowInNames=[], fixedInAllow=[];
  for(var ai=1; ai<=6; ai++){
    var an=_mw16_val('es_a'+ai+'Name'), aa=_mw16_num('es_a'+ai+'Amt');
    if(!an && !aa) continue;
    if(/固定残業|みなし/.test(an)) fixedInAllow.push(an||('手当'+ai));
    if(aa && (typeof _p16AllowIn==='function' ? _p16AllowIn(ai) : !_exAllow.test(an))){ allowIn+=aa; allowInNames.push((an||('手当'+ai))+aa); }   // ver.20261119.10: 選んだ手当
  }
  try{ if(typeof _p16AllowInfo==='function'){ var _hn=[]; for(var _hi=1;_hi<=6;_hi++){ var _hnm=_mw16_val('es_a'+_hi+'Name'); if(_hnm && _mw16_num('es_a'+_hi+'Amt') && _p16AllowInfo(_hi).need) _hn.push(_hnm); }
    if(_hn.length) add('warn','時給換算','手当の払い方が選ばれていません（'+_hn.join('・')+'）','家族・通勤・別居・子女教育・住宅手当は、人数・距離・費用などに応じて額が変わるなら換算時給に入れず、全員同じ額なら入れます（労働基準法施行規則21条）。左の「換算時給」の下で選んでください。','P5'); } }catch(_he){}   // ver.20261119.10
  var ch=_mw16_num('es_calcHourly');
  if(ch && monthly && th>0){
    var expH=(monthly+allowIn)/th;
    if(Math.abs(expH-ch)>1) add('warn','時給換算','換算時給が計算と合いません','（月給 '+monthly+(allowIn?' ＋ 手当 '+allowIn+'［'+allowInNames.join('・')+'］':'')+'）÷ 1か月平均の所定 '+th.toFixed(1)+'h ＝ '+Math.floor(expH+1e-9)+'円（1円未満切り捨て） に対し、換算時給欄は '+ch+'円。入れる手当の範囲を確認してください（固定残業・夜勤など割増の手当、通勤・家族・住宅・精皆勤などは除いて計算）。'+(window._docCheckMode?'（書類を開くと、計算どおりに直ります）':''),'P5');
    else add('ok','時給換算','換算時給は（月給＋手当）÷1か月平均の所定労働時間と一致','換算時給 '+ch+'円。','P5');
  }
  var foA=_mw16_num('es_fixedOTAmount'), foH=_mw16_num('es_fixedOTHours');
  if(foA && fixedInAllow.length) add('out','固定残業代','固定残業代が手当欄にも入っています','手当欄の「'+fixedInAllow.join('・')+'」と固定残業代欄（'+foA+'円）の両方にあります。固定残業代欄だけに書き、手当からは外してください。','P5');
  var baseH=ch||((monthly&&th>0)?Math.floor(monthly/th+1e-9):0);   // ver.20261208.12: 時給は1円未満切り捨て
  if(foA && foH && baseH){
    var expFo=foH*baseH*1.25;
    if(foA+1<Math.floor(expFo)) add('warn','固定残業代','固定残業代が割増（1.25倍）の計算より少ない','固定残業 '+foH+'h × 時給 '+baseH+'円 × 1.25 ＝ '+Math.floor(expFo)+'円 に対し、固定残業代は '+foA+'円。','P5');
    else add('ok','固定残業代','固定残業代は時間×時給×1.25以上','固定残業 '+foH+'h／'+foA+'円。','P5');
  }
  // 契約期間：作成日 ≦ 開始日 ＜ 終了日（年が空なら判定しない）
  var _d=function(p){ var y=_mw16_num('es_'+p+'Y'), m=_mw16_num('es_'+p+'M'), d=_mw16_num('es_'+p+'D'); if(!y||!m||!d) return null; if(y<1900) y+=2018; return new Date(y, m-1, d); };   // 令和の年数は西暦に直す
  var _fmt=function(t){ return t.getFullYear()+'/'+(t.getMonth()+1)+'/'+t.getDate(); };
  var dCr=_d('create'), dSt=_d('contractStart'), dEn=_d('contractEnd'), dEt=_d('entry');
  if(dSt && dEn && dEn<=dSt) add('out','契約期間','契約の終わりが始まりより前です','開始 '+_fmt(dSt)+' ／ 終了 '+_fmt(dEn)+'。','P1');
  if(dCr && dSt && dCr>dSt) add('warn','契約期間','作成日が契約の開始日より後です','作成日 '+_fmt(dCr)+' ／ 開始 '+_fmt(dSt)+'。','P1');
  if(dEt && dSt && dSt<dEt) add('warn','契約期間','契約の開始日が入国予定日より前です','入国予定 '+_fmt(dEt)+' ／ 開始 '+_fmt(dSt)+'。','P1');
  if(dSt && dEn && dEn>dSt && !(dCr && dCr>dSt)) add('ok','契約期間','契約期間の前後関係は正しい',_fmt(dSt)+'〜'+_fmt(dEn)+'。','P1');
  // 変形労働：適用ありなら単位が必要
  var flx=_mw16_val('es_flexFlg');
  if(/適用あり|有/.test(flx) && !_mw16_val('es_flexUnit')) add('out','変形労働','変形労働「適用あり」なのに単位が空です','「1ヶ月」「1年」などの単位を入れてください。','P3');
  return checks;
}

// ver.20261109.09: 1-6号を保存したら自動チェックし、結果をタスクのコメント（案シスの💬）に追記する。
//   ・補助用。止めたりはしない。依頼者のコメントは消さず、末尾の「🤖自動チェック」欄だけを毎回書き換える
//   ・修正タスク（11）が依頼中／作業中／確認待ちならそちら、なければ1-6作成タスク（1）に書く
//   ・AIは使わない（APIキー不要・全員に効く）。代表者名は会社情報（companies）の最新と照合する
window.C16_MARK_START='━━ 🤖自動チェック';
window.C16_MARK_END='━━ 自動チェックここまで ━━';
async function autoCheck16ToComment(caseId, companyId){
  if(!caseId) return;
  var rules=null; try{ rules=await _check16LoadRules(); }catch(e){}
  var checks=_aiCheck16Local(rules);
  // 代表者（会社情報の最新と照合。代表者は3人まで登録できるので、どれかと一致すればOK）
  if(companyId){
    try{
      var co=await sb('companies?select=rep_name,rep_title,rep2_name,rep2_title,rep3_name,rep3_title&id=eq.'+encodeURIComponent(companyId));
      co=co&&co[0];
      var nz=function(s){ return String(s||'').replace(/[\s　]/g,''); };
      var fn=nz(_mw16_val('es_repName')), ft=nz(_mw16_val('es_repTitle'));
      if(co && fn){
        var reps=[[co.rep_name,co.rep_title],[co.rep2_name,co.rep2_title],[co.rep3_name,co.rep3_title]].filter(function(r){return nz(r[0]);});
        if(reps.length){
          var hit=reps.filter(function(r){ return nz(r[0])===fn; })[0];
          if(!hit) checks.push({severity:'warn',category:'代表者',title:'代表者名が会社情報と違います',detail:'書類：'+_mw16_val('es_repName')+' ／ 会社情報：'+reps.map(function(r){return r[0];}).join('・')+'。代表者が変わっていないか確認してください。',src:'計算',page:'P1'});
          else if(nz(hit[1]) && ft && nz(hit[1])!==ft) checks.push({severity:'warn',category:'代表者',title:'代表者の役職が会社情報と違います',detail:'書類：'+_mw16_val('es_repTitle')+' ／ 会社情報：'+hit[1]+'。',src:'計算',page:'P1'});
          else checks.push({severity:'ok',category:'代表者',title:'代表者は会社情報と一致',detail:'',src:'計算',page:'P1'});
        }
      }
    }catch(e){ console.warn('[autoCheck16] 会社情報の読込失敗', e); }
  }
  var outs=checks.filter(function(c){return c.severity==='out';});
  var warns=checks.filter(function(c){return c.severity==='warn';});
  var oks=checks.filter(function(c){return c.severity==='ok';});
  var now=new Date(); var jst=new Date(now.getTime()+(9*60+now.getTimezoneOffset())*60000);
  var stamp=(jst.getMonth()+1)+'/'+jst.getDate()+' '+('0'+jst.getHours()).slice(-2)+':'+('0'+jst.getMinutes()).slice(-2);
  var lines=[C16_MARK_START+' '+stamp+'（1-6保存時・参考） ━━'];
  lines.push('⛔ 要修正 '+outs.length+'件 ／ ⚡ 要確認 '+warns.length+'件 ／ ✅ OK '+oks.length+'件');
  outs.concat(warns).slice(0,8).forEach(function(c){
    var d=String(c.detail||'').replace(/\s+/g,' ');
    if(d.length>110) d=d.substring(0,110)+'…';
    lines.push((c.severity==='out'?'⛔ ':'⚡ ')+c.title+(d?'：'+d:''));
  });
  if(outs.length+warns.length>8) lines.push('…ほか '+(outs.length+warns.length-8)+'件（Saysayの「🧬 AI判定」で全件見られます）');
  if(!outs.length && !warns.length) lines.push('自動で見られる項目に問題は見つかりませんでした。');
  lines.push(C16_MARK_END);
  var block=lines.join('\n');
  // 書き込むタスクを決める（書く直前に読み直して、ほかの人のコメントを消さない）
  var rows=await sb('doc_tasks?select=task_index,status,assignee_comment&case_id=eq.'+encodeURIComponent(caseId)+'&task_index=in.(1,11)');
  rows=rows||[];
  var t11=rows.filter(function(r){return r.task_index===11 && [1,2,3].indexOf(Number(r.status))>=0;})[0];
  var t1=rows.filter(function(r){return r.task_index===1;})[0];
  var target=t11||t1;
  if(!target) return;   // タスクが無い案件には作らない
  var cur=String(target.assignee_comment||'');
  var si=cur.indexOf(C16_MARK_START), ei=cur.indexOf(C16_MARK_END);
  var base=(si>=0 && ei>si) ? (cur.substring(0,si)+cur.substring(ei+C16_MARK_END.length)) : cur;
  base=base.replace(/\s+$/,'');
  var next=(base?base+'\n\n':'')+block;
  if(next===cur) return;
  await sb('doc_tasks?case_id=eq.'+encodeURIComponent(caseId)+'&task_index=eq.'+target.task_index,{method:'PATCH',headers:{'Prefer':'return=minimal'},body:JSON.stringify({assignee_comment:next})});
  return {taskIndex:target.task_index, outs:outs.length, warns:warns.length};
}
window.autoCheck16ToComment=autoCheck16ToComment;
window._check16RulesCache = null;
async function _check16LoadRules(){
  if(window._check16RulesCache) return window._check16RulesCache;
  try{
    var rows = await sb("settings?select=value&key=eq.saysay_check16_rules");
    if(rows && rows[0] && rows[0].value){ window._check16RulesCache = JSON.parse(rows[0].value); }
  }catch(e){ console.warn('[check16] ルール読込失敗', e); }
  return window._check16RulesCache;
}
window.aiCheck16 = async function(){
  var rules = await _check16LoadRules();
  var local=_aiCheck16Local(rules);
  var vals={};
  document.querySelectorAll('[id^="es_"]').forEach(function(e){
    if(!e.id||e.id.includes('${')) return;
    if(e.type==='checkbox'){ if(e.checked) vals[e.id]='checked'; return; }
    var v=String(e.value||'').trim(); if(v) vals[e.id]=v;
  });
  // ver.20261221.03: AIの鍵はブラウザに置かない（中-30）。ログインしていれば中継（anken-ai-proxy）を通してAIで判定する
  var aiTok=''; try{ var _t0=_sbToken(); if(_sbUserTokOk(_t0)) aiTok=_t0; }catch(e){}
  var aiChecks=[]; var aiErr='';
  window._c16Last={checks:local.slice(), rules:rules};
  _renderCheckPanel(local, [], rules, {loading: !!aiTok, note: aiTok?'':'ログインが切れているため、自動計算のチェックのみ表示しています（ログインし直すとAIの判定も出ます）。'});
  if(aiTok){
    try{
      var aiRuleText='';
      if(rules&&rules.pages){
        rules.pages.forEach(function(pg){
          (pg.rules||[]).forEach(function(r){ if(r.engine==='ai') aiRuleText+='['+pg.page+'] '+r.category+'：'+r.title+'（'+r.desc+'）\n'; });
        });
      }
      var guards=(rules&&rules.ai_guards)?rules.ai_guards.map(function(g,i){return (i+1)+'. '+g;}).join('\n'):'';
      var prompt='あなたは特定技能の雇用条件書（参考様式1-6号）の提出前チェック担当です。以下の入力値（Saysayの1-6号フォーム）を点検してください。\n'
        +'【判定項目（ページ順）】\n'+aiRuleText
        +'【過検知防止・厳守】\n'+guards+'\n'
        +'【自動計算済みの結果（参考・再指摘不要）】'+JSON.stringify(local.map(function(c){return c.severity+':'+c.title;}))+'\n'
        +'【入力値】'+JSON.stringify(vals)+'\n'
        +'出力はJSONのみ（前置き・コードブロック禁止）: {"checks":[{"page":"P1〜P7または全体","severity":"out|warn|ok","category":"...","title":"...","detail":"..."}]} 。out=提出不可級、warn=要確認、ok=問題なし確認済み。最大10件、okは重要なもの2件まで。';
      var r=await fetch(SB_URL+'/functions/v1/anken-ai-proxy',{
        method:'POST',
        headers:{'Content-Type':'application/json','Authorization':'Bearer '+aiTok,'anthropic-version':'2023-06-01'},
        body:JSON.stringify({model:'claude-sonnet-4-6',max_tokens:2500,messages:[{role:'user',content:prompt}]})
      });
      var j=await r.json();
      if(!r.ok || (j&&j.error)) throw new Error((j&&j.error&&j.error.message)||('AI '+r.status));
      var txt=(j&&j.content&&j.content[0]&&j.content[0].text)||'';
      txt=txt.replace(/```json|```/g,'').trim();
      var parsed=JSON.parse(txt);
      (parsed.checks||[]).forEach(function(c){ c.src='AI'; aiChecks.push(c); });
    }catch(e){ aiErr='AI判定でエラー: '+e.message+'（自動計算の結果のみ表示しています）'; }
    window._c16Last={checks:local.concat(aiChecks), rules:rules};
    _renderCheckPanel(local, aiChecks, rules, {loading:false, note:aiErr});
  }
};
function _c16Keyword(c){
  // 判定分類 → 書類内の目印テキスト（日本語行は全言語版に共通で存在する）
  var t=(c.category||'')+(c.title||'');
  var map=[
    ['休憩','休憩時間'],['年休','年次有給休暇'],['休日','Ⅴ．休日'],
    ['変形労働','変形労働時間制'],['シフト','交代制'],
    ['労働時間','Ⅳ．労働時間'],
    ['最低賃金','基本賃金'],['建設報酬基準','基本賃金'],
    ['手当','諸手当'],['昇給','昇給'],['賞与','賞与'],['退職金','退職金'],
    ['社保','社会保険'],['労働保険','社会保険'],['健康診断','健康診断'],
    ['控除整合','控除する金額'],['手取り整合','手取り'],['別紙','賃金の支払'],
    ['氏名','雇用契約期間'],['日付','雇用契約期間'],['契約期間','雇用契約期間'],['契約の更新','契約の更新'],
    ['就業の場所','Ⅱ．就業の場所'],['業務','Ⅲ．従事すべき業務'],['分野','Ⅲ．従事すべき業務']
  ];
  for(var i=0;i<map.length;i++){ if(t.indexOf(map[i][0])>=0) return map[i][1]; }
  return '';
}
function _c16AnchorY(c, docs, area, pageOrder){
  var areaTop=area.getBoundingClientRect().top;
  var kw=_c16Keyword(c);
  var searchDocs=docs;
  var idx=pageOrder.indexOf(c.page||'');
  if(idx>=0 && docs[idx]) searchDocs=[docs[idx]].concat(docs); // 該当ページを優先して探索
  if(kw){
    for(var d=0;d<searchDocs.length;d++){
      var els=searchDocs[d].querySelectorAll('div,td,span,p,b');
      for(var i=0;i<els.length;i++){
        var el=els[i];
        if(el.offsetHeight>0 && el.offsetHeight<140 && el.textContent && el.textContent.indexOf(kw)>=0){
          // なるべく深い要素へ
          var deeper=el;
          for(var g=0; g<4; g++){
            var child=null;
            for(var k=0;k<deeper.children.length;k++){ if(deeper.children[k].textContent.indexOf(kw)>=0){ child=deeper.children[k]; break; } }
            if(child && child.offsetHeight>0) deeper=child; else break;
          }
          return deeper.getBoundingClientRect().top - areaTop;
        }
      }
      if(d===0 && searchDocs.length>docs.length) continue; // 優先ページで見つからなければ全体へ
    }
  }
  if(idx>=0 && docs[idx]) return docs[idx].offsetTop;
  return 0;
}

// ver.20260913.06: AI判定結果 → 修正依頼の案内文生成（国交省の指摘事項スタイル）
//   カンボジアスタッフは案シスの進捗コメントへ、日本メンバーはそのまま企業への連絡に使える丁寧文。
window.openC16GuideText = function(){
  var data=window._c16Last;
  if(!data||!data.checks||!data.checks.length){ alert('先に「🧬 AI判定」を実行してください。'); return; }
  var items=data.checks.filter(function(c){return c.severity==='out'||c.severity==='warn';});
  if(!items.length){ alert('⛔・⚡の指摘はありません（案内文の対象なし）。'); return; }
  var pageOrder=['P1','P2','P3','P4','P5','P6','P7','P8'];
  var pageLabels={};
  if(data.rules&&data.rules.pages){ data.rules.pages.forEach(function(pg){ pageLabels[pg.page]=pg.label||''; }); }
  var sevOrder={out:0,warn:1};
  items.sort(function(a,b){
    var pa=pageOrder.indexOf(a.page||''), pb=pageOrder.indexOf(b.page||'');
    if(pa<0)pa=99; if(pb<0)pb=99;
    if(pa!==pb) return pa-pb;
    var sa=(a.severity in sevOrder)?sevOrder[a.severity]:9, sb=(b.severity in sevOrder)?sevOrder[b.severity]:9;
    return sa-sb;
  });
  // 既定の振り分け: 入力・計算ミス系＝当社側／事実確認が必要な系＝企業側（項目ごとに切替可）
  var IN_HOUSE=['控除整合','手取り整合','年間日数','労働時間','業務区分','氏名・日付整合','翻訳','別紙'];
  items.forEach(function(c){
    var cat=String(c.category||'')+String(c.title||'');
    c._side = IN_HOUSE.some(function(k){return cat.indexOf(k)>=0;}) ? 'in' : 'corp';
  });
  var co=(document.getElementById('es_orgName')||{}).value||'';
  var applicant=(document.getElementById('es_applicantName')||{}).value||(window._lastCaseInfo&&window._lastCaseInfo.applicant)||'';
  function sectionText(list, corp){
    var t=''; var lastPage=null;
    list.forEach(function(c){
      var pg=(c.page&&pageOrder.indexOf(c.page)>=0)?c.page:null;
      if(pg!==lastPage){
        t+='■ '+(pg?(pg.replace('P','')+'ページ目'+(pageLabels[pg]?'（'+pageLabels[pg]+'）':'')):'全体')+'\n';
        lastPage=pg;
      }
      var detail=String(c.detail||'').trim();
      if(detail && !/[。]$/.test(detail)) detail+='。';
      t+='・【'+String(c.title||'').trim()+'】\n';
      if(corp){
        var tail=(c.severity==='out')?'ご修正をお願いいたします。':'ご確認をお願いいたします。';
        t+='　'+(detail||'')+tail+'\n';
      } else {
        t+='　'+(detail||'')+(c.severity==='out'?'→ 要修正（案シス／Saysayで修正）':'→ 要確認')+'\n';
      }
    });
    return t;
  }
  function buildCorp(){
    var list=items.filter(function(c){return c._side==='corp';});
    var t='【雇用条件書（参考様式第1-6号）ご確認のお願い】\n\n';
    if(co) t+=String(co).trim()+' ご担当者様\n\n';
    t+='いつもお世話になっております。\n雇用条件書（参考様式第1-6号）'+(applicant?'（'+applicant+'様分）':'')+'について、\n下記の箇所のご確認・ご修正をお願いいたします。\n\n';
    t+= list.length ? sectionText(list, true)+'\n' : '（企業様にご確認いただく事項はありません）\n\n';
    t+='お手数をおかけしますが、ご確認のほどよろしくお願いいたします。\n';
    return t;
  }
  function buildInHouse(){
    var list=items.filter(function(c){return c._side==='in';});
    var t='【1-6号 AI判定・当社側の修正メモ】'+(applicant?'（'+applicant+'）':'')+(co?' '+co:'')+'\n\n';
    t+= list.length ? sectionText(list, false) : '（当社側で修正する事項はありません）\n';
    return t;
  }
  function refresh(){
    var a=document.getElementById('c16GuideCorp'); if(a) a.value=buildCorp();
    var b=document.getElementById('c16GuideIn'); if(b) b.value=buildInHouse();
    var cN=items.filter(function(c){return c._side==='corp';}).length;
    var iN=items.length-cN;
    var lb=document.getElementById('c16GuideCount'); if(lb) lb.textContent='企業側 '+cN+'件／当社側 '+iN+'件';
  }
  window._c16GuideToggle=function(i, side){
    items[i]._side=side;
    var row=document.getElementById('c16gi_'+i);
    if(row){
      row.querySelector('[data-s="corp"]').style.cssText=_c16PillCss(side==='corp','corp');
      row.querySelector('[data-s="in"]').style.cssText=_c16PillCss(side==='in','in');
    }
    refresh();
  };
  window._c16PillCss=function(active, kind){
    var base='border:none;border-radius:10px;padding:1px 8px;cursor:pointer;font-size:10px;margin-left:3px;';
    if(kind==='corp') return base+(active?'background:#0e7490;color:#fff;font-weight:700;':'background:#e2e8f0;color:#64748b;');
    return base+(active?'background:#7c3aed;color:#fff;font-weight:700;':'background:#e2e8f0;color:#64748b;');
  };
  var mark={out:'⛔',warn:'⚡'};
  var rows=items.map(function(c,i){
    return '<div id="c16gi_'+i+'" style="display:flex;align-items:center;gap:4px;padding:3px 0;border-bottom:1px dashed #e5e7eb;">'
      +'<div style="flex:1;font-size:11px;min-width:0;white-space:nowrap;overflow:hidden;text-overflow:ellipsis;">'+(mark[c.severity]||'')+' '+String(c.title||'').replace(/</g,'&lt;')+'</div>'
      +'<button data-s="corp" onclick="_c16GuideToggle('+i+',\'corp\')" style="'+_c16PillCss(c._side==='corp','corp')+'">企業側</button>'
      +'<button data-s="in" onclick="_c16GuideToggle('+i+',\'in\')" style="'+_c16PillCss(c._side==='in','in')+'">当社側</button>'
      +'</div>';
  }).join('');
  var old=document.getElementById('c16GuideModal'); if(old) old.remove();
  var html='<div id="c16GuideModal" style="position:fixed;inset:0;background:rgba(15,23,42,.55);z-index:99999;display:flex;align-items:center;justify-content:center;" onclick="if(event.target.id===\'c16GuideModal\')this.remove()">'
    +'<div style="background:#fff;width:min(900px,94vw);max-height:90vh;display:flex;flex-direction:column;border-radius:12px;overflow:hidden;font-family:\'Noto Sans JP\',sans-serif;">'
    +'<div style="padding:10px 16px;border-bottom:1px solid #e5e7eb;display:flex;justify-content:space-between;align-items:center;">'
    +'<div style="font-weight:800;font-size:14px;">📝 修正依頼の案内文　<span id="c16GuideCount" style="font-size:11px;color:#64748b;font-weight:400;"></span></div>'
    +'<button onclick="document.getElementById(\'c16GuideModal\').remove()" style="border:none;background:#e2e8f0;border-radius:6px;padding:5px 12px;cursor:pointer;font-size:12px;">閉じる</button></div>'
    +'<div style="padding:6px 16px;background:#f9fafb;border-bottom:1px solid #e5e7eb;">'
    +'<div style="font-size:10.5px;color:#64748b;margin-bottom:3px;">各指摘の担当を切り替えると、下の2つの文面に即反映されます（入力・計算ミス系は既定で当社側）。</div>'
    +rows+'</div>'
    +'<div style="display:flex;gap:12px;padding:10px 16px 14px;flex:1;min-height:0;flex-wrap:wrap;">'
    +'<div style="flex:1;min-width:300px;display:flex;flex-direction:column;">'
    +'<div style="display:flex;justify-content:space-between;align-items:center;margin-bottom:4px;">'
    +'<div style="font-weight:700;font-size:12px;color:#0e7490;">🏢 企業様への案内文（そのまま送付可）</div>'
    +'<button onclick="var t=document.getElementById(\'c16GuideCorp\');t.select();navigator.clipboard.writeText(t.value).then(function(){showToast(\'📋 企業向けをコピーしました\');});" style="border:none;background:#0e7490;color:#fff;border-radius:6px;padding:3px 10px;cursor:pointer;font-size:11px;font-weight:700;">📋 コピー</button></div>'
    +'<textarea id="c16GuideCorp" style="flex:1;min-height:300px;padding:8px;border:1px solid #cbd5e1;border-radius:8px;font-size:12px;line-height:1.7;font-family:inherit;resize:vertical;"></textarea></div>'
    +'<div style="flex:1;min-width:300px;display:flex;flex-direction:column;">'
    +'<div style="display:flex;justify-content:space-between;align-items:center;margin-bottom:4px;">'
    +'<div style="font-weight:700;font-size:12px;color:#7c3aed;">🏠 当社側の修正メモ（案シスコメント用）</div>'
    +'<button onclick="var t=document.getElementById(\'c16GuideIn\');t.select();navigator.clipboard.writeText(t.value).then(function(){showToast(\'📋 当社側メモをコピーしました\');});" style="border:none;background:#7c3aed;color:#fff;border-radius:6px;padding:3px 10px;cursor:pointer;font-size:11px;font-weight:700;">📋 コピー</button></div>'
    +'<textarea id="c16GuideIn" style="flex:1;min-height:300px;padding:8px;border:1px solid #cbd5e1;border-radius:8px;font-size:12px;line-height:1.7;font-family:inherit;resize:vertical;"></textarea></div>'
    +'</div></div></div>';
  document.body.insertAdjacentHTML('beforeend', html);
  refresh();
};

function _renderCheckPanel(local, aiChecks, rules, opt){
  opt=opt||{};
  if(!document.getElementById('_check16PrintStyle')){
    var st=document.createElement('style'); st.id='_check16PrintStyle';
    st.textContent='@media print{#aiCheck16Panel{display:none!important}}';
    document.head.appendChild(st);
  }
  var area=document.getElementById('pageArea'); if(!area) return;
  var oldP=document.getElementById('aiCheck16Panel'); if(oldP) oldP.remove();
  var all=(local||[]).concat(aiChecks||[]);
  var mark={out:'⛔',warn:'⚡',ok:'✅'};
  var outN=all.filter(function(c){return c.severity==='out';}).length;
  var warnN=all.filter(function(c){return c.severity==='warn';}).length;
  var okN=all.filter(function(c){return c.severity==='ok';}).length;
  var pageOrder=['P1','P2','P3','P4','P5','P6','P7','P8'];
  var pageLabels={};
  if(rules&&rules.pages){ rules.pages.forEach(function(pg){ pageLabels[pg.page]=pg.label||''; }); }
  var today=new Date();
  var cardBase='background:#fff;border-radius:10px;box-shadow:0 1px 6px rgba(0,0,0,.22);padding:9px 11px;box-sizing:border-box;font-family:\'Noto Sans JP\',sans-serif;';
  function headerCardHtml(width){
    return '<div class="c16-card" data-kind="header" style="'+cardBase+'width:'+width+'px;">'
      +'<div style="display:flex;justify-content:space-between;align-items:center;gap:6px;">'
      +'<div style="font-weight:800;font-size:13px;">🧬 AI判定結果</div>'
      +'<div style="display:flex;gap:4px;">'
      +'<button onclick="openC16GuideText()" title="修正依頼の案内文を生成（案シスコメント・企業連絡用）" style="border:none;background:#0e7490;color:#fff;border-radius:6px;padding:2px 8px;cursor:pointer;font-size:11px;">📝 案内文</button>'
      +'<button onclick="aiCheck16()" style="border:none;background:#b45309;color:#fff;border-radius:6px;padding:2px 8px;cursor:pointer;font-size:11px;">🔁</button>'
      +'<button onclick="document.getElementById(\'aiCheck16Panel\').remove()" style="border:none;background:#e2e8f0;border-radius:6px;padding:2px 8px;cursor:pointer;font-size:11px;">✕</button></div></div>'
      +'<div style="font-size:10.5px;color:#64748b;margin-top:2px;">'+today.getFullYear()+'/'+(today.getMonth()+1)+'/'+today.getDate()
      +'　⛔'+outN+'　⚡'+warnN+'　✅'+okN
      +(opt.loading?'　<span style="color:#7c3aed;font-weight:700;">AI判定中…</span>':'')+'</div>'
      +(opt.note?'<div style="font-size:10px;color:#b45309;background:#fef3c7;padding:4px 6px;border-radius:6px;margin-top:5px;line-height:1.5;">'+opt.note+'</div>':'')
      +'<div style="font-size:9.5px;color:#94a3b8;margin-top:5px;">各カードは指摘箇所の横に表示されます。📋 判定項目の一覧は ⚙️設定内の「🧬 1-6号 AI判定項目」で確認できます。</div></div>';
  }
  function checkCardHtml(c, width){
    var hl = c.severity==='out' ? 'border-left:4px solid #dc2626;background:#fff5f5;' : (c.severity==='warn'?'border-left:4px solid #d97706;background:#fffcf0;':'border-left:4px solid #16a34a;');
    var pg=(c.page&&pageOrder.indexOf(c.page)>=0)?c.page:'';
    return '<div class="c16-card" data-kind="check" style="'+cardBase+hl+'width:'+width+'px;">'
      +'<div style="display:flex;gap:6px;align-items:flex-start;">'
      +'<div style="flex:0 0 auto;font-size:13px;">'+(mark[c.severity]||'・')+'</div>'
      +'<div style="flex:1;min-width:0;"><div style="font-weight:700;font-size:12px;line-height:1.4;">'+String(c.title||'').replace(/</g,'&lt;')+'</div>'
      +'<div style="font-size:11px;color:#475569;margin-top:1px;line-height:1.5;">'+String(c.detail||'').replace(/</g,'&lt;')+'</div>'
      +'<div style="font-size:9.5px;color:#94a3b8;margin-top:2px;">'+(pg?pg+'／':'')+String(c.category||'')+'／'+(c.src||'AI')+'</div></div></div></div>';
  }
  if(getComputedStyle(area).position==='static') area.style.position='relative';
  var doc=area.querySelector('.doc');
  var sideW=0, left=0;
  if(doc){
    var docRight = doc.offsetLeft + doc.offsetWidth;
    var avail = area.clientWidth - docRight - 20;
    sideW = Math.min(330, avail); left = docRight + 12;
  }
  if(doc && sideW>=200){
    // ── サイドコメント方式: 各指摘カードを「対象箇所の横」にアンカー
    var docs=Array.prototype.slice.call(area.querySelectorAll('.doc'));
    var wrap=document.createElement('div');
    wrap.id='aiCheck16Panel';
    wrap.style.cssText='position:absolute;top:0;left:'+left+'px;width:'+sideW+'px;z-index:50;';
    wrap.innerHTML=headerCardHtml(sideW);
    // アンカー位置を先に計算し、位置順に並べる
    var items=all.map(function(c){ return {c:c, y:_c16AnchorY(c, docs, area, pageOrder)}; });
    items.sort(function(a,b){ return a.y-b.y; });
    items.forEach(function(it){ wrap.insertAdjacentHTML('beforeend', checkCardHtml(it.c, sideW)); });
    area.appendChild(wrap);
    var cards=Array.prototype.slice.call(wrap.querySelectorAll('.c16-card'));
    var cursor=0;
    cards.forEach(function(card,i){
      var want = (i===0) ? 0 : items[i-1].y - 6; // 先頭はヘッダー
      var top=Math.max(want, cursor);
      card.style.position='absolute'; card.style.top=top+'px'; card.style.left='0';
      cursor=top+card.offsetHeight+8;
    });
    wrap.style.height=cursor+'px';
    if(!opt.keepScroll){ try{ wrap.querySelector('.c16-card').scrollIntoView({behavior:'smooth',block:'start'}); }catch(e){} }
  } else {
    // ── フォールバック: 画面が狭いときは最上部にまとめて表示（ページ順）
    var sevOrder={out:0,warn:1,ok:2};
    var groups={};
    all.forEach(function(c){ var pg=(c.page&&pageOrder.indexOf(c.page)>=0)?c.page:'全体'; (groups[pg]=groups[pg]||[]).push(c); });
    var docW=(doc||{}).offsetWidth||794;
    var inner='';
    pageOrder.concat(['全体']).forEach(function(pg){
      if(!groups[pg]||!groups[pg].length) return;
      groups[pg].sort(function(a,b){var sa=(a.severity in sevOrder)?sevOrder[a.severity]:3, sb=(b.severity in sevOrder)?sevOrder[b.severity]:3; return sa-sb;});
      inner+='<div style="margin:12px 0 2px;font-weight:800;font-size:13px;border-bottom:2px solid #0f172a;padding-bottom:2px;">📄 '+(pg==='全体'?'全体':pg+(pageLabels[pg]?'｜'+pageLabels[pg]:''))+'</div>';
      groups[pg].forEach(function(c){ inner+=checkCardHtml(c, docW-60).replace(/box-shadow:[^;]+;/,'').replace(/width:\d+px/,'width:100%').replace('class="c16-card" ',''); });
    });
    var html='<div id="aiCheck16Panel" style="width:'+docW+'px;max-width:96%;margin:0 auto 24px;'+cardBase+'padding:20px 26px;">'
      +headerCardHtml(docW-52).replace(/width:\d+px/,'width:100%').replace('class="c16-card" ','')
      +inner+'</div>';
    area.insertAdjacentHTML('afterbegin', html);
    var panel=document.getElementById('aiCheck16Panel');
    if(panel && !opt.keepScroll) panel.scrollIntoView({behavior:'smooth', block:'start'});
  }
}

// ver.20261023.04: 雇用条件セットが未選択のとき、1番目（や自動で選んだセット）を黙って使わない。
//   これまでは未選択なら自動で選んで cases.emp_set_idx に書き戻していたため、同じ会社の別の人のセットで
//   書類ができてしまうことがあった（同名会社の取り違え・RHIJHAL の件）。
//   いまは「どの雇用条件セットか選んでください」の画面を出し、選んだものを案件に保存して使う。
//   キャンセル・裏で開いている画面（まとめ印刷・案シスからの作成）では選ばずに -1 を返す（雇用条件の欄は空）。
//   ・自動で選んでいた候補は「おすすめ」の印として見せるだけ（empSetGuessIdx）
window.empSetGuessIdx = function(sets, cas, info){
  sets = Array.isArray(sets) ? sets : [];
  if(!sets.length) return -1;
  const norm = v => String(v||'').replace(/[\s　]+/g,'').toLowerCase();
  const names = [];
  if(cas && cas.applicant) names.push(norm(cas.applicant));
  if(info && info.applicantName) names.push(norm(info.applicantName));
  if(info && info.applicantNameEn) names.push(norm(info.applicantNameEn));
  if(info && info.applicant) names.push(norm(info.applicant));
  const caseName = norm(cas && cas.name);
  let best = -1, bestScore = -1, bestNameHit = false;
  sets.forEach((es, i) => {
    if(!es) return;
    const sn = norm(es.setName || es.name);
    let score = 0, hit = false;
    if(sn && names.some(n => n && n.length >= 3 && sn.indexOf(n) >= 0)){ score += 1000; hit = true; }
    if(sn && caseName && caseName.length >= 3 && (sn.indexOf(caseName) >= 0 || caseName.indexOf(sn) >= 0)){ score += 500; hit = true; }
    let filled = 0;
    Object.keys(es).forEach(k => { if(k.charAt(0)!=='_' && es[k]!=null && String(es[k])!=='' && typeof es[k]!=='object') filled++; });
    score += Math.min(filled, 400);
    if(score > bestScore){ bestScore = score; best = i; bestNameHit = hit; }
  });
  window._empGuessNameHit = bestNameHit;
  return best;
};
// この画面が「見えない枠」の中か（まとめ印刷・案シスからの書類作成は画面の外の枠で開く）。見えないときは選ぶ画面を出さない
function _empFrameHidden(){
  try{
    if(window.self === window.top) return false;
    const fe = window.frameElement;
    if(!fe) return true;
    const w = fe.ownerDocument && fe.ownerDocument.defaultView;
    const cs = w ? w.getComputedStyle(fe) : null;
    if(cs && (cs.display === 'none' || cs.visibility === 'hidden')) return true;
    const r = fe.getBoundingClientRect();
    if(r.width < 50 || r.height < 50) return true;
    if(r.right <= 0 || r.bottom <= 0) return true;
    if(w && (r.left >= w.innerWidth || r.top >= w.innerHeight)) return true;
    return false;
  }catch(e){ return true; }
}
function _empEsc(v){ return String(v==null?'':v).replace(/[&<>"']/g, c => ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c])); }
// 雇用条件セットを選ぶ画面。o:{sets, guess, coName, orgName, applicant}  → 選んだ番号（キャンセルは -1）
window.chooseEmpSetDialog = function(o){
  return new Promise(resolve => {
    const sets = o.sets || [];
    const old = document.getElementById('_empChooseModal'); if(old) old.remove();
    const wrap = document.createElement('div');
    wrap.id = '_empChooseModal';
    wrap.style.cssText = 'position:fixed;inset:0;background:rgba(15,23,42,.6);z-index:2147483000;display:flex;align-items:center;justify-content:center;padding:14px;font-family:sans-serif;';
    const rows = sets.map((es, i) => {
      es = es || {};
      const nm = es.setName || es.name || ('条件セット' + (i+1));
      const fld = es.applicantField || es.field || '';
      const cat = es.category || '';
      const cre = (es.createY && es.createM) ? (es.createY + '年' + parseInt(es.createM,10) + '月' + (es.createD ? parseInt(es.createD,10) + '日' : '')) : '';
      const pay = es.salaryMonthly ? ('月給 ' + es.salaryMonthly) : (es.salaryHourly ? ('時給 ' + es.salaryHourly) : '');
      const sub = [fld && ('分野：' + fld), cat && ('業務区分：' + cat), pay, cre && ('作成 ' + cre)].filter(Boolean).map(_empEsc).join('　／　');
      const tag = (i === o.guess) ? '<span style="display:inline-block;margin-left:6px;font-size:11px;font-weight:800;padding:1px 8px;border-radius:999px;background:#dbeafe;color:#1d4ed8;">💡 おすすめ' + (window._empGuessNameHit ? '（名前が一致）' : '') + '</span>' : '';
      return '<label class="_ecRow" data-i="' + i + '" style="display:flex;gap:10px;align-items:flex-start;border:2px solid #e2e8f0;border-radius:10px;padding:9px 12px;margin-bottom:8px;cursor:pointer;background:#fff;">'
        + '<input type="radio" name="_ecPick" value="' + i + '" style="margin-top:3px;width:16px;height:16px;flex-shrink:0;">'
        + '<div style="flex:1;min-width:0;"><div style="font-size:14px;font-weight:800;color:#0f172a;">' + (i+1) + '. ' + _empEsc(nm) + tag + '</div>'
        + (sub ? '<div style="font-size:12px;color:#475569;margin-top:3px;line-height:1.5;">' + sub + '</div>' : '')
        + '</div></label>';
    }).join('');
    wrap.innerHTML = '<div style="background:#fff;border-radius:14px;width:min(600px,96vw);max-height:92vh;display:flex;flex-direction:column;box-shadow:0 20px 50px rgba(0,0,0,.3);">'
      + '<div style="padding:16px 18px 12px;border-bottom:1px solid #e2e8f0;">'
      +   '<div style="font-size:16px;font-weight:800;color:#0f172a;">📑 雇用条件セットを選んでください</div>'
      +   '<div style="font-size:13px;color:#334155;margin-top:6px;line-height:1.6;">この案件は、まだ雇用条件セットが選ばれていません。<b>この人の雇用条件</b>を選んでください。選んだセットはこの案件に保存されます。</div>'
      +   '<div style="font-size:12.5px;color:#334155;margin-top:6px;line-height:1.6;background:#f8fafc;border:1px solid #e2e8f0;border-radius:8px;padding:6px 10px;">'
      +     '申請人：<b>' + _empEsc(o.applicant || '—') + '</b>　／　所属機関：<b>' + _empEsc(o.coName || '—') + '</b>' + (o.orgName ? '（登録支援機関：' + _empEsc(o.orgName) + '）' : '')
      +   '</div>'
      +   '<div style="font-size:11.5px;color:#92400e;margin-top:6px;">※ 1番目のセットが、この人のものとは限りません。名前や分野・給与を見て選んでください。所属機関が違うときは、案シスで所属機関を直してください。</div>'
      + '</div>'
      + '<div style="padding:12px 18px;overflow:auto;">' + rows + '</div>'
      + '<div style="padding:12px 18px 16px;display:flex;gap:8px;justify-content:flex-end;border-top:1px solid #f1f5f9;flex-wrap:wrap;">'
      +   '<button data-k="cancel" style="background:#fff;color:#334155;border:1px solid #cbd5e1;padding:9px 14px;border-radius:8px;font-size:13px;font-weight:700;cursor:pointer;">選ばない（雇用条件は空のまま）</button>'
      +   '<button data-k="ok" id="_ecOk" disabled style="background:#2563eb;color:#fff;border:none;padding:9px 18px;border-radius:8px;font-size:13px;font-weight:800;cursor:not-allowed;opacity:.45;">このセットを使う</button>'
      + '</div></div>';
    let sel = -1;
    const paint = () => {
      wrap.querySelectorAll('._ecRow').forEach(r => {
        const on = parseInt(r.getAttribute('data-i'),10) === sel;
        r.style.borderColor = on ? '#2563eb' : '#e2e8f0'; r.style.background = on ? '#eff6ff' : '#fff';
        const rb = r.querySelector('input'); if(rb) rb.checked = on;
      });
      const ok = wrap.querySelector('#_ecOk');
      ok.disabled = sel < 0; ok.style.opacity = sel < 0 ? '.45' : '1'; ok.style.cursor = sel < 0 ? 'not-allowed' : 'pointer';
    };
    const close = v => { try{ wrap.remove(); }catch(e){} resolve(v); };
    wrap.addEventListener('click', e => {
      const b = e.target.closest && e.target.closest('button[data-k]');
      if(b){ const k = b.getAttribute('data-k'); if(k === 'cancel'){ close(-1); return; } if(k === 'ok' && sel >= 0){ close(sel); } return; }
      const r = e.target.closest && e.target.closest('._ecRow');
      if(r){ sel = parseInt(r.getAttribute('data-i'),10); paint(); }
    });
    (document.body || document.documentElement).appendChild(wrap);
    paint();
  });
};
var _empAskPending = window._empAskPending = window._empAskPending || {};    // caseId → 選ぶ画面の Promise（同じ読み込みの中で2回出さない）
var _empAskCanceled = window._empAskCanceled = window._empAskCanceled || {};   // caseId → 「選ばない」を押した時刻（すぐあとの読み込みで聞き直さない）
window.resolveEmpSetIdx = async function(co, cas, info){
  const sets = (co && Array.isArray(co.emp_sets)) ? co.emp_sets : [];
  const raw = (cas && cas.emp_set_idx != null && String(cas.emp_set_idx) !== '') ? String(cas.emp_set_idx)
            : (info && info.empSetIdx != null && String(info.empSetIdx) !== '') ? String(info.empSetIdx) : '';
  if(raw !== '' && !isNaN(parseInt(raw,10)) && parseInt(raw,10) >= 0 && sets[parseInt(raw,10)]) return parseInt(raw,10);
  if(!sets.length) return 0;   // セットが1つも無い会社：sets[0] は無いので雇用条件は空のまま（従来どおり）
  const caseId = (cas && cas.id) || (info && info.caseId) || '';
  if(_empFrameHidden()){
    console.warn('[emp_set] 未選択のため雇用条件は空のまま（見えない画面のため選ぶ画面は出しません）', caseId);
    return -1;
  }
  if(caseId && _empAskCanceled[caseId] && (Date.now() - _empAskCanceled[caseId]) < 15000) return -1;
  if(caseId && _empAskPending[caseId]) return await _empAskPending[caseId];
  const run = (async () => {
    const guess = window.empSetGuessIdx(sets, cas, info);
    const idx = await window.chooseEmpSetDialog({ sets: sets, guess: guess,
      coName: (co && co.name) || (info && info.companyName) || '',
      orgName: (co && co.support_org_name) || (cas && cas.org) || (info && info.orgName) || '',
      applicant: (cas && cas.applicant) || (info && (info.applicant || info.applicantName)) || '' });
    if(idx < 0){
      if(caseId) _empAskCanceled[caseId] = Date.now();
      if(typeof showToast==='function') showToast('雇用条件セットが選ばれていないため、雇用条件の欄は空のままです（上の「雇用条件セット」からも選べます）');
      return -1;
    }
    try{
      if(caseId){
        await sb('cases?id=eq.'+caseId, {method:'PATCH', headers:{'Prefer':'return=minimal'}, body: JSON.stringify({emp_set_idx: String(idx)})});
        try{ if(window.parent && window.parent !== window) window.parent.postMessage({type:'EMP_SET_CHOSEN', caseId: caseId, idx: String(idx)}, '*'); }catch(_e){}
      }
      if(typeof showToast==='function') showToast('雇用条件セットを選んで保存しました: '+((sets[idx]&&(sets[idx].setName||sets[idx].name))||('#'+(idx+1))));
    }catch(_e){
      console.warn('[emp_set] idx save failed', _e);
      alert('雇用条件セットの保存に失敗しました（この画面では選んだセットで表示します）: ' + (_e && _e.message || _e));
    }
    if(cas) cas.emp_set_idx = String(idx);
    if(info) info.empSetIdx = String(idx);
    return idx;
  })();
  if(caseId) _empAskPending[caseId] = run;
  try{ return await run; } finally { if(caseId) delete _empAskPending[caseId]; }
};

// ===== 登録支援機関(support_orgs)の名前照合 =====
// ver.20260715: cases.org は「株式会社KMT(82)」のように末尾に括弧サフィックスが付いたり、
// 「JHesperus Japan株式会社」のように空白の有無が support_orgs.name と揃わないことがある。
// 従来は name=eq.（完全一致）のみだったため、これらの案件で登録支援機関が空欄になっていた。
// ①完全一致 → ②正規化一致（末尾括弧・空白・大小文字を無視／候補が1件のときのみ採用）の順で引く。
// ※誤った支援機関名を誓約書等に載せないため、正規化して2件以上ヒットした場合は採用しない（空欄のまま）。
const _soCache={};
function _soNorm(s){
  return String(s||'').normalize('NFKC')   // ver.20261116.02: 全角・半角の違い（「株式会社ＲＰＪ」と「株式会社RPJ」）も同じとみなす
    .replace(/[（(][^）)]*[）)]\s*$/,'')   // 末尾の括弧サフィックス（(82)等）を除去
    .replace(/[\s\u3000]/g,'')            // 半角/全角スペースを除去
    .toUpperCase();
}
async function findSupportOrg(name, cols){
  const raw=String(name||'').trim();
  if(!raw) return null;
  const sel=cols||'name,address,support_manager';
  // ① 完全一致（従来どおり）
  try{
    const r=await sb('support_orgs?select='+sel+'&name=eq.'+encodeURIComponent(raw));
    // ver.20261116.02: 同じ名前が2件あるとき（案シスでの重複登録）は、情報が多い方を使う（空の方を読んで書類が空欄になるのを防ぐ）
    if(r&&r.length>1){
      const _sc=o=>Object.keys(o||{}).filter(k=>{ const v=o[k]; return v!=null && v!=='' && !(Array.isArray(v)&&!v.length) && !(typeof v==='object'&&!Array.isArray(v)&&!Object.keys(v).length); }).length;
      return r.slice().sort((a,b)=>_sc(b)-_sc(a))[0];
    }
    if(r&&r[0]) return r[0];
  }catch(e){}
  // ② 正規化一致（selごとにキャッシュ）
  try{
    const key=_soNorm(raw);
    if(!key) return null;
    if(!_soCache[sel]) _soCache[sel]=await sb('support_orgs?select='+sel+'&limit=500');
    const hits=(_soCache[sel]||[]).filter(o=>_soNorm(o.name)===key);
    if(hits.length===1) return hits[0];
    // ver.20261116.02: 同じ名前が2件以上あるときは、情報が多い方（登録番号・住所・支援責任者が入っている方）を使う。差が無ければ使わない
    if(hits.length>1){
      const score=o=>['reg_no','address','support_manager','tel','rep_name'].filter(k=>o&&String(o[k]||'').trim()).length;
      const sorted=hits.slice().sort((a,b)=>score(b)-score(a));
      if(score(sorted[0])>score(sorted[1])) return sorted[0];
    }
    // ver.20261116.02: 「RPJ」のように法人の種類（株式会社など）を付けずに書かれた名前も、1件だけ当たるときは同じとみなす
    const strip=t=>t.replace(/株式会社|有限会社|合同会社|一般社団法人|[（(]株[）)]/g,'');
    const key2=strip(key);
    if(key2 && key2.length>=2){
      const hits2=(_soCache[sel]||[]).filter(o=>strip(_soNorm(o.name))===key2);
      if(hits2.length===1) return hits2[0];
    }
  }catch(e){}
  return null;
}

// ===== 賃金締切日／支払日の文言組み立て =====
// ver.20260715: アンシスの値が「毎月末日」「25」「末」「翌月5日」等と揺れており、
// テンプレ側で「毎月」＋値＋「日」と組み立てると「毎月毎月末日日」のように二重になっていた。
// 値から完成した文言を作り、テンプレ側は接頭辞・接尾辞を付けない方式に変更する。
// ※12文字超（説明文つき）や入力ミスは触らずそのまま返す（書類側で勝手に補正しない）。
function payPhrase(raw, defPrefix){
  var s=String(raw||'').trim().replace(/[\s\u3000]/g,'');
  if(!s) return '';
  if(s.length>12) return s;                        // 「翌月25日（金融機関休業日の…）」等はそのまま
  var m=s.match(/^(毎月|翌々月|翌月|当月|翌々|翌)/);
  var prefix = m ? (m[1]==='翌'?'翌月':(m[1]==='翌々'?'翌々月':m[1])) : (defPrefix||'毎月');
  var body   = m ? s.slice(m[1].length) : s;
  if(body==='月末') body='末';
  if(!body) return prefix;                         // 値が「毎月」だけ
  if(/日$/.test(body))   return prefix+body;       // 既に「…日」で終わる
  if(body==='末')        return prefix+'末日';
  if(/^\d+$/.test(body)) return prefix+body+'日';  // 数字だけ
  return prefix+body;
}
// f() と同じく data-bind を保持し、直接編集・連動ジャンプが効く状態で整形値を出す
const fPay=(id,defPrefix)=>{
  const raw=v(id);
  if(!raw) return f(id);                           // 未入力ならプレースホルダ表示のまま
  return `<span class="f" data-bind="${id}">${esc(payPhrase(raw,defPrefix))}</span>`;
};

// ===== 自動補完（既定値）の管理 =====
// ver.20260715: 重説の昇給額/条件/時期のように、アンシスに元データが無く書類側で既定値を
// 補完する欄がある。これをそのまま emp_sets に書き戻すと企業の実データを潰し、
// 1-6号など他書類にも波及するため、「自動補完した値は emp_sets に書かない」ことを保証する。
// 利用者が手で直したときだけ書き戻す（input で印を外す）。
function setAutoDefault(id, val){
  const e = document.getElementById(id);
  if(!e || val == null || val === '') return;
  e.value = val;
  e.dataset.autofill = '1';   // 自動補完の印
}
document.addEventListener('input', function(ev){
  const t = ev.target;
  if(t && t.dataset && t.dataset.autofill === '1') delete t.dataset.autofill;  // 手入力されたら印を外す
}, true);

// ===== ユーティリティ =====
const esc=s=>s?String(s).replace(/&/g,'&amp;').replace(/</g,'&lt;').replace(/>/g,'&gt;'):'';
// ver.20260612: 入力欄が無い書類でも、DBから読み込んだ翻訳等をプレビューに出せるようフォールバック保持
window._fieldData=window._fieldData||{};
const v=id=>{const el=document.getElementById(id);if(el&&el.value!=='')return el.value;return (window._fieldData&&window._fieldData[id])||'';};
const fmt=n=>n?Number(String(n).replace(/,/g,'')).toLocaleString('ja-JP'):'';
const f=id=>{const raw=v(id);const val=esc(raw).replace(/\n/g,'<br>');const label=id.replace(/^es_/,'es.').replace(/^f_/,'');return val?`<span class="f" data-bind="${id}">${val}</span>`:`<span class="f" data-bind="${id}" style="color:#aaa;font-size:0.85em;font-family:monospace;">${label}</span>`;};
// ver.20260731: 書類プレビューの値（.f[data-bind]）をクリックすると、対応する入力欄へスクロール＆フォーカスして即編集できる。
// f() が出力する全項目が data-bind に入力欄ID(es_xxx / f_xxx)を持つため、1箇所の委譲クリックで全書類に効く。印刷時は無効。
(function(){
  try{
    var st=document.createElement('style');
    st.textContent='.f[data-bind]{cursor:pointer;}'
      +'.f[data-bind]:hover{background:rgba(74,144,217,.15);border-radius:2px;outline:1px dashed rgba(74,144,217,.6);}'
      /* ver.20260819.02: 直接編集モード中はクリック機能を無効化するため、ホバーの視覚効果も消す */
      +'body.doc-editing .f[data-bind]{cursor:text;}'
      +'body.doc-editing .f[data-bind]:hover{background:none;outline:none;}'
      +'@media print{.f[data-bind]{cursor:auto;background:none!important;outline:none!important;}}';
    (document.head||document.documentElement).appendChild(st);
  }catch(e){}
  document.addEventListener('click',function(e){
    // ver.20260819.02: 直接編集モード中は、クリック→サイドバーフォーカスを無効化。
    //   有効にすると contenteditable にカーソルが立たず、書類プレビュー上で直接編集できなくなる。
    if(typeof _editMode !== 'undefined' && _editMode) return;
    var t=e.target;
    var el=(t&&t.closest)?t.closest('.f[data-bind]'):null;
    if(!el) return;
    // 画面編集モード中や選択操作を優先したい場合はここでガード可能（現状は常に有効）
    var id=el.getAttribute('data-bind'); if(!id) return;
    var inp=document.getElementById(id); if(!inp) return;
    // 折りたたみセクション内なら開く（親の details / .collapsed 等に対応）
    try{ var d=inp.closest && inp.closest('details'); if(d && !d.open) d.open=true; }catch(e){}
    try{ inp.scrollIntoView({behavior:'smooth',block:'center'}); }catch(e){ try{inp.scrollIntoView();}catch(e2){} }
    try{ inp.focus({preventScroll:true}); }catch(e){ try{inp.focus();}catch(e2){} }
    try{ if(inp.select && (inp.type==='text'||inp.tagName==='TEXTAREA')) inp.select(); }catch(e){}
    var prev=inp.style.boxShadow;
    inp.style.transition='box-shadow .2s'; inp.style.boxShadow='0 0 0 2px #4a90d9';
    setTimeout(function(){ inp.style.boxShadow=prev; }, 1200);
  }, false);
})();
// 業務区分の冗長表示対策: 値の中の「（〜分野…）」「（〜特定技能…号）」など、分野名/号数の括弧書きを表示時に除去する。
// 例「飲食料品製造業全般（飲食料品製造業分野・特定技能１号）」→「飲食料品製造業全般」。他の括弧は残す。
const fBunya=id=>{const rawFull=v(id);const raw=String(rawFull||'').replace(/[（(][^）)]*(分野|特定技能)[^）)]*[）)]/g,'').replace(/[（(][^）)]*(分野|特定技能)[^）)]*$/,'').replace(/\s+$/,'').trim();const val=esc(raw).replace(/\n/g,'<br>');const label=id.replace(/^es_/,'es.').replace(/^f_/,'');return val?`<span class="f" data-bind="${id}">${val}</span>`:`<span class="f" data-bind="${id}" style="color:#aaa;font-size:0.85em;font-family:monospace;">${label}</span>`;};
/* 業務区分は「土木・建築」のように1行にまとめて表示する。
   ・分野名/号数の括弧書きは除去する
   ・1つ目と2つ目が同じ内容なら1つだけ出す（データ側の重複登録を吸収）
   ・どちらも空なら従来どおり空欄の目印を出す */
const fBunyaPair=(idA,idB)=>{
  var clean=function(s){
    return String(s||'')
      .replace(/[（(][^）)]*(分野|特定技能)[^）)]*[）)]/g,'')
      .replace(/[（(][^）)]*(分野|特定技能)[^）)]*$/,'')
      .replace(/\s*\([^()]*\)\s*$/,'')   // ver.20261105.08: 訳の末尾の「(Lĩnh vực xây dựng - …)」等（分野・号の訳）も表示しない。2つ目は案シスの値を変えないよう入力欄では括弧を残すため
      .trim();
  };
  // 1つの欄に「土木、建築」のように複数入っていることがあるので読点/カンマで分解する。
  // 中点は「ライフライン・設備」のような正式名称に含まれるため分解しない。
  // 重複判定だけは中点も含めて細かく見る（例:「土木・建築」と「建築」を重複扱いにする）。
  var list=[], seen={};
  [idA,idB].forEach(function(id){
    clean(v(id)).split(/[,、]\s*/).forEach(function(t){
      t=t.trim(); if(!t) return;
      var tokens=t.split(/[・]\s*/).map(function(x){return x.trim();}).filter(Boolean);
      var isNew=false;
      tokens.forEach(function(tk){ if(!seen[tk]){ seen[tk]=1; isNew=true; } });
      if(isNew) list.push({id:id,t:t});
    });
  });
  if(!list.length) return fBunya(idA);
  return list.map(function(x){ return '<span class="f" data-bind="'+x.id+'">'+esc(x.t)+'</span>'; }).join('・');
};
const ff=id=>{const raw=v(id);const label=id.replace(/^es_/,'es.').replace(/^f_/,'');if(raw){const num=Number(String(raw).replace(/,/g,''));return`<span class="f" data-bind="${id}" data-bind-fmt="1">${isNaN(num)?esc(raw):num.toLocaleString('ja-JP')}</span>`;}return`<span class="f" data-bind="${id}" data-bind-fmt="1" style="color:#aaa;font-size:0.85em;font-family:monospace;">${label}</span>`;};

// ===== チェックボックス =====
window.cbState=window.cbState||{};
let _cbSeq=0;
function resetCbSeq(){_cbSeq=0;}
// ver.20261111.02: 1-17号「出迎え空港等」の空港名の訳（よく使う空港）。ない空港は空欄にして「訳がない欄」で知らせる
var _AIRPORT_TR={
  narita:{en:'Narita International Airport',id:'Bandara Internasional Narita',km:'ព្រលានយន្តហោះអន្តរជាតិណារីតា',my:'နာရီတာ အပြည်ပြည်ဆိုင်ရာ လေဆိပ်',ne:'नारिता अन्तर्राष्ट्रिय विमानस्थल',th:'ท่าอากาศยานนานาชาตินาริตะ',vi:'Sân bay quốc tế Narita',zh:'成田国际机场'},
  haneda:{en:'Haneda Airport (Tokyo International Airport)',id:'Bandara Haneda (Bandara Internasional Tokyo)',km:'ព្រលានយន្តហោះហាណេដា',my:'ဟာနဲဒါ လေဆိပ်',ne:'हानेदा विमानस्थल',th:'ท่าอากาศยานฮาเนดะ',vi:'Sân bay Haneda',zh:'羽田机场（东京国际机场）'},
  kansai:{en:'Kansai International Airport',id:'Bandara Internasional Kansai',km:'ព្រលានយន្តហោះអន្តរជាតិកានសៃ',my:'ခန်ဆိုင်း အပြည်ပြည်ဆိုင်ရာ လေဆိပ်',ne:'कान्साई अन्तर्राष्ट्रिय विमानस्थल',th:'ท่าอากาศยานนานาชาติคันไซ',vi:'Sân bay quốc tế Kansai',zh:'关西国际机场'},
  chubu:{en:'Chubu Centrair International Airport',id:'Bandara Internasional Chubu Centrair',km:'ព្រលានយន្តហោះអន្តរជាតិឈូប៊ូ',my:'ချူးဘူး အပြည်ပြည်ဆိုင်ရာ လေဆိပ်',ne:'चुबु अन्तर्राष्ट्रिय विमानस्थल',th:'ท่าอากาศยานนานาชาติชูบุ',vi:'Sân bay quốc tế Chubu',zh:'中部国际机场'},
  fukuoka:{en:'Fukuoka Airport',id:'Bandara Fukuoka',km:'ព្រលានយន្តហោះហ្វូគូអូកា',my:'ဖူကူအိုကာ လေဆိပ်',ne:'फुकुओका विमानस्थल',th:'ท่าอากาศยานฟุกุโอกะ',vi:'Sân bay Fukuoka',zh:'福冈机场'},
  chitose:{en:'New Chitose Airport',id:'Bandara New Chitose',km:'ព្រលានយន្តហោះស៊ីនឈីតូសេ',my:'ချီတိုဆေး လေဆိပ်သစ်',ne:'नयाँ चितोसे विमानस्थल',th:'ท่าอากาศยานนิวชิโตเสะ',vi:'Sân bay Shin-Chitose',zh:'新千岁机场'},
  naha:{en:'Naha Airport',id:'Bandara Naha',km:'ព្រលានយន្តហោះណាហា',my:'နာဟာ လေဆိပ်',ne:'नाहा विमानस्थल',th:'ท่าอากาศยานนาฮะ',vi:'Sân bay Naha',zh:'那霸机场'}
};
window._airportTr=function(ja, lang){
  var t=String(ja||'').normalize('NFKC').replace(/\s/g,'');
  var k=/成田/.test(t)?'narita':/羽田|東京国際/.test(t)?'haneda':/関西|関空/.test(t)?'kansai':/中部|セントレア/.test(t)?'chubu':/福岡/.test(t)?'fukuoka':/千歳/.test(t)?'chitose':/那覇/.test(t)?'naha':'';
  return k ? (_AIRPORT_TR[k][lang]||'') : '';
};
// ver.20261109.12: 1-6号の「賃金支払方法」を、案シスの雇用条件（支払方法）から付ける（前は口座振込に固定だった）
function _payMethodText(){ try{ return String((window._empLoadedSet||{}).payMethod||'').normalize('NFKC'); }catch(e){ return ''; } }
function _payCash(){ return /現金|通貨|手渡|cash/i.test(_payMethodText()); }
function _payBank(){ var m=_payMethodText(); return !m || /口座|振込|振り込|銀行|bank/i.test(m) || !_payCash(); }
const cb=(on,id)=>{const state=id&&window.cbState[id]!==undefined?window.cbState[id]:on;return`<span class="cb-click" onclick="toggleCb('${id||''}')" data-cbid="${id||''}">${state?'■':'□'}</span>`;};
function toggleCb(id){if(!id)return;window.cbState[id]=!window.cbState[id];document.querySelectorAll(`[data-cbid="${id}"]`).forEach(el=>{el.textContent=window.cbState[id]?'■':'□';});}
// 保険の加入判定：読込済みemp_set(window._empLoadedSet)の値を見て、未加入系のみ false。
// 未設定/空は従来どおり「加入(true)」を既定にする。プレビューの cb() の既定値に使う。
function insEnrolled(dbKey){
  try{
    var s=window._empLoadedSet||{}; var v=s[dbKey];
    if(v==null) return true;
    v=String(v).trim(); if(v==='') return true;
    return !/^(未加入|未加入です|なし|無|false|no|0|×|✕|x)$/i.test(v);
  }catch(_e){ return true; }
}
// 定期健診の頻度フレーズ（日本語）。healthCheckFreqが年2回/半年系のときだけ「半年ごと」。既定は「1年ごと」。
// ver.20261002.01: 就業規則の条番号（案シス workRule<区分><1-3><From/To>）を各言語の訳にも入れる
function _wrPairs(pfx){
  var s=window._empLoadedSet||{}, out=[];
  for(var i=1;i<=3;i++){
    var a=String(s['workRule'+pfx+i+'From']||'').replace(/[^0-9]/g,'');
    var b=String(s['workRule'+pfx+i+'To']||'').replace(/[^0-9]/g,'');
    if(a||b) out.push([a,b]);
  }
  return out;
}
function _wrHas(pfx){ return _wrPairs(pfx).length>0; }
var _WR_TR={
  id:{pre:'◦Detail ditetapkan dalam Peraturan Kerja ', post:'', sep:', ', one:function(n){return 'pasal '+n;}, rng:function(a,b){return 'pasal '+a+' sampai pasal '+b;}},
  en:{pre:'○ Details are stipulated in ', post:' of the Work Rules', sep:', ', one:function(n){return 'Article '+n;}, rng:function(a,b){return 'Articles '+a+' to '+b;}},
  vi:{pre:'◦Chi tiết xem trong Nội quy lao động ', post:'', sep:', ', one:function(n){return 'Điều '+n;}, rng:function(a,b){return 'Điều '+a+' đến Điều '+b;}},
  zh:{pre:'◦详细内容参见就业规则 ', post:'', sep:'、', one:function(n){return '第'+n+'条';}, rng:function(a,b){return '第'+a+'条至第'+b+'条';}},
  ko:{pre:'○ 자세한 내용은 취업 규칙 ', post:'', sep:', ', one:function(n){return '제'+n+'조';}, rng:function(a,b){return '제'+a+'조~제'+b+'조';}},
  th:{pre:'○ รายละเอียดอยู่ในข้อบังคับการปฏิบัติงาน ', post:'', sep:', ', one:function(n){return 'ข้อที่ '+n;}, rng:function(a,b){return 'ข้อที่ '+a+' ถึงข้อที่ '+b;}},
  my:{pre:'○အသေးစိတ်မှာ အလုပ်ခန့်စည်းမျဉ်း ', post:' တွင်ဖော်ပြသည်', sep:' ၊ ', one:function(n){return 'အချက် '+n;}, rng:function(a,b){return 'အချက် '+a+' မှ အချက် '+b;}},
  ne:{pre:'○विस्तृत रूपमा, कामको नियमको ', post:' मा उल्लेख छ।', sep:', ', one:function(n){return 'धारा '+n;}, rng:function(a,b){return 'धारा '+a+' देखि धारा '+b;}},
  si:{pre:'○විස්තර සඳහා සේවා නීතිරීතිවල ', post:' බලන්න.', sep:', ', one:function(n){return n+' වන වගන්තිය';}, rng:function(a,b){return a+' වන වගන්තියේ සිට '+b+' වන වගන්තිය දක්වා';}},
  km:{pre:'◦សម្រាប់ព័ត៌មានលម្អិត សូមមើលបទបញ្ជាការងារ ', post:'', sep:', ', one:function(n){return 'មាត្រា '+n;}, rng:function(a,b){return 'មាត្រា '+a+' ដល់មាត្រា '+b;}},
  mn:{pre:'○Дэлгэрэнгүйг Хөдөлмөрийн дотоод журмын ', post:'-ээс харна уу.', sep:', ', one:function(n){return n+'-р зүйл';}, rng:function(a,b){return a+'-р зүйл～'+b+'-р зүйл';}},   // ver.20261116.08: モンゴル語
  tl:{pre:'○Para sa detalye, tingnan ang ', post:' ng Mga Patakaran sa Pagtatrabaho.', sep:', ', one:function(n){return 'Artikulo '+n;}, rng:function(a,b){return 'Artikulo '+a+' hanggang Artikulo '+b;}}   // ver.20261116.13: タガログ語
};
function _wrTR(pfx, lang){
  var t=_WR_TR[lang]||_WR_TR.en;
  var parts=_wrPairs(pfx).map(function(p){
    var a=p[0], b=p[1];
    if(a&&b&&a!==b) return t.rng(a,b);
    return t.one(a||b);
  });
  return '<span class="f">'+t.pre+parts.join(t.sep)+t.post+'</span>';
}
function healthFreqIsHalf(){
  try{
    // ver.20261209.02: Saysayの左の欄「定期健診の頻度（受診タイミング）」で選んだものを優先。未選択なら案シスの雇用条件の値
    var _el=document.getElementById('es_healthCheckFreq'); var _sv=_el?String(_el.value||'').trim():'';
    var s=window._empLoadedSet||{}; var v=_sv||String(s.healthCheckFreq||'').trim();
    return /年\s*2\s*回|半年|2\s*回|半期|setengah|twice/i.test(v);
  }catch(_e){ return false; }
}
function healthFreqJP(){
  return healthFreqIsHalf() ? 'その後半年ごとに実施' : 'その後１年ごとに実施';
}
// ver.20260930.01: 定期健診の頻度フレーズ（各言語の訳）。日本語（healthFreqJP）と同じ判定で「1年ごと／半年ごと」を切り替える
var _HEALTH_FREQ_TR={
  id:['setelah itu dilakukan setiap 1 tahun','setelah itu dilakukan setiap 6 bulan'],
  en:['every 1 year afterwards','every 6 months afterwards'],
  vi:['sau đó thực hiện mỗi năm 1 lần','sau đó thực hiện 6 tháng 1 lần'],
  zh:['然后每1年实施','然后每半年实施'],
  ko:['그 후 1년마다 실시','그 후 반년마다 실시'],
  th:['ดำเนินการทุกปีหลังจากนั้น','ดำเนินการทุก 6 เดือนหลังจากนั้น'],
  my:['နောက်ပိုင်း ၁ နှစ်အလိုက်ဆေးစစ်ခြင်း','နောက်ပိုင်း ၆ လအလိုက်ဆေးစစ်ခြင်း'],
  ne:['त्यसपछि प्रत्येक १ वर्षमा','त्यसपछि प्रत्येक ६ महिनामा'],
  si:['ඉන්පසු සෑම වසරකට වරක් පවත්වනු ලැබේ','ඉන්පසු සෑම මාස හයකට වරක් පවත්වනු ලැබේ'],
  km:['បន្ទាប់មកអនុវត្តម្តងក្នុងមួយឆ្នាំ','បន្ទាប់មកអនុវត្តរៀងរាល់ ៦ ខែម្តង'],
  mn:['дараа нь жил бүр хийнэ','дараа нь 6 сар тутам хийнэ'],
  tl:['pagkatapos ay isasagawa bawat 1 taon','pagkatapos ay isasagawa bawat 6 na buwan']
};
function healthFreqTR(lang){
  var t=_HEALTH_FREQ_TR[lang]||_HEALTH_FREQ_TR.en;
  return healthFreqIsHalf() ? t[1] : t[0];
}
// ⑤: 現在ログイン中のユーザー識別子（メール等）を認証トークンから取得（保存ログ用）
function _currentUserId(){
  try{ var t=_sbToken(); if(!t) return ''; var seg=t.split('.')[1]; if(!seg) return ''; var p=JSON.parse(decodeURIComponent(escape(atob(seg.replace(/-/g,'+').replace(/_/g,'/'))))); return p.email||p.sub||''; }catch(e){ return ''; }
}

/* ============================================================
   applyBindings: 編集呼び出し後に data-bind スパンへ現在値を差し込む
   p()（全再描画）を使わずに変数スパンだけ更新する
   ============================================================ */
/* ver.20261112.02: 1-6号 別紙の手当。空欄のまま保存した直接編集版には金額・計算方法の欄そのものが無く、
   あとでサイドバーに入れても書類に出なかった。足りない欄をその場で足してから値を流し込む（全言語版共通）。 */
function _annexAllowRepair(area){
  if(!area || !document.getElementById('es_a1Amt')) return;
  var mk=function(id,money){ var s=document.createElement('span'); s.className='f'; s.setAttribute('data-bind',id); if(money) s.setAttribute('data-bind-fmt','1'); return s; };
  var has=function(div,ids){ return ids.some(function(id){ return !!div.querySelector('[data-bind="'+id+'"]'); }); };
  var after=function(div,re,sp){
    var ns=Array.from(div.childNodes);
    for(var i=0;i<ns.length;i++){ var n=ns[i]; if(n.nodeType!==3) continue; var m=re.exec(n.nodeValue); if(!m) continue;
      var rest=n.splitText(m.index+m[0].length); div.insertBefore(sp,rest); return true; }
    return false;
  };
  var beforeLast=function(div,ch,sp){
    var ns=Array.from(div.childNodes);
    for(var i=ns.length-1;i>=0;i--){ var n=ns[i]; if(n.nodeType!==3) continue; var k=n.nodeValue.lastIndexOf(ch); if(k<0) continue;
      var rest=n.splitText(k); div.insertBefore(sp,rest); return true; }
    return false;
  };
  ['a','b','c','d','e','f'].forEach(function(ltr,i){
    var idx=i+1, P='es_a'+idx;
    Array.from(area.querySelectorAll('div')).forEach(function(div){
      var t=(div.textContent||'').replace(/^\s+/,'');
      if(t.indexOf('('+ltr+')（')!==0 || t.indexOf('計算方法')<0 || t.indexOf('手当')<0) return;
      if(div.querySelector('div')) return;
      // 日本語の行
      if(!has(div,[P+'Name'])) after(div,/^[\s　]*\([a-f]\)（/,mk(P+'Name'));
      if(!has(div,[P+'Amt'])) after(div,/手当[\s　]*月[\s　]*/,mk(P+'Amt',true));
      if(!has(div,[P+'Calc'])) after(div,/計算方法[：:][\s　]*/,mk(P+'Calc'));
      // すぐ下の訳の行
      var tr=div.nextElementSibling;
      if(!tr || tr.tagName!=='DIV' || tr.querySelector('div')) return;
      var tt=(tr.textContent||'').replace(/^\s+/,'');
      if(tt.indexOf('('+ltr+')')!==0) return;
      // 名称（訳）：英・韓・ネパール語は「名称＋手当」の順、ほかは「手当＋名称」の順
      if(!has(tr,[P+'NameEn'])){
        if(/^\s*\([a-f]\)\s?[（(]\s*(allowance|수당|भत्ता)/.test(tr.textContent||'')) after(tr,/^\s*\([a-f]\)\s?[（(]/,mk(P+'NameEn'));
        else { var _nn=Array.from(tr.childNodes); for(var _i=0;_i<_nn.length;_i++){ var _n=_nn[_i]; if(_n.nodeType!==3) continue; var _m=/[\s　]*[,，]/.exec(_n.nodeValue); if(!_m) continue; var _r=_n.splitText(_m.index); tr.insertBefore(mk(P+'NameEn'),_r); break; } }
      }
      if(!has(tr,[P+'Amt',P+'AmtEn'])) after(tr,/[,，][\s　]*/,mk(P+'Amt',true));
      if(!has(tr,[P+'CalcEn'])) beforeLast(tr,'）',mk(P+'CalcEn'));
    });
  });
}
const _OPT_SECOND_BINDS={es_category2:1,es_category2En:1,es_applicantField2:1,es_applicantField2En:1};
function applyBindings(){
  const area=document.getElementById('pageArea');if(!area)return;
  // ver.20261027.01: 変数欄の中に直接打った文字を、流し直しで消さない
  try{ if(typeof _reconcileBindEdits==='function' && !window._bindReconciling) _reconcileBindEdits(); }catch(_e){}
  // ver.20260827.03: 保存済みの直接編集版HTMLは修正前マークアップのスナップショットのため、
  //   テンプレ側のレイアウト修正（合計金額の1行化・Ⅷ退職の分割禁止 ver.20260827.02）が
  //   届かない。編集版を持つ案件にも効くよう、復元後にスタイルを後付けする。
  try{
    ['es_deductTotal','es_netPay','es_salaryTotal'].forEach(function(k){
      area.querySelectorAll('span.f[data-bind="'+k+'"]').forEach(function(sp){
        var td=sp.closest('td'); if(td) td.style.whiteSpace='nowrap';
      });
    });
    Array.from(area.querySelectorAll('div')).forEach(function(h){
      var t=(h.textContent||'').trim();
      if(t.indexOf('Ⅷ．退職に関する事項')===0 && h.children.length<=2){
        var blk=h.parentElement;
        if(blk){ blk.style.breakInside='avoid'; blk.style.pageBreakInside='avoid'; }
      }
    });
  }catch(_e){}
  try{ _annexAllowRepair(area); }catch(_e){}
  const spans=area.querySelectorAll('[data-bind]');
  spans.forEach(span=>{
    const id=span.getAttribute('data-bind');
    let raw=(typeof v==='function'?v(id):'')|| (window._fieldData&&window._fieldData[id])||'';
    // ver.20261112.16: 変形労働時間制の単位は書類に「（　）単位の変形労働時間制」と印字済み。案シスの「1ヶ月単位」をそのまま入れると「単位」が二重になる
    if((id==='es_flexUnit'||id==='es_flexType') && raw) raw=String(raw).replace(/単位/g,'').trim();
    const label=id.replace(/^es_/,'es.').replace(/^f_/,'');
    // ver.20261102.01: 「2つ目がある場合のみ」の欄（業務区分２・分野２）は、空なら「・es.category2」を出さない
    //   （直接編集版・呼び戻した書類に、空欄の目印と区切りの「・」が残っていた）
    if(_OPT_SECOND_BINDS[id]){
      var _prev=span.previousSibling;
      if(!raw){
        span.textContent=''; span.style.color='';span.style.fontSize='';span.style.fontFamily='';
        span.style.display='none';
        if(_prev && _prev.nodeType===3 && /・\s*$/.test(_prev.nodeValue)){
          _prev.nodeValue=_prev.nodeValue.replace(/・(\s*)$/,'$1'); span.setAttribute('data-opt-sep','・');
        }
        return;
      }
      span.style.display='';
      if(span.getAttribute('data-opt-sep')){
        if(_prev && _prev.nodeType===3) _prev.nodeValue=_prev.nodeValue.replace(/\s*$/,'')+span.getAttribute('data-opt-sep');
        else span.parentNode.insertBefore(document.createTextNode(span.getAttribute('data-opt-sep')), span);
        span.removeAttribute('data-opt-sep');
      }
    }
    if(raw){
      span.style.color='';span.style.fontSize='';span.style.fontFamily='';
      const isMoney=span.getAttribute('data-bind-fmt')==='1';
      if(isMoney){const num=Number(String(raw).replace(/,/g,''));span.innerHTML=isNaN(num)?esc(raw):num.toLocaleString('ja-JP');}
      else{span.innerHTML=esc(raw).replace(/\n/g,'<br>');}
    }else{
      span.style.color='#aaa';span.style.fontSize='0.85em';span.style.fontFamily='monospace';
      span.textContent=label;
    }
  });
  // ver.20261102.01: 業務区分（1-6号 Ⅲ-2）は「1つ目・2つ目」を中点でつないだ形のまま直接編集版に保存されているため、
  //   2つ目が空だと「建築・es.category2」と出ていた。2つ目が空（または1つ目と同じ）なら、2つ目と「・」を隠して
  //   1つ目だけを（セルの中央に）出す。2つ目に値が入れば「・」ごと元に戻す。
  try{ _bunyaPairTidy(area); }catch(_e){}
  try{ _snapBinds(); }catch(_e){} // ver.20261027.01: 流し込んだ後の中身を基準にする
  return spans.length; // data-bind スパン数を返す（0=旧形式）
}
function _bunyaPairTidy(area){
  var _clean=function(x){ return String(x||'').replace(/[（(][^）)]*(分野|特定技能)[^）)]*[）)]/g,'').replace(/[（(][^）)]*(分野|特定技能)[^）)]*$/,'').replace(/\s*\([^()]*\)\s*$/,'').trim(); };
  [['es_category','es_category2'],['es_categoryEn','es_category2En']].forEach(function(pr){
    // ver.20261113.01: 古い雛形で作った直接編集版は「業務区分・業務区分・業務区分」のように同じ欄（es_category）が
    //   3つ並んだまま保存されており、同じ内容が3回出ていた。同じ親の中で2つ目以降の同じ欄は「・」ごと隠し、1つ目だけを出す
    //   （2つ目の区分に値があるときは、このあとの処理で「・2つ目」が足される）。
    try{
      var _seen=[];
      area.querySelectorAll('span.f[data-bind="'+pr[0]+'"]').forEach(function(sp){
        var par=sp.parentNode; if(!par) return;
        if(_seen.indexOf(par)<0){ _seen.push(par); return; }
        var prev=sp.previousSibling;
        if(prev && prev.nodeType===3) prev.nodeValue=prev.nodeValue.replace(/・\s*$/,'');
        sp.parentNode.removeChild(sp);
      });
    }catch(_e){}
    // ver.20261105.08: 業務区分が1つのときに保存した直接編集版には2つ目の欄そのものが無く、
    //   あとで案シスで2つ目を選んでも出なかった。2つ目に値があれば、1つ目のすぐ後ろに「・2つ目」の欄を足す。
    try{
      var _a=_clean((typeof v==='function'?v(pr[0]):'')||(window._fieldData&&window._fieldData[pr[0]])||'');
      var _b=_clean((typeof v==='function'?v(pr[1]):'')||(window._fieldData&&window._fieldData[pr[1]])||'');
      if(_b && _b!==_a){
        area.querySelectorAll('span.f[data-bind="'+pr[0]+'"]').forEach(function(sp1){
          var par=sp1.parentNode; if(!par || par.querySelector('span.f[data-bind="'+pr[1]+'"]')) return;
          var sp2=document.createElement('span'); sp2.className='f'; sp2.setAttribute('data-bind',pr[1]);
          sp2.innerHTML=(typeof esc==='function'?esc(_b):_b);
          par.insertBefore(sp2, sp1.nextSibling);
          par.insertBefore(document.createTextNode('・'), sp2);
        });
      }
    }catch(_e){}
    // 直接編集版の欄にも、分野・号の括弧書きを除いた値を出す（入力欄・案シスの値はそのまま）
    try{
      pr.forEach(function(id){
        var _c=_clean((typeof v==='function'?v(id):'')||(window._fieldData&&window._fieldData[id])||'');
        if(!_c) return;
        area.querySelectorAll('span.f[data-bind="'+id+'"]').forEach(function(sp){ sp.innerHTML=(typeof esc==='function'?esc(_c):_c); });
      });
    }catch(_e){}
    area.querySelectorAll('span.f[data-bind="'+pr[1]+'"]').forEach(function(sp){
      var v1=_clean((typeof v==='function'?v(pr[0]):'')||(window._fieldData&&window._fieldData[pr[0]])||'');
      var v2=_clean((typeof v==='function'?v(pr[1]):'')||(window._fieldData&&window._fieldData[pr[1]])||'');
      var empty2=!v2 || v2===v1;
      var prev=sp.previousSibling;
      var prevIsText=prev && prev.nodeType===3;
      if(empty2){
        sp.style.display='none';
        if(prevIsText && /・\s*$/.test(prev.nodeValue)){ prev.nodeValue=prev.nodeValue.replace(/・\s*$/,''); sp.setAttribute('data-bunya-sep','1'); }
      }else{
        sp.style.display='';
        if(sp.getAttribute('data-bunya-sep')==='1'){
          if(prevIsText){ if(!/・\s*$/.test(prev.nodeValue)) prev.nodeValue=prev.nodeValue+'・'; }
          else sp.parentNode.insertBefore(document.createTextNode('・'), sp);
          sp.removeAttribute('data-bunya-sep');
        }
      }
    });
  });
}
/* data-bind スパンをプレースホルダー（変数名）に戻す */
function resetBindings(){
  const area=document.getElementById('pageArea');if(!area)return;
  area.querySelectorAll('[data-bind]').forEach(span=>{
    const id=span.getAttribute('data-bind');
    const label=id.replace(/^es_/,'es.').replace(/^f_/,'');
    span.style.color='#aaa';span.style.fontSize='0.85em';span.style.fontFamily='monospace';
    span.textContent=label;
  });
}
// ver.20260808.07: 保存用のプレースホルダ化されたHTMLを取得（元DOMは変更しない）
//   直接編集版DB保存の際、data-bindスパンに焼き込まれた値を含んだまま保存すると
//   別案件から戻ってきた時にその値が焼き込まれたまま残る問題がある。
//   保存時にはプレースホルダ化して、復元時にapplyBindings()で正しい値を流し込む。
/* ver.20261027.01: 直接編集で「変数の欄（灰色の es.xxx や差し込まれた値）」の中に文字を打つと、
   保存時に変数欄はプレースホルダへ戻し、読込時・サイドバー変更時に値を流し直すため、
   打った文字が消えていた（例：終業の欄に「23:00）※前記時間帯のうち、シフト制」と入力 → 保存後に es.endTime）。
   対策：編集開始時の変数欄の中身を覚えておき、編集終了・保存の前に見比べて
     ・元の値の前後に書き足した文字 → 変数欄の外（普通の文字）へ移す
     ・値そのものを書き換えた → サイドバーの入力欄へ反映（他の言語の同じ欄・DBにも反映）
     ・中身を全部消した → この書類ではその欄を固定の空欄にする
   ことで、打った文字が消えないようにする。 */
window._bindSnap = window._bindSnap || new WeakMap();
function _snapBinds(){
  try{
    const area=document.getElementById('pageArea'); if(!area) return;
    area.querySelectorAll('[data-bind]').forEach(function(sp){ window._bindSnap.set(sp, sp.innerHTML); });
  }catch(e){}
}
function _bindHtmlToText(h){
  const d=document.createElement('div');
  d.innerHTML=String(h||'').replace(/<br\s*\/?>/gi,'\n');
  return (d.textContent||'').replace(/​/g,'').replace(/ /g,' ');
}
function _reconcileBindEdits(opts){
  opts=opts||{};
  const area=document.getElementById('pageArea'); if(!area) return 0;
  if(window._bindReconciling) return 0;
  window._bindReconciling=true;
  const synced={}; let n=0;
  try{
    area.querySelectorAll('[data-bind]').forEach(function(sp){
      if(!window._bindSnap.has(sp)) return;
      const before=window._bindSnap.get(sp);
      const now=sp.innerHTML;
      if(now===before) return;
      const tNow=_bindHtmlToText(now), tBefore=_bindHtmlToText(before);
      if(tNow===tBefore) return; // 見た目の文字が同じ（改行コード等の差だけ）
      const id=sp.getAttribute('data-bind');
      const label=id.replace(/^es_/,'es.').replace(/^f_/,'');
      // ①元の中身の前後に書き足した → 書き足し分を変数欄の外へ
      const i=now.indexOf(before);
      if(before && i>=0){
        const pre=now.slice(0,i), post=now.slice(i+before.length);
        sp.innerHTML=before;
        if(_bindHtmlToText(pre).trim()) sp.insertAdjacentHTML('beforebegin', pre);
        if(_bindHtmlToText(post).trim()) sp.insertAdjacentHTML('afterend', post);
        n++; return;
      }
      // 元が空欄（es.xxx）で、ラベルを残したまま書き足した → ラベル以外を外へ
      const iL=tNow.indexOf(label);
      if(iL>=0 && tBefore===label){
        const pre=tNow.slice(0,iL), post=tNow.slice(iL+label.length);
        sp.innerHTML=before;
        if(pre.trim()) sp.insertAdjacentText('beforebegin', pre);
        if(post.trim()) sp.insertAdjacentText('afterend', post);
        n++; return;
      }
      const val=tNow.replace(/^\s+|\s+$/g,'');
      const inp=document.getElementById(id);
      // ③全部消した／入力欄が無い／文章を打った（改行・※・。を含む、または長い）
      //   → この書類では打ったとおりの固定の文字にする（以後差し替えない・入力欄は変えない）
      const _isSentence = /\n|※|。/.test(val) || val.length>30;
      if(!val || !inp || inp.tagName==='SELECT' || _isSentence){
        sp.removeAttribute('data-bind');
        sp.style.color=''; sp.style.fontSize=''; sp.style.fontFamily='';
        n++; return;
      }
      // ②値を書き換えた → サイドバーの入力欄へ反映
      if(String(inp.value||'')!==val){
        inp.value=val;
        try{ if(window._fieldData) window._fieldData[id]=val; }catch(_e){}
        let lb=id;
        try{ const fg=inp.closest('.fg'); const l=fg&&fg.querySelector('label'); if(l){ const c=l.cloneNode(true); c.querySelectorAll('.fid').forEach(x=>x.remove()); lb=(c.textContent||'').trim()||id; } }catch(_e){}
        synced[id]=lb;
      }
      sp.style.color=''; sp.style.fontSize=''; sp.style.fontFamily='';
      n++;
    });
  }catch(e){ console.warn('[reconcileBindEdits]', e); }
  window._bindReconciling=false;
  _snapBinds();
  const ids=Object.keys(synced);
  if(ids.length){
    try{ if(typeof applyBindings==='function') applyBindings(); }catch(_e){}
    try{ if(typeof showToast==='function') showToast('📝 書類上で書き換えた「'+ids.map(k=>synced[k]).join('・')+'」を入力欄にも反映しました'); }catch(_e){}
  }
  if(n){ try{ if(typeof markEditedDirty==='function' && _editMode) markEditedDirty(); }catch(_e){} }
  return n;
}
function getBindResetHtml(){
  const area=document.getElementById('pageArea');
  if(!area) return '';
  // ver.20261027.01: 保存前に、変数欄の中に打った文字を外へ逃がす／入力欄へ反映（自動保存の途中では行わない＝入力中のカーソルを動かさない）
  try{ if(!window._autosaving) _reconcileBindEdits(); }catch(_e){}
  const snapshot = area.cloneNode(true);
  try{
    snapshot.querySelectorAll('[data-bind]').forEach(function(span){
      const id = span.getAttribute('data-bind');
      const label = id.replace(/^es_/,'es.').replace(/^f_/,'');
      span.innerHTML = '';
      span.textContent = label;
      span.style.color = '';
      span.style.fontSize = '';
      span.style.fontFamily = '';
    });
  }catch(e){ console.warn('[getBindResetHtml]', e); return area.innerHTML; }
  return snapshot.innerHTML;
}
/* 編集呼び出し後のフリーズ管理 */
window._htmlFrozen=window._htmlFrozen||false;
function freezeLoadedHtml(){window._htmlFrozen=true;}
function unfreezeLoadedHtml(){window._htmlFrozen=false;if(typeof p==='function')p();}

// ===== 直接編集の未保存検知（ver.20260717） =====
// 直接編集は「✏️直接編集 → 編集 → 💾DB保存」で companies.extra['_edited'] に保存される。
// 保存せずにタブを閉じたり案件を切り替えると編集内容は消えるが、
// 画面上は編集後の見た目のままなので気づけない。未保存のまま離脱する前に知らせる。
window._editedDirty = false;
function markEditedDirty(){ window._editedDirty = true; }
function clearEditedDirty(){ window._editedDirty = false; }
window.addEventListener('beforeunload', function(e){
  if(window._editedDirty){
    e.preventDefault();
    e.returnValue = '直接編集した内容がまだ保存されていません。';
    return e.returnValue;
  }
});

// ===== 印刷・トースト =====
// ver.20260710: 空欄フィールドのプレースホルダ(es.xxx / f_xxx 等の変数名)は
//   画面編集用の目印であり、PDF/印刷には出さない。
//   f()/ff()/applyBindings/resetBindings が空欄時に付与する monospace スパンを印刷時のみ隠す。
(function(){
  try{
    if(document.getElementById('__ph_print_style')) return;
    var st=document.createElement('style');
    st.id='__ph_print_style';
    st.textContent='@media print{span.f[style*="monospace"]{visibility:hidden!important;}}';
    (document.head||document.documentElement).appendChild(st);
  }catch(e){}
})();
/* 印刷・PDF保存時のファイル名を「人材名_様式名」にする（例：IMROY SYAHPUTRA_1-6）。
   ブラウザはPDF保存時のファイル名に document.title を使うため、印刷の間だけ書き換えて元に戻す。 */
function _printApplicantName(){
  try{
    // ① 書類ごとの申請人欄（書類により名前が異なるので順に探す）
    // ver.20260820.09: applicantName (プレフィックスなし) も候補に追加。
    //   1_6.html は id="applicantName" で保存しており、従来の候補では拾えなかった。
    var ids=['applicantName','es_applicantName','f_applicant','f_applicantName','es_applicant'];
    // ver.20261005.02: 推薦票の f_applicantName は推薦表の申請者（大房明良など）で本人ではないため、案件の申請人を使う
    var _k=null; try{ _k=(typeof _dgjInferDocKey==='function')?_dgjInferDocKey():null; }catch(_ke){}
    if(_k==='suisenhyo') ids=[];
    for(var i=0;i<ids.length;i++){
      var el=document.getElementById(ids[i]);
      if(el && String(el.value||'').trim()) return String(el.value).trim();
    }
    // ② 案件選択（indexから渡された情報）
    var sel=document.getElementById('caseSelect');
    if(sel && sel.value){
      try{ var d=JSON.parse(sel.value); if(d && d.applicant) return String(d.applicant).trim(); }catch(_e){}
      var t=sel.options[sel.selectedIndex]?sel.options[sel.selectedIndex].textContent:'';
      t=String(t||'').split('　(')[0].replace(/^\d+\.\s*/,'').trim();
      if(t && t!=='(名前なし)') return t;
    }
    // ③ 親フレームの _lastCaseInfo から取得
    if(window._lastCaseInfo && window._lastCaseInfo.applicant) return String(window._lastCaseInfo.applicant).trim();
    // ④ 親フレーム(index.html)側の情報
    try{
      if(window.parent && window.parent !== window){
        var p = window.parent;
        if(p.idxSelectedCase && p.idxSelectedCase.applicant) return String(p.idxSelectedCase.applicant).trim();
      }
    }catch(_pe){}
    if(window._empCtx && window._empCtx.applicant) return String(window._empCtx.applicant).trim();
  }catch(_e){}
  return '';
}
// ver.20260820.10: docKey → 書類日本語名（ファイル名用、番号なし）
var _PRINT_DOC_NAMES = {
  '1_3':'受診者の申告書',
  '1_4':'報酬に関する説明書',
  '1_5':'雇用契約書',
  '1_6':'雇用条件書',
  '1_11':'所属機関概要書',  // ver.20260911.06: 誤って健康診断個人票になっていたのを修正
  '1_16':'雇用の経緯に係る説明書',  // ver.20261005.02: 誤って事前ガイダンス確認書になっていたのを修正
  '1_17':'支援計画書',
  '1_23':'役員に関する誓約書',
  '1_25':'支援委託契約に関する説明書',
  '1_27':'公的義務履行に関する説明書',
  '1_29':'書類省略に当たっての誓約書',
  '1_30':'休業期間に関する申立書',
  '1_31':'通算在留期間を超える在留に関する申立書',
  'shozoku_daihyou':'所属機関の代表者に関する申告書',
  'iko':'移行準備説明書',
  'tk2go':'移行準備説明書（2号）',
  'myanmar':'理由書（ミャンマー）',
  'thai_furoku':'雇用契約書の付録（タイ大使館）',
  'irai':'依頼書',
  'ininjou':'委任状',
  'henkou':'変更申出書',
  'juuyou':'重要事項説明書',
  'madoguchi':'窓口',
  'suisenhyo':'推薦票',
  'torisage':'申請取下書',
  'tesuryo':'手数料納付書',
  'shinsei_henkou':'申請書(変更)',
  'shinsei_koushin':'申請書(更新)',
  'shinsei_gjk':'申請書(更新・技人国)',
  'kyoryoku':'協力確認書',
  'kyoryoku_kaigo':'協力確認書(介護)',
  // ver.20261005.02: 名前が無く様式番号だけになっていた書類・分野別の書類を追加
  '1_10':'技能移転に係る申告書',
  '1_11_2':'受け入れた中長期在留者リスト',
  '1_11_3':'生活相談業務を行った中長期在留者リスト',
  '1_20':'支援責任者の履歴書',
  '1_22':'支援担当者の履歴書',
  '1_32':'業務内容に関する誓約書',
  '1_1':'介護_受入れ誓約書',
  '2_1':'ビルクリーニング_受入れ誓約書',
  '3_1':'工業製品製造業_受入れ誓約書',
  '6_1':'建設_受入れ誓約書',
  '6_2':'建設_2号機関の基準に関する誓約書',
  '6_3':'建設_2号実務経験に係る申告書',
  '7_1':'造船・舶用工業_受入れ誓約書',
  '7_2':'造船・舶用工業_登録支援機関誓約書',
  '8_1':'自動車整備_受入れ誓約書',
  '8_2':'自動車整備_登録支援機関誓約書',
  '9_1':'航空_受入れ誓約書',
  '9_2':'航空_登録支援機関誓約書',
  '10_1':'宿泊_受入れ誓約書',
  '10_2':'宿泊_登録支援機関誓約書',
  '11_1':'農業_受入れ誓約書（直接雇用）',
  '11_3':'農業_受入れ誓約書（派遣形態）',
  '11_4':'農業_登録支援機関誓約書',
  '12_1':'漁業_受入れ誓約書',
  '12_2':'漁業_登録支援機関誓約書',
  '13_1':'飲食料品製造業_受入れ誓約書',
  '13_2':'飲食料品製造業_登録支援機関誓約書',
  '14_1':'外食業_受入れ誓約書',
  '14_2':'外食業_登録支援機関誓約書',
  '15_1':'自動車運送業_受入れ誓約書',
  '15_2':'自動車運送業_登録支援機関誓約書',
  '16_1':'鉄道_受入れ誓約書',
  '16_2':'鉄道_登録支援機関誓約書',
  '17_1':'林業_受入れ誓約書',
  '18_1':'木材産業_受入れ誓約書',
  '19_1':'リネンサプライ_受入れ誓約書','20_1':'物流倉庫_受入れ誓約書','20_2':'物流倉庫_登録支援機関誓約書',   // ver.20261217.04
  // ver.20261118.12: 特定自動車運送業準備
  '15_3':'自動車運送業準備_受入れ誓約書','15_4':'自動車運送業準備_登録支援機関誓約書','15_5':'自動車運送業準備_報酬に関する説明書',
  '15_11':'自動車運送業準備_役員に関する誓約書','15_12':'自動車運送業準備_支援委託契約に関する説明書','tokkatsu_jidosha':'説明書_特定活動_自動車運送業準備',
  'tokkatsu_jidosha_honkoku':'本国の手続がないことに係る説明書_自動車運送業準備'   // ver.20261118.15
};

function _printDocLabel(){
  // ver.20260820.10: docKey → 書類日本語名で返す。
  //   例: 1_6 → 「雇用条件書」、1_5 → 「雇用契約書」、juuyou → 「重要事項説明書」
  //   フォールバック: title からパターン抽出（旧動作）
  try{
    var key = (typeof _dgjInferDocKey === 'function') ? _dgjInferDocKey() : null;
    if(key==='tsuika_shiryo'){ var _tt=document.getElementById('f_title'); if(_tt && String(_tt.value||'').trim()) return String(_tt.value).trim(); }
    if(key && _PRINT_DOC_NAMES[key]) return _PRINT_DOC_NAMES[key];
  }catch(_e){}
  // フォールバック: titleからキーワード抽出
  var t=String(document.title||'').trim();
  if(/重要事項/.test(t)) return '重要事項説明書';
  if(/移行準備/.test(t)) return '移行準備説明書';
  if(/委任状/.test(t)) return '委任状';
  if(/雇用契約書/.test(t)) return '雇用契約書';
  if(/雇用条件書/.test(t)) return '雇用条件書';
  return t.replace(/[\\\/:*?"<>|]/g,'').slice(0,40);
}
// 2026-12-22 書体の読み込みを待ってから印刷・PDFにする（ユーザー指示「各PCで最初に開いたときだけMS明朝で出る」を直す）。
//   Saysay の書体（fonts/saysay_fonts.css：IPA明朝と Noto Serif）は、そのPCで最初に開いたときネットから届くまで数秒かかり、
//   その間に印刷すると MS明朝など、そのPCの書体で出ていた。
//   saysayFontsReady(ms, doc)：書類の文字に要る書体を全部読み込むまで待つ（最大 ms。届いたら true、間に合わなければ false）。
//   AI（saysay_render.py）・案シスの電子署名PDF（_saysayRenderPdfB64）もこれを呼んでから撮る。
(function(){
  function _ssText(doc){ var a=doc.getElementById('pageArea')||doc.body; var t=(a&&a.textContent)||''; var s={},o=''; for(var ch of t){ if(!s[ch]){ s[ch]=1; o+=ch; } } return o||'あ'; }
  function _ssUsesP(doc){
    try{ if(doc.querySelector('[style*="PMincho"]')) return true; }catch(e){}
    try{ for(var i=0;i<doc.styleSheets.length;i++){ var rs; try{ rs=doc.styleSheets[i].cssRules; }catch(e){ continue; }
      for(var j=0;rs&&j<rs.length;j++){ var r=rs[j]; if(r.type===1 && /Saysay PMincho/.test(r.cssText)) return true; } } }catch(e){}
    return false;
  }
  window.saysayFontsReady=function(ms, doc){
    doc=doc||document; ms=ms||20000;
    if(!doc.fonts || !doc.fonts.load) return Promise.resolve(true);
    var u=_ssText(doc), fams=['Saysay Mincho']; if(_ssUsesP(doc)) fams.push('Saysay PMincho');
    var p=Promise.all(fams.map(function(f){ return doc.fonts.load('400 10pt "'+f+'"', u); }))
      .then(function(){ return doc.fonts.ready; })
      .then(function(){ var ok=fams.every(function(f){ try{ return doc.fonts.check('400 10pt "'+f+'"', u); }catch(e){ return true; } }); if(ok && doc===document) window._ssFontsOk=true; return ok; })
      .catch(function(e){ console.warn('[saysayFontsReady]', e); return false; });
    return Promise.race([p, new Promise(function(r){ setTimeout(function(){ r(false); }, ms); })]);
  };
  // Ctrl+P・ブラウザのメニューから印刷したときの見張り：Saysay の書体を読み込み中は html に ss-font-wait（ofusa_common.css が印刷を止めて案内を出す）。
  //   30秒たっても終わらない（回線が切れた等）ときは外す（その場合はPCの書体で印刷される）
  var _ssW0=0;
  function _ssUpd(){
    try{
      var busy=false; document.fonts.forEach(function(f){ if(f.status==='loading' && /^["']?Saysay/.test(f.family)) busy=true; });
      if(busy){ if(!_ssW0) _ssW0=Date.now(); if(Date.now()-_ssW0>30000) busy=false; } else _ssW0=0;
      document.documentElement.classList.toggle('ss-font-wait', busy);
      if(busy) setTimeout(_ssUpd, 1000);
    }catch(e){}
  }
  try{ ['loading','loadingdone','loadingerror'].forEach(function(ev){ document.fonts.addEventListener(ev,_ssUpd); }); _ssUpd(); }catch(e){}
  // 印刷ボタン（doPrint）は、いちばん外側で書体を待つ。doPrint は書類ごとに上から包まれていく（1-17・重説など）ので、
  //   読み込み直後の1分間は1秒ごとに見て、いちばん外側がこの見張りでなければ包み直す。
  function _ssWrap(){
    var f=window.doPrint; if(typeof f!=='function' || f.__ssfw) return;
    var w=function(){
      var self=this, args=arguments;
      if(window.__ssPrintGo) return f.apply(self,args);
      var fast=window._ssFontsOk && document.fonts && document.fonts.status==='loaded';
      if(fast) return f.apply(self,args);
      var tm=setTimeout(function(){ try{ window._ofToast('🔤 書体を読み込んでいます。終わったら印刷します…', 20000); }catch(e){} }, 300);
      window.saysayFontsReady(20000).then(function(ok){
        clearTimeout(tm); try{ if(typeof clearToasts==='function') clearToasts(); }catch(e){}
        if(!ok && !confirm('書体の読み込みが終わりませんでした（回線が遅いかもしれません）。\nこのまま印刷すると、字の形がほかのパソコンと変わることがあります。\n\n［OK］このまま印刷する\n［キャンセル］やめる（少し待ってから、もう一度［印刷］）')) return;
        window.__ssPrintGo=true; try{ f.apply(self,args); }finally{ window.__ssPrintGo=false; }
      });
    };
    for(var k in f){ try{ if(Object.prototype.hasOwnProperty.call(f,k)) w[k]=f[k]; }catch(e){} }
    w.__ssfw=true; w.__ssInner=f; window.doPrint=w;
  }
  var _ssN=0, _ssT=setInterval(function(){ _ssWrap(); if(++_ssN>=60) clearInterval(_ssT); }, 1000);
  window.addEventListener('load', function(){ _ssWrap(); });
  // 開いたらすぐ書体を読み込み始める（印刷を押すまでに届くように）
  setTimeout(function(){ try{ window.saysayFontsReady(60000); }catch(e){} }, 1500);
})();
function doPrint(){
  // ver.20261120.02: 書類に直接打った内容（直接編集）がまだDB保存されていないまま印刷すると、
  //   紙（PDF）だけ直って、案シスには残らない（呼び戻すと元に戻る）。印刷の前に保存するか聞く。
  try{
    // ver.20261126.03: 左の欄で手で変えた内容（● 未保存）も同じように聞く。保存は［💾 DB保存］ボタンと同じ動きで行い、保存できたのを確かめてから印刷する
    var _fdN=(typeof window._ofDirtyN==='function')?window._ofDirtyN():0;
    if((window._editedDirty || _fdN>0) && !window._docCheckMode && !window._printDirtyAsked){
      var _what=window._editedDirty ? (_fdN ? '✏️ 書類に直接打った内容と、📝 左の欄で変えた内容（'+_fdN+'か所）' : '✏️ 書類に直接打った内容') : '📝 左の欄で変えた内容（'+_fdN+'か所）';
      if(confirm(_what+'が、まだDB保存されていません。\n保存しないで印刷すると、案シスには残らず、次に開いたときは元の内容に戻ります。\n\n［OK］保存してから印刷する（おすすめ）\n［キャンセル］保存しないで印刷する')){
        (async function(){
          var _left=function(){ return !!window._editedDirty || ((typeof window._ofDirtyN==='function')?window._ofDirtyN():0)>0; };
          try{
            var _sb=document.querySelector('.app-bar .tb-save');
            if(_sb){ _sb.click(); }
            else if(typeof saveForm==='function'){ await saveForm(); }
            else if(typeof saveFormGeneric==='function'){ var _dk=window._empDocKey || (typeof _dgjInferDocKey==='function'?_dgjInferDocKey():''); if(_dk) await saveFormGeneric(_dk); }
          }catch(_se){ console.warn('[印刷前の保存]', _se); }
          for(var _w=0; _w<80 && _left(); _w++){ await new Promise(function(r){ setTimeout(r,250); }); }   // 保存が終わるのを最大20秒待つ
          if(_left()){ alert('保存できたのを確かめられませんでした。「💾 DB保存」を押して保存できたのを見てから、もう一度印刷してください。'); return; }
          window._printDirtyAsked=true; try{ doPrint(); }finally{ window._printDirtyAsked=false; }
        })();
        return;
      }
      try{ if(typeof slog==='function') slog('print_unsaved_edit',{}); }catch(_l){}
    }
  }catch(_pd){}
  // ver.20261117.08: 窓口申請書で空欄のままの欄があれば、印刷の前に知らせる
  try{
    if(_SH_ON && !window._docCheckMode){
      var _bl=_shinseiBlankList();
      if(_bl.length && !confirm('⚠️ 空欄のままの欄があります。\n\n・'+_bl.join('\n・')+'\n\nこのまま印刷しますか？')) return;
      _shWbAsk();
    }
  }catch(_sb){}
  // ver.20261028.01: 書類の形が変わる変更が、直接編集した書類に出ていないまま印刷しようとしたら確認
  try{
    if(window._tplStructChanged && document.getElementById('_structNotice')){
      if(!confirm('サイドバーで変えた内容のうち、直接編集した書類に出ていないものがあります。\n（画面上部の黄色いお知らせを確認してください）\n\nこのまま印刷しますか？')) return;
    }
  }catch(_pw){}
  // ver.20261106.04: 印刷・PDFの前に、ページからはみ出していないか確かめる（はみ出していれば選んでもらう）
  try{
    if(!window._skipOverflowCheck && typeof checkPrintOverflow==='function' && !((typeof _editMode!=='undefined') && _editMode)){
      var _ov=checkPrintOverflow();
      // ver.20261209.03: ページがほぼぴったり（下端まで8mm未満）のときは、パソコンや文字の種類によって実際の印刷が1〜2行長くなり、
      //   次のページに送られることがあった（重説で2ページ目98%・3ページ目93%の案件）。
      //   はみ出していなくても、下に8mmの余裕ができるまで、印刷のときだけ書類全体を少し（97%→94%）縮めて印刷する。画面は変えない。
      //   （重説などは文字の大きさを欄ごとに決めているので、文字の大きさ［A-］では縮まらない。全体を縮める）
      //   94%でも余裕ができないときは元に戻し、今までどおりの判定（はみ出していなければそのまま印刷）にする
      try{
        _ofSetPrintZoom(1);
        if(!_ov.length){
          var _SAFE=30, _ovS=checkPrintOverflow(_SAFE);
          if(_ovS.length){
            var _zz=[0.97,0.94], _zi=0;
            for(; _zi<_zz.length && _ovS.length; _zi++){ _ofSetPrintZoom(_zz[_zi]); _ovS=checkPrintOverflow(_SAFE); }
            if(_ovS.length){ _ofSetPrintZoom(1); }
            else{
              var _zp=Math.round(_zz[_zi-1]*100);
              try{ window._ofToast('🔍 ページがぎりぎりだったので、印刷だけ '+_zp+'% に縮めました（画面はそのまま）'); }catch(_t){}
              var _back2=function(){ window.removeEventListener('afterprint',_back2); _ofSetPrintZoom(1); };
              window.addEventListener('afterprint',_back2); setTimeout(_back2, 60000);
            }
          }
        }
      }catch(_sf){ console.warn('[safeFit]', _sf); }
      // ver.20261116.19: 数mm（5mm以内）だけはみ出すときは、聞かずに文字を少し（最大1pt）小さくして収める。印刷が終わったら画面の文字は元に戻す
      var _fit=_fitSmallOverflow(_ov);
      if(_fit && _fit.ok){
        try{ window._ofToast('🔍 少しはみ出していたので、文字を '+_fit.from+'pt → '+_fit.to+'pt にして収めました（画面は元に戻します）'); }catch(_t){}
        var _back=function(){ window.removeEventListener('afterprint',_back); try{ if(_fontSize!==_fit.from) changeFontSize(_fit.from-_fontSize); }catch(_b){} };
        window.addEventListener('afterprint',_back); setTimeout(_back, 60000);
        _ov=[];
      }
      if(_ov && _ov.length){ _showOverflowDialog(_ov); return; }
    }
  }catch(_oc){ console.warn('[overflowCheck]', _oc); }
  window._skipOverflowCheck=false;
  try{ slog('print'); }catch(_sl){} // ver.20261026.01: 利用ログ（PDF印刷）
  var orig = document.title;
  // ver.20260820.08: 親フレーム(index.html)のtitleも書き換える。
  //   Chrome の PDF保存ダイアログの名前欄には、iframe内でwindow.print()を呼んでも
  //   親フレームの document.title が使われる仕様。iframe側のtitleだけ変えても
  //   「O-Link Saysay」というindex.htmlのtitleがファイル名になっていた。
  var parentOrig = null;
  try{
    if(window.parent && window.parent !== window){
      parentOrig = window.parent.document.title;
    }
  }catch(_ce){ /* cross-origin なら諦める */ }
  try{
    var who=_printApplicantName();
    var doc=_printDocLabel();
    // ver.20260820.10: フォーマットを「申請人名様_書類名」に変更
    var name=(who? who+'様_' : '')+doc;
    var sanitized = name.replace(/[\\\/:*?"<>|]/g,'_');
    document.title = sanitized;
    // 親フレームの title も書き換え
    try{
      if(parentOrig !== null){
        window.parent.document.title = sanitized;
      }
    }catch(_pe){}
  }catch(_e){}
  try{ window.print(); }
  finally{
    // 少し遅延させて元に戻す（印刷ダイアログが開ききってから）
    setTimeout(function(){
      document.title = orig;
      try{
        if(parentOrig !== null){
          window.parent.document.title = parentOrig;
        }
      }catch(_pe){}
    }, 1000);
  }
  // ver.20261026.02: 案件読込からの所要時間を表示（スピード改善の目安）
  try{
    if(typeof _SLOG_LOADED_AT!=='undefined' && _SLOG_LOADED_AT && typeof showToast==='function'){
      var _elMs=Date.now()-_SLOG_LOADED_AT;
      var _elMin=Math.floor(_elMs/60000), _elSec=Math.round((_elMs%60000)/1000);
      if(_elSec===60){ _elMin+=1; _elSec=0; }
      window._ofToast('🖨 PDF印刷：案件読込から '+(_elMin>0?(_elMin+'分'):'')+_elSec+'秒');
    }
  }catch(_tm){}
  // ver.20260808.05: 案件書類ジャーナルへ記録（MVP Component 1 - 全書類展開）
  try{ dgjLogFromContext('print'); }catch(_){}
}

/* ===== ver.20260808.05: 案件書類ジャーナル ヘルパー ===================
   全書類HTMLから共通利用。ファイル名から docKey / doc_label を自動判定し、
   window._lastCaseInfo の caseId を使って log_doc_generation RPC を呼ぶ。
   1_17.html（docx生成）は既に独自ログを持つため、ここでの記録対象外。
   ==================================================================*/
var DGJ_DOC_LABELS_JS = {
  '1_1':'1-1号', '1_3':'1-3号', '1_5':'1-5号 雇用契約書', '1_6':'1-6号 雇用条件書',
  '1_11':'1-11号', '1_16':'1-16号 事前ガイダンス確認書',
  '1_23':'1-23号', '1_25':'1-25号', '1_27':'1-27号', '1_29':'1-29号', '1_30':'1-30号', '1_31':'1-31号',
  'shozoku_daihyou':'所属機関の代表者に関する申告書',
  'iko':'移行準備説明書', 'tk2go':'移行準備説明書(2号)', 'myanmar':'理由書(ミャンマー)', 'thai_furoku':'雇用契約書の付録(タイ大使館)', 'irai':'依頼書', 'ininjou':'委任状', 'henkou':'変更申出書',
  'juuyou':'重要事項説明書', 'madoguchi':'窓口', 'suisenhyo':'推薦票', 'torisage':'取り下げ書', 'tesuryo':'手数料納付書',
  'shinsei_henkou':'申請書(変更)', 'shinsei_koushin':'申請書(更新)', 'shinsei_gjk':'申請書(認定)',
  'kyoryoku':'協力確認書', 'kyoryoku_kaigo':'協力確認書(介護)',
  '2_1':'2-1号', '3_1':'3-1号', '4_1':'4-1号', '5_1':'5-1号', '6_1':'6-1号',
  '7_1':'7-1号', '8_1':'8-1号', '9_1':'9-1号',
  '10_1':'10-1号','10_2':'10-2号','11_1':'11-1号','11_3':'11-3号','11_4':'11-4号',
  '12_1':'12-1号','12_2':'12-2号','13_1':'13-1号','13_2':'13-2号',
  '14_1':'14-1号','14_2':'14-2号','15_1':'15-1号','15_2':'15-2号',
  '16_1':'16-1号','16_2':'16-2号','17_1':'17-1号','18_1':'18-1号','19_1':'19-1号','20_1':'20-1号','20_2':'20-2号',
  '15_6':'15-6号 雇用契約書（自動車運送業準備）','15_7':'15-7号 雇用条件書（自動車運送業準備）',   // ver.20261118.06
  '15_9':'15-9号 雇用の経緯に係る説明書（自動車運送業準備）','15_10':'15-10号 支援計画書（自動車運送業準備）',   // ver.20261118.10
  '15_3':'15-3号 受入れ誓約書（自動車運送業準備）','15_4':'15-4号 登録支援機関誓約書（自動車運送業準備）','15_5':'15-5号 報酬に関する説明書（自動車運送業準備）',   // ver.20261118.12
  '15_11':'15-11号 役員に関する誓約書（自動車運送業準備）','15_12':'15-12号 支援委託契約に関する説明書（自動車運送業準備）','tokkatsu_jidosha':'説明書（特定活動・自動車運送業準備）',
  'tokkatsu_jidosha_honkoku':'本国において定められた遵守すべき手続がないことに係る説明書（自動車運送業準備）'   // ver.20261118.15
};
function _dgjInferDocKey(){
  try{
    var fn = (location.pathname.split('/').pop()||'').replace(/\?.*$/,'').replace(/\.html$/i,'');
    // 言語サフィックス除去（1_16_id → 1_16）
    var m = fn.match(/^(1_\d+|15_(?:6|7|9|10)|[a-z_]+?)(_(id|vi|my|ne|zh|en|th|km|ko|tl|mn|si))?$/i);
    if(m) return m[1];
    return fn || null;
  }catch(_){ return null; }
}
function _dgjInferLang(){
  try{
    var fn = (location.pathname.split('/').pop()||'').replace(/\?.*$/,'').replace(/\.html$/i,'');
    var m = fn.match(/_(id|vi|my|ne|zh|en|th|km|ko|tl|mn|si)$/i);
    return m ? m[1].toLowerCase() : null;
  }catch(_){ return null; }
}
async function dgjLog(docKey, docLabel, opts){
  opts = opts || {};
  try{
    // 案件情報取得
    var info = null;
    var sel = document.getElementById('caseSelect');
    if(sel && sel.value){ try{ info = JSON.parse(sel.value); }catch(_){} }
    if((!info || !info.caseId) && window._lastCaseInfo && window._lastCaseInfo.caseId){
      info = window._lastCaseInfo;
    }
    if(!info || !info.caseId) return; // 案件未選択なら黙って諦める
    var payload = {
      p_case_id: String(info.caseId),
      p_doc_key: docKey,
      p_doc_label: docLabel || DGJ_DOC_LABELS_JS[docKey] || docKey,
      p_language: opts.language || _dgjInferLang(),
      p_template_variant: opts.templateVariant || null,
      p_file_name: opts.fileName || null,
      p_file_size: opts.fileSize || null,
      p_status: opts.status || 'success',
      p_note: opts.note || null,
      p_warnings: opts.warnings || null
    };
    // sb() 経由でRPC POST
    await sb('rpc/log_doc_generation', {
      method:'POST',
      body: JSON.stringify(payload)
    });
    // 親（Saysay index.html）にリアルタイム通知
    try{ window.parent.postMessage({type:'DOC_GENERATED', caseId:info.caseId, docKey:docKey}, '*'); }catch(_){}
  }catch(e){ console.warn('dgjLog error:', e); }
}
// コンテキスト（現在のHTML）から自動判定してログ
function dgjLogFromContext(action){
  var docKey = _dgjInferDocKey();
  if(!docKey) return;
  var lang = _dgjInferLang();
  dgjLog(docKey, DGJ_DOC_LABELS_JS[docKey] || docKey, {
    language: lang,
    note: action==='print' ? '印刷/PDF出力' : action==='save' ? 'DB保存' : action==='downloadHtml' ? 'HTML保存' : null
  });
}

/* ===== 1-5 と 1-6 を1つのPDFにまとめて印刷 ===== */
function _pairFile(){
  // 現在のファイル名から相方(1-5⇔1-6)と言語サフィックスを判定
  var fn=(location.pathname.split('/').pop()||'').replace(/\?.*$/,'');
  var m=fn.match(/^1_(5|6)(_[a-z]+)?\.html$/i);
  if(!m) return null;
  var cur=m[1], suf=m[2]||'';
  var other=(cur==='5')?'6':'5';
  return { self:'1_'+cur+suf+'.html', other:'1_'+other+suf+'.html', selfNo:cur, otherNo:other };
}
async function printBoth(){
  var pair=_pairFile();
  if(!pair){ if(typeof showToast==='function') showToast('⚠️ この様式ではまとめ印刷は使えません'); return; }
  var info = window._lastCaseInfo || null;
  if((!info||!info.caseId)){
    var sel=document.getElementById('caseSelect');
    if(sel&&sel.value){ try{ info=JSON.parse(sel.value); }catch(e){} }
  }
  if(!info||!info.caseId){
    info = await new Promise(function(resolve){
      function h(e){ if(e.data&&e.data.type==='CASE_INFO_RESPONSE'){ window.removeEventListener('message',h); resolve(e.data.info||null); } }
      window.addEventListener('message',h);
      try{ window.parent.postMessage({type:'GET_CASE_INFO'},'*'); }catch(e){}
      setTimeout(function(){ window.removeEventListener('message',h); resolve(null); },1000);
    });
  }
  var _tst=document.createElement('div');
  _tst.id='__combinedProgress';
  _tst.style.cssText='position:fixed;bottom:24px;left:50%;transform:translateX(-50%);background:#1e293b;color:#fff;padding:10px 20px;border-radius:10px;font-size:13px;font-weight:600;z-index:99999;box-shadow:0 4px 20px rgba(0,0,0,.3);font-family:sans-serif;';
  _tst.textContent='📄 '+pair.selfNo+'号と'+pair.otherNo+'号をまとめています…';
  document.body.appendChild(_tst);
  function _killProgress(){ var p=document.getElementById('__combinedProgress'); if(p&&p.parentNode) p.parentNode.removeChild(p); }
  var q = info&&info.caseId ? ('?caseId='+encodeURIComponent(info.caseId)) : '';
  var ifr=document.createElement('iframe');
  ifr.style.cssText='position:fixed;left:-9999px;top:0;width:1024px;height:1400px;border:0;';
  ifr.src=pair.other+q;
  document.body.appendChild(ifr);
  await new Promise(function(res){ ifr.onload=function(){ setTimeout(res,150); }; });
  try{
    var idoc=ifr.contentDocument, iwin=ifr.contentWindow;
    if(info&&info.caseId&&iwin){
      // ver.20261112.07: 相方（1-5号など）の読み込みが終わるまで待つ。
      //   以前は 0.9秒だけ待って写していたため、通信が遅いと申請人の名前などが入る前に印刷されていた。
      //   読み込みは SELECT_CASE の1回だけにする（loadFromDB を別に呼ぶと読み込みが2回走り、途中で欄が消えることがある）
      try{ iwin.postMessage({type:'SELECT_CASE', info:info}, '*'); }catch(e){}
      var _t0=Date.now(), _cid=String(info.caseId);
      while(Date.now()-_t0<15000){
        await new Promise(function(r){ setTimeout(r,200); });
        var _done=false; try{ _done=(iwin._caseLoadDone===_cid); }catch(_e){}
        if(_done) break;
      }
      // 名前の欄がある書類は、名前が入るまで少しだけ待つ（最大3秒）
      try{
        var _nm=idoc.getElementById('es_applicantName');
        var _t1=Date.now(); while(_nm && !String(_nm.value||'').trim() && Date.now()-_t1<3000){ await new Promise(function(r){ setTimeout(r,200); }); }
      }catch(_e){}
    }
    await new Promise(function(r){ setTimeout(r,400); });
    var otherDocs=idoc.querySelectorAll('.doc');
    if(!otherDocs.length){ if(typeof showToast==='function') showToast('⚠️ 相方書類の読込に失敗しました'); if(ifr.parentNode)ifr.parentNode.removeChild(ifr); return; }
    var host=document.createElement('div');
    host.id='__combinedPrintArea';
    // 相方のstyleを取り込み（レイアウト維持）
    idoc.querySelectorAll('style').forEach(function(st){ host.appendChild(st.cloneNode(true)); });
    otherDocs.forEach(function(d){ var c=d.cloneNode(true); host.appendChild(c); });
    // DOM順で 1-5 → 1-6 になるよう配置: 相方が5号なら本体の前、6号なら後ろ
    var pageArea=document.getElementById('pageArea')||document.querySelector('.main')||document.body;
    // 1-5と1-6を確実に別ページに: 空要素での改ページは空白ページを生むため、
    // 「先に来るブロックの末尾で改ページ」を動的CSSで指定する。
    // 配置は起動元によって変わる(下のif)ので、改ページCSSも配置確定後に生成する。
    var _pbStyle=document.createElement('style');
    _pbStyle.className='__combined-pb-style';
    document.head.appendChild(_pbStyle);
    if(pair.otherNo==='5'){
      // 相方=1-5 → host(1-5)を本体(1-6)の前に。DOM順: host(1-5) → pageArea(1-6)
      pageArea.parentNode.insertBefore(host, pageArea);
      _pbStyle.textContent='@media print{'+
        // 先頭ブロック(1-5=結合エリア)の最後のdocの後で改ページ
        '#__combinedPrintArea{page-break-after:always;break-after:page;}'+
        '#__combinedPrintArea .doc:last-child{page-break-after:always !important;break-after:page !important;}'+
        // 後続ブロック(1-6=本体)の先頭docは改ページ抑制(二重改ページ=空白ページ防止)
        '#pageArea > .doc:first-child{page-break-before:auto !important;break-before:auto !important;}'+
      '}';
    }
    else {
      // 相方=1-6 → host(1-6)を本体(1-5)の後に。DOM順: pageArea(1-5) → host(1-6)
      var ref=pageArea.nextSibling;
      if(ref){ pageArea.parentNode.insertBefore(host, ref); }
      else { pageArea.parentNode.appendChild(host); }
      _pbStyle.textContent='@media print{'+
        // 先頭ブロック(1-5=本体)の最後のdocの後で改ページ
        '#pageArea{page-break-after:always;break-after:page;}'+
        '#pageArea > .doc:last-child{page-break-after:always !important;break-after:page !important;}'+
        // 後続ブロック(1-6=結合エリア)の先頭docは改ページ抑制
        '#__combinedPrintArea .doc:first-child{page-break-before:auto !important;break-before:auto !important;}'+
      '}';
    }
    if(ifr.parentNode) ifr.parentNode.removeChild(ifr);
    var orig=document.title;
    // ver.20260820.08: 親フレームのtitleも書き換え（PDF保存名になる）
    var parentOrig = null;
    try{
      if(window.parent && window.parent !== window){
        parentOrig = window.parent.document.title;
      }
    }catch(_ce){}
    try{
      var who=(typeof _printApplicantName==='function')?_printApplicantName():'';
      // ver.20260820.10: フォーマットを「申請人名様_雇用契約書・雇用条件書」に変更
      var titleName = ((who?who+'様_':'')+'雇用契約書・雇用条件書').replace(/[\\\/:*?"<>|]/g,'_');
      document.title = titleName;
      try{
        if(parentOrig !== null){
          window.parent.document.title = titleName;
        }
      }catch(_pe){}
    }catch(_e){}
    // 印刷後クリーンアップ
    function cleanup(){
      document.title=orig;
      try{ if(parentOrig !== null){ window.parent.document.title = parentOrig; } }catch(_pe){}
      try{ if(window.__combinedMO){ window.__combinedMO.disconnect(); window.__combinedMO=null; } }catch(_e){}
      var p=document.getElementById('__combinedProgress'); if(p&&p.parentNode)p.parentNode.removeChild(p);
      var h=document.getElementById('__combinedPrintArea'); if(h&&h.parentNode) h.parentNode.removeChild(h);
      document.querySelectorAll('.__combined-pagebreak, .__combined-pb-style').forEach(function(x){x.remove();});
      window.removeEventListener('afterprint',cleanup);
    }
    _killProgress();
    if(typeof clearToasts==='function') clearToasts();
    // iframe側(相方書類)に出たトーストも消す
    try{ if(ifr&&ifr.contentDocument){ ifr.contentDocument.querySelectorAll('.__toast,#__combinedProgress').forEach(function(t){t.remove();}); } }catch(_e){}
    // 印刷の瞬間に残存トースト/進捗を全て物理削除（@media printに依存しない確実策）
    function _nukeToasts(){ document.querySelectorAll('.__toast,#__combinedProgress').forEach(function(t){ if(t&&t.parentNode) t.parentNode.removeChild(t); }); }
    _nukeToasts();
    // 印刷ダイアログ表示中に他処理がトーストを再生成しても即座に消す
    try{ window.__combinedMO=new MutationObserver(_nukeToasts); window.__combinedMO.observe(document.body,{childList:true,subtree:true}); }catch(_e){}
    window.addEventListener('afterprint',cleanup);
    // 進捗表示が確実にDOMから消え、再描画されてから印刷する
    // 2026-12-22 書体が届くまで待つ（この書類と、いっしょに印刷する相方の書類の両方）
    try{ await window.saysayFontsReady(20000); if(ifr && ifr.contentWindow && typeof ifr.contentWindow.saysayFontsReady==='function') await ifr.contentWindow.saysayFontsReady(20000); }catch(_fw){}
    await new Promise(function(r){ requestAnimationFrame(function(){ requestAnimationFrame(function(){ setTimeout(r,200); }); }); });
    _nukeToasts();
    window.print();
    setTimeout(cleanup, 3000);
    // ver.20260808.05: ジャーナル記録（1-5号と1-6号のペア両方）
    try{
      var _selfKey = '1_'+pair.selfNo;
      var _otherKey = '1_'+pair.otherNo;
      var _lang = _dgjInferLang();
      dgjLog(_selfKey, DGJ_DOC_LABELS_JS[_selfKey]||_selfKey, {note:'まとめ印刷/PDF', language:_lang});
      dgjLog(_otherKey, DGJ_DOC_LABELS_JS[_otherKey]||_otherKey, {note:'まとめ印刷/PDF（相方）', language:_lang});
    }catch(_){}
  }catch(e){
    console.error('[printBoth]',e);
    _killProgress();
    if(typeof showToast==='function') showToast('⚠️ まとめ印刷でエラー: '+e.message);
    if(ifr&&ifr.parentNode) ifr.parentNode.removeChild(ifr);
  }
}

// ver.20261225.01: AI（自動作成）で開いたときは、画面のお知らせ（黒い帯＝トースト）を出さない。
//   Saysay を自動で開いて印刷・撮影して書類を作るので、「🔍 ページがぎりぎりだったので…」などの
//   お知らせがそのまま書類のPDFに写り込んでいた。人が開いたときは今までどおり出る。
//   止める合図（どれか1つでも当てはまれば出さない）：
//     ・AI側が入れる window.__ofNoToast=true（親フレームに入っていてもよい）
//     ・自動で動かしているブラウザ（navigator.webdriver・HeadlessChrome）
//     ・URLに ?ai=1 / ?auto=1 / ?notoast=1
// ver.20261225.02: 1-6号などは書類の中で showToast を作り直していて、__toast の印が付かないため、
//   ofusa_common.css の「@media print で消す」が効かず、お知らせが紙・PDFに写り込んでいた。
//   読み込みのあとに showToast を包み直して、①AIのときは出さない ②出したものに __toast の印を付ける。
//   （doPrint と同じで、書類ごとに後から上書きされるので、はじめの60秒は1秒ごとに包み直す）
function _ofToastWrap(){
  var f=window.showToast; if(typeof f!=='function' || f.__oftw) return;
  var w=function(){
    try{ if(window.ofusaToastOff && window.ofusaToastOff()) return; }catch(_g){}
    var b=document.body, before=[];
    try{ if(b) before=Array.prototype.slice.call(b.children); }catch(_b){}
    var r=f.apply(this, arguments);
    try{
      if(b) Array.prototype.forEach.call(b.children, function(el){
        if(before.indexOf(el)<0 && el.nodeType===1 && !el.classList.contains('__toast')) el.classList.add('__toast');
      });
    }catch(_c){}
    return r;
  };
  for(var k in f){ try{ if(Object.prototype.hasOwnProperty.call(f,k)) w[k]=f[k]; }catch(_k){} }
  w.__oftw=true; w.__oftInner=f; window.showToast=w;
}
(function(){
  var n=0, t=setInterval(function(){ _ofToastWrap(); if(++n>=60) clearInterval(t); }, 1000);
  window.addEventListener('load', function(){ _ofToastWrap(); _ofAiMark(); });
  _ofToastWrap();
})();
// ver.20261225.03: AIの自動作成のときは <html> に ss-ai を付け、書類の外のもの（ログイン切れの帯・
//   直接編集版の帯・黄色や紫のお知らせなど）を画面からも消す（決まりは ofusa_common.css）。
function _ofAiMark(){
  try{ if(window.ofusaToastOff && window.ofusaToastOff()) document.documentElement.classList.add('ss-ai'); }catch(_m){}
}
window._ofToast=function(msg,ms){
  try{ if(window.ofusaToastOff&&window.ofusaToastOff()) return; }catch(_t){}
  try{ if(typeof showToast==='function') showToast(msg,ms); }catch(_t2){}
};
window.ofusaToastOff=function(){
  try{ if(window.__ofNoToast===true) return true; }catch(_a){}
  try{ if(window.top!==window.self && window.top.__ofNoToast===true) return true; }catch(_b){}
  try{ if(navigator.webdriver===true) return true; }catch(_c){}
  try{ if(/HeadlessChrome/.test(navigator.userAgent||'')) return true; }catch(_d){}
  try{
    var qs=new URLSearchParams(location.search);
    if(qs.get('ai')==='1'||qs.get('auto')==='1'||qs.get('notoast')==='1') return true;
  }catch(_e){}
  return false;
};
_ofAiMark();   // 読み込んだ時点で印を付ける（load を待たない）
function showToast(msg,ms){const t=document.createElement('div');t.className='__toast';t.style.cssText='position:fixed;bottom:24px;left:50%;transform:translateX(-50%);background:#1e293b;color:white;padding:10px 20px;border-radius:10px;font-size:13px;font-weight:600;z-index:99999;box-shadow:0 4px 20px rgba(0,0,0,.3);font-family:sans-serif;';t.textContent=msg;if(window.ofusaToastOff&&window.ofusaToastOff())return t;document.body.appendChild(t);var d=(ms===undefined?3000:ms);if(d>0)setTimeout(function(){t.remove();},d);return t;}
/* トーストは印刷・PDFに出さない（全書類共通） */
(function(){try{if(!document.getElementById('__toast-print-hide')){var s=document.createElement('style');s.id='__toast-print-hide';s.textContent='@media print{.__toast,#__combinedProgress{display:none !important;}}';document.head.appendChild(s);}}catch(e){}})();
function clearToasts(){document.querySelectorAll('.__toast').forEach(function(t){t.remove();});}

// ===== 文字サイズ =====
let _fontSize=8.5,_editMode=false,_editLock=false;
function _applyFontSize(){let st=document.getElementById('_fontSizeStyle');if(!st){st=document.createElement('style');st.id='_fontSizeStyle';document.head.appendChild(st);}st.textContent=`.doc{font-size:${_fontSize}pt!important;}.doc .id{font-size:${(_fontSize*7.5/8.5).toFixed(2)}pt!important;}.doc [style*="font-size:9pt"]{font-size:${(_fontSize*9/8.5).toFixed(2)}pt!important;}.doc [style*="font-size:8pt"]{font-size:${(_fontSize*8/8.5).toFixed(2)}pt!important;}.doc [style*="font-size:8.5pt"]{font-size:${_fontSize}pt!important;}.doc [style*="font-size:7.5pt"]{font-size:${(_fontSize*7.5/8.5).toFixed(2)}pt!important;}.doc [style*="font-size:7pt"]{font-size:${(_fontSize*7/8.5).toFixed(2)}pt!important;}.doc [style*="font-size:6.5pt"]{font-size:${(_fontSize*6.5/8.5).toFixed(2)}pt!important;}.doc [style*="font-size:6pt"]{font-size:${(_fontSize*6/8.5).toFixed(2)}pt!important;}.doc [style*="font-size:15pt"]{font-size:${(_fontSize*15/8.5).toFixed(2)}pt!important;}.doc [style*="font-size:10pt"]{font-size:${(_fontSize*10/8.5).toFixed(2)}pt!important;}`;}
function changeFontSize(delta){if(_editMode){const sel=window.getSelection();if(sel&&!sel.isCollapsed){const range=sel.getRangeAt(0);const newSize=delta===0?8.5:Math.round(Math.max(5,Math.min(14,_fontSize+delta))*2)/2;const span=document.createElement('span');span.style.fontSize=newSize+'pt';try{range.surroundContents(span);sel.removeAllRanges();}catch(e){const frag=range.extractContents();span.appendChild(frag);range.insertNode(span);}}const lbl=document.getElementById('fontSizeLabel');if(lbl)lbl.textContent=(delta===0?8.5:Math.round(Math.max(5,Math.min(14,_fontSize+delta))*2)/2)+'pt';return;}if(delta===0){_fontSize=8.5;}else{_fontSize=Math.round(Math.max(5,Math.min(14,_fontSize+delta))*2)/2;}_applyFontSize();const lbl=document.getElementById('fontSizeLabel');if(lbl)lbl.textContent=_fontSize+'pt';}

// ===== 直接編集モード =====
// ver.20260808.07: ワンクリック化＋自動保存（ドラフト）
//   - 編集モード終了時に自動的にDB保存を実行（従来は別途「💾 DB保存」が必要だった）
//   - 編集モード中は10秒ごとにバックグラウンドで自動保存（下書き扱い・トースト無し）
//   - ボタンラベルを状態に応じて動的に変える
function toggleEditMode(){
  _editMode=!_editMode;
  const btn=document.getElementById('editModeBtn');
  const area=document.getElementById('pageArea');
  if(_editMode){
    _editLock=true;
    if(btn){btn.textContent='✅ 完了して保存';btn.classList.add('edit-mode-on');btn.title='編集モードを終了して自動的にDB保存します';}
    if(area)area.classList.add('edit-mode');
    enableDocEditing(true);
    try{ _structSetBase(); }catch(_e){} // ver.20261028.01: 書類の形の基準を覚える
    try{ _snapBinds(); }catch(_e){} // ver.20261027.01: 編集開始時の変数欄を覚える
    // ver.20260808.07: 編集中の自動保存を開始
    _startAutosave();
    // ver.20260808.07: 未保存表示（画面枠を赤くする）
    _showEditingIndicator(true);
  }else{
    _editLock=false;
    if(btn){btn.textContent='✏️ 直接編集';btn.classList.remove('edit-mode-on');btn.title='';}
    if(area)area.classList.remove('edit-mode');
    try{ _reconcileBindEdits(); }catch(_e){} // ver.20261027.01: 変数欄の中に打った文字を残す
    enableDocEditing(false);
    // 直接編集した内容を破棄しないよう、終了時にHTMLをフリーズして保持する。
    // （以前はここで p() を呼んでフォーム値から作り直していたため、手編集が消えていた）
    // フリーズ後もフォームの変数(data-bind)は applyBindings() 経由で更新される。
    window._htmlFrozen=true;
    // ver.20260808.07: 自動保存を停止＆最終保存を実行
    _stopAutosave();
    _showEditingIndicator(false);
    // 編集モード終了時に自動でDB保存
    _autoSaveOnExit();
  }
}

// ver.20260808.07: 編集モード終了時の自動保存
async function _autoSaveOnExit(){
  try{
    if(typeof showToast === 'function') showToast('💾 編集を保存しています...', 1500);
    // 書類側の独自保存関数を優先（1_6.htmlのsaveForm等）→ なければsaveFormGeneric
    if(typeof saveForm === 'function'){
      await saveForm();
    } else {
      const docKey = window._empDocKey || _dgjInferDocKey();
      if(!docKey){ console.warn('[autoSaveOnExit] docKey取得不可'); return; }
      if(typeof saveFormGeneric !== 'function'){ return; }
      await saveFormGeneric(docKey);
    }
    // 各保存関数の中でトーストが出るのでここでは追加しない
  }catch(e){
    console.warn('[autoSaveOnExit]', e);
    if(typeof showToast === 'function') showToast('⚠️ 自動保存に失敗しました。「💾 DB保存」を手動で押してください');
  }
}

// ver.20260808.07: 自動保存（下書き）
let _autosaveTimer = null;
let _autosaveInFlight = false;
const AUTOSAVE_INTERVAL_MS = 10000; // 10秒

function _startAutosave(){
  if(_autosaveTimer) return; // 既に起動中
  _autosaveTimer = setInterval(async function(){
    if(!window._editedDirty) return;        // 変更なし → スキップ
    if(_autosaveInFlight) return;            // 前回まだ進行中 → スキップ
    if(!_editMode) return;                   // 既に終了 → スキップ
    _autosaveInFlight = true;
    try{
      window._autosaving = true;
      _showAutosaveIndicator('saving');
      // 書類側の独自保存関数を優先（1_6.htmlのsaveForm等）→ なければsaveFormGeneric
      if(typeof saveForm === 'function'){
        await saveForm();
      } else {
        const docKey = window._empDocKey || _dgjInferDocKey();
        if(docKey && typeof saveFormGeneric === 'function'){
          await saveFormGeneric(docKey);
        }
      }
      _showAutosaveIndicator('saved');
      // 3秒後にインジケーターを消す
      setTimeout(function(){ _showAutosaveIndicator('idle'); }, 3000);
    }catch(e){
      console.warn('[autosave]', e);
      _showAutosaveIndicator('error');
    }finally{
      window._autosaving = false;
      _autosaveInFlight = false;
    }
  }, AUTOSAVE_INTERVAL_MS);
}

function _stopAutosave(){
  if(_autosaveTimer){ clearInterval(_autosaveTimer); _autosaveTimer = null; }
  _showAutosaveIndicator('idle');
}

// ver.20260808.07: 自動保存インジケーター（画面下・小さく）
function _showAutosaveIndicator(state){
  let el = document.getElementById('__autosaveIndicator');
  if(state === 'idle'){
    if(el && el.parentNode) el.parentNode.removeChild(el);
    return;
  }
  if(!el){
    el = document.createElement('div');
    el.id = '__autosaveIndicator';
    el.style.cssText = 'position:fixed;bottom:16px;left:16px;padding:6px 12px;border-radius:6px;font-size:11px;font-weight:700;z-index:99998;box-shadow:0 2px 8px rgba(0,0,0,.15);font-family:sans-serif;transition:opacity .2s;';
    document.body.appendChild(el);
  }
  if(state === 'saving'){
    el.style.background = '#3b82f6'; el.style.color = 'white';
    el.textContent = '💾 自動保存中...';
  } else if(state === 'saved'){
    el.style.background = '#10b981'; el.style.color = 'white';
    el.textContent = '✅ 自動保存しました';
  } else if(state === 'error'){
    el.style.background = '#ef4444'; el.style.color = 'white';
    el.textContent = '⚠️ 自動保存に失敗';
  }
}

// ver.20260808.07: 編集モード中の視覚表示（画面枠を赤みがかった枠線に）
function _showEditingIndicator(on){
  let el = document.getElementById('__editingIndicator');
  if(!on){
    if(el && el.parentNode) el.parentNode.removeChild(el);
    return;
  }
  if(!el){
    el = document.createElement('div');
    el.id = '__editingIndicator';
    el.style.cssText = 'position:fixed;top:0;left:0;right:0;height:3px;background:linear-gradient(90deg,#f59e0b,#ef4444,#f59e0b);background-size:200% 100%;animation:__editingPulse 2s linear infinite;z-index:99997;pointer-events:none;';
    // アニメーション定義
    if(!document.getElementById('__editingIndicatorCSS')){
      const st = document.createElement('style');
      st.id = '__editingIndicatorCSS';
      st.textContent = '@keyframes __editingPulse{0%{background-position:0% 0%}100%{background-position:200% 0%}}';
      document.head.appendChild(st);
    }
    document.body.appendChild(el);
  }
}
function enableDocEditing(on){
  const area=document.getElementById('pageArea');
  if(!area)return;
  // ver.20260819.01: 直接編集モードで Enter=<br> 挿入のみ有効化。
  //   以前(ver.20260818.05)で入れた「.doc-editable * { white-space:pre-wrap !important }」は
  //   HTMLソース内の改行・インデントまで空白として反映してしまい、書類が縦に大きく伸びる
  //   不具合があったため撤去。white-space は元のレイアウトのまま。
  //   Enterで<br>を挿入するだけで改行できる(<br>は white-space:normal でも折り返す)。
  //   前回入れてしまった __docEditableCSS の style タグが残っている環境では明示的に削除。
  var _oldCSS = document.getElementById('__docEditableCSS');
  if(_oldCSS && _oldCSS.parentNode) _oldCSS.parentNode.removeChild(_oldCSS);
  // ver.20260717: 直接編集の未保存を検知する。editable 中の入力を1度だけ拾えばよい。
  if(on && !area.dataset.dirtyHooked){
    area.dataset.dirtyHooked='1';
    area.addEventListener('input', function(){ if(_editMode) markEditedDirty(); });
  }
  // ver.20260818.05: 直接編集モードで Enter/Shift+Enter を確実に改行として扱う。
  //   contenteditable の既定挙動はブラウザ/ブロック親要素で <div><p><br> と揺れるため、
  //   常に <br> を挿入して自然な改行にする。td/span 内でも動くようにする。
  //   IMEの変換確定Enterはブラウザ側で処理させる（e.isComposing を確認）。
  if(on && !area.dataset.enterHooked){
    area.dataset.enterHooked='1';
    area.addEventListener('keydown', function(e){
      if(!_editMode) return;
      if(e.key !== 'Enter') return;
      if(e.isComposing || e.keyCode === 229) return; // IME変換中は素通し
      // Enter単独=改行 / Shift+Enter=改行 / Alt+Enter=改行 全て統一
      e.preventDefault();
      var sel = window.getSelection();
      if(!sel || sel.rangeCount === 0) return;
      var range = sel.getRangeAt(0);
      range.deleteContents();
      var br = document.createElement('br');
      range.insertNode(br);
      // カーソルを<br>の直後へ移動（連続Enterで空行が入るよう、ゼロ幅スペースは使わない）
      // 空行の高さを保つため、末尾に来た改行は追加の<br>を1個入れる
      var after = document.createTextNode('\u200B');
      br.parentNode.insertBefore(after, br.nextSibling);
      range.setStartAfter(br);
      range.setEndAfter(br);
      sel.removeAllRanges();
      sel.addRange(range);
      // dirtyフラグを立てる（inputイベントが飛ばない場合の保険）
      if(typeof markEditedDirty==='function') markEditedDirty();
    });
  }
  area.querySelectorAll('.doc').forEach(doc=>{
    if(on){
      doc.setAttribute('contenteditable','true');
      doc.classList.add('doc-editable');
      doc.querySelectorAll('.cb-click').forEach(cb=>cb.setAttribute('contenteditable','false'));
      // ※ 変数スパン(.f)は空にしない → data-bind で applyBindings() が値を流せるようにする
    }else{
      doc.removeAttribute('contenteditable');
      doc.classList.remove('doc-editable');
    }
  });
  // ver.20260819.02: body に doc-editing クラスをつけ外し、
  //   .f[data-bind] のホバー効果とクリック機能を無効化する（CSS制御）
  try{
    if(on) document.body.classList.add('doc-editing');
    else document.body.classList.remove('doc-editing');
  }catch(_e){}
}


// ===== ユーザー注記機能（v2: 行の下に挿入方式）=====
// ver.20260820.07: フリー配置(絶対座標)方式は印刷ズレが解消できなかったため、
//   「クリックした要素の直後に挿入」方式に変更。
//   - 直接編集モード中に書類上の任意の行(要素)をクリックしてアンカー選択
//   - 「➕ 注記を追加」で日本語+翻訳を入力するモーダル
//   - 注記はアンカー要素の直後にインラインで挿入される（絶対配置ではない）
//   - 印刷でもズレない（インライン挿入だから）
//   - companies.emp_sets[i]._userNotes 配列に保存（キー_userNotesは維持）
//   - 同じ雇用条件セットを使う他案件でも復元
//
// 注記データ構造 (v2 JSON):
// { id: 'note_xxxx', ja: '日本語文', tr: '翻訳文',
//   page: ページ番号(1..7),           # どのページか
//   anchorText: '対象行のテキスト先頭部分', # 最大80文字
//   anchorIndex: 0                      # 同じテキストが複数ある場合の番目(0始まり)
// }

// メモリ上の全注記
window._userNotes = [];
// 現在選択中のアンカー要素(_editMode中にクリックで選ぶ)
window._selectedAnchor = null;

// CSS注入
function _ensureUserNoteCSS(){
  if(document.getElementById('__userNoteCSS')) return;
  var st = document.createElement('style');
  st.id = '__userNoteCSS';
  st.textContent =
    /* インライン注記本体：地の文として表示 */
    '.user-note{display:block;color:#000;font-size:8.5pt;line-height:1.4;margin:2px 0;padding:0;white-space:pre-wrap;word-break:break-word;position:relative;}' +
    '.user-note .un-line-tr{font-size:7.5pt;color:#000;}' +
    /* 編集モード中だけ淡いハイライトとツール */
    'body.doc-editing .user-note{outline:1px dashed #a855f7;background:rgba(245,240,255,.4);padding:2px 4px;}' +
    'body.doc-editing .user-note:hover{outline:1px solid #7c3aed;background:rgba(245,240,255,.7);}' +
    '.user-note .un-tools{display:none;position:absolute;top:-22px;right:0;background:#fff;border:1px solid #ccc;border-radius:3px;padding:1px 4px;font-size:10px;z-index:100;}' +
    'body.doc-editing .user-note:hover .un-tools{display:inline-block;}' +
    '.user-note .un-btn{display:inline-block;margin:0 2px;padding:2px 6px;cursor:pointer;color:#374151;border-radius:3px;user-select:none;}' +
    '.user-note .un-btn:hover{background:#eee;}' +
    /* アンカー選択中の要素をハイライト */
    'body.doc-editing .__note-anchor-selected{outline:2px solid #7c3aed !important;outline-offset:2px;background:rgba(245,240,255,.5)!important;}' +
    /* 追加ボタン(フローティング) */
    '#userNoteAddBtn{display:none;position:fixed;bottom:70px;right:16px;z-index:9999;padding:10px 14px;background:#7c3aed;color:#fff;border:none;border-radius:24px;font-size:13px;font-weight:700;cursor:pointer;box-shadow:0 4px 8px rgba(0,0,0,.2);}' +
    '#userNoteAddBtn:hover{background:#6d28d9;}' +
    'body.doc-editing #userNoteAddBtn{display:inline-block;}' +
    /* 印刷時: 枠なし、地の文として表示、ツール非表示 */
    '@media print{' +
      '.user-note{outline:none!important;background:transparent!important;padding:0!important;}' +
      '.user-note .un-tools{display:none!important;}' +
      '#userNoteAddBtn{display:none!important;}' +
      '.__note-anchor-selected{outline:none!important;background:none!important;}' +
    '}';
  document.head.appendChild(st);
}

// 追加ボタン設置
function _ensureUserNoteAddBtn(){
  if(document.getElementById('userNoteAddBtn')) return;
  var btn = document.createElement('button');
  btn.id = 'userNoteAddBtn';
  btn.type = 'button';
  btn.textContent = '➕ 注記を追加';
  btn.title = '書類の任意の行をクリックしてから、このボタンで注記を追加します';
  btn.onclick = function(){ createUserNoteInteractive(); };
  document.body.appendChild(btn);
}

// アンカー選択ハンドラを設置（1度だけ）
function _ensureAnchorSelectionHandler(){
  var area = document.getElementById('pageArea');
  if(!area || area.dataset.anchorHooked) return;
  area.dataset.anchorHooked = '1';
  area.addEventListener('click', function(ev){
    if(typeof _editMode === 'undefined' || !_editMode) return;
    // 注記本体のクリックは無視（別のハンドラで処理）
    if(ev.target.closest('.user-note')) return;
    if(ev.target.closest('.un-tools')) return;
    // アンカー候補: 行相当の要素（div, tr, tdなど）
    var target = ev.target;
    // 適切な粒度の親を選ぶ（テキストを含む最小の block/inline要素）
    // 既存の選択を解除
    var doc = area.ownerDocument;
    doc.querySelectorAll('.__note-anchor-selected').forEach(function(el){
      el.classList.remove('__note-anchor-selected');
    });
    if(target && target.classList){
      target.classList.add('__note-anchor-selected');
      window._selectedAnchor = target;
    }
  });
}

function _generateUserNoteId(){
  return 'note_' + Date.now() + '_' + Math.random().toString(36).substr(2, 5);
}

// 要素からアンカー識別情報を取得
function _getAnchorInfo(element){
  if(!element) return null;
  var area = document.getElementById('pageArea');
  if(!area) return null;
  var pages = area.querySelectorAll('.doc');
  // 何ページ目か
  var page = 1;
  for(var i = 0; i < pages.length; i++){
    if(pages[i].contains(element)){ page = i + 1; break; }
  }
  // テキストの先頭部分(最大80文字)を保存
  var text = (element.textContent || '').replace(/\s+/g, ' ').trim().substring(0, 80);
  if(!text) return null;
  // 同じテキスト先頭を持つ要素が複数あれば何番目か特定
  var allElements = pages[page - 1] ? pages[page - 1].querySelectorAll(element.tagName) : [];
  var index = 0, found = false;
  for(var j = 0; j < allElements.length; j++){
    var t = (allElements[j].textContent || '').replace(/\s+/g, ' ').trim().substring(0, 80);
    if(t === text){
      if(allElements[j] === element){ found = true; break; }
      index++;
    }
  }
  return {
    page: page,
    anchorText: text,
    anchorIndex: index,
    anchorTag: element.tagName
  };
}

// アンカー情報から実際の要素を再取得
function _findAnchorElement(anchorInfo){
  if(!anchorInfo) return null;
  var area = document.getElementById('pageArea');
  if(!area) return null;
  var pages = area.querySelectorAll('.doc');
  var pageEl = pages[(anchorInfo.page || 1) - 1];
  if(!pageEl) return null;
  var tag = anchorInfo.anchorTag || '*';
  var candidates = pageEl.querySelectorAll(tag);
  var matched = [];
  for(var i = 0; i < candidates.length; i++){
    var t = (candidates[i].textContent || '').replace(/\s+/g, ' ').trim().substring(0, 80);
    if(t === anchorInfo.anchorText) matched.push(candidates[i]);
  }
  return matched[anchorInfo.anchorIndex || 0] || matched[0] || null;
}

// 1件の注記を描画（アンカー要素の直後に挿入）
function _renderUserNote(note){
  // 既存要素を削除して再挿入
  var old = document.getElementById('un_' + note.id);
  if(old && old.parentNode) old.parentNode.removeChild(old);

  var anchor = _findAnchorElement(note);
  if(!anchor){
    console.warn('[userNote] anchor not found for:', note.anchorText);
    return null;
  }

  var el = document.createElement('div');
  el.id = 'un_' + note.id;
  el.className = 'user-note';
  el.dataset.noteId = note.id;
  // 日本語行
  var ja = document.createElement('div');
  ja.className = 'un-line-ja';
  ja.textContent = '※' + (note.ja || '');
  el.appendChild(ja);
  // 翻訳行
  if(note.tr){
    var tr = document.createElement('div');
    tr.className = 'un-line-tr';
    tr.textContent = '※' + note.tr;
    el.appendChild(tr);
  }
  // ツール（編集・削除）
  var tools = document.createElement('div');
  tools.className = 'un-tools';
  tools.setAttribute('contenteditable', 'false');
  var edit = document.createElement('span');
  edit.className = 'un-btn';
  edit.textContent = '✏️ 編集';
  edit.onclick = function(e){ e.stopPropagation(); e.preventDefault(); editUserNote(note.id); };
  var del = document.createElement('span');
  del.className = 'un-btn';
  del.textContent = '🗑️ 削除';
  del.style.color = '#dc2626';
  del.onclick = function(e){ e.stopPropagation(); e.preventDefault(); deleteUserNote(note.id); };
  tools.appendChild(edit);
  tools.appendChild(del);
  el.appendChild(tools);
  el.setAttribute('contenteditable', 'false');

  // アンカー要素の直後に挿入
  if(anchor.nextSibling){
    anchor.parentNode.insertBefore(el, anchor.nextSibling);
  } else {
    anchor.parentNode.appendChild(el);
  }
  return el;
}

function renderAllUserNotes(){
  _ensureUserNoteCSS();
  _ensureUserNoteAddBtn();
  _ensureAnchorSelectionHandler();
  // 既存の描画をクリア
  document.querySelectorAll('.user-note').forEach(function(el){ el.parentNode && el.parentNode.removeChild(el); });
  (window._userNotes || []).forEach(function(note){ _renderUserNote(note); });
}

// ===== モーダル =====
function _ensureUserNoteModal(){
  if(document.getElementById('userNoteModal')) return;
  var modal = document.createElement('div');
  modal.id = 'userNoteModal';
  modal.style.cssText = 'display:none;position:fixed;top:0;left:0;right:0;bottom:0;background:rgba(0,0,0,.5);z-index:99999;align-items:center;justify-content:center;';
  modal.innerHTML =
    '<div style="background:#fff;border-radius:8px;padding:20px;max-width:520px;width:90%;box-shadow:0 8px 32px rgba(0,0,0,.3);">' +
      '<h3 id="unModalTitle" style="margin:0 0 12px;font-size:15px;color:#1f2937;">📝 注記を追加</h3>' +
      '<div id="unModalAnchor" style="margin-bottom:10px;padding:8px;background:#f3f4f6;border-radius:4px;font-size:11px;color:#4b5563;">挿入位置: (未選択)</div>' +
      '<div style="margin-bottom:10px;">' +
        '<label style="display:block;font-size:12px;color:#4b5563;margin-bottom:4px;font-weight:600;">日本語文（先頭に「※」は自動で付きます）</label>' +
        '<textarea id="unModalJa" rows="3" style="width:100%;padding:8px;border:1px solid #d1d5db;border-radius:4px;font-size:13px;font-family:inherit;box-sizing:border-box;resize:vertical;" placeholder="例：シフト制につき一例"></textarea>' +
      '</div>' +
      '<div style="margin-bottom:12px;">' +
        '<label style="display:block;font-size:12px;color:#4b5563;margin-bottom:4px;font-weight:600;">翻訳文（不要なら空欄でOK）</label>' +
        '<textarea id="unModalTr" rows="3" style="width:100%;padding:8px;border:1px solid #d1d5db;border-radius:4px;font-size:13px;font-family:inherit;box-sizing:border-box;resize:vertical;" placeholder="例：Salah satu contoh sistem per shift"></textarea>' +
      '</div>' +
      '<div style="display:flex;justify-content:flex-end;gap:8px;">' +
        '<button type="button" id="unModalCancel" style="padding:8px 16px;background:#e5e7eb;color:#374151;border:none;border-radius:4px;cursor:pointer;font-size:13px;font-weight:600;">キャンセル</button>' +
        '<button type="button" id="unModalOk" style="padding:8px 16px;background:#7c3aed;color:#fff;border:none;border-radius:4px;cursor:pointer;font-size:13px;font-weight:700;">保存</button>' +
      '</div>' +
    '</div>';
  document.body.appendChild(modal);
  modal.addEventListener('click', function(e){
    if(e.target === modal) _closeUserNoteModal();
  });
}

function _closeUserNoteModal(){
  var modal = document.getElementById('userNoteModal');
  if(modal) modal.style.display = 'none';
}

function _openUserNoteModal(opts){
  _ensureUserNoteModal();
  var modal = document.getElementById('userNoteModal');
  document.getElementById('unModalTitle').textContent = opts.title || '📝 注記';
  document.getElementById('unModalAnchor').textContent = '挿入位置: ' + (opts.anchorPreview || '(未選択)');
  var jaEl = document.getElementById('unModalJa');
  var trEl = document.getElementById('unModalTr');
  jaEl.value = opts.ja || '';
  trEl.value = opts.tr || '';
  modal.style.display = 'flex';
  var okBtn = document.getElementById('unModalOk');
  var newOk = okBtn.cloneNode(true);
  okBtn.parentNode.replaceChild(newOk, okBtn);
  newOk.addEventListener('click', function(){
    var ja = jaEl.value.trim();
    var tr = trEl.value.trim();
    if(!ja){ alert('日本語文を入力してください'); jaEl.focus(); return; }
    _closeUserNoteModal();
    if(typeof opts.onSave === 'function') opts.onSave(ja, tr);
  });
  var caBtn = document.getElementById('unModalCancel');
  var newCa = caBtn.cloneNode(true);
  caBtn.parentNode.replaceChild(newCa, caBtn);
  newCa.addEventListener('click', function(){ _closeUserNoteModal(); });
  setTimeout(function(){ jaEl.focus(); }, 100);
}

// 新規注記作成
function createUserNoteInteractive(){
  var anchor = window._selectedAnchor;
  if(!anchor || !document.body.contains(anchor)){
    alert('注記を挿入したい行を書類上でクリックしてから、もう一度「➕ 注記を追加」を押してください。');
    return;
  }
  var anchorInfo = _getAnchorInfo(anchor);
  if(!anchorInfo){
    alert('アンカー位置を特定できませんでした。別の行を選択してください。');
    return;
  }
  _openUserNoteModal({
    title: '📝 新しい注記を追加',
    anchorPreview: '(P' + anchorInfo.page + ') ' + anchorInfo.anchorText.substring(0, 50),
    ja: '',
    tr: '',
    onSave: function(ja, tr){
      var note = {
        id: _generateUserNoteId(),
        ja: ja,
        tr: tr,
        page: anchorInfo.page,
        anchorText: anchorInfo.anchorText,
        anchorIndex: anchorInfo.anchorIndex,
        anchorTag: anchorInfo.anchorTag
      };
      window._userNotes = window._userNotes || [];
      window._userNotes.push(note);
      _renderUserNote(note);
      // アンカー選択解除
      var doc = anchor.ownerDocument;
      doc.querySelectorAll('.__note-anchor-selected').forEach(function(el){
        el.classList.remove('__note-anchor-selected');
      });
      window._selectedAnchor = null;
      if(typeof saveUserNotesOnly === 'function') saveUserNotesOnly();
    }
  });
}

// 注記編集
function editUserNote(noteId){
  var note = (window._userNotes || []).find(function(n){ return n.id === noteId; });
  if(!note) return;
  _openUserNoteModal({
    title: '✏️ 注記を編集',
    anchorPreview: '(P' + note.page + ') ' + (note.anchorText || '').substring(0, 50),
    ja: note.ja || '',
    tr: note.tr || '',
    onSave: function(ja, tr){
      note.ja = ja;
      note.tr = tr;
      _renderUserNote(note);
      if(typeof saveUserNotesOnly === 'function') saveUserNotesOnly();
    }
  });
}

// 注記削除
function deleteUserNote(noteId){
  if(!confirm('この注記を削除しますか？')) return;
  window._userNotes = (window._userNotes || []).filter(function(n){ return n.id !== noteId; });
  var el = document.getElementById('un_' + noteId);
  if(el && el.parentNode) el.parentNode.removeChild(el);
  if(typeof saveUserNotesOnly === 'function') saveUserNotesOnly();
}

window.createUserNoteInteractive = createUserNoteInteractive;
window.editUserNote = editUserNote;
window.deleteUserNote = deleteUserNote;
window.renderAllUserNotes = renderAllUserNotes;

// 注記のみを直接保存する専用関数
async function saveUserNotesOnly(){
  if(typeof sb !== 'function') return;
  var info = window._lastCaseInfo;
  if(!info || !info.companyId) return;
  // ver.20261117.25: セット番号がわからないとき0番（別の人のセットかもしれない）に保存しない
  var idx = info.empSetIdx != null && info.empSetIdx !== '' ? parseInt(info.empSetIdx, 10) : NaN;
  if(isNaN(idx) && typeof window._empLoadedIdx==='number' && window._empLoadedIdx>=0) idx = window._empLoadedIdx;
  if(isNaN(idx)){ try{ var _sx=await _resolveSaveIdx(info, ''); if(_sx!=='') idx=parseInt(_sx,10); }catch(_e){} }
  if(isNaN(idx)){ if(typeof showToast==='function') showToast('⚠️ 雇用条件セットが決まっていないので、注記を保存できませんでした'); return; }
  var notes = Array.isArray(window._userNotes) ? window._userNotes : [];
  try{
    // RPCがあれば優先
    var payload = { p_company_id: info.companyId, p_idx: idx, p_notes: notes };
    var res = await sb('rpc/set_emp_set_user_notes', {
      method: 'POST', body: JSON.stringify(payload)
    });
    console.log('[userNotes] saved:', notes.length);
    if(typeof showToast === 'function') showToast('💾 注記を保存しました', 1200);
    return res;
  }catch(e){
    // フォールバック: emp_sets 全体を read-modify-write
    console.warn('[userNotes] RPC failed, fallback:', e);
    try{
      var rows = await sb('companies?select=emp_sets&id=eq.' + encodeURIComponent(info.companyId));
      if(!rows || !rows[0]) return;
      var empSets = rows[0].emp_sets || [];
      if(!empSets[idx]) empSets[idx] = {};
      empSets[idx]._userNotes = notes;
      await sb('companies?id=eq.' + encodeURIComponent(info.companyId), {
        method: 'PATCH', body: JSON.stringify({ emp_sets: empSets })
      });
      if(typeof showToast === 'function') showToast('💾 注記を保存しました', 1200);
    }catch(e2){
      console.error('[userNotes] save failed:', e2);
      if(typeof showToast === 'function') showToast('⚠️ 注記の保存に失敗しました');
    }
  }
}
window.saveUserNotesOnly = saveUserNotesOnly;



// ===== スタイル編集モード =====
let _styleMode = false;
let _styleTarget = null;

// ver.20260801: スタイル編集/位置調整(文字サイズ・移動)をDB保存対象化
function toggleStyleMode(){
  _styleMode = !_styleMode; window._styleMode=_styleMode;
  const btn = document.getElementById('styleModeBtn');
  const panel = document.getElementById('stylePanel');
  const area = document.getElementById('pageArea');
  if(_styleMode){
    if(btn){btn.textContent='🎨 スタイル編集中';btn.style.background='#d97706';btn.style.color='white';}
    if(panel) panel.style.display='flex';
    if(area) area.querySelectorAll('.doc *').forEach(el=>{
      el.style.cursor='pointer';
      el.addEventListener('click',_styleClickHandler,true);
    });
  }else{
    if(btn){btn.textContent='🎨 スタイル編集';btn.style.background='';btn.style.color='';}
    if(panel) panel.style.display='none';
    _styleTarget=null;
    if(area) area.querySelectorAll('.doc *').forEach(el=>{
      el.style.cursor='';
      el.removeEventListener('click',_styleClickHandler,true);
    });
    // ハイライト解除
    document.querySelectorAll('.__style-selected').forEach(el=>el.classList.remove('__style-selected'));
  }
}

function spFont(d){
  if(!_styleTarget) return;
  var cur=parseFloat(getComputedStyle(_styleTarget).fontSize)||12;
  _styleTarget.style.fontSize=(cur+d*(96/72)).toFixed(1)+'px';
  window._styleDirty=true;
}
// ver.20261119.01: 位置をpxで読む。「left:51.5mm」のようにmmで置いてある欄を、51.5pxと読み違えて
// ページの上へ飛んでいた不具合を修正（申請書の対応可能言語など）
function _spPos(el,prop){
  var v=String(el.style[prop]||'').trim();
  if(!v) return 0;
  if(/^-?[\d.]+px$/.test(v)) return parseFloat(v);
  var c=parseFloat(getComputedStyle(el)[prop]);
  return isNaN(c)?0:c;
}
function spMove(dx,dy){
  if(!_styleTarget) return;
  var el=_styleTarget;
  if(getComputedStyle(el).position==='static'){ el.style.position='relative'; }
  var mm=96/25.4;
  el.style.left=(_spPos(el,'left')+dx*mm).toFixed(1)+'px';
  el.style.top=(_spPos(el,'top')+dy*mm).toFixed(1)+'px';
  window._styleDirty=true;
}
// スタイル編集モード中は選択要素をドラッグで移動
(function(){
  var drag=null;
  document.addEventListener('mousedown', function(e){
    if(!window._styleMode || !_styleTarget) return;
    if(!e.target.closest('#stylePanel') && (e.target===_styleTarget || _styleTarget.contains(e.target))){
      e.preventDefault();
      if(getComputedStyle(_styleTarget).position==='static'){ _styleTarget.style.position='relative'; }
      drag={sx:e.clientX, sy:e.clientY, l:_spPos(_styleTarget,'left'), t:_spPos(_styleTarget,'top')};
    }
  }, true);
  document.addEventListener('mousemove', function(e){
    if(!drag||!_styleTarget) return;
    _styleTarget.style.left=(drag.l+(e.clientX-drag.sx)).toFixed(1)+'px';
    _styleTarget.style.top=(drag.t+(e.clientY-drag.sy)).toFixed(1)+'px';
  }, true);
  document.addEventListener('mouseup', function(){ if(drag){ window._styleDirty=true; } drag=null; }, true);
})();


function _styleClickHandler(e){
  if(!_styleMode) return;
  e.preventDefault(); e.stopPropagation();
  document.querySelectorAll('.__style-selected').forEach(el=>el.classList.remove('__style-selected'));
  _styleTarget = e.currentTarget;
  _styleTarget.classList.add('__style-selected');
  _syncStylePanel(_styleTarget);
}

function _syncStylePanel(el){
  if(!el) return;
  const cs = window.getComputedStyle(el);
  const s = el.style;
  // 外枠
  const bv = s.border||s.borderTop||'';
  document.getElementById('sp_borderType').value = bv.includes('dashed')?'dashed':bv.includes('dotted')?'dotted':bv.includes('double')?'double':bv?'solid':'none';
  const bm = (s.border||'').match(/\d+/); 
  document.getElementById('sp_borderWidth').value = bm?bm[0]:'1';
  const bc = (s.border||'').match(/#[0-9a-fA-F]{3,6}/);
  document.getElementById('sp_borderColor').value = bc?bc[0]:'#333333';
  // 背景色
  document.getElementById('sp_bgColor').value = _rgbToHex(cs.backgroundColor)||'#ffffff';
  // テキスト色
  document.getElementById('sp_textColor').value = _rgbToHex(cs.color)||'#000000';
  // アンダーライン
  const td = s.textDecoration||cs.textDecoration||'';
  document.getElementById('sp_underline').value = td.includes('double')?'double':td.includes('underline')?'underline':'none';
  // 余白
  document.getElementById('sp_paddingT').value = parseInt(s.paddingTop)||0;
  document.getElementById('sp_paddingB').value = parseInt(s.paddingBottom)||0;
  document.getElementById('sp_paddingL').value = parseInt(s.paddingLeft)||0;
  document.getElementById('sp_paddingR').value = parseInt(s.paddingRight)||0;
}

function _rgbToHex(rgb){
  if(!rgb||rgb==='rgba(0, 0, 0, 0)'||rgb==='transparent') return null;
  const m=rgb.match(/\d+/g); if(!m||m.length<3) return null;
  return '#'+[m[0],m[1],m[2]].map(x=>parseInt(x).toString(16).padStart(2,'0')).join('');
}

function applyStyle(){
  if(!_styleTarget) return;
  const borderType = document.getElementById('sp_borderType').value;
  const borderWidth = document.getElementById('sp_borderWidth').value;
  const borderColor = document.getElementById('sp_borderColor').value;
  const bgColor = document.getElementById('sp_bgColor').value;
  const textColor = document.getElementById('sp_textColor').value;
  const underline = document.getElementById('sp_underline').value;
  const pt = document.getElementById('sp_paddingT').value;
  const pb = document.getElementById('sp_paddingB').value;
  const pl = document.getElementById('sp_paddingL').value;
  const pr = document.getElementById('sp_paddingR').value;

  _styleTarget.style.border = borderType==='none' ? 'none' : `${borderWidth}px ${borderType} ${borderColor}`;
  _styleTarget.style.backgroundColor = bgColor==='#ffffff' ? '' : bgColor;
  _styleTarget.style.color = textColor==='#000000' ? '' : textColor;
  _styleTarget.style.textDecoration = underline==='none' ? '' : underline==='double' ? 'underline double' : 'underline';
  _styleTarget.style.padding = `${pt}px ${pr}px ${pb}px ${pl}px`;
  window._styleDirty=true;
}

function clearStyle(){
  if(!_styleTarget) return;
  _styleTarget.style.border='';
  _styleTarget.style.backgroundColor='';
  _styleTarget.style.color='';
  _styleTarget.style.textDecoration='';
  _styleTarget.style.padding='';
  _syncStylePanel(_styleTarget);
}

// スタイルパネルのHTML（page-navの後に挿入）
function _injectStylePanel(){
  if(document.getElementById('stylePanel')) return;
  const panel = document.createElement('div');
  panel.id='stylePanel';
  panel.style.cssText='display:none;align-items:center;gap:8px;padding:4px 10px;background:#1e293b;border-bottom:1px solid #334155;flex-wrap:wrap;font-size:11px;font-family:sans-serif;color:#e2e8f0;';
  panel.innerHTML=`
    <span style="color:#f59e0b;font-weight:700;">🎨 クリックで要素を選択</span>
    <span style="color:#64748b;">｜</span>
    <label>外枠:
      <select id="sp_borderType" style="background:#334155;color:#e2e8f0;border:none;padding:2px;">
        <option value="none">なし</option>
        <option value="solid">実線</option>
        <option value="dashed">点線</option>
        <option value="dotted">破線</option>
        <option value="double">二重線</option>
      </select>
    </label>
    <input id="sp_borderWidth" type="number" min="1" max="5" value="1" style="width:36px;background:#334155;color:#e2e8f0;border:none;padding:2px;">px
    <input id="sp_borderColor" type="color" value="#333333" style="width:28px;height:24px;border:none;cursor:pointer;">
    <span style="color:#64748b;">｜</span>
    <label>背景: <input id="sp_bgColor" type="color" value="#ffffff" style="width:28px;height:24px;border:none;cursor:pointer;"></label>
    <label>文字色: <input id="sp_textColor" type="color" value="#000000" style="width:28px;height:24px;border:none;cursor:pointer;"></label>
    <span style="color:#64748b;">｜</span>
    <label>下線:
      <select id="sp_underline" style="background:#334155;color:#e2e8f0;border:none;padding:2px;">
        <option value="none">なし</option>
        <option value="underline">実線</option>
        <option value="double">二重線</option>
      </select>
    </label>
    <span style="color:#64748b;">｜</span>
    <label>文字: <button type="button" onclick="spFont(-0.5)" style="background:#334155;color:#e2e8f0;border:none;padding:2px 7px;cursor:pointer;">A−</button>
      <button type="button" onclick="spFont(0.5)" style="background:#334155;color:#e2e8f0;border:none;padding:2px 7px;cursor:pointer;">A＋</button></label>
    <span style="color:#64748b;">｜</span>
    <label>位置:
      <button type="button" onclick="spMove(0,-0.5)" style="background:#334155;color:#e2e8f0;border:none;padding:2px 6px;cursor:pointer;">↑</button>
      <button type="button" onclick="spMove(0,0.5)" style="background:#334155;color:#e2e8f0;border:none;padding:2px 6px;cursor:pointer;">↓</button>
      <button type="button" onclick="spMove(-0.5,0)" style="background:#334155;color:#e2e8f0;border:none;padding:2px 6px;cursor:pointer;">←</button>
      <button type="button" onclick="spMove(0.5,0)" style="background:#334155;color:#e2e8f0;border:none;padding:2px 6px;cursor:pointer;">→</button>
      <span style="color:#94a3b8;font-size:10px;">(ドラッグも可)</span></label>
    <span style="color:#64748b;">｜</span>
    <label>余白(上): <input id="sp_paddingT" type="number" value="0" style="width:36px;background:#334155;color:#e2e8f0;border:none;padding:2px;"></label>
    <label>下: <input id="sp_paddingB" type="number" value="0" style="width:36px;background:#334155;color:#e2e8f0;border:none;padding:2px;"></label>
    <label>左: <input id="sp_paddingL" type="number" value="0" style="width:36px;background:#334155;color:#e2e8f0;border:none;padding:2px;"></label>
    <label>右: <input id="sp_paddingR" type="number" value="0" style="width:36px;background:#334155;color:#e2e8f0;border:none;padding:2px;"></label>
    <span style="color:#64748b;">｜</span>
    <button onclick="applyStyle()" style="background:#059669;color:white;border:none;padding:3px 10px;border-radius:4px;cursor:pointer;">✅ 適用</button>
    <button onclick="clearStyle()" style="background:#dc2626;color:white;border:none;padding:3px 10px;border-radius:4px;cursor:pointer;">🗑 クリア</button>
  `;
  // page-navの後に挿入
  const nav = document.querySelector('.page-nav');
  if(nav) nav.parentNode.insertBefore(panel, nav.nextSibling);
}

// .__style-selected のCSS
function _injectStyleCSS(){
  if(document.getElementById('__styleEditorCSS')) return;
  const st=document.createElement('style');
  st.id='__styleEditorCSS';
  st.textContent='.__style-selected{outline:2px solid #f59e0b!important;outline-offset:1px!important;}';
  document.head.appendChild(st);
}

// 初期化（DOMContentLoaded後）
document.addEventListener('DOMContentLoaded',()=>{_injectStylePanel();_injectStyleCSS();});

// ===== ページナビ =====
function scrollToPage(n){const area=document.getElementById('pageArea');if(!area)return;const docs=area.querySelectorAll('.doc');if(docs[n-1])docs[n-1].scrollIntoView({behavior:'smooth',block:'start'});document.querySelectorAll('.pn-btn-page').forEach((b,i)=>b.classList.toggle('active',i===n-1));}
function setupPageTracker(){const area=document.getElementById('pageArea');if(!area)return;area.addEventListener('scroll',()=>{const docs=area.querySelectorAll('.doc');const areaTop=area.getBoundingClientRect().top;let active=0;docs.forEach((d,i)=>{if(d.getBoundingClientRect().top-areaTop<100)active=i;});document.querySelectorAll('.pn-btn-page').forEach((b,i)=>b.classList.toggle('active',i===active));});}

// ===== 案件選択 =====
let _allCases=[],_companyFolderMap={},_orgFolderMap={};
async function initCaseSelect(){
  const sel=document.getElementById('caseSelect');if(!sel)return;
  sel.innerHTML='<option value="">読込中...</option>';
  try{
    const [cosRes,sosRes]=await Promise.all([
      sb('companies?select=id,name,folder_no,support_org_name&limit=2000'),
      sb('support_orgs?select=name,folder_no&limit=500')
    ]);
    _companyFolderMap={};window._companyNameFolderMap={};window._allCompanies=[];
    (cosRes||[]).forEach(c=>{const n=parseInt(c.folder_no)||99999;_companyFolderMap[c.id]=n;if(!window._companyNameFolderMap[c.name]||n<window._companyNameFolderMap[c.name])window._companyNameFolderMap[c.name]=n;window._allCompanies.push({name:c.name,folderNo:n,orgName:c.support_org_name||''});});
    _orgFolderMap={};(sosRes||[]).forEach(s=>{_orgFolderMap[s.name||'']=parseInt(s.folder_no)||99999;});
    let all=[],offset=0,pageSize=1000;
    while(true){
      const chunk=await sb('cases?select=id,name,applicant,company,company_id,org,emp_set_idx,applicant_field,applicant_field_en&order=created_at.desc&limit='+pageSize+'&offset='+offset);
      if(!chunk||!chunk.length)break;
      all=all.concat(chunk);
      if(chunk.length<pageSize)break;
      offset+=pageSize;
    }
    _allCases=all;buildFilterOptions();filterCases();
  }catch(e){console.warn('案件取得エラー:',e);if(sel)sel.innerHTML='<option value="">取得エラー</option>';}
}
function _sortOrgs(arr){return[...arr].sort((a,b)=>{const fa=_orgFolderMap[a]||99999,fb=_orgFolderMap[b]||99999;return fa!==fb?fa-fb:a.localeCompare(b,'ja');});}
function buildFilterOptions(){const orgSel=document.getElementById('filterOrg');if(!orgSel)return;const orgs=_sortOrgs([...new Set(_allCases.map(r=>r.org||'').filter(Boolean))]);const prevOrg=orgSel.value;orgSel.innerHTML='<option value="">── すべて ──</option>';orgs.forEach(o=>{const el=document.createElement('option');el.value=o;const fn=_orgFolderMap[o];el.textContent=(fn&&fn<99999?fn+'. ':'')+o;orgSel.appendChild(el);});if(prevOrg)orgSel.value=prevOrg;rebuildCompanyList(orgSel.value);}
function rebuildCompanyList(orgV){const coSel=document.getElementById('filterCompany');if(!coSel)return;const prevCo=coSel.value;const allCos=window._allCompanies||[];const filtered=orgV?allCos.filter(c=>c.orgName===orgV):allCos;const seen={},unique=[];filtered.forEach(c=>{if(!seen[c.name]){seen[c.name]=true;unique.push(c);}});unique.sort((a,b)=>a.folderNo!==b.folderNo?a.folderNo-b.folderNo:a.name.localeCompare(b.name,'ja'));coSel.innerHTML='<option value="">── すべて ──</option>';unique.forEach(c=>{const el=document.createElement('option');el.value=c.name;el.textContent=(c.folderNo<99999?c.folderNo+'. ':'')+c.name;coSel.appendChild(el);});if(unique.some(c=>c.name===prevCo))coSel.value=prevCo;}
function filterCases(){const orgV=(document.getElementById('filterOrg')||{}).value||'';const coV=(document.getElementById('filterCompany')||{}).value||'';const txtV=((document.getElementById('filterText')||{}).value||'').trim().toLowerCase();rebuildCompanyList(orgV);const words=txtV?txtV.split(/\s+/).filter(Boolean):[];let filtered=_allCases.filter(r=>{if(orgV&&(r.org||'')!==orgV)return false;if(coV&&(r.company||'')!==coV)return false;if(words.length){const hay=((r.name||'')+' '+(r.applicant||'')+' '+(r.company||'')+' '+(r.org||'')).toLowerCase();if(!words.every(w=>hay.includes(w)))return false;}return true;});const sel=document.getElementById('caseSelect');const cnt=document.getElementById('caseCount');const MAX=200;if(filtered.length>MAX&&!coV&&!words.length){sel.innerHTML='<option value="">← 登録支援機関・所属機関で絞り込むか、名前を入力してください</option>';sel.disabled=true;if(cnt)cnt.textContent='('+filtered.length+'件・絞り込んでください)';return;}sel.disabled=false;const prev=sel.value;sel.innerHTML='<option value="">── 選択 ──</option>';const frag=document.createDocumentFragment();filtered.forEach(r=>{const o=document.createElement('option');o.value=JSON.stringify({caseId:r.id,companyId:r.company_id,companyName:r.company||'',orgName:r.org||'',empSetIdx:r.emp_set_idx,applicantField:r.applicant_field||'',applicantFieldEn:r.applicant_field_en||''});o.textContent=(r.applicant||r.name||'(名前なし)')+'　('+(r.company||'')+')';frag.appendChild(o);});sel.appendChild(frag);if(cnt)cnt.textContent='('+filtered.length+'件)';if(prev)sel.value=prev;}

// ===== 編集内容の保存・呼び出し =====
function saveEditedHTML(){
  const area = document.getElementById('pageArea');
  if(!area){ showToast('⚠️ プレビューがありません'); return; }
  const html = area.innerHTML;
  // 入力フォームの値を収集
  const formData = {};
  document.querySelectorAll('.fp-inner input, .fp-inner textarea, .fp-inner select').forEach(el=>{
    if(el.id) formData[el.id] = el.value;
  });
  // HTMLと入力値をまとめて保存
  const saveData = JSON.stringify({html, formData});
  const blob = new Blob([saveData], {type:'application/json'});
  const a = document.createElement('a');
  a.href = URL.createObjectURL(blob);
  const now = new Date();
  const ts = now.getFullYear()+('0'+(now.getMonth()+1)).slice(-2)+('0'+now.getDate()).slice(-2)+'_'+('0'+now.getHours()).slice(-2)+('0'+now.getMinutes()).slice(-2);
  const title = document.getElementById('docTitle')?.textContent||'doc';
  a.download = title.replace(/[📄📋\s]/g,'').replace(/[^\w　-鿿]/g,'_').slice(0,20)+'_'+ts+'.json';
  a.click();
  URL.revokeObjectURL(a.href);
  showToast('💾 保存しました（入力値込み）');
  // ver.20260808.05: ジャーナル記録
  try{ dgjLogFromContext('downloadHtml'); }catch(_){}
}

function loadEditedHTML(){
  const input = document.createElement('input');
  input.type = 'file';
  input.accept = '.html,.json';
  input.onchange = e => {
    const file = e.target.files[0];
    if(!file) return;
    const reader = new FileReader();
    reader.onload = ev => {
      const area = document.getElementById('pageArea');
      if(!area) return;
      const text = ev.target.result;
      // JSONファイル（新形式：html+formData）
      if(file.name.endsWith('.json')){
        try{
          const data = JSON.parse(text);
          if(data.html) area.innerHTML = data.html;
          // ① 読込直後にデータ入り変数スパンをプレースホルダーに戻す
          resetBindings();
          // ② 入力フォームの値を復元（給与・手当等の設定値を保持）
          if(data.formData){
            Object.entries(data.formData).forEach(([id,val])=>{
              const el = document.getElementById(id);
              if(el) el.value = val;
            });
          }
        }catch(err){
          area.innerHTML = text;
          resetBindings();
        }
      } else {
        // 旧形式（.html）
        area.innerHTML = text;
        resetBindings();
      }
      // 編集モードをONに
      _editMode = true;
      const btn = document.getElementById('editModeBtn');
      if(btn){ btn.textContent='✏️ 編集中（クリックで終了）'; btn.classList.add('edit-mode-on'); }
      enableDocEditing(true);
      // フリーズ＋現在フォーム値でスパンを更新（案件選択済みならデータが入る）
      freezeLoadedHtml();
      applyBindings();
      showToast('📂 読み込みました（案件を選ぶと変数欄が自動更新されます）');
    };
    reader.readAsText(file);
  };
  input.click();
}


/* ==========================================================
   汎用: 親index.htmlからのSELECT_CASE受信＆案件データ展開
   各書類の入力欄プレフィックスに幅広く対応
   (es_*, f_*, 接頭辞なし) すべて試して存在するものだけセット
   ========================================================== */
// ver.20260729: 書類別の作成責任者（companies.extra.docAuthors）。項目単位で無ければ既定(author_*)を使う
function getDocAuthor(co, docKey){
  var da = (co && co.extra && co.extra.docAuthors && docKey && co.extra.docAuthors[docKey]) || {};
  return {
    name:    da.name    || (co && co.author_name)     || '',
    title:   da.title   || (co && co.author_title)    || '',
    nameEn:  da.nameEn  || (co && co.author_name_en)  || '',
    titleEn: da.titleEn || (co && co.author_title_en) || ''
  };
}
async function loadCaseToForm(info, docKey, opts){
  // ver.20260825.03: opts.skipFieldRestore=true のとき、es_*/f_* のクリアと
  //   emp_sets からの verbatim 復元をスキップする。
  //   1-6系など独自の loadFromDB/setFormValues が全フィールドを変換込みで
  //   制御する書類では、この共通クリア＆復元が後から走ると
  //   変換済みの値（契約更新・手当別名など）を壊し、タイミング次第で
  //   「賃金がまっさら」「保存したのに反映されない」事故の原因になっていた。
  //   （その状態で保存すると空フィールドが emp_sets からも消える二次被害あり）
  opts = opts || {};
  if(!info||!info.caseId) return;
  window._caseLoadDone='';   // ver.20261112.07: 読み込みが終わったら案件IDが入る（まとめ印刷が終わりを待つため）
  // ver.20260717: 直接編集が未保存のまま別の案件に切り替えると編集内容が失われる。
  // 画面は編集後の見た目のままなので気づけないため、切り替える前に確認する。
  // 同じ案件の再読込（言語切替など）では聞かない。
  // ver.20260808.06: 「保存して切り替える」オプションを追加し、うっかり喪失を防ぐ。
  try{
    const _prev = window._lastCaseInfo && window._lastCaseInfo.caseId;
    if(window._editedDirty && _prev && _prev !== info.caseId){
      const _prevCaseId = _prev;
      const _choice = confirm('⚠️ 直接編集した内容がまだ保存されていません。\n案件を切り替える前に自動で保存しますか？\n\n・OK = 保存してから切り替える（推奨）\n・キャンセル = 保存せず切り替える（編集内容は失われます）');
      if(_choice){
        // 保存を試みる
        try{
          if(typeof saveFormGeneric === 'function' && window._empDocKey){
            await saveFormGeneric(window._empDocKey);
            if(typeof showToast === 'function') showToast('✅ 前の案件の編集内容を保存しました');
          }
        }catch(_saveErr){
          if(!confirm('保存に失敗しました。それでも切り替えますか？（編集内容は失われます）')){
            return;
          }
        }
      }
    }
    if(_prev !== info.caseId) clearEditedDirty();
  }catch(e){}
  // ver.20260611: 親から渡されたログイントークンを保持（RLS用）
  try{ if(info.token) window.__OFUSA_SB_TOKEN = info.token; }catch(e){}
  // グローバルに最新の案件情報を保存（DB保存・他機能で使う）
  window._lastCaseInfo = info;
  window._fieldData = {}; // ver.20260612: 案件読込ごとにDBフォールバック値をリセット
  // ver.20261026.01: 利用ログ（案件読込）
  try{ if(window._slogFb===String(info.caseId)){ window._slogFb=''; } else { _SLOG_LOADED_AT=Date.now(); _slogCtxFromInfo(info); slog('load'); } }catch(_sl){}   // ver.20261111.12: 下の予備の記録が先に済んでいれば二重に記録しない
  // ver.20260819.06: 入力欄クリアは各書類の SELECT_CASE ハンドラ側で loadFromDB
  //   より先に実行するため、ここでは行わない（ここでクリアするとloadFromDBで
  //   セットされた値まで消えてしまう）。
  console.log('[doc] loadCaseToForm:', info);
  const {caseId, companyId, companyName, empSetIdx} = info;
  try {
    const [cases, persons] = await Promise.all([
      sb('cases?select=*&id=eq.'+caseId),
      sb('persons?select=*&case_id=eq.'+caseId)
    ]);
    const cas = cases && cases[0];
    const _pdRaw = persons && persons[0];
    const pd = (_pdRaw && _pdRaw.data) || _pdRaw || {};

    // 会社取得（companyId → companyName → cas.company → cas.org の順）
    let co = null;
    if(companyId){
      const r = await sb('companies?select=*&id=eq.'+companyId);
      if(r && r[0]) co = r[0];
    }
    if(!co && companyName){
      const r = await sb('companies?select=*&name=eq.'+encodeURIComponent(companyName));
      if(r && r[0]) co = r[0];
    }
    if(!co && cas && cas.company){
      const r = await sb('companies?select=*&name=eq.'+encodeURIComponent(cas.company));
      if(r && r[0]) co = r[0];
    }
    if(!co && cas && cas.org){
      const r = await sb('companies?select=*&name=eq.'+encodeURIComponent(cas.org));
      if(r && r[0]) co = r[0];
    }
    co = co || {};
    console.log('[doc] company loaded:', co.name || '(none)');

    // emp_sets 取得（ver.20260901.01: idx未設定なら申請人名/案件名で自動解決）
    const idx = await window.resolveEmpSetIdx(co, cas, info);
    const es = (co.emp_sets||[])[idx] || {};
    // ①: 雇用条件セットセレクタを描画（#empSetSelectorSlot がある書類のみ）
    window._empDocKey = docKey;
    window._empLoadedIdx = idx;
    try{ window._empLoadedSet = JSON.parse(JSON.stringify(es)); }catch(_e){ window._empLoadedSet = {}; }
    try{ if(typeof renderEmpSetSelector==='function') renderEmpSetSelector(co, idx, info); }catch(_e){}

    // 入力欄にセット：複数のID候補を試して存在するものにセット
    // ver.20260819.03: 空値もクリアするよう修正。従来は空スキップで前案件の値が
    //   サイドバーに残るバグがあった。ただし _fieldData への保存は続ける（emp_sets
    //   にはあるがサイドバー入力欄が無い項目のフォールバック用）。
    const setValMulti = (ids, val) => {
      const list = Array.isArray(ids) ? ids : [ids];
      const isEmpty = (val===undefined || val===null || String(val)==='');
      let elSet = false;
      for(const id of list){
        // 値が空でなければ _fieldData に保存（空は保存しない = 前値保持）
        if(!isEmpty) window._fieldData[id] = val;
        if(!elSet){
          const el = document.getElementById(id);
          if(el){
            el.value = isEmpty ? '' : val;
            elSet = true;
            // ver.20261020.04: 雇用条件(emp_sets)から入れた欄と値を記録（最新優先の判定に使う）
            if(window._empTracking) window._empFilled[id] = el.value;
          }
        }
      }
    };

    // 現在値チェック（空なら新値をセット用）
    const getEl = (id) => document.getElementById(id);
    const isEmpty = (ids) => {
      const list = Array.isArray(ids) ? ids : [ids];
      for(const id of list){
        const el = getEl(id);
        if(el && el.value) return false;
      }
      return true;
    };

    // === 所属機関情報 ===
    const companyAddress = (co.pref||'')+(co.city||'')+(co.address||'');
    setValMulti(['es_orgName','f_company','f_orgName'], es.orgName || co.name);
    setValMulti(['es_orgNameEn','f_companyEn','f_orgNameEn'], (es.orgNameEn && !_ofusaNotEnglish(es.orgNameEn)) ? es.orgNameEn : (co.name_en || es.orgNameEn));   // ver.20261112.14: 雇用条件セットの訳が英語でないときだけ案シスの英語
    setValMulti(['es_orgAddress','f_address','f_orgAddress'], es.orgAddress || companyAddress);
    setValMulti(['es_orgAddressEn','f_addressEn','f_orgAddressEn'], (es.orgAddressEn && !(_ofusaNotEnglish(es.orgAddressEn) && (!es.orgAddress || _ofusaSameAddr(es.orgAddress, companyAddress)))) ? es.orgAddressEn : (co.address_en || es.orgAddressEn));   // ver.20261112.14: 別の事業所の住所は雇用条件セットのまま。英語でない訳で、会社と同じ住所のときだけ案シスの英語
    setValMulti(['es_orgTel','f_tel','f_orgTel'], es.orgTel || co.tel);
    setValMulti(['es_repName','f_repName'], es.repName || co.rep_name);
    setValMulti(['es_repTitle','f_repTitle'], es.repTitle || co.rep_title);
    setValMulti(['es_repNameEn','f_repNameEn'], es.repNameEn || co.rep_name_en);
    setValMulti(['es_repTitleEn','f_repTitleEn'], es.repTitleEn || co.rep_title_en);
    // ver.20260729.02: 代表者が複数登録されている場合はプルダウンで選択（rep2/rep3対応。1人なら非表示）
    try{ renderRepSelect(co, es, { docKey:docKey, ctx:[es.setName, cas && cas.name].join(' ') }); }catch(e){ console.warn('repSelect', e); }   // ver.20261118.03: 1-5号は事業所で署名者を自動で選ぶ

    // 作成責任者（ver.20260729: 書類別の個別設定(extra.docAuthors)があればそちらを優先。空欄は既定author_*）
    var _docKey = window.OFUSA_DOC_KEY || docKey || '';
    var _au = getDocAuthor(co, _docKey);
    // ver.20261109.03: 案シスの作成者名に役職まで入っている会社（例「代表取締役　中川清彦」）で
    //   「代表取締役　代表取締役　中川清彦」と役職が二重になっていたため、名前の頭に役職があれば役職欄は付けない
    setValMulti(['f_author'], _authorJoin(_au.title, _au.name));
    setValMulti(['es_authorName','f_authorName'], _au.name);
    setValMulti(['es_authorTitle','f_authorTitle'], _au.title);
    setValMulti(['es_authorNameEn','f_authorNameEn'], _au.nameEn);
    setValMulti(['es_authorTitleEn','f_authorTitleEn'], _au.titleEn);

    // === 申請人 ===
    const applicantNameJp = pd.name_jp || pd.applicant_name || (cas && cas.applicant) || '';
    // ver.20261224.02: 人材データにローマ字の氏名が無く、氏名（日）がすでにローマ字のときは、訳の欄にも同じ氏名を入れる。
    //   氏名は自動で訳さない欄なので、ミャンマー語版などで「氏名」の訳だけ空のまま出ていた
    const _apNameEnRaw = pd.name_en || pd.applicant_name_en || '';
    const applicantNameEn = String(_apNameEnRaw).trim() ? _apNameEnRaw
      : ((applicantNameJp && !/[\u3040-\u30FF\u4E00-\u9FFF\u1000-\u109F\u1780-\u17FF\u0E00-\u0E7F\u0900-\u097F\u0D80-\u0DFF\u0400-\u04FF\uAC00-\uD7AF]/.test(applicantNameJp)) ? applicantNameJp : '');
    setValMulti(['es_applicantName','applicantName','f_applicant','f_applicantName'], applicantNameJp);
    setValMulti(['es_applicantNameEn','f_applicantEn','f_applicantNameEn'], applicantNameEn);
    // ver.20260612: 職種(分野)の和文・翻訳。emp_sets優先、無ければ案件情報(info)から補完
    const _stripP=s=>s?String(s).replace(/[（(][^）)]*[）)]/g,'').trim():'';
    setValMulti(['es_applicantField','f_applicantField'], _stripP(es.applicantField || info.applicantField));
    setValMulti(['es_applicantFieldEn','f_applicantFieldEn'], _stripP(es.applicantFieldEn || info.applicantFieldEn));

    // 性別・年齢・経験（persons由来）
    setValMulti(['f_age','es_age'], pd.age);
    setValMulti(['f_gender','es_gender'], pd.gender);
    setValMulti(['f_exp','es_experience','es_exp'], pd.experience);

    // === emp_sets 全フィールドを自動で es_xxx / f_xxx にセット ===
    // ver.20260717: emp_sets は「会社の雇用条件のひな形」で案件IDを持たず、複数案件で使い回される。
    // そこに氏名が焼き付いていると、このループが上の「案件から入れた氏名」を後から上書きし、
    // 別人の氏名が法定書類に載る事故が起きた（1-5号 case_1783414630377 で発覚）。
    // 氏名は案件(cases.applicant / persons)からのみ引くべきなので、ここでは流し込まない。
    // ※ nationality / birthdate / passport 等は persons 由来の経路が無く、
    //   ここで流し込まないと31書類が空欄になるため、除外対象に含めない。
    // ver.20260804: 前案件の残存バグ対策。
    //   このループは emp_sets に存在するキーだけをセットするため、次の案件の emp_sets に
    //   手当等のキーが無いと、前案件で入った es_a1Name / es_fixedOT* 等がフォームに残り、
    //   雇用条件書に無い手当や別案件の金額が焼き付く事故が起きていた（三谷総建で発覚）。
    //   対策: ループ直前に「emp_sets由来の es_* フィールドだけ」を一旦クリアしてから再セットする。
    //   ただし氏名・職種・年齢性別経験・作成者/所属機関/代表者/住所など、
    //   案件(cases/persons)由来で既に上でセット済みのフィールドは消してはいけないため除外する。
    //   （消すと emp_sets に同名キーが無い場合に復活せず、逆に空欄事故になる）
    const _ES_SKIP = [
      'applicantName','applicantNameEn',        // 氏名（案件由来・従来からの除外）
      'applicantField','applicantFieldEn',      // 職種/分野（上で案件補完済み）
      'age','gender','experience','exp',        // persons由来
      'authorName','authorNameEn','authorTitle','authorTitleEn', // 作成者
      'orgName','orgNameEn','orgAddress','orgAddressEn','orgTel', // 所属機関
      'repName','repNameEn','repTitle','repTitleEn',              // 代表者
      'company','companyEn','address','addressEn','tel',         // 会社・住所・電話
      'createY','createM','createD',                             // 作成日(emp_sets/doc_create_date由来。後続の作成日処理が扱う)
      'docYear','docMonth','docDay','docDate',                    // 作成日の別ペア(f_*)。クリアすると作成日が今日に化ける
      // ver.20260811.02: 契約期間・入国予定日はcases.contract_start/end・persons.entry_date由来（案件由来）で、
      //   独自loadFromDB(1_6.html等)がY/M/Dに分割して先にセット済み。ここでクリアすると空欄事故になる。
      'contractStartY','contractStartM','contractStartD',
      'contractEndY','contractEndM','contractEndD',
      'entryY','entryM','entryD'
    ];
    // ★ クリア: フォーム上に存在する es_* / f_* 入力欄のうち、_ES_SKIP を除いて空にする。
    //   これで前案件の手当・控除・賃金・契約期間などの残存を消してから、
    //   今の案件の emp_sets で上書きし直す（キーが無ければ空のままになる＝正しい挙動）。
    if(!opts.skipFieldRestore)
    try {
      var _clrEls = document.querySelectorAll('[id^="es_"],[id^="f_"]');
      for (var _ci = 0; _ci < _clrEls.length; _ci++) {
        var _el = _clrEls[_ci];
        var _id = _el.id || '';
        var _key = _id.replace(/^es_/, '').replace(/^f_/, '');
        if (_ES_SKIP.indexOf(_key) !== -1) continue; // 案件由来は温存
        if (_el.tagName === 'INPUT' || _el.tagName === 'TEXTAREA' || _el.tagName === 'SELECT') {
          _el.value = '';
        }
      }
    } catch(_clrErr) { console.warn('[doc] es_* クリア失敗:', _clrErr); }

    // ver.20260811: 8/9のb289ab7で loadFromDB → loadCaseToForm の順に変更した際、
    //   ofusa_common.js側は emp_set のキーをそのまま es_<キー> に流すだけで別名対応が無く、
    //   loadFromDB(独自)がsetFormValues()で埋めた 1-6等の欄が総当たりループ(下)で
    //   上書き/焼付けされ、officeAddress・officeTel・weekly/monthly/yearlyMin・
    //   contractStartY/M/D・contractEndY/M/D 等が空欄になる不具合が発生していた。
    //   1_6.html の _FORM_TO_DB / setFormValues と同じ別名対応をここでも行い、
    //   総当たりループの前に「テンプレのプレースホルダ名」の側にも同時に値を入れる。
    const _ALIAS_DB2FORM = {
      officeAddr:'officeAddress', officeAddrEn:'officeAddressEn',
      officeContact:'officeTel',
      weeklyMins:'weeklyMin', weeklyMinsEn:'weeklyMinEn',
      monthlyMins:'monthlyMin', monthlyMinsEn:'monthlyMinEn',
      yearlyMins:'yearlyMin', yearlyMinsEn:'yearlyMinEn',
      totalMonthly:'salaryTotal',
      otRate60:'ot60under', otRate60En:'ot60underEn',
      otRate60over:'ot60over', otRate60overEn:'ot60overEn',
      otRateOver:'otPrescribed', otRateOverEn:'otPrescribedEn',
      nightRate:'nightPremium', nightRateEn:'nightPremiumEn',
      holidayRateLegal:'holidayLegal', holidayRateLegalEn:'holidayLegalEn',
      holidayRateNon:'holidayNonLegal', holidayRateNonEn:'holidayNonLegalEn',
      bonusCond:'bonusCondition', bonusCondEn:'bonusConditionEn',
      salaryRaiseCond:'raiseCondition', salaryRaiseCondEn:'raiseConditionEn',
      /* ver.20260819.08: 重要事項説明書(juuyou_*.html)用のフィールド名マッピング追加。
         従来はこれらが未マッピングで、案件を開くたびに空欄になり、
         毎回手入力が必要だった不具合の修正。 */
      category:'workType', categoryEn:'workTypeEn',
      /* ver.20261106.07: category2（業務区分の2つ目）を「工事業の種類」(workCat) に入れていたのは誤り（工事業は人材の「従事させる工事業」）。
         入れると、手で入れた工事業が雇用条件の更新時に空や業務区分で上書きされていたため外す。 */
      foreignerJobDesc:'workDetail', foreignerJobDescEn:'workDetailEn',
      payCutoffDay:'payCutoff', payCutoffDayEn:'payCutoffEn',
      otherHoliday:'otherHolidays',
      deductSocial:'deductSocialIns', deductEmployment:'deductEmpIns'
    };
    const _splitYMD = (v) => {
      if(v==null || String(v)==='') return null;
      const m = String(v).match(/(\d{4})[-\/年\.](\d{1,2})[-\/月\.](\d{1,2})/);
      return m ? {y:m[1], m:String(parseInt(m[2],10)), d:String(parseInt(m[3],10))} : null;
    };
    // ver.20261020.04: ここから下で雇用条件から入れた欄を _empFilled に記録する
    window._empFilled = {};
    window._empTracking = !opts.skipFieldRestore;
    if(!opts.skipFieldRestore) Object.keys(es).forEach(k => {
      if(_ES_SKIP.includes(k)) return;
      setValMulti(['es_'+k, 'f_'+k], es[k]);
      // 別名にも同じ値を橋渡し（テンプレ側のプレースホルダ名）
      const alias = _ALIAS_DB2FORM[k];
      if(alias) setValMulti(['es_'+alias, 'f_'+alias], es[k]);
      // ver.20260821.04: 手当の動的別名（allowanceN* → es_aN*）。
      //   1-6号のフォームIDは es_a1Name〜es_a6CalcEn だが、emp_setのキーは
      //   allowance1Name〜allowance6CondEn。上のes_*全クリア後にここで流し込まないと、
      //   独自loadFromDB(setFormValues)とのタイミング次第で手当欄が空になる
      //   （contractRenewalと同型のrace。ver.20260821.03参照）。①〜⑥全対応。
      const _am = k.match(/^allowance(\d)(Name|NameEn|Amt|Amount|Cond|CondEn)$/);
      if(_am){
        const _pm = {Name:'Name',NameEn:'NameEn',Amt:'Amt',Amount:'Amt',Cond:'Calc',CondEn:'CalcEn'};
        setValMulti(['es_a'+_am[1]+(_pm[_am[2]]||_am[2])], es[k]);
      }
      // 単一日付 → Y/M/D 分割（"2026-08-20"・"2026年8月20日"両対応）
      if(k === 'contractStart' || k === 'contractEnd'){
        const ymd = _splitYMD(es[k]);
        if(ymd){
          setValMulti(['es_'+k+'Y'], ymd.y);
          setValMulti(['es_'+k+'M'], ymd.m);
          setValMulti(['es_'+k+'D'], ymd.d);
        }
      }
    });

    // ver.20260821.03: 契約更新の有無（contractRenewal → es_renewal）の値変換。
    //   上のes_*全クリア後、emp_setに'renewal'キーが無い（Saysay側で未保存の）ケースでは
    //   es_renewal(select)が空のままになり、1-6号の「２．契約の更新の有無」の
    //   チェックが一切付かない不具合があった（例: case_1784697558628）。
    //   1_6.html の setFormValues と同じ変換をここでも行い、案シスの日本語値
    //   （"更新する場合があり得る"等）を select の value に変換してセットする。
    if(!opts.skipFieldRestore && es.contractRenewal){
      const _rv = String(es.contractRenewal);
      const _renewMap = {'自動':'auto','possible':'possible','更新する場合':'possible','なし':'none','none':'none'};
      const _mapped = _renewMap[_rv] || (_rv.includes('自動') ? 'auto' : (_rv.includes('可能')||_rv.includes('あり')) ? 'possible' : 'none');
      setValMulti(['es_renewal'], _mapped);
    }

    // ver.20260819.08: 重要事項説明書(juuyou_*.html) 専用のフィールド名別名対応。
    //   juuyou は独自のフィールド名 (f_raiseCond/f_raiseCondEn) を使うため、
    //   共通の _ALIAS_DB2FORM (エイリアス名=1つ) では対応できない。
    //   ここで juuyou 用エイリアスを追加で橋渡しする。
    //   1_6.html 等の既存書類には影響しない (別の入力欄IDのため)。
    const _JUUYOU_ALIAS = {
      salaryRaiseCond: 'raiseCond', salaryRaiseCondEn: 'raiseCondEn'
    };
    Object.keys(_JUUYOU_ALIAS).forEach(dbKey => {
      const alias = _JUUYOU_ALIAS[dbKey];
      if(es[dbKey] != null && String(es[dbKey]) !== ''){
        setValMulti(['f_'+alias], es[dbKey]);
      }
    });
    // applicantField / applicantFieldEn は単純除去
    ['applicantField','applicantFieldEn'].forEach(k=>{
      const raw=(window._fieldData&&window._fieldData['es_'+k])||'';
      if(raw) setValMulti(['es_'+k,'f_'+k], _stripP(raw));
    });
    // category / categoryEn は括弧除去＋カンマ区切りで category2 に分割
    // ver.20260806: category2/category2En に生値（例「建築（建設分野・特定技能１号）」）が
    //   そのまま残り、サイドバーで消しても復活する不具合を修正。2つ目は
    //   「categoryのカンマ2件目」を優先し、無ければ別フィールドcategory2を括弧除去して採用。
    //   どちらも無ければ空にして生値の残存を防ぐ。
    // ver.20260831.07: skipFieldRestore（1-6系など独自 setFormValues が業務区分を制御する書類）
    //   ではこのブロックを走らせない。emp_sets ループがスキップされて _fieldData が空のまま
    //   ここに来ると、独自処理が入れた es_category / es_categoryEn を '' で上書きしてしまい、
    //   「案シスの雇用条件に業務区分があるのに Saysay で空」になっていた（株式会社MISORA案件で発覚）。
    //   あわせて2つ目のIDを es_categoryEn2（存在しない）→ es_category2En に修正。
    if(!opts.skipFieldRestore) ['category','categoryEn'].forEach(k=>{
      const k2 = (k==='category') ? 'category2' : 'category2En';
      const raw=(window._fieldData&&window._fieldData['es_'+k])||'';
      const raw2=(window._fieldData&&window._fieldData['es_'+k2])||'';
      const parts=raw.split(/[,、]\s*/).map(s=>_stripP(s)).filter(Boolean);
      setValMulti(['es_'+k,'f_'+k], parts[0]||'');
      const second = (parts.length>1) ? parts[1] : _stripP(raw2);
      setValMulti(['es_'+k2,'f_'+k2], second||'');
    });

    // ver.20260818.02: 案シスから渡される es.deductXxxType(boolean) を、
    //   既存の実費フラグ UI(チェックボックス es_deductXxxJippi + hidden es_deductXxxEst)に
    //   橋渡しする。これで案シスの実費チェックONの項目が書類の「（実費）」表記に反映される。
    //   ver.20260818.03: undefined/null/欠損キー は「無処理」で既存の saysay 側設定を維持。
    //   案シス側は OFF時にキーごと delete する仕様(ver.20260818.08)のため、
    //   キー未定義=既存維持、true=実費ON、false=実費OFFの三値扱いとなる。
    const _JIPPI_TYPE_MAP = {
      deductFoodType:    'deductFood',
      deductHousingType: 'deductHousing',
      deductUtilityType: 'deductUtility',
      deductOther1Type:  'deductOther1Amount',
      deductOther2Type:  'deductOther2Amount'
    };
    Object.keys(_JIPPI_TYPE_MAP).forEach(function(typeKey){
      // hasOwnProperty で判定(undefined 明示スキップ)。案シス側で削除された案件は
      // ここに来ないので既存 saysay 状態を維持
      if(!Object.prototype.hasOwnProperty.call(es, typeKey)) return;
      var val = es[typeKey];
      if(val === undefined || val === null) return;
      var isJippi = (val === true || val === 'true' || val === 1 || val === '1');
      var base = 'es_' + _JIPPI_TYPE_MAP[typeKey];
      var cb  = document.getElementById(base + 'Jippi');
      var est = document.getElementById(base + 'Est');
      // dataset.jippiInit=1 を立てておくと _syncJippi の初期化ロジックがスキップされ、
      // ここでセットした状態が保持される
      if(cb){ cb.checked = isJippi; cb.dataset.jippiInit = '1'; }
      if(est){ est.value = isJippi ? '実費' : ''; }
    });
    window._empTracking = false; // ver.20261020.04: 雇用条件由来の記録はここまで

    // === 作成日 ===
    // ver.20260710: 全書類の作成日を案件の書類作成日(cases.doc_create_date)に統一する。
    // 1-17と同じ単一ソース。優先順: cases.doc_create_date → emp_sets(es_createY/M/D) → 今日。
    // doc_create_dateがある場合は、既にセットされた今日/emp_sets値も上書きして必ず揃える。
    const n = new Date();
    let _y, _m, _d, _hasDcd = false;
    const _dcd = (cas && cas.doc_create_date) ? String(cas.doc_create_date) : '';
    const _dcdP = _dcd ? _dcd.split(/[-\/]/) : [];
    if(_dcdP.length >= 3 && _dcdP[0] && _dcdP[1] && _dcdP[2]){
      _y = parseInt(_dcdP[0],10); _m = parseInt(_dcdP[1],10); _d = parseInt(_dcdP[2],10);
      _hasDcd = true;
    } else {
      // doc_create_dateが無ければ emp_sets(展開済みes_createY/M/D)→今日
      const _cy = v('es_createY') || v('f_createY') || v('f_docYear');
      const _cm = v('es_createM') || v('f_createM') || v('f_docMonth');
      const _cd = v('es_createD') || v('f_createD') || v('f_docDay');
      const _hasSaved = _cy && _cm && _cd;
      _y = _hasSaved ? parseInt(_cy,10) : n.getFullYear();
      _m = _hasSaved ? parseInt(_cm,10) : (n.getMonth()+1);
      _d = _hasSaved ? parseInt(_cd,10) : n.getDate();
    }
    if(_hasDcd || isEmpty(['es_createY','f_createY','f_docYear'])) setValMulti(['es_createY','f_createY','f_docYear'], String(_y));
    if(_hasDcd || isEmpty(['es_createM','f_createM','f_docMonth'])) setValMulti(['es_createM','f_createM','f_docMonth'], String(_m));
    if(_hasDcd || isEmpty(['es_createD','f_createD','f_docDay'])) setValMulti(['es_createD','f_createD','f_docDay'], String(_d));
    // f_docDate(令和形式) — 案件の書類作成日から生成（無ければemp_sets/今日）
    if(_hasDcd || isEmpty(['f_docDate'])){
      setValMulti(['f_docDate'], `令和${_y-2018}年${_m}月${_d}日`);
    }

    // プレビュー再描画（直接編集中・フリーズ中はapplyBindingsで変数スパンのみ更新）
    if((window._htmlFrozen||_editMode) && typeof applyBindings==='function'){
      const updated=applyBindings();
      // 旧形式（data-bind なし）なら _editMode を一時解除して p() を実行
      if(updated===0 && typeof p==='function'){
        const prev=_editMode; _editMode=false; p(); _editMode=prev;
      }
    }else if(typeof p==='function') p();
    // 金額系フィールドにカンマ整形を適用
    applyMoneyFormatting();
    // 書類固有DB保存データがあれば上書き読込
    if(docKey && typeof loadFormGenericFromDB === 'function'){
      await loadFormGenericFromDB(docKey, info);
    }
    // ver.20261026.04: 雇用条件に紐づく編集HTML（受け皿）を呼び戻す（案件ごとの編集版より新しければ採用）
    try{ await _htmlStoreRestore(info); }catch(_hs){ console.warn('[htmlStore restore]', _hs); }
    try{ _structNoticeHide(); window._tplSigBase=null; if(window._htmlFrozen) _structSetBase(); }catch(_sb){} // ver.20261028.01
    try{ if(window._htmlFrozen) _staleEditedCheck(); }catch(_st){ console.warn('[staleEdited]', _st); } // ver.20261106.03
    window._caseLoadDone=String(info.caseId);
    if(typeof showToast==='function') showToast('✅ 案件データを読み込みました');
  } catch(e) {
    window._caseLoadDone=String(info.caseId);
    console.error('[doc] loadCaseToForm error:', e);
    if(typeof showToast==='function') showToast('⚠️ 読込エラー: ' + e.message);
  }
}

/* ==========================================================
   金額系フィールドに3桁カンマ整形を適用
   - 既存の値にカンマを付与
   - oninput で手入力時もリアルタイム整形
   - text型inputのみ対象（number型は対象外：カンマが入らない）
   ========================================================== */
const MONEY_FIELD_PATTERNS = [
  // 賃金
  /salary(Monthly|Daily|Hourly|Total)?(En)?$/i,
  /totalMonthly(En)?$/i,
  /netPay(En)?$/i,
  /calc(Hourly|Monthly)(En)?$/i,
  // 控除
  /^(es_|f_)?deduct/i,
  // 手当
  /allowance\d*Amount(En)?$/i,
  /^(es_)?a\d+Amt(En)?$/,   // ver.20261212.01: 1-6号の手当（a）〜（f）の金額。50500 → 50,500（文字の入った「1回7,000円」などはそのまま）
  /fixedOT?Amount(En)?$/i,
  // 日本人比較報酬
  /jpCompSalary(En)?$/i,
  // ver.20261106.06: 1-25号 委託料（１名当たりの月額）
  /^(f_)?supportFee$/i,
  /jpCompAllow\d+Amt(En)?$/i,
  /jpSalary$/i,
  // 1_4系
  /^f_salaryM$/,
  /^f_salaryH$/,
  /^f_jpSalary$/,
  // 会社情報の金額(売上高・資本金)
  /^(es_|f_)?sales$/i,
  /^(es_|f_)?capital$/i,
  /^f_gSal$/,
  /^f_gDpCap$/,
  /^f_gDpSales$/,
  /^f_pay$/,          // 月額報酬(変更様式)
  /^f_payH$/,         // 時給換算
  /^f_payJp$/,        // 日本人月額報酬
  /^f_fee$/,          // 支援委託手数料
];

function isMoneyField(id){
  if(!id) return false;
  // es_xxx / f_xxx プレフィックスと中身の部分でマッチ
  const stripped = id.replace(/^(es_|f_)/,'');
  return MONEY_FIELD_PATTERNS.some(p => p.test(id) || p.test(stripped));
}

// カンマ付き文字列にする（数値以外はそのまま）
function formatMoney(val){
  if(val===null || val===undefined || val==='') return '';
  const raw = String(val).replace(/,/g,'');
  const num = Number(raw);
  if(isNaN(num)) return String(val);
  return num.toLocaleString('ja-JP');
}

// 単一input要素に整形を適用
function formatMoneyInput(el){
  if(!el) return;
  if(el.type === 'number') return; // number型は不可
  const cur = el.value;
  if(!cur) return;
  const formatted = formatMoney(cur);
  if(formatted !== cur){
    el.value = formatted;
  }
}

// 画面上の全金額フィールドに整形＋oninputハンドラ装着
function applyMoneyFormatting(){
  const inputs = document.querySelectorAll('input');
  inputs.forEach(el => {
    if(!isMoneyField(el.id)) return;
    // 既存値を整形
    formatMoneyInput(el);
    // 装着済みならスキップ
    if(el.dataset.moneyFmtAttached === '1') return;
    el.dataset.moneyFmtAttached = '1';
    // 入力時にも整形（カーソル位置は近似維持）
    el.addEventListener('input', function(){
      const before = el.value;
      const selStart = el.selectionStart;
      const digitsBefore = (before.slice(0, selStart).match(/\d/g)||[]).length;
      const formatted = formatMoney(before);
      if(formatted !== before){
        el.value = formatted;
        // カーソル位置調整：整形後の同じ桁数に対応する位置へ
        let count = 0, pos = 0;
        for(; pos < formatted.length && count < digitsBefore; pos++){
          if(/\d/.test(formatted[pos])) count++;
        }
        el.setSelectionRange(pos, pos);
      }
      // プレビュー再描画（pが定義されていれば）
      if(typeof p === 'function') p();
    });
    // blurでも整形
    el.addEventListener('blur', function(){ formatMoneyInput(el); });
  });
}

// ページ読み込み時にも適用（既存の手入力欄対応）
if(typeof window !== 'undefined'){
  window.addEventListener('load', function(){
    setTimeout(applyMoneyFormatting, 300);
  });
}



/* ==========================================================
   iframe側: 親へ「準備完了」を通知し、案件情報の再送を要求
   - 各書類のリスナー登録より後で読み込まれるよう配置
   - 親が SELECT_CASE を送り損ねていても、こちらから要求して再送させる
   ========================================================== */
if(typeof window !== 'undefined' && window.parent && window.parent !== window){
  // 親に DOC_READY 通知（複数回送信 = 読み込みタイミングのバラツキ吸収）
  function _notifyDocReady(){
    try {
      window.parent.postMessage({type:'DOC_READY'}, '*');
    } catch(e){}
  }
  // DOMContentLoaded 直後 + 少し遅延 + load 後 にも送信
  if(document.readyState === 'loading'){
    document.addEventListener('DOMContentLoaded', () => {
      _notifyDocReady();
      setTimeout(_notifyDocReady, 300);
      setTimeout(_notifyDocReady, 1000);
    });
  } else {
    _notifyDocReady();
    setTimeout(_notifyDocReady, 300);
    setTimeout(_notifyDocReady, 1000);
  }
  window.addEventListener('load', () => {
    _notifyDocReady();
    setTimeout(_notifyDocReady, 200);
  });
}

/* ==========================================================
   汎用DB保存: companies.extra に書類ごとのフォーム値を保存
   - 書類ID は引数で渡す（'1_4', '1_23', '2_1' 等）
   - 各書類HTMLから saveFormGeneric('1_4') のように呼び出す
   ========================================================== */
async function saveFormGeneric(docKey, opts){
  try{ slog('save', {doc_key:String(docKey||'')}); }catch(_sl){} // ver.20261026.01: 利用ログ（DB保存）
  try{ if(!window._autosaving) _reconcileBindEdits(); }catch(_rc){} // ver.20261027.01
  opts = opts || {};
  // 案件情報を取得：caseSelect → window._lastCaseInfo → 親から問い合わせ
  let info = null;
  const sel = document.getElementById('caseSelect');
  if(sel && sel.value){
    try{ info = JSON.parse(sel.value); }catch(e){}
  }
  // SELECT_CASE 受信時に保存された最新infoを使う
  if((!info || !info.caseId) && window._lastCaseInfo && window._lastCaseInfo.caseId){
    info = window._lastCaseInfo;
  }
  if(!info || !info.caseId){
    info = await new Promise((resolve) => {
      const handler = (e) => {
        if(e.data && e.data.type === 'CASE_INFO_RESPONSE'){
          window.removeEventListener('message', handler);
          resolve(e.data.info || null);
        }
      };
      window.addEventListener('message', handler);
      try{ window.parent.postMessage({type:'GET_CASE_INFO'}, '*'); }catch(e){}
      setTimeout(() => {
        window.removeEventListener('message', handler);
        resolve(null);
      }, 1000);
    });
  }
  if(!info || !info.caseId){
    if(typeof showToast==='function') showToast('⚠️ 案件が選択されていません');
    else alert('案件が選択されていません');
    return;
  }
  let {companyId, companyName, empSetIdx} = info;
  empSetIdx = await _resolveSaveIdx(info, empSetIdx);   // ver.20261117.17

  // companyId が無ければ、name で探す（cas.companyにフォールバック）
  if(!companyId){
    try {
      const cases = await sb('cases?select=company,company_id&id=eq.'+info.caseId);
      const cas = cases && cases[0];
      if(cas){
        if(cas.company_id) companyId = cas.company_id;
        else if(cas.company){
          const cos = await sb('companies?select=id&name=eq.'+encodeURIComponent(cas.company));
          if(cos && cos[0]) companyId = cos[0].id;
        }
      }
    } catch(e){}
  }
  if(!companyId){
    // ver.20261130.01: 家族滞在など、所属機関が無い案件は会社に保存できず「会社情報が取得できません」で止まり、
    //   印刷（PDF化）もできなかった。所属機関が無いときは案件ごと（saysay_form_state）に保存する
    try{
      var _by = (typeof _slogUserName==='function' && _slogUserName()) || (typeof _slogUser==='function' && _slogUser()) || '';
      await sb('saysay_form_state', {method:'POST', headers:{'Prefer':'return=minimal'},
        body: JSON.stringify({ case_id: info.caseId, doc_file: 'generic:'+String(docKey||''), state: { v:1, side: collectAllFormValues() }, saved_by: _by||null })});
      try{ window._markSaved && window._markSaved({edited:false}); }catch(_ms){}
      if(typeof showToast==='function') showToast('💾 保存しました（所属機関が無い案件なので、案件に保存）');
    }catch(_ce){
      console.error('[save case-only]', _ce);
      if(typeof showToast==='function') showToast('⚠️ 保存に失敗しました: '+(_ce&&_ce.message||_ce)); else alert('保存に失敗しました');
    }
    return;
  }

  try{
    // 全 input/select/textarea の値を収集（id が es_xxx, f_xxx, applicantName 等）
    const values = collectAllFormValues();
    const idx = parseInt(empSetIdx||0)||0;

    // 既存の extra を取得
    let cos = await sb('companies?select=id,extra&id=eq.'+companyId);
    let co = cos && cos[0];
    // ver.20260717: cases.company_id が実在しない会社を指している案件が19件あり（会社の作り直し等が原因）、
    // その場合ここで0件になり「会社レコードが見つかりません」で保存が丸ごと失敗していた。
    // うち10件は会社名なら引けるので、id で駄目なら会社名にフォールバックする。
    if(!co){
      let _nm = (typeof companyName!=='undefined' && companyName) || '';
      if(!_nm && info && info.caseId){
        try{
          const _cs = await sb('cases?select=company&id=eq.'+info.caseId);
          if(_cs && _cs[0]) _nm = _cs[0].company || '';
        }catch(e){}
      }
      if(_nm){
        const _r = await sb('companies?select=id,extra&name=eq.'+encodeURIComponent(_nm));
        if(_r && _r[0]){
          co = _r[0];
          companyId = co.id;   // 以降の更新も正しい会社に向ける
          console.warn('[save] company_id が実在しないため会社名で解決:', _nm, '→', companyId);
        }
      }
    }
    if(!co){
      // ver.20260717: ここに来る原因は2通りある。文言が「会社レコードが見つかりません」だけだと
      // 認証切れなのかデータ不備なのか判別できず、原因究明に時間がかかったため切り分けて出す。
      //  ① 認証トークンの失効 → RLSで0件が返る（画面を長時間開いたまま保存すると起きる）
      //  ② cases.company_id が実在しない会社を指している（会社の作り直し等）
      let _alive = null;
      try{
        const _probe = await sb('companies?select=id&limit=1');
        _alive = !!(_probe && _probe.length);
      }catch(e){ _alive = false; }
      if(_alive === false){
        throw new Error('ログインの有効期限が切れています。画面を再読み込み（Ctrl+Shift+R）してから、もう一度保存してください');
      }
      throw new Error('この案件の所属機関が見つかりません（会社ID: '+companyId+' / 会社名: '+(companyName||'不明')+'）。アンシスで所属機関を選び直してください');
    }

    const extra = co.extra && typeof co.extra === 'object' ? JSON.parse(JSON.stringify(co.extra)) : {};
    if(!extra[docKey]) extra[docKey] = {};
    extra[docKey][String(idx)] = {
      ...values,
      _savedAt: new Date().toISOString(),
      _caseId: (info && info.caseId) ? String(info.caseId) : '',   // ver.20261208.18: どの人の案件で保存したか（氏名などを別の人に持ち越さないため）
    };
    // ver.20261020.04: 保存時点の雇用条件の値を記録。次回読込時に、雇用条件がこの後で
    //   変わった欄だけ雇用条件を採用し、変わっていない欄は書類で直した値を採用する（最新優先）
    try{
      const _rev = opts.revMap || _docRevMapFor(docKey);
      const _ev = {};
      Object.keys(values).forEach(id => {
        const v0 = _empValueFor(id, _rev);
        if(v0 !== undefined) _ev[id] = v0;
      });
      extra[docKey][String(idx)]._empVals = _ev;
      if(opts.revMap) extra[docKey][String(idx)]._rev = opts.revMap;
      const _es0 = window._empLoadedSet || {};
      extra[docKey][String(idx)]._empUpdatedAt = _es0.updatedAt || _es0._savedAt || null;
    }catch(_e){ console.warn('[save empVals]', _e); }

    // 直接編集版HTMLも保存（編集中/フリーズ時のみ・ファイル名単位のキーで言語別に分離）
    // ※ toggleEditMode() は編集終了時に _htmlFrozen=true を立てるため、
    //   「✏️直接編集をON→編集→OFF→DB保存」でも保存対象になる（検証済み）。
    try{
      if(window._htmlFrozen || (typeof _editMode !== 'undefined' && _editMode) || window._styleDirty){
        const _area = document.getElementById('pageArea');
        if(_area && info.caseId){
          const _edKey = ((location.pathname.split('/').pop()||docKey).replace(/\.html.*$/,'')) || docKey;
          if(!extra['_edited']) extra['_edited'] = {};
          if(!extra['_edited'][_edKey]) extra['_edited'][_edKey] = {};
          // ver.20260808.07: 共通ヘルパーgetBindResetHtml()でプレースホルダ化
          //   別案件を開いた際にその案件のフォーム値が焼き込まれず、
          //   applyBindings()で正しい変数値が流れるようにする
          extra['_edited'][_edKey][info.caseId] = { 
            html: (typeof getBindResetHtml==='function' ? getBindResetHtml() : _area.innerHTML),
            _savedAt: new Date().toISOString(),
            _schemaVer: 2  // ver.20260808.06+ フォーマット（data-bindプレースホルダ化済み）
          };
          window._editedJustSaved = true;
        }
      }
    }catch(_e){ console.warn('[edited save]', _e); }

    // PATCH で保存
    await sb('companies?id=eq.'+companyId, {
      method: 'PATCH',
      headers: {'Prefer':'return=minimal'},
      body: JSON.stringify({ extra })
    });
    // ver.20261118.10: 保存の履歴（変わった欄だけ）と、保存し忘れの印を消す
    try{ window._histRecord({target:'extra', idx:idx, companyId:companyId, caseId:info.caseId, docKey:docKey, before:(co.extra&&co.extra[docKey]&&co.extra[docKey][String(idx)])||{}, after:extra[docKey][String(idx)]}); }catch(_h){}
    try{ window._markSaved && window._markSaved(); }catch(_ms){}
    // ver.20261117.27: 契約期間は案件（cases.contract_start／contract_end）にも保存
    try{ await window._syncCaseContract(info.caseId); }catch(_cc){}
    // ver.20261026.04: 編集HTMLを雇用条件に紐づけて受け皿へ保存
    try{ await _htmlStoreSave({companyId:companyId, caseId:info.caseId, empSetIdx:idx}); }catch(_hs){ console.warn('[htmlStore save]', _hs); }

    // opts.revMap があれば、確認済みマップの欄だけ emp_sets（案件マスタ）にも反映
    // ルール: ホワイトリストのみ / 空欄はスキップ / 差分のみ書込（破損防止）
    let nShared = 0;
    if(opts.revMap){
      try{
        const cos2 = await sb('companies?select=id,emp_sets&id=eq.'+companyId);
        const co2 = cos2 && cos2[0];
        if(co2){
          const empSets = co2.emp_sets ? JSON.parse(JSON.stringify(co2.emp_sets)) : [];
          while(empSets.length <= idx) empSets.push({setName:'条件'+(empSets.length+1)});
          const es = empSets[idx];
          Object.keys(opts.revMap).forEach(fid => {
            const key = opts.revMap[fid];
            [[fid, key], [fid+'En', key+'En']].forEach(([f,k]) => {
              const el = document.getElementById(f);
              if(!el) return;
              // ver.20260715: 書類側で自動補完した既定値は emp_sets に書き戻さない（実データ保護）
              if(el.dataset && el.dataset.autofill === '1') return;
              const val = (el.type === 'checkbox') ? el.checked : el.value;
              if(val === '' || val == null){
                // ver.20261117.25: 人が書類で消した欄は、案シスの雇用条件でも空にする（消した項目が呼び戻すとまた出ていたため）
                if(window._userTouched && window._userTouched[f] && es[k]!=null && String(es[k]).trim()!==''){ es[k] = ''; nShared++; }
                return;
              }
              if(es[k] !== val){ es[k] = val; nShared++; }
            });
          });
          if(nShared > 0){
            await sb('companies?id=eq.'+companyId, { method:'PATCH', headers:{'Prefer':'return=minimal'}, body: JSON.stringify({ emp_sets: empSets }) });
          }
        }
      }catch(e){ console.warn('[saveFormGeneric empSets]', e); }
    }
    let msg = nShared > 0 ? ('✅ DBに保存しました（アンシスにも'+nShared+'項目反映）') : '✅ DBに保存しました';
    if(window._editedJustSaved){ msg += '＋直接編集版も保存'; window._editedJustSaved = false; }
    if(typeof showToast==='function') showToast(msg);
    else alert(msg);
    clearEditedDirty();   // 保存できたので離脱警告を解除
    // ver.20260808.05: ジャーナル記録（docKey は saveFormGeneric の第1引数から）
    try{ dgjLog(docKey, DGJ_DOC_LABELS_JS[docKey]||docKey, {note:'DB保存', language:_dgjInferLang()}); }catch(_){}
  } catch(err){
    console.error('[saveFormGeneric]', err);
    if(typeof showToast==='function') showToast('⚠️ 保存エラー: ' + err.message);
    else alert('保存エラー: ' + err.message);
  }
}

// 画面上の全入力欄を { id: value } で収集
function collectAllFormValues(){
  const result = {};
  const els = document.querySelectorAll('input, select, textarea');
  els.forEach(el => {
    if(!el.id) return;
    // フィルタ系の id は除外
    if(/^(filterOrg|filterCompany|filterText|caseSelect|caseCount|fontSizeLabel)$/.test(el.id)) return;
    if(el.type === 'checkbox' || el.type === 'radio'){
      result[el.id] = el.checked;
    } else {
      result[el.id] = el.value;
    }
  });
  return result;
}

// ===== ver.20261020.04: 雇用条件と書類保存の「最新優先」判定ヘルパー =====
// 書類ページが独自に持つ「入力欄→雇用条件キー」の対応表（今は重要事項説明書の _J_REV のみ）
function _docRevMapFor(docKey){
  try{ if(docKey === 'juuyou' && typeof _J_REV !== 'undefined' && _J_REV) return _J_REV; }catch(_e){}
  return null;
}
// その入力欄の「雇用条件側の今の値」を返す。雇用条件と関係ない欄は undefined
function _empValueFor(id, rev){
  const filled = window._empFilled || {};
  if(Object.prototype.hasOwnProperty.call(filled, id)) return String(filled[id] == null ? '' : filled[id]);
  if(rev){
    const es = window._empLoadedSet || {};
    let key = rev[id];
    if(!key && /En$/.test(id) && rev[id.slice(0,-2)]) key = rev[id.slice(0,-2)] + 'En';
    if(key) return String(es[key] == null ? '' : es[key]);
  }
  return undefined;
}
function _empTs(es){
  const a = Date.parse((es && es.updatedAt) || '') || 0;
  const b = Date.parse((es && es._savedAt) || '') || 0;
  return Math.max(a, b);
}
const _normEV = (x) => String(x == null ? '' : x).trim();

// DBから書類別データを取得して入力欄に反映
// ver.20261117.17: 雇用条件セットの番号が渡されていないとき、0番（別の人のセットかもしれない）として保存・読み戻しをしない。
//   案件の emp_set_idx を取りに行き、それも無ければ、この画面で読み込んだセットの番号を使う
async function _resolveSaveIdx(info, empSetIdx){
  if(empSetIdx!=null && String(empSetIdx)!=='' && !isNaN(parseInt(empSetIdx,10))) return String(parseInt(empSetIdx,10));
  try{ const r=await sb('cases?select=emp_set_idx&id=eq.'+encodeURIComponent(info.caseId)); const v=r&&r[0]&&r[0].emp_set_idx; if(v!=null && String(v)!=='' && !isNaN(parseInt(v,10))) return String(parseInt(v,10)); }catch(e){}
  try{ if(typeof window._empLoadedIdx==='number' && window._empLoadedIdx>=0 && window._lastCaseInfo && String(window._lastCaseInfo.caseId)===String(info.caseId)) return String(window._empLoadedIdx); }catch(e){}
  return '';
}
async function loadFormGenericFromDB(docKey, info){
  if(!info || !info.caseId) return;
  let {companyId, empSetIdx} = info;
  empSetIdx = await _resolveSaveIdx(info, empSetIdx);
  if(!companyId){
    try {
      const cases = await sb('cases?select=company,company_id&id=eq.'+info.caseId);
      const cas = cases && cases[0];
      if(cas){
        if(cas.company_id) companyId = cas.company_id;
        else if(cas.company){
          const cos = await sb('companies?select=id&name=eq.'+encodeURIComponent(cas.company));
          if(cos && cos[0]) companyId = cos[0].id;
        }
      }
    } catch(e){}
  }
  if(!companyId){
    // ver.20261130.01: 所属機関が無い案件は、案件ごとに保存した分（saysay_form_state）を読む
    try{
      const _rows = await sb('saysay_form_state?select=state,saved_at&case_id=eq.'+encodeURIComponent(info.caseId)+'&doc_file=eq.'+encodeURIComponent('generic:'+String(docKey||''))+'&order=saved_at.desc&limit=1');
      const _sd = _rows && _rows[0] && _rows[0].state && _rows[0].state.side;
      if(_sd && typeof _sd==='object'){
        Object.keys(_sd).forEach(id => {
          if(id.startsWith('_')) return;
          const el = document.getElementById(id); if(!el) return;
          if(el.type==='checkbox' || el.type==='radio'){ el.checked = !!_sd[id]; return; }
          if(id==='f_agentName' && _sd[id] && el.tagName==='SELECT' && typeof _shKeepOption==='function') _shKeepOption(el, String(_sd[id]));
          el.value = _sd[id] == null ? '' : _sd[id];
        });
        if(typeof p === 'function') p();
        if(typeof applyMoneyFormatting === 'function') applyMoneyFormatting();
      }
    }catch(_le){ console.warn('[load case-only]', _le); }
    return;
  }
  try {
    const cos = await sb('companies?select=extra&id=eq.'+companyId);
    const co = cos && cos[0];
    if(!co) return;
    // ver.20261113.01: 直接編集版は会社データ(extra._edited)から別テーブルへ移した（会社データが重くてDBが止まっていたため）。
    //   この書類・この案件の分だけ取ってきて、今までと同じ co.extra._edited の形に入れる
    try{
      const _edKey0 = ((location.pathname.split('/').pop()||docKey).replace(/\.html.*$/,'')) || docKey;
      if(info && info.caseId){
        const _em = await _getEditedHtml(companyId, _edKey0, info.caseId);
        if(_em && Object.keys(_em).length){ if(!co.extra || typeof co.extra!=='object') co.extra = {}; co.extra['_edited'] = _em; }
      }
    }catch(_e){ console.warn('[edited load]', _e); }
    if(!co.extra) return;
    const idx = parseInt(empSetIdx||0)||0;
    const data = co.extra && co.extra[docKey] && co.extra[docKey][String(idx)];
    // ver.20260717: ここで `if(!data) return;` していたため、通常のフォーム値(extra[docKey])が
    // 未保存の案件では、直接編集版(extra['_edited'])の復元処理まで到達せず、
    // 「保存しました」と出るのにリロードすると元に戻る、という状態になっていた。
    // フォーム値が無くても直接編集版の復元は行う。
    if(data){
      // 既存の値を上書きしない（loadCaseToFormで既にセットされている可能性）
      // ver.20261020.04: 「DBが正」で常に保存値を上書きしていたのをやめ、欄ごとに新しい方を採用する
      const _rev = data._rev || _docRevMapFor(docKey);
      const _base = (data._empVals && typeof data._empVals === 'object') ? data._empVals : null;
      const _docTs = Date.parse(data._savedAt || '') || 0;
      const _empNewer = _empTs(window._empLoadedSet) > _docTs; // 旧保存（記録なし）の判定用
      let _nKeptEmp = 0;
      // ver.20261208.18: この保存先は「会社×雇用条件セット」ごとで、同じ会社の何人もの案件が使い回す。
      //   氏名・年齢・性別・経験まで戻していたため、1-5号で前に保存した別の人の氏名が出ていた（12/5に同じ会社で6人続けて手直し・PDFにも1回出た）。
      //   人ごとの欄は、同じ案件で保存したものだけ戻す（それ以外は案シスの人材情報のまま）
      const _sameCase = !!(data._caseId && info && info.caseId && String(data._caseId) === String(info.caseId));
      const _PERSON_RE = /^(es_|f_)?(applicant|applicantName|applicantEn|applicantNameEn|age|gender|experience|exp)$/;
      Object.keys(data).forEach(id => {
        if(id.startsWith('_')) return; // _savedAt等
        if(!_sameCase && _PERSON_RE.test(id)) return;
        const el = document.getElementById(id);
        if(!el) return;
        if(el.type === 'checkbox' || el.type === 'radio'){
          el.checked = !!data[id];
          return;
        }
        const ev = _empValueFor(id, _rev);
        if(ev !== undefined){
          let useEmp;
          if(_base && Object.prototype.hasOwnProperty.call(_base, id)){
            // 保存後に雇用条件側でこの欄が変わった → 雇用条件が新しい
            useEmp = _normEV(_base[id]) !== _normEV(ev);
          }else{
            // 旧保存：雇用条件の更新日時と保存日時を比べる
            useEmp = _empNewer;
            // ver.20261117.17: 旧保存で空欄の欄は、雇用条件セットに値があればそちらを使う（空のときに保存した書類が、あとで入れた給与などを消していたため）
            if(!useEmp && !_normEV(data[id]) && _normEV(ev)) useEmp = true;
          }
          if(useEmp){
            if(_normEV(el.value) !== _normEV(ev)) el.value = ev;
            if(_normEV(data[id]) !== _normEV(ev)) _nKeptEmp++;
            return;
          }
        }
        if(id==='f_agentName' && data[id] && el.tagName==='SELECT') _shKeepOption(el, String(data[id]));   // ver.20261117.08: 選択肢に無い取次者名（別紙参照など）も消さない
        el.value = data[id] || '';
      });
      if(_nKeptEmp) console.log('[loadFormGenericFromDB] 雇用条件の方が新しい欄を採用:', _nKeptEmp, '件');
      if(typeof p === 'function') p();
      if(typeof applyMoneyFormatting === 'function') applyMoneyFormatting();
    }
    // 直接編集版があれば復元（案件ID・ファイル名単位）
    try{
      const _edKey = ((location.pathname.split('/').pop()||docKey).replace(/\.html.*$/,'')) || docKey;
      const _ed = co.extra && co.extra['_edited'] && co.extra['_edited'][_edKey] && info && info.caseId && co.extra['_edited'][_edKey][info.caseId];
      const _area = document.getElementById('pageArea');
      window._editedRestoredAt = 0; // ver.20261026.04: 受け皿（雇用条件単位）と新しさを比べる用
      if(_ed && _ed.html && _area){
        window._editedRestoredAt = _ed._savedAt ? (Date.parse(_ed._savedAt)||0) : 0;
        // ver.20260808.06: 復元中フラグを立てて他の書き換えをブロック
        window._editedRestoring = true;
        _area.innerHTML = _ed.html;
        window._htmlFrozen = true; window._editedRestored = true;
        // ver.20260801: 直接編集版を復元した後も、変数欄(data-bind)は最新のサイド値で上書きする。
        // これを呼ばないと、直接編集スナップショットの古い焼き込み値が残り、
        // 後からのサイド編集が反映されず「消えた」ように見える（ファイル呼出 loadEditedHTML と挙動統一）。
        if(typeof applyBindings === 'function') applyBindings();
        // ver.20260808.06: 金額整形も再適用
        try{ if(typeof applyMoneyFormatting === 'function') applyMoneyFormatting(); }catch(_){}
        window._editedRestoring = false;
        if(typeof showToast === 'function'){
          const _when = _ed._savedAt ? new Date(_ed._savedAt) : null;
          const _label = _when ? ('📝 直接編集版を復元しました ('+ _when.toLocaleString('ja-JP', {month:'numeric',day:'numeric',hour:'2-digit',minute:'2-digit'}) +')') : '📝 直接編集版を復元しました';
          showToast(_label);
        }
      } else if(window._editedRestored && _area){
        window._htmlFrozen = false; window._editedRestored = false;
        if(typeof p === 'function') p();
      }
    }catch(_e){ console.warn('[edited restore]', _e); }
  } catch(e){
    console.warn('[loadFormGenericFromDB]', e);
  }
}

// ===== 直接編集版の破棄（saveFormGeneric系の全書類共通） =====
async function discardEditedGeneric(){
  let info = null;
  const sel = document.getElementById('caseSelect');
  if(sel && sel.value){ try{ info = JSON.parse(sel.value); }catch(e){} }
  if((!info || !info.caseId) && window._lastCaseInfo && window._lastCaseInfo.caseId) info = window._lastCaseInfo;
  if(!info || !info.caseId){ if(typeof showToast==='function') showToast('⚠️ 案件が選択されていません'); return; }
  if(!confirm('保存済みの直接編集版を破棄して、初期表示に戻します。よろしいですか？')) return;
  let cid = info.companyId;
  try{
    if(!cid){ const q = await sb('cases?select=company_id&id=eq.'+info.caseId); if(q && q[0]) cid = q[0].company_id; }
    if(!cid){ if(typeof showToast==='function') showToast('⚠️ 会社情報が取得できません'); return; }
    const _edKey = (location.pathname.split('/').pop()||'').replace(/\.html.*$/,'');
    // ver.20261113.01: 直接編集版は別テーブル（company_edited_html）。消すのもRPCで
    await _delEditedHtml(cid, _edKey, info.caseId);
    window._htmlFrozen = false; window._editedRestored = false;
    // ver.20260716: 破棄後に_editModeを解除しないとp()が早期returnしてプレビューが空になるバグを修正
    if(typeof _editMode !== 'undefined') _editMode = false;
    try{ if(typeof enableDocEditing === 'function') enableDocEditing(false); }catch(e){}
    const _eb = document.getElementById('editModeBtn');
    if(_eb){ _eb.textContent = '✏️ 直接編集'; _eb.classList.remove('edit-mode-on'); }
    // ver.20261026.04: 雇用条件の受け皿にも破棄印を入れる（以後この雇用条件では呼び戻さない）
    try{ await _htmlStoreDiscard({companyId:cid, caseId:info.caseId}); }catch(_hs){}
    if(typeof p === 'function') p();
    if(typeof showToast==='function') showToast('♻️ 編集版を破棄しました');
  }catch(e){ console.error('[discardEditedGeneric]', e); if(typeof showToast==='function') showToast('⚠️ エラー: '+e.message); }
}
// 破棄ボタンの自動追加（DB保存(saveFormGeneric)ボタンの隣・対象書類のみ）
document.addEventListener('DOMContentLoaded', function(){
  try{
    if(document.getElementById('discardEditedBtn')) return;
    const btn = document.querySelector('button[onclick*="saveFormGeneric"]');
    const area = document.getElementById('pageArea');
    if(btn && area){
      const b = document.createElement('button');
      b.id = 'discardEditedBtn';
      b.className = btn.className || 'btn';
      b.textContent = '♻️ 編集版破棄';
      b.title = '保存済みの直接編集版を破棄して初期表示に戻す';
      b.onclick = discardEditedGeneric;
      btn.parentNode.insertBefore(b, btn.nextSibling);
    }
  }catch(e){}
});

// ===== 入力欄⇔書類の連動ジャンプ =====
function _flashEl(el){
  const o1=el.style.outline, o2=el.style.backgroundColor;
  el.style.outline='2px solid #f59e0b'; el.style.backgroundColor='#fef3c7';
  setTimeout(()=>{ el.style.outline=o1; el.style.backgroundColor=o2; }, 1200);
}
// 入力欄フォーカス → 書類の該当箇所へスクロール
document.addEventListener('focusin', function(e){
  try{
    if(window._noJump) return;
    const el=e.target;
    if(!el || !el.id || !(el.matches && el.matches('input,select,textarea'))) return;
    const area=document.getElementById('pageArea');
    if(!area) return;
    const span=area.querySelector('[data-bind="'+el.id+'"]');
    if(span){ span.scrollIntoView({behavior:'smooth',block:'center'}); _flashEl(span); }
  }catch(_e){}
});
// 書類の項目クリック → 入力欄へスクロール＆フォーカス（直接編集中は無効）
document.addEventListener('click', function(e){
  try{
    if(typeof _editMode!=='undefined' && _editMode) return;
    const area=document.getElementById('pageArea');
    if(!area || !area.contains(e.target)) return;
    const span=e.target.closest && e.target.closest('[data-bind]');
    if(!span) return;
    const id=span.getAttribute('data-bind');
    const input=document.getElementById(id);
    if(input){
      window._noJump=true;
      input.scrollIntoView({behavior:'smooth',block:'center'});
      _flashEl(input);
      try{ input.focus({preventScroll:true}); }catch(_e2){}
      setTimeout(()=>{ window._noJump=false; }, 600);
    }
  }catch(_e){}
});

/* =========================================================================
   雇用条件セット セレクタ＆保存モード（①②: ver.20260720 追加）
   - ①: 書類上部でどの emp_sets を使うか選び、選択時に cases.emp_set_idx を保存
   - ②: 保存時に編集の有無を見て「新セット作成＋紐付け(B)／元セット上書き(C)」を選ばせる
   すべて追記のみ・#empSetSelectorSlot が無い書類では何もしない（既存挙動を変えない）
   ========================================================================= */

/* ver.20261117.27: 書類で直した契約期間を、案件（cases.contract_start／contract_end）にも保存する。
   書類は案件の契約期間を優先して表示するため、雇用条件セットだけ更新すると、呼び戻したとき元の期間に戻っていた
   （例: case_1793092087596 で 2027/3/1～2030/2/28 に直して保存しても 2026/12/1～2029/11/30 に戻る）。
   年・月・日がそろっていて、案件の値と違うときだけ書き込む。 */
window._syncCaseContract=async function(caseId){
  try{
    if(!caseId) return 0;
    var g=function(id){ var e=document.getElementById(id); return e?String(e.value||'').normalize('NFKC').trim():''; };
    var pad=function(n){ n=parseInt(n,10); return (n<10?'0':'')+n; };
    var ymd=function(p){
      var y=g('es_'+p+'Y'), m=g('es_'+p+'M'), d=g('es_'+p+'D');
      if(!y&&!m&&!d){ var mm=g('es_'+p).match(/(\d{4})[-\/年\.](\d{1,2})[-\/月\.](\d{1,2})/); if(!mm) return null; y=mm[1]; m=mm[2]; d=mm[3]; }
      if(!/^\d{4}$/.test(y)||!/^\d{1,2}$/.test(m)||!/^\d{1,2}$/.test(d)) return null;
      var mi=parseInt(m,10), di=parseInt(d,10); if(mi<1||mi>12||di<1||di>31) return null;
      return y+'-'+pad(mi)+'-'+pad(di);
    };
    var norm=function(v){ var mm=String(v||'').match(/(\d{4})[-\/](\d{1,2})[-\/](\d{1,2})/); return mm? mm[1]+'-'+pad(mm[2])+'-'+pad(mm[3]) : String(v||''); };
    var st=ymd('contractStart'), en=ymd('contractEnd');
    if(!st && !en) return 0;
    var cur=await sb('cases?select=contract_start,contract_end&id=eq.'+encodeURIComponent(caseId));
    var c=cur&&cur[0]; if(!c) return 0;
    var body={};
    if(st && norm(c.contract_start)!==st) body.contract_start=st;
    if(en && norm(c.contract_end)!==en) body.contract_end=en;
    var n=Object.keys(body).length; if(!n) return 0;
    var r=await sb('cases?id=eq.'+encodeURIComponent(caseId)+'&select=id',{method:'PATCH',headers:{'Prefer':'return=representation'},body:JSON.stringify(body)});
    if(!r||!r.length) throw new Error('案件が見つからないか、権限がありません');
    return n;
  }catch(e){
    console.warn('[syncCaseContract]', e);
    if(typeof showToast==='function') showToast('⚠️ 案件の契約期間（契約開始日・終了日）の保存に失敗しました');
    return 0;
  }
};

(function(){
  function _empSetLabel(set,i){
    var nm=(set&&set.setName)?String(set.setName):('条件セット'+(i+1));
    return '['+i+'] '+nm;
  }
  // ① セレクタ描画（#empSetSelectorSlot がある書類でのみ）
  window.renderEmpSetSelector=function(co,idx,info){
    try{
      var slot=document.getElementById('empSetSelectorSlot');
      if(!slot) return;
      var sets=(co&&co.emp_sets)||[];
      window._empCtx={companyId:(co&&co.id)||info.companyId||'',empSets:sets,caseId:info.caseId};
      window._empDocKey=window._empDocKey||'';
      if(!co||!co.id||sets.length===0){
        slot.innerHTML='<div style="font-size:10px;color:#b45309;margin-top:6px;">📑 雇用条件セット: 会社未解決またはセット未登録</div>';
        return;
      }
      var empty=(info.empSetIdx===undefined||info.empSetIdx===null||String(info.empSetIdx)==='');
      // ver.20261023.04: 選ばれていない（-1）ときは、どのセットも仮表示しない。欄は空のまま、ここから選んでもらう
      var none=!(typeof idx==='number' && idx>=0 && sets[idx]);
      if(none){
        var optsN='<option value="" selected>-- 選んでください --</option>'+sets.map(function(s,i){
          return '<option value="'+i+'">'+_empSetLabel(s,i).replace(/</g,'&lt;')+'</option>';
        }).join('');
        slot.innerHTML='<div style="background:#fee2e2;border:1px solid #dc2626;border-radius:6px;padding:8px;margin-bottom:6px;">'+
          '<div style="font-size:12px;font-weight:bold;color:#b91c1c;">⚠️ 雇用条件セットが選ばれていません</div>'+
          '<div style="font-size:11px;color:#7f1d1d;line-height:1.5;margin-top:3px;">雇用条件の欄は空のままです（全'+sets.length+'件）。<br>下から<b>この人の雇用条件</b>を選んでください（選ぶとこの案件に保存されます）。</div>'+
          '</div>'+
          '<label style="font-size:11px;font-weight:bold;color:#334155;display:block;">📑 雇用条件セット <span style="color:#b91c1c;">(未選択)</span></label>'+
          '<select id="empSetSelect" onchange="onEmpSetSelectChange()" style="width:100%;padding:4px;border:2px solid #dc2626;border-radius:3px;font-size:11px;">'+optsN+'</select>';
        return;
      }
      var opts=sets.map(function(s,i){
        return '<option value="'+i+'"'+(i===idx?' selected':'')+'>'+_empSetLabel(s,i).replace(/</g,'&lt;')+'</option>';
      }).join('');
      var curName=_empSetLabel(sets[idx]||{},idx).replace(/</g,'&lt;');
      var html='';
      // 未紐付けのときは「先頭を仮表示中・こちらでよいですか？」の確認バナーを出す
      if(empty){
        html+='<div style="background:#fee2e2;border:1px solid #dc2626;border-radius:6px;padding:8px;margin-bottom:6px;">'+
          '<div style="font-size:12px;font-weight:bold;color:#b91c1c;">⚠️ 雇用条件が未紐付けです</div>'+
          '<div style="font-size:11px;color:#7f1d1d;line-height:1.5;margin:3px 0 6px;">先頭のセットを仮表示しています（全'+sets.length+'件）。<br>この内容でよろしいですか？ 違う場合は下のリストから選んでください。</div>'+
          '<div style="font-size:11px;color:#334155;margin-bottom:6px;">仮表示中：<b>'+curName+'</b></div>'+
          '<button onclick="confirmEmpSet()" style="width:100%;padding:7px;border:none;background:#16a34a;color:#fff;border-radius:6px;font-size:12px;font-weight:bold;cursor:pointer;">✅ これで確定（この案件に紐付け）</button>'+
          '</div>';
      }
      html+='<label style="font-size:11px;font-weight:bold;color:#334155;display:block;">📑 雇用条件セット'+
        (empty?' <span style="color:#b45309;">(未紐付け)</span>':'')+'</label>'+
        '<select id="empSetSelect" onchange="onEmpSetSelectChange()" style="width:100%;padding:4px;border:1px solid #bbb;border-radius:3px;font-size:11px;">'+opts+'</select>';
      slot.innerHTML=html;
    }catch(e){ console.warn('[empSel] render',e); }
  };
  // ① セレクタ変更 → その idx で再読込 ＋ cases.emp_set_idx を保存
  window.onEmpSetSelectChange=async function(){
    try{
      var sel=document.getElementById('empSetSelect'); if(!sel) return;
      if(sel.value==='') return;   // ver.20261023.04: 「-- 選んでください --」は何もしない
      var newIdx=parseInt(sel.value,10)||0;
      var info=window._lastCaseInfo; if(!info||!info.caseId) return;
      await sb('cases?id=eq.'+info.caseId,{method:'PATCH',headers:{'Prefer':'return=minimal'},body:JSON.stringify({emp_set_idx:String(newIdx)})});
      info=Object.assign({},info,{empSetIdx:String(newIdx)});
      window._lastCaseInfo=info;
      if(typeof showToast==='function') showToast('雇用条件セットを['+newIdx+']に切替・保存しました');
      if(typeof loadCaseToForm==='function') await loadCaseToForm(info,window._empDocKey||'');
    }catch(e){ alert('雇用条件セットの切替に失敗: '+(e&&e.message||e)); }
  };
  // ①: 「これで確定」＝いま仮表示中のセットをこの案件に紐付け保存（フォームはそのまま）
  window.confirmEmpSet=async function(){
    try{
      var sel=document.getElementById('empSetSelect');
      var idx=sel?(parseInt(sel.value,10)||0):0;
      var info=window._lastCaseInfo; if(!info||!info.caseId) return;
      await sb('cases?id=eq.'+info.caseId,{method:'PATCH',headers:{'Prefer':'return=minimal'},body:JSON.stringify({emp_set_idx:String(idx)})});
      info=Object.assign({},info,{empSetIdx:String(idx)});
      window._lastCaseInfo=info;
      if(typeof showToast==='function') showToast('雇用条件セット['+idx+']をこの案件に紐付けました');
      // 警告バナーを消すためセレクタだけ再描画（フォーム再読込は不要）
      if(window._empCtx) renderEmpSetSelector({id:window._empCtx.companyId, emp_sets:window._empCtx.empSets}, idx, info);
    }catch(e){ alert('紐付けの保存に失敗: '+(e&&e.message||e)); }
  };
  // ② 読込後のフォーム基準値スナップショット（es_* 欄）
  window.snapshotEmpBaseline=function(){
    var snap={};
    document.querySelectorAll('[id^="es_"]').forEach(function(el){ snap[el.id]=el.value; });
    window._empBaseline=snap;
    try{ window._p16CbBase=Object.assign({}, window.cbState||{}); }catch(_cb){}   // ver.20261124.02: 1-6号「変更の範囲」の□の読込時の状態
    window._empUserTouched={};   // ver.20261120.02: 読込・保存のときだけ「手で直した欄」の記録を消す
  };
  // ver.20261120.02: 自動で直す処理（訳の自動修正・空の訳の自動入力・言語ごとの訳・金額合わせ）が
  //   基準値を丸ごと取り直していたため、それより前に手で直した欄（契約期間など）まで「直していない」扱いになり、
  //   印刷前の「保存しますか？」や、離れるときの警告が出ず、保存されないまま消えていた。
  //   自動の処理では、手で直した欄の基準値は残す。
  window._empUserTouched=window._empUserTouched||{};
  ['input','change'].forEach(function(ev){
    document.addEventListener(ev, function(e){
      try{
        var t=e.target; if(!e.isTrusted || !t || !t.id || !/^es_/.test(t.id)) return;
        if(t.closest && t.closest('#pageArea')) return;
        window._empUserTouched[t.id]=1;
      }catch(_e){}
    }, true);
  });
  window.snapshotEmpBaselineAuto=function(){
    var old=window._empBaseline; if(!old) return window.snapshotEmpBaseline();
    var touched=window._empUserTouched||{};
    document.querySelectorAll('[id^="es_"]').forEach(function(el){ if(touched[el.id]) return; old[el.id]=el.value; });
  };
  // ② 基準値との差分（ユーザーが読込後に触ったか）
  window.isEmpDirtyByForm=function(){
    var snap=window._empBaseline; if(!snap) return false;
    var dirty=false;
    document.querySelectorAll('[id^="es_"]').forEach(function(el){
      if((snap[el.id]||'')!==(el.value||'')) dirty=true;
    });
    return dirty;
  };
  // ② 保存モード選択モーダル → Promise<'new'|'overwrite'|null>
  window.promptEmpSaveMode=function(companyId,idx){
    return new Promise(function(resolve){
      // フィル処理と同じ判定(parseInt(emp_set_idx||0)||0)で、この idx に化ける案件を数える
      // ＝空欄/未設定の案件も idx===0 のときに正しくカウントされる
      sb('cases?select=emp_set_idx&company_id=eq.'+encodeURIComponent(companyId))
        .then(function(rows){
          var cnt=(rows||[]).filter(function(r){ return (parseInt(r.emp_set_idx||0)||0)===idx; }).length;
          _showEmpModal(cnt,resolve);
        })
        .catch(function(){ _showEmpModal(null,resolve); });
    });
  };
  function _showEmpModal(cnt,resolve){
    var wrap=document.createElement('div');
    wrap.style.cssText='position:fixed;inset:0;background:rgba(0,0,0,0.45);z-index:100000;display:flex;align-items:center;justify-content:center;';
    var cntTxt=(cnt==null)?'':('この条件セットを使う案件 '+cnt+'件に反映されます');
    wrap.innerHTML=
      '<div style="background:#fff;border-radius:12px;max-width:470px;width:92%;padding:20px 22px;box-shadow:0 8px 30px rgba(0,0,0,0.25);font-family:sans-serif;box-sizing:border-box;">'+
        '<div style="font-size:15px;font-weight:bold;margin-bottom:6px;color:#1e293b;">雇用条件を変更しました</div>'+
        '<div style="font-size:12px;color:#64748b;margin-bottom:16px;line-height:1.6;">保存方法を選んでください。</div>'+
        '<button id="_emOver" style="display:block;width:100%;text-align:left;margin-bottom:8px;padding:11px 12px;border:1px solid #cbd5e1;background:#f8fafc;color:#334155;border-radius:8px;cursor:pointer;font-size:13px;line-height:1.5;">♻️ 元の雇用条件セットを上書き<br><span style="font-size:11px;color:#b45309;">'+cntTxt+'</span></button>'+
        '<button id="_emNew" style="display:block;width:100%;text-align:left;margin-bottom:14px;padding:11px 12px;border:1px solid #cbd5e1;background:#f8fafc;color:#334155;border-radius:8px;cursor:pointer;font-size:13px;line-height:1.5;">🆕 新しい雇用条件セットとして作成し、この案件に紐付け<br><span style="font-size:11px;color:#475569;">他の案件には影響しません</span></button>'+
        '<div style="text-align:right;"><button id="_emCancel" style="padding:7px 16px;font-size:13px;border:1px solid #cbd5e1;background:#fff;border-radius:6px;cursor:pointer;">キャンセル</button></div>'+
      '</div>';
    document.body.appendChild(wrap);
    function done(v){ try{document.body.removeChild(wrap);}catch(e){} resolve(v); }
    wrap.querySelector('#_emNew').onclick=function(){done('new');};
    wrap.querySelector('#_emOver').onclick=function(){done('overwrite');};
    wrap.querySelector('#_emCancel').onclick=function(){done(null);};
    wrap.onclick=function(e){ if(e.target===wrap) done(null); };
  }
  // ② 保存本体（mode: 'overwrite'|'new'）
  //   new: setNameを入力→emp_setsに追加→cases.emp_set_idxを新indexに更新
  //   overwrite: emp_sets[idx]を上書き（従来挙動）
  // 読み込み後にDB上のセットが変わっていないか比較するための安定文字列化
  function _empStableStr(o){
    if(o==null) return '';
    try{ return Object.keys(o).filter(function(k){return k!=='cbState';}).sort().map(function(k){return k+'='+(o[k]==null?'':String(o[k]));}).join('|'); }
    catch(e){ return String(o); }
  }
  // ①: 上書き競合ダイアログ → Promise<'overwrite'|'new'|null>
  window.promptEmpConflict=function(){
    return new Promise(function(resolve){
      var wrap=document.createElement('div');
      wrap.style.cssText='position:fixed;inset:0;background:rgba(0,0,0,0.5);z-index:100001;display:flex;align-items:center;justify-content:center;';
      wrap.innerHTML=
        '<div style="background:#fff;border-radius:12px;max-width:480px;width:92%;padding:20px 22px;box-shadow:0 8px 30px rgba(0,0,0,0.3);font-family:sans-serif;box-sizing:border-box;">'+
          '<div style="font-size:15px;font-weight:bold;color:#b91c1c;margin-bottom:6px;">⚠️ 他の場所で変更されています</div>'+
          '<div style="font-size:12px;color:#475569;line-height:1.6;margin-bottom:16px;">この会社の雇用条件は、あなたが開いたあとに別の画面/担当者によって変更されています。このまま上書きすると相手の変更が消えます。</div>'+
          '<button id="_ecNew" style="display:block;width:100%;text-align:left;margin-bottom:8px;padding:11px 12px;border:1px solid #2563eb;background:#eff6ff;color:#1e3a8a;border-radius:8px;cursor:pointer;font-size:13px;line-height:1.5;">🆕 新しいセットとして保存（相手の変更を残す・推奨）</button>'+
          '<button id="_ecOver" style="display:block;width:100%;text-align:left;margin-bottom:14px;padding:11px 12px;border:1px solid #dc2626;background:#fef2f2;color:#b91c1c;border-radius:8px;cursor:pointer;font-size:13px;line-height:1.5;">⚠️ あなたの変更で上書き（相手の変更は消えます）</button>'+
          '<div style="text-align:right;"><button id="_ecCancel" style="padding:7px 16px;font-size:13px;border:1px solid #cbd5e1;background:#fff;border-radius:6px;cursor:pointer;">キャンセル</button></div>'+
        '</div>';
      document.body.appendChild(wrap);
      function done(v){ try{document.body.removeChild(wrap);}catch(e){} resolve(v); }
      wrap.querySelector('#_ecNew').onclick=function(){done('new');};
      wrap.querySelector('#_ecOver').onclick=function(){done('overwrite');};
      wrap.querySelector('#_ecCancel').onclick=function(){done(null);};
      wrap.onclick=function(e){ if(e.target===wrap) done(null); };
    });
  };
  // ===== ver.20261111.04: 訳は言語ごとにも保存する（_tr_<言語>）。別の言語の訳が入っている共通の訳の欄は上書きしない =====
  //   雇用条件セットの「〇〇En」は全言語で同じ欄のため、ベトナム語版で保存すると、インドネシア語版などにもベトナム語が出ていた。
  function _trDocLang(){ var m=(location.pathname.split('/').pop()||'').match(/_(en|vi|th|ne|my|km|ko|zh|id|si|mn|tl)\.html$/i); return m?m[1].toLowerCase():'id'; }
  function _trSplit(values, existing){
    try{
      var L=_trDocLang(), sc=window._scriptOf||function(){ return ''; }, latin=(L==='en'||L==='id');
      var out=Object.assign({}, values), tr=Object.assign({}, (existing&&existing['_tr_'+L])||{}), n=0;
      Object.keys(values).forEach(function(k){
        if(!/En$/.test(k) || k.charAt(0)==='_') return;
        var v=values[k];
        // ver.20261117.26: 訳の欄を消して保存したときは、言語ごとの控え（_tr_xx）からも消す（呼び戻すと控えの訳が戻っていたため）
        if(v!=null && String(v).trim()==='' && Object.prototype.hasOwnProperty.call(tr,k)){ delete tr[k]; n++; return; }
        if(v==null || String(v).trim()==='') return;
        tr[k]=v; n++;
        var old=existing ? existing[k] : '';
        if(old==null || String(old).trim()==='' || String(old)===String(v)) return;   // 空なら共通の欄にも入れる
        var os=sc(old), ns=sc(v);
        var oldIsMine = latin ? (os==='') : (os===L);
        if(!oldIsMine){ out[k]=old; }   // 共通の欄に別の言語の訳が入っているときは残す（この言語の訳は _tr_ に入る）
        else if(!latin && ns!==L && ns!==''){ out[k]=old; }
      });
      if(n) out['_tr_'+L]=tr;
      return out;
    }catch(e){ console.warn('[訳の言語ごとの保存]', e); return values; }
  }
  window._trSplit=_trSplit;
  // 読み込んだあと、この言語の訳（_tr_<言語>）があれば、共通の訳の代わりに入れる（手で直した欄はそのまま）
  function _trOverlay(){
    try{
      var es=window._empLoadedSet; if(!es) return; var L=_trDocLang(), tr=es['_tr_'+L]; if(!tr || typeof tr!=='object') return;
      var n=0;
      Object.keys(tr).forEach(function(k){
        var fk=k; try{ if(typeof dbKeyToForm==='function') fk=dbKeyToForm(k)||k; }catch(_e){}
        var el=document.getElementById('es_'+fk)||document.getElementById('es_'+k)||document.getElementById('f_'+k); if(!el) return;
        var cur=String(el.value==null?'':el.value), base=String(es[k]==null?'':es[k]), v=String(tr[k]==null?'':tr[k]);
        if(!v || cur===v) return;
        if(cur!=='' && cur!==base) return;   // 手で直した欄は変えない
        el.value=v; n++;
      });
      if(n){ if(typeof p==='function'){ try{ p(); }catch(e){} } try{ if(typeof window.snapshotEmpBaselineAuto==='function') window.snapshotEmpBaselineAuto(); else if(typeof window.snapshotEmpBaseline==='function') window.snapshotEmpBaseline(); }catch(e){} }
    }catch(e){ console.warn('[言語ごとの訳]', e); }
  }
  window._trOverlay=_trOverlay;
  window.addEventListener('message', function(e){ try{ if(e.data && e.data.type==='SELECT_CASE'){ setTimeout(_trOverlay, 2200); setTimeout(_trOverlay, 4500); } }catch(_e){} });
  window.saveEmpSetWithMode=async function(companyId,caseId,values,mode,curIdx,force){
    if(!companyId) throw new Error('会社IDが未解決です');
    var cos=await sb('companies?select=id,emp_sets&id=eq.'+companyId);
    var co=cos&&cos[0]; if(!co) throw new Error('会社が見つかりません');
    var empSets=co.emp_sets?JSON.parse(JSON.stringify(co.emp_sets)):[];
    // ver.20261023.04: 雇用条件セットが選ばれていないときは、1番目のセットに上書きしない（別の人のセットを書き換えてしまうため）
    var _unsel=(curIdx===''||curIdx==null||isNaN(parseInt(curIdx,10))||parseInt(curIdx,10)<0||(mode!=='new'&&!empSets[parseInt(curIdx,10)]));
    if(_unsel && mode!=='new'){
      if(!window.confirm('この案件は、雇用条件セットが選ばれていません。\n\n［OK］新しい雇用条件セットとして保存し、この案件に紐づけます\n［キャンセル］保存しません（上の「雇用条件セット」でこの人のセットを選んでから保存してください）')) return {saved:false};
      mode='new';
    }
    var idx=parseInt(curIdx||0)||0;
    if(mode==='new'){
      var defName='条件セット'+(empSets.length+1);
      var nm=(window._empSaveNew && window._empSaveNew.name) ? String(window._empSaveNew.name) : window.prompt('新しい雇用条件セットの名前を入力してください',defName);   // ver.20261116.06: 「賃金だけ変える」から来たときは名前を聞かない
      if(nm===null) return {saved:false};
      var newSet=Object.assign({},_trSplit(values, (curIdx!=null&&empSets[parseInt(curIdx,10)])||null),{setName:(nm||defName),_savedAt:new Date().toISOString(),_savedBy:_currentUserId()});
      empSets.push(newSet);
      var newIdx=empSets.length-1;
      var _rn=await sb('companies?id=eq.'+companyId+'&select=emp_sets',{method:'PATCH',headers:{'Prefer':'return=representation'},body:JSON.stringify({emp_sets:empSets})});
      if(!_rn||!_rn.length) throw new Error('保存に失敗しました（対象の会社が見つからないか、権限がありません）');
      if(_empStableStr((_rn[0].emp_sets||[])[newIdx]||{})!==_empStableStr(newSet)) throw new Error('保存後の確認で内容が一致しませんでした。もう一度お試しください');
      var _rc=await sb('cases?id=eq.'+caseId+'&select=emp_set_idx',{method:'PATCH',headers:{'Prefer':'return=representation'},body:JSON.stringify({emp_set_idx:String(newIdx)})});
      if(!_rc||!_rc.length) throw new Error('案件への紐付け保存に失敗しました');
      if(window._empCtx) window._empCtx.empSets=empSets;
      window._empLoadedSet=JSON.parse(JSON.stringify(newSet)); window._empLoadedIdx=newIdx;
      try{ await window._syncCaseContract(caseId); }catch(_cc){}   // ver.20261117.27: 契約期間は案件にも保存
      try{ window._histRecord({target:'emp_set', idx:newIdx, companyId:companyId, caseId:caseId, docKey:'1_6', before:{}, after:newSet, note:'新しいセット'}); }catch(_h){}   // ver.20261118.10
      try{ window._markSaved && window._markSaved({edited:false}); }catch(_ms){}
      return {saved:true,mode:'new',newIdx:newIdx,setName:(nm||defName),empSets:empSets};
    }else{
      // ①: 楽観ロック（読み込み後にDB上のセットが変わっていたら競合として返す）
      if(!force){
        var loaded=window._empLoadedSet;
        var idxMatch=(window._empLoadedIdx==null)||(parseInt(window._empLoadedIdx)===idx);
        if(loaded && typeof loaded==='object' && Object.keys(loaded).length && idxMatch
           && _empStableStr(empSets[idx]||{})!==_empStableStr(loaded)){
          return {saved:false, conflict:true, currentSet:(empSets[idx]||{})};
        }
      }
      while(empSets.length<=idx) empSets.push({setName:'条件'+(empSets.length+1)});
      var keepName=(empSets[idx]&&empSets[idx].setName)||'ヒアリング取込';
      var _histBefore=JSON.parse(JSON.stringify(empSets[idx]||{}));   // ver.20261118.10: 保存の履歴用
      Object.assign(empSets[idx],_trSplit(values, empSets[idx]),{setName:keepName,_savedAt:new Date().toISOString(),_savedBy:_currentUserId()});
      var _r2=await sb('companies?id=eq.'+companyId+'&select=emp_sets',{method:'PATCH',headers:{'Prefer':'return=representation'},body:JSON.stringify({emp_sets:empSets})});
      // ②: 読み戻し確認（0行更新やサイレント失敗・内容不一致を検知）
      if(!_r2||!_r2.length) throw new Error('保存に失敗しました（対象の会社が見つからないか、権限がありません）');
      if(_empStableStr((_r2[0].emp_sets||[])[idx]||{})!==_empStableStr(empSets[idx])) throw new Error('保存後の確認で内容が一致しませんでした。もう一度お試しください');
      if(window._empCtx) window._empCtx.empSets=empSets;
      window._empLoadedSet=JSON.parse(JSON.stringify(empSets[idx])); window._empLoadedIdx=idx;
      try{ await window._syncCaseContract(caseId); }catch(_cc){}   // ver.20261117.27: 契約期間は案件にも保存
      try{ window._histRecord({target:'emp_set', idx:idx, companyId:companyId, caseId:caseId, docKey:'1_6', before:_histBefore, after:empSets[idx]}); }catch(_h){}   // ver.20261118.10
      try{ window._markSaved && window._markSaved({edited:false}); }catch(_ms){}
      return {saved:true,mode:'overwrite',idx:idx,empSets:empSets};
    }
  };
})();

/* ③: 未保存のまま離脱するときに警告（読み込み後にユーザーが雇用条件を編集していたら）
   ※共有セットへの自動上書きは他案件を壊すため行わない。ここは「うっかり離脱で消える」防止。 */
(function(){
  window.addEventListener('beforeunload', function(e){
    try{
      if(typeof isEmpDirtyByForm==='function' && isEmpDirtyByForm()){
        e.preventDefault(); e.returnValue=''; return '';
      }
    }catch(_e){}
  });
})();

/* 休日の翻訳行用: 空なら空文字（プレースホルダを出さない） */
function fB(id){ try{ return (typeof v==='function' && String(v(id)||'').trim()) ? f(id) : ''; }catch(e){ return ''; } }
function fOr2B(){ try{ for(var i=0;i<arguments.length;i++){ if(String(v(arguments[i])||'').trim()) return f(arguments[i]); } }catch(e){} return ''; }

/* 印刷・PDF出力時は、空欄の目印（グレーのes.xxxラベル）を書類に出さない。
   画面では従来どおり表示され、どこが空欄か分かる。 */
(function(){
  try{
    var st=document.createElement('style');
    st.id='_phPrintStyle';
    st.textContent='@media print{ .doc [style*="color:#aaa"]{ display:none !important; } }';
    (document.head||document.documentElement).appendChild(st);
  }catch(_e){}
})();

/* ○で囲む選択（無・有 のように、どちらかに丸を付ける欄用）
   cbState に保存されるので、DB保存・再読込・印刷でも選択が残る。
   使い方: ${cir('無','renewLimit','none',true)}・${cir('有','renewLimit','yes')} */
function cir(text, groupId, value, defOn){
  var cur = (window.cbState && window.cbState[groupId] !== undefined) ? window.cbState[groupId] : (defOn ? value : '');
  var on = (cur === value);
  var st = 'display:inline-block;padding:0 5px;cursor:pointer;'
         + (on ? 'border:1px solid #333;border-radius:999px;' : 'border:1px solid transparent;border-radius:999px;');
  return '<span class="cb-click" data-cirgrp="' + groupId + '" data-cirval="' + value + '" onclick="toggleCir(\'' + groupId + '\',\'' + value + '\')" style="' + st + '">' + text + '</span>';
}
function toggleCir(groupId, value){
  if(!window.cbState) window.cbState = {};
  window.cbState[groupId] = (window.cbState[groupId] === value) ? '' : value;
  document.querySelectorAll('[data-cirgrp="' + groupId + '"]').forEach(function(el){
    var on = (el.getAttribute('data-cirval') === window.cbState[groupId]);
    el.style.border = on ? '1px solid #333' : '1px solid transparent';
  });
  // onchange相当：クリック直後にこの選択だけをDBへ自動保存（フォーム全体は保存しない）
  _cirAutoSave(groupId, window.cbState[groupId]);
}
/* 丸の選択だけをピンポイントでDB保存する。
   雇用条件は会社共有のため、フォーム全体を自動保存すると他の申請者の条件まで書き換わる。
   ここではDB側で該当箇所のみを書き換えるRPCを使い、影響範囲を最小にしている。 */
var _cirSaveTimer = null;
function _cirAutoSave(groupId, value){
  if(_cirSaveTimer) clearTimeout(_cirSaveTimer);
  _cirSaveTimer = setTimeout(function(){
    (async function(){
      try{
        var ctx = window._empCtx;
        var idx = window._empLoadedIdx;
        if(ctx && ctx.companyId && idx !== null && idx !== undefined && idx !== '' && parseInt(idx,10) < 0){   // ver.20261023.04: 雇用条件セットが未選択(-1)なら保存しない
          showToast('ℹ️ 雇用条件セットが選ばれていないため保存していません（上の「雇用条件セット」で選んでください）');
          return;
        }
        if(!ctx || !ctx.companyId || idx === null || idx === undefined || idx === ''){
          showToast('ℹ️ 案件が未選択のため保存していません（DB保存を押してください）');
          return;
        }
        var i = parseInt(idx) || 0;
        await sb('rpc/set_empset_cbstate', {method:'POST', body: JSON.stringify({
          p_company_id: ctx.companyId, p_idx: i, p_key: groupId, p_value: String(value == null ? '' : value)
        })});
        var r = await sb('companies?select=emp_sets&id=eq.' + ctx.companyId);
        var set = r && r[0] && r[0].emp_sets && r[0].emp_sets[i];
        var got = (set && set.cbState && set.cbState[groupId]) || '';
        if(String(got) !== String(value == null ? '' : value)) throw new Error('保存後の確認が一致しません');
        if(window._empLoadedSet){
          window._empLoadedSet.cbState = Object.assign({}, window._empLoadedSet.cbState || {});
          window._empLoadedSet.cbState[groupId] = value;
        }
        if(ctx.empSets && ctx.empSets[i]){
          ctx.empSets[i].cbState = Object.assign({}, ctx.empSets[i].cbState || {});
          ctx.empSets[i].cbState[groupId] = value;
        }
        showToast('💾 保存しました');
      }catch(e){
        showToast('⚠️ 保存に失敗しました: ' + (e && e.message ? e.message : e));
      }
    })();
  }, 400);
}

/* 再読み込み時、ブラウザが入力欄の値を復元してもプレビューは更新されない
   （値の復元では入力イベントが発生しないため）。読み込み完了後と、
   戻る/進むでの復帰時に、値が入っていればプレビューを描き直す。 */
(function(){
  function _redrawIfRestored(){
    try{
      if(typeof p!=='function') return;
      if(typeof _editMode!=='undefined' && _editMode) return;   // 直接編集中は触らない
      var has=false;
      var els=document.querySelectorAll('input[id^="es_"],textarea[id^="es_"],input[id^="f_"],textarea[id^="f_"]');
      for(var i=0;i<els.length;i++){ if(String(els[i].value||'').trim()){ has=true; break; } }
      if(has) p();
    }catch(_e){}
  }
  window.addEventListener('load', function(){ setTimeout(_redrawIfRestored, 0); });
  window.addEventListener('pageshow', function(e){ if(e.persisted) setTimeout(_redrawIfRestored, 0); });
})();

/* 休日日数の妥当性チェック（PDFのAI読取ミス対策）
   「週当たり休日数」に労働時間(例39.8)や年間休日(例77)が誤って入るケースが実在するため、
   ありえない値は書類に出さない。週は7日、月は31日が上限。
   数値でない記述（「シフトによる」等）はそのまま通す。 */
function _holidayDaysOK(val, max){
  var s = String(val == null ? '' : val).trim();
  if(!s) return false;
  if(!/^[0-9]+(\.[0-9]+)?$/.test(s)) return true;   // 数値以外の記述は判定しない
  var n = parseFloat(s);
  return n > 0 && n <= max;
}
function isWeeklyHolidayOK(id){ return _holidayDaysOK(v(id), 7); }
function isMonthlyHolidayOK(id){ return _holidayDaysOK(v(id), 31); }

// ===== ver.20260729.02: 代表者プルダウン（rep2/rep3対応） =====
// 会社マスタに代表者②③が登録されている場合、書類右上にプルダウンを出してどの代表者名で出すか選べる。
// 1人だけの会社は非表示（従来どおり代表者①を自動適用）。選択は localStorage（書類×会社ごと）に保存・復元。
function getRepList(co){
  var list=[];
  [['','①'],['2','②'],['3','③']].forEach(function(p){
    var nm=co['rep'+p[0]+'_name'];
    if(nm) list.push({ no:(p[0]||'1'), label:'代表者'+p[1]+'：'+nm,
      name:nm, title:co['rep'+p[0]+'_title']||'', nameEn:co['rep'+p[0]+'_name_en']||'', titleEn:co['rep'+p[0]+'_title_en']||'' });
  });
  return list;
}
// ver.20261118.03: 書類によっては「事業所ごとの署名者」を自動で選ぶ（いまは 1-5号＝雇用契約書だけ。1-6号などは今までどおり代表者①）
//   代表者②③の役職が「三郷事業所　所長」のように場所＋事業所/営業所/支店/工場…で始まっていれば、その場所（三郷）が
//   雇用条件セット名・案件名に入っている案件ではその人を出す。どれにも入っていなければ代表者①
var REP_PLACE_DOCS=['1_5'];
var REP_PLACE_RE=/^[\s　]*(.+?)(事業所|営業所|支店|支社|工場|センター|店)/;
function _repNz(x){ return String(x==null?'':x).replace(/[\s　]/g,''); }
function _repPlaceOf(title){ var m=REP_PLACE_RE.exec(String(title||'')); return m ? _repNz(m[1]) : ''; }
function _repAutoPick(co, ctx){   // 戻り値：'' ＝事業所の署名者が登録されていない（今までどおり）／それ以外＝選ぶ代表者の番号
  var list=getRepList(co), hasPlace=false, hit=null, c=_repNz(ctx);
  list.forEach(function(r){ if(r.no==='1') return; var pl=_repPlaceOf(r.title); if(!pl) return; hasPlace=true; if(!hit && c.indexOf(pl)!==-1) hit=r; });
  return hasPlace ? (hit ? hit.no : '1') : '';
}
// ver.20261118.04: 代表者の欄に入れる。以前は loadCaseToForm の中だけにある setValMulti を呼んでいて
//   「setValMulti is not defined」で止まり、代表者②③を選んでも何も変わらなかった（プルダウンも出ていなかった）
function _repSetVal(ids, val){
  var list=Array.isArray(ids)?ids:[ids], isEmpty=(val===undefined||val===null||String(val)===''), done=false;
  for(var i=0;i<list.length;i++){
    try{ if(!isEmpty && window._fieldData) window._fieldData[list[i]]=val; }catch(_e){}
    if(done) continue;
    var el=document.getElementById(list[i]);
    if(el){ el.value=isEmpty?'':val; done=true; }
  }
}
function applyRepSelect(no){
  var co=window._ofusaRepCo, es=window._ofusaRepEs||{};
  if(!co) return;
  var list=getRepList(co);
  var pick=null;
  for(var i=0;i<list.length;i++){ if(list[i].no===String(no)){ pick=list[i]; break; } }
  if(!pick) pick=list[0]||{name:co.rep_name||'',title:co.rep_title||'',nameEn:co.rep_name_en||'',titleEn:co.rep_title_en||''};
  // ✏️直接編集(es)で手動上書きされている項目は尊重する
  //   ver.20261118.03: ただし雇用条件セットの代表者名が代表者①の写しのときは、②③を選んだら②③を出す（①の写しは手直しではないため）
  if(pick.no && pick.no!=='1' && es.repName && _repNz(es.repName)===_repNz(co.rep_name)) es={};
  _repSetVal(['es_repName','f_repName'], es.repName || pick.name);
  _repSetVal(['es_repTitle','f_repTitle'], es.repTitle || pick.title);
  _repSetVal(['es_repNameEn','f_repNameEn'], es.repNameEn || pick.nameEn);
  _repSetVal(['es_repTitleEn','f_repTitleEn'], es.repTitleEn || pick.titleEn);
}
function renderRepSelect(co, es, opt){
  opt=opt||{};
  window._ofusaRepCo=co; window._ofusaRepEs=es||{};
  var list=getRepList(co);
  var docKey=window.OFUSA_DOC_KEY || location.pathname.split('/').pop().replace(/\.html.*$/,'');
  var lsKey='ofusa_repsel_'+docKey+'_'+(co.id||'');
  var old=document.getElementById('ofusaRepSelectBar');
  if(list.length<2){ if(old) old.remove(); return; } // 1人以下 → プルダウン非表示（①が自動適用済み）
  var saved=localStorage.getItem(lsKey)||'1';
  if(!list.some(function(x){return x.no===saved;})) saved='1';
  // ver.20261118.03: 1-5号は事業所で自動（覚えている選択より先）。事業所の署名者が無い会社は今までどおり
  var _auto=''; try{ if(REP_PLACE_DOCS.indexOf(String(opt.docKey||docKey).replace(/_(en|km|ko|mn|my|ne|si|th|tl|vi|zh|id)$/,''))!==-1) _auto=_repAutoPick(co, opt.ctx||''); }catch(_ra){}
  if(_auto) saved=_auto;
  applyRepSelect(saved);
  var bar=old;
  if(!bar){
    bar=document.createElement('div');
    bar.id='ofusaRepSelectBar';
    // ver.20261120.01: 上のバー（ボタンの左）に入れる。前は画面の右上に浮かせていて、［印刷・PDF］の▾（1-5＋1-6まとめ印刷など）を隠していた
    var _ab=document.querySelector('.app-bar'), _bb=_ab&&_ab.querySelector('.bar-btns');
    if(_ab && _bb){
      bar.style.cssText='flex:0 1 auto;min-width:0;display:inline-flex;align-items:center;gap:4px;white-space:nowrap;overflow:hidden;background:#eff6ff;border:1px solid #93c5fd;border-radius:7px;padding:3px 8px;font-size:11.5px;color:#1e40af;margin:0 6px 0 auto;';
      _ab.insertBefore(bar, _bb);
    } else {
      bar.style.cssText='position:fixed;bottom:8px;left:8px;z-index:9999;background:#eff6ff;border:1.5px solid #93c5fd;border-radius:8px;padding:6px 10px;font-size:12px;color:#1e40af;box-shadow:0 4px 12px rgba(0,0,0,.15);';
      document.body.appendChild(bar);
    }
    var st=document.createElement('style');
    st.textContent='@media print{#ofusaRepSelectBar{display:none!important;}}';
    document.head.appendChild(st);
  }
  bar.innerHTML='👤 代表者: <select onchange="localStorage.setItem(\''+lsKey+'\',this.value);applyRepSelect(this.value);if(typeof p===\'function\')p();" style="font-size:11.5px;padding:1px 4px;border:1px solid #93c5fd;border-radius:5px;background:white;max-width:170px;">'
    + list.map(function(x){ return '<option value="'+x.no+'"'+(x.no===saved?' selected':'')+'>'+x.label.replace(/</g,'&lt;')+'</option>'; }).join('')
    + '</select>'
    + (_auto?'<span style="margin-left:4px;font-size:10.5px;" title="代表者②③の役職の場所（例：三郷事業所）が、雇用条件セット名・案件名に入っているかで選んでいます">（事業所から自動）</span>':'');
}
// ===== /代表者プルダウン =====

/* ===== マスター（テンプレ座標）編集：端末ゲート＆書き出し ver.20260806.02 =====
   位置調整ツールは「この端末に印がある人（＝あなた）だけ」表示する。
   印の付与/解除: URLに ?master=on / ?master=off（Saysay外で一度開けばOK。
   Saysayのiframeは同一オリジンなのでlocalStorageが共有され、Saysay内でもボタンが出る）。
   書き出し: 現在適用中(ドラッグ後)の .av 座標をそのまま絶対mmとして出力し、
   Claudeがソースへ焼き込む→全案件共通テンプレ位置になる。 */
function ofusaMasterGate(){
  try{
    var qs=new URLSearchParams(location.search);
    if(qs.get('master')==='on'){ try{localStorage.setItem('ofusaMasterEdit','1');}catch(_){}
      if(typeof showToast==='function') showToast('🔑 マスター編集モードON（この端末のみ）'); }
    if(qs.get('master')==='off'){ try{localStorage.removeItem('ofusaMasterEdit');}catch(_){}
      if(typeof showToast==='function') showToast('マスター編集モードOFF'); }
  }catch(_e){}
  var on=false; try{ on=localStorage.getItem('ofusaMasterEdit')==='1'; }catch(_){}
  var b=document.getElementById('adjModeBtn'); if(b) b.style.display=on?'':'none';
  var x=document.getElementById('tplExportBtn'); if(x) x.style.display=on?'':'none';
  return on;
}
window.ofusaMasterGate=ofusaMasterGate;
window._isMasterEdit=function(){ try{ return localStorage.getItem('ofusaMasterEdit')==='1'; }catch(_){ return false; } };

window.ofusaExportTplCoords=function(docKey){
  var store=document.getElementById('f__adjust');
  var A={}; try{ A=JSON.parse((store&&store.value)||'{}'); }catch(_){}
  var keys=Object.keys(A);
  if(!keys.length){ alert('調整された欄がありません。\n「🔧位置調整」でドラッグしてから書き出してください。'); return; }
  var out={_doc:docKey||'', fields:{}};
  keys.forEach(function(k){
    var el=document.querySelector('.doc .av[data-f="'+k+'"]');
    if(!el){ out.fields[k]={note:'element-not-found', d:A[k]}; return; }
    var L=parseFloat(el.style.left), T=parseFloat(el.style.top), S=parseFloat(el.style.fontSize);
    var o={ d:A[k] };
    if(!isNaN(L)) o.left=+L.toFixed(2);
    if(!isNaN(T)) o.top=+T.toFixed(2);
    if(!isNaN(S)) o.fs=+S.toFixed(1);
    // ver.20260808.08: 寄せ方を出力（元と違う場合のみ）
    var _cur = el.getAttribute('data-align') || (/translateX\(-50%\)/.test(el.style.transform||'') ? 'center' : 'left');
    var _base = el.dataset.ba || 'center';
    if(_cur !== _base) o.align = _cur;
    out.fields[k]=o;
  });
  var txt=JSON.stringify(out,null,2);
  var ov=document.createElement('div');
  ov.style.cssText='position:fixed;inset:0;background:rgba(0,0,0,.55);z-index:99999;display:flex;align-items:center;justify-content:center;';
  var box=document.createElement('div');
  box.style.cssText='background:#fff;max-width:680px;width:92%;max-height:82vh;overflow:auto;border-radius:12px;padding:18px;font-family:sans-serif;';
  var h=document.createElement('div'); h.style.cssText='font-weight:800;font-size:15px;margin-bottom:8px;'; h.textContent='📐 テンプレ座標の書き出し';
  var p=document.createElement('div'); p.style.cssText='font-size:12.5px;color:#444;margin-bottom:10px;line-height:1.6;';
  p.textContent='この内容をコピーして Claude に貼り付けてください。ソース座標へ焼き込み→全案件共通のテンプレ位置に反映します。';
  var ta=document.createElement('textarea'); ta.readOnly=true;
  ta.style.cssText='width:100%;height:320px;font-family:monospace;font-size:12px;padding:8px;border:1px solid #cbd5e1;border-radius:8px;box-sizing:border-box;';
  ta.value=txt;
  var row=document.createElement('div'); row.style.cssText='margin-top:10px;display:flex;gap:8px;justify-content:flex-end;';
  var cp=document.createElement('button'); cp.textContent='コピー'; cp.style.cssText='padding:6px 14px;background:#16a34a;color:#fff;border:none;border-radius:8px;cursor:pointer;';
  var cl=document.createElement('button'); cl.textContent='閉じる'; cl.style.cssText='padding:6px 14px;background:#64748b;color:#fff;border:none;border-radius:8px;cursor:pointer;';
  cp.onclick=function(){ ta.select(); try{ navigator.clipboard.writeText(txt); }catch(_){ try{document.execCommand('copy');}catch(__){} } cp.textContent='コピーしました'; };
  cl.onclick=function(){ ov.remove(); };
  ov.onclick=function(e){ if(e.target===ov) ov.remove(); };
  row.appendChild(cp); row.appendChild(cl);
  box.appendChild(h); box.appendChild(p); box.appendChild(ta); box.appendChild(row);
  ov.appendChild(box); document.body.appendChild(ov); ta.select();
};

if(document.readyState!=='loading') ofusaMasterGate();
else document.addEventListener('DOMContentLoaded', ofusaMasterGate);
/* ===== /マスター編集ゲート＆書き出し ===== */

/* ver.20261223.01: 書類の題の「（○○語版）」を、いま開いている言語に合わせる。
 *   これまでは言語版ファイルの差し替え表で題名を直していたため、本体のバージョンを上げると
 *   ミャンマー語版なのに題名だけ「（インドネシア語版）」のまま、ということが起きていた。 */
(function(){
  var _TN={id:'インドネシア語',en:'英語',vi:'ベトナム語',th:'タイ語',ne:'ネパール語',my:'ミャンマー語',km:'クメール語',ko:'韓国語',zh:'中国語',si:'シンハラ語',mn:'モンゴル語',tl:'タガログ語'};
  function _fixTitle(){
    try{
      var el=document.getElementById('docTitle'); if(!el) return;
      var m=(location.pathname.split('/').pop()||'').match(/_(en|vi|th|ne|my|km|ko|zh|id|si|mn|tl)\.html$/i);
      var n=_TN[m?m[1].toLowerCase():'id']; if(!n) return;
      var t=String(el.textContent||''); if(!/（[^（）]*語版/.test(t)) return;
      var nt=t.replace(/（[^（）]*語版/, '（'+n+'版');
      if(nt!==t) el.textContent=nt;
    }catch(e){}
  }
  if(document.readyState==='loading') document.addEventListener('DOMContentLoaded',_fixTitle); else setTimeout(_fixTitle,0);
  setTimeout(_fixTitle,1500);
})();

/* ===== ver.20260831.03: 共通翻訳機能（全書類） =====
 * 翻訳欄（ID末尾 "En" で、対応する日本語欄が存在するもの）の横に 🌐 を出し、
 * 押した欄だけをこの書類の言語に翻訳する（一括翻訳・自動翻訳はしない）。
 * ver.20260831.03: 案シスの「AI翻訳」と同じ方式に統一。
 * ver.20261221.03: ブラウザにはAIの鍵を置かない。いつもサーバーのAI（translate-fields）で訳す。
 * ver.20261223.01: 国旗で言語を変えたとき、前の言語の訳が残らないようにした。
 * ver.20261223.02: 訳し直せなかった欄（ログインが切れているときなど）は空にせず、元の文字に戻してオレンジの枠を付ける。
 * ver.20261223.03: 全言語で見分けられるようにした。①インドネシア語・英語・タガログ語はよく出る言葉で見分ける／
 *   ②みんなで共有している訳（tr_dict）からも何語か引く／③担当者名の欄は訳さない／④金額の「円」などで日本語と誤判定しない。
 *   ①ベトナム語を見つける字を増やす（Ngay・thang・Co など）／②ミャンマー語などはその言語の文字が無ければ別の言語とみなす／
 *   ③ほかの言語の訳として保存ずみの文字列は別の言語とみなす（ラテン文字どうしでも分かる）／④入れ直しはこのセットのこの言語の訳を先に使う。
 * 翻訳結果は入力欄に入るだけなので、各書類の 💾DB保存 で従来どおり保存される。
 */
(function(){
  function _docLang(){
    try{
      var m = (location.pathname.split('/').pop()||'').match(/_(en|vi|th|ne|my|km|ko|zh|id|si|mn|tl)\.html$/i);
      if(m) return m[1].toLowerCase();
    }catch(e){}
    return 'id'; // 無印ファイル（1_6.html 等）はインドネシア語版
  }
  var LANG_JA = {id:'インドネシア語',en:'英語',vi:'ベトナム語',th:'タイ語',ne:'ネパール語',my:'ミャンマー語',km:'クメール語',ko:'韓国語',zh:'中国語',si:'シンハラ語',mn:'モンゴル語',tl:'タガログ語'};
  var LANG_EN = {id:'Indonesian',en:'English',vi:'Vietnamese',th:'Thai',ne:'Nepali',my:'Burmese (Myanmar)',km:'Khmer',ko:'Korean',zh:'Simplified Chinese',si:'Sinhala',mn:'Mongolian (Cyrillic)',tl:'Tagalog (Filipino)'};
  // ver.20261005.01: 訳語固定の用語集（AI翻訳のゆれ防止）。
  //   日本語欄が用語と完全一致 → APIを使わずこの訳語で確定。
  //   文中に含まれる場合 → プロンプトに対訳指示として渡す。
  //   ※長い語を先に並べること（外食業全般 を 外食業 より先に）
  var GLOSS = {
    th: [
      ['外食業全般','อุตสาหกรรมร้านอาหารทั่วไป'],
      ['外食業','อุตสาหกรรมการบริการอาหาร'],
      ['身体介護等','งานบริบาล'],
      ['介護分野','การบริบาล'],
      ['介護','การบริบาล'],
      ['みなし残業','ค่าล่วงเวลาแบบเหมาจ่าย'],
      ['末','วันสุดท้าย']
    ]
  };
  function _apiKey(){
    // ver.20261221.03: AIの鍵はブラウザに置かない（中-30）。端末に残っている 'server' は案シスの目印で、鍵ではないので使わない → いつもサーバーのAIで訳す
    return '';
  }
  // ver.20261116.12: APIキーが無い人でも、ログインしていればサーバーのAIで訳せる（Supabase translate-fields）
  function _aiAvail(key){ try{ return !!key || (typeof _sbToken==='function' && typeof _sbUserTokOk==='function' && _sbUserTokOk(_sbToken())); }catch(e){ return !!key; } }
  async function _srvTranslate(texts, lang, gl, addrs){
    var tok=_sbToken(); if(!_sbUserTokOk(tok)) throw new Error('ログインが切れています。案シスで開き直してください');
    var out=new Array(texts.length).fill('');
    for(var k=0;k<texts.length;k+=30){
      var items=[]; for(var i=k;i<Math.min(k+30,texts.length);i++){ if(String(texts[i]||'').trim()) items.push({key:String(i), text:String(texts[i]), addr:!!(addrs&&addrs[i])}); }
      if(!items.length) continue;
      var r=await fetch(SB_URL+'/functions/v1/translate-fields',{method:'POST',headers:{'apikey':SB_KEY,'Authorization':'Bearer '+tok,'Content-Type':'application/json'},body:JSON.stringify({lang:lang,items:items,glossary:(gl||[]).slice(0,200)})});
      var j={}; try{ j=await r.json(); }catch(_e){}
      if(!r.ok) throw new Error((j&&j.message)||('翻訳サーバー '+r.status));
      (j.items||[]).forEach(function(it){ var n=parseInt(it.key,10); if(!isNaN(n)) out[n]=String(it.translation||'').trim(); });
    }
    return out;
  }
  window._aiAvail=_aiAvail; window._srvTranslate=_srvTranslate;
  // ver.20260831.04: 住所欄かどうか（ID・ラベル文言から判定）
  function _isAddr(el){
    try{
      var id=(el.id||'').toLowerCase();
      if(/addr|address|jusho/.test(id)) return true;
      var fg=el.closest('.fg'), lb=fg&&fg.querySelector('label');
      if(lb && /住所|所在地/.test(lb.textContent||'')) return true;
    }catch(e){}
    return false;
  }
  function _pairs(){
    var out=[];
    document.querySelectorAll('input[id$="En"],textarea[id$="En"]').forEach(function(en){
      var ja = document.getElementById(en.id.slice(0,-2));
      if(!ja || ja.tagName==='SELECT') return;
      // ver.20261112.13: 会社名・所在地・代表者名（ローマ字）は案シスの英語のまま使うので、言語ごとの翻訳・言語ちがいの直しの対象にしない
      if(/^(es|f)_(orgName|orgAddress|orgTel|repName)En$/.test(en.id)) return;
      out.push({en:en, ja:ja});
    });
    return out;
  }
  // ver.20261106.05: 翻訳APIの呼び出し（1欄ずつの🌐と、まとめて翻訳の両方で使う）
  /* ver.20261126.03: AIの答えから文字列の配列を取り出す。前後に説明が付いた・配列が2つ並んだ・最後が欠けた、でも読める所を使う
       want：欲しい件数（その件数の配列を優先）。どうしても読めないときは空の配列（止めない） */
  function _ofJsonArr(text, want){
    var t=String(text||'').replace(/```(?:json)?/gi,'').trim();
    try{ var a0=JSON.parse(t); if(Array.isArray(a0)) return a0; }catch(_e){}
    var cands=[], i=0;
    while(i<t.length){
      var st=t.indexOf('[',i); if(st<0) break;
      var dep=0, inS=false, esc=false, end=-1;
      for(var k=st;k<t.length;k++){ var ch=t[k];
        if(inS){ if(esc) esc=false; else if(ch==='\\') esc=true; else if(ch==='"') inS=false; continue; }
        if(ch==='"') inS=true; else if(ch==='[') dep++; else if(ch===']'){ dep--; if(dep===0){ end=k; break; } } }
      if(end<0){ // 最後が欠けている：閉じて読んでみる
        var rest=t.slice(st).replace(/\s+$/,''), vs=[rest+']', rest.replace(/,\s*$/,'')+']', rest.replace(/,?\s*"[^"]*$/,'')+']'];
        for(var v=0;v<vs.length;v++){ try{ var a1=JSON.parse(vs[v]); if(Array.isArray(a1)){ cands.push(a1); break; } }catch(_e){} }
        break; }
      try{ var a2=JSON.parse(t.slice(st,end+1)); if(Array.isArray(a2)) cands.push(a2); }catch(_e){}
      i=end+1;
    }
    if(!cands.length) return [];
    if(want){ for(var c=0;c<cands.length;c++){ if(cands[c].length===want) return cands[c]; } }
    cands.sort(function(x,y){ return y.length-x.length; });
    return cands[0];
  }
  window._ofJsonArr=_ofJsonArr;
  // ver.20261224.03: どの言語版でも「英語」で書く欄（2026/12/24 ユーザー指示「ここは英語でいいよ、会社の住所・名前・代表者名と役職も」）。
  //   会社名・所在地／事業所名・所在地／代表者名・代表者役職／相談窓口・待遇相違窓口の部署名。
  //   1-6号などの訳の行の中でも、ここだけは申請人の言語に訳さず英語でそろえる。
  //   ver.20261224.04: 1-6号・1-5号だけでなく、1-16号・1-17号・重要事項事前説明書など
  //   ほかの様式の同じ欄（所属機関・登録支援機関・支援責任者・作成責任者・事業所の都道府県/市区町村）も同じ基準にそろえた。
  var _EN_FIX=/^(es_|f_)?(orgName|orgAddress|officeName|officeAddress|officePref|officeCity|subOfficeName|subOfficeAddress|dispatchOfficeName|dispatchOfficeAddress|coName|coAddress|coMgrName|coMgrTitle|coAuthorName|soName|soAddress|soOfficeAddress|soRepName|soRep|soTitle|company|author|authorTitle|repName|repTitle|contactDept|diffContactDept|contactPerson|diffContactPerson|applicantName)En$/;
  window._EN_FIX=_EN_FIX;
  async function _callTranslate(pairs, lang, key, gl){
    // ver.20261116.01: 1-6号の事業所名・所在地は、どの言語版でも英語で書く（案シスの会社名・住所の英語と同じ扱い）
    // ver.20261224.02: 代表者役職も同じ。署名欄は「機関名・代表者役職・代表者氏名」を英語でそろえる
    // ver.20261224.03: 会社名・所在地・代表者名・窓口の部署名も同じ扱いにし、_EN_FIX に1か所でまとめた
    if(lang!=='en' && pairs.some(function(x){ return x && x.en && _EN_FIX.test(x.en.id); })){
      var _isE=function(x){ return !!(x && x.en && _EN_FIX.test(x.en.id)); };
      var _e=pairs.filter(_isE), _o=pairs.filter(function(x){ return !_isE(x); });
      var _re=_e.length? await _callTranslate(_e,'en',key,[]) : [], _ro=_o.length? await _callTranslate(_o,lang,key,gl) : [];
      var _ie=0,_io=0; return pairs.map(function(x){ return _isE(x) ? (_re[_ie++]||'') : (_ro[_io++]||''); });
    }
    // ver.20261221.03: いつもサーバーのAI（translate-fields）で訳す。住所は日本郵便のデータの読みを見て訳す
    return await _srvTranslate(pairs.map(function(p){ return String(p.ja.value||''); }), lang, gl, pairs.map(function(p){ return _isAddr(p.ja)||_isAddr(p.en); }));
  }
  window.translateEmptyFields = async function(onlyKey){
    var lang=_docLang(), key=_apiKey();
    if(!_aiAvail(key)){   // ver.20261116.12: キーが無くてもログイン中ならサーバーで訳す
      if(typeof showToast==='function') showToast('⚠️ ログインが切れています。案シスで開き直してください');
      else alert('ログインが切れています。案シスで開き直してください。');
      return;
    }
    var pairs=_pairs().filter(function(p){
      if(onlyKey && p.en.id!==onlyKey) return false;
      return String(p.ja.value||'').trim()!=='';
    });
    if(!pairs.length){ if(typeof showToast==='function') showToast('日本語欄が空のため翻訳できません'); return; }
    // ver.20261005.01: 用語集と完全一致する欄はAPIを使わず確定
    var gl = GLOSS[lang]||[];
    if(gl.length){
      var rest=[], hitN=0;
      pairs.forEach(function(pr2){
        var jv=String(pr2.ja.value||'').replace(/[\s　]/g,'');
        var tr='';
        for(var gi=0;gi<gl.length;gi++){ if(gl[gi][0]===jv){ tr=gl[gi][1]; break; } }
        if(tr){ pr2.en.value=tr; hitN++; pr2.en.style.background='#fef9c3'; setTimeout(function(){ pr2.en.style.background=''; },2500); }
        else rest.push(pr2);
      });
      if(hitN && typeof p==='function'){ try{ p(); }catch(e){} }
      if(!rest.length){
        if(typeof showToast==='function') showToast('🌐 '+(LANG_JA[lang]||lang)+'に翻訳しました（内容を確認してDB保存してください）');
        return;
      }
      pairs=rest;
    }
    var el0 = onlyKey ? document.getElementById(onlyKey) : null;
    var mini = el0 && el0.nextElementSibling && el0.nextElementSibling.classList.contains('tr-mini') ? el0.nextElementSibling : null;
    if(mini){ mini.disabled=true; mini.textContent='…'; }
    try{
      var arr = await _callTranslate(pairs, lang, key, gl);
      var n=0;
      pairs.forEach(function(p,i){
        var t=String(arr[i]||'').trim();
        if(t){ p.en.value=t; n++; p.en.style.background='#fef9c3'; setTimeout(function(){ p.en.style.background=''; },2500); }
      });
      if(typeof p==='function'){ try{ p(); }catch(e){} }
      if(typeof showToast==='function') showToast('🌐 '+(LANG_JA[lang]||lang)+'に翻訳しました（内容を確認してDB保存してください）');
    }catch(e){
      if(typeof showToast==='function') showToast('⚠️ 翻訳エラー: '+e.message); else alert('翻訳エラー: '+e.message);
    }finally{
      if(mini){ mini.disabled=false; mini.textContent='🌐'; }
    }
  };
  // ===== ver.20261106.05: 訳が空いている欄をまとめて翻訳（確認してから入れる） =====
  //   日本語があって訳が空の欄だけを集めて訳し、一覧で確認・手直ししてから、チェックした欄だけに入れる。
  //   すでに訳が入っている欄は対象外（上書きしない）。勝手には入れない。
  function _fieldLabel(el){
    try{ var fg=el.closest('.fg'), lb=fg&&fg.querySelector('label'); if(lb){ var c=lb.cloneNode(true); c.querySelectorAll('.fid,button').forEach(function(x){x.remove();}); var t=(c.textContent||'').replace(/\s+/g,' ').trim(); if(t) return t; } }catch(e){}
    return el.id;
  }
  function _emptyPairs(){
    return _pairs().filter(function(p){ var j=String(p.ja.value||'').trim(); return j!=='' && String(p.en.value||'').trim()==='' && !/^[\d,.\s円¥％%]+$/.test(j.normalize('NFKC')); });   // ver.20261111.06: 数字だけの欄は訳がいらない
  }
  // ver.20261111.06: 1-6号の手当の金額が「実費」などの文字のとき、訳を自動で入れる
  var _AMT_WORD={
    '実費':{id:'Biaya aktual',en:'Actual cost',vi:'Chi phí thực tế',km:'ថ្លៃចំណាយជាក់ស្តែង',my:'အမှန်တကယ် ကုန်ကျစရိတ်',ne:'वास्तविक खर्च',th:'ตามที่จ่ายจริง',zh:'实际费用',ko:'실비',si:'සත්‍ය වියදම',mn:'Бодит зардал',tl:'Aktwal na gastos'},
    '実費支給':{id:'Dibayar sesuai biaya aktual',en:'Paid at actual cost',vi:'Chi trả theo chi phí thực tế',km:'ផ្តល់ជូនតាមថ្លៃចំណាយជាក់ស្តែង',my:'အမှန်တကယ် ကုန်ကျစရိတ်အတိုင်း ပေးသည်',ne:'वास्तविक खर्च अनुसार भुक्तानी',th:'จ่ายตามที่จ่ายจริง',zh:'按实际费用支付',ko:'실비 지급',si:'සත්‍ය වියදම අනුව ගෙවනු ලැබේ',mn:'Бодит зардлаар олгоно',tl:'Ibibigay ayon sa aktwal na gastos'},
    '全額支給':{id:'Dibayar penuh',en:'Paid in full',vi:'Chi trả toàn bộ',km:'ផ្តល់ជូនទាំងស្រុង',my:'အပြည့်အဝ ပေးသည်',ne:'पूरा भुक्तानी',th:'จ่ายเต็มจำนวน',zh:'全额支付',ko:'전액 지급',si:'සම්පූර්ණයෙන්ම ගෙවනු ලැබේ',mn:'Бүрэн олгоно',tl:'Ibibigay nang buo'}
  };
  function _amtWordFill(){
    try{
      var L=_docLang();
      for(var i=1;i<=6;i++){
        var j=document.getElementById('es_a'+i+'Amt')||document.getElementById('f_allowance'+i+'Amount'), e=document.getElementById('es_a'+i+'AmtEn')||document.getElementById('f_allowance'+i+'AmountEn'); if(!j||!e) continue;   // 1-6号（es_a）と重説（f_allowance）
        if(String(e.value||'').trim() && e.dataset.autofill!=='1') continue;
        var w=_AMT_WORD[String(j.value||'').normalize('NFKC').replace(/\s/g,'')], t=w&&w[L];
        if(t && e.value!==t){ e.value=t; e.dataset.autofill='1'; if(typeof p==='function'){ try{ p(); }catch(_e){} } }
      }
    }catch(e){}
  }
  document.addEventListener('input', function(ev){ if(ev.target && /^(es_a\dAmt|f_allowance\dAmount)$/.test(ev.target.id||'')) _amtWordFill(); if(ev.target && /^(es_a\dAmtEn|f_allowance\dAmountEn)$/.test(ev.target.id||'')) delete ev.target.dataset.autofill; }, true);
  window.addEventListener('message', function(e){ try{ if(e.data && e.data.type==='SELECT_CASE'){ setTimeout(_amtWordFill, 3500); } }catch(_e){} });
  // ===== ver.20261116.01: 1-6号（雇用条件書）の訳の欄を自動で入れる =====
  //   ・事業所名・所在地は英語（案シスの会社の英語名・英語住所。会社と違う事業所なら英語に翻訳）
  //   ・分野・業務区分はこの書類の言語に翻訳
  //   どれも訳の欄が空のときだけ。翻訳はAPIキーがあるときだけ（無ければ従来どおり🌐で手動）。入れた欄は黄色で知らせる。
  var _P6_EN_IDS=['es_officeNameEn','es_officeAddressEn'], _P6_LANG_IDS=['es_applicantFieldEn','es_categoryEn','es_category2En'];
  function _p6Is16(){ return /^(1_6|15_7)(_[a-z]{2})?\.html$/i.test(location.pathname.split('/').pop()||''); }
  function _p6Norm(x){ return String(x||'').normalize('NFKC').replace(/[\s　\-－ー‐]/g,''); }
  async function _p6AutoFill(info){
    if(!_p6Is16()) return;
    var g=function(id){ return document.getElementById(id); }, val=function(id){ var e=g(id); return e?String(e.value||'').trim():''; };
    var setAuto=function(id, t){ var e=g(id); if(!e||!t) return; e.value=t; e.dataset.autofill='1'; e.style.background='#fef9c3'; setTimeout(function(){ e.style.background=''; },3000); };
    try{
      var cid=(info&&info.companyId)||''; var co=null;
      if(cid && typeof sb==='function'){ var r=await sb('companies?select=name,name_en,pref,city,address,address_en&id=eq.'+encodeURIComponent(cid)); co=r&&r[0]; }
      if(co){
        if(!val('es_officeNameEn') && co.name_en && (!val('es_officeName') || _p6Norm(val('es_officeName'))===_p6Norm(co.name))) setAuto('es_officeNameEn', co.name_en);
        var full=_p6Norm((co.pref||'')+(co.city||'')+(co.address||''));
        if(!val('es_officeAddressEn') && co.address_en && (!val('es_officeAddress') || _p6Norm(val('es_officeAddress'))===full)) setAuto('es_officeAddressEn', co.address_en);
      }
      var key=_apiKey();   // 無くても、前に訳したもの（共有の訳）は入れる
      var pick=function(ids){ return ids.map(function(id){ var en=g(id), ja=g(id.slice(0,-2)); return (en&&ja&&ja.tagName!=='SELECT'&&String(ja.value||'').trim()&&!String(en.value||'').trim())?{en:en,ja:ja}:null; }).filter(Boolean); };
      var runs=[[pick(_P6_EN_IDS),'en'],[pick(_P6_LANG_IDS),_docLang()]];
      for(var k=0;k<runs.length;k++){
        var pr=runs[k][0], lg=runs[k][1]; if(!pr.length) continue;
        // ver.20261116.02: 前に訳したもの（言語ごとの共有の訳 settings.tr_dict_<言語>）を先に使い、無いものだけAIで訳す。AIで訳したものは共有の訳に覚える
        var dict={}; try{ dict=await _trdLoad(lg); }catch(_d){}
        var rest=[]; pr.forEach(function(x){ var t=dict[_trdKey(x.ja.value)]; if(t) setAuto(x.en.id, t); else rest.push(x); });
        if(!rest.length || !_aiAvail(key)) continue;
        var arr=await _callTranslate(rest, lg, key, GLOSS[lg]||[]), add={};
        rest.forEach(function(x,i){ var t=String(arr[i]||'').trim(); if(t && !String(x.en.value||'').trim()){ setAuto(x.en.id, t); add[_trdKey(x.ja.value)]=t; } });
        try{ await _trdSave(lg, add); }catch(_s){}
      }
      if(typeof p==='function') try{ p(); }catch(_e){}
    }catch(e){ console.warn('[1-6 訳の自動入力]', e); }
  }
  window.addEventListener('message', function(e){ try{ if(e.data && e.data.type==='SELECT_CASE'){ var _i=e.data.info; setTimeout(function(){ _p6AutoFill(_i); }, 4000); } }catch(_e){} });
  // ver.20261116.02: 1-6号の所定労働の日数・時間がありえない数字なら知らせる（案シスの雇用条件で、時間を日数の欄に入れるなどのずれ）
  function _p6RangeWarn(){
    if(!_p6Is16()) return;
    var R=[['es_weeklyDays',0,7,'週の所定労働日数','日'],['es_monthlyDays',0,31,'月の所定労働日数','日'],['es_yearlyDays',0,366,'年間の所定労働日数','日'],
           ['es_weeklyH',1,60,'週の所定労働時間','時間'],['es_monthlyH',1,300,'月の所定労働時間','時間'],['es_yearlyH',500,3000,'年間の所定労働時間','時間']], bad=[];
    R.forEach(function(r){ var e=document.getElementById(r[0]); if(!e) return; var t=String(e.value||'').normalize('NFKC').replace(/[^0-9.]/g,''); if(t==='') return; var v=parseFloat(t);
      if(v<r[1]||v>r[2]){ bad.push(r[3]+' '+v+r[4]); e.style.background='#fee2e2'; e.style.borderColor='#dc2626'; } });
    if(bad.length && typeof showToast==='function') showToast('⚠️ 雇用条件の数字がおかしい欄があります（赤い欄）：'+bad.join('、')+'。案シスの雇用条件セットを確認してください', 9000);
  }
  window.addEventListener('message', function(e){ try{ if(e.data && e.data.type==='SELECT_CASE'){ setTimeout(_p6RangeWarn, 4500); } }catch(_e){} });
  // ===== ver.20261111.04: 訳の欄に、この書類と別の言語の訳が入っていないか見る =====
  //   案シスの雇用条件セットの訳の欄は全言語で同じ欄のため、別の言語版で保存すると上書きされる（例：インドネシア語版にベトナム語）。
  var _WL_NAME={vi:'ベトナム語',km:'クメール語',my:'ミャンマー語',th:'タイ語',ne:'ネパール語',ko:'韓国語',ja:'日本語のまま',zh:'中国語',en:'英語',id:'インドネシア語',other:'この言語の文字でない',si:'シンハラ語',mn:'モンゴル語',tl:'タガログ語'};
  function _scriptOf(t){
    t=String(t||''); if(!t.trim()) return '';
    if(/[\u1780-\u17FF]/.test(t)) return 'km';
    if(/[\u1000-\u109F]/.test(t)) return 'my';
    if(/[\u0E00-\u0E7F]/.test(t)) return 'th';
    if(/[\u0900-\u097F]/.test(t)) return 'ne';
    if(/[\u0D80-\u0DFF]/.test(t)) return 'si';   // ver.20261113.03: シンハラ語
    if(/[\u0400-\u04FF]/.test(t)) return 'mn';   // ver.20261116.08: モンゴル語（キリル文字）
    if(/[\uAC00-\uD7AF]/.test(t)) return 'ko';
    if(/[\u3040-\u309F\u30A1-\u30FA\u30FD-\u30FF]/.test(t)) return 'ja';   // ver.20261112.15: 「・」「ー」はどの言語の訳でも使うので日本語あつかいしない（直しても同じ欄がくり返し「別の言語」と判定されていた）
    // ver.20261223.03: 円・日・時などの単位をのぞいて漢字が2文字以上あるときだけ日本語あつかい。
    //   「1.000 円/日」「166円×21日」のような、訳の中の金額・時間の書き方を「日本語のまま」と誤って判定していた
    if((t.replace(/[円時分日月年名人歳個回週計約上限以下来翌当該各]/g,'').match(/[\u4E00-\u9FFF]/g)||[]).length>=2) return 'ja';
    var vi=(t.match(/[ăâđêôơưạảấầẩẫậắằẳẵặẹẻẽếềểễệỉịọỏốồổỗộớờởỡợụủứừửữựỳỵỷỹĂÂĐÊÔƠƯẠẢẤẦẨẪẬẮẰẲẴẶẸẺẼẾỀỂỄỆỈỊỌỎỐỒỔỖỘỚỜỞỠỢỤỦỨỪỬỮỰỲỴỶỸ]/g)||[]).length;
    if(vi>=2) return 'vi';
    // ver.20261223.01: ăâđêôơư や点つきの字を1つでも使っていればベトナム語。
    //   「Ngày 10 tháng sau」「Có」「1 nam」のように基本のアクセントだけの語も見つける（これまでは見つけられず、
    //   ミャンマー語版などに切り替えてもベトナム語のまま残っていた）
    if(vi>=1) return 'vi';
    var vi2=(t.match(/[\u00E0\u00E1\u00E8\u00E9\u00EC\u00ED\u00F2\u00F3\u00F9\u00FA\u00FD\u00E3\u00F5\u0129\u0169\u1EBD\u1EF9\u00C0\u00C1\u00C8\u00C9\u00CC\u00CD\u00D2\u00D3\u00D9\u00DA\u00DD\u00C3\u00D5\u0128\u0168\u1EBC\u1EF8]/g)||[]).length;
    if(vi2>=2) return 'vi';
    if(vi2>=1 && t.replace(/[^A-Za-z\u00C0-\u1EF9]/g,'').length<=12) return 'vi';
    return '';
  }
  // ver.20261223.03: ローマ字で書く言語（インドネシア語・英語・タガログ語）は、よく出てくる言葉で見分ける。
  //   ベトナム語は上の _scriptOf が字（ăâđêôơư・点つき）で見分ける。見分けがつかないときは '' を返して何もしない。
  var _LW={
    id:['yang','dan','atau','setiap','bulan','tahun','hari','kerja','bekerja','perusahaan','biaya','tunjangan','sesuai','dengan','untuk','pada','akan','dapat','diberikan','dibayarkan','berdasarkan','jumlah','karyawan','libur','kenaikan','gaji','tergantung','aktual','penuh','kantor','pusat','bidang','perawatan','ditentukan','ketentuan','peraturan','masa','kali','sekitar','lainnya','serta','adalah','tidak','ada','dalam','mulai','rata-rata','jam','orang','pekerjaan','makan','asrama','listrik','air','pajak','asuransi','musim','panas','dingin','prestasi','kemampuan','kinerja','internal','diterapkan','sebesar'],
    tl:['ang','ng','sa','mga','bawat','buwan','taon','trabaho','kumpanya','oras','araw','ayon','bayad','sahod','upa','humigit-kumulang','maaaring','ibibigay','kada','kompanya','pagtaas','panuntunan','nakasaad','pang-araw-araw','tanghalian','naaayon','batay','pagkain','tirahan','kuryente','tubig','buwanang','taunang','pahinga','pista','opisyal'],
    en:['the','each','month','year','company','work','allowance','according','based','salary','days','hours','paid','office','regulations','annual','average','shift','increase','full','amount','every','and','with','from','times','rules','internal','meal','dormitory','electricity','water','tax','insurance','summer','winter','performance','ability','determined','provided','employee','calendar','bonus','holiday','holidays','leave','none','etc']
  };
  function _latinLangOf(t){
    try{
      var toks=String(t||'').toLowerCase().normalize('NFKC').split(/[^a-z\-]+/).filter(Boolean);
      if(!toks.length) return '';
      var sc={id:0,tl:0,en:0};
      Object.keys(_LW).forEach(function(k){ toks.forEach(function(w){ if(_LW[k].indexOf(w)>=0) sc[k]++; }); });
      var ord=Object.keys(sc).sort(function(a,b){ return sc[b]-sc[a]; });
      if(sc[ord[0]]===0 || sc[ord[0]]===sc[ord[1]]) return '';
      if(sc[ord[0]]>=2 || toks.length<=4) return ord[0];
      return '';
    }catch(e){ return ''; }
  }
  window._latinLangOf=_latinLangOf;
  // ver.20261223.03: みんなで共有している訳（settings.tr_dict_<言語>）を全言語ぶん読み、「この訳は何語か」を引けるようにする。
  //   1回だけ読む（全部で20KBほど）。案件を選んだときに先に読んでおく。
  var _TRDREV=null;
  async function _trdRevLoad(){
    if(_TRDREV) return _TRDREV;
    var m={};
    try{
      var rs=await sb('settings?select=key,value&key=like.tr_dict_*');
      (rs||[]).forEach(function(r){
        var L=String(r.key||'').replace('tr_dict_',''); if(!L) return;
        var d={}; try{ d=JSON.parse(r.value)||{}; }catch(_e){ d=(r.value&&typeof r.value==='object')?r.value:{}; }
        Object.keys(d).forEach(function(k){
          var v=String(d[k]==null?'':d[k]).trim(); if(!v) return;
          (m[v]=m[v]||{})[L]=1;
        });
      });
    }catch(e){ console.warn('[共有の訳の言語]', e); }
    _TRDREV=m; return m;
  }
  window._trdRevLoad=_trdRevLoad;
  function _trdRevLang(v){
    try{
      var cur=_docLang(), h=_TRDREV&&_TRDREV[String(v||'').trim()]; if(!h) return '';
      if(h[cur]) return '';
      var ks=Object.keys(h); return ks.length?ks[0]:'';
    }catch(e){ return ''; }
  }
  // ver.20261223.01: その言語の文字で書く言語は、文字が1つも入っていなければ別の言語の訳
  var _WL_SCRIPT={my:/[\u1000-\u109F]/,km:/[\u1780-\u17FF]/,th:/[\u0E00-\u0E7F]/,ne:/[\u0900-\u097F]/,si:/[\u0D80-\u0DFF]/,mn:/[\u0400-\u04FF]/,ko:/[\uAC00-\uD7AF]/,zh:/[\u4E00-\u9FFF\u3040-\u30FF]/};
  // 金額・時間・％など、数字と記号だけの欄はどの言語でも同じなので見ない
  function _wlNumLike(v){ return /^[\d\s.,:\uFF1A\u30FB\uFF65\-\u2013\u2014~\u301C\/\uFF05%\u5186\u00A5()\uFF08\uFF09]+$/.test(String(v||'').normalize('NFKC')); }
  // ver.20261223.01: 共通の訳の欄の文字列が、ほかの言語の訳として保存されているか（雇用条件セットの _tr_<言語>）。
  //   文字の種類では見分けられない言語どうし（ベトナム語・インドネシア語・英語・タガログ語）でも、別の言語だと分かる。
  function _trSrcLang(dbKey, val){
    try{
      var es=window._empLoadedSet; if(!es||!dbKey) return '';
      var v=String(val||'').trim(), cur=_docLang(); if(!v) return '';
      var mine=es['_tr_'+cur];
      if(mine && typeof mine==='object' && String(mine[dbKey]==null?'':mine[dbKey]).trim()===v) return '';   // この言語の訳として保存ずみ＝正しい
      var hit='';
      Object.keys(es).forEach(function(k){
        if(hit || k.indexOf('_tr_')!==0) return;
        var L=k.slice(4); if(L===cur) return;
        var t=es[k]; if(!t||typeof t!=='object') return;
        if(String(t[dbKey]==null?'':t[dbKey]).trim()===v) hit=L;
      });
      return hit;
    }catch(e){ return ''; }
  }
  window._trSrcLang=_trSrcLang;
  function _wrongLangPairs(){
    var lang=_docLang(), out=[];
    if(/(^|\/)(shinsei_|tsuika_)/.test(location.pathname)) return out;   // 申請書・追加資料は対象外
    _pairs().forEach(function(p){
      var v=String(p.en.value||''); if(!v.trim()) return;
      // ver.20261224.03: 英語で書く欄（_EN_FIX）は、英語でない字が入っているときだけ入れ直す。
      //   ローマ字のままなら触らない（「その言語の字が1つも無い＝別の言語」の判定はここには当てない）。
      //   名前・住所の除外より先に見る（repNameEn・orgAddressEn などが下の行で素通りするため）。
      if(_EN_FIX.test(p.en.id)){
        if(_wlNumLike(v)) return;
        var _se=_scriptOf(v);                                        // 日本語・ミャンマー語・ベトナム語などの字＝英語ではない
        if(_se){ out.push({p:p, sc:_se}); return; }
        var _le=_latinLangOf(v);                                     // ローマ字でも、インドネシア語・タガログ語と分かるもの
        if(_le && _le!=='en'){ out.push({p:p, sc:_le}); return; }
        return;
      }
      if(/(applicant|Applicant|rep|Rep|Mgr|mgr|Author|author|interp|Interp|staff|Staff|person|Person|resp|Resp|manager|Manager|contact|Contact|family|Family|kin|Kin)[A-Za-z0-9]*Name\d*En$|(Addr|addr|Address|address|Kana|kana|Mail|mail|Tel|tel)\d*En$/.test(p.en.id)) return;   // 人の名前・住所などは本国の書き方のことがあるので見ない
      if(/Person\d*En$/.test(p.en.id)) return;   // ver.20261223.03: 担当者名（contactPersonEn など）は人の名前なので訳さない
      var sc=_scriptOf(v);
      if(sc && sc!==lang && !(sc==='ja' && lang==='zh')){ out.push({p:p, sc:sc}); return; }
      if(sc===lang || _wlNumLike(v)) return;
      var _src=_trSrcLang(_wlDbKey(p.en), v) || _trdRevLang(v);   // ver.20261223.03: 共有の訳からも見分ける
      if(_src){ out.push({p:p, sc:_src}); return; }   // ほかの言語の訳として保存されている文字列
      var _lw=_latinLangOf(v);   // ver.20261223.03: インドネシア語・英語・タガログ語は言葉で見分ける
      if(_lw && _lw!==lang){ out.push({p:p, sc:_lw}); return; }
      // ver.20261223.01: ミャンマー語版などで、その言語の文字が1つも無い訳（ベトナム語・英語のまま等）も別の言語とみなす
      var _re=_efIsLangDoc() ? _WL_SCRIPT[lang] : null;
      if(_re && !_re.test(v)) out.push({p:p, sc:'other'});
    });
    return out;
  }
  window._wrongLangPairs=_wrongLangPairs;
  window._scriptOf=_scriptOf;
  function _wlSummary(list){ var c={}; list.forEach(function(x){ c[x.sc]=(c[x.sc]||0)+1; }); return Object.keys(c).map(function(k){ return (_WL_NAME[k]||k)+' '+c[k]+'か所'; }).join('・'); }
  window._wlSummary=function(){ var l=_wrongLangPairs(); return l.length?_wlSummary(l):''; };
  function _wlShow(){
    try{
      var old=document.getElementById('trWrong'); if(old) old.remove();
      var list=_wrongLangPairs();
      document.querySelectorAll('.wl-mark').forEach(function(e){ e.classList.remove('wl-mark'); e.style.outline=''; });
      if(!list.length) return;
      list.forEach(function(x){ x.p.en.classList.add('wl-mark'); x.p.en.style.outline='2px solid #f97316'; });
      var host=document.querySelector('.fp-inner')||document.querySelector('.fp'); if(!host) return;
      var box=document.createElement('div'); box.id='trWrong';
      box.style.cssText='margin:0 0 8px;padding:7px 9px;border:1px solid #fdba74;border-radius:8px;background:#fff7ed;color:#9a3412;font-size:11px;line-height:1.55;';
      box.innerHTML='<b>🌐 訳が別の言語になっています（'+_wlSummary(list)+'）</b><br>この書類は'+(LANG_JA[_docLang()]||'')+'版です。オレンジの枠の欄を確認してください。'
        +'<br><button type="button" id="trWrongFix" style="margin-top:4px;padding:3px 10px;border:none;background:#ea580c;color:#fff;border-radius:6px;font-size:11px;font-weight:700;cursor:pointer;">消して入れ直す</button>';
      var anchor=document.getElementById('srcAuto')||document.getElementById('_srcBtn');
      if(anchor && anchor.parentNode===host) anchor.insertAdjacentElement('afterend', box); else host.insertBefore(box, host.firstChild);
      box.querySelector('#trWrongFix').onclick=async function(){
        var l=_wrongLangPairs(); l.forEach(function(x){ x.p.en.value=''; delete x.p.en.dataset.autofill; x.p.en.style.outline=''; x.p.en.classList.remove('wl-mark'); });
        try{ if(typeof window._trdApplyOnLoad==='function') await window._trdApplyOnLoad(); }catch(e){}
        if(typeof p==='function'){ try{ p(); }catch(e){} }
        var left=l.filter(function(x){ return !String(x.p.en.value||'').trim(); }).length;
        box.innerHTML='<b>🌐 別の言語の訳を '+l.length+' か所消しました</b>'+(l.length-left?'（うち '+(l.length-left)+' か所は前に確認した訳を入れました）':'')
          +(left?'<br>残り '+left+' か所は空欄です。<button type="button" id="trWrongBulk" style="margin-left:4px;padding:2px 8px;border:none;background:#0f766e;color:#fff;border-radius:6px;font-size:11px;cursor:pointer;">まとめて翻訳</button>':'');
        var bb=box.querySelector('#trWrongBulk'); if(bb) bb.onclick=function(){ if(typeof window.translateEmptyBulk==='function') window.translateEmptyBulk(); };
      };
    }catch(e){ console.warn('[訳の言語チェック]', e); }
  }
  window._wlShow=_wlShow;
  // ver.20261111.05: 開いたときに自動で直す。別の言語の欄を消し、前に確認した訳 → 用語集 → AI翻訳 の順で入れ直す。
  //   入れ直した訳は、その雇用条件セットの「この言語用の訳」（_tr_<言語>）に自動で保存する（共通の訳の欄と、ほかの言語の訳は変えない）。
  function _wlDbKey(el){ var k=String(el.id||'').replace(/^(es_|f_)/,''); try{ if(typeof formKeyToDb==='function') k=formKeyToDb(k)||k; }catch(e){} return k; }
  async function _wlSaveTr(lang, fixes){
    try{
      if(!Object.keys(fixes).length) return false;
      var ctx=window._empCtx||{}, coId=ctx.companyId, idx=parseInt(window._empLoadedIdx,10);
      if(!coId || isNaN(idx) || idx<0) return false;
      try{ var cid=ctx.caseId||(window._lastCaseInfo&&window._lastCaseInfo.caseId); if(!cid) return false; var cr=await sb('cases?select=emp_set_idx&id=eq.'+encodeURIComponent(cid)); if(!cr||!cr[0]||String(cr[0].emp_set_idx)!==String(idx)) return false; }catch(e){ return false; }   // ver.20261111.08: 選ばれたセットのときだけ
      var r=await sb('companies?select=id,emp_sets&id=eq.'+encodeURIComponent(coId)); var co=r&&r[0]; if(!co) return false;
      var sets=Array.isArray(co.emp_sets)?co.emp_sets:[]; if(!sets[idx]) return false;
      var key='_tr_'+lang; sets[idx][key]=Object.assign({}, sets[idx][key]||{}, fixes);
      var w=await sb('companies?id=eq.'+encodeURIComponent(coId)+'&select=emp_sets',{method:'PATCH',headers:{'Prefer':'return=representation'},body:JSON.stringify({emp_sets:sets})});
      if(!w||!w.length) return false;
      var ns=(w[0].emp_sets||[])[idx]||sets[idx];
      try{ window._empLoadedSet=JSON.parse(JSON.stringify(ns)); }catch(e){}   // 保存のときの「ほかの人が変えた」判定に引っかからないように
      if(window._empCtx) window._empCtx.empSets=w[0].emp_sets||sets;
      return true;
    }catch(e){ console.warn('[言語ごとの訳の自動保存]', e); return false; }
  }
  // ver.20261223.01: 入れ直すとき、まずこの雇用条件セットに保存されている「この言語の訳」(_tr_<言語>)を使う
  function _trSelfHit(pr, lang){
    try{
      var es=window._empLoadedSet; if(!es) return '';
      var t=es['_tr_'+lang]; if(!t||typeof t!=='object') return '';
      return String(t[_wlDbKey(pr.en)]==null?'':t[_wlDbKey(pr.en)]).trim();
    }catch(e){ return ''; }
  }
  async function _wlAutoFix(){
    if(window._docCheckMode) return;   // ver.20261116.15: 全書類チェック中は直さない（見るだけ）
    if(window._wlBusy) return; window._wlBusy=true;
    try{
      if((typeof _editMode!=='undefined' && _editMode) || window._htmlFrozen){ _wlShow(); return; }
      var list=_wrongLangPairs(); if(!list.length){ _wlShow(); return; }
      var lang=_docLang(), key=_apiKey(), gl=GLOSS[lang]||[], undo=[], mem=0, ai=0;
      list.forEach(function(x){ undo.push({el:x.p.en, v:x.p.en.value}); x.p.en.value=''; delete x.p.en.dataset.autofill; x.p.en.style.outline=''; x.p.en.classList.remove('wl-mark'); });
      var prs=list.map(function(x){ return x.p; }).filter(function(pr){ return String(pr.ja.value||'').trim(); });
      try{ await _trdLoad(lang); }catch(_t){}
      var need=[];
      prs.forEach(function(pr){
        if(_EN_FIX.test(pr.en.id)){ need.push(pr); return; }   // ver.20261224.03: 英語で書く欄（会社名・所在地・事業所名・代表者名/役職・窓口の部署名）は用語集・前の訳を使わず、必ず英語で訳す
        var jv=String(pr.ja.value||'').replace(/[\s　]/g,''), hit='';
        for(var gi=0;gi<gl.length;gi++){ if(gl[gi][0]===jv){ hit=gl[gi][1]; break; } }
        if(!hit) hit=_trSelfHit(pr, lang);   // ver.20261223.01: この雇用条件セットのこの言語の訳
        if(!hit && _TRD[lang]) hit=_TRD[lang][_trdKey(pr.ja.value)]||'';
        if(hit){ pr.en.value=hit; mem++; } else need.push(pr);
      });
      if(need.length && _aiAvail(key)){
        for(var k=0;k<need.length;k+=15){
          var part=need.slice(k,k+15);
          try{ var arr=await _callTranslate(part, lang, key, gl); part.forEach(function(pr,i){ var t=String(arr[i]||'').trim(); if(t){ pr.en.value=t; ai++; } }); }catch(e){ console.warn('[自動翻訳]', e); }
        }
      }
      // ver.20261223.02: 訳せなかった欄は空のままにせず、元の文字に戻す（ログインが切れているときなど。
      //   空のまま印刷すると書類の欄が抜けてしまうため。オレンジの枠を付けて、別の言語のままだと分かるようにする）
      var back=0;
      prs.forEach(function(pr){
        if(String(pr.en.value||'').trim()) return;
        var u=null; for(var ui=0;ui<undo.length;ui++){ if(undo[ui].el===pr.en){ u=undo[ui]; break; } }
        if(u && String(u.v||'').trim()){ pr.en.value=u.v; pr.en.classList.add('wl-mark'); pr.en.style.outline='2px solid #f97316'; back++; }
      });
      var fixes={};
      prs.forEach(function(pr){ if(String(pr.en.value||'').trim() && !pr.en.classList.contains('wl-mark')){ pr.en.dataset.autofill='1'; pr.en.style.background='#ecfdf5'; fixes[_wlDbKey(pr.en)]=pr.en.value; } });
      if(typeof p==='function'){ try{ p(); }catch(e){} }
      try{ if(typeof window.snapshotEmpBaselineAuto==='function') window.snapshotEmpBaselineAuto(); else if(typeof window.snapshotEmpBaseline==='function') window.snapshotEmpBaseline(); }catch(e){}
      var saved=await _wlSaveTr(lang, fixes);
      try{ if(typeof slog==='function') slog('wl_autofix',{meta:{n:list.length, mem:mem, ai:ai, saved:saved, lang:lang}}); }catch(e){}
      // 結果を出す
      var old=document.getElementById('trWrong'); if(old) old.remove();
      var host=document.querySelector('.fp-inner')||document.querySelector('.fp'); if(!host) return;
      var left=back;
      var box=document.createElement('div'); box.id='trWrong';
      box.style.cssText='margin:0 0 8px;padding:7px 9px;border:1px solid #86efac;border-radius:8px;background:#f0fdf4;color:#166534;font-size:11px;line-height:1.55;';
      box.innerHTML='<b>🌐 別の言語だった訳を '+list.length+' か所、自動で'+(LANG_JA[lang]||'')+'に入れ直しました</b>'
        +'<br>（前に確認した訳 '+mem+' か所'+(ai?'・AI翻訳 '+ai+' か所':'')+(left?'・<span style="color:#b91c1c;">訳せなかった '+left+' か所は元の文字のままにしました（オレンジの枠）</span>':'')+'）緑の欄を確認してください。'
        +(saved?'<br>次からはこの訳が自動で入ります。':'')
        +(ai?'<br><span style="color:#92400e;">AIの訳は念のため内容を確認してください。</span>':'')
        +(left&&!_aiAvail(key)?'<br><span style="color:#b91c1c;">ログインが切れているため、AI翻訳はしていません。</span>':'')
        +'<br><button type="button" id="trWrongUndo" style="margin-top:4px;padding:2px 8px;border:1px solid #86efac;background:#fff;color:#166534;border-radius:6px;font-size:11px;cursor:pointer;">元に戻す</button>';
      var anchor=document.getElementById('srcAuto')||document.getElementById('_srcBtn');
      if(anchor && anchor.parentNode===host) anchor.insertAdjacentElement('afterend', box); else host.insertBefore(box, host.firstChild);
      box.querySelector('#trWrongUndo').onclick=function(){ undo.forEach(function(u){ u.el.value=u.v; u.el.style.background=''; delete u.el.dataset.autofill; }); if(typeof p==='function'){ try{ p(); }catch(e){} } box.remove(); _wlShow(); };
    }catch(e){ console.warn('[訳の自動修正]', e); }
    finally{ window._wlBusy=false; }
  }
  window._wlAutoFix=_wlAutoFix;
  // ver.20261203.13: ほかの言語の訳を、画面の欄を変えずに作る（1-6確認リンクの反映で、同じ雇用条件セットを使うほかの言語の人の訳を入れ直すため）
  //   prs：[{ja:日本語の欄, en:訳の欄}]（欄は読むだけ）。順番：前に確認した訳（共有の訳）→ 用語集 → AI翻訳。訳せなかったものは ''。
  window._trForLang=async function(lang, prs){
    var out=prs.map(function(){ return ''; }), src=prs.map(function(){ return ''; }); out.src=src; if(!lang||!prs.length) return out;
    try{ await _trdLoad(lang); }catch(_t){}
    var gl=GLOSS[lang]||[], need=[];
    prs.forEach(function(pr,i){ var jv=String(pr.ja.value||'').replace(/[\s　]/g,''), hit='';
      for(var gi=0;gi<gl.length;gi++){ if(gl[gi][0]===jv){ hit=gl[gi][1]; break; } }
      if(!hit && _TRD[lang]) hit=_TRD[lang][_trdKey(pr.ja.value)]||'';
      if(hit){ out[i]=hit; src[i]='known'; } else if(String(pr.ja.value||'').trim()) need.push(i); });
    var key=_apiKey();
    if(need.length && _aiAvail(key)){
      for(var k=0;k<need.length;k+=15){ var part=need.slice(k,k+15);
        try{ var arr=await _callTranslate(part.map(function(i){ return prs[i]; }), lang, key, gl); part.forEach(function(i,j){ out[i]=String(arr[j]||'').trim(); if(out[i]) src[i]='ai'; }); }catch(e){ console.warn('[ほかの言語の訳]', lang, e); } }
    }
    return out;
  };
  // ver.20261203.15: 前に確認した訳（共有の訳・用語集）を返す。無ければ ''（AIは使わない）
  window._trKnown=async function(lang, jas){
    try{ await _trdLoad(lang); }catch(_t){}
    var gl=GLOSS[lang]||[];
    return (jas||[]).map(function(ja){ var jv=String(ja||'').replace(/[\s　]/g,''); for(var gi=0;gi<gl.length;gi++){ if(gl[gi][0]===jv) return gl[gi][1]; } return (_TRD[lang]&&_TRD[lang][_trdKey(ja)])||''; });
  };
  window.addEventListener('message', function(e){ try{ if(e.data && e.data.type==='SELECT_CASE'){ var o=document.getElementById('trWrong'); if(o) o.remove(); try{ _trdRevLoad(); }catch(_r){} setTimeout(_wlAutoFix, 5500); setTimeout(function(){ if(!document.getElementById('trWrong') && !window._wlBusy) _wlShow(); }, 12000); } }catch(_e){} });
  // ===== ver.20261116.12: 訳が空の欄を、開いたときに自動で入れる（1-5・1-6・1-16・重要事項説明書の言語版） =====
  //   雇用条件セットに、この言語の訳がまだ無い会社でも、訳の欄が空のまま書類にならないように。
  //   順番：前に確認した訳（共有の訳）→ 用語集 → AI翻訳（APIキーが無くてもログイン中ならサーバーで訳す）。
  //   入れた訳は、その雇用条件セットの「この言語用の訳」（_tr_<言語>）に保存し、次からはそのまま入る。人の名前・住所・電話などは訳さない。
  var _EF_SKIP=/(applicant|Applicant|rep|Rep|Mgr|mgr|Author|author|interp|Interp|staff|Staff|person|Person|resp|Resp|manager|Manager|contact|Contact|family|Family|kin|Kin)[A-Za-z0-9]*Name\d*En$|(Addr|addr|Address|address|Kana|kana|Mail|mail|Tel|tel)\d*En$/;
  window._trSkipRe=_EF_SKIP;   // ver.20261203.13: 名前・住所・電話など自動で訳さない欄
  function _efIsLangDoc(){ return /^(1_5|1_6|15_6|15_7|1_16|15_9|juuyou)(_[a-z]{2})?\.html$/i.test(location.pathname.split('/').pop()||''); }
  // ver.20261224.03: 英語で書く欄（_EN_FIX）は、空なら英語で入れる（_EF_SKIP の名前・住所の除外より優先。_callTranslate が lang='en' で訳す）
  function _efPairs(){ return _emptyPairs().filter(function(pr){ return _EN_FIX.test(pr.en.id) || !_EF_SKIP.test(pr.en.id); }); }
  window._efPairs=_efPairs;
  async function _efAutoFill(){
    if(!_efIsLangDoc() || window._docCheckMode) return;   // ver.20261116.15: 全書類チェック中は入れない（見るだけ）
    for(var w=0; w<40 && window._wlBusy; w++) await new Promise(function(r){ setTimeout(r,500); });
    if(window._wlBusy) return;
    window._wlBusy=true;
    try{
      if((typeof _editMode!=='undefined' && _editMode) || window._htmlFrozen) return;
      var lang=_docLang(); if(!lang || lang==='ja') return;
      var prs=_efPairs(); if(!prs.length) return;
      var key=_apiKey(), gl=GLOSS[lang]||[], mem=0, ai=0, err='';
      try{ await _trdLoad(lang); }catch(_t){}
      var need=[];
      prs.forEach(function(pr){
        if(_EN_FIX.test(pr.en.id)){ need.push(pr); return; }   // ver.20261224.03: 英語で書く欄（会社名・所在地・事業所名・代表者名/役職・窓口の部署名）は用語集・前の訳を使わず、必ず英語で訳す
        var jv=String(pr.ja.value||'').replace(/[\s　]/g,''), hit='';
        for(var gi=0;gi<gl.length;gi++){ if(gl[gi][0]===jv){ hit=gl[gi][1]; break; } }
        if(!hit) hit=_trSelfHit(pr, lang);   // ver.20261223.01: この雇用条件セットのこの言語の訳
        if(!hit && _TRD[lang]) hit=_TRD[lang][_trdKey(pr.ja.value)]||'';
        if(hit){ pr.en.value=hit; mem++; } else need.push(pr);
      });
      if(need.length && _aiAvail(key)){
        for(var k=0;k<need.length;k+=15){
          var part=need.slice(k,k+15);
          try{ var arr=await _callTranslate(part, lang, key, gl); part.forEach(function(pr,i){ var t=String(arr[i]||'').trim(); if(t && !String(pr.en.value||'').trim()){ pr.en.value=t; ai++; } }); }catch(e){ err=e&&e.message||String(e); console.warn('[空の訳の自動入力]', e); }
        }
      }
      var fixes={}, filled=[];
      prs.forEach(function(pr){ if(String(pr.en.value||'').trim()){ pr.en.dataset.autofill='1'; pr.en.style.background='#ecfdf5'; fixes[_wlDbKey(pr.en)]=pr.en.value; filled.push(pr); } });
      if(!filled.length && !err && !need.length) return;
      if(need.length && !_aiAvail(key) && !err) err='ログインが切れているためAI翻訳できません';
      if(typeof p==='function'){ try{ p(); }catch(e){} }
      try{ if(typeof window.snapshotEmpBaselineAuto==='function') window.snapshotEmpBaselineAuto(); else if(typeof window.snapshotEmpBaseline==='function') window.snapshotEmpBaseline(); }catch(e){}
      var saved=filled.length ? await _wlSaveTr(lang, fixes) : false;
      try{ if(typeof slog==='function') slog('ef_autofill',{meta:{n:prs.length, mem:mem, ai:ai, saved:saved, lang:lang, err:err}}); }catch(e){}
      var left=prs.length-filled.length;
      var old=document.getElementById('trEmpty'); if(old) old.remove();
      var host=document.querySelector('.fp-inner')||document.querySelector('.fp'); if(!host) return;
      var box=document.createElement('div'); box.id='trEmpty';
      box.style.cssText='margin:0 0 8px;padding:7px 9px;border:1px solid '+(left?'#fca5a5':'#86efac')+';border-radius:8px;background:'+(left?'#fef2f2':'#f0fdf4')+';color:'+(left?'#991b1b':'#166534')+';font-size:11px;line-height:1.55;';
      box.innerHTML='<b>🌐 訳が空だった欄 '+prs.length+' か所'+(filled.length?'のうち '+filled.length+' か所に、自動で'+(LANG_JA[lang]||'')+'の訳を入れました':'')+'</b>'
        +(filled.length?'<br>（前に確認した訳 '+mem+' か所'+(ai?'・AI翻訳 '+ai+' か所':'')+'）緑の欄を確認してください。'+(saved?'次からはこの訳が自動で入ります。':''):'')
        +(ai?'<br><span style="color:#92400e;">AIの訳は念のため内容を確認してください。</span>':'')
        +(left?'<br><span style="color:#b91c1c;">訳せなかった欄が '+left+' か所あります'+(err?'（'+String(err).replace(/[<>&]/g,'')+'）':'')+'。</span>':'')
        +'<br>'+(filled.length?'<button type="button" id="trEmptyUndo" style="margin-top:4px;padding:2px 8px;border:1px solid #86efac;background:#fff;color:#166534;border-radius:6px;font-size:11px;cursor:pointer;">元に戻す</button> ':'')
        +(left?'<button type="button" id="trEmptyRetry" style="margin-top:4px;padding:2px 8px;border:none;background:#0f766e;color:#fff;border-radius:6px;font-size:11px;cursor:pointer;">もう一度訳す</button>':'');
      var anchor=document.getElementById('trWrong')||document.getElementById('srcAuto')||document.getElementById('_srcBtn');
      if(anchor && anchor.parentNode===host) anchor.insertAdjacentElement('afterend', box); else host.insertBefore(box, host.firstChild);
      var ub=box.querySelector('#trEmptyUndo'); if(ub) ub.onclick=function(){ filled.forEach(function(pr){ pr.en.value=''; pr.en.style.background=''; delete pr.en.dataset.autofill; }); if(typeof p==='function'){ try{ p(); }catch(e){} } box.remove(); };
      var rb=box.querySelector('#trEmptyRetry'); if(rb) rb.onclick=function(){ box.remove(); _efAutoFill(); };
    }catch(e){ console.warn('[空の訳の自動入力]', e); }
    finally{ window._wlBusy=false; }
  }
  window._efAutoFill=_efAutoFill;
  window.addEventListener('message', function(e){ try{ if(e.data && e.data.type==='SELECT_CASE'){ var o=document.getElementById('trEmpty'); if(o) o.remove(); setTimeout(_efAutoFill, 7000); } }catch(_e){} });
  // 印刷の前にも確認（1-6号は印刷前チェックの中で出すので除く）
  setTimeout(function(){
    try{
      if(typeof window.doPrint!=='function' || window.doPrint.__wl || /(^|\/)(1_6|15_7)(_[a-z]+)?\.html/.test(location.pathname)) return;
      var _o=window.doPrint;
      var w=function(){
        if(!window._skipOverflowCheck){
          var l=_wrongLangPairs();
          if(l.length && !confirm('🌐 訳が別の言語になっている欄があります（'+_wlSummary(l)+'）。\nこの書類は'+(LANG_JA[_docLang()]||'')+'版です。\n\nこのまま印刷しますか？（直す場合は「キャンセル」→ 左の「消して入れ直す」）')) return;
          var _ep=_efIsLangDoc()?_efPairs():[];   // ver.20261116.12: 訳が空の欄が残っていたら知らせる
          if(_ep.length && !confirm('🌐 訳が空の欄が '+_ep.length+' か所あります（'+_ep.slice(0,5).map(function(x){ return _fieldLabel(x.ja); }).join('、')+(_ep.length>5?' ほか':'')+'）。\n空のまま印刷すると、その行は日本語だけになります。\n\nこのまま印刷しますか？（入れる場合は「キャンセル」→ 左の「🌐 訳が空いている欄をまとめて翻訳」）')) return;
          var ti=(typeof window._jyTotalsIssue==='function')?window._jyTotalsIssue():[];   // ver.20261111.08: 重説の合計
          if(ti.length && !confirm(ti.join('\n')+'\n\n（左の「合計」「控除合計」「手取り」を空にすると、内訳から自動で計算します）\nこのまま印刷しますか？')) return;
        }
        return _o.apply(this, arguments);
      };
      try{ Object.keys(_o).forEach(function(k){ w[k]=_o[k]; }); }catch(_k){}   // ver.20261111.10: 前の包みの印（_p17など）を引き継ぐ（無いと1-17号の確認が2回出ていた）
      w.__wl=true; w.__p16=_o.__p16; window.doPrint=w;
    }catch(e){}
  }, 800);
  // ver.20261109.07: 確認して入れた訳を、言語ごとに全員で共有して覚える（settings.tr_dict_<言語>：日本語→訳）。
  //   次からは同じ日本語の欄に、開いたときに自動で入る（訳が空の欄だけ）。まとめて翻訳でも、覚えている訳はAIを使わずに出す。
  var _TRD={};
  function _trdKey(t){ return String(t||'').normalize('NFKC').replace(/[\s　]/g,''); }
  async function _trdLoad(lang){
    if(_TRD[lang]) return _TRD[lang];
    try{ var r=await sb('settings?select=value&key=eq.tr_dict_'+lang); _TRD[lang]=(r&&r[0]&&r[0].value)?(JSON.parse(r[0].value)||{}):{}; }catch(e){ _TRD[lang]={}; }
    return _TRD[lang];
  }
  async function _trdSave(lang, add){
    if(!Object.keys(add).length) return;
    try{
      var cur={}; var r=await sb('settings?select=value&key=eq.tr_dict_'+lang);
      if(r&&r[0]&&r[0].value){ try{ cur=JSON.parse(r[0].value)||{}; }catch(e){} }
      Object.assign(cur, add);
      var ks=Object.keys(cur); if(ks.length>4000) ks.slice(0, ks.length-4000).forEach(function(k){ delete cur[k]; });   // 古いものから捨てて大きくなりすぎないように
      _TRD[lang]=cur;
      await sb('settings?on_conflict=key',{method:'POST',headers:{'Prefer':'resolution=merge-duplicates,return=minimal'},body:JSON.stringify([{key:'tr_dict_'+lang, value:JSON.stringify(cur), updated_at:new Date().toISOString()}])});
    }catch(e){ console.warn('[訳の共有保存]', e); }
  }
  window._trdSave=_trdSave; window._trdKey=_trdKey; window._trdLoad=_trdLoad; window._trPairs=_pairs; window._trDocLang=_docLang;   // ver.20261208.14: 手で直した訳を覚えるため
  window._trdApplyOnLoad = async function(){
    try{
      if(/(^|\/)(1_17|15_10)(_[a-z]+)?\.html/.test(location.pathname)) return;   // 1-17は専用の共有訳あり
      var lang=_docLang(); if(!lang || lang==='ja') return;
      var pairs=_emptyPairs(); if(!pairs.length) return;
      var d=await _trdLoad(lang), n=0;
      pairs.forEach(function(pr){
        if(String(pr.en.value||'').trim()) return;
        var t=d[_trdKey(pr.ja.value)]; if(!t) return;
        pr.en.value=t; pr.en.dataset.autofill='1'; n++;
        pr.en.style.background='#ecfdf5'; (function(e){ setTimeout(function(){ e.style.background=''; },3000); })(pr.en);
      });
      if(n){ if(typeof p==='function'){ try{ p(); }catch(e){} } if(typeof showToast==='function') showToast('🌐 前に確認した訳を '+n+' か所に入れました（緑の欄）'); }
    }catch(e){ console.warn('[訳の自動入力]', e); }
  };
  window.addEventListener('message', function(e){ try{ if(e.data && e.data.type==='SELECT_CASE'){ setTimeout(window._trdApplyOnLoad, 5000); } }catch(_e){} });
  window.translateEmptyBulk = async function(){
    var lang=_docLang(), key=_apiKey();
    var pairs=_emptyPairs();
    if(!pairs.length){ if(typeof showToast==='function') showToast('✅ 訳が空いている欄はありません'); return; }
    if(!_aiAvail(key)){ if(typeof showToast==='function') showToast('⚠️ ログインが切れています。案シスで開き直してください'); return; }
    if(!confirm('日本語が入っていて訳が空いている欄が '+pairs.length+' か所あります。\n'+(LANG_JA[lang]||lang)+'に訳して、確認画面を出します（まだ入力欄には入れません）。よろしいですか？')) return;
    var t=(typeof showToast==='function')?showToast('🌐 '+pairs.length+'か所を翻訳しています…',0):null;
    try{ await _trdLoad(lang); }catch(_t){}
    var gl=GLOSS[lang]||[], out=new Array(pairs.length).fill('');
    try{
      var need=[];
      pairs.forEach(function(pr,i){
        var jv=String(pr.ja.value||'').replace(/[\s　]/g,''); var hit='';
        for(var gi=0;gi<gl.length;gi++){ if(gl[gi][0]===jv){ hit=gl[gi][1]; break; } }
        if(!hit && _TRD[lang]) hit=_TRD[lang][_trdKey(pr.ja.value)]||'';   // 前に確認した訳
        if(hit) out[i]=hit; else need.push(i);
      });
      for(var k=0;k<need.length;k+=15){
        var idx=need.slice(k,k+15);
        var arr=await _callTranslate(idx.map(function(i){return pairs[i];}), lang, key, gl);
        idx.forEach(function(i,n){ out[i]=String(arr[n]||'').trim(); });
      }
    }catch(e){
      if(t&&t.remove) t.remove();
      if(typeof showToast==='function') showToast('⚠️ 翻訳エラー: '+e.message); return;
    }
    if(t&&t.remove) t.remove();
    _bulkReview(pairs, out, lang);
  };
  function _bulkReview(pairs, out, lang){
    var esc=function(x){ return String(x==null?'':x).replace(/[&<>"]/g,function(c){return {'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c];}); };
    var old=document.getElementById('_trBulk'); if(old) old.remove();
    var w=document.createElement('div'); w.id='_trBulk';
    w.style.cssText='position:fixed;inset:0;background:rgba(15,23,42,.5);z-index:2147483000;display:flex;align-items:center;justify-content:center;font-family:sans-serif;';
    var rows=pairs.map(function(pr,i){
      return '<tr style="border-top:1px solid #e2e8f0;vertical-align:top;">'
        +'<td style="padding:6px;"><input type="checkbox" class="_trChk" data-i="'+i+'" '+(out[i]?'checked':'')+'></td>'
        +'<td style="padding:6px;font-size:11px;color:#475569;width:22%;">'+esc(_fieldLabel(pr.ja))+'<br><span style="color:#1f2937;font-size:12px;">'+esc(pr.ja.value)+'</span></td>'
        +'<td style="padding:6px;"><textarea class="_trOut" data-i="'+i+'" rows="2" style="width:100%;box-sizing:border-box;font-size:12px;padding:4px;border:1px solid #cbd5e1;border-radius:6px;">'+esc(out[i])+'</textarea>'
        +(out[i]?'':'<div style="color:#b91c1c;font-size:11px;">訳を取得できませんでした（手で入力できます）</div>')+'</td></tr>';
    }).join('');
    w.innerHTML='<div style="background:#fff;color:#1f2937;border-radius:12px;width:min(820px,94vw);max-height:88vh;display:flex;flex-direction:column;box-shadow:0 12px 48px rgba(0,0,0,.35);">'
      +'<div style="padding:14px 18px;border-bottom:1px solid #e2e8f0;"><div style="font-weight:800;font-size:15px;">🌐 訳の確認（'+esc(LANG_JA[lang]||lang)+'）</div>'
      +'<div style="font-size:12px;color:#475569;">訳を確認し、必要なら直してください。チェックした欄だけに入れます（訳が入っていた欄は対象外です）。</div></div>'
      +'<div style="overflow:auto;flex:1;padding:0 12px;"><table style="width:100%;border-collapse:collapse;">'+rows+'</table></div>'
      +'<div style="padding:10px 18px;border-top:1px solid #e2e8f0;display:flex;gap:8px;justify-content:flex-end;">'
      +'<button type="button" id="_trCancel" style="padding:8px 14px;border:none;background:#f1f5f9;border-radius:8px;cursor:pointer;">やめる</button>'
      +'<button type="button" id="_trApply" style="padding:8px 16px;border:none;background:#2563eb;color:#fff;font-weight:700;border-radius:8px;cursor:pointer;">チェックした欄に入れる</button></div></div>';
    document.body.appendChild(w);
    w.querySelector('#_trCancel').onclick=function(){ w.remove(); };
    w.querySelector('#_trApply').onclick=function(){
      var n=0, _learn={};
      w.querySelectorAll('._trChk').forEach(function(cb){
        if(!cb.checked) return; var i=+cb.getAttribute('data-i');
        var v=String(w.querySelector('._trOut[data-i="'+i+'"]').value||'').trim(); if(!v) return;
        var en=pairs[i].en; en.value=v; n++;
        var _jk=_trdKey(pairs[i].ja.value); if(_jk && _jk.length<=600 && !/^[\d.,:\/\-]+$/.test(_jk)) _learn[_jk]=v;   // 数字だけの欄は覚えない
        en.style.background='#fef9c3'; (function(e){ setTimeout(function(){ e.style.background=''; },2500); })(en);
        try{ en.dispatchEvent(new Event('input',{bubbles:true})); }catch(_e){}
      });
      w.remove();
      if(typeof p==='function'){ try{ p(); }catch(e){} }
      if(typeof showToast==='function') showToast('🌐 '+n+'か所に訳を入れました（内容を確認してDB保存してください）');
      _trdSave(lang, _learn);   // 次からは同じ日本語に自動で入る
    };
  }
  function _injectBulkBtn(){
    try{
      if(document.getElementById('_trBulkBtn')) return;
      if(!_pairs().length) return;
      var host=document.querySelector('.fp-inner')||document.querySelector('.fp'); if(!host) return;
      var b=document.createElement('button'); b.type='button'; b.id='_trBulkBtn';
      b.textContent='🌐 訳が空いている欄をまとめて翻訳';
      b.title='日本語が入っていて訳が空の欄だけを訳し、確認してから入れます（訳が入っている欄は変えません）';
      b.style.cssText='display:block;width:100%;margin:0 0 8px;padding:6px;border:1px solid #93c5fd;background:#eff6ff;color:#1d4ed8;border-radius:8px;font-size:11.5px;font-weight:700;cursor:pointer;';
      b.onclick=function(ev){ ev.preventDefault(); window.translateEmptyBulk(); };
      host.insertBefore(b, host.firstChild);
    }catch(e){}
  }
  function _inject(){
    _pairs().forEach(function(pr){
      if(pr.en.nextElementSibling && pr.en.nextElementSibling.classList && pr.en.nextElementSibling.classList.contains('tr-mini')) return;
      var s=document.createElement('button');
      s.type='button'; s.className='tr-mini'; s.textContent='🌐'; s.title='この欄を翻訳（日本語欄から自動翻訳・上書き）';
      s.style.cssText='margin-left:4px;font-size:10px;padding:1px 5px;border:1px solid #cbd5e1;border-radius:4px;background:#f8fafc;cursor:pointer;vertical-align:middle;';
      s.onclick=function(ev){ ev.preventDefault(); window.translateEmptyFields(pr.en.id); };
      pr.en.insertAdjacentElement('afterend', s);
    });
  }
  if(document.readyState==='loading') document.addEventListener('DOMContentLoaded', function(){ setTimeout(_inject,300); setTimeout(_injectBulkBtn,350); });
  else { setTimeout(_inject,300); setTimeout(_injectBulkBtn,350); }
})();

/* ===== ver.20261006.01: 赤字モード（書類の値クリックで文字色を赤⇔黒） =====
 * 「🔴 赤字」ボタン(#redModeBtn)があるページで動作。モードON中に
 * プレビューの値（.f[data-bind]）をクリックすると赤字⇔黒字が切り替わる。
 * 状態は hidden の #es_redState（または #f_redstate）にJSONで保持し、
 * 各書類のDB保存（emp_sets / saveFormGeneric）で一緒に保存・復元される。
 */
window._redMode = false;
function _redGet(){
  var e=document.getElementById('es_redState')||document.getElementById('f_redstate');
  if(!e||!e.value) return {};
  try{ var o=JSON.parse(e.value); return (o&&typeof o==='object'&&!Array.isArray(o))?o:{}; }catch(_e){ return {}; }
}
function _redPut(o){
  var e=document.getElementById('es_redState')||document.getElementById('f_redstate');
  if(e) e.value=(o&&Object.keys(o).length)?JSON.stringify(o):'';
}
function applyRedMarks(){
  var area=document.getElementById('pageArea'); if(!area) return;
  var set=_redGet();
  area.querySelectorAll('.f[data-bind]').forEach(function(sp){
    var key=sp.getAttribute('data-bind');
    if(set[key]){ sp.style.color='#dc2626'; sp.dataset.redmark='1'; }
    else if(sp.dataset.redmark){ sp.style.color=''; delete sp.dataset.redmark; }
  });
}
function toggleRedMode(){
  window._redMode=!window._redMode;
  var b=document.getElementById('redModeBtn');
  if(b){
    b.style.background=window._redMode?'#991b1b':'#dc2626';
    b.textContent=window._redMode?'🔴 赤字指定中':'🔴 赤字';
  }
  if(typeof showToast==='function') showToast(window._redMode
    ? '🔴 赤字モードON：書類の値をクリックすると赤⇔黒が切り替わります（終わったらもう一度ボタンを押してOFF）'
    : '赤字モードOFF（指定した赤字はDB保存で保持されます）');
}
document.addEventListener('click', function(e){
  if(!window._redMode) return;
  var area=document.getElementById('pageArea'); if(!area) return;
  var sp=(e.target&&e.target.closest)?e.target.closest('.f[data-bind]'):null;
  if(!sp || !area.contains(sp)) return;
  e.preventDefault(); e.stopPropagation();
  var key=sp.getAttribute('data-bind'); if(!key) return;
  var set=_redGet();
  if(set[key]) delete set[key]; else set[key]=1;
  _redPut(set);
  applyRedMarks();
}, true);
(function(){
  var _t=null;
  var mo=new MutationObserver(function(){ if(_t)clearTimeout(_t); _t=setTimeout(applyRedMarks,120); });
  function _arm(){ var a=document.getElementById('pageArea'); if(a) mo.observe(a,{childList:true,subtree:true}); }
  if(document.readyState==='loading') document.addEventListener('DOMContentLoaded', _arm);
  else _arm();
})();
/* ===== /赤字モード ===== */

/* ===== ver.20261013.01: 空欄チェックモード（未入力欄を黄色でハイライト） =====
 * 「🟡 空欄チェック」ボタン(#blankModeBtn)があるページで動作。
 * ONにすると未入力の欄（.f[data-bind]のプレースホルダ表示）だけ黄色の帯になり、
 * 印刷・PDFにも黄色が出る（print-color-adjust:exact）。書類上部に
 * 「黄色の箇所が空欄です…」の注意書きも印字される。保存はしない一時表示。
 */
window._blankMode = false;
(function(){
  var st=document.createElement('style');
  st.textContent='.f-blank{background:#fde047 !important;display:inline-block;min-width:5em;min-height:1em;border-radius:2px;-webkit-print-color-adjust:exact;print-color-adjust:exact;}'
    /* ON中は画面上の「値入り欄の黄色」を消し、必須の空欄だけが黄色に見えるようにする */
    +'body.blank-mode #pageArea .f[data-bind]{background:transparent !important;}'
    +'body.blank-mode #pageArea .f.f-blank[data-bind]{background:#fde047 !important;}'
    +'@media print{span.f.f-blank,span.f.f-blank[style*="monospace"],span.f.f-blank[style*="color:#aaa"]{'
    +'visibility:visible !important;display:inline-block !important;color:transparent !important;'
    +'background:#fde047 !important;-webkit-print-color-adjust:exact;print-color-adjust:exact;}}'
    +'.blank-note{position:absolute;top:2mm;left:0;right:0;text-align:center;font-size:8pt;font-weight:600;color:#92400e;background:#fef9c3;padding:1px 0;-webkit-print-color-adjust:exact;print-color-adjust:exact;}';
  if(document.head) document.head.appendChild(st);
  else document.addEventListener('DOMContentLoaded',function(){document.head.appendChild(st);});
})();
function applyBlankMarks(){
  var area=document.getElementById('pageArea'); if(!area) return;
  var on=!!window._blankMode;
  // ver.20261013.02: ページが必須リスト(window.BLANK_REQUIRED)を定義している場合は
  //   必須入力箇所のみを対象にする（任意欄の空欄は黄色にしない）。
  //   未定義ページは従来どおり全空欄を対象にする。
  var reqSet=null;
  if(on && typeof window.BLANK_REQUIRED==='function'){
    try{ reqSet={}; (window.BLANK_REQUIRED()||[]).forEach(function(k){ reqSet[k]=1; }); }catch(_e){ reqSet=null; }
  }
  area.querySelectorAll('.f[data-bind]').forEach(function(sp){
    var isEmpty=(sp.getAttribute('style')||'').indexOf('color:#aaa')>=0;
    var target=isEmpty && (!reqSet || reqSet[sp.getAttribute('data-bind')]);
    if(sp.style && sp.style.display==='none') target=false;   // ver.20261102.01: 業務区分の2つ目など、隠している欄は空欄扱いしない
    if(on&&target){ if(!sp.classList.contains('f-blank')) sp.classList.add('f-blank'); }
    else if(sp.classList.contains('f-blank')) sp.classList.remove('f-blank');
  });
  var note=area.querySelector('.blank-note');
  if(on){
    if(!note){
      var doc=area.querySelector('.doc');
      if(doc){
        try{ if(getComputedStyle(doc).position==='static') doc.style.position='relative'; }catch(_e){}
        var n=document.createElement('div');
        n.className='blank-note';
        n.textContent='※ 黄色の箇所が空欄です。ご確認のうえ、記入内容をお知らせください。';
        doc.insertBefore(n, doc.firstChild);
      }
    }
  }else if(note){ note.remove(); }
}
function toggleBlankMode(){
  window._blankMode=!window._blankMode;
  try{ document.body.classList.toggle('blank-mode', window._blankMode); }catch(_e){}
  var b=document.getElementById('blankModeBtn');
  if(b){
    b.style.background=window._blankMode?'#a16207':'#eab308';
    b.textContent=window._blankMode?'🟡 空欄の黄色を消す':'🟡 空欄を黄色で印刷（お客さま確認用）';   // ver.20261124.14: もう1つの「空欄チェック」と区別
  }
  applyBlankMarks();
  if(typeof showToast==='function') showToast(window._blankMode
    ? '🟡 空欄チェックON：未入力の欄が黄色で表示されます（印刷・PDFにも黄色が出ます）'
    : '空欄チェックOFF');
}
(function(){
  var _t=null;
  var mo=new MutationObserver(function(){ if(!window._blankMode) return; if(_t)clearTimeout(_t); _t=setTimeout(applyBlankMarks,150); });
  function _arm(){ var a=document.getElementById('pageArea'); if(a) mo.observe(a,{childList:true,subtree:true}); }
  if(document.readyState==='loading') document.addEventListener('DOMContentLoaded', _arm);
  else _arm();
})();
/* ===== /空欄チェックモード ===== */

/* ===== ver.20261026.01: 利用ログ（saysay_logs） =====
   だれが（ログインメール）・どの書類（doc_key/ファイル名）で・どの案件IDを
   読み込んだか（load）、いつPDF印刷したか（print）、いつDB保存したか（save）を
   Supabase の saysay_logs テーブルに記録する。
   - user_email: 親index.htmlのログイン（SELECT_CASEで渡されるトークン）から取得
   - session_id: 画面を開くたびに変わるID。load→print を紐づけて所要時間を出す
   - ms_since_load: 案件読込からの経過ミリ秒（printの行＝書類作成にかかった時間）
   記録はfire-and-forget。失敗しても書類作成・印刷には影響しない。 */
var _SLOG_SESSION=(Math.random().toString(36).slice(2,10)+Date.now().toString(36));
var _SLOG_LOADED_AT=null;
var _SLOG_CTX={caseId:'',companyId:''};
function _slogCtxFromInfo(info){ try{ _SLOG_CTX={caseId:String((info&&info.caseId)||''), companyId:String((info&&info.companyId)||'')}; }catch(_e){} }
// ver.20261111.12: 書類が自分で案件を読む場合（1-17号・推薦表など loadCaseToForm を使わない書類）でも、どの案件か・開いてからの時間を記録する
window.addEventListener('message', function(e){
  try{
    if(!e.data || e.data.type!=='SELECT_CASE') return;
    var info=e.data.info||{}; if(!info.caseId) return;
    var t0=Date.now();
    setTimeout(function(){
      try{
        if(_SLOG_CTX.caseId===String(info.caseId)) return;   // ふつうの書類は loadCaseToForm が記録済み
        _SLOG_LOADED_AT=t0; _slogCtxFromInfo(info); window._prLast=null; window._slogFb=String(info.caseId); slog('load');
      }catch(_e){}
    }, 3000);
  }catch(_e){}
});
function _slogUser(){
  // ①Saysayのログイン情報（supabase-js が localStorage に保存。同一ドメインなので書類ページからも読める）
  try{
    var raw=null;
    try{ raw=localStorage.getItem('sb-ehwlgbwpycglmopiqyty-auth-token'); }catch(_ls){}
    if(!raw){ try{ for(var i=0;i<localStorage.length;i++){ var k=localStorage.key(i); if(/^sb-.*-auth-token$/.test(k||'')){ raw=localStorage.getItem(k); break; } } }catch(_ls2){} }
    if(raw){
      var o=JSON.parse(raw); if(Array.isArray(o)) o=o[0];
      var em=o && ((o.user && o.user.email) || (o.currentSession && o.currentSession.user && o.currentSession.user.email));
      if(em) return em;
    }
  }catch(_e0){}
  // ②受け取ったトークン（SELECT_CASE 同梱）③親画面
  try{
    var tok=window.__OFUSA_SB_TOKEN||'';
    if(!tok){ try{ if(window.parent&&window.parent!==window&&window.parent.IDX_TOKEN) tok=window.parent.IDX_TOKEN; }catch(_x){} }
    if(tok&&String(tok).split('.').length>=3){
      var b=String(tok).split('.')[1].replace(/-/g,'+').replace(/_/g,'/');
      while(b.length%4) b+='=';
      var p=JSON.parse(decodeURIComponent(escape(atob(b))));
      return p.email||p.sub||'';
    }
  }catch(_e){}
  return '';
}
// ver.20261029.01: 案シスで選んだ担当者名（共有アカウント mail@ でも、ログイン時に選んだ人を記録する）
function _slogUserName(){
  try{ if(window.parent&&window.parent!==window&&window.parent.currentUser) return String(window.parent.currentUser); }catch(_p){}
  try{ return String(localStorage.getItem('ofusa_currentUser')||''); }catch(_l){}
  return '';
}
function _slogBuild(event, extra){
    var key=''; try{ key=(typeof _dgjInferDocKey==='function')?(_dgjInferDocKey()||''):''; }catch(_k){}
    var who=''; try{ who=(typeof _printApplicantName==='function')?(_printApplicantName()||''):''; }catch(_w){}
    var body={ event:String(event||''), user_email:_slogUser(), user_name:_slogUserName(), doc_key:key,
      file:(location.pathname.split('/').pop()||''),
      case_id:_SLOG_CTX.caseId, company_id:_SLOG_CTX.companyId,
      applicant:who, session_id:_SLOG_SESSION,
      ms_since_load:(_SLOG_LOADED_AT?(Date.now()-_SLOG_LOADED_AT):null) };
    if(extra){ for(var k in extra){ if(Object.prototype.hasOwnProperty.call(extra,k)) body[k]=extra[k]; } }
    if(body.event==='print' && !(extra&&extra.meta)){ try{ var _pd=_prDiff(); if(_pd) body.meta=_pd; }catch(_p){} }   // ver.20261111.12: 印刷し直しの理由
    if(body.event==='save' && !body.meta){ try{ var _mi=_miCollect(); if(_mi) body.meta=_mi; }catch(_m){} }   // ver.20261109.03: 手入力の記録
    return body;
}
window._slogBody=function(event, extra){ try{ return _slogBuild(event, extra); }catch(e){ return null; } };   // ver.20261109.08: まとめPDFの記録用
function slog(event, extra){
  try{
    if(window._docCheckMode) return;   // ver.20261116.15: 全書類チェックで開いただけのときは利用ログに残さない
    var body=_slogBuild(event, extra);
    fetch(SB_URL+'/rest/v1/saysay_logs',{method:'POST',keepalive:true,
      headers:{'apikey':SB_KEY,'Authorization':'Bearer '+(function(){ try{ var t=_sbToken(); return _sbUserTokOk(t)?t:SB_KEY; }catch(_t){ return SB_KEY; } })(),'Content-Type':'application/json','Prefer':'return=minimal'},   // ver.20261221: 低-21 ログもログインした職員として書く（公開用の鍵では書けなくするため）
      body:JSON.stringify(body)}).catch(function(){});
  }catch(_e){}
}
/* ver.20261109.03: 役職＋氏名をつなぐ（氏名の頭に役職が入っていれば二重にしない） */
var _AUTHOR_TITLE_RE=/^(代表取締役社長|代表取締役会長|代表取締役副社長|代表取締役|取締役社長|取締役|代表理事長|代表理事|理事長|専務理事|常務理事|理事|代表社員|業務執行社員|代表者|代表|社長|会長|副社長|専務|常務|組合長|事務局長|施設長|院長|園長|所長|工場長|支配人|部長|課長)/;
function _authorJoin(title, name){
  var t=String(title||'').replace(/\s+$/,'').trim(), n=String(name||'').trim();
  if(!n) return t;
  if(!t) return n;
  var nn=n.replace(/[\s　]/g,''), tt=t.replace(/[\s　]/g,'');
  if(nn.indexOf(tt)===0 || _AUTHOR_TITLE_RE.test(nn)) return n;   // 氏名の側に役職が入っている
  return t+'　'+n;
}
window._authorJoin=_authorJoin;
function _srcEmpSet(){
  if(window._empLoadedSet && Object.keys(window._empLoadedSet).length) return window._empLoadedSet;
  var R=window._srcRows||{}, co=R.companies, ca=R.cases;
  if(co && Array.isArray(co.emp_sets)){ var i=parseInt((ca&&ca.emp_set_idx)||((window._lastCaseInfo||{}).empSetIdx)||'',10); if(!isNaN(i) && co.emp_sets[i]) return co.emp_sets[i]; }
  return null;
}
/* ===== ver.20261109.07: 1-6号 雇用条件書の印刷前チェック =====
   印刷・PDFの前に、必須欄の空欄・計算の検算（支払概算総額／控除合計／手取り）・最低賃金・建設の報酬基準などを確かめ、
   問題があれば一覧で知らせる（そのまま印刷するか選べる）。計算の判定は AI判定と同じ _aiCheck16Local を使う。 */
function _p16MonthHours(){
  var h=_mw16_num('es_monthlyH'), m=_mw16_num('es_monthlyMin');
  return h ? Math.round((h+(m||0)/60)*100)/100 : 0;
}
/* ver.20261119.10: 換算時給の割る数＝1か月平均の所定労働時間（労働基準法施行規則19条1項4号・最低賃金法施行規則2条）。
   月によって所定労働時間が違うときは「1年間の所定労働時間÷12」。年間の欄があればそれを使い、なければ月の欄。
   → （月給＋手当）×12 ÷ 年間所定労働時間 と同じ */
function _p16AvgMonthHours(){
  var yh=_mw16_num('es_yearlyH'), ym=_mw16_num('es_yearlyMin');
  if(yh){ var y=yh+(ym||0)/60; return {h:y/12, year:y}; }
  var h=_p16MonthHours(); return {h:h, year:0};
}
function _p16DayHours(){ var h=_mw16_num('es_dailyHours'), m=_mw16_num('es_dailyMins'); return h ? h+(m||0)/60 : 0; }
// 換算時給（端数を丸める前）。月給：（月給＋手当）÷1か月平均。日給：日給÷1日の所定労働時間 ＋ 手当÷1か月平均（労基則19条1項3号・4号）
function _p16HourlyExactCore(){
  var A=_p16AvgMonthHours(), mh=A.h; if(!mh) return 0;
  var mo=_mw16_num('es_salaryMonthly'), dy=_mw16_num('es_salaryDaily');
  var al=0; for(var i=1;i<=6;i++){ var aa=_mw16_num('es_a'+i+'Amt'); if(aa && _p16AllowIn(i)) al+=aa; }
  if(mo) return (mo+al)/mh;
  if(dy){
    var dh=_p16DayHours(); if(dh) return dy/dh + al/mh;
    var md=String(_mw16_val('es_monthlyDays')).normalize('NFKC'); md=/^\d+(\.\d+)?$/.test(md)?Number(md):0;
    return md ? (dy*md+al)/mh : 0;
  }
  return 0;
}
// ver.20261109.08: 時給・日給のとき、換算月給を自動で入れる（月給のときは何もしない）
// ver.20261112.03: 式を年間で割る形に変更。時給×年間所定労働時間÷12／日給×年間所定労働日数÷12
//   （年間の欄が空のときだけ、これまでどおり月の時間・日数で出す）。
//   これから入れる書類だけ：読み込んだ時点で換算月給に値がある書類は変えず、この画面で給与・時間・日数を直したときに計算し直す。
function _p16YearHours(){
  var h=_mw16_num('es_yearlyH'), m=_mw16_num('es_yearlyMin');
  return h ? h+(m||0)/60 : 0;
}
function _p16AutoCalcMonthly(force){
  try{
    var e=document.getElementById('es_calcMonthly'); if(!e) return;
    if(_mw16_num('es_salaryMonthly')) return;
    if(e.dataset.manualCalc==='1') return;   // この画面で換算月給を手で入れたときは変えない
    if(force!==true && String(e.value||'').trim()!=='' && e.dataset.autofill!=='1') return;   // 入っている値（作成済みの書類）は変えない
    var hr=_mw16_num('es_salaryHourly'), dy=_mw16_num('es_salaryDaily'), mh=_p16MonthHours(), yh=_p16YearHours();
    var md=String(_mw16_val('es_monthlyDays')).normalize('NFKC'); md=/^\d+(\.\d+)?$/.test(md)?Number(md):0;
    var yd=String(_mw16_val('es_yearlyDays')).normalize('NFKC'); yd=/^\d+(\.\d+)?$/.test(yd)?Number(yd):0;
    var v=0;
    if(hr) v = yh ? Math.round(hr*yh/12) : (mh ? Math.round(hr*mh) : 0);
    else if(dy) v = yd ? Math.round(dy*yd/12) : (md ? Math.round(dy*md) : 0);
    if(!v) return;
    var s=v.toLocaleString('ja-JP'); if(e.value===s) return;
    e.value=s; e.dataset.autofill='1'; e.dispatchEvent(new Event('input',{bubbles:true}));
    if(typeof window._p16TaxRecalc==='function') window._p16TaxRecalc();   // 税金・社会保険料・雇用保険料も計算し直す（自動の欄だけ）
  }catch(err){}
}
// ver.20261111.10: 月給・日給の人の「換算時給」を自動で入れる
//   月給：（月給＋割増の計算に入れる手当）÷ 月の所定労働時間　／　日給：（日給×月の日数＋手当）÷ 月の所定労働時間
//   1円未満は切り捨て（最低賃金と比べるとき、上に丸めて超えたように見せないため）。
//   入れるのは ① 空欄のとき ② この画面で月給・時間・手当を直したとき。案シスに入っている値は、読み込んだだけでは変えない（印刷前チェックで食い違いを知らせる）。
//   換算時給をこの画面で手で入れたら、それ以降は変えない。
var _P16_EXALLOW=/固定残業|みなし|残業|時間外|深夜|夜勤|休日出勤|通勤|家族|扶養|住宅|別居|子女|精勤|皆勤|臨時|賞与/;
/* ver.20261119.10: 換算時給（1時間当たりの金額）に入れる手当を、法令どおりに決める（労働基準法37条5項・施行規則21条）。
   割増賃金の基礎から除けるのは、次の7つだけ（限定列挙）。これ以外の手当は全部入れる：
     ①家族手当 ②通勤手当 ③別居手当 ④子女教育手当 ⑤住宅手当 ⑥臨時に支払われた賃金 ⑦1か月を超える期間ごとに支払われる賃金
   ①〜⑤は名前ではなく中身で決まる：人数・距離・費用などに応じて額が変わるものだけ除ける。全員同じ額（一律）なら入れる。
   固定残業代・時間外・深夜・休日の割増賃金は、割増賃金そのものなので入れない。
   → 手当ごとに「中身（種類）」と、①〜⑤なら「払い方」を選ぶ。入れる／入れないはそこから決まる（自由に切り替えない）。
   はじめは名前から種類を推測。通勤・住宅手当は、はじめは「決まった額（入れる）」。家族・別居・子女教育で払い方が未選択のときは「入れない」で計算し、⚠️確認してもらう。
   選んだものは雇用条件セットの hourlyAllowSel（「手当名=種類:払い方;…」）に保存。
   ※ 最低賃金の判定は別のきまり（最低賃金法：精皆勤・通勤・家族手当、割増賃金などを除く）で、ここでは変えない。 */
var _P16_HKIND={
  reg:   {l:'毎月決まって払う手当', inc:1, why:'法律で除く7つに当たらないので、入れます（精皆勤・処遇改善・資格・役職なども同じ）'},
  kazoku:{l:'①家族手当', q:1, why:'扶養家族の人数に応じて額が変わるものだけ除けます'},
  tsukin:{l:'②通勤手当', q:1, why:'通勤の距離や費用に応じて額が変わるものだけ除けます'},
  bekkyo:{l:'③別居手当', q:1, why:'別居の事情に応じて払うものだけ除けます'},
  shijo: {l:'④子女教育手当', q:1, why:'子どもの人数などに応じて額が変わるものだけ除けます'},
  jutaku:{l:'⑤住宅手当', q:1, why:'家賃・ローンなど住宅の費用に応じて額が変わるものだけ除けます（住宅の形態ごとに同じ額・全員同じ額は入れる）'},
  rinji: {l:'⑥臨時に払うもの', inc:0, why:'結婚手当など臨時に払うものは法律で除きます'},
  over1m:{l:'⑦1か月を超えるごとに払うもの', inc:0, why:'賞与など1か月を超えるごとに払うものは法律で除きます'},
  wari:  {l:'割増賃金（固定残業・時間外・深夜・休日）', inc:0, why:'割増賃金そのものなので入れません（深夜の時間に関係なく毎月同じ額の夜勤手当なら「毎月決まって払う手当」）'}
};
var _P16_HKORD=['reg','kazoku','tsukin','bekkyo','shijo','jutaku','rinji','over1m','wari'];
function _p16GuessKind(name){
  name=String(name||'');
  if(/固定残業|みなし|残業|時間外|深夜|夜勤|休日出勤|休日労働|休出/.test(name)) return 'wari';
  if(/家族|扶養|配偶者/.test(name)) return 'kazoku';
  if(/通勤|交通/.test(name)) return 'tsukin';
  if(/別居|単身赴任/.test(name)) return 'bekkyo';
  if(/子女|子ども|子供|教育/.test(name)) return 'shijo';
  if(/住宅|家賃|住居/.test(name)) return 'jutaku';
  if(/臨時|祝金|祝い金|見舞|結婚/.test(name)) return 'rinji';
  if(/賞与|ボーナス|一時金|期末|年末|決算/.test(name)) return 'over1m';
  return 'reg';
}
function _p16SelGet(){
  var o={}, e=document.getElementById('es_hourlyAllowSel'); if(!e) return o;
  String(e.value||'').split(/[;；\n]/).forEach(function(t){ var m=t.match(/^\s*(.+?)\s*=\s*([a-z0-9]+)(?::([a-z]*))?\s*$/); if(m && _P16_HKIND[m[2]]) o[m[1]]={k:m[2], h:m[3]||''}; });
  return o;
}
function _p16SelSet(o){
  var e=document.getElementById('es_hourlyAllowSel'); if(!e) return;
  e.value=Object.keys(o).map(function(k){ return k+'='+o[k].k+(o[k].h?':'+o[k].h:''); }).join(';');
  try{ e.dispatchEvent(new Event('input',{bubbles:true})); }catch(_e){}
}
// 手当1つの判定 {kind, how, inc, need(払い方が未選択), guessed, why}
function _p16AllowInfo(i){
  var nm=String(_mw16_val('es_a'+i+'Name')||'').trim(), o=_p16SelGet(), s=nm&&o[nm];
  var kind=s?s.k:_p16GuessKind(nm), how=s?s.h:'', K=_P16_HKIND[kind]||_P16_HKIND.reg;
  if(!how && (kind==='tsukin'||kind==='jutaku')) how='ichiritsu';   // 通勤・住宅手当は、はじめは「決まった額（入れる）」。額が変わる払い方なら選び直す
  var inc, need=false, why=K.why;
  if(K.q){
    if(how==='oujite'){ inc=false; why=K.l.replace(/^[①-⑤]/,'')+'：人数・距離・費用などに応じて額が変わる → 法律で除きます'; }
    else if(how==='ichiritsu'){ inc=true; why=K.l.replace(/^[①-⑤]/,'')+'：人数・距離・費用に関係なく決まった額 → 除けないので入れます'; }
    else { inc=false; need=true; }
  } else inc=!!K.inc;
  if(typeof window._ofAllowUnit==='function' && window._ofAllowUnit(i)){ inc=false; need=false; why='単価（1回・1日あたりなどの額）なので、月の決まった額には入れません'; }   // ver.20261212.03
  return {kind:kind, how:how, inc:inc, need:need, guessed:!s, why:why};
}
function _p16AllowIn(i){ return _p16AllowInfo(i).inc; }
window._p16AllowIn=_p16AllowIn; window._p16AllowInfo=_p16AllowInfo;
(function(){
  if(!/(^|\/)(1_6|15_7)(_[a-z]{2,})?\.html$/.test(location.pathname)) return;
  function g(id){ return document.getElementById(id); }
  function esc(t){ return String(t==null?'':t).replace(/[&<>"]/g,function(c){ return {'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]; }); }
  function yen(n){ return Number(n||0).toLocaleString('ja-JP'); }
  function setup(){
    var ch=g('es_calcHourly'); if(!ch || g('_hasPanel')) return;
    if(!g('es_hourlyAllowSel')){ var h=document.createElement('input'); h.type='hidden'; h.id='es_hourlyAllowSel'; ch.parentNode.appendChild(h); }
    var st=document.createElement('style'); st.textContent='#_hasPanel{margin:4px 0 8px;border:1px solid #c7d2fe;background:#f5f7ff;border-radius:8px;padding:7px 8px;font-size:11px;color:#1f2937;line-height:1.5}'
      +'#_hasPanel .ht{font-weight:800;color:#3730a3;font-size:11.5px}#_hasPanel .hs{font-size:10px;color:#64748b;margin-bottom:4px}#_hasPanel .hr{padding:5px 0;border-top:1px dashed #dbe3ff}'
      +'#_hasPanel .h1{display:flex;align-items:center;gap:6px}#_hasPanel .h1 b{flex:1;min-width:0;font-size:11.5px}#_hasPanel .hw{font-size:10px;color:#64748b}'
      +'#_hasPanel .hb{flex-shrink:0;font-size:10.5px;font-weight:800;border-radius:5px;padding:1px 8px}#_hasPanel .hb.in{background:#4f46e5;color:#fff}#_hasPanel .hb.out{background:#64748b;color:#fff}#_hasPanel .hb.need{background:#f59e0b;color:#fff}'
      +'#_hasPanel select{font-size:10.5px;padding:2px 3px;border:1px solid #c7d2fe;border-radius:5px;background:#fff;max-width:100%;margin-top:3px}#_hasPanel .h2{display:flex;flex-wrap:wrap;gap:4px;align-items:center}'
      +'#_hasPanel .hg{font-size:9.5px;color:#6366f1}#_hasPanel .hq{margin-top:3px;background:#fffbeb;border:1px solid #fcd34d;border-radius:6px;padding:4px 6px}#_hasPanel .hq label{display:block;font-size:10.5px;cursor:pointer}'
      +'#_hasPanel .hf{margin-top:5px;padding-top:5px;border-top:1px solid #c7d2fe;font-weight:700;color:#0f2040}#_hasPanel a{color:#2563eb;cursor:pointer;font-size:10px;text-decoration:underline}#_hasPanel .hx{color:#b45309;font-size:10px;margin-top:3px}';
    document.head.appendChild(st);
    var pn=document.createElement('div'); pn.id='_hasPanel';
    (ch.closest('.fg')||ch).insertAdjacentElement('afterend', pn);
    pn.addEventListener('change', function(ev){
      var t=ev.target, i=+(t.getAttribute('data-hi')||0); if(!i) return;
      var nm=String(_mw16_val('es_a'+i+'Name')||'').trim(); if(!nm) return;
      var o=_p16SelGet(), cur=_p16AllowInfo(i);
      if(t.hasAttribute('data-hk')){ var k=t.value; o[nm]={k:k, h:(_P16_HKIND[k]&&_P16_HKIND[k].q&&k===cur.kind)?cur.how:''}; }
      else if(t.hasAttribute('data-hh')){ o[nm]={k:cur.kind, h:t.value}; }
      _p16SelSet(o); recalc();
    });
    pn.addEventListener('click', function(ev){ if(ev.target.closest('[data-hauto]')){ var e=g('es_calcHourly'); if(e) delete e.dataset.manualCalc; recalc(); } });
    render(); setInterval(render, 1500);
  }
  function recalc(){ try{ if(typeof _p16AutoCalcHourly==='function') _p16AutoCalcHourly(true); }catch(e){} try{ if(typeof p==='function') p(); }catch(e){} render(true); }
  var _sig='';
  function render(force){
    var pn=g('_hasPanel'); if(!pn) return;
    var mo=_mw16_num('es_salaryMonthly'), dy=_mw16_num('es_salaryDaily');
    var rows=[], sum=0, nNeed=0;
    for(var i=1;i<=6;i++){ var nm=String(_mw16_val('es_a'+i+'Name')||'').trim(), am=_mw16_num('es_a'+i+'Amt'); if(!nm && !am) continue; rows.push({i:i,nm:nm,am:am,u:!!(window._ofAllowUnit&&window._ofAllowUnit(i))}); }
    var A=_p16AvgMonthHours(), mh=A.h, dh=_p16DayHours(), ch=g('es_calcHourly'), man=!!(ch&&ch.dataset.manualCalc==='1');
    var sig=JSON.stringify([mo,dy,rows,mh,dh,_mw16_val('es_hourlyAllowSel'),man,ch&&ch.value,_mw16_val('es_monthlyDays')]);
    if(!force && sig===_sig) return; _sig=sig;
    if(!mo && !dy){ pn.style.display='none'; return; }   // 時給の人は使わない
    pn.style.display='';
    var h='<div class="ht">🧮 換算時給に入れる手当（労働基準法37条5項・施行規則21条）</div>'
      +'<div class="hs">除けるのは ①家族 ②通勤 ③別居 ④子女教育 ⑤住宅手当 ⑥臨時のもの ⑦1か月を超えるごとのもの と割増賃金だけ。それ以外は全部入れます。①〜⑤は払い方で決まります。</div>';
    if(!rows.length) h+='<div class="hw">手当はありません（'+(mo?'月給':'日給')+'だけで計算します）</div>';
    rows.forEach(function(r){
      var f=_p16AllowInfo(r.i), K=_P16_HKIND[f.kind];
      if(f.inc && r.am) sum+=r.am; if(f.need) nNeed++;
      var badge=f.need?'<span class="hb need">払い方を選ぶ</span>':(f.inc?'<span class="hb in">入れる</span>':'<span class="hb out">入れない</span>');
      h+='<div class="hr"><div class="h1"><b>'+esc(r.nm||('手当'+r.i))+' <span style="font-weight:600;">'+(r.am?yen(r.am)+'円':'（金額なし）')+'</span></b>'+badge+'</div>';
      if(r.nm){
        h+='<div class="h2"><select data-hi="'+r.i+'" data-hk="1" title="この手当の中身（名前ではなく、払う理由で選ぶ）">'+_P16_HKORD.map(function(k){ return '<option value="'+k+'"'+(k===f.kind?' selected':'')+'>'+esc(_P16_HKIND[k].l)+'</option>'; }).join('')+'</select>'
          +(f.guessed?'<span class="hg">名前から推測</span>':'')+'</div>';
        if(K.q){
          h+='<div class="hq"><div class="hw" style="color:#92400e;font-weight:700;">'+esc(K.why)+'。この会社の払い方は？</div>'
            +'<label><input type="radio" name="_hh'+r.i+'" data-hi="'+r.i+'" data-hh="1" value="oujite"'+(f.how==='oujite'?' checked':'')+'> 人数・距離・費用などに応じて額が変わる（→ 入れない）</label>'
            +'<label><input type="radio" name="_hh'+r.i+'" data-hi="'+r.i+'" data-hh="1" value="ichiritsu"'+(f.how==='ichiritsu'?' checked':'')+'> 人数・距離・費用に関係なく決まった額（全員同じ額など）（→ 入れる）</label></div>';
          if(f.how) h+='<div class="hw">'+esc(f.why)+'</div>';
        } else h+='<div class="hw">'+esc(f.why)+'</div>';
      }
      h+='</div>';
    });
    var v=_p16CalcHourlyValue();
    if(v){
      var hh=function(x){ return String(Math.round(x*100)/100); };
      var div=A.year ? ' × 12 ÷ 年間の所定 '+hh(A.year)+'時間' : ' ÷ 月の所定 '+hh(mh)+'時間';
      var f;
      if(mo) f='（月給 '+yen(mo)+(sum?' ＋ 手当 '+yen(sum):'')+'）'+div;
      else if(dh) f='日給 '+yen(dy)+' ÷ 1日の所定 '+hh(dh)+'時間'+(sum?' ＋ 手当 '+yen(sum)+div:'');
      else { var md=String(_mw16_val('es_monthlyDays')).normalize('NFKC'); md=/^\d+(\.\d+)?$/.test(md)?Number(md):0; f='（日給 '+yen(dy)+'×'+md+'日'+(sum?' ＋ 手当 '+yen(sum):'')+'）'+div; }
      h+='<div class="hf">'+f+' ＝ <span style="color:#4338ca;">'+yen(v)+'円</span>（1円未満切り捨て）</div>'
        +'<div class="hw">割る時間は1か月平均の所定労働時間（労働基準法施行規則19条）。'+(A.year?'年間の所定労働時間 ÷ 12 で出しています。':'<b style="color:#b45309;">年間の所定労働時間が空なので、月の時間で割っています。</b>')+'</div>';
      if(nNeed) h+='<div class="hx">⚠️ 払い方を選んでいない手当が '+nNeed+'件あります（今は入れずに計算しています）。雇用条件書・賃金規程などで確かめて選んでください。</div>';
      if(man && _mw16_num('es_calcHourly')!==v) h+='<div class="hx">換算時給を手で入れているので、自動では変わりません。<a data-hauto="1">計算した値にする</a></div>';
    } else h+='<div class="hw" style="margin-top:4px;">所定労働時間（年間または月）が入ると、ここに計算が出ます。</div>';
    pn.innerHTML=h;
  }
  window._p16HasRender=render;
  window.addEventListener('message', function(e){ try{ if(e.data && e.data.type==='SELECT_CASE'){ var h=g('es_hourlyAllowSel'); if(h) h.value=''; _sig=''; } }catch(_e){} });   // 前の案件の選び方を持ち越さない（読み込みは後から非同期）
  if(document.readyState==='loading') document.addEventListener('DOMContentLoaded', setup); else setup();
})();
function _p16CalcHourlyValue(){ var x=_p16HourlyExactCore(); return x ? Math.floor(x+1e-9) : 0; }   // ver.20261119.10: 1か月平均の所定労働時間で割る（年間÷12）
function _p16CalcHourlyExact(){ return _p16HourlyExactCore(); }   // ver.20261117.12: 端数を丸める前の値（四捨五入で入っている値を、計算違いとみなさないため）
function _p16AutoCalcHourly(force){
  try{
    var e=document.getElementById('es_calcHourly'); if(!e) return;
    if(e.dataset.manualCalc==='1') return;
    if(!_mw16_num('es_salaryMonthly') && !_mw16_num('es_salaryDaily')) return;   // 時給の人は何もしない（欄は「月給・日給の場合」）
    if(!force && String(e.value||'').trim()!=='') return;
    var v=_p16CalcHourlyValue(); if(!v) return;
    var s=v.toLocaleString('ja-JP'); if(e.value===s) return;
    e.value=s; e.dataset.autofill='1'; e.dispatchEvent(new Event('input',{bubbles:true}));
  }catch(err){}
}
window._p16AutoCalcHourly=_p16AutoCalcHourly;
/* ver.20261117.12: 書類を開いたとき、案シスに入っている換算時給が計算（〔月給＋割増の計算に入れる手当〕÷月の所定労働時間）と違えば、計算し直す。
   これまでは案シスの値（古い月給や時間で出したもの）をそのまま使っていて、多くの書類で手で直していた。直したときは知らせる。この画面で手で入れたら変えない
   ver.20261211.04: 書きかえるのはやめ、空のときに入れるだけ・ちがうときは黄色で知らせるだけにした */
function _p16HourlyOnLoad(){
  try{
    var e=document.getElementById('es_calcHourly'); if(!e) return;
    if(e.dataset.manualCalc==='1' || (typeof _editMode!=='undefined' && _editMode) || window._htmlFrozen) return;
    if(!_mw16_num('es_salaryMonthly') && !_mw16_num('es_salaryDaily')) return;
    var v=_p16CalcHourlyValue(); if(!v) return;
    var cur=_mw16_num('es_calcHourly');
    if(!cur){ _p16AutoCalcHourly(false); return; }
    if(cur===v || Math.abs(cur-_p16CalcHourlyExact())<1) return;   // 1円未満の差（切り捨て・四捨五入のちがい）はそのまま
    // ver.20261211.04: 開いたときは書きかえない（最後に入れて保存した数字を残す）。計算とちがうときは黄色で知らせるだけ。
    //   固定残業代が月給に入っている会社（HUGEなど）で、正しい値（固定残業代を引いた時給）を毎回まちがった値に戻していたため。
    //   直したいときは、チェックの「計算の値にする」ボタンか、月給・手当・時間を入れ直す（入れ直したときは今までどおり自動で計算する）
    var s=v.toLocaleString('ja-JP');
    e.style.background='#fef3c7'; e.title='計算（月給＋手当 ÷ 月の所定労働時間）では '+s+' 円です。固定残業代が月給に入っている場合などは、このままでかまいません';
  }catch(err){}
}
window._p16HourlyOnLoad=_p16HourlyOnLoad;
// ver.20261109.09: 読み込んだあと、人が手で直した雇用条件の欄（案シスの値と違うもの）
function _p16ChangedFields(){
  var out=[], base=window._empBaseline, touched=window._miV0||{};
  if(!base || ((typeof _editMode!=='undefined')&&_editMode)) return out;
  document.querySelectorAll('[id^="es_"]').forEach(function(el){
    if(!Object.prototype.hasOwnProperty.call(touched, el.id)) return;          // 触っていない欄（自動で入ったもの）は除く
    if(/En$/.test(el.id)) return;                                               // 訳の欄は一覧に出さない（保存はされる）
    var b=String(base[el.id]==null?'':base[el.id]), v=String(el.value==null?'':el.value);
    if(b===v) return;
    var lb=''; try{ lb=(typeof _miLabel==='function')?_miLabel(el):el.id; }catch(e){ lb=el.id; }
    out.push({id:el.id, label:lb, from:b, to:v});
  });
  // ver.20261124.02: 「変更の範囲」の□を押したときも、保存するか聞く（雇用条件セットに残せば、同じセットのほかの人にも入る）
  try{ var cb0=window._p16CbBase, cs=window.cbState||{}; if(cb0) [['change_none_direct','Ⅱ 就業の場所の変更の範囲'],['change_none_disp','Ⅲ 業務の変更の範囲']].forEach(function(k){ var _b0=!!cb0[k[0]], _c0=!!cs[k[0]];   /* ver.20261201.10: はじめから■にするのをやめたので、決まっていない＝□ */ if(_c0!==_b0 && document.querySelector('[data-cbid="'+k[0]+'"]')) out.push({id:'cb:'+k[0], label:k[1], from:_b0?'■ 変更の可能性なし':'□', to:_c0?'■ 変更の可能性なし':'□'}); }); }catch(_c){}
  if(window._p16SkipSig && window._p16SkipSig===JSON.stringify(out)) return [];   // 「保存しないで印刷」を選んだあと、さらに直していなければ聞かない
  return out;
}
function _p16SavePrompt(){
  return new Promise(function(resolve){
    var ch=_p16ChangedFields(), sig=JSON.stringify(ch);
    var esc=function(x){ x=String(x==null?'':x); if(x.length>36) x=x.slice(0,36)+'…'; return x.replace(/[&<>"]/g,function(c){return {'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c];}); };
    var w=document.createElement('div'); w.id='p16SavePrompt';
    w.style.cssText='position:fixed;inset:0;background:rgba(15,23,42,.5);z-index:100000;display:flex;align-items:center;justify-content:center;font-family:sans-serif;';
    w.innerHTML='<div style="background:#fff;color:#1f2937;border-radius:12px;width:min(560px,94vw);max-height:86vh;display:flex;flex-direction:column;box-shadow:0 12px 40px rgba(0,0,0,.3);">'
      +'<div style="padding:14px 18px;border-bottom:1px solid #e2e8f0;"><div style="font-weight:800;font-size:15px;">💾 直した雇用条件を案シスにも保存しますか？</div>'
      +'<div style="font-size:12px;color:#475569;margin-top:3px;line-height:1.55;">保存すると、同じ雇用条件を使うほかの人の1-6号や、重要事項説明書・1-5号などにも正しい値が入ります。<br>保存しないと、次に開いたときはまた元の値に戻ります。</div></div>'
      +'<div style="overflow:auto;flex:1;padding:8px 18px;font-size:12px;">'+ch.slice(0,12).map(function(c){ return '<div style="padding:4px 0;border-bottom:1px solid #f1f5f9;"><b>'+esc(c.label)+'</b>：<span style="color:#94a3b8;text-decoration:line-through;">'+(esc(c.from)||'（空欄）')+'</span> → <span style="color:#0f766e;font-weight:700;">'+(esc(c.to)||'（空欄）')+'</span></div>'; }).join('')+(ch.length>12?'<div style="color:#64748b;padding-top:4px;">ほか '+(ch.length-12)+' か所</div>':'')+'</div>'
      +'<div style="padding:10px 18px;border-top:1px solid #e2e8f0;display:flex;gap:8px;justify-content:flex-end;flex-wrap:wrap;">'
      +'<button type="button" id="p16Cancel" style="padding:8px 12px;border:none;background:#f1f5f9;border-radius:8px;cursor:pointer;">やめる</button>'
      +'<button type="button" id="p16NoSave" style="padding:8px 12px;border:1px solid #cbd5e1;background:#fff;border-radius:8px;cursor:pointer;">この人だけ（保存しないで印刷）</button>'
      +'<button type="button" id="p16Save" style="padding:8px 16px;border:none;background:#0f766e;color:#fff;font-weight:700;border-radius:8px;cursor:pointer;">💾 保存して印刷</button></div></div>';
    document.body.appendChild(w);
    var done=function(v){ try{ w.remove(); }catch(e){} resolve(v); };
    w.querySelector('#p16Cancel').onclick=function(){ done(false); };
    w.querySelector('#p16NoSave').onclick=function(){ window._p16SkipSig=sig; try{ if(typeof slog==='function') slog('p16_nosave',{meta:{n:ch.length}}); }catch(e){} done(true); };
    w.querySelector('#p16Save').onclick=async function(){
      try{ w.remove(); }catch(e){}
      try{ if(typeof saveForm==='function') await saveForm(); }catch(e){ console.warn('[1-6 保存]', e); }
      // 保存できたら基準値が取り直されて「直した欄」がなくなる。キャンセルされたときは印刷しない
      if(typeof isEmpDirtyByForm==='function' && isEmpDirtyByForm()){ if(typeof showToast==='function') showToast('保存しなかったので、印刷はやめました'); resolve(false); return; }
      resolve(true);
    };
  });
}
function _p16BothPay(probs){ try{ var m=_mw16_num('es_salaryMonthly'), h=_mw16_num('es_salaryHourly'), d=_mw16_num('es_salaryDaily'); if(m && (h||d)) probs.push('⚠ 月給と'+(h?'時給':'日給')+'の両方が入っています（月給 '+m.toLocaleString('ja-JP')+'円／'+(h?'時給 '+h.toLocaleString('ja-JP'):'日給 '+d.toLocaleString('ja-JP'))+'円）。書類は月給になります。違う方を消してください'); }catch(e){} }
function _p16WrongLang(probs){ try{ if(typeof window._wlSummary==='function'){ var s=window._wlSummary(); if(s) probs.push('⛔ 訳が別の言語になっています（'+s+'）。左の「消して入れ直す」で直してください'); } }catch(e){} }
// ver.20261116.12: 1-6号も、訳が空の欄が残っていたら印刷前に知らせる
function _p16EmptyTr(probs){ try{ if(typeof window._efPairs==='function'){ var l=window._efPairs(); if(l.length) probs.push('⚠ 訳が空の欄が '+l.length+' か所あります（その行は日本語だけになります）。左の「🌐 訳が空いている欄をまとめて翻訳」で入れられます'); } }catch(e){} }
/* ver.20261124.02: 入管の追完で多かった所を、印刷前に知らせる
   ① Ⅱ就業の場所・Ⅲ業務の「変更の範囲」が選ばれていない（「変更の可能性なしの場合はチェックを」と追完7件）→ ⛔
   ② 雇入れ時の健康診断・初回の定期健康診断の年月が空欄（追完約20件）→ ⚠
   ③ 手当があるのに「計算方法」が空欄（「計算方法によっては最低賃金を下回る可能性」と追完11件）→ ⚠
   「変更の範囲」の□は、日本語の行と訳の行が別のチェックなので、片方を押したらもう片方も同じにする */
var _P16_CRPAIR={change_none_direct:'change_none_direct_id', change_none_direct_id:'change_none_direct', change_none_disp:'cb_auto_001', cb_auto_001:'change_none_disp'};
function _p16CbOn(id){
  var els=document.querySelectorAll('#pageArea [data-cbid="'+id+'"]'); if(!els.length) return null;
  for(var i=0;i<els.length;i++){ if(String(els[i].textContent||'').indexOf('■')>=0) return true; }
  return false;
}
/* ver.20261209.02: 夜勤（22時〜5時に働く時間がある）なら、定期健診は6か月以内ごとに1回（労働安全衛生規則第45条）。
   始業・終業とシフト1〜13を見て、深夜にかかる時間帯を返す。21:00〜9:00 のように日をまたぐ時間も見る */
function _p16NightSpans(){
  var out=[];
  try{
    var g=function(id){ var e=document.getElementById(id); return e?String(e.value||'').trim():''; };
    var tm=function(x){ x=String(x||'').normalize('NFKC').replace(/\s/g,''); var nx=/^翌/.test(x); x=x.replace(/^翌/,''); var m=x.match(/^(\d{1,2})(?:[:：時](\d{1,2})?分?)?$/); if(!m) return null; var h=+m[1], mi=+(m[2]||0); if(h>48||mi>59) return null; return h*60+mi+(nx?1440:0); };   // ver.20261211.03: 「翌09:00」も読む（前は読めず、夜勤なのに知らせが出なかった）
    var chk=function(a,b,lbl){ var s=tm(a), e=tm(b); if(s==null||e==null||s===e) return; if(e<s) e+=1440;
      var hit=[[0,300],[1320,1740],[2760,2880]].some(function(r){ return s<r[1] && e>r[0]; }); if(hit) out.push(lbl+' '+a+'〜'+b); };
    chk(g('es_startTime'), g('es_endTime'), '始業・終業');
    for(var i=1;i<=13;i++) chk(g('es_shift'+i+'Start'), g('es_shift'+i+'End'), 'シフト'+i);
  }catch(e){}
  return out;
}
function _p16NightHcMsg(){
  var n=_p16NightSpans(); if(!n.length || healthFreqIsHalf()) return '';
  return '夜勤（22時〜5時）にかかる時間があります（'+n.join('・')+'）。定期健康診断は「6か月以内ごとに1回」が必要です（労働安全衛生規則第45条）。「定期健診の頻度」を年2回（半年ごと）にしてください';
}
function _p16NightHcShow(){
  try{ var w=document.getElementById('hcNightWarn'); if(!w) return; var m=_p16NightHcMsg(); w.hidden=!m; w.textContent=m?'⛔ '+m:''; }catch(e){}
}
(function(){
  if(!/^1_6(_[a-z]{2})?\.html$/i.test(location.pathname.split('/').pop()||'')) return;
  function wrap(){ if(typeof window.p!=='function' || window.p._hcNight) return; var o=window.p; var w=function(){ var r=o.apply(this, arguments); _p16NightHcShow(); return r; }; w._hcNight=true; window.p=w; }
  window.addEventListener('load', function(){ wrap(); _p16NightHcShow(); setTimeout(function(){ wrap(); _p16NightHcShow(); }, 3000); });
  document.addEventListener('input', function(){ setTimeout(_p16NightHcShow, 50); }, true);
  document.addEventListener('change', function(){ setTimeout(_p16NightHcShow, 50); }, true);
  window.addEventListener('message', function(e){ try{ if(e.data && e.data.type==='SELECT_CASE'){ setTimeout(_p16NightHcShow, 2500); setTimeout(_p16NightHcShow, 5000); } }catch(_e){} });
})();
function _p16Tsuikan(probs){
  try{
    var _nm=_p16NightHcMsg(); if(_nm) probs.push('⛔ '+_nm);
    var g=function(id){ var e=document.getElementById(id); return e?String(e.value||'').trim():''; }, has=function(id){ return !!document.getElementById(id); };
    /* ver.20261201.10: 「変更の範囲」は必要なときだけ手で■にする（現場の依頼）。外れていても知らせない */
    var cr=[]; if(_p16CbOn('change_none_direct')===false) cr.push('Ⅱ 就業の場所'); if(_p16CbOn('change_none_disp')===false) cr.push('Ⅲ 従事すべき業務の内容');
    if(false && cr.length) probs.push('⚠ 「変更の範囲」の「変更の可能性なし」が外れています（'+cr.join('・')+'）。変更があるときは、その下に変更の範囲を書いてください（直接編集）。変更が無いなら、書類の□を押して■に戻し、💾保存してください。入管から追完が来ている所です');   // ver.20261124.03: はじめから■にしたので、外したときだけ知らせる
    var rn=['renewal_auto','renewal_pos','renewal_none'].filter(function(k){ return _p16CbOn(k)===true; });
    if(document.querySelector('#pageArea [data-cbid="renewal_auto"]')){
      if(rn.length>1) probs.push('⛔ 「契約の更新の有無」に■が '+rn.length+'つ付いています。1つだけにしてください（入管から「両方にチェックがある」と追完が来た所です）');
      else if(!rn.length) probs.push('⚠ 「契約の更新の有無」が選ばれていません（左の「更新の有無」か、書類の□を押してください）');
    }
    if(has('es_healthCheckY2')){
      var hc=[];
      // ver.20261201.10: 雇入れ時の健診は必要なときだけ手で入れるので、空でも知らせない
      if(!(g('es_healthCheckY')||g('es_healthCheckY2')) || !(g('es_healthCheckM')||g('es_healthCheckM2'))) hc.push('初回の定期健康診断');
      if(hc.length) probs.push('⚠ '+hc.join('・')+'の年月が空欄です（左の「初回定期健診」）。入管から「年月を記載してください」と追完が来ている所です');
    }
    var nc=[];
    for(var i=1;i<=6;i++){ if(!has('es_a'+i+'Calc')) continue; var nm=g('es_a'+i+'Name'), am=g('es_a'+i+'Amt'); if((nm||am) && !g('es_a'+i+'Calc')) nc.push(nm||('手当'+i)); }
    if(nc.length) probs.push('⚠ 手当の「計算方法」が空欄です（'+nc.join('・')+'）。入管から「手当によっては最低賃金を下回る可能性があるので、計算方法を記載」と追完が来ています。毎月決まった額なら、左の換算時給のパネルで「毎月決まって払う手当」を選ぶと「毎月定額で支給」が自動で入ります。条件で変わる手当（精皆勤など）は、条件と額を書いてください');
  }catch(e){ console.warn('[1-6 追完の多い所]', e); }
}
/* ver.20261124.04: 追完の多い所を、人が入れなくても埋まるようにする（空欄のときだけ。入っている値は変えない）
   ① 雇入れ時の健康診断の年月 … 案シスの雇用条件には「健康診断 受診年・月」が1つだけで、1-6号では初回の定期健診に使っている。
      雇入れ時の欄はほぼ全員空欄だったので、契約開始（＝雇入れ）の年月を入れる（安衛則43条：雇入れの際に行う）
   ② 手当の「計算方法」… 換算時給のパネルで「毎月決まって払う手当」か、①〜⑤を「決まった額（一律）」と選んだ手当は「毎月定額で支給」
      （名前からの推測だけのものは入れない：精皆勤のように条件で変わる手当があるため） */
var _P16_TEIGAKU={ja:'毎月定額で支給', id:'Dibayar dengan jumlah tetap setiap bulan', en:'Paid as a fixed amount every month', vi:'Trả cố định hằng tháng', th:'จ่ายเป็นจำนวนคงที่ทุกเดือน', ne:'हरेक महिना निश्चित रकम भुक्तानी', my:'လစဉ် ပုံသေပမာဏဖြင့် ပေးသည်', km:'បើកជាចំនួនថេររៀងរាល់ខែ', zh:'每月定额支付', tl:'Binabayaran bilang nakapirming halaga buwan-buwan', mn:'Сар бүр тогтмол дүнгээр олгоно', si:'සෑම මසකම ස්ථාවර මුදලක් ලෙස ගෙවනු ලැබේ', ko:'매월 정액 지급'};
function _p16Defaults(){
  try{
    if((typeof _editMode!=='undefined' && _editMode) || window._htmlFrozen) return false;
    var el=function(id){ return document.getElementById(id); }, g=function(id){ var e=el(id); return e?String(e.value||'').trim():''; };
    var mk=function(e, why){ e.dataset.autofill='1'; e.dataset.autoval=e.value; e.style.background='#fef3c7'; e.title=why; };
    var ch=false;
    var y2=el('es_healthCheckY2'), m2=el('es_healthCheckM2');
    if(false && y2 && m2 && !g('es_healthCheckY2') && !g('es_healthCheckM2')){   // ver.20261201.10: 雇入れ時の健診は自動で入れない（見落としのもと。必要なときだけ手で入れる。現場の依頼）
      var cy=String(g('es_contractStartY')).normalize('NFKC').replace(/年$/,''), cm=String(g('es_contractStartM')).normalize('NFKC').replace(/月$/,'');
      if(/^\d{4}$/.test(cy) && /^\d{1,2}$/.test(cm)){ y2.value=cy; m2.value=String(parseInt(cm,10)); mk(y2,'契約開始（雇入れ）の年月を入れました'); mk(m2,'契約開始（雇入れ）の年月を入れました'); ch=true; }
    }
    var sel=(typeof _p16SelGet==='function')?_p16SelGet():{}, L=(typeof _rcpLang==='function')?_rcpLang():'id';
    for(var i=1;i<=6;i++){
      var c=el('es_a'+i+'Calc'), nm=g('es_a'+i+'Name'); if(!c || !nm || g('es_a'+i+'Calc')) continue;
      var s=sel[nm]; if(!s) continue;
      var K=(typeof _P16_HKIND!=='undefined' && _P16_HKIND[s.k])||{};
      if(!(s.k==='reg' || (K.q && s.h==='ichiritsu'))) continue;
      c.value=_P16_TEIGAKU.ja; mk(c,'換算時給のパネルで「決まった額」と選んだ手当なので「毎月定額で支給」を入れました');
      var ce=el('es_a'+i+'CalcEn'); if(ce && !g('es_a'+i+'CalcEn') && _P16_TEIGAKU[L]){ ce.value=_P16_TEIGAKU[L]; ce.dataset.autofill='1'; }
      ch=true;
    }
    return ch;
  }catch(e){ console.warn('[1-6 空欄の自動入力]', e); return false; }
}
window._p16Defaults=_p16Defaults;
function _p16PrintCheck(){
  var g=function(id){ var e=document.getElementById(id); return e?String(e.value||'').trim():''; }, has=function(id){ return !!document.getElementById(id); };
  if(_p16Defaults() && typeof p==='function') p();   // ver.20261124.04
  var req=[['es_createY','作成日（年）'],['es_createM','作成日（月）'],['es_createD','作成日（日）'],['applicantName','宛先氏名'],['es_orgName','所属機関名'],['es_orgAddress','所属機関の所在地'],['es_orgTel','所属機関の電話番号'],['es_repName','代表者名'],
    ['es_contractStartY','契約開始（年）'],['es_contractEndY','契約終了（年）'],['es_officeAddress','就業場所の所在地'],['es_category','業務区分'],['es_monthlyH','月所定労働時間'],
    ['es_payCutoff','賃金締切日'],['es_payDay','賃金支払日'],['es_salaryTotal','支払概算総額'],['es_deductTotal','控除合計'],['es_netPay','手取り']];
  var miss=req.filter(function(x){ return has(x[0]) && !g(x[0]); }).map(function(x){ return x[1]; });
  if(has('es_salaryMonthly') && !g('es_salaryMonthly') && !g('es_salaryHourly')) miss.push('基本給（月額または時間給）');
  var probs=[];
  try{
    (_aiCheck16Local(window._check16RulesCache||null)||[]).forEach(function(c){ if(c.severity==='out'||c.severity==='warn') probs.push((c.severity==='out'?'⛔ ':'⚠ ')+c.title+'：'+c.detail); });
  }catch(e){ console.warn('[1-6 印刷前チェック]', e); }
  // ver.20261109.08: 時給・日給のとき、換算月給が 時給×月の所定労働時間 と合っているか／手取りがマイナスでないか
  try{
    var hr=_mw16_num('es_salaryHourly'), cm=_mw16_num('es_calcMonthly'), mh=_p16MonthHours();
    if(!_mw16_num('es_salaryMonthly') && hr && mh){
      var want=Math.round(hr*mh);
      if(!cm) probs.push('⚠ 換算月給が空欄です（時給'+hr+'円×月'+mh+'時間＝'+want.toLocaleString('ja-JP')+'円）');
      else if(Math.abs(cm-want)>Math.max(10, want*0.01)) probs.push('⚠ 換算月給が 時給×月の所定労働時間 と違います：時給'+hr+'円×月'+mh+'時間＝'+want.toLocaleString('ja-JP')+'円 ／ 換算月給 '+cm.toLocaleString('ja-JP')+'円');
    }
    var np=g('es_netPay'); if(np && /^-/.test(np.normalize('NFKC').replace(/[,\s円]/g,''))) probs.push('⛔ 手取り支給額がマイナスです（'+np+'円）。支払概算総額を確認してください');
  }catch(e){}
  // 支払概算総額 ＝ 基本給（時給・日給は換算月給）＋手当＋固定残業代
  try{
    var _bm=_mw16_num('es_salaryMonthly'), base=_bm||_mw16_num('es_calcMonthly'), st=_mw16_num('es_salaryTotal');
    if(base && st){
      var sum=base, d=[(_bm?'基本給':'換算月給')+base];
      for(var i=1;i<=6;i++){ var am=_mw16_num('es_a'+i+'Amt'); if(am && !(window._ofAllowUnit&&window._ofAllowUnit(i))){ sum+=am; d.push((g('es_a'+i+'Name')||('手当'+i))+am); } }
      var fo=_mw16_num('es_fixedOTAmount'); if(fo){ sum+=fo; d.push('固定残業代'+fo); }
      if(Math.abs(sum-st)>1) probs.push('⚠ 支払概算総額が内訳の合計と違います：'+d.join('＋')+'＝'+sum.toLocaleString('ja-JP')+'円 ／ 支払概算総額 '+st.toLocaleString('ja-JP')+'円（差 '+(st-sum).toLocaleString('ja-JP')+'円）');
    }
  }catch(e){}
  _p16WrongLang(probs);   // ver.20261111.04
  _p16EmptyTr(probs);
  _p16BothPay(probs);     // ver.20261111.08
  _p16Tsuikan(probs);     // ver.20261124.02
  return {miss:miss, probs:probs};
}
(function(){
  if(!/(^|\/)(1_6|15_7)(_[a-z]+)?\.html/.test(location.pathname)) return;
  function wrap(){
    var _orig=window.doPrint; if(typeof _orig!=='function' || _orig.__p16) return;
    var w=function(){
      if(!window._skipOverflowCheck && !((typeof _editMode!=='undefined')&&_editMode)){
        var r=_p16PrintCheck();
        if(r.miss.length || r.probs.length){
          var msg='';
          if(r.probs.length) msg+='次の点を確認してください：\n'+r.probs.map(function(x){ return '・'+x; }).join('\n')+'\n\n';
          if(r.miss.length) msg+='次の欄が空欄です：\n・'+r.miss.join('\n・')+'\n\n';
          if(!confirm(msg+'このまま印刷しますか？')) return;
        }
        // ver.20261109.09: 書類で直した雇用条件を、印刷の前に案シスへ保存するか聞く（保存しないで印刷すると、次の人・ほかの書類でまた同じ直しが必要になるため）
        var _self=this, _args=arguments;
        if(_p16ChangedFields().length){
          _p16SavePrompt().then(function(go){ if(go) _orig.apply(_self,_args); });
          return;
        }
      }
      return _orig.apply(this, arguments);
    };
    w.__p16=true; window.doPrint=w;
  }
  if(document.readyState==='loading') document.addEventListener('DOMContentLoaded', function(){ setTimeout(wrap,500); }); else setTimeout(wrap,500);
  // ver.20261124.03: 「変更の範囲」の「変更の可能性なし」は、はじめから■にする（ほとんどの会社は変更なし。追完が来ていたため）。
  //   外して保存した雇用条件（cbState に false）はそのまま。描画（p）の前に、まだ決まっていない□だけ■にする
  (function(){
    return;   // ver.20261201.10: はじめから■にするのはやめた（要らないことの方が多い・必要なときだけ手で■にする。現場の依頼）
    if(!/(^|\/)1_6(_[a-z]+)?\.html/.test(location.pathname)) return;
    var KEYS=['change_none_direct','change_none_direct_id','change_none_disp','cb_auto_001'];
    var def=function(){ try{ if(!window.cbState) return false; var ch=false; KEYS.forEach(function(k){ if(window.cbState[k]===undefined){ window.cbState[k]=true; ch=true; } }); return ch; }catch(e){ return false; } };
    function hookP(){
      var op=window.p; if(typeof op!=='function' || op.__p16def) return;
      var w=function(){ def(); return op.apply(this, arguments); }; w.__p16def=true;
      try{ Object.keys(op).forEach(function(k){ if(!(k in w)) w[k]=op[k]; }); }catch(_e){}
      window.p=w;
      if(def()) KEYS.forEach(function(k){ document.querySelectorAll('#pageArea [data-cbid="'+k+'"]').forEach(function(el){ el.textContent=window.cbState[k]?'■':'□'; }); });
    }
    if(document.readyState==='loading') document.addEventListener('DOMContentLoaded', function(){ setTimeout(hookP,0); }); else setTimeout(hookP,0);
    window.addEventListener('load', hookP); setTimeout(hookP, 1500);
  })();
  // ver.20261124.02: 「変更の範囲」の□は、日本語の行を押したら訳の行も同じにする（逆も同じ）
  (function(){
    if(!/(^|\/)1_6(_[a-z]+)?\.html/.test(location.pathname)) return;
    var _tcb=window.toggleCb; if(typeof _tcb!=='function' || _tcb.__p16cr) return;
    var w2=function(id){
      // ver.20261124.05: 「契約の更新の有無」（自動的に更新する／更新する場合があり得る／更新しない）は1つだけ選べるようにする（両方に■で追完2件）
      var RG=['renewal_auto','renewal_pos','renewal_none'], base=String(id||'').replace(/_id$/,'');
      if(RG.indexOf(base)>=0){
        try{
          var on=[].some.call(document.querySelectorAll('#pageArea [data-cbid="'+id+'"]'), function(el){ return String(el.textContent).indexOf('■')>=0; });
          var nv=!on;
          RG.forEach(function(k){ var val=(k===base)?nv:(nv?false:undefined); [k,k+'_id'].forEach(function(kk){ if(val===undefined) return; window.cbState[kk]=val; document.querySelectorAll('[data-cbid="'+kk+'"]').forEach(function(el){ el.textContent=val?'■':'□'; }); }); });
        }catch(e){ _tcb(id); }
        return;
      }
      _tcb(id);
      try{
        var pr=_P16_CRPAIR[id]; if(!pr || !document.querySelector('[data-cbid="'+pr+'"]')) return;
        window.cbState[pr]=!!window.cbState[id];
        document.querySelectorAll('[data-cbid="'+pr+'"]').forEach(function(el){ el.textContent=window.cbState[pr]?'■':'□'; });
      }catch(e){}
    };
    w2.__p16cr=true; window.toggleCb=w2;
  })();
  try{ if(typeof _check16LoadRules==='function') _check16LoadRules(); }catch(e){}
  document.addEventListener('input', function(ev){ var id=ev.target&&ev.target.id; if(ev.isTrusted && /^es_(salaryHourly|salaryDaily|salaryMonthly|monthlyH|monthlyMin|monthlyDays|yearlyH|yearlyMin|yearlyDays)$/.test(id||'')) _p16AutoCalcMonthly(true); if(id==='es_calcMonthly' && ev.isTrusted) ev.target.dataset.manualCalc='1'; if(ev.isTrusted && /^es_(salaryMonthly|salaryDaily|monthlyH|monthlyMin|monthlyDays|yearlyH|yearlyMin|dailyHours|dailyMins|a\d(Name|Amt))$/.test(id||'')) _p16AutoCalcHourly(true); if(id==='es_calcHourly' && ev.isTrusted) ev.target.dataset.manualCalc='1'; }, true);
  window.addEventListener('message', function(e){ try{ if(e.data && e.data.type==='SELECT_CASE'){ var c=document.getElementById('es_calcMonthly'); if(c) delete c.dataset.manualCalc; var c2=document.getElementById('es_calcHourly'); if(c2) delete c2.dataset.manualCalc; } }catch(_e){} });
  // ver.20261109.12: 支払方法（口座振込／通貨払）は雇用条件セットを読んだあとに決まるので、表示が合っていなければ描き直す
  function _payRefresh(){
    try{
      var e=document.querySelector('[data-cbid="pay_cash"]'), b=document.querySelector('[data-cbid="pay_bank"]'); if(!e||!b) return;
      var cs=window.cbState||{}; if(cs.pay_cash!==undefined || cs.pay_bank!==undefined) return;   // 手で切り替えたものはそのまま
      if(e.textContent!==(_payCash()?'■':'□') || b.textContent!==(_payBank()?'■':'□')){ if(typeof p==='function') p(); }
    }catch(err){}
  }
  window.addEventListener('message', function(e){ try{ if(e.data && e.data.type==='SELECT_CASE'){ setTimeout(_p16AutoCalcMonthly, 3000); setTimeout(_p16AutoCalcMonthly, 6000); setTimeout(function(){ _p16HourlyOnLoad(); }, 3200); setTimeout(function(){ _p16HourlyOnLoad(); }, 6200); setTimeout(function(){ if(_p16Defaults() && typeof p==='function') p(); }, 3400); setTimeout(function(){ if(_p16Defaults() && typeof p==='function') p(); }, 6400);   /* ver.20261124.04 */ setTimeout(_payRefresh, 2500); setTimeout(_payRefresh, 5000); } }catch(_e){} });
})();
/* ===== /1-6号 印刷前チェック ===== */
/* ===== ver.20261109.09: 🔍 空欄の参照先（案シスのどこが空か） =====
   左の欄のうち空欄のものに、「本来どこ（案シスの雇用条件・会社・案件・人材・登録支援機関・ヒアリング）から入る欄か」と
   「案シス側が空なのか、案シスには入っているのに入らなかったのか」を札で出す。上に、案シスで入れるべき項目の一覧も出す。
   ・参照先は、書類の読み込み処理の書き方（s('f_x', co.author_name) など）を読み取って調べる＋雇用条件セットの同名項目
   ・案シス側の値は、書類が読み込んだ行（sb() で1件ずつ読んだもの）を見る
   ・項目名は案シスの差し込み項目一覧の名前を使う。各書類の読み込み処理は変えない。 */
var _SRC_LBL={"es":{"createY":"作成日（年）","createM":"作成日（月）","createD":"作成日（日）","createYEn":"作成日（年）翻訳","createMEn":"作成日（月）翻訳","createDEn":"作成日（日）翻訳","applicantName":"申請人の名前","applicantNameEn":"申請人の名前（翻訳）","orgName":"所属機関名","orgNameEn":"所属機関名（翻訳）","orgAddress":"所在地","orgAddressEn":"所在地（翻訳）","orgTel":"電話番号","orgTelEn":"電話番号（翻訳）","repName":"代表者名","repTitle":"代表者役職","repNameEn":"代表者名（翻訳）","repTitleEn":"代表者役職（翻訳）","contractStartY":"契約開始（年）","contractStartM":"契約開始（月）","contractStartD":"契約開始（日）","contractEndY":"契約終了（年）","contractEndM":"契約終了（月）","contractEndD":"契約終了（日）","contractStartYEn":"契約開始（年）翻訳","contractStartMEn":"契約開始（月）翻訳","contractStartDEn":"契約開始（日）翻訳","contractEndYEn":"契約終了（年）翻訳","contractEndMEn":"契約終了（月）翻訳","contractEndDEn":"契約終了（日）翻訳","entryY":"入国予定（年）","entryM":"入国予定（月）","entryD":"入国予定（日）","entryYEn":"入国予定（年）翻訳","entryMEn":"入国予定（月）翻訳","entryDEn":"入国予定（日）翻訳","entryYEn2":"入国予定（年）翻訳2","entryMEn2":"入国予定（月）翻訳2","entryDEn2":"入国予定（日）翻訳2","officeName":"事業所名","officeNameEn":"事業所名（翻訳）","officeAddress":"事業所住所","officeAddressEn":"事業所住所（翻訳）","officeTel":"事業所連絡先","officeTelEn":"事業所連絡先（翻訳）","subOfficeName":"事業所名②（直接雇用②）","subOfficeNameEn":"事業所名②（翻訳）","subOfficeAddress":"事業所住所②","subOfficeAddressEn":"事業所住所②（翻訳）","subOfficeTel":"事業所連絡先②","officePref":"事業所 都道府県（自動）","officeCity":"事業所 市区町村（自動）","officePrefEn":"事業所 都道府県（英語）","officeCityEn":"事業所 市区町村（英語）","cohabitants":"同居人数","housingOwnership":"自己所有/借上","actualCostDesc":"実費相当説明","housingFeeType":"居住費徴収有無（自動）","housingFee":"居住費徴収費用（=居住費控除）","foreignerJobDesc":"外国人の職務内容","foreignerJobDescEn":"外国人の職務内容（翻訳）","applicantField":"分野","applicantFieldEn":"分野（翻訳）","category":"業務区分","categoryEn":"業務区分（翻訳）","startTime":"始業時刻","startTimeEn":"始業時刻（翻訳）","endTime":"終業時刻","endTimeEn":"終業時刻（翻訳）","dailyHours":"1日所定労働時間","dailyHoursEn":"1日所定労働時間（翻訳）","dailyMins":"1日所定労働時間（分）","breakTime":"休憩時間","breakTimeEn":"休憩時間（翻訳）","flexCheck1":"変形労働チェック1","flexCheck2":"変形労働チェック2","flexUnit":"変形労働制単位","flexUnitEn":"変形労働制単位（翻訳）","overtimeCheck1":"時間外労働有無","overtimeCheck2":"時間外労働有無2","weeklyH":"週(時)","weeklyMin":"週(分)","monthlyH":"月(時)","monthlyMin":"月(分)","yearlyH":"年(時)","yearlyMin":"年(分)","weeklyHEn":"週(時)翻訳","weeklyMinEn":"週(分)翻訳","monthlyHEn":"月(時)翻訳","monthlyMinEn":"月(分)翻訳","yearlyHEn":"年(時)翻訳","yearlyMinEn":"年(分)翻訳","weeklyDays":"週日数","monthlyDays":"月日数","yearlyDays":"年日数","weeklyDaysEn":"週日数翻訳","monthlyDaysEn":"月日数翻訳","yearlyDaysEn":"年日数翻訳","fixedDay1":"定休日①","fixedDay2":"定休日②","otherHolidays":"その他休日","fixedDay1En":"定休日①翻訳","fixedDay2En":"定休日②翻訳","otherHolidaysEn":"その他休日翻訳","annualHolidays":"年間休日数","irregDays":"不定期休日日数","irregHolidays":"不定期休日詳細","irregDaysEn":"不定期休日日数翻訳","irregHolidaysEn":"不定期休日詳細翻訳","paidLeave":"有給休暇","otherPaid":"その他有給","unpaidLeave":"無給休暇","paidLeaveEn":"有給休暇（翻訳）","otherPaidEn":"その他有給（翻訳）","unpaidLeaveEn":"無給休暇（翻訳）","salaryMonthly":"月額基本給（賃金計算）","salaryHourly":"時間給（賃金計算）","monthlyWage":"月給","monthlyWageEn":"月給（翻訳）","dailyWage":"日給","dailyWageEn":"日給（翻訳）","hourlyWage":"時給","hourlyWageEn":"時給（翻訳）","monthlyCheck":"月給チェック","dailyCheck":"日給チェック","hourlyCheck":"時給チェック","monthlyCheckEn":"月給チェック翻訳","dailyCheckEn":"日給チェック翻訳","hourlyCheckEn":"時給チェック翻訳","calcHourly":"換算時給","calcHourlyEn":"換算時給（翻訳）","calcMonthly":"換算月給","calcMonthlyEn":"換算月給（翻訳）","hourlyCheck2":"時給チェック（明細）","dailyCheck2":"日給チェック（明細）","monthlyCheck2":"月給チェック（明細）","monthlyCheck2En":"月給チェック（明細翻訳）","dailyCheck2En":"日給チェック（明細翻訳）","allowance1Name":"手当①名","allowance1Amt":"手当①金額","allowance1Cond":"手当①条件","allowance1NameEn":"手当①名翻訳","allowance1AmtEn":"手当①金額翻訳","allowance1CondEn":"手当①条件翻訳","allowance2Name":"手当②名","allowance2Amt":"手当②金額","allowance2Cond":"手当②条件","allowance2NameEn":"手当②名翻訳","allowance2AmtEn":"手当②金額翻訳","allowance2CondEn":"手当②条件翻訳","allowance3Name":"手当③名","allowance3Amt":"手当③金額","allowance3Cond":"手当③条件","allowance3NameEn":"手当③名翻訳","allowance3AmtEn":"手当③金額翻訳","allowance3CondEn":"手当③条件翻訳","allowance4Name":"手当④名","allowance4Amt":"手当④金額","allowance4Cond":"手当④条件","allowance4NameEn":"手当④名翻訳","allowance4AmtEn":"手当④金額翻訳","allowance4CondEn":"手当④条件翻訳","fixedOTName":"固定残業名","fixedOTAmt":"固定残業金額","fixedOTHours":"固定残業時間","fixedOTNameEn":"固定残業名翻訳","fixedOTAmtEn":"固定残業金額翻訳","fixedOTHoursEn":"固定残業時間翻訳","fixedOTHours2":"固定残業時間2","fixedOTHours2En":"固定残業時間2翻訳","ot60under":"法定超60h以内%","ot60underEn":"法定超60h以内%翻訳","ot60over":"法定超60h超%","ot60overEn":"法定超60h超%翻訳","otPrescribed":"所定超%","otPrescribedEn":"所定超%翻訳","holidayLegal":"法定休日%","holidayLegalEn":"法定休日%翻訳","holidayNonLegal":"法定外休日%","holidayNonLegalEn":"法定外休日%翻訳","nightPremium":"深夜割増%","nightPremiumEn":"深夜割増%翻訳","cutoffCheck1":"締め日チェック1","cutoffCheck1En":"締め日チェック1翻訳","payCutoff":"締め日","payCutoffEn":"締め日（翻訳）","cutoffCheck2":"支払日チェック","payDayCheckEn":"支払日チェック翻訳","payDay":"支払日","payDayEn":"支払日（翻訳）","payMethodCheck1":"支払方法チェック1","payMethodCheck2":"支払方法チェック2","totalPay":"月額支給合計","totalPayEn":"月額支給合計翻訳","netPay":"手取り","netPayEn":"手取り翻訳","raiseCheck":"昇給チェック","raiseCondition":"昇給条件","raiseConditionEn":"昇給条件翻訳","bonusCheck":"賞与チェック","bonusCondition":"賞与条件","bonusConditionEn":"賞与条件翻訳","severanceCheck":"退職金チェック","severanceCondition":"退職金条件","severanceConditionEn":"退職金条件翻訳","leaveCheck":"休業手当チェック","leaveAllowance":"休業手当条件","leaveAllowanceEn":"休業手当条件翻訳","resignDays":"退職予告日数","resignDaysEn":"退職予告日数翻訳","taxAmount":"税金","taxAmountEn":"税金翻訳","socialIns":"社会保険料","socialInsEn":"社会保険料翻訳","empIns":"雇用保険料","empInsEn":"雇用保険料翻訳","deductFood":"食費控除","deductFoodEn":"食費控除翻訳","deductFoodType":"食費 実費フラグ(true=控除除外)","deductHousing":"居住費控除","deductHousingEn":"居住費控除翻訳","deductHousingType":"居住費 実費フラグ(true=控除除外)","deductUtility":"水道光熱費控除","deductUtilityEn":"水道光熱費控除翻訳","deductUtilityType":"水道光熱費 実費フラグ(true=控除除外)","deductOther1Name":"その他控除①名","deductOther1Amt":"その他控除①額","deductOther1NameEn":"その他控除①名翻訳","deductOther1AmtEn":"その他控除①額翻訳","deductOther1Type":"その他控除① 実費フラグ(true=控除除外)","deductOther2Name":"その他控除②名","deductOther2Amt":"その他控除②額","deductOther2NameEn":"その他控除②名翻訳","deductOther2AmtEn":"その他控除②額翻訳","deductOther2Type":"その他控除② 実費フラグ(true=控除除外)","totalDeduct":"控除合計","totalDeductEn":"控除合計翻訳","insCheck1":"保険チェック1","insCheck2":"保険チェック2","insCheck3":"保険チェック3","insCheck4":"保険チェック4","insCheck5":"保険チェック5","insCheck6":"保険チェック6","otherInsurance":"その他保険","otherInsuranceEn":"その他保険翻訳","healthCheckY":"健診年","healthCheckM":"健診月","healthCheckYEn":"健診年翻訳","healthCheckMEn":"健診月翻訳","consultantTitle":"相談窓口役職","consultantName":"相談窓口名前","consultantTel":"相談窓口連絡先","consultantTitleEn":"相談窓口役職翻訳","consultantNameEn":"相談窓口名前翻訳","consultantTelEn":"相談窓口連絡先翻訳","workRulesAccess":"就業規則確認方法","workRulesAccessEn":"就業規則確認方法翻訳","supportFee":"支援委託費"},"co":{"name":"所属機関名","nameKana":"所属機関名（かな）","name_kana":"所属機関名（かな）","nameEn":"会社名（英語）","name_en":"会社名（英語）","zip":"郵便番号","pref":"所在地（都道府県）","city":"所在地（市区町村）","address":"所在地（番地以降）","fullAddress":"所在地（都道府県+市区町村+番地 結合）","full_address":"所在地（都道府県+市区町村+番地 結合）","addressEn":"所在地（翻訳）","address_en":"所在地（翻訳）","tel":"電話番号","telEn":"電話番号（翻訳）","tel_en":"電話番号（翻訳）","repName":"代表者名","rep_name":"代表者名","repTitle":"代表者役職","rep_title":"代表者役職","repNameEn":"代表者名（翻訳）","rep_name_en":"代表者名（翻訳）","repTitleEn":"代表者役職（翻訳）","rep_title_en":"代表者役職（翻訳）","authorName":"作成責任者 氏名","author_name":"作成責任者 氏名","authorTitle":"作成責任者 役職","author_title":"作成責任者 役職","authorTitleName":"作成責任者 役職+氏名","author_title_name":"作成責任者 役職+氏名","authorNameEn":"作成責任者（英語）","author_name_en":"作成責任者（英語）","supportStaff":"支援担当者","support_staff":"支援担当者","jpCompJobDesc":"比較対象日本人 職務内容","jp_comp_job_desc":"比較対象日本人 職務内容","jpCompAge":"比較対象日本人 年齢","jp_comp_age":"比較対象日本人 年齢","jpCompGender":"比較対象日本人 性別","jp_comp_gender":"比較対象日本人 性別","jpCompExp":"比較対象日本人 経験年数","jp_comp_exp":"比較対象日本人 経験年数","jpCompSalary":"比較対象日本人 賃金","jp_comp_salary":"比較対象日本人 賃金","jpCompReason":"比較対象日本人 同等理由","jp_comp_reason":"比較対象日本人 同等理由","wageRegulation":"賃金規定有無","wage_regulation":"賃金規定有無","repTitleName":"代表者 役職+氏名","rep_title_name":"代表者 役職+氏名","jpVoluntaryQuit":"(日本人)自発的離職者","jp_voluntary_quit":"(日本人)自発的離職者","jpInvoluntaryQuit":"(日本人)非自発的離職者","jp_involuntary_quit":"(日本人)非自発的離職者","fnVoluntaryQuit":"(外国人)自発的離職者","fn_voluntary_quit":"(外国人)自発的離職者","fnInvoluntaryQuit":"(外国人)非自発的離職者","fn_involuntary_quit":"(外国人)非自発的離職者","salesY1":"前年度売上高","sales_y1":"前年度売上高","salesY2":"前々年度売上高","sales_y2":"前々年度売上高","salesY3":"前々々年度売上高","sales_y3":"前々々年度売上高","ordinaryPLY1":"前年度経常損益","ordinary_p_l_y1":"前年度経常損益","ordinaryPLY2":"前々年度経常損益","ordinary_p_l_y2":"前々年度経常損益","ordinaryPLY3":"前々々年度経常損益","ordinary_p_l_y3":"前々々年度経常損益","netPLY1":"前年度純損益","net_p_l_y1":"前年度純損益","netPLY2":"前々年度純損益","net_p_l_y2":"前々年度純損益","netPLY3":"前々々年度純損益","net_p_l_y3":"前々々年度純損益","netAssetsY1":"前年度純資産","net_assets_y1":"前年度純資産","netAssetsY2":"前々年度純資産","net_assets_y2":"前々年度純資産","netAssetsY3":"前々々年度純資産","net_assets_y3":"前々々年度純資産","officer1Kana":"①役員ふりがな","officer1_kana":"①役員ふりがな","officer1Name":"①役員氏名","officer1_name":"①役員氏名","officer1Title":"①役員役職","officer1_title":"①役員役職","officer2Kana":"②役員ふりがな","officer2_kana":"②役員ふりがな","officer2Name":"②役員氏名","officer2_name":"②役員氏名","officer2Title":"②役員役職","officer2_title":"②役員役職","officer3Kana":"③役員ふりがな","officer3_kana":"③役員ふりがな","officer3Name":"③役員氏名","officer3_name":"③役員氏名","officer3Title":"③役員役職","officer3_title":"③役員役職","officer4Kana":"④役員ふりがな","officer4_kana":"④役員ふりがな","officer4Name":"④役員氏名","officer4_name":"④役員氏名","officer4Title":"④役員役職","officer4_title":"④役員役職","officer5Kana":"⑤役員ふりがな","officer5_kana":"⑤役員ふりがな","officer5Name":"⑤役員氏名","officer5_name":"⑤役員氏名","officer5Title":"⑤役員役職","officer5_title":"⑤役員役職","officer6Kana":"⑥役員ふりがな","officer6_kana":"⑥役員ふりがな","officer6Name":"⑥役員氏名","officer6_name":"⑥役員氏名","officer6Title":"⑥役員役職","officer6_title":"⑥役員役職","officer7Kana":"⑦役員ふりがな","officer7_kana":"⑦役員ふりがな","officer7Name":"⑦役員氏名","officer7_name":"⑦役員氏名","officer7Title":"⑦役員役職","officer7_title":"⑦役員役職","officer8Kana":"⑧役員ふりがな","officer8_kana":"⑧役員ふりがな","officer8Name":"⑧役員氏名","officer8_name":"⑧役員氏名","officer8Title":"⑧役員役職","officer8_title":"⑧役員役職","officer9Kana":"⑨役員ふりがな","officer9_kana":"⑨役員ふりがな","officer9Name":"⑨役員氏名","officer9_name":"⑨役員氏名","officer9Title":"⑨役員役職","officer9_title":"⑨役員役職","officer10Kana":"⑩役員ふりがな","officer10_kana":"⑩役員ふりがな","officer10Name":"⑩役員氏名","officer10_name":"⑩役員氏名","officer10Title":"⑩役員役職","officer10_title":"⑩役員役職","prevSales1":"前年度売上高","prev_sales1":"前年度売上高","prevSales2":"前々年度売上高","prev_sales2":"前々年度売上高","prevSales3":"前々々年度売上高","prev_sales3":"前々々年度売上高","prevOrdinary1":"前年度経常損益","prev_ordinary1":"前年度経常損益","prevOrdinary2":"前々年度経常損益","prev_ordinary2":"前々年度経常損益","prevOrdinary3":"前々々年度経常損益","prev_ordinary3":"前々々年度経常損益","prevNet1":"前年度純損益","prev_net1":"前年度純損益","prevNet2":"前々年度純損益","prev_net2":"前々年度純損益","prevNet3":"前々々年度純損益","prev_net3":"前々々年度純損益","prevAsset1":"前年度純資産","prev_asset1":"前年度純資産","prevAsset2":"前々年度純資産","prev_asset2":"前々年度純資産","prevAsset3":"前々々年度純資産","prev_asset3":"前々々年度純資産","fgnVoluntaryQuit":"(外国人)自発的離職者","fgn_voluntary_quit":"(外国人)自発的離職者","fgnInvoluntaryQuit":"(外国人)非自発的離職者","fgn_involuntary_quit":"(外国人)非自発的離職者","missing1y":"行方不明者(直近1年)","missing2y":"行方不明者(直近2年)","missing3y":"行方不明者(直近3年)","supportOrgName":"登録支援機関名","support_org_name":"登録支援機関名","supportOrgNumber":"登録支援機関番号","support_org_number":"登録支援機関番号"},"p":{"contractStartY":"契約開始年","contract_start_y":"契約開始年","contractStartM":"契約開始月","contract_start_m":"契約開始月","contractStartD":"契約開始日","contract_start_d":"契約開始日","contractEndY":"契約終了年","contract_end_y":"契約終了年","contractEndM":"契約終了月","contract_end_m":"契約終了月","contractEndD":"契約終了日","contract_end_d":"契約終了日","entryY":"入国予定年","entry_y":"入国予定年","entryM":"入国予定月","entry_m":"入国予定月","entryD":"入国予定日","entry_d":"入国予定日","age":"年齢","gender":"性別","experience":"経験年数","nationality":"国籍（カナ）","birthdate":"生年月日（そのまま）","birthY":"生年月日（年）自動","birth_y":"生年月日（年）自動","birthM":"生年月日（月）自動","birth_m":"生年月日（月）自動","birthD":"生年月日（日）自動","birth_d":"生年月日（日）自動","expireY":"在留期限(年)自動","expire_y":"在留期限(年)自動","expireM":"在留期限(月)自動","expire_m":"在留期限(月)自動","expireD":"在留期限(日)自動","expire_d":"在留期限(日)自動","passExpY":"旅券有効期限(年)","pass_exp_y":"旅券有効期限(年)","passExpM":"旅券有効期限(月)","pass_exp_m":"旅券有効期限(月)","passExpD":"旅券有効期限(日)","pass_exp_d":"旅券有効期限(日)","homeAddress":"本国における居住地","home_address":"本国における居住地","desiredStatus":"希望する在留資格","desired_status":"希望する在留資格","address":"住所（人材データ）","passport":"旅券番号","residenceCard":"在留カード番号","residence_card":"在留カード番号","residenceStatus":"現在の在留資格","residence_status":"現在の在留資格","stayPeriod":"在留期間","stay_period":"在留期間","totalStayYear":"特定技能通算在留期間（年）","total_stay_year":"特定技能通算在留期間（年）","totalStayMonth":"特定技能通算在留期間（月）","total_stay_month":"特定技能通算在留期間（月）"},"so":{"name":"登録支援機関名","address":"登録支援機関住所","tel":"登録支援機関電話番号","staff":"支援責任者氏名","repName":"支援機関代表者名","rep_name":"支援機関代表者名","regNo":"登録番号","reg_no":"登録番号","pref":"支援機関都道府県","city":"支援機関市区町村","officeName":"支援事業所名","office_name":"支援事業所名","officeAddress":"支援事業所住所","office_address":"支援事業所住所","language":"対応言語","regY":"登録年月日(年)","reg_y":"登録年月日(年)","regM":"登録年月日(月)","reg_m":"登録年月日(月)","regD":"登録年月日(日)","reg_d":"登録年月日(日)"},"case":{"docCreateDate":"書類作成日","company":"所属機関名（案件）","entryDate":"入国予定日（/区切り）","contractEndDate":"契約終了日"}};
(function(){ var E=_SRC_LBL.es, C=_SRC_LBL.co||{};
  ['JobDesc','Age','Gender','Exp','Salary','Reason'].forEach(function(x){ var k='jpComp'+x; if(!E[k]) E[k]=C[k]||C['jp_comp_'+x.toLowerCase()]||('比較対象日本人 '+x); });
  for(var n=1;n<=6;n++){ if(!E['allowance'+n+'Amount']) E['allowance'+n+'Amount']=E['allowance'+n+'Amt']||('手当'+'①②③④⑤⑥'[n-1]+'金額'); }
  var add={salaryRaiseCond:'昇給条件',salaryRaiseTime:'昇給時期',salaryRaiseAmount:'昇給額',wageRegulation:'賃金規程の有無',salaryRuleApply:'賃金規程に基づく報酬',foreignerJobDesc:'外国人の職務内容',category:'業務区分',category2:'業務区分（2つ目）',cohabitants:'同居人数',actualCostDesc:'実費の説明',housingOwnership:'住居（自己所有・借上）'};
  Object.keys(add).forEach(function(k){ if(!E[k]) E[k]=add[k]; });
})();
_SRC_LBL.cases={applicant:'申請人氏名',doc_create_date:'書類作成日',contract_start:'契約開始日',contract_end:'契約終了日',app_type:'申請種別',residence_status:'在留資格',nationality:'国籍',org:'登録支援機関（案件）',company:'所属機関名（案件）',emp_set_idx:'使用する雇用条件セット',applicant_field:'分野',senddashi_org:'送出し機関',senddashi_payment:'送出し機関への支払い',receipt_no:'申請受付番号',job_category:'業務区分（案件）'};
var _SRC_GRP={emp:{icon:'📋',name:'雇用条件セット',tb:null,lbl:'es'},co:{icon:'🏢',name:'会社情報',tb:'companies',lbl:'co'},cas:{icon:'🗂',name:'案件情報',tb:'cases',lbl:'cases'},
  per:{icon:'👤',name:'人材情報',tb:'persons',lbl:'p'},so:{icon:'🤝',name:'登録支援機関',tb:'support_orgs',lbl:'so'},ir:{icon:'📝',name:'ヒアリング',tb:'intake_requests',lbl:null}};
var _SRC_VAR={co:'co',company:'co',_co:'co',cas:'cas',cs:'cas',cas0:'cas',ca:'cas',pd:'per',per:'per',person:'per',psn:'per',es:'emp',_es:'emp',esJ:'emp',es0:'emp',_es0:'emp',emp:'emp',ir:'ir',so:'so',_so:'so',soRow:'so'};
// 使う会社だけが入れる項目（空でもふつう）。赤い一覧には出さない
// ver.20261215.02: 雇入れ時の健診（healthCheckY2/M2）は空欄でよい（ユーザー指示「両方空欄で」）
var _SRC_OPT=/^(healthCheck[YM]2|shift\d|shiftDetail|deductOther\d|allowance\d|a\d(Name|Amt|Calc)|category2|nonReg|other|unpaid|salaryDaily|salaryHourly|calcMonthly|calcHourly|fixedOT|retire|bonus|entry[YMD]|dispatch|jpCompAllow|flex|holidayOther)/i;
var _srcMapCache=null;
function _srcBuildMap(){
  if(_srcMapCache) return _srcMapCache;
  var map={}, add=function(id,g,k){ (map[id]=map[id]||[]); if(!map[id].some(function(x){ return x.g===g&&x.k===k; })) map[id].push({g:g,k:k}); };
  var txt=''; document.querySelectorAll('script:not([src])').forEach(function(sc){ txt+=sc.textContent+'\n'; });
  var re=/\b(?:s|S|_s|set|put|sv|setVal|setAutoDefault|setValMulti)\(\s*(\[[^\]]*\]|'[^']+'|"[^"]+")\s*,\s*([^;\n]{0,240})/g, m;
  while((m=re.exec(txt))){
    var ids=(m[1].match(/(?:es|f)_[A-Za-z0-9_]+/g)||[]); if(!ids.length) continue;
    var rr=/\b([A-Za-z_][A-Za-z0-9_]*)\.([A-Za-z_][A-Za-z0-9_]*)/g, r2;
    while((r2=rr.exec(m[2]))){ var g=_SRC_VAR[r2[1]]; if(!g) continue; if(/^(length|trim|replace|split|join|indexOf|map|filter|toString|slice)$/.test(r2[2])) continue; ids.forEach(function(id){ add(id,g,r2[2]); }); }
  }
  _srcMapCache=map; return map;
}
function _srcIsEmpty(v){ return v==null || String(v).trim()===''; }
function _srcLabel(g,k){ var L=_SRC_GRP[g]&&_SRC_GRP[g].lbl&&_SRC_LBL[_SRC_GRP[g].lbl]; return (L&&L[k])||k; }
// ver.20261117.15: 名前の表に無い項目（emp_ins_no・shiftFlg など）は、項目名のかわりにサイドバーの欄の名前を出す
var _SRC_LBL_EXTRA={emp_ins_no:'雇用保険適用事業所番号', labor_ins_no:'労働保険番号', corp_no:'法人番号', shiftFlg:'シフト制の有無', flexFlg:'変形労働時間制の有無', overtimeFlg:'時間外労働の有無', holidayType:'休日の種類', jj_emp_ins_no:'雇用保険適用事業所番号', job_permit_no:'職業紹介の許可番号', job_permit_date:'職業紹介の許可年月日'};
function _srcLabelEl(g,k,el){
  var L=_SRC_GRP[g]&&_SRC_GRP[g].lbl&&_SRC_LBL[_SRC_GRP[g].lbl];
  if(L&&L[k]) return L[k];
  if(_SRC_LBL_EXTRA[k]) return _SRC_LBL_EXTRA[k];
  try{ var fg=el&&el.closest&&el.closest('.fg'), lb=fg&&fg.querySelector('label'); var t=lb?String(lb.childNodes[0]&&lb.childNodes[0].nodeType===3?lb.childNodes[0].textContent:lb.textContent).trim():''; if(t) return t; }catch(e){}
  return k;
}
function _srcEmptyInfo(el){
  var map=_srcBuildMap(), list=(map[el.id]||[]).slice();
  var es=_srcEmpSet(), R=window._srcRows||{}, base=el.id.replace(/^(es_|f_)/,'');
  if(!list.some(function(x){ return x.g==='emp'; })){   // 雇用条件セットの同名項目（共通の読み込み）
    var cand=[base, base.replace(/Amount$/,'Amt'), base.replace(/Amt$/,'Amount')];
    for(var ci=0;ci<cand.length;ci++){ if(_SRC_LBL.es[cand[ci]] || (es && es[cand[ci]]!==undefined)){ list.push({g:'emp',k:cand[ci]}); break; } }
  }
  if(!list.length) return null;
  var out=list.map(function(x){
    var row = x.g==='emp' ? es : (R[_SRC_GRP[x.g].tb]||null);
    var v = row ? row[x.k] : undefined;
    return {g:x.g, k:x.k, label:_srcLabelEl(x.g,x.k,el), state: !row ? 'unknown' : (_srcIsEmpty(v) ? 'empty' : 'filled'), val:v};
  });
  return out;
}
function srcToggle(){
  var on=!document.querySelector('.src-badge');
  document.querySelectorAll('.src-badge,#srcLegend').forEach(function(e){ e.remove(); });
  var btn=document.getElementById('_srcBtn'); if(btn) btn.textContent=on?'🔍 空欄チェックを消す':'🔍 空欄チェック（案シスのどこが空か）';
  if(!on) return;
  _srcMapCache=null;
  var todo={}, nEmpty=0, nOther=0, nUnk=0, nOpt=0;
  document.querySelectorAll('.fp input[id], .fp select[id], .fp textarea[id]').forEach(function(el){
    if(el.type==='hidden' || el.type==='checkbox' || el.type==='radio' || el.id==='caseSelect' || /Select$/.test(el.id) || /^sp_/.test(el.id) || el.offsetParent===null) return;
    if(!_srcIsEmpty(el.value)) return;
    var info=_srcEmptyInfo(el), b=document.createElement('span'); b.className='src-badge';
    var txt, color, bg, tip;
    var isTr=/(En|Vi|Id|My|Ne|Km|Zh|Th|Ko|Tr)$/.test(el.id) && document.getElementById(el.id.replace(/(En|Vi|Id|My|Ne|Km|Zh|Th|Ko|Tr)$/,''));
    if(isTr){ var ja=document.getElementById(el.id.replace(/(En|Vi|Id|My|Ne|Km|Zh|Th|Ko|Tr)$/,''));
      if(ja && _srcIsEmpty(ja.value)) return;   // 日本語も空なら、日本語の欄の札だけ出す
      txt='🌐 訳が空（上の「🌐 訳が空いている欄をまとめて翻訳」で入ります）'; color='#1d4ed8'; bg='#eff6ff'; tip='日本語は入っていて訳だけが空です。翻訳ボタンで入れられます（案シスの雇用条件に訳を入れておけば次から自動で入ります）'; nOther++; }
    else if(!info){ txt='✍ この書類で入力（案シスの対応項目なし）'; color='#64748b'; bg='#f8fafc'; tip='案シスから読み込む欄ではありません。必要ならこの書類で入力してください'; nOther++; }
    else{
      var emp=info.filter(function(x){ return x.state==='empty'; }), fil=info.filter(function(x){ return x.state==='filled'; });
      var _opt=emp.length && emp.every(function(e){ return _SRC_OPT.test(e.k); });
      if(emp.length && _opt){ var o=emp[0], go=_SRC_GRP[o.g]; txt='▫ 案シス'+go.name+'「'+o.label+'」が空（使う場合だけ）'; color='#64748b'; bg='#f8fafc';
        tip='使う会社だけが入れる項目です（交代制の2つ目以降・その他控除・手当など）。必要なら案シスの'+go.name+'で入れてください'; nOpt++; }
      else if(emp.length){ var x=emp.filter(function(e){ return !_SRC_OPT.test(e.k); })[0]||emp[0], gg=_SRC_GRP[x.g];
        var labs=emp.filter(function(e){ return e.g===x.g; }).slice(0,3).map(function(e){ return e.label; });
        txt='⬜ 案シス '+gg.icon+gg.name+'「'+labs.join('・')+'」が空'; color='#b91c1c'; bg='#fef2f2';
        tip='案シスの'+gg.name+'の「'+labs.join('」「')+'」が空のため、この欄も空です。案シスで入れると次から自動で入ります'; nEmpty++;
        var key=gg.icon+' '+gg.name; (todo[key]=todo[key]||{}); labs.forEach(function(l){ todo[key][l]=1; }); }
      else if(fil.length){ var y=fil[0], g2=_SRC_GRP[y.g]; txt='⚠ 案シス'+g2.name+'「'+y.label+'」には入っています'; color='#b45309'; bg='#fffbeb';
        tip='案シスには「'+String(y.val).slice(0,40)+'」と入っていますが、この欄には入っていません（書類の作り方で使わない値か、読み込みの不具合）。必要ならこの値を入れてください'; nOther++; }
      else { var z=info[0], g3=_SRC_GRP[z.g]; txt='… 参照先：'+g3.icon+g3.name+'「'+z.label+'」'; color='#475569'; bg='#f1f5f9'; tip='この欄は案シスの'+g3.name+'「'+z.label+'」から入ります（今は読み込めていないため空か判定できません）'; nUnk++; }
    }
    b.textContent=txt; b.title=tip;
    b.style.cssText='display:inline-block;margin:2px 0 0;padding:0 6px;border-radius:9px;font-size:10px;line-height:16px;white-space:nowrap;max-width:100%;overflow:hidden;text-overflow:ellipsis;color:'+color+';background:'+bg+';border:1px solid '+color+'33;';
    el.insertAdjacentElement('afterend', b);
  });
  var host=document.querySelector('.fp-inner')||document.querySelector('.fp'); if(!host) return;
  var lg=document.createElement('div'); lg.id='srcLegend';
  lg.style.cssText='margin:0 0 8px;padding:7px 9px;border:1px solid #fecaca;border-radius:8px;background:#fff;font-size:11px;line-height:1.6;color:#334155';
  var keys=Object.keys(todo);
  lg.innerHTML = keys.length
    ? '<b style="color:#b91c1c">案シスで入れると自動で入る項目（'+nEmpty+'欄）</b>'+keys.map(function(k){ return '<div style="margin-top:3px"><b>'+k+'</b>：'+Object.keys(todo[k]).map(function(t){ return t.replace(/[<>&]/g,''); }).join('、')+'</div>'; }).join('')
      +(nOpt?'<div style="margin-top:3px;color:#64748b">▫ 使う場合だけ入れる項目の空欄：'+nOpt+'欄（交代制の2つ目以降・その他控除・手当など）</div>':'')
      +'<div style="margin-top:4px;color:#64748b;font-size:10.5px">空欄の下の札にマウスを乗せると説明が出ます。'+(nOther?'「✍ この書類で入力」「⚠」の欄は案シスでは埋まりません。':'')+'</div>'
    : '<b style="color:#15803d">✅ 案シス側が空のために空欄になっている欄はありません</b>'+(nOther||nUnk?'<div style="color:#64748b;font-size:10.5px">残りの空欄は、この書類で入力する欄です。</div>':'');
  var bt=document.getElementById('_srcBtn'); if(bt && bt.parentNode===host) bt.insertAdjacentElement('afterend', lg); else host.insertBefore(lg, host.firstChild);
}
window.srcToggle=srcToggle;
// ver.20261109.07: 案件を読み込んだあと、案シス側が空のために空欄になっている欄があれば、左上に要約だけ自動で出す（押すと詳しく）
// 案シス側が空のために空欄になっている欄（任意・訳の欄を除く）の一覧
function _srcHourlyOrDaily(){ var v=function(id){ var e=document.getElementById(id); return e?String(e.value||'').trim():''; }; return !!(v('es_salaryHourly')||v('es_salaryDaily')||v('f_salaryHourly')||v('f_salaryDaily')); }
function _srcRedItems(){
  var todo={}, n=0;
  try{
    _srcMapCache=null;
    document.querySelectorAll('.fp input[id], .fp select[id], .fp textarea[id]').forEach(function(el){
      if(el.type==='hidden'||el.type==='checkbox'||el.type==='radio'||el.id==='caseSelect'||/Select$/.test(el.id)||/^sp_/.test(el.id)||el.offsetParent===null) return;
      if(!_srcIsEmpty(el.value) || /(En|Vi|Id|My|Ne|Km|Zh|Th|Ko|Tr)$/.test(el.id)) return;
      if(el.id==='f_payJp' && typeof _SH_ON!=='undefined' && _SH_ON && _shPayJpBlankOk()) return;   // ver.20261117.15
      var info=_srcEmptyInfo(el); if(!info) return;
      var _hd=_srcHourlyOrDaily();
      var emp=info.filter(function(x){ return x.state==='empty' && !_SRC_OPT.test(x.k) && !(_hd && /^(salaryMonthly|calcHourly)$/.test(x.k)); }); if(!emp.length) return;   // 時給・日給の人は月給が空でふつう
      var gg=_SRC_GRP[emp[0].g], key=gg.icon+gg.name; (todo[key]=todo[key]||{}); emp.filter(function(e){ return e.g===emp[0].g; }).slice(0,3).forEach(function(e){ todo[key][e.label]=1; }); n++;
    });
  }catch(e){ console.warn('[空欄の一覧]', e); }
  var items=[]; Object.keys(todo).forEach(function(k){ Object.keys(todo[k]).forEach(function(l){ items.push(k+' '+l); }); });
  return {n:n, items:items};
}
window._srcRedItems=_srcRedItems;
// ver.20261109.08: まとめてPDFのとき、見えない画面で開いた書類ごとに、印刷前チェックと同じ内容を集める
window._batchCheck=function(){
  var out=[];
  try{
    if(typeof _p16AutoCalcMonthly==='function' && /(^|\/)(1_6|15_7)(_[a-z]+)?\.html/.test(location.pathname)) _p16AutoCalcMonthly();
    if(!window._docCheckMode && typeof _p16HourlyOnLoad==='function' && /(^|\/)(1_6|15_7)(_[a-z]+)?\.html/.test(location.pathname)){ _p16HourlyOnLoad(); if(typeof p==='function') p(); }   // ver.20261117.15: まとめPDFでも、計算し直した換算時給で出す
    if(typeof _p16PrintCheck==='function' && /(^|\/)(1_6|15_7)(_[a-z]+)?\.html/.test(location.pathname)){
      var r=_p16PrintCheck(); r.probs.forEach(function(x){ out.push(x); }); if(r.miss.length) out.push('空欄：'+r.miss.join('、'));
    }
    try{ if(typeof _SH_ON!=='undefined' && _SH_ON){ var _sbl=_shinseiBlankList(); if(_sbl.length) out.push('空欄：'+_sbl.join('、')); } }catch(_sbe){}   // ver.20261117.15: 窓口申請書の空欄
    if(!/(^|\/)(1_6|15_7)(_[a-z]+)?\.html/.test(location.pathname) && typeof window._wlSummary==='function'){ var _wls=window._wlSummary(); if(_wls) out.push('⛔ 訳が別の言語になっています（'+_wls+'）'); }
    if(typeof window._jyTotalsIssue==='function'){ window._jyTotalsIssue().forEach(function(x){ out.push(x); }); }
    if(typeof jyPrintCheck==='function'){
      var j=jyPrintCheck(); (j.diff||[]).forEach(function(x){ out.push('⚠ 雇用条件と違う：'+x); }); (j.pre||[]).forEach(function(x){ out.push('⚠ 国交省プレチェック：'+x); });
      if((j.miss||[]).length) out.push('空欄：'+j.miss.join('、'));
      if((j.tr||[]).length) out.push('🌐 訳がない欄 '+j.tr.length+'か所');
    }
    // ver.20261124.02: 1-17号の支援対象者（生年月日・性別）・居住費の説明／名簿（複数人）の空欄・ありえない生年月日
    if(typeof window._p17TsuikanList==='function' && /(^|\/)(1_17|15_10)_[a-z]+\.html/.test(location.pathname)) window._p17TsuikanList().forEach(function(x){ out.push((x.sev==='out'?'⛔ ':'⚠ ')+x.t); });
    if(typeof window._mbTsuikanList==='function' && /(^|\/)meibo\.html/.test(location.pathname)) window._mbTsuikanList().forEach(function(x){ out.push((x.sev==='out'?'⛔ ':'⚠ ')+x.t); });
    try{ if(typeof window._ofFrozenNameIssue==='function'){ var _fz=window._ofFrozenNameIssue(); if(_fz) out.push('⛔ '+_fz); } }catch(_fze){}   // ver.20261124.05
    if(!/(^|\/)(1_17|15_10)(_[a-z]+)?\.html/.test(location.pathname)){
      var R=_srcRedItems(); if(R.n) out.push('⬜ 案シスで埋めてください（'+R.n+'欄）：'+R.items.slice(0,4).join('、')+(R.items.length>4?' ほか':''));
    }
  }catch(e){ console.warn('[まとめPDFのチェック]', e); }
  return out;
};
function _srcAutoSummary(){
  try{
    if(/(^|\/)(1_17|15_10)(_[a-z]+)?\.html/.test(location.pathname)) return;
    var host=document.querySelector('.fp-inner')||document.querySelector('.fp'); if(!host || !document.getElementById('pageArea')) return;
    var old=document.getElementById('srcAuto'); if(old) old.remove();
    if(document.querySelector('.src-badge')) return;   // 詳しい表示中は出さない
    var R=_srcRedItems(); var items=R.items, n=R.n; if(!n) return;
    var box=document.createElement('div'); box.id='srcAuto';
    box.style.cssText='margin:0 0 8px;padding:6px 9px;border:1px solid #fecaca;border-radius:8px;background:#fff7f7;color:#991b1b;font-size:11px;line-height:1.55;cursor:pointer';
    box.title='押すと、空欄ごとに案シスのどこが空かを表示します';
    box.innerHTML='<b>⬜ 案シスで埋めてください（'+n+'欄）</b><br>'+items.slice(0,4).map(function(t){ return t.replace(/[<>&]/g,''); }).join('、')+(items.length>4?' ほか'+(items.length-4)+'件':'')+' <u>詳しく</u>';
    box.onclick=function(){ box.remove(); srcToggle(); };
    var bt=document.getElementById('_srcBtn'); if(bt && bt.parentNode===host) bt.insertAdjacentElement('afterend', box); else host.insertBefore(box, host.firstChild);
  }catch(e){ console.warn('[空欄の要約]', e); }
}
window.addEventListener('message', function(e){ try{ if(e.data && e.data.type==='SELECT_CASE'){ var o=document.getElementById('srcAuto'); if(o) o.remove(); setTimeout(_srcAutoSummary, 4500); setTimeout(_srcAutoSummary, 9000); } }catch(_e){} });
(function(){
  function inj(){
    try{
      if(document.getElementById('_srcBtn')) return;
      if(/(^|\/)(1_17|15_10)(_[a-z]+)?\.html/.test(location.pathname)) return;   // 1-17号は独自の「確認が必要な項目」があるので出さない
      var host=document.querySelector('.fp-inner')||document.querySelector('.fp'); if(!host || !document.getElementById('pageArea')) return;
      var b=document.createElement('button'); b.type='button'; b.id='_srcBtn'; b.textContent='🔍 空欄チェック（案シスのどこが空か）';
      b.title='空欄の欄ごとに、案シスのどこ（雇用条件・会社・案件・人材など）が空なのかを表示します';
      b.style.cssText='display:block;width:100%;margin:0 0 8px;padding:6px;border:1px solid #fca5a5;background:#fff7f7;color:#b91c1c;border-radius:8px;font-size:11.5px;font-weight:700;cursor:pointer;';
      b.onclick=function(ev){ ev.preventDefault(); srcToggle(); };
      host.insertBefore(b, host.firstChild);
    }catch(e){}
  }
  if(document.readyState==='loading') document.addEventListener('DOMContentLoaded', function(){ setTimeout(inj,400); }); else setTimeout(inj,400);
  window.addEventListener('message', function(e){ try{ if(e.data && e.data.type==='SELECT_CASE'){ window._srcRows={}; if(document.querySelector('.src-badge')) srcToggle(); } }catch(_e){} });
})();
/* ===== /空欄の参照先 ===== */
/* ===== ver.20261109.03: 手入力の記録 =====
   「手入力0」に向けて、どの欄を手で入れた・直したかを保存のときに利用ログ（saysay_logs.meta）へ残す。
   ・左の入力欄：最初に触った時点の値（＝自動で入った値）と保存時の値を比べ、変わった欄を記録
   ・書類の直接編集：最初に本文を触った時点の文と保存時の文を比べ、増えた行（最大8行）を記録
   ・案件を選び直したら記録を空にする。保存後は保存した値を基準にする（同じ直しを二重に数えない）
   画面の動きは変えない。 */
window._miV0 = window._miV0 || {};
window._miTxt0 = null;
function _miVal(el){ if(!el) return ''; if(el.type==='checkbox'||el.type==='radio') return el.checked?'☑':'☐'; return String(el.value==null?'':el.value); }
function _miLabel(el){
  try{
    var dl=el.getAttribute('data-label'); if(dl) return dl.slice(0,60);
    var fg=el.closest('.fg'); var lb=fg&&fg.querySelector('label');
    if(lb){ var t=''; lb.childNodes.forEach(function(n){ if(n.nodeType===3) t+=n.textContent; }); t=t.trim(); if(t) return t.slice(0,60); }
    if(el.placeholder) return String(el.placeholder).slice(0,60);
  }catch(_e){}
  return '';
}
function _miPageLines(){
  var a=document.getElementById('pageArea'); if(!a) return [];
  return String(a.innerText||'').split('\n').map(function(s){ return s.replace(/\s+/g,' ').trim(); }).filter(function(s){ return s.length>1; });
}
document.addEventListener('focusin', function(e){
  try{
    var t=e.target; if(!t) return;
    if(/^(INPUT|TEXTAREA|SELECT)$/.test(t.tagName) && t.id && t.id!=='caseSelect' && !/^sp_/.test(t.id)){
      if(!(t.id in window._miV0)) window._miV0[t.id]=_miVal(t);
    } else if(window._miTxt0===null && t.closest && t.closest('#pageArea') && (t.isContentEditable || (typeof _editMode!=='undefined' && _editMode))){
      window._miTxt0=_miPageLines();
    }
  }catch(_e){}
}, true);
window.addEventListener('message', function(e){ try{ if(e.data && e.data.type==='SELECT_CASE'){ window._miV0={}; window._miTxt0=null; } }catch(_e){} });
/* ver.20261111.12: 印刷し直しの記録
   印刷のたびに左の入力欄・チェック・書類の本文を覚えておき、同じ案件でもう一度印刷したら、前の印刷から変わったところを
   利用ログ（print の meta）へ残す。印刷してすぐ直して刷り直す原因を調べ、印刷前チェックや自動入力に足すため。画面の動きは変えない。 */
window._prLast=null;
function _prSnap(){
  var v={};
  document.querySelectorAll('input[id],textarea[id],select[id]').forEach(function(el){
    if(el.closest && el.closest('#pageArea')) return;
    if(/^(caseSelect|caseIdPaste)$/.test(el.id) || /^sp_|^mp/.test(el.id) || el.type==='file' || el.type==='password') return;
    v[el.id]=_miVal(el);
  });
  var cb={}; try{ var cs=window.cbState||{}; Object.keys(cs).forEach(function(k){ cb[k]=String(cs[k]); }); }catch(_c){}
  return { at:Date.now(), caseId:_SLOG_CTX.caseId, v:v, cb:cb, lines:_miPageLines() };
}
function _prDiff(){
  var now=_prSnap(), L=window._prLast; window._prLast=now;
  if(!L || L.caseId!==now.caseId) return null;
  var cut=function(x){ x=String(x==null?'':x); return x.length>40?x.slice(0,40)+'…':x; };
  var ch=[];
  Object.keys(now.v).forEach(function(id){ if(id in L.v && L.v[id]!==now.v[id]){ var el=document.getElementById(id); ch.push({id:id, label:el?_miLabel(el):'', from:cut(L.v[id]), to:cut(now.v[id])}); } });
  var cbc=[]; Object.keys(Object.assign({},L.cb,now.cb)).forEach(function(k){ if(L.cb[k]!==now.cb[k]) cbc.push(k); });
  var before={}, lines=[]; L.lines.forEach(function(x){ before[x]=(before[x]||0)+1; });
  now.lines.forEach(function(x){ if(before[x]) before[x]--; else if(lines.length<8) lines.push(cut(x.length>80?x.slice(0,80):x)); });
  return { reprint:true, since_prev_ms:now.at-L.at, changed:ch.slice(0,40), n_changed:ch.length, cb_changed:cbc.slice(0,20), page_lines_new:lines, same:(!ch.length && !cbc.length && !lines.length) };
}
window.addEventListener('message', function(e){ try{ if(e.data && e.data.type==='SELECT_CASE') window._prLast=null; }catch(_e){} });
function _miCollect(){
  var out=[], cut=function(s){ s=String(s||''); return s.length>40 ? s.slice(0,40)+'…' : s; };
  Object.keys(window._miV0||{}).forEach(function(id){
    var el=document.getElementById(id); if(!el) return;
    var v=_miVal(el), v0=window._miV0[id];
    if(v!==v0){ out.push({id:id, label:_miLabel(el), from:cut(v0), to:cut(v)}); window._miV0[id]=v; }
  });
  var lines=[];
  if(window._miTxt0){
    var before={}; window._miTxt0.forEach(function(s){ before[s]=(before[s]||0)+1; });
    var now=_miPageLines();
    now.forEach(function(s){ if(before[s]) before[s]--; else if(lines.length<8) lines.push(cut(s.length>80?s.slice(0,80):s)); });
    window._miTxt0=now;
  }
  if(!out.length && !lines.length) return null;
  return { manual: out.slice(0,40), n_manual: out.length, edited_lines: lines };
}
/* ver.20261109.03: 手で打った日付「2026年  9月    1日」「令和 8年10月 1日」の余分な空白を、欄から出たときに詰める
   （年・月・日が全部数字で入っているときだけ。「令和　年　月　日」のような空欄の枠は触らない） */
document.addEventListener('focusout', function(e){
  try{
    var t=e.target; if(!t || !/^(INPUT|TEXTAREA)$/.test(t.tagName) || t.type==='checkbox') return;
    var v=String(t.value||''); if(!/年/.test(v) || !/日/.test(v)) return;
    var m=v.normalize('NFKC').match(/^\s*(令和|平成|昭和)?\s*(\d{1,4})\s*年\s*(\d{1,2})\s*月\s*(\d{1,2})\s*日\s*$/);
    if(!m) return;
    var n=(m[1]||'')+parseInt(m[2],10)+'年'+parseInt(m[3],10)+'月'+parseInt(m[4],10)+'日';
    if(n!==v){ t.value=n; if(typeof p==='function'){ try{ p(); }catch(_p){} } }
  }catch(_e){}
}, true);
/* ===== /手入力の記録 ===== */
/* ===== /利用ログ ===== */

/* ===== ver.20261026.04: 編集HTMLの受け皿（saysay_html_store） =====
   直接編集・スタイル編集（余白・枠線・文字移動）・文字サイズを、
   「雇用条件（company_id＋雇用条件セット番号）× 書類ファイル（例 1_6_vi）」単位で保存し、
   同じ雇用条件の案件を開いたときに最新版を呼び戻す。
   - 保存：DB保存のたびに、編集あり（直接編集中／編集版フリーズ中／スタイル編集あり）なら1行追加（履歴）。
           前回保存と同じ内容ならスキップ。
   - 呼戻：案件ごとの編集版（extra._edited）より新しければこちらを採用。変数欄は applyBindings で最新値に。
   - 破棄：「♻️ 編集版破棄」で discarded=true の行を追加 → 以後は呼び戻さない（新しく編集保存すれば復活）。 */
window._htmlStoreLast = window._htmlStoreLast || {};
function _htmlStoreDocFile(){ return ((location.pathname.split('/').pop()||'').replace(/\.html.*$/,'')) || ''; }
function _htmlStoreIdx(explicit){
  var cand = [explicit, window._lastCaseInfo && window._lastCaseInfo.empSetIdx, window._empLoadedIdx];
  for(var i=0;i<cand.length;i++){
    var v=cand[i]; if(v===undefined||v===null||v==='') continue;
    var n=parseInt(v,10); if(!isNaN(n) && n>=0) return n;
  }
  return null;
}
async function _htmlStoreCompanyId(o){
  var cid = (o&&o.companyId) || (window._lastCaseInfo && window._lastCaseInfo.companyId) || '';
  if(!cid && o && o.caseId){ try{ var q=await sb('cases?select=company_id&id=eq.'+encodeURIComponent(o.caseId)); if(q&&q[0]) cid=q[0].company_id||''; }catch(_e){} }
  return cid;
}
function _htmlStoreHasEdits(){
  return !!(window._htmlFrozen || (typeof _editMode!=='undefined' && _editMode) || window._styleDirty);
}
// --- 雇用条件セットの固定ID（companies.emp_sets[n]._uid）で紐づける ---
//   ・IDが無いセットには、編集版を初めて保存するときに1回だけ付ける（DB関数 set_emp_set_uid で原子的に）
//   ・案シスでセットを複製してIDが重複した場合（前のセットと同じID）は、新しいIDを付け直す
//   ・案シスの古い画面からの保存でIDが消えた場合は、セット番号＋セット名で探し直してIDを付け直す
function _htmlStoreNewUid(){ return 'es_'+Date.now().toString(36)+Math.random().toString(36).slice(2,8); }
function _htmlStoreStampLocal(idx, uid){
  try{ if(window._empLoadedSet && (window._empLoadedIdx==null || parseInt(window._empLoadedIdx,10)===idx)) window._empLoadedSet._uid=uid; }catch(_e){}
  try{ if(window._empCtx && window._empCtx.empSets && window._empCtx.empSets[idx]) window._empCtx.empSets[idx]._uid=uid; }catch(_e){}
}
async function _htmlStoreSets(cid){
  var r=await sb('companies?select=emp_sets&id=eq.'+encodeURIComponent(cid));
  return (r && r[0] && Array.isArray(r[0].emp_sets)) ? r[0].emp_sets : [];
}
async function _htmlStoreAssignUid(cid, idx, uid, force){
  var got=await sb('rpc/set_emp_set_uid',{method:'POST',body:JSON.stringify({p_company_id:cid,p_idx:idx,p_uid:uid,p_force:!!force})});
  var u=(typeof got==='string' && got) ? got : uid;
  _htmlStoreStampLocal(idx, u);
  return u;
}
// その雇用条件セットの固定IDを返す（assign=true なら無い／重複のとき付ける）
async function _htmlStoreSetUid(cid, idx, assign){
  var sets=await _htmlStoreSets(cid);
  var set=sets[idx]; if(!set || typeof set!=='object') return {uid:null, setName:'', ok:false};
  var uid=set._uid||'';
  var dup=!!uid && sets.some(function(s,i){ return i<idx && s && s._uid===uid; });
  if((!uid || dup) && assign){ uid=await _htmlStoreAssignUid(cid, idx, _htmlStoreNewUid(), dup); dup=false; }
  return {uid:(uid&&!dup)?uid:null, setName:String(set.setName||''), ok:true, sets:sets};
}
async function _htmlStoreSave(o){
  o=o||{};
  if(!_htmlStoreHasEdits()) return false;
  var area=document.getElementById('pageArea'); if(!area) return false;
  var caseId=o.caseId || (window._lastCaseInfo && window._lastCaseInfo.caseId) || '';
  var cid=await _htmlStoreCompanyId({companyId:o.companyId, caseId:caseId});
  var idx=_htmlStoreIdx(o.empSetIdx);
  var doc=_htmlStoreDocFile();
  if(!cid || idx===null || !doc) return false;
  var html=(typeof getBindResetHtml==='function') ? getBindResetHtml() : area.innerHTML;
  if(!html) return false;
  var fs=(typeof _fontSize!=='undefined') ? _fontSize : null;
  var sig=html.length+':'+fs+':'+html.slice(0,200)+html.slice(-200);
  try{ var h=0; for(var i=0;i<html.length;i++){ h=((h<<5)-h+html.charCodeAt(i))|0; } sig+=':'+h; }catch(_h){}
  var lk=cid+'|'+idx+'|'+doc;
  // 直接編集中の自動保存（10秒ごと）は「下書き」として同じ1行を上書きし、履歴を増やさない。
  // 「💾 DB保存」を押したとき／編集モードを終えたとき（自動保存以外）にその行を確定させる。
  var isAuto=!!window._autosaving;
  var draft=(window._htmlStoreDraft && window._htmlStoreDraft.key===lk) ? window._htmlStoreDraft : null;
  if(window._htmlStoreLast[lk]===sig){ if(!isAuto) window._htmlStoreDraft=null; return true; } // 前回と同じ内容 → 追加しない
  var st=await _htmlStoreSetUid(cid, idx, true);
  if(!st.ok || !st.uid) return false;
  var by=''; try{ by=(typeof _slogUser==='function')?_slogUser():''; }catch(_u){}
  var rowBody={company_id:cid, emp_set_uid:st.uid, emp_set_idx:idx, set_name:st.setName, doc_file:doc, case_id:caseId, html:html, font_size:fs, saved_by:by};
  var done=false;
  if(draft){
    try{
      var up=await sb('saysay_html_store?id=eq.'+draft.id+'&select=id',{method:'PATCH',headers:{'Prefer':'return=representation'},
        body:JSON.stringify({html:html, font_size:fs, case_id:caseId, saved_by:by, saved_at:new Date().toISOString()})});
      done=!!(up && up.length);
    }catch(_p){ done=false; }
  }
  if(!done){
    var ins=await sb('saysay_html_store?select=id',{method:'POST',headers:{'Prefer':'return=representation'},body:JSON.stringify(rowBody)});
    window._htmlStoreDraft=(isAuto && ins && ins[0]) ? {id:ins[0].id, key:lk} : null;
  }else if(!isAuto){
    window._htmlStoreDraft=null; // 確定
  }
  window._htmlStoreLast[lk]=sig;
  window._styleDirty=false;
  return true;
}
async function _htmlStoreDiscard(o){
  o=o||{};
  var caseId=o.caseId || (window._lastCaseInfo && window._lastCaseInfo.caseId) || '';
  var cid=await _htmlStoreCompanyId({companyId:o.companyId, caseId:caseId});
  var idx=_htmlStoreIdx(o.empSetIdx);
  var doc=_htmlStoreDocFile();
  if(!cid || idx===null || !doc) return false;
  var st=await _htmlStoreSetUid(cid, idx, true);
  if(!st.ok || !st.uid) return false;
  var by=''; try{ by=(typeof _slogUser==='function')?_slogUser():''; }catch(_u){}
  await sb('saysay_html_store',{method:'POST',headers:{'Prefer':'return=minimal'},
    body:JSON.stringify({company_id:cid, emp_set_uid:st.uid, emp_set_idx:idx, set_name:st.setName, doc_file:doc, case_id:caseId, html:'', discarded:true, saved_by:by})});
  try{ if(!window._docCheckMode) _discardUndoBanner({cid:cid, uid:st.uid, idx:idx, setName:st.setName, doc:doc, caseId:caseId}); }catch(_ub){}   // ver.20261120.04
  delete window._htmlStoreLast[cid+'|'+idx+'|'+doc];
  window._htmlStoreDraft=null;
  return true;
}
async function _htmlStoreRestore(info){
  info=info||window._lastCaseInfo||{};
  window._htmlStoreDraft=null; // 案件を開き直したら、前の編集の下書きは確定扱い
  var area=document.getElementById('pageArea'); if(!area) return false;
  var cid=await _htmlStoreCompanyId({companyId:info.companyId, caseId:info.caseId});
  var idx=_htmlStoreIdx(window._empLoadedIdx);
  var doc=_htmlStoreDocFile();
  if(!cid || idx===null || !doc) return false;
  var st=await _htmlStoreSetUid(cid, idx, false);
  if(!st.ok) return false;
  var base='saysay_html_store?select=html,font_size,discarded,saved_at,case_id,emp_set_uid&company_id=eq.'+encodeURIComponent(cid)+'&doc_file=eq.'+encodeURIComponent(doc);
  var rows;
  if(st.uid){
    rows=await sb(base+'&emp_set_uid=eq.'+encodeURIComponent(st.uid)+'&order=saved_at.desc&limit=1');
  }else{
    // IDが無い（案シスの古い画面からの保存で消えた／複製で重複）→ セット番号＋セット名で探し直す
    rows=await sb(base+'&emp_set_idx=eq.'+idx+'&set_name=eq.'+encodeURIComponent(st.setName)+'&order=saved_at.desc&limit=1');
    var r0=rows&&rows[0];
    if(r0 && r0.emp_set_uid){
      var usedElse=(st.sets||[]).some(function(s,i){ return i!==idx && s && s._uid===r0.emp_set_uid; });
      if(!usedElse){ try{ await _htmlStoreAssignUid(cid, idx, r0.emp_set_uid, true); }catch(_a){} }
      else rows=[];
    }
  }
  var r=rows&&rows[0];
  if(!r || r.discarded || !r.html) return false;
  var at=Date.parse(r.saved_at)||0;
  if(window._editedRestoredAt && window._editedRestoredAt>=at) return false; // 案件ごとの編集版の方が新しい
  window._editedRestoring=true;
  area.innerHTML=r.html;
  window._htmlFrozen=true; window._editedRestored=true;
  if(r.font_size!==null && r.font_size!==undefined && typeof _applyFontSize==='function'){
    try{ _fontSize=parseFloat(r.font_size)||_fontSize; _applyFontSize(); var lbl=document.getElementById('fontSizeLabel'); if(lbl) lbl.textContent=_fontSize+'pt'; }catch(_f){}
  }
  if(typeof applyBindings==='function') applyBindings();
  try{ if(typeof applyMoneyFormatting==='function') applyMoneyFormatting(); }catch(_m){}
  window._editedRestoring=false;
  // 呼び戻した内容を「前回保存」として覚え、そのままDB保存しても行を増やさない
  try{
    var html=(typeof getBindResetHtml==='function')?getBindResetHtml():area.innerHTML;
    var fs=(typeof _fontSize!=='undefined')?_fontSize:null;
    var sig=html.length+':'+fs+':'+html.slice(0,200)+html.slice(-200);
    var h=0; for(var i=0;i<html.length;i++){ h=((h<<5)-h+html.charCodeAt(i))|0; } sig+=':'+h;
    window._htmlStoreLast[cid+'|'+idx+'|'+doc]=sig;
  }catch(_s){}
  if(typeof showToast==='function'){
    var w=new Date(at).toLocaleString('ja-JP',{month:'numeric',day:'numeric',hour:'2-digit',minute:'2-digit'});
    var other=(r.case_id && info.caseId && r.case_id!==info.caseId) ? '（同じ雇用条件の別の案件で編集）' : '';
    showToast('📝 雇用条件「'+(st.setName||'')+'」の編集版を呼び戻しました ('+w+')'+other);
  }
  return true;
}
/* ver.20261120.02: DB保存のあとの確認。
   「保存したはずなのに、呼び戻すと元の値（契約期間など）に戻っている」を防ぐため、
   保存したつもりの値と、DBの雇用条件セットを読み直した値を比べ、違えばその場で知らせる。
   ・保存をやめた（保存方法の選択でキャンセル等）ときは比べない
   ・数字のカンマ・空白・全角半角の違いは同じとみなす */
async function _verifyEmpSaved(expect){
  if(!expect || typeof expect!=='object') return;
  if(typeof isEmpDirtyByForm==='function' && isEmpDirtyByForm()) return;   // 保存しなかった
  var ctx=window._empCtx||{}, info=window._lastCaseInfo||{};
  var cid=ctx.companyId||info.companyId; if(!cid) return;
  var idx=parseInt(window._empLoadedIdx,10); if(isNaN(idx)||idx<0) idx=parseInt(info.empSetIdx,10);
  if(isNaN(idx)||idx<0) return;
  var r=await sb('companies?select=emp_sets&id=eq.'+encodeURIComponent(cid));
  var sets=(r&&r[0]&&Array.isArray(r[0].emp_sets))?r[0].emp_sets:null; if(!sets) return;
  var set=sets[idx]; if(!set||typeof set!=='object'){ alert('⚠️ 保存の確認ができませんでした（雇用条件セット['+idx+']が見つかりません）。\nもう一度「💾 DB保存」を押してください。'); return; }
  var norm=function(x){ return String(x==null?'':x).normalize('NFKC').replace(/[\s,，、]/g,''); };
  var bad=[];
  // 雇用条件セット本体は saveEmpSetWithMode が読み戻しで確かめているので、ここでは
  //   「書類に出る大事な日付」（契約期間）と、案件側への反映だけを確かめる（訳の欄は保存時に形が変わるため比べない）
  ['contractStartY','contractStartM','contractStartD','contractEndY','contractEndM','contractEndD'].forEach(function(k){
    if(!(k in expect)) return;
    var ev=expect[k]; if(ev!==null && typeof ev==='object') return;
    if(norm(ev)===norm(set[k])) return;
    var lb=k;
    try{ var fk=(typeof dbKeyToForm==='function')?(dbKeyToForm(k)||k):k; var el=document.getElementById('es_'+fk)||document.getElementById('es_'+k); if(el && typeof _miLabel==='function') lb=_miLabel(el)||k; }catch(_l){}
    bad.push({k:k, label:lb, want:ev, got:set[k]});
  });
  // 契約期間は案件（cases）にも入っているか
  try{
    var caseId=ctx.caseId||info.caseId;
    var pad=function(n){ n=parseInt(n,10); return (n<10?'0':'')+n; };
    var ymd=function(p){ var y=expect[p+'Y'], m=expect[p+'M'], d=expect[p+'D']; if(!y||!m||!d) return null; return norm(y)+'-'+pad(norm(m))+'-'+pad(norm(d)); };
    var st=ymd('contractStart'), en=ymd('contractEnd');
    if(caseId && (st||en)){
      var c=await sb('cases?select=contract_start,contract_end&id=eq.'+encodeURIComponent(caseId)); c=c&&c[0];
      if(c){
        if(st && String(c.contract_start||'').slice(0,10)!==st) bad.push({k:'cases.contract_start', label:'案件の契約開始日', want:st, got:c.contract_start});
        if(en && String(c.contract_end||'').slice(0,10)!==en) bad.push({k:'cases.contract_end', label:'案件の契約終了日', want:en, got:c.contract_end});
      }
    }
  }catch(_cc){}
  if(!bad.length){ window._lastSaveVerified=Date.now(); return; }
  try{ if(typeof slog==='function') slog('save_verify_ng',{meta:{n:bad.length, keys:bad.slice(0,20).map(function(b){ return b.k; })}}); }catch(_s){}
  var lines=bad.slice(0,12).map(function(b){ return '・'+b.label+'：画面「'+(b.want===''?'（空欄）':b.want)+'」／DB「'+((b.got==null||b.got==='')?'（空欄）':b.got)+'」'; });
  // 未保存の印を戻して、離れるとき・印刷するときに警告が出るようにする
  try{ window._sDirty=true; if(typeof window._sDirtyNotify==='function') window._sDirtyNotify(true); }catch(_d){}
  try{ if(window._empBaseline){ bad.forEach(function(b){ var fk=(typeof dbKeyToForm==='function')?(dbKeyToForm(b.k)||b.k):b.k; var id='es_'+fk; if(document.getElementById(id)){ window._empBaseline[id]='\u0000'; } }); } }catch(_b){}
  alert('⛔ 保存できていない項目があります（DBを読み直して確認しました）\n\n'+lines.join('\n')+(bad.length>12?'\nほか '+(bad.length-12)+' か所':'')+'\n\nもう一度「💾 DB保存」を押してください。直らないときは、この画面のまま管理部に知らせてください。');
}

/* ver.20261120.04: 「♻️ 編集版破棄」で直接打った文字が黙って消えていた対策。
   ・破棄の確認で、書類に直接打った文字が消えることをはっきり見せる
   ・破棄したあとも「↩️ 元に戻す」で、破棄する前の直接編集版に戻せる（受け皿の履歴から） */
(function(){
  if(window.__discardConfirmOn) return; window.__discardConfirmOn=true;
  var DISCARD_MSG='保存済みの直接編集版を破棄して、初期表示に戻します。よろしいですか？';
  var _oc=window.confirm.bind(window);
  window.confirm=function(msg){
    try{
      if(String(msg)===DISCARD_MSG){
        try{ if(typeof _reconcileBindEdits==='function') _reconcileBindEdits(); }catch(_rb){}   // 変数欄に打った値は入力欄へ移して残す
        // 破棄する前の版は受け皿（saysay_html_store）に残っているので、破棄のあと「↩️ 元に戻す」で戻せる
        return _oc('⚠️ 編集版を破棄すると、書類に直接打った文字（書き足した行・言い回しの直しなど）は全部消えて、最新の案シス・Saysayの内容で作り直します。\n入力欄の値（契約期間・金額・名前など）は残ります。\n\n破棄しますか？\n（間違えたときは、すぐ下に出る「↩️ 元に戻す」で戻せます）');
      }
    }catch(e){}
    return _oc(msg);
  };
})();
function _discardUndoBanner(o){
  try{
    var old=document.getElementById('_undoDiscard'); if(old) old.remove();
    var b=document.createElement('div'); b.id='_undoDiscard'; b.className='no-print';
    b.style.cssText='position:fixed;bottom:24px;left:50%;transform:translateX(-50%);z-index:99995;background:#1e293b;color:#fff;border-radius:10px;padding:10px 14px;font:13px/1.5 sans-serif;box-shadow:0 6px 20px rgba(0,0,0,.35);display:flex;gap:12px;align-items:center;';
    b.innerHTML='<span>♻️ 編集版を破棄しました</span><button type="button" style="border:none;background:#f59e0b;color:#1e293b;font-weight:800;border-radius:7px;padding:5px 12px;cursor:pointer;">↩️ 元に戻す</button><button type="button" title="閉じる" style="border:none;background:transparent;color:#cbd5e1;font-size:16px;cursor:pointer;">×</button>';
    document.body.appendChild(b);
    var bs=b.querySelectorAll('button');
    bs[1].onclick=function(){ b.remove(); };
    bs[0].onclick=async function(){
      bs[0].disabled=true; bs[0].textContent='戻しています…';
      try{
        var rows=await sb('saysay_html_store?select=html,font_size,case_id&company_id=eq.'+encodeURIComponent(o.cid)+'&emp_set_uid=eq.'+encodeURIComponent(o.uid)+'&doc_file=eq.'+encodeURIComponent(o.doc)+'&discarded=eq.false&html=neq.&order=saved_at.desc&limit=1');
        var r=rows&&rows[0]; if(!r || !r.html){ alert('戻せる直接編集版が見つかりませんでした。'); b.remove(); return; }
        var by=''; try{ by=(typeof _slogUser==='function')?_slogUser():''; }catch(_u){}
        await sb('saysay_html_store',{method:'POST',headers:{'Prefer':'return=minimal'},body:JSON.stringify({company_id:o.cid, emp_set_uid:o.uid, emp_set_idx:o.idx, set_name:o.setName, doc_file:o.doc, case_id:o.caseId||r.case_id, html:r.html, font_size:r.font_size, saved_by:by})});
        window._editedRestoredAt=0;
        var ok=await _htmlStoreRestore(window._lastCaseInfo||{caseId:o.caseId, companyId:o.cid});
        try{ if(typeof slog==='function') slog('discard_undo',{meta:{ok:!!ok}}); }catch(_l){}
        if(typeof showToast==='function') showToast(ok?'↩️ 破棄する前の直接編集版に戻しました':'↩️ 戻しました。書類を開き直してください');
      }catch(e){ console.warn('[破棄の取り消し]', e); alert('元に戻せませんでした: '+(e&&e.message||e)); }
      b.remove();
    };
    setTimeout(function(){ try{ b.remove(); }catch(_e){} }, 60000);
  }catch(e){}
}

// 書類独自の保存（1-6号の saveForm 等）・破棄にも受け皿の保存／破棄を付ける
window.addEventListener('load', function(){
  // ver.20261027.01: 直接編集を終えた書類（フリーズ中）でサイドバーを変えると、p() が書類を作り直して
  //   直接編集した文字・余白がすべて消えていた。フリーズ中は変数欄の差し替え(applyBindings)だけにする。
  //   （作り直したいときは「♻️ 編集版破棄」。data-bind の無い古い形式は従来どおり作り直す）
  try{
    if(typeof window.p==='function' && !window.p.__frozenGuard){
      var _origP=window.p;
      var gp=function(){
        try{
          var _em=(typeof _editMode!=='undefined') && _editMode;
          if(window._htmlFrozen && !_em && !window._editedRestoring && !window._tplSigRendering && typeof applyBindings==='function'){
            var nb=applyBindings();
            if(nb){ try{ _structCheckSoon(); }catch(_sc){} return; }
          }
        }catch(_e){}
        var r=_origP.apply(this, arguments);
        try{ if(!window._htmlFrozen && !window._tplSigRendering) _structNoticeHide(); }catch(_sh){}
        return r;
      };
      gp.__frozenGuard=true; window.p=gp; window._origPRender=_origP;
    }
  }catch(_pg){ console.warn('[p frozen guard]', _pg); }
  try{
    if(typeof window.saveForm==='function' && !window.saveForm.__htmlStoreWrapped){
      var _origSave=window.saveForm;
      var w=async function(){
        // ver.20261027.01: 変数欄の中に打った文字を、入力欄の値を集める前に整える／利用ログ（1-6号のDB保存）
        try{ if(!window._autosaving) _reconcileBindEdits(); }catch(_rc){}
        try{ if(!window._autosaving) slog('save', {doc_key:String(window._empDocKey||'1_6')}); }catch(_sl){}
        // ver.20261120.02: 保存したつもりの値を覚えておき、保存のあとDBを読み直して本当に入ったか確かめる
        var _expect=null;
        try{ if(!window._autosaving && typeof collectFormValues==='function') _expect=collectFormValues(); }catch(_ce){}
        var r=await _origSave.apply(this, arguments);
        try{ await _htmlStoreSave({}); }catch(_e){ console.warn('[htmlStore save]', _e); }
        try{ if(_expect) await _verifyEmpSaved(_expect); }catch(_ve){ console.warn('[保存の確認]', _ve); }
        return r; };
      w.__htmlStoreWrapped=true; window.saveForm=w;
    }
    if(typeof window.discardEditedFromDB==='function' && !window.discardEditedFromDB.__htmlStoreWrapped){
      var _origDis=window.discardEditedFromDB;
      var d=async function(){
        // ver.20261120.02: 破棄の前に、書類の中の変数欄（契約期間などの数字）に打った値を入力欄へ移す。
        //   これをしないと、書類に直接打った値が破棄でいっしょに消え、保存もされていなかった
        try{ if(typeof _reconcileBindEdits==='function') _reconcileBindEdits(); }catch(_rb){}
        var before=window._htmlFrozen; var r=await _origDis.apply(this, arguments);
        try{ if(before && !window._htmlFrozen) await _htmlStoreDiscard({}); }catch(_e){} return r; };
      d.__htmlStoreWrapped=true; window.discardEditedFromDB=d;
    }
  }catch(_e){ console.warn('[htmlStore wrap]', _e); }
});
/* ===== /編集HTMLの受け皿 ===== */

/* ===== 直接編集の使い方ボタン（ver.20261027.02） =====
   「✏️ 直接編集」ボタンの横に「❓ 使い方」を出し、正しい手順・やっていいこと／いけないことを表示する。 */
(function(){
  var HTML =
   '<div style="font-size:16px;font-weight:bold;color:#1e293b;margin-bottom:4px;">✏️ 直接編集の使い方</div>'+
   '<div style="font-size:12px;color:#64748b;margin-bottom:14px;">この順番なら、直接編集した文字・余白は消えません。</div>'+
   '<div style="font-size:13px;font-weight:bold;color:#7c3aed;margin-bottom:6px;">正しい手順</div>'+
   '<ol class="_hw-steps">'+
     '<li><b>① サイドバーで値を入れる</b><br>時刻・金額・名前など。終わったら「💾 DB保存」。</li>'+
     '<li><b>② 「✏️ 直接編集」で書類の上を直す</b><br>注記や言い回しは、<u>灰色の欄（es.xxx）や値の外</u>に書く。</li>'+
     '<li><b>③ 「✅ 完了して保存」で終える</b><br>直接編集と雇用条件がまとめて保存される。</li>'+
     '<li><b>④ 次に開くと自動で呼び戻される</b><br>同じ案件・同じ雇用条件の別の申請人でも「📝 …呼び戻しました」と出る。</li>'+
   '</ol>'+
   '<div style="display:flex;gap:10px;flex-wrap:wrap;margin-top:12px;">'+
     '<div class="_hw-box" style="border-color:#16a34a;background:#f0fdf4;">'+
       '<div style="font-weight:bold;color:#15803d;margin-bottom:6px;">⭕ やっていいこと</div>'+
       '<ul>'+
         '<li>完了後に、時刻・金額・名前などの<b>値</b>をサイドバーで直す（値だけ入れ替わり、編集は残る）</li>'+
         '<li>灰色の欄の中にうっかり書いた → 保存時に自動で整える（書き足しは欄の外へ／値の書き換えはサイドバーへ反映）</li>'+
         '<li>余白・枠線・文字サイズの調整（一緒に保存される）</li>'+
       '</ul>'+
     '</div>'+
     '<div class="_hw-box" style="border-color:#dc2626;background:#fef2f2;">'+
       '<div style="font-weight:bold;color:#b91c1c;margin-bottom:6px;">❌ やってはいけないこと</div>'+
       '<ul>'+
         '<li>保存せずに<b>別の案件へ切り替える・画面を閉じる</b>（消える）</li>'+
         '<li>完了後に<b>チェック欄・シフト行など書類の形が変わる変更</b>（編集した書類には出ない。書類の上に<b>黄色いお知らせ</b>が出る）<br>→ お知らせの「♻️ 編集版を破棄して作り直す」→ もう一度直接編集</li>'+
         '<li>「♻️ 編集版破棄」をむやみに押す（直接編集がすべて元に戻る）</li>'+
         '<li>言語版は別々：ネパール語版で直しても、日本語版・他の言語版には反映されない</li>'+
       '</ul>'+
     '</div>'+
   '</div>'+
   '<div style="margin-top:14px;padding:10px 12px;background:#f1f5f9;border-radius:8px;font-size:12.5px;color:#334155;">迷ったら <b>サイドバー → 💾 DB保存 → ✏️ 直接編集 → ✅ 完了して保存</b></div>'+
   '<div style="text-align:right;margin-top:14px;"><button id="_hwClose" style="padding:7px 18px;font-size:13px;border:1px solid #cbd5e1;background:#fff;border-radius:6px;cursor:pointer;">閉じる</button></div>';
  // ver.20261027.03: ポップアップではなく、ツールバーのすぐ下（書類の上）に開閉パネルとして出す
  window.showEditHowto=function(){
    try{
      var pnl=document.getElementById('_hwOver');
      var btn=document.getElementById('editHowtoBtn');
      if(pnl){ pnl.parentNode.removeChild(pnl); if(btn){ btn.style.background='#fff'; btn.style.color='#7c3aed'; } return; }
      if(!document.getElementById('_hwStyle')){
        var st=document.createElement('style'); st.id='_hwStyle';
        st.textContent='#_hwOver ._hw-steps{margin:0;padding:0;list-style:none;display:flex;gap:8px;flex-wrap:wrap;font-size:12.5px;line-height:1.55;color:#1e293b;}'+
          '#_hwOver ._hw-steps li{flex:1 1 170px;background:#f5f3ff;border-left:4px solid #7c3aed;border-radius:6px;padding:7px 10px;}'+
          '#_hwOver ._hw-box{flex:1 1 250px;border:1px solid;border-radius:8px;padding:9px 12px;font-size:12px;line-height:1.55;color:#1e293b;}'+
          '#_hwOver ._hw-box ul{margin:0;padding-left:18px;} #_hwOver ._hw-box li{margin-bottom:3px;}'+
          '@media print{#_hwOver{display:none!important;}}';
        document.head.appendChild(st);
      }
      var w=document.createElement('div'); w.id='_hwOver';
      w.style.cssText='background:#fff;border:2px solid #7c3aed;border-radius:10px;margin:8px 12px;padding:14px 18px;font-family:sans-serif;box-sizing:border-box;';
      w.innerHTML=HTML.replace('>閉じる</button>','>▲ 閉じる</button>');
      var area=document.getElementById('pageArea');
      if(area && area.parentNode) area.parentNode.insertBefore(w, area);
      else document.body.insertBefore(w, document.body.firstChild);
      if(btn){ btn.style.background='#7c3aed'; btn.style.color='#fff'; }
      w.querySelector('#_hwClose').onclick=function(){ window.showEditHowto(); };
      try{ w.scrollIntoView({behavior:'smooth',block:'start'}); }catch(e){}
    }catch(e){ console.warn('[showEditHowto]', e); }
  };
  function addBtn(){
    try{
      var eb=document.getElementById('editModeBtn');
      if(!eb || document.getElementById('editHowtoBtn')) return;
      var b=document.createElement('button');
      b.id='editHowtoBtn'; b.type='button';
      b.className=eb.className||'';
      b.textContent='❓ 使い方';
      b.title='直接編集の正しい手順';
      b.style.cssText='margin-left:4px;background:#fff;color:#7c3aed;border:1px solid #7c3aed;';
      b.onclick=function(e){ e.preventDefault(); window.showEditHowto(); };
      eb.insertAdjacentElement('afterend', b);
    }catch(e){}
  }
  if(document.readyState==='loading') document.addEventListener('DOMContentLoaded', addBtn); else addBtn();
  window.addEventListener('load', addBtn);
})();

/* ===== ver.20261106.07: 重要事項事前説明書（建設）「７．業務内容」の自動作成 =====
   雇用条件の業務区分（category / category2）から、
   ・従事させる業務区分 … 「土木・建築」（分野・号の括弧書きを外し、2つあれば「・」でつなぐ）
   ・具体的職種及び作業内容 … 国交省の業務区分の定型文（1号）を「、」でつなぐ
   を作り、各言語の訳も決まった文で入れる。2号は定型文が違うため作業内容は雇用条件のまま。 */
var JUUYOU_WORK_STD={
  '土木':{
    ja:'指導者の指示・監督を受けながら、土木施設の新設、改築、維持、修繕に係る作業等に従事',
    name:{th:'งานวิศวกรรมโยธา',zh:'土木',tl:'Gawaing Sibil (Civil Engineering)',mn:'Иргэний инженерийн барилга',si:'සිවිල් ඉංජිනේරු',en:'Civil Engineering',vi:'Xây dựng dân dụng',id:'Teknik Sipil',my:'အရပ်ဘက်အင်ဂျင်နီယာ',km:'វិស្វកម្មស៊ីវិល',ne:'सिभिल इन्जिनियरिङ',ko:'토목'},
    tr:{
      th:'ทำงานที่เกี่ยวข้องกับการก่อสร้างใหม่ การปรับปรุง การบำรุงรักษา และการซ่อมแซมสิ่งก่อสร้างทางวิศวกรรมโยธา ภายใต้คำแนะนำและการควบคุมดูแลของผู้ฝึกสอน',   // ver.20261116.18: 重要事項事前説明書のタイ語版
      zh:'在指导员的指示和监督下，从事土木设施的新建、改建、维护、修缮等相关作业',   // ver.20261116.15: 重要事項事前説明書の中国語版
      tl:'Sa ilalim ng utos at superbisyon ng tagapangasiwa, gagawa ng mga trabahong may kaugnayan sa bagong pagtatayo, muling pagtatayo, pagpapanatili at pagkukumpuni ng mga pasilidad na sibil',   // ver.20261116.13: 重要事項事前説明書のタガログ語版
      mn:'Удирдагчийн заавар, хяналтын дор иргэний инженерийн байгууламжийг шинээр барих, шинэчлэн барих, арчлах, засварлахтай холбоотой ажилд оролцоно',   // ver.20261116.09: 重要事項事前説明書のモンゴル語版
      si:'අධීක්ෂකයෙකුගේ උපදෙස් සහ අධීක්ෂණය යටතේ, සිවිල් ඉංජිනේරු පහසුකම් අලුතින් ඉදිකිරීම, ප්‍රතිසංස්කරණය, නඩත්තුව සහ අලුත්වැඩියාව සම්බන්ධ කටයුතුවල නියැලීම',   // ver.20261113.04: 重要事項事前説明書のシンハラ語版
      en:'Engaged in work related to the new construction, reconstruction, maintenance and repair of civil engineering facilities under the instruction and supervision of a supervisor',   // ver.20261113.01: 重要事項事前説明書の英語版
      vi:'Tham gia thực hiện các công việc liên quan đến xây dựng mới, cải tạo, duy trì và sửa chữa các công trình kỹ thuật dân dụng dưới sự chỉ đạo và giám sát của người hướng dẫn',
      id:'Melaksanakan pekerjaan yang berkaitan dengan pembangunan baru, rekonstruksi, pemeliharaan, dan perbaikan fasilitas teknik sipil di bawah arahan dan pengawasan pembimbing',
      my:'ကြီးကြပ်ရေးမှူးတစ်ဦး၏ လမ်းညွှန်မှုနှင့် ကြီးကြပ်မှုအောက်တွင် အရပ်ဘက်အင်ဂျင်နီယာ အဆောက်အအုံများ အသစ်တည်ဆောက်ခြင်း၊ ပြန်လည်ပြုပြင်ခြင်း၊ ထိန်းသိမ်းခြင်းနှင့် ပြုပြင်ခြင်းနှင့် ဆက်စပ်သော အလုပ်များတွင် ပါဝင်လုပ်ဆောင်သည်',
      km:'ចូលរួមក្នុងការងារពាក់ព័ន្ធនឹងការសាងសង់ថ្មី ការកែលម្អ ការថែទាំ និងការជួសជុលសំណង់វិស្វកម្មស៊ីវិល ក្រោមការណែនាំ និងការត្រួតពិនិត្យរបស់អ្នកណែនាំ',
      ne:'पर्यवेक्षकको निर्देशन र पर्यवेक्षणमा, सिभिल इन्जिनियरिङ संरचनाहरूको नयाँ निर्माण, पुनर्निर्माण, संरक्षण र मर्मतसँग सम्बन्धित काममा संलग्न हुने',
      ko:'지도자의 지시·감독을 받으면서, 토목 시설의 신설, 개축, 유지, 수선에 관련된 작업 등에 종사'}
  },
  '建築':{
    ja:'指導者の指示・監督を受けながら、建築物の新築、増築、改築若しくは移転又は修繕若しくは模様替に係る作業等に従事',
    name:{th:'งานก่อสร้างอาคาร',zh:'建筑',tl:'Pagtatayo ng Gusali (Building Construction)',mn:'Барилга',si:'ගොඩනැගිලි ඉදිකිරීම්',en:'Building Construction',vi:'Kiến trúc',id:'Arsitektur',my:'အဆောက်အအုံဆောက်လုပ်ရေး',km:'សំណង់អគារ',ne:'भवन निर्माण',ko:'건축'},
    tr:{
      th:'ทำงานที่เกี่ยวข้องกับการก่อสร้างใหม่ การต่อเติม การปรับปรุง การย้าย การซ่อมแซม หรือการปรับเปลี่ยนรูปแบบอาคาร ภายใต้คำแนะนำและการควบคุมดูแลของผู้ฝึกสอน',   // ver.20261116.18: 重要事項事前説明書のタイ語版
      zh:'在指导员的指示和监督下，从事建筑物的新建、扩建、改建或迁移、修缮或改装等相关作业',   // ver.20261116.15: 重要事項事前説明書の中国語版
      tl:'Sa ilalim ng utos at superbisyon ng tagapangasiwa, gagawa ng mga trabahong may kaugnayan sa bagong pagtatayo, pagpapalawak, muling pagtatayo, paglilipat, pagkukumpuni o pagbabago ng anyo ng mga gusali',   // ver.20261116.13: 重要事項事前説明書のタガログ語版
      mn:'Удирдагчийн заавар, хяналтын дор барилга байгууламжийг шинээр барих, өргөтгөх, шинэчлэн барих, нүүлгэн шилжүүлэх, засварлах буюу өнгө үзэмжийг өөрчлөхтэй холбоотой ажилд оролцоно',   // ver.20261116.09: 重要事項事前説明書のモンゴル語版
      si:'අධීක්ෂකයෙකුගේ උපදෙස් සහ අධීක්ෂණය යටතේ, ගොඩනැගිලි අලුතින් ඉදිකිරීම, දිගු කිරීම, ප්‍රතිසංස්කරණය, ස්ථානගත කිරීම, අලුත්වැඩියාව හෝ නවීකරණය සම්බන්ධ කටයුතුවල නියැලීම',   // ver.20261113.04: 重要事項事前説明書のシンハラ語版
      en:'Engaged in work related to the new construction, extension, reconstruction, relocation, repair or remodeling of buildings under the instruction and supervision of a supervisor',   // ver.20261113.01: 重要事項事前説明書の英語版
      vi:'Tham gia thực hiện các công việc liên quan đến xây dựng mới, mở rộng, cải tạo, di dời, sửa chữa hoặc thay đổi diện mạo các công trình kiến trúc dưới sự chỉ đạo và giám sát của người hướng dẫn',
      id:'Melaksanakan pekerjaan yang berkaitan dengan pembangunan baru, perluasan, renovasi, pemindahan, perbaikan, atau perubahan tampilan bangunan di bawah arahan dan pengawasan pembimbing',
      my:'ကြီးကြပ်ရေးမှူးတစ်ဦး၏ လမ်းညွှန်မှုနှင့် ကြီးကြပ်မှုအောက်တွင် အဆောက်အအုံများ အသစ်ဆောက်လုပ်ခြင်း၊ တိုးချဲ့ခြင်း၊ ပြန်လည်ပြုပြင်ခြင်း၊ ရွှေ့ပြောင်းခြင်း၊ ပြုပြင်ခြင်း သို့မဟုတ် ပုံစံပြောင်းလဲခြင်းနှင့် ဆက်စပ်သော အလုပ်များတွင် ပါဝင်လုပ်ဆောင်သည်',
      km:'ចូលរួមក្នុងការងារពាក់ព័ន្ធនឹងការសាងសង់ថ្មី ការពង្រីក ការកែលម្អ ការផ្លាស់ទីតាំង ការជួសជុល ឬការកែប្រែរូបរាងអគារ ក្រោមការណែនាំ និងការត្រួតពិនិត្យរបស់អ្នកណែនាំ',
      ne:'पर्यवेक्षकको निर्देशन र पर्यवेक्षणमा, भवनहरूको नयाँ निर्माण, विस्तार, पुनर्निर्माण, स्थानान्तरण, मर्मत वा स्वरूप परिवर्तनसँग सम्बन्धित काममा संलग्न हुने',
      ko:'지도자의 지시·감독을 받으면서, 건축물의 신축, 증축, 개축 혹은 이전 또는 수선 혹은 모양 변경에 관련된 작업 등에 종사'}
  },
  'ライフライン・設備':{
    ja:'指導者の指示・監督を受けながら、電気通信、ガス、水道、電気その他のライフライン・設備の整備・設置、変更又は修理に係る作業等に従事',
    name:{th:'ระบบสาธารณูปโภคและอุปกรณ์',zh:'生命线·设备',tl:'Lifeline at Pasilidad',mn:'Амьдралын дэд бүтэц, тоног төхөөрөмж',si:'ජීවන අවශ්‍යතා සේවා සහ පහසුකම්',en:'Lifelines and Facilities',vi:'Cơ sở hạ tầng và thiết bị',id:'Infrastruktur dan Fasilitas',my:'အခြေခံအဆောက်အအုံနှင့် စက်ပစ္စည်း',km:'ហេដ្ឋារចនាសម្ព័ន្ធ និងបរិក្ខារ',ne:'पूर्वाधार तथा उपकरण',ko:'라이프라인·설비'},
    tr:{
      th:'ทำงานที่เกี่ยวข้องกับการจัดเตรียม การติดตั้ง การเปลี่ยนแปลง หรือการซ่อมแซมระบบโทรคมนาคม แก๊ส ประปา ไฟฟ้า และระบบสาธารณูปโภคและอุปกรณ์อื่นๆ ภายใต้คำแนะนำและการควบคุมดูแลของผู้ฝึกสอน',   // ver.20261116.18: 重要事項事前説明書のタイ語版
      zh:'在指导员的指示和监督下，从事电信、燃气、自来水、电力及其他生命线·设备的整备、安装、变更或修理等相关作业',   // ver.20261116.15: 重要事項事前説明書の中国語版
      tl:'Sa ilalim ng utos at superbisyon ng tagapangasiwa, gagawa ng mga trabahong may kaugnayan sa pagsasaayos, pagkakabit, pagbabago o pagkukumpuni ng telekomunikasyon, gas, tubig, kuryente at iba pang lifeline at pasilidad',   // ver.20261116.13: 重要事項事前説明書のタガログ語版
      mn:'Удирдагчийн заавар, хяналтын дор цахилгаан холбоо, хий, усан хангамж, цахилгаан болон бусад амьдралын дэд бүтэц, тоног төхөөрөмжийг засварлах, суурилуулах, өөрчлөх буюу засахтай холбоотой ажилд оролцоно',   // ver.20261116.09: 重要事項事前説明書のモンゴル語版
      si:'අධීක්ෂකයෙකුගේ උපදෙස් සහ අධීක්ෂණය යටතේ, විදුලි සංදේශ, ගෑස්, ජල සැපයුම, විදුලිය සහ අනෙකුත් ජීවන අවශ්‍යතා සේවා සහ පහසුකම් සකස් කිරීම, සවි කිරීම, වෙනස් කිරීම හෝ අලුත්වැඩියාව සම්බන්ධ කටයුතුවල නියැලීම',   // ver.20261113.04: 重要事項事前説明書のシンハラ語版
      en:'Engaged in work related to the maintenance, installation, modification or repair of telecommunications, gas, water supply, electricity and other lifelines and facilities under the instruction and supervision of a supervisor',   // ver.20261113.01: 重要事項事前説明書の英語版
      vi:'Tham gia thực hiện các công việc liên quan đến bảo trì, lắp đặt, thay đổi hoặc sửa chữa viễn thông, khí đốt, cấp nước, điện và các cơ sở hạ tầng, thiết bị khác dưới sự chỉ đạo và giám sát của người hướng dẫn',
      id:'Melaksanakan pekerjaan yang berkaitan dengan pemeliharaan, pemasangan, perubahan, atau perbaikan telekomunikasi, gas, air, listrik, serta infrastruktur dan fasilitas lainnya di bawah arahan dan pengawasan pembimbing',
      my:'ကြီးကြပ်ရေးမှူးတစ်ဦး၏ လမ်းညွှန်မှုနှင့် ကြီးကြပ်မှုအောက်တွင် ဆက်သွယ်ရေး၊ ဓာတ်ငွေ့၊ ရေပေးဝေရေး၊ လျှပ်စစ်နှင့် အခြားအခြေခံအဆောက်အအုံနှင့် စက်ပစ္စည်းများကို ပြုပြင်ထိန်းသိမ်းခြင်း၊ တပ်ဆင်ခြင်း၊ ပြောင်းလဲခြင်း သို့မဟုတ် ပြင်ဆင်ခြင်းနှင့် ဆက်စပ်သော အလုပ်များတွင် ပါဝင်လုပ်ဆောင်သည်',
      km:'ចូលរួមក្នុងការងារពាក់ព័ន្ធនឹងការថែទាំ ការដំឡើង ការផ្លាស់ប្តូរ ឬការជួសជុលទូរគមនាគមន៍ ឧស្ម័ន ទឹក អគ្គិសនី និងហេដ្ឋារចនាសម្ព័ន្ធ និងបរិក្ខារផ្សេងទៀត ក្រោមការណែនាំ និងការត្រួតពិនិត្យរបស់អ្នកណែនាំ',
      ne:'पर्यवेक्षकको निर्देशन र पर्यवेक्षणमा, दूरसञ्चार, ग्यास, खानेपानी, बिजुली तथा अन्य पूर्वाधार र उपकरणहरूको मर्मत, जडान, परिवर्तन वा सुधारसँग सम्बन्धित काममा संलग्न हुने',
      ko:'지도자의 지시·감독을 받으면서, 통신, 가스, 수도, 전기 그 외의 라이프 라인·설비의 정비·설치, 변경 또는 수리에 관련된 작업 등에 종사'}
  }
};
function _juuyouCatKey(x){
  var t=String(x||'').normalize('NFKC').replace(/[（(][^）)]*[）)]/g,'').replace(/[\s　]/g,'');
  if(!t) return '';
  if(/ライフライン|設備/.test(t)) return 'ライフライン・設備';
  if(/^土木/.test(t)) return '土木';
  if(/^建築/.test(t)) return '建築';
  return '';
}
// ver.20261222.01: 「土木・建築」のように1つの欄に2つ以上の業務区分が入っていても、全部取り出す（前は1つ目の「土木」だけになり、作業内容と工事業から建築が抜けていた）
function _juuyouCatKeys(x){
  var t=String(x||'').normalize('NFKC').replace(/\([^)]*\)/g,'').replace(/[\s　]/g,'').replace(/ライフライン[・･、,\/]?設備/g,'ライフライン');
  var ps=t.split(/[・･、,\/&]|及び|および|と/).filter(Boolean), M={'土木':'土木','土木区分':'土木','建築':'建築','建築区分':'建築','ライフライン':'ライフライン・設備'};
  if(ps.length>1 && ps.every(function(q){ return M[q]; })) return ps.map(function(q){ return M[q]; }).filter(function(q,i,a){ return a.indexOf(q)===i; });
  var k=_juuyouCatKey(x); return k?[k]:[];
}
window._juuyouCatKeys=_juuyouCatKeys;
// 戻り値 {type,typeEn,detail,detailEn,keys} … 判定できない項目は空文字
function juuyouWorkAuto(es, lang, is2go){
  es=es||{};
  var keys=[]; [es.category, es.category2].forEach(function(c){ _juuyouCatKeys(c).forEach(function(k){ if(keys.indexOf(k)<0) keys.push(k); }); });
  var out={type:'',typeEn:'',detail:'',detailEn:'',keys:keys};
  if(!keys.length) return out;
  out.type=keys.join('・');
  var nm=keys.map(function(k){ return (JUUYOU_WORK_STD[k].name||{})[lang]||''; });
  if(nm.every(Boolean)) out.typeEn=nm.join(lang==='ko'||lang==='km'?'・':' / ');
  if(!is2go){
    out.detail=keys.map(function(k){ return JUUYOU_WORK_STD[k].ja; }).join('、');
    var tr=keys.map(function(k){ return (JUUYOU_WORK_STD[k].tr||{})[lang]||''; });
    if(tr.every(Boolean)) out.detailEn=tr.join(lang==='ko'?', ':'; ');
  }
  return out;
}
window.juuyouWorkAuto=juuyouWorkAuto;

// ver.20261106.09: 国土交通省「建設業者検索」で会社の建設業許可（業種・許可番号・有効期間）を調べる。
//   Supabase の mlit-kensetsu-lookup（読み取りのみ・DBには書き込まない）を呼ぶ。見つかった結果は7日、見つからない結果は1日この端末に覚えておく。
//   戻り値: 見つかったとき {status:'found', lic, permit_types:[...], kinds:[{name,kubun}], expiry, expired, ...}、それ以外は null
async function mlitPermitLookup(co){
  try{
    if(!co || !co.name) return null;
    var ck='ofusa_mlit:'+co.name+'|'+(co.pref||'')+(co.city||'');
    try{ var c=JSON.parse(localStorage.getItem(ck)||'null'); if(c && c.until>Date.now()) return c.r && c.r.status==='found' ? c.r : null; }catch(_c){}
    var tok=_sbToken(); if(!_sbUserTokOk(tok)) return null;
    var ac=(typeof AbortController!=='undefined')?new AbortController():null; var tm=ac?setTimeout(function(){ac.abort();},30000):null;
    var res=await fetch(SB_URL+'/functions/v1/mlit-kensetsu-lookup',{method:'POST',signal:ac?ac.signal:undefined,
      headers:{'apikey':SB_KEY,'Authorization':'Bearer '+tok,'Content-Type':'application/json'},
      body:JSON.stringify({name:co.name,pref:co.pref||'',city:co.city||'',address:co.address||''})});
    if(tm) clearTimeout(tm);
    if(!res.ok) return null;
    var j=await res.json();
    if(j && /^(found|notfound|multiple|mismatch)$/.test(j.status||'')){
      try{ localStorage.setItem(ck, JSON.stringify({until:Date.now()+(j.status==='found'?7:1)*86400000, r:j.status==='found'?j:{status:j.status}})); }catch(_s){}
    }
    return j && j.status==='found' ? j : null;
  }catch(e){ console.warn('[mlitPermitLookup]',e); return null; }
}
window.mlitPermitLookup=mlitPermitLookup;
// ver.20261106.10: 土木一式・建築一式（土木工事業・建築工事業）は特定技能の外国人を従事させる工事業にならないため、
//   重要事項事前説明書の「工事業の種類」には出さず、国交省から案シスに入れるときも入れない。
var KOUJI_EXCLUDE=['土木工事業','建築工事業','土木一式工事業','建築一式工事業','土木一式工事','建築一式工事','土木','建築'];
function koujiFilter(list){
  var ex={}; KOUJI_EXCLUDE.forEach(function(x){ ex[x]=1; });
  return (list||[]).map(function(x){ return String(x||'').trim(); }).filter(function(x){ return x && !ex[x.normalize('NFKC').replace(/[\s　]/g,'')]; });
}
window.koujiFilter=koujiFilter;
// ver.20261106.13: 特定技能 業務区分－建設業許可 対応表（国交省 2025/1/31 版 https://www.mlit.go.jp/tochi_fudousan_kensetsugyo/content/001499406.pdf）
//   業務区分ごとに従事できる工事業。重要事項事前説明書の「工事業の種類」は、この表で業務区分に合うものだけを出す。
var KOUJI_TAIOU={
  '土木':['さく井','舗装','しゅんせつ','造園','大工','とび・土工','鋼構造物','鉄筋','塗装','防水','石','機械器具設置','板金','熱絶縁','管'],
  '建築':['大工','とび・土工','鋼構造物','鉄筋','塗装','防水','石','機械器具設置','内装仕上','建具','左官','タイル・れんが・ブロック','清掃施設','屋根','ガラス','解体','板金','熱絶縁','管'],
  'ライフライン・設備':['板金','熱絶縁','管','電気','電気通信','水道施設','消防施設']
};
function _koujiKey(x){
  var t=String(x||'').normalize('NFKC').replace(/[\s　]/g,'').replace(/工事業$|工事$/,'').replace(/･/g,'・');
  if(t==='とび土工') t='とび・土工'; if(/^タイル|^れんが|^ブロック/.test(t)) t='タイル・れんが・ブロック';
  if(t==='機械器具') t='機械器具設置'; if(t==='内装') t='内装仕上';
  return t;
}
// cats: 業務区分の値の配列（例 ['土木（建設分野・特定技能１号）','建築…']）。区分が判定できないときは絞らない。
function koujiAllowedFor(cats){
  var keys=[]; (cats||[]).forEach(function(c){ keys=keys.concat(_juuyouCatKeys(c)); });
  if(!keys.length) return null;
  var ok={}; keys.forEach(function(k){ (KOUJI_TAIOU[k]||[]).forEach(function(x){ ok[x]=1; }); });
  return ok;
}
function koujiFilterByCategory(list, cats){
  var ok=koujiAllowedFor(cats); if(!ok) return (list||[]).slice();
  return (list||[]).filter(function(x){ return ok[_koujiKey(x)]; });
}
function koujiOutOfCategory(list, cats){
  var ok=koujiAllowedFor(cats); if(!ok) return [];
  return (list||[]).filter(function(x){ var k=_koujiKey(x); return k && !ok[k]; });
}
window.koujiFilterByCategory=koujiFilterByCategory; window.koujiOutOfCategory=koujiOutOfCategory;
// 国交省で見つかった許可情報を、案シスの会社情報に入れる（許可業種が空の会社の、空欄の項目だけ。入っている値は変えない）
async function mlitSaveToCompany(co, r){
  try{
    if(!co || !co.id || !r || r.status!=='found' || !(r.permit_types||[]).length) return false;
    if(String(co.permit_types||'').trim()) return false;
    var m=String(r.lic||'').match(/^(.+?)(?:知事)?許可\s*第0*(\d+)号/);
    var kb=(r.kinds||[]).map(function(k){return k.kubun;}); var allT=kb.length&&kb.every(function(x){return x==='特定';}), allG=kb.length&&kb.every(function(x){return x==='一般';});
    var _pt=koujiFilter(r.permit_types); if(!_pt.length) return false;
    var p={ permit_types:_pt.join(',') };
    if(m && !String(co.permit_pref_code||'').trim()) p.permit_pref_code=m[1];
    if(m && !String(co.permit_number||'').trim()) p.permit_number=m[2];
    if((allT||allG) && !String(co.permit_general_type||'').trim()) p.permit_general_type=allT?'特':'般';
    if(r.expiry && !co.construction_license_expiry) p.construction_license_expiry=r.expiry;
    await sb('companies?id=eq.'+encodeURIComponent(co.id)+'&or=(permit_types.is.null,permit_types.eq.)',{method:'PATCH',headers:{'Prefer':'return=minimal'},body:JSON.stringify(p)});
    co.permit_types=p.permit_types;
    return true;
  }catch(e){ console.warn('[mlitSaveToCompany]',e); return false; }
}
window.mlitSaveToCompany=mlitSaveToCompany;
/* ===== ver.20261106.04: 印刷・PDFの前のページはみ出しチェック =====
   印刷用の見た目（@media print の指定）を画面外の枠で再現し、各ページ（.doc。中の強制改ページで区切った区間）の
   高さが用紙の印刷範囲を超えていないかを調べる。超えていれば何ページ目が何mmはみ出すかを返す。 */
function _pxFromCss(x){
  x=String(x||'').trim(); if(!x) return 0; var n=parseFloat(x); if(isNaN(n)) return 0;
  if(/mm$/.test(x)) return n*96/25.4; if(/cm$/.test(x)) return n*96/2.54; if(/in$/.test(x)) return n*96; if(/pt$/.test(x)) return n*96/72; return n;
}
function _printCssText(){
  var out='', pages={};
  var walk=function(rules, inPrint){
    for(var i=0;i<rules.length;i++){
      var r=rules[i];
      try{
        if(r.type===1){ out+=r.cssText+'\n'; }
        else if(r.type===4){
          var c=String(r.conditionText||(r.media&&r.media.mediaText)||'');
          if(/print/i.test(c) && !/not\s+print/i.test(c)) walk(r.cssRules, true);
          else if(/screen/i.test(c) && !/print/i.test(c)) { /* 画面だけの指定は使わない */ }
          else walk(r.cssRules, inPrint);
        }
        else if(r.type===6){
          var st=r.style, name=String(r.selectorText||'').replace(/^@page\s*/,'').trim()||'_';
          var t=_pxFromCss(st.getPropertyValue('margin-top')), b=_pxFromCss(st.getPropertyValue('margin-bottom'));
          var sz=st.getPropertyValue('size')||'';
          pages[name]={t:t,b:b,land:/landscape/i.test(sz)};
        }
        else if(r.type===5){ out+=r.cssText+'\n'; }
        else if(r.cssRules){ walk(r.cssRules, inPrint); }
      }catch(e){}
    }
  };
  for(var k=0;k<document.styleSheets.length;k++){
    var ss=document.styleSheets[k], rules=null; try{ rules=ss.cssRules; }catch(e){ continue; }
    if(rules) walk(rules, false);
  }
  return {css:out, pages:pages};
}
// ver.20261209.03: 印刷のときだけ書類全体を縮める（z=1で元に戻す）。幅は縮めた分だけ広げて、用紙の横いっぱいのままにする
function _ofSetPrintZoom(z){
  try{
    var st=document.getElementById('_prZoom');
    if(!(z>0) || z>=1){ if(st && st.parentNode) st.parentNode.removeChild(st); return; }
    if(!st){ st=document.createElement('style'); st.id='_prZoom'; document.head.appendChild(st); }
    st.textContent='@media print{ #pageArea .doc:not(:has(.doc)){zoom:'+z+'!important;width:calc(100% / '+z+')!important;} }';
  }catch(e){}
}
window._ofSetPrintZoom=_ofSetPrintZoom;
function checkPrintOverflow(safePx){
  safePx=+safePx||0;   // ver.20261209.03: 用紙の下端からこの分（px）を余白として残して判定する（0＝今までどおり）
  var area=document.getElementById('pageArea'); if(!area) return [];
  var pc=_printCssText();
  var ifr=document.createElement('iframe');
  var _defLand=!!(pc.pages['_'] && pc.pages['_'].land);
  // 用紙の幅（A4 縦 210mm＝794px／横 297mm＝1123px）で並べないと、文字の折り返しが印刷と変わる
  ifr.style.cssText='position:fixed;left:-20000px;top:0;width:'+(_defLand?1123:794)+'px;height:1200px;border:0;visibility:hidden;';
  document.body.appendChild(ifr);
  var res=[], pageNo=0;
  try{
    var d=ifr.contentDocument;
    d.open(); d.write('<!doctype html><html><head><meta charset="utf-8"><style>'+pc.css.replace(/<\/style/gi,'<\\/style')+'</style><style>html,body{margin:0;padding:0;}</style></head><body><div id="pageArea">'+area.innerHTML+'</div></body></html>'); d.close();
    var docs=[].slice.call(d.querySelectorAll('#pageArea .doc'));
    var def=pc.pages['_']||{t:0,b:0,land:false};
    docs.forEach(function(doc){
      if(doc.querySelector('.doc')) return;            // 中に別のページを持つ外枠（1-17号など）は数えない
      try{ doc.style.zoom=''; }catch(_z){}
      var cs=ifr.contentWindow.getComputedStyle(doc);
      if(cs.display==='none') return;
      var pn=(cs.page && cs.page!=='auto') ? cs.page : '_';
      var P=pc.pages[pn]||def;
      var H=(P.land?793.7:1122.5)-P.t-P.b;
      var top=doc.getBoundingClientRect().top, bottom=doc.getBoundingClientRect().bottom;
      // 中の強制改ページで区切る
      var cuts=[top];
      [].slice.call(doc.querySelectorAll('*')).forEach(function(el){
        var c2=ifr.contentWindow.getComputedStyle(el);
        var bb=c2.breakBefore||c2.pageBreakBefore, ba=c2.breakAfter||c2.pageBreakAfter;
        var r=el.getBoundingClientRect();
        if(/page|always|left|right/.test(bb||'')) cuts.push(r.top);
        if(/page|always|left|right/.test(ba||'')) cuts.push(r.bottom);
      });
      cuts.push(bottom);
      cuts=cuts.filter(function(x){ return x>=top-1 && x<=bottom+1; }).sort(function(a,b){return a-b;});
      for(var i=0;i<cuts.length-1;i++){
        var h=cuts[i+1]-cuts[i]; if(h<2) continue;
        pageNo++;
        // 数行だけはみ出す場合だけ知らせる（ページの4分の1を超える長さは、もともと複数ページになる書類とみなす）
        var HH=H-safePx;
        // 余白つきで判定するときは、用紙と同じ高さに決めてあるページ（申請書・納付書など、高さ297mmの枠）は数えない
        if(safePx && h>=H-2 && h<=H+2) continue;
        if(h>HH+0.5 && (h-HH)<=H*0.25) res.push({page:pageNo, overMm:Math.round((h-HH)*25.4/96), overPx:Math.round(h-HH)});
      }
    });
  }catch(e){ console.warn('[printOverflow]', e); }
  finally{ try{ document.body.removeChild(ifr); }catch(_r){} }
  window._printSegCount=pageNo;
  return res;
}
window.checkPrintOverflow=checkPrintOverflow;
// ver.20261116.19: はみ出しが数mm（5mm以内）だけなら、文字を最大1pt（0.5ptずつ）小さくして収める。収まらなければ元の大きさに戻す
//   戻り値：{ok:true/false, from:元の大きさ, to:今の大きさ}。はみ出しが大きいときや直接編集中は null（何もしない）
function _fitSmallOverflow(ov){
  try{
    ov=ov||checkPrintOverflow();
    if(!ov || !ov.length || !ov.every(function(o){ return o.overMm<=5; })) return null;
    if(typeof changeFontSize!=='function' || typeof _fontSize==='undefined' || _fontSize<=6) return null;
    if(typeof _editMode!=='undefined' && _editMode) return null;
    var st=_fontSize, left=ov;
    for(var k=0; k<2 && left.length; k++){ changeFontSize(-0.5); left=checkPrintOverflow(); }
    if(left.length){ if(_fontSize!==st) changeFontSize(st-_fontSize); return {ok:false, from:st, to:st}; }
    return {ok:true, from:st, to:_fontSize};
  }catch(e){ console.warn('[fitSmallOverflow]', e); return null; }
}
window._fitSmallOverflow=_fitSmallOverflow;
function _showOverflowDialog(ov, note){
  var old=document.getElementById('_ovDlg'); if(old && old.parentNode) old.parentNode.removeChild(old);
  var lines=ov.map(function(o){ return '・'+o.page+'ページ目が 約'+Math.max(1,o.overMm)+'mm（'+Math.max(1,Math.round(o.overPx/16))+'行ほど）はみ出しています'; }).join('<br>');
  var canShrink=(typeof changeFontSize==='function') && (typeof _fontSize!=='undefined') && _fontSize>5;
  var w=document.createElement('div'); w.id='_ovDlg';
  w.style.cssText='position:fixed;inset:0;background:rgba(15,23,42,.45);z-index:2147483000;display:flex;align-items:center;justify-content:center;font-family:sans-serif;';
  w.innerHTML='<div style="background:#fff;border-radius:12px;max-width:440px;width:92%;padding:18px 20px;box-shadow:0 10px 40px rgba(0,0,0,.3);font-size:13px;line-height:1.7;color:#1f2937;">'
    +'<div style="font-weight:bold;font-size:15px;margin-bottom:6px;">📄 印刷するとページからはみ出します</div>'
    +'<div style="margin-bottom:8px;">'+lines+'</div>'
    +'<div style="color:#64748b;font-size:12px;margin-bottom:12px;">このまま印刷すると、はみ出した分が次のページに送られ、ページ数が増えます。'+(note?('<br><b style="color:#b91c1c;">'+note+'</b>'):'')+'</div>'
    +'<div style="display:flex;flex-wrap:wrap;gap:8px;">'
    +(canShrink?'<button type="button" id="_ovShrink" style="padding:8px 12px;font-weight:bold;border:0;border-radius:8px;background:#2563eb;color:#fff;cursor:pointer;">🔍 文字を小さくして収める</button>':'')
    +'<button type="button" id="_ovGo" style="padding:8px 12px;border:1px solid #94a3b8;border-radius:8px;background:#fff;color:#334155;cursor:pointer;">このまま印刷</button>'
    +'<button type="button" id="_ovBack" style="padding:8px 12px;border:1px solid #cbd5e1;border-radius:8px;background:#f8fafc;color:#475569;cursor:pointer;">戻って直す</button>'
    +'</div></div>';
  document.body.appendChild(w);
  var close=function(){ if(w.parentNode) w.parentNode.removeChild(w); };
  w.querySelector('#_ovBack').onclick=close;
  w.querySelector('#_ovGo').onclick=function(){ close(); window._skipOverflowCheck=true; doPrint(); };
  var sb=w.querySelector('#_ovShrink');
  if(sb) sb.onclick=function(){
    var start=_fontSize, steps=0, left=ov;
    while(left.length && steps<6 && _fontSize>5){ changeFontSize(-0.5); steps++; left=checkPrintOverflow(); }
    close();
    if(!left.length){
      if(typeof showToast==='function') showToast('🔍 文字を '+start+'pt → '+_fontSize+'pt にして1ページに収めました');
      window._skipOverflowCheck=true; doPrint();
    }else{
      var tried=_fontSize;
      try{ if(_fontSize!==start) changeFontSize(start-_fontSize); }catch(_r){}   // 収まらなければ文字の大きさは元に戻す
      _showOverflowDialog(left, '文字を '+tried+'pt まで小さくしても収まらなかったため、文字の大きさは元（'+start+'pt）に戻しました。文章を短くするか、「このまま印刷」してください。');
    }
  };
}
/* ===== ver.20261106.04: 日付の読み方を共通化 =====
   令和／平成／昭和（R・H・S、元年）・西暦（2026年10月6日、2026/10/6、2026.10.6）・8桁（20261006）・全角数字を
   すべて「2026-10-06」に直す。読めないものはそのまま返す（「不明」など）。
   すでに「YYYY-MM-DD」で始まるものは一切変えない（時刻つきもそのまま）。 */
function ofusaToISO(x){
  if(x===null || x===undefined) return x;
  var raw=String(x); if(!raw.trim()) return raw;
  if(/^\d{4}-\d{2}-\d{2}/.test(raw)) return raw;
  var t=raw.normalize('NFKC').replace(/\s+/g,'');
  var y=null,m=null,d=null,r;
  var ERA={'令和':2018,'R':2018,'r':2018,'平成':1988,'H':1988,'h':1988,'昭和':1925,'S':1925,'s':1925};
  if((r=t.match(/^(令和|平成|昭和|R|H|S)(元|\d{1,2})[年.\/-](\d{1,2})[月.\/-](\d{1,2})日?$/i))){
    y=ERA[r[1]]+(r[2]==='元'?1:+r[2]); m=+r[3]; d=+r[4];
  }else if((r=t.match(/^(\d{4})[年.\/-](\d{1,2})[月.\/-](\d{1,2})日?$/))){
    y=+r[1]; m=+r[2]; d=+r[3];
  }else if((r=t.match(/^(\d{4})(\d{2})(\d{2})$/))){
    y=+r[1]; m=+r[2]; d=+r[3];
  }
  if(y===null || m<1 || m>12 || d<1 || d>31) return raw;
  return y+'-'+('0'+m).slice(-2)+'-'+('0'+d).slice(-2);
}
window.ofusaToISO=ofusaToISO;
/* ===== ver.20261106.03: 古い編集版のお知らせ =====
   直接編集版（案件ごと／雇用条件ごと）を呼び戻したとき、「今の様式で作り直すと値が入る欄」のうち
   編集版に欄そのものが無いもの（例：業務区分が1つのときに保存した版の「業務区分２」）を探し、
   あれば書類の上に知らせる。値が入っていない欄・隠している欄は数えない。 */
function _staleFieldLabel(id){
  try{
    var el=document.getElementById(id);
    var fg=el && (el.closest('.fg')||el.parentNode);
    var lb=fg && fg.querySelector('label');
    var t=lb ? lb.cloneNode(true) : null;
    if(t){ t.querySelectorAll('.fid,button').forEach(function(x){x.remove();}); t=(t.textContent||'').replace(/\s+/g,' ').trim(); }
    return t || id.replace(/^(es|f)_/,'');
  }catch(_e){ return id; }
}
function _staleEditedCheck(){
  var area=document.getElementById('pageArea');
  if(!area || !window._htmlFrozen || typeof window._origPRender!=='function') return;
  var _pv=function(x){ return String(x==null?'':x).replace(/[\s　]/g,''); };
  var have={};
  area.querySelectorAll('[data-bind]').forEach(function(sp){ have[sp.getAttribute('data-bind')]=1; });
  if(!Object.keys(have).length) return; // data-bind の無い古い形式は対象外（別の仕組みで作り直す）
  var saved=area.innerHTML, sx=window.scrollX, sy=window.scrollY, at=area.scrollTop;
  var em=(typeof _editMode!=='undefined')?_editMode:false, fr=window._htmlFrozen;
  var missing=[], seen={};
  window._tplSigRendering=true;
  try{
    try{ _editMode=false; }catch(_e){}
    window._htmlFrozen=false;
    window._origPRender();
    area.querySelectorAll('[data-bind]').forEach(function(sp){
      var id=sp.getAttribute('data-bind'); if(!id || have[id] || seen[id]) return;
      if(sp.style && sp.style.display==='none') return;
      var val=(typeof v==='function') ? v(id) : '';
      var txt=_pv(sp.textContent);
      if(!_pv(val) || !txt || txt===_pv(id.replace(/_/,'.'))) return;
      seen[id]=1; missing.push(id);
    });
  }catch(e){ console.warn('[staleEdited render]', e); }
  finally{
    area.innerHTML=saved;
    try{ _editMode=em; }catch(_e){}
    window._htmlFrozen=fr;
    window._tplSigRendering=false;
    try{ window.scrollTo(sx,sy); area.scrollTop=at; }catch(_e){}
    try{ if(typeof applyBindings==='function') applyBindings(); }catch(_e){}
  }
  window._staleEditedMissing=missing;
  var old=document.getElementById('_staleNotice'); if(old && old.parentNode) old.parentNode.removeChild(old);
  if(!missing.length) return;
  // 「このまま」を選んだ同じ書類・同じ案件・同じ欄の組み合わせは、次から出さない（この端末だけ）
  var _ci=(window._lastCaseInfo&&window._lastCaseInfo.caseId)||'';
  var _kk='ofusa_staleKeep:'+((location.pathname.split('/').pop()||'').replace(/\.html.*$/,''))+':'+_ci+':'+missing.slice().sort().join(',');
  try{ if(localStorage.getItem(_kk)) return; }catch(_ls){}
  var labels=[]; missing.forEach(function(id){ var l=_staleFieldLabel(id); if(labels.indexOf(l)<0) labels.push(l); });
  var w=document.createElement('div'); w.id='_staleNotice';
  w.style.cssText='background:#fff7ed;border:2px solid #f97316;border-radius:10px;margin:8px 12px;padding:12px 16px;font-family:sans-serif;font-size:13px;line-height:1.6;color:#431407;box-sizing:border-box;';
  var esc2=function(x){ return String(x).replace(/[&<>"]/g,function(c){return {'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c];}); };
  w.innerHTML=
    '<div style="font-weight:bold;font-size:14px;margin-bottom:4px;">⚠️ この直接編集版は古い形のため、書類に出ていない内容があります</div>'+
    '<div style="margin-bottom:6px;">今の様式で作り直すと入る次の欄が、保存した編集版にはありません：</div>'+
    '<div style="margin:0 0 10px 8px;font-weight:bold;">'+labels.slice(0,8).map(function(l){return '・'+esc2(l);}).join('<br>')+(labels.length>8?('<br>ほか '+(labels.length-8)+' 件'):'')+'</div>'+
    '<div style="margin-bottom:10px;">反映するには、編集版を破棄して作り直し、必要な直接編集をもう一度してください。</div>'+
    '<button type="button" id="_stRebuild" style="padding:7px 14px;font-size:13px;font-weight:bold;border:1px solid #b91c1c;background:#dc2626;color:#fff;border-radius:6px;cursor:pointer;margin-right:8px;">♻️ 編集版を破棄して作り直す</button>'+
    '<button type="button" id="_stKeep" style="padding:7px 14px;font-size:13px;border:1px solid #9a3412;background:#fff;color:#7c2d12;border-radius:6px;cursor:pointer;">このまま（編集版を使う）</button>';
  area.parentNode.insertBefore(w, area);
  w.querySelector('#_stRebuild').onclick=async function(){
    try{
      if(typeof window.discardEditedFromDB==='function') await window.discardEditedFromDB();
      else if(typeof discardEditedGeneric==='function') await discardEditedGeneric();
      else { window._htmlFrozen=false; if(typeof p==='function') p(); }
    }catch(e){ console.warn('[staleRebuild]', e); }
    if(!window._htmlFrozen && w.parentNode) w.parentNode.removeChild(w);
  };
  w.querySelector('#_stKeep').onclick=function(){ try{ localStorage.setItem(_kk, String(Date.now())); }catch(_ls){} if(w.parentNode) w.parentNode.removeChild(w); };
}
/* ===== 直接編集後の「書類の形が変わる変更」のお知らせ（ver.20261028.01） =====
   直接編集した書類（フリーズ中）は、サイドバーの値（灰色の欄）だけを差し替える。
   チェック欄・シフト行など、書類の形そのものが変わる変更は出ないので、
   サイドバー変更のたびに「元の様式で作り直したらどうなるか」を裏で作って比べ、違えば知らせる。 */
function _tplSig(){
  var area=document.getElementById('pageArea'); if(!area || typeof window._origPRender!=='function') return null;
  var saved=area.innerHTML, sx=window.scrollX, sy=window.scrollY, at=area.scrollTop;
  var em=(typeof _editMode!=='undefined')?_editMode:false, fr=window._htmlFrozen, sig=null;
  window._tplSigRendering=true;
  try{
    try{ _editMode=false; }catch(_e){}
    window._htmlFrozen=false;
    window._origPRender();
    var c=area.cloneNode(true);
    c.querySelectorAll('[data-bind]').forEach(function(sp){ sp.textContent=''; });
    c.querySelectorAll('.user-note').forEach(function(n){ n.remove(); });
    sig=(c.textContent||'').replace(/[\s\u200B\u00A0]+/g,'');
  }catch(e){ console.warn('[tplSig]', e); sig=null; }
  finally{
    area.innerHTML=saved;
    try{ _editMode=em; }catch(_e){}
    window._htmlFrozen=fr;
    window._tplSigRendering=false;
    try{ window.scrollTo(sx,sy); area.scrollTop=at; }catch(_e){}
    try{ if(typeof applyBindings==='function') applyBindings(); }catch(_e){}
  }
  return sig;
}
function _structSetBase(){ window._tplSigBase=_tplSig(); window._tplStructChanged=false; }
var _structTimer=null;
function _structCheckSoon(){
  if(_structTimer) clearTimeout(_structTimer);
  _structTimer=setTimeout(function(){
    _structTimer=null;
    try{
      if(!window._htmlFrozen || ((typeof _editMode!=='undefined') && _editMode)) return;
      var sig=_tplSig(); if(sig==null) return;
      if(window._tplSigBase==null){ window._tplSigBase=sig; return; }
      if(sig!==window._tplSigBase) _structNoticeShow(); else _structNoticeHide();
    }catch(e){ console.warn('[structCheck]', e); }
  }, 600);
}
function _structNoticeHide(){
  window._tplStructChanged=false;
  var n=document.getElementById('_structNotice'); if(n && n.parentNode) n.parentNode.removeChild(n);
}
function _structNoticeShow(){
  window._tplStructChanged=true;
  if(document.getElementById('_structNotice')) return;
  var area=document.getElementById('pageArea'); if(!area || !area.parentNode) return;
  var w=document.createElement('div'); w.id='_structNotice';
  w.style.cssText='background:#fefce8;border:2px solid #eab308;border-radius:10px;margin:8px 12px;padding:12px 16px;font-family:sans-serif;font-size:13px;line-height:1.6;color:#422006;box-sizing:border-box;';
  w.innerHTML=
    '<div style="font-weight:bold;font-size:14px;margin-bottom:4px;">⚠️ サイドバーで変えた内容のうち、直接編集した書類に出ていないものがあります</div>'+
    '<div style="margin-bottom:10px;">チェック欄・シフト行など、<b>書類の形が変わる変更</b>は、直接編集した書類には反映されません（時刻・金額・名前などの値は反映済みです）。<br>'+
    '反映するには、編集版を破棄して作り直し、必要な直接編集をもう一度してください。</div>'+
    '<button type="button" id="_snRebuild" style="padding:7px 14px;font-size:13px;font-weight:bold;border:1px solid #b91c1c;background:#dc2626;color:#fff;border-radius:6px;cursor:pointer;margin-right:8px;">♻️ 編集版を破棄して作り直す</button>'+
    '<button type="button" id="_snKeep" style="padding:7px 14px;font-size:13px;border:1px solid #a16207;background:#fff;color:#713f12;border-radius:6px;cursor:pointer;">このまま（直接編集した書類を使う）</button>';
  area.parentNode.insertBefore(w, area);
  w.querySelector('#_snRebuild').onclick=async function(){
    try{
      if(typeof window.discardEditedFromDB==='function') await window.discardEditedFromDB();
      else if(typeof discardEditedGeneric==='function') await discardEditedGeneric();
      else { window._htmlFrozen=false; if(typeof p==='function') p(); }
    }catch(e){ console.warn('[structRebuild]', e); }
    if(!window._htmlFrozen){ _structNoticeHide(); window._tplSigBase=null; }
  };
  w.querySelector('#_snKeep').onclick=function(){ _structSetBase(); _structNoticeHide(); };
  try{ w.scrollIntoView({behavior:'smooth',block:'nearest'}); }catch(_e){}
}

// ===== 税・社保の自動計算エンジン（OFUSA_TAXCALC） ver.20261111.01 =====
//   ⚠️ 同じコードが 案シス(anken/index.html) と Saysay(docs/ofusa_common.js) の2か所にある。直すときは必ず両方。
//   料率は年度ごとに RATES だけ直す（毎年3〜4月）。
(function(root){
  if(root.OFUSA_TAXCALC) return;
  var RATES = {
    label: '令和8年度',
    // 協会けんぽ 健康保険料率（%・労使合計）令和8年3月分から
    kenpo: {'北海道':10.28,'青森県':9.85,'岩手県':9.51,'宮城県':10.10,'秋田県':10.01,'山形県':9.75,'福島県':9.50,'茨城県':9.52,'栃木県':9.82,'群馬県':9.68,'埼玉県':9.67,'千葉県':9.73,'東京都':9.85,'神奈川県':9.92,'新潟県':9.21,'富山県':9.59,'石川県':9.70,'福井県':9.71,'山梨県':9.55,'長野県':9.63,'岐阜県':9.80,'静岡県':9.61,'愛知県':9.93,'三重県':9.77,'滋賀県':9.88,'京都府':9.89,'大阪府':10.13,'兵庫県':10.12,'奈良県':9.91,'和歌山県':10.06,'鳥取県':9.86,'島根県':9.94,'岡山県':10.05,'広島県':9.78,'山口県':10.15,'徳島県':10.24,'香川県':10.02,'愛媛県':9.98,'高知県':10.05,'福岡県':10.11,'佐賀県':10.55,'長崎県':10.06,'熊本県':10.08,'大分県':10.08,'宮崎県':9.77,'鹿児島県':10.13,'沖縄県':9.44},
    kaigo: 1.62,   // 介護保険（%・労使合計／40〜64歳）
    kodomo: 0.23,  // 子ども・子育て支援金（%・労使合計）令和8年4月分から
    nenkin: 18.3,  // 厚生年金（%・労使合計）
    koyo: {ippan:5, norin:6, kensetsu:6}, // 雇用保険 本人負担（/1000）令和8年4月〜
    // 住民税：都道府県民税の均等割（超過課税込み）。市町村民税3,000円＋森林環境税1,000円は別に足す
    juminPrefKintou: {'北海道':1000,'青森県':1000,'岩手県':2000,'宮城県':2200,'秋田県':1800,'山形県':2000,'福島県':2000,'茨城県':2000,'栃木県':1700,'群馬県':1700,'埼玉県':1000,'千葉県':1000,'東京都':1000,'神奈川県':1300,'新潟県':1000,'富山県':1500,'石川県':1500,'福井県':1000,'山梨県':1500,'長野県':1500,'岐阜県':2000,'静岡県':1400,'愛知県':1500,'三重県':2000,'滋賀県':1800,'京都府':1600,'大阪府':1300,'兵庫県':1800,'奈良県':1500,'和歌山県':1500,'鳥取県':1500,'島根県':1500,'岡山県':1500,'広島県':1500,'山口県':1500,'徳島県':1000,'香川県':1000,'愛媛県':1700,'高知県':1500,'福岡県':1500,'佐賀県':1500,'長崎県':1500,'熊本県':1500,'大分県':1500,'宮崎県':1500,'鹿児島県':1500,'沖縄県':1000},
    juminPrefRateAdj: {'神奈川県':0.00025},   // 県民税の所得割 上乗せ
    juminCity: [  // 市町村の独自税率（ここにない市町村は 市民税均等割3,000円・所得割は標準）
      {name:'横浜市', pref:'神奈川県', kintou:3900},
      {name:'名古屋市', pref:'愛知県', kintou:2800, rateAdj:-0.003},
      {name:'神戸市', pref:'兵庫県', kintou:3400},
      {name:'豊岡市', pref:'兵庫県', rateAdj:0.001}
    ],
    juminCityKintou: 3000, shinrin: 1000, juminRate: 0.10,
    juminKiso: 430000, choseiKojo: 2500, kyuyoMin: 740000,
    hikazeiShotoku: 380000, hikazeiShotokuWari: 450000
  };
  // 健康保険 標準報酬月額（50等級）：[報酬月額がこの額未満, 標準報酬月額]
  var HYOJUN = [[63000,58000],[73000,68000],[83000,78000],[93000,88000],[101000,98000],[107000,104000],[114000,110000],[122000,118000],[130000,126000],[138000,134000],[146000,142000],[155000,150000],[165000,160000],[175000,170000],[185000,180000],[195000,190000],[210000,200000],[230000,220000],[250000,240000],[270000,260000],[290000,280000],[310000,300000],[330000,320000],[350000,340000],[370000,360000],[395000,380000],[425000,410000],[455000,440000],[485000,470000],[515000,500000],[545000,530000],[575000,560000],[605000,590000],[635000,620000],[665000,650000],[695000,680000],[730000,710000],[770000,750000],[810000,790000],[855000,830000],[905000,880000],[955000,930000],[1005000,980000],[1055000,1030000],[1115000,1090000],[1175000,1150000],[1235000,1210000],[1295000,1270000],[1355000,1330000],[Infinity,1390000]];
  var PREFS = Object.keys(RATES.kenpo);

  function num(v){
    if(v==null) return 0;
    v=String(v).replace(/[０-９．－]/g,function(c){return String.fromCharCode(c.charCodeAt(0)-0xFEE0);}).replace(/[^0-9.\-]/g,'');
    var n=parseFloat(v); return isFinite(n)?n:0;
  }
  function hyojun(pay){ for(var i=0;i<HYOJUN.length;i++){ if(pay<HYOJUN[i][0]) return HYOJUN[i][1]; } return 1390000; }
  function hyojunNenkin(pay){ return Math.min(Math.max(hyojun(pay),88000),650000); }
  function half(x){ var f=Math.floor(x); return (x-f>0.5)?f+1:f; } // 本人負担：50銭以下切捨て・50銭超切上げ

  // 住所 → {pref, city}（都道府県が無い住所は pref='' ）
  function parseAddr(s){
    s=String(s||'').replace(/^[\s　]*〒?[\s　]*\d{3}[-－ー]?\d{4}[\s　]*/,'').replace(/^[\s　]+/,'');
    var pref='';
    for(var i=0;i<PREFS.length;i++){ if(s.indexOf(PREFS[i])===0){ pref=PREFS[i]; break; } }
    if(!pref){ for(var j=0;j<PREFS.length;j++){ var b=PREFS[j].replace(/[都道府県]$/,''); if(b.length>=2 && s.indexOf(b)===0){ pref=PREFS[j]; break; } } }
    var city=null;
    for(var k=0;k<RATES.juminCity.length;k++){
      var c=RATES.juminCity[k];
      if(s.indexOf(c.name)>=0 && (!pref || pref===c.pref)){ city=c; if(!pref) pref=c.pref; break; }
    }
    return {pref:pref, city:city};
  }
  // 就業先住所 → だめなら本社住所
  function pickAddr(officeAddr, hqAddr){
    var a=parseAddr(officeAddr);
    if(a.pref) return {pref:a.pref, city:a.city, from:'就業先'};
    var b=parseAddr(hqAddr);
    if(b.pref) return {pref:b.pref, city:b.city, from:'本社'};
    return {pref:'', city:null, from:''};
  }
  function koyoKind(field){
    field=String(field||'');
    if(field.indexOf('建設')>=0) return 'kensetsu';
    if(/農業|漁業|林業/.test(field)) return 'norin';
    return 'ippan';
  }
  // 源泉所得税（令和8年分 月額表甲欄・電子計算機特例・扶養0人）
  function incomeTax(A){
    if(!(A>0)) return 0;
    var k;
    if(A<=158333) k=54167;
    else if(A<=299999) k=Math.ceil(A*0.30+6667);
    else if(A<=549999) k=Math.ceil(A*0.20+36667);
    else if(A<=708330) k=Math.ceil(A*0.10+91667);
    else k=162500;
    var kiso = A<=2120833?48334 : A<=2162499?40000 : A<=2204166?26667 : A<=2245833?13334 : 0;
    var B=Math.floor(A-k-kiso); if(B<=0) return 0;
    var t;
    if(B<=162500) t=B*0.05105;
    else if(B<=275000) t=B*0.10210-8296;
    else if(B<=579166) t=B*0.20420-36374;
    else if(B<=750000) t=B*0.23483-54113;
    else if(B<=1500000) t=B*0.33693-130688;
    else if(B<=3333333) t=B*0.40840-237893;
    else t=B*0.45945-408061;
    return Math.max(0, Math.round(t/10)*10);
  }
  // 住民税（年額）：年収・年間の社保・都道府県・市町村
  function juminAnnual(annualPay, annualSocial, pref, city){
    var J=RATES;
    var kojo;
    if(annualPay<=3600000) kojo=annualPay*0.30+80000;
    else if(annualPay<=6600000) kojo=annualPay*0.20+440000;
    else if(annualPay<=8500000) kojo=annualPay*0.10+1100000;
    else kojo=1950000;
    kojo=Math.max(kojo, J.kyuyoMin);
    var shotoku=Math.max(0, Math.floor(annualPay-kojo));
    if(shotoku<=J.hikazeiShotoku) return 0;
    var kintou=(J.juminPrefKintou[pref]||1000) + ((city&&city.kintou)||J.juminCityKintou) + J.shinrin;
    if(shotoku<=J.hikazeiShotokuWari) return kintou;
    var rate=J.juminRate + (J.juminPrefRateAdj[pref]||0) + ((city&&city.rateAdj)||0);
    var kazei=Math.floor(Math.max(0, shotoku-annualSocial-J.juminKiso)/1000)*1000;
    var wari=Math.max(0, kazei*rate - Math.min(J.choseiKojo, kazei*0.05));
    wari=Math.floor(wari/100)*100;
    return wari + kintou;
  }
  // 雇用条件セット(es) から月の総支給・通勤手当を出す
  function grossOf(es){
    es=es||{};
    var base=num(es.salaryMonthly)||num(es.calcMonthly);
    var g=base, commute=0;
    for(var i=1;i<=6;i++){
      var nm=String(es['allowance'+i+'Name']||'');
      var amt=num(es['allowance'+i+'Amount']!=null&&es['allowance'+i+'Amount']!==''?es['allowance'+i+'Amount']:es['allowance'+i+'Amt']);
      if(!amt || String(es['a'+i+'Unit']||'')==='1') continue;   // ver.20261212.03: 「単価（合計に含めない）」の手当は月の総支給に入れない
      g+=amt; if(nm.indexOf('通勤')>=0) commute+=amt;
    }
    g+=num(es.fixedOTAmount||es.fixedOTAmt);
    return {gross:g, commute:commute, base:base};
  }
  // 健康保険・厚生年金・雇用保険の加入状況
  function insFlags(es){
    es=es||{};
    var k=String(es.insKenpo||''), ko=String(es.insKenpoOther||'');
    return {
      noKenpo: k==='未加入',
      kumiai: /組合/.test(k) || (k==='その他' && /組合/.test(ko)),
      noNenkin: String(es.insPension||'')==='未加入',
      noKoyo: String(es.insEmp||'')==='未加入'
    };
  }
  // 本体
  //  opt = {gross, commute, officeAddr, hqAddr, field, kaigo, noKenpo, kumiai, noNenkin, noKoyo}
  function calc(opt){
    var R=RATES;
    var gross=Math.max(0, num(opt.gross));
    var commute=Math.min(Math.max(0,num(opt.commute)), 150000, gross);
    var ad=pickAddr(opt.officeAddr, opt.hqAddr);
    var r={ok:false, pref:ad.pref, city:ad.city?ad.city.name:'', addrFrom:ad.from, gross:gross, commute:commute,
           hyojun:0, kenpo:0, nenkin:0, koyo:0, social:null, incomeTax:0, jumin:0, tax:null, employment:null, notes:[]};
    if(!gross) return r;
    var hyo=hyojun(gross); r.hyojun=hyo;
    var kenpoKnown=true;
    if(opt.noKenpo){ r.kenpo=0; }
    else if(!ad.pref){ kenpoKnown=false; r.notes.push('就業先・本社の住所から都道府県が分からないため、社会保険料・住民税を計算できません'); }
    else {
      r.kenpo=half(hyo*(R.kenpo[ad.pref]+(opt.kaigo?R.kaigo:0))/100/2) + half(hyo*R.kodomo/100/2);
      if(opt.kumiai){ r.notes.push('健保組合のため、社会保険料は手入力してください（税金は協会けんぽの料率で概算）'); }
    }
    r.nenkin = opt.noNenkin ? 0 : half(hyojunNenkin(gross)*R.nenkin/100/2);
    r.koyo = opt.noKoyo ? 0 : half(gross*R.koyo[koyoKind(opt.field)]/1000);
    r.employment = r.koyo;
    if(kenpoKnown && !opt.kumiai) r.social = r.kenpo + r.nenkin;
    var A=gross-commute-r.kenpo-r.nenkin-r.koyo;
    r.incomeTax=incomeTax(A);
    if(ad.pref){
      r.jumin=Math.floor(juminAnnual((gross-commute)*12, (r.kenpo+r.nenkin+r.koyo)*12, ad.pref, ad.city)/12);
      r.tax=r.incomeTax+r.jumin;
    }
    r.ok=true;
    return r;
  }
  // 年齢（今日時点）
  function age(birth){
    var m=String(birth||'').match(/(\d{4})\D+(\d{1,2})\D+(\d{1,2})/); if(!m) return null;
    var y=+m[1], mo=+m[2], d=+m[3]; var t=new Date();
    var a=t.getFullYear()-y; if((t.getMonth()+1)<mo || ((t.getMonth()+1)===mo && t.getDate()<d)) a--;
    return (a>=0&&a<120)?a:null;
  }
  function isKaigoAge(a){ return a!=null && a>=40 && a<65; }
  root.OFUSA_TAXCALC={RATES:RATES, calc:calc, grossOf:grossOf, insFlags:insFlags, parseAddr:parseAddr, pickAddr:pickAddr,
    incomeTax:incomeTax, juminAnnual:juminAnnual, hyojun:hyojun, koyoKind:koyoKind, age:age, isKaigoAge:isKaigoAge, num:num,
    KEYS:['deductTax','deductSocial','deductEmployment']};
})(typeof window!=='undefined'?window:globalThis);

/* ver.20261111.02: 1-6号（全言語）の 税金・社会保険料・雇用保険料 を自動計算（案シスと同じ OFUSA_TAXCALC）
   ・自動の欄 ＝ 空欄／前回自動で入れた値（es.deductAutoVals）のまま／今の計算結果と同じ。手で書き換えた欄は上書きしない（空にすると自動に戻る）
   ・給与・手当・固定残業代・就業先住所・本社住所・分野を手で変えると、その場で計算し直す
   ・読み込み直後に空欄の欄を埋める（このときは「編集した」扱いにしない）
   ・保存時に es.deductAutoVals を記録（案シスが同じ判定に使う）
   ・1_6_test.html（デザイン検証用）は対象外 */
(function(){
  if(typeof window==='undefined' || !window.OFUSA_TAXCALC) return;
  var path=String(location.pathname||'');
  if(!/(^|\/)(1_6|15_7)(_[a-z]{2})?\.html$/.test(path)) return;
  var T=window.OFUSA_TAXCALC;
  var MAP={deductTax:'es_deductTax', deductSocial:'es_deductSocialIns', deductEmployment:'es_deductEmpIns'};
  var KEYS=Object.keys(MAP);
  var SRC=/^es_(salaryMonthly|calcMonthly|a[1-6](Name|Amt)|fixedOTAmount|officeAddress|orgAddress|applicantField)$/;
  function el(id){ return document.getElementById(id); }
  function v(id){ var e=el(id); return e?String(e.value||''):''; }
  function loaded(){ var s=window._empLoadedSet; return (s && typeof s==='object') ? s : {}; }
  function formEs(){
    var L=loaded(), o={};
    o.salaryMonthly=v('es_salaryMonthly'); o.calcMonthly=v('es_calcMonthly'); o.fixedOTAmount=v('es_fixedOTAmount');
    for(var i=1;i<=6;i++){ o['allowance'+i+'Name']=v('es_a'+i+'Name'); o['allowance'+i+'Amount']=(window._ofAllowUnit&&window._ofAllowUnit(i))?'':v('es_a'+i+'Amt'); }   // ver.20261212.03: 単価の手当は税・社会保険の月額に入れない
    ['insKenpo','insKenpoOther','insPension','insEmp'].forEach(function(k){ var e=el('es_'+k); o[k]= e ? e.value : (L[k]||''); });
    return o;
  }
  var _kaigo=false;
  function compute(kaigo){
    var es=formEs(), g=T.grossOf(es), ins=T.insFlags(es);
    var r=T.calc({gross:g.gross, commute:g.commute, officeAddr:v('es_officeAddress'), hqAddr:v('es_orgAddress'),
      field:v('es_applicantField'), kaigo:(kaigo==null?_kaigo:kaigo), noKenpo:ins.noKenpo, kumiai:ins.kumiai, noNenkin:ins.noNenkin, noKoyo:ins.noKoyo});
    r.values={deductTax:r.tax, deductSocial:r.social, deductEmployment:r.employment};
    return r;
  }
  function setVal(e, s){
    if(e.value===s || same(e.value, s)) return false;
    e.value=s; e.dispatchEvent(new Event('input',{bubbles:true}));   // 合計・手取りの計算（ページ側）を動かす
    return true;
  }
  /* ver.20261117.28: 手で入れた控除（会社からもらった金額など）も、給与・手当を変えたら「計算の差額」だけ増減する。
     基準＝読み込んだとき／その欄を手で書き換えたときの「金額」と「その時点の計算結果」。
     いまの金額 ＝ 基準の金額 ＋（いまの計算 − 基準の計算）。住民税なしなど会社の前提はそのまま残る */
  var _manBase={}, _adjNote={}, _adjTimer=null, _baseSet=null;
  function _n(x){ var t=String(x==null?'':x).normalize('NFKC').replace(/[,円\s]/g,''); return /^-?\d+$/.test(t)?parseInt(t,10):null; }
  function setBase(k, r){
    var e=el(MAP[k]); delete _manBase[k];
    if(!e || e.dataset.taxAuto==='1' || _none(k)) return;
    var m=_n(e.value), c=(r && r.ok && r.gross && r.values) ? _n(r.values[k]) : null;
    if(m==null || c==null) return;
    _manBase[k]={man:m, calc:c};
  }
  function recalc(opt){
    var r=compute(); if(!r.ok || !r.gross) return [];
    var changed=[], noMan=!!(opt&&opt.noManual) || _baseSet!==window._empLoadedSet;   // 別の案件・セットを読み込んだ直後（基準がまだ前のもの）は動かさない
    KEYS.forEach(function(k){
      var e=el(MAP[k]); if(!e) return;
      if(_none(k)){ e.dataset.taxAuto=''; return; }   // ver.20261113.02: 「不要（書類に記載しない）」は計算しない
      if(r.values[k]==null) return;
      if(e.dataset.taxAuto!=='1'){
        var b=_manBase[k]; if(!b || noMan) return;
        var c=_n(r.values[k]); if(c==null) return;
        var nv=Math.max(0, b.man+(c-b.calc)), cur=_n(e.value);
        if(cur===nv) return;
        if(!_adjNote[k]) _adjNote[k]={from:(cur==null?String(e.value||''):cur)};
        _adjNote[k].to=nv;
        if(setVal(e, nv.toLocaleString('ja-JP'))) changed.push(MAP[k]);
        return;
      }
      if(setVal(e, String(r.values[k]))) changed.push(MAP[k]);
    });
    if(Object.keys(_adjNote).length){
      clearTimeout(_adjTimer);
      _adjTimer=setTimeout(function(){
        var L={deductTax:'税金',deductSocial:'社会保険料',deductEmployment:'雇用保険料'}, parts=[];
        Object.keys(_adjNote).forEach(function(k){ var a=_adjNote[k]; if(_n(a.from)!==a.to) parts.push(L[k]+' '+(typeof a.from==='number'?a.from.toLocaleString('ja-JP'):a.from)+'→'+a.to.toLocaleString('ja-JP')); });
        _adjNote={};
        if(parts.length && typeof showToast==='function') showToast('手入力の控除も給与の差額分だけ直しました：'+parts.join('、'), 6000);
      }, 900);
    }
    return changed;
  }
  window._p16TaxRecalc=function(opt){ try{ return recalc(opt); }catch(e){ return []; } };
  window._p16TaxCompute=function(){ try{ return compute(); }catch(e){ return null; } };   // ver.20261116.06: 「賃金だけ変える」で差額を出すため   // ver.20261111.07: 時給から換算月給を入れ直したときにも呼ぶ
  function _none(k){ var est=el(MAP[k]+'Est'); return !!(est && /不要/.test(est.value||'')); }
  function same(a,b){   // 金額として同じか（「14,126」と「14126」は同じ）
    a=(a==null?'':String(a)).trim(); b=(b==null?'':String(b)).trim();
    if(a===''||b==='') return false;
    return a===b || (/\d/.test(a) && /\d/.test(b) && T.num(a)===T.num(b));
  }
  // 読み込み直後
  function onLoaded(){
    var L=loaded(), av=(L.deductAutoVals && typeof L.deductAutoVals==='object') ? L.deductAutoVals : {};
    // 介護保険：案シスが入れた社会保険料が「介護あり」の計算と同じなら介護あり
    var withK=compute(true), soc=v('es_deductSocialIns');
    _kaigo = !!(withK.values.deductSocial!=null && same(soc, withK.values.deductSocial) && !same(soc, compute(false).values.deductSocial));
    var r=compute();
    KEYS.forEach(function(k){
      var e=el(MAP[k]); if(!e) return;
      var cur=String(e.value||'').trim();
      e.dataset.taxAuto = (cur==='' || same(cur, av[k]) || same(cur, r.values[k])) ? '1' : '';
      if(_none(k)) e.dataset.taxAuto='';
      if(!e._taxBound){
        e._taxBound=true;
        e.title='自動計算されます（手入力で上書き可・空にすると自動計算に戻ります）';
        e.addEventListener('input', function(ev){
          if(!ev.isTrusted) return;
          var kk=this._taxKey;
          if(String(this.value).trim()===''){ this.dataset.taxAuto='1'; delete _manBase[kk]; recalc(); } else { this.dataset.taxAuto=''; setBase(kk, compute()); }
        });
      }
      e._taxKey=k;
    });
    _adjNote={}; _baseSet=window._empLoadedSet;
    KEYS.forEach(function(k){ setBase(k, r); });   // 手入力の欄の基準（読み込んだときの金額と計算）
    var changed=recalc();
    // 読み込み直後に埋めた分は「編集した」扱いにしない
    try{
      var snap=window._empBaseline;
      if(snap && changed.length){
        changed.concat(['es_deductTotal','es_netPay','es_salaryTotal']).forEach(function(id){ var e=el(id); if(e) snap[id]=e.value||''; });
      }
    }catch(e){}
  }
  function init(){
    if(!el('es_deductTax') || !el('es_deductSocialIns') || !el('es_deductEmpIns')) return;
    document.addEventListener('input', function(ev){
      if(!ev.isTrusted) return;
      var id=ev.target && ev.target.id;
      if(id && SRC.test(id)){ try{ recalc(); }catch(e){ console.warn('[taxcalc]', e); } }
    }, true);
    // 読み込み（_empLoadedSet が入れ替わる）を見張る
    var last=null;
    setInterval(function(){
      var s=window._empLoadedSet;
      if(s && s!==last){ last=s; setTimeout(function(){ try{ onLoaded(); }catch(e){ console.warn('[taxcalc] load', e); } }, 400); }
    }, 400);
  }
  // 保存：自動/手入力の状態を es.deductAutoVals に記録
  function wrapSave(){
    var orig=window.saveEmpSetWithMode;
    if(typeof orig!=='function' || orig._taxWrapped) return;
    var w=function(companyId, caseId, values, mode, curIdx, force){
      try{
        if(values && typeof values==='object'){
          var L=loaded(), av=Object.assign({}, (L.deductAutoVals && typeof L.deductAutoVals==='object') ? L.deductAutoVals : {});
          KEYS.forEach(function(k){
            var e=el(MAP[k]); if(!e) return;
            if(e.dataset.taxAuto==='1') av[k]=String(e.value||''); else delete av[k];
          });
          var n=el('es_netPay');
          if(n){ if(n.dataset.manual!=='1') av.netPay=String(n.value||''); else delete av.netPay; }
          values.deductAutoVals=av;
        }
      }catch(e){ console.warn('[taxcalc] save', e); }
      return orig.apply(this, arguments);
    };
    w._taxWrapped=true;
    window.saveEmpSetWithMode=w;
  }
  wrapSave();
  if(document.readyState==='loading') document.addEventListener('DOMContentLoaded', function(){ wrapSave(); init(); });
  else init();
})();

/* ===== ver.20261111.08: 金額の「合計・控除合計・手取り」を内訳から計算し、書類どうし・案シスと合わせる =====
   ・重要事項説明書（全言語）：支払概算額・控除合計・手取りを、書類の内訳から計算し直す（手で入れた欄はそのまま）。
   ・1-6号：開いて計算し終わった金額（換算月給・支払概算総額・税金・社会保険料・雇用保険料・控除合計・手取り）が
     案シスの雇用条件セットと違えば、案シスに自動で保存する（この金額だけ。ほかの欄は変えない）。 */
(function(){
  if(typeof window==='undefined') return;
  var path=String(location.pathname||'');
  function el(id){ return document.getElementById(id); }
  function num(x){ var t=String(x==null?'':x).normalize('NFKC').replace(/[,，\s円¥]/g,''); return /^-?\d+(\.\d+)?$/.test(t)?Number(t):null; }
  function fmt(n){ return n==null?'':Math.round(n).toLocaleString('ja-JP'); }

  // --- 重要事項説明書 ---
  if(/(^|\/)juuyou(_[a-z]+)?\.html$/.test(path)){
    var BASE=['f_salaryMonthly'], ALLOW=['f_allowance1Amount','f_allowance2Amount','f_allowance3Amount','f_allowance4Amount'];
    var DED=['f_deductTax','f_deductSocialIns','f_deductEmpIns','f_deductFood','f_deductHousing','f_deductUtility','f_deductOther1Amount'];
    var OUT={f_salaryTotal:'totalMonthly', f_deductTotal:'deductTotal', f_netPay:'netPay'};
    var JIPBASE={f_deductFood:'es_deductFood',f_deductHousing:'es_deductHousing',f_deductUtility:'es_deductUtility',f_deductOther1Amount:'es_deductOther1Amount'};
    function jip(id){ var b=JIPBASE[id]; if(!b) return false; var cb=el(b+'Jippi'), est=el(b+'Est'); return !!(cb&&cb.checked) || /実費/.test((est&&est.value)||'') || /実費/.test(String((el(id)||{}).value||'')); }
    function otOn(){ try{ return (typeof _fixedOTState!=='undefined' && _fixedOTState)==='有'; }catch(e){ return !!num((el('f_fixedOTAmount')||{}).value); } }
    function calc(){
      var b=num((el('f_salaryMonthly')||{}).value); if(!b) return null;
      var tot=b; ALLOW.forEach(function(id){ var n=num((el(id)||{}).value); if(n) tot+=n; });
      if(otOn()){ var o=num((el('f_fixedOTAmount')||{}).value); if(o) tot+=o; }
      var ded=0, ok=true;
      DED.forEach(function(id){ var e=el(id); if(!e) return; var t=String(e.value||'').trim(); if(!t) return;
        if(id==='f_deductOther1Amount' && /[\/／]/.test(t)){ t.split(/[\/／]/).forEach(function(pt){ pt=pt.trim(); if(!pt || /実費/.test(pt)) return; var n=num(pt); if(n==null) ok=false; else ded+=n; }); return; }   // ver.20261204.01: (g)その他を「10,000/5,000」のようにまとめたときは、1つずつ足す（実費の分は入れない）
        if(jip(id)) return;   // ver.20261118.01: 「実費（合計に含めない）」にした控除は、1-6号と同じく控除合計・手取りに入れない
        var n=num(t); if(n==null){ ok=false; } else ded+=n; });   // 「実費」など文字があるときは控除合計は計算しない
      return {total:tot, ded:ok?ded:null, net:ok?tot-ded:null};
    }
    window._jyTotals=calc;
    // 固定残業代の金額が入っているのに「無」になっていたら「有」にする（雇用条件セットに有・無の欄がなく、金額だけ入っている場合があるため）
    var _otUser=false;
    document.addEventListener('change', function(ev){ if(ev.target && ev.target.id==='f_fixedOT' && ev.isTrusted) _otUser=true; }, true);
    document.addEventListener('click', function(ev){ var t=ev.target; if(ev.isTrusted && t && t.closest && t.closest('[onclick*="toggleFixedOT"]')) _otUser=true; }, true);
    function fixOT(){
      try{
        if(_otUser) return;
        var a=num((el('f_fixedOTAmount')||{}).value), es=window.__jyEs||{};
        if(!a || String(es.fixedOT||'').trim()==='無') return;
        if((typeof _fixedOTState!=='undefined') && _fixedOTState!=='有' && typeof toggleFixedOT==='function') toggleFixedOT('有');
      }catch(e){}
    }
    // ver.20261204.02: 訳の行（.vi）の控除の金額に「実費」と出るときは、その言語の訳（各言語版の _jSufLo の文言）に置き換える
    (function(){
      function word(){ try{ var m=String(window._jSufLo||'').match(/'（([^）']+)）'/); return m?m[1]:''; }catch(e){ return ''; } }
      function fix(){ var w=word(); if(!w) return; var a=el('pageArea'); if(!a) return;
        a.querySelectorAll('.vi [data-bind^="f_deduct"], .id [data-bind^="f_deduct"]').forEach(function(sp){ if(/実費/.test(sp.textContent)) sp.textContent=sp.textContent.replace(/実費/g, w); }); }
      function start(){ var a=el('pageArea'); if(!a){ setTimeout(start,300); return; } new MutationObserver(fix).observe(a,{childList:true,subtree:true}); fix(); }
      if(document.readyState==='loading') document.addEventListener('DOMContentLoaded', start); else start();
    })();
    window._jyApply=function(){ apply(); };   // ver.20261204.01: 書類側（その他控除のまとめ）から計算し直せるように
    function apply(){
      try{
        fixOT();
        var r=calc(); if(!r) return;
        var ch=0, put=function(id,val){ var e=el(id); if(!e || val==null || e.dataset.manualTot==='1') return; var s=fmt(val); if(num(e.value)!==Math.round(val)){ e.value=s; ch++; } };
        put('f_salaryTotal', r.total); put('f_deductTotal', r.ded); put('f_netPay', r.net);
        // 印刷前の「雇用条件と比べる」は、計算し直した合計で比べる（案シスの合計がずれていても誤って出さない）
        if(window.__jyEs){ window.__jyEs=Object.assign({}, window.__jyEs, {totalMonthly:r.total}, r.ded!=null?{deductTotal:r.ded, netPay:r.net}:{}); }
        if(ch && typeof p==='function'){ try{ p(); }catch(e){} }
      }catch(e){ console.warn('[重説の合計]', e); }
    }
    document.addEventListener('input', function(ev){
      var id=ev.target&&ev.target.id||'';
      if(OUT[id] && ev.isTrusted){ if(String(ev.target.value||'').trim()==='') delete ev.target.dataset.manualTot; else ev.target.dataset.manualTot='1'; return; }
      if(BASE.concat(ALLOW,DED,['f_fixedOTAmount']).indexOf(id)>=0) apply();
    }, true);
    document.addEventListener('change', function(ev){ var id=ev.target&&ev.target.id||''; if(/^es_deduct\w+Jippi$/.test(id)) setTimeout(apply,0); }, true);   // 実費のチェックを付け外ししたら合計を計算し直す
    window.addEventListener('message', function(e){ try{ if(e.data && e.data.type==='SELECT_CASE'){ _otUser=false; Object.keys(OUT).forEach(function(id){ var x=el(id); if(x) delete x.dataset.manualTot; }); setTimeout(apply, 2500); setTimeout(apply, 5000); } }catch(_e){} });
    // 手で入れた合計が内訳と合わないときの印刷前のお知らせ
    window._jyTotalsIssue=function(){
      var r=calc(), out=[]; if(!r) return out;
      [['f_salaryTotal',r.total,'４．１か月当たりの支払概算額'],['f_deductTotal',r.ded,'５．控除する金額（合計）'],['f_netPay',r.net,'６．手取り支給額']].forEach(function(x){
        var e=el(x[0]); if(!e || x[1]==null) return; var v=num(e.value); if(v!=null && Math.abs(v-x[1])>1) out.push('⚠ '+x[2]+'が内訳の計算と合いません（書類 '+fmt(v)+'円／計算 '+fmt(x[1])+'円）');
      });
      return out;
    };
  }

  // --- 1-6号 → 案シス ---
  if(/(^|\/)(1_6|15_7)(_[a-z]{2})?\.html$/.test(path)){
    var KEYS=['calcMonthly','calcHourly','totalMonthly','deductTax','deductSocial','deductEmployment','deductTotal','netPay'];
    var LABEL={calcMonthly:'換算月給',calcHourly:'換算時給',totalMonthly:'支払概算総額',deductTax:'税金',deductSocial:'社会保険料',deductEmployment:'雇用保険料',deductTotal:'控除合計',netPay:'手取り'};
    var busy=false;
    function _p16SyncAsk(msg){
      var b=document.getElementById('_p16SyncBar'); if(b) b.remove();
      b=document.createElement('div'); b.id='_p16SyncBar';
      b.style.cssText='position:fixed;bottom:84px;left:50%;transform:translateX(-50%);z-index:100001;background:#ecfeff;border:1px solid #06b6d4;color:#164e63;border-radius:10px;padding:8px 12px;font:13px/1.5 sans-serif;box-shadow:0 4px 16px rgba(0,0,0,.15);display:flex;gap:10px;align-items:center;max-width:94vw;';
      var esc=function(x){ return String(x).replace(/[&<>"]/g,function(c){ return {'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]; }); };
      b.innerHTML='<span>🔗 案シスの雇用条件の金額が、この1-6号の計算とちがいます（'+esc(msg.slice(0,3).join('、')+(msg.length>3?' ほか':''))+'）。案シスにも反映しますか？</span>'
        +'<button type="button" id="_p16SyncYes" style="border:none;background:#0891b2;color:#fff;border-radius:7px;padding:5px 10px;font-weight:700;cursor:pointer;white-space:nowrap;">反映する</button>'
        +'<button type="button" id="_p16SyncNo" style="border:1px solid #67e8f9;background:#fff;color:#155e75;border-radius:7px;padding:5px 10px;cursor:pointer;white-space:nowrap;">今回はしない</button>';
      document.body.appendChild(b);
      if(!document.getElementById('_p16SyncCss')){ var st=document.createElement('style'); st.id='_p16SyncCss'; st.textContent='@media print{#_p16SyncBar{display:none!important}}'; document.head.appendChild(st); }
      b.querySelector('#_p16SyncNo').onclick=function(){ b.remove(); };
      b.querySelector('#_p16SyncYes').onclick=function(){ b.remove(); sync(true); };
    }
    async function sync(force){
      if(busy) return; busy=true;
      try{
        if((typeof _editMode!=='undefined' && _editMode) || window._htmlFrozen) return;
        if(typeof collectFormValues!=='function') return;
        var L=window._empLoadedSet, ctx=window._empCtx||{}, idx=parseInt(window._empLoadedIdx,10);
        if(!L || !ctx.companyId || isNaN(idx) || idx<0) return;
        // 案件に雇用条件セットがはっきり選ばれているときだけ（推測で選んだセットに書き込むと、別の人のセットを変えてしまうため）
        try{ var cid=ctx.caseId||(window._lastCaseInfo&&window._lastCaseInfo.caseId); if(!cid) return; var cr=await sb('cases?select=emp_set_idx&id=eq.'+encodeURIComponent(cid)); if(!cr||!cr[0]||String(cr[0].emp_set_idx)!==String(idx)) return; }catch(e){ return; }
        var cur=collectFormValues()||{}, diff={}, msg=[];
        KEYS.forEach(function(k){
          var nv=num(cur[k]), ov=num(L[k]);
          if(nv==null) return;                      // 書類の側が空・文字なら書かない
          if(ov!=null && Math.abs(nv-ov)<=1) return;
          diff[k]=String(Math.round(nv)); msg.push(LABEL[k]+' '+(ov==null?'空欄':fmt(ov))+'→'+fmt(nv));
        });
        if(!Object.keys(diff).length) return;
        // ver.20261117.25: 勝手に書き込まず、帯で聞いてから案シスに反映する（見えない枠では何もしない）
        if(!force){
          try{ if(typeof _empFrameHidden==='function' && _empFrameHidden()) return; }catch(_h){}
          if(window._docCheckMode) return;
          _p16SyncAsk(msg); return;
        }
        var r=await sb('companies?select=id,emp_sets&id=eq.'+encodeURIComponent(ctx.companyId)); var co=r&&r[0]; if(!co) return;
        var sets=Array.isArray(co.emp_sets)?co.emp_sets:[]; if(!sets[idx]) return;
        Object.assign(sets[idx], diff);
        // 税金・保険料を自動で入れた値として記録（次に開いたときも自動の欄として扱う）
        try{ var av=Object.assign({}, sets[idx].deductAutoVals||{}); ['deductTax','deductSocial','deductEmployment'].forEach(function(k){ if(diff[k]!=null){ var map={deductTax:'es_deductTax',deductSocial:'es_deductSocialIns',deductEmployment:'es_deductEmpIns'}; var e=el(map[k]); if(e && e.dataset.taxAuto==='1') av[k]=diff[k]; } }); if(diff.netPay!=null) av.netPay=diff.netPay; sets[idx].deductAutoVals=av; }catch(e){}
        var w=await sb('companies?id=eq.'+encodeURIComponent(ctx.companyId)+'&select=emp_sets',{method:'PATCH',headers:{'Prefer':'return=representation'},body:JSON.stringify({emp_sets:sets})});
        if(!w||!w.length) return;
        var ns=(w[0].emp_sets||[])[idx]||sets[idx];
        try{ window._empLoadedSet=JSON.parse(JSON.stringify(ns)); }catch(e){}
        if(window._empCtx) window._empCtx.empSets=w[0].emp_sets||sets;
        try{ if(typeof window.snapshotEmpBaselineAuto==='function') window.snapshotEmpBaselineAuto(); else if(typeof window.snapshotEmpBaseline==='function') window.snapshotEmpBaseline(); }catch(e){}
        try{ if(typeof slog==='function') slog('p16_sync',{meta:{keys:Object.keys(diff)}}); }catch(e){}
        if(typeof showToast==='function') showToast('🔗 案シスの雇用条件の金額を、この1-6号の計算に合わせました（'+msg.slice(0,3).join('、')+(msg.length>3?' ほか':'')+'）');
      }catch(e){ console.warn('[1-6→案シス 金額]', e); }
      finally{ busy=false; }
    }
    window._p16SyncToAnshis=sync;
    window.addEventListener('message', function(e){ try{ if(e.data && e.data.type==='SELECT_CASE'){ setTimeout(sync, 8500); } }catch(_e){} });
  }
})();


/* ===== ver.20261112.05: 印刷・PDFに出さないもの、書類の表示 =====
   ① 社内向けのお知らせ・メモ・確認の窓は、印刷・PDFに出さない（書類のページの中のものは対象外）
   ② 書類が画面より広いとき、左が切れずに横に動かせる */
(function(){
  try{
    var st=document.createElement('style'); st.id='_ofusaPrintHide';
    st.textContent='@media screen{ #pageArea{align-items:safe center!important;overflow-x:auto!important;} }'
      +'@media print{ :is([id$="Modal"],[id$="modal"],[id$="Overlay"],[id$="Notice"],[id$="Toast"],[id$="Dlg"],[id$="Dialog"],#_hwOver,#stylePanel,#_trBulk,#p16SavePrompt,#trWrong,#ofusaRepSelectBar,#aiCheck16Panel,.__toast,.ofusa-noprint)'
      +':not(:is(.doc,.docabs,[id^="docP"],#__combinedPrintArea,.pmpage) *){display:none!important;} }';
    (document.head||document.documentElement).appendChild(st);
  }catch(_c){}
})();

/* ===== ver.20261112.15: 同じ案件の読み込みを重ねない =====
   Saysay本体（index.html）は、案件の情報を確実に届けるため同じ書類へ SELECT_CASE を最大5回送る。
   書類はそのたびに案シスから読み直していたため、読み込みの約7割が3秒以内の重複だった（通信が遅いと表示が一瞬崩れる原因）。
   ・書類が実際に読み込みを始めた（loadFromDB／loadCaseToForm が呼ばれた）ときに、その案件の情報を覚える
   ・その後4秒以内に「同じ案件・同じ内容」の SELECT_CASE が来たら、書類には渡さない
   ・まだ読み込みが始まっていない（書類の準備前に届いた）ときは止めないので、届かなくなることはない
   ・別の案件・内容が違うとき（雇用条件セットの番号が変わった等）・info.force があるときは止めない */
(function(){
  var KEEP=4000;
  function keyOf(info){
    try{ if(!info||!info.caseId) return ''; var o={}; Object.keys(info).sort().forEach(function(k){ if(k!=='token' && k!=='force') o[k]=info[k]; }); o.__tok=!!info.token; /* ログイン情報が付いて届き直したときは止めない */ return JSON.stringify(o); }catch(e){ return ''; }
  }
  function mark(info){ var k=keyOf(info); if(k) window._lcfLast={key:k, t:Date.now()}; }
  window.addEventListener('message', function(e){
    try{
      var d=e.data; if(!d || d.type!=='SELECT_CASE' || !d.info || d.info.force) return;
      var L=window._lcfLast, k=keyOf(d.info);
      if(L && k && L.key===k && Date.now()-L.t < KEEP){ e.stopImmediatePropagation(); }
    }catch(_e){}
  }, true);
  function wrap(name){
    try{
      var f=window[name]; if(typeof f!=='function' || f.__lcf) return;
      var w=function(info){ mark(info); return f.apply(this, arguments); };
      w.__lcf=true; try{ Object.keys(f).forEach(function(k){ w[k]=f[k]; }); }catch(_k){}
      window[name]=w;
    }catch(e){}
  }
  wrap('loadCaseToForm');
  function wrapAll(){ wrap('loadFromDB'); wrap('loadCaseToForm'); }
  if(document.readyState==='loading') document.addEventListener('DOMContentLoaded', wrapAll); else wrapAll();
  setTimeout(wrapAll, 0); setTimeout(wrapAll, 1500);
})();

/* ===== ver.20261116.06: 1-6号「✏️ 賃金・手当・控除・就業先だけ変える」 =====
   雇用条件はほぼ同じで、賃金・手当・控除・就業先だけ違う人のために、いまの雇用条件セットを元に
   その部分だけ変えた「この人用のセット」を作り、この案件に紐づける（元のセットは変えない）。
   金額を変えると、換算時給・換算月給・税金・社会保険料・雇用保険料・控除合計・手取りはいつもの自動計算で計算し直してから保存する。 */
(function(){
  var path=String(location.pathname||'');
  if(!/(^|\/)(1_6|15_7)(_[a-z]{2})?\.html$/.test(path)) return;
  function el(id){ return document.getElementById(id); }
  function val(id){ var e=el(id); return e?String(e.value||'').trim():''; }
  function esc(t){ return String(t==null?'':t).replace(/&/g,'&amp;').replace(/</g,'&lt;').replace(/>/g,'&gt;').replace(/"/g,'&quot;'); }
  function money(x){ var t=String(x||'').normalize('NFKC').replace(/[円\s]/g,'').trim(); if(/^[\d,]+$/.test(t)){ var n=parseInt(t.replace(/,/g,''),10); return isNaN(n)?t:n.toLocaleString('ja-JP'); } return String(x||'').trim(); }
  function same(a,b,isMoney){ var t=function(x){ return String(x||'').replace(/\r?\n/g,'').trim(); }; return isMoney ? String(money(a)).replace(/,/g,'')===String(money(b)).replace(/,/g,'') : t(a)===t(b); }   // 住所の改行は入力欄で消えるので比べない
  // 欄の一覧（グループ・行）。m=金額、tr=訳の欄（日本語の欄と組）
  function groups(){
    var G=[];
    var sal=[['es_salaryMonthly','月給（円）'],['es_salaryDaily','日給（円）'],['es_salaryHourly','時給（円）']];
    var has=sal.filter(function(x){ return val(x[0]); });
    var g1={title:'💴 賃金', open:true, rows:(has.length?has:sal).map(function(x){ return [{id:x[0], label:x[1], m:true}]; })};
    if(val('es_fixedOTAmount') || val('es_fixedOTName')) g1.rows.push([{id:'es_fixedOTAmount', label:'固定残業代（円）'+(val('es_fixedOTName')?'：'+val('es_fixedOTName'):''), m:true}]);
    G.push(g1);
    var g2={title:'🧾 手当', open:true, rows:[]}, added=false;
    for(var i=1;i<=6;i++){
      var used=!!(val('es_a'+i+'Name')||val('es_a'+i+'Amt'));
      if(!used){ if(added || !el('es_a'+i+'Name')) continue; added=true; }
      g2.rows.push([{id:'es_a'+i+'Name', label:(used?'手当'+i:'手当を足す')+'：名称', w:'38%'},{id:'es_a'+i+'Amt', label:'金額（円）', m:true, w:'24%'},{id:'es_a'+i+'Calc', label:'計算方法', w:'38%'}]);
      g2.rows.push([{id:'es_a'+i+'NameEn', label:'名称（訳）', tr:'es_a'+i+'Name', w:'38%'},{id:'es_a'+i+'AmtEn', label:'金額（訳）※文字のとき', w:'24%'},{id:'es_a'+i+'CalcEn', label:'計算方法（訳）', tr:'es_a'+i+'Calc', w:'38%'}]);
    }
    G.push(g2);
    G.push({title:'➖ 控除（税金・社会保険料・雇用保険料は自動で計算し直します）', open:true, rows:[
      [{id:'es_deductFood', label:'食費（円）', m:true, w:'33%'},{id:'es_deductHousing', label:'居住費（円）', m:true, w:'33%'},{id:'es_deductUtility', label:'水道光熱費（円）', m:true, w:'34%'}],
      [{id:'es_deductOther1Name', label:'その他：名目', w:'38%'},{id:'es_deductOther1NameEn', label:'名目（訳）', tr:'es_deductOther1Name', w:'38%'},{id:'es_deductOther1Amount', label:'金額（円）', m:true, w:'24%'}]
    ]});
    var g4={title:'🏢 就業先', open:false, rows:[
      [{id:'es_officeName', label:'事業所名'},{id:'es_officeNameEn', label:'事業所名（訳）', tr:'es_officeName'}],
      [{id:'es_officeAddress', label:'所在地'},{id:'es_officeAddressEn', label:'所在地（訳）', tr:'es_officeAddress'}],
      [{id:'es_officeTel', label:'連絡先'}]
    ]};
    if(val('es_subOfficeName')||val('es_subOfficeAddress')) g4.rows.push(
      [{id:'es_subOfficeName', label:'事業所名②'},{id:'es_subOfficeNameEn', label:'事業所名②（訳）', tr:'es_subOfficeName'}],
      [{id:'es_subOfficeAddress', label:'所在地②'},{id:'es_subOfficeAddressEn', label:'所在地②（訳）', tr:'es_subOfficeAddress'}],
      [{id:'es_subOfficeTel', label:'連絡先②'}]);
    if(val('es_dispatchOfficeName')||val('es_dispatchOfficeAddress')) g4.rows.push(
      [{id:'es_dispatchOfficeName', label:'派遣先事業所名'},{id:'es_dispatchOfficeNameEn', label:'派遣先事業所名（訳）', tr:'es_dispatchOfficeName'}],
      [{id:'es_dispatchOfficeAddress', label:'派遣先所在地'},{id:'es_dispatchOfficeAddressEn', label:'派遣先所在地（訳）', tr:'es_dispatchOfficeAddress'}],
      [{id:'es_dispatchOfficeTel', label:'派遣先連絡先'}]);
    G.push(g4);
    G.forEach(function(g){ g.rows=g.rows.map(function(r){ return r.filter(function(c){ return !!el(c.id); }); }).filter(function(r){ return r.length; }); });
    return G.filter(function(g){ return g.rows.length; });
  }
  var IN='width:100%;box-sizing:border-box;padding:6px 8px;border:1.5px solid #cbd5e1;border-radius:6px;font-size:13px;';
  function open(){
    var info=window._lastCaseInfo||{};
    if(!info.caseId){ alert('先に案件を選んでください。'); return; }
    var set=window._empLoadedSet, idx=window._empLoadedIdx;
    if(!set || idx==null || idx===''){ alert('この案件には雇用条件セットが読み込まれていません。\n先に元にする雇用条件セットを選んでください。'); return; }
    var G=groups(), base=String(set.setName||('条件セット'+(parseInt(idx,10)+1)));
    var who=String(info.applicant||val('es_applicantName')||'').trim();
    var cell=function(c){ return '<div style="min-width:0;"><label style="display:block;font-size:11px;font-weight:700;color:'+(c.tr?'#64748b':'#334155')+';margin:6px 0 2px;">'+esc(c.label)+'</label>'
      +'<input data-wid="'+c.id+'"'+(c.m?' data-m="1" inputmode="numeric"':'')+(c.tr?' data-tr="'+c.tr+'"':'')+' value="'+esc(val(c.id))+'" style="'+IN+(c.tr?'background:#f8fafc;':'')+'"></div>'; };
    var w=document.createElement('div'); w.id='_wageOnly';
    w.style.cssText='position:fixed;inset:0;background:rgba(15,23,42,.45);z-index:100000;display:flex;align-items:center;justify-content:center;font-family:sans-serif;';
    w.innerHTML='<div style="background:#fff;border-radius:10px;width:min(620px,96vw);max-height:92vh;display:flex;flex-direction:column;box-shadow:0 10px 30px rgba(0,0,0,.3);">'
      +'<div style="padding:14px 18px 6px;"><div style="font-weight:700;font-size:15px;margin-bottom:6px;">✏️ 賃金・手当・控除・就業先だけ変える（この人用のセットを作る）</div>'
      +'<div style="font-size:12px;color:#475569;line-height:1.6;">いまの雇用条件セット「'+esc(base)+'」をそのまま写して、変えた欄だけ書き換えた新しいセットを作り、この案件に紐づけます。<b>元のセットは変わりません。</b>換算時給・税金・社会保険料・控除合計・手取りは自動で計算し直します。</div></div>'
      +'<div style="overflow:auto;padding:0 18px;flex:1;">'
      +G.map(function(g){ return '<details'+(g.open?' open':'')+' style="border:1px solid #e2e8f0;border-radius:8px;padding:6px 10px;margin:8px 0;"><summary style="cursor:pointer;font-weight:700;font-size:13px;">'+esc(g.title)+'</summary>'
        +g.rows.map(function(r){ return '<div style="display:grid;gap:8px;grid-template-columns:'+r.map(function(c){ return (parseFloat(c.w)||50)+'fr'; }).join(' ')+';">'+r.map(cell).join('')+'</div>'; }).join('')+'</details>'; }).join('')
      +'<label style="display:block;font-size:12px;font-weight:700;margin:10px 0 3px;">新しいセットの名前</label><input id="_woName" value="'+esc(base+((who && base.indexOf(who)<0)?'（'+who+'）':'（一部変更）'))+'" style="'+IN+'">'
      +'<label style="display:flex;gap:6px;align-items:flex-start;font-size:12px;margin-top:10px;line-height:1.5;"><input type="checkbox" id="_woTax" checked style="margin-top:2px;">税金・社会保険料・雇用保険料も新しい金額に合わせる（自動計算の欄は計算し直し、手で入れた金額は計算の差額だけ増減します）</label>'
      +'</div>'
      +'<div style="padding:8px 18px 14px;"><div id="_woMsg" style="font-size:12px;color:#b91c1c;min-height:16px;margin-bottom:6px;"></div>'
      +'<div style="display:flex;gap:8px;justify-content:flex-end;"><button id="_woCancel" style="padding:8px 14px;border:1px solid #cbd5e1;background:#fff;border-radius:6px;cursor:pointer;font-size:13px;">キャンセル</button>'
      +'<button id="_woOk" style="padding:8px 14px;border:0;background:#0f766e;color:#fff;border-radius:6px;cursor:pointer;font-size:13px;font-weight:700;">作って保存</button></div></div></div>';
    document.body.appendChild(w);
    var close=function(){ try{ w.remove(); }catch(e){} };
    w.querySelector('#_woCancel').onclick=close;
    w.onclick=function(e){ if(e.target===w) close(); };
    var warnedTr=false;
    w.querySelector('#_woOk').onclick=async function(){
      var msg=w.querySelector('#_woMsg'), ch=[], chIds={}, moneyCh=false;
      var ins=[].slice.call(w.querySelectorAll('input[data-wid]'));
      for(var i=0;i<ins.length;i++){
        var id=ins[i].getAttribute('data-wid'), isM=ins[i].getAttribute('data-m')==='1', raw=ins[i].value, ov=val(id);
        var nv=isM?money(raw):String(raw||'').trim();
        if(isM && nv && !/^[\d,]+$/.test(nv)){ msg.textContent='金額は数字で入れてください（'+ins[i].previousSibling.textContent+'）'; ins[i].focus(); return; }
        if(!same(nv, ov, isM)){ ch.push([id,nv]); chIds[id]=1; if(isM) moneyCh=true; }
      }
      var nm=String(w.querySelector('#_woName').value||'').trim(), reTax=!!(w.querySelector('#_woTax')||{}).checked;
      if(!ch.length){ msg.textContent='どの欄も変わっていません。変えるところを書き換えてください。'; return; }
      if(!nm){ msg.textContent='新しいセットの名前を入れてください。'; return; }
      // 日本語を変えたのに訳がそのままの欄
      var stale=ins.filter(function(x){ var t=x.getAttribute('data-tr'); return t && chIds[t] && !chIds[x.getAttribute('data-wid')] && String(x.value||'').trim(); })
                   .map(function(x){ return x.previousSibling.textContent; });
      if(stale.length && !warnedTr){ warnedTr=true; msg.textContent='日本語を変えたのに、訳がそのままの欄があります：'+stale.join('、')+'。訳も直すか、このままでよければもう一度「作って保存」を押してください。'; return; }
      this.disabled=true; this.textContent='計算して保存しています…';
      var K=[['deductTax','es_deductTax'],['deductSocial','es_deductSocialIns'],['deductEmployment','es_deductEmpIns']], r0=null, man={};
      var num=function(x){ var t=String(x==null?'':x).normalize('NFKC').replace(/[,円\s]/g,''); return /^-?\d+$/.test(t)?parseInt(t,10):null; };
      var taxSrc=moneyCh || chIds.es_officeAddress || chIds.es_a1Name || chIds.es_a2Name || chIds.es_a3Name || chIds.es_a4Name || chIds.es_a5Name || chIds.es_a6Name;
      if(reTax && taxSrc && typeof window._p16TaxCompute==='function'){ r0=window._p16TaxCompute(); K.forEach(function(k){ var e=el(k[1]), est=el(k[1]+'Est'); if(e && e.dataset.taxAuto!=='1' && !(est && /不要/.test(est.value||'')) && num(e.value)!=null) man[k[0]]=num(e.value); }); }
      try{
        ch.forEach(function(c){ var e=el(c[0]); if(!e) return; e.value=c[1]; e.dispatchEvent(new Event('input',{bubbles:true})); e.dispatchEvent(new Event('change',{bubbles:true})); });
        await new Promise(function(r){ setTimeout(r, 700); });
        // 画面で手で直したときと同じ計算（換算月給・換算時給）。この画面で手で入れた換算の値はそのまま
        if(moneyCh || chIds.es_a1Name || chIds.es_a2Name || chIds.es_a3Name || chIds.es_a4Name || chIds.es_a5Name || chIds.es_a6Name){
          try{ if(typeof _p16AutoCalcMonthly==='function') _p16AutoCalcMonthly(true); }catch(e){}
          try{ if(typeof _p16AutoCalcHourly==='function') _p16AutoCalcHourly(true); }catch(e){}
        }
        try{ if(typeof window._p16TaxRecalc==='function') window._p16TaxRecalc(reTax?null:{noManual:true}); }catch(e){}   // 自動の欄（「合わせる」を外したときは手入力の欄を動かさない）
        // 手で入れた欄：前の金額＋（新しい計算－前の計算）。住民税なしの人などの前提を崩さないため
        if(reTax && r0 && r0.ok && typeof window._p16TaxCompute==='function'){
          var r1=window._p16TaxCompute();
          if(r1 && r1.ok) K.forEach(function(k){
            if(man[k[0]]==null) return; var a=num(r0.values[k[0]]), b2=num(r1.values[k[0]]); if(a==null || b2==null || a===b2) return;
            var e=el(k[1]); var nv=Math.max(0, man[k[0]]+(b2-a)); e.value=nv.toLocaleString('ja-JP'); e.dispatchEvent(new Event('input',{bubbles:true}));
          });
        }
        await new Promise(function(r){ setTimeout(r, 500); });
        try{ if(typeof p==='function') p(); }catch(e){}
        close();
        window._empSaveNew={name:nm};
        if(typeof saveForm==='function') await saveForm();
      }catch(e){ alert('保存できませんでした：'+(e&&e.message||e)); }
      finally{ window._empSaveNew=null; }
    };
    setTimeout(function(){ var f=w.querySelector('input[data-wid]'); if(f){ f.focus(); f.select(); } }, 50);
  }
  window._wageOnlyOpen=open;
  function addBtn(){
    try{
      if(el('_wageOnlyBtn')) return;
      var fp=document.querySelector('.fp'); if(!fp) return;
      var b=document.createElement('button'); b.id='_wageOnlyBtn'; b.type='button'; b.textContent='✏️ 賃金・手当・控除・就業先だけ変える（この人用のセット）';
      b.title='いまの雇用条件セットを元に、賃金・手当・控除・就業先だけ変えた新しいセットを作って、この案件に紐づけます（元のセットは変わりません）';
      b.style.cssText='display:block;width:calc(100% - 12px);margin:6px;padding:7px 8px;border:1.5px solid #0f766e;background:#f0fdfa;color:#0f766e;border-radius:6px;font-weight:700;font-size:12px;cursor:pointer;line-height:1.4;';
      b.onclick=open;
      fp.insertBefore(b, fp.firstChild);
    }catch(e){}
  }
  if(document.readyState==='loading') document.addEventListener('DOMContentLoaded', addBtn); else addBtn();
  try{ var st=document.createElement('style'); st.textContent='@media print{#_wageOnlyBtn,#_wageOnly{display:none!important}}'; (document.head||document.documentElement).appendChild(st); }catch(e){}
})();

/* ver.20261116.01: 性別・生年月日が案シスに入っていない案件でも、その場で入れて書類を作れるようにする。
   案件を読み込んだあと、書類に性別・生年月日の欄があって空なら、右上にお知らせを出す。
   選んで「書類に入れる」を押すと書類に入り、チェックが付いていれば案シスの人材情報にも保存する（次からは自動で入る）。 */
(function(){
  if(window._ofGBInit) return; window._ofGBInit=true;
  // 支援責任者・支援担当者の履歴書は、性別・生年月日がその人のもの（申請人ではない）なので出さない
  if(/(^|\/)(1_20|1_22)(_[a-z]+)?\.html/.test(location.pathname)) return;
  var $=function(id){ return document.getElementById(id); };
  var val=function(id){ var e=$(id); return e ? String(e.value||'').trim() : ''; };
  var fire=function(e){ try{ e.dispatchEvent(new Event('input',{bubbles:true})); e.dispatchEvent(new Event('change',{bubbles:true})); }catch(_){} };
  function setV(id,v){
    var e=$(id); if(!e) return false;
    if(e.tagName==='SELECT'){
      var hit=[].filter.call(e.options,function(o){ return (o.value||o.text)===v || o.text===v; })[0];
      if(!hit) return false; e.value=hit.value||hit.text;
    } else e.value=v;
    fire(e); return true;
  }
  function genderIds(){ return ['f_gender','es_gender'].filter(function(i){ return !!$(i); }); }
  function birthT(){
    if($('f_birthdate')) return {ids:['f_birthdate']};
    if($('f_birthDate')) return {ids:['f_birthDate']};
    if($('f_birthY') && $('f_birthM') && $('f_birthD')) return {ids:['f_birthY','f_birthM','f_birthD'], ymd:true};
    return null;
  }
  function close(){ var b=$('_ofGBBox'); if(b) b.remove(); }
  function check(caseId){
    close();
    if(!caseId) return;
    var gi=genderIds(), needG = gi.length && gi.every(function(i){ return !val(i); });
    var bt=birthT(), needB = !!(bt && bt.ids.every(function(i){ return !val(i); }));
    // 生年月日の欄が無く年齢だけの書類（1-4号など）は、年齢が空なら生年月日を聞いて年齢を出す
    var ageIds=['f_age','es_age'].filter(function(i){ return !!$(i); });
    if(!bt && ageIds.length && ageIds.every(function(i){ return !val(i); })){ bt={ids:[], ageOnly:true}; needB=true; }
    if(!needG && !needB) return;
    var miss=[]; if(needG) miss.push('性別'); if(needB) miss.push(bt.ageOnly?'生年月日（年齢）':'生年月日');
    var box=document.createElement('div'); box.id='_ofGBBox';
    box.style.cssText='position:fixed;top:10px;right:10px;z-index:99999;background:#fffbeb;border:2px solid #f59e0b;border-radius:10px;padding:10px 12px;box-shadow:0 4px 14px rgba(0,0,0,.18);font-size:13px;line-height:1.6;max-width:330px;font-family:sans-serif;';
    box.innerHTML='<div style="font-weight:700;color:#92400e;margin-bottom:4px;">⚠ 案シスに「'+miss.join('」「')+'」が入っていません</div>'
      +'<div style="color:#78350f;margin-bottom:6px;">ここで入れると、この書類に入ります。</div>'
      +(needG?'<div style="margin-bottom:4px;">性別　<label><input type="radio" name="_ofGBg" value="男"> 男</label>　<label><input type="radio" name="_ofGBg" value="女"> 女</label></div>':'')
      +(needB?'<div style="margin-bottom:4px;">生年月日'+(bt.ageOnly?'（年齢を出すため）':'')+'　<input type="date" id="_ofGBb" style="font-size:13px;padding:2px 4px;"></div>':'')
      +'<label style="display:block;margin:4px 0 8px;color:#374151;"><input type="checkbox" id="_ofGBsave" checked> 案シスの人材情報にも保存する（次からは自動で入ります）</label>'
      +'<button type="button" id="_ofGBok" style="background:#d97706;color:#fff;border:0;border-radius:6px;padding:5px 12px;font-weight:700;cursor:pointer;">書類に入れる</button> '
      +'<button type="button" id="_ofGBno" style="background:#fff;color:#6b7280;border:1px solid #d1d5db;border-radius:6px;padding:5px 10px;cursor:pointer;">あとで</button>'
      +'<div id="_ofGBmsg" style="margin-top:6px;font-size:12px;color:#b91c1c;"></div>';
    document.body.appendChild(box);
    $('_ofGBno').onclick=close;
    $('_ofGBok').onclick=async function(){
      var msg=$('_ofGBmsg'), up={};
      var gr=document.querySelector('input[name="_ofGBg"]:checked'), g=gr?gr.value:'';
      var b=needB ? String(($('_ofGBb')||{}).value||'') : '';
      if(needG && !g && needB && !b){ msg.textContent='性別か生年月日を入れてください。'; return; }
      if(g){ gi.forEach(function(i){ setV(i,g); }); up.gender=g; }
      if(b && /^\d{4}-\d{2}-\d{2}$/.test(b)){
        var p=b.split('-');
        if(bt.ymd){ setV('f_birthY',String(parseInt(p[0],10))); setV('f_birthM',String(parseInt(p[1],10))); setV('f_birthD',String(parseInt(p[2],10))); }
        else if(!bt.ageOnly) setV(bt.ids[0], b);
        up.birthdate=b;
        // 年齢の欄が空なら生年月日から入れる
        ['f_age','es_age'].forEach(function(id){ if($(id) && !val(id)){
          var t=new Date(), a=t.getFullYear()-(+p[0]); if(t.getMonth()+1<+p[1] || (t.getMonth()+1==+p[1] && t.getDate()<+p[2])) a--; setV(id,String(a)); } });
      }
      try{ if(typeof window.p==='function') window.p(); }catch(_){}
      if(Object.keys(up).length && ($('_ofGBsave')||{}).checked){
        try{
          await sb('persons?case_id=eq.'+encodeURIComponent(caseId),{method:'PATCH',headers:{'Prefer':'return=minimal'},body:JSON.stringify(up)});
          box.innerHTML='<div style="color:#166534;font-weight:700;">✅ 書類に入れ、案シスにも保存しました</div>';
        }catch(e){ box.innerHTML='<div style="color:#b91c1c;font-weight:700;">書類には入れましたが、案シスへの保存に失敗しました。案シスで入れてください。</div>'; }
      } else box.innerHTML='<div style="color:#166534;font-weight:700;">✅ 書類に入れました</div>';
      setTimeout(close, 2500);
    };
  }
  try{ var st=document.createElement('style'); st.textContent='@media print{#_ofGBBox{display:none!important}}'; (document.head||document.documentElement).appendChild(st); }catch(e){}
  // 案件を選び直したら、読み込みが終わるのを待って（共通の読み込みを使わない書類は6秒まで）確かめる
  var last='';
  setInterval(function(){
    var li=window._lastCaseInfo, id=String((li&&li.caseId)||window._caseLoadDone||'');
    if(!id || id===last) return;
    last=id; var t0=Date.now();
    var w=setInterval(function(){
      var cur=String((window._lastCaseInfo&&window._lastCaseInfo.caseId)||window._caseLoadDone||'');
      if(cur!==id){ clearInterval(w); return; }
      if(window._caseLoadDone===id || Date.now()-t0>6000){ clearInterval(w); setTimeout(function(){ var c2=String((window._lastCaseInfo&&window._lastCaseInfo.caseId)||window._caseLoadDone||''); if(c2===id) check(id); }, 2500); }
    }, 500);
  }, 800);
})();

/* ver.20261117.08: 窓口申請書（特定技能の変更・更新／技人国／特定活動の変更・更新）の手入力を減らす
   ・取次者：案シスの案件の「取次者」を初めから選んでおく（空のときだけ。サイドバーで選び直せる）
   ・標準回答：○を付けるだけの欄が毎回空欄で印刷されていたので、空のときだけ入れる（オレンジの枠＝自動で入れた欄）
       労働時間が通常の労働者と同等 … 有
       報酬が日本人と同等以上 …………… 有（日本人の報酬より低いときは入れない）
       (6) 外国人を理由に異なった待遇 … 無
       社会保険・労働保険の適用事業所 … 雇用条件セットの保険のチェックが入っていれば 有
       25 定期的に負担する費用 ………… 雇用条件セットに寮費・食費・光熱費などの控除があれば 有（無ければ空欄＝記入不要）
       24 本国の手続 …………………… 国籍が、本国の手続が決まっている国（ベトナム・フィリピン・カンボジア・ミャンマー・インドネシア・ネパール）なら 有
   ・申請人の作成年月日：本人が自署する欄なので空欄のまま。［今日］［作成日と同じ］で1回で入れられる
   ・印刷前に、空欄のままの欄（取次者・雇用保険番号・在留期間・日本人の報酬など）を知らせる */
var _SH_PAGE=(function(){ try{ return (location.pathname.split('/').pop()||'').replace(/\.html.*$/,''); }catch(e){ return ''; } })();
var _SH_TOKUGI=/^shinsei_(henkou|koushin)$/.test(_SH_PAGE);
var _SH_ON=/^shinsei_(henkou|koushin|gjk|tokkatsu_henkou|tokkatsu_koushin)$/.test(_SH_PAGE);
var _SH_A24_RE=/ベトナム|VIET|フィリピン|PHILIPP|カンボジア|CAMBOD|ミャンマー|MYANMAR|インドネシア|INDONES|ネパール|NEPAL/i;
function _shEl(id){ return document.getElementById(id); }
function _shVal(id){ var e=_shEl(id); return e?String(e.value||'').trim():''; }
function _shNum(x){ var n=parseInt(String(x||'').replace(/[^0-9]/g,''),10); return isNaN(n)?0:n; }
function _shChecked(x){ var s=String(x==null?'':x).trim(); if(/未加入|非加入|なし|適用外|対象外/.test(s)) return false; if(/^(☑|■|true|有|1|○|✓|✔|あり)$/i.test(s)||/加入|適用/.test(s)) return true; if(/^(□|false|無|0|)$/i.test(s)) return false; return null; }
function _shMark(id, why){
  var e=_shEl(id); if(!e) return;
  e.style.outline='2px solid #f59e0b'; e.style.outlineOffset='1px'; e.title='自動で入れた標準回答：'+why+'（違うときは選び直してください）';
  if(!e._shMarkOff){ e._shMarkOff=true; e.addEventListener('change',function(){ e.style.outline=''; e.title=''; }); }
}
function _shSet(id, val, why, done){
  var e=_shEl(id); if(!e||!val) return false;
  if(String(e.value||'').trim()) return false;
  if(window._shMan && Object.prototype.hasOwnProperty.call(window._shMan,id)) return false;   // 手で空欄にした欄
  e.value=val; if(String(e.value)!==String(val)) return false;
  _shMark(id, why); if(done) done.push(why); return true;
}
function _shAgentNorm(n){
  var s=String(n||'').replace(/[\s　]/g,'');
  if(!s) return '';
  if(s==='中林俊介') return '中林 俊介';
  if(s==='田中綾美') return '田中 綾美';
  return String(n).trim();
}
// 保存してある値が、選択肢に無い名前（例：別紙参照）のときも消さない
function _shKeepOption(sel, val){
  if(!sel||sel.tagName!=='SELECT'||!val) return;
  for(var i=0;i<sel.options.length;i++){ if(sel.options[i].value===val) return; }
  var o=document.createElement('option'); o.value=val; o.textContent=val; sel.appendChild(o);
}
/* ver.20261117.09: 手で直した値を案件ごとに覚える（次に開いたときも残る）
   ・サイドバーで人が入れた・選んだ欄だけを、案件ごと・様式ごとに保存する（直接編集の保存先 company_edited_html に「<様式>__manual」として置く）
   ・開いたときは、案シスの値を入れたあとで、その上に重ねる（青い枠＝前に手で直した値）。まとめPDFにも反映される
   ・手で空欄にした欄には、標準回答を入れない */
var _SH_MAN_DOC=_SH_PAGE+'__manual';
window._shMan={}; window._shManCase=''; window._shManCo='';
function _shManOk(){ return !!window._shManCase; }   // 読み込みを始めたら（resetForm）空にするので、読み込み中の入力は記録しない
function _shManRec(id, val){
  if(!_SH_ON || window._docCheckMode || !_shManOk()) return;
  if(!id || !/^f_/.test(id) || id==='f__adjust') return;
  window._shMan[id]=String(val==null?'':val);
  clearTimeout(_shManRec._t); _shManRec._t=setTimeout(_shManSave, 1200);
}
async function _shManCoId(caseId){
  if(window._shManCo) return window._shManCo;
  var co='';
  if(!co){ try{ var r=await sb('cases?select=company_id&id=eq.'+encodeURIComponent(caseId)); co=(r&&r[0]&&r[0].company_id)||''; }catch(e){} }
  window._shManCo=co; return co;
}
async function _shManSave(cidX, coX, mapX){
  try{
    var flush=!!cidX;
    if(!flush && !_shManOk()) return;
    var cid=flush?cidX:window._shManCase, co=flush?coX:await _shManCoId(cid); if(!co) return;
    var map=flush?mapX:window._shMan;
    var who=''; try{ who=(typeof _currentUserId==='function')?(_currentUserId()||''):''; }catch(e){}
    await sb('rpc/set_edited_html',{method:'POST', body:JSON.stringify({p_company_id:String(co), p_doc:_SH_MAN_DOC, p_case_id:String(cid), p_html:JSON.stringify({v:1, f:map}), p_saved_at:new Date().toISOString(), p_saved_by:who})});
    _shManRec._t=null;
    if(!flush) _shWbRefresh();
  }catch(e){ console.warn('[手で直した値の保存]', e); }
}
async function _shManLoad(caseId, co){
  try{
    var r=await _getEditedHtml(co, _SH_MAN_DOC, caseId);
    var x=r&&r[_SH_MAN_DOC]&&r[_SH_MAN_DOC][caseId];
    var j=x&&x.html?JSON.parse(x.html):null;
    return (j&&j.f&&typeof j.f==='object')?j.f:{};
  }catch(e){ return {}; }
}
async function _shManClear(){
  if(!confirm('この案件のこの申請書で、手で直した値の記録を消して、案シスの値で入れ直しますか？')) return;
  try{
    var co=await _shManCoId(window._shManCase);
    await sb('rpc/del_edited_html',{method:'POST', body:JSON.stringify({p_company_id:String(co), p_doc:_SH_MAN_DOC, p_case_id:String(window._shManCase)})});
    window._shMan={};
    if(typeof loadFromDB==='function' && window._lastCaseInfo) loadFromDB(window._lastCaseInfo);
  }catch(e){ alert('消せませんでした：'+e.message); }
}
function _shMarkMan(id){ var e=_shEl(id); if(!e) return; e.style.outline='2px solid #3b82f6'; e.style.outlineOffset='1px'; e.title='前に手で直した値（案件ごとに覚えています）'; }

/* ver.20261117.09: 手で入れた値のうち、案シスで空欄になっている欄は、印刷のときに案シスにも保存できる（上書きはしない） */
var _SH_WB=[
  ['f_curPeriod','persons','stay_period','今の在留期間'],
  ['f_totalY','persons','total_stay_year','特定技能1号での通算在留期間（年）'],
  ['f_totalM','persons','total_stay_month','特定技能1号での通算在留期間（月）'],
  ['f_ti1Occ','persons','gijutsu_type','技能実習の職種'],
  ['f_ti1Ope','persons','gijutsu_work','技能実習の作業'],
  ['f_coEi','companies','emp_ins_no','雇用保険適用事業所番号（会社）'],
  ['f_agentName','cases','toritsugisha','取次者']
];
window._shWbCand=[];
async function _shWbRefresh(){
  window._shWbCand=[];
  try{
    if(!_shManOk()) return;
    var cid=window._shManCase, m=window._shMan||{};
    var want=_SH_WB.filter(function(w){ var v=String(m[w[0]]||'').trim(); if(!v) return false; if(w[0]==='f_agentName' && !/^(中林 俊介|田中 綾美)$/.test(v)) return false; return true; });
    if(!want.length) return;
    var co=await _shManCoId(cid), cur={persons:null, companies:null, cases:null};
    if(want.some(function(w){ return w[1]==='persons'; })){ var r1=await sb('persons?select=id,stay_period,total_stay_year,total_stay_month,gijutsu_type,gijutsu_work&case_id=eq.'+encodeURIComponent(cid)); cur.persons=(r1&&r1.length===1)?r1[0]:null; }
    if(co && want.some(function(w){ return w[1]==='companies'; })){ var r2=await sb('companies?select=id,emp_ins_no&id=eq.'+encodeURIComponent(co)); cur.companies=r2&&r2[0]||null; }
    if(want.some(function(w){ return w[1]==='cases'; })){ var r3=await sb('cases?select=id,toritsugisha&id=eq.'+encodeURIComponent(cid)); cur.cases=r3&&r3[0]||null; }
    if(!_shManOk() || window._shManCase!==cid) return;
    window._shWbCand=want.filter(function(w){ var row=cur[w[1]]; return row && !String(row[w[2]]==null?'':row[w[2]]).trim(); })
      .map(function(w){ return {fid:w[0], tb:w[1], col:w[2], label:w[3], val:String(m[w[0]]).trim(), rowId:cur[w[1]].id}; });
  }catch(e){ console.warn('[案シスへの書き戻し候補]', e); }
}
function _shWbAsk(){
  var c=(window._shWbCand||[]).slice(); if(!c.length || !_shManOk()) return;
  var key='shwb_'+window._shManCase+'_'+c.map(function(x){ return x.fid+'='+x.val; }).join('|');
  try{ if(sessionStorage.getItem(key)) return; }catch(e){}
  var ok=confirm('📝 ここで入れた値のうち、案シスで空欄になっている欄があります。\n案シスにも保存しますか？（次の申請から自動で入ります。案シスに入っている値は書き換えません）\n\n・'+c.map(function(x){ return x.label+'：'+x.val; }).join('\n・')+'\n\nOK＝案シスにも保存する　／　キャンセル＝保存しない');
  if(!ok){ try{ sessionStorage.setItem(key,'1'); }catch(e){} return; }
  var groups={}; c.forEach(function(x){ var k=x.tb+'|'+x.rowId; (groups[k]=groups[k]||{tb:x.tb,id:x.rowId,body:{}}).body[x.col]=x.val; });
  Promise.all(Object.keys(groups).map(function(k){ var g=groups[k]; return sb(g.tb+'?id=eq.'+encodeURIComponent(g.id),{method:'PATCH', headers:{'Prefer':'return=minimal'}, body:JSON.stringify(g.body)}); }))
    .then(function(){ window._shWbCand=[]; if(typeof showToast==='function') showToast('✅ 案シスにも保存しました（'+c.length+'欄）'); try{ slog('shinsei_writeback',{fields:c.map(function(x){ return x.tb+'.'+x.col; })}); }catch(e){} })
    .catch(function(e){ alert('案シスへの保存に失敗しました：'+e.message); });
}

async function _shinseiAssist(caseId){
  if(!_SH_ON||!caseId) return;
  var done=[], nMan=0, seq=(_shinseiAssist._seq=(_shinseiAssist._seq||0)+1);
  window._shManCase=''; window._shManCo=''; window._shMan={}; window._shWbCand=[];
  var cas={};
  try{ var rc=await sb('cases?select=company_id,toritsugisha,app_type,accept_exp,person_order&id=eq.'+encodeURIComponent(caseId)); cas=(rc&&rc[0])||{}; }catch(e){}
  // 第2表（所属機関の書類）を出す案件か（申請書類一式と同じ考え方：更新・受入経験あり・2人目以降は不要）
  window._shHyo2Need = !/更新/.test(String(cas.app_type||'')) && !/有|あり/.test(String(cas.accept_exp||'')) && !/2人目/.test(String(cas.person_order||''));
  // 手で直した値を重ねる
  try{
    var co=cas.company_id||((window._lastCaseInfo&&String(window._lastCaseInfo.caseId)===String(caseId))?window._lastCaseInfo.companyId:'')||'';
    window._shManCo=co;
    if(co){
      var man=await _shManLoad(String(caseId), co);
      if(seq!==_shinseiAssist._seq) return;   // 読み込み中に別の案件に切り替わった
      window._shMan=man;
      Object.keys(man).forEach(function(id){
        var e=_shEl(id); if(!e || !/^f_/.test(id) || id==='f__adjust') return;
        var v=String(man[id]==null?'':man[id]);
        if(e.tagName==='SELECT' && v) _shKeepOption(e, v);
        e.value=v; _shMarkMan(id); nMan++;
        if(id==='f_agentName' && typeof onAgentNameChange==='function') onAgentNameChange();
      });
    }
  }catch(e){ console.warn('[shinseiAssist 手で直した値]', e); }
  // 取次者
  try{
    var ag=_shEl('f_agentName');
    if(ag && !_shVal('f_agentName') && !Object.prototype.hasOwnProperty.call(window._shMan,'f_agentName')){
      var nm=_shAgentNorm(cas.toritsugisha);
      if(nm){
        _shKeepOption(ag, nm); ag.value=nm;
        if(ag.value===nm){ if(typeof onAgentNameChange==='function') onAgentNameChange(); _shMark('f_agentName','案シスの取次者'); done.push('取次者（案シスの取次者：'+nm+'）'); }
      }
    }
  }catch(e){ console.warn('[shinseiAssist 取次者]', e); }
  // 標準回答（特定技能の変更・更新の申請書だけ。ほかの様式にはこの欄が無い）
  if(_SH_TOKUGI){
    try{
      var es=window._empLoadedSet||{};
      _shSet('f_hoursEq','有','所定労働時間が通常の労働者と同等＝有',done);
      var pay=_shNum(_shVal('f_pay')), jp=_shNum(_shVal('f_payJp'));
      if(!(pay&&jp&&pay<jp)) _shSet('f_payEq','有','報酬が日本人と同等以上＝有',done);
      _shSet('f_q6','無','(6) 外国人を理由に異なった待遇＝無',done);
      var k1=_shChecked(es.insKenpo), k2=_shChecked(es.insPension);
      if(k1===true||k2===true) _shSet('f_ins1','有','健康保険・厚生年金の適用事業所＝有（雇用条件セットの保険）',done);
      var k3=_shChecked(es.insLabor), k4=_shChecked(es.insEmp);
      if(k3===true||k4===true) _shSet('f_ins2','有','労災保険・雇用保険の適用事業所＝有（雇用条件セットの保険）',done);
      var ded=['deductHousing','deductUtility','deductFood','deductOther1Amount'].some(function(k){ return _shNum(es[k])>0; });
      if(ded) _shSet('f_a25','有','25 定期的に負担する費用（寮費・食費などの控除あり）＝有',done);
      var nat=_shVal('f_nationality');
      if(nat && _SH_A24_RE.test(nat)) _shSet('f_a24','有','24 本国の手続（'+nat+'）＝有',done);
    }catch(e){ console.warn('[shinseiAssist 標準回答]', e); }
  }
  try{ if(typeof p==='function') p(); }catch(e){}
  if(seq!==_shinseiAssist._seq) return;
  window._shManCase=String(caseId);
  _shNotice(done, nMan);
  _shWbRefresh();
}
var _SH_BLANK_DEF=[
  ['f_agentName','取次者の氏名',1],
  ['f_curPeriod','今の在留期間',1],
  ['f_coEi','雇用保険適用事業所番号',2],
  ['f_totalY','特定技能1号での通算在留期間',3],
  ['f_payJp','同等の業務の日本人の月額報酬',3],
  ['f_hoursEq','所定労働時間が通常の労働者と同等か（有・無）',3],
  ['f_payEq','報酬が日本人と同等以上か（有・無）',3],
  ['f_q6','(6) 外国人を理由に異なった待遇（有・無）',3],
  ['f_ins1','健康保険・厚生年金の適用事業所（有・無）',3],
  ['f_ins2','労災保険・雇用保険の適用事業所（有・無）',3],
  ['f_ti1Occ','技能実習の職種',4],
  ['f_ti1Ope','技能実習の作業',4]
];
// 1＝全様式　2＝特定技能・技人国　3＝特定技能だけ　4＝特定技能で技能実習2号修了のとき
function _shPayJpBlankOk(){   // ver.20261117.15: 同等の日本人の報酬は、第2表が要らない案件・比べる日本人がいない会社では空欄でよい
  if(window._shHyo2Need===false) return true;
  var _es=window._empLoadedSet||{};
  return /日本人.{0,8}(なし|無し|いない|居ない|おらず|不在)|該当(者)?(なし|無し|しない)/.test(String(_es.jpCompReason||''));
}
function _shinseiBlankList(){
  if(!_SH_ON) return [];
  var gjk=_SH_PAGE==='shinsei_gjk', out=[];
  _SH_BLANK_DEF.forEach(function(d){
    var lv=d[2];
    if(lv===2 && !(_SH_TOKUGI||gjk)) return;
    if(lv>=3 && !_SH_TOKUGI) return;
    if(lv===4 && _shVal('f_sk')!=='jisshu') return;
    if(!_shEl(d[0])) return;
    // 同等の日本人の報酬：第2表が要らない案件（更新・受入経験あり・2人目以降）と、比べる日本人がいない会社は空欄でよい
    if(d[0]==='f_payJp' && _shPayJpBlankOk()) return;
    if(d[0]==='f_totalY'){ if(_shVal('f_totalY')||_shVal('f_totalM')) return; }
    else if(_shVal(d[0])) return;
    out.push(d[1]);
  });
  return out;
}
function _shNotice(done, nMan){
  if(nMan===undefined) nMan=_shNotice._n||0; else _shNotice._n=nMan;
  try{
    var box=_shEl('_shNoticeBox');
    var inner=document.querySelector('.fp .fp-inner')||document.querySelector('.fp');
    if(!inner) return;
    if(!box){ box=document.createElement('div'); box.id='_shNoticeBox'; inner.insertBefore(box, inner.firstChild); }
    var bl=_shinseiBlankList(), h='';
    if(done&&done.length) h+='<div style="font-weight:700;color:#b45309;">🔶 自動で入れた欄（オレンジの枠）</div><div>・'+done.map(_shEsc).join('<br>・')+'</div><div style="color:#92400e;margin-top:2px;">違うときはサイドバーで選び直してください。</div>';
    if(nMan) h+='<div style="font-weight:700;color:#1d4ed8;margin-top:'+(h?'6px':'0')+';">✏️ 前に手で直した値を入れました（青い枠：'+nMan+'欄）</div><div><a href="javascript:void(0)" onclick="_shManClear()" style="color:#1d4ed8;">手で直した値の記録を消す</a></div>';
    if(bl.length) h+='<div style="font-weight:700;color:#b91c1c;margin-top:'+(h?'6px':'0')+';">⚠️ 空欄のままの欄</div><div>・'+bl.map(_shEsc).join('<br>・')+'</div>';
    box.style.cssText=h?'background:#fffbeb;border:1px solid #fcd34d;border-radius:6px;padding:6px 8px;margin:8px 0;font-size:11px;line-height:1.5;color:#1f2937;':'display:none';
    box.innerHTML=h;
  }catch(e){}
}
function _shEsc(s){ return String(s).replace(/[&<>"]/g,function(c){ return {'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]; }); }
// 申請人の作成年月日：［今日］［作成日と同じ］
function _shSigFill(mode){
  var y,m,d;
  if(mode==='org'){ y=_shVal('f_oSigY'); m=_shVal('f_oSigM'); d=_shVal('f_oSigD'); if(!y){ if(typeof showToast==='function') showToast('所属機関の作成日が空です'); return; } }
  else { var n=new Date(); y=String(n.getFullYear()); m=String(n.getMonth()+1); d=String(n.getDate()); }
  [['f_aSigY',y],['f_aSigM',m],['f_aSigD',d]].forEach(function(a){ var e=_shEl(a[0]); if(e){ e.value=a[1]; _shManRec(a[0], a[1]); } });
  try{ if(typeof p==='function') p(); }catch(e){}
}
if(_SH_ON){
  (function(){
    function init(){
      try{
        var d=_shEl('f_aSigD');
        if(d && !_shEl('_shSigBtns')){
          var w=document.createElement('div'); w.id='_shSigBtns'; w.style.cssText='display:flex;gap:4px;margin-top:3px;';
          var bs='font-size:10px;padding:2px 8px;border:1px solid #94a3b8;background:#f8fafc;border-radius:5px;cursor:pointer;';
          w.innerHTML='<button type="button" style="'+bs+'" onclick="_shSigFill(\'today\')">📅 今日</button><button type="button" style="'+bs+'" onclick="_shSigFill(\'org\')" title="所属機関の作成年月日と同じ日にします">＝所属機関の作成日</button>';
          (d.parentNode&&d.parentNode.parentNode||d.parentNode).appendChild(w);
        }
      }catch(e){}
    }
    function onEdit(ev){
      try{
        if(!ev.isTrusted) return;
        var t=ev.target; if(!t||!t.id||!/^f_/.test(t.id)||t.type==='file') return;
        if(!(t.closest&&t.closest('.fp'))) return;
        _shManRec(t.id, t.value);
      }catch(e){}
    }
    document.addEventListener('input', onEdit, true);
    document.addEventListener('change', onEdit, true);
    function wrapPick(){
      try{
        if(typeof window.setPick==='function' && !window.setPick._sh){
          var orig=window.setPick;
          var w=function(id, val){ var r=orig.apply(this, arguments); try{ var e=_shEl(id); if(e) _shManRec(id, e.value); }catch(_e){} return r; };
          w._sh=true; window.setPick=w;
        }
        if(typeof window.resetForm==='function' && !window.resetForm._sh){
          var origR=window.resetForm;
          var wr=function(){ if(_shManRec._t){ clearTimeout(_shManRec._t); _shManRec._t=null; if(window._shManCase && window._shManCo) _shManSave(window._shManCase, window._shManCo, Object.assign({}, window._shMan)); } window._shManCase=''; window._shMan={}; window._shWbCand=[]; return origR.apply(this, arguments); };
          wr._sh=true; window.resetForm=wr;
        }
      }catch(e){}
    }
    if(document.readyState==='loading') document.addEventListener('DOMContentLoaded', function(){ init(); wrapPick(); }); else { init(); wrapPick(); }
    window.addEventListener('load', wrapPick);
  })();
}

/* ver.20261117.12: 電話番号・郵便番号のハイフンを自動で入れる（1-6号・1-17号）
   ・数字だけで入っている欄（0352698711 など）を、市外局番の桁数に合わせて 03-5269-8711 の形にする（手で付け間違えやすい 048-571-6488 なども正しく）
   ・市外局番の区切りは電話番号の書式ライブラリ（libphonenumber）の日本の表から。ハイフンが入っている欄・入力中の欄はさわらない
   ・郵便番号は 1600022 → 160-0022 */
var _JP_TEL_FMT=[["(\\d{3})(\\d{3})(\\d{3})","$1-$2-$3","(?:12|57|99)0"],["(\\d{4})(\\d)(\\d{4})","$1-$2-$3","1(?:267|3(?:7[247]|9[278])|466|5(?:47|58|64)|6(?:3[245]|48|5[4-68]))|499[2468]|5(?:769|979[2-69])|7468|8(?:3(?:8[7-9]|96[2457-9])|477|51[2-9])|9(?:802|9(?:1[23]|69))|1(?:45|58)[67]"],["(\\d{2})(\\d{3})(\\d{4})","$1-$2-$3","60"],["(\\d)(\\d{4})(\\d{4})","$1-$2-$3","3|4(?:2(?:0|9[02-69])|7(?:0[019]|1))|6[1-9]"],["(\\d{2})(\\d{3})(\\d{4})","$1-$2-$3","1(?:1|5(?:4[018]|5[017])|77|88|9[69])|2(?:2[127]|3[0-269]|4[59]|5(?:[1-3]|5[0-69]|9(?:17|99))|6(?:2|4[016-9])|7(?:[1-35]|8[0189])|8(?:[16]|3[0134]|9[0-5])|9(?:[028]|17))|4(?:2(?:[13-79]|8[014-6])|3[0-57]|[45]|6[248]|7[2-47]|9[29])|5(?:2|3(?:[045]|9(?:[0-58]|6[4-9]|7[0-35689]))|4[0-369]|5[29]|8[02389]|9[0-3])|7(?:2[02-46-9]|34|[58]|6[0249]|7[57]|9(?:[23]|4[0-59]|5[01569]|6[0167]))|8(?:2(?:[1258]|4[0-39]|9[0169])|3(?:[29]|60|7(?:[017-9]|6[6-8]))|49|51|6(?:[0-24]|36[2-57-9]|5(?:[0-389]|5[23])|6(?:[01]|9[178])|7(?:2[2-468]|3[78])|9[0145])|7[0-468]|8[68])|9(?:4[15]|5[138]|7[156]|8[189]|9(?:[1289]|3(?:31|4[357])|4[0178]))|(?:8294|96)[1-3]|2(?:57|93)[015-9]|(?:223|8699)[014-9]|(?:25[0468]|422|838)[01]|(?:48|8292|9[23])[1-9]|(?:47[59]|59[89]|8(?:68|9))[019]"],["(\\d{3})(\\d{2})(\\d{4})","$1-$2-$3","[14]|[289][2-9]|5[3-9]|7[2-4679]"],["(\\d{3})(\\d{3})(\\d{4})","$1-$2-$3","800"],["(\\d{2})(\\d{4})(\\d{4})","$1-$2-$3","[25-9]"]];
function ofusaFmtTelJP(t){
  var d=String(t==null?'':t).normalize('NFKC').replace(/[^0-9]/g,'');
  if(!/^0\d{9,10}$/.test(d)) return '';
  var n=d.slice(1);
  for(var i=0;i<_JP_TEL_FMT.length;i++){
    var f=_JP_TEL_FMT[i];
    if(f[2] && !new RegExp('^(?:'+f[2]+')').test(n)) continue;
    if(!new RegExp('^(?:'+f[0]+')$').test(n)) continue;
    return '0'+n.replace(new RegExp(f[0]), f[1]);
  }
  return '';
}
function ofusaFmtZip(z){ var d=String(z==null?'':z).normalize('NFKC').replace(/[^0-9]/g,''); return /^\d{7}$/.test(d)?d.slice(0,3)+'-'+d.slice(3):''; }
(function(){
  var pg=(location.pathname.split('/').pop()||'');
  if(!/^(1_6|1_17|15_7|15_10)(_[a-z]{2})?\.html$/i.test(pg)) return;
  var TEL=/^es_[A-Za-z]*(Tel|Fax)$/, ZIP=/^es_[A-Za-z]*Zip$/;
  function fix(){
    try{
      if((typeof _editMode!=='undefined' && _editMode) || window._htmlFrozen) return 0;
      var n=0, act=document.activeElement;
      document.querySelectorAll('input[id^="es_"],textarea[id^="es_"]').forEach(function(e){
        if(e===act) return;
        var v=String(e.value||'').trim(); if(!v || !/^[0-9０-９]+$/.test(v)) return;
        var o=TEL.test(e.id)?ofusaFmtTelJP(v):(ZIP.test(e.id)?ofusaFmtZip(v):'');
        if(o && o!==e.value){ e.value=o; n++; }
      });
      return n;
    }catch(err){ return 0; }
  }
  window._ofusaTelZipFix=fix;
  function wrap(){
    if(typeof window.p!=='function' || window.p._telzip) return;
    var orig=window.p;
    var w=function(){ fix(); return orig.apply(this, arguments); };
    w._telzip=true; window.p=w;
  }
  if(document.readyState==='loading') document.addEventListener('DOMContentLoaded', wrap); else wrap();
  window.addEventListener('load', wrap);
  document.addEventListener('focusout', function(ev){ var t=ev.target; if(t && t.id && (TEL.test(t.id)||ZIP.test(t.id)) && fix() && typeof window.p==='function') window.p(); }, true);
})();

/* ver.20261117.25: 直接編集版で固まった書類を開いたとき、上に帯を出す。
   直接編集で保存した書類は、そのときの中身で固定され、あとから案シスやSaysayを直しても変わらない。
   画面では見分けがつかず「直したのに直らない」という問い合わせが続いていたため */
(function(){
  try{
    if(window.self!==window.top && typeof _empFrameHidden==='function' && _empFrameHidden()) return;   // まとめPDF・全書類チェックの見えない枠では出さない
  }catch(e){}
  function discard(){
    try{
      if(typeof discardEditedFromDB==='function') return discardEditedFromDB();
      if(typeof discardEditedGeneric==='function') return discardEditedGeneric();
    }catch(e){}
  }
  window._edBannerDiscard=discard;
  function tick(){
    try{
      var on=!!window._editedRestored && !((typeof _editMode!=='undefined') && _editMode) && !window._docCheckMode;
      var b=document.getElementById('_edBanner');
      if(on && !b){
        b=document.createElement('div'); b.id='_edBanner'; b.className='no-print';
        b.style.cssText='position:fixed;top:8px;left:50%;transform:translateX(-50%);z-index:99990;background:#fff7ed;border:1px solid #fb923c;color:#7c2d12;border-radius:10px;padding:8px 12px;font:13px/1.5 sans-serif;box-shadow:0 4px 16px rgba(0,0,0,.15);display:flex;gap:10px;align-items:center;max-width:94vw;';
        b.innerHTML='<span>✏️ この書類は<b>直接編集版</b>です。保存したときの中身のままで、あとの修正（案シス・Saysay）は出ません。</span>'
          +'<button type="button" style="border:none;background:#ea580c;color:#fff;border-radius:7px;padding:5px 10px;font-weight:700;cursor:pointer;white-space:nowrap;" onclick="window._edBannerDiscard()" title="書類に直接打った文字は消えます（破棄のあと「↩️ 元に戻す」で戻せます）">♻️ 編集版破棄で最新にする（直接打った文字は消えます）</button>'
          +'<button type="button" title="閉じる" style="border:none;background:transparent;color:#9a3412;font-size:16px;cursor:pointer;" onclick="this.parentNode.style.display=\'none\';window._edBannerHidden=true;">×</button>';
        document.body.appendChild(b);
        if(!document.getElementById('_edBannerCss')){ var st=document.createElement('style'); st.id='_edBannerCss'; st.textContent='@media print{#_edBanner{display:none!important}}'; document.head.appendChild(st); }
      }else if(b){
        if(!on){ b.remove(); window._edBannerHidden=false; }
        else if(!window._edBannerHidden) b.style.display='flex';
      }
    }catch(e){}
  }
  setInterval(tick, 1200);
})();

/* ver.20261117.25: 人が触った欄の記録（DB保存で、人が消した欄だけを「空」として案シスに書き戻すため）。案件を切り替えたら消す */
window._userTouched={};
(function(){
  function rec(ev){ try{ if(!ev.isTrusted) return; var t=ev.target; if(t && t.id) window._userTouched[t.id]=true; }catch(e){} }
  document.addEventListener('input', rec, true);
  document.addEventListener('change', rec, true);
  window.addEventListener('message', function(e){ try{ if(e.data && e.data.type==='SELECT_CASE') window._userTouched={}; }catch(_e){} });
})();

/* ver.20261118.09: 入力欄を触ると、書類の中でその値が出ている所を光らせる（書類の値を押すと入力欄へ飛ぶのは前からある）。
   あわせて、どの欄を触っているかを Saysay 本体に知らせる（AI相談で「この欄」の話ができるように） */
(function(){
  if(window.__bindHlOn) return; window.__bindHlOn=true;
  var st=null;
  function styleEl(){ if(!st){ st=document.createElement('style'); st.id='_bindHl'; (document.head||document.documentElement).appendChild(st); } return st; }
  function labelOf(inp){
    try{
      var l=inp.id && document.querySelector('label[for="'+inp.id+'"]'); if(l) return l.textContent.trim();
      var p=inp.previousElementSibling; if(p && p.tagName==='LABEL') return p.textContent.trim();
      var box=inp.parentElement; for(var i=0;i<3 && box;i++){ var q=box.querySelector('label'); if(q && !q.contains(inp)) return q.textContent.trim(); box=box.parentElement; }
    }catch(e){}
    return '';
  }
  document.addEventListener('focusin', function(ev){
    var t=ev.target; if(!t || !t.id || !/^(INPUT|TEXTAREA|SELECT)$/.test(t.tagName)) return;
    if(t.closest && t.closest('#pageArea')) return;
    var id=t.id.replace(/(["\\])/g,'\\$1');
    styleEl().textContent='@media screen{#pageArea .f[data-bind="'+id+'"]{outline:2px solid #f59e0b !important;background:rgba(245,158,11,.22) !important;border-radius:2px;}}';
    try{
      var el=document.querySelector('#pageArea .f[data-bind="'+id+'"]');
      if(el){ var r=el.getBoundingClientRect(); if(r.bottom<0 || r.top>(window.innerHeight||800)) el.scrollIntoView({block:'center',behavior:'smooth'}); }
    }catch(e){}
    try{ if(window.parent && window.parent!==window) window.parent.postMessage({type:'SAYSAY_FIELD', id:t.id, label:labelOf(t).slice(0,80), value:String(t.value||'').slice(0,300), doc:(document.title||'')},'*'); }catch(e){}
  }, true);
  document.addEventListener('focusout', function(ev){
    var t=ev.target; if(!t || !t.id || (t.closest && t.closest('#pageArea'))) return;
    setTimeout(function(){ var a=document.activeElement; if(!a || !a.id || !/^(INPUT|TEXTAREA|SELECT)$/.test(a.tagName)) styleEl().textContent=''; }, 50);
  }, true);
})();

/* ver.20261118.09: キーボードの近道（書類の中で）
   Ctrl+P（Macは⌘P）＝印刷・PDF、Ctrl+S（⌘S）＝DB保存、Alt+←／→＝左のメニューの前／次の書類、/＝書類をさがす */
(function(){
  if(window.__kbShortOn) return; window.__kbShortOn=true;
  function toParent(m){ try{ if(window.parent && window.parent!==window) window.parent.postMessage(m,'*'); }catch(e){} }
  function saveBtn(){
    var bs=[].slice.call(document.querySelectorAll('button[onclick]')).filter(function(b){ var oc=b.getAttribute('onclick')||''; return /saveForm(Generic)?\(/.test(oc) && b.offsetParent!==null; });
    return bs[0]||null;
  }
  function toast(m){ try{ if(typeof showToast==='function') showToast(m); }catch(e){} }
  document.addEventListener('keydown', function(ev){
    var mod=ev.ctrlKey||ev.metaKey, k=(ev.key||'').toLowerCase();
    if(mod && !ev.altKey && k==='p'){
      if(typeof doPrint==='function'){ ev.preventDefault(); try{ doPrint(); }catch(e){ console.warn(e); } }
      return;
    }
    if(mod && !ev.altKey && k==='s'){
      ev.preventDefault();
      if(typeof _editMode!=='undefined' && _editMode){ toast('直接編集中は［📥 編集保存］を押してください'); return; }
      var b=saveBtn(); if(b) b.click(); else toast('この書類には DB保存 がありません');
      return;
    }
    if(ev.altKey && !mod && (ev.key==='ArrowLeft' || ev.key==='ArrowRight')){
      ev.preventDefault(); toParent({type:'SAYSAY_NAV', dir: ev.key==='ArrowRight'?1:-1}); return;
    }
    if(ev.key==='/' && !mod && !ev.altKey){
      var t=ev.target, tag=(t&&t.tagName)||'';
      if(/INPUT|TEXTAREA|SELECT/.test(tag) || (t&&t.isContentEditable)) return;
      ev.preventDefault(); toParent({type:'SAYSAY_SEARCH'});
    }
  }, true);
})();

/* ============================================================
   ver.20261118.10: 保存し忘れの警告（全書類でそろえる）・保存の履歴と元に戻す・文字の大きさ／表示の濃さ
   ============================================================ */

/* --- 保存し忘れ：入力欄を手で変えたら「未保存」。DB保存できたら消える。本体（Saysay）に知らせて、案件の切り替え前などに確認する --- */
(function(){
  if(window.__sDirtyOn) return; window.__sDirtyOn=true;
  window._sDirty=false;
  function cur(){ return !!(window._sDirty || window._editedDirty); }
  var last=null;
  function notify(force){
    var d=cur(); if(!force && d===last) return; last=d;
    try{ if(window.parent && window.parent!==window) window.parent.postMessage({type:'SAYSAY_DIRTY', dirty:d},'*'); }catch(e){}
  }
  window._sDirtyNotify=notify;
  window._markSaved=function(opt){ window._sDirty=false; if(!opt || opt.edited!==false){ window._editedDirty=false; } notify(); };
  function isForm(t){
    if(!t || !t.id || !/^(INPUT|SELECT|TEXTAREA)$/.test(t.tagName)) return false;
    if(t.closest && t.closest('#pageArea')) return false;
    if(/^(filterOrg|filterCompany|filterText|caseSelect|caseCount|fontSizeLabel)$/.test(t.id)) return false;
    if(t.closest && t.closest('.fp')) return true;
    return /^(es_|f_)/.test(t.id);
  }
  ['input','change'].forEach(function(ev){
    document.addEventListener(ev, function(e){ if(!e.isTrusted || !isForm(e.target)) return; window._sDirty=true; notify(); }, true);
  });
  // 直接編集の未保存も同じ扱い
  try{
    if(typeof markEditedDirty==='function'){ var _m=markEditedDirty; markEditedDirty=function(){ _m.apply(this,arguments); notify(); }; window.markEditedDirty=markEditedDirty; }
    if(typeof clearEditedDirty==='function'){ var _c=clearEditedDirty; clearEditedDirty=function(){ _c.apply(this,arguments); notify(); }; window.clearEditedDirty=clearEditedDirty; }
  }catch(e){}
  // 別の案件を読み込んだら、前の案件の未保存は消える（画面の値が入れ替わる）
  window.addEventListener('message', function(e){ try{ if(e.data && e.data.type==='SELECT_CASE'){ window._sDirty=false; window._editedDirty=false; notify(true); } }catch(_e){} });
  // 本体からの問い合わせ
  window.addEventListener('message', function(e){ try{ if(e.data && e.data.type==='SAYSAY_DIRTY_Q') notify(true); }catch(_e){} });
})();

/* --- 保存の履歴：DB保存のたびに、変わった欄の「前」と「後」を saysay_save_history に残す --- */
window._histRecord=async function(o){
  try{
    var b=o.before||{}, a=o.after||{}, keys={}, ch=[], bv={}, av={};
    var norm=function(x){ if(x===undefined||x===null||x===false) return ''; return (typeof x==='object')?JSON.stringify(x):String(x); };
    Object.keys(b).concat(Object.keys(a)).forEach(function(k){ keys[k]=1; });
    Object.keys(keys).forEach(function(k){
      if(/^_/.test(k) || /^(cbState|deductAutoVals)$/.test(k) || /^sp_/.test(k)) return;   // _savedAt・_empVals・_tr_xx・チェックの内部状態・書式パネルなど、内部の値は残さない
      if(norm(b[k])===norm(a[k])) return;
      ch.push(k); bv[k]=(b[k]===undefined?null:b[k]); av[k]=(a[k]===undefined?null:a[k]);
    });
    if(!ch.length) return;
    var row={ user_email:(typeof _slogUser==='function'?_slogUser():'')||null, user_name:(typeof _slogUserName==='function'?_slogUserName():'')||null,
      case_id:o.caseId||null, company_id:o.companyId||null, doc_key:o.docKey||null, target:o.target, target_idx:(o.idx==null?null:Number(o.idx)),
      file:(location.pathname.split('/').pop()||'').replace(/\?.*$/,''), before_vals:bv, after_vals:av, changed:ch, note:o.note||null };
    await sb('saysay_save_history',{method:'POST',headers:{'Prefer':'return=minimal'},body:JSON.stringify(row)});
  }catch(e){ console.warn('[保存の履歴]', e); }
};

/* --- 保存の履歴の画面と「元に戻す」 --- */
(function(){
  if(window.__histUiOn) return; window.__histUiOn=true;
  function esc(t){ return String(t==null?'':t).replace(/[&<>"]/g,function(c){ return {'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]; }); }
  function is16(){ return /(^|\/)1_6(_[a-z]{2})?\.html/.test(location.pathname) && typeof window.saveEmpSetWithMode==='function'; }
  function genericKey(){
    var b=[].slice.call(document.querySelectorAll('button[onclick]')).map(function(x){ return x.getAttribute('onclick')||''; }).find(function(oc){ return /saveFormGeneric\(\s*['"]/.test(oc); });
    var m=b && b.match(/saveFormGeneric\(\s*['"]([^'"]+)['"]/); return m?m[1]:'';
  }
  function labelFor(id){
    var el=document.getElementById(id); if(!el) return '';
    try{
      var l=document.querySelector('label[for="'+id+'"]'); if(l) return l.textContent.trim();
      var p=el.previousElementSibling; if(p && p.tagName==='LABEL') return p.textContent.trim();
      var box=el.parentElement; for(var i=0;i<3 && box;i++){ var q=box.querySelector('label'); if(q && !q.contains(el)) return q.textContent.trim(); box=box.parentElement; }
    }catch(e){}
    return '';
  }
  function cleanLb(t){ return String(t||'').replace(/\s*\b(es|f)\.[A-Za-z0-9_]+/g,'').replace(/\s*\b(es_|f_)[A-Za-z0-9_]+/g,'').trim(); }
  function fieldId(k){ if(is16()){ var fk=(typeof dbKeyToForm==='function')?dbKeyToForm(k):k; return 'es_'+fk; } return k; }
  function showVal(v){ if(v===null||v===undefined||v===''||v===false) return '<span style="color:#9ca3af;">（空）</span>'; if(v===true) return '✓'; if(typeof v==='object') return esc(JSON.stringify(v)).slice(0,120); return esc(String(v)).slice(0,160); }
  async function ctx(){
    var info=window._lastCaseInfo||null; if(!info || !info.caseId) return null;
    var idx=info.empSetIdx;
    try{ if(typeof _resolveSaveIdx==='function') idx=await _resolveSaveIdx(info, info.empSetIdx); }catch(e){}
    if(is16()) idx=(window._empLoadedIdx!=null?window._empLoadedIdx:idx);
    var n=parseInt(idx,10); if(isNaN(n)) n=0;
    return {info:info, companyId:info.companyId, idx:n, target:is16()?'emp_set':'extra', docKey:is16()?'1_6':genericKey()};
  }
  function apply(vals){
    if(is16()){
      var cur=(typeof collectFormValues==='function')?collectFormValues():{};
      Object.keys(vals).forEach(function(k){ cur[k]=(vals[k]==null?'':vals[k]); });
      try{ setFormValues(cur); }catch(e){ console.warn(e); }
    }else{
      Object.keys(vals).forEach(function(k){
        var el=document.getElementById(k); if(!el) return; var v=vals[k];
        if(el.type==='checkbox'||el.type==='radio') el.checked=!!v; else el.value=(v==null?'':v);
      });
    }
    try{ if(typeof p==='function') p(); }catch(e){}
    window._sDirty=true; try{ window._sDirtyNotify && window._sDirtyNotify(); }catch(e){}
    try{ if(typeof showToast==='function') showToast('値を戻しました。よければ［DB保存］を押してください（押すまでDBは変わりません）'); }catch(e){}
  }
  window._histOpen=async function(){
    var c=await ctx();
    var ov=document.getElementById('_histOv'); if(ov) ov.remove();
    ov=document.createElement('div'); ov.id='_histOv';
    ov.style.cssText='position:fixed;inset:0;background:rgba(15,23,42,.45);z-index:100050;display:flex;align-items:flex-start;justify-content:center;padding-top:60px;';
    ov.innerHTML='<div style="background:#fff;width:min(720px,94vw);max-height:80vh;border-radius:10px;box-shadow:0 12px 40px rgba(0,0,0,.3);display:flex;flex-direction:column;overflow:hidden;font-size:12.5px;color:#1f2937;">'
      +'<div style="padding:10px 14px;background:#0f172a;color:#e2e8f0;display:flex;align-items:center;"><b>🕘 保存の履歴</b><span style="font-size:10.5px;color:#94a3b8;margin-left:8px;">DB保存したときに変わった欄。押すと中身が出ます</span><button id="_histX" style="margin-left:auto;background:none;border:none;color:#cbd5e1;font-size:18px;cursor:pointer;">×</button></div>'
      +'<div id="_histBody" style="overflow-y:auto;padding:10px 14px;">読み込み中…</div></div>';
    document.body.appendChild(ov);
    ov.querySelector('#_histX').onclick=function(){ ov.remove(); };
    ov.addEventListener('click',function(e){ if(e.target===ov) ov.remove(); });
    var body=ov.querySelector('#_histBody');
    if(!c || !c.companyId){ body.innerHTML='案件を選んでから開いてください。'; return; }
    var q='saysay_save_history?select=*&company_id=eq.'+encodeURIComponent(c.companyId)+'&target=eq.'+c.target+'&target_idx=eq.'+c.idx+(c.target==='extra'&&c.docKey?('&doc_key=eq.'+encodeURIComponent(c.docKey)):'')+'&order=ts.desc&limit=40';
    var rows=[]; try{ rows=await sb(q)||[]; }catch(e){ body.innerHTML='履歴を読めませんでした：'+esc(e.message||e); return; }
    if(!rows.length){ body.innerHTML='<div style="color:#64748b;padding:10px 0;">まだ履歴がありません（この画面ができてからのDB保存が残ります）。</div>'; return; }
    var h=(c.target==='emp_set')?'<div style="font-size:11px;color:#b45309;background:#fffbeb;border:1px solid #fde68a;border-radius:6px;padding:6px 8px;margin-bottom:8px;">1-6号は雇用条件セットの履歴です。同じセットを使うほかの案件の保存も出ます。</div>':'';
    rows.forEach(function(r,i){
      var d=new Date(r.ts), when=(d.getMonth()+1)+'/'+d.getDate()+' '+('0'+d.getHours()).slice(-2)+':'+('0'+d.getMinutes()).slice(-2);
      var who=r.user_name||(r.user_email?String(r.user_email).split('@')[0]:'');
      var firstSave=Object.keys(r.before_vals||{}).every(function(k){ var v=r.before_vals[k]; return v===null||v===''||v===false; });
      var tr=(r.changed||[]).map(function(k){ var lb=cleanLb(labelFor(fieldId(k)))||k; return '<tr><td style="padding:3px 6px;border-bottom:1px solid #f1f5f9;color:#475569;">'+esc(lb)+'</td><td style="padding:3px 6px;border-bottom:1px solid #f1f5f9;">'+showVal((r.before_vals||{})[k])+'</td><td style="padding:3px 6px;border-bottom:1px solid #f1f5f9;">'+showVal((r.after_vals||{})[k])+'</td></tr>'; }).join('');
      h+='<details style="border:1px solid #e2e8f0;border-radius:7px;margin-bottom:6px;"'+(i===0?' open':'')+'><summary style="padding:7px 10px;cursor:pointer;"><b>'+esc(when)+'</b>　'+esc(who)+'　<span style="color:#64748b;">'+(r.changed||[]).length+'か所</span>'+(r.case_id&&c.info&&r.case_id!==c.info.caseId?'　<span style="color:#b45309;font-size:10.5px;">（ほかの案件で保存）</span>':'')+'</summary>'
        +'<div style="padding:0 10px 8px;"><table style="width:100%;border-collapse:collapse;font-size:11.5px;"><tr style="background:#f8fafc;"><th style="text-align:left;padding:3px 6px;">欄</th><th style="text-align:left;padding:3px 6px;">保存する前</th><th style="text-align:left;padding:3px 6px;">保存した後</th></tr>'+tr+'</table>'
        +'<div style="margin-top:6px;display:flex;gap:6px;flex-wrap:wrap;">'+(firstSave?'<span style="font-size:11px;color:#64748b;align-self:center;">はじめての保存なので、前の値はありません</span>':'<button data-i="'+i+'" data-w="before" class="_histApply" style="padding:4px 10px;border:1px solid #cbd5e1;border-radius:6px;background:#fff;cursor:pointer;">↩ 保存する前の値に戻す</button>')+'<button data-i="'+i+'" data-w="after" class="_histApply" style="padding:4px 10px;border:1px solid #cbd5e1;border-radius:6px;background:#fff;cursor:pointer;">この保存の値にする</button></div></div></details>';
    });
    body.innerHTML=h;
    body.querySelectorAll('._histApply').forEach(function(btn){
      btn.onclick=function(){
        var r=rows[+btn.dataset.i]; var vals=btn.dataset.w==='before'?(r.before_vals||{}):(r.after_vals||{});
        if(!window.confirm('この'+Object.keys(vals).length+'か所を画面の入力欄に戻します。\nDBは［DB保存］を押すまで変わりません。よろしいですか？')) return;
        apply(vals); ov.remove();
      };
    });
  };
  // 書類の上のボタン列に［🕘 履歴］を付ける（DB保存がある書類だけ）
  function addBtn(){
    if(document.getElementById('_histBtn')) return;
    var save=[].slice.call(document.querySelectorAll('.bar-btns button[onclick]')).find(function(x){ return /saveForm(Generic)?\(/.test(x.getAttribute('onclick')||''); });
    if(!save || !(is16() || genericKey())) return;
    var b=document.createElement('button'); b.id='_histBtn'; b.className='btn'; b.type='button'; b.textContent='🕘 履歴'; b.title='DB保存の履歴を見て、前の値に戻せます';
    b.style.cssText='background:#475569;color:#fff;'; b.onclick=function(){ window._histOpen(); };
    save.parentNode.insertBefore(b, save.nextSibling);
  }
  if(document.readyState==='loading') document.addEventListener('DOMContentLoaded', addBtn); else addBtn();
  setTimeout(addBtn, 1500);
})();

/* --- 文字の大きさ・表示の濃さ（人ごと。Saysay本体で選ぶ。左の入力欄に効く） --- */
(function(){
  if(window.__uiPrefOn) return; window.__uiPrefOn=true;
  var st=document.createElement('style');
  st.textContent='html[data-uifs="s"] .fp{zoom:.9;}html[data-uifs="l"] .fp{zoom:1.12;}html[data-uifs="xl"] .fp{zoom:1.25;}'
    +'html[data-uihc="1"] .fp label{color:#111827 !important;font-weight:600;}html[data-uihc="1"] .fp input,html[data-uihc="1"] .fp select,html[data-uihc="1"] .fp textarea{border-color:#6b7280 !important;color:#111827 !important;}'
    +'@media print{.fp{zoom:1 !important;}}';
  (document.head||document.documentElement).appendChild(st);
  function apply(p){ p=p||{}; var r=document.documentElement; r.dataset.uifs=p.fs||'m'; r.dataset.uihc=p.hc?'1':'0'; }
  function load(){ try{ apply(JSON.parse(localStorage.getItem('saysay_ui')||'{}')); }catch(e){ apply({}); } }
  load();
  window.addEventListener('storage', function(e){ if(e.key==='saysay_ui') load(); });
  window.addEventListener('message', function(e){ try{ if(e.data && e.data.type==='SAYSAY_UI') apply(e.data.pref); }catch(_e){} });
})();

/* 書類ごとに保存のしかたが違うので、「保存しました」のお知らせが出たときも保存済みにする */
(function(){
  function wrap(){
    if(typeof showToast!=='function' || showToast.__sw) return false;
    var o=showToast; var w=function(msg){ try{ var m=String(msg||''); if(/保存しました|保存完了/.test(m) && !/失敗|できません|エラー|注記/.test(m) && window._markSaved) window._markSaved(); }catch(e){} return o.apply(this,arguments); };
    w.__sw=true; showToast=w; window.showToast=w; return true;
  }
  // 書類によっては、あとから自分の showToast を作り直すので、しばらく見張って付け直す（ver.20261124.13）
  wrap(); var n=0, t=setInterval(function(){ wrap(); if(++n>40) clearInterval(t); },500);
})();

/* ============================================================
   ver.20261119.01: 書類の上のボタン列を整理（全書類共通）
   ・いつも使う［💾 DB保存］［🖨 印刷・PDF］を右に大きく
   ・直接編集まわりは［✏️ 編集 ▾］、AI判定・赤字・空欄チェックは［🔍 チェック ▾］、ほかは［⋯ その他 ▾］にまとめる
   ・メニューの中には、それぞれ何をするボタンかを1行で出す
   ・直接編集中・赤字指定中など「〜中」のボタンは、メニューから出して目立たせる
   ============================================================ */
(function(){
  if(window.__tbOn) return; window.__tbOn=true;
  var DESC={
    editModeBtn:'書類の文字をその場で書き換えます。終わったら「完了して保存」',
    styleModeBtn:'文字の大きさ・位置・太さなどを調整します',
    saveEditedHTML:'直接編集した書類を保存します（次に開いたときもこの形で出ます）',
    loadEditedHTML:'保存してある直接編集の書類を呼び出します',
    discard:'直接編集した版を捨てて、もとの書類（入力欄どおり）に戻します',
    editHowtoBtn:'直接編集の正しい手順と、やってはいけないこと',
    ai:'AIが書類の中身（金額・日付・整合）をチェックします',
    red:'押した文字を赤字にします（直してほしい所の指示用）',
    blank:'書類の空欄を黄色にして「ここを記入してください」の一文を付けます。お客さまに確認してもらう用（印刷・PDFにも黄色が出ます）',
    printx:'',
    hist:'DB保存したときに変わった欄を見て、前の値に戻せます',
    adj:'申請書の文字や写真の枠の位置を、ドラッグで調整します（もう一度押すと終わり）',
    src:'空欄の欄ごとに、案シスのどこ（雇用条件・会社・案件・人材など）が空かを左の入力欄に出します',
    tr:'日本語が入っていて訳が空の欄だけを、まとめて翻訳します（訳が入っている欄は変えません）'
  };
  function kind(b){
    var oc=b.getAttribute('onclick')||'', id=b.id||'', t=(b.textContent||'').trim();
    if(id==='_histBtn') return 'hist';
    if(id==='_srcBtn') return 'check:src';
    if(id==='_trBulkBtn') return 'check:tr';
    if(/saveForm(Generic)?\(/.test(oc)) return 'save';
    if(/(^|[^a-zA-Z_])doPrint\(/.test(oc)) return 'print';
    if(id==='editModeBtn') return 'edit:editModeBtn';
    if(id==='styleModeBtn') return 'edit:styleModeBtn';
    if(id==='adjModeBtn') return 'edit:adj';
    if(id==='editHowtoBtn') return 'edit:editHowtoBtn';
    if(id==='discardEditedBtn' || /discardEdited/.test(oc) || /編集版破棄/.test(t)) return 'edit:discard';
    if(/saveEditedHTML\(/.test(oc)) return 'edit:saveEditedHTML';
    if(/loadEditedHTML\(/.test(oc)) return 'edit:loadEditedHTML';
    if(/aiCheck|AI判定/.test(oc+t)) return 'check:ai';
    if(id==='redModeBtn' || /toggleRedMode/.test(oc)) return 'check:red';
    if(id==='blankModeBtn' || /toggleBlankMode/.test(oc)) return 'check:blank';
    if(/print/i.test(oc) || /印刷/.test(t) || b.classList.contains('btn-print')) return 'printx';
    return 'other';
  }
  function isActive(b){ var t=(b.textContent||'').trim(); return b.classList.contains('edit-mode-on') || /中$/.test(t) || /完了して保存/.test(t) || /を消す$/.test(t) || (b.id==='adjModeBtn' && /f59e0b|245, 158, 11/i.test(b.style.background||'')); }
  // ver.20261124.11: DB保存のボタンの絵を、どの書類でも［💾 DB保存］にそろえる
  function unifySave(b){ try{ [].slice.call(b.childNodes).forEach(function(n){ if(n.nodeType===3 && /🛢\uFE0F?/.test(n.nodeValue)) n.nodeValue=n.nodeValue.replace(/🛢\uFE0F?/,'💾'); }); }catch(e){} }
  var css=document.createElement('style'); css.id='_tbCss';
  css.textContent=[
    '.app-bar{gap:10px;}',
    '.app-bar > div:first-child{min-width:0;flex:1 1 auto;}',
    '.app-bar-title{white-space:nowrap;overflow:hidden;text-overflow:ellipsis;font-size:12.5px !important;font-weight:700;}',
    '.bar-btns{align-items:center;gap:6px !important;flex:none;}',
    '.bar-btns .tb-sec,.bar-btns .tb-mbtn{background:rgba(255,255,255,.08) !important;color:#e2e8f0 !important;border:1px solid rgba(255,255,255,.22) !important;border-radius:6px !important;padding:5px 10px !important;font-size:11.5px !important;font-weight:600 !important;cursor:pointer;font-family:sans-serif;white-space:nowrap;}',
    '.bar-btns .tb-sec:hover,.bar-btns .tb-mbtn:hover,.tb-menu.open > .tb-mbtn{background:rgba(255,255,255,.18) !important;}',
    '.bar-btns .tb-pri{border-radius:6px !important;padding:6px 14px !important;font-size:12px !important;font-weight:700 !important;white-space:nowrap;box-shadow:0 1px 0 rgba(0,0,0,.2);}',
    '.bar-btns .tb-pri.tb-save{background:#16a34a !important;color:#fff !important;}',
    '.bar-btns .tb-pri.tb-print{background:#7c3aed !important;color:#fff !important;}',
    '.bar-btns .tb-split{display:inline-flex;}',
    '.bar-btns .tb-split .tb-print{border-top-right-radius:0 !important;border-bottom-right-radius:0 !important;}',
    '.bar-btns .tb-split .tb-mbtn{border-top-left-radius:0 !important;border-bottom-left-radius:0 !important;background:#6d28d9 !important;border-color:#6d28d9 !important;padding:6px 8px !important;}',
    '.tb-menu{position:relative;display:inline-block;}',
    '.tb-pop{display:none;position:absolute;right:0;top:calc(100% + 6px);min-width:290px;max-width:360px;background:#fff;color:#1f2937;border-radius:10px;box-shadow:0 12px 32px rgba(0,0,0,.28);padding:6px;z-index:3000;text-align:left;}',
    '.tb-menu.open > .tb-pop{display:block;}',
    '.tb-item{display:block;padding:6px 8px;border-radius:7px;cursor:pointer;}',
    '.tb-item:hover{background:#f1f5f9;}',
    '.tb-pop .tb-item > button{all:unset;display:block;font-family:sans-serif;font-size:12.5px !important;font-weight:700 !important;color:#1f2937 !important;background:none !important;border:none !important;padding:0 !important;margin:0 !important;box-shadow:none !important;cursor:pointer;}',
    '.tb-item .tb-desc{font-family:sans-serif;font-size:10.5px;color:#64748b;line-height:1.45;margin-top:1px;}',
    '.tb-pop .tb-sep{height:1px;background:#e2e8f0;margin:4px 6px;}',
    '.tb-pop .tb-item:has(> button[style*="display: none"]),.tb-pop .tb-item:has(> button[style*="display:none"]){display:none;}',
    '.bar-btns .tb-act{border-radius:6px !important;padding:6px 12px !important;font-size:12px !important;font-weight:800 !important;box-shadow:0 0 0 2px #fde68a;}',
    '.bar-btns .tb-act.tb-moved{background:#7c3aed !important;color:#fff !important;border:none !important;cursor:pointer;font-family:sans-serif;}',
    '.bar-btns .tb-act.tb-moved#_srcBtn{background:#dc2626 !important;}'
  ].join('\n');
  (document.head||document.documentElement).appendChild(css);

  var bar=null, built=false, busy=false;
  function mkMenu(label, cls){
    var m=document.createElement('div'); m.className='tb-menu'+(cls?(' '+cls):'');
    var b=document.createElement('button'); b.type='button'; b.className='tb-mbtn'; b.innerHTML=label;
    var p=document.createElement('div'); p.className='tb-pop';
    b.onclick=function(e){ e.stopPropagation(); var o=m.classList.contains('open'); closeAll(); if(!o) m.classList.add('open'); };
    m.appendChild(b); m.appendChild(p); return m;
  }
  function closeAll(){ document.querySelectorAll('.tb-menu.open').forEach(function(x){ x.classList.remove('open'); }); }
  document.addEventListener('click', function(e){ if(!(e.target.closest && e.target.closest('.tb-pop'))) closeAll(); });
  document.addEventListener('keydown', function(e){ if(e.key==='Escape') closeAll(); });
  function item(btn, desc){
    var w=document.createElement('div'); w.className='tb-item';
    w.appendChild(btn);
    if(desc){ var d=document.createElement('div'); d.className='tb-desc'; d.textContent=desc; w.appendChild(d); }
    w.addEventListener('click', function(e){ if(e.target!==btn && !btn.contains(e.target)){ btn.click(); } setTimeout(closeAll,0); });
    btn._tbHome=w; return w;
  }
  function organize(){
    if(busy) return; busy=true;
    try{
      bar=document.querySelector('.app-bar .bar-btns'); if(!bar){ busy=false; return; }
      // 並べ直すのは、ボタン列に直接置かれたボタンと、ここで作ったメニューの中のボタンだけ（様式の切替などのまとまりはそのまま）
      var own=function(){ return [].slice.call(bar.children).reduce(function(acc,n){
        if(n.tagName==='BUTTON') acc.push(n);
        else if(n.classList && (n.classList.contains('tb-menu')||n.classList.contains('tb-split')||n.classList.contains('tb-actslot'))) [].slice.call(n.querySelectorAll('button')).forEach(function(x){ if(!x.classList.contains('tb-mbtn')) acc.push(x); });
        return acc; },[]); };
      var btns=own().filter(function(b){ return !b._tbDone; });
      if(!btns.length && built){ busy=false; return; }
      var G={save:[],print:[],printx:[],hist:[],edit:[],check:[],other:[]};
      own().forEach(function(b){
        if(b.classList.contains('tb-mbtn')) return;
        var k=kind(b), g=k.split(':')[0], sub=k.split(':')[1]||''; b._tbKind=k;
        (G[g]||G.other).push({b:b,sub:sub});
      });
      // 同じ働きのボタンが2つあるとき（書類にもともとある分と、あとから足した分）は1つにする（idのある方を残す）
      ['edit','check'].forEach(function(g){
        var seen={};
        G[g].slice().sort(function(a,b){ return (b.b.id?1:0)-(a.b.id?1:0); }).forEach(function(x){
          if(!x.sub) return;
          if(seen[x.sub]){ x.b._tbDone=true; x.b.style.display='none'; G[g].splice(G[g].indexOf(x),1); if(x.b.parentNode) x.b.parentNode.removeChild(x.b); }
          else seen[x.sub]=true;
        });
      });
      // いったん全部はずして並べ直す
      var keep=[].slice.call(bar.childNodes).filter(function(n){ return n.nodeType===1 && n.tagName!=='BUTTON' && !n.classList.contains('tb-menu') && !n.classList.contains('tb-split') && !n.classList.contains('tb-actslot'); });
      bar.innerHTML='';
      keep.forEach(function(n){ bar.appendChild(n); });
      var act=document.createElement('span'); act.className='tb-actslot'; act.style.cssText='display:inline-flex;gap:6px;'; bar.appendChild(act);
      function menuOf(list, label, descKey){
        if(!list.length) return null;
        if(list.length===1 && label.indexOf('編集')<0 && label.indexOf('チェック')<0){ var b0=list[0].b; b0.classList.add('tb-sec'); b0.title=b0.title||DESC[list[0].sub]||''; bar.appendChild(b0); b0._tbDone=true; return null; }
        var m=mkMenu(label); var pop=m.querySelector('.tb-pop');
        list.forEach(function(x){ x.b._tbDone=true; pop.appendChild(item(x.b, DESC[x.sub] || x.b.title || '')); });
        bar.appendChild(m); return m;
      }
      var corder=['ai','src','blank','red','tr'];
      G.check.sort(function(a,b){ return corder.indexOf(a.sub)-corder.indexOf(b.sub); });
      menuOf(G.check,'🔍 チェック ▾');
      if(G.edit.length){
        var order=['editModeBtn','styleModeBtn','adj','saveEditedHTML','loadEditedHTML','discard','editHowtoBtn'];
        G.edit.sort(function(a,b){ return order.indexOf(a.sub)-order.indexOf(b.sub); });
        menuOf(G.edit,'✏️ 編集 ▾');
      }
      menuOf(G.other,'⋯ その他 ▾');
      G.hist.forEach(function(x){ x.b.classList.add('tb-sec'); x.b.style.background=''; x.b.title=DESC.hist; x.b._tbDone=true; bar.appendChild(x.b); });
      G.check.forEach(function(x){ if(x.sub==='blank' && /^🟡\s*空欄チェック$/.test((x.b.textContent||'').trim())) x.b.textContent='🟡 空欄を黄色で印刷（お客さま確認用）'; });
      G.save.forEach(function(x){ unifySave(x.b); x.b.classList.add('tb-pri','tb-save'); x.b.title=x.b.title||'入力欄の内容を案シス（DB）に保存します（Ctrl+S）'; x.b._tbDone=true; bar.appendChild(x.b); });
      if(G.print.length){
        var pb=G.print[0].b; pb.classList.add('tb-pri','tb-print'); pb.title=pb.title||'印刷・PDFにします（Ctrl+P）'; pb._tbDone=true;
        if(G.printx.length){
          var sp=document.createElement('span'); sp.className='tb-split'; sp.appendChild(pb);
          var m=mkMenu('▾'); var pop=m.querySelector('.tb-pop');
          G.printx.forEach(function(x){ x.b._tbDone=true; pop.appendChild(item(x.b, x.b.title||'')); });
          sp.appendChild(m); bar.appendChild(sp);
        }else bar.appendChild(pb);
        G.print.slice(1).forEach(function(x){ x.b.classList.add('tb-sec'); x.b._tbDone=true; bar.appendChild(x.b); });
      }else G.printx.forEach(function(x){ x.b.classList.add('tb-sec'); x.b._tbDone=true; bar.appendChild(x.b); });
      built=true; hoist();
    }catch(e){ console.warn('[ボタン整理]', e); }
    busy=false;
  }
  // 「〜中」のボタンはメニューの外に出す
  function hoist(){
    if(!bar) return; var slot=bar.querySelector('.tb-actslot'); if(!slot) return;
    [].slice.call(bar.querySelectorAll('.tb-save')).forEach(unifySave);
    [].slice.call(document.querySelectorAll('.app-bar .bar-btns button')).forEach(function(b){
      if(!b._tbHome) return;
      var a=isActive(b);
      if(a && b.parentNode!==slot){ b.classList.add('tb-act'); slot.appendChild(b); }
      else if(!a && b.parentNode===slot){ b.classList.remove('tb-act'); b._tbHome.insertBefore(b, b._tbHome.firstChild); }
    });
  }
  var mo=new MutationObserver(function(ms){
    if(busy) return;
    var added=ms.some(function(m){ return [].slice.call(m.addedNodes).some(function(n){ if(!(n.nodeType===1 && n.tagName==='BUTTON' && !n._tbDone && !n.classList.contains('tb-mbtn'))) return false; var p=n.parentNode; return p===bar || (p && p.closest && !!p.closest('.tb-menu,.tb-split,.tb-actslot')); }); });
    if(added){ setTimeout(organize,0); return; }
    hoist();
  });
  /* ver.20261124.10: 書類の上の「✏️ 直接編集」「❓ 使い方」（ページ番号の横）と、左の入力欄の上にあった
     「🔍 空欄チェック（案シスのどこが空か）」「🌐 訳が空いている欄をまとめて翻訳」も、上のボタン列のメニューにまとめる */
  var PULL=['editModeBtn','editHowtoBtn','_srcBtn','_trBulkBtn'];
  function pull(){
    var b=document.querySelector('.app-bar .bar-btns'); if(!b) return;
    PULL.forEach(function(id){
      var x=document.getElementById(id); if(!x || b.contains(x)) return;
      if(id==='editModeBtn' || id==='editHowtoBtn'){ if(!(x.parentNode && x.parentNode.id==='pageNav')) return; }
      else if(!(x.closest && x.closest('.fp'))) return;
      x.style.cssText=''; x.classList.add('tb-moved'); b.appendChild(x);
    });
  }
  function start(){
    pull();
    organize();
    var b=document.querySelector('.app-bar .bar-btns');
    if(b) mo.observe(b,{childList:true,subtree:true,characterData:true,attributes:true,attributeFilter:['class','style']});
    var mo2=new MutationObserver(function(){ setTimeout(pull,0); });
    ['pageNav'].forEach(function(id){ var e=document.getElementById(id); if(e) mo2.observe(e,{childList:true}); });
    var fi=document.querySelector('.fp-inner')||document.querySelector('.fp'); if(fi) mo2.observe(fi,{childList:true});
    var n=0, t=setInterval(function(){ pull(); if(++n>30) clearInterval(t); },700);
  }
  if(document.readyState==='loading') document.addEventListener('DOMContentLoaded', function(){ setTimeout(start,0); }); else setTimeout(start,0);
  window.addEventListener('load', function(){ setTimeout(organize,50); });
})();

/* ver.20261119.11: 1-6号で雇用条件セットを保存すると、分野・業務区分が「（特定技能１号）」などを外した短い名前で保存され、
   案シスの雇用条件セットの選択肢（「宿泊分野（特定技能１号）」など）と合わなくなって、案シスでは空欄に見えていた
   （そのまま案シスで保存すると本当に消える）。書類に出すために外しているだけなので、保存するときは元の正式な名前に戻す。
   元の名前：読み込んだ雇用条件セットの値 → 無ければ案件の分野。カッコの中を外して同じなら、元の名前で保存する。 */
(function(){
  if(!/(^|\/)1_6(_[a-z]{2,})?\.html$/.test(location.pathname)) return;
  var KEYS=['applicantField','applicantField2','category','category2','applicantFieldEn','applicantField2En','categoryEn','category2En'];
  var core=function(x){ return String(x||'').replace(/[（(][^（()）]*[）)]/g,'').replace(/[（(][^（()）]*[）)]/g,'').replace(/\s+/g,'').trim(); };
  function orig(k){
    var c=window._empCtx, sel=document.getElementById('empSetSelect'), idx=sel?(parseInt(sel.value,10)||0):0;
    var es=c&&c.empSets&&c.empSets[idx]; var v=es&&es[k];
    if(!v && k==='applicantField'){ var inf=window._lastCaseInfo||{}; v=inf.applicantField||inf.applicant_field||''; }
    return v||'';
  }
  function fix(d){
    // ver.20261124.06: 雇入れ時の健康診断の年月を契約開始から自動で入れた値は、雇用条件セットに保存しない（同じセットのほかの人は契約開始が違うため）
    try{ [['es_healthCheckY2','healthCheckY2'],['es_healthCheckM2','healthCheckM2']].forEach(function(a){ var e=document.getElementById(a[0]); if(d && e && e.dataset.autofill==='1' && e.value===e.dataset.autoval) delete d[a[1]]; }); }catch(_h){}
    try{ KEYS.forEach(function(k){
      if(d==null || d[k]==null || d[k]==='') return;
      var o=orig(k); if(o && o!==d[k] && core(o)===core(d[k])) d[k]=o;
    }); }catch(e){ console.warn('[分野の名前を戻す]', e); }
    return d;
  }
  function wrap(){
    if(typeof window.collectFormValues!=='function' || window.collectFormValues._fieldFix) return;
    var f=window.collectFormValues;
    window.collectFormValues=function(){ return fix(f.apply(this, arguments)); };
    window.collectFormValues._fieldFix=true;
  }
  if(document.readyState==='loading') document.addEventListener('DOMContentLoaded', wrap); else wrap();
  window.addEventListener('load', wrap);
})();

/* ver.20261119.14: 1-6号「就業規則を確認できる場所や方法」を、案シスの雇用条件セットの欄（ruleConfirmPlace／ruleConfirmPlaceEn）から入れる。
   これまでは「本社もしくは各事業所にて確認可能」と書類に決め打ちで、案シスで「本社にて確認可能」「就業規則無し」などにしても変わらなかった。
   ・日本語：欄に値があればその値。空なら今までの「本社もしくは各事業所にて確認可能」
   ・訳：よく使う言い方（本社にて／本社もしくは各事業所にて／就業規則無し）は、書類の言語の決まった訳を使う（訳の欄が別の言語でもずれない）。
         それ以外は訳の欄（ruleConfirmPlaceEn）。日本語の欄が空なら今までの訳 */
var _RCP_TR={
  honsha:{id:'Dapat dikonfirmasi di kantor pusat',en:'Can be confirmed at the head office',vi:'Có thể xác nhận tại trụ sở chính',th:'สามารถตรวจสอบได้ที่สำนักงานใหญ่',ne:'मुख्य कार्यालयमा हेर्न सकिन्छ',my:'ရုံးချုပ်တွင် အတည်ပြုနိုင်သည်။',km:'អាចពិនិត្យបាននៅការិយាល័យកណ្តាល',ko:'본사에서 확인 가능',zh:'可在总公司确认',si:'ප්‍රධාන කාර්යාලයේදී තහවුරු කළ හැක',mn:'Төв оффист танилцаж болно',tl:'Makikita sa punong tanggapan'},
  kaku:{id:'Dapat dikonfirmasi di kantor pusat atau kantor masing-masing',en:'Can be confirmed at the head office or each office',vi:'Có thể xác nhận tại trụ sở chính hoặc từng văn phòng',th:'สามารถตรวจสอบได้ที่สำนักงานใหญ่หรือสาขา',ne:'मुख्य कार्यालय वा प्रत्येक शाखामा हेर्न सकिन्छ',my:'ရုံးချုပ် သို့မဟုတ် ရုံးတိုင်းတွင် အတည်ပြုနိုင်သည်။',km:'អាចពិនិត្យបាននៅការិយាល័យកណ្តាល ឬការិយាល័យនីមួយៗ',ko:'본사 또는 각 사업소에서 확인 가능',zh:'可在总公司或各营业所确认',si:'ප්‍රධාන කාර්යාලයේදී හෝ එක් එක් කාර්යාලයේදී තහවුරු කළ හැක',mn:'Төв оффис эсвэл салбар бүрт танилцаж болно',tl:'Makikita sa punong tanggapan o sa bawat sangay'},
  nashi:{id:'Tidak ada peraturan kerja',en:'There are no Rules of Employment',vi:'Không có nội quy lao động',th:'ไม่มีข้อบังคับการปฏิบัติงาน',ne:'कामको नियम छैन',my:'လုပ်ငန်းခွင် စည်းမျဥ်းစည်းကမ်း မရှိပါ',km:'មិនមានបទបញ្ជាការងារ',ko:'취업규칙 없음',zh:'无就业规则',si:'රැකියා රෙගුලාසි නොමැත',mn:'Хөдөлмөрийн дотоод журам байхгүй',tl:'Walang regulasyon sa pagtatrabaho'}
};
function _rcpKind(ja){
  var n=String(ja||'').normalize('NFKC').replace(/[\s　、。.]/g,'').replace(/で確認/,'にて確認');
  if(/^本社にて確認可能$|^本社にて閲覧可能$/.test(n)) return 'honsha';
  if(/^本社(もしくは|または|又は|若しくは|及び|および|・)各事業所にて確認可能$/.test(n)) return 'kaku';
  if(/^就業規則(無し|なし|がない|はない|はありません)$/.test(n)) return 'nashi';
  return '';
}
function _rcpLang(){ var m=(location.pathname.split('/').pop()||'').match(/_(en|vi|th|ne|my|km|ko|zh|id|si|mn|tl)\.html$/i); return m?m[1].toLowerCase():'id'; }
function _rcpJa(def){ return String(v('es_ruleConfirmPlace')||'').trim() ? f('es_ruleConfirmPlace') : def; }
function _rcpTr(def){
  var ja=String(v('es_ruleConfirmPlace')||'').trim(); if(!ja) return def;
  var k=_rcpKind(ja), t=k && _RCP_TR[k][_rcpLang()];
  if(t) return esc(t);
  return f('es_ruleConfirmPlaceEn');
}
window._rcpJa=_rcpJa; window._rcpTr=_rcpTr;
// 入力欄（Ⅸ その他）に「就業規則を確認できる場所や方法」を足す（案シスの雇用条件セットと同じ欄。保存すると案シスにも入る）
(function(){
  if(!/(^|\/)1_6(_[a-z]{2,})?\.html$/.test(location.pathname)) return;
  function setup(){
    if(document.getElementById('es_ruleConfirmPlace')) return;
    var t=[].slice.call(document.querySelectorAll('.fs-title')).filter(function(x){ return /Ⅸ\s*その他/.test(x.textContent); })[0];
    var fs=t&&t.parentNode; if(!fs) return;
    var d=document.createElement('div');
    d.innerHTML='<div class="fg"><label>就業規則を確認できる場所や方法（日）<span class="fid">es.ruleConfirmPlace</span></label><input id="es_ruleConfirmPlace" oninput="p()" placeholder="空なら「本社もしくは各事業所にて確認可能」"></div>'
      +'<div class="fg"><label>就業規則を確認できる場所や方法（訳）<span class="fid">es.ruleConfirmPlaceEn</span></label><input id="es_ruleConfirmPlaceEn" oninput="p()" placeholder="「本社にて確認可能」「就業規則無し」などは決まった訳を使います"></div>';
    while(d.firstChild) fs.appendChild(d.firstChild);
  }
  if(document.readyState==='loading') document.addEventListener('DOMContentLoaded', setup); else setup();
})();

/* ver.20261119.15: 1-6号「休日 1．定例日」を、案シスの曜日の欄（fixedHolidayMon〜Sun・Hol と その訳）から作る。
   ・祝日の欄に「日本の国民の祝日」など「休み」以外の文を書くと、祝日が書類から消えていた → 「出勤」など以外は休みとして、その文を出す
   ・訳（定例休日の訳）が作られず空だった → 「休み」の曜日・祝日は書類の言語の曜日名、文を書いた欄はその訳の欄で作る
   ・前に自動で作った文（「毎週火・祝日」など）のまま保存されているときも、案シスの曜日から作り直す（手で書いた文はそのまま） */
var _FH_TR={
  id:{ev:'Setiap ',d:['Senin','Selasa','Rabu','Kamis','Jumat','Sabtu','Minggu'],hol:'hari libur nasional',sep:', '},
  en:{ev:'Every ',d:['Monday','Tuesday','Wednesday','Thursday','Friday','Saturday','Sunday'],hol:'national holidays',sep:', '},
  vi:{ev:'Hằng tuần ',d:['Thứ Hai','Thứ Ba','Thứ Tư','Thứ Năm','Thứ Sáu','Thứ Bảy','Chủ Nhật'],hol:'ngày lễ quốc gia',sep:', '},
  th:{ev:'ทุกวัน',d:['จันทร์','อังคาร','พุธ','พฤหัสบดี','ศุกร์','เสาร์','อาทิตย์'],hol:'วันหยุดนักขัตฤกษ์',sep:', '},
  ne:{ev:'हरेक ',d:['सोमबार','मंगलबार','बुधबार','बिहीबार','शुक्रबार','शनिबार','आइतबार'],hol:'सार्वजनिक बिदा',sep:', '},
  my:{ev:'အပတ်စဉ် ',d:['တနင်္လာ','အင်္ဂါ','ဗုဒ္ဓဟူး','ကြာသပတေး','သောကြာ','စနေ','တနင်္ဂနွေ'],hol:'ပြည်သူ့အားလပ်ရက်',sep:'၊ '},
  km:{ev:'រៀងរាល់ថ្ងៃ',d:['ច័ន្ទ','អង្គារ','ពុធ','ព្រហស្បតិ៍','សុក្រ','សៅរ៍','អាទិត្យ'],hol:'ថ្ងៃបុណ្យជាតិ',sep:', '},
  ko:{ev:'매주 ',d:['월요일','화요일','수요일','목요일','금요일','토요일','일요일'],hol:'공휴일',sep:', '},
  zh:{ev:'每周',d:['一','二','三','四','五','六','日'],hol:'法定节假日',sep:'、'},
  si:{ev:'සෑම ',d:['සඳුදා','අඟහරුවාදා','බදාදා','බ්‍රහස්පතින්දා','සිකුරාදා','සෙනසුරාදා','ඉරිදා'],hol:'රජයේ නිවාඩු දින',sep:', '},
  mn:{ev:'Долоо хоног бүрийн ',d:['Даваа','Мягмар','Лхагва','Пүрэв','Баасан','Бямба','Ням'],hol:'улсын баярын өдөр',sep:', '},
  tl:{ev:'Tuwing ',d:['Lunes','Martes','Miyerkules','Huwebes','Biyernes','Sabado','Linggo'],hol:'pambansang pista opisyal',sep:', '}
};
var _FH_KEYS=['Mon','Tue','Wed','Thu','Fri','Sat','Sun'], _FH_JA=['月','火','水','木','金','土','日'];
var _FH_KOKUMIN={id:'hari libur nasional Jepang',en:'Japanese national holidays',vi:'ngày lễ quốc gia của Nhật Bản',th:'วันหยุดราชการของญี่ปุ่น',ne:'जापानको राष्ट्रिय बिदा',my:'ဂျပန်နိုင်ငံ၏ အမျိုးသားအားလပ်ရက်',km:'ថ្ងៃបុណ្យជាតិរបស់ជប៉ុន',ko:'일본의 국경일',zh:'日本法定节假日',si:'ජපානයේ ජාතික නිවාඩු දින',mn:'Японы үндэсний баярын өдөр',tl:'pambansang pista opisyal ng Japan'};   // 「日本の国民の祝日」などよく使う書き方は決まった訳
function _fhFlag(x){ x=String(x==null?'':x).trim(); return /^(休み|休|true|1|●|○|〇|✓|☑|レ|◯)$/.test(x); }
function _fhOff(x){ x=String(x==null?'':x).trim(); return !!x && !/^(出勤|勤務|なし|無し|-|－|—|―|false|0|×|✕)$/.test(x); }
function _fhBuild(es){
  var L=_FH_TR[_rcpLang()]||_FH_TR.id, ja=[], jaTxt=[], tr=[], any=false;
  _FH_KEYS.forEach(function(k,i){
    var x=es['fixedHoliday'+k]; if(!_fhOff(x)) return; any=true;
    var en=String(es['fixedHoliday'+k+'En']||'').trim();
    if(_fhFlag(x)){ ja.push(_FH_JA[i]+'曜日'); tr.push(L.ev+L.d[i]); }   // 「休み」の曜日は書類の言語の曜日名（訳の欄は別の言語のことがあるため使わない）
    else { jaTxt.push(_FH_JA[i]+'曜日（'+String(x).trim()+'）'); tr.push(en || (L.ev+L.d[i])); }
  });
  var h=es.fixedHolidayHol, hj='', ht='';
  if(_fhOff(h)){ any=true; if(_fhFlag(h)){ hj='祝日'; ht=L.hol; } else { hj=String(h).trim(); ht=(/国民の祝日|国民の休日|祝祭日|国民の祝祭日/.test(hj) && _FH_KOKUMIN[_rcpLang()]) || String(es.fixedHolidayHolEn||'').trim() || L.hol; } }   // 「日本の国民の祝日」など文を書いたときは、その文と訳の欄
  if(!any) return null;
  var jp=(ja.length?'毎週'+ja.join('・'):'');
  jp=[jp].concat(jaTxt).concat(hj?[hj]:[]).filter(Boolean).join('、');   // 例：毎週火曜日、日本の国民の祝日
  if(ht) tr.push(ht);
  return {ja:jp, tr:tr.join(L.sep)};
}
(function(){
  if(!/(^|\/)1_6(_[a-z]{2,})?\.html$/.test(location.pathname)) return;
  var AUTO=/^(毎週[月火水木金土日曜・]*)?([・、]?祝日)?$/;   // 前に自動で作った形（毎週火・祝日／毎週火曜日、祝日）
  function apply(es){
    try{
      if(!es) return;
      var r=_fhBuild(es); if(!r) return;
      var a=document.getElementById('es_fixedDay1'), b=document.getElementById('es_fixedDay1En'); if(!a) return;
      var cur=String(a.value||'').trim(), stored=String(es.fixedDay1||'').trim();
      var auto=!cur || AUTO.test(cur.replace(/\s/g,'')) || (stored && cur===stored && AUTO.test(stored.replace(/\s/g,'')));
      if(auto){ a.value=r.ja; if(b && (!String(b.value||'').trim() || !String(es.fixedDay1En||'').trim() || cur!==r.ja)) b.value=r.tr; }
      else if(b && !String(b.value||'').trim()) b.value=r.tr;
    }catch(e){ console.warn('[定例日]', e); }
  }
  function wrap(){
    if(typeof window.setFormValues!=='function' || window.setFormValues._fh) return;
    var o=window.setFormValues;
    window.setFormValues=function(es){ var ret=o.apply(this, arguments); apply(es); try{ if(typeof p==='function') p(); }catch(e){} return ret; };
    window.setFormValues._fh=true;
  }
  if(document.readyState==='loading') document.addEventListener('DOMContentLoaded', wrap); else wrap();
  window.addEventListener('load', wrap);
})();

/* ===== ver.20261120.07: 1-6号の直接編集を「手直しの上書き」にする（まずは1-6号だけ・全言語） =====
   これまで：直接編集で保存すると、その時点の書類が丸ごと固まり、案シスやSaysayのあとの修正（文・書類の形）が出なかった。
   これから：書類は毎回最新のデータとひな形から作り、そのうえに「手で直した行」だけを重ねる。
   しくみ：
   ・直接編集版を保存したとき（今までどおり固まった版も保存する＝古い画面・失敗したときの控え）、
     同じデータで作り直した最新の書類と比べて、違う行だけを「手直し」として「<書類>__ovl」に保存する。
     手直しを重ねると保存した書類とぴったり同じになるときだけ使う（違うとき＝表の形を変えた等は今までどおり固まった版）
   ・開いたとき、固まった版と同じときに保存した手直しがあれば、最新の書類＋手直しで出す
   ・元の行が変わって当てはまらない手直しは ⚠️ で知らせる（黙って消さない）。［固まった版で開く］でいつでも今までの表示に戻せる */
(function(){
  if(!/(^|\/)1_6(_[a-z]{2})?\.html$/.test(location.pathname)) return;
  var BLK={DIV:1,P:1,TD:1,TH:1,LI:1,H1:1,H2:1,H3:1,H4:1,H5:1,H6:1,TR:1,TABLE:1,TBODY:1,THEAD:1,UL:1,OL:1};
  var SUFFIX='__ovl';
  function edKey(){ return ((location.pathname.split('/').pop()||'1_6').replace(/\.html.*$/,'')) || '1_6'; }
  function cleanClass(el){
    var c=el.getAttribute('class'); if(c==null) return;
    var t=c.split(/\s+/).filter(function(x){ return x && !/^(doc-editable|wl-mark|ov-ed|ov-flash|edit-mode)$/.test(x) && !/^__/.test(x); });
    if(t.length) el.setAttribute('class', t.join(' ')); else el.removeAttribute('class');
  }
  var _sd=document.createElement('div');
  function cleanStyle(el){
    var s=el.getAttribute('style'); if(s==null) return;
    // 書き方の違い（#333 と rgb(51,51,51) など）をそろえ、画面だけの印・あとから自動で足す指定（改ページ・折り返し）は比べない
    _sd.style.cssText=s; var out=[];
    for(var i=0;i<_sd.style.length;i++){ var k=_sd.style[i]; if(/^(outline|outline-|zoom|break-inside|page-break-inside|white-space|transition)/.test(k)) continue; out.push(k+':'+_sd.style.getPropertyValue(k)); }
    out.sort();
    if(out.length) el.setAttribute('style', out.join(';')); else el.removeAttribute('style');
  }
  // 比べるための形：変数欄（data-bind）の中身と、画面だけの印（編集中・ハイライトなど）を外す
  function norm(root){
    var c=root.cloneNode(true);
    c.querySelectorAll('[data-bind]').forEach(function(sp){ sp.innerHTML=''; sp.removeAttribute('style'); });
    c.querySelectorAll('#_ovBar').forEach(function(x){ x.remove(); });
    [c].concat([].slice.call(c.querySelectorAll('*'))).forEach(function(el){
      ['contenteditable','spellcheck','data-ov'].forEach(function(a){ el.removeAttribute(a); });
      cleanClass(el); cleanStyle(el);
    });
    return c;
  }
  function flat(h){ return String(h||'').replace(/>\s+</g,'><').replace(/\s+/g,' ').trim(); }
  function isLeaf(el){ if(!BLK[el.tagName]) return false; var d=el.querySelectorAll('*'); for(var i=0;i<d.length;i++){ if(BLK[d[i].tagName]) return false; } return true; }
  function leaves(root){ return [].slice.call(root.querySelectorAll('.doc *')).filter(isLeaf); }
  function sigOf(el){
    var c=el.cloneNode(true);
    c.querySelectorAll('[data-bind]').forEach(function(sp){ sp.replaceWith(document.createTextNode('{'+sp.getAttribute('data-bind')+'}')); });
    return el.tagName+':'+String(c.textContent||'').replace(/\s+/g,' ').trim();
  }
  function attrsOf(el){ return {style:el.getAttribute('style'), cls:el.getAttribute('class')}; }
  // 手直しを当てる。返り値：当てはまらなかった手直し
  // 行の前の「文のある行」（空の行・短い行でも場所を取り違えないための目印）
  function ctxList(L, live){
    var out=[], last='';
    L.forEach(function(el){ var s=sigOf(live?norm(el):el); out.push({el:el, sig:s, ctx:last}); if(s.replace(/^[A-Z0-9]+:/,'').length>=4) last=s; });
    return out;
  }
  function applyTo(root, patches, live){
    var C=ctxList(leaves(root), live), bad=[];
    patches.forEach(function(pt, i){
      var arr=C.filter(function(x){ return x.sig===pt.sig; }), el=null;
      if(pt.ctx!=null){
        var withCtx=arr.filter(function(x){ return x.ctx===pt.ctx; });
        if(withCtx.length) el=(withCtx[pt.cnth||0]||withCtx[0]).el;
        else if(arr.length===1) el=arr[0].el;
      } else { el=(arr[pt.nth]||(arr.length===1?arr[0]:null)||{}).el||null; }
      if(!el){ bad.push(i); return; }
      el.innerHTML=pt.html;
      if(pt.style==null) el.removeAttribute('style'); else el.setAttribute('style', pt.style);
      if(!live){ if(pt.cls==null) el.removeAttribute('class'); else el.setAttribute('class', pt.cls); }
      else { if(pt.cls!=null){ var keep=(el.getAttribute('class')||''); el.setAttribute('class', pt.cls); } el.classList.add('ov-ed'); el.setAttribute('data-ov', String(i)); }
    });
    return bad;
  }
  // 同じデータで、最新の書類を画面の外に作る（本物の書類はさわらない）
  function renderFresh(){
    var real=document.getElementById('pageArea'); if(!real || typeof window._ovOrigP!=='function') return null;
    var tmp=document.createElement('div'); tmp.className=(real.className||'').replace(/\bedit-mode\b/g,'');
    tmp.style.cssText='position:absolute;left:-30000px;top:0;width:'+(real.offsetWidth||900)+'px;visibility:hidden;pointer-events:none;';
    var fr=window._htmlFrozen, out=null;
    real.id='pageArea__ovReal'; tmp.id='pageArea'; (real.parentNode||document.body).appendChild(tmp);
    try{
      window._htmlFrozen=false; window._ovRendering=true;
      window._ovOrigP();
      out=tmp.cloneNode(true);
    }catch(e){ console.warn('[手直し] 作り直しに失敗', e); out=null; }
    finally{ window._ovRendering=false; window._htmlFrozen=fr; tmp.remove(); real.id='pageArea'; }
    return out;
  }
  // 保存した直接編集版から、手直しを取り出す（重ねるとぴったり同じになるときだけ返す）
  function buildOverlay(){
    var area=document.getElementById('pageArea'); if(!area) return null;
    var F=renderFresh(); if(!F) return null;
    var nE=norm(area), nF=norm(F), LE=leaves(nE), LF=leaves(nF);
    if(LE.length!==LF.length) return {ok:false, why:'行の数が違う（表や行を足した・消した）'};
    var cnt={}, ccnt={}, patches=[], CF=ctxList(LF, false);
    LF.forEach(function(f, i){
      var s=CF[i].sig, nth=(cnt[s]=(cnt[s]||0)); cnt[s]++;
      var ck=s+'\u0001'+CF[i].ctx, cnth=(ccnt[ck]=(ccnt[ck]||0)); ccnt[ck]++;
      var e=LE[i];
      if(e.tagName!==f.tagName) { patches=null; return; }
      if(patches && flat(e.outerHTML)!==flat(f.outerHTML)) patches.push({sig:s, nth:nth, ctx:CF[i].ctx, cnth:cnth, html:e.innerHTML, style:e.getAttribute('style'), cls:e.getAttribute('class'), txt:String(e.textContent||'').replace(/\s+/g,' ').trim().slice(0,400), was:String(f.textContent||'').replace(/\s+/g,' ').trim().slice(0,400)});
    });
    if(!patches) return {ok:false, why:'行の種類が違う'};
    var chk=nF.cloneNode(true), bad=applyTo(chk, patches, false);
    if(bad.length) return {ok:false, why:'当てはまらない手直しがある'};
    if(flat(chk.innerHTML)!==flat(nE.innerHTML)) return {ok:false, why:'行の外（表の形・余白など）も変わっている'};
    return {ok:true, patches:patches};
  }
  window._ovBuild=buildOverlay;
  function ctx(){ var i=window._lastCaseInfo||{}; return {caseId:i.caseId||'', companyId:i.companyId||''}; }
  async function coId(c){ if(c.companyId) return c.companyId; try{ var q=await _ovOrigSb('cases?select=company_id&id=eq.'+encodeURIComponent(c.caseId)); return q&&q[0]&&q[0].company_id||''; }catch(e){ return ''; } }
  async function saveOv(doc, caseId, companyId, legacyAt){
    var r=buildOverlay(); var key=doc+SUFFIX;
    if(!r || !r.ok){
      try{ await _ovOrigSb('rpc/del_edited_html',{method:'POST',body:JSON.stringify({p_company_id:String(companyId),p_doc:key,p_case_id:String(caseId)})}); }catch(_d){}
      console.log('[手直し] 固まった版のまま', r&&r.why); return;
    }
    var body={v:1, legacyAt:legacyAt, patches:r.patches};
    await _ovOrigSb('rpc/set_edited_html',{method:'POST',body:JSON.stringify({p_company_id:String(companyId),p_doc:key,p_case_id:String(caseId),p_html:JSON.stringify(body),p_saved_at:legacyAt,p_saved_by:(typeof _currentUserId==='function'?_currentUserId():'')})});
    console.log('[手直し] 保存', r.patches.length, 'か所');
  }
  // 直接編集版の保存・破棄に合わせて、手直しも保存・破棄する
  if(typeof sb==='function' && !window._ovOrigSb){
    window._ovOrigSb=sb;
    window.sb=sb=async function(path, opts){
      var res=await window._ovOrigSb(path, opts);
      try{
        if(path==='rpc/set_edited_html' || path==='rpc/del_edited_html'){
          var b=JSON.parse((opts&&opts.body)||'{}'), d=String(b.p_doc||'');
          if(/^1_6(_[a-z]{2})?$/.test(d)){
            if(path==='rpc/del_edited_html'){ window._ovOrigSb('rpc/del_edited_html',{method:'POST',body:JSON.stringify({p_company_id:b.p_company_id,p_doc:d+SUFFIX,p_case_id:b.p_case_id})}).catch(function(){}); ovOff(); }
            else if(!(typeof _editMode!=='undefined' && _editMode) && !window._autosaving){
              setTimeout(function(){ saveOv(d, b.p_case_id, b.p_company_id, b.p_saved_at).catch(function(e){ console.warn('[手直し] 保存に失敗', e); }); }, 0);
            }
          }
        }
      }catch(_e){ console.warn('[手直し]', _e); }
      return res;
    };
  }
  var _ovOrigSb=function(){ return window._ovOrigSb.apply(this, arguments); };
  // 書類を作るたびに手直しを重ねる
  function hookP(){
    if(typeof window.p!=='function' || window._ovPDone) return;
    window._ovPDone=true;
    var origP=window.p; window._ovOrigP=origP;   // 手直しを重ねる前の作り方（画面の外で最新の書類を作るときに使う）
    var w=function(){
      var r=origP.apply(this, arguments);
      try{ if(window._ovlActive && !window._ovRendering && !(typeof _editMode!=='undefined'&&_editMode) && !window._htmlFrozen) ovApply(); }catch(e){ console.warn('[手直し] 重ねるのに失敗', e); }
      return r;
    };
    w._ov=true; window.p=w;
  }
  function ovApply(){
    var area=document.getElementById('pageArea'); if(!area || !window._ovl) return;
    var bad=applyTo(area, window._ovl.patches||[], true);
    window._ovBad=bad;
    try{ if(typeof applyBindings==='function') applyBindings(); }catch(_a){}
    try{ if(typeof applyMoneyFormatting==='function') applyMoneyFormatting(); }catch(_m){}
    try{ if(typeof _applyFontSize==='function') _applyFontSize(); }catch(_f){}
    bar();
  }
  function ovOff(){ window._ovlActive=false; window._ovl=null; document.body.classList.remove('ov-show'); var b=document.getElementById('_ovBar'); if(b) b.remove(); document.querySelectorAll('.ov-ed').forEach(function(x){ x.classList.remove('ov-ed'); x.removeAttribute('data-ov'); }); }
  window._ovOff=ovOff;
  function esc(t){ return String(t==null?'':t).replace(/[&<>"]/g,function(c){ return {'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]; }); }
  // どこを直したかだけを出す（同じ前後を外す）
  function dif(a, b){
    a=String(a||''); b=String(b||''); var p=0; while(p<a.length && p<b.length && a[p]===b[p]) p++;
    var q=0; while(q<a.length-p && q<b.length-p && a[a.length-1-q]===b[b.length-1-q]) q++;
    var del=a.slice(p, a.length-q), add=b.slice(p, b.length-q), ctx=a.slice(Math.max(0,p-14), p).trim()||a.slice(0,14);
    if(del.length>60) del=del.slice(0,60)+'…'; if(add.length>80) add=add.slice(0,80)+'…';
    return {del:del.trim(), add:add.trim(), ctx:(p>14?'…':'')+ctx};
  }
  function bar(){
    var area=document.getElementById('pageArea'); if(!area || !window._ovlActive || !window._ovl) return;
    var P=window._ovl.patches||[], bad=window._ovBad||[], b=document.getElementById('_ovBar');
    if(!b){ b=document.createElement('div'); b.id='_ovBar'; area.parentNode.insertBefore(b, area); }
    var open=b.getAttribute('data-open')==='1';
    var h='<div style="display:flex;gap:8px;align-items:center;flex-wrap:wrap;">✏️ <b>最新の書類</b>に、手で直した<b>'+P.length+'か所</b>を重ねています。案シス・Saysayの修正もそのまま出ます。'
      +(bad.length?'<span style="color:#b91c1c;font-weight:800;">⚠️ '+bad.length+'か所は当てはまりませんでした</span>':'')
      +'<button type="button" data-ov-a="list">'+(open?'▲ 閉じる':'▼ 手直しを見る')+'</button><button type="button" data-ov-a="legacy" title="今までどおり、保存したときの書類のまま出します">固まった版で開く</button></div>';
    if(open){
      h+='<div style="margin-top:6px;background:#fff;border:1px solid #ddd6fe;border-radius:6px;">'+P.map(function(pt,i){
        var ng=bad.indexOf(i)>=0;
        var D=dif(pt.was, pt.txt);
        return '<div style="display:flex;gap:6px;align-items:center;padding:4px 8px;border-top:'+(i?'1px dashed #ede9fe':'0')+';'+(ng?'background:#fef2f2;':'')+'"><span>'+(ng?'⚠️':'✅')+'</span><div style="flex:1;min-width:0;font-size:11.5px;">'+(i+1)+'. <span style="color:#64748b;">「'+esc(D.ctx)+'」のところ：</span>'
          +(D.del?'<span style="color:#94a3b8;text-decoration:line-through;">'+esc(D.del)+'</span>'+(D.add?' → ':'（消した）'):'')+(D.add?'<b style="color:#5b21b6;">'+esc(D.add)+'</b>'+(D.del?'':'（足した）'):'')+(!D.del&&!D.add?'<span style="color:#64748b;">文字の形・余白などを変えた</span>':'')+(ng?'<br><span style="color:#b91c1c;">元の文が変わったので当てはまりませんでした（必要なら直接編集で入れ直してください）</span>':'')+'</div>'
          +(ng?'':'<button type="button" data-ov-a="see" data-i="'+i+'">見る</button>')+'<button type="button" data-ov-a="del" data-i="'+i+'">消す</button></div>';
      }).join('')+'</div>';
    }
    b.innerHTML=h;
    b.style.cssText='margin:6px 10px;padding:7px 10px;border:1px solid #c4b5fd;background:#f5f3ff;color:#4c1d95;border-radius:8px;font-size:12px;line-height:1.6;font-family:sans-serif;';
    b.querySelectorAll('button').forEach(function(x){ x.style.cssText='font-size:11px;padding:2px 8px;border:1px solid #c4b5fd;background:#fff;color:#5b21b6;border-radius:5px;cursor:pointer;font-weight:700;'; });
    if(!b._wired){ b._wired=true; b.addEventListener('click', onBar); }
  }
  async function persist(){
    var c=ctx(); if(!c.caseId) return;
    var cid=await coId(c); if(!cid) return;
    var area=document.getElementById('pageArea'); var at=new Date().toISOString(), d=edKey();
    var html=(typeof getBindResetHtml==='function'?getBindResetHtml():area.innerHTML);
    await window._ovOrigSb('rpc/set_edited_html',{method:'POST',body:JSON.stringify({p_company_id:cid,p_doc:d,p_case_id:c.caseId,p_html:html,p_saved_at:at,p_saved_by:(typeof _currentUserId==='function'?_currentUserId():'')})});
    var body={v:1, legacyAt:at, patches:window._ovl.patches};
    await window._ovOrigSb('rpc/set_edited_html',{method:'POST',body:JSON.stringify({p_company_id:cid,p_doc:d+SUFFIX,p_case_id:c.caseId,p_html:JSON.stringify(body),p_saved_at:at,p_saved_by:(typeof _currentUserId==='function'?_currentUserId():'')})});
  }
  async function onBar(ev){
    var t=ev.target.closest('[data-ov-a]'); if(!t) return; var a=t.getAttribute('data-ov-a'), b=document.getElementById('_ovBar');
    if(a==='list'){ var op=b.getAttribute('data-open')!=='1'; b.setAttribute('data-open', op?'1':'0'); document.body.classList.toggle('ov-show', op); bar(); return; }
    if(a==='see'){ var el=document.querySelector('#pageArea [data-ov="'+t.getAttribute('data-i')+'"]'); if(el){ el.scrollIntoView({block:'center',behavior:'smooth'}); el.classList.add('ov-flash'); setTimeout(function(){ el.classList.remove('ov-flash'); }, 1600); } return; }
    if(a==='del'){
      var i=+t.getAttribute('data-i'); if(!confirm('この手直しを消して、最新の書類の文に戻します。よろしいですか？')) return;
      window._ovl.patches.splice(i,1);
      if(typeof p==='function') p();
      try{ await persist(); if(typeof showToast==='function') showToast('✅ 手直しを消して保存しました'); }catch(e){ console.warn(e); if(typeof showToast==='function') showToast('⚠️ 保存に失敗しました。もう一度お試しください'); }
      if(!window._ovl.patches.length) ovOff();
      return;
    }
    if(a==='legacy'){
      if(!window._ovLegacyHtml) return;
      var area=document.getElementById('pageArea'); ovOff();
      area.innerHTML=window._ovLegacyHtml; window._htmlFrozen=true; window._editedRestored=true;
      try{ if(typeof applyBindings==='function') applyBindings(); }catch(_a){}
      try{ if(typeof _staleEditedCheck==='function') _staleEditedCheck(); }catch(_s){}
      if(typeof showToast==='function') showToast('📝 保存したときの書類（固まった版）で開きました');
    }
  }
  // 開いたとき：固まった版を呼び戻したあと、同じときに保存した手直しがあれば、最新の書類＋手直しに切り替える
  function hookRestore(){
    if(typeof window._htmlStoreRestore!=='function' || window._ovRDone) return;
    window._ovRDone=true;
    var orig=window._htmlStoreRestore;
    var w=async function(info){
      var r=await orig.apply(this, arguments);
      try{
        if(window._editedRestored && window._htmlFrozen){
          var c=ctx(); info=info||{}; c.caseId=info.caseId||c.caseId; c.companyId=info.companyId||c.companyId;
          var cid=await coId(c), d=edKey();
          if(cid && c.caseId){
            var m=await _getEditedHtml(cid, d+SUFFIX, c.caseId), row=m&&m[d+SUFFIX]&&m[d+SUFFIX][c.caseId];
            var ov=null; try{ ov=row&&row.html?JSON.parse(row.html):null; }catch(_j){ ov=null; }
            var same=false;
            if(ov && ov.v===1 && Array.isArray(ov.patches)){
              if(r!==true) same=(Date.parse(ov.legacyAt)||-1)===window._editedRestoredAt;
              else {
                // 雇用条件の受け皿から呼び戻したとき：同じときに保存した固まった版と中身が同じなら使う
                var lg=await _getEditedHtml(cid, d, c.caseId), lr=lg&&lg[d]&&lg[d][c.caseId];
                if(lr && lr.html && (Date.parse(lr._savedAt)||-1)===(Date.parse(ov.legacyAt)||-2)){
                  var tmp=document.createElement('div'); tmp.innerHTML=lr.html;
                  var cur=document.createElement('div'); cur.innerHTML=(typeof getBindResetHtml==='function'?getBindResetHtml():document.getElementById('pageArea').innerHTML);
                  same=flat(norm(tmp).innerHTML)===flat(norm(cur).innerHTML);
                }
              }
            }
            if(same){
              var area=document.getElementById('pageArea');
              window._ovLegacyHtml=area.innerHTML;
              window._ovl=ov; window._ovlActive=true; window._htmlFrozen=false; window._editedRestored=false;
              try{ if(typeof _structNoticeHide==='function') _structNoticeHide(); }catch(_s){}
              if(typeof p==='function') p();
              if(typeof showToast==='function') showToast('✏️ 最新の書類に、手直し'+ov.patches.length+'か所を重ねました');
            }
          }
        }
      }catch(e){ console.warn('[手直し] 読み込みに失敗（固まった版のまま）', e); }
      return r;
    };
    w._ov=true; window._htmlStoreRestore=w;
  }
  function hookEdit(){
    if(typeof window.toggleEditMode!=='function' || window._ovEDone) return;
    window._ovEDone=true;
    var orig=window.toggleEditMode;
    var w=function(){ if(!(typeof _editMode!=='undefined'&&_editMode) && window._ovlActive){ ovOff(); } return orig.apply(this, arguments); };
    w._ov=true; window.toggleEditMode=w;
  }
  window.addEventListener('message', function(e){ try{ if(e.data && e.data.type==='SELECT_CASE') ovOff(); }catch(_e){} });
  var st=document.createElement('style');
  // 手直しの点線は「手直しを見る」を開いているときだけ（まとめPDFなどの画像に点線が写らないように）
  st.textContent='body.ov-show #pageArea .ov-ed{outline:1.5px dashed #a78bfa;outline-offset:1px;}#pageArea .ov-flash{background:#ede9fe !important;outline:2px solid #7c3aed !important;transition:background .3s;}@media print{#pageArea .ov-ed{outline:none !important;}#_ovBar{display:none !important;}}';
  (document.head||document.documentElement).appendChild(st);
  function hookAll(){ hookP(); hookRestore(); hookEdit(); }
  if(document.readyState==='loading') document.addEventListener('DOMContentLoaded', hookAll); else hookAll();
  window.addEventListener('load', hookAll);
})();

/* ===== ver.20261124.02: 1-17号（支援対象者）と名簿（複数人）の生年月日・性別・空欄チェック =====
   入管の追完で多かった所（2026年3〜11月）：
   ・申請人名簿／支援計画書の支援対象者の氏名・生年月日・性別が空欄、生年月日が「2025年1月21日」などありえない日付（約40件）
   ・居住費を取るのに「実費に相当する額であることの説明」が空欄（約35件）
   印刷前の確認・左上の「確認してほしいところ」・まとめPDF／全書類チェックに出す。 */
function _ofBirthParse(s){
  s=String(s||'').normalize('NFKC').trim(); if(!s) return null;
  var m=s.match(/(\d{4})\D+(\d{1,2})\D+(\d{1,2})/); return m ? [m[1], m[2], m[3]] : [s,'',''];
}
// 生年月日のおかしい所 → {sev:'out'|'warn', msg} / 問題なしは null
function _ofBirthIssue(y, m, d, base){
  var n=function(x){ x=String(x==null?'':x).normalize('NFKC').replace(/[年月日\s]/g,''); return /^\d+$/.test(x) ? parseInt(x,10) : NaN; };
  var Y=n(y), M=n(m), D=n(d);
  if(!String(y||'').trim() && !String(m||'').trim() && !String(d||'').trim()) return {sev:'out', msg:'生年月日が空欄です'};
  if(isNaN(Y) || isNaN(M) || isNaN(D)) return {sev:'out', msg:'生年月日の年・月・日のどれかが空欄か、数字ではありません（'+[y,m,d].join('/')+'）'};
  if(Y<1900 || M<1 || M>12 || D<1 || D>new Date(Y, M, 0).getDate()) return {sev:'out', msg:'生年月日が日付として正しくありません（'+Y+'/'+M+'/'+D+'）'};
  var b=base||new Date(), bd=new Date(Y, M-1, D);
  if(bd>b) return {sev:'out', msg:'生年月日が未来の日付です（'+Y+'年'+M+'月'+D+'日）'};
  var age=b.getFullYear()-Y-((b.getMonth()<M-1 || (b.getMonth()===M-1 && b.getDate()<D))?1:0);
  if(age<15) return {sev:'out', msg:'生年月日が '+Y+'年'+M+'月'+D+'日（'+age+'歳）です。ありえない日付なので確かめてください（入管から「正しい生年月日を」と追完が来た例があります）'};
  if(age<18) return {sev:'warn', msg:'生年月日が '+Y+'年'+M+'月'+D+'日（'+age+'歳・18歳未満）です。合っているか確かめてください'};
  if(age>70) return {sev:'warn', msg:'生年月日が '+Y+'年'+M+'月'+D+'日（'+age+'歳）です。合っているか確かめてください'};
  return null;
}
window._ofBirthIssue=_ofBirthIssue; window._ofBirthParse=_ofBirthParse;
function _ofGenderOk(g){ return /^(男|女)/.test(String(g||'').normalize('NFKC').trim()); }

// 1-17号：追加で見る所 [{sev, t, id}]
function _p17TsuikanList(){
  var out=[], g=function(id){ var e=document.getElementById(id); return e ? String(e.value||'').trim() : ''; };
  try{
    if(document.getElementById('f_birthY') && (g('f_birthY')||g('f_birthM')||g('f_birthD'))){
      var cy=parseInt(g('es_createY'),10), cm=parseInt(g('es_createM'),10), cd=parseInt(g('es_createD'),10); if(cy && cy<1000) cy+=2018;
      var bi=_ofBirthIssue(g('f_birthY'), g('f_birthM'), g('f_birthD'), (cy&&cm&&cd)?new Date(cy,cm-1,cd):null);
      if(bi) out.push({sev:bi.sev, t:'Ⅰ 支援対象者：'+bi.msg, id:'f_birthY'});
    }
    var gd=g('f_gender');
    if(document.getElementById('f_gender') && gd && !_ofGenderOk(gd)) out.push({sev:'warn', t:'Ⅰ 支援対象者：性別が「'+gd+'」です。「男」か「女」で入れてください（訳の行が正しく出ません）', id:'f_gender'});
    var fee=String(g('es_housingFee')).normalize('NFKC').replace(/[,，円\s]/g,'');
    if(document.getElementById('es_actualCostDesc') && /^\d+$/.test(fee) && Number(fee)>0 && !g('es_actualCostDesc'))
      out.push({sev:'out', t:'居住費（月 '+Number(fee).toLocaleString('ja-JP')+'円）を取るのに「実費に相当する額であることの説明」が空欄です。入管から追完が多い所です（左の「実費相当の説明」）', id:'es_actualCostDesc'});
  }catch(e){ console.warn('[1-17 追完の多い所]', e); }
  return out;
}
window._p17TsuikanList=_p17TsuikanList;
// 名簿（複数人）：対象者名簿の行 [{sev, t}]
function _mbTsuikanList(){
  var out=[];
  try{
    var rows=window._mbRows||[], kind=(typeof v==='function' && v('f_kind'))||'both';
    rows.forEach(function(r, i){
      var nm=String(r&&r.name||'').trim(), who=(i+1)+'人目'+(nm?'（'+nm+'）':'');
      if(!nm && !String(r&&r.nat||'').trim() && !String(r&&r.birth||'').trim()) return;   // 空の行
      var miss=[]; if(!nm) miss.push('氏名'); if(!String(r.nat||'').trim()) miss.push('国籍・地域');
      if(kind!=='shinsei'){
        if(!String(r.birth||'').trim()) miss.push('生年月日'); if(!String(r.gender||'').trim()) miss.push('性別');
      }
      if(miss.length) out.push({sev:'out', t:who+'：'+miss.join('・')+'が空欄です'});
      if(kind!=='shinsei'){
        if(String(r.birth||'').trim()){ var p=_ofBirthParse(r.birth), bi=p && _ofBirthIssue(p[0], p[1], p[2]); if(bi && !/空欄です$/.test(bi.msg)) out.push({sev:bi.sev, t:who+'：'+bi.msg}); }
        if(String(r.gender||'').trim() && !_ofGenderOk(r.gender)) out.push({sev:'warn', t:who+'：性別が「'+r.gender+'」です。「男」か「女」で入れてください'});
      }
    });
    var seen={}; rows.forEach(function(r){ var k=String(r&&r.name||'').replace(/\s+/g,' ').trim().toUpperCase(); if(!k) return; seen[k]=(seen[k]||0)+1; });
    Object.keys(seen).forEach(function(k){ if(seen[k]>1) out.push({sev:'warn', t:'「'+k+'」が '+seen[k]+'回入っています'}); });
  }catch(e){ console.warn('[名簿 チェック]', e); }
  return out;
}
window._mbTsuikanList=_mbTsuikanList;
(function(){
  var is17=/(^|\/)(1_17|15_10)_[a-z]+\.html/.test(location.pathname), isMb=/(^|\/)meibo\.html/.test(location.pathname);
  if(!is17 && !isMb) return;
  var mark=function(x){ return (x.sev==='out'?'⛔ ':'⚠ ')+x.t; };
  function hook(){
    try{
      if(is17){
        var a=window._p17PrePrintList;
        if(typeof a==='function' && !a.__ts){ var wa=function(){ var o=a.apply(this, arguments)||[]; _p17TsuikanList().forEach(function(x){ o.push('・'+mark(x)); }); return o; }; wa.__ts=true; window._p17PrePrintList=wa; }
        var b=window._p17TodoItems;
        if(typeof b==='function' && !b.__ts){ var wb=function(){ var o=b.apply(this, arguments)||[]; _p17TsuikanList().reverse().forEach(function(x){ o.unshift({t:mark(x), go:"_p17GoField('"+x.id+"')"}); }); if(window._p17CntNote) o.push({t:window._p17CntNote, go:"_p17GoField('es_soSupporterCount')", info:1}); return o; }; wb.__ts=true; window._p17TodoItems=wb; }
      }
      if(isMb){
        var pr=window.doPrint;
        if(typeof pr==='function' && !pr.__ts){
          var wp=function(){
            if(!((typeof _editMode!=='undefined')&&_editMode)){
              var l=_mbTsuikanList();
              if(l.length && !confirm('印刷・PDFの前に確認してください（入管から追完が多い所です）。\n\n'+l.map(function(x){ return '・'+mark(x); }).join('\n')+'\n\n左の「名簿の中身」で直せます。このまま印刷しますか？')) return;
            }
            return pr.apply(this, arguments);
          };
          wp.__ts=true; window.doPrint=wp;
        }
      }
    }catch(e){ console.warn('[追完チェックの組み込み]', e); }
  }
  if(document.readyState==='loading') document.addEventListener('DOMContentLoaded', function(){ setTimeout(hook, 0); }); else setTimeout(hook, 0);
  window.addEventListener('load', hook); setTimeout(hook, 1500); setTimeout(hook, 4000);
})();
/* ===== /1-17号・名簿のチェック ===== */

/* ===== ver.20261124.05: 追完の多い所（その3） =====
   ① 直接編集で固めた書類に、ほかの人の名前が残っている（1-25号・分野の誓約書で「申請人氏名が別人」と追完6件）
      → 固めた書類の氏名の欄が、今の案件の申請人と違えば、印刷前に⛔。まとめPDF・全書類チェックにも出す
   ② 1-17号「支援を行っている１号特定技能外国人数」が0人・空欄・不明（「本計画で支援する予定の人も含める」と追完約8件）
      → 0・空欄・数字でないときだけ、同じ案件名で同時に申請する人数（1人なら1）を入れる（黄色） */
function _ofNameKey(s){ return String(s||'').normalize('NFKC').toUpperCase().replace(/[\s　・,，.。]/g,''); }
function _ofFrozenNameIssue(){
  try{
    if(!window._htmlFrozen) return '';
    var A=document.getElementById('pageArea'); if(!A) return '';
    var ids=['f_applicant','applicantName','es_applicantName'], bad='';
    ids.forEach(function(id){
      if(bad) return;
      var cur=(document.getElementById(id)||{}).value||''; if(!cur && window._lastCaseInfo) cur=window._lastCaseInfo.applicant||'';
      var C=_ofNameKey(cur); if(C.length<3) return;
      [].forEach.call(A.querySelectorAll('[data-bind="'+id+'"]'), function(sp){
        if(bad) return; var T=_ofNameKey(sp.textContent); if(T.length<3 || T===C || T.indexOf(C)>=0 || C.indexOf(T)>=0) return;
        bad='直接編集で固めたこの書類の氏名が「'+String(sp.textContent).trim()+'」で、今の案件の申請人「'+String(cur).trim()+'」と違います。別の人の書類を使っていませんか（入管から「申請人氏名が別人」と追完が来た所です）';
      });
    });
    return bad;
  }catch(e){ return ''; }
}
window._ofFrozenNameIssue=_ofFrozenNameIssue;
(function(){
  if(/(^|\/)(index|meibo|customer_flow)\.html/.test(location.pathname)) return;
  var done=false;
  function hook(){
    if(done || typeof window.doPrint!=='function') return; done=true;
    var o=window.doPrint;
    var w=function(){
      try{ var m=_ofFrozenNameIssue(); if(m && !confirm('⛔ '+m+'\n\nこのまま印刷しますか？')) return; }catch(e){}
      return o.apply(this, arguments);
    };
    try{ Object.keys(o).forEach(function(k){ w[k]=o[k]; }); }catch(_e){}
    w.__fz=true; window.doPrint=w;
  }
  window.addEventListener('load', function(){ setTimeout(hook, 3000); });
  // 固めた書類を開いたときにも知らせる
  window.addEventListener('message', function(e){ try{ if(e.data && e.data.type==='SELECT_CASE'){ setTimeout(function(){ var m=_ofFrozenNameIssue(); if(m && !window._docCheckMode && typeof showToast==='function') showToast('⛔ '+m, 9000); }, 5000); } }catch(_e){} });
})();
// 1-17号：支援を行っている人数の既定
async function _p17SupportCountDefault(){
  try{
    if(!/(^|\/)(1_17|15_10)_[a-z]+\.html/.test(location.pathname)) return;
    if((typeof _editMode!=='undefined' && _editMode) || window._htmlFrozen) return;
    var info=window._lastCaseInfo||{}; if(!info.caseId || typeof sb!=='function') return;
    var self=!!window._p17SelfWhy;
    var el=document.getElementById('es_soSupporterCount');
    var T=window._p17Text=window._p17Text||{};
    var cur=self ? String(T.f023n||((document.getElementById('f023n')||{}).value)||'') : String(el?el.value:'');
    if(/^\s*[1-9]\d*\s*名?\s*$/.test(cur.normalize('NFKC'))) return;   // 1以上の数が入っていれば変えない
    if(!self && !el) return;
    var n=1;
    try{
      var r=await sb('cases?select=name&id=eq.'+encodeURIComponent(info.caseId)), nm=r&&r[0]&&String(r[0].name||'').trim();
      if(nm){ var rs=await sb('cases?select=id&name=eq.'+encodeURIComponent(nm)); if(rs && rs.length) n=rs.length; }
    }catch(_e){}
    var why='「'+(cur||'空欄')+'」だったので、この計画で支援する人数（同じ案件名で同時に申請する '+n+'人）を入れました。入管から「支援予定の人も含める」と追完が来た所です';
    if(self){ T.f023n=String(n); }
    else { el.value=String(n); el.dataset.autofill='1'; el.style.background='#fef3c7'; el.title=why; }
    window._p17CntNote=why;
    if(typeof p==='function') p();
    if(self){ var x=document.getElementById('f023n'); if(x){ x.value=String(n); x.style.background='#fef3c7'; x.title=why; } }
  }catch(e){ console.warn('[1-17 支援人数]', e); }
}
window._p17SupportCountDefault=_p17SupportCountDefault;
window.addEventListener('message', function(e){ try{ if(e.data && e.data.type==='SELECT_CASE'){ setTimeout(_p17SupportCountDefault, 4500); setTimeout(_p17SupportCountDefault, 8000); } }catch(_e){} });
/* ===== /その3 ===== */


/* ============================================================
   ver.20261124.10: 左の入力欄を整理（全書類共通）
   ・見出し（黒い帯）を押すと、その項目をたたむ／ひらく。見出しの右に「空欄N」「✓」を出す
   ・案件を読み込んだら、全部入っている項目（案シスから入った所）はたたみ、空欄がある項目だけ開いておく
   ・いちばん上に「📝 今入れるところ」：空欄がある項目を並べ、押すとそこへ飛ぶ
   ・［空欄だけ］にすると、入っている欄を隠して空欄だけを並べる（この選択はこのパソコンで覚える）
   ・たたむ／隠すのは高さを0にするだけ（欄そのものは残るので、チェック・保存・自動入力はいつもどおり）
   ============================================================ */
(function(){
  if(window.__fpOrgOn) return; window.__fpOrgOn=true;
  var LS='ofFpOnlyBlank';
  function lsGet(){ try{ return localStorage.getItem(LS)==='1'; }catch(e){ return false; } }
  function lsSet(v){ try{ localStorage.setItem(LS, v?'1':'0'); }catch(e){} }
  var onlyBlank=lsGet(), touched=false, host=null, bar=null, timer=null;
  var css=document.createElement('style'); css.id='_fpOrgCss';
  css.textContent=[
    '.fs.fs-col > :not(.fs-title),.fg.fg-hide{height:0 !important;min-height:0 !important;margin:0 !important;padding:0 !important;border:0 !important;overflow:hidden !important;opacity:0;}',
    '.fs.fs-col{margin-bottom:4px !important;}',
    '.fs-title.fs-tg{cursor:pointer;user-select:none;display:flex;align-items:center;gap:4px;}',
    '.fs-title.fs-tg:hover{filter:brightness(1.25);}',
    '.fs-title .fs-car{display:inline-block;width:9px;font-size:8px;opacity:.8;}',
    '.fs-title .fs-cnt{margin-left:auto;font-size:8.5px;font-weight:700;padding:0 5px;border-radius:7px;background:#f59e0b;color:#1f2937;white-space:nowrap;}',
    '.fs-title .fs-cnt.ok{background:transparent;color:#86efac;}',
    '#_fpOrg{position:sticky;top:0;z-index:20;margin:-8px -8px 8px;padding:6px 8px;background:#f8fafc;border-bottom:1px solid #cbd5e1;font-family:sans-serif;}',
    '#_fpOrg .fo-row{display:flex;align-items:center;gap:4px;flex-wrap:wrap;}',
    '#_fpOrg .fo-h{font-size:11.5px;font-weight:800;color:#0f172a;flex-basis:100%;margin-bottom:3px;}',
    '#_fpOrg .fo-h b{color:#c2410c;}',
    '#_fpOrg .fo-h.ok b{color:#15803d;}',
    '#_fpOrg button{font-family:sans-serif;font-size:10px;padding:2px 7px;border:1px solid #cbd5e1;background:#fff;color:#334155;border-radius:5px;cursor:pointer;}',
    '#_fpOrg button.on{background:#0f172a;color:#fff;border-color:#0f172a;}',
    '#_fpOrg .fo-seg{display:inline-flex;}',
    '#_fpOrg .fo-seg button:first-child{border-radius:5px 0 0 5px;}',
    '#_fpOrg .fo-seg button:last-child{border-radius:0 5px 5px 0;border-left:none;}',
    '#_fpOrg .fo-chips{display:flex;flex-wrap:wrap;gap:3px;margin-top:5px;max-height:64px;overflow-y:auto;}',
    '#_fpOrg .fo-chip{font-size:9.5px;padding:1px 6px;border:1px solid #fdba74;background:#fff7ed;color:#9a3412;border-radius:9px;}',
    '#_fpOrg .fo-chip:hover{background:#ffedd5;}',
    '#_fpOrgSep{font-family:sans-serif;font-size:10px;font-weight:700;color:#15803d;margin:6px 0 6px;padding-top:6px;border-top:2px dashed #bbf7d0;}',
    '@media print{#_fpOrg,#_fpOrgSep{display:none !important;}}'
  ].join('\n');
  (document.head||document.documentElement).appendChild(css);

  function sections(){ return host ? [].slice.call(host.querySelectorAll('.fs')).filter(function(s){ return s.querySelector(':scope > .fs-title'); }) : []; }
  function titleOf(s){ return s.querySelector(':scope > .fs-title'); }
  function nameOf(s){ var t=titleOf(s); if(!t) return ''; var c=t.cloneNode(true); [].slice.call(c.querySelectorAll('.fs-car,.fs-cnt')).forEach(function(x){ x.remove(); }); return c.textContent.replace(/\s+/g,' ').trim(); }
  function shown(e){ return e.offsetParent!==null; }   // 書類の条件で隠れている欄（display:none）は数えない
  function fieldsOf(root){
    return [].slice.call(root.querySelectorAll('input[id],select[id],textarea[id]')).filter(function(el){
      if(el.type==='hidden'||el.type==='checkbox'||el.type==='radio'||el.type==='button'||el.type==='file'||el.disabled) return false;
      if(el.id==='caseSelect'||/Select$/.test(el.id)||/^sp_/.test(el.id)) return false;
      if(el.dataset && el.dataset.optional==='1') return false;   // ver.20261210.01: 入れなくてよい欄（控除の目安など）は数えない
      return shown(el);
    });
  }
  function blank(el){ return !String(el.value==null?'':el.value).trim(); }
  function stat(s){ var f=fieldsOf(s); var b=f.filter(blank); return {n:f.length, b:b.length, first:b[0]||null}; }
  function setCol(s, col){
    s.classList.toggle('fs-col', !!col);
    var car=s.querySelector(':scope > .fs-title .fs-car'); if(car) car.textContent=col?'▶':'▼';
  }
  function decorate(){
    sections().forEach(function(s){
      var t=titleOf(s); if(!t) return;
      if(!t.classList.contains('fs-tg')){
        t.classList.add('fs-tg'); t.title='押すと、この項目をたたむ／ひらく';
        t.addEventListener('click', function(e){ if(e.target.closest('input,select,textarea,button,a')) return; touched=true; setCol(s, !s.classList.contains('fs-col')); });
      }
      if(!t.querySelector('.fs-car')){ var c=document.createElement('span'); c.className='fs-car'; c.textContent=s.classList.contains('fs-col')?'▶':'▼'; t.insertBefore(c, t.firstChild); }
      if(!t.querySelector('.fs-cnt')){ var k=document.createElement('span'); k.className='fs-cnt'; t.appendChild(k); }
    });
  }
  function applyOnlyBlank(){
    if(!host) return;
    [].slice.call(host.querySelectorAll('.fg')).forEach(function(g){
      if(!onlyBlank){ g.classList.remove('fg-hide'); return; }
      var f=fieldsOf(g);
      // 入る欄がない（チェックだけ等）まとまりは隠さない。入る欄がすべて埋まっていれば隠す
      g.classList.toggle('fg-hide', f.length>0 && !f.some(blank) && !g.contains(document.activeElement));
    });
  }
  function refresh(){
    if(!host || !bar) return;
    decorate();
    var total=0, list=[];
    try{ fieldsOf(host).forEach(function(el){ el.classList.toggle('fo-blank', blank(el)); }); }catch(e){}
    sections().forEach(function(s){
      if(!shown(s)) return;
      var st=stat(s), k=s.querySelector(':scope > .fs-title .fs-cnt');
      if(k){ if(!st.n){ k.textContent=''; k.className='fs-cnt'; } else if(st.b){ k.textContent='空欄'+st.b; k.className='fs-cnt'; } else { k.textContent='✓'; k.className='fs-cnt ok'; } }
      if(st.b){ total+=st.b; list.push({s:s, b:st.b, first:st.first}); }
    });
    var h=bar.querySelector('.fo-h');
    h.className='fo-h'+(total?'':' ok');
    h.innerHTML=total?('📝 今入れるところ <b>'+total+'</b>か所'):'✅ 空欄はありません';
    var ch=bar.querySelector('.fo-chips'); ch.innerHTML='';
    list.forEach(function(x){
      var b=document.createElement('button'); b.type='button'; b.className='fo-chip';
      b.textContent=nameOf(x.s).replace(/^[▶▼]\s*/,'').slice(0,16)+' '+x.b;
      b.title=nameOf(x.s)+'：空欄'+x.b+'か所（押すとそこへ移動）';
      b.onclick=function(e){ e.preventDefault(); jump(x.s); };
      ch.appendChild(b);
    });
    ch.style.display=list.length?'':'none';
  }
  function jump(s){
    touched=true; setCol(s,false);
    var st=stat(s);
    if(onlyBlank) applyOnlyBlank();
    try{ (st.first||s).scrollIntoView({behavior:'smooth', block:'center'}); }catch(e){}
    if(st.first) setTimeout(function(){ try{ st.first.focus({preventScroll:true}); }catch(e){} }, 350);
  }
  /* 空欄がある項目を上に、全部入っている項目を下に並べる（並びを見た目だけ入れ替える。欄の中身・順番の情報は変えない）
     項目のあいだにある小さな部品は、その直前の項目といっしょに動く */
  function reorder(){
    if(!host) return;
    var kids=[].slice.call(host.children), seen=false, cur=0, nb=0, nf=0;
    kids.forEach(function(k){
      if(k.id==='_fpOrg'){ k.style.order='-1'; return; }
      if(k.id==='_fpOrgSep') return;
      if(k.classList.contains('fs') && k.querySelector(':scope > .fs-title')){
        seen=true; var st=stat(k);
        if(!shown(k) || !st.n){ cur=cur||10; } else if(st.b){ cur=10; nb++; } else { cur=20; nf++; }
        k.style.order=String(cur); return;
      }
      k.style.order=seen?String(cur):'0';
    });
    var sep=document.getElementById('_fpOrgSep');
    if(nb && nf){
      if(!sep){ sep=document.createElement('div'); sep.id='_fpOrgSep'; sep.textContent='▼ ここから下は、全部入っている項目（案シスから入った所）'; host.appendChild(sep); }
      sep.style.order='15'; sep.style.display='';
    }else if(sep) sep.style.display='none';
    host.style.display='flex'; host.style.flexDirection='column';
  }
  function autoCollapse(){
    if(!host || touched) return;
    var any=false;
    sections().forEach(function(s){ var st=stat(s); if(st.n && st.n>st.b) any=true; });
    if(!any) return;   // まだ何も入っていない（案件を選ぶ前）ときはたたまない
    sections().forEach(function(s){ var st=stat(s); if(st.n) setCol(s, st.b===0); });
    reorder(); applyOnlyBlank(); refresh();
  }
  function setMode(v){
    onlyBlank=!!v; lsSet(onlyBlank);
    bar.querySelector('[data-m="all"]').classList.toggle('on', !onlyBlank);
    bar.querySelector('[data-m="blank"]').classList.toggle('on', onlyBlank);
    if(onlyBlank){ sections().forEach(function(s){ var st=stat(s); if(st.b) setCol(s,false); }); }
    applyOnlyBlank(); refresh();
  }
  function build(){
    host=document.querySelector('.fp .fp-inner')||document.querySelector('.fp-inner');
    if(!host || !document.getElementById('pageArea')) return false;
    if(sections().length<2) return false;
    if(document.getElementById('_fpOrg')) return true;
    bar=document.createElement('div'); bar.id='_fpOrg';
    bar.innerHTML='<div class="fo-row"><span class="fo-h"></span>'
      +'<span class="fo-seg"><button type="button" data-m="all" title="全部の欄を出します">すべて</button><button type="button" data-m="blank" title="入っている欄を隠して、空欄だけを出します">空欄だけ</button></span>'
      +'<button type="button" data-a="open" title="全部の項目をひらく">ひらく</button><button type="button" data-a="close" title="全部の項目をたたむ">たたむ</button></div>'
      +'<div class="fo-chips"></div>';
    host.insertBefore(bar, host.firstChild);
    bar.querySelector('[data-m="all"]').onclick=function(e){ e.preventDefault(); touched=true; setMode(false); };
    bar.querySelector('[data-m="blank"]').onclick=function(e){ e.preventDefault(); touched=true; setMode(true); };
    bar.querySelector('[data-a="open"]').onclick=function(e){ e.preventDefault(); touched=true; sections().forEach(function(s){ setCol(s,false); }); };
    bar.querySelector('[data-a="close"]').onclick=function(e){ e.preventDefault(); touched=true; sections().forEach(function(s){ setCol(s,true); }); };
    // たたんだ所・隠した所の欄に移ったら（チェックの「ここへ移動」など）、ひらいて見せる
    host.addEventListener('focusin', function(e){
      var el=e.target; if(!el || !el.closest) return;
      var s=el.closest('.fs.fs-col'), g=el.closest('.fg.fg-hide');
      if(s){ setCol(s,false); }
      if(g){ g.classList.remove('fg-hide'); }
      if(s||g) setTimeout(function(){ try{ el.scrollIntoView({block:'center'}); }catch(_e){} }, 30);
    });
    host.addEventListener('pointerdown', function(){ touched=true; }, true);   // 人が触ったあとは、自動でたたみ直さない
    host.addEventListener('input', function(e){ if(e.isTrusted) touched=true; clearTimeout(timer); timer=setTimeout(refresh, 300); });
    host.addEventListener('change', function(){ clearTimeout(timer); timer=setTimeout(refresh, 300); });
    setMode(onlyBlank);
    return true;
  }
  // 空欄チェック（案シスのどこが空か）を出したら、印が付いた項目はひらく
  function hookSrc(){
    if(typeof window.srcToggle!=='function' || window.srcToggle.__fpo) return;
    var o=window.srcToggle; var w=function(){ var r=o.apply(this, arguments); try{ sections().forEach(function(s){ if(s.querySelector('.src-badge')) setCol(s,false); }); }catch(e){} return r; };
    w.__fpo=true; window.srcToggle=w;
  }
  function boot(){
    var n=0, t=setInterval(function(){ if(build() || ++n>20){ clearInterval(t); if(bar){ hookSrc(); refresh(); setTimeout(autoCollapse, 6000); setInterval(function(){ if(!document.hidden) refresh(); }, 2500); } } }, 300);
  }
  if(document.readyState==='loading') document.addEventListener('DOMContentLoaded', boot); else boot();
  window.addEventListener('message', function(e){ try{ if(e.data && e.data.type==='SELECT_CASE'){ touched=false; setTimeout(autoCollapse, 5000); setTimeout(autoCollapse, 9000); setTimeout(autoCollapse, 14000); } }catch(_e){} });
  window._fpOrgRefresh=function(){ refresh(); };
  window._fpOrgAuto=function(){ touched=false; autoCollapse(); };
  window._fpOrgReorder=function(){ reorder(); };
})();

/* ver.20261124.11: 書類の上の「ページ：P1 P2…／文字：A- A+」が無い書類（1-5号など）にも同じ列を付けて、どの書類でもそろえる */
(function(){
  function build(){
    try{
      if(document.querySelector('.page-nav')) return true;
      var area=document.getElementById('pageArea'); if(!area || !document.querySelector('.app-bar')) return false;
      if(!area.querySelector('.doc')) return false;
      var nav=document.createElement('div'); nav.className='page-nav'; nav.id='pageNav';
      nav.style.cssText='position:sticky;top:0;z-index:5;';
      nav.innerHTML='<span class="page-nav-label">ページ:</span><span id="_pnPages" style="display:inline-flex;gap:5px;"></span>'
        +(typeof changeFontSize==='function'?'<span style="margin-left:8px;font-size:10px;color:#aaa;font-family:sans-serif;">文字:</span>'
        +'<button class="pn-btn" onmousedown="event.preventDefault();changeFontSize(-0.5)" style="padding:2px 7px;">A-</button>'
        +'<button class="pn-btn" onmousedown="event.preventDefault();changeFontSize(0)" style="padding:2px 7px;" id="fontSizeLabel">'+(typeof _fontSize!=='undefined'?_fontSize:8.5)+'pt</button>'
        +'<button class="pn-btn" onmousedown="event.preventDefault();changeFontSize(0.5)" style="padding:2px 7px;">A+</button>':'');
      area.parentNode.insertBefore(nav, area);
      var pages=nav.querySelector('#_pnPages');
      var sync=function(){
        var n=area.querySelectorAll('.doc').length;
        if(pages.children.length===n) return;
        pages.innerHTML='';
        for(var i=1;i<=n;i++){ var b=document.createElement('button'); b.className='pn-btn pn-btn-page'+(i===1?' active':''); b.textContent='P'+i; (function(k){ b.onclick=function(){ if(typeof scrollToPage==='function') scrollToPage(k); else { var d=area.querySelectorAll('.doc')[k-1]; if(d) d.scrollIntoView({behavior:'smooth',block:'start'}); } }; })(i); pages.appendChild(b); }
      };
      sync(); new MutationObserver(function(){ sync(); }).observe(area,{childList:true});
      return true;
    }catch(e){ return true; }
  }
  var n=0, t=setInterval(function(){ if(build() || ++n>30) clearInterval(t); },500);
})();

/* ============================================================
   ver.20261124.12: Saysay の見た目（色・文字の大きさ）を見やすく（全書類共通・画面だけ。印刷は変えない）
   ・左の入力欄：文字を大きく、見出しは上の帯と同じ紺色、入れている欄は青く光る、空欄は左にオレンジの線
   ・欄の下の小さな英字（es.〇〇）は隠す（欄の名前にマウスを乗せると出る）
   ・書類まわりの背景を明るい灰色に、ページの列も上の帯と同じ色に
   書類ごとに独自の見た目を決めている所はそちらを優先する（共通のスタイルのすぐ後ろに入れる）
   ============================================================ */
(function(){
  if(window.__ofThemeOn) return; window.__ofThemeOn=true;
  var st=document.createElement('style'); st.id='_ofTheme';
  st.textContent='@media screen{'+[
    '.pp{background:#cfd6df;}',
    '.doc{box-shadow:0 2px 14px rgba(15,23,42,.22);}',
    '.page-nav{background:#243b5a;border-bottom:1px solid #13243c;padding:6px 12px;}',
    '.page-nav-label{color:#b6c3d4;white-space:nowrap;}',
    '.page-nav{flex-wrap:wrap;row-gap:4px;}',   /* ページが多い書類（1-17号など）で「ページ:」「文字:」が縦に割れないように */
    '.page-nav > span{white-space:nowrap;}',
    '.pn-btn.pn-btn-page{padding:2px 7px;}',
    'html body .pp,html body #ppOuter,html body #pageArea{background:#cfd6df !important;}',   /* 1-17号などで書類まわりだけ濃い灰色だったのをそろえる */
    '.pn-btn{background:#30496b;border-color:#45608a;color:#e2e8f0;border-radius:5px;}',
    '.pn-btn:hover{background:#3d5a82;color:#fff;}',
    '.pn-btn.active{background:#2563eb;border-color:#60a5fa;color:#fff;}',
    '.fp{width:320px;background:#f8fafc;border-right:1px solid #cbd5e1;}',
    '.fp-inner{padding:10px;}',
    '.fs{margin-bottom:12px;}',
    '.fs-title{background:#1f3a5f;color:#fff;font-size:10.5px;font-weight:700;padding:4px 8px;border-radius:5px;margin-bottom:7px;letter-spacing:.02em;}',
    '.fg{margin-bottom:6px;border-radius:6px;transition:background .12s;}',
    '.fg:focus-within{background:#eaf2ff;box-shadow:0 0 0 4px #eaf2ff;}',
    '.fg label{font-size:10px;color:#475569;font-weight:600;margin-bottom:2px;}',
    '.fg input,.fg select,.fg textarea{font-size:12px;padding:5px 7px;border:1px solid #cbd5e1;border-radius:5px;background-color:#fff;color:#0f172a;}',
    '.fg input:focus,.fg select:focus,.fg textarea:focus{outline:none;border-color:#3b82f6;box-shadow:0 0 0 3px rgba(59,130,246,.2);}',
    '.fg input[type=checkbox],.fg input[type=radio]{width:auto;padding:0;box-shadow:none;}',
    '.fg .fo-blank{border-left:3px solid #fb923c;}',
    '.fg2,.fg3{gap:6px;}',
    '.fp .fid{display:none;}'
  ].join('')+'}';
  var link=document.querySelector('link[href*="ofusa_common.css"]');
  if(link && link.parentNode) link.parentNode.insertBefore(st, link.nextSibling); else (document.head||document.documentElement).insertBefore(st, (document.head||document.documentElement).firstChild);
  // 隠した英字（es.〇〇）は、欄の名前にマウスを乗せると出す
  function tip(){ try{ [].slice.call(document.querySelectorAll('.fp .fid')).forEach(function(f){ var l=f.closest('label')||f.parentNode; if(l && !l.title) l.title=f.textContent.trim(); }); }catch(e){} }
  if(document.readyState==='loading') document.addEventListener('DOMContentLoaded', tip); else tip();
  window.addEventListener('load', function(){ setTimeout(tip, 500); });
})();

/* ============================================================
   ver.20261124.13: 保存し忘れを防ぐ（全書類共通・画面だけ）
   手で変えた欄の名前に「● 未保存」、［💾 DB保存］に「未保存 N」。DB保存できたら消える
   ============================================================ */
(function(){
  if(window.__ofUx13) return; window.__ofUx13=true;
  var st=document.createElement('style'); st.id='_ofUx13';
  st.textContent='@media screen{'
    +'.fg.fo-dirty > label::after,.fg.fo-dirty label:first-of-type::after{content:" ● 未保存";color:#7c3aed;font-size:9px;font-weight:700;}'
    +'.tb-save[data-unsaved]{position:relative;}'
    +'.tb-save[data-unsaved]::after{content:attr(data-unsaved);position:absolute;top:-8px;right:-6px;background:#f97316;color:#fff;font-size:9.5px;font-weight:800;line-height:1;padding:3px 6px;border-radius:9px;box-shadow:0 0 0 2px #1a2e4a;white-space:nowrap;}'
    +'}';
  (document.head||document.documentElement).appendChild(st);

  /* 保存し忘れ */
  var dirty={};
  function fgOf(el){ return el && el.closest ? el.closest('.fg') : null; }
  function count(){ return Object.keys(dirty).length; }
  window._ofDirtyN=count;   // ver.20261126.03: 印刷の前に「保存してから印刷しますか」と聞くのに使う
  window._ofMarkDirty=function(el){ try{ if(!el||!el.id) return; dirty[el.id]=true; var g=fgOf(el); if(g) g.classList.add('fo-dirty'); window._sDirty=true; if(typeof window._sDirtyNotify==='function') window._sDirtyNotify(); badge(); }catch(e){} };   // ver.20261130.01: 選ぶボタンで入れたときも「未保存」にする
  function badge(){
    var n=count(), d=!!(window._sDirty || window._editedDirty);
    [].slice.call(document.querySelectorAll('.app-bar .tb-save')).forEach(function(b){
      if(n || d){ b.setAttribute('data-unsaved', n?('未保存 '+n):'未保存'); b.title='保存していない変更があります（Ctrl+S でも保存できます）'; }
      else b.removeAttribute('data-unsaved');
    });
  }
  function isField(t){
    if(!t || !t.id || !/^(INPUT|SELECT|TEXTAREA)$/.test(t.tagName)) return false;
    if(!(t.closest && t.closest('.fp')) || t.closest('#_fpOrg')) return false;
    if(t.id==='caseSelect' || /Select$/.test(t.id) || /^sp_/.test(t.id)) return false;
    return true;
  }
  ['input','change'].forEach(function(ev){
    document.addEventListener(ev, function(e){
      if(!e.isTrusted || !isField(e.target)) return;
      dirty[e.target.id]=true; var g=fgOf(e.target); if(g) g.classList.add('fo-dirty'); badge();
    }, true);
  });
  function clearAll(){ dirty={}; [].slice.call(document.querySelectorAll('.fg.fo-dirty')).forEach(function(g){ g.classList.remove('fo-dirty'); }); badge(); }
  function wrap(){
    if(typeof window._markSaved!=='function' || window._markSaved.__ux13) return !!window._markSaved;
    var o=window._markSaved; var w=function(){ var r=o.apply(this, arguments); try{ clearAll(); }catch(e){} return r; };
    w.__ux13=true; window._markSaved=w; return true;
  }
  if(!wrap()){ var n=0, t=setInterval(function(){ if(wrap() || ++n>20) clearInterval(t); }, 300); }
  // 案件を選び直したら、前の案件の印は消す
  window.addEventListener('message', function(e){ try{ if(e.data && e.data.type==='SELECT_CASE') setTimeout(clearAll, 50); }catch(_e){} });
  setInterval(badge, 2000);   // 直接編集の未保存など、ほかの所で変わった分も拾う
})();

/* ============================================================
   ver.20261124.15: ボタンがどれくらい使われているかを数える（使っていないボタンを見つけて整理するため）
   ・上のボタン列（メニューの中も）・左の入力欄のボタンを押したら、利用ログ（saysay_logs）に event='ui_click' で残す
   ・残すのはボタンの名前と場所だけ（入力した中身は残さない）
   あわせて、書類ごとにバラバラだった見た目をそろえる
   ・書類名の頭の絵（🪪 🏢 📋）を 📄 に
   ============================================================ */
(function(){
  if(window.__ofUx15) return; window.__ofUx15=true;
  function label(b){
    var t=(b.textContent||'').replace(/\s+/g,' ').trim();
    t=t.replace(/^[▶▼]\s*/,'').replace(/\s*(空欄[0-9]+|✓)$/,'').replace(/[0-9０-９]+/g,'#').slice(0,40);   // 件数などの数字はまとめる
    return t || b.title || b.id || '';
  }
  document.addEventListener('click', function(e){
    try{
      if(!e.isTrusted) return;
      var b=e.target && e.target.closest && e.target.closest('button,.tb-item,.fo-chip,.fs-title.fs-tg');
      if(!b) return;
      if(b.classList.contains('tb-item')){ var ib=b.querySelector('button'); if(ib) b=ib; }
      var area=b.closest('.app-bar')?'bar':(b.closest('#_fpOrg')?'fporg':(b.closest('.fs-title')?'fstitle':(b.closest('.fp')?'left':(b.closest('.page-nav')?'pagenav':''))));
      if(!area) return;
      if(area==='pagenav' && /^P#$/.test(label(b))) return;   // ページ番号は数えない
      if(typeof slog==='function') slog('ui_click', {meta:{label:label(b), id:b.id||'', area:area}});
    }catch(_e){}
  }, true);

  function unifyTitle(){
    try{
      var t=document.querySelector('.app-bar-title'); if(!t) return;
      var w=document.createTreeWalker(t, NodeFilter.SHOW_TEXT), n;
      while((n=w.nextNode())){ if(n.nodeValue.trim()){ n.nodeValue=n.nodeValue.replace(/^(\s*)(🪪|🏢|📋)️?\s*/, '$1📄 '); break; } }
    }catch(e){}
  }
  if(document.readyState==='loading') document.addEventListener('DOMContentLoaded', unifyTitle); else unifyTitle();
  window.addEventListener('load', function(){ setTimeout(unifyTitle, 300); });
})();

/* ============================================================
   ver.20261126.03: 止まった記録（どの書類のどの操作で止まるかを知るため）
   ・書類の中のエラー → event='js_error'（同じものは1回だけ・1回の表示で最大5件）
   ・画面が2秒以上かたまった → event='ui_freeze'（かたまった長さ・直前に押したボタン）
   ・開いてから案件の中身が出るまで10秒以上 → event='slow_load'
   残すのは場所と長さだけ（入力した中身は残さない）。全書類チェックで開いただけのときは残さない（slog と同じ）
   ============================================================ */
(function(){
  if(window.__ofStallLog) return; window.__ofStallLog=true;
  var sent={}, nErr=0, nFrz=0, lastClick='', lastClickAt=0;
  function log(ev, meta){ try{ if(typeof slog==='function') slog(ev, {meta:meta}); }catch(e){} }
  document.addEventListener('click', function(e){
    try{ var b=e.target&&e.target.closest&&e.target.closest('button,.tb-item,a'); if(b){ lastClick=(b.textContent||b.title||b.id||'').replace(/\s+/g,' ').trim().slice(0,30); lastClickAt=Date.now(); } }catch(_e){}
  }, true);
  function onErr(msg, src, line){
    try{
      msg=String(msg||'').slice(0,200); if(!msg || /ResizeObserver loop|Script error\.?$/.test(msg)) return;
      var k=msg+'|'+line; if(sent[k] || nErr>=5) return; sent[k]=1; nErr++;
      log('js_error', {msg:msg, src:String(src||'').split('/').pop().split('?')[0].slice(0,60), line:line||0,
        after:(Date.now()-lastClickAt<5000)?lastClick:''});
    }catch(_e){}
  }
  window.addEventListener('error', function(e){ onErr(e.message, e.filename, e.lineno); });
  window.addEventListener('unhandledrejection', function(e){ var r=e.reason; onErr('(promise) '+((r&&r.message)||String(r||'')), (r&&r.stack&&(r.stack.match(/\/([^\/\s:]+\.(?:js|html))/)||[])[1])||'', 0); });
  try{
    if(window.PerformanceObserver && PerformanceObserver.supportedEntryTypes && PerformanceObserver.supportedEntryTypes.indexOf('longtask')>=0){
      new PerformanceObserver(function(list){
        list.getEntries().forEach(function(en){
          if(en.duration<2000 || nFrz>=5) return; nFrz++;
          log('ui_freeze', {ms:Math.round(en.duration), at_ms:Math.round(en.startTime), after:(Date.now()-lastClickAt<8000)?lastClick:'', hidden:!!document.hidden});
        });
      }).observe({entryTypes:['longtask']});
    }
  }catch(_e){}
  // 案件を選んでから中身が出そろうまで（左の入力欄の中身が変わらなくなるまで）を測る
  function snap(){ try{ return [].slice.call(document.querySelectorAll('.fp input[id],.fp select[id],.fp textarea[id]')).map(function(x){ return x.type==='checkbox'?(x.checked?1:0):String(x.value||''); }).join('\u0001'); }catch(e){ return ''; } }
  window.addEventListener('message', function(e){
    try{
      if(!(e.data && e.data.type==='SELECT_CASE')) return;
      var t0=Date.now(), prev=snap(), lastChg=0, ticks=0;
      var chk=setInterval(function(){
        ticks++; var cur=snap(), now=Date.now();
        if(cur!==prev){ prev=cur; lastChg=now; }
        if(lastChg && now-lastChg>=3000){ clearInterval(chk); var el=lastChg-t0; if(el>=10000) log('slow_load', {ms:el}); return; }
        if(now-t0>60000){ clearInterval(chk); if(lastChg && lastChg-t0>=10000) log('slow_load', {ms:lastChg-t0, still:true}); }
      }, 500);
    }catch(_e){}
  });
})();

/* ============================================================
   ver.20261126.04: 手で直されることが多い所を自動に
   ① 電話番号にハイフンを付ける（例 0362760195 → 03-6276-0195）
      市外局番の長さは総務省の番号の割り当てどおり（libphonenumber から作った表）。携帯・050・0120・0570・0800 も
      数字とハイフンだけの欄が対象。正しい区切りに直す（手で「035-269-8711」のように間違えた区切りも直る）。番号が2つ並んでいるなど、それ以外の書き方はそのまま
   ② 1-17号：所属機関・登録支援機関・支援事業所の住所は、〒の次の行から出す（手で頭に改行を入れていたのを不要に）
   ============================================================ */
(function(){
  if(window.__ofAuto04) return; window.__ofAuto04=true;
  var TBL='2:31,32,33,34,35,36,37,38,39,420,4290,4292,4293,4294,4295,4296,4299,4700,4701,4709,471,6|3:112,113,115,116,117,118,1540,1541,1548,1550,1551,1557,177,188,196,199,221,222,2230,2231,2234,2235,2236,2237,2238,2239,227,230,231,232,236,239,245,249,2500,2501,251,252,253,2540,2541,2550,2551,2552,2553,2554,2555,2556,2559,2560,2561,2570,2571,2575,2576,2577,2578,2579,2580,2581,25917,25999,262,2640,2641,2646,2647,2648,2649,271,272,273,275,2780,2781,2788,2789,281,2830,2831,2833,2834,286,2890,2891,2892,2893,2894,2895,290,2917,292,2930,2931,2935,2936,2937,2938,2939,298,421,4220,4221,423,424,425,426,427,4280,4281,4284,4285,4286,4291,4297,4298,430,431,432,433,434,435,437,44,45,462,464,468,472,473,474,4750,4751,4759,477,4790,4791,4799,481,482,483,484,485,486,487,488,489,492,4990,4991,4993,4995,4997,4999,52,530,534,535,5390,5391,5392,5393,5394,5395,53964,53965,53966,53967,53968,53969,53970,53971,53972,53973,53975,53976,53978,53979,5398,540,541,542,543,546,549,552,559,580,582,583,588,589,590,591,592,593,5980,5981,5989,5990,5991,5999,720,722,723,724,726,727,728,729,734,75,760,762,764,769,775,777,78,792,793,7940,7941,7942,7943,7944,7945,7949,7950,7951,7955,7956,7959,7960,7961,7966,7967,821,822,8240,8241,8242,8243,8249,825,828,8290,8291,82921,82922,82923,82924,82925,82926,82927,82928,82929,82941,82942,82943,8296,8299,832,8360,8370,8371,83766,83767,83768,8377,8378,8379,8380,8381,8390,8391,8392,8393,8394,8395,83960,83961,83963,83966,8397,8398,8399,849,8510,8511,860,861,862,86362,86363,86364,86365,86367,86368,86369,864,8650,8651,8652,8653,86552,86553,8658,8659,8660,8661,86691,86697,86698,86722,86723,86724,86726,86728,86737,86738,8680,8681,8689,8690,8691,8694,8695,86990,86991,86994,86995,86996,86997,86998,86999,870,871,872,873,874,876,878,886,888,890,891,899,921,922,923,924,925,926,927,928,929,931,932,933,934,935,936,937,938,939,941,945,951,953,958,961,962,963,971,975,976,981,988,989,9910,9911,9914,9915,9916,9917,9918,9919,992,99331,99343,99345,99347,9940,9941,9947,9948,998,999|4:123,124,125,1260,1261,1262,1263,1264,1265,1266,1268,1269,133,134,135,136,1370,1371,1373,1375,1376,1378,1379,138,1390,1391,1393,1394,1395,1396,1399,142,143,144,1450,1451,1452,1453,1454,1455,1458,1459,1460,1461,1462,1463,1464,1465,1467,1468,1469,152,153,1542,1543,1544,1545,1546,1549,1552,1553,1554,1555,1556,1559,1560,1561,1562,1563,1565,1566,1567,1568,1569,157,1580,1581,1582,1583,1584,1585,1588,1589,162,1630,1631,1633,1636,1637,1638,1639,1640,1641,1642,1643,1644,1645,1646,1647,1649,1650,1651,1652,1653,1657,1659,166,167,172,173,174,175,176,178,179,182,183,184,185,186,187,191,192,193,194,195,197,198,220,2232,2233,224,225,226,228,229,233,234,235,237,238,240,241,242,243,244,246,247,248,2502,2503,2504,2505,2506,2507,2508,2509,2542,2543,2544,2545,2546,2547,2548,2549,2557,2558,2562,2563,2564,2565,2566,2567,2568,2569,2572,2573,2574,2582,2583,2584,2585,2586,2587,2588,2589,2590,25910,25911,25912,25913,25914,25915,25916,25918,25919,2592,2593,2594,2595,2596,2597,2598,25990,25991,25992,25993,25994,25995,25996,25997,25998,260,261,263,2642,2643,2644,2645,265,266,267,268,269,270,274,276,277,2782,2783,2784,2785,2786,2787,279,280,282,2832,2835,2836,2837,2838,2839,284,285,287,288,2896,2897,2898,2899,2910,2911,2912,2913,2914,2915,2916,2918,2919,2932,2933,2934,294,295,296,297,299,4222,4223,4224,4225,4226,4227,4228,4229,4282,4283,4287,4288,4289,436,438,439,460,463,465,466,467,4702,4703,4704,4705,4706,4707,4708,4752,4753,4754,4755,4756,4757,4758,476,478,4792,4793,4794,4795,4796,4797,4798,480,493,494,495,531,532,533,536,537,538,53960,53961,53962,53963,53974,53977,5399,544,545,547,548,550,551,553,554,555,556,557,558,561,562,563,564,565,566,567,568,569,572,573,574,575,5760,5761,5762,5763,5764,5765,5766,5767,5768,577,578,581,584,585,586,587,594,595,596,5970,5971,5972,5973,5974,5975,5976,5977,5978,59790,59791,59797,59798,5982,5983,5984,5985,5986,5987,5988,5992,5993,5994,5995,5996,5997,5998,721,725,735,736,737,738,739,740,742,743,744,745,7460,7461,7462,7463,7464,7465,7466,7467,7469,747,748,749,761,763,765,766,767,768,770,771,772,773,774,776,778,779,790,791,7946,7947,7948,7952,7953,7954,7957,7958,7962,7963,7964,7965,7968,7969,797,798,799,820,823,8244,8245,8246,8247,8248,826,827,82920,8293,82940,82944,82945,82946,82947,82948,82949,8295,8297,8298,833,834,835,8361,8362,8363,8364,8365,8366,8367,8368,8369,8372,8373,8374,8375,83760,83761,83762,83763,83764,83765,83769,8382,8383,8384,8385,8386,845,846,8470,8471,8472,8473,8474,8475,8476,8478,8479,848,852,853,854,855,856,857,858,859,8630,8631,8632,8633,8634,8635,86360,86361,86366,8637,8638,8639,8654,86550,86551,86554,86555,86556,86557,86558,86559,8656,8657,8662,8663,8664,8665,8666,8667,8668,86690,86692,86693,86694,86695,86696,86699,8670,8671,86720,86721,86725,86727,86729,86730,86731,86732,86733,86734,86735,86736,86739,8674,8675,8676,8677,8678,8679,8682,8683,8684,8685,8686,8687,8688,8692,8693,8696,8697,8698,86992,86993,875,877,879,880,883,884,885,887,889,892,893,894,895,896,897,898,920,930,940,942,943,944,946,947,948,949,950,952,954,955,956,957,959,964,965,966,967,968,969,972,973,974,977,978,979,9800,9801,9803,9804,9805,9806,9807,9808,9809,982,983,984,985,986,987,9930,9931,9932,99330,99332,99333,99334,99335,99336,99337,99338,99339,99340,99341,99342,99344,99346,99348,99349,9935,9936,9937,9938,9939,9942,9943,9944,9945,9946,9949,995,9960,9961,9962,9963,9964,9965,9966,9967,9968,997|5:1267,1372,1374,1377,1392,1397,1398,1456,1457,1466,1547,1558,1564,1586,1587,1632,1634,1635,1648,1654,1655,1656,1658,4992,4994,4996,4998,5769,59792,59793,59794,59795,59796,59799,7468,8387,8388,8389,83962,83964,83965,83967,83968,83969,8477,8512,8513,8514,8515,8516,8517,8518,8519,9802,9912,9913,9969', MAP={};
  TBL.split('|').forEach(function(g){ var p=g.split(':'), L=+p[0]; p[1].split(',').forEach(function(x){ MAP[x]=L; }); });
  function telFmt(v){
    var raw=String(v==null?'':v); try{ raw=raw.normalize('NFKC'); }catch(e){}
    if(!/^[\d\s\-‐－ー−()（）]+$/.test(raw)) return null;
    var d=raw.replace(/[^\d]/g,'');
    if(!/^0\d{9,10}$/.test(d)) return null;
    if(/^0(120|570)\d{6}$/.test(d)) return d.slice(0,4)+'-'+d.slice(4,7)+'-'+d.slice(7);
    if(/^0800\d{7}$/.test(d)) return d.slice(0,4)+'-'+d.slice(4,7)+'-'+d.slice(7);
    if(/^0[25789]0\d{8}$/.test(d)) return d.slice(0,3)+'-'+d.slice(3,7)+'-'+d.slice(7);
    if(d.length!==10 || /^0[1-9]0/.test(d)&&!/^0[1-9]0[1-9]/.test(d) || /^060|^0990/.test(d)) return null;   // 060・0990 などは区切りが特殊なので触らない
    for(var k=5;k>=1;k--){ var L=MAP[d.slice(1,1+k)]; if(L){ return d.slice(0,L)+'-'+d.slice(L,6)+'-'+d.slice(6); } }
    return null;
  }
  window._ofTelFmt=telFmt;
  function isTel(el){
    if(!el || !el.id || el.type==='checkbox' || el.type==='hidden') return false;
    if(/tel/i.test(el.id) && !/hotel|intel/i.test(el.id)) return true;
    var lb=el.closest && el.closest('.fg') && el.closest('.fg').querySelector('label');
    return !!(lb && /電話|ＴＥＬ|TEL|連絡先/.test(lb.textContent||''));
  }
  function fixOne(el){
    var f=telFmt(el.value); if(!f || f===el.value) return false;
    el.value=f; try{ el.dispatchEvent(new Event('input',{bubbles:true})); }catch(e){}
    return true;
  }
  function fixAll(){ try{ [].slice.call(document.querySelectorAll('.fp input[id],.fp textarea[id]')).forEach(function(el){ if(isTel(el) && document.activeElement!==el) fixOne(el); }); }catch(e){} }
  window._ofTelFixAll=fixAll;
  document.addEventListener('change', function(e){ var t=e.target; if(t && t.closest && t.closest('.fp') && isTel(t)) fixOne(t); }, true);
  window.addEventListener('message', function(e){ try{ if(e.data && e.data.type==='SELECT_CASE'){ [3000,7000,12000].forEach(function(ms){ setTimeout(fixAll, ms); }); } }catch(_e){} });
  window.addEventListener('load', function(){ setTimeout(fixAll, 4000); });

  // ② 1-17号の住所
  if(/(^|\/)1_17(_[a-z]+)?\.html/.test(location.pathname)){
    var st=document.createElement('style'); st.id='_of17Addr';
    var _sel=['es_coAddress','es_soAddress','es_soOfficeAddress'];
    st.textContent=_sel.map(function(k){ return 'html body #pageArea span.f[data-bind="'+k+'"]'; }).join(',')+'{display:block !important;}'
      +_sel.map(function(k){ return 'html body #pageArea span.f[data-bind="'+k+'"] > br:first-child'; }).join(',')+'{display:none !important;}';
    (document.head||document.documentElement).appendChild(st);
  }
})();


/* ============================================================
   ver.20261130.01: 手入力が多い所を、選べる・自動に（直近30日のDB保存で手で直した回数が多かった所）
   1-6号
   ・定例休日：案シスの「毎週日・祝日」を「毎週日曜日、日本の国民の祝日」の形にそろえる（決まった形のときだけ。手で書いた文は触らない）
   ・定例休日／定例日その他／非定例日その他／変形労働の単位／手当の名前・金額：欄の右の［▾］から選べる（手でも書ける）
   ・1日の所定労働時間の「分」が0なら空欄に
   ・食費・光熱費：欄の右の［▾］から「0」などを選べる（自動では入れない。実費は欄の下のチェック）
   1-17号
   ・同居人数が空なら「1」（黄色）。全角の数字は半角に
   自動で入れた値は、案件を開いたときに入る。手で変えた欄は変えない
   ============================================================ */
(function(){
  if(window.__ofPick01) return; window.__ofPick01=true;
  var PATH=location.pathname, IS16=/(^|\/)1_6(_[a-z]+)?\.html/.test(PATH), IS17=/(^|\/)1_17(_[a-z]+)?\.html/.test(PATH);
  if(!IS16 && !IS17) return;
  var touched={};
  document.addEventListener('input', function(e){ if(e.isTrusted && e.target && e.target.id) touched[e.target.id]=true; }, true);
  window.addEventListener('message', function(e){ try{ if(e.data && e.data.type==='SELECT_CASE'){ touched={}; [2500,5000,9000].forEach(function(ms){ setTimeout(run, ms); }); } }catch(_e){} });
  function $(id){ return document.getElementById(id); }
  function rerender(){ try{ if(typeof p==='function') p(); }catch(e){} }
  function setAuto(el, val, why){
    el.value=val; el.dataset.autofill='1'; el.dataset.autoval=val; el.style.background='#fef9c3'; el.title=why||'自動で入れました';
    try{ el.dispatchEvent(new Event('input',{bubbles:true})); }catch(e){}
  }
  // 定例休日の書き方
  function normHol(s){
    var t=String(s||'').trim(); if(!t) return null;
    var m=t.match(/^(毎週)?([月火水木金土日](?:・[月火水木金土日])*)?(?:・)?(祝日)?$/);
    if(!m || (!m[2] && !m[3])) return null;
    var parts=[]; if(m[2]) parts.push('毎週'+m[2].split('・').map(function(d){ return d+'曜日'; }).join('・')); if(m[3]) parts.push('日本の国民の祝日');
    var r=parts.join('、'); return r===t?null:r;
  }
  function run(){
    try{
      var ch=false;
      if(IS16){
        var fd=$('es_fixedDay1'); if(fd && !touched.es_fixedDay1){ var n=normHol(fd.value); if(n){ fd.value=n; try{ fd.dispatchEvent(new Event('input',{bubbles:true})); }catch(e){} ch=true; } }
        /* ver.20261203.10: 「1日(分)」の 0／00 を空欄にする処理はやめた（11/30〜12/2 に手で「00」を入れ直した保存が57回あったため。00 はそのまま印字する） */
      }
      if(IS17){
        var co=$('es_cohabitants'); if(co && !touched.es_cohabitants){
          var v=String(co.value||'').trim(), z=v.replace(/[０-９]/g,function(c){ return String.fromCharCode(c.charCodeAt(0)-0xFEE0); });
          if(!v){ setAuto(co,'1','空だったので「1」（本人1人）を入れました。同居する人がいれば直してください'); ch=true; }
          else if(z!==v){ co.value=z; try{ co.dispatchEvent(new Event('input',{bubbles:true})); }catch(e){} ch=true; }
        }
      }
      if(ch) rerender();
      addPickers();
    }catch(e){ console.warn('[pick01]', e); }
  }
  // ［▾］選ぶボタン
  var OPTS16={
    es_fixedDay1:['毎週日曜日、日本の国民の祝日','毎週日曜日','毎週土曜日・日曜日、日本の国民の祝日','毎週土曜日・日曜日','日本の国民の祝日'],
    es_holidayOther:['会社カレンダーによる','シフト制による','GW・夏季・年末年始','夏季・年末年始','年末年始'],
    es_otherHolidays:['会社カレンダーによる','シフト制による','GW・夏季・年末年始','夏季・年末年始','年末年始'],
    es_flexUnit:['1ヶ月','1年','1週間']
  };
  var ALLOW_N=['通勤','住宅','家賃','処遇改善','資格','現場','地域','食事','皆勤','夜勤','役職','調整','出張'], ALLOW_A=['実費','3,000','5,000','10,000','20,000'];
  for(var i=1;i<=6;i++){ OPTS16['es_a'+i+'Name']=ALLOW_N; OPTS16['es_a'+i+'Amt']=ALLOW_A; }
  OPTS16.es_deductFood=['0','10,000','20,000']; OPTS16.es_deductUtility=['0','5,000','10,000'];   // 自動で0は入れない（引くのに金額が空のままだと気づけなくなるため）。選べるだけ。実費は欄の下のチェックで
  var css=document.createElement('style'); css.id='_ofPickCss';
  css.textContent='@media print{.of-pk,.of-pkpop{display:none!important}}'
    +'.of-pkw{position:relative;display:flex;gap:3px;align-items:stretch;}'
    +'.of-pkw > input{flex:1;min-width:0;}'
    +'.of-pk{flex:none;width:24px;border:1px solid #cbd5e1;border-radius:5px;background:#f1f5f9;color:#334155;font-size:11px;cursor:pointer;padding:0;}'
    +'.of-pk:hover{background:#e2e8f0;}'
    +'.of-pkpop{position:absolute;right:0;top:100%;z-index:60;margin-top:3px;min-width:100%;max-width:300px;background:#fff;border:1px solid #cbd5e1;border-radius:7px;box-shadow:0 8px 24px rgba(15,23,42,.18);padding:4px;font-family:sans-serif;}'
    +'.of-pkpop button{display:block;width:100%;text-align:left;border:0;background:none;padding:6px 8px;font-size:12px;color:#0f172a;border-radius:5px;cursor:pointer;white-space:normal;}'
    +'.of-pkpop button:hover{background:#eff6ff;}'
    +'.of-pkpop .of-pkh{font-size:10px;color:#64748b;padding:3px 8px 4px;}';
  (document.head||document.documentElement).appendChild(css);
  function closeAll(){ [].slice.call(document.querySelectorAll('.of-pkpop')).forEach(function(x){ x.remove(); }); }
  document.addEventListener('click', function(e){ if(!(e.target.closest && e.target.closest('.of-pkpop,.of-pk'))) closeAll(); }, true);
  function addPickers(){
    if(!IS16) return;
    Object.keys(OPTS16).forEach(function(id){
      var el=$(id); if(!el || el.dataset.ofPick) return; el.dataset.ofPick='1';
      var w=document.createElement('div'); w.className='of-pkw'; el.parentNode.insertBefore(w, el); w.appendChild(el);
      var b=document.createElement('button'); b.type='button'; b.className='of-pk'; b.textContent='▾'; b.title='よく使う書き方から選ぶ（手で書いてもOK）'; w.appendChild(b);
      b.addEventListener('click', function(e){
        e.preventDefault(); var open=w.querySelector('.of-pkpop'); closeAll(); if(open) return;
        var pop=document.createElement('div'); pop.className='of-pkpop';
        pop.innerHTML='<div class="of-pkh">選ぶと欄に入ります（あとで手で直せます）</div>';
        OPTS16[id].forEach(function(o){ var x=document.createElement('button'); x.type='button'; x.textContent=o;
          x.addEventListener('click', function(ev){ ev.preventDefault(); el.value=o; touched[id]=true; el.style.background=''; delete el.dataset.autofill;
            try{ el.dispatchEvent(new Event('input',{bubbles:true})); }catch(_e){} if(typeof window._ofMarkDirty==='function') window._ofMarkDirty(el); rerender(); closeAll(); el.focus(); });
          pop.appendChild(x); });
        w.appendChild(pop);
      });
    });
  }
  if(document.readyState==='loading') document.addEventListener('DOMContentLoaded', function(){ setTimeout(addPickers, 800); }); else setTimeout(addPickers, 800);
  window.addEventListener('load', function(){ setTimeout(addPickers, 1500); });
  window._ofPickRun=run;   // 試験用
})();


/* ============================================================
   ver.20261204.10: 全書類の左の入力欄と右の書類に「メモ」を出す（__ofSide）
     ⚠ 確認 … 日付の誤り・期限切れ・18歳未満・桁数（法人番号のチェック数字など）・電話番号・郵便番号。
              1-6号はさらに最低賃金・休憩・週40時間・年休・年間日数・控除や手取りの合計（印刷前チェックと同じ計算）。直せるものは［直す］
     📝 ヒアリング … 企業ヒアリング（co_<会社ID>）と申請人ヒアリング（案件ID）の答え。今の値と違えば［この値にする］、空欄なら［入れる］
     🔗 O-Link … 登録支援機関が O-Link で入れた情報（support_org の回答）。名称・登録番号・代表者・電話・住所・支援責任者など。1-17号は O-Link の回答から入れた支援の実施予定にも印
     🧮 自動計算 … 1-6号の支払概算総額・控除・手取り・税金・社保・雇用保険・換算時給・換算月給の式と数字。手で変えた欄は［自動計算に戻す］
     🤖 自動で入れた値 … 画面が自動で入れた欄（理由つき）
     ✋ 手入力 … この画面で手で入れた欄（案件を開き直すと消える）
   左の上に件数のバー（押すとその欄へ移動）。右の書類には重ねた透明な層に枠と印（書類のHTMLには何も足さない）。
   値を勝手に変えることはしない（ボタンを押したときだけ）。印刷には出ない
   ============================================================ */
(function(){
  if(window.__ofSide) return; window.__ofSide=true;
  if(/(^|\/)(index|sign|customer_flow)\.html/.test(location.pathname)) return;
  var IS16=/(^|\/)1_6(_[a-z]+)?\.html/.test(location.pathname);
  function $(id){ return document.getElementById(id); }
  function V(id){ var e=$(id); return e?String(e.value==null?'':e.value).trim():''; }
  function N(id){ var t=V(id).normalize('NFKC').replace(/[^0-9.\-]/g,''); var n=parseFloat(t); return isFinite(n)?n:0; }
  function esc(s){ return String(s==null?'':s).replace(/[&<>"']/g,function(c){return {'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c];}); }
  function yen(n){ return Math.round(n).toLocaleString('ja-JP')+'円'; }
  function nz(s){ return String(s==null?'':s).normalize('NFKC').replace(/[\s　]/g,'').replace(/[〜～~]/g,'～'); }
  function lbl(id){ var e=$(id), g=e&&e.closest('.fg'), l=g&&g.querySelector('label'); if(!l){ var pv=null; try{ Object.keys(PROV).forEach(function(k){ if(PROV[k][0]===id || PROV[k][1]===id) pv=PROV[k][2]; }); }catch(_e){} return pv || (e && (e.getAttribute('data-label')||'').slice(0,40)) || id; } var t=''; l.childNodes.forEach(function(n){ if(n.nodeType===3) t+=n.nodeValue; else if(n.nodeType===1 && !/fid|of16/.test(n.className||'') && n.tagName!=='BUTTON') t+=n.textContent; }); return t.replace(/[●\s]+$/,'').replace(/\s+/g,' ').trim()||id; }
  function jippi(id){ var e=$(id), j=$(id+'Jippi'), es=$(id+'Est'); return !!(j&&j.checked) || /実\s*費/.test((e&&e.value)||'') || /実\s*費/.test((es&&es.value)||''); }
  function isTr(id){ return /En$|_en$/.test(id) || /（(ID|EN|英語|翻訳|DB訳)）|\((ID|EN)\)|ローマ字|英字|英語/.test(lbl(id)) && !/氏名（ローマ字）|氏名\(ローマ字\)/.test(lbl(id)); }

  var st=document.createElement('style');
  st.textContent=''
    +'.of16box{margin-top:3px}.of16box .of16body{display:none;flex-wrap:wrap;gap:3px;margin-top:3px}.of16box.open .of16body{display:flex}'
    +'.of16row{display:flex;flex-wrap:wrap;gap:3px;align-items:center;cursor:pointer;user-select:none}.of16row .of16tg{font-size:10px;color:#94a3b8;margin-left:2px;transition:transform .15s}.of16box.open .of16tg{transform:rotate(180deg)}'
    +'.of16ch{font-size:10.5px;line-height:17px;padding:0 7px;border-radius:999px;border:1px solid;white-space:nowrap;font-weight:700;font-family:"Hiragino Sans","Noto Sans JP","Noto Sans CJK JP","Yu Gothic UI",system-ui,sans-serif}'
    +'.of16ch.k-out{color:#991b1b;background:#fef2f2;border-color:#fecaca}.of16ch.k-warn{color:#92400e;background:#fffbeb;border-color:#fde68a}.of16ch.k-diff,.of16ch.k-odiff{color:#9a3412;background:#fff7ed;border-color:#fdba74}'
    +'.of16ch.k-hear{color:#1e40af;background:#eff6ff;border-color:#bfdbfe}.of16ch.k-ohear,.of16ch.k-oprov,.of16ch.k-osame{color:#0f766e;background:#f0fdfa;border-color:#99f6e4}.of16ch.k-same{color:#166534;background:#f0fdf4;border-color:#bbf7d0}'
    +'.of16ch.k-hand{color:#5b21b6;background:#f5f3ff;border-color:#ddd6fe}.of16ch.k-calc{color:#334155;background:#f1f5f9;border-color:#e2e8f0}.of16ch.k-auto{color:#075985;background:#f0f9ff;border-color:#bae6fd}'
    +'.of16n{flex:1 1 100%;font-size:11px;line-height:1.55;padding:3px 8px;border-radius:7px;word-break:break-word;border:1px solid transparent;font-family:"Hiragino Sans","Noto Sans JP","Noto Sans CJK JP","Yu Gothic UI","Meiryo",system-ui,sans-serif}'
    +'.of16n.pill{flex:0 0 auto;padding:0 7px;border-radius:999px;font-size:10.5px;line-height:18px}'
    +'.of16n.calc{background:#f1f5f9;color:#334155;border-color:#e2e8f0}.of16n.hand{background:#f5f3ff;color:#5b21b6;border-color:#ddd6fe}.of16n.auto{background:#f0f9ff;color:#075985;border-color:#bae6fd}'
    +'.of16n.hear{background:#eff6ff;color:#1e40af;border-color:#bfdbfe}.of16n.hear.same{background:#f0fdf4;color:#166534;border-color:#bbf7d0}.of16n.hear.diff{background:#fff7ed;color:#9a3412;border-color:#fed7aa}'
    +'.of16n.warn{background:#fffbeb;color:#92400e;border-color:#fde68a}.of16n.out{background:#fef2f2;color:#991b1b;border-color:#fecaca}'
    +'.of16n.ol{background:#f0fdfa;color:#115e59;border-color:#99f6e4}.of16n.ol.same{background:#f0fdfa;color:#0f766e;border-color:#99f6e4}.of16n.ol.diff{background:#fff7ed;color:#9a3412;border-color:#fdba74}'
    +'.of16n b{font-weight:800}.of16n .of16why{display:block;color:inherit;opacity:.8;font-size:10.5px}.of16n .of16fix{display:block;margin-top:2px;font-weight:600}'
    +'.of16n button{font-size:10.5px;line-height:17px;padding:0 9px;margin-left:6px;border-radius:999px;border:1px solid currentColor;background:#fff;color:inherit;cursor:pointer;font-weight:800;vertical-align:baseline}'
    +'.of16n button:hover{background:currentColor}.of16n button:hover span{color:#fff}'
    +'.of16flash{animation:of16fl 1.4s ease-out 1}@keyframes of16fl{0%{box-shadow:0 0 0 4px rgba(37,99,235,.55)}100%{box-shadow:0 0 0 0 rgba(37,99,235,0)}}'
    +'.of16sum{display:flex;flex-wrap:wrap;align-items:center;gap:4px;margin-top:5px;font-family:system-ui,sans-serif}'
    +'.of16sum .of16c,#_fpOrg .of16sum .of16c{font-size:11px!important;font-weight:800!important;border-radius:999px!important;padding:1px 9px!important;border:1px solid!important;cursor:pointer;line-height:18px!important;min-height:0!important;height:auto!important}'
    +'.of16sum .of16c[data-k="out"]{color:#b91c1c!important;border-color:#fca5a5!important;background:#fef2f2!important}.of16sum .of16c[data-k="warn"]{color:#b45309!important;border-color:#fcd34d!important;background:#fffbeb!important}'
    +'.of16sum .of16c[data-k="diff"]{color:#c2410c!important;border-color:#fdba74!important;background:#fff7ed!important}.of16sum .of16c[data-k="hand"]{color:#6d28d9!important;border-color:#c4b5fd!important;background:#f5f3ff!important}'
    +'.of16sum .of16c[data-k="hear"]{color:#1d4ed8!important;border-color:#93c5fd!important;background:#eff6ff!important}'
    +'.of16sum .of16c[data-k="odiff"]{color:#c2410c!important;border-color:#fdba74!important;background:#fff7ed!important}.of16sum .of16c[data-k="ohear"],.of16sum .of16c[data-k="oprov"]{color:#0f766e!important;border-color:#5eead4!important;background:#f0fdfa!important}'
    +'.of16sum .of16t,#_fpOrg .of16sum .of16t{margin-left:auto;font-size:10.5px!important;color:#475569!important;background:#fff!important;border:1px solid #cbd5e1!important;border-radius:6px!important;padding:0 7px!important;cursor:pointer;line-height:18px!important;min-height:0!important;height:auto!important}'
    +'.of16sum .of16ok{font-size:11px;color:#15803d;font-weight:700}'
    +'@media print{.of16box,.of16sum,#of16layer,#of16pop,#of16nav,#of16leg,.of16pg{display:none!important}}';
  (document.head||document.documentElement).appendChild(st);

  /* ---------- ✋ この画面で手で入れた欄 ---------- */
  var hand={};
  function mark(e){ var t=e.target; if(e.isTrusted && t && t.id && t.closest && t.closest('.fp') && !/^(caseSelect|_fpOrg)/.test(t.id) && t.type!=='checkbox' && t.type!=='radio') hand[t.id]=true; }
  document.addEventListener('input', mark, true); document.addEventListener('change', mark, true);
  window.addEventListener('message', function(e){ try{ if(e.data && e.data.type==='SELECT_CASE'){ hand={}; HKEY=null; setTimeout(loadHear, 2500); } }catch(_e){} });

  /* ---------- 🧮 自動計算の式（1-6号） ---------- */
  var PAYN=[['es_salaryMonthly','基本給']].concat([1,2,3,4,5,6].map(function(i){ return ['es_a'+i+'Amt', null, 'es_a'+i+'Name']; })).concat([['es_fixedOTAmount',null,'es_fixedOTName']]);
  var DEDN=[['es_deductTax','税金'],['es_deductSocialIns','社会保険料'],['es_deductEmpIns','雇用保険料'],['es_deductFood','食費'],['es_deductHousing','居住費'],['es_deductUtility','水道光熱費'],
            ['es_deductOther1Amount',null,'es_deductOther1Name'],['es_deductOther2Amount',null,'es_deductOther2Name'],['es_deductOther3Amount',null,'es_deductOther3Name'],['es_deductOther4Amount',null,'es_deductOther4Name']];
  function nm(x){ return x[1] || V(x[2]) || lbl(x[0]); }
  function calcNotes(R){
    if(!IS16) return;
    var pay=0, pp=[];
    PAYN.forEach(function(x){ var n=N(x[0]); if(!n) return; if(window._ofAllowUnit && window._ofAllowUnit(x[0])) return; if(x[0]==='es_fixedOTAmount' && !V('es_fixedOTName')) x=[x[0],'固定残業代']; pay+=n; pp.push(esc(nm(x))+' '+n.toLocaleString('ja-JP')); });
    if(!N('es_salaryMonthly') && N('es_calcMonthly')){ pay+=N('es_calcMonthly'); pp.unshift('換算月給 '+N('es_calcMonthly').toLocaleString('ja-JP')); }
    var ded=0, dp=[], jp=[];
    DEDN.forEach(function(x){ var n=N(x[0]); if(!n) return; if(jippi(x[0])){ jp.push(esc(nm(x))); return; } ded+=n; dp.push(esc(nm(x))+' '+n.toLocaleString('ja-JP')); });
    function totalNote(id, val, formula){
      var e=$(id); if(!e || !formula) return;
      var cur=N(id), man=e.dataset.manual==='1' && V(id)!=='' && Math.round(cur)!==Math.round(val);
      R.push([id, man ? 'hand' : 'calc', man ? '✋ <b>手入力</b>：計算では <b>'+yen(val)+'</b><span class="of16why">'+formula+'</span><span class="of16fix"><button data-of16act="retotal" data-id="'+id+'"><span>自動計算に戻す</span></button></span>'
                      : '🧮 <b>自動計算</b> ＝ <b>'+yen(val)+'</b><span class="of16why">'+formula+'</span>']);
    }
    if(pp.length) totalNote('es_salaryTotal', pay, pp.join(' ＋ '));
    if(dp.length) totalNote('es_deductTotal', ded, dp.join(' ＋ ')+(jp.length?'（実費の'+jp.join('・')+'は入れない）':''));
    if(pp.length && (dp.length||N('es_deductTotal'))){ var dt=dp.length?ded:N('es_deductTotal'); totalNote('es_netPay', pay-dt, '支払概算 '+pay.toLocaleString('ja-JP')+' − 控除 '+dt.toLocaleString('ja-JP')); }
    var r=null; try{ r=(typeof window._p16TaxCompute==='function') ? window._p16TaxCompute() : null; }catch(e){}
    if(r && r.ok && r.gross && r.values){
      [['es_deductTax','deductTax','所得税＋住民税'],['es_deductSocialIns','deductSocial','健康保険＋厚生年金（介護保険は40歳以上）'],['es_deductEmpIns','deductEmployment','雇用保険']].forEach(function(x){
        var e=$(x[0]); if(!e || r.values[x[1]]==null) return;
        if(/^(不要|-)$/.test(V(x[0]+'Est')) || (x[0]==='es_deductSocialIns' && ($('es_deductSocialInsNone')||{}).checked)) return;
        var c=Math.round(+r.values[x[1]]||0), cur=N(x[0]), base='月の総支給 '+yen(r.gross)+' から'+x[2];
        if(e.dataset.taxAuto!=='1' && V(x[0])!=='' && cur!==c) R.push([x[0], 'hand', '✋ <b>手入力</b>：計算では <b>'+yen(c)+'</b><span class="of16why">'+base+'</span><span class="of16fix"><button data-of16act="retax" data-id="'+x[0]+'"><span>自動計算に戻す</span></button></span>']);
        else R.push([x[0], 'calc', '🧮 <b>自動計算</b> ＝ <b>'+yen(c)+'</b><span class="of16why">'+base+'</span>']);
      });
    }
    try{
      var A=(typeof _p16AvgMonthHours==='function') ? _p16AvgMonthHours() : {h:0}, mh=A.h, hv=(typeof _p16CalcHourlyValue==='function') ? _p16CalcHourlyValue() : 0;
      if($('es_calcHourly') && hv && mh){
        var ai=[], an=0; for(var i=1;i<=6;i++){ var a=N('es_a'+i+'Amt'); if(a && (typeof _p16AllowIn!=='function' || _p16AllowIn(i))){ an+=a; ai.push(esc(V('es_a'+i+'Name')||('手当'+i))); } }
        var bs=N('es_salaryMonthly'), f='';
        if(bs) f='（月給 '+bs.toLocaleString('ja-JP')+(an?' ＋ '+ai.join('・')+' '+an.toLocaleString('ja-JP'):'')+'）÷ 1か月平均 '+(Math.round(mh*100)/100)+'時間'+(A.year?'（年間 '+(Math.round(A.year*10)/10)+'時間÷12）':'')+'・1円未満切り捨て';
        else if(N('es_salaryDaily')) f='日給 '+N('es_salaryDaily').toLocaleString('ja-JP')+' ÷ 1日の所定労働時間'+(an?' ＋ 手当 '+an.toLocaleString('ja-JP')+' ÷ 1か月平均 '+(Math.round(mh*100)/100)+'時間':'');
        if(f){ var hc=N('es_calcHourly');
          R.push(['es_calcHourly', (V('es_calcHourly')!=='' && Math.abs(hc-hv)>=1) ? 'hand' : 'calc', (V('es_calcHourly')!=='' && Math.abs(hc-hv)>=1) ? '✋ 計算では <b>'+yen(hv)+'</b><span class="of16why">'+f+'</span><span class="of16fix"><button data-of16act="sethourly"><span>計算の値にする</span></button></span>'
            : '🧮 <b>自動計算</b> ＝ <b>'+yen(hv)+'</b><span class="of16why">'+f+'</span>']); }
      }
    }catch(e){}
    if($('es_calcMonthly') && !N('es_salaryMonthly')){
      var yh=N('es_yearlyH')+N('es_yearlyMin')/60, yd=N('es_yearlyDays'), cf='', cv=0;
      if(N('es_salaryHourly') && yh){ cv=N('es_salaryHourly')*yh/12; cf='時給 '+N('es_salaryHourly').toLocaleString('ja-JP')+' × 年間 '+(Math.round(yh*10)/10)+'時間 ÷ 12'; }
      else if(N('es_salaryDaily') && yd){ cv=N('es_salaryDaily')*yd/12; cf='日給 '+N('es_salaryDaily').toLocaleString('ja-JP')+' × 年間 '+yd+'日 ÷ 12'; }
      if(cf) R.push(['es_calcMonthly', 'calc', '🧮 <b>自動計算</b> ＝ <b>'+yen(cv)+'</b><span class="of16why">'+cf+'</span>']);
    }
  }

  /* ---------- 📝 ヒアリングの答え（企業・申請人） ---------- */
  var HC=null, HP=null, HO=null, HD={}, HKEY=null;   // HO: 登録支援機関が O-Link で入れた回答
  // [出どころ c=企業／p=申請人, キー, 欄, 形, 欄の名前の条件]
  var HM=[['c','startTime',['es_startTime'],'time'],['c','endTime',['es_endTime'],'time'],['c','breakTime',['es_breakTime'],'num'],
    ['c','dailyHours',['es_dailyHours','es_dailyMins'],'hm'],['c','weeklyH',['es_weeklyH','es_weeklyMin'],'hm'],['c','monthlyH',['es_monthlyH','es_monthlyMin'],'hm'],['c','yearlyH',['es_yearlyH','es_yearlyMin'],'hm'],
    ['c','weeklyDays',['es_weeklyDays'],'num'],['c','monthlyDays',['es_monthlyDays'],'text'],['c','yearlyDays',['es_yearlyDays'],'num'],['c','annualHolidays',['es_annualHolidays'],'num'],
    ['c','nonRegWeeklyDays',['es_nonRegWeeklyDays'],'num'],['c','nonRegMonthlyDays',['es_nonRegMonthlyDays'],'num'],['c','fixedHoliday',['es_fixedDay1'],'days'],
    ['c','payCutoffDay',['es_payCutoff'],'digits'],['c','payDay',['es_payDay'],'digits'],
    ['c','flexFlg',['es_flexFlg'],'sel'],['c','flexType',['es_flexUnit'],'text'],['c','shiftFlg',['es_shiftFlg'],'sel'],
    ['c','bonus',['es_bonus'],'sel'],['c','bonusCond',['es_bonusCondition'],'text'],['c','retirement',['es_retirement'],'sel'],['c','retirementDetail',['es_retirementDetail'],'text'],
    ['c','salaryRaiseCond',['es_raiseCondition'],'text'],['c','resignNoticeDays',['es_resignNoticeDays'],'num'],
    ['c','fixedOTName',['es_fixedOTName'],'text'],['c','fixedOTAmount',['es_fixedOTAmount'],'num'],['c','fixedOTHours',['es_fixedOTHours'],'num'],
    ['c','deductTax',['es_deductTax'],'num'],['c','deductSocial',['es_deductSocialIns'],'num'],['c','deductEmployment',['es_deductEmpIns'],'num'],
    ['c','deductFood',['es_deductFood'],'num'],['c','deductHousing',['es_deductHousing'],'num'],['c','deductUtility',['es_deductUtility'],'num'],
    ['c','deductOther1Name',['es_deductOther1Name'],'text'],['c','deductOther1Amount',['es_deductOther1Amount'],'num'],['c','deductOther2Name',['es_deductOther2Name'],'text'],['c','deductOther2Amount',['es_deductOther2Amount'],'num'],
    ['c','contractStart',['es_contractStartY','es_contractStartM','es_contractStartD'],'date'],['c','contractEnd',['es_contractEndY','es_contractEndM','es_contractEndD'],'date'],
    ['c','officeName',['es_officeName'],'text'],['c','officeAddress',['es_officeAddress'],'text'],['c','officeTel',['es_officeTel'],'tel'],
    ['c','consultDept',['es_contactDept'],'text'],['c','consultName',['es_contactPerson'],'text'],['c','consultTel',['es_contactTel'],'tel'],
    ['c','diffContactDept',['es_diffContactDept'],'text'],['c','diffContactPerson',['es_diffContactPerson'],'text'],['c','diffContactTel',['es_diffContactTel'],'tel'],
    // 所属機関（会社）
    ['c','name',['es_orgName'],'text'],['c','name',['f_coName'],'text',/名称/],['c','name',['f_company'],'text',/所属機関/],
    ['c','repName',['es_repName'],'text'],['c','repName',['f_coRep','f_rep'],'text',/代表者/],['c','repTitle',['es_repTitle'],'text'],
    ['c','tel',['es_orgTel'],'tel'],['c','tel',['f_coTel'],'tel',/電話/],
    ['c','corpNo',['f_coCorp'],'digits',/法人番号/],['c','corpNo',['f_corpNo'],'digits',/法人番号/],['c','corpNo',['f_coLicense'],'digits',/法人番号/],
    ['c','empInsNo',['f_coEi'],'digits',/雇用保険/],['c','capital',['f_capital'],'num',/資本金/],['c','annualSales',['f_sales'],'num',/売上/],
    ['c','employees',['f_staff'],'num',/常勤/],['c','foreignEmployees',['f_staffFr'],'num',/外国人/],
    // 申請人
    ['p','applicantNameEn',['f_applicant'],'name',/氏名|applicant/],['p','applicantNameEn',['f_name'],'name',/ローマ字|申請人/],['p','applicantNameEn',['es_applicantNameEn'],'name'],
    ['p','birthdate',['f_birthdate'],'dstr',/生年月日/],['p','birthdate',['f_birthDate'],'dstr',/^生年月日/],['p','birthdate',['f_birthY','f_birthM','f_birthD'],'date',/生年月日|birth/],['p','birthdate',['f_bYear','f_bMonth','f_bDay'],'date',/生年月日/],
    ['p','nationality',['f_nationality'],'text',/国籍/],['p','gender',['f_gender'],'gender',/性別/],
    ['p','passport',['f_passport'],'text',/番号|旅券/],['p','passportExpiry',['f_passExpY','f_passExpM','f_passExpD'],'date',/有効期限/],['p','passportExpiry',['f_passExp'],'dstr',/有効期限/],
    ['p','residenceCard',['f_card'],'text',/在留カード/],['p','residenceCard',['f_cardNo'],'text',/在留カード/],
    ['p','birthPlace',['f_birthPlace'],'text',/出生地/],['p','address',['f_address'],'text',/住居地/],
    // 登録支援機関（O-Link の回答）
    ['o','name',['es_soName'],'text'],['o','name',['f_roName'],'text',/名称/],['o','name',['f_soName'],'text',/名称|登録支援機関/],['o','name',['f_supName'],'text',/名称/],['o','nameKana',['es_soNameKana'],'text'],
    ['o','regNo',['es_soRegNo'],'text'],['o','regNo',['f_roRegNo'],'text',/登録番号/],['o','regNo',['f_soNo'],'text',/登録番号/],
    ['o','regDate',['es_soRegY','es_soRegM','es_soRegD'],'date'],['o','regDate',['f_roRegY','f_roRegM','f_roRegD'],'date',/登録年月日/],
    ['o','corpNo',['f_roCorp'],'digits',/法人番号/],['o','empInsNo',['f_roEi'],'digits',/雇用保険/],
    ['o','repName',['es_soRepName'],'text'],['o','repName',['f_roRep'],'text',/代表者/],['o','repName',['f_soRep'],'text',/代表者/],['o','repName',['f_supRep'],'text',/代表者/],['o','repNameKana',['es_soRepKana'],'text'],
    ['o','tel',['es_soTel'],'tel'],['o','tel',['f_roTel'],'tel',/電話/],['o','tel',['f_soTel'],'tel',/電話/],['o','tel',['f_supTel'],'tel',/電話/],['o','zip',['es_soZip'],'digits'],
    ['o','_addr',['es_soAddress'],'addr'],['o','_addr',['f_roAddr'],'addr',/住所/],['o','_addr',['f_soAddr'],'addr',/住所/],['o','_addr',['f_supAddr'],'addr',/所在地/],
    ['o','supportManagerName',['es_soMgr'],'text'],['o','supportManagerName',['f_roSm'],'text',/支援責任者/],['o','supportManagerKana',['es_soMgrKana'],'text'],['o','supportManagerTitle',['es_soMgrTitle'],'text'],
    ['o','supportStaffCount',['es_soSupportStaffCount'],'num'],['o','supporterCount',['es_soSupporterCount'],'num']];
  [1,2,3,4,5,6].forEach(function(i){ HM.push(['c','allowance'+i+'Name',['es_a'+i+'Name'],'text'],['c','allowance'+i+'Amount',['es_a'+i+'Amt'],'num'],['c','allowance'+i+'Cond',['es_a'+i+'Calc'],'text']); });
  [1,2,3,4,5,6,7,8,9,10,11,12,13].forEach(function(i){ HM.push(['c','shift'+i+'Start',['es_shift'+i+'Start'],'time'],['c','shift'+i+'End',['es_shift'+i+'End'],'time']); });
  var DAYS=[['Mon','月'],['Tue','火'],['Wed','水'],['Thu','木'],['Fri','金'],['Sat','土'],['Sun','日']];
  function src(m){ return m[0]==='p'?HP:m[0]==='o'?HO:HC; }
  function hearVal(m){
    var H=src(m); if(!H) return null; var k=m[1];
    if(k==='fixedHoliday'){ var d=DAYS.filter(function(x){ return /休/.test(H['fixedHoliday'+x[0]]||''); }).map(function(x){ return x[1]+'曜日'; }); var hol=/休/.test(H.fixedHolidayHol||'');
      if(!d.length && !hol) return null; return (d.length?'毎週'+d.join('・'):'')+(hol?(d.length?'、':'')+'日本の国民の祝日':''); }
    if(k==='_addr'){ var ad=[H.pref,H.city,H.addressDetail].map(function(x){ return String(x||'').trim(); }).join(''); return ad||null; }
    var v=H[k]; if(v==null) return null; v=String(v).trim(); if(v==='' || /^(なし|無し|-|ー)$/.test(v) && /residenceCard|address/.test(k)) return null; return v;
  }
  function minOf(s){ var m=nz(s).match(/^(\d{1,2})[:：時](\d{0,2})/); return m?(+m[1])*60+(+(m[2]||0)):null; }
  function hmOf(v){ var d=parseFloat(nz(v)); if(!isFinite(d)) return null; var h=Math.floor(d+1e-9), mi=Math.round((d-h)*60); if(mi===60){h++;mi=0;} return [h,mi]; }
  function dateOf(v){ var t=nz(v), m=t.match(/^(\d{4})\D(\d{1,2})\D(\d{1,2})/); if(m) return [+m[1],+m[2],+m[3]]; m=t.match(/^(\d{4})(\d{2})(\d{2})$/); return m?[+m[1],+m[2],+m[3]]:null; }
  function gOf(s){ s=nz(s).toLowerCase(); return /^(男|male|m|nam|laki)/.test(s)?'男':/^(女|female|f|nữ|nu|perempuan)/.test(s)?'女':s; }
  function show(m,v){ var t=m[3]; if(t==='hm'){ var x=hmOf(v); return x?x[0]+'時間'+(x[1]?x[1]+'分':''):v; } if(t==='date'||t==='dstr'){ var d=dateOf(v); return d?d[0]+'年'+d[1]+'月'+d[2]+'日':v; } if(t==='num'&&/^\d+$/.test(nz(v))&&nz(v).length>=4) return Number(nz(v)).toLocaleString('ja-JP'); return v; }
  function same(m,v){
    var f=m[2], t=m[3];
    if(t==='num'){ var a=parseFloat(nz(v).replace(/[^0-9.\-]/g,'')); return isFinite(a) && a===N(f[0]); }
    if(t==='digits'||t==='tel'){ return nz(v).replace(/\D/g,'')===nz(V(f[0])).replace(/\D/g,''); }
    if(t==='time'){ var x=minOf(v); return x!=null && x===minOf(V(f[0])); }
    if(t==='hm'){ var h=hmOf(v); return !!h && h[0]===N(f[0]) && h[1]===N(f[1]); }
    if(t==='date'){ var d=dateOf(v); return !!d && d[0]===N(f[0]) && d[1]===N(f[1]) && d[2]===N(f[2]); }
    if(t==='dstr'){ var d1=dateOf(v), d2=dateOf(V(f[0]).replace(/[年月]/g,'-').replace(/日/,'')); return !!d1 && !!d2 && d1.join()===d2.join(); }
    if(t==='days'){ var ch=function(s){ return (nz(s).match(/[月火水木金土日祝]/g)||[]).sort().join(''); }; return ch(v)===ch(V(f[0])); }
    if(t==='gender') return gOf(v)===gOf(V(f[0]));
    if(t==='addr'){ var a1=nz(v).replace(/[－‐ー−-]/g,'-'), a2=nz(V(f[0])).replace(/[－‐ー−-]/g,'-').replace(/^〒?\d{3}-?\d{4}/,''); return !!a2 && (a1.indexOf(a2)>=0 || a2.indexOf(a1)>=0); }
    if(t==='name') return nz(v).toUpperCase().replace(/[,.・]/g,'')===nz(V(f[0])).toUpperCase().replace(/[,.・]/g,'');
    return nz(v)===nz(V(f[0]));
  }
  function optFor(sel, v){ if(!sel || !sel.options) return null; var w=nz(v); for(var i=0;i<sel.options.length;i++){ var o=sel.options[i]; if(nz(o.value)===w || nz(o.text)===w) return o.value; } return null; }
  function canSet(m,v){ var f=m[2]; if(!f.every(function(id){ var e=$(id); return e && !e.readOnly && !e.disabled; })) return false; if($(f[0]).tagName==='SELECT') return optFor($(f[0]), m[3]==='gender'?gOf(v):v)!=null; if(m[3]==='hm') return !!hmOf(v); if(m[3]==='date') return !!dateOf(v); return true; }
  function valsFor(m,v){
    var t=m[3], e=$(m[2][0]);
    if(e && e.tagName==='SELECT') return [optFor(e, t==='gender'?gOf(v):v)];
    if(t==='hm'){ var x=hmOf(v); return [String(x[0]), x[1]?String(x[1]):'00']; }
    if(t==='date'){ return dateOf(v).map(String); }
    if(t==='dstr'){ var d=dateOf(v); return [d?d[0]+'年'+d[1]+'月'+d[2]+'日':v]; }
    if(t==='time'){ var mi=minOf(v); return [mi==null ? nz(v) : (('0'+Math.floor(mi/60)).slice(-2)+':'+('0'+(mi%60)).slice(-2))]; }
    if(t==='gender') return [gOf(v)];
    if(t==='num' && /^\d+(\.\d+)?$/.test(nz(v).replace(/,/g,''))) { var n=nz(v).replace(/,/g,''); return [n.length>=4?Number(n).toLocaleString('ja-JP'):n]; }
    return [v];
  }
  function list(){
    var L=HM.slice();
    if(HC && HC.salaryMonthly){ var t=String(HC.salaryType||''); L.unshift(['c','salaryMonthly',[/時給/.test(t)?'es_salaryHourly':/日給/.test(t)?'es_salaryDaily':'es_salaryMonthly'],'num']); }
    return L;
  }
  function hearNotes(R){
    if(!HC && !HP && !HO) return;
    var done={};
    list().forEach(function(m){
      var f=m[2]; if(done[f[0]] || !$(f[0])) return;
      if(m[4] && !m[4].test(lbl(f[0]))) return;
      var v=hearVal(m); if(v==null) return; done[f[0]]=true;
      var dk=m[1]==='fixedHoliday'?'fixedHolidaySun':m[1]==='_addr'?'city':m[1], d=HD[m[0]+':'+dk]||'', when=d?(+d.slice(5,7))+'/'+(+d.slice(8,10)):'', OL=m[0]==='o', who=m[0]==='p'?'申請人ヒアリング':OL?'O-Link（登録支援機関）':'ヒアリング', ic=OL?'🔗':'📝';
      var sh=esc(show(m,v)); if(sh.length>160) sh=sh.slice(0,160)+'…';
      var empty=f.every(function(id){ return V(id)===''; });
      if(same(m,v)) R.push([f[0], OL?'osame':'same', ic+' '+who+'どおり'+(when?'（'+when+'）':''), true]);
      else R.push([f[0], OL?(empty?'ohear':'odiff'):(empty?'hear':'diff'), ic+' '+who+(when?'（'+when+'）':'')+'：<b>'+sh+'</b>'+(canSet(m,v)?'<button data-of16act="hear" data-src="'+m[0]+'" data-k="'+esc(m[1])+'" data-f="'+esc(f[0])+'"><span>'+(empty?'入れる':'この値にする')+'</span></button>':'')]);
    });
  }
  function merge(rows, tag){
    var m={};
    (rows||[]).forEach(function(r){ var o=r.response; if(typeof o==='string'){ try{ o=JSON.parse(o); }catch(e){ o={}; } } o=o||{};
      Object.keys(o).forEach(function(k){ var v=o[k]; if(typeof v!=='string' && typeof v!=='number') return; v=String(v).trim(); if(v!=='' && !(k in m)){ m[k]=v; HD[tag+':'+k]=String(r.created_at||'').slice(0,10); } }); });
    return Object.keys(m).length?m:null;
  }
  async function loadHear(){
    var info=window._lastCaseInfo||{}, co=String(info.companyId||'').trim(), ca=String(info.caseId||'').trim(), on=String(info.orgName||info.org||'').trim(), key=co+'|'+ca+'|'+on;
    if(key===HKEY) return; HKEY=key; HC=null; HP=null; HO=null; HD={};
    if(typeof sb!=='function' || (!co && !ca && !on)){ render(); return; }
    try{
      var a=co ? sb('form_responses?select=response,created_at&form_type=in.(company,company_gijinkoku,company_tokutei2)&deleted_at=is.null&case_id=eq.'+encodeURIComponent('co_'+co)+'&order=created_at.desc&limit=30') : Promise.resolve([]);
      var b=ca ? sb('form_responses?select=response,created_at&form_type=in.(tokutei_henkou,tokutei_koushin,tokutei_nintei,gijinkoku_henkou,gijinkoku_koushin,gijinkoku_nintei,tokutei2_person_henkou)&deleted_at=is.null&case_id=eq.'+encodeURIComponent(ca)+'&order=created_at.desc&limit=10') : Promise.resolve([]);
      var c=(async function(){ var nm=on; if(!nm && ca){ try{ var cr=await sb('cases?select=org&id=eq.'+encodeURIComponent(ca)); nm=String((cr&&cr[0]&&cr[0].org)||'').trim(); }catch(e){} }
        if(!nm || /^(なし|無し|自社支援|-)$/.test(nm) || typeof findSupportOrg!=='function') return []; var so=await findSupportOrg(nm,'id,name'); if(!so || !so.id) return [];
        return await sb('form_responses?select=response,created_at&form_type=eq.support_org&deleted_at=is.null&case_id=eq.'+encodeURIComponent(so.id)+'&order=created_at.desc&limit=5'); })();
      var res=await Promise.all([a.catch(function(){ return []; }), b.catch(function(){ return []; }), c.catch(function(){ return []; })]);
      if(HKEY!==key) return;
      HC=merge(res[0],'c'); HP=merge(res[1],'p'); HO=merge(res[2],'o');
    }catch(e){ HC=null; HP=null; HO=null; }
    render();
  }

  /* ---------- 🔗 1-17号：O-Link の回答から入れた支援の実施予定（1_17_en.html の window._p17OlProv） ---------- */
  var PROV={orientation:['f185','f184','生活オリエンテーション'], housing:['f095','f094','住居確保'], procedures:['f145','f143','公的手続の補助'], japanese:['f207','f205','日本語学習'], exchange:['f273','f271','日本人との交流'], consultation:['f235','f235','相談・苦情']};
  function provNotes(R){
    var P=window._p17OlProv; if(!P || !P.items) return;
    var at=String(P.at||''), when=at?(+at.slice(5,7))+'/'+(+at.slice(8,10)):'';
    Object.keys(P.items).forEach(function(k){ var a=PROV[k]; if(!a) return; var id=$(a[0])?a[0]:($(a[1])?a[1]:null); if(!id) return;
      R.push([id, 'oprov', '🔗 <b>O-Link（登録支援機関'+(when?'・'+when:'')+'）の回答から入れました</b><span class="of16why">'+esc(a[2])+'：'+esc(String(P.items[k]).slice(0,120))+'</span>']); });
  }

  /* ---------- 🤖 画面が自動で入れた値 ---------- */
  function autoNotes(R){
    document.querySelectorAll('.fp [data-autofill="1"]').forEach(function(e){
      if(!e.id || hand[e.id] || String(e.value||'').trim()==='' || isTr(e.id)) return;
      if(e.dataset.autoval!=null && String(e.value)!==String(e.dataset.autoval)) return;
      var why=String(e.title||'').trim(); if(why.length>90) why=why.slice(0,90)+'…';
      R.push([e.id, 'auto', '🤖 自動で入れた値'+(why && !/^(自動|自動計算)/.test(why)?'<span class="of16why">'+esc(why)+'</span>':''), !why]);
    });
  }

  /* ---------- ⚠ 確認（全書類） ---------- */
  var FIX=[];
  function today(){ var d=new Date(); return new Date(d.getFullYear(), d.getMonth(), d.getDate()); }
  function okDate(y,m,d){ var t=new Date(y,m-1,d); return t.getFullYear()===y && t.getMonth()===m-1 && t.getDate()===d; }
  function corpOk(s){ if(!/^\d{13}$/.test(s)) return false; var b=s.slice(1), sum=0; for(var n=1;n<=12;n++){ var p=+b.charAt(12-n); sum+=p*(n%2?1:2); } return (9-(sum%9))===+s.charAt(0); }
  function dateOfField(id){
    var v=V(id); if(!v) return null; var t=nz(v);
    var m=t.match(/^(\d{4})[\/\-.年](\d{1,2})[\/\-.月](\d{1,2})/); if(m) return [+m[1],+m[2],+m[3]];
    m=t.match(/^(令和|平成|昭和|R|H|S)(\d{1,2}|元)[\/\-.年](\d{1,2})[\/\-.月](\d{1,2})/); if(m){ var base={'令和':2018,'R':2018,'平成':1988,'H':1988,'昭和':1925,'S':1925}[m[1]]; return [base+(m[2]==='元'?1:+m[2]), +m[3], +m[4]]; }
    return null;
  }
  function genericChecks(R){
    var seen={};
    document.querySelectorAll('.fp input[id], .fp textarea[id]').forEach(function(e){
      var id=e.id; if(seen[id] || e.type==='hidden' || e.type==='checkbox' || e.type==='radio' || isTr(id)) return;
      var v=V(id); if(!v) return; var L=lbl(id), t=nz(v);
      // 桁数（ラベルに「（13桁）」など）
      var dg=L.match(/[（(](\d{1,2})桁[）)]/);
      if(dg && /^[\d\-－‐ ]+$/.test(t)){ var n=t.replace(/\D/g,'').length; if(n!==+dg[1]) R.push([id,'warn','⚠ <b>'+dg[1]+'桁ではありません</b>（今は'+n+'桁）']); }
      if(/法人番号/.test(L)){ var cn=t.replace(/\D/g,''); if(cn.length===13 && !corpOk(cn)) R.push([id,'out','⚠ <b>法人番号の数字がちがうようです</b>（チェック用の数字が合いません）<span class="of16fix">👉 国税庁の法人番号公表サイトで確かめてください</span>']); }
      if(/電話|TEL|携帯|連絡先電話/i.test(L) && /^0[\d\-－‐()（） ]+$/.test(t)){ var tn=t.replace(/\D/g,'').length; if(tn!==10 && tn!==11) R.push([id,'warn','⚠ <b>電話番号の桁数</b>が'+tn+'桁です（市外局番から10桁、携帯は11桁）']); }
      if(/郵便番号|〒/.test(L) && /^[\d\-－‐〒 ]+$/.test(t)){ var zn=t.replace(/\D/g,'').length; if(zn!==7) R.push([id,'warn','⚠ <b>郵便番号は7桁</b>です（今は'+zn+'桁）']); }
      var dd=dateOfField(id);
      if(dd){ if(!okDate(dd[0],dd[1],dd[2])) R.push([id,'out','⚠ <b>ありえない日付</b>です（'+dd[0]+'年'+dd[1]+'月'+dd[2]+'日）']); else dateRules(R, id, L, new Date(dd[0],dd[1]-1,dd[2])); }
      seen[id]=true;
    });
    // 年・月・日が別の欄（〇〇Y/M/D、〇〇Year/Month/Day）
    document.querySelectorAll('.fp input[id]').forEach(function(e){
      var m=e.id.match(/^(.*?)(Y|Year)$/); if(!m) return; var b=m[1], ym=$(b+(m[2]==='Y'?'M':'Month')), yd=$(b+(m[2]==='Y'?'D':'Day')); if(!ym || !yd) return;
      var y=N(e.id), mo=N(ym.id), d=N(yd.id); if(!V(e.id) || !V(ym.id) || !V(yd.id)) return;
      var L=lbl(e.id)+' '+lbl(ym.id);
      if(/令和|R\b/.test(L) && y<100) y+=2018; else if(/平成/.test(L) && y<100) y+=1988;
      if(y<1900 || y>2100){ return; }
      if(!okDate(y,mo,d)){ R.push([e.id,'out','⚠ <b>ありえない日付</b>です（'+y+'年'+mo+'月'+d+'日）']); return; }
      dateRules(R, e.id, L, new Date(y,mo-1,d));
    });
  }
  function dateRules(R, id, L, dt){
    var td=today();
    if(/有効期限|満了日|在留期限|在留期間の満了/.test(L) && !/予定|延長後/.test(L) && dt<td) R.push([id,'warn','⚠ <b>期限が過ぎています</b>（'+dt.getFullYear()+'年'+(dt.getMonth()+1)+'月'+dt.getDate()+'日）']);
    if(/生年月日/.test(L) && !/家族|配偶|子|fam|出産|代表者|親族|日本人/.test(L+id)){
      var age=td.getFullYear()-dt.getFullYear()-((td.getMonth()<dt.getMonth()||(td.getMonth()===dt.getMonth()&&td.getDate()<dt.getDate()))?1:0);
      if(age<0 || age>90) R.push([id,'out','⚠ <b>生年月日を確かめてください</b>（'+age+'歳になります）']);
      else if(age<18 && /f_birth|f_b(Year|Month|Day)|applicant|birthdate|birthDate/.test(id)) R.push([id,'warn','⚠ <b>18歳未満</b>です（'+age+'歳）<span class="of16fix">👉 特定技能は18歳以上が要件です。生年月日を確かめてください</span>']);
    }
    if(/作成日|作成年月日|書類作成/.test(L)){ var diff=(dt-td)/864e5; if(diff>31) R.push([id,'warn','⚠ <b>作成日が1か月以上先</b>です']); }
  }
  /* 1-6号の法令チェック（印刷前チェックと同じ計算） */
  var LAW={ '最低賃金':['es_salaryMonthly','es_salaryHourly','es_salaryDaily'], '建設報酬基準':['es_salaryMonthly','es_salaryHourly','es_salaryDaily'], '控除整合':['es_deductTotal'], '手取り整合':['es_netPay'],
    '労働時間':['es_weeklyH','es_yearlyH'], '休憩':['es_breakTime'], '年休':['es_paidLeave'], '年間日数':['es_yearlyDays','es_annualHolidays'], '業務区分':['es_category'], '昇給':['es_raiseCondition'],
    '時給換算':['es_calcHourly'], '固定残業代':['es_fixedOTAmount'], '契約期間':['es_contractStartY'], '変形労働':['es_flexUnit','es_flexFlg'] };
  function anchor(cat){ var l=LAW[cat]||[]; for(var i=0;i<l.length;i++) if($(l[i]) && V(l[i])!=='') return l[i]; for(var j=0;j<l.length;j++) if($(l[j])) return l[j]; return null; }
  function allowIn(){ var s=0; for(var i=1;i<=6;i++){ var a=N('es_a'+i+'Amt'); if(a && (typeof _p16AllowIn!=='function' || _p16AllowIn(i))) s+=a; } return s; }
  function fixFor(c){
    var t=c.title||'';
    try{
      if(c.category==='休憩'){ var need=/60/.test(t)?60:45; return {text:'休憩を <b>'+need+'分以上</b> に（労働基準法34条）', act:'set', id:'es_breakTime', val:String(need)}; }
      if(c.category==='年休') return {text:'6か月勤務後の年次有給休暇を <b>10日</b> に（労働基準法39条）', act:'set', id:'es_paidLeave', val:'10'};
      if(c.category==='年間日数'){ var yd=365-N('es_annualHolidays'); return {text:'年間所定労働日数を <b>'+yd+'日</b>（365−年間休日）に', act:'set', id:'es_yearlyDays', val:String(yd)}; }
      if(c.category==='労働時間' && /乖離/.test(t)){ var w=(N('es_yearlyH')+N('es_yearlyMin')/60)/52.14, h=Math.floor(w), mi=Math.round((w-h)*60); if(mi===60){h++;mi=0;}
        return {text:'週を <b>'+h+'時間'+(mi?mi+'分':'')+'</b>（年間÷52.14）に', act:'set2', id:'es_weeklyH', val:String(h), id2:'es_weeklyMin', val2:mi?String(mi):'00'}; }
      if(c.category==='労働時間' && /40h/.test(t)){ var dh=(typeof _p16DayHours==='function')?_p16DayHours():0, nh=dh?Math.ceil(365-40*52.14/dh):0;
        return {text:(nh>0?'年間休日を <b>'+nh+'日以上</b> にするか、':'')+'変形労働時間制（1年単位など）に（労働基準法32条）'}; }
      if(c.category==='最低賃金' && (c.severity==='out' || /もうすぐ/.test(t))){
        var pref=(typeof _mw16_pref==='function')?_mw16_pref():'', o=(pref&&typeof _mw16_minWage==='function')?_mw16_minWage(pref):null; if(!o||!o.v) return null;
        var mw=(/もうすぐ/.test(t) && o.next && o.next.v) ? o.next.v : o.v, sfx=(/もうすぐ/.test(t) && o.next) ? '（次の最低賃金 '+mw+'円・'+(o.next.label||'')+'）' : '（'+pref+' '+mw+'円）';
        if(N('es_salaryHourly')) return {text:'時給を <b>'+yen(mw+5)+'以上</b> に'+sfx+'。ぎりぎりだと入管から説明を求められるため5円の余裕を見ています', act:'set', id:'es_salaryHourly', val:String(mw+5)};
        var A=(typeof _p16AvgMonthHours==='function')?_p16AvgMonthHours():{h:0}; if(!A.h || !N('es_salaryMonthly')) return null;
        var nb=Math.ceil((mw+5)*A.h)-allowIn(); return {text:'基本給を <b>'+nb.toLocaleString('ja-JP')+'円以上</b> に'+sfx+'。ぎりぎりだと入管から説明を求められるため時給で5円の余裕を見ています。または所定労働時間を減らす', act:'set', id:'es_salaryMonthly', val:nb.toLocaleString('ja-JP')}; }
      if(c.category==='控除整合') return {text:'控除合計を内訳の合計に', act:'retotal', id:'es_deductTotal'};
      if(c.category==='手取り整合') return {text:'手取りを「支払概算−控除」に', act:'retotal', id:'es_netPay'};
      if(c.category==='時給換算' && /合いません/.test(t)) return {text:'換算時給を計算の値に', act:'sethourly'};
    }catch(e){}
    return null;
  }
  function lawNotes(R){
    if(!IS16 || typeof _aiCheck16Local!=='function') return;
    var L=[]; try{ L=_aiCheck16Local(window._check16Rules||null)||[]; }catch(e){ return; }
    L.forEach(function(c){
      if(c.severity!=='out' && c.severity!=='warn') return;
      if(/都道府県を判定できません/.test(c.title||'') && !V('es_officeAddress') && !V('es_orgAddress')) return;   // まだ住所が入っていない白紙の書類では出さない
      var id=anchor(c.category); if(!id) return;
      var fx=fixFor(c), bi='';
      if(fx && fx.act){ FIX.push(fx); bi='<button data-of16act="fix" data-i="'+(FIX.length-1)+'"><span>直す</span></button>'; }
      R.push([id, c.severity==='out'?'out':'warn', '⚠ <b>'+esc(c.title)+'</b><span class="of16why">'+esc(c.detail||'')+'</span>'+(fx?'<span class="of16fix">👉 '+fx.text+bi+'</span>':'')]);
    });
  }

  /* ---------- 表示 ---------- */
  var ORDER={out:0,warn:1,diff:2,odiff:3,hear:4,ohear:5,hand:6,oprov:7,calc:8,auto:9,same:10,osame:11};
  var CAT={out:'chk',warn:'chk',diff:'hear',hear:'hear',odiff:'ol',ohear:'ol',oprov:'ol',hand:'hand',calc:'auto',auto:'auto'};
  var SHORT={out:'要確認',warn:'注意',diff:'ヒアリングと違う',odiff:'O-Linkと違う',hear:'ヒアリングあり',ohear:'O-Linkあり',oprov:'O-Linkから',hand:'手入力',calc:'自動計算',auto:'自動',same:'ヒアリングどおり',osame:'O-Linkどおり'};
  var ICON={out:'⚠',warn:'⚠',diff:'📝',hear:'📝',odiff:'🔗',ohear:'🔗',oprov:'🔗',hand:'✋',calc:'🧮',auto:'🤖',same:'📝',osame:'🔗'};
  var LAST={}, KIND={}, OPEN={}, ALLOPEN=false;
  try{ ALLOPEN=localStorage.getItem('ofSideOpen')==='1'; }catch(e){}
  function chipText(k, html){
    if(k==='out'||k==='warn'){ var m=html.match(/<b>([^<]{1,40})<\/b>/); return m?m[1].replace(/（.*$/,'').slice(0,16):SHORT[k]; }
    if(k==='calc'){ var bs=html.match(/<b>([^<]*)<\/b>/g); var v=bs&&bs[1]?bs[1].replace(/<\/?b>/g,''):''; return v?'＝'+v:'自動計算'; }
    return SHORT[k];
  }
  function render(){
    if(!document.querySelector('.fp')) return;
    var R=[]; FIX=[];
    try{ lawNotes(R); }catch(e){}
    try{ genericChecks(R); }catch(e){}
    try{ calcNotes(R); }catch(e){}
    try{ hearNotes(R); }catch(e){}
    try{ provNotes(R); }catch(e){}
    try{ autoNotes(R); }catch(e){}
    Object.keys(hand).forEach(function(id){ if(!$(id) || isTr(id) || R.some(function(x){ return x[0]===id && x[1]==='hand'; })) return; R.push([id, 'hand', '✋ 手入力', true]); });
    var by={}, kinds={}, chips={};
    R.sort(function(a,b){ return ORDER[a[1]]-ORDER[b[1]]; });
    var CLS={same:'hear same', diff:'hear diff', osame:'ol same', odiff:'ol diff', ohear:'ol', oprov:'ol'};
    R.forEach(function(x){ (by[x[0]]=by[x[0]]||[]).push('<div class="of16n '+(CLS[x[1]]||x[1])+'">'+x[2]+'</div>'); (kinds[x[0]]=kinds[x[0]]||[]).push(x[1]);
      (chips[x[0]]=chips[x[0]]||[]).push('<span class="of16ch k-'+x[1]+'">'+ICON[x[1]]+' '+esc(chipText(x[1], x[2]))+'</span>'); });
    document.querySelectorAll('.of16box').forEach(function(b){ if(!by[b.getAttribute('data-for')]) b.remove(); });
    Object.keys(by).forEach(function(id){
      var e=$(id); if(!e || !e.closest('.fp')) return; var host=e.closest('.fg')||e.parentElement; if(!host) return;   // 書類の中の欄（1-17の実施予定など）は右の印だけ
      var b=host.querySelector(':scope > .of16box[data-for="'+id+'"]');
      if(!b){ b=document.createElement('div'); b.className='of16box'; b.setAttribute('data-for',id); host.appendChild(b); }
      var onlyQuiet=kinds[id].every(function(k){ return /^(same|osame|auto|calc|hand)$/.test(k); });
      var h='<div class="of16row" title="押すと開きます／たたみます">'+chips[id].join('')+(onlyQuiet?'':'<span class="of16tg">▾</span>')+'</div><div class="of16body">'+by[id].join('')+'</div>';
      if(b._h!==h){ b.innerHTML=h; b._h=h; }
      b.classList.toggle('open', !!(ALLOPEN ? OPEN[id]!==false : OPEN[id]));
    });
    LAST=by; KIND=kinds;
    try{ summary(); }catch(e){ console.warn('[side summary]', e); }
    try{ docMarks(); }catch(e){ console.warn('[side marks]', e); }
  }
  var _rt=null; function later(){ clearTimeout(_rt); _rt=setTimeout(function(){ render(); refreshPop(); }, 350); }
  document.addEventListener('input', later, true); document.addEventListener('change', later, true);

  /* ---------- 左の上の件数バー ---------- */
  var SUMK=[['out','⚠ 要確認'],['warn','⚠ 注意'],['diff','📝 ヒアリングと違う'],['odiff','🔗 O-Linkと違う'],['hear','📝 未入力'],['ohear','🔗 O-Link未入力'],['oprov','🔗 O-Linkから'],['hand','✋ 手入力']];
  var cyc={};
  function idsOf(k){ var fields=[].slice.call(document.querySelectorAll('.fp input[id],.fp select[id],.fp textarea[id],#pageArea input[id],#pageArea textarea[id]')).map(function(e){ return e.id; }); return fields.filter(function(id, i){ return fields.indexOf(id)===i && (KIND[id]||[]).indexOf(k)>=0; }); }
  function summary(){
    var host=$('_fpOrg') || document.querySelector('.fp .fp-inner') || document.querySelector('.fp'); if(!host) return;
    var bar=host.querySelector(':scope > .of16sum');
    if(!bar){ bar=document.createElement('div'); bar.className='of16sum'; if(host.id==='_fpOrg') host.appendChild(bar); else host.insertBefore(bar, host.firstChild); }
    var h=''; SUMK.forEach(function(x){ var n=idsOf(x[0]).length; if(n) h+='<button type="button" class="of16c" data-k="'+x[0]+'" title="押すと次の欄へ移ります">'+x[1]+' '+n+'</button>'; });
    if(!h) h='<span class="of16ok">✓ 確認が必要な欄はありません</span>';
    h+='<button type="button" class="of16t" title="欄の下のメモを全部開く／たたむ">'+(ALLOPEN?'メモをたたむ':'メモを開く')+'</button>';
    if(bar._h!==h){ bar.innerHTML=h; bar._h=h; }
  }
  function goField(id){
    var f=$(id); if(!f) return;
    if(!f.closest('.fp')){ f.scrollIntoView({block:'center', behavior:'smooth'}); setTimeout(function(){ try{ docMarks(); }catch(e){} var bd=document.querySelector('#of16layer [data-of16doc="'+id+'"]'); if(bd) openPop(id, bd, true); }, 700); return; }   // 書類の中の欄
    try{ var fs=f.closest('.fs'); if(fs && fs.classList.contains('fs-col')){ fs.classList.remove('fs-col'); var car=fs.querySelector(':scope > .fs-title .fs-car'); if(car) car.textContent='▼'; } }catch(e){}
    OPEN[id]=true; var bx=document.querySelector('.of16box[data-for="'+id+'"]'); if(bx) bx.classList.add('open');
    try{ f.focus({preventScroll:true}); }catch(e){}
    f.scrollIntoView({block:'center', behavior:'smooth'});
    var g=f.closest('.fg')||f; g.classList.remove('of16flash'); void g.offsetWidth; g.classList.add('of16flash');
  }

  /* ---------- 右の書類の上の印・案内・ページの印 ---------- */
  var layer=null, pop=null, nav=null, HIDE={};
  try{ HIDE=JSON.parse(localStorage.getItem('ofSideHide')||'{}')||{}; }catch(e){ HIDE={}; }
  var SEV={out:['#dc2626','⚠'], warn:['#d97706','⚠'], diff:['#ea580c','📝'], odiff:['#ea580c','🔗'], hear:['#2563eb','📝'], ohear:['#0d9488','🔗'], oprov:['#0d9488','🔗'], hand:['#7c3aed','✋'], calc:['#64748b','🧮'], auto:['#0284c7','🤖']};
  var NAVC=[['chk','⚠','確認','#dc2626'],['hear','📝','ヒアリング','#ea580c'],['ol','🔗','O-Link','#0d9488'],['hand','✋','手入力','#7c3aed'],['auto','🤖','自動','#0284c7']];
  function sevOf(k){ var best=null; (k||[]).forEach(function(x){ if(x==='same' || x==='osame') return; if(best==null || ORDER[x]<ORDER[best]) best=x; }); return best; }
  function findScroller(){ var e=$('pageArea'); while(e && e!==document.body){ var cs=getComputedStyle(e); if(/(auto|scroll)/.test(cs.overflowY) && e.scrollHeight>e.clientHeight+4) return e; e=e.parentElement; } return null; }
  function marksList(){   // 書類の中の印（上から順）
    var area=$('pageArea'); if(!area) return [];
    var docs=[].slice.call(area.querySelectorAll('.doc')), out=[];
    Object.keys(KIND).forEach(function(id){
      var sv=sevOf(KIND[id]); if(!sv) return;
      var sp=[].slice.call(area.querySelectorAll('[data-bind="'+id+'"]')); var di=$(id); if(di && area.contains(di)) sp.push(di.type==='checkbox' && di.parentElement ? di.parentElement : di);
      if(!sp.length) return; var r=sp[0].getBoundingClientRect(), d=sp[0].closest('.doc');
      out.push({id:id, sv:sv, cat:CAT[sv], els:sp, y:r.top, page:d?docs.indexOf(d)+1:0});
    });
    out.sort(function(a,b){ return (a.page-b.page) || (a.y-b.y); });
    return out;
  }
  function docMarks(){
    var area=$('pageArea'); if(!area) return;
    if(!layer){ layer=document.createElement('div'); layer.id='of16layer'; layer.style.cssText='position:fixed;pointer-events:none;overflow:hidden;z-index:50;left:0;top:0;width:0;height:0';
      document.body.appendChild(layer);
      var cs=document.createElement('style'); cs.textContent=''
        +'#of16layer .of16bx{position:absolute;border-radius:4px;pointer-events:none;transition:box-shadow .2s}'
        +'#of16layer .of16bx.cur{box-shadow:0 0 0 4px rgba(37,99,235,.35)}'
        +'#of16layer .of16bd{position:absolute;pointer-events:auto;cursor:pointer;font-size:10px;line-height:16px;min-width:18px;height:18px;padding:0 3px;border-radius:9px;color:#fff;text-align:center;box-shadow:0 1px 4px rgba(0,0,0,.35);border:1.5px solid #fff;font-family:system-ui,sans-serif;transition:transform .12s}'
        +'#of16layer .of16bd:hover,#of16layer .of16bd.cur{transform:scale(1.25)}'
        +'#of16pop{position:fixed;z-index:100050;width:340px;max-height:62vh;overflow:auto;background:#fff;border:1px solid #cbd5e1;border-top:4px solid var(--c,#64748b);border-radius:12px;box-shadow:0 16px 40px rgba(15,23,42,.3);padding:8px 10px 8px;font-family:"Hiragino Sans","Noto Sans JP","Noto Sans CJK JP","Yu Gothic UI",system-ui,sans-serif}'
        +'#of16pop .of16hd{display:flex;justify-content:space-between;align-items:center;gap:6px;font-size:13px;font-weight:800;color:#13234a;margin:0 0 6px}'
        +'#of16pop .of16hd small{font-weight:700;color:#64748b;margin-left:6px;font-size:11px}'
        +'#of16pop .of16hd button{font-size:11px;border:1px solid #cbd5e1;background:#f8fafc;border-radius:6px;padding:1px 8px;cursor:pointer;font-weight:700}'
        +'#of16pop .of16n{margin-bottom:4px;flex:none;display:block}'
        +'#of16pop .of16ft{display:flex;justify-content:space-between;align-items:center;margin-top:6px;font-size:11px;color:#64748b}'
        +'#of16pop .of16ft button{font-size:11px;border:1px solid #cbd5e1;background:#fff;border-radius:6px;padding:1px 9px;cursor:pointer;font-weight:700;color:#13234a}'
        +'#of16nav{position:fixed;z-index:60;display:flex;align-items:center;gap:4px;background:rgba(255,255,255,.96);border:1px solid #cbd5e1;border-radius:999px;padding:3px 6px;box-shadow:0 6px 18px rgba(15,23,42,.18);font-family:system-ui,sans-serif}'
        +'#of16nav .nc{font-size:11.5px;font-weight:800;border:1px solid transparent;border-radius:999px;padding:1px 8px;cursor:pointer;background:none;line-height:18px}'
        +'#of16nav .nc.off{opacity:.35;text-decoration:line-through}'
        +'#of16nav .na{font-size:13px;font-weight:900;border:1px solid #cbd5e1;background:#fff;border-radius:999px;width:24px;height:22px;cursor:pointer;color:#13234a;line-height:18px;padding:0}'
        +'#of16nav .nl{font-size:11px;border:none;background:none;color:#475569;cursor:pointer;text-decoration:underline;padding:0 4px}'
        +'#of16nav .ni{font-size:11px;color:#475569;min-width:34px;text-align:center}'
        +'#of16leg{position:fixed;z-index:100040;background:#fff;border:1px solid #cbd5e1;border-radius:12px;box-shadow:0 14px 36px rgba(15,23,42,.25);padding:10px 12px;font-size:12px;width:270px;font-family:system-ui,sans-serif}'
        +'#of16leg div{display:flex;align-items:center;gap:8px;margin:4px 0}#of16leg i{display:inline-block;width:22px;height:14px;border-radius:3px;border:2px solid}'
        +'.pn-btn-page{position:relative;overflow:visible!important}.pn-btn-page .of16pg{position:absolute;top:-5px;right:-7px;min-width:13px;height:13px;border-radius:7px;font-size:8.5px;line-height:13px;color:#fff;font-weight:800;padding:0 2px;box-shadow:0 0 0 1.5px #1f2d45;pointer-events:none;text-align:center}'
        +'@media print{#of16nav,#of16leg{display:none!important}}';
      document.head.appendChild(cs);
    }
    var sc=findScroller(), R=sc ? sc.getBoundingClientRect() : {left:0, top:0, width:innerWidth, height:innerHeight, right:innerWidth};
    var ar=area.getBoundingClientRect(), L=Math.max(R.left, ar.left), T=Math.max(R.top, ar.top), W=Math.min(R.left+R.width, ar.right)-L, H=Math.min(R.top+R.height, innerHeight)-T;
    layer.style.left=L+'px'; layer.style.top=T+'px'; layer.style.width=Math.max(0,W)+'px'; layer.style.height=Math.max(0,H)+'px';
    var ML=marksList(), html='', pages={};
    ML.forEach(function(m){
      if(HIDE[m.cat]) return;
      if(m.page){ var pg=pages[m.page]=pages[m.page]||{n:0, top:null}; pg.n++; if(pg.top==null || ORDER[m.sv]<ORDER[pg.top]) pg.top=m.sv; }
      var c=SEV[m.sv][0], first=true, cur=(pop && pop._id===m.id)?' cur':'';
      m.els.forEach(function(e){ var r=e.getBoundingClientRect(); if(!r.width && !r.height) return;
        var x=r.left-L, y=r.top-T; if(y<-40 || y>H+40) return;   // 見えていない所は描かない（見えている最初の所に印）
        html+='<div class="of16bx'+cur+'" style="left:'+(x-2)+'px;top:'+(y-1)+'px;width:'+(r.width+4)+'px;height:'+(r.height+2)+'px;outline:2px '+(/^(calc|auto)$/.test(m.sv)?'dashed':'solid')+' '+c+';background:'+c+(/^(calc|auto)$/.test(m.sv)?'0d':'1a')+'"></div>';
        if(first){ first=false; html+='<div class="of16bd'+cur+'" data-of16doc="'+m.id+'" title="'+esc(lbl(m.id))+'" style="left:'+Math.max(0, Math.min(W-20, x+r.width-5))+'px;top:'+Math.max(0, y-12)+'px;background:'+c+'">'+SEV[m.sv][1]+'</div>'; }
      });
    });
    if(layer._h!==html){ layer.innerHTML=html; layer._h=html; }
    // ページのボタンに件数
    var pbs=[].slice.call(document.querySelectorAll('.pn-btn-page'));
    pbs.forEach(function(b, i){ var pg=pages[i+1], s=b.querySelector('.of16pg');
      if(!pg){ if(s) s.remove(); return; }
      if(!s){ s=document.createElement('span'); s.className='of16pg'; b.appendChild(s); }
      s.textContent=pg.n; s.style.background=SEV[pg.top][0]; b.title='このページの印 '+pg.n+'か所'; });
    navBar(ML, R, sc);
  }
  var NAVI=-1;
  function navBar(ML, R, sc){
    if(!nav){ nav=document.createElement('div'); nav.id='of16nav'; document.body.appendChild(nav); }
    var cnt={}; ML.forEach(function(m){ cnt[m.cat]=(cnt[m.cat]||0)+1; });
    if(!ML.length){ nav.style.display='none'; return; }
    var vis=ML.filter(function(m){ return !HIDE[m.cat]; });
    var h='<button class="na" data-of16nav="prev" title="前の印へ">‹</button><span class="ni">'+(NAVI>=0 && NAVI<vis.length ? (NAVI+1)+'/'+vis.length : vis.length+'か所')+'</span><button class="na" data-of16nav="next" title="次の印へ">›</button>';
    NAVC.forEach(function(x){ if(!cnt[x[0]]) return; h+='<button class="nc'+(HIDE[x[0]]?' off':'')+'" data-of16cat="'+x[0]+'" style="color:'+x[3]+';border-color:'+x[3]+'55" title="'+x[2]+'の印を'+(HIDE[x[0]]?'出す':'隠す')+'">'+x[1]+' '+cnt[x[0]]+'</button>'; });
    h+='<button class="nl" data-of16leg="1">色の見方</button>';
    if(nav._h!==h){ nav.innerHTML=h; nav._h=h; }
    nav.style.display='flex';
    var right=Math.max(8, innerWidth-(R.left+(R.width||innerWidth))+18), top=(R.top||0)+10;
    nav.style.right=right+'px'; nav.style.top=top+'px';
  }
  function step(d){
    var vis=marksList().filter(function(m){ return !HIDE[m.cat]; }); if(!vis.length) return;
    NAVI=((NAVI<0 && d<0) ? vis.length-1 : (NAVI+d+vis.length)%vis.length);
    var m=vis[NAVI], e=m.els[0]; e.scrollIntoView({block:'center', behavior:'smooth'});
    setTimeout(function(){ try{ docMarks(); }catch(x){} var bd=document.querySelector('#of16layer [data-of16doc="'+m.id+'"]'); if(bd) openPop(m.id, bd, true); }, 520);
  }
  function legend(btn){
    var old=$('of16leg'); if(old){ old.remove(); return; }
    var L=document.createElement('div'); L.id='of16leg';
    L.innerHTML='<b style="font-size:12.5px;color:#13234a">色の見方</b>'
      +[['#dc2626','赤：要確認（違反の可能性・ありえない日付）'],['#d97706','黄：注意（期限切れ・桁数など）'],['#ea580c','オレンジ：ヒアリング／O-Linkの答えと違う'],['#2563eb','青：ヒアリングに答えがあるのに空欄'],['#0d9488','青緑：O-Link（登録支援機関）の情報'],['#7c3aed','紫：この画面で手入力'],['#0284c7','水色の点線：自動で入れた値'],['#64748b','灰色の点線：自動計算の式（1-6号）']].map(function(x){ return '<div><i style="border-color:'+x[0]+';background:'+x[0]+'1a"></i>'+x[1]+'</div>'; }).join('')
      +'<div style="color:#64748b;font-size:11px;display:block;margin-top:6px">印を押すと中身とボタンが出ます。上の「⚠ 確認」などを押すと、その印を隠す／出すを切り替えます。</div>';
    document.body.appendChild(L); var r=btn.getBoundingClientRect(); L.style.top=(r.bottom+8)+'px'; L.style.left=Math.max(8, Math.min(innerWidth-290, r.right-270))+'px';
  }
  var _raf=0; function relayout(){ if(_raf) return; _raf=requestAnimationFrame(function(){ _raf=0; try{ docMarks(); }catch(e){} }); }
  document.addEventListener('scroll', relayout, true); window.addEventListener('resize', relayout);
  function watchDoc(){ var a=$('pageArea'); if(!a || a._of16w) return; a._of16w=true; try{ new MutationObserver(function(){ relayout(); }).observe(a, {childList:true, subtree:true, characterData:true}); }catch(e){} }
  var _pin=false, _hideT=null;
  function closePop(){ if(pop){ pop.remove(); pop=null; _pin=false; relayout(); } }
  function fillPop(){ if(!pop) return; var id=pop._id, h=(LAST[id]||[]).join(''); if(!h){ closePop(); return; }
    var e=$(id), inFp=!!(e && e.closest('.fp')), sv=sevOf(KIND[id]), area=$('pageArea'), sp=area && (area.querySelector('[data-bind="'+id+'"]') || (e && area.contains(e) ? e : null)), d=sp && sp.closest('.doc'), pg=d ? [].slice.call(area.querySelectorAll('.doc')).indexOf(d)+1 : 0;
    pop.style.setProperty('--c', sv ? SEV[sv][0] : '#64748b');
    pop.innerHTML='<div class="of16hd"><span>'+(sv?SEV[sv][1]+' ':'')+esc(lbl(id))+(pg?'<small>P'+pg+'</small>':'')+'</span><span><button data-of16close="1" title="閉じる（Esc）">×</button></span></div>'+h
      +'<div class="of16ft"><span>'+(_pin?'':'押すと固定します')+'</span><span>'+(inFp?'<button data-of16go="'+id+'">左の欄へ ›</button>':'')+'</span></div>'; }
  function refreshPop(){ if(pop) fillPop(); }
  function openPop(id, anchorEl, pin){
    if(pop && pop._id===id){ if(pin){ _pin=true; fillPop(); } return; }
    if(pop) pop.remove(); pop=document.createElement('div'); pop.id='of16pop'; pop._id=id; _pin=!!pin; document.body.appendChild(pop); fillPop(); if(!pop) return;
    var r=anchorEl.getBoundingClientRect(), x=Math.min(innerWidth-352, Math.max(8, r.left-170)), y=r.bottom+8; if(y+pop.offsetHeight>innerHeight-8) y=Math.max(8, r.top-8-pop.offsetHeight);
    pop.style.left=x+'px'; pop.style.top=y+'px';
    pop.addEventListener('mouseenter', function(){ clearTimeout(_hideT); });
    pop.addEventListener('mouseleave', function(){ if(!_pin){ clearTimeout(_hideT); _hideT=setTimeout(closePop, 350); } });
    relayout();
  }
  document.addEventListener('mouseover', function(ev){ var bd=ev.target && ev.target.closest && ev.target.closest('#of16layer [data-of16doc]'); if(!bd) return; clearTimeout(_hideT); if(pop && _pin) return; openPop(bd.getAttribute('data-of16doc'), bd, false); }, true);
  document.addEventListener('mouseout', function(ev){ var bd=ev.target && ev.target.closest && ev.target.closest('#of16layer [data-of16doc]'); if(!bd || _pin) return; clearTimeout(_hideT); _hideT=setTimeout(closePop, 350); }, true);

  /* ---------- ボタン ---------- */
  function put(id, val){ var e=$(id); if(!e) return; e.value=val; try{ e.dispatchEvent(new Event('input',{bubbles:true})); e.dispatchEvent(new Event('change',{bubbles:true})); }catch(x){} if(typeof window._ofMarkDirty==='function') window._ofMarkDirty(e); }
  function rerender(){ try{ if(typeof p==='function') p(); }catch(e){} try{ if(typeof render_==='function') render_(); }catch(e){} later(); }
  function retotal(id){ var e=$(id); if(e){ e.dataset.manual=''; e.value=''; } try{ ($('es_salaryMonthly')||$('es_salaryHourly')||document).dispatchEvent(new Event('input',{bubbles:true})); }catch(x){} if(e && typeof window._ofMarkDirty==='function') window._ofMarkDirty(e); }
  document.addEventListener('click', function(ev){
    var t=ev.target; if(!t || !t.closest) return;
    var c=t.closest('.of16sum .of16c'); if(c){ ev.preventDefault(); var k=c.getAttribute('data-k'), ids=idsOf(k); if(!ids.length) return; cyc[k]=((cyc[k]==null?-1:cyc[k])+1)%ids.length; goField(ids[cyc[k]]); return; }
    if(t.closest('.of16sum .of16t')){ ev.preventDefault(); ALLOPEN=!ALLOPEN; OPEN={}; try{ localStorage.setItem('ofSideOpen', ALLOPEN?'1':'0'); }catch(e){} document.querySelectorAll('.of16box').forEach(function(b){ b.classList.toggle('open', ALLOPEN); }); summary(); return; }
    var row=t.closest('.of16box .of16row'); if(row){ ev.preventDefault(); var bx=row.parentElement, id0=bx.getAttribute('data-for'), on=!bx.classList.contains('open'); bx.classList.toggle('open', on); OPEN[id0]=on; return; }
    var nv=t.closest('[data-of16nav]'); if(nv){ ev.preventDefault(); step(nv.getAttribute('data-of16nav')==='prev'?-1:1); return; }
    var ct=t.closest('[data-of16cat]'); if(ct){ ev.preventDefault(); var k3=ct.getAttribute('data-of16cat'); HIDE[k3]=!HIDE[k3]; try{ localStorage.setItem('ofSideHide', JSON.stringify(HIDE)); }catch(e){} NAVI=-1; if(pop) closePop(); relayout(); return; }
    var lg=t.closest('[data-of16leg]'); if(lg){ ev.preventDefault(); legend(lg); return; }
    if($('of16leg') && !t.closest('#of16leg')) $('of16leg').remove();
    var bd=t.closest('#of16layer [data-of16doc]'); if(bd){ ev.preventDefault(); ev.stopPropagation(); var id=bd.getAttribute('data-of16doc'); if(pop && pop._id===id && _pin) closePop(); else openPop(id, bd, true); return; }
    if(t.closest('[data-of16close]')){ closePop(); return; }
    var go=t.closest('[data-of16go]'); if(go){ var gid=go.getAttribute('data-of16go'); closePop(); goField(gid); return; }
    var b=t.closest('button[data-of16act]');
    if(!b){ if(pop && !t.closest('#of16pop')) closePop(); return; }
    ev.preventDefault(); ev.stopPropagation();
    var a=b.getAttribute('data-of16act');
    if(a==='hear'){ var k2=b.getAttribute('data-k'), s2=b.getAttribute('data-src'), f0=b.getAttribute('data-f'), m=null; list().forEach(function(x){ if(!m && x[0]===s2 && x[1]===k2 && x[2][0]===f0) m=x; }); if(!m) return; var v=hearVal(m); if(v==null) return;
      var vals=valsFor(m,v); m[2].forEach(function(id,i){ if(vals[i]!=null) put(id, vals[i]); }); rerender(); return; }
    if(a==='retotal'){ retotal(b.getAttribute('data-id')); rerender(); return; }
    if(a==='retax'){ var tx=$(b.getAttribute('data-id')); if(tx){ tx.value=''; tx.dataset.taxAuto='1'; try{ tx.dispatchEvent(new Event('input',{bubbles:true})); }catch(x){} if(typeof window._p16TaxRecalc==='function') window._p16TaxRecalc(); if(typeof window._ofMarkDirty==='function') window._ofMarkDirty(tx); } rerender(); return; }
    if(a==='sethourly'){ var hv=(typeof _p16CalcHourlyValue==='function')?_p16CalcHourlyValue():0; if(hv) put('es_calcHourly', hv.toLocaleString('ja-JP')); rerender(); return; }
    if(a==='fix'){ var fx=FIX[+b.getAttribute('data-i')]; if(!fx) return;
      if(fx.act==='set') put(fx.id, fx.val);
      else if(fx.act==='set2'){ put(fx.id, fx.val); put(fx.id2, fx.val2); }
      else if(fx.act==='retotal') retotal(fx.id);
      else if(fx.act==='sethourly'){ var hv2=(typeof _p16CalcHourlyValue==='function')?_p16CalcHourlyValue():0; if(hv2) put('es_calcHourly', hv2.toLocaleString('ja-JP')); }
      rerender(); return; }
  }, true);
  document.addEventListener('keydown', function(e){ if(e.key==='Escape'){ closePop(); var lg=$('of16leg'); if(lg) lg.remove(); } });

  function start(){ if(!document.querySelector('.fp')) return; watchDoc(); render(); }
  setInterval(loadHear, 2000);
  [1500, 4000, 8000].forEach(function(ms){ setTimeout(start, ms); });
  setInterval(function(){ if(document.querySelector('.fp')){ watchDoc(); render(); } }, 6000);   // 読み込み（案シスから入る値）が後から来ても追いつく
  window._ofSideRender=render; window._of16SideRender=render; window._ofSideHear=function(){ return {c:HC, p:HP}; };   // 試験用
})();

/* ============================================================
   ver.20261208.10: 1-6号 労働時間・日数の自動計算（ヒアリングフォームと同じ式）
   ・年間休日・1日の時間（時間・分）を手で変えたら、年・月・週の日数と時間を計算し直す（［元に戻す］あり）
       年の日数＝365−年間休日／月の日数＝年÷12／週の日数＝年÷52.14（日数は小数1けた）
       年の時間＝年の日数×1日の時間／月＝年÷12／週＝年÷52.14（時間と分に分けて入れる）
   ・案件を開いたとき：空いている欄だけ埋める。ヒアリングから入った「173.3時間」のような小数の時間は「173時間20分」に直す
   ・1日の時間が空（シフトで日によって違う等）のときは、日数だけ
   ============================================================ */
(function(){
  if(!/(^|\/)1_6(_[a-z]{2,})?\.html$/.test(location.pathname)) return;
  if(window.__ofHoursAuto) return; window.__ofHoursAuto=true;
  var $=function(id){ return document.getElementById(id); };
  var BASE=['es_annualHolidays','es_dailyHours','es_dailyMins'];
  var DAYS=['es_yearlyDays','es_monthlyDays','es_weeklyDays'], HRS=['yearly','monthly','weekly'];
  function num(id){ var e=$(id); if(!e) return NaN; var s=String(e.value||'').normalize('NFKC').replace(/[,\s]/g,''); return /^\d+(\.\d+)?$/.test(s)?Number(s):NaN; }
  function r1(x){ return Math.round(x*10)/10; }
  function pad(n){ return (n<10?'0':'')+n; }
  function hm(h){ var m=Math.round(h*60); return [Math.floor(m/60), m%60]; }
  // 計算した値 {id:値}。年間休日が無ければ null
  function calc(){
    var ah=num('es_annualHolidays'); if(isNaN(ah) || ah<0 || ah>=365) return null;
    var yd=365-ah, o={es_yearlyDays:String(yd), es_monthlyDays:String(r1(yd/12)), es_weeklyDays:String(r1(yd/52.14))};
    var dh=num('es_dailyHours'), dm=num('es_dailyMins'); if(isNaN(dh) || dh<=0) return o;
    var yh=yd*(dh+(isNaN(dm)?0:dm)/60);
    [[HRS[0],yh],[HRS[1],yh/12],[HRS[2],yh/52.14]].forEach(function(x){ var a=hm(x[1]); o['es_'+x[0]+'H']=String(a[0]); o['es_'+x[0]+'Min']=pad(a[1]); });
    return o;
  }
  function mark(el){ try{ el.setAttribute('data-autofill','1'); el.style.transition='background .6s'; var bg=el.style.background; el.style.background='#dcfce7'; setTimeout(function(){ el.style.background=bg; }, 1800); }catch(e){} }
  function setAll(vals){   // 変わった欄の前の値を返す
    var prev={};
    Object.keys(vals).forEach(function(id){ var e=$(id); if(!e || String(e.value)===vals[id]) return; prev[id]=e.value; e.value=vals[id]; mark(e); try{ if(window._ofMarkDirty) window._ofMarkDirty(e); }catch(_e){} });
    if(Object.keys(prev).length){ try{ if(typeof window.p==='function') window.p(); }catch(_e){} }
    return prev;
  }
  function toast(msg, prev){   // 書類ごとの showToast は戻り値が無いものがあるので、自分で出す
    try{
      var old=document.getElementById('_ofHrsToast'); if(old) old.remove();
      var t=document.createElement('div'); t.id='_ofHrsToast'; t.className='__toast';
      t.style.cssText='position:fixed;bottom:24px;left:50%;transform:translateX(-50%);background:#1e293b;color:#fff;padding:10px 16px;border-radius:10px;font-size:13px;font-weight:600;z-index:99999;box-shadow:0 4px 20px rgba(0,0,0,.3);font-family:sans-serif;max-width:92vw;';
      t.textContent=msg; document.body.appendChild(t);
      setTimeout(function(){ t.remove(); }, prev?9000:4500);
      if(!prev) return;
      var b=document.createElement('button'); b.type='button'; b.textContent='元に戻す';
      b.style.cssText='margin-left:12px;background:#fff;color:#1e293b;border:0;border-radius:6px;padding:3px 10px;font-weight:800;cursor:pointer;font-size:12px;';
      b.onclick=function(){ setAll(prev); t.remove(); };
      t.appendChild(b);
    }catch(e){}
  }
  // ① 年間休日・1日の時間を手で変えたら、計算し直す
  var tm=null;
  document.addEventListener('input', function(e){
    if(!e.isTrusted || !e.target || BASE.indexOf(e.target.id)<0) return;
    clearTimeout(tm);
    tm=setTimeout(function(){
      var v=calc(); if(!v) return;
      var prev=setAll(v), n=Object.keys(prev).length;
      if(n) toast('🧮 年間休日・1日の時間から、年・月・週の日数と時間を計算し直しました（'+n+'か所）', prev);
    }, 700);
  }, true);
  // ② 案件を開いたとき：空いている欄を埋める・小数の時間を「時間＋分」に
  function fillOnLoad(){
    try{
      if(!$('es_yearlyDays')) return;
      var v=calc()||{}, put={};
      DAYS.forEach(function(id){ var e=$(id); if(e && !String(e.value||'').trim() && v[id]) put[id]=v[id]; });
      HRS.forEach(function(k){
        var he=$('es_'+k+'H'), me=$('es_'+k+'Min'); if(!he || !me) return;
        var hs=String(he.value||'').normalize('NFKC').trim(), ms=String(me.value||'').trim();
        if(!hs){ if(v['es_'+k+'H']){ put['es_'+k+'H']=v['es_'+k+'H']; put['es_'+k+'Min']=v['es_'+k+'Min']; } return; }
        // 小数で、分が空・0・「小数の端数を分にしただけ」（案シスの取込が 173.25→15分 のように入れる）のときだけ。173.25時間15分のように二重に出ていた
        var m=hs.match(/^(\d+)\.(\d+)$/); if(!m) return;
        if(ms && !/^0+$/.test(ms) && Number(ms)!==Math.round(Number('0.'+m[2])*60)) return;
        var h=Number(hs), c=v['es_'+k+'H']!=null ? Number(v['es_'+k+'H'])+Number(v['es_'+k+'Min'])/60 : NaN;
        var a=(!isNaN(c) && Math.abs(c-h)<0.06) ? [Number(v['es_'+k+'H']), Number(v['es_'+k+'Min'])] : hm(h);   // 計算と同じ数（丸めただけ）なら計算の値（173.3→173時間20分）
        put['es_'+k+'H']=String(a[0]); put['es_'+k+'Min']=pad(a[1]);
      });
      var prev=setAll(put), n=Object.keys(prev).length;
      if(n) toast('🧮 労働時間・日数を'+n+'か所、自動で入れました（年間休日・1日の時間から計算／小数の時間は時間と分に）');
    }catch(e){ console.warn('[労働時間の自動計算]', e); }
  }
  window.addEventListener('message', function(e){ try{ if(e.data && e.data.type==='SELECT_CASE'){ [4500, 9000].forEach(function(ms){ setTimeout(fillOnLoad, ms); }); } }catch(_e){} });
  window._ofHoursCalc=calc; window._ofHoursFill=fillOnLoad;   // 試験用
})();

/* ============================================================
   ver.20261208.10: 1-6号 分野・業務区分の後ろ書き「（○○分野・特定技能１号）」
   ・分野：案件を開いたとき、欄の「建設分野（特定技能１号）」を「建設分野」に（訳の末尾の括弧も外す）。
           書類にそのまま出ていたため。案件の分野（cases）から入れるときは前から外していて、それと同じ形にそろえる
   ・業務区分：書類には前から出していない（案シスの選択肢の値を変えないよう、欄はそのまま）。
           手で消さなくてよいことが分かるよう、欄の下に「書類には出ません」と出す
   ============================================================ */
(function(){
  if(!/(^|\/)1_6(_[a-z]{2,})?\.html$/.test(location.pathname)) return;
  if(window.__ofBunyaTail) return; window.__ofBunyaTail=true;
  var $=function(id){ return document.getElementById(id); };
  var TAIL=/\s*[（(][^（）()]*(分野|特定技能)[^（）()]*[）)]\s*$/;
  function fixField(){
    try{
      var ja=$('es_applicantField'); if(!ja) return;
      var s=String(ja.value||''); if(!TAIL.test(s)) return;
      ja.value=s.replace(TAIL,'').trim();
      var en=$('es_applicantFieldEn'); if(en && /[)）]\s*$/.test(String(en.value||''))) en.value=String(en.value).replace(/\s*[（(][^（）()]*[)）]\s*$/,'').trim();
      [ja,en].forEach(function(e){ if(e){ e.setAttribute('data-autofill','1'); try{ if(window._ofMarkDirty) window._ofMarkDirty(e); }catch(_e){} } });
      try{ if(typeof window.p==='function') window.p(); }catch(_e){}
    }catch(e){ console.warn('[分野の後ろ書き]', e); }
  }
  function note(){
    try{
      ['es_category','es_category2'].forEach(function(id){
        var e=$(id); if(!e) return; var g=e.closest('.fg'); if(!g) return;
        var n=g.querySelector('._ofCatNote'), on=TAIL.test(String(e.value||'')) || /[（(][^（）()]*(分野|特定技能)/.test(String(e.value||''));
        if(!on){ if(n) n.remove(); return; }
        if(!n){ n=document.createElement('div'); n.className='_ofCatNote'; n.style.cssText='font-size:10.5px;color:#047857;margin-top:2px;line-height:1.4;font-family:inherit;font-weight:600;'; g.appendChild(n); }
        n.textContent='✓ 書類には（○○分野・特定技能１号）は出ません。消さなくてOK';
      });
    }catch(e){}
  }
  document.addEventListener('input', function(e){ if(e.target && /^es_category2?$/.test(e.target.id)) note(); }, true);
  window.addEventListener('message', function(e){ try{ if(e.data && e.data.type==='SELECT_CASE'){ [4500, 9000].forEach(function(ms){ setTimeout(function(){ fixField(); note(); }, ms); }); } }catch(_e){} });
  setInterval(note, 5000);
  window._ofBunyaFix=function(){ fixField(); note(); };   // 試験用
})();

/* ============================================================
   ver.20261208.11: 1-6号 ヒアリングから取り込んだら、そのまま出せるように
   ① 初回の定期健康診断の「年」：月（ヒアリングの実施月。「5,10」なら最初の月）を見て、今日以降でいちばん近い年
       （空のとき、または入っている年月がもう過ぎているときだけ。月を手で変えたら計算し直す）。雇入れ時の健診は入れない（更新は空でOK）
   ② 所定時間外労働：ヒアリングで「無」なのに書類が「有」のままだった（チェックは書類の□でしか変わらなかった）
       → 雇用条件セットの時間外労働が「無」で、書類の□をまだ触っていなければ「無」に■
   ③ 時間外労働が「無」なら、割増率（所定外60H以内・60H超・所定超・法定休日・法定外休日）を 0 に（深夜はそのまま）
       「有」に戻したら、0 のままの欄は 25／50／25／35／25 に戻す
   ④ 時刻の書き方：「8:00」→「08:00」、終業の「00:00」→「24:00」（ヒアリングの答えの形のまま入っていた）
   ver.20261217.01: ③に「時間外労働が無でも割増率を書く（法定どおり）」のチェックを追加。チェック中・手で直したあとは 0 にしない。法定より低い割増率は赤いアラート
   ============================================================ */
(function(){
  if(!/(^|\/)1_6(_[a-z]{2,})?\.html$/.test(location.pathname)) return;
  if(window.__ofHear11) return; window.__ofHear11=true;
  var $=function(id){ return document.getElementById(id); };
  function g(id){ var e=$(id); return e?String(e.value||'').normalize('NFKC').trim():''; }
  function rerender(){ try{ if(typeof window.p==='function') window.p(); }catch(e){} }
  function put(e, val, why){ if(!e || String(e.value)===String(val)) return false; e.value=String(val); e.setAttribute('data-autofill','1'); e.title=why; try{ if(window._ofMarkDirty) window._ofMarkDirty(e); }catch(_e){} return true; }
  // ① 健診の年
  function hcYear(force){
    try{
      var ye=$('es_healthCheckY'), m=parseInt((g('es_healthCheckM').split(/[,、，・\s]+/)[0]||'').replace(/月$/,''),10);
      if(!ye || !(m>=1 && m<=12)) return false;
      var now=new Date(), y=now.getFullYear(), cm=now.getMonth()+1, want=(m>=cm)?y:y+1;
      var cur=parseInt(g('es_healthCheckY').replace(/年$/,''),10);
      if(!force && cur && (cur*12+m)>=(y*12+cm)) return false;   // 入っていて、まだ先の年月ならそのまま
      return put(ye, want, '実施月を見て、今日以降でいちばん近い年を入れました');
    }catch(e){ return false; }
  }
  // ② ③ 時間外労働
  var RATES=[['es_ot60under','25'],['es_ot60over','50'],['es_otPrescribed','25'],['es_holidayLegal','35'],['es_holidayNonLegal','25']];
  function otNo(){ var cs=window.cbState||{}; return cs.overtime_no===true && cs.overtime_yes===false; }   // 「有」の□は何もしていないと■（既定）なので、□にしたときだけ
  // ver.20261217.01: 時間外労働が「無」でも割増率を法定どおり書きたい会社がある → 「無でも割増率を書く」のチェック（cbState.ot_rates_keep に保存）。
  //   チェックがあるときは 0 にしない。時間外労働が「無」のときに割増率の欄を手で直したら、自動でこのチェックを付ける（読み込み直しても 0 に戻さない）
  function keepOn(){ return (window.cbState||{}).ot_rates_keep===true; }
  function markKeep(on){ var cs=window.cbState=window.cbState||{}; cs.ot_rates_keep=!!on; try{ if(window._ofMarkDirty) window._ofMarkDirty($('es_ot60under')); }catch(_e){} }
  function keepBox(){
    try{
      var a=$('es_ot60under'); if(!a) return; var fg=a.closest('.fg')||a.parentElement; if(!fg||!fg.parentElement) return;
      var b=$('ofOtKeepBox');
      if(!b){
        b=document.createElement('div'); b.id='ofOtKeepBox';
        b.style.cssText='font-family:"Hiragino Sans","Noto Sans JP","Noto Sans CJK JP","Yu Gothic",sans-serif;margin:6px 0 8px;padding:7px 9px;border:1px solid #fcd34d;background:#fffbeb;border-radius:6px;font-size:11px;line-height:1.5;color:#78350f;';
        b.innerHTML='<label style="display:flex;gap:6px;align-items:flex-start;cursor:pointer;font-weight:700;"><input type="checkbox" id="ofOtKeepCb" style="margin-top:2px;">時間外労働が「無」でも、割増率を書く（法定どおり）</label>'
          +'<div style="font-weight:400;color:#92400e;margin-top:2px;">チェックすると 0% にせず、25／50／25／35／25% を入れます。下の欄で手で直しても、このチェックが付きます。</div>';
        fg.parentElement.insertBefore(b, fg);
        $('ofOtKeepCb').addEventListener('change', function(){
          markKeep(this.checked);
          if(this.checked ? ratesBack() : ratesZero()) rerender();
          try{ if(typeof showToast==='function') showToast(this.checked?'✅ 時間外労働「無」でも割増率を書きます':'時間外労働「無」なので割増率を0%にしました'); }catch(_e){}
        });
      }
      b.style.display=otNo()?'':'none';
      var cb=$('ofOtKeepCb'); if(cb) cb.checked=keepOn();
      legalWarn(fg);
    }catch(e){}
  }
  // ver.20261217.01: 法定より低い割増率はアラート（時間外 月60H以内25%・月60H超50%、法定休日35%、深夜25%）。
  //   時間外労働が「無」でチェックなし（0%を書く）ときは、深夜だけ見る。空欄は見ない
  var LEGAL_MIN=[['es_ot60under',25,'所定外（法定超）月60時間以内'],['es_ot60over',50,'所定外（法定超）月60時間超'],['es_holidayLegal',35,'法定休日'],['es_nightPremium',25,'深夜']];
  function legalWarn(fg){
    try{
      var w=$('ofOtLegalWarn');
      if(!w){ w=document.createElement('div'); w.id='ofOtLegalWarn';
        w.style.cssText='font-family:"Hiragino Sans","Noto Sans JP","Noto Sans CJK JP","Yu Gothic",sans-serif;margin:6px 0 8px;padding:7px 9px;border:1.5px solid #fca5a5;background:#fef2f2;border-radius:6px;font-size:11px;line-height:1.6;color:#b91c1c;display:none;';
        fg.parentElement.insertBefore(w, fg); }
      var zeroOk=otNo() && !keepOn(), bad=[];
      LEGAL_MIN.forEach(function(r){
        var e=$(r[0]); if(!e) return;
        var t=g(r[0]).replace(/[%％\s]/g,''); var low=false;
        if(t!=='' && !(zeroOk && r[0]!=='es_nightPremium')){ var n=parseFloat(t); if(!isNaN(n) && n<r[1]){ low=true; bad.push(r[2]+'：'+t+'%（法定 '+r[1]+'%以上）'); } }
        e.style.boxShadow=low?'0 0 0 2px #ef4444':''; e.title=low?('法定（'+r[1]+'%以上）より低い割増率です'):(e.title||'');
      });
      w.innerHTML=bad.length?('⚠️ <b>法定より低い割増率があります</b><br>'+bad.map(function(x){ return '・'+x; }).join('<br>')+'<br><span style="color:#7f1d1d;">労働基準法の最低ラインより低いと、入管・国交省で指摘されます。会社に確認してください。</span>'):'';
      w.style.display=bad.length?'':'none';
    }catch(e){}
  }
  document.addEventListener('input', function(e){ try{ if(e.target && /^es_(ot60|otPrescribed|holiday|nightPremium)/.test(e.target.id||'')) setTimeout(keepBox, 50); }catch(_e){} }, true);
  document.addEventListener('input', function(e){   // 「無」のとき割増率を手で直した → 0 に戻さない
    try{
      var t=e.target; if(!e.isTrusted || !t || !otNo() || keepOn()) return;
      if(!RATES.some(function(r){ return r[0]===t.id; })) return;
      if(/^0*$/.test(String(t.value||'').normalize('NFKC').trim())) return;
      markKeep(true); keepBox();
    }catch(_e){}
  }, true);
  function ratesZero(){ if(keepOn()) return false; var ch=false; RATES.forEach(function(r){ if(put($(r[0]), '0', '時間外労働が「無」なので0にしました')) ch=true; }); return ch; }
  function ratesBack(){ var ch=false; RATES.forEach(function(r){ var e=$(r[0]); if(e && /^0+$/.test(g(r[0]))) { if(put(e, r[1], '時間外労働が「有」なので元の割増率に戻しました')) ch=true; } }); return ch; }
  function otFromHearing(){
    try{
      var es=(typeof _srcEmpSet==='function')?_srcEmpSet():null; if(!es) return false;
      if(!/^(無|なし|無し)$/.test(String(es.overtimeFlg||'').trim())) return false;
      var saved=es.cbState||{}; if('overtime_no' in saved || 'overtime_yes' in saved) return false;   // 書類の□を触って保存したものはそのまま
      var cs=window.cbState=window.cbState||{}; if(cs.overtime_no===true) return false;
      cs.overtime_yes=false; cs.overtime_yes_id=false; cs.overtime_no=true; cs.overtime_no_id=true;
      return true;
    }catch(e){ return false; }
  }
  // ④ 時刻の書き方：「8:00」→「08:00」（全角も半角に）。終業の「0:00／00:00」→「24:00」
  function timeFmt(){
    var ch=false, ids=['es_startTime','es_endTime'];
    for(var i=1;i<=13;i++){ ids.push('es_shift'+i+'Start','es_shift'+i+'End'); }
    ids.forEach(function(id){
      var e=$(id); if(!e) return; var s=g(id).replace(/[：]/g,':'), m=s.match(/^(\d{1,2}):(\d{2})$/); if(!m) return;
      var h=parseInt(m[1],10); if(h>48) return;
      var out=('0'+h).slice(-2)+':'+m[2];
      if(/End$|endTime$/.test(id) && out==='00:00') out='24:00';
      if(put(e, out, '時刻の書き方をそろえました')) ch=true;
    });
    return ch;
  }
  var lastNo=null;
  function onLoad(){
    try{
      if(!$('es_healthCheckY')) return;
      var msgs=[];
      if(timeFmt()) msgs.push('時刻の書き方');
      if(hcYear(false)) msgs.push('初回の定期健診の年');
      if(otFromHearing()) msgs.push('時間外労働「無」');
      if(otNo() && ratesZero()) msgs.push('割増率を0');
      lastNo=otNo(); keepBox();
      if(msgs.length){ rerender(); try{ if(typeof showToast==='function') showToast('✅ ヒアリングの答えから入れました：'+msgs.join('・')); }catch(_e){} }
    }catch(e){ console.warn('[1-6 ヒアリングから]', e); }
  }
  document.addEventListener('input', function(e){ if(e.isTrusted && e.target && e.target.id==='es_healthCheckM'){ setTimeout(function(){ if(hcYear(true)) rerender(); }, 600); } }, true);
  setInterval(function(){   // 書類の□で「有／無」を切り替えたとき
    try{
      if(!$('es_ot60under')) return;
      keepBox();
      var n=otNo(); if(lastNo===null){ lastNo=n; return; }
      if(n===lastNo) return; lastNo=n;
      if(n ? ratesZero() : ratesBack()) rerender();
    }catch(e){}
  }, 1200);
  window.addEventListener('message', function(e){ try{ if(e.data && e.data.type==='SELECT_CASE'){ lastNo=null; [4700, 9200].forEach(function(ms){ setTimeout(onLoad, ms); }); } }catch(_e){} });
  window._ofHear11=onLoad; window._ofHcYear=hcYear;   // 試験用
})();

/* ============================================================
   ver.20261208.14: 訳の手直しを減らす
   ① 手で直した訳を覚える（全員で共有の訳 settings.tr_dict_<言語>）。次から、同じ日本語の欄の訳が空なら直した訳が入る
       （これまでは AI の訳だけ覚えていて、担当が直した訳は覚えていなかったため、別の会社で同じ直しを繰り返していた）
       名前・住所・電話など自動で訳さない欄は覚えない
   ② 1-6号：支払日・賃金締切日・就業規則を確認できる場所の訳の欄を、書類に出る訳と同じにする
       （書類は「毎月10日」などから書類の言語の訳を組み立てて出していて、訳の欄は使っていない。欄に「10」など変な訳が残っていて、担当が直していた）
   ============================================================ */
(function(){
  if(window.__ofTrLearn) return; window.__ofTrLearn=true;
  var tm={};
  document.addEventListener('change', function(e){
    try{
      var en=e.target; if(!e.isTrusted || !en || !/En$/.test(en.id||'') || typeof window._trPairs!=='function' || typeof window._trdSave!=='function') return;
      if(window._trSkipRe && window._trSkipRe.test(en.id)) return;
      var lang=window._trDocLang && window._trDocLang(); if(!lang || lang==='ja') return;
      var pr=window._trPairs().filter(function(x){ return x.en===en; })[0]; if(!pr) return;
      var ja=String(pr.ja.value||'').trim(), tr=String(en.value||'').trim();
      if(!ja || !tr || /^[\d,.\s円¥％%:：]+$/.test(ja.normalize('NFKC'))) return;
      clearTimeout(tm[en.id]);
      tm[en.id]=setTimeout(function(){ var a={}; a[window._trdKey(ja)]=tr; window._trdSave(lang, a); }, 800);
    }catch(err){}
  }, true);
})();
(function(){
  if(!/(^|\/)1_6(_[a-z]{2,})?\.html$/.test(location.pathname)) return;
  if(window.__ofTrSync16) return; window.__ofTrSync16=true;
  var $=function(id){ return document.getElementById(id); };
  function payTr(jaId, enId){   // 書類に出る訳（決まった形のときだけ）。形が違えば ''
    try{
      var en=$(enId); if(!en || typeof fPayL!=='function') return '';
      var keep=en.value; en.value='';
      var h=String(fPayL(jaId, enId)||''); en.value=keep;
      if(/monospace|color:#aaa/.test(h)) return '';
      var t=h.replace(/<[^>]*>/g,'').replace(/&amp;/g,'&').trim();
      return (t && !/^es\./.test(t)) ? t : '';
    }catch(e){ return ''; }
  }
  function rcpTr(){
    try{ var ja=String(($('es_ruleConfirmPlace')||{}).value||'').trim(); if(!ja || typeof _rcpKind!=='function') return ''; var k=_rcpKind(ja); return (k && _RCP_TR[k] && _RCP_TR[k][_rcpLang()])||''; }catch(e){ return ''; }
  }
  function sync(){
    var n=0;
    [['es_payDay','es_payDayEn',function(){ return payTr('es_payDay','es_payDayEn'); }],
     ['es_payCutoff','es_payCutoffEn',function(){ return payTr('es_payCutoff','es_payCutoffEn'); }],
     ['es_ruleConfirmPlace','es_ruleConfirmPlaceEn',rcpTr]].forEach(function(x){
      var en=$(x[1]); if(!en || !$(x[0])) return; var t=x[2](); if(!t || String(en.value||'').trim()===t) return;
      en.value=t; en.setAttribute('data-autofill','1'); en.title='書類に出る訳と同じにしました（日本語から自動で作る訳）'; n++;
    });
    if(n){ try{ if(typeof window.p==='function') window.p(); }catch(e){} }
    return n;
  }
  document.addEventListener('input', function(e){ if(e.target && /^es_(payDay|payCutoff|ruleConfirmPlace)$/.test(e.target.id)) setTimeout(sync, 400); }, true);
  window.addEventListener('message', function(e){ try{ if(e.data && e.data.type==='SELECT_CASE'){ [6200, 10500].forEach(function(ms){ setTimeout(sync, ms); }); } }catch(_e){} });
  window._ofTrSync16=sync;   // 試験用
})();

/* ============================================================
   ver.20261208.17: 1-6号 支払概算総額・控除合計・手取り を手で入れたら、それを残す
   これまで：サイドで手入力しても、開き直したあと別の欄を1つでも触ると、自動計算で上書きされて消えていた
     （手入力のしるしが画面の中だけで、保存されていなかった）→ 担当が書類を直接編集して直していた（3週間で約10件）
   これから：手入力した欄を雇用条件セットに覚える（totalsManual）。開き直しても手入力のまま。欄の下に「✋ 手入力」と［自動計算に戻す］
   ============================================================ */
(function(){
  if(!/(^|\/)1_6(_[a-z]{2,})?\.html$/.test(location.pathname)) return;
  if(window.__ofTotManual) return; window.__ofTotManual=true;
  var IDS=['es_salaryTotal','es_deductTotal','es_netPay'];
  var $=function(id){ return document.getElementById(id); };
  function hid(){
    var h=$('es_totalsManual'); if(h) return h;
    var host=($('es_salaryTotal')||{}).parentNode; if(!host) return null;
    h=document.createElement('input'); h.type='hidden'; h.id='es_totalsManual'; host.appendChild(h); return h;
  }
  function list(){ var h=hid(); var s=String(h&&h.value||''); return s && s!=='none' ? s.split(',').filter(function(x){ return IDS.indexOf(x)>=0; }) : []; }
  function save(arr){ var h=hid(); if(!h) return; var v=arr.length?arr.join(','):'none'; if(h.value!==v){ h.value=v; try{ if(window._ofMarkDirty) window._ofMarkDirty(h); }catch(e){} } }
  function badge(){
    IDS.forEach(function(id){
      var e=$(id); if(!e) return; var g=e.closest('.fg')||e.parentNode, b=g.querySelector('._totMan'), on=e.dataset.manual==='1' && String(e.value||'').trim()!=='';
      if(!on){ if(b) b.remove(); return; }
      if(!b){ b=document.createElement('div'); b.className='_totMan'; b.style.cssText='font-size:10.5px;color:#7c3aed;margin-top:2px;font-weight:600;font-family:inherit;';
        b.innerHTML='✋ 手入力（自動計算しません） <a href="javascript:void(0)" style="color:#2563eb;">自動計算に戻す</a>'; g.appendChild(b);
        b.querySelector('a').onclick=function(){ e.dataset.manual=''; save(list().filter(function(x){ return x!==id; })); e.value=''; e.dispatchEvent(new Event('input',{bubbles:true}));
          var k=$('es_salaryMonthly')||$('es_calcMonthly'); if(k) k.dispatchEvent(new Event('input',{bubbles:true})); try{ if(typeof window.p==='function') window.p(); }catch(_e){} badge(); };
      }
    });
  }
  function restore(){   // 保存してある手入力のしるしを、欄に戻す（ほかの案件に切り替えたときは消す）
    var L=list(); IDS.forEach(function(id){ var e=$(id); if(e) e.dataset.manual = (L.indexOf(id)>=0 && String(e.value||'').trim()!=='') ? '1' : ''; });
    badge();
  }
  document.addEventListener('input', function(ev){
    var e=ev.target; if(!ev.isTrusted || !e || IDS.indexOf(e.id)<0) return;
    var L=list().filter(function(x){ return x!==e.id; }); if(String(e.value||'').trim()!=='') L.push(e.id);
    save(L); setTimeout(badge, 0);
  }, true);
  function wrap(){
    hid();
    if(typeof window.setFormValues!=='function' || window.setFormValues._tot) return;
    var o=window.setFormValues;
    window.setFormValues=function(es){ var h=hid(); if(h) h.value=''; var r=o.apply(this, arguments); try{ if(h && es && es.totalsManual) h.value=String(es.totalsManual); restore(); }catch(e){} return r; };
    window.setFormValues._tot=true; try{ Object.keys(o).forEach(function(k){ window.setFormValues[k]=o[k]; }); }catch(e){}
  }
  if(document.readyState==='loading') document.addEventListener('DOMContentLoaded', function(){ setTimeout(wrap, 0); }); else setTimeout(wrap, 0);
  setTimeout(wrap, 1500);
  window._ofTotRestore=restore;   // 試験用
})();

/* ============================================================
   ver.20261208.18: 1-6号 契約期間の終了日を開始日に合わせて自動でずらす（__ofContractFollow）
     案シスに登録したときの契約期間は仮の日付（多くは3年）で、開始日が決まってから開始・終了の両方を手で直していた（2週間で約45件）。
     ・開始日（年・月・日）を手で変えたら、終了日も同じ長さのままずらす（例 2027/1/1〜2029/12/31 → 開始を3/1 → 終了 2030/2/28）
     ・終了の下に［1年］［2年］［3年］：開始日から1年・2年・3年（前日まで）にする
     ・直したら下にお知らせ［元に戻す］。印刷には出ない
   ============================================================ */
(function(){
  if(!/(^|\/)1_6(_[a-z]{2,})?\.html$/.test(location.pathname)) return;
  if(window.__ofContractFollow) return; window.__ofContractFollow=true;
  var $=function(id){ return document.getElementById(id); };
  var ST=['es_contractStartY','es_contractStartM','es_contractStartD'], EN=['es_contractEndY','es_contractEndM','es_contractEndD'];
  function n(id){ var e=$(id); var s=e?String(e.value||'').normalize('NFKC').trim():''; return /^\d+$/.test(s)?Number(s):NaN; }
  function get(ids){   // 正しい日付なら Date(UTC)、それ以外は null
    var y=n(ids[0]), m=n(ids[1]), d=n(ids[2]); if(!(y>=1900 && y<=2200) || !(m>=1 && m<=12) || !(d>=1 && d<=31)) return null;
    var t=new Date(Date.UTC(y,m-1,d)); return (t.getUTCMonth()===m-1) ? t : null;
  }
  function addMonths(t, k){ var y=t.getUTCFullYear(), m=t.getUTCMonth()+k, d=t.getUTCDate(); var last=new Date(Date.UTC(y,m+1,0)).getUTCDate(); return new Date(Date.UTC(y,m,Math.min(d,last))); }
  function minus1(t){ return new Date(t.getTime()-86400000); }
  function span(s, e){   // {months} 開始の何か月後の前日が終了か。合わなければ {days}
    var e1=new Date(e.getTime()+86400000);
    var k=(e1.getUTCFullYear()-s.getUTCFullYear())*12+(e1.getUTCMonth()-s.getUTCMonth());
    if(k>0 && addMonths(s,k).getTime()===e1.getTime()) return {months:k};
    return {days:Math.round((e.getTime()-s.getTime())/86400000)};
  }
  function endFor(s, sp){ return sp.months ? minus1(addMonths(s, sp.months)) : new Date(s.getTime()+sp.days*86400000); }
  function mark(el){ try{ el.setAttribute('data-autofill','1'); el.style.transition='background .6s'; var bg=el.style.background; el.style.background='#dcfce7'; setTimeout(function(){ el.style.background=bg; }, 1800); }catch(e){} }
  function setEnd(t){   // 変わった欄の前の値を返す
    var v=[String(t.getUTCFullYear()), String(t.getUTCMonth()+1), String(t.getUTCDate())], prev={};
    EN.forEach(function(id,i){ var e=$(id); if(!e || String(e.value).normalize('NFKC').trim()===v[i]) return; prev[id]=e.value; e.value=v[i]; mark(e); try{ if(window._ofMarkDirty) window._ofMarkDirty(e); }catch(_e){} });
    if(Object.keys(prev).length){ try{ if(typeof window.p==='function') window.p(); }catch(_e){} }
    return prev;
  }
  function restore(prev){ Object.keys(prev).forEach(function(id){ var e=$(id); if(e){ e.value=prev[id]; try{ if(window._ofMarkDirty) window._ofMarkDirty(e); }catch(_e){} } }); try{ if(typeof window.p==='function') window.p(); }catch(_e){} }
  function fmt(t){ return t.getUTCFullYear()+'/'+(t.getUTCMonth()+1)+'/'+t.getUTCDate(); }
  function toast(msg, prev){
    try{
      var old=document.getElementById('_ofCtToast'); if(old) old.remove();
      var t=document.createElement('div'); t.id='_ofCtToast'; t.className='__toast';
      t.style.cssText='position:fixed;bottom:24px;left:50%;transform:translateX(-50%);background:#1e293b;color:#fff;padding:10px 16px;border-radius:10px;font-size:13px;font-weight:600;z-index:99999;box-shadow:0 4px 20px rgba(0,0,0,.3);font-family:sans-serif;max-width:90vw;';
      t.textContent=msg; document.body.appendChild(t);
      setTimeout(function(){ t.remove(); }, 9000);
      if(!prev || !Object.keys(prev).length) return;
      var b=document.createElement('button'); b.type='button'; b.textContent='元に戻す';
      b.style.cssText='margin-left:12px;background:#fff;color:#1e293b;border:0;border-radius:6px;padding:3px 10px;font-weight:800;cursor:pointer;font-size:12px;';
      b.onclick=function(){ restore(prev); t.remove(); };
      t.appendChild(b);
    }catch(e){}
  }
  // ① 開始日を手で変えたら、終了日も同じ長さでずらす（変える前の開始・終了の長さを、欄に入ったときに覚える）
  var base=null, tm=null;
  document.addEventListener('focusin', function(e){
    if(!e.target || ST.indexOf(e.target.id)<0) return;
    var s=get(ST), en=get(EN); base=(s && en && en>s) ? span(s,en) : null;
  }, true);
  document.addEventListener('input', function(e){
    if(!e.isTrusted || !e.target || ST.indexOf(e.target.id)<0 || !base) return;
    var sp=base; clearTimeout(tm);
    tm=setTimeout(function(){
      var s=get(ST); if(!s) return;
      var t=endFor(s, sp), prev=setEnd(t);
      if(Object.keys(prev).length) toast('📅 契約の終了日を、開始日に合わせて '+fmt(t)+' にずらしました（長さはそのまま）', prev);
    }, 700);
  }, true);
  // ② 終了の下に［1年］［2年］［3年］
  function addBtns(){
    try{
      var ey=$('es_contractEndY'); if(!ey || document.getElementById('_ofCtBtns')) return;
      var row=(ey.closest('.fg')||ey).parentNode; if(!row || !row.parentNode) return;
      var w=document.createElement('div'); w.id='_ofCtBtns'; w.className='no-print';
      w.style.cssText='display:flex;gap:4px;align-items:center;flex-wrap:wrap;margin:2px 0 6px;font-size:11px;color:#64748b;';
      w.appendChild(document.createTextNode('契約期間：'));
      [1,2,3].forEach(function(y){
        var b=document.createElement('button'); b.type='button'; b.textContent=y+'年'; b.setAttribute('data-ctyears', String(y));
        b.style.cssText='border:1px solid #cbd5e1;background:#fff;color:#1e293b;border-radius:6px;padding:1px 9px;font-size:11px;font-weight:700;cursor:pointer;';
        b.onclick=function(){
          var s=get(ST); if(!s){ toast('⚠️ 先に契約の開始日（年・月・日）を入れてください', {}); return; }
          var t=minus1(addMonths(s, y*12)), prev=setEnd(t);
          if(Object.keys(prev).length) toast('📅 契約の終了日を '+fmt(t)+'（開始から'+y+'年）にしました', prev);
        };
        w.appendChild(b);
      });
      w.appendChild(document.createTextNode('　（開始日を直すと終了日も自動でずれます）'));
      row.parentNode.insertBefore(w, row.nextSibling);
    }catch(e){ console.warn('[契約期間ボタン]', e); }
  }
  if(document.readyState==='loading') document.addEventListener('DOMContentLoaded', function(){ setTimeout(addBtns, 600); }); else setTimeout(addBtns, 600);
  window.addEventListener('load', function(){ setTimeout(addBtns, 1500); });
  window._ofCtSpan=span; window._ofCtEndFor=endFor;   // 試験用
})();


/* ============================================================
   ver.20261210.01: 控除の「目安」（※約5,000円）の欄（1-6号・重説）（__ofDeductNote）
     実費の控除に「※約5,000円」のような目安を書く場所がなく、手で書類を直すか、消えていた。
     ・1-6号：控除（食費・居住費・光熱費・その他①〜④）の［実費］の横に「目安」の欄。雇用条件にも保存される（deductXxxNote）
     ・重説：控除（食費・居住費・光熱費・その他）の下に「目安」の欄。空なら雇用条件（1-6号で入れた目安）を使う
     ・書類：「円）」のうしろに「※約5,000円」、訳の行に「*Sekitar 5.000 yen」（数字が読めないときは書いたまま）
   ============================================================ */
(function(){
  var path=location.pathname;
  var is16=/(^|\/)1_6(_[a-z]{2,})?\.html$/.test(path), isJy=/(^|\/)juuyou(_[a-z]{2,})?\.html$/.test(path);
  if(!is16 && !isJy) return;
  if(window.__ofDeductNote) return; window.__ofDeductNote=true;
  var BASES = is16 ? ['es_deductFood','es_deductHousing','es_deductUtility','es_deductOther1Amount','es_deductOther2Amount','es_deductOther3Amount','es_deductOther4Amount']
                   : ['es_deductFood','es_deductHousing','es_deductUtility','es_deductOther1Amount'];
  var FIN = {es_deductFood:'f_deductFood', es_deductHousing:'f_deductHousing', es_deductUtility:'f_deductUtility', es_deductOther1Amount:'f_deductOther1Amount'};   // 重説の入力欄
  var ABOUT={id:'Sekitar',vi:'Khoảng',en:'Approx.',zh:'约',ko:'약',th:'ประมาณ',my:'ခန့်မှန်း',ne:'लगभग',km:'ប្រហែល',mn:'Ойролцоогоор',si:'ආසන්න වශයෙන්',tl:'Humigit-kumulang'};
  var DOT={id:1,vi:1};   // 3けた区切りを「.」にする言語
  function lang(){ try{ return (window._trDocLang && window._trDocLang()) || 'id'; }catch(e){ return 'id'; } }
  function esc(t){ return String(t).replace(/[&<>"]/g,function(c){ return {'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]; }); }
  function noteOf(base){
    var el=document.getElementById(base+'Note'), v=el?String(el.value||'').trim():'';
    if(isJy){ try{ var es=window.__jyEs||{};
      if(base==='es_deductOther1Amount'){   // 重説の(g)は、その他控除①〜④を「/」でまとめて1行に出すので、目安もまとめる（重説で書き換えたときはそれを使う）
        var e1=String(es.deductOther1AmountNote||'').trim();
        if(!v || v===e1){ var m=[1,2,3,4].map(function(n){ return String(es['deductOther'+n+'AmountNote']||'').trim(); }).filter(Boolean).join('/'); if(m) v=m; }
      } else if(!v) v=String(es[base.replace(/^es_/,'')+'Note']||'').trim(); }catch(e){} }
    return v;
  }
  function jaNote(v){ return /^[※＊*]/.test(v) ? v : '※'+v; }
  function loNote(v){ var parts=String(v).split('/'); if(parts.length>1) return '*'+parts.map(function(x){ return loNote1(x).replace(/^\*/,''); }).join(' / '); return loNote1(v); }
  function loNote1(v){
    var t=String(v).normalize('NFKC').replace(/^[※*]\s*/,'');
    var m=t.match(/^(約|およそ)?\s*([0-9][0-9,]*)\s*円?\s*(程度|くらい|ほど)?$/);
    if(!m) return '*'+v;
    var n=String(parseInt(m[2].replace(/,/g,''),10)).replace(/\B(?=(\d{3})+(?!\d))/g, DOT[lang()]?'.':',');
    return '*'+(ABOUT[lang()]||'Approx.')+' '+n+' yen';
  }
  // ver.20261210.02: 実費で金額が空のときは、金額の所に「実費」（訳の行は各言語の「実費」）を入れ、うしろの「（実費）」は出さない
  //   書類は「（約　実費　円）※約5,000円」の形になる（会社の雇用条件書と同じ形）
  function isJ(base){ try{ if(is16) return typeof window._isJippi==='function' && !!window._isJippi(base); return typeof window._jpJ==='function' && !!window._jpJ(base); }catch(e){ return false; } }
  function amtEmpty(base){ var e=document.getElementById(is16?base:FIN[base]); return !e || !String(e.value||'').trim(); }
  function slot(base){ return isJ(base) && amtEmpty(base); }
  var ORIG={};
  function jWordLo(base){   // 訳の行の「実費」の言葉（元の「（biaya aktual）」から取り出す）
    try{ var f=ORIG[is16?'_jSufE':'_jSufLo']; var t=f?String(f(base)||''):''; t=t.replace(/<[^>]+>/g,'').replace(/&[a-z]+;/g,' ').replace(/[\s　]+/g,' ').trim().replace(/^[（(]\s*/,'').replace(/\s*[）)]$/,''); return t||'actual cost'; }catch(e){ return 'actual cost'; }
  }
  function wrap(name, side){
    var orig=window[name]; if(typeof orig!=='function' || orig.__ofNote) return false;
    ORIG[name]=orig;
    var w=function(base){
      var r=orig.apply(this, arguments);
      if(slot(base)) r='';   // 「実費」は金額の所に出すので、うしろの（実費）は出さない
      var v=noteOf(base); if(!v) return r;
      var t=esc(side==='ja'?jaNote(v):loNote(v));
      if(is16){
        if(r && /<\/span>\s*$/.test(r)) return r.replace(/^<span /, '<span class="_ofDedNote" ').replace(/(&emsp;){4}/, '&emsp;&emsp;').replace(/<\/span>\s*$/, '&ensp;'+t+'</span>');   // 目安があるときは「円」との間を少しつめる
        return '<span class="_ofDedNote" style="display:inline-block;width:0;white-space:nowrap;">&ensp;'+t+'</span>';
      }
      return '<span class="_ofDedNote" style="white-space:nowrap;display:inline-block;">'+(r||'')+'&ensp;'+t+'</span>';
    };
    w.__ofNote=true; window[name]=w; return true;
  }
  function wrapAmt(name, side){   // 1-6号：金額の所（_jAmt＝日本語の行／_jT＝訳の行）
    var orig=window[name]; if(typeof orig!=='function' || orig.__ofNote) return false;
    var w=function(base){
      if(slot(base)) return '<span class="f" data-bind="'+base+'">'+esc(side==='ja'?'実費':jWordLo(base))+'</span>';
      return orig.apply(this, arguments);
    };
    w.__ofNote=true; window[name]=w; return true;
  }
  function patchJy(){   // 重説：金額は共通の ff で出していて差し替えられないので、書いたあとで金額の所を「実費」にする
    if(!isJy) return;
    try{
      BASES.forEach(function(base){
        if(!slot(base)) return;
        var fid=FIN[base], lo=null;
        document.querySelectorAll('#pageArea [data-bind="'+fid+'"]').forEach(function(sp){
          var td=sp.closest('td'); var ja=!!(td && td.classList.contains('ja'));
          var want=ja?'実費':(lo||(lo=jWordLo(base)));
          if(sp.textContent!==want){ sp.textContent=want; sp.style.cssText=''; }
        });
      });
    }catch(e){}
  }
  function addInputs(){
    BASES.forEach(function(base){
      if(document.getElementById(base+'Note')) return;
      var anchor = is16 ? document.getElementById(base) : document.getElementById(FIN[base]);
      if(!anchor) return;
      var fg=anchor.closest('.fg')||anchor.parentNode; if(!fg) return;
      var inp=document.createElement('input'); inp.id=base+'Note'; inp.setAttribute('data-optional','1');
      inp.placeholder='目安（例：約5,000円）※書類の「円）」のうしろに出ます';
      inp.style.cssText='margin-top:3px;font-size:11px;padding:3px 6px;';
      inp.addEventListener('input', function(){ try{ p(); }catch(e){} });
      if(is16) fg.appendChild(inp);
      else{ var box=document.createElement('div'); box.className='fg'; box.style.marginTop='-4px'; var lb=document.createElement('label'); lb.textContent='目安（任意）'; lb.style.fontSize='10.5px'; box.appendChild(lb); box.appendChild(inp); fg.parentNode.insertBefore(box, fg.nextSibling); }
    });
  }
  function setup(){
    try{
      addInputs();
      var ok = is16 ? (wrap('_jSuf','ja') | wrap('_jSufE','lo') | wrapAmt('_jAmt','ja') | wrapAmt('_jT','lo')) : (wrap('_jSufJa','ja') | wrap('_jSufLo','lo'));
      if(ok){ try{ p(); }catch(e){} }
    }catch(e){ console.warn('[控除の目安]', e); }
  }
  // 1-6号は「円」の右に幅0の枠で出すので、長い言語だと用紙の右端からはみ出すことがある → はみ出すときだけ、その行の文字を小さくして収める（最小60%）
  function fitNotes(){
    if(!is16) return;
    try{
      document.querySelectorAll('#pageArea ._ofDedNote').forEach(function(sp){
        sp.style.fontSize='';
        var doc=sp.closest('.doc'); if(!doc) return;
        var dr=doc.getBoundingClientRect(); if(!dr.width) return;
        var pr=parseFloat(getComputedStyle(doc).paddingRight)||0;
        var z=dr.width/(doc.offsetWidth||dr.width);          // 画面の拡大縮小（zoom）の分
        var limit=dr.right-pr*z*0.6, r=sp.getBoundingClientRect(), w=sp.scrollWidth*z;
        if(w>0 && r.left+w>limit){ var k=Math.max(0.6,(limit-r.left)/w); sp.style.fontSize=(Math.floor(k*100)/100)+'em'; }
      });
    }catch(e){}
  }
  var _fitT=null;
  function watch(){
    var pa=document.getElementById('pageArea'); if(!pa || pa.__ofDedObs) return; pa.__ofDedObs=true;
    try{ new MutationObserver(function(){ if(_fitT) return; _fitT=setTimeout(function(){ _fitT=null; patchJy(); fitNotes(); }, 40); }).observe(pa,{childList:true,subtree:true}); }catch(e){}
    patchJy(); fitNotes();
  }
  if(document.readyState==='loading') document.addEventListener('DOMContentLoaded', function(){ setTimeout(setup, 50); setTimeout(watch, 80); }); else { setTimeout(setup, 50); setTimeout(watch, 80); }
  window.addEventListener('load', function(){ setTimeout(setup, 300); setTimeout(watch, 350); });
  window.addEventListener('beforeprint', function(){ patchJy(); fitNotes(); });
  window._ofDedNoteLo=loNote; window._ofDedNoteFit=fitNotes;   // 試験用
})();

/* ============================================================
   ver.20261211.03: 1-6号 交代制シフト・始業終業の「翌」を訳の行で各言語にする（__ofNextDayTr）
     終業に「翌09:00」と入れると、訳の行にも「翌09:00」と日本語のまま出ていた（case_1796687051071）。
     訳の行（class="id" の中）の時刻だけ、「09:00 (keesokan harinya)」のように各言語の「翌日」にする。日本語の行はそのまま。
   ============================================================ */
(function(){
  if(!/(^|\/)1_6(_[a-z]{2,})?\.html$/.test(location.pathname)) return;
  if(window.__ofNextDayTr) return; window.__ofNextDayTr=true;
  var W={id:'keesokan harinya',en:'next day',vi:'hôm sau',zh:'次日',ko:'익일',th:'วันถัดไป',my:'နောက်နေ့',ne:'भोलिपल्ट',km:'ថ្ងៃបន្ទាប់',mn:'дараа өдөр',si:'පසුදින',tl:'kinabukasan'};
  var PRE={zh:1,ko:1};   // 「次日09:00」のように前に付ける言語
  var RE=/^es_(shift\d+(Start|End)|startTime|endTime)$/;
  function lang(){ try{ return (window._trDocLang && window._trDocLang()) || 'id'; }catch(e){ return 'id'; } }
  function conv(t){
    var m=String(t).match(/^\s*翌\s*(.*)$/); if(!m) return null;
    var L=lang(), w=W[L]||W.en, tm=m[1].trim();
    return PRE[L] ? (w+tm) : (tm+' ('+w+')');
  }
  function fix(){
    try{
      document.querySelectorAll('#pageArea [data-bind]').forEach(function(el){
        if(!RE.test(el.getAttribute('data-bind')||'') || !el.closest('.id')) return;
        if(el.children.length) return;
        var c=conv(el.textContent); if(c!=null && el.textContent!==c) el.textContent=c;
      });
    }catch(e){}
  }
  var t=null;
  function watch(){
    var pa=document.getElementById('pageArea'); if(!pa || pa.__ofNdObs) return; pa.__ofNdObs=true;
    try{ new MutationObserver(function(){ if(t) return; t=setTimeout(function(){ t=null; fix(); }, 40); }).observe(pa,{childList:true,subtree:true,characterData:true}); }catch(e){}
    fix();
  }
  if(document.readyState==='loading') document.addEventListener('DOMContentLoaded', function(){ setTimeout(watch, 100); }); else setTimeout(watch, 100);
  window.addEventListener('load', function(){ setTimeout(watch, 400); });
  window.addEventListener('beforeprint', fix);
  window._ofNextDayConv=conv;   // 試験用
})();


/* ============================================================
   ver.20261211.03: 重説 8.昇給額の訳（__ofRaiseAmtTr）
     昇給額は案シスの昇給条件の文から「1,000円以上」のように取り出しているが、訳の欄は空のままで、訳の行に日本語が出ていた
     （数字の欄は自動翻訳の対象外のため）。「○○円（以上）」の形なら各言語の決まった言い方で訳の欄に入れる。
     訳の欄を手で直したときは触らない（自動で入れた値のときだけ、日本語に合わせて入れ直す）。
   ============================================================ */
(function(){
  if(!/(^|\/)juuyou(_[a-z]{2,})?\.html$/.test(location.pathname)) return;
  if(window.__ofRaiseAmtTr) return; window.__ofRaiseAmtTr=true;
  var T={ // [以上あり, なし, 月あたり（以上あり）, 範囲]  {n}=金額 {a}{b}=範囲
    id:['{n} yen atau lebih','{n} yen','{n} yen atau lebih per bulan','{a}–{b} yen'],
    en:['{n} yen or more','{n} yen','{n} yen or more per month','{a}–{b} yen'],
    vi:['từ {n} yên trở lên','{n} yên','từ {n} yên trở lên mỗi tháng','{a}–{b} yên'],
    zh:['{n}日元以上','{n}日元','每月{n}日元以上','{a}～{b}日元'],
    ko:['{n}엔 이상','{n}엔','월 {n}엔 이상','{a}~{b}엔'],
    th:['{n} เยนขึ้นไป','{n} เยน','{n} เยนขึ้นไปต่อเดือน','{a}–{b} เยน'],
    my:['ယန်း {n} နှင့်အထက်','ယန်း {n}','တစ်လလျှင် ယန်း {n} နှင့်အထက်','ယန်း {a}–{b}'],
    ne:['{n} येन वा सोभन्दा बढी','{n} येन','प्रति महिना {n} येन वा सोभन्दा बढी','{a}–{b} येन'],
    km:['{n} យ៉េន ឬច្រើនជាងនេះ','{n} យ៉េន','{n} យ៉េន ឬច្រើនជាងនេះ ក្នុងមួយខែ','{a}–{b} យ៉េន'],
    mn:['{n} иенээс дээш','{n} иен','сард {n} иенээс дээш','{a}–{b} иен'],
    si:['යෙන් {n} හෝ ඊට වැඩි','යෙන් {n}','මසකට යෙන් {n} හෝ ඊට වැඩි','යෙන් {a}–{b}'],
    tl:['{n} yen o higit pa','{n} yen','{n} yen o higit pa bawat buwan','{a}–{b} yen']
  };
  var DOT={id:1,vi:1};
  function lang(){ try{ return (window._trDocLang && window._trDocLang()) || 'en'; }catch(e){ return 'en'; } }
  function fmt(x,L){ return String(parseInt(String(x).replace(/,/g,''),10)).replace(/\B(?=(\d{3})+(?!\d))/g, DOT[L]?'.':','); }
  function tr(ja){
    var t=String(ja||'').normalize('NFKC').replace(/\s/g,'').replace(/^昇給額/,'').replace(/円[〜~]UP$/i,'円以上'), L=lang(), d=T[L]||T.en;
    // 「1,000円以上」「1,000円以上昇給(する)」「1,000円以上/月」「月額1,000円以上」「月額2000円の昇給」
    var m=t.match(/^(月額|月給)?([0-9][0-9,]*)円(以上)?(?:の)?(?:昇給(?:する)?|UP)?([/／]月)?$/);
    if(m){ var mon=!!(m[1]||m[4]); return (m[3]?(mon?d[2]:d[0]):d[1]).replace('{n}', fmt(m[2],L)); }
    // 「1,000円〜10,000円(程度)(昇給する)」
    m=t.match(/^(?:月額)?([0-9][0-9,]*)円?[〜~\-–ー]([0-9][0-9,]*)円(?:程度)?(?:昇給(?:する)?)?$/);
    if(m) return d[3].replace('{a}', fmt(m[1],L)).replace('{b}', fmt(m[2],L));
    return '';   // 「基本給の1〜3%」などは訳さない（手入力）
  }
  function fill(){
    try{
      var ja=document.getElementById('f_raiseAmount'), en=document.getElementById('f_raiseAmountEn'); if(!ja||!en) return;
      var want=tr(ja.value); if(!want) return;
      var cur=String(en.value||'').trim();
      if(cur && en.dataset.raTr!=='1' && cur!==String(ja.value||'').trim()) return;   // 手で入れた訳は触らない（日本語のまま写っている物は直す）
      if(cur===want) return;
      en.value=want; en.dataset.raTr='1'; en.setAttribute('data-autofill','1');
      try{ if(typeof p==='function') p(); }catch(e){}
    }catch(e){}
  }
  document.addEventListener('input', function(e){ var t=e.target; if(!t) return; if(t.id==='f_raiseAmountEn' && e.isTrusted){ delete t.dataset.raTr; return; } if(t.id==='f_raiseAmount') setTimeout(fill, 300); }, true);
  var tmr=null;
  function watch(){ var pa=document.getElementById('pageArea'); if(!pa || pa.__ofRaObs) return; pa.__ofRaObs=true;
    try{ new MutationObserver(function(){ if(tmr) return; tmr=setTimeout(function(){ tmr=null; fill(); }, 120); }).observe(pa,{childList:true}); }catch(e){} fill(); }
  if(document.readyState==='loading') document.addEventListener('DOMContentLoaded', function(){ setTimeout(watch, 150); }); else setTimeout(watch, 150);
  window.addEventListener('load', function(){ setTimeout(watch, 500); });
  window._ofRaiseAmtTr=tr;   // 試験用
})();


/* ============================================================
   ver.20261212.03: 1-6号 手当の「単価（合計に含めない）」ボタン
   ・夜勤手当「1回7,000円」のように、1回・1日あたりの単価で払う手当は、支払概算総額・手取りに足さない
   ・手当①〜⑥の金額の下にチェックを置く。チェックすると合計・換算時給・最低賃金の計算から外す（書類の金額の印字はそのまま）
   ・チェックの状態は雇用条件セットに a1Unit〜a6Unit（'1'）で保存（案シスの金額の値は変えない）
   ============================================================ */
(function(){
  if(!/(^|\/)1_6(_[a-z]{2,})?\.html$/.test(location.pathname)) return;
  if(window.__ofAllowUnit) return; window.__ofAllowUnit=true;
  var $=function(id){ return document.getElementById(id); };
  function idx(x){ if(typeof x==='number') return x; var m=String(x||'').match(/^es_a(\d)Amt$/); return m?+m[1]:0; }
  window._ofAllowUnit=function(x){ var i=idx(x); if(!i) return false; var h=$('es_a'+i+'Unit'); return !!(h && String(h.value||'').trim()==='1'); };
  function build(){
    for(var i=1;i<=6;i++){
      var am=$('es_a'+i+'Amt'); if(!am || $('es_a'+i+'Unit')) continue;
      var h=document.createElement('input'); h.type='hidden'; h.id='es_a'+i+'Unit';
      var lb=document.createElement('span'); lb.className='_ofUnitLb';   // label にすると「● 未保存」の目印が2つ付くので span（文字を押してもチェックが切り替わる）
      lb.style.cssText='display:inline-flex;align-items:center;gap:3px;margin-top:2px;font-size:11px;color:#555;font-weight:normal;cursor:pointer;white-space:nowrap;';
      lb.title='夜勤手当「1回7,000円」のように、1回・1日あたりの単価で払う手当はチェック。支払概算総額・手取り・換算時給に足しません（書類の金額はそのまま印字）';
      var cb=document.createElement('input'); cb.type='checkbox'; cb.id='_ofUnit'+i; cb.setAttribute('data-ui','i'+i); cb.style.cssText='width:auto;margin:0;';
      lb.appendChild(cb); lb.appendChild(document.createTextNode('単価（合計に含めない）'));
      lb.addEventListener('click', (function(c){ return function(ev){ if(ev.target===c) return; c.checked=!c.checked; c.dispatchEvent(new Event('change',{bubbles:true})); }; })(cb));
      var fg=am.closest('.fg')||am.parentElement; fg.appendChild(lb); fg.appendChild(h);
      cb.addEventListener('change', (function(n){ return function(){ var hd=$('es_a'+n+'Unit'); hd.value=this.checked?'1':''; mark(n);
        try{ if(window._ofMarkDirty) window._ofMarkDirty(hd); }catch(_e){}   // 「● 未保存」の目印（金額の見出しに付く）
        hd.dispatchEvent(new Event('input',{bubbles:true}));   // 合計を計算し直す（1-6号の合計自動計算は es_ の input で動く）
        try{ if(typeof window._p16TaxRecalc==='function') window._p16TaxRecalc(); }catch(_e){}   // 税金・社会保険料・雇用保険料も、変えたあとの給与で計算し直す（手入力の欄は差額だけ）
        try{ if(typeof _p16AutoCalcHourly==='function') _p16AutoCalcHourly(true); }catch(_e){}
        try{ if(typeof window.p==='function') window.p(); }catch(_e){}
        try{ if(typeof showToast==='function') showToast(this.checked?'🔢 この手当は単価なので、支払概算総額・税金・社会保険料・手取りの計算に入れないようにしました':'🔢 この手当を、支払概算総額・税金・社会保険料・手取りの計算に戻しました', 4000); }catch(_e){}
      }; })(i));
    }
  }
  function mark(i){ var cb=$('_ofUnit'+i), am=$('es_a'+i+'Amt'); if(!cb||!am) return; am.style.textDecoration=''; am.title=cb.checked?'単価（合計に含めない）':''; var lb=cb.parentElement; if(lb){ lb.style.color=cb.checked?'#b45309':'#555'; lb.style.fontWeight=cb.checked?'700':'normal'; } }
  var _ref=null, _fixT=null;
  /* 案件を開いたとき：単価の手当があれば、支払概算総額・税金・社会保険料・雇用保険料・手取りを計算し直す。
     案シスで所属機関を保存すると、案シスの自動計算が単価の手当も足した額に戻すことがあるため（案シス側が対応するまでのつなぎ）。
     手で入れた欄（支払概算総額・手取りを手入力、控除の手入力）はこれまでどおり上書きしない */
  function fixOnLoad(){
    try{
      var any=false; for(var i=1;i<=6;i++) if(window._ofAllowUnit(i) && _mw16_num('es_a'+i+'Amt')) any=true;
      if(!any || (typeof _editMode!=='undefined' && _editMode) || window._htmlFrozen) return;
      var IDS=['es_salaryTotal','es_deductTax','es_deductSocialIns','es_deductEmpIns','es_deductTotal','es_netPay'], b={};
      IDS.forEach(function(id){ var e=$(id); b[id]=e?e.value:''; });
      var h=$('es_a1Unit')||$('es_a2Unit'); if(h) h.dispatchEvent(new Event('input',{bubbles:true}));   // 合計（ページ側の自動計算）
      try{ if(typeof window._p16TaxRecalc==='function') window._p16TaxRecalc(); }catch(_e){}
      if(h) h.dispatchEvent(new Event('input',{bubbles:true}));   // 税を直したあとの控除合計・手取り
      var ch=[]; IDS.forEach(function(id){ var e=$(id); if(e && e.value!==b[id]){ ch.push(id); try{ if(window._ofMarkDirty) window._ofMarkDirty(e); }catch(_e){} } });
      if(ch.length && !window._docCheckMode && typeof showToast==='function') showToast('🔢 単価の手当を除いて、支払概算総額・税金・手取りを計算し直しました（'+ch.length+'か所）。保存すると案シスにも入ります', 6000);
    }catch(e){ console.warn('[単価の手当]', e); }
  }
  window._ofAllowUnitFix=fixOnLoad;   // 試験用
  function sync(){   // 案件・雇用条件セットを読み込んだとき（保存してあった a1Unit が入る）にチェックを合わせる
    var L=window._empLoadedSet;
    if(L && L!==_ref){ _ref=L; var ch=null;   // 別のセットを開いたとき、前のセットのチェックが残らないように
      for(var k=1;k<=6;k++){ var hd=$('es_a'+k+'Unit'); if(!hd) continue; var w=String(L['a'+k+'Unit']||'')==='1'?'1':''; if(hd.value!==w){ hd.value=w; ch=hd; } }
      if(ch) try{ ch.dispatchEvent(new Event('input',{bubbles:true})); }catch(_e){}
      clearTimeout(_fixT); _fixT=setTimeout(fixOnLoad, 2500);
    }
    for(var i=1;i<=6;i++){ var cb=$('_ofUnit'+i); if(!cb) continue; var on=window._ofAllowUnit(i); if(cb.checked!==on){ cb.checked=on; mark(i); } }
  }
  build(); setInterval(sync, 800);
  if(document.readyState==='loading') document.addEventListener('DOMContentLoaded', build);
})();
// ver.20261226.01: 案シス（https://ansys.gyosei-cambo.com）から開かれたときの「橋」。
//   2026/12/21 に案シスの住所が変わってから、Saysay（ofusa2026.github.io/docs）は案シスから見て別のサイトになり、
//   案シスは Saysay の画面の中（contentDocument）を読めなくなった。電子署名のPDF作成・署名用HTML・直接編集版のプレビューが止まっていた。
//   そこで、中を読む仕事を Saysay の中でして、できたものを postMessage で案シスに返す。
//   ・受け取るのは案シスの住所から来た知らせだけ。返すのも、その住所あてだけ（ほかのサイトには渡さない）。
//   ・OFUSA_AUTH：案シスのログインの鍵を、この画面の中だけで使う（保存しない。別のサイトの枠の中では Saysay のログインが共有されないため）。
//   ・OFUSA_RENDER：案件を読み込み、描画が落ち着いて書体が届いてから、PDF（mode:'pdf'）か画面のHTML（mode:'html'）を返す。
//   ・OFUSA_SSED_PREVIEW：直接編集版のHTMLを用紙に入れて見せる（?ssed_preview=1 で開いたときだけ）。
//   PDFの作り方は案シスの _saysayRenderPdfB64 と同じ：同じ書類をもう1つ枠で開いて案件を読み込み、外から html2canvas＋jsPDF で撮る
//   （未入力の目印を消す・チェック欄の置き換え・近くの文字の位置も同じ）。言語版（document.write で作る画面）の中で撮ると
//   「Unable to find element in cloned iframe」になるため、前の案シスと同じく外から撮る。
(function(){
  if(window.__ofusaBridge || window.parent===window) return; window.__ofusaBridge=true;   // 枠の中で開かれたときだけ
  var ALLOW=['https://ansys.gyosei-cambo.com'];
  function loadJs(u){ return new Promise(function(res,rej){ var s=document.createElement('script'); s.src=u; s.onload=res; s.onerror=function(){ rej(new Error('読み込めません: '+u)); }; document.head.appendChild(s); }); }
  // 子の枠（同じ書類をもう1つ開いたもの）が案件を読み終えて、画面の書き換えが落ち着くまで待つ（案シスの _saysayWaitReady と同じ決まり）
  async function waitReady(fr, send){
    var w=fr.contentWindow, d=fr.contentDocument, t0=Date.now();
    var st={pend:0, saw:false, lastNet:t0, lastMut:t0};
    try{
      var of=w.fetch;
      if(of && !w.__ofusaFetchWrapped){
        w.__ofusaFetchWrapped=true;
        w.fetch=function(){
          st.pend++; st.saw=true; st.lastNet=Date.now();
          var pr; try{ pr=of.apply(this, arguments); }catch(e){ st.pend--; throw e; }
          return pr.then(function(x){ st.pend--; st.lastNet=Date.now(); return x; }, function(e){ st.pend--; st.lastNet=Date.now(); throw e; });
        };
      }
    }catch(e){}
    var mo=null;
    try{ mo=new (w.MutationObserver||MutationObserver)(function(){ st.lastMut=Date.now(); }); mo.observe(d.body||d.documentElement,{childList:true,subtree:true,characterData:true,attributes:true}); }catch(e){}
    send();
    var resent=false;
    await new Promise(function(res){
      var iv=setInterval(function(){
        var now=Date.now(), el=now-t0;
        if(!resent && el>=400 && !st.saw){ resent=true; send(); }
        var quiet=(now-st.lastMut>=300) && (now-st.lastNet>=250);
        if(el>=6000 || (el>=500 && st.pend===0 && quiet && (st.saw || el>=1500))){ clearInterval(iv); res(); }
      }, 80);
    });
    try{ if(mo) mo.disconnect(); }catch(e){}
  }
  function anchorList(pages){   // 案シスの _signAnchorList と同じ数え方（変えるときは両方）
    var out=[], cnt={};
    pages.forEach(function(pg,pi){
      var R=pg.getBoundingClientRect();
      Array.prototype.forEach.call(pg.querySelectorAll('*'), function(el){
        if(/^(SCRIPT|STYLE|TEMPLATE)$/.test(el.tagName)) return;
        if(el.closest('.ss-ov,[data-bind],.sign-field-placeholder')) return;
        var t=''; for(var c=el.firstChild;c;c=c.nextSibling){ if(c.nodeType===3) t+=c.nodeValue; }
        t=t.replace(/\s+/g,' ').trim();
        if(t.length<2 || t.length>80) return;
        var n=cnt[t]||0; cnt[t]=n+1;
        var r=el.getBoundingClientRect(); if(r.width<=0 || r.height<=0) return;
        out.push({t:t, n:n, pi:pi, x:r.left-R.left, y:r.top-R.top, pw:R.width, ph:R.height});
      });
    });
    return out;
  }
  async function makePdf(idoc, ori){
    await loadJs('https://cdnjs.cloudflare.com/ajax/libs/html2canvas/1.4.1/html2canvas.min.js');
    await loadJs('https://cdnjs.cloudflare.com/ajax/libs/jspdf/2.5.1/jspdf.umd.min.js');
    if(typeof html2canvas!=='function' || !window.jspdf) throw new Error('PDF生成ライブラリの読み込みに失敗しました');
    try{
      var _st=idoc.createElement('style');
      _st.textContent='span.f[data-bind][style*="monospace"]{visibility:hidden !important;}'
        +'.sign-field-placeholder{display:none !important;}'
        +'.fp,.fp-inner,.fp-case,.pn,.page-nav,.pn-btn,.doc-toolbar,.toolbar,.btns,.btn-row{display:none !important;}'
        +'body{margin:0 !important;padding:0 !important;background:#fff !important;}'
        +'.pp,#pageArea{margin:0 !important;padding:0 !important;}'
        +'.page-num-label{display:none !important;}';
      idoc.head.appendChild(_st);
    }catch(e){}
    try{
      Array.prototype.forEach.call(idoc.querySelectorAll('input[type=checkbox],input[type=radio]'), function(ip){
        var sp=idoc.createElement('span'), rd=(ip.type==='radio');
        sp.style.cssText='display:inline-block;width:1.1em;height:1.1em;border:1px solid #000;vertical-align:middle;margin-right:4px;'
          +'background:#fff;box-sizing:border-box;position:relative;text-align:center;line-height:1em;font-size:1em;font-weight:700;'+(rd?'border-radius:50%;':'');
        if(ip.checked) sp.textContent=rd?'●':'✓';
        ip.parentNode.replaceChild(sp, ip);
      });
    }catch(e){}
    var getPages=function(){ return Array.prototype.filter.call(idoc.querySelectorAll('.doc'), function(d){ return !d.querySelector('.doc'); }); };
    var pages=getPages();
    if(!pages.length) throw new Error('用紙(.doc)が見つかりません');
    var anchors=[]; try{ anchors=anchorList(pages); }catch(e){}
    var jsPDF=window.jspdf.jsPDF, pdf=null, place=[], MM2PT=72/25.4;
    for(var i=0;i<pages.length;i++){
      // 書類は案件を読んだあとも訳の入れ直し（5.5秒）・自動入力（7秒）で書き直されることがある。撮っている途中で用紙が入れ替わったら、
      //   少し待って用紙を探し直し、同じ枚目を撮り直す（3回まで）
      var cv=null, _lastErr=null;
      for(var _k=0;_k<3 && !cv;_k++){
        if(_k || !pages[i].isConnected){ await new Promise(function(r){ setTimeout(r,600); }); pages=getPages(); if(i>=pages.length) break; }
        try{ cv=await html2canvas(pages[i],{scale:2,backgroundColor:'#ffffff',useCORS:true,allowTaint:true,logging:false}); }catch(_c){ _lastErr=_c; }
      }
      if(!cv) throw new Error((i+1)+'枚目を撮れませんでした：'+((_lastErr&&_lastErr.message)||_lastErr||'用紙がありません'));
      var o=ori || ((cv.width>cv.height)?'landscape':'portrait');
      if(!pdf) pdf=new jsPDF({orientation:o,unit:'mm',format:'a4'}); else pdf.addPage('a4', o);
      var W=pdf.internal.pageSize.getWidth(), H=pdf.internal.pageSize.getHeight();
      var iw=W, ih=cv.height*iw/cv.width; if(ih>H){ ih=H; iw=cv.width*ih/cv.height; }
      var ox=(W-iw)/2, oy=(H-ih)/2;
      pdf.addImage(cv.toDataURL('image/jpeg',0.92),'JPEG',ox,oy,iw,ih,undefined,'FAST');
      place.push({W:W*MM2PT, H:H*MM2PT, ox:ox*MM2PT, oy:oy*MM2PT, iw:iw*MM2PT, ih:ih*MM2PT});
    }
    return { b64: pdf.output('datauristring').split(',')[1], pages: pages.length, place: place, anchors: anchors };
  }
  var busy=false;
  window.addEventListener('message', async function(e){
    var d=e.data; if(!d || typeof d!=='object' || ALLOW.indexOf(e.origin)<0) return;
    if(window.parent===window || e.source!==window.parent) return;   // 案シスの画面の中の枠として開かれたときだけ
    var reply=function(o){ try{ e.source.postMessage(Object.assign({type:'OFUSA_RENDER_RES', id:d.id}, o), e.origin); }catch(_e){} };
    if(d.type==='OFUSA_AUTH'){
      var t=String(d.token||'');
      if(/^eyJ[\w-]+\.[\w-]+\.[\w-]+$/.test(t) && _jwtExpMs(t)>Date.now()){ try{ window.__OFUSA_SB_TOKEN=t; _sbLearnSkew(t); }catch(_e){} }
      return;
    }
    if(d.type==='OFUSA_SSED_PREVIEW'){
      if(!/[?&]ssed_preview=1/.test(location.search)) return;
      var pa=document.getElementById('pageArea'), html=String(d.html||'');
      if(pa) pa.innerHTML=html;
      else document.body.innerHTML='<div style="padding:20px;font-family:sans-serif;">書類ページに pageArea が見つからないため、HTMLだけを表示します。</div><div>'+html+'</div>';
      if(d.fontSize){ try{ window._fontSize=+d.fontSize; if(typeof window._applyFontSize==='function') window._applyFontSize(); }catch(_e){} }
      return;
    }
    if(d.type!=='OFUSA_RENDER') return;
    if(busy){ reply({ok:false, error:'この枠は作成中です'}); return; }
    busy=true;
    var fr=null;
    try{
      var info=d.info||{};
      var u=new URL(location.href); u.hash=''; u.searchParams.set('_brc','1');
      fr=document.createElement('iframe');
      fr.style.cssText='position:fixed;left:-99999px;top:0;width:900px;height:1600px;border:none;';
      await new Promise(function(res){ fr.onload=function(){ res(); }; setTimeout(res, 15000); fr.src=u.toString(); document.body.appendChild(fr); });
      try{ fr.contentWindow.__OFUSA_SB_TOKEN=window.__OFUSA_SB_TOKEN; }catch(_t){}
      await waitReady(fr, function(){ try{ fr.contentWindow.postMessage({type:'SELECT_CASE', info:info}, '*'); }catch(_e){} });
      try{ var fw=fr.contentWindow; if(typeof fw.saysayFontsReady==='function') await fw.saysayFontsReady(20000); else if(fr.contentDocument.fonts) await Promise.race([fr.contentDocument.fonts.ready, new Promise(function(r){ setTimeout(r,8000); })]); }catch(_f){}
      if(d.mode==='html'){ reply({ok:true, html:fr.contentDocument.documentElement.outerHTML}); return; }
      var r=await makePdf(fr.contentDocument, d.ori||'');
      reply({ok:true, b64:r.b64, pages:r.pages, place:r.place, anchors:r.anchors});
    }catch(err){ reply({ok:false, error:String((err&&err.message)||err)}); }
    finally{ busy=false; try{ if(fr) fr.remove(); }catch(_r){} }
  });
  // 用意ができたことを案シスに知らせる（案シスは onload のあとこれを待ってから頼む）
  try{ if(window.parent!==window) ALLOW.forEach(function(o){ try{ window.parent.postMessage({type:'OFUSA_BRIDGE_READY'}, o); }catch(_e){} }); }catch(_e){}
})();
