# SHIKISO 識相｜原版視覺移植與複查

## 參考來源及比較

經 GitHub 連接器讀取 [main](https://github.com/yutsen47/AI_interview/tree/main) 的五份 HTML、css/style.css 與 js/script.js。七個 Git blob SHA 均與本機 HEAD 5917afdeab910854e5a8b54fb1af5dfffddb6dfd 的對應檔相同。據此取用[原版樣式規則](https://github.com/yutsen47/AI_interview/blob/5917afdeab910854e5a8b54fb1af5dfffddb6dfd/css/style.css)，保留工作目錄新版標記與內容。未 pull、merge、還原或提交。

|檔案|本輪之前與 main 的差異|本輪處理|
|---|---|---|
|css/style.css|本機偏淺金、圓角 18px、黏附式導覽、局部網格及漸層標題|採用原版深黑、雙金、低透明邊線、1440px 內容寬、16px 圓角及區塊間距。移除前輪額外裝飾與多層圖框，未引入舊模擬元件規則。|
|index.html|本機以真實職缺圖取代舊語音介面|回用 66px 漸隱網格、兩側漂移光暈、雙欄主視覺、金點小標、主按鈕流光、原版展示框陰影及圓形流程節點。保留 V2-008 與圖下說明、四項功能、架構圖及貢獻。|
|team.html|新版六張卡片已整理欄位|恢復雙欄導言、照片框與組員資料並列，390px 照片置頂。六張 article 原始標記逐一比對相同。|
|system01.html|新版改為靜態操作圖文|原版頁首及對照卡片樣式，保留帳號、職缺、履歷、模式差異、授權和流程。|
|system02.html|新版以真實截圖介紹面試流程|恢復時間線、頁首分欄、深色區塊。保留追問、回放連結、選填同意與三種觀察狀態。|
|system03.html|新版分三組，舊版有模擬分頁|改用原版標題、細線與背景層次，保留四級評估、逐題分析、報告權限及企業管理，不加入假後台。|
|js/script.js|新版支援 Escape、原先 800px 切換|恢復 720px 手機選單、雙線按鈕與 0.12 觀察門檻，保留鍵盤焦點返回及減少動畫。無示意波形、燈箱或圖片縮放。|

## 保留差異

- 原版 82px 固定導覽在手機降為 70px。保留新版繁中導覽名稱、品牌副標與較大字級。內文桌面 18px、手機 16px，首頁主標行高 1.3，原版為 1.2。原版 1000px、720px、390px 分段依真實圖文調整。
- 系統圖片自然比例、直圖與小圖限寬，圖說在下方。保留本機線條圖示及報告分組。沒有把原版操作介面、舊評分或歷史內容移回。視覺相似度依元件規則及截圖人工判讀，未做逐像素還原。
- 手機截圖內的細字仍受寬度限制。僅測本機 Chromium，未驗證實機、其他引擎與公開授權。

## 驗收

以本機 HTTP、Chromium 161.0.8219.4、DPR 1 檢查。五頁原有標題、段落、圖片標籤、圖說、連結文字與目的地及組員資料已和修改前快照核對。共 22 處引用、21 個不同 PNG。

首輪快速捲動有部分進場未觸發，首頁兩行標題文字框相交。修正行高後按畫面更新分段捲動，必要時捲到未進場元素，未手動加入 visible。等待動畫與圖片解碼，再回頂擷取全頁。20 張 PNG 尺寸與頁面實測一致，均檢視縮圖。

- 最終 20 組均無 console.error、pageerror、HTTP ≥400、請求失敗、破圖、圖片比例異常、文件超寬、主要元素越界、文字框明顯交疊或仍未顯示的進場元素。核對圖片不能接收指標事件、無連結或按鈕包覆、圖說位置正常。
- 各頁僅一個目前頁標記。390px 測試開啟選單、Escape 收合與返回焦點、再開啟點首頁。768px 依原版為橫排。驗證站內 href 與錨點，未逐條點擊。
- 另測 619、620、621、719、720、721、799、800、801、999、1000、1001px 寬、高 900px，五頁共 60 組減少動態效果檢查。核對進場內容可見、過渡時間歸零及水平邊界。

|本輪全頁截圖|上輪高度及截圖|本輪高度 px|圖片數|導覽|
|---|---:|---:|---:|---|
|[index-1920x1080](WEBSITE_ORIGINAL_STYLE_SCREENSHOTS/index-1920x1080.png)|[4224](WEBSITE_FINAL_SCREENSHOTS/index-1920x1080.png)|3764|2|橫排|
|[index-1440x900](WEBSITE_ORIGINAL_STYLE_SCREENSHOTS/index-1440x900.png)|[4106](WEBSITE_FINAL_SCREENSHOTS/index-1440x900.png)|3707|2|橫排|
|[index-768x1024](WEBSITE_ORIGINAL_STYLE_SCREENSHOTS/index-768x1024.png)|[4775](WEBSITE_FINAL_SCREENSHOTS/index-768x1024.png)|4098|2|橫排|
|[index-390x844](WEBSITE_ORIGINAL_STYLE_SCREENSHOTS/index-390x844.png)|[5568](WEBSITE_FINAL_SCREENSHOTS/index-390x844.png)|5259|2|開關、Esc、首頁|
|[team-1920x1080](WEBSITE_ORIGINAL_STYLE_SCREENSHOTS/team-1920x1080.png)|[2005](WEBSITE_FINAL_SCREENSHOTS/team-1920x1080.png)|1677|0|橫排|
|[team-1440x900](WEBSITE_ORIGINAL_STYLE_SCREENSHOTS/team-1440x900.png)|[1937](WEBSITE_FINAL_SCREENSHOTS/team-1440x900.png)|1655|0|橫排|
|[team-768x1024](WEBSITE_ORIGINAL_STYLE_SCREENSHOTS/team-768x1024.png)|[2505](WEBSITE_FINAL_SCREENSHOTS/team-768x1024.png)|1900|0|橫排|
|[team-390x844](WEBSITE_ORIGINAL_STYLE_SCREENSHOTS/team-390x844.png)|[4122](WEBSITE_FINAL_SCREENSHOTS/team-390x844.png)|3859|0|開關、Esc、首頁|
|[system01-1920x1080](WEBSITE_ORIGINAL_STYLE_SCREENSHOTS/system01-1920x1080.png)|[4763](WEBSITE_FINAL_SCREENSHOTS/system01-1920x1080.png)|4535|6|橫排|
|[system01-1440x900](WEBSITE_ORIGINAL_STYLE_SCREENSHOTS/system01-1440x900.png)|[4621](WEBSITE_FINAL_SCREENSHOTS/system01-1440x900.png)|4454|6|橫排|
|[system01-768x1024](WEBSITE_ORIGINAL_STYLE_SCREENSHOTS/system01-768x1024.png)|[5287](WEBSITE_FINAL_SCREENSHOTS/system01-768x1024.png)|3785|6|橫排|
|[system01-390x844](WEBSITE_ORIGINAL_STYLE_SCREENSHOTS/system01-390x844.png)|[5477](WEBSITE_FINAL_SCREENSHOTS/system01-390x844.png)|5339|6|開關、Esc、首頁|
|[system02-1920x1080](WEBSITE_ORIGINAL_STYLE_SCREENSHOTS/system02-1920x1080.png)|[4909](WEBSITE_FINAL_SCREENSHOTS/system02-1920x1080.png)|4618|8|橫排|
|[system02-1440x900](WEBSITE_ORIGINAL_STYLE_SCREENSHOTS/system02-1440x900.png)|[4774](WEBSITE_FINAL_SCREENSHOTS/system02-1440x900.png)|4533|8|橫排|
|[system02-768x1024](WEBSITE_ORIGINAL_STYLE_SCREENSHOTS/system02-768x1024.png)|[5874](WEBSITE_FINAL_SCREENSHOTS/system02-768x1024.png)|3963|8|橫排|
|[system02-390x844](WEBSITE_ORIGINAL_STYLE_SCREENSHOTS/system02-390x844.png)|[5591](WEBSITE_FINAL_SCREENSHOTS/system02-390x844.png)|5234|8|開關、Esc、首頁|
|[system03-1920x1080](WEBSITE_ORIGINAL_STYLE_SCREENSHOTS/system03-1920x1080.png)|[6091](WEBSITE_FINAL_SCREENSHOTS/system03-1920x1080.png)|5835|6|橫排|
|[system03-1440x900](WEBSITE_ORIGINAL_STYLE_SCREENSHOTS/system03-1440x900.png)|[5852](WEBSITE_FINAL_SCREENSHOTS/system03-1440x900.png)|5701|6|橫排|
|[system03-768x1024](WEBSITE_ORIGINAL_STYLE_SCREENSHOTS/system03-768x1024.png)|[5594](WEBSITE_FINAL_SCREENSHOTS/system03-768x1024.png)|4275|6|橫排|
|[system03-390x844](WEBSITE_ORIGINAL_STYLE_SCREENSHOTS/system03-390x844.png)|[5337](WEBSITE_FINAL_SCREENSHOTS/system03-390x844.png)|5394|6|開關、Esc、首頁|

## 圖片路徑與實測尺寸

|位置|路徑|圖意|原始|1920|1440|768|390|
|---|---|---|---|---|---|---|---|
|index.html:44|assets/0529_V3/DOC02_ANNOTATED_V2_IMAGE_008.png|正式與練習面試切換及職缺搜尋列表|1994×1504|390×294|390×294|276×208|317×239|
|index.html:128|assets/0529_V3/DOC04_PROJECT_OVERVIEW_IMAGE_001.png|瀏覽器、後端服務、AI、資料庫與影音儲存之間的連線|1800×1000|1120×622|1120×622|676×375|343×191|
|system01.html:46|assets/0529_V3/DOC02_ANNOTATED_V2_IMAGE_022.png|帳號及密碼登入欄位|1040×1268|370×451|370×451|328×400|343×418|
|system01.html:50|assets/0529_V3/DOC02_ANNOTATED_V2_IMAGE_021.png|註冊時展開的角色選單|1080×1498|370×513|370×513|328×455|343×476|
|system01.html:64|assets/0529_V3/DOC02_ANNOTATED_V2_IMAGE_008.png|面試模式與職缺搜尋結果|1994×1504|821×619|792×597|387×292|343×259|
|system01.html:77|assets/0529_V3/DOC02_ANNOTATED_V2_IMAGE_007.png|個人檔案中的姓名、履歷上傳及歷史面試紀錄|974×1276|430×563|430×563|323×423|343×450|
|system01.html:111|assets/0529_V3/DOC02_ANNOTATED_V2_IMAGE_010.png|必要同意與選填表情觀察的獨立勾選欄位|1282×1398|430×469|430×469|323×352|343×374|
|system01.html:124|assets/0529_V3/DOC02_ANNOTATED_V2_IMAGE_020.png|求職者從選擇職缺到完成面試及查看報告的流程圖|1046×1804|360×621|360×621|360×621|343×592|
|system02.html:45|assets/0529_V3/DOC02_ANNOTATED_V2_IMAGE_011.png|即時面試室尚未開始對話的待機介面|3002×1634|1120×610|1120×610|676×368|343×187|
|system02.html:59|assets/0529_V3/DOC02_ANNOTATED_V2_IMAGE_002.png|引導式、嚴謹及專注專業能力選項|842×186|440×97|440×97|328×72|343×76|
|system02.html:63|assets/0529_V3/DOC02_ANNOTATED_V2_IMAGE_025.png|面試官聲音選單|840×118|440×62|440×62|328×46|343×48|
|system02.html:78|assets/0529_V3/DOC02_ANNOTATED_V2_IMAGE_013.png|逐字稿依時間列出面試官、候選人與延伸追問|822×1130|430×591|430×591|323×444|343×472|
|system02.html:101|assets/0529_V3/DOC02_ANNOTATED_V2_IMAGE_009.png|資料蒐集與處理授權同意書內容|1298×1458|430×483|430×483|323×363|343×386|
|system02.html:117|assets/0529_V3/DOC02_ANNOTATED_V2_IMAGE_014.png|狀態參考顯示觀察中|530×262|467×231|451×223|212×105|343×170|
|system02.html:121|assets/0529_V3/DOC02_ANNOTATED_V2_IMAGE_015.png|狀態更新為微笑動作|450×228|450×228|450×228|212×107|343×174|
|system02.html:125|assets/0529_V3/DOC02_ANNOTATED_V2_IMAGE_016.png|資料不足，無法判定|476×278|467×273|451×263|212×124|343×200|
|system03.html:47|assets/0529_V3/DOC02_ANNOTATED_V2_IMAGE_017.png|四級能力報告上方的面試錄影、逐字稿時間點與摘要|2130×1592|1120×837|1120×837|676×505|343×257|
|system03.html:64|assets/0529_V3/DOC02_ANNOTATED_V2_IMAGE_005.png|具體例證及回答組織的評估內容|1992×1366|710×487|686×470|328×225|343×235|
|system03.html:68|assets/0529_V3/DOC02_ANNOTATED_V2_IMAGE_006.png|職務需求及問題解決的評估內容|1966×1476|710×533|686×515|328×246|343×258|
|system03.html:82|assets/0529_V3/DOC02_ANNOTATED_V2_IMAGE_018.png|逐題回饋中的回答證據與改善建議|2040×1456|821×586|792×565|387×277|343×245|
|system03.html:118|assets/0529_V3/DOC02_ANNOTATED_V2_IMAGE_004.png|企業端的候選人與職缺搜尋欄及面試紀錄列表|694×1010|430×626|430×626|323×470|343×499|
|system03.html:132|assets/0529_V3/DOC02_ANNOTATED_V2_IMAGE_023.png|企業職缺列表及新增、編輯職缺入口|1894×1520|821×659|792×636|387×311|343×275|
