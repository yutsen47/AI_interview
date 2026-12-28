# SHIKISO 網站檢查報告｜2026-12-28

範圍為工作目錄現況，含未追蹤資產。僅新增報告及截圖。高＝內容誤導、裁切或發布缺檔風險，中＝可讀性或版面問題，低＝維護與一致性。

**優先處理圖片對應與首頁圖說。** 五頁均能載入，但多個功能的圖片與文字不同。首頁同時受舊版 Flex 容器和新版滿寬圖片影響。

## 1. 專案完整路徑清單

檢查前快照，含空目錄及隱藏占位檔。省略 .git/ 內部資料庫，新增輸出另見第 3 節。

~~~text
.git/
README.txt
assets/
assets/0529_V3/
assets/0529_V3/DOC01_0529_V3_IMAGE_001.png
assets/0529_V3/DOC01_0529_V3_IMAGE_002.png
assets/0529_V3/DOC01_0529_V3_IMAGE_003.png
assets/0529_V3/DOC01_0529_V3_IMAGE_004.png
assets/0529_V3/DOC01_0529_V3_IMAGE_005.png
assets/0529_V3/DOC01_0529_V3_IMAGE_006.png
assets/0529_V3/DOC01_0529_V3_IMAGE_007.png
assets/0529_V3/DOC01_0529_V3_IMAGE_008.png
assets/0529_V3/DOC01_0529_V3_IMAGE_009.png
assets/0529_V3/DOC01_0529_V3_IMAGE_010.png
assets/0529_V3/DOC02_ANNOTATED_V2_IMAGE_001.png
assets/0529_V3/DOC02_ANNOTATED_V2_IMAGE_002.png
assets/0529_V3/DOC02_ANNOTATED_V2_IMAGE_003.png
assets/0529_V3/DOC02_ANNOTATED_V2_IMAGE_004.png
assets/0529_V3/DOC02_ANNOTATED_V2_IMAGE_005.png
assets/0529_V3/DOC02_ANNOTATED_V2_IMAGE_006.png
assets/0529_V3/DOC02_ANNOTATED_V2_IMAGE_007.png
assets/0529_V3/DOC02_ANNOTATED_V2_IMAGE_008.png
assets/0529_V3/DOC02_ANNOTATED_V2_IMAGE_009.png
assets/0529_V3/DOC02_ANNOTATED_V2_IMAGE_010.png
assets/0529_V3/DOC02_ANNOTATED_V2_IMAGE_011.png
assets/0529_V3/DOC02_ANNOTATED_V2_IMAGE_012.png
assets/0529_V3/DOC02_ANNOTATED_V2_IMAGE_013.png
assets/0529_V3/DOC02_ANNOTATED_V2_IMAGE_014.png
assets/0529_V3/DOC02_ANNOTATED_V2_IMAGE_015.png
assets/0529_V3/DOC02_ANNOTATED_V2_IMAGE_016.png
assets/0529_V3/DOC02_ANNOTATED_V2_IMAGE_017.png
assets/0529_V3/DOC02_ANNOTATED_V2_IMAGE_018.png
assets/0529_V3/DOC02_ANNOTATED_V2_IMAGE_019.png
assets/0529_V3/DOC02_ANNOTATED_V2_IMAGE_020.png
assets/0529_V3/DOC02_ANNOTATED_V2_IMAGE_021.png
assets/0529_V3/DOC02_ANNOTATED_V2_IMAGE_022.png
assets/0529_V3/DOC02_ANNOTATED_V2_IMAGE_023.png
assets/0529_V3/DOC02_ANNOTATED_V2_IMAGE_024.png
assets/0529_V3/DOC02_ANNOTATED_V2_IMAGE_025.png
assets/0529_V3/DOC03_ANNOTATED_IMAGE_001.png
assets/0529_V3/DOC03_ANNOTATED_IMAGE_002.png
assets/0529_V3/DOC03_ANNOTATED_IMAGE_003.png
assets/0529_V3/DOC03_ANNOTATED_IMAGE_004.png
assets/0529_V3/DOC03_ANNOTATED_IMAGE_005.png
assets/0529_V3/DOC03_ANNOTATED_IMAGE_006.png
assets/0529_V3/DOC03_ANNOTATED_IMAGE_007.png
assets/0529_V3/DOC03_ANNOTATED_IMAGE_008.png
assets/0529_V3/DOC03_ANNOTATED_IMAGE_009.png
assets/0529_V3/DOC03_ANNOTATED_IMAGE_010.png
assets/0529_V3/DOC03_ANNOTATED_IMAGE_011.png
assets/0529_V3/DOC04_PROJECT_OVERVIEW_IMAGE_001.png
assets/0529_V3/IMAGE_INDEX.txt
assets/0529_V3/IMAGE_OVERVIEW.jpg
assets/IMAGE_INDEX.txt
assets/IMAGE_OVERVIEW.jpg
assets/PROJECT_OVERVIEW/
assets/PROJECT_OVERVIEW/project_overview_01.png
assets/images/
assets/images/system/
assets/images/system/.gitkeep
assets/images/team/
assets/images/team/.gitkeep
css/
css/style.css
index.html
js/
js/script.js
js/showcase.js
system01.html
system02.html
system03.html
team.html
~~~

## 2. Git 快照

**工作目錄在檢查期間有變動。** 以下列出首次檢查結果。結束前再次列目錄與執行 Git 狀態檢查時，原先未追蹤的 assets/IMAGE_INDEX.txt 和 assets/IMAGE_OVERVIEW.jpg 已不在原路徑。原因未確認，本次未對這兩檔執行任何寫入、移動、刪除或還原。0529_V3/ 內的同名檔仍在，五頁均不引用這兩個根層檔案。另新增 WEBSITE_AUDIT.md 和 WEBSITE_AUDIT_SCREENSHOTS/。

~~~text
$ git status --short
 M css/style.css
 M index.html
 M js/showcase.js
 M system01.html
 M system02.html
 M system03.html
 M team.html
