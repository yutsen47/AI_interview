# 識相 AI 自動化面試官｜修復後檢查

2026-12-28 · 本機 Chromium 161.0.8219.4 · Playwright · DPR 1

**本機顯示已複查，公開授權仍待確認。** V2-007 可見姓名、履歷檔名和面試紀錄，V2-017 有清楚人像、逐字稿與摘要。V2-004、008、023 涉及測試帳號或企業職缺資訊。現有素材無法證明展示授權，請在公開前核實，未獲授權時改用已授權素材。新舊全頁截圖也應限制分享。本次沒有部署或提交 Git。

## 修改與對照

|檔案|原先問題與本次處理|
|---|---|
|index.html|白底架構圖重複、圖說側擠 → V2-008 首圖與下方圖說，架構圖只保留於架構段。三篇圖文改四張功能卡，流程四步，貢獻兩欄。|
|team.html|保留六人和待補欄位，拆開單行標記。桌面兩欄，手機單欄且照片置頂。頁高因此增加。|
|system01.html|六段重排。登入與註冊並列，履歷改用 007，模式以雙卡區分，流程改 020 並限制 360px。|
|system02.html|七段重排。待機、風格、聲音、逐字稿與觀察三態分開。回放連到報告，授權採 009 並連到求職者頁的 010，避免重複長圖。|
|system03.html|七段重排。以 017、005、006、018 取代舊分數與雷達圖。企業紀錄與職缺分開，024 不展示，題庫和管理員權限採文字。|
|css/style.css|重整舊版及末段重複規則。內容上限 1400px，橫圖 1120px、直圖 360–430px。圖片保留自然比例，無水平隱藏、縮放或燈箱。|
|js/script.js|增加 Escape、焦點返回與選單狀態同步，保留目前頁、進場及光暈，移除無元素的波形邏輯。|
|js/showcase.js、README.txt|五頁均只載入 script.js。舊搜尋、語言切換、表單、觀察與角色分頁腳本維持未載入，保留既有未提交內容，僅清除檔尾空白行。說明檔同步標示。|

## 實測

透過本機 HTTP 載入，等待字型、分段捲動、圖片解碼，再回頂擷取 fullPage。核對 PNG 與文件尺寸並檢視 25 張縮圖。下表數值為全頁高度 px，點選可看原圖。原先未拍 1024。

- 最終 25 組均無 console.error、pageerror、HTTP ≥400、失敗請求、破圖、文件超寬、檢查元素越界或未進場 reveal。首輪 390 在選單導向首頁後立即換頁曾出現 ERR_ABORTED，改等網路閒置再切換，五頁重測未重現。
- 逐頁比對文字範圍、卡片、圖片與圖說。未測到明顯文字交疊或圖說側排。桌面短文對直圖仍有自然留白。手機完整介面圖內的小字較難閱讀，功能另有文字說明。
- 圖片核對 naturalWidth、naturalHeight、宣告尺寸、展示比例、圖說位置、無連結或按鈕包覆、pointer-events 為 none。未禁止瀏覽器本身的頁面縮放。
- 768 與 390 各頁測試選單開啟、Escape 收合與焦點返回、重開後點首項至首頁。各頁目前頁標記一個。本地 href 與雜湊目標逐項核對，未逐條點擊。
- 另外五頁各測 619、620、621、719、720、721、799、800、801、999、1000、1001 × 900，共 60 組。減少動態效果模式下核對文字與圖片邊界、文件寬度、reveal 可見及零過渡時間。未另存這些尺寸的截圖。
- node --check 兩檔及 git diff --check 成功，Git 另提示換行轉換。未測實體手機、Safari、Firefox 或正式部署環境。

