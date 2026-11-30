/* Original Cantonese readings for 每日一抽.
 * Not Rider-Waite, not temple kau cim, not a copyrighted deck.
 * Four layers: image, on-topic bridge, ten-minute nudge, plus a separate day note.
 */
(function (root, factory) {
  var api = factory();
  if (typeof module === "object" && module.exports) module.exports = api;
  else root.DailyDeck = api;
})(typeof globalThis !== "undefined" ? globalThis : this, function () {
  "use strict";

  function card(row) {
    return row;
  }

  var READINGS = [
    card({
      id: "soft-breeze",
      topics: ["general", "rest", "travel"],
      glyph: "🌬",
      title: "微風過隙",
      primary: "general",
      lean: "wait",
      image: "風從門縫入來，枱面兩張紙仔被掀起一角，水杯卻一滴都冇溢，窗簾只輕輕晃。你望住門縫紙角一瞬，手停在半空，下一步未有落低，亦未再加，就收。",
      bridge: "今日氣場唔係叫你停，係叫你收細動作。大事可以備，唔使今日拍板。",
      nudge: "只接一件你已經開頭、坐低十分鐘搞得掂嘅小事。",
      bridges: {
        rest: "今日氣場叫你收細，唔係叫你攤平全日。眼瞓就合眼十分鐘，大事仍可留低。",
        travel: "出行氣場叫你收細行李，唔係叫你改期。袋口物件核一核，行程唔使今日重訂。"
      }
    }),
    card({
      id: "warm-lamp",
      topics: ["general", "rest"],
      glyph: "🕯",
      title: "燈火微明",
      primary: "general",
      lean: "hold",
      image: "床頭燈只開一盞，被角摺到一半，手機反扣喺枕邊，光圈停喺牆腳。視線停在床頭燈芯，你的手收到一半，未有再推前，腳定在原地就收。",
      bridge: "悶唔等於停擺。你手上呢截未做完嘅，留到燈還亮就夠，唔使今晚加碼。",
      nudge: "熄主燈，留一盞小燈，坐十分鐘唔掂新任務。",
      bridges: {
        rest: "休息唔使演成大睡。留一盞小燈、合眼一陣，未做完嘅留喺枕邊，唔使今晚追完。"
      }
    }),
    card({
      id: "open-window",
      topics: ["general", "social", "travel"],
      glyph: "🪟",
      title: "窗開一縫",
      primary: "general",
      lean: "wait",
      image: "窗只開一條縫，外面有人經過講咗半句，窗台灰塵被風推前少少。窗縫灰塵還在原處，你只看一眼就縮手，下一步留低，今日唔再加碼。",
      bridge: "機會可能係一句閒話。聽完先決定，唔使即刻應承窗外人哋所有邀請。",
      nudge: "今日只主動打一句招呼，講完就返去手上嘅事。",
      bridges: {
        social: "人際今日只開一條縫。聽完對方講完，先決定見唔見，唔使即場應承成個局。",
        travel: "出行邀請可以聽，唔使今日鎖死日子。先問清楚集合時間，再放低對話。"
      }
    }),
    card({
      id: "steady-cup",
      topics: ["general", "work"],
      glyph: "☕",
      title: "杯裡穩陣",
      primary: "work",
      lean: "act",
      image: "水杯放穩喺鍵盤側，桌面三張單據疊齊，蒸汽升到一半就散。你把杯底單據留在眼底，動作收到這一下就停，未有再加，亦未走開。",
      bridge: "打工節奏偏穩。清一疊積壓雜事就收工前段，唔好同時開多個未完成視窗。",
      nudge: "飲半杯水，然後只清枱面最上面那疊紙。"
    }),
    card({
      id: "spark-note",
      topics: ["general", "work"],
      glyph: "✨",
      title: "一點火花",
      primary: "work",
      lean: "act",
      image: "備忘錄光標一閃，半句念頭未打完，筆蓋滾到筆記本邊緣停低。你只對筆蓋光標停半拍，手未再推，這一下之後就收住，未有再加碼。",
      bridge: "靈感留唔耐。見到就記低半句，唔好等一個完美時段先肯動手。",
      nudge: "開備忘錄，用十分鐘寫低三個字都得嘅下一步。"
    }),
    card({
      id: "quiet-tide",
      topics: ["general", "rest", "travel"],
      glyph: "🌊",
      title: "潮退一刻",
      primary: "general",
      lean: "wait",
      image: "岸邊水退，石上水痕還在，一隻鞋印停喺乾位，浪聲遠咗少少。你對石上鞋印停一眼，你的手停住，下一步未落，場面維持這一寸就收。",
      bridge: "有啲事先放低會清楚啲。今日唔好硬碰，轉個角度再睇，路未收埋。",
      nudge: "卡住就行五分鐘，唔好帶住要即刻回覆嘅對話。",
      bridges: {
        rest: "身體想退半步。先放低爭持，行一段短路，返來先再掂難題。",
        travel: "行程若有拉扯，今日唔好硬改全盤。先放低一項可遲的，其餘照舊。"
      }
    }),
    card({
      id: "kind-echo",
      topics: ["social", "romance"],
      glyph: "🔔",
      title: "善意回聲",
      primary: "romance",
      lean: "act",
      image: "訊息只送出一句短的，對方已讀未回，手機螢幕反光停喺桌面。你望住已讀氣泡一瞬，手停在半空，下一步未有落低，亦未再加，就收。",
      bridge: "姻緣今日靠一句短關心，唔靠長篇定位關係。講完就放手，唔好追問立場。",
      nudge: "傳一句『你今日點呀』，傳完放低電話五分鐘。",
      bridges: {
        social: "朋友之間一句短關心就夠。傳完唔好追加解釋，等對方自己接。"
      }
    }),
    card({
      id: "clear-path",
      topics: ["general", "travel"],
      glyph: "🛤",
      title: "路標清晰",
      primary: "general",
      lean: "act",
      image: "路口指示牌指向兩條巷，你隻腳已經踏前半步，另一隻還未離地。視線停在路口箭嘴，你的手收到一半，未有再推前，腳定在原地就收。",
      bridge: "心裡其實有一個細決定。今日只拍板一件細而可逆的，大方向留低。",
      nudge: "用十分鐘做一個細決定，例如回覆去或者唔去。",
      bridges: {
        travel: "出行路線其實你已有傾向。今日只定一個集合點，全程唔使一次過鎖死。"
      }
    }),
    card({
      id: "playful-cloud",
      topics: ["general", "rest"],
      glyph: "☁",
      title: "雲端玩笑",
      primary: "general",
      lean: "hold",
      image: "雲影慢慢過窗，你嘴角先動，手上茶杯仍未放下，煩惱紙條被風吹斜。窗格雲影還在原處，你只看一眼就縮手，下一步留低，今日唔再加碼。",
      bridge: "小煩惱唔使升做大判決。笑一聲可以，但唔好用玩笑推走要守的界線。",
      nudge: "睇一段三分鐘令你笑的片段，睇完就合上。",
      bridges: {
        rest: "休息可以輕，唔使把全日都交出去。笑完就返去你原本要守的節奏。"
      }
    }),
    card({
      id: "rooted-tree",
      topics: ["general", "rest"],
      glyph: "🌳",
      title: "根深一步",
      primary: "general",
      lean: "act",
      image: "樹根壓住泥土一條縫，落葉停喺鞋邊，你把搖晃的椅腳墊平。你把樹根椅腳留在眼底，動作收到這一下就停，未有再加，亦未走開。",
      bridge: "穩陣來自一件做完的小事。唔使大改造，做完一件拖延已久的就停。",
      nudge: "計時十分鐘，完成一件你已經開頭的小事就收。",
      bridges: {
        rest: "休息都要有根。先做完一件最小的身體小事，例如企直膊頭，然後先坐低。"
      }
    }),
    card({
      id: "silver-thread",
      topics: ["social", "romance"],
      glyph: "🧵",
      title: "銀線相連",
      primary: "romance",
      lean: "wait",
      image: "舊對話卷到很前，一條未發的句子停喺輸入框，游標一閃一閃。你只對輸入游標停半拍，手未再推，這一下之後就收住，未有再加碼。",
      bridge: "舊人舊題可以翻出。唔使今日重開關係，真誠覆一句已經係限度。",
      nudge: "覆之前深呼吸一次，只發一句，唔好寫長篇翻舊帳。",
      bridges: {
        social: "舊朋友翻出，唔使今日約大局。一句真誠回覆就夠，局可以改日。"
      }
    }),
    card({
      id: "moon-pocket",
      topics: ["general", "rest"],
      glyph: "🌙",
      title: "口袋裡的月",
      primary: "general",
      lean: "hold",
      image: "口袋布料鼓起一小塊，你把手縮返入去，街燈只照到鞋面。你對口袋布料停一眼，你的手停住，下一步未落，場面維持這一寸就收。",
      bridge: "今日收藏多過展示。做好自己那份就收，唔使追住被人看見。",
      nudge: "把一件想曬的事先收進草稿，十分鐘內唔發出去。",
      bridges: {
        rest: "想休息就收低存在感。通知可以靜音一陣，唔使向人解釋你去咗邊。"
      }
    }),
    card({
      id: "fresh-ink",
      topics: ["general", "work", "travel"],
      glyph: "🖋",
      title: "新墨未乾",
      primary: "work",
      lean: "act",
      image: "新頁第一行墨未乾，舊頁摺角還在，筆桿沾到一點紙屑。你望住新頁墨跡一瞬，手停在半空，下一步未有落低，亦未再加，就收。",
      bridge: "開工新頁唔等於撕走舊稿。帶住有用的一步往前，半頁都算開始。",
      nudge: "寫低一個今日想試的第一步，寫完就做十分鐘。",
      bridges: {
        travel: "新行程可以起一行。舊安排裡有用的時間留低，唔使今日全部推翻。"
      }
    }),
    card({
      id: "gentle-rain",
      topics: ["rest", "general"],
      glyph: "🌧",
      title: "細雨洗塵",
      primary: "rest",
      lean: "hold",
      image: "窗玻璃有幾條雨線，你把手掌貼上去又放開，桌面一圈水霧慢慢退。視線停在玻璃雨線，你的手收到一半，未有再推前，腳定在原地就收。",
      bridge: "情緒有起伏就俾空間，唔好硬壓。呢句唔係專業意見，只係叫你慢半拍。",
      nudge: "坐近窗邊十分鐘，少刷手機，等雨聲過完再決定。"
    }),
    card({
      id: "bright-coin",
      topics: ["money"],
      glyph: "🪙",
      title: "亮亮小幣",
      primary: "money",
      lean: "hold",
      image: "袋底摸到兩粒硬幣，燈光一閃，不夠一餐，但夠一杯水的響聲。袋底硬幣還在原處，你只看一眼就縮手，下一步留低，今日唔再加碼。",
      bridge: "今日講錢只看小處：哪筆可以唔花。呢句唔係專業意見，亦唔係叫你搏一筆。",
      nudge: "買嘢前停三秒，問一句今日唔買會唔會唔安。"
    }),
    card({
      id: "shared-umbrella",
      topics: ["social", "work"],
      glyph: "☂",
      title: "共傘一刻",
      primary: "work",
      lean: "act",
      image: "一把傘傾斜，兩個人肩頭都乾，傘骨滴水落在門口地墊。你把傘骨水滴留在眼底，動作收到這一下就停，未有再加，亦未走開。",
      bridge: "打工今日借力比獨力順。問人一個具體意見，或者幫人遞一件已完成的。",
      nudge: "對住同事講一句『不如一齊睇這段』，講完就返工位。",
      bridges: {
        social: "人際今日像共傘。一齊行一段短的就夠，唔使把成個下午都交出去。"
      }
    }),
    card({
      id: "late-bloom",
      topics: ["general", "work"],
      glyph: "🌸",
      title: "遲開的花",
      primary: "work",
      lean: "wait",
      image: "花苞還合住，枝頭有水珠，花盆移到有光的位置但未開。你只對未開花苞停半拍，手未再推，這一下之後就收住，未有再加碼。",
      bridge: "進度慢唔等於要今日交差。你已在路上，開花日未到，唔使硬掰結果。",
      nudge: "只推進一件已開花苞的工作十分鐘，然後合上。"
    }),
    card({
      id: "compass-heart",
      topics: ["general", "rest", "travel"],
      glyph: "🧭",
      title: "心裡指南",
      primary: "general",
      lean: "wait",
      image: "指南針細針抖兩下先定，你個手指停在玻璃面上，未有按下。你對指南細針停一眼，你的手停住，下一步未落，場面維持這一寸就收。",
      bridge: "外面聲音多，身體有自己的針。覺得攰就停，覺得對就只試一步，唔好連跳。",
      nudge: "問自己一句：邊樣令肩頭落低少少？然後只做那一步。",
      bridges: {
        rest: "身體的針指向停。先落肩，再決定要不要繼續，呢句唔係專業意見。",
        travel: "方向未鎖。今日只確認一個出發時間，路線細節可以後補。"
      }
    }),
    card({
      id: "office-breeze",
      topics: ["work"],
      glyph: "🖥",
      title: "工位微風",
      primary: "work",
      lean: "act",
      image: "工位冷氣不凍不熱，螢幕開住三個未完成視窗，其中一個游標停住。你望住未完視窗一瞬，手停在半空，下一步未有落低，亦未再加，就收。",
      bridge: "今日打工唔係衝業績日，係執好一件就可以交差的日子。其餘視窗先合。",
      nudge: "揀一封最阻住你的 inbox，覆完就關通知到放工。"
    }),
    card({
      id: "deadline-soft",
      topics: ["work"],
      glyph: "⏰",
      title: "死線軟著陸",
      primary: "work",
      lean: "act",
      image: "時鐘走近整點，草稿只得三個小標題，你把第二行圈低。視線停在草稿圈線，你的手收到一半，未有再推前，腳定在原地就收。",
      bridge: "有壓力就拆細。提早交一截已完成的，好過硬撐到最後一刻一次過交。",
      nudge: "寫低三步，只做第一步十分鐘就儲存。"
    }),
    card({
      id: "meeting-pause",
      topics: ["work"],
      glyph: "🎙",
      title: "會前一息",
      primary: "work",
      lean: "wait",
      image: "會議室門還未推開，你張紙只寫咗三個字，水杯蓋還旋緊。未開門把還在原處，你只看一眼就縮手，下一步留低，今日唔再加碼。",
      bridge: "傾事前停半拍。講少一句、聽多一句，重點先出，唔好即場加新議題。",
      nudge: "進門前飲一口水，只帶一個你要問的句子。"
    }),
    card({
      id: "inbox-zero-ish",
      topics: ["work", "digital"],
      glyph: "📥",
      title: "半個清空",
      primary: "work",
      lean: "act",
      image: "收件匣有一行未讀，你把其中五封拖去一旁，其餘還亮著。你把未讀五封留在眼底，動作收到這一下就停，未有再加，亦未走開。",
      bridge: "唔使清空全世界。五封最阻住你的覆完，已經算今日打工的勝仗。",
      nudge: "覆完那五封就關通知半小時，螢幕留低工作那頁。",
      bridges: {
        digital: "訊息今日只清最阻的五則。覆完就退出對話，唔好再捲上去翻舊訊息。"
      }
    }),
    card({
      id: "colleague-tea",
      topics: ["work", "social"],
      glyph: "🧋",
      title: "工友一杯",
      primary: "work",
      lean: "act",
      image: "兩杯飲品並排，杯蓋一開一合，你把其中一杯推到對方手邊。你只對並排杯蓋停半拍，手未再推，這一下之後就收住，未有再加碼。",
      bridge: "職場人際輕輕就夠。一句多謝或者問一個具體問題，唔使變成社交表演。",
      nudge: "今日主動講一次『多謝晒』，講完就返自己工位。",
      bridges: {
        social: "見同事飲一杯就夠。唔使加長局，杯飲完，話題可以停。"
      }
    }),
    card({
      id: "after-work-border",
      topics: ["work", "rest"],
      glyph: "🚪",
      title: "放工界線",
      primary: "work",
      lean: "hold",
      image: "大門在你身後合上，工卡還掛住，你伸手把通知撥去靜音。你對身後大門停一眼，你的手停住，下一步未落，場面維持這一寸就收。",
      bridge: "放工後唔即刻回工訊。界線守住，未完成的留在辦公室那頁。",
      nudge: "返到屋企先換件衫，十分鐘內唔開工作對話。",
      bridges: {
        rest: "休息由關門開始。靜音之後先坐低，唔好把工位帶回沙發。"
      }
    }),
    card({
      id: "slow-crush",
      topics: ["romance"],
      glyph: "💌",
      title: "慢熱心動",
      primary: "romance",
      lean: "wait",
      image: "訊息氣泡顯示對方正在輸入，又消失，你隻手指停在鍵盤上方。你望住輸入氣泡一瞬，手停在半空，下一步未有落低，亦未再加，就收。",
      bridge: "呢張牌唔叫你告白，叫你睇對方有冇用細動作靠近。今日唔使定性。",
      nudge: "只回一句具體的話，例如幾時見，唔好寫長篇定位關係。"
    }),
    card({
      id: "self-date",
      topics: ["romance", "rest"],
      glyph: "🪞",
      title: "同自己約會",
      primary: "romance",
      lean: "hold",
      image: "鏡前你整理衣領，桌上只得一杯飲品，椅子只拉出一張。視線停在鏡前衣領，你的手收到一半，未有再推前，腳定在原地就收。",
      bridge: "感情未穩之前，先把今晚的座位留俾自己。唔使為別人改完整晚。",
      nudge: "安排一件只坐一個位的小事，例如自己食一碗，食完就收。",
      bridges: {
        rest: "今晚的空位是休息。留一張椅，唔好把行程填滿到沒有自己的位置。"
      }
    }),
    card({
      id: "text-courage",
      topics: ["digital", "romance", "work"],
      glyph: "📱",
      title: "傳訊小勇",
      primary: "romance",
      lean: "act",
      image: "草稿停在最後一個字，發送鍵還未暗下去，螢幕反光映住你隻眼。未發草稿還在原處，你只看一眼就縮手，下一步留低，今日唔再加碼。",
      bridge: "想講的卡在草稿。姻緣今日只發一句真心話，發完就放低，唔好寫長辯。",
      nudge: "傳完那句就放低電話五分鐘，唔好即刻看已讀。",
      bridges: {
        digital: "訊息卡在草稿就發最短那句。發完退出對話，五分鐘內唔再打開。",
        work: "打工有句話未發。只發一句已寫好的，唔好在同一個對話加新要求。"
      }
    }),
    card({
      id: "warm-boundary",
      topics: ["romance", "social"],
      glyph: "🛡",
      title: "溫柔界線",
      primary: "romance",
      lean: "hold",
      image: "你把日曆上某個時段圈起，對方的邀請還停在另一行，筆蓋已合。你把日曆圈線留在眼底，動作收到這一下就停，未有再加，亦未走開。",
      bridge: "關係裡可以拒絕。講『今日唔得，但我想改日』，講完就守住那個圈。",
      nudge: "練習寫一句唔傷人的『今日唔得』，寫完先決定發唔發。",
      bridges: {
        social: "局可以推。一句『今日唔得，改日』就夠，唔使附上一整晚的解釋。"
      }
    }),
    card({
      id: "old-playlist",
      topics: ["rest", "general"],
      glyph: "🎧",
      title: "舊歌翻熱",
      primary: "rest",
      lean: "hold",
      image: "耳機戴上一邊，舊歌單停在熟悉的前奏，你隻腳跟著點了一下。你只對單邊耳機停半拍，手未再推，這一下之後就收住，未有再加碼。",
      bridge: "休息就聽一首你識的。聽完即收，唔好把歌單變成逃避成晚的門。",
      nudge: "播一首舊歌，約三分鐘，播完就除耳機做下一件。"
    }),
    card({
      id: "tidy-corner",
      topics: ["general", "rest"],
      glyph: "🧹",
      title: "一角整齊",
      primary: "general",
      lean: "act",
      image: "枱角清出一塊空，其餘雜物仍在，掃把靠牆，灰塵聚成一小堆。你對空出枱角停一眼，你的手停住，下一步未落，場面維持這一寸就收。",
      bridge: "亂就只執一個角。執完即停，唔好由枱角擴成成間屋的工程。",
      nudge: "計時十分鐘，只執枱面或者背包其中一個角。",
      bridges: {
        rest: "休息前先清一個角。清完就坐，唔好順便開新的家務清單。"
      }
    }),
    card({
      id: "walk-loop",
      topics: ["rest", "travel"],
      glyph: "🚶",
      title: "行個圈",
      primary: "rest",
      lean: "act",
      image: "樓下柱位你已轉過一次，鞋底有少少塵，呼吸比出門時長半拍。你望住樓下柱位一瞬，手停在半空，下一步未有落低，亦未再加，就收。",
      bridge: "卡住就行一個短圈。唔使去遠，行完返來，難題會細一截。",
      nudge: "唔帶耳機，行五到十分鐘，聽周圍就折返。",
      bridges: {
        travel: "真要出門，先在附近行一個圈試腳。遠程唔使今日加站。"
      }
    }),
    card({
      id: "nap-permission",
      topics: ["rest"],
      glyph: "😴",
      title: "准假小睡",
      primary: "rest",
      lean: "hold",
      image: "鬧鐘撥前二十分鐘，窗簾拉上一半，你把電話扣在枕外。視線停在枕外電話，你的手收到一半，未有再推前，腳定在原地就收。",
      bridge: "今日偏休息。小睡好過硬撐，呢句唔係專業意見，醒咗先再處理難題。",
      nudge: "定一個短鬧鐘，躺低，醒咗先坐起身再看訊息。"
    }),
    card({
      id: "screen-dim",
      topics: ["digital", "rest"],
      glyph: "🔅",
      title: "螢幕調暗",
      primary: "digital",
      lean: "hold",
      image: "螢幕亮度條被你拉低，資訊流停在半屏，拇指離開玻璃。亮度拉條還在原處，你只看一眼就縮手，下一步留低，今日唔再加碼。",
      bridge: "資訊太多就收。今日只留一件眼前事，其餘分頁先合，唔好邊刷邊決定。",
      nudge: "把亮度調低，退出動態十分鐘，只留一個工作或生活頁面。",
      bridges: {
        rest: "眼睛要休息就先暗螢幕。合上十分鐘，呢句唔係專業意見，只係叫你停刷。"
      }
    }),
    card({
      id: "stretch-reset",
      topics: ["rest"],
      glyph: "🧘",
      title: "伸展重置",
      primary: "rest",
      lean: "act",
      image: "你企起身，膊頭抬高又落下，窗外出面有人走過，椅背還溫。你把落下膊頭留在眼底，動作收到這一下就停，未有再加，亦未走開。",
      bridge: "身體叫你停低半步。伸一個肩就夠，呢句唔係專業意見，唔好變成訓練計劃。",
      nudge: "企起身望遠方二十秒，再坐下，只做這一輪。"
    }),
    card({
      id: "friend-checkin",
      topics: ["social"],
      glyph: "🗣",
      title: "朋友報到",
      primary: "social",
      lean: "act",
      image: "聯絡人名單停在一個久未亮的名字，你隻手指點下去又停住。你只對未亮名字停半拍，手未再推，這一下之後就收住，未有再加碼。",
      bridge: "社交唔使盛大。一句『食咗未』或者『忙唔忙』，報到就收，唔好開成長談。",
      nudge: "揀一個好耐冇傾的人，傳一句短的，傳完就放低。"
    }),
    card({
      id: "small-gather",
      topics: ["social"],
      glyph: "🍽",
      title: "細聚剛好",
      primary: "social",
      lean: "act",
      image: "枱只得三隻杯，第四張椅未拉開，菜單合在醬碟旁邊。你對未拉的椅停一眼，你的手停住，下一步未落，場面維持這一寸就收。",
      bridge: "人多會攰。今日如果見人，兩三個就夠，時間講明一小時可以散。",
      nudge: "約的時候寫低『一小時都得』，約完就唔再加人。"
    }),
    card({
      id: "listen-mode",
      topics: ["social", "romance"],
      glyph: "👂",
      title: "聽多講少",
      primary: "romance",
      lean: "wait",
      image: "對方講到一半，你茶杯未放到嘴邊，問題卡在舌尖未出。你望住未出口問一瞬，手停在半空，下一步未有落低，亦未再加，就收。",
      bridge: "姻緣今日你的位置是聽。等對方講完，再問一句跟進，唔好搶住解釋自己。",
      nudge: "對話裡少插一次嘴，等對方句號出現先回答。",
      bridges: {
        social: "人際今日聽多過講。等對方講完再接，唔好把話題拉回自己。"
      }
    }),
    card({
      id: "group-chat-mute",
      topics: ["digital", "social"],
      glyph: "🔕",
      title: "群組靜音",
      primary: "digital",
      lean: "hold",
      image: "群組名稱旁的鈴鐺被你撥暗，未讀數字還在，但不再跳。視線停在已暗鈴鐺，你的手收到一半，未有再推前，腳定在原地就收。",
      bridge: "靜音唔係絕交。注意力只留給私訊裡真正點你名的那句。",
      nudge: "今日只回一個真正需要你的對話，其餘先靜音。",
      bridges: {
        social: "群可以靜。人際今日只維繫一個點名你的人，唔好在群裡補位。"
      }
    }),
    card({
      id: "pocket-change",
      topics: ["money"],
      glyph: "💵",
      title: "袋裡零錢",
      primary: "money",
      lean: "hold",
      image: "收據捲成一條，跟硬幣撞出一聲，你在舖頭門口停低未入。門口收據還在原處，你只看一眼就縮手，下一步留低，今日唔再加碼。",
      bridge: "錢今日只係輕問。記低一筆小開支就夠，呢句唔係專業意見。",
      nudge: "買之前停三秒，在備忘錄寫低金額先決定入唔入。"
    }),
    card({
      id: "receipt-tidy",
      topics: ["money"],
      glyph: "🧾",
      title: "單據收拾",
      primary: "money",
      lean: "act",
      image: "幾張單據攤開，其中一張訂閱你用筆圈住，其餘疊返信封。你把圈住訂閱留在眼底，動作收到這一下就停，未有再加，亦未走開。",
      bridge: "整理一筆你已知道多餘的支出。圈完就停，呢句唔係專業意見。",
      nudge: "用十分鐘取消或記下一個你唔再用的訂閱。"
    }),
    card({
      id: "value-over-price",
      topics: ["money"],
      glyph: "🏷",
      title: "抵唔抵心水",
      primary: "money",
      lean: "hold",
      image: "價錢牌翻到背面，你購物清單刪到剩三行，筆尾還停在第四行。你只對翻轉價錢停半拍，手未再推，這一下之後就收住，未有再加碼。",
      bridge: "今日買嘢看用唔用得著，多過看平唔平。清單以外的先放，呢句唔係專業意見。",
      nudge: "購物清單只留三項，第四項劃走就收起電話。"
    }),
    card({
      id: "side-hustle-seed",
      topics: ["money", "work"],
      glyph: "🌱",
      title: "副業一粒種",
      primary: "money",
      lean: "act",
      image: "筆記本角落寫著一個小念頭，種子還在袋裡，泥土只撥開一指寬。你對袋裡種子停一眼，你的手停住，下一步未落，場面維持這一寸就收。",
      bridge: "小念頭今日只落一粒種：筆記或問一個人。唔使變成生意，呢句唔係專業意見。",
      nudge: "寫低下一步最小動作，十分鐘內只做那一下。",
      bridges: {
        work: "正職之外的念頭，今日只寫一步。唔好在工時開新檔，收工再碰那一行。"
      }
    }),
    card({
      id: "aura-glow",
      topics: ["general"],
      glyph: "🌟",
      title: "氣場微光",
      primary: "general",
      lean: "act",
      image: "鏡面有一小塊光，你拂過衣領，門口的鞋已經併好一對。你望住併齊的鞋一瞬，手停在半空，下一步未有落低，亦未再加，就收。",
      bridge: "氣場平穩偏亮。做好本分、對人講清楚一句，就夠今日，唔使追大場面。",
      nudge: "出門前對住鏡整理衣領，用少過十分鐘，然後就走。"
    }),
    card({
      id: "fog-lift",
      topics: ["general", "travel"],
      glyph: "🌤",
      title: "霧氣散開",
      primary: "general",
      lean: "wait",
      image: "早霧貼住玻璃，午後光從一角進來，你把重要的紙移到有光那邊。視線停在一角晨光，你的手收到一半，未有再推前，腳定在原地就收。",
      bridge: "早段可能未清。重要事先放後段，或者拆開做，唔使在霧裡拍板。",
      nudge: "把最難那件留到你精神最好的一段，而家只備材料。",
      bridges: {
        travel: "晨霧未散就慢出門。重要的轉乘放清楚再走，唔使在霧裡改全程。"
      }
    }),
    card({
      id: "lucky-detail",
      topics: ["general", "travel"],
      glyph: "🔎",
      title: "細節小運",
      primary: "general",
      lean: "act",
      image: "你檢查口袋，傘骨、鑰匙、一張明日要用的紙都在，拉鍊拉到頂。拉頂拉鍊還在原處，你只看一眼就縮手，下一步留低，今日唔再加碼。",
      bridge: "今日的順，藏在準時同覆得清楚。大起大落唔係主題，先核對細節。",
      nudge: "用十分鐘檢查明日要用的一件物件，缺的就而家補。",
      bridges: {
        travel: "出行要看袋口。傘、匙、明日那張紙先核一核，大行程唔使今日改線。"
      }
    }),
    card({
      id: "patience-token",
      topics: ["general", "travel"],
      glyph: "⏳",
      title: "耐心代幣",
      primary: "general",
      lean: "wait",
      image: "沙漏還有半截，你把想即發的句子存進草稿，發送鍵沒有暗。你把半截沙漏留在眼底，動作收到這一下就停，未有再加，亦未走開。",
      bridge: "等多一陣往往更啱。今日逼出來的答案可以先存草稿，半日後再看。",
      nudge: "想即時回覆的，先存草稿，十分鐘後先決定發唔發。",
      bridges: {
        travel: "行程想即改就先存草稿。等半日再看位，唔使在對話裡即場改日期。"
      }
    }),
    card({
      id: "courage-sip",
      topics: ["general", "travel"],
      glyph: "🧋",
      title: "勇氣一口",
      primary: "general",
      lean: "act",
      image: "杯飲只剩一口，你飲完把杯放下，報名頁停在確認之前。你只對確認前頁停半拍，手未再推，這一下之後就收住，未有再加碼。",
      bridge: "差的可能只是一口。今日只做一件有少少驚但收得返的事，做完就停。",
      nudge: "只做一件細挑戰：發言、問價或報名，十分鐘內完成一步。",
      bridges: {
        travel: "出行的勇氣只用在問一句時間或價錢。問完就收，唔使今日付全款。"
      }
    }),
    card({
      id: "home-nest",
      topics: ["home", "rest"],
      glyph: "🏠",
      title: "屋企築巢",
      primary: "home",
      lean: "hold",
      image: "沙發毯摺好一角，燈只留客廳那盞，門口鞋已轉頭向內。你對向內的鞋停一眼，你的手停住，下一步未落，場面維持這一寸就收。",
      bridge: "住的氣場叫你留低。今晚唔使為外出再妝，房子這一角先安頓好。",
      nudge: "用十分鐘整一個你會坐的角落，整完就坐低唔再出門。",
      bridges: {
        rest: "休息就留在已安頓的角落。社交改日，今晚唔好再加行程。"
      }
    }),
    card({
      id: "morning-light",
      topics: ["general", "rest"],
      glyph: "☀",
      title: "朝早薄光",
      primary: "general",
      lean: "act",
      image: "晨光只到桌沿，水杯空著，電話還反扣，最難的那頁已經打開。你望住桌沿晨光一瞬，手停在半空，下一步未有落低，亦未再加，就收。",
      bridge: "如果你起得及，前段做最難那件。做完一截就收，午後可以鬆。",
      nudge: "起床後先飲水，再打開最難那頁十分鐘，然後先掂電話。",
      bridges: {
        rest: "晨光只借一小段。做完最難的一截就停，午後留俾休息，唔好連做。"
      }
    }),
    card({
      id: "evening-wind-down",
      topics: ["rest", "general"],
      glyph: "🌇",
      title: "黃昏收線",
      primary: "rest",
      lean: "hold",
      image: "天色轉橙，你在紙上寫『明日先做』，筆蓋合上，燈開始比窗外亮。視線停在合上筆蓋，你的手收到一半，未有再推前，腳定在原地就收。",
      bridge: "傍晚要收線。未做完的寫去聽日，今日放手，唔好在黃昏再開新戰場。",
      nudge: "寫三件『今日夠喇』，寫完就離開工作那頁。"
    }),
    card({
      id: "laugh-reset",
      topics: ["social", "general"],
      glyph: "😄",
      title: "笑完重置",
      primary: "social",
      lean: "act",
      image: "你對住一個人講到笑出聲，杯飲晃了一下，話題在笑聲後停住。未灑杯飲還在原處，你只看一眼就縮手，下一步留低，今日唔再加碼。",
      bridge: "繃太耐就找一個可靠的人講一件好笑的。笑完即收，唔好把正經事混進去。",
      nudge: "用幾分鐘講或聽一件搞笑事，講完就返回你要做的。"
    }),
    card({
      id: "no-compare",
      topics: ["digital", "general"],
      glyph: "⚖",
      title: "唔好比較",
      primary: "digital",
      lean: "hold",
      image: "動態停在別人的高光，你拇指已經移開，螢幕還亮，身體先伸了個懶腰。你把別人高光留在眼底，動作收到這一下就停，未有再加，亦未走開。",
      bridge: "你看到的是剪過的片段。今日返自己的頁，刷完就離開，唔好拿來改自己的板。",
      nudge: "刷完就伸懶腰離開，十分鐘內唔再打開那個動態。"
    }),
    card({
      id: "tiny-win",
      topics: ["general", "work"],
      glyph: "🏅",
      title: "細細勝利",
      primary: "work",
      lean: "act",
      image: "寄出的郵件在寄件匣亮起，你在紙邊畫一個小勾，其餘清單還長。你只對紙邊小勾停半拍，手未再推，這一下之後就收住，未有再加碼。",
      bridge: "大目標太遠就收割一件已寄出、已覆、已準時的。勾完就停，唔好加新目標。",
      nudge: "今晚只列三件今日做到的，列完就合上筆記。"
    }),
    card({
      id: "weather-ok",
      topics: ["travel", "general"],
      glyph: "☂",
      title: "天氣隨緣",
      primary: "travel",
      lean: "act",
      image: "你望一眼窗外，傘放進袋口，門已打開一條，天色不論晴雨都已看過。你對袋口傘柄停一眼，你的手停住，下一步未落，場面維持這一寸就收。",
      bridge: "出行先看一眼天，然後就走。唔好在門口抱怨到改成日計劃。",
      nudge: "出門前看一眼天氣，帶需要的一件，然後踏出門口。"
    }),
    card({
      id: "notebook-friend",
      topics: ["general", "rest", "study"],
      glyph: "📓",
      title: "筆記做朋友",
      primary: "general",
      lean: "act",
      image: "筆記翻開一頁空白，筆尖點了兩點，腦裡轉的句子開始落到紙上。你望住空白紙頁一瞬，手停在半空，下一步未有落低，亦未再加，就收。",
      bridge: "轉圈的事先寫出嚟。唔使靚字，五句就夠，寫完那個圈會停。",
      nudge: "寫五句『而家我覺得』，寫完就合上，十分鐘為限。",
      bridges: {
        rest: "休息前把轉緊的句子寫低。寫完合上，唔好寫到變成長篇檢討。",
        study: "讀書卡殼就寫低你卡住的那句。只寫一題的疑問，寫完再翻書那一頁。"
      }
    }),
    card({
      id: "lamp-glance",
      topics: ["romance"],
      glyph: "🕯",
      title: "燈下回眸",
      primary: "romance",
      lean: "wait",
      image: "燈下對方轉頭看你一下，又轉返去菜單，你的杯飲還未動。視線停在未動杯飲，你的手收到一半，未有再推前，腳定在原地就收。",
      bridge: "一個回頭唔等於關係定性。今日只記住那個細動作，唔好當場追問意思。",
      nudge: "見完只在備忘錄寫低一個你觀察到的細動作，唔發出去。"
    }),
    card({
      id: "empty-seat",
      topics: ["romance"],
      glyph: "🪑",
      title: "茶位空椅",
      primary: "romance",
      lean: "wait",
      image: "茶位對面椅子空著，兩隻杯只得一隻有水，你沒有把另一隻杯倒滿。未滿空杯還在原處，你只看一眼就縮手，下一步留低，今日唔再加碼。",
      bridge: "人未到就唔好先寫結局。空椅可以留，今日唔使為等而改自己成晚。",
      nudge: "若人遲，只傳一句時間，傳完繼續你自己那杯。"
    }),
    card({
      id: "unsent-note",
      topics: ["romance"],
      glyph: "✉️",
      title: "未寄短箋",
      primary: "romance",
      lean: "hold",
      image: "短箋摺好放在書裡，地址未寫，封口未貼，你把手收回。你把未貼封口留在眼底，動作收到這一下就停，未有再加，亦未走開。",
      bridge: "有些話今日留在紙上就夠。未寄出唔係輸，係未到要對方接的時候。",
      nudge: "把想講的寫在紙上，摺好，十分鐘內唔影相、唔傳送。"
    }),
    card({
      id: "corner-look",
      topics: ["romance"],
      glyph: "👀",
      title: "街角回頭",
      primary: "romance",
      lean: "wait",
      image: "街角你停步，對方已走到下一個鋪前，回頭與否還沒發生，交通燈在跳。你只對街角燈號停半拍，手未再推，這一下之後就收住，未有再加碼。",
      bridge: "想追上去之前，先看對方有沒有自己慢下來。沒有就繼續走你的路。",
      nudge: "今日唔好多行那條故意相遇的路，照原定路線行完。"
    }),
    card({
      id: "two-cups",
      topics: ["romance"],
      glyph: "🍵",
      title: "兩杯溫度",
      primary: "romance",
      lean: "act",
      image: "兩杯熱飲並排，蒸汽高低不同，你把較熱的一杯轉到對方手邊。你對較熱那杯停一眼，你的手停住，下一步未落，場面維持這一寸就收。",
      bridge: "靠近用一件具體的小事，唔用長篇心情。轉一杯、講一句就收。",
      nudge: "若今日見對方，只做一件小安排，例如問一句想飲暖的定凍的。"
    }),
    card({
      id: "photo-kept",
      topics: ["romance"],
      glyph: "📷",
      title: "舊照未刪",
      primary: "romance",
      lean: "hold",
      image: "相簿停在一張舊合照，刪除鍵未按，你把螢幕按暗。你望住未刪舊照一瞬，手停在半空，下一步未有落低，亦未再加，就收。",
      bridge: "未刪可以，但今日唔好翻去對話裡重啟。照片留低，行動先停。",
      nudge: "合上相簿，十分鐘內唔打開與那個人的舊對話。"
    }),
    card({
      id: "night-line",
      topics: ["romance"],
      glyph: "🌙",
      title: "一句晚安",
      primary: "romance",
      lean: "act",
      image: "夜色已深，輸入框只有四個字，發送後對話不再跳。螢幕光停在那四個字上，你的拇指收到一半，未有再加字，電話就扣轉放低。",
      bridge: "晚安一句就夠。唔好在句尾加問號追今日的關係定義。",
      nudge: "只發一句晚安，發完把電話扣轉，唔好等回覆先瞓。"
    }),
    card({
      id: "umbrella-edge",
      topics: ["romance"],
      glyph: "☂",
      title: "傘沿雨水",
      primary: "romance",
      lean: "wait",
      image: "傘沿滴水，兩個人距離剩一個肩位，誰都未把傘再傾過去。傘沿水線還在原處，你只看一眼就縮手，下一步留低，今日唔再加碼。",
      bridge: "距離未收就唔好先叫它做一齊。今日只看對方傾唔傾那一寸。",
      nudge: "若一起行路，保持你舒服的距離，行完就在門口分開。"
    }),
    card({
      id: "two-threads",
      topics: ["work", "romance"],
      glyph: "🧵",
      title: "兩線未結",
      primary: "romance",
      lean: "wait",
      image: "兩條線放在桌上，一個是工卡繩，一個是未寄的短箋，兩個結都未打。你把未打的結留在眼底，動作收到這一下就停，未有再加，亦未走開。",
      bridge: "感情未到要定性。對方的細動作先算數，今日兩個結都唔使打實。",
      nudge: "先收起其中一件已開的：要么覆一句感情，要么收一封工信，只做一件。",
      bridges: {
        work: "轉工或死線未到拍板。今日只整理一封已開的信，感情那條線先放在一旁。"
      }
    }),
    card({
      id: "thin-envelope",
      topics: ["money"],
      glyph: "✉️",
      title: "信封薄紙",
      primary: "money",
      lean: "hold",
      image: "薪金信封薄得透光，你抽出數字看一眼，又把紙摺返入去。你只對薄紙信封停半拍，手未再推，這一下之後就收住，未有再加碼。",
      bridge: "看完數字就收。今日唔好用這張紙做大決定，呢句唔係專業意見。",
      nudge: "把金額抄落備忘錄，抄完合上信封，十分鐘內唔再打開購物車。"
    }),
    card({
      id: "month-end",
      topics: ["money"],
      glyph: "📅",
      title: "月結細字",
      primary: "money",
      lean: "act",
      image: "月結頁的小字你用指頭逐行指過，其中一行重複扣款被你點停。你對重複扣款停一眼，你的手停住，下一步未落，場面維持這一寸就收。",
      bridge: "只捉一行你認得的數。對完就停，呢句唔係專業意見，唔好展開成份報告。",
      nudge: "用十分鐘只核對一項月結，核完就離開那個頁面。"
    }),
    card({
      id: "coin-clink",
      topics: ["money"],
      glyph: "🪙",
      title: "找續叮噹",
      primary: "money",
      lean: "hold",
      image: "找續落在掌心叮一聲，你還未放進袋，舖頭的門已經在身後。你望住掌心找續一瞬，手停在半空，下一步未有落低，亦未再加，就收。",
      bridge: "小錢有聲就記住。今日唔好為找續這種小處再加一單，呢句唔係專業意見。",
      nudge: "把掌心的找續放好，返到街口就唔再入下一間舖。"
    }),
    card({
      id: "cart-pause",
      topics: ["money"],
      glyph: "🛒",
      title: "購物車停",
      primary: "money",
      lean: "wait",
      image: "購物車停在付款前，件數還在，你的手指離開確認鍵。視線停在未付款頁，你的手收到一半，未有再推前，腳定在原地就收。",
      bridge: "想買就先停。今日唔使清空購物車，呢句唔係專業意見，留到你再看一次。",
      nudge: "把購物車擱住，十分鐘後先決定刪或留，而家先離開頁面。"
    }),
    card({
      id: "red-packet",
      topics: ["money"],
      glyph: "🧧",
      title: "紅包未拆",
      primary: "money",
      lean: "wait",
      image: "紅包或退款通知未點開，封套的金線還完整，你把電話翻轉。未拆封套還在原處，你只看一眼就縮手，下一步留低，今日唔再加碼。",
      bridge: "未拆可以遲一步。睇清楚來路先打開，呢句唔係專業意見。",
      nudge: "先核對名字和金額來源，十分鐘內唔好轉發或再花出去。"
    }),
    card({
      id: "sub-tick",
      topics: ["money"],
      glyph: "✅",
      title: "訂閱小勾",
      primary: "money",
      lean: "act",
      image: "訂閱清單有一個勾你已久未用，取消鍵就在旁邊，你停在確認上。你把未取消勾留在眼底，動作收到這一下就停，未有再加，亦未走開。",
      bridge: "取消一個唔用的就夠。做完即停，呢句唔係專業意見，唔好同一晚清全部。",
      nudge: "只取消一個你這個月冇打開的訂閱，取消完就退出。"
    }),
    card({
      id: "bill-corner",
      topics: ["money", "home"],
      glyph: "💡",
      title: "水費摺角",
      primary: "money",
      lean: "act",
      image: "水費或電費單摺起一角，數字你看過，信封靠在門邊未收好。你只對門邊單據停半拍，手未再推，這一下之後就收住，未有再加碼。",
      bridge: "住家的單，今日只處理一張已到期的。繳或記下就收，呢句唔係專業意見。",
      nudge: "把那張單放上枱，十分鐘內只做繳費或寫低到期日其中一件。",
      bridges: {
        home: "屋企的單據靠門就處理一張。處理完把信封收起，唔好順便睇樓盤。"
      }
    }),
    card({
      id: "price-pause",
      topics: ["money"],
      glyph: "🏷",
      title: "格價三秒",
      primary: "money",
      lean: "wait",
      image: "兩個價錢牌並排，你的視線在中間停住，購物籃還空一格。你對並排價錢停一眼，你的手停住，下一步未落，場面維持這一寸就收。",
      bridge: "格價可以，但只格你已經要買的那件。呢句唔係專業意見，唔好越格越多件。",
      nudge: "只比較一件你清單上有的，三秒後選定或放下，然後離開貨架。"
    }),
    card({
      id: "jar-sound",
      topics: ["money"],
      glyph: "🫙",
      title: "儲蓄罐響",
      primary: "money",
      lean: "hold",
      image: "儲蓄罐或備註戶口晃一下有聲，你沒有打開蓋，只聽完那一下。你望住未開罐蓋一瞬，手停在半空，下一步未有落低，亦未再加，就收。",
      bridge: "有聲就知道還在。今日唔好為這一下聲去移動大額，呢句唔係專業意見。",
      nudge: "看一眼餘額，看完鎖屏，十分鐘內唔轉帳去新地方。"
    }),
    card({
      id: "receipt-edge",
      topics: ["money"],
      glyph: "🧾",
      title: "收據一角",
      primary: "money",
      lean: "act",
      image: "收據一角露出袋口，油墨還新，你撕下一截空白，留下有數字的那段。視線停在有數收據，你的手收到一半，未有再推前，腳定在原地就收。",
      bridge: "留低有數字的那段就夠。對完一筆小的，呢句唔係專業意見。",
      nudge: "把今日一張收據拍低或寫低金額，做完就掉空白那段。"
    }),
    card({
      id: "folded-page",
      topics: ["study"],
      glyph: "📖",
      title: "書頁摺角",
      primary: "study",
      lean: "act",
      image: "書頁摺了一個角，那一頁的第一行你用指頭指住，其餘章節還未開。摺角書頁還在原處，你只看一眼就縮手，下一步留低，今日唔再加碼。",
      bridge: "讀書今日只吃這一頁。摺角的先讀完，後面的章唔使今日追。",
      nudge: "計時十分鐘，只讀摺角那一頁，時間到就合上。"
    }),
    card({
      id: "half-note",
      topics: ["study"],
      glyph: "📝",
      title: "筆記半頁",
      primary: "study",
      lean: "act",
      image: "筆記只寫了半頁，標題已有，例子還空一行，筆未收。你把半頁空行留在眼底，動作收到這一下就停，未有再加，亦未走開。",
      bridge: "半頁就是今日的進度。補完那個空例就停，唔好重抄成本書。",
      nudge: "用十分鐘補半頁裡空著的一行例子，補完就停筆。"
    }),
    card({
      id: "lamp-before",
      topics: ["study"],
      glyph: "🏮",
      title: "考前一盞",
      primary: "study",
      lean: "wait",
      image: "考試或測驗前，燈只照到一疊重點，你還沒有翻開新的模擬題。你只對已標重點停半拍，手未再推，這一下之後就收住，未有再加碼。",
      bridge: "考前唔好開新範圍。溫你已標記的那疊，未標記的留到下一盞燈。",
      nudge: "只重看十張已標記的重點，看完就離開書桌一陣。"
    }),
    card({
      id: "library-lamp",
      topics: ["study"],
      glyph: "🏛",
      title: "館內一燈",
      primary: "study",
      lean: "act",
      image: "館裡你的座燈亮著，旁邊的位空，背包只拿出一本書。你對座燈一格停一眼，你的手停住，下一步未落，場面維持這一寸就收。",
      bridge: "環境靜就用在一件上。今日只帶一本書上桌，第二本留在袋裡。",
      nudge: "坐低十分鐘只做那本書的一節，做完先准自己望窗。"
    }),
    card({
      id: "draft-open",
      topics: ["study"],
      glyph: "📄",
      title: "草稿未交",
      primary: "study",
      lean: "act",
      image: "草稿檔開住，標題已打，游標停在第二段，提交鍵還遠。你望住第二段字一瞬，手停在半空，下一步未有落低，亦未再加，就收。",
      bridge: "未交的先完成已開的段落。今日交一截可讀的，唔好推倒重寫全篇。",
      nudge: "只寫第二段十分鐘，儲存，唔好按到重來。"
    }),
    card({
      id: "three-lines",
      topics: ["study"],
      glyph: "🔤",
      title: "單詞三行",
      primary: "study",
      lean: "act",
      image: "單詞卡只抽三張，其餘一疊用橡皮圈綁住，你讀出聲一句。視線停在三張詞卡，你的手收到一半，未有再推前，腳定在原地就收。",
      bridge: "記誦今日三行就夠。讀出聲，讀完綁返，唔好把成疊散開。",
      nudge: "讀三張單詞卡，每張一句，讀完就綁返橡皮圈。"
    }),
    card({
      id: "one-question",
      topics: ["study"],
      glyph: "❓",
      title: "習作一題",
      primary: "study",
      lean: "act",
      image: "練習只圈了一題，其餘題號還白，你的草稿紙已寫了第一行算式或句子。圈住一題還在原處，你只看一眼就縮手，下一步留低，今日唔再加碼。",
      bridge: "一題做完先算數。做錯就留低錯處，唔好今晚刷完全卷。",
      nudge: "只做圈住的那一題，做完對答案，然後合上。"
    }),
    card({
      id: "window-review",
      topics: ["study"],
      glyph: "🪟",
      title: "窗邊溫書",
      primary: "study",
      lean: "hold",
      image: "窗邊光夠讀字，你把椅拉近，電話放在伸手不到的櫃上。你把櫃上電話留在眼底，動作收到這一下就停，未有再加，亦未走開。",
      bridge: "溫書要守光和距離。今日唔加新科，電話離手，溫完已開的就停。",
      nudge: "電話放到櫃上，窗邊只溫十分鐘已看過的頁，時間到就離開椅。"
    }),
    card({
      id: "table-gap",
      topics: ["family"],
      glyph: "🍽",
      title: "飯桌空位",
      primary: "family",
      lean: "act",
      image: "飯桌有一個空位，碗筷已放，蒸汽從鍋蓋邊溢出，你還沒有叫人。你只對空位碗筷停半拍，手未再推，這一下之後就收住，未有再加碼。",
      bridge: "家人今日用一個位連接。叫一聲開飯就夠，唔使在桌上審舊事。",
      nudge: "開飯前只叫一個人的名字，叫完就入座，話題留到食完。"
    }),
    card({
      id: "home-sentence",
      topics: ["family"],
      glyph: "💬",
      title: "家常一句",
      primary: "family",
      lean: "act",
      image: "廚房門口你講了一句家常，對方應了一聲，鍋鏟聲蓋過下一句。你對門口家常停一眼，你的手停住，下一步未落，場面維持這一寸就收。",
      bridge: "一句家常就夠今日。唔好把關心變成盤問，應完就可以各自繼續。",
      nudge: "只講一句『返到未』或『飲湯未』，講完就做你手上的家事。"
    }),
    card({
      id: "phone-far",
      topics: ["family"],
      glyph: "📞",
      title: "電話那頭",
      primary: "family",
      lean: "act",
      image: "通話時長還短，那頭有碗碟聲，你沒有把speaker開大。你望住話筒那頭一瞬，手停在半空，下一步未有落低，亦未再加，就收。",
      bridge: "遠的家人打一個短電話。報平安、聽一聲，唔好在通話裡解決長年的事。",
      nudge: "打十分鐘內的電話，講完一句近況就收線。"
    }),
    card({
      id: "album-page",
      topics: ["family"],
      glyph: "📒",
      title: "舊相簿頁",
      primary: "family",
      lean: "hold",
      image: "相簿一頁揭開，角落名字你認得，塑膠套有少少反光，你沒有再揭下一頁。視線停在一頁舊名，你的手收到一半，未有再推前，腳定在原地就收。",
      bridge: "舊頁可以看一頁。看完就合，唔好由一張相開成全家的總結。",
      nudge: "只看一頁舊相，看完合上，今日唔影新的家庭宣言。"
    }),
    card({
      id: "kitchen-lamp",
      topics: ["family"],
      glyph: "🍳",
      title: "廚房燈火",
      primary: "family",
      lean: "act",
      image: "廚房燈亮，兩個人前後腳經過，其中一個把碗遞出，水聲不斷。遞出的碗還在原處，你只看一眼就縮手，下一步留低，今日唔再加碼。",
      bridge: "家人今日用一件手尾連接：遞碗、盛湯、關火。做完就出廚房。",
      nudge: "只幫一件廚房手尾，例如洗碗或盛湯，做完就離開灶頭。"
    }),
    card({
      id: "key-handoff",
      topics: ["family"],
      glyph: "🔑",
      title: "門匙交接",
      primary: "family",
      lean: "wait",
      image: "門匙在兩隻手之間停住，門未關，誰先出誰後返還沒講完。你把手心門匙留在眼底，動作收到這一下就停，未有再加，亦未走開。",
      bridge: "交接要講清楚時間。今日只定一個返到的鐘點，其餘家事唔使一次過分完。",
      nudge: "用一句講明你幾點返或幾點出，講完把匙交到對方手上。"
    }),
    card({
      id: "weekend-home",
      topics: ["family", "home"],
      glyph: "🚃",
      title: "週末回家",
      primary: "family",
      lean: "act",
      image: "車門打開，你拖一個小袋，屋裡燈已亮，門口有人探頭。你只對門檻小袋停半拍，手未再推，這一下之後就收住，未有再加碼。",
      bridge: "返家就出現。今日唔好帶一袋未解的問題進門，先把人見到。",
      nudge: "進門先放低袋，打一聲招呼，十分鐘內唔開沉重話題。",
      bridges: {
        home: "回到這個門就先入屋。袋放低，燈已亮就夠，租約和雜事留在袋裡。"
      }
    }),
    card({
      id: "elder-tea",
      topics: ["family"],
      glyph: "🍵",
      title: "長輩茶杯",
      primary: "family",
      lean: "act",
      image: "長輩的茶杯你添了半杯，茶葉在底轉了一圈，對方點頭未開口。你對半杯熱茶停一眼，你的手停住，下一步未落，場面維持這一寸就收。",
      bridge: "添茶就是今日的靠近。坐一陣聽，唔好搶住給建議或改對方的習慣。",
      nudge: "添一次茶，坐夠聽完一個故事，然後先離開座位。"
    }),
    card({
      id: "unsealed-box",
      topics: ["home"],
      glyph: "📦",
      title: "紙箱未封",
      primary: "home",
      lean: "wait",
      image: "紙箱蓋打開，一件衫搭在箱邊，膠紙還在手上未撕開。你望住未撕膠紙一瞬，手停在半空，下一步未有落低，亦未再加，就收。",
      bridge: "搬或收都未到封箱。今日只決定這箱留還是走，唔好封完全屋。",
      nudge: "只處理一個箱：留、走或合上，十分鐘後就停手。"
    }),
    card({
      id: "lease-fold",
      topics: ["home"],
      glyph: "📃",
      title: "租約摺痕",
      primary: "home",
      lean: "wait",
      image: "租約沿摺痕打開，你的筆放在簽名位旁邊，未有落下。視線停在簽名位筆，你的手收到一半，未有再推前，腳定在原地就收。",
      bridge: "住的決定要看清楚日期和金額。今日可以讀，唔使在這一頁簽名。",
      nudge: "只讀租約裡日期和金額兩行，讀完把筆放返遠處。"
    }),
    card({
      id: "sill-plant",
      topics: ["home"],
      glyph: "🪴",
      title: "窗台一盆",
      primary: "home",
      lean: "act",
      image: "窗台一盆葉有少少乾，你倒了半杯水，水沒有溢出碟外。窗台水碟還在原處，你只看一眼就縮手，下一步留低，今日唔再加碼。",
      bridge: "房子今日用一盆就夠。澆完、抹一下窗台，就當把住處安頓一寸。",
      nudge: "給一盆植物或抹一塊窗台，做完就關窗，唔好擴展成大清潔。"
    }),
    card({
      id: "new-key",
      topics: ["home"],
      glyph: "🔑",
      title: "鎖匙新配",
      primary: "home",
      lean: "act",
      image: "新配的鎖匙還未掛上圈，金屬有刺手的邊，你在門口試了一轉。你把未掛新匙留在眼底，動作收到這一下就停，未有再加，亦未走開。",
      bridge: "匙轉得動就先掛好。今日只確認這一條匙，唔好同時換鎖和改地址。",
      nudge: "試一次鎖，掛上匙圈，用十分鐘，然後把備用匙放定一個位。"
    }),
    card({
      id: "listing-ad",
      topics: ["home"],
      glyph: "📰",
      title: "樓盤廣告",
      primary: "home",
      lean: "wait",
      image: "樓盤廣告或租盤頁停住，相片很亮，你還沒有按聯絡。你只對未按聯絡停半拍，手未再推，這一下之後就收住，未有再加碼。",
      bridge: "看盤可以，今日唔使約見。先核對你真正要的地區和預算一行。",
      nudge: "只收藏一個盤，寫低一個問題，十分鐘內唔按聯絡。"
    }),
    card({
      id: "move-tape",
      topics: ["home"],
      glyph: "📦",
      title: "搬家膠紙",
      primary: "home",
      lean: "act",
      image: "膠紙撕開一截，只封住箱的一邊，地面還有空位未堆滿。你對半封紙箱停一眼，你的手停住，下一步未落，場面維持這一寸就收。",
      bridge: "搬家今日只封一個箱的一邊。封完就知手尾，其餘箱留低。",
      nudge: "只封或只打開一個箱，做完把膠紙放低，唔好開第二個。"
    }),
    card({
      id: "rent-slip",
      topics: ["home", "money"],
      glyph: "🧾",
      title: "租金單據",
      primary: "home",
      lean: "act",
      image: "租金單據或轉帳紀錄放在門邊，你對過名字，金額欄被指頭點過。你望住門邊租金一瞬，手停在半空，下一步未有落低，亦未再加，就收。",
      bridge: "租金今日只核對一筆：名字、金額、日期。核完就收，呢句唔係專業意見。",
      nudge: "用十分鐘核對這一筆租金紀錄，核完把單據夾好，唔好再算別的數。",
      bridges: {
        money: "這筆住的錢只核對一次。名字和金額對上就收起，呢句唔係專業意見。"
      }
    }),
    card({
      id: "empty-room",
      topics: ["home"],
      glyph: "🚪",
      title: "空房回聲",
      primary: "home",
      lean: "hold",
      image: "空房你踏進一步，回聲短，窗未掛帘，你沒有把紙箱推進去。視線停在門檻紙箱，你的手收到一半，未有再推前，腳定在原地就收。",
      bridge: "空就可以先空住。今日唔使填滿這個房，站一會兒就出返廳。",
      nudge: "在空房站幾分鐘，只決定一件留低的物件，然後走出門口。"
    })
  ];

  var FOOD_READINGS = [
    card({
      id: "food-hot-wok",
      topics: ["food"],
      glyph: "🔥",
      title: "鑊氣一口",
      primary: "food",
      lean: "act",
      image: "鑊邊油花一響，碟已熱，你站在熟口那檔的隊尾，菜單沒有再翻。熟檔隊尾還在原處，你只看一眼就縮手，下一步留低，今日唔再加碼。",
      bridge: "今日食要熱、要有聲。跟你第一下想的那味，唔好改去研究清淡。",
      nudge: "行去你識的茶餐廳或熟檔，十分鐘內點單，點完就坐低。"
    }),
    card({
      id: "food-warm-bowl",
      topics: ["food"],
      glyph: "🍜",
      title: "暖笠笠一碗",
      primary: "food",
      lean: "act",
      image: "一碗熱湯冒煙，筷放在碗沿，你先吹了一口，桌面有水汽。你把碗沿熱湯留在眼底，動作收到這一下就停，未有再加，亦未走開。",
      bridge: "今日要一碗熱的：粉、麵、粥或湯。慢慢食，食完就當這餐完。",
      nudge: "揀步驟少的一碗，坐低食完再離開座位。"
    }),
    card({
      id: "food-fresh",
      topics: ["food"],
      glyph: "🥗",
      title: "清爽一口",
      primary: "food",
      lean: "act",
      image: "蒸籠揭開，菜色還綠，醬碟只蘸了邊，你沒有再加一層濃汁。你只對未淋醬碟停半拍，手未再推，這一下之後就收住，未有再加碼。",
      bridge: "口想清就聽。蒸、青菜或清湯都可以，唔好勉強自己叫重味。",
      nudge: "加一碟熟菜，食的時候把醬放遠少少。"
    }),
    card({
      id: "food-neighbour",
      topics: ["food"],
      glyph: "🏪",
      title: "街坊味道",
      primary: "food",
      lean: "act",
      image: "街角那檔拉下半閘，你已見到熟的阿姨，隊不長，你沒有打開地圖。你對半落閘檔停一眼，你的手停住，下一步未落，場面維持這一寸就收。",
      bridge: "唔使搵新店。第一時間諗到的那間就是今日的飯，行過去就得。",
      nudge: "而家行去那間熟店，唔好在街上再比較第二間。"
    }),
    card({
      id: "food-share",
      topics: ["food"],
      glyph: "🥢",
      title: "同人分享",
      primary: "food",
      lean: "act",
      image: "兩雙筷夾向同一碟，碟中還剩一半，你沒有再加一碟滿的。你望住半碟共享一瞬，手停在半空，下一步未有落低，亦未再加，就收。",
      bridge: "今日食適合分。叫多一味分，或問人一齊，獨食就留到另一餐。",
      nudge: "問一句『今晚一齊食？』，問完就定一間，唔好再開群組投票。"
    }),
    card({
      id: "food-gut",
      topics: ["food"],
      glyph: "💭",
      title: "聽肚說話",
      primary: "food",
      lean: "act",
      image: "肚發出一聲，你腦裡閃過一個菜名，餐牌還未揭到第二頁。視線停在未揭餐牌，你的手收到一半，未有再推前，腳定在原地就收。",
      bridge: "第一個閃過的就是答案。唔好刷餐牌刷到躁，呢句唔係飲食指導。",
      nudge: "三分鐘內點那個閃過的菜，點完合上餐牌。"
    }),
    card({
      id: "food-sweet",
      topics: ["food"],
      glyph: "🍰",
      title: "小小甜",
      primary: "food",
      lean: "hold",
      image: "甜品櫃裡你只取一件細的，紙袋輕，其餘蛋糕還在玻璃後面。細件紙袋還在原處，你只看一眼就縮手，下一步留低，今日唔再加碼。",
      bridge: "一件細甜就收。食完唔好再排第二次，這餐的甜到此為止。",
      nudge: "只買一件細的，食的時候坐低，食完就離開櫃位。"
    }),
    card({
      id: "food-home",
      topics: ["food"],
      glyph: "🍚",
      title: "家常一碟",
      primary: "food",
      lean: "act",
      image: "白飯一碗，熟菜一碟，你家的碗邊有個小缺口，蒸氣很普通。你把缺口飯碗留在眼底，動作收到這一下就停，未有再加，亦未走開。",
      bridge: "家常味道就夠。唔使為『食咩好』再出門，這碟就係今日的飯。",
      nudge: "返屋企或叫你平時那款，十分鐘內決定，決定後唔改單。"
    }),
    card({
      id: "food-cha-chaan",
      topics: ["food"],
      glyph: "🍞",
      title: "茶記經典",
      primary: "food",
      lean: "act",
      image: "奶茶杯墊濕了一圈，多士或常餐未到，你坐在靠牆的卡位。你只對濕杯墊圈停半拍，手未再推，這一下之後就收住，未有再加碼。",
      bridge: "茶記那套就穩。點你平時那款，唔好研究打卡位或者新菜單。",
      nudge: "入去坐低，叫平時那款，叫完把餐牌交還。"
    }),
    card({
      id: "food-congee",
      topics: ["food"],
      glyph: "🥣",
      title: "粥粉親密",
      primary: "food",
      lean: "act",
      image: "粥面未攪，你加了一隻蛋，蔥花還在勺上，胃口不大。你對勺上蔥花停一眼，你的手停住，下一步未落，場面維持這一寸就收。",
      bridge: "胃口一般就選粥、粉或麵。易入口，少抉擇，食完可以安靜離開。",
      nudge: "加蛋或青菜其中一樣就夠，唔好再加第三樣。"
    }),
    card({
      id: "food-siu-mei",
      topics: ["food"],
      glyph: "🍖",
      title: "燒味解饞",
      primary: "food",
      lean: "hold",
      image: "燒味師傅落刀，飯上油光一層，你同時要了一碟青菜，碟未滿。你望住未滿青菜一瞬，手停在半空，下一步未有落低，亦未再加，就收。",
      bridge: "想香口可以，但份量停在解饞。配青菜，唔好再加第二味肉，純娛樂。",
      nudge: "叫一份燒味飯加青菜，叫完就坐，唔好望住下一味改單。"
    }),
    card({
      id: "food-seafood-light",
      topics: ["food"],
      glyph: "🦐",
      title: "海味清蒸",
      primary: "food",
      lean: "act",
      image: "蒸籠揭開，海鮮或肉餅還完整，醬在旁邊未淋，蒸汽退得快。視線停在未淋蒸籠，你的手收到一半，未有再推前，腳定在原地就收。",
      bridge: "今日可偏清蒸。少油少醬，小份就夠，唔使叫成圍大菜。",
      nudge: "叫小份清蒸，醬自己加，食完就唔再叫炸的。"
    }),
    card({
      id: "food-spicy-careful",
      topics: ["food"],
      glyph: "🌶",
      title: "微辣提神",
      primary: "food",
      lean: "hold",
      image: "辣椒只加了少少，湯色微紅，你旁邊已放一杯水，未有喝。微紅湯面還在原處，你只看一眼就縮手，下一步留低，今日唔再加碼。",
      bridge: "想醒神可以微辣。胃唔自在就減，呢句唔係飲食指導，辣完飲水。",
      nudge: "點微辣那款，水杯先倒滿，食到一半就停筷看胃。"
    }),
    card({
      id: "food-dimsum",
      topics: ["food"],
      glyph: "🥟",
      title: "點心節奏",
      primary: "food",
      lean: "hold",
      image: "蒸籠只得兩籠，第三張點心紙你未勾，茶還熱。你把兩籠點心留在眼底，動作收到這一下就停，未有再加，亦未走開。",
      bridge: "點心可以，但唔好一次叫滿枱。兩籠先食，食完再決定有沒有下一籠。",
      nudge: "先叫兩樣，食完先准自己再勾一張紙。"
    }),
    card({
      id: "food-street",
      topics: ["food"],
      glyph: "🍢",
      title: "街頭小食",
      primary: "food",
      lean: "act",
      image: "檔口蒸汽貼面，你拿著一串或一盒，站的位置不阻後面的人。你只對檔口蒸汽停半拍，手未再推，這一下之後就收住，未有再加碼。",
      bridge: "街邊小食用來解饞。食完就走，正餐可以另算，唔好在檔口站成聚會。",
      nudge: "企在檔口食完那一份就離開，唔好再排下一檔。"
    }),
    card({
      id: "food-veggie-day",
      topics: ["food"],
      glyph: "🥦",
      title: "綠意一餐",
      primary: "food",
      lean: "act",
      image: "一碟綠菜蓋過肉，你加了蛋或豆，飯未拌，顏色先夠。你對未拌綠菜停一眼，你的手停住，下一步未落，場面維持這一寸就收。",
      bridge: "想清新就多菜。跟喜好，唔使向人宣布，呢餐食完就算。",
      nudge: "加一份蛋、豆或豆腐，令這碟站得住，然後就食。"
    }),
    card({
      id: "food-hotpot-share",
      topics: ["food"],
      glyph: "🍲",
      title: "火鍋圍爐",
      primary: "food",
      lean: "wait",
      image: "鍋未沸完，肉碟還蓋住，人坐定，你沒有先把所有肉倒下去。你望住蓋住肉碟一瞬，手停在半空，下一步未有落低，亦未再加，就收。",
      bridge: "人多先等湯。今日主題是一齊暖，不是一次過撈完，先湯後肉。",
      nudge: "坐低等湯滾，先落菜，肉分次放，唔好一次倒光。"
    }),
    card({
      id: "food-breakfast-all",
      topics: ["food"],
      glyph: "🍳",
      title: "早餐思維",
      primary: "food",
      lean: "act",
      image: "不論鐘點，蛋和麵包或粥已在碟上，你還沒有開始做下一件大事。視線停在未拿鑰匙，你的手收到一半，未有再推前，腳定在原地就收。",
      bridge: "用早餐的邏輯：簡單、熟、快。先墊肚，再去做你要出門的事。",
      nudge: "先食這份簡單的，食完才拿鑰匙，唔好空腹衝出門。"
    }),
    card({
      id: "food-leftover-magic",
      topics: ["food"],
      glyph: "🍱",
      title: "隔夜魔法",
      primary: "food",
      lean: "act",
      image: "雪櫃燈亮，盒裡還有飯和菜，你把盒推進微波，門未關緊又再關好。微波盒蓋還在原處，你只看一眼就縮手，下一步留低，今日唔再加碼。",
      bridge: "有貨就變陣。翻熱要熱透，加蛋或配飯，呢句唔係飲食指導，只係叫你食得安心。",
      nudge: "只開一個盒，熱透，食完就洗那個盒。"
    }),
    card({
      id: "food-soup-first",
      topics: ["food"],
      glyph: "🥘",
      title: "先喝口湯",
      primary: "food",
      lean: "wait",
      image: "湯碗先上，主食還在後，你喝了一口，匙羹放下才看飯。你把先上湯碗留在眼底，動作收到這一下就停，未有再加，亦未走開。",
      bridge: "由湯開始會穩。暖完先決定粉、飯或麵，唔好未喝就叫滿桌。",
      nudge: "先要一碗暖湯，喝完半碗再點主食。"
    }),
    card({
      id: "food-delivery-ok",
      topics: ["food"],
      glyph: "🛵",
      title: "外賣無罪",
      primary: "food",
      lean: "act",
      image: "外賣頁只剩三間收藏店，你點進最熟那間，備註欄還空。你只對空白備註停半拍，手未再推，這一下之後就收住，未有再加碼。",
      bridge: "攰就叫外賣。揀熟店，少選，叫完就放下電話，唔使自責。",
      nudge: "只在三間收藏店裡揀，十分鐘內落單，落單後唔改。"
    }),
    card({
      id: "food-fruit-cut",
      topics: ["food"],
      glyph: "🍎",
      title: "果切補水",
      primary: "food",
      lean: "act",
      image: "果切盒揭開，叉還新，你吃了兩件，其餘放回雪櫃門架。你對門架果盒停一眼，你的手停住，下一步未落，場面維持這一寸就收。",
      bridge: "正餐之間用果切或豆腐花頂一頂。伸手拿到就得，唔好變成另一頓搜尋。",
      nudge: "而家切好或打開一盒，放在伸手可及的地方，食兩件就蓋上。"
    }),
    card({
      id: "food-comfort-carb",
      topics: ["food"],
      glyph: "🥐",
      title: "碳水安慰",
      primary: "food",
      lean: "hold",
      image: "麵包或一碗粉在手，你配了一點蛋白質或菜，份量停在碟邊。你望住碟邊主食一瞬，手停在半空，下一步未有落低，亦未再加，就收。",
      bridge: "想食碳水就食適量。呢句唔係飲食指導，配一點菜或蛋，食完就收。",
      nudge: "配一份菜或蛋，坐低食完這碟，唔好再叫第二份主食。"
    }),
    card({
      id: "food-late-night-soft",
      topics: ["food"],
      glyph: "🌙",
      title: "宵夜從輕",
      primary: "food",
      lean: "hold",
      image: "夜深雪櫃只剩粥或餅乾，燈開的是小燈，你沒有打開油鍋。視線停在未開油鍋，你的手收到一半，未有再推前，腳定在原地就收。",
      bridge: "真肚餓先宵夜。揀輕的，呢句唔係飲食指導，食完刷牙再考慮瞓。",
      nudge: "只做一份輕宵夜，食完刷牙，廚房燈隨手關。"
    })
  ];

  var FOOD_DENY = /食言|飲食習慣|靠山食山|食古不化|自食其果|寢食難安|廢寢忘食|弱肉強食|食水|食堂/g;
  var FOOD_ASK = /餐|餸|肚餓|好餓|嘴饞|餓|開餐|宵夜|夜宵|早餐|午餐|晚餐|下午茶|飲茶|點心|外賣|堂食|打包|煮飯|煮餸|煮餐|下廚|菜單|餐單|餐牌|食肆|茶餐廳|茶記|燒味|火鍋|食飯|食晏|食粥|食麵|食咩|食乜|食也|叫餐|點餐|美食|食譜|叫外賣|今晚食|中午食|朝早食|好想食|想食|食甜|食燒|食點心|點食|\beat\b|\bfood\b|\blunch\b|\bdinner\b|\bbreakfast\b|\btakeaway\b|\bhungry\b/i;

  var TOPIC_KEYWORDS = {
    travel: /旅行|旅遊|出差|出國|出埠|去旅行|機票|機場|酒店|旅館|住宿|簽證|護照|行李|背包|自由行|跟團|度假|渡假|景點|打卡遊|名古屋|東京|大阪|京都|北海道|台灣|日本|韓國|泰國|歐洲|美國|\bhotel\b|\bflight\b|\bairport\b|\btravel\b|\btrip\b|\bvisa\b|\bpassport\b|\bluggage\b|\bnagoya\b|\btokyo\b|\bosaka\b/i,
    money: /錢|金錢|財運|理財|儲蓄|存款|投資|股票|基金|保險|保單|保費|薪水|人工|出糧|薪金|工資|學費|租金|按揭|貸款|卡數|開支|消費|買唔買|抵唔抵|平唔平|貴唔貴|\bbudget\b|\bsalary\b|\binsurance\b|\binvest\b|\bmoney\b|\bprice\b|\bcost\b|\bpay\b/i,
    work: /打工|上班|返工|放工|職場|同事|老闆|老細|會議|deadline|死線|加班|\bOT\b|inbox|performance|interview|面試|轉工|辭職|\bproject\b|專案|報告|\bKPI\b|工作/i,
    romance: /戀愛|愛情|姻緣|拍拖|分手|暗戀|心動|表白|約會|男女朋友|伴侶|另一半|結婚|求婚|復合|單身|老公|老婆|男友|女友|\bcrush\b|\blove\b|\bdate\b|\bdating\b|\brelationship\b/i,
    social: /朋友|友情|聚會|約人|社交|人際|見面|傾偈|傾計|同學|\bfriend\b|\bparty\b|\bgather\b/i,
    rest: /休息|瞓覺|瞓唔著|疲倦|好攰|壓力|焦慮|健康|身體|運動|散步|冥想|放假|\bholiday\b|\brest\b|\bsleep\b|\btired\b|\bstress\b|\brelax\b/i,
    digital: /電話|手機|WhatsApp|訊息|短訊|傳訊|回覆|覆訊|Instagram|\bIG\b|Facebook|\bFB\b|群組|通知|刷機|上網|\bemail\b|\btext\b|\bmessage\b|\bdm\b/i,
    study: /讀書|溫書|溫習|功課|作業|論文|考試|測驗|公開試|DSE|補習|學業|學校|大學|中學|小學|高考|默書|複習|畢業|\bexam\b|\bstudy\b|\bhomework\b/i,
    family: /家人|父母|爸爸|媽媽|阿媽|阿爸|老豆|老母|屋企人|兄弟|姊妹|家姐|細佬|仔女|小朋友|長輩|爺爺|嫲嫲|公公|婆婆|親戚/ ,
    home: /租樓|租屋|租盤|租約|搬家|搬屋|搬遷|業主|樓盤|公屋|居屋|新居|裝修|押金|租金|房東|租客|空屋/
  };

  var SPEC = {
    home: 10,
    study: 9,
    family: 8,
    money: 7,
    romance: 6,
    work: 5,
    digital: 4,
    travel: 3,
    social: 2,
    rest: 1,
    general: 0,
    food: 0
  };

  var TOPIC_LABEL = {
    work: "打工",
    romance: "姻緣",
    money: "錢財",
    study: "學業",
    family: "家人",
    home: "住家",
    travel: "出行",
    social: "人際",
    rest: "休息",
    digital: "訊息",
    food: "食咩"
  };

  var TOPIC_ASIDE = {
    work: "打工只係附帶，今日執一件已開嘅事。",
    romance: "感情只係附帶，唔使今日定性。",
    money: "錢財只係附帶，睇小處，唔係專業意見。",
    study: "讀書只係附帶，只溫一頁就停。",
    family: "家人只係附帶，一句報平安就得。",
    home: "住家只係附帶，今日唔使簽任何紙。",
    travel: "出行只係附帶，袋口物件先核一核。",
    social: "人際只係附帶，一句短訊就夠。",
    digital: "訊息只係附帶，覆完就放低電話。",
    rest: "休息只係附帶，十分鐘就收。"
  };

  var BANNED = ["今日適合", "保持正向", "相信自己", "一切都會好", "對自己溫柔", "你值得更好", "改運", "必合", "必升", "中獎"];

  function isFoodQuestion(question) {
    var text = String(question || "");
    if (!text.trim()) return false;
    FOOD_DENY.lastIndex = 0;
    var cleaned = text.replace(FOOD_DENY, "");
    FOOD_ASK.lastIndex = 0;
    return FOOD_ASK.test(cleaned);
  }

  function chipTopic(theme) {
    if (theme === "打工") return "work";
    if (theme === "姻緣心情") return "romance";
    if (theme === "今日食咩") return "food";
    return null;
  }

  function detectTextTopics(question) {
    var q = String(question || "");
    var found = [];
    Object.keys(TOPIC_KEYWORDS).forEach(function (topic) {
      TOPIC_KEYWORDS[topic].lastIndex = 0;
      if (TOPIC_KEYWORDS[topic].test(q)) found.push(topic);
    });
    return found;
  }

  function mostSpecific(topics) {
    return topics.slice().sort(function (a, b) {
      return (SPEC[b] || 0) - (SPEC[a] || 0);
    })[0];
  }

  function resolveIntent(question, theme) {
    var foodQ = isFoodQuestion(question);
    var specificText = detectTextTopics(question).filter(function (t) { return t !== "general"; });
    var chip = chipTopic(theme || "");

    if (chip === "food") {
      if (specificText.length && !foodQ) {
        return {
          deck: "general",
          topics: specificText,
          conflict: true,
          label: TOPIC_LABEL[mostSpecific(specificText)] || ""
        };
      }
      return { deck: "food", topics: [], conflict: false, label: "" };
    }
    if (foodQ) {
      return { deck: "food", topics: [], conflict: true, label: "食咩" };
    }
    if (chip && specificText.length && specificText.indexOf(chip) === -1) {
      return {
        deck: "general",
        topics: specificText,
        conflict: true,
        label: TOPIC_LABEL[mostSpecific(specificText)] || ""
      };
    }
    var topics = [];
    if (chip) topics.push(chip);
    specificText.forEach(function (t) {
      if (topics.indexOf(t) === -1) topics.push(t);
    });
    return { deck: "general", topics: topics, conflict: false, label: "" };
  }

  function lineFor(item, topic) {
    if (!topic || topic === "general") return item.bridge;
    if (item.bridges && item.bridges[topic]) return item.bridges[topic];
    if (item.primary === topic) return item.bridge;
    return null;
  }

  function composeBridge(item, topics) {
    var ranked = (topics || []).filter(function (t) {
      return t && t !== "general" && t !== "food";
    }).sort(function (a, b) {
      return (SPEC[b] || 0) - (SPEC[a] || 0);
    });
    if (!ranked.length) return item.bridge;
    var primary = null;
    for (var i = 0; i < ranked.length; i++) {
      if (lineFor(item, ranked[i])) {
        primary = ranked[i];
        break;
      }
    }
    if (!primary) return item.bridge;
    var line = lineFor(item, primary);
    var other = null;
    for (var j = 0; j < ranked.length; j++) {
      if (ranked[j] !== primary) {
        other = ranked[j];
        break;
      }
    }
    if (other && TOPIC_ASIDE[other]) return line + TOPIC_ASIDE[other];
    return line;
  }

  function selectPool(question, theme) {
    var intent = resolveIntent(question, theme);
    if (intent.deck === "food") {
      return { intent: intent, mode: "food", cards: FOOD_READINGS.slice() };
    }
    var topics = intent.topics.filter(function (t) { return t !== "food" && t !== "general"; });
    if (topics.length >= 2) {
      var andCards = READINGS.filter(function (item) {
        return topics.every(function (t) { return item.topics.indexOf(t) !== -1; });
      });
      if (andCards.length) return { intent: intent, mode: "and", cards: andCards };
    }
    if (topics.length >= 1) {
      var orCards = READINGS.filter(function (item) {
        return topics.some(function (t) { return item.topics.indexOf(t) !== -1; });
      });
      if (orCards.length) return { intent: intent, mode: "or", cards: orCards };
    }
    return { intent: intent, mode: "full", cards: READINGS.slice() };
  }

  function materialize(item, intent) {
    var topics = intent.topics || [];
    var bridge = composeBridge(item, topics);
    return {
      id: item.id,
      glyph: item.glyph,
      title: item.title,
      topics: item.topics.slice(),
      image: item.image,
      bridge: bridge,
      nudge: item.nudge,
      reading: item.image + bridge,
      lean: item.lean || "wait",
      primary: item.primary,
      deck: intent.deck,
      askLabel: intent.conflict && intent.label ? ("今日主問：" + intent.label) : "",
      conflict: !!intent.conflict
    };
  }

  function pickReading(question, theme, avoid, rng) {
    var selected = selectPool(question, theme);
    var blocked = {};
    if (avoid && typeof avoid.forEach === "function") {
      avoid.forEach(function (id) { blocked[id] = true; });
    }
    var pool = selected.cards.filter(function (item) { return !blocked[item.id]; });
    if (!pool.length) pool = selected.cards.slice();
    var rand = typeof rng === "function" ? rng : Math.random;
    var item = pool[Math.floor(rand() * pool.length)];
    return materialize(item, selected.intent);
  }

  function hasBanned(text) {
    var value = String(text || "");
    for (var i = 0; i < BANNED.length; i++) {
      if (value.indexOf(BANNED[i]) !== -1) return BANNED[i];
    }
    return "";
  }

  function countChars(text) {
    return Array.from(String(text || "")).length;
  }

  return {
    READINGS: READINGS,
    FOOD_READINGS: FOOD_READINGS,
    TOPIC_KEYWORDS: TOPIC_KEYWORDS,
    TOPIC_LABEL: TOPIC_LABEL,
    TOPIC_ASIDE: TOPIC_ASIDE,
    BANNED: BANNED,
    isFoodQuestion: isFoodQuestion,
    detectTextTopics: detectTextTopics,
    resolveIntent: resolveIntent,
    selectPool: selectPool,
    composeBridge: composeBridge,
    lineFor: lineFor,
    materialize: materialize,
    pickReading: pickReading,
    hasBanned: hasBanned,
    countChars: countChars
  };
});