?? assets/0529_V3/
?? assets/IMAGE_INDEX.txt
?? assets/IMAGE_OVERVIEW.jpg
?? assets/PROJECT_OVERVIEW/
~~~

~~~text
$ git diff --stat
 css/style.css  |  451 +++++++++++++++++++++++-
 index.html     | 1063 ++++++++------------------------------------------------
 js/showcase.js |   31 +-
 system01.html  |  192 +++++-----
 system02.html  |  489 +++++---------------------
 system03.html  |  378 ++++++--------------
 team.html      |   36 +-
 7 files changed, 902 insertions(+), 1738 deletions(-)
~~~

~~~text
$ git log -5 --oneline
5917afd 系統頁面
269aa54 調整
f08488c 二版 精緻
0151c3f 程式格式整理
617e8e0 初版
~~~

~~~text
$ git diff --check
js/showcase.js:213: new blank line at EOF.
~~~

七檔均為未暫存修改。首頁縮減、三個系統頁改為靜態圖文，團隊欄位與排版改動，CSS 末端加入整套尺寸和分欄規則，showcase.js 修改示意文案等。未追蹤的兩個資產目錄及兩份索引／預覽不計入 diff 統計。**高** 若只發布已追蹤檔，五頁現用的 DOC 圖將缺失。diff --check 結束碼 2，showcase.js:213 多出空白行。另有 style.css、showcase.js、team.html 的 LF → CRLF 提示。

按提交檔案與統計回看，5917afd 更新三系統頁、首頁、CSS、README 並含 showcase.js（+2729/−83）。269aa54 調整 CSS 與 script.js（+153/−13）。f08488c 改為多頁、分離 css/ 與 js/ 並加入圖片占位（+2885/−2586）。0151c3f 整理根目錄 HTML、CSS、JS（+2946/−220）。617e8e0 建立首頁、樣式、腳本及說明（+253）。

## 3. 瀏覽器與全頁截圖

透過 127.0.0.1 靜態 HTTP 服務，以 Playwright Chromium 161.0.8219.4、DPR 1、一般動畫、桌面瀏覽器變更視窗測試。初次沙箱拒絕本機連線，獲准後重跑。等待字型、兩次分段捲動、圖片解碼及動畫穩定後回頂 fullPage 截圖，核對 PNG 尺寸並檢視全部縮圖。數值為 CSS px。錯誤含 console.error、pageerror、請求失敗與 HTTP ≥400。

|頁面與視窗（點開原圖）|PNG 全頁|錯誤|破圖|文件超寬 px|未顯示 reveal|目前頁標記|導覽高 / H1 頂端|
|---|---|---|---|---|---|---|---|
|[index-1920x1080](WEBSITE_AUDIT_SCREENSHOTS/index-1920x1080.png)|1920×9838|0|0|0|0|1|82 / 256|
|[index-1440x900](WEBSITE_AUDIT_SCREENSHOTS/index-1440x900.png)|1440×9630|0|0|0|0|1|82 / 259|
|[index-768x1024](WEBSITE_AUDIT_SCREENSHOTS/index-768x1024.png)|768×9580|0|0|0|0|1|82 / 188|
|[index-390x844](WEBSITE_AUDIT_SCREENSHOTS/index-390x844.png)|390×9101|0|0|0|0|1|70 / 160|
|[team-1920x1080](WEBSITE_AUDIT_SCREENSHOTS/team-1920x1080.png)|1920×1524|0|0|0|0|1|82 / 152|
|[team-1440x900](WEBSITE_AUDIT_SCREENSHOTS/team-1440x900.png)|1440×1519|0|0|0|0|1|82 / 152|
|[team-768x1024](WEBSITE_AUDIT_SCREENSHOTS/team-768x1024.png)|768×1648|0|0|0|0|1|82 / 159|
|[team-390x844](WEBSITE_AUDIT_SCREENSHOTS/team-390x844.png)|390×2696|0|0|0|0|1|70 / 134|
|[system01-1920x1080](WEBSITE_AUDIT_SCREENSHOTS/system01-1920x1080.png)|1920×8530|0|0|0|0|1|82 / 152|
|[system01-1440x900](WEBSITE_AUDIT_SCREENSHOTS/system01-1440x900.png)|1440×8264|0|0|0|0|1|82 / 152|
|[system01-768x1024](WEBSITE_AUDIT_SCREENSHOTS/system01-768x1024.png)|768×6609|0|0|0|0|1|82 / 152|
|[system01-390x844](WEBSITE_AUDIT_SCREENSHOTS/system01-390x844.png)|390×5359|0|0|0|0|1|70 / 134|
|[system02-1920x1080](WEBSITE_AUDIT_SCREENSHOTS/system02-1920x1080.png)|1920×8521|0|0|0|0|1|82 / 152|
|[system02-1440x900](WEBSITE_AUDIT_SCREENSHOTS/system02-1440x900.png)|1440×8299|0|0|0|0|1|82 / 152|
|[system02-768x1024](WEBSITE_AUDIT_SCREENSHOTS/system02-768x1024.png)|768×6939|0|0|0|0|1|82 / 152|
|[system02-390x844](WEBSITE_AUDIT_SCREENSHOTS/system02-390x844.png)|390×6081|0|0|0|0|1|70 / 134|
|[system03-1920x1080](WEBSITE_AUDIT_SCREENSHOTS/system03-1920x1080.png)|1920×9811|0|0|0|0|1|82 / 152|
|[system03-1440x900](WEBSITE_AUDIT_SCREENSHOTS/system03-1440x900.png)|1440×9593|0|0|0|0|1|82 / 152|
|[system03-768x1024](WEBSITE_AUDIT_SCREENSHOTS/system03-768x1024.png)|768×7650|0|0|0|0|1|82 / 152|
|[system03-390x844](WEBSITE_AUDIT_SCREENSHOTS/system03-390x844.png)|390×7187|0|0|0|0|1|70 / 134|


