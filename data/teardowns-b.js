// Khoá "Mổ xẻ game", phần 2: Hades (t4), Celeste (t5), Slay the Spire (t6).
// Mỗi bài: quyết định thiết kế → vì sao hiệu quả → cái giá; tâm lý bên dưới; cách tự mổ xẻ; bài học mang về game của bạn.
// Chỉ phân tích, không chép nội dung game. Mọi game ví dụ dùng để áp dụng là game giả định.
window.GD = window.GD || {};
GD.teardowns = GD.teardowns || [];
(function () {
  const G = window.GD;
  const add = (l) => { if (!G.teardowns.find((x) => x.id === l.id)) G.teardowns.push(l); };

  add({
    id: "t4", lane: "teardown", tier: 3, time: "60 phút",
    title: "Mổ xẻ Hades: cái chết là chương truyện tiếp theo",
    summary: "Hades biến việc chết, vốn là lúc người chơi muốn tắt máy, thành lúc họ háo hức nhất: về nhà để nghe chuyện mới. Bài này mổ xẻ 5 quyết định thiết kế làm nên điều đó, cái giá của từng quyết định, và cách mang chúng về game của bạn.",
    goals: [
      "Giải thích vì sao gắn truyện vào vòng chết – chơi lại giữ người chơi tốt hơn phần thưởng thuần số",
      "Phân tích lựa chọn ân phúc (boon) và cộng hưởng theo cách “mỗi lượt một bản dựng khác”",
      "Đánh giá God Mode như một quyết định về khả năng tiếp cận, kể cả cái giá của nó",
      "Áp dụng được ít nhất 2 quyết định vào một game roguelite giả định của bạn, có số liệu"
    ],
    body: `
<h3>Game này là gì</h3>
<p><b>Hades</b> (Supergiant Games, truy cập sớm từ cuối 2018, bản chính thức 2020) là game hành động roguelite nhìn từ trên xuống: Zagreus, con trai thần Hades, liên tục tìm cách trốn khỏi Âm phủ, mỗi lần chết lại bị kéo về nhà.</p>
<p>Mỗi lượt chơi (run) đi qua các phòng ngẫu nhiên, nhặt sức mạnh từ các vị thần Olympus; giữa các lượt là “nhà”, nơi câu chuyện và các mối quan hệ tiến triển.</p>
<p class="muted small">Roguelite: thể loại chơi theo lượt, chết là bắt đầu lại từ đầu, nhưng giữ lại một phần tiến bộ lâu dài (khác roguelike thuần, nơi gần như mất hết).</p>

<h3>Năm quyết định thiết kế chính</h3>
<table><tr><th>#</th><th>Quyết định</th><th>Vì sao hiệu quả</th><th>Cái giá</th></tr>
<tr><td>1</td><td>Chết thì về nhà, và nhà là nơi truyện tiến lên</td><td>Biến thất bại thành phần thưởng; người chơi có lý do chơi lại ngoài con số</td><td>Lượng thoại khổng lồ, hệ thống chọn thoại phức tạp</td></tr>
<tr><td>2</td><td>Ân phúc chọn 1 trong vài món, có cộng hưởng giữa hai vị thần</td><td>Mỗi lượt là một bản dựng khác; lựa chọn có ý nghĩa</td><td>Khó cân bằng; có bản dựng quá mạnh hoặc quá yếu</td></tr>
<tr><td>3</td><td>Cửa phòng cho thấy phần thưởng phía sau</td><td>Người chơi tự lái lượt chơi, cảm giác làm chủ</td><td>Bớt bất ngờ; người chơi giỏi “tối ưu” mất vui</td></tr>
<tr><td>4</td><td>God Mode: bật lúc nào cũng được, mạnh dần sau mỗi lần chết</td><td>Ai cũng xem được hết truyện; không bị coi là “chơi gian”</td><td>Một số người thấy giảm giá trị chiến thắng</td></tr>
<tr><td>5</td><td>Truy cập sớm gần hai năm, cập nhật lớn theo đợt</td><td>Thử với người chơi thật trước khi chốt; cộng đồng gắn bó</td><td>Phải giữ game luôn chơi được; lộ bản chưa xong</td></tr></table>

<h3>Quyết định 1: cái chết đẩy câu chuyện đi tiếp</h3>
<p><b>Quyết định.</b> Khi Zagreus chết, anh trở về sảnh nhà Hades. Các nhân vật ở đó nói về chuyện vừa xảy ra: ai đã hạ anh, anh vừa đi tới đâu, món quà anh vừa tặng. Phần kết thật của game không đến ở lần thoát đầu tiên mà cần thoát nhiều lần.</p>
<p><b>Vì sao hiệu quả.</b> Trong đa số roguelite, màn hình chết là khoảnh khắc buồn nhất, dễ khiến người chơi bỏ cuộc. Hades đặt một phần thưởng (thoại mới, quan hệ tiến triển) đúng vào khoảnh khắc đó. Nỗi thất vọng được đổi ngay bằng một điều mới để tò mò. Thoại còn nhắc đúng nguyên nhân cái chết, nên người chơi thấy game “để ý” tới mình.</p>
<p><b>Cái giá.</b> Để không lặp, game cần rất nhiều câu thoại và một hệ thống chọn câu theo điều kiện (đã gặp ai, đã làm gì, chết ở đâu). Viết, thu âm, kiểm thử hàng nghìn tình huống là việc tốn kém; một đội nhỏ thường không làm nổi ở quy mô đó.</p>

<h3>Quyết định 2: ân phúc và cộng hưởng</h3>
<p><b>Quyết định.</b> Mỗi vị thần tặng ân phúc theo một chủ đề (sét, sóng đánh bật, làm yếu, gây choáng…). Khi nhận, người chơi thường được chọn một trong vài món. Có những ân phúc “đôi” chỉ xuất hiện khi đã có ân phúc phù hợp của hai vị thần.</p>
<p><b>Vì sao hiệu quả.</b> Lựa chọn nhỏ, lặp lại, nhưng cộng dồn thành một bản dựng (build) riêng. Ân phúc đôi tạo khoảnh khắc “à, hai thứ này kết hợp được”, một kiểu khám phá mà người chơi thấy là của mình. Chủ đề rõ ràng của từng vị thần giúp đoán được món sắp nhận, nên lựa chọn có thể lập kế hoạch.</p>
<p><b>Cái giá.</b> Số cách kết hợp tăng rất nhanh; luôn có vài tổ hợp mạnh vượt trội hoặc vô dụng. Phần ngẫu nhiên cũng có thể cho một lượt “tệ”, nên game cần công cụ giảm xui (vật phẩm giữ cho một vị thần xuất hiện, nâng cấp trong nhà).</p>

<h3>Quyết định 3: cửa cho thấy phần thưởng</h3>
<p><b>Quyết định.</b> Cuối mỗi phòng, các cửa ra mang biểu tượng phần thưởng của phòng kế tiếp (ân phúc của vị thần nào, tiền, vật phẩm nâng cấp…). Người chơi chọn đường theo nhu cầu của bản dựng.</p>
<p><b>Vì sao hiệu quả.</b> Ngẫu nhiên nhưng được báo trước thì người chơi vẫn thấy mình quyết định. Họ đánh đổi: phòng có ân phúc hay phòng có tiền để mua ở cửa hàng? Đây là ngẫu nhiên đầu vào (biết trước rồi mới chọn), ít gây cảm giác bất công hơn ngẫu nhiên đầu ra.</p>
<p><b>Cái giá.</b> Mất bất ngờ; người chơi kỹ tính có thể chọn theo công thức, lượt chơi trở nên giống nhau.</p>

<h3>Quyết định 4: God Mode</h3>
<p><b>Quyết định.</b> Trong phần cài đặt có God Mode: theo mô tả trong game, nhân vật nhận ít sát thương hơn 20%, và mỗi lần chết lại bớt thêm 2%, tối đa 80%. Bật hoặc tắt lúc nào cũng được.</p>
<p><b>Vì sao hiệu quả.</b> Không có “dễ / thường / khó” chọn từ đầu, nên không ai phải đoán trình độ của mình. Tăng dần theo số lần chết nghĩa là chế độ tự điều chỉnh theo người đang gặp khó. Cái tên mang tính trêu đùa, hợp với thế giới thần thoại, giúp người dùng bớt ngại.</p>
<p><b>Cái giá.</b> Một số người chơi cho rằng chiến thắng khi có God Mode “không tính”; ngược lại, có người cố không bật dù đang bế tắc. Game vẫn cần độ khó gốc được thiết kế tốt, God Mode chỉ là lưới đỡ.</p>

<h3>Quyết định 5: truy cập sớm như một vòng thử nghiệm dài</h3>
<p><b>Quyết định.</b> Hades phát hành truy cập sớm (early access: bán bản chưa hoàn chỉnh, cập nhật dần) từ cuối 2018 tới 2020, mỗi đợt cập nhật lớn thêm khu vực, vũ khí, nhân vật và chỉnh lại hệ thống.</p>
<p><b>Vì sao hiệu quả.</b> Một game có hàng trăm tổ hợp cần rất nhiều giờ chơi thật để cân bằng. Đội làm game xem người chơi <i>làm gì</i> với bản cập nhật, không chỉ nghe họ <i>nói gì</i>. Người chơi cũng thấy mình là một phần của quá trình.</p>
<p><b>Cái giá.</b> Mỗi bản phát hành phải ổn định; đội phải chia sức giữa làm mới và giữ cộng đồng; ấn tượng đầu với một bản chưa xong có thể khó sửa.</p>

<div class="deep">
<h3>Tâm lý bên dưới: vì sao người chơi muốn chết thêm một lần</h3>
<p><b>Việc dở dang.</b> Hiệu ứng Zeigarnik (1927): việc bỏ dở nằm trong đầu lâu hơn việc đã xong. Mỗi lần về nhà, một mạch truyện mới được mở mà chưa khép (một nhân vật nói dở, một món quà chưa đáp lại). Người chơi bắt đầu lượt mới với một câu hỏi chưa có lời đáp.</p>
<p><b>Ba nhu cầu tâm lý.</b> Theo thuyết tự quyết (Ryan, Rigby &amp; Przybylski, 2006), game hấp dẫn khi đáp ứng: <b>tự chủ</b> (chọn cửa, chọn ân phúc), <b>năng lực</b> (thấy mình đánh giỏi lên, đi xa hơn) và <b>gắn kết</b> (quan hệ với nhân vật ở nhà). Phần lớn roguelite chỉ đáp ứng hai nhu cầu đầu; Hades thêm nhu cầu thứ ba vào đúng khoảnh khắc thua.</p>
<p><b>Thất bại có ý nghĩa.</b> Jesper Juul (2013) mô tả nghịch lý: ta né thất bại ngoài đời nhưng tìm đến game nhiều thất bại, vì thất bại trong game cho ta biết phải làm khác đi thế nào. Hades thêm một lớp: thất bại còn cho người chơi một mảnh truyện.</p>
<p><b>Đổ lỗi cho ai.</b> Theo thuyết quy nguyên nhân (Weiner, 1985), người ta còn cố khi tin nguyên nhân nằm ở mình và sửa được. Tín hiệu báo đòn rõ, phòng ngắn, cửa có thông tin: người chơi thường biết vì sao mình chết, nên thử lại thay vì tắt máy.</p>
<p><b>Cuốn vào câu chuyện.</b> Green &amp; Brock (2000) cho thấy khi đã “chìm” vào câu chuyện, người ta bớt soi lỗi và cảm xúc mạnh hơn. Hades kể truyện trong lúc chờ (ở nhà) chứ không ngắt giữa trận, nên không phá nhịp chiến đấu.</p>
<div class="case"><b>Case study: vì sao “chết rồi về nhà” không phải ai cũng làm được</b><p>Nhiều roguelite trước đó cũng có “sảnh” giữa các lượt, nhưng sảnh chủ yếu là chỗ mua nâng cấp. Khác biệt của Hades nằm ở chỗ sảnh <b>phản ứng</b> với lượt vừa chơi. Một sảnh chỉ có cửa hàng cho người chơi lý do kinh tế để quay lại; một sảnh biết bạn vừa chết dưới tay ai cho người chơi lý do cảm xúc. Muốn học theo, hãy bắt đầu từ việc ghi lại những gì xảy ra trong lượt (chết ở đâu, gặp ai, nhặt gì) để thoại sau đó có thể nhắc tới.</p></div>
</div>

<h3>Bài học mang về game của bạn: “Mười Tầng Giếng” (game giả định)</h3>
<p>ARPG roguelite: một người gác mộ đi xuống mười tầng của một cái giếng cổ để tìm em trai. Chết thì tỉnh lại ở ngôi đền trên miệng giếng, nơi có 5 nhân vật.</p>
<table><tr><th>Mục</th><th>Cách tính</th><th>Kết quả</th></tr>
<tr><td>Số lần về đền dự kiến trước phần kết</td><td>Đặt mục tiêu</td><td>60 lần</td></tr>
<tr><td>Số đoạn thoại mỗi lần về</td><td>Trung bình 3 (gặp 3 trong 5 nhân vật)</td><td>60 × 3 = 180 đoạn tối thiểu</td></tr>
<tr><td>Thoại gắn sự kiện (chết dưới tay trùm X, nhặt món Y)</td><td>40% của 180</td><td>72 đoạn</td></tr>
<tr><td>Thoại chung (quan hệ tiến triển theo thứ tự)</td><td>60% của 180</td><td>108 đoạn, khoảng 22 mỗi nhân vật</td></tr>
<tr><td>Chế độ hỗ trợ kiểu God Mode</td><td>Bắt đầu 15%, +3% mỗi lần chết, trần 60%</td><td>Chạm trần sau (60 − 15) ÷ 3 = 15 lần chết</td></tr></table>
<p>180 đoạn là con số mà một đội nhỏ có thể viết được, nhưng phải cắt giọng đọc (chỉ thu âm thoại sự kiện quan trọng). Thoại chung xếp theo thứ tự, thoại sự kiện chen lên trước khi điều kiện xảy ra. Nếu người chơi về đền nhiều hơn 60 lần, nhân vật nói câu ngắn lặp lại có biến thể thay vì im lặng.</p>

<div class="craft"><div class="craft-tag">Làm như người trong nghề</div>
<h3>Cách tự mổ xẻ một game như thế này</h3>
<ol>
<li><b>Chơi lần đầu như người chơi.</b> Không ghi chép; chỉ đánh dấu thời điểm bạn thấy “muốn chơi tiếp” hoặc “muốn bỏ”. Với roguelite, chơi ít nhất 5–10 lượt.</li>
<li><b>Vẽ vòng lặp.</b> Vòng trong (một phòng), vòng giữa (một lượt), vòng ngoài (giữa các lượt). Ghi phần thưởng của mỗi vòng.</li>
<li><b>Tìm khoảnh khắc khó chịu nhất</b> (với roguelite: lúc chết) và xem game làm gì đúng lúc đó.</li>
<li><b>Viết từng quyết định theo mẫu</b> bên dưới; mỗi quyết định phải có “thay vì” (lựa chọn khác mà đội có thể đã làm).</li>
<li><b>Kiểm chứng bằng chơi lại.</b> Biến mỗi nhận định thành một phép thử: “Nếu thoại thật sự phản ứng theo nguyên nhân chết, thì chết dưới tay hai trùm khác nhau sẽ cho câu khác nhau.” Chơi lại và ghi kết quả.</li>
<li><b>Tách điều thấy được với điều đoán.</b> Điều chỉ đoán thì đánh dấu “giả thuyết”, tìm bài nói hoặc bài viết của chính nhà làm game để đối chiếu.</li>
</ol>
<pre>GAME: …            PHIÊN BẢN / NỀN TẢNG: …        SỐ GIỜ ĐÃ CHƠI: …
KHOẢNH KHẮC: (lượt thứ mấy, phút, chuyện gì xảy ra)
QUAN SÁT: tôi thấy / nghe / làm gì (chưa suy luận)
QUYẾT ĐỊNH: đội làm game đã chọn …
THAY VÌ: họ có thể đã chọn …
VÌ SAO HIỆU QUẢ: (nhu cầu tâm lý hoặc nguyên tắc thiết kế)
CÁI GIÁ: (chi phí làm, rủi ro, người chơi nào không thích)
KIỂM CHỨNG: phép thử khi chơi lại → kết quả
ĐỘ CHẮC: thấy tận mắt / đã thử lại / có nguồn nhà làm game / chỉ đoán</pre>
<p><b>Mẹo kiểm chứng:</b> quay video lúc chơi; so hai lượt có điều kiện khác nhau (chết ở tầng khác, dùng vũ khí khác); hỏi một người khác chơi rồi xem họ có gặp cùng khoảnh khắc không. Một nhận định chỉ đúng với bạn chưa phải bài học thiết kế.</p>
</div>

<h3>Hiểu sai hay gặp</h3>
<ul>
<li><b>“Cứ thêm truyện vào roguelite là giữ được người chơi.”</b> Truyện chỉ giữ khi nó phản ứng với lượt chơi và đến đúng lúc thua. Một đoạn cắt cảnh cố định sau mỗi lần chết sẽ thành phiền.</li>
<li><b>“Hades dễ vì có God Mode.”</b> Độ khó gốc vẫn cao; God Mode là lựa chọn, còn hệ thống Heat cho người giỏi tự tăng độ khó.</li>
<li><b>“Ân phúc mạnh là vì số lớn.”</b> Cái hay nằm ở việc chọn và kết hợp, không ở con số. Thay bằng món ngẫu nhiên không được chọn thì mất phần lớn sức hút.</li>
<li><b>“Truy cập sớm là để kiếm tiền sớm.”</b> Với Hades, nó là một vòng thử nghiệm dài; nếu đội không có sức cập nhật đều, truy cập sớm có thể gây hại.</li>
</ul>
<h3>Checklist</h3>
<ul><li>Đã vẽ đủ 3 vòng lặp và phần thưởng của từng vòng</li><li>Mỗi quyết định có “thay vì” và “cái giá”</li><li>Mỗi nhận định có phép thử khi chơi lại hoặc nguồn của nhà làm game</li><li>Bài học mang về có số liệu cụ thể cho game của bạn</li></ul>`,
    takeaways: [
      "Đặt phần thưởng (truyện, quan hệ) đúng vào khoảnh khắc thua thì thua trở thành lý do chơi tiếp",
      "Ân phúc hay vì người chơi được chọn và tự khám phá cộng hưởng, không vì con số lớn",
      "Ngẫu nhiên được báo trước (cửa có biểu tượng) giữ cảm giác làm chủ",
      "Hỗ trợ tăng dần theo số lần chết giúp người gặp khó mà không bắt ai tự nhận mình kém"
    ],
    exercise: "Chọn một roguelite bạn đã chơi. Mô tả điều game làm đúng lúc bạn chết. Sau đó thiết kế lại khoảnh khắc đó để nó cho người chơi một lý do cảm xúc (không phải chỉ là tiền) để chơi tiếp.",
    quiz: [
      { q: "Điểm khác biệt lớn nhất của “nhà” trong Hades so với sảnh của nhiều roguelite khác là gì?", o: ["Nhà có nhiều cửa hàng hơn hẳn nơi khác", "Nhà phản ứng với lượt vừa chơi", "Nhà có nhạc nền hay và dễ chịu hơn", "Nhà cho mua lại ân phúc cũ"], a: 1, e: "Sảnh chỉ có cửa hàng cho lý do kinh tế; sảnh biết bạn vừa chết dưới tay ai cho lý do cảm xúc." },
      { q: "Game giả định có chế độ hỗ trợ: giảm 15% sát thương, mỗi lần chết thêm 3%, tối đa 60%. Sau bao nhiêu lần chết thì chạm trần?", o: ["20 lần chết", "45 lần chết", "15 lần chết", "12 lần chết"], a: 2, e: "(60 − 15) ÷ 3 = 15 lần chết." },
      { q: "Vì sao cửa có biểu tượng phần thưởng giúp lượt chơi ít gây cảm giác bất công?", o: ["Vì phần thưởng luôn lớn hơn", "Vì không còn yếu tố ngẫu nhiên nào", "Vì cửa giúp game tải nhanh hơn", "Vì biết trước rồi mới chọn"], a: 3, e: "Đây là ngẫu nhiên đầu vào: thông tin có trước quyết định, nên người chơi thấy mình là người chọn." },
      { q: "Theo thuyết tự quyết, Hades thêm nhu cầu nào vào đúng khoảnh khắc thua?", o: ["Gắn kết với nhân vật", "Năng lực chiến đấu", "Tự chủ khi chọn đường", "Nhu cầu sưu tầm đồ"], a: 0, e: "Tự chủ và năng lực có ở nhiều roguelite; Hades đặt sự gắn kết (quan hệ với nhân vật ở nhà) vào lúc chết." }
    ]
  });

  add({
    id: "t5", lane: "teardown", tier: 3, time: "60 phút",
    title: "Mổ xẻ Celeste: khó mà công bằng, và nỗi lo âu thành cơ chế",
    summary: "Celeste là game đi cảnh rất khó nhưng hiếm người chơi thấy mình chết oan. Bài này mổ xẻ cảm giác điều khiển, những màn chơi gói trong một màn hình, Assist Mode, dâu tây tuỳ chọn và cách chủ đề lo âu được kể bằng chính cơ chế.",
    goals: [
      "Kể tên và giải thích các cơ chế ân hạn (coyote time, ghi nhận nhảy sớm, nhảy cao theo độ giữ nút)",
      "Tính được chi phí thời gian của mỗi lần chết và vì sao hồi sinh ngay quan trọng",
      "Phân tích Assist Mode và dâu tây như hai cách chia độ khó cho nhiều kiểu người chơi",
      "Chỉ ra được ít nhất 2 chỗ chủ đề câu chuyện được nói bằng cơ chế"
    ],
    body: `
<h3>Game này là gì</h3>
<p><b>Celeste</b> (2018, Maddy Thorson và Noel Berry, nhạc của Lena Raine) là game đi cảnh 2D: cô gái Madeline leo lên núi Celeste, vừa vượt địa hình vừa đối mặt với nỗi lo âu của chính mình.</p>
<p>Bộ điều khiển chỉ có nhảy, lướt (dash) một lần trên không và bám tường; độ khó đến từ cách màn chơi ghép ba thứ đó. Bản đầu tiên là một game nhỏ làm cho PICO-8 trong một game jam năm 2015.</p>

<h3>Năm quyết định thiết kế chính</h3>
<table><tr><th>#</th><th>Quyết định</th><th>Vì sao hiệu quả</th><th>Cái giá</th></tr>
<tr><td>1</td><td>Điều khiển có nhiều cơ chế ân hạn ẩn</td><td>Game làm theo ý người chơi chứ không theo đúng từng khung hình</td><td>Tốn công chỉnh; khó giải thích cho người làm cùng</td></tr>
<tr><td>2</td><td>Mỗi thử thách gói trong một màn hình, chết là hồi sinh gần như ngay</td><td>Thất bại rẻ, nguyên nhân rõ, thử lại liên tục</td><td>Thiết kế màn rất dày, mỗi phòng phải tự đứng được</td></tr>
<tr><td>3</td><td>Assist Mode: chỉnh tốc độ, thêm lượt lướt, bất tử</td><td>Ai cũng đi hết được câu chuyện</td><td>Tranh luận về “chơi đúng cách”</td></tr>
<tr><td>4</td><td>Dâu tây: thử thách tuỳ chọn, gần như không cho sức mạnh</td><td>Người giỏi có thêm việc, người mới không bị chặn</td><td>Một số người thấy thiếu phần thưởng</td></tr>
<tr><td>5</td><td>Chủ đề lo âu kể bằng cơ chế</td><td>Người chơi cảm thấy chứ không chỉ được kể</td><td>Đòi hỏi truyện và cơ chế được làm cùng nhau từ sớm</td></tr></table>

<h3>Quyết định 1: điều khiển chặt nhưng rộng lượng</h3>
<p><b>Quyết định.</b> Nhà phát triển từng chia sẻ công khai danh sách các cơ chế ân hạn ẩn trong Celeste. Ba cơ chế quen thuộc nhất:</p>
<ul>
<li><b>Coyote time:</b> vẫn nhảy được trong một khoảnh khắc ngắn sau khi đã rời mép.</li>
<li><b>Ghi nhận nhảy sớm (jump buffering):</b> bấm nhảy hơi sớm trước khi chạm đất thì game nhớ lệnh và nhảy ngay khi chạm.</li>
<li><b>Nhảy cao theo độ giữ nút (variable jump):</b> bấm nhanh thì nhảy thấp, giữ lâu thì nhảy cao.</li>
</ul>
<p>Ngoài ra còn những chỉnh sửa nhỏ như tự đẩy nhân vật qua góc khi đầu chỉ chạm mép trần một chút. Màu tóc của Madeline cho biết còn lượt lướt hay không, nên người chơi không phải nhìn thanh chỉ số.</p>
<p><b>Vì sao hiệu quả.</b> Người chơi đánh giá game theo ý định của họ, không theo khung hình. Khi bấm “đúng lúc” theo cảm giác mà game không nhảy, họ đổ lỗi cho game. Các cơ chế ân hạn đóng khoảng cách giữa ý định và kết quả, nên game có thể rất khó mà vẫn thấy công bằng.</p>
<p><b>Cái giá.</b> Mỗi cơ chế là thêm một hằng số cần chỉnh, có thể tương tác lạ với nhau (ví dụ coyote time cộng với lướt). Người chơi tốc độ (speedrun) sẽ khai thác chúng, nên đội phải quyết định cái nào là lỗi, cái nào là kỹ năng.</p>

<h3>Quyết định 2: một màn hình, một thử thách, hồi sinh ngay</h3>
<p><b>Quyết định.</b> Màn chơi chia thành các phòng gần bằng một màn hình. Chết thì quay lại đầu phòng gần như ngay lập tức, không có màn hình tải hay phạt.</p>
<p><b>Vì sao hiệu quả.</b> Thời gian từ lúc chết tới lúc thử lại càng ngắn, người chơi càng giữ được nhịp và ý tưởng vừa nảy ra. Phòng nhỏ nghĩa là thấy hết thử thách, nên khi chết họ biết mình sai ở đâu. Thất bại trở thành một phần của việc học, không phải hình phạt.</p>
<p><b>Cái giá.</b> Mỗi phòng phải là một câu đố nhỏ hoàn chỉnh; số phòng phải làm rất lớn. Không gian rộng, khám phá tự do khó làm hơn trong khuôn khổ này.</p>

<h3>Quyết định 3: Assist Mode</h3>
<p><b>Quyết định.</b> Trong phần cài đặt có Assist Mode cho phép: giảm tốc độ game, thể lực bám tường vô hạn, thêm lượt lướt trên không, và bất tử. Game nói rõ trải nghiệm gốc được thiết kế để khó, nhưng việc dùng hỗ trợ là lựa chọn hợp lệ của người chơi.</p>
<p><b>Vì sao hiệu quả.</b> Thay vì gom độ khó thành một nút “dễ/khó”, Celeste cho chỉnh từng phần, nên người chơi lấy đúng thứ họ cần (ví dụ người khó phản xạ nhanh chỉ giảm tốc độ). Câu chuyện về việc vượt qua giới hạn của bản thân trở nên tới được với nhiều người hơn.</p>
<p><b>Cái giá.</b> Một số người chơi và người viết từng tranh luận rằng hỗ trợ làm nhạt cảm giác chinh phục. Bản thân Assist Mode cũng phải được kiểm thử (bất tử mà vẫn kẹt được ở đâu đó thì là lỗi).</p>

<h3>Quyết định 4: dâu tây là thử thách, không phải sức mạnh</h3>
<p><b>Quyết định.</b> Dâu tây nằm ở những chỗ khó hơn đường chính. Nhặt chúng không làm nhân vật mạnh lên; game nói rõ chúng chủ yếu để tự hào. Ngoài dâu, còn có băng cát-xét mở “mặt B” khó hơn và dâu vàng đòi đi cả chương không chết.</p>
<p><b>Vì sao hiệu quả.</b> Đường chính dành cho mọi người; người giỏi tự đặt thêm mục tiêu. Vì dâu không cho sức mạnh, người không nhặt cũng không bị thiệt ở phần sau, nên không ai thấy bị ép.</p>
<p><b>Cái giá.</b> Người chơi thích phần thưởng cụ thể có thể bỏ qua hẳn; một số người lại thấy bứt rứt vì “chưa nhặt đủ”.</p>

<h3>Quyết định 5: lo âu kể bằng cơ chế</h3>
<p><b>Quyết định.</b> Một vài ví dụ: trong cảnh cáp treo, khi Madeline hoảng loạn, người chơi giữ một chiếc lông vũ trong khung đang lên xuống, như một bài tập thở. Phần “bản thân kia” của Madeline đuổi theo và lặp lại đường đi của người chơi, buộc họ không được dừng. Khi Madeline chấp nhận phần đó của mình, cô có thêm một lượt lướt cho đoạn leo cuối.</p>
<p><b>Vì sao hiệu quả.</b> Người chơi không chỉ được kể rằng nhân vật lo âu; tay họ cảm thấy áp lực và cảm thấy sự nhẹ nhõm. Phần thưởng của cốt truyện (chấp nhận bản thân) là một phần thưởng cơ chế (lướt hai lần), nên hai thứ củng cố nhau.</p>
<p><b>Cái giá.</b> Cần làm truyện và cơ chế cùng lúc, không thể viết truyện xong rồi “gắn” vào. Chủ đề nhạy cảm cũng đòi hỏi viết cẩn thận để không biến nỗi khổ thật thành đồ trang trí.</p>

<div class="deep">
<h3>Tâm lý bên dưới: vì sao chết nghìn lần mà vẫn muốn chơi</h3>
<p><b>Dòng chảy (flow).</b> Csikszentmihalyi (1990) mô tả trạng thái say mê khi thử thách vừa sức và phản hồi tức thì. Hồi sinh ngay giữ phản hồi tức thì; phòng ngắn giữ mục tiêu rõ; dâu tây và mặt B cho người giỏi thêm thử thách để không chán.</p>
<p><b>Quy nguyên nhân.</b> Theo Weiner (1985), người ta còn cố khi tin thất bại do mình gây ra và sửa được. Cơ chế ân hạn loại bỏ những cái chết “do game”; cái còn lại là lỗi của người chơi, và họ thấy sửa được.</p>
<p><b>Thất bại có nghĩa.</b> Juul (2013): thất bại trong game hấp dẫn khi nó cho ta biết phải làm khác thế nào. Một cái chết tốn vài giây và cho một thông tin mới là một cái chết “đáng”.</p>
<p><b>Năng lực và tự chủ.</b> Theo thuyết tự quyết (Ryan, Rigby &amp; Przybylski, 2006), cảm giác giỏi lên là một nhu cầu cốt lõi. Assist Mode tôn trọng quyền tự chủ: người chơi tự quyết mức hỗ trợ, không bị game đánh giá.</p>
<p><b>Cơ thể hiểu trước đầu.</b> Swink (2008) gọi cảm giác điều khiển là “game feel”: sự hoà quyện giữa điều khiển theo thời gian thực, không gian mô phỏng và phần đánh bóng. Khi game feel tốt, người chơi cảm thấy nhân vật là phần nối dài của tay mình, nên chủ đề lo âu kể qua tay chạm sâu hơn kể qua chữ.</p>
<div class="case"><b>Case study: mã điều khiển được công khai</b><p>Năm 2020, mã nguồn phần điều khiển nhân vật của Celeste được nhà phát triển đưa lên GitHub để mọi người học. Người làm game có thể đọc trực tiếp các hằng số và trạng thái (đứng, nhảy, lướt, bám tường…) thay vì đoán. Đây là ví dụ hiếm hoi khi một nhận định khi mổ xẻ có thể kiểm chứng bằng chính nguồn gốc.</p></div>
</div>

<h3>Bài học mang về game của bạn: “Hành Lang Nín Thở” (game giả định)</h3>
<p>Game đi cảnh kinh dị: người chơi nín thở để lẻn qua những thứ nghe tiếng. Mục tiêu: khó, căng, nhưng không bao giờ chết oan. Game chạy 60 khung hình/giây (1 khung ≈ 16,7 ms).</p>
<table><tr><th>Thông số</th><th>Giá trị</th><th>Quy ra thời gian</th></tr>
<tr><td>Coyote time</td><td>6 khung</td><td>6 × 16,7 ≈ 100 ms</td></tr>
<tr><td>Ghi nhận nhảy sớm</td><td>6 khung</td><td>≈ 100 ms</td></tr>
<tr><td>Thời gian giữ nút để nhảy cao tối đa</td><td>12 khung</td><td>≈ 200 ms</td></tr>
<tr><td>Thời gian từ lúc chết tới lúc điều khiển lại</td><td>30 khung</td><td>0,5 giây</td></tr></table>
<p><b>Chi phí của việc chết.</b> Một phòng khó trung bình người chơi chết 30 lần. Hồi sinh 0,5 giây: 30 × 0,5 = 15 giây chờ. Nếu hồi sinh 4 giây (màn hình chết + tải): 30 × 4 = 120 giây, tức 2 phút chỉ để chờ, gấp 8 lần. Với game kinh dị, đây là chỗ hay sai: muốn “căng” nên để màn hình chết dài; kết quả là nỗi sợ biến thành sự chán.</p>
<p><b>Chủ đề bằng cơ chế:</b> nín thở có giới hạn (như thể lực bám tường); khi gần hết hơi, âm thanh nhịp tim to dần. Ở chương cuối, nhân vật học thở chậm: thanh hơi dài hơn, như phần thưởng của câu chuyện. <b>Chế độ hỗ trợ:</b> giảm tốc độ, hơi vô hạn, tắt tiếng nhịp tim (cho người nhạy cảm với âm thanh dồn dập).</p>

<div class="craft"><div class="craft-tag">Làm như người trong nghề</div>
<h3>Cách tự mổ xẻ một game như thế này</h3>
<ol>
<li><b>Tách lớp:</b> điều khiển (tay cảm thấy gì), màn chơi (thử thách được xếp thế nào), cấu trúc (chương, đồ sưu tầm), truyện và chủ đề.</li>
<li><b>Mổ điều khiển bằng phép thử:</b> rời mép rồi bấm nhảy trễ dần; bấm nhảy sớm dần trước khi chạm đất; giữ nút nhảy với độ dài khác nhau. Quay video 60 khung/giây và đếm khung để ước lượng.</li>
<li><b>Đo chi phí chết:</b> bấm giờ từ lúc chết tới lúc điều khiển lại; đếm số lần chết ở một phòng; nhân ra tổng thời gian chờ.</li>
<li><b>Tìm chỗ truyện chạm vào cơ chế:</b> khoảnh khắc nào cơ chế đổi vì câu chuyện, hoặc câu chuyện được kể bằng điều tay bạn làm?</li>
<li><b>Viết theo mẫu</b> và đối chiếu với nguồn gốc nếu có (bài viết, bài nói của nhà làm game, mã nguồn công khai).</li>
</ol>
<pre>CƠ CHẾ / KHOẢNH KHẮC: …
PHÉP THỬ: tôi làm gì để kiểm (vd: rời mép rồi bấm nhảy trễ 1, 2, 3… khung)
KẾT QUẢ: (đếm khung trên video: còn nhảy được tới khung …)
QUYẾT ĐỊNH ĐOÁN ĐƯỢC: …
THAY VÌ: …
VÌ SAO HIỆU QUẢ: …
CÁI GIÁ: …
ĐỘ CHẮC: đếm khung / đọc nguồn gốc / chỉ cảm giác</pre>
<p><b>Lưu ý khi đếm khung:</b> video ghi màn hình có thể trễ hoặc rớt khung; làm mỗi phép thử ít nhất 5 lần và lấy kết quả lặp lại nhiều nhất. Ghi rõ đây là ước lượng.</p>
</div>

<h3>Hiểu sai hay gặp</h3>
<ul>
<li><b>“Celeste khó vì điều khiển khắt khe.”</b> Ngược lại: điều khiển rất rộng lượng, độ khó nằm ở cách xếp phòng.</li>
<li><b>“Thêm coyote time là xong.”</b> Ân hạn là một bộ; thiếu ghi nhận nhảy sớm hay sửa góc trần thì vẫn còn chỗ “chết oan”.</li>
<li><b>“Assist Mode là chế độ dễ.”</b> Nó là các nút chỉnh riêng lẻ, người chơi chọn đúng phần mình cần, và game không đánh giá họ.</li>
<li><b>“Chủ đề là phần cốt truyện.”</b> Ở Celeste, chủ đề nằm cả trong cơ chế; bỏ cơ chế đi thì truyện mất nửa sức nặng.</li>
</ul>
<h3>Checklist</h3>
<ul><li>Đã thử và ghi kết quả cho cả 3 cơ chế ân hạn</li><li>Đã đo thời gian từ chết tới thử lại và tính tổng thời gian chờ</li><li>Đã tìm ít nhất 2 chỗ chủ đề được kể bằng cơ chế</li><li>Bài học mang về có thông số cụ thể (khung, mili giây) cho game của bạn</li></ul>`,
    takeaways: [
      "Game khó mà công bằng khi điều khiển theo ý định của người chơi, nhờ một bộ cơ chế ân hạn",
      "Thời gian từ chết tới thử lại là chi phí của thất bại: càng ngắn, người chơi càng dám thử",
      "Chia độ khó thành nút chỉnh riêng và thử thách tuỳ chọn thay vì một nút dễ/khó",
      "Chủ đề mạnh nhất khi tay người chơi cảm thấy nó, không chỉ mắt đọc thấy"
    ],
    exercise: "Mở một game đi cảnh bạn có. Làm 3 phép thử (coyote time, ghi nhận nhảy sớm, nhảy cao theo độ giữ nút), quay video và ước lượng số khung. Ghi thêm thời gian từ chết tới thử lại. So với con số bạn định dùng cho game của mình.",
    quiz: [
      { q: "Game chạy 60 khung/giây, ghi nhận nhảy sớm 4 khung. Người chơi bấm nhảy 90 ms trước khi chạm đất. Chuyện gì xảy ra?", o: ["Lệnh bị bỏ, vì 4 khung chỉ ≈ 67 ms", "Nhân vật nhảy ngay khi chạm đất", "Nhân vật nhảy ngay trên không", "Nhân vật nhảy cao gấp đôi bình thường"], a: 0, e: "4 × 16,7 ≈ 67 ms < 90 ms, nên lệnh đã hết hạn trước khi chạm đất. Muốn nhận cần ít nhất 6 khung (≈ 100 ms)." },
      { q: "Vì sao cơ chế ân hạn làm game khó mà vẫn thấy công bằng?", o: ["Vì chúng giảm bớt số phòng phải vượt qua", "Vì chúng tự động tránh chướng ngại", "Vì kết quả khớp với ý định người chơi", "Vì chúng làm nhân vật bất tử"], a: 2, e: "Người chơi đánh giá theo ý định. Khi bấm đúng lúc theo cảm giác mà game vẫn nhảy, cái chết còn lại là lỗi của họ và sửa được." },
      { q: "Phòng khó có trung bình 30 lần chết. Hồi sinh 0,5 giây so với 4 giây thì tổng thời gian chờ khác nhau bao nhiêu?", o: ["Khác nhau khoảng 45 giây", "Khác nhau đúng 105 giây", "Khác nhau khoảng 30 giây", "Gần như không khác nhau"], a: 1, e: "30 × 4 = 120 giây so với 30 × 0,5 = 15 giây: chênh 105 giây cho chỉ một phòng." },
      { q: "Dâu tây trong Celeste gần như không cho sức mạnh. Điều đó giúp gì?", o: ["Người giỏi có thêm việc, người mới không thiệt", "Game ngắn đi đáng kể vì bớt phòng", "Người chơi phải nhặt hết dâu mới qua được chương", "Giúp game bán thêm nội dung trả tiền"], a: 0, e: "Thử thách tuỳ chọn không cho sức mạnh thì không ai bị ép phải nhặt để theo kịp phần sau." }
    ]
  });

  add({
    id: "t6", lane: "teardown", tier: 3, time: "60 phút",
    title: "Mổ xẻ Slay the Spire: lựa chọn có thông tin và cân bằng bằng dữ liệu",
    summary: "Slay the Spire ghép xây bộ bài với roguelike và cho người chơi thấy trước quái định làm gì. Bài này mổ xẻ vì sao thông tin rõ ràng làm lựa chọn sâu hơn, cách các lá bài và di vật tạo hướng chơi, và cách đội làm game dùng số liệu để cân bằng.",
    goals: [
      "Giải thích vì sao hiện ý định của quái biến mỗi lượt đánh thành một câu đố có lời giải",
      "Phân tích cộng hưởng lá bài – di vật và các hướng chơi (archetype)",
      "Đọc được bảng tỉ lệ chọn và tỉ lệ thắng, nhận ra sai lệch do chọn lọc",
      "Áp dụng hiện ý định và cân bằng bằng số liệu cho một game giả định"
    ],
    body: `
<h3>Game này là gì</h3>
<p><b>Slay the Spire</b> (Mega Crit Games, truy cập sớm từ cuối 2017, bản chính thức đầu 2019) là game xây bộ bài kết hợp roguelike: người chơi leo một ngọn tháp qua ba hồi, mỗi trận đánh theo lượt bằng các lá bài.</p>
<p>Bắt đầu với một bộ bài yếu, sau mỗi trận được chọn thêm một lá (hoặc bỏ qua), nhặt di vật (relic) có hiệu ứng thụ động, và chọn đường trên một bản đồ nhánh. Các nhà làm game từng nói game lấy cảm hứng từ Dream Quest.</p>
<p class="muted small">Xây bộ bài (deck-building): bộ bài được làm dần trong lúc chơi, khác với game thẻ bài nơi bộ bài được soạn trước khi vào trận.</p>

<h3>Năm quyết định thiết kế chính</h3>
<table><tr><th>#</th><th>Quyết định</th><th>Vì sao hiệu quả</th><th>Cái giá</th></tr>
<tr><td>1</td><td>Hiện ý định của quái (sắp đánh bao nhiêu, sắp thủ, sắp tăng sức)</td><td>Mỗi lượt là một câu đố có thông tin đầy đủ</td><td>Bớt bất ngờ; phải thiết kế quái theo cách khác</td></tr>
<tr><td>2</td><td>Sau trận: chọn 1 trong 3 lá, hoặc bỏ qua</td><td>Từ chối cũng là một lựa chọn; bộ bài gọn mới mạnh</td><td>Người mới hay nhặt quá nhiều, khó hiểu vì sao thua</td></tr>
<tr><td>3</td><td>Lá bài và di vật cộng hưởng thành hướng chơi</td><td>Mỗi lượt leo có “bản sắc” riêng; khám phá tổ hợp</td><td>Không gian tổ hợp khổng lồ, khó cân bằng</td></tr>
<tr><td>4</td><td>Bản đồ nhánh hiện cả hồi, có trận tinh nhuệ, lửa trại, cửa hàng</td><td>Lập kế hoạch rủi ro – phần thưởng dài hơi</td><td>Người chơi kỹ tính tối ưu đến mức mất bất ngờ</td></tr>
<tr><td>5</td><td>Cân bằng dựa trên số liệu từ người chơi thật trong truy cập sớm</td><td>Thấy vấn đề mà vài người thử không thấy được</td><td>Số liệu dễ đọc sai; cần kết hợp với cảm nhận</td></tr></table>

<h3>Quyết định 1: hiện ý định của quái</h3>
<p><b>Quyết định.</b> Trên đầu mỗi quái có biểu tượng cho biết lượt tới nó sẽ làm gì: tấn công (kèm số sát thương, có tính cả hiệu ứng đang có), phòng thủ, tăng sức, gây hiệu ứng xấu, hoặc chưa rõ.</p>
<p><b>Vì sao hiệu quả.</b> Trong game thẻ bài, rủi ro lớn nhất là thua vì điều không thể biết. Khi thấy “quái sắp đánh 14”, người chơi tự hỏi: thủ đủ 14, hay giết nó trước, hay chịu đòn để đánh mạnh? Thông tin không làm game dễ đi mà làm câu hỏi rõ ràng hơn; ngẫu nhiên nằm ở lá bài rút được, còn quyết định là của người chơi.</p>
<p><b>Cái giá.</b> Quái không còn “đánh úp” được; độ khó phải đến từ tổ hợp ý định (vừa thủ vừa đánh, đánh nhiều lần) và áp lực tài nguyên. Một số quái vẫn để ý định “chưa rõ” để giữ chút bất ngờ, nhưng dùng ít.</p>

<h3>Quyết định 2: được chọn, và được từ chối</h3>
<p><b>Quyết định.</b> Sau trận thường được chọn 1 trong 3 lá hoặc bỏ qua. Có cách bỏ bớt lá khỏi bộ (cửa hàng, sự kiện), nâng cấp lá ở lửa trại.</p>
<p><b>Vì sao hiệu quả.</b> Bộ bài càng nhiều lá, càng khó rút trúng lá mạnh. Nên “bỏ qua” là một quyết định thật chứ không phải mất lượt. Người chơi học dần rằng ít mà đúng mạnh hơn nhiều mà lộn xộn: một bài học chiến lược mà game dạy bằng hệ quả, không bằng chữ.</p>
<p><b>Cái giá.</b> Người mới ít khi hiểu điều này sớm, dễ thua mà không biết vì sao. Game dựa vào việc thua nhiều lần để dạy, nên ai không chịu thua sẽ bỏ sớm.</p>

<h3>Quyết định 3: cộng hưởng và hướng chơi</h3>
<p><b>Quyết định.</b> Mỗi nhân vật có các nhóm lá xoay quanh một ý (ví dụ: tăng sức mạnh, đốt bỏ lá để lấy hiệu ứng, độc tích dần, quả cầu năng lượng). Di vật bẻ cong luật (thêm năng lượng mỗi lượt nhưng kèm điều kiện) và có thể biến một lá bình thường thành trung tâm của cả bộ.</p>
<p><b>Vì sao hiệu quả.</b> Hướng chơi cho người chơi một câu chuyện cho mỗi lượt leo (“lượt này là bộ độc”). Vì lá được đưa ngẫu nhiên, người chơi phải thích ứng: muốn bộ độc nhưng không gặp lá độc tốt thì đổi hướng. Đó là kỹ năng đọc tình huống, không phải học thuộc một công thức.</p>
<p><b>Cái giá.</b> Với hàng trăm lá và di vật, có tổ hợp phá game. Đội phải chấp nhận một số tổ hợp rất mạnh như phần thưởng hiếm, và chỉ sửa khi nó xuất hiện quá thường.</p>

<h3>Quyết định 4: bản đồ cho thấy cả hồi</h3>
<p><b>Quyết định.</b> Đầu mỗi hồi, người chơi thấy toàn bộ bản đồ nhánh: trận thường, trận tinh nhuệ (khó hơn, thưởng di vật), lửa trại (hồi máu hoặc nâng cấp lá), cửa hàng, sự kiện, và cả tên trùm cuối hồi.</p>
<p><b>Vì sao hiệu quả.</b> Người chơi lập kế hoạch: bộ đang mạnh thì đi qua nhiều trận tinh nhuệ; máu thấp thì chọn đường có lửa trại. Biết trùm là ai giúp chọn lá phù hợp từ sớm. Đây là cùng một nguyên tắc với ý định của quái: đưa thông tin trước để quyết định có trọng lượng.</p>
<p><b>Cái giá.</b> Ít bất ngờ ở tầng bản đồ; game bù bằng sự kiện ngẫu nhiên và bằng phần thưởng không biết trước.</p>

<h3>Quyết định 5: cân bằng bằng số liệu</h3>
<p><b>Quyết định.</b> Trong thời gian truy cập sớm, đội thu số liệu lượt chơi (lá nào được đưa ra, được chọn bao nhiêu, bộ có lá đó thắng bao nhiêu, chết ở đâu) để quyết định sửa gì. Anthony Giovannetti trình bày cách làm này trong bài nói tại GDC 2019 về thiết kế và cân bằng dựa trên số liệu.</p>
<p><b>Vì sao hiệu quả.</b> Với hàng nghìn tổ hợp, vài người thử không thể phát hiện hết. Số liệu từ rất nhiều lượt chơi cho thấy lá nào gần như không ai chọn, trùm nào giết quá nhiều người.</p>
<p><b>Cái giá.</b> Số liệu cho biết <i>cái gì</i>, không cho biết <i>vì sao</i>. Một lá ít người chọn có thể yếu, cũng có thể chỉ khó hiểu. Đọc sai sẽ dẫn tới sửa sai (xem ví dụ dưới).</p>

<div class="deep">
<h3>Tâm lý bên dưới: vì sao thông tin làm lựa chọn sâu hơn</h3>
<p><b>Lựa chọn thú vị cần thông tin.</b> Sid Meier (GDC 2010) nói về tâm lý người chơi: họ đánh giá game theo cảm nhận chứ không theo con số thật. Một lựa chọn chỉ thú vị khi người chơi đoán được hệ quả. Không thông tin thì chọn gì cũng như tung đồng xu.</p>
<p><b>Quy nguyên nhân.</b> Theo Weiner (1985), khi thấy nguyên nhân thua nằm trong quyết định của mình (“lẽ ra mình phải thủ lượt đó”), người chơi muốn thử lại. Ý định hiện rõ khiến gần như mọi lần thua đều truy được về một lựa chọn.</p>
<p><b>Ngẫu nhiên đầu vào và đầu ra.</b> Geoff Engelstein phân biệt ngẫu nhiên xảy ra trước quyết định (đầu vào: bài rút được, lá được đưa ra) với ngẫu nhiên quyết định kết quả sau khi chọn (đầu ra: đòn có trúng không). Slay the Spire gần như chỉ dùng ngẫu nhiên đầu vào trong trận, nên người chơi luôn có việc để nghĩ.</p>
<p><b>Thứ mình tự làm thì quý hơn.</b> Hiệu ứng IKEA (Norton, Mochon &amp; Ariely, 2012): người ta quý thứ mình tự tay làm. Một bộ bài tự xây qua hàng chục lựa chọn cho cảm giác sở hữu mà bộ bài soạn sẵn không có.</p>
<p><b>Năng lực.</b> Thuyết tự quyết (Ryan, Rigby &amp; Przybylski, 2006): người chơi thấy mình giỏi lên qua quyết định tốt hơn, không qua chỉ số nhân vật. Đó là lý do người chơi lâu năm vẫn quay lại với các bậc khó cao hơn.</p>
</div>

<h3>Ví dụ làm mẫu: đọc bảng số liệu của “Sổ Bùa” (game giả định)</h3>
<p>Game xây bộ bài kinh dị: thầy pháp dùng bùa đánh ma. Số liệu từ 10.000 lượt chơi, tỉ lệ thắng chung 20% (2.000 lượt thắng).</p>
<table><tr><th>Lá bùa</th><th>Số lần được đưa ra</th><th>Số lần được chọn</th><th>Tỉ lệ chọn</th><th>Lượt thắng khi có lá</th><th>Tỉ lệ thắng khi có lá</th></tr>
<tr><td>Bùa Lửa</td><td>4.000</td><td>2.400</td><td>60%</td><td>360</td><td>15%</td></tr>
<tr><td>Bùa Đá</td><td>3.500</td><td>1.750</td><td>50%</td><td>350</td><td>20%</td></tr>
<tr><td>Bùa Gương</td><td>3.000</td><td>450</td><td>15%</td><td>135</td><td>30%</td></tr></table>
<ul>
<li><b>Bùa Lửa:</b> được chọn nhiều nhưng thắng thấp hơn mức chung (15% so với 20%). Có thể là “bẫy”: trông mạnh (số sát thương lớn) nhưng làm bộ bài kém. Hướng sửa: xem lại mô tả, hoặc thêm điểm yếu rõ ràng hơn để người chơi chọn đúng lúc.</li>
<li><b>Bùa Đá:</b> đúng mức chung, không cần đụng tới.</li>
<li><b>Bùa Gương:</b> ít người chọn nhưng thắng cao (30%). Đừng vội tăng sức: có thể chỉ người chơi giỏi mới chọn, hoặc chỉ chọn khi bộ đã có lá hợp. Đây là <b>sai lệch do chọn lọc</b>. Kiểm tra bằng cách tách theo trình độ người chơi và theo hướng chơi trước khi sửa.</li>
</ul>
<p><b>Ý định của ma trong “Sổ Bùa”:</b> thay biểu tượng bằng điềm báo hợp chủ đề (bóng đổ dài ra = sắp đánh, kèm con số; nến tắt = sắp gây hiệu ứng xấu). Giữ con số rõ ràng: chủ đề không được che thông tin.</p>

<div class="craft"><div class="craft-tag">Làm như người trong nghề</div>
<h3>Cách tự mổ xẻ một game như thế này</h3>
<ol>
<li><b>Liệt kê mọi thông tin game cho người chơi thấy trước khi họ quyết định</b> (ý định quái, bản đồ, giá cửa hàng, lá được đưa ra). Rồi liệt kê thứ bị giấu. Tỉ lệ giữa hai danh sách cho biết game muốn thử thách trí óc hay phản xạ, kế hoạch hay thích ứng.</li>
<li><b>Ghi lại một trận khó theo từng lượt:</b> bài trên tay, ý định của quái, bạn đã chơi gì và vì sao. Sau trận, tìm lượt quyết định thắng thua.</li>
<li><b>Thử ngược lại:</b> chơi lại cùng nhân vật nhưng cố tình nhặt mọi lá được đưa. So sánh. Nếu bộ to thua nhiều hơn, bạn đã kiểm chứng nhận định “bỏ qua là một lựa chọn thật”.</li>
<li><b>Vẽ bản đồ cộng hưởng:</b> chọn 5–8 lá và di vật, nối mũi tên “làm mạnh”. Cụm nhiều mũi tên là một hướng chơi.</li>
<li><b>Tìm nguồn của nhà làm game</b> (bài nói, ghi chú cập nhật) để đối chiếu nhận định về cân bằng; ghi chú cập nhật cho biết đội đã sửa gì và theo thứ tự nào.</li>
</ol>
<pre>TRẬN: (hồi, tầng, quái)            NHÂN VẬT / BỘ BÀI: …
LƯỢT | BÀI TRÊN TAY | Ý ĐỊNH QUÁI | TÔI CHƠI | VÌ SAO
1    | …            | …           | …        | …
QUYẾT ĐỊNH THIẾT KẾ QUAN SÁT ĐƯỢC: …
THAY VÌ: …
VÌ SAO HIỆU QUẢ: …
CÁI GIÁ: …
KIỂM CHỨNG: phép thử khi chơi lại → kết quả
ĐỘ CHẮC: …</pre>
</div>

<h3>Hiểu sai hay gặp</h3>
<ul>
<li><b>“Hiện ý định làm game dễ đi.”</b> Nó làm câu hỏi rõ hơn, và cho phép đội thiết kế những trận đòi tính toán chính xác hơn.</li>
<li><b>“Lá ít người chọn là lá yếu.”</b> Có thể là khó hiểu, hoặc chỉ mạnh trong một hướng chơi; xem tỉ lệ thắng theo nhóm trước khi sửa.</li>
<li><b>“Có số liệu thì không cần cảm nhận.”</b> Số liệu chỉ cho biết cái gì xảy ra; vì sao thì cần chơi và hỏi người chơi.</li>
<li><b>“Cộng hưởng càng nhiều càng tốt.”</b> Nếu lá nào cũng hợp với lá nào, không còn hướng chơi rõ; cộng hưởng cần có ranh giới.</li>
</ul>
<h3>Checklist</h3>
<ul><li>Đã liệt kê thông tin hiện ra và thông tin bị giấu</li><li>Đã ghi một trận khó theo từng lượt và tìm lượt quyết định</li><li>Đã làm ít nhất một phép thử ngược lại khi chơi lại</li><li>Khi đọc số liệu, đã nghĩ tới sai lệch do chọn lọc</li></ul>`,
    takeaways: [
      "Cho người chơi thấy trước điều quái sắp làm biến may rủi thành câu đố có lời giải",
      "Được từ chối là một lựa chọn thật: bộ bài gọn và đúng mạnh hơn bộ bài to",
      "Hướng chơi đến từ cộng hưởng có ranh giới giữa lá bài và di vật",
      "Số liệu cho biết cái gì, không cho biết vì sao; cẩn thận sai lệch do chọn lọc"
    ],
    exercise: "Chơi một game xây bộ bài hoặc chiến thuật theo lượt. Ghi một trận khó theo từng lượt (bài trên tay, ý định đối thủ, bạn chơi gì, vì sao). Sau đó liệt kê mọi thông tin game cho bạn biết trước và đề xuất một thông tin nên thêm hoặc bớt, kèm lý do.",
    quiz: [
      { q: "Vì sao hiện ý định của quái không làm Slay the Spire dễ đi?", o: ["Vì quái được tăng máu gấp đôi để bù", "Vì ý định thường hiện sai lệch cho người chơi", "Vì người chơi không đọc được biểu tượng", "Vì độ khó chuyển sang tính toán tài nguyên"], a: 3, e: "Câu hỏi rõ hơn chứ không dễ hơn: đủ năng lượng để vừa thủ vừa đánh không? Đội có thể thiết kế những trận đòi tính chính xác hơn." },
      { q: "Bạn có 3 năng lượng, 15 máu. Quái còn 10 máu, ý định đánh 14. Trên tay: Thủ 5 (1 năng lượng), Chém 6 (1), Đòn Nặng 12 (2). Chơi thế nào là tốt nhất?", o: ["Chơi Thủ 5 rồi Chém 6, chịu 9 sát thương", "Chơi Đòn Nặng 12, quái chết trước khi đánh", "Chơi Chém 6 hai lần nếu rút thêm được", "Không chơi gì, để dành năng lượng lượt sau"], a: 1, e: "12 ≥ 10 máu: quái chết trong lượt của bạn, không nhận đòn 14. Biết ý định giúp so sánh “thủ” với “giết trước”." },
      { q: "Bùa Gương: tỉ lệ chọn 15%, tỉ lệ thắng 30% (mức chung 20%). Nên làm gì trước?", o: ["Tách số liệu theo trình độ và hướng chơi", "Tăng sức ngay vì quá ít người chọn lá này", "Giảm sức ngay vì thắng quá cao", "Xoá lá này khỏi game cho gọn"], a: 0, e: "Có thể chỉ người giỏi hoặc bộ đã hợp mới chọn lá này (sai lệch do chọn lọc). Cần tách nhóm trước khi kết luận." },
      { q: "Vì sao “bỏ qua” lá bài là một lựa chọn thật trong game xây bộ bài?", o: ["Vì bỏ qua được thưởng thêm vàng", "Vì lá bị bỏ quay lại ở trận sau", "Vì bộ to khó rút trúng lá mạnh", "Vì bỏ qua giúp quái yếu đi"], a: 2, e: "Mỗi lá yếu thêm vào làm giảm xác suất rút lá mạnh; bộ gọn và đúng thường mạnh hơn." }
    ]
  });

  G.practice = G.practice || {};
  G.practice.t4 = {
    ex: { title: "Mổ xẻ mẫu một quyết định của Hades", html: `
<p><b>Khoảnh khắc:</b> lượt thứ 4, chết dưới tay trùm tầng 1, về nhà.</p>
<p><b>Quan sát:</b> một nhân vật ở nhà nhắc tới đúng trùm vừa hạ mình; lượt trước chết ở chỗ khác thì câu nói khác.</p>
<p><b>Quyết định:</b> thoại ở nhà phản ứng với nguyên nhân chết. <b>Thay vì:</b> màn hình “Thua” với nút chơi lại.</p>
<p><b>Vì sao hiệu quả:</b> đổi thất vọng thành tò mò; nhu cầu gắn kết được đáp ứng ngay lúc thua.</p>
<p><b>Cái giá:</b> rất nhiều thoại và điều kiện. <b>Kiểm chứng:</b> chết dưới tay 2 trùm khác nhau → 2 câu khác nhau (đã thử 3 lần). <b>Độ chắc:</b> đã thử lại.</p>` },
    steps: [
      "Chọn một game (tốt nhất là game bạn đã chơi ít nhất 5 giờ) và viết 2 dòng: game là gì",
      "Vẽ 3 vòng lặp (trong, giữa, ngoài) và ghi phần thưởng của mỗi vòng",
      "Chọn 3 quyết định thiết kế; với mỗi cái ghi: quyết định → thay vì → vì sao hiệu quả → cái giá",
      "Với quyết định quan trọng nhất, nghĩ ra một phép thử khi chơi lại, chơi và ghi kết quả",
      "Viết một bài học áp dụng cho game của bạn, có ít nhất một con số"
    ],
    fields: [["Game đã chọn và 3 vòng lặp kèm phần thưởng", "", 4], ["3 quyết định (quyết định → thay vì → vì sao hiệu quả → cái giá)", "", 7], ["Phép thử khi chơi lại và kết quả", "", 3], ["Bài học mang về game của bạn (có số liệu)", "", 4]],
    check: ["Mỗi quyết định có “thay vì” và “cái giá”", "“Vì sao hiệu quả” nối với một nhu cầu tâm lý hoặc nguyên tắc thiết kế", "Có ít nhất một phép thử đã chơi lại thật", "Phân biệt rõ điều thấy được và điều chỉ đoán", "Bài học mang về có số liệu cụ thể"]
  };
  G.practice.t5 = {
    ex: { title: "Phiếu đo cảm giác điều khiển mẫu", html: `
<p><b>Game:</b> một game đi cảnh 2D, bản PC, quay video 60 khung/giây.</p>
<ul><li>Coyote time: rời mép rồi bấm trễ; còn nhảy được tới khoảng khung 5 (≈ 83 ms), 5/5 lần.</li>
<li>Ghi nhận nhảy sớm: bấm sớm 6 khung vẫn nhảy, 8 khung thì không (≈ 100–133 ms).</li>
<li>Nhảy cao theo độ giữ nút: có; chạm nhanh nhảy khoảng một nửa độ cao giữ lâu.</li>
<li>Từ chết tới điều khiển lại: ≈ 1,2 giây. Phòng khó nhất: 22 lần chết → ≈ 26 giây chờ.</li></ul>
<p><b>Kết luận:</b> điều khiển rộng lượng; chi phí chết thấp. Áp dụng: game của tôi đặt coyote 6 khung, hồi sinh dưới 1 giây.</p>` },
    steps: [
      "Chọn một game đi cảnh hoặc hành động bạn có; bật quay màn hình 60 khung/giây",
      "Làm 3 phép thử ân hạn, mỗi phép thử ít nhất 5 lần, đếm khung trên video",
      "Đo thời gian từ chết tới điều khiển lại, đếm số lần chết ở một phòng khó, tính tổng thời gian chờ",
      "Tìm một chỗ chủ đề hoặc cảm xúc được kể bằng cơ chế (nếu không có, ghi rõ)",
      "Viết thông số cho game của bạn và giải thích vì sao"
    ],
    fields: [["Game đã chọn và kết quả 3 phép thử ân hạn (khung, ms, số lần thử)", "", 5], ["Chi phí chết: thời gian hồi sinh × số lần chết", "", 3], ["Chỗ chủ đề được kể bằng cơ chế", "", 3], ["Thông số cho game của bạn và lý do", "", 4]],
    check: ["Mỗi phép thử làm ít nhất 5 lần, có ghi là ước lượng", "Đã quy khung ra mili giây đúng (1 khung ở 60 fps ≈ 16,7 ms)", "Có tính tổng thời gian chờ cho một phòng", "Thông số cho game của bạn có lý do gắn với cảm giác muốn tạo"]
  };
  G.practice.t6 = {
    ex: { title: "Ghi một trận theo từng lượt (mẫu)", html: `
<table><tr><th>Lượt</th><th>Trên tay</th><th>Ý định quái</th><th>Tôi chơi</th><th>Vì sao</th></tr>
<tr><td>1</td><td>Thủ, Thủ, Chém, Chém, Đòn Nặng</td><td>Đánh 11</td><td>Thủ, Đòn Nặng</td><td>Chặn 5, chịu 6 để gây 12</td></tr>
<tr><td>2</td><td>Thủ, Chém, Chém, Tăng sức, Thủ</td><td>Tăng sức</td><td>Chém, Chém, Tăng sức</td><td>Quái không đánh: dồn sát thương</td></tr>
<tr><td>3</td><td>Thủ, Thủ, Chém, Đòn Nặng, Chém</td><td>Đánh 6 × 3</td><td>Thủ, Thủ, Chém</td><td>18 sát thương quá nhiều, phải chặn</td></tr></table>
<p><b>Lượt quyết định:</b> lượt 2, quái tăng sức nên không cần thủ. <b>Thông tin hiện:</b> ý định, máu, hiệu ứng. <b>Bị giấu:</b> thứ tự bài trong chồng rút. <b>Đề xuất cho game của tôi:</b> hiện thêm số lá còn lại trong chồng rút, để người chơi tính xác suất.</p>` },
    steps: [
      "Chọn một game xây bộ bài hoặc chiến thuật theo lượt",
      "Liệt kê thông tin hiện ra và thông tin bị giấu trước mỗi quyết định",
      "Ghi một trận khó theo từng lượt và chỉ ra lượt quyết định thắng thua",
      "Làm một phép thử ngược lại khi chơi lại (vd: nhặt mọi lá) và so sánh",
      "Đề xuất một thay đổi về thông tin cho game của bạn, kèm lý do"
    ],
    fields: [["Game đã chọn: thông tin hiện ra / bị giấu", "", 4], ["Bảng một trận theo từng lượt và lượt quyết định", "", 6], ["Phép thử ngược lại và kết quả", "", 3], ["Đề xuất về thông tin cho game của bạn", "", 3]],
    check: ["Có cả hai danh sách: hiện ra và bị giấu", "Bảng có lý do cho từng lượt, không chỉ ghi lá đã chơi", "Phép thử ngược lại đã chơi thật và có kết quả", "Đề xuất nói rõ thông tin đó giúp người chơi quyết định gì"]
  };

  G.fieldHelp = G.fieldHelp || {};
  Object.assign(G.fieldHelp, {
    t4: [
      ["Game là gì trong 2 dòng? Vòng trong, giữa, ngoài là gì, mỗi vòng thưởng gì?", "Dead Cells: hành động roguelite.\nTrong: một trận đánh → vàng, tế bào.\nGiữa: một lượt → vũ khí, cuộn sức mạnh.\nNgoài: giữa các lượt → mở khoá vĩnh viễn bằng tế bào."],
      ["Đội làm game đã chọn gì, thay vì gì? Vì sao hiệu quả với người chơi? Đổi lại mất gì?", "Mở khoá vĩnh viễn từ tế bào → thay vì mất hết khi chết → thua vẫn thấy tiến lên (năng lực) → làm độ khó những lượt sau giảm dần, khó cân bằng."],
      ["Nếu nhận định đúng thì khi chơi lại bạn sẽ thấy gì? Đã thấy chưa?", "Nếu mở khoá thật sự giảm độ khó, lượt sau khi mở thêm bình hồi máu sẽ đi xa hơn. Thử 3 lượt trước và 3 lượt sau: tầng trung bình từ 2 lên 3."],
      ["Bạn sẽ mang gì về game của mình, với con số cụ thể?", "Game ARPG của tôi: mỗi lần chết giữ lại 30% vàng nhặt được, tối đa 500; người chơi trung bình mở khoá vũ khí thứ hai sau khoảng 5 lượt."]
    ],
    t5: [
      ["Bạn đã thử thế nào, đếm được mấy khung, quy ra bao nhiêu ms, thử mấy lần?", "Một game đi cảnh tôi có, quay 60 fps.\nCoyote: còn nhảy tới khoảng khung 4 (≈ 67 ms), 5/5 lần.\nNhảy sớm: 5 khung vẫn nhảy (≈ 83 ms).\nGiữ nút: có nhảy cao thấp."],
      ["Từ chết tới điều khiển lại mất bao lâu? Phòng khó bạn chết mấy lần? Tổng thời gian chờ?", "Hồi sinh ≈ 3 giây (có đoạn tối màn hình). Đoạn gai khó: 15 lần → ≈ 45 giây chờ."],
      ["Có chỗ nào cảm xúc hoặc chủ đề được kể bằng điều tay bạn làm không?", "Không thấy chỗ nào rõ. Gần nhất: khi máu thấp, nhạc tắt dần và chỉ còn tiếng tim, tay tôi bấm vội hơn: cảm giác nguy hiểm được kể bằng âm thanh."],
      ["Thông số nào cho game của bạn? Vì sao chọn con số đó?", "Coyote 6 khung, nhảy sớm 6 khung, hồi sinh 0,5 giây: game kinh dị cần căng nhưng không được để người chơi chán vì chờ."]
    ],
    t6: [
      ["Trước mỗi quyết định, game cho bạn biết gì? Giấu gì?", "Hiện: ý định quái, máu, bản đồ cả hồi, giá cửa hàng.\nGiấu: thứ tự bài trong chồng rút, nội dung sự kiện."],
      ["Mỗi lượt: trên tay có gì, quái định làm gì, bạn chơi gì, vì sao? Lượt nào quyết định?", "Lượt 3: quái đánh 6 × 3. Tôi chơi 2 lá Thủ dù muốn đánh, vì 18 sát thương làm tôi tụt dưới nửa máu. Đây là lượt quyết định."],
      ["Bạn cố tình làm ngược điều bạn nghĩ là đúng. Kết quả ra sao?", "Nhặt mọi lá được đưa trong 2 lượt leo: bộ 35 lá, chết ở hồi 1 cả hai lần; bình thường tôi qua hồi 1 với bộ khoảng 20 lá."],
      ["Thêm hay bớt thông tin nào cho game của bạn? Nó giúp người chơi quyết định gì?", "Hiện số lá còn trong chồng rút: người chơi tính được khả năng rút lá thủ ở lượt sau, nên dám chơi tấn công lượt này."]
    ]
  });

  G.references = G.references || {};
  G.references.t4 = {
    play: ["Hades (vòng chết – về nhà – truyện tiến triển, God Mode trong cài đặt)", "Dead Cells (roguelite hành động, so sánh cách giữ tiến bộ)", "Hades II (xem đội làm game giữ gì, đổi gì ở phần sau)"],
    read: ["The Art of Failure – Jesper Juul (vì sao ta tìm đến thất bại trong game)", "Tìm: Noclip documentary Hades Supergiant (phim tài liệu về quá trình làm game)", "Tìm: Hades early access patch notes (xem đội đã đổi gì qua từng đợt)"]
  };
  G.references.t5 = {
    play: ["Celeste (chương 1–3 để mổ điều khiển, cài đặt Assist Mode)", "Super Meat Boy (hồi sinh ngay, so sánh cách làm độ khó)", "Hollow Knight (so sánh chi phí chết cao hơn)"],
    read: ["Game Feel – Steve Swink (cảm giác điều khiển)", "Tìm: Maddy Thorson Celeste forgiveness mechanics (danh sách cơ chế ân hạn)", "Tìm: Celeste Player.cs GitHub (mã điều khiển nhân vật được công khai)"]
  };
  G.references.t6 = {
    play: ["Slay the Spire (ý định quái, bản đồ nhánh, chọn 1 trong 3)", "Monster Train (xây bộ bài trên nhiều tầng, so sánh cách hiện thông tin)", "Into the Breach (hiện trước toàn bộ đòn của đối thủ)"],
    read: ["Tìm: Slay the Spire Metrics Driven Design and Balance GDC 2019 (Anthony Giovannetti)", "Tìm: Geoff Engelstein input output randomness", "Game Balance – Ian Schreiber & Brenda Romero"]
  };

  const S = G.sourceCatalog, I = G.sourceInfo;
  if (S && I) {
    Object.assign(S, {
      stsGdc19: { t: "'Slay the Spire': Metrics Driven Design and Balance (GDC 2019)", by: "Anthony Giovannetti", y: 2019 },
      celesteGrace: { t: "Celeste forgiveness mechanics (thread by the developer)", by: "Maddy Thorson" }
    });
    I.t4 = { tags: ["goc", "minh-hoa"], src: [S.zeigarnik, S.sdtGames, S.juul13, S.weiner85, S.greenBrock].filter(Boolean) };
    I.t5 = { tags: ["goc", "minh-hoa"], src: [S.celesteGrace, S.swink, S.flow, S.weiner85, S.juul13, S.sdtGames].filter(Boolean) };
    I.t6 = { tags: ["goc", "nganh", "minh-hoa"], src: [S.stsGdc19, S.meier, S.weiner85, S.engelstein, S.ikea, S.sdtGames, S.balance].filter(Boolean) };
  }
})();