|視窗與新版截圖|舊高|新高|圖片數|導覽|
|---|---:|---:|---:|---|
|[index-1920x1080](WEBSITE_REVIEW_AFTER_SCREENSHOTS/index-1920x1080.png)|[9838](WEBSITE_AUDIT_SCREENSHOTS/index-1920x1080.png)|4119|2|橫排|
|[index-1440x900](WEBSITE_REVIEW_AFTER_SCREENSHOTS/index-1440x900.png)|[9630](WEBSITE_AUDIT_SCREENSHOTS/index-1440x900.png)|3982|2|橫排|
|[index-1024x768](WEBSITE_REVIEW_AFTER_SCREENSHOTS/index-1024x768.png)|無|4087|2|橫排|
|[index-768x1024](WEBSITE_REVIEW_AFTER_SCREENSHOTS/index-768x1024.png)|[9580](WEBSITE_AUDIT_SCREENSHOTS/index-768x1024.png)|4717|2|開關、Esc、首頁|
|[index-390x844](WEBSITE_REVIEW_AFTER_SCREENSHOTS/index-390x844.png)|[9101](WEBSITE_AUDIT_SCREENSHOTS/index-390x844.png)|5477|2|開關、Esc、首頁|
|[team-1920x1080](WEBSITE_REVIEW_AFTER_SCREENSHOTS/team-1920x1080.png)|[1524](WEBSITE_AUDIT_SCREENSHOTS/team-1920x1080.png)|2163|0|橫排|
|[team-1440x900](WEBSITE_REVIEW_AFTER_SCREENSHOTS/team-1440x900.png)|[1519](WEBSITE_AUDIT_SCREENSHOTS/team-1440x900.png)|2097|0|橫排|
|[team-1024x768](WEBSITE_REVIEW_AFTER_SCREENSHOTS/team-1024x768.png)|無|2544|0|橫排|
|[team-768x1024](WEBSITE_REVIEW_AFTER_SCREENSHOTS/team-768x1024.png)|[1648](WEBSITE_AUDIT_SCREENSHOTS/team-768x1024.png)|2544|0|開關、Esc、首頁|
|[team-390x844](WEBSITE_REVIEW_AFTER_SCREENSHOTS/team-390x844.png)|[2696](WEBSITE_AUDIT_SCREENSHOTS/team-390x844.png)|4176|0|開關、Esc、首頁|
|[system01-1920x1080](WEBSITE_REVIEW_AFTER_SCREENSHOTS/system01-1920x1080.png)|[8530](WEBSITE_AUDIT_SCREENSHOTS/system01-1920x1080.png)|4742|6|橫排|
|[system01-1440x900](WEBSITE_REVIEW_AFTER_SCREENSHOTS/system01-1440x900.png)|[8264](WEBSITE_AUDIT_SCREENSHOTS/system01-1440x900.png)|4601|6|橫排|
|[system01-1024x768](WEBSITE_REVIEW_AFTER_SCREENSHOTS/system01-1024x768.png)|無|4356|6|橫排|
|[system01-768x1024](WEBSITE_REVIEW_AFTER_SCREENSHOTS/system01-768x1024.png)|[6609](WEBSITE_AUDIT_SCREENSHOTS/system01-768x1024.png)|5216|6|開關、Esc、首頁|
|[system01-390x844](WEBSITE_REVIEW_AFTER_SCREENSHOTS/system01-390x844.png)|[5359](WEBSITE_AUDIT_SCREENSHOTS/system01-390x844.png)|5360|6|開關、Esc、首頁|
|[system02-1920x1080](WEBSITE_REVIEW_AFTER_SCREENSHOTS/system02-1920x1080.png)|[8521](WEBSITE_AUDIT_SCREENSHOTS/system02-1920x1080.png)|4858|8|橫排|
|[system02-1440x900](WEBSITE_REVIEW_AFTER_SCREENSHOTS/system02-1440x900.png)|[8299](WEBSITE_AUDIT_SCREENSHOTS/system02-1440x900.png)|4710|8|橫排|
|[system02-1024x768](WEBSITE_REVIEW_AFTER_SCREENSHOTS/system02-1024x768.png)|無|4528|8|橫排|
|[system02-768x1024](WEBSITE_REVIEW_AFTER_SCREENSHOTS/system02-768x1024.png)|[6939](WEBSITE_AUDIT_SCREENSHOTS/system02-768x1024.png)|5729|8|開關、Esc、首頁|
|[system02-390x844](WEBSITE_REVIEW_AFTER_SCREENSHOTS/system02-390x844.png)|[6081](WEBSITE_AUDIT_SCREENSHOTS/system02-390x844.png)|5430|8|開關、Esc、首頁|
|[system03-1920x1080](WEBSITE_REVIEW_AFTER_SCREENSHOTS/system03-1920x1080.png)|[9811](WEBSITE_AUDIT_SCREENSHOTS/system03-1920x1080.png)|5783|6|橫排|
|[system03-1440x900](WEBSITE_REVIEW_AFTER_SCREENSHOTS/system03-1440x900.png)|[9593](WEBSITE_AUDIT_SCREENSHOTS/system03-1440x900.png)|5534|6|橫排|
|[system03-1024x768](WEBSITE_REVIEW_AFTER_SCREENSHOTS/system03-1024x768.png)|無|4771|6|橫排|
|[system03-768x1024](WEBSITE_REVIEW_AFTER_SCREENSHOTS/system03-768x1024.png)|[7650](WEBSITE_AUDIT_SCREENSHOTS/system03-768x1024.png)|5445|6|開關、Esc、首頁|
|[system03-390x844](WEBSITE_REVIEW_AFTER_SCREENSHOTS/system03-390x844.png)|[7187](WEBSITE_AUDIT_SCREENSHOTS/system03-390x844.png)|5172|6|開關、Esc、首頁|

## 所需圖片清單

共 22 處、21 個不同 PNG，以下路徑都存在並已在本機載入。assets/0529_V3/ 目前未追蹤，若以 Git 發布須另納入表列素材。未修改原圖、舊報告或舊截圖。team.html 使用照片占位。