五頁 768 仍用橫排導覽。390 點開選單均為 y=70、高 210，點首項均抵達 index.html。展開會覆蓋頁首內容，收合時主標未被遮。文字 Range 框相交僅見首頁與系統頁 H1 的相鄰兩行，截圖未見明顯字形相壓。未做真機、跨引擎、逐字像素比對或每條連結逐一點擊。

## 4. HTML 與各頁判讀

- index.html　標籤堆疊異常 0，重複 ID 0，本地 href 目標缺失 0，H1 數 1

- team.html　標籤堆疊異常 0，重複 ID 0，本地 href 目標缺失 0，H1 數 1

- system01.html　標籤堆疊異常 0，重複 ID 0，本地 href 目標缺失 0，H1 數 1

- system02.html　標籤堆疊異常 0，重複 ID 0，本地 href 目標缺失 0，H1 數 1

- system03.html　標籤堆疊異常 0，重複 ID 0，本地 href 目標缺失 0，H1 數 1


以上採靜態標籤配對與實際 DOM 檢查，未執行完整 W3C 驗證。五頁 16–19 行共用頁首，頁尾另有導覽，屬不同用途。未見重複載入的模擬操作面板，圖片內的按鈕無互動。繁中為主，SHIKISO、AI、team:28 的 AI Interview 及圖內英文術語混用，屬低優先用語統一項。

|位置|程度|檢查結果|
|---|---|---|
|index.html:35–36、42–44、99–101|高|兩段導言重述功能。DOC04 架構圖重複做主視覺與架構說明，首圖圖說橫向擠壓並裁切。|
|index.html:79–93、114–122|中／高|標題說四個體驗，實有三篇 article。流程四步本身完整，上方卻是履歷清單。|
|team.html:28–34|中|六張卡皆有姓名，照片、系級、學號、介紹、心得仍待補。無 img 請求。桌面兩欄、390 單欄，卡內照片占位仍與文字並排。|
|system01.html:41–50、65–96|高|職缺長圖使短文上下空白，模式、同意、流程三處圖意錯位，模式說明只占桌面半排。|
|system02.html:30–32、45–89|高|首圖為面試室待機。設定、多語、回放、同意及觀察五個區塊均需重核，尤其同意書被當成回放。|
|system03.html:30–47、57–105|高|前兩張是不同報告畫面。逐題評估、角色比較、影片及管理員段落分別放了面試室、個人檔案、同意書、面試室。|


## 5. css/style.css 全檔檢查

|行號與選擇器|程度|原因與影響|
|---|---|---|
|42 body、355–359 .hero-visual、3975–4014 .static-figure img / figcaption|高|舊 Flex 預設橫排且置中，父層最大寬 760，圖片仍占 100%，圖說被排到右邊。overflow-x 隱藏越界。其餘一般 figure 圖說在下方。|
|176–181、1609、1718、3970–3973、4194 .hero|中|桌面 Grid 最小欄寬 360+620，另有間距及左右內距。1000 以下才改單欄，剛超過斷點有超寬風險（未額外實測）。720 以下保留 display:block，後加的 Grid 欄數無效。|
|355、1738、1935、3982 .hero-visual / .static-figure|中|手機 margin-top:46px 被後方 margin:0 重設，min-height 仍 320px，與 192px 高的圖片不匹配。|
|14、171、1714、1992、4017–4031 .section、.page-intro + .section、.candidate-flow 等|中|一般上下 60–92px，手機 58px。後段多類別再改 72–112px，連續兩段桌面可合計 224px。導言後首段因相鄰選擇器權重較高另有較小上距。|
|3986–3999、4033–4063、4105–4111 .static-figure img、.split-feature、.feature-editorial-row、.workflow-wide|高|滿寬自動高，未按直圖限高。1920 下 694×1010 放到 1440×2095，996×1596 放到 876×1402。Grid 垂直置中使相鄰短文上下留白。反向列於 4205–4222 重設順序，窄版文先圖後。|
|4033–4041、4113–4135、4224–4231、4301–4317 .mode-columns、.role-columns、.observation-policy、.access-layout|中|共用四欄且卡片至少 210px。system01:72–75、system03:66–69 僅兩卡，system02:91–95、system03:111–115 三卡。768 改兩欄，三卡末行留一格，390 單欄取消最小高度。|
|1044、1630、1804、4154–4165 .flow-line / .flow-step|中|後方 gap:18px 蓋過平板 30px 24px 和手機 22px。流程卡最小高 250px 到 620 才解除，手機仍保留時間線左內距 52px。|
|1599、1693 附近、3956、4283 .nav；1983、2385、3909、4251 .page-intro h1|低|後段導覽 14px 覆蓋平板 12px 與手機 15px。標題 clamp 多次重設，390 上限 42px 高於 768 的 40px。|
|3886–3906、4005–4014、4185–4192、4240–4247 .static-figure figcaption、.mode-columns p|中|圖說先 18，再 16，首頁 15，平板回到 17，手機 15。高權重卡片段落仍可維持 18，與手機一般 p 的 15 不同。|
|1944–1950、3600–3602|低|共四個 !important，三個縮減動態效果、一個 [hidden]。未見大量濫用。|

首頁 figure 實測（四捨五入，座標以頁面左上為原點）

|視窗寬|圖片 x / 寬|圖說 x / 寬 / 高|圖說右緣|
|---|---|---|---|
|1920|889 / 760|1649 / 63 / 149|1712|
|1440|625 / 760|1385 / 63 / 149|1448|
|768|11 / 676|687 / 70 / 168|757|
|390|-8 / 343|335 / 63 / 153|398|


## 6. JavaScript

