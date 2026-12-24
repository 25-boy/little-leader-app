# 🦁⛵ 「小領袖（Little Leader）」Apple App Store 送審與上架手冊

本資料夾已為你完成 **Apple App Store（4+ 兒童類別）** 所需的完整 iOS 專案、合規機制與商店素材。只需在 **Mac 電腦** 透過 Xcode 簽署並上載即可送審！

---

## 一、已完成嘅 Apple 審核合規項目（Checklist）

- ✅ **兒童類別家長閘門（Guideline 1.3 Parental Gate）**：點擊「⚙️ 家長設定」前必須通過隨機大人乘數驗證題，確保 4–6 歲兒童不能誤入設定或外部連結。
- ✅ **零追蹤、不收集兒童資料（Data Not Collected）**：無第三方廣告、無分析追蹤 SDK，所有進度儲存於本機。
- ✅ **公開 HTTPS 私隱政策與支援網址**：
  - Privacy Policy URL：`https://25-boy.github.io/little-leader-app/privacy.html`
  - Support URL：`https://25-boy.github.io/little-leader-app/support.html`
- ✅ **商標合規（Guideline 5.2.1）**：12 大升小面試風格全採用通用教學風格名稱，不含任何學校註冊商標或誤導關聯。
- ✅ **原生 `Info.plist` 權限與申報**：已填寫繁體中文 `NSMicrophoneUsageDescription`、`NSSpeechRecognitionUsageDescription`，並設定 `ITSAppUsesNonExemptEncryption = false`（免額外加密出口申報）。
- ✅ **AppIcon 與啟動畫面**：已配置 `1024×1024` 無透明通道（RGB）小獅子船長圖示及天空藍啟動畫面，同時支援 iPhone 與 iPad。
- ✅ **官方規格商店截圖**：已附於 `appstore-screenshots/` 資料夾（iPhone 6.7" `1290×2796` × 5 張、iPad 13" `2048×2732` × 5 張）。

---

## 二、喺 Mac 用 Xcode 編譯及上載到 App Store Connect

前置需求：一部安裝了最新 **Xcode** 的 Mac 電腦，並已開通 **Apple Developer Program**（US$99/年）。

```bash
# 1. 解壓縮本送審包（或直接 git clone https://github.com/25-boy/little-leader-app.git）
cd little-leader-app

# 2. 安裝依賴並同步最新網頁資源到 iOS 專案
npm install
npm run sync:ios

# 3. 安裝 iOS CocoaPods 原生依賴
cd ios/App
pod install

# 4. 用 Xcode 打開專案（務必開 .xcworkspace，唔好開 .xcodeproj）
open App.xcworkspace
```

### 在 Xcode 內操作：
1. 左側點選 **App** → **Signing & Capabilities** → 勾選 **Automatically manage signing**，並在 **Team** 選擇你的 Apple Developer 帳號。
2. 如需更改 Bundle Identifier，可將預設 `com.littleleader.hk.app` 改成你自己的反向域名（例如 `com.yourname.littleleader`）。
3. 頂部裝置選單切換至 **Any iOS Device (arm64)**。
4. 點選頂部選單 **Product → Archive**，編譯完成後會自動打開 Organizer 視窗。
5. 點擊 **Distribute App → App Store Connect → Upload**，完成後約 10–20 分鐘即可在 App Store Connect 看到該建置版本！

---

## 三、App Store Connect 可直接複製貼上嘅上架文案

### 1. 基本資訊（繁體中文 · 香港）
- **App 名稱（最多 30 字）**：`小領袖 - 升小面試與五科練習`
- **副標題（最多 30 字）**：`看圖講故事・模擬面試・中英數普常`
- **類別（Category）**：主要類別 `教育（Education）`，勾選 **專為兒童設計（Made for Kids：5 歲以下 / 6–8 歲）**
- **年齡分級（Age Rating）**：全部選「無」→ 自動評定為 **4+**

### 2. 宣傳文字（Promotional Text）
> 可愛小獅子船長陪你揚帆升小一！涵蓋 12 大升小面試風格、四格看圖講故事、互動找不同、中英數普常「易・中・高」五科練習與家長能力雷達報告，無廣告零追蹤，讓小朋友自信迎接升小挑戰！

### 3. 詳細介紹（Description）
> 【小領袖 Little Leader】專為 4–6 歲學前及升小一小朋友設計，以可愛大字繪本畫風配合廣東話、普通話及英語語音互動，每日 10 分鐘輕鬆培養語言表達、邏輯思維與面試自信！
>
> 🌟 五大核心學習模組：
> 1. **12 大升小面試風格專訓（粵／普／英）**：涵蓋多步指令、高階解難、閱讀觀察、團隊合作、EMI 全英語、IB 探究等 12 種熱門風格與 4 大日常處境題，小獅子考官語音發問並提供即時評分、延伸追問與參考答法。
> 2. **看圖講故事・找不同・形容圖片**：原創兒童繪本四格故事、雙圖互動找不同及 5W 場景觀察練習，訓練條理敘事與專注力。
> 3. **中英數普常五科「易・中・高」三級題庫**：每科設有入門（K2）、標準（K3）、挑戰（高階）三個難度，涵蓋量詞、Phonics、圖形規律、天平代換、香港生活常識與普通話聽辨。
> 4. **每日簽到與領袖獎勵小屋**：完成練習賺取星星與學習幣，解鎖可愛徽章，保持自主學習動力。
> 5. **家長進度報告與兒童安全保護**：六大升小能力雷達圖與個人化溫習建議；內置大人算術「家長閘門」、無廣告、不收集任何兒童個人資料，並支援 iPhone 與 iPad 進度同步碼。

### 4. 關鍵字（Keywords，以逗號分隔，100 字內）
`升小面試,小一入學,看圖講故事,模擬面試,直資私小,中英數普常,幼兒學習,廣東話故事,找不同,兒童教育,香港小學,K2,K3`

### 5. App 私隱權（App Privacy Nutrition Label）
- 選擇：**「不，我們不會從此 App 收集資料（No, we do not collect data from this app）」**
- Privacy Policy URL：`https://25-boy.github.io/little-leader-app/privacy.html`
- Support URL：`https://25-boy.github.io/little-leader-app/support.html`

### 6. 給 Apple 審核團隊的備註（App Review Notes，英文可直接貼上）
> Little Leader is a 100% offline-capable early-childhood learning app (Kids Category 4+) with zero ads, zero tracking, and zero personal data collection.
> - **Parental Gate**: Tap the bottom/side tab "家長報告" (Parent Report) and then tap "家長設定" (Parent Settings). A randomized adult multiplication Parental Gate protects all parent settings, progress reset, cross-device sync code, and links to Privacy Policy & Support.
> - **Microphone & Speech Recognition**: Optional for speaking practice in Mock Interview and Picture Storytelling; users can also complete all exercises via built-in phrase chips or keyboard input.