|位置|相對路徑|圖意|原始|1920|1440|1024|768|390|
|---|---|---|---|---|---|---|---|---|
|index.html:41|assets/0529_V3/DOC02_ANNOTATED_V2_IMAGE_008.png|正式與練習面試切換及職缺搜尋列表|1994×1504|792×597|734×554|522×394|691×521|351×265|
|index.html:124|assets/0529_V3/DOC04_PROJECT_OVERVIEW_IMAGE_001.png|瀏覽器、後端服務、AI、資料庫與影音儲存之間的連線|1800×1000|1120×622|1120×622|922×512|691×384|351×195|
|system01.html:44|assets/0529_V3/DOC02_ANNOTATED_V2_IMAGE_022.png|帳號及密碼登入欄位|1040×1268|370×451|370×451|370×451|335×408|351×428|
|system01.html:48|assets/0529_V3/DOC02_ANNOTATED_V2_IMAGE_021.png|註冊時展開的角色選單|1080×1498|370×513|370×513|370×513|335×464|351×487|
|system01.html:62|assets/0529_V3/DOC02_ANNOTATED_V2_IMAGE_008.png|面試模式與職缺搜尋結果|1994×1504|792×597|734×554|522×394|691×521|351×265|
|system01.html:75|assets/0529_V3/DOC02_ANNOTATED_V2_IMAGE_007.png|個人檔案中的姓名、履歷上傳及歷史面試紀錄|974×1276|430×563|430×563|430×563|430×563|351×460|
|system01.html:109|assets/0529_V3/DOC02_ANNOTATED_V2_IMAGE_010.png|必要同意與選填表情觀察的獨立勾選欄位|1282×1398|430×469|430×469|430×469|430×469|351×383|
|system01.html:122|assets/0529_V3/DOC02_ANNOTATED_V2_IMAGE_020.png|求職者從選擇職缺到完成面試及查看報告的流程圖|1046×1804|360×621|360×621|360×621|360×621|351×605|
|system02.html:43|assets/0529_V3/DOC02_ANNOTATED_V2_IMAGE_011.png|即時面試室尚未開始對話的待機介面|3002×1634|1120×610|1120×610|922×502|691×376|351×191|
|system02.html:57|assets/0529_V3/DOC02_ANNOTATED_V2_IMAGE_002.png|引導式、嚴謹及專注專業能力選項|842×186|689×152|637×141|450×99|335×74|351×78|
|system02.html:61|assets/0529_V3/DOC02_ANNOTATED_V2_IMAGE_025.png|面試官聲音選單|840×118|689×97|637×89|450×63|335×47|351×49|
|system02.html:76|assets/0529_V3/DOC02_ANNOTATED_V2_IMAGE_013.png|逐字稿依時間列出面試官、候選人與延伸追問|822×1130|430×591|430×591|430×591|430×591|351×483|
|system02.html:99|assets/0529_V3/DOC02_ANNOTATED_V2_IMAGE_009.png|資料蒐集與處理授權同意書內容|1298×1458|430×483|430×483|430×483|430×483|351×394|
|system02.html:115|assets/0529_V3/DOC02_ANNOTATED_V2_IMAGE_014.png|狀態參考顯示觀察中|530×262|452×223|417×206|293×145|530×262|351×174|
|system02.html:119|assets/0529_V3/DOC02_ANNOTATED_V2_IMAGE_015.png|狀態更新為微笑動作|450×228|450×228|417×211|293×148|450×228|351×178|
|system02.html:123|assets/0529_V3/DOC02_ANNOTATED_V2_IMAGE_016.png|資料不足，無法判定|476×278|452×264|417×244|293×171|476×278|351×205|
|system03.html:43|assets/0529_V3/DOC02_ANNOTATED_V2_IMAGE_017.png|四級能力報告上方的面試錄影、逐字稿時間點與摘要|2130×1592|1120×837|1120×837|922×689|691×517|351×262|
|system03.html:57|assets/0529_V3/DOC02_ANNOTATED_V2_IMAGE_005.png|具體例證及回答組織的評估內容|1992×1366|689×472|637×437|450×308|335×229|351×241|
|system03.html:61|assets/0529_V3/DOC02_ANNOTATED_V2_IMAGE_006.png|職務需求及問題解決的評估內容|1966×1476|689×517|637×478|450×338|335×251|351×264|
|system03.html:75|assets/0529_V3/DOC02_ANNOTATED_V2_IMAGE_018.png|逐題回饋中的回答證據與改善建議|2040×1456|792×565|734×524|522×373|691×493|351×251|
|system03.html:108|assets/0529_V3/DOC02_ANNOTATED_V2_IMAGE_004.png|企業端的候選人與職缺搜尋欄及面試紀錄列表|694×1010|430×626|430×626|430×626|430×626|351×511|
|system03.html:122|assets/0529_V3/DOC02_ANNOTATED_V2_IMAGE_023.png|企業職缺列表及新增、編輯職缺入口|1894×1520|792×636|734×589|522×419|691×555|351×282|