- 兩檔 node --check 均成功。index:144、team:42、system01:105、system02:115、system03:124 各載入一次 js/script.js。未見同一目標的重複事件註冊，無 Lightbox 或 Zoom 初始化。
- 低｜js/script.js:7–35 依檔名設定 aria-current，切換 open 與 aria-expanded。五頁 HTML:18 按鈕名稱固定為開啟，展開後未更新，也未處理 Escape。38–53 捲動以 requestAnimationFrame 合併。
- 中｜js/script.js:57–82、css/style.css:1543–1557。首輪快速單次捲動曾見部分 reveal 尚未 visible（如 system02 1920 有 2 個）。等字型和圖片並重捲後均正常。可能與延遲載圖及尺寸變化有關，未證實永久消失或單一原因。
- 低｜js/script.js:86–120 .waveform、.mini-wave 五頁無對象，有防護，對應 CSS:445、804 亦殘留。124 起 .cursor-glow 仍有元素。
- 低｜js/showcase.js:1–47 職缺、履歷、表單，48–146 語言、鏡頭、觀察與結束，147–212 角色、企業、管理員、模式與示意按鈕。五頁均未引用此檔，也未提供對應 data-* 控制項。屬舊功能，未在本次頁面執行，不能據此判定獨立運作正常。

## 7. 圖片逐項核對

assets/0529_V3/ 共 47 張 DOC PNG，依 DOC01、02、03、04 分別為 10、25、11、1 張。已按檔名重建縮圖對照並檢視。下表為實際 img 邊框盒，含邊框，依視窗寬排列。宣告與原始不符以 ⚠ 標記，可能影響 lazy 載入前預留比例。錯配也影響 alt 及圖說。team.html 無圖片。每個頁名下列出全部引用。


### index.html

|行 / 用途|路徑|原始|宣告|1920|1440|768|390|圖意|
|---|---|---|---|---|---|---|---|---|
|43 SHIKISO 識相專題總覽|assets/0529_V3/DOC04_PROJECT_OVERVIEW_IMAGE_001.png|1800×1000|1800×1000|760×423|760×423|676×376|343×192|部分，架構圖重複|
|83 求職者職缺列表介面|assets/0529_V3/DOC02_ANNOTATED_V2_IMAGE_003.png|996×1596|⚠ 1288×1158|876×1402|845×1353|676×1082|343×549|符合，職缺列表|
|87 AI 即時面試逐字稿畫面|assets/0529_V3/DOC02_ANNOTATED_V2_IMAGE_011.png|3002×1634|3002×1634|876×477|845×461|676×369|343×188|部分，待機無對話|
|91 AI 面試能力報告|assets/0529_V3/DOC01_0529_V3_IMAGE_007.png|1299×772|1299×772|876×521|845×503|676×402|343×205|符合，報告|
|100 SHIKISO 識相系統架構總覽|assets/0529_V3/DOC04_PROJECT_OVERVIEW_IMAGE_001.png|1800×1000|1800×1000|1440×801|1392×774|676×376|343×192|符合，架構|
|115 求職者面試操作流程|assets/0529_V3/DOC02_ANNOTATED_V2_IMAGE_004.png|694×1010|⚠ 1702×1470|1440×2095|1392×2025|676×983|343×499|錯，履歷清單|


### system01.html

|行 / 用途|路徑|原始|宣告|1920|1440|768|390|圖意|
|---|---|---|---|---|---|---|---|---|
|36 求職者登入與註冊介面|assets/0529_V3/DOC01_0529_V3_IMAGE_005.png|1299×770|1299×770|876×520|845×502|676×401|343×204|部分，登入為主|
|48 求職者職缺列表與搜尋畫面|assets/0529_V3/DOC02_ANNOTATED_V2_IMAGE_003.png|996×1596|⚠ 1288×1158|876×1402|845×1353|676×1082|343×549|符合，職缺列表|
|60 求職者個人資料與履歷畫面|assets/0529_V3/DOC02_ANNOTATED_V2_IMAGE_005.png|1992×1366|⚠ 2982×1596|876×601|845×580|676×464|343×236|部分，履歷細節，未見完整個人檔案|
|69 正式與練習面試模式選擇畫面|assets/0529_V3/DOC02_ANNOTATED_V2_IMAGE_012.png|1702×1470|⚠ 1299×696|1440×1244|1392×1203|676×584|343×297|錯，求職者流程圖|
|85 面試資料授權與表情觀察同意畫面|assets/0529_V3/DOC02_ANNOTATED_V2_IMAGE_014.png|530×262|⚠ 1218×934|876×434|845×419|676×335|343×171|錯，觀察狀態|
|94 求職者平台完整操作流程|assets/0529_V3/DOC02_ANNOTATED_V2_IMAGE_004.png|694×1010|⚠ 1702×1470|1440×2095|1392×2025|676×983|343×499|錯，履歷清單|


### system02.html

|行 / 用途|路徑|原始|宣告|1920|1440|768|390|圖意|
|---|---|---|---|---|---|---|---|---|
|31 AI 即時面試室與逐字稿畫面|assets/0529_V3/DOC02_ANNOTATED_V2_IMAGE_011.png|3002×1634|3002×1634|1440×785|1392×759|676×369|343×188|部分，面試室待機|
|46 面試官風格與語音選擇畫面|assets/0529_V3/DOC02_ANNOTATED_V2_IMAGE_006.png|1966×1476|⚠ 1046×1804|876×658|845×635|676×508|343×258|錯，雙欄履歷文字|
|58 多語言面試與即時逐字稿介面|assets/0529_V3/DOC02_ANNOTATED_V2_IMAGE_012.png|1702×1470|⚠ 1299×696|876×756|845×730|676×584|343×297|錯，求職者流程圖|
|67 面試錄影與逐字稿查閱畫面|assets/0529_V3/DOC02_ANNOTATED_V2_IMAGE_009.png|1298×1458|⚠ 3024×1606|1440×1617|1392×1563|676×759|343×385|錯，資料蒐集同意書|
|79 求職者面試同意與表情觀察選項|assets/0529_V3/DOC02_ANNOTATED_V2_IMAGE_014.png|530×262|⚠ 1218×934|876×434|845×419|676×335|343×171|錯，觀察中狀態|
|88 表情觀察狀態與求職者參考畫面|assets/0529_V3/DOC02_ANNOTATED_V2_IMAGE_019.png|1288×1158|⚠ 1994×1504|1440×1295|1392×1252|676×608|343×309|錯，企業端流程圖|


### system03.html

|行 / 用途|路徑|原始|宣告|1920|1440|768|390|圖意|
|---|---|---|---|---|---|---|---|---|
|31 AI 面試報告與能力分析|assets/0529_V3/DOC01_0529_V3_IMAGE_007.png|1299×772|1299×772|1440×857|1392×828|676×402|343×205|符合，報告摘要|
|46 四大能力評估報告|assets/0529_V3/DOC01_0529_V3_IMAGE_008.png|1299×772|1299×772|1440×857|1392×828|676×402|343×205|符合，雷達及能力說明|
|58 逐題回答評估與改善建議畫面|assets/0529_V3/DOC01_0529_V3_IMAGE_009.png|1299×696|1299×696|876×470|845×454|676×363|343×185|錯，面試室|
|71 企業報告與求職者紀錄檢視畫面|assets/0529_V3/DOC02_ANNOTATED_V2_IMAGE_007.png|974×1276|⚠ 1994×1504|1440×1886|1392×1823|676×885|343×449|錯，個人檔案|
|83 面試紀錄、逐字稿與影片回放畫面|assets/0529_V3/DOC02_ANNOTATED_V2_IMAGE_009.png|1298×1458|⚠ 3024×1606|876×983|845×949|676×759|343×385|錯，同意書|
|92 企業職缺管理介面|assets/0529_V3/DOC01_0529_V3_IMAGE_010.png|1299×771|1299×771|1440×856|1392×827|676×402|343×205|符合，職缺管理|
|104 管理員面試紀錄管理介面|assets/0529_V3/DOC03_ANNOTATED_IMAGE_011.png|3002×1634|3002×1634|876×477|845×461|676×369|343×188|錯，面試室待機|


25 處引用，使用 17 個不同檔案，14 處尺寸宣告不符。390 下 3002px 寬的 UI 縮至 343px，內文難讀。DOC02_017 可優先核對回放、014–016 核對觀察、009–010 核對同意、012 核對流程、024 核對管理清單。這些僅為候選，仍需確認角色及版本。

## 8. 建議修復順序

1. 先確認圖片內容、角色及版本，校正 src、alt、圖說與原始尺寸。確認發布包含未追蹤的必要素材。
2. 處理首頁圖說方向及裁切，按直橫圖限制展示尺寸，再處理兩卡、三卡欄數與間距。
3. 核對首頁體驗數、補齊團隊資料，統一字級、導覽與手機可讀性。
4. 確認舊版模擬功能已退役後再整理 CSS 和腳本。以四組尺寸重拍，另測 620、720、1000 附近、慢載圖、鍵盤與真機。

## 附錄｜css/style.css 選擇器索引

全檔按選擇器文字拆分，含跨媒體查詢重複 197 組。行號含各斷點，重複不必然衝突。

~~~text
:root  1, 1669
*  21, 1945
body  30, 1958, 2348, 3881, 4182, 4235
.topbar  67, 1596, 1673
.nav  123, 1600, 1691, 3956, 4283
.nav a  132, 3960
.nav .nav-cta  145, 1710
.menu-toggle  165, 1678
.section  171, 1605, 1714
.hero  176, 1609, 1718, 3970, 4194
.hero-visual  234, 355, 1738, 1935, 3975, 4199
.eyebrow  239, 247, 2576, 3940, 4275
.section-kicker  240, 3939, 4274
.live-dot  254, 372
.hero h1  262, 1614, 1725, 1931, 3910, 4250
.hero-lead  277, 1730, 3888, 4188, 4242
.hero-desc  284, 1734, 3887, 4187, 4241
.voice-card  384, 1743
.voice-top strong  401, 406
.voice-top small  402, 410
.floating-chip  503, 1939
.floating-chip b  516, 521
.floating-chip small  517, 525
.chip-report  531, 1748
.chip-level  536, 1753
.visual-orbit  572, 1758
.visual-orbit:before  581, 592
.visual-orbit:after  582, 597
.scroll-hint  609, 1763
.intro-layout  636, 1618, 1768
.section-heading  637, 724, 1619, 1769, 1787
.analysis-layout  638, 1120, 1620, 1770
.experience-layout  639, 1308, 1621, 1771
.team-layout  640, 1475, 1622, 1772
.intro-content  662, 1777
.principles  686, 1781
.feature-grid  738, 1626, 1791
.feature-card  744, 1800
.feature-large  764, 1796
.feature-card p  785, 3890
.feature-tag  794, 3942, 4277
.section-note  1033, 3892
.flow-line  1044, 1630, 1804, 4154, 4307
.flow-line:before  1053, 1635, 1811
.flow-step  1064, 1822, 4158, 4317
.flow-index  1071, 1827
.flow-step h3  1095, 3932, 4269
.flow-step p  1102, 4163, 4190, 4244
.analysis-callout b  1148, 1153
.analysis-callout small  1149, 1157
.analysis-panel  1164, 1848, 2324
.panel-head  1173, 1852
.panel-status  1182, 3944, 4279
.dimension  1186, 1856
.dimension-head  1190, 1865
.panel-foot  1226, 1860
.level-strip  1253, 1639, 1834
.level-strip div  1263, 1839
.level-strip span  1275, 1280
.level-strip b  1276, 1286
.experience-card  1322, 2322
.experience-card h3  1355, 1925
.architecture  1381, 1869
.arch-server  1394, 1437, 1881
.arch-arrow  1422, 1875
.arch-connector  1428, 1879
.arch-ai.secondary  1441, 1882
.arch-bottom  1445, 1880, 1886
.team-card  1479, 1890, 2323
.team-names  1492, 1894
.footer  1519, 1653, 1898, 3964
.footer p  1530, 1906, 3965
.footer > span  1535, 1663, 1919
.reveal  1543, 1953
.level-strip .level-unset  1643, 1844
.member-card  1647, 2017, 2186, 2321, 2364, 2368, 2405, 2409
.footer-nav  1658, 1912, 1996, 3966
h1  1964, 3909, 4249
h2  1965, 3916, 4255
h3  1966, 3926, 4263
.page-intro  1970, 2375
.page-intro .section-heading  1976, 2354, 2380
.page-intro h1  1983, 2359, 2385, 3911, 4251
.page-intro + .section  1992, 2393
.contribution-grid  2008, 2397
.member-grid  2009, 2182, 2398
.system-shot-grid  2010, 2399
.contribution-card  2016, 2027, 2363, 2404
.system-shot-frame  2018, 2264, 2325, 2418
.system-feature-summary  2019, 2296, 2326, 2422
.observation-step  2020, 2046, 2054, 2327
.observation-result  2021, 2047, 2078, 2328
.observation-steps  2039, 2135
.observation-result h2  2066, 2091
.observation-step p  2071, 3891
.observation-result-head  2083, 2141
.observation-result-body  2084, 2095, 2142
.observation-placeholder  2100, 2147
.member-index  2161, 3945
.member-photo-placeholder  2194, 2414
.browser-chrome  2449, 3657
.demo-badge  2478, 3670
.candidate-console  2488, 3620
.interview-console  2489, 2880, 3621
.report-console  2490, 3289, 3622
.console-sidebar  2496, 3626
.console-brand  2505, 3636
.console-sidebar > a  2521, 3641
.sidebar-role  2536, 3646
.report-console-main  2547, 3293
.console-topline  2553, 2567
.panel-title-row  2554, 2615
.interview-stage-head  2556, 2620, 2936
.transcript-head  2557, 3046
.facial-demo-top  2558, 3100, 3714
.enterprise-preview-head  2559, 3457, 3715
.admin-preview-head  2560, 3458, 3716
.section-heading h2  2572, 3917, 4256
.panel-eyebrow  2577, 3941, 4276
.status-pill  2584, 3943, 4278
.candidate-layout  2601, 3675
.facial-demo-top h3  2622, 3104
.console-input  2647, 2732
.showcase-job-list  2658, 3605, 3682
.showcase-job-card p  2699, 2706, 3686
.showcase-caption  2700, 3893
.file-selected  2765, 2775
.role-tabs  2842, 3298
.enterprise-tabs  2843, 3467
.admin-mode-switch  2844, 3552
.language-button  2860, 2916
.session-controls  2892, 3690
.session-language  2910, 3695
.interview-grid  2921, 3650
.video-placeholder-label  2966, 2973
.video-placeholder small  2967, 2978
.end-session-button  3020, 3039, 3722
.observation-stop  3021, 3040, 3108
.facial-demo-content  3114, 3609, 3699
.observation-signals  3121, 3613, 3709
.playback-console  3203, 3651
.playback-placeholder  3222, 3726
.report-overview-card  3313, 3717
.report-dimension-grid  3336, 3676
.report-quality-card  3415, 3452, 3704
.report-question-card > div  3431, 3703
.showcase-table th  3489, 3496
.admin-metrics  3524, 3677
.admin-mode-switch > span  3542, 3556
.access-scope  3560, 3678, 4027
.facial-consent-heading  3739, 3866
.report-preview-heading p  3755, 3861
.job-builder-fields  3804, 3871
.job-builder-fields textarea  3818, 3831
.job-description-field  3836, 3875
p  3886, 4186, 4240
.static-figure figcaption  3894, 4005, 4189, 4243, 4291
.intro-heading h2  3918, 4257
.contribution-main h2  3920, 4258
.split-copy h2  3921, 4259
.feature-editorial h3  3927, 4264
.objective-main h3  3928, 4265
.mode-columns h3  3929, 4266
.role-columns h3  3930, 4267
.access-layout h3  3931, 4268
.dimension-grid h3  3933, 4270
.contribution-list b  3934, 4086
.mode-columns article > span  3947, 4138
.role-columns article > span  3948, 4139
.access-layout article > span  3949, 4140
.text-highlights span  3951, 4174
.hero-visual.static-figure  3976, 4200
.static-figure img  3986, 4287
.objective-layout  4033, 4043, 4205
.contribution-layout  4034, 4044, 4206
.split-feature  4035, 4045, 4207
.feature-editorial-row  4036, 4046, 4209
.access-layout  4037, 4118, 4229, 4306
.split-feature.reverse  4050, 4208
.feature-editorial-row.reverse  4051, 4210
.split-feature.reverse .split-copy  4055, 4214
.feature-editorial-row.reverse > div  4056, 4215
.split-feature.reverse .split-media  4060, 4219
.feature-editorial-row.reverse .static-figure  4061, 4220
.objective-main  4065, 4296
.contribution-main  4066, 4297
.architecture-process  4113, 4224, 4301
.mode-columns  4114, 4225, 4302
.observation-policy  4115, 4226, 4303
.role-columns  4116, 4227, 4304
.dimension-grid  4117, 4228, 4305
.architecture-process article  4125, 4311
.mode-columns article  4126, 4312
.observation-policy article  4127, 4313
.role-columns article  4128, 4314
.dimension-grid article  4129, 4315
.access-layout article  4130, 4316
~~~

下列 406 個選擇器包含五頁 class 清單與共用腳本動態類別以外的名稱，為低優先清理候選。包含舊 .system-shot、職缺卡與模式切換。未涵蓋所有屬性選擇器，不能據此直接刪除。

~~~text
.nav .nav-cta  145, 1710
.nav .nav-cta:hover  153
.nav-cta span  160
.live-dot  254, 372
.hero-meta  341
.hero-meta b  350
.visual-label  362
.label-right  379
.voice-card  384, 1743
.voice-top  395
.voice-top strong  401, 406
.voice-top small  402, 410
.ai-avatar  416
.ai-avatar span  427
.ai-avatar span:nth-child(2)  434
.sound-status  438
.waveform  445
.waveform i  455
.voice-caption  471
.voice-caption small  477
.voice-caption p  483
.voice-footer  490
.mic-icon  498
.floating-chip  503, 1939
.floating-chip b  516, 521
.floating-chip small  517, 525
.chip-report  531, 1748
.chip-level  536, 1753
.chip-icon  541
.level-bars  546
.level-bars i  553
.level-bars i:nth-child(2)  560
.level-bars i:nth-child(3)  564
.level-bars i:nth-child(4)  568
.visual-orbit  572, 1758
.visual-orbit:before  581, 592
.visual-orbit:after  582, 597
.scroll-hint  609, 1763
.scroll-hint span  621
.analysis-layout  638, 1120, 1620, 1770
.experience-layout  639, 1308, 1621, 1771
.team-layout  640, 1475, 1622, 1772
.line-accent  655
.principles  686, 1781
.principle  693
.principle span  700
.feature-number  701
.principle h3  707
.principle p  713
.features  720
.feature-grid  738, 1626, 1791
.feature-card  744, 1800
.feature-card:hover  756
.feature-large  764, 1796
.feature-top  768
.feature-icon  774
.feature-card h3  779
.feature-card p  785, 3890
.feature-tag  794, 3942, 4277
.mini-wave  804
.mini-wave i  812
.mini-profile  820
.mini-profile i  828
.mini-profile i:nth-child(2)  835
.mini-profile i:nth-child(3)  839
.mini-profile b  843
.style-pills  849
.style-pills i  855
.report-preview  864
.report-ring  872
.report-ring b  883
.report-ring small  887
.report-lines  892
.report-lines i  898
.report-lines i:nth-child(2)  904
.report-lines i:nth-child(3)  908
.report-lines i:nth-child(4)  912
.report-levels  916
.timeline-preview  924
.timeline-preview i  932
.timeline-preview i:before  939
.video-preview  950
.video-preview span  962
.video-preview i  966
.video-preview b  974
.job-preview  982
.job-preview span  992
.job-preview i  998
.job-preview i:nth-of-type(2)  1005
.job-preview i:nth-of-type(3)  1009
.face-preview  1013
.face-preview span  1022
.face-preview i  1026
.flow-symbol  1089
.analysis  1116
.analysis-copy p  1125
.analysis-callout  1133
.analysis-callout > span  1143
.analysis-callout b  1148, 1153
.analysis-callout small  1149, 1157
.analysis-panel  1164, 1848, 2324
.panel-head  1173, 1852
.panel-status  1182, 3944, 4279
.dimension  1186, 1856
.dimension-head  1190, 1865
.dimension-head span  1198
.dimension-track  1202
.dimension-track i  1210
.dimension small  1219
.panel-foot  1226, 1860
.panel-foot div  1235
.panel-foot i  1245
.level-strip  1253, 1639, 1834
.level-strip div  1263, 1839
.level-strip div:last-child  1270
.level-strip span  1275, 1280
.level-strip b  1276, 1286
.level-unset b  1291
.experience  1294
.experience-bg  1299
.experience-layout p  1313
.team-layout p  1314
.experience-card  1322, 2322
.exp-orb  1333
.experience-card > span  1349
.experience-card h3  1355, 1925
.exp-line  1362
.experience-card small  1368
.technology  1377
.architecture  1381, 1869
.arch-client  1392
.arch-ai  1393
.arch-server  1394, 1437, 1881
.arch-bottom > div  1395
.architecture span  1402
.architecture b  1410
.architecture small  1415
.arch-arrow  1422, 1875
.arch-connector  1428, 1879
.arch-ai.secondary  1441, 1882
.arch-bottom  1445, 1880, 1886
.tech-tags  1452
.tech-tags span  1460
.team  1471
.team-card  1479, 1890, 2323
.team-card > span  1486
.team-names  1492, 1894
.team-names b  1499
.team-divider  1504
.team-card small  1509
.level-strip .level-unset  1643, 1844
.contribution-grid  2008, 2397
.system-shot-grid  2010, 2399
.contribution-card  2016, 2027, 2363, 2404
.system-shot-frame  2018, 2264, 2325, 2418
.system-feature-summary  2019, 2296, 2326, 2422
.observation-step  2020, 2046, 2054, 2327
.observation-result  2021, 2047, 2078, 2328
.contribution-card .text-link  2034
.observation-steps  2039, 2135
.observation-step > span  2058
.observation-status  2059
.observation-step h3  2065
.observation-result h2  2066, 2091
.observation-step p  2071, 3891
.observation-result-copy p  2072
.observation-result-head  2083, 2141
.observation-result-body  2084, 2095, 2142
.observation-placeholder  2100, 2147
.observation-placeholder span  2112
.observation-placeholder small  2116
.observation-result-copy  2122
.observation-result-copy strong  2126
.contribution-card:hover  2154
.contribution-card > span  2160
.contribution-card h2  2167
.contribution-copy  2172
.system-shot  2259
.system-shot-frame strong  2279
.system-shot-frame span  2284
.system-shot figcaption  2289
.system-feature-summary h2  2303
.system-feature-summary p  2308
.system-feature-summary .button  2316
.experience-card:hover  2333
.team-card:hover  2334
.analysis-panel:hover  2335
.system-shot-frame:hover  2336
.system-feature-summary:hover  2337
.observation-step:hover  2338
.observation-result:hover  2339
.page-intro h1.title-report  2389
.showcase-section  2434
.candidate-steps-section  2435
.recording-showcase  2436
.report-console-section  2437
.showcase-browser  2441
.browser-chrome  2449, 3657
.browser-dots  2462
.browser-dots i  2467
.browser-dots i:first-child  2474
.demo-badge  2478, 3670
.candidate-console  2488, 3620
.interview-console  2489, 2880, 3621
.report-console  2490, 3289, 3622
.console-sidebar  2496, 3626
.console-brand  2505, 3636
.console-brand .brand-mark  2515
.console-sidebar > a  2521, 3641
.console-sidebar > a:hover  2529
.console-sidebar > a.is-current  2530
.sidebar-role  2536, 3646
.console-main  2545
.interview-main  2546
.report-console-main  2547, 3293
.console-topline  2553, 2567
.panel-title-row  2554, 2615
.job-card-top  2555
.interview-stage-head  2556, 2620, 2936
.transcript-head  2557, 3046
.facial-demo-top  2558, 3100, 3714
.enterprise-preview-head  2559, 3457, 3715
.admin-preview-head  2560, 3458, 3716
.console-topline h2  2571
.panel-eyebrow  2577, 3941, 4276
.status-pill  2584, 3943, 4278
.status-live  2597
.candidate-layout  2601, 3675
.console-panel  2607
.panel-title-row h3  2619
.transcript-head h3  2621
.facial-demo-top h3  2622, 3104
.enterprise-preview-head h3  2623
.admin-preview-head h3  2624
.showcase-search  2630
.showcase-search > span  2642
.showcase-search input  2646
.console-input  2647, 2732
.showcase-job-list  2658, 3605, 3682
.showcase-job-card  2665
.job-company-mark  2673
.icon-outline  2674
.history-icon  2675
.showcase-job-card h4  2688
.showcase-job-card > b  2694
.showcase-job-card p  2699, 2706, 3686
.showcase-caption  2700, 3893
.text-button  2711
.text-button:hover  2720
.table-action:hover  2721
.form-label  2725
.console-input[readonly]  2740
.file-drop  2744
.file-drop input  2756
.file-drop small  2764
.file-selected  2765, 2775
.upload-symbol  2770
.job-config-summary  2780
.job-config-summary > div  2790
.job-config-summary b  2798
.setup-submit  2804
.history-panel  2812
.history-row  2816
.history-row > div  2825
.history-row b  2831
.history-row small  2836
.mode-switch  2841
.role-tabs  2842, 3298
.enterprise-tabs  2843, 3467
.admin-mode-switch  2844, 3552
.mode-switch button  2856
.role-tabs button  2857
.enterprise-tabs button  2858
.admin-mode-switch button  2859
.language-button  2860, 2916
.mode-switch .is-active  2870
.role-tabs .is-active  2871
.enterprise-tabs .is-active  2872
.admin-mode-switch .is-active  2873
.language-button.is-active  2874
.heading-company  2884
.session-controls  2892, 3690
.session-progress b  2905
.session-language  2910, 3695
.interview-grid  2921, 3650
.interview-stage  2927
.transcript-console  2928
.video-placeholder  2943
.avatar-placeholder  2954
.video-placeholder-label  2966, 2973
.video-placeholder small  2967, 2978
.ai-interviewer-card  2984
.ai-interviewer-card > div:nth-child(2)  2995
.ai-interviewer-card b  3001
.ai-interviewer-card small  3006
.mock-control-row  3011
.media-toggle  3019
.end-session-button  3020, 3039, 3722
.observation-stop  3021, 3040, 3108
.media-toggle.is-on  3031
.media-toggle span  3035
.transcript-turn  3050
.transcript-turn > div  3058
.ai-turn > div b  3065
.candidate-turn > div b  3069
.transcript-turn time  3073
.transcript-turn p  3078
.transcript-foot  3085
.facial-demo-panel  3092
.facial-demo-content  3114, 3609, 3699
.observation-state  3120
.observation-signals  3121, 3613, 3709
.observation-unavailable  3122
.observation-state b  3133
.observation-state small  3138
.observation-signals small  3139
.observation-unavailable small  3140
.observation-state.is-paused  3146
.signal-tags  3150
.signal-tags span  3156
.session-end-states  3164
.session-end-states > div  3171
.end-state  3179
.end-state.is-current  3187
.session-end-states > div > b  3192
.session-end-states p  3197
.playback-console  3203, 3651
.playback-screen  3214
.playback-placeholder  3222, 3726
.playback-placeholder > span  3232
.playback-placeholder b  3242
.playback-placeholder small  3246
.playback-caption  3251
.playback-side  3259
.playback-turn  3263
.playback-turn time  3276
.playback-turn b  3281
.playback-turn span  3285
.demo-action-notice  3303
.report-overview-card  3313, 3717
.report-overview-card h3  3324
.report-overview-card p  3330
.report-dimension-grid  3336, 3676
.report-dimension-card  3343
.report-dimension-card > span  3351
.report-dimension-card h4  3358
.report-dimension-card > b  3364
.report-dimension-card > p  3365
.report-field  3374
.report-field strong  3382
.report-field span  3387
.report-level-legend  3393
.report-level-legend b  3403
.report-level-legend span  3408
.report-question-card  3414
.report-quality-card  3415, 3452, 3704
.report-question-card h4  3425
.report-question-card > div  3431, 3703
.report-question-card > div b  3439
.report-quality-card b  3440
.report-question-card > div span  3445
.report-quality-card span  3446
.enterprise-preview-head .button  3462
.enterprise-table-wrap  3472
.showcase-table  3479
.showcase-table th  3489, 3496
.showcase-table td  3490
.showcase-table tr:last-child td  3503
.table-action  3507
.table-action.danger  3519
.admin-metrics  3524, 3677
.admin-metrics > div  3531
.admin-metrics span  3540
.admin-metrics small  3541
.admin-mode-switch > span  3542, 3556
.admin-metrics b  3547
.dimension-empty  3588
.browser-chrome > span:nth-child(2)  3663
.facial-consent-panel  3731
.facial-consent-heading  3739, 3866
.facial-consent-heading h3  3746
.report-preview-heading h4  3747
.job-builder-preview h4  3748
.facial-consent-panel > p  3754
.report-preview-heading p  3755, 3861
.facial-consent-option  3762
.job-observation-preview  3763
.facial-consent-option input  3775
.job-observation-preview input  3776
.facial-consent-option span  3782
.job-observation-preview span  3783
.facial-consent-option b  3788
.job-observation-preview b  3789
.facial-consent-option small  3793
.job-observation-preview small  3794
.job-builder-preview  3800
.job-builder-fields  3804, 3871
.job-builder-fields > label  3810
.job-builder-fields input  3817
.job-builder-fields textarea  3818, 3831
.job-builder-fields select  3819
.job-description-field  3836, 3875
.job-question-preview  3840
.job-question-preview span  3853
.report-preview-heading  3857
.analysis-copy h2  3919
~~~
