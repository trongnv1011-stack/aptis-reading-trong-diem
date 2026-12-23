// APTIS Reading Trọng Điểm — Test 1: Charles Dickens (Validated dataset + 3-Step Deep Study & Flashcards)
window.APTIS_READING_TD_DATA = {
  appVersion: "1.0.0",
  roadmap: [
    { id: "test1", label: "Test 1", shortTitle: "Charles Dickens", ready: true },
    { id: "test2", label: "Test 2", shortTitle: "Renting a Hotel as a Home", ready: false },
    { id: "test3", label: "Test 3", shortTitle: "Experiential Travelling", ready: false },
    { id: "test4", label: "Test 4", shortTitle: "Honeybee Dance", ready: false },
    { id: "test5", label: "Test 5", shortTitle: "So, You Want to Learn How to Cook", ready: false },
    { id: "test6", label: "Test 6", shortTitle: "Working Better in a Team", ready: false },
    { id: "test7", label: "Test 7", shortTitle: "The Importance of Urban Places", ready: false }
  ],
  tests: [
    {
      id: "test1",
      label: "Test 1",
      shortTitle: "Charles Dickens",
      title: "TEST 1 · CHARLES DICKENS",
      examTag: "Trọng điểm APTIS SV",

      // =======================================================================
      // PART 1: FILL IN THE BLANKS (5 câu · 10 điểm)
      // =======================================================================
      part1: {
        title: "Part 1 · Điền từ vào chỗ trống (5 câu · 10đ)",
        topic: "Một ngày làm việc bận rộn nơi công sở",
        shuffleNote:
          "Khi đi thi thật, Part 1 là 1 email/ghi chú ngắn có 5 chỗ trống (mỗi chỗ 3 lựa chọn). Thứ tự 3 đáp án A/B/C trong mỗi câu bị tráo ngẫu nhiên, tên người hoặc 1–2 câu mở đầu có thể thay đổi nhẹ. Tuyệt đối không học vẹt vị trí A/B/C — hãy chốt theo CỤM TỪ CỐ ĐỊNH (collocation) và TỪ LOẠI trước/sau chỗ trống (như mạo từ 'a' chỉ đi với danh từ đếm được số ít). Lưu ý riêng Câu 2: file đáp án ghi 'detail' hoặc 'details' tùy phiên bản đề thi thật.",
        items: [
          {
            id: "t1_p1_1",
            num: 1,
            before: "It is a ",
            after: " day.",
            options: ["long", "red", "tall"],
            answer: "long",
            viSummary: "Hôm nay quả là một ngày dài (bận rộn/mệt mỏi).",
            explain:
              "Chọn 'long' vì 'a long day' là cụm từ cố định chỉ một ngày dài, nhiều việc. 'red' (màu đỏ) không miêu tả ngày, còn 'tall' (cao) chỉ dùng cho chiều cao người/cây/tòa nhà.",
            tip: "Thấy 'a ___ day' → chốt ngay 'long' (a long day). Đừng nhầm 'tall' (chiều cao) với 'long' (độ dài thời gian/khoảng cách).",
            keywords: ["a long day"],
            phrases: [
              {
                phrase: "It is a long day",
                meaning: "Đây quả là một ngày dài (mệt mỏi / nhiều việc)",
                context: "It is a long day.",
                note: "Cụm giao tiếp cực phổ biến khi than thở về một ngày làm việc kéo dài."
              }
            ],
            structures: [
              {
                pattern: "a long + danh từ chỉ thời gian (day / week / time / journey)",
                example: "It is a long day.",
                meaning: "một ngày/tuần/chuyến đi kéo dài",
                tip: "Dùng 'long' cho thời gian, KHÔNG bao giờ dùng 'tall' cho thời gian."
              }
            ],
            paraphrases: [
              { exam: "a long day", text: "a tiring / busy day that feels endless", meaning: "một ngày dài dằng dặc, bận rộn" }
            ],
            vocab: [
              { word: "a long day", meaning: "một ngày dài (mệt mỏi, nhiều việc)" }
            ]
          },
          {
            id: "t1_p1_2",
            num: 2,
            before: "I need the ",
            after: " of the report.",
            options: ["work", "job", "detail"],
            answer: "detail",
            viSummary: "Tôi cần thông tin chi tiết của bản báo cáo.",
            explain:
              "Chọn 'detail' vì cụm 'the detail(s) of the report' mang nghĩa 'chi tiết của bản báo cáo'. 'work' (công việc) và 'job' (nghề nghiệp/việc làm) đều không ghép nghĩa hợp lý trước 'of the report'.",
            tip: "Thấy 'the ___ of the report' → chọn ngay 'detail' (khi thi thật có thể viết số nhiều 'details', bản chất vẫn là gốc từ detail).",
            keywords: ["the detail of the report"],
            phrases: [
              {
                phrase: "the detail(s) of the report",
                meaning: "những chi tiết / nội dung cụ thể của bản báo cáo",
                context: "I need the detail of the report.",
                note: "Trong thực tế tiếng Anh hay dùng số nhiều 'the details of the report', nhưng đề APTIS SV câu này dùng 'detail' — hãy nhớ cả 2 dạng!"
              }
            ],
            structures: [
              {
                pattern: "the + N + of + the + N (sở hữu của vật)",
                example: "I need the detail of the report.",
                meaning: "chi tiết của bản báo cáo",
                tip: "Dùng 'of' để nối 2 danh từ chỉ bộ phận/thuộc tính của một vật hoặc tài liệu."
              }
            ],
            paraphrases: [
              { exam: "the detail of the report", text: "specific information in the report", meaning: "thông tin chi tiết trong báo cáo" }
            ],
            vocab: [
              { word: "the detail of the report", meaning: "chi tiết của bản báo cáo" },
              { word: "report", meaning: "bản báo cáo" }
            ]
          },
          {
            id: "t1_p1_3",
            num: 3,
            before: "Can you print a ",
            after: " for me?",
            options: ["information", "copy", "paper"],
            answer: "copy",
            viSummary: "Bạn có thể in cho tôi một bản sao được không?",
            explain:
              "Chọn 'copy' vì ngay trước chỗ trống có mạo từ 'a' (bắt buộc đi với danh từ đếm được số ít). 'information' (thông tin) và 'paper' (giấy) đều là danh từ KHÔNG đếm được nên loại ngay về mặt ngữ pháp! Cụm chuẩn là 'print a copy'.",
            tip: "Bẫy kinh điển APTIS Part 1! Mạo từ 'a' loại thẳng tay danh từ không đếm được ('information', 'paper') → chốt 'a copy' trong 1 giây.",
            keywords: ["print a copy"],
            phrases: [
              {
                phrase: "print a copy for someone",
                meaning: "in một bản sao / bản in cho ai đó",
                context: "Can you print a copy for me?",
                note: "Cụm động từ văn phòng rất hay xuất hiện trong cả Reading Part 1 và Listening."
              }
            ],
            structures: [
              {
                pattern: "a + danh từ đếm được số ít (KHÔNG dùng trước information / paper)",
                example: "Can you print a copy for me?",
                meaning: "một bản in/bản sao (muốn đếm giấy phải nói 'a piece/sheet of paper')",
                tip: "Gặp 'a ___' mà thấy 'information', 'advice', 'furniture', 'paper' → loại ngay không cần nghĩ!"
              }
            ],
            paraphrases: [
              { exam: "print a copy", text: "make a printed version of a document", meaning: "in ra một bản tài liệu" }
            ],
            vocab: [
              { word: "print a copy", meaning: "in một bản sao / bản in" },
              { word: "information (uncountable)", meaning: "thông tin (danh từ không đếm được)" }
            ]
          },
          {
            id: "t1_p1_4",
            num: 4,
            before: "I am ",
            after: " with my work.",
            options: ["busy", "table", "round"],
            answer: "busy",
            viSummary: "Tôi đang bận rộn với công việc của mình.",
            explain:
              "Chọn 'busy' theo cấu trúc cố định 'be busy with something' (bận rộn với việc gì). 'table' là danh từ (cái bàn), 'round' là tính từ chỉ hình dáng (tròn) nên vô nghĩa khi đi với 'my work'.",
            tip: "Nhìn cặp giới từ 'am ___ with my work' → công thức vàng 'be busy with + N / V-ing'.",
            keywords: ["am busy with my work"],
            phrases: [
              {
                phrase: "be busy with my work",
                meaning: "bận rộn với công việc của tôi",
                context: "I am busy with my work.",
                note: "Ngoài 'be busy with + N', tiếng Anh còn dùng 'be busy + V-ing' (VD: busy preparing the report)."
              }
            ],
            structures: [
              {
                pattern: "be busy with + N  /  be busy + V-ing",
                example: "I am busy with my work.",
                meaning: "bận rộn với cái gì / bận làm việc gì",
                tip: "Sau 'am/is/are' và trước 'with + công việc' luôn là tính từ 'busy'."
              }
            ],
            paraphrases: [
              { exam: "be busy with my work", text: "have a lot of tasks to do", meaning: "đang bận tối mắt với công việc" }
            ],
            vocab: [
              { word: "be busy with", meaning: "bận rộn với (việc gì)" }
            ]
          },
          {
            id: "t1_p1_5",
            num: 5,
            before: "I will have meetings with my ",
            after: ".",
            options: ["neighbor", "wife", "client"],
            answer: "client",
            viSummary: "Tôi sẽ có các cuộc họp với khách hàng của mình.",
            explain:
              "Chọn 'client' (khách hàng/đối tác) vì ngữ cảnh cả bài là đi làm công sở và động từ đi kèm là 'have meetings with' (họp công việc với ai). Không dùng 'meetings' công sở cho 'neighbor' (hàng xóm) hay 'wife' (vợ).",
            tip: "Cả 5 câu cùng 1 mạch bối cảnh công sở (long day → report → print a copy → busy with work → meetings with client). Thấy 'meetings' chốt ngay 'client'!",
            keywords: ["have meetings with my client"],
            phrases: [
              {
                phrase: "have meetings with my client",
                meaning: "có các cuộc họp với khách hàng của tôi",
                context: "I will have meetings with my client.",
                note: "'client' là khách hàng sử dụng dịch vụ chuyên môn (tư vấn, luật, thiết kế, dự án), trang trọng hơn 'customer' (khách mua hàng bán lẻ)."
              }
            ],
            structures: [
              {
                pattern: "have a meeting / have meetings with + someone",
                example: "I will have meetings with my client.",
                meaning: "có cuộc họp với ai đó",
                tip: "Động từ chuẩn đi với 'meeting' là 'have' hoặc 'hold/attend', giới từ đi với người là 'with'."
              }
            ],
            paraphrases: [
              { exam: "have meetings with my client", text: "meet a business customer to discuss work", meaning: "gặp gỡ trao đổi công việc với khách hàng" }
            ],
            vocab: [
              { word: "have meetings with", meaning: "có cuộc họp với" },
              { word: "client", meaning: "khách hàng / đối tác dịch vụ" }
            ]
          }
        ],
        flashcards: [
          {
            id: "t1_p1_fc_1",
            type: "phrase",
            tag: "Câu 1",
            front: "It is a long day.",
            subFront: "Cụm câu miêu tả ngày làm việc",
            back: "Hôm nay quả là một ngày dài (mệt mỏi, nhiều việc).",
            formula: "a long + day / week / journey",
            context: "It is a long day.",
            tip: "Dùng 'long' cho thời gian, tuyệt đối loại 'tall' (chiều cao)."
          },
          {
            id: "t1_p1_fc_2",
            type: "phrase",
            tag: "Câu 2",
            front: "the detail(s) of the report",
            subFront: "Cụm danh từ công sở",
            back: "những chi tiết / nội dung cụ thể của bản báo cáo",
            formula: "need + the detail(s) of + N",
            context: "I need the detail of the report.",
            tip: "Thấy 'of the report' → nhớ ngay 'detail' (không dùng work/job)."
          },
          {
            id: "t1_p1_fc_3",
            type: "structure",
            tag: "Câu 3",
            front: "print a copy (KHÔNG dùng: a information / a paper)",
            subFront: "Cấu trúc mạo từ 'a' + danh từ đếm được",
            back: "in một bản sao cho ai đó",
            formula: "a + N đếm được số ít (copy) ≠ information / paper (không đếm được)",
            context: "Can you print a copy for me?",
            tip: "Bẫy ngữ pháp kinh điển: thấy mạo từ 'a' là loại ngay 'information' và 'paper'!"
          },
          {
            id: "t1_p1_fc_4",
            type: "structure",
            tag: "Câu 4",
            front: "be busy with + N / be busy + V-ing",
            subFront: "Cấu trúc tính từ + giới từ",
            back: "bận rộn với (việc gì) / bận làm gì",
            formula: "S + be + busy + with + N",
            context: "I am busy with my work.",
            tip: "Đi thi thấy 'am ___ with my work' → chốt ngay 'busy'."
          },
          {
            id: "t1_p1_fc_5",
            type: "phrase",
            tag: "Câu 5",
            front: "have meetings with my client",
            subFront: "Cụm động từ công sở",
            back: "có các cuộc họp với khách hàng của tôi",
            formula: "have meetings with + client / colleague / manager",
            context: "I will have meetings with my client.",
            tip: "Mạch chủ đề đi làm (report, copy, work) → họp là họp với 'client', loại neighbor/wife."
          }
        ]
      },

      // =======================================================================
      // PART 2: SENTENCE ORDERING 1 — STONE TOWER (5 câu · 5 điểm)
      // =======================================================================
      part2: {
        id: "t1_p2",
        title: "Part 2 · Sắp xếp đoạn văn 1 (APTIS Task 2 · 5đ)",
        topic: "Stone Tower (Tháp Đá trên đảo)",
        shuffleNote:
          "Khi đi thi thật, Câu 0 luôn cố định ở đầu, còn 5 câu bên dưới bị tráo thứ tự hoàn toàn ngẫu nhiên mỗi lần vào bài! Đừng bao giờ học vẹt thứ tự chữ cái (c-b-d-a-e). Hãy thuộc CHUỖI MÓC XÍCH LIÊN KẾT: a thousand years ago → At that time (a lot of stones) → these stones (on top of the hill) → this high ground (see boats far out to sea) → This was a big advance (surprise attack by ship) → As a result (safe for many hundreds of years). Lưu ý thêm: bản đề gốc có thể dùng 'advantage' thay cho 'advance' ở câu 4, nghĩa đều là lợi thế lớn.",
        intro: "The first settlers on the island built Stone Tower when they arrived a thousand years ago.",
        introVi: "Những người định cư đầu tiên trên hòn đảo đã xây dựng Tháp Đá khi họ đặt chân tới đây cách đây một nghìn năm.",
        scrambled: [
          "This was a big advance because nobody could make a surprise attack by ship.",
          "The settlers used these stones to build the famous tower you see today on top of the hill.",
          "At that time, there were a lot of stones all over the island.",
          "The view from this high ground meant they could see boats far out to sea.",
          "As a result, the island was safe for many hundreds of years."
        ],
        correctOrder: [
          "At that time, there were a lot of stones all over the island.",
          "The settlers used these stones to build the famous tower you see today on top of the hill.",
          "The view from this high ground meant they could see boats far out to sea.",
          "This was a big advance because nobody could make a surprise attack by ship.",
          "As a result, the island was safe for many hundreds of years."
        ],
        sentenceVi: [
          "Vào thời điểm đó, có rất nhiều đá nằm rải rác khắp hòn đảo.",
          "Những người định cư đã dùng số đá này để xây nên ngọn tháp nổi tiếng mà bạn thấy ngày nay trên đỉnh đồi.",
          "Tầm nhìn từ vùng đất cao này đồng nghĩa với việc họ có thể trông thấy tàu thuyền từ tít ngoài khơi xa.",
          "Đây là một lợi thế/bước tiến lớn vì không ai có thể thực hiện một cuộc tấn công bất ngờ bằng tàu thủy.",
          "Kết quả là hòn đảo đã được bình yên suốt hàng trăm năm."
        ],
        clues: [
          "At that time ... a lot of stones",
          "used these stones ... on top of the hill",
          "this high ground ... see boats far out to sea",
          "This was a big advance ... surprise attack by ship",
          "As a result ... safe for many hundreds of years"
        ],
        stepExplain: [
          "Câu 1 nối trực tiếp với Câu 0: 'At that time' (Vào thời điểm đó) quy chiếu thẳng về 'a thousand years ago' ở Câu 0, đồng thời mở ra chi tiết 'a lot of stones' (rất nhiều đá).",
          "Câu 2 bắt móc từ Câu 1: cụm 'these stones' (số đá này) bắt buộc phải đứng ngay sau 'a lot of stones'. Cuối câu giới thiệu địa điểm 'on top of the hill' (trên đỉnh đồi).",
          "Câu 3 bắt móc từ Câu 2: 'this high ground' (vùng đất cao này) chính là cách paraphrase của 'on top of the hill'! Tầm nhìn cao giúp nhìn thấy tàu thuyền từ xa.",
          "Câu 4 bắt móc từ Câu 3: 'This' thay cho cả việc 'nhìn thấy tàu thuyền ngoài khơi xa' → tạo ra lợi thế phòng thủ (không bị đánh úp bằng tàu).",
          "Câu 5 chốt đoạn: từ nối kết quả 'As a result' (Kết quả là) tổng kết hệ quả cuối cùng: hòn đảo an toàn suốt hàng trăm năm."
        ],
        viSummary:
          "0. Những người định cư đầu tiên trên hòn đảo đã xây dựng Tháp Đá khi họ đến cách đây một nghìn năm.\n1. Vào thời điểm đó, có rất nhiều đá nằm khắp hòn đảo.\n2. Những người định cư đã dùng số đá này để xây ngọn tháp nổi tiếng mà bạn thấy ngày nay trên đỉnh đồi.\n3. Tầm nhìn từ vùng đất cao này có nghĩa là họ có thể nhìn thấy tàu thuyền ở tít ngoài khơi xa.\n4. Đây là một lợi thế/bước tiến lớn vì không ai có thể thực hiện một cuộc tấn công bất ngờ bằng tàu thủy.\n5. Kết quả là hòn đảo đã được an toàn suốt hàng trăm năm.",
        tip:
          "Mẹo 5 giây nhớ chuỗi Stone Tower (Đá → Đồi → Nhìn xa → Không bị đánh úp → Bình yên):\n① At that time (nối '1000 years ago') + a lot of stones\n② these stones + on top of the hill\n③ this high ground (= top of the hill) + see boats far out to sea\n④ This was a big advance + surprise attack by ship\n⑤ As a result + safe for many hundreds of years.",
        phrases: [
          {
            phrase: "the first settlers on the island",
            meaning: "những người định cư đầu tiên trên hòn đảo",
            context: "The first settlers on the island built Stone Tower when they arrived a thousand years ago.",
            note: "'settler' (người đến định cư/khai hoang) rất hay gặp trong bài đọc lịch sử APTIS."
          },
          {
            phrase: "all over the island",
            meaning: "khắp nơi trên hòn đảo",
            context: "At that time, there were a lot of stones all over the island.",
            note: "Cấu trúc 'all over + địa điểm' = khắp mọi nơi ở..."
          },
          {
            phrase: "see boats far out to sea",
            meaning: "nhìn thấy tàu thuyền ở tít ngoài khơi xa",
            context: "The view from this high ground meant they could see boats far out to sea.",
            note: "Cụm 'far out to sea' = cách rất xa bờ, tít ngoài khơi."
          },
          {
            phrase: "make a surprise attack by ship",
            meaning: "thực hiện một cuộc tấn công bất ngờ bằng tàu thủy",
            context: "This was a big advance because nobody could make a surprise attack by ship.",
            note: "Động từ đi với 'attack' là 'make/launch an attack'; phương tiện đi kèm 'by + phương tiện' (không mạo từ)."
          },
          {
            phrase: "for many hundreds of years",
            meaning: "suốt nhiều trăm năm / hàng thế kỷ",
            context: "As a result, the island was safe for many hundreds of years.",
            note: "Nhấn mạnh khoảng thời gian kéo dài rất lâu trong lịch sử."
          }
        ],
        structures: [
          {
            pattern: "the famous tower [that/which] you see today (Rút gọn mệnh đề quan hệ bỏ đại từ tân ngữ)",
            example: "The settlers used these stones to build the famous tower you see today on top of the hill.",
            meaning: "ngọn tháp nổi tiếng (mà) bạn thấy ngày nay trên đỉnh đồi",
            tip: "Khi thấy 2 cụm danh từ đứng sát nhau ('the famous tower' + 'you see'), hiểu ngay là đã lược bỏ 'that/which' ở giữa!"
          },
          {
            pattern: "X meant (that) + S + could + V",
            example: "The view from this high ground meant they could see boats far out to sea.",
            meaning: "Điều X đồng nghĩa với việc họ có thể làm gì",
            tip: "'meant' (quá khứ của mean) ở đây KHÔNG dịch là 'có nghĩa là từ điển', mà dịch là 'đồng nghĩa với việc / giúp cho việc... có thể xảy ra'."
          },
          {
            pattern: "Chuỗi đại từ chỉ định móc xích: these + N / this + paraphrase / This + was / As a result",
            example: "a lot of stones → these stones | on top of the hill → this high ground",
            meaning: "Kỹ thuật liên kết mạch văn (Text Cohesion) cốt lõi của Part 2 & Part 3",
            tip: "Thấy 'this/these + danh từ' thì câu đứng NGAY TRƯỚC nó bắt buộc phải chứa danh từ gốc hoặc cụm đồng nghĩa!"
          }
        ],
        paraphrases: [
          { exam: "a thousand years ago (Câu 0)", text: "At that time (Câu 1)", meaning: "cách đây 1.000 năm ⇔ vào thời điểm đó" },
          { exam: "a lot of stones (Câu 1)", text: "these stones (Câu 2)", meaning: "rất nhiều đá ⇔ số đá này" },
          { exam: "on top of the hill (Câu 2)", text: "this high ground (Câu 3)", meaning: "trên đỉnh đồi ⇔ vùng đất cao này" },
          { exam: "see boats far out to sea (Câu 3)", text: "This was a big advance (Câu 4)", meaning: "thấy tàu từ xa ⇔ đây là một lợi thế lớn" }
        ],
        vocab: [
          { word: "the first settlers", meaning: "những người định cư đầu tiên" },
          { word: "all over the island", meaning: "khắp hòn đảo" },
          { word: "this high ground", meaning: "vùng đất cao này (= đỉnh đồi)" },
          { word: "far out to sea", meaning: "ở tít ngoài khơi xa" },
          { word: "make a surprise attack", meaning: "tấn công bất ngờ / đánh úp" },
          { word: "As a result", meaning: "kết quả là / do đó" }
        ],
        flashcards: [
          {
            id: "t1_p2_fc_1",
            type: "paraphrase",
            tag: "Móc xích 0 → 1",
            front: "a thousand years ago  →  ?",
            subFront: "Từ nối thời gian nối Câu 0 sang Câu 1",
            back: "At that time (Vào thời điểm đó)",
            formula: "a thousand years ago ⇔ At that time",
            context: "At that time, there were a lot of stones all over the island.",
            tip: "Câu 0 nhắc mốc thời gian quá khứ → câu 1 mở bằng 'At that time' để nối ngay!"
          },
          {
            id: "t1_p2_fc_2",
            type: "paraphrase",
            tag: "Móc xích 2 → 3",
            front: "on top of the hill  →  ?",
            subFront: "Cụm paraphrase chỉ địa điểm nối Câu 2 sang Câu 3",
            back: "this high ground (vùng đất cao này)",
            formula: "on top of the hill ⇔ this high ground",
            context: "The view from this high ground meant they could see boats far out to sea.",
            tip: "Đừng chỉ tìm từ lặp y hệt 'hill' — APTIS đổi 'top of the hill' thành 'this high ground'!"
          },
          {
            id: "t1_p2_fc_3",
            type: "structure",
            tag: "Câu 2 · Cấu trúc lạ",
            front: "the famous tower you see today",
            subFront: "Tại sao 'tower' đứng sát 'you see'?",
            back: "ngọn tháp nổi tiếng (mà) bạn thấy ngày nay — rút gọn bỏ 'that/which'",
            formula: "N (vật) + [that/which bị lược] + S + V",
            context: "The settlers used these stones to build the famous tower you see today on top of the hill.",
            tip: "Khi danh từ là tân ngữ của mệnh đề quan hệ, tiếng Anh thường lược bỏ 'that/which'."
          },
          {
            id: "t1_p2_fc_4",
            type: "structure",
            tag: "Câu 3 · Cấu trúc lạ",
            front: "The view ... meant they could see boats far out to sea.",
            subFront: "Cách dùng động từ 'meant' + mệnh đề",
            back: "Tầm nhìn này đồng nghĩa với việc họ có thể trông thấy tàu thuyền tít ngoài khơi xa.",
            formula: "X + meant (that) + S + could + V",
            context: "The view from this high ground meant they could see boats far out to sea.",
            tip: "'meant (that)...' dùng để nêu hệ quả trực tiếp của một đặc điểm ('far out to sea' = tít ngoài khơi)."
          },
          {
            id: "t1_p2_fc_5",
            type: "phrase",
            tag: "Câu 4 · Cụm câu",
            front: "make a surprise attack by ship",
            subFront: "Cụm động từ quân sự / lịch sử",
            back: "thực hiện một cuộc tấn công bất ngờ (đánh úp) bằng tàu thủy",
            formula: "make a surprise attack + by + phương tiện",
            context: "This was a big advance because nobody could make a surprise attack by ship.",
            tip: "Chú ý: 'big advance' trong bản thi thật có thể là 'big advantage' (lợi thế lớn)."
          },
          {
            id: "t1_p2_fc_6",
            type: "phrase",
            tag: "Câu 5 · Cụm câu",
            front: "As a result, the island was safe for many hundreds of years.",
            subFront: "Câu chốt kết quả cuối đoạn",
            back: "Kết quả là, hòn đảo đã được bình yên suốt nhiều trăm năm.",
            formula: "As a result, + S + V + for many hundreds of years",
            context: "As a result, the island was safe for many hundreds of years.",
            tip: "'As a result' luôn là dấu hiệu chốt vị trí số 5 trong bài sắp xếp!"
          }
        ]
      },

      // =======================================================================
      // PART 3: SENTENCE ORDERING 2 — NEW LIBRARY CARD (5 câu · 5 điểm)
      // =======================================================================
      part3: {
        id: "t1_p3",
        title: "Part 3 · Sắp xếp đoạn văn 2 (APTIS Task 3 · 5đ)",
        topic: "New library card (Hướng dẫn dùng thẻ thư viện mới)",
        shuffleNote:
          "Giống Part 2, Câu 0 cố định làm lời mở đầu hướng dẫn ('follow these instructions'), còn 5 câu a–e bị tráo ngẫu nhiên hoàn toàn khi thi thật! Hãy chốt mạch quy trình 5 mắt xích: First (write name & address on the library card) → show this (a member of staff / borrow a book) → the book has a red sticker (one day) → return such books on time (avoid fine) → pay any such fines (borrow another book). Đặc biệt chú ý cặp từ vàng 'such books' (câu 4) và 'any such fines' (câu 5) — cực kỳ dễ bị đảo nhầm nếu không nhìn kỹ!",
        intro: "When using your new library card, please follow these instructions.",
        introVi: "Khi sử dụng thẻ thư viện mới của bạn, vui lòng làm theo các hướng dẫn sau đây.",
        scrambled: [
          "You must return such books to the library on time to avoid fine.",
          "If the book has a red sticker on it, you have one day to read it.",
          "You must show this to a member of staff each time you want to borrow a book.",
          "First, you will need to write your name and address on the library card.",
          "You need to pay any such fines before you can borrow another book."
        ],
        correctOrder: [
          "First, you will need to write your name and address on the library card.",
          "You must show this to a member of staff each time you want to borrow a book.",
          "If the book has a red sticker on it, you have one day to read it.",
          "You must return such books to the library on time to avoid fine.",
          "You need to pay any such fines before you can borrow another book."
        ],
        sentenceVi: [
          "Đầu tiên, bạn sẽ cần ghi tên và địa chỉ của mình lên thẻ thư viện.",
          "Bạn phải xuất trình thẻ này cho nhân viên mỗi lần bạn muốn mượn sách.",
          "Nếu cuốn sách có dán tem màu đỏ trên đó, bạn có một ngày để đọc nó.",
          "Bạn phải trả lại những cuốn sách như vậy cho thư viện đúng hạn để tránh bị phạt tiền.",
          "Bạn cần thanh toán mọi khoản tiền phạt như vậy trước khi có thể mượn một cuốn sách khác."
        ],
        clues: [
          "First ... on the library card",
          "show this to a member of staff ... borrow a book",
          "If the book has a red sticker",
          "return such books ... to avoid fine",
          "pay any such fines ... borrow another book"
        ],
        stepExplain: [
          "Câu 1 bắt buộc mở bằng 'First,' (Đầu tiên) để triển khai 'follow these instructions' ở Câu 0: ghi tên và địa chỉ lên 'the library card'.",
          "Câu 2 dùng 'show this' (xuất trình cái này = cái thẻ thư viện vừa ghi tên ở câu 1) cho nhân viên khi muốn 'borrow a book' (mượn 1 cuốn sách — lần đầu nhắc tới sách nên dùng mạo từ 'a').",
          "Câu 3 chuyển sang mạo từ xác định 'the book' (cuốn sách đó ← 'a book' câu 2): nếu nó có 'a red sticker' thì chỉ được đọc trong 1 ngày.",
          "Câu 4 dùng 'such books' (những cuốn sách như vậy = sách dán tem đỏ ở câu 3): phải trả đúng hạn để 'avoid fine' (tránh bị phạt).",
          "Câu 5 dùng 'any such fines' (mọi khoản phạt như vậy ← 'fine' ở câu 4): phải nộp hết tiền phạt trước khi được mượn cuốn khác."
        ],
        viSummary:
          "0. Khi sử dụng thẻ thư viện mới của bạn, vui lòng làm theo những hướng dẫn sau.\n1. Đầu tiên, bạn sẽ cần ghi tên và địa chỉ của mình lên thẻ thư viện.\n2. Bạn phải xuất trình thẻ này cho một nhân viên mỗi khi bạn muốn mượn sách.\n3. Nếu cuốn sách có dán nhãn đỏ trên đó, bạn chỉ có một ngày để đọc nó.\n4. Bạn phải trả lại những cuốn sách như vậy cho thư viện đúng hạn để tránh bị phạt.\n5. Bạn cần thanh toán bất kỳ khoản phạt nào như vậy trước khi có thể mượn một cuốn sách khác.",
        tip:
          "Mẹo 5 giây nhớ chuỗi New Library Card (Ghi thẻ → Trình thẻ mượn sách → Sách tem đỏ → Trả sách tránh phạt → Đóng phạt mới mượn tiếp):\n① First + write name/address on the library card\n② show this (thẻ) + borrow a book\n③ the book + red sticker (1 day)\n④ such books (= sách tem đỏ) + avoid fine\n⑤ any such fines (= tiền phạt câu 4) + borrow another book.",
        phrases: [
          {
            phrase: "follow these instructions",
            meaning: "làm theo những hướng dẫn sau đây",
            context: "When using your new library card, please follow these instructions.",
            note: "Động từ chuẩn đi với 'instructions' là 'follow' (không dùng do/make)."
          },
          {
            phrase: "show this to a member of staff",
            meaning: "xuất trình cái này cho một nhân viên",
            context: "You must show this to a member of staff each time you want to borrow a book.",
            note: "Cấu trúc 'show + vật + to + người' = trình/cho ai xem vật gì."
          },
          {
            phrase: "has a red sticker on it",
            meaning: "có dán một nhãn/tem màu đỏ trên đó",
            context: "If the book has a red sticker on it, you have one day to read it.",
            note: "Giới từ đi với nhãn dán trên bề mặt sách là 'on' ('on it')."
          },
          {
            phrase: "return such books ... on time to avoid fine",
            meaning: "trả những cuốn sách như vậy đúng hạn để tránh bị phạt tiền",
            context: "You must return such books to the library on time to avoid fine.",
            note: "'on time' = đúng giờ/đúng hạn; 'fine' (danh từ) = tiền phạt (KHÔNG phải tính từ 'tốt/ổn'!)."
          },
          {
            phrase: "pay any such fines before you can borrow another book",
            meaning: "thanh toán mọi khoản tiền phạt như vậy trước khi bạn có thể mượn một cuốn sách khác",
            context: "You need to pay any such fines before you can borrow another book.",
            note: "'pay a fine / pay fines' = nộp tiền phạt."
          }
        ],
        structures: [
          {
            pattern: "When + V-ing, ... (Rút gọn mệnh đề trạng ngữ chỉ thời gian cùng chủ ngữ)",
            example: "When using your new library card, please follow these instructions.",
            meaning: "Khi sử dụng thẻ thư viện mới (viết gọn từ 'When you use...')",
            tip: "Rất hay xuất hiện trong các bảng hướng dẫn, nội quy (When entering..., When using...)."
          },
          {
            pattern: "a member of staff (Cách đếm 1 người với danh từ tập hợp 'staff')",
            example: "You must show this to a member of staff...",
            meaning: "một nhân viên (tuyệt đối KHÔNG nói 'a staff'!)",
            tip: "'staff' là danh từ tập hợp chỉ đội ngũ nhân viên → muốn nói 1 nhân viên phải dùng 'a member of staff' hoặc 'a staff member'."
          },
          {
            pattern: "each time + S + V  (= whenever + S + V)",
            example: "each time you want to borrow a book",
            meaning: "mỗi lần bạn muốn mượn một cuốn sách",
            tip: "'each time' đóng vai trò liên từ nối trực tiếp 1 mệnh đề S + V mà không cần 'that'."
          },
          {
            pattern: "such + N số nhiều / any such + N số nhiều",
            example: "return such books ... / pay any such fines ...",
            meaning: "những [danh từ] như vừa nêu ở câu trước",
            tip: "Từ khóa vàng sắp xếp câu! Thấy 'such books' → phải đặt sau câu nói về 1 loại sách cụ thể (red sticker). Thấy 'any such fines' → phải đặt sau câu nhắc đến 'fine'!"
          }
        ],
        paraphrases: [
          { exam: "the library card (Câu 1)", text: "show this (Câu 2)", meaning: "thẻ thư viện ⇔ xuất trình cái này" },
          { exam: "borrow a book (Câu 2)", text: "If the book has a red sticker (Câu 3)", meaning: "mượn một cuốn sách (a) ⇔ nếu cuốn sách đó (the) có tem đỏ" },
          { exam: "book with a red sticker (Câu 3)", text: "such books (Câu 4)", meaning: "sách dán tem đỏ ⇔ những cuốn sách như vậy" },
          { exam: "to avoid fine (Câu 4)", text: "pay any such fines (Câu 5)", meaning: "tránh bị phạt ⇔ đóng mọi khoản phạt như vậy" }
        ],
        vocab: [
          { word: "follow instructions", meaning: "làm theo hướng dẫn" },
          { word: "a member of staff", meaning: "một nhân viên (không dùng 'a staff')" },
          { word: "each time + S + V", meaning: "mỗi lần ai đó làm gì" },
          { word: "red sticker", meaning: "nhãn dán / tem màu đỏ" },
          { word: "on time", meaning: "đúng giờ / đúng hạn" },
          { word: "avoid fine / pay fines", meaning: "tránh bị phạt / nộp tiền phạt" }
        ],
        flashcards: [
          {
            id: "t1_p3_fc_1",
            type: "structure",
            tag: "Câu 0 · Cấu trúc lạ",
            front: "When using your new library card, please follow these instructions.",
            subFront: "Rút gọn mệnh đề trạng ngữ 'When + V-ing'",
            back: "Khi sử dụng thẻ thư viện mới, vui lòng làm theo những hướng dẫn này.",
            formula: "When + V-ing, (please) + V nguyên thể",
            context: "When using your new library card, please follow these instructions.",
            tip: "Cấu trúc chuẩn của các bài hướng dẫn quy trình (instructions) trong Part 2 & Part 3."
          },
          {
            id: "t1_p3_fc_2",
            type: "structure",
            tag: "Câu 2 · Cấu trúc lạ",
            front: "a member of staff",
            subFront: "Cụm danh từ dễ sai ngữ pháp nhất",
            back: "một nhân viên (KHÔNG dùng 'a staff')",
            formula: "show something to + a member of staff",
            context: "You must show this to a member of staff each time you want to borrow a book.",
            tip: "'staff' là toàn bộ đội ngũ nhân viên → 1 người phải là 'a member of staff'."
          },
          {
            id: "t1_p3_fc_3",
            type: "phrase",
            tag: "Câu 2 · Cụm câu",
            front: "each time you want to borrow a book",
            subFront: "Cụm liên từ chỉ tần suất",
            back: "mỗi lần bạn muốn mượn một cuốn sách",
            formula: "each time + S + V (= every time / whenever)",
            context: "You must show this to a member of staff each time you want to borrow a book.",
            tip: "Câu này giới thiệu 'a book' (lần đầu) để câu 3 nối tiếp bằng 'the book'!"
          },
          {
            id: "t1_p3_fc_4",
            type: "phrase",
            tag: "Câu 4 · Cụm câu",
            front: "return such books to the library on time to avoid fine",
            subFront: "Chú ý nghĩa của danh từ 'fine'!",
            back: "trả những cuốn sách như vậy đúng hạn để tránh bị phạt tiền",
            formula: "return + N + on time + to avoid fine",
            context: "You must return such books to the library on time to avoid fine.",
            tip: "'fine' (danh từ) = tiền phạt (KHÔNG phải 'tốt/khỏe'!). 'such books' móc thẳng về sách tem đỏ ở câu 3."
          },
          {
            id: "t1_p3_fc_5",
            type: "paraphrase",
            tag: "Móc xích 3 → 4 → 5",
            front: "red sticker book → such books → avoid fine → ?",
            subFront: "Chuỗi móc xích 'such + N' chốt 3 câu cuối",
            back: "pay any such fines (thanh toán mọi khoản phạt như vậy)",
            formula: "red sticker (C3) → such books + fine (C4) → any such fines (C5)",
            context: "You need to pay any such fines before you can borrow another book.",
            tip: "Gặp 2 câu đều có 'such' → 'such books' (sách) luôn đi TRƯỚC 'any such fines' (tiền phạt)!"
          }
        ]
      },

      // =======================================================================
      // PART 4: OPINION MATCHING — PUBLIC TRANSPORT (4 người, 7 câu · 14 điểm)
      // =======================================================================
      part4: {
        title: "Part 4 · Quan điểm 4 nhân vật (APTIS Task 4 · 14đ)",
        topic: "Public Transport — Giao thông công cộng (Phiên bản 1: Khu công nghiệp & Làn ưu tiên)",
        shuffleNote:
          "⚠️ CẢNH BÁO TRÁO ĐỀ CỰC QUAN TRỌNG Ở PART 4:\n1) Khi thi thật, THỨ TỰ 4 NHÂN VẬT A, B, C, D BỊ TRÁO HOÀN TOÀN (Người A trong bộ đề có thể bị đổi thành Người C hoặc D trên máy thi!) và THỨ TỰ 7 CÂU HỎI cũng bị đảo ngẫu nhiên.\n2) Đặc biệt, bộ đề Reading có tới 2 PHIÊN BẢN chủ đề Public Transport: Phiên bản 1 (Test 1 này: stop at every village / industrial zone / special lane / dirty seats) và Phiên bản 2 (Test 5: crowded / narrow streets / buy a car). Tuyệt đối KHÔNG học vẹt 'A = câu 5, B = câu 3,7' mà phải nhớ BẢN CHẤT & CỤM PARAPHRASE của từng người! Hãy bật nút '🔀 Tráo đề thi thật' ở Bước 1 để luyện chống học vẹt.",
        people: [
          {
            id: "A",
            name: "Person A",
            persona: "Thị trấn nhỏ · chỉ có xe buýt · dừng mọi làng",
            text: "In my town, the bus is the only way for people to get to work. There is no metro or train, so most local people depend on it every day. However, I never use the bus for travel. When I want to visit other places, the journey is long and the buses stop at every village, so it is not a good choice for me. Still, I think people should give public transport another chance, because many people have no other choice.",
            viSummary:
              "Ở thị trấn của tôi, xe buýt là cách duy nhất để mọi người đi làm. Không có tàu điện ngầm hay tàu hỏa, nên hầu hết người dân địa phương đều phụ thuộc vào nó mỗi ngày. Tuy nhiên, tôi không bao giờ đi xe buýt để du lịch. Khi tôi muốn đến thăm những nơi khác, hành trình rất dài và xe buýt dừng ở mọi ngôi làng, nên nó không phải lựa chọn tốt cho tôi. Dù vậy, tôi nghĩ mọi người nên cho giao thông công cộng thêm một cơ hội, bởi nhiều người không có lựa chọn nào khác.",
            keywords: ["depend on it every day", "stop at every village", "give public transport another chance", "no other choice"],
            vocab: [
              { word: "depend on it every day", meaning: "phụ thuộc vào nó mỗi ngày" },
              { word: "stop at every village", meaning: "dừng ở mọi ngôi làng" },
              { word: "give ... another chance", meaning: "cho ... thêm một cơ hội" },
              { word: "have no other choice", meaning: "không có lựa chọn nào khác" }
            ]
          },
          {
            id: "B",
            name: "Person B",
            persona: "Môi trường · giảm giá vé · bù đắp kém linh hoạt",
            text: "I think public transport, especially the bus, is good for the environment. If more people used buses instead of cars, there would be less air pollution and fewer traffic jams in our cities. However, bus travel should have less cost, because tickets need to be attractive enough to make up for buses being less flexible than private cars. Personally, I am willing to pay for the bus so that I do not harm the environment, but I hope the prices will come down soon.",
            viSummary:
              "Tôi nghĩ giao thông công cộng, đặc biệt là xe buýt, rất tốt cho môi trường. Nếu nhiều người đi xe buýt thay vì ô tô, các thành phố của chúng ta sẽ ít ô nhiễm không khí hơn và ít tắc đường hơn. Tuy nhiên, đi lại bằng xe buýt nên có chi phí thấp hơn, vì giá vé cần đủ hấp dẫn để bù đắp cho việc xe buýt kém linh hoạt hơn ô tô cá nhân. Cá nhân tôi sẵn lòng trả tiền đi xe buýt để không gây hại cho môi trường, nhưng tôi hy vọng giá vé sẽ sớm giảm xuống.",
            keywords: ["good for the environment", "less air pollution and fewer traffic jams", "should have less cost", "make up for buses being less flexible", "prices will come down soon"],
            vocab: [
              { word: "less air pollution and fewer traffic jams", meaning: "ít ô nhiễm không khí hơn và ít kẹt xe hơn" },
              { word: "have less cost", meaning: "có chi phí thấp hơn (= rẻ hơn)" },
              { word: "make up for + N/V-ing", meaning: "bù đắp cho điều gì" },
              { word: "be willing to pay for", meaning: "sẵn lòng trả tiền cho" },
              { word: "prices will come down soon", meaning: "giá cả sẽ sớm giảm xuống" }
            ]
          },
          {
            id: "C",
            name: "Person C",
            persona: "Thành phố 2 khu · khu công nghiệp 10km · đã cải thiện",
            text: "My city is divided into two main areas. One is a residential area with lots of cafés and shops, where many people like to meet their friends at the weekend. The other is an industrial zone where most of the factories are, about ten kilometres away. Without buses, people cannot get to work in the industrial zone. Fortunately, public transport has improved a lot, and getting around the city is now much easier.",
            viSummary:
              "Thành phố của tôi được chia thành hai khu vực chính. Một là khu dân cư với rất nhiều quán cà phê và cửa hàng, nơi nhiều người thích gặp gỡ bạn bè vào cuối tuần. Khu còn lại là khu công nghiệp nơi tập trung hầu hết các nhà máy, cách đó khoảng mười ki-lô-mét. Nếu không có xe buýt, mọi người không thể đi làm ở khu công nghiệp. May mắn thay, giao thông công cộng đã cải thiện rất nhiều, và việc đi lại quanh thành phố giờ đây dễ dàng hơn hẳn.",
            keywords: ["divided into two main areas", "residential area", "industrial zone", "Without buses, people cannot get to work", "has improved a lot", "getting around the city"],
            vocab: [
              { word: "be divided into two main areas", meaning: "được chia thành hai khu vực chính" },
              { word: "residential area", meaning: "khu dân cư" },
              { word: "industrial zone", meaning: "khu công nghiệp" },
              { word: "has improved a lot", meaning: "đã cải thiện rất nhiều" },
              { word: "getting around the city", meaning: "việc đi lại quanh thành phố" }
            ]
          },
          {
            id: "D",
            name: "Person D",
            persona: "Làn đường riêng nhanh hơn · tiện lợi · ghế bẩn cũ",
            text: "For me, public transport is faster than driving, especially in the morning when the roads are full of cars. The bus can use a special lane, so a journey that takes an hour by car takes me only half an hour to get to work. It is also very convenient for travel, because the buses go to many different places. However, the buses themselves are old, and the seats are so dirty that people don't dare to lean back on them.",
            viSummary:
              "Đối với tôi, giao thông công cộng nhanh hơn lái ô tô, đặc biệt là vào buổi sáng khi đường phố chật kín xe cộ. Xe buýt có thể đi vào làn đường ưu tiên riêng, nên một chặng đường đi ô tô mất một tiếng thì tôi chỉ mất nửa tiếng để tới chỗ làm. Nó cũng rất tiện lợi cho việc đi lại vì xe buýt đi tới rất nhiều nơi khác nhau. Tuy nhiên, bản thân những chiếc xe buýt đã cũ, và ghế ngồi bẩn đến mức mọi người không dám tựa lưng vào.",
            keywords: ["faster than driving", "use a special lane", "takes me only half an hour", "very convenient for travel", "so dirty that people don't dare to lean back"],
            vocab: [
              { word: "use a special lane", meaning: "đi vào làn đường ưu tiên riêng" },
              { word: "convenient for travel", meaning: "tiện lợi cho việc đi lại" },
              { word: "don't dare to lean back", meaning: "không dám tựa lưng ra sau" }
            ]
          }
        ],
        questions: [
          {
            id: "t1_p4_q1",
            num: 1,
            question: "Who thinks industrial cities should have public transport?",
            answer: "C",
            evidence: "The other is an industrial zone where most of the factories are... Without buses, people cannot get to work in the industrial zone.",
            viSummary: "Ai nghĩ các thành phố công nghiệp nên có giao thông công cộng?",
            explain:
              "Người C mô tả thành phố có khu công nghiệp ('industrial zone') tập trung nhà máy cách xa 10km và khẳng định: nếu không có xe buýt ('Without buses'), người dân không thể đi làm ở khu công nghiệp.",
            tip: "Cặp Paraphrase chốt 2 giây: 'industrial cities should have...' ⇔ 'industrial zone + factories 10km away + Without buses, cannot get to work'.",
            phrases: [
              { phrase: "an industrial zone where most of the factories are", meaning: "một khu công nghiệp nơi tập trung hầu hết các nhà máy", context: "The other is an industrial zone where most of the factories are, about ten kilometres away.", note: "Mệnh đề quan hệ chỉ nơi chốn dùng 'where'." },
              { phrase: "Without buses, people cannot get to work", meaning: "Nếu không có xe buýt, mọi người không thể đi làm", context: "Without buses, people cannot get to work in the industrial zone.", note: "'Without + N' diễn đạt điều kiện phủ định rất ngắn gọn (ngang 'If there were no buses')." }
            ],
            structures: [
              { pattern: "One is ..., The other is ... (Phân tách chính xác 2 đối tượng)", example: "My city is divided into two main areas. One is a residential area... The other is an industrial zone...", meaning: "Một cái là..., cái còn lại là...", tip: "Khi tổng số chỉ có 2 phần, phần thứ 2 luôn dùng 'The other' (có 'the')." }
            ],
            paraphrases: [
              { exam: "industrial cities should have public transport", text: "industrial zone (factories) + Without buses, people cannot get to work", meaning: "thành phố công nghiệp cần có GTCC ⇔ khu công nghiệp không có xe buýt thì không đi làm được" }
            ],
            vocab: [
              { word: "industrial zone", meaning: "khu công nghiệp" },
              { word: "Without buses, people cannot...", meaning: "nếu không có xe buýt, mọi người không thể..." }
            ]
          },
          {
            id: "t1_p4_q2",
            num: 2,
            question: "Who thinks public transport is faster?",
            answer: "D",
            evidence: "For me, public transport is faster than driving... The bus can use a special lane, so a journey that takes an hour by car takes me only half an hour to get to work.",
            viSummary: "Ai nghĩ giao thông công cộng nhanh hơn?",
            explain:
              "Người D nói thẳng ngay câu đầu 'public transport is faster than driving' và đưa ví dụ cụ thể: nhờ có làn đường riêng ('special lane'), chặng đường đi ô tô 1 tiếng chỉ còn nửa tiếng bằng xe buýt.",
            tip: "Dấu hiệu nhận diện người D (kể cả khi bị tráo tên): 'special lane' + 'an hour by car → only half an hour' = faster!",
            phrases: [
              { phrase: "use a special lane", meaning: "đi vào làn đường ưu tiên riêng", context: "The bus can use a special lane, so a journey that takes an hour by car takes me only half an hour to get to work.", note: "Cụm cốt lõi giải thích vì sao xe buýt nhanh hơn giờ cao điểm." },
              { phrase: "when the roads are full of cars", meaning: "khi đường phố chật kín ô tô", context: "especially in the morning when the roads are full of cars.", note: "'be full of + N' = chật kín / đầy ắp." }
            ],
            structures: [
              { pattern: "a journey that takes [time 1] by car takes me only [time 2] to V", example: "a journey that takes an hour by car takes me only half an hour to get to work.", meaning: "một chặng đường đi ô tô mất 1 tiếng thì tôi chỉ mất nửa tiếng để đi làm", tip: "Đừng rối mắt khi thấy 2 động từ 'takes' gần nhau! 'takes an hour by car' nằm trong mệnh đề quan hệ bổ nghĩa cho 'a journey'; còn 'takes me only half an hour' là động từ chính của câu!" }
            ],
            paraphrases: [
              { exam: "public transport is faster", text: "faster than driving / special lane / an hour by car → only half an hour", meaning: "nhanh hơn ⇔ đi làn riêng, giảm thời gian từ 1 tiếng xuống nửa tiếng" }
            ],
            vocab: [
              { word: "a special lane", meaning: "làn đường ưu tiên riêng" },
              { word: "half an hour", meaning: "nửa tiếng (30 phút)" }
            ]
          },
          {
            id: "t1_p4_q3",
            num: 3,
            question: "Who thinks public transport should be cheaper?",
            answer: "B",
            evidence: "However, bus travel should have less cost... Personally, I am willing to pay for the bus... but I hope the prices will come down soon.",
            viSummary: "Ai nghĩ giao thông công cộng nên rẻ hơn?",
            explain:
              "Người B không dùng từ 'cheaper' mà paraphrase bằng 2 cụm liên tiếp: 'should have less cost' (nên có chi phí thấp hơn) và 'hope the prices will come down soon' (hy vọng giá vé sớm giảm xuống).",
            tip: "Cặp Paraphrase ĐẮT GIÁ nhất Part 4: 'should be cheaper' ⇔ 'should have less cost' + 'prices will come down soon'!",
            phrases: [
              { phrase: "bus travel should have less cost", meaning: "việc đi lại bằng xe buýt nên có chi phí thấp hơn", context: "However, bus travel should have less cost, because tickets need to be attractive enough...", note: "Cách diễn đạt đồng nghĩa của 'should be cheaper'." },
              { phrase: "make up for buses being less flexible than private cars", meaning: "bù đắp cho việc xe buýt kém linh hoạt hơn ô tô cá nhân", context: "tickets need to be attractive enough to make up for buses being less flexible than private cars.", note: "Cụm động từ cực hay cấp độ B2: 'make up for' = bù đắp cho." },
              { phrase: "hope the prices will come down soon", meaning: "hy vọng giá cả sẽ sớm giảm xuống", context: "but I hope the prices will come down soon.", note: "'come down' (về giá cả) = giảm xuống / hạ giá." }
            ],
            structures: [
              { pattern: "adj + enough + to V + make up for + O + V-ing", example: "attractive enough to make up for buses being less flexible than private cars", meaning: "đủ hấp dẫn để bù đắp cho việc xe buýt kém linh hoạt hơn xe riêng", tip: "Sau giới từ 'for' phải dùng danh động từ 'being' (buses being less flexible = việc xe buýt kém linh hoạt)." },
              { pattern: "be willing to + V + so that + S + V", example: "I am willing to pay for the bus so that I do not harm the environment.", meaning: "sẵn lòng làm gì để mà...", tip: "'willing to V' = sẵn lòng; 'so that' = để mà (chỉ mục đích)." }
            ],
            paraphrases: [
              { exam: "should be cheaper", text: "should have less cost / hope the prices will come down soon", meaning: "nên rẻ hơn ⇔ nên ít tốn kém hơn / mong giá sớm hạ xuống" }
            ],
            vocab: [
              { word: "have less cost", meaning: "có chi phí thấp hơn (rẻ hơn)" },
              { word: "make up for", meaning: "bù đắp cho" },
              { word: "come down (prices)", meaning: "giảm xuống / hạ giá" }
            ]
          },
          {
            id: "t1_p4_q4",
            num: 4,
            question: "Who thinks public transport is convenient for travel?",
            answer: "D",
            evidence: "It is also very convenient for travel, because the buses go to many different places.",
            viSummary: "Ai nghĩ giao thông công cộng rất tiện lợi để đi lại?",
            explain:
              "Người D khẳng định rõ: 'It is also very convenient for travel, because the buses go to many different places.' (Lưu ý bẫy: Người A cũng nhắc tới 'for travel' nhưng là 'I NEVER use the bus for travel' — phủ định hoàn toàn!).",
            tip: "⚠️ Bẫy từ lặp: Người A nói 'never use the bus for travel' (chê đi chơi bất tiện vì dừng mọi làng) ≠ Người D nói 'very convenient for travel' (đi tới nhiều nơi khác nhau)!",
            phrases: [
              { phrase: "the seats are so dirty that people don't dare to lean back on them", meaning: "ghế ngồi bẩn đến nỗi mọi người không dám tựa lưng vào chúng", context: "However, the buses themselves are old, and the seats are so dirty that people don't dare to lean back on them.", note: "Cụm câu cực hay và dễ nhận diện người D trong 1 giây!" }
            ],
            structures: [
              { pattern: "so + adj + that + S + V  /  don't dare to + V", example: "the seats are so dirty that people don't dare to lean back on them.", meaning: "quá bẩn đến nỗi mà mọi người không dám tựa lưng vào", tip: "'dare to V' = dám làm gì; 'lean back' = ngả/tựa lưng ra sau." }
            ],
            paraphrases: [
              { exam: "convenient for travel", text: "very convenient for travel, because the buses go to many different places", meaning: "tiện lợi đi lại ⇔ xe buýt đi đến nhiều địa điểm khác nhau" }
            ],
            vocab: [
              { word: "convenient for travel", meaning: "tiện lợi cho việc đi lại" },
              { word: "don't dare to lean back", meaning: "không dám tựa lưng ra sau" }
            ]
          },
          {
            id: "t1_p4_q5",
            num: 5,
            question: "Who thinks people should give public transport another chance?",
            answer: "A",
            evidence: "Still, I think people should give public transport another chance, because many people have no other choice.",
            viSummary: "Ai nghĩ mọi người nên cho giao thông công cộng thêm một cơ hội?",
            explain:
              "Người A dù chê xe buýt dừng mọi làng khi đi chơi xa nhưng câu cuối chốt bằng 'Still' (Dù vậy): 'I think people should give public transport another chance'.",
            tip: "Coi chừng đọc lướt câu giữa của người A ('never use the bus for travel') mà bỏ qua câu cuối bắt đầu bằng 'Still,' (= Tuy vậy / Dù sao đi nữa)!",
            phrases: [
              { phrase: "Still, I think people should give public transport another chance", meaning: "Dù vậy, tôi nghĩ mọi người nên cho giao thông công cộng thêm một cơ hội", context: "Still, I think people should give public transport another chance, because many people have no other choice.", note: "'Still,' đứng đầu câu = Tuy nhiên / Dù vậy (đảo chiều ý ngay trước đó!)." }
            ],
            structures: [
              { pattern: "Still, + S + V (Trạng từ nối đảo chiều đầu câu)", example: "Still, I think people should give public transport another chance.", meaning: "Dù vậy / Tuy nhiên, tôi vẫn nghĩ...", tip: "Đừng nhầm 'Still,' đầu câu (Dù vậy) với 'still' giữa câu (vẫn còn)! Trong APTIS, đáp án rất hay giấu ngay sau 'Still,' / 'However,'." }
            ],
            paraphrases: [
              { exam: "give public transport another chance", text: "Still, I think people should give public transport another chance", meaning: "cho GTCC thêm một cơ hội (khớp ý trực tiếp sau từ nối đảo chiều Still)" }
            ],
            vocab: [
              { word: "Still, ... (đầu câu)", meaning: "Dù vậy / Tuy nhiên" },
              { word: "give something another chance", meaning: "cho điều gì thêm một cơ hội" }
            ]
          },
          {
            id: "t1_p4_q6",
            num: 6,
            question: "Who thinks public transport has improved?",
            answer: "C",
            evidence: "Fortunately, public transport has improved a lot, and getting around the city is now much easier.",
            viSummary: "Ai nghĩ giao thông công cộng đã được cải thiện?",
            explain:
              "Câu cuối của Người C nêu rõ: 'Fortunately, public transport has improved a lot, and getting around the city is now much easier.'",
            tip: "Chốt dấu hiệu Người C: khu dân cư + khu công nghiệp + 'Fortunately, ... has improved a lot / getting around is much easier'.",
            phrases: [
              { phrase: "getting around the city is now much easier", meaning: "việc đi lại quanh thành phố bây giờ dễ dàng hơn nhiều", context: "Fortunately, public transport has improved a lot, and getting around the city is now much easier.", note: "'get around' = đi lại xung quanh một khu vực; 'much + so sánh hơn' = hơn rất nhiều." }
            ],
            structures: [
              { pattern: "V-ing (làm chủ ngữ số ít) + is + much + adj-er", example: "getting around the city is now much easier.", meaning: "việc đi lại quanh thành phố giờ dễ hơn nhiều", tip: "Nhấn mạnh so sánh hơn dùng 'much / a lot / far' (KHÔNG dùng 'very easier')." }
            ],
            paraphrases: [
              { exam: "public transport has improved", text: "has improved a lot, and getting around the city is now much easier", meaning: "đã cải thiện ⇔ tốt lên nhiều, đi lại quanh thành phố dễ dàng hơn hẳn" }
            ],
            vocab: [
              { word: "get around the city", meaning: "đi lại quanh thành phố" },
              { word: "Fortunately", meaning: "may mắn thay" }
            ]
          },
          {
            id: "t1_p4_q7",
            num: 7,
            question: "Who thinks public transport is good for the environment?",
            answer: "B",
            evidence: "I think public transport, especially the bus, is good for the environment. If more people used buses instead of cars, there would be less air pollution and fewer traffic jams in our cities.",
            viSummary: "Ai nghĩ giao thông công cộng tốt cho môi trường?",
            explain:
              "Người B mở đầu ngay bằng 'good for the environment', giải thích thêm sẽ giảm ô nhiễm không khí ('less air pollution') và kẹt xe ('fewer traffic jams'), cuối đoạn còn nhắc 'do not harm the environment'.",
            tip: "Bộ đôi nhận diện Người B (dù có bị tráo sang A/C/D): 'environment / air pollution / harm the environment' + 'less cost / prices come down'.",
            phrases: [
              { phrase: "there would be less air pollution and fewer traffic jams", meaning: "sẽ có ít ô nhiễm không khí hơn và ít tắc đường hơn", context: "If more people used buses instead of cars, there would be less air pollution and fewer traffic jams in our cities.", note: "Cặp đối chiếu cực chuẩn: 'less' + không đếm được (air pollution) vs 'fewer' + đếm được số nhiều (traffic jams)." },
              { phrase: "so that I do not harm the environment", meaning: "để tôi không gây hại cho môi trường", context: "Personally, I am willing to pay for the bus so that I do not harm the environment.", note: "'harm the environment' = gây hại cho môi trường." }
            ],
            structures: [
              { pattern: "If + S + V2/ed, S + would + V (Câu điều kiện loại 2 — giả định trái hiện tại)", example: "If more people used buses instead of cars, there would be less air pollution and fewer traffic jams.", meaning: "Nếu nhiều người đi xe buýt thay vì ô tô (thực tế hiện tại chưa nhiều), thì sẽ ít ô nhiễm và ít tắc đường hơn.", tip: "Phân biệt chuẩn: 'less + N không đếm được' vs 'fewer + N đếm được số nhiều'!" }
            ],
            paraphrases: [
              { exam: "good for the environment", text: "less air pollution / do not harm the environment", meaning: "tốt cho môi trường ⇔ ít ô nhiễm không khí / không gây hại môi trường" }
            ],
            vocab: [
              { word: "less air pollution", meaning: "ít ô nhiễm không khí hơn" },
              { word: "fewer traffic jams", meaning: "ít tắc đường hơn" },
              { word: "harm the environment", meaning: "gây hại cho môi trường" }
            ]
          }
        ],
        flashcards: [
          {
            id: "t1_p4_fc_1",
            type: "structure",
            tag: "Person A · Cấu trúc lạ",
            front: "Still, I think people should give public transport another chance.",
            subFront: "Trạng từ nối đảo chiều 'Still,' ở đầu câu",
            back: "Dù vậy, tôi nghĩ mọi người nên cho giao thông công cộng thêm một cơ hội.",
            formula: "Still, + S + V (= However / Nevertheless)",
            context: "However, I never use the bus for travel... Still, I think people should give public transport another chance, because many people have no other choice.",
            tip: "Đi thi thấy người chê xe buýt dừng mọi làng (stop at every village) nhưng cuối đoạn có 'Still,' → chính là đáp án 'give another chance'!"
          },
          {
            id: "t1_p4_fc_2",
            type: "structure",
            tag: "Person B · Cấu trúc lạ",
            front: "make up for buses being less flexible than private cars",
            subFront: "Cụm động từ 'make up for' + V-ing",
            back: "bù đắp cho việc xe buýt kém linh hoạt hơn ô tô cá nhân",
            formula: "adj + enough + to + make up for + O + V-ing",
            context: "tickets need to be attractive enough to make up for buses being less flexible than private cars.",
            tip: "'make up for' = bù đắp cho; sau giới từ 'for' dùng 'being' (không chia is/are)."
          },
          {
            id: "t1_p4_fc_3",
            type: "paraphrase",
            tag: "Person B · Paraphrase",
            front: "should be cheaper  ⇔  ?",
            subFront: "2 cụm paraphrase trong bài của Person B",
            back: "should have less cost  /  hope the prices will come down soon",
            formula: "cheaper ⇔ less cost ⇔ prices come down",
            context: "However, bus travel should have less cost... but I hope the prices will come down soon.",
            tip: "Cực dễ bỏ sót nếu chỉ dò mắt tìm chữ 'cheap' — hãy nhớ 'less cost' và 'come down'!"
          },
          {
            id: "t1_p4_fc_4",
            type: "structure",
            tag: "Person B · Ngữ pháp",
            front: "If more people used buses..., there would be less air pollution and fewer traffic jams.",
            subFront: "Điều kiện loại 2 + phân biệt less / fewer",
            back: "Nếu nhiều người đi xe buýt hơn..., sẽ có ít ô nhiễm không khí hơn và ít kẹt xe hơn.",
            formula: "If + V2/ed, would + V  |  less + U-N  ≠  fewer + plural N",
            context: "If more people used buses instead of cars, there would be less air pollution and fewer traffic jams in our cities.",
            tip: "Nhớ luôn cả cụm 'less air pollution and fewer traffic jams' — vừa ăn Reading vừa dùng được cho Writing/Speaking!"
          },
          {
            id: "t1_p4_fc_5",
            type: "paraphrase",
            tag: "Person C · Paraphrase",
            front: "industrial cities should have public transport  ⇔  ?",
            subFront: "Dẫn chứng paraphrase ở đoạn Person C",
            back: "industrial zone (factories 10km away) + Without buses, people cannot get to work",
            formula: "should have public transport ⇔ Without buses, people cannot get to work",
            context: "The other is an industrial zone where most of the factories are, about ten kilometres away. Without buses, people cannot get to work in the industrial zone.",
            tip: "Chốt cặp 2 ý của người nói về 'residential area & industrial zone': cần GTCC cho khu công nghiệp + đã cải thiện (improved a lot)."
          },
          {
            id: "t1_p4_fc_6",
            type: "phrase",
            tag: "Person C · Cụm câu",
            front: "getting around the city is now much easier",
            subFront: "Cụm động từ 'get around'",
            back: "việc đi lại quanh thành phố bây giờ dễ dàng hơn nhiều",
            formula: "V-ing (chủ ngữ) + is + much + so sánh hơn",
            context: "Fortunately, public transport has improved a lot, and getting around the city is now much easier.",
            tip: "'get around' = di chuyển đi lại quanh một nơi; 'much easier' nhấn mạnh mức độ cải thiện."
          },
          {
            id: "t1_p4_fc_7",
            type: "structure",
            tag: "Person D · Cấu trúc lạ",
            front: "a journey that takes an hour by car takes me only half an hour",
            subFront: "Cấu trúc mệnh đề quan hệ lồng 2 động từ 'takes'",
            back: "một chặng đường đi ô tô mất 1 tiếng thì tôi chỉ mất nửa tiếng",
            formula: "a journey [that takes + T1] + takes me only + T2 + to V",
            context: "The bus can use a special lane, so a journey that takes an hour by car takes me only half an hour to get to work.",
            tip: "Chứng minh trực tiếp ý 'faster' nhờ có 'special lane' (làn đường riêng)."
          },
          {
            id: "t1_p4_fc_8",
            type: "structure",
            tag: "Person D · Cấu trúc lạ",
            front: "the seats are so dirty that people don't dare to lean back on them",
            subFront: "Cấu trúc 'so + adj + that' & 'dare to V'",
            back: "ghế ngồi bẩn đến mức mọi người không dám tựa lưng vào chúng",
            formula: "so + adj + that + S + don't dare to + V",
            context: "However, the buses themselves are old, and the seats are so dirty that people don't dare to lean back on them.",
            tip: "Câu miêu tả siêu ấn tượng của Person D — nhớ 'dare to lean back' (dám tựa lưng) và lưu ý dù ghế bẩn nhưng người này vẫn khen 'faster + convenient'!"
          }
        ]
      },

      // =======================================================================
      // PART 5: MATCHING HEADINGS — CHARLES DICKENS (7 đoạn A–G · 14 điểm)
      // =======================================================================
      part5: {
        title: "Part 5 · Matching Headings (APTIS Task 5 · 14đ)",
        topic: "CHARLES DICKENS — Đại văn hào người Anh",
        shuffleNote:
          "⚠️ CẢNH BÁO CẤU TRÚC & TRÁO ĐỀ PART 5 (CHARLES DICKENS):\n1) Khi đi thi thật, DANH SÁCH HEADING BỊ TRÁO NGẪU NHIÊN và có tới 8 HEADINGS (7 tiêu đề đúng + 1 tiêu đề NHIỄU không dùng đến!). File APTIS SV chỉ liệt kê 7 tiêu đề đúng — tuyệt đối không loại trừ máy móc ở câu cuối mà phải đối chiếu đúng ý từng đoạn.\n2) Các đoạn văn trên máy thi có thể được viết dài/khác nhẹ câu chữ so với bản phục dựng, nhưng Ý CHÍNH & CẶP PARAPHRASE vẫn giữ nguyên.\n3) LƯU Ý ĐẶC BIỆT CỦA FILE TEST 1 APTIS SV: Đoạn E ('1590s / Lord Chamber Men / Queen of England') và Đoạn G ('400th anniversary') bị lẫn vài chi tiết của đề Shakespeare khi học viên phục dựng — đi thi thật gặp mốc chuẩn của Dickens (như thập niên 1830s / tuổi 24 / kỷ niệm 150–200 năm) thì Ý CHÍNH & TIÊU ĐỀ vẫn khớp 100% ('Dickens’s early success' & 'Bring the books to life')!",
        headings: [
          "Difficulties for modern readers",
          "Dickens’s early success",
          "Dickens for our time",
          "Trying to protect his property",
          "The influence of the media",
          "Bring the books to life",
          "Keep the reader guessing"
        ],
        paragraphs: [
          {
            id: "t1_p5_A",
            letter: "A",
            answer: "Dickens for our time",
            text: "Charles Dickens was a famous English novelist whose works are still remembered today. Many of his fictional characters have become well-known, such as Oliver Twist, a poor orphan, and Mrs Gamp, a humorous character in Martin Chuzzlewit. Although these stories were written more than a century ago, they continue to attract modern readers. Dickens' ability to create unforgettable characters and describe social problems has helped his works remain popular even today.",
            viSummary:
              "Charles Dickens là một tiểu thuyết gia người Anh nổi tiếng có các tác phẩm vẫn được nhớ tới ngày nay. Nhiều nhân vật hư cấu của ông đã trở nên quen thuộc, chẳng hạn như Oliver Twist — một cậu bé mồ côi nghèo khổ, và bà Gamp — một nhân vật hài hước trong Martin Chuzzlewit. Mặc dù những câu chuyện này được viết hơn một thế kỷ trước, chúng vẫn tiếp tục thu hút độc giả hiện đại. Khả năng tạo nên những nhân vật khó quên và miêu tả các vấn đề xã hội của Dickens đã giúp tác phẩm của ông duy trì sức hút đến tận ngày nay.",
            explain:
              "Toàn đoạn nhấn mạnh giá trị vượt thời gian của Dickens đối với thời đại ngày nay: 'still remembered today' (vẫn được nhớ hôm nay), 'continue to attract modern readers' (tiếp tục thu hút độc giả hiện đại), 'remain popular even today' → khớp chính xác 'Dickens for our time'.",
            tip: "⚠️ Đừng nhầm với 'Difficulties for modern readers' (Đoạn B) dù đoạn A cũng có cụm 'modern readers'! Đoạn A là KHEN (continue to attract / remain popular even today = for our time), còn Đoạn B là CHÊ KHÓ ĐỌC (1,900 pages / find it hard / patience).",
            keywords: ["still remembered today", "written more than a century ago", "continue to attract modern readers", "remain popular even today"],
            phrases: [
              { phrase: "whose works are still remembered today", meaning: "người có các tác phẩm vẫn được nhớ đến ngày nay", context: "Charles Dickens was a famous English novelist whose works are still remembered today.", note: "'works' (số nhiều) trong văn học/nghệ thuật nghĩa là 'tác phẩm' (không phải 'công việc'!)." },
              { phrase: "continue to attract modern readers", meaning: "tiếp tục thu hút độc giả hiện đại", context: "Although these stories were written more than a century ago, they continue to attract modern readers.", note: "Cụm paraphrase cốt lõi của 'for our time'." },
              { phrase: "create unforgettable characters and describe social problems", meaning: "tạo nên những nhân vật khó quên và miêu tả các vấn đề xã hội", context: "Dickens' ability to create unforgettable characters and describe social problems has helped his works remain popular even today.", note: "'unforgettable' = không thể nào quên." }
            ],
            structures: [
              { pattern: "N (người) + whose + N + V (Đại từ quan hệ sở hữu)", example: "a famous English novelist whose works are still remembered today", meaning: "một tiểu thuyết gia nổi tiếng có các tác phẩm vẫn được nhớ tới hôm nay", tip: "Sau 'whose' luôn là một DANH TỪ không có mạo từ (whose works = his works)." },
              { pattern: "help + O + V (nguyên thể)  |  remain + adj", example: "has helped his works remain popular even today", meaning: "đã giúp các tác phẩm của ông duy trì được sự nổi tiếng đến tận hôm nay", tip: "'remain + adj' (remain popular) = vẫn giữ được trạng thái gì." }
            ],
            paraphrases: [
              { exam: "Dickens for our time", text: "still remembered today / continue to attract modern readers / remain popular even today", meaning: "Dickens cho thời đại chúng ta ⇔ vẫn nổi tiếng và thu hút độc giả ngày nay" }
            ],
            vocab: [
              { word: "works (số nhiều)", meaning: "các tác phẩm (văn học/nghệ thuật)" },
              { word: "fictional characters", meaning: "các nhân vật hư cấu" },
              { word: "remain popular even today", meaning: "vẫn nổi tiếng đến tận ngày nay" }
            ]
          },
          {
            id: "t1_p5_B",
            letter: "B",
            answer: "Difficulties for modern readers",
            text: "Charles Dickens' novels are often very long, and some editions can reach nearly 1,900 pages. His writing also contains old-fashioned expressions, complex sentences and detailed descriptions of Victorian society. In addition, readers may find it hard to understand some historical references and cultural traditions from his time. Even visiting Bleak House, one of the places associated with Dickens' life, can help people understand the historical background of his stories. Therefore, reading his novels may require a great deal of patience and concentration.",
            viSummary:
              "Tiểu thuyết của Charles Dickens thường rất dài, và một số ấn bản có thể lên tới gần 1.900 trang. Lối viết của ông cũng chứa nhiều cách diễn đạt cổ xưa, câu văn phức tạp và những đoạn miêu tả chi tiết về xã hội thời Victoria. Ngoài ra, độc giả có thể thấy khó hiểu một số chi tiết liên hệ lịch sử và truyền thống văn hóa từ thời của ông. Ngay cả việc ghé thăm Bleak House — một trong những nơi gắn liền với cuộc đời Dickens — cũng có thể giúp mọi người hiểu bối cảnh lịch sử câu chuyện. Vì vậy, đọc tiểu thuyết của ông có thể đòi hỏi rất nhiều sự kiên nhẫn và tập trung.",
            explain:
              "Đoạn B liệt kê hàng loạt trở ngại khi đọc Dickens ngày nay: dài gần 1.900 trang, từ ngữ cổ ('old-fashioned expressions'), câu phức tạp, 'find it hard to understand', đòi hỏi rất nhiều kiên nhẫn & tập trung ('require a great deal of patience and concentration') → 'Difficulties for modern readers'.",
            tip: "Cụm từ khóa chốt ngay trong 3 giây: '1,900 pages' + 'old-fashioned expressions' + 'find it hard to understand' + 'patience and concentration' → Difficulties for modern readers!",
            keywords: ["nearly 1,900 pages", "old-fashioned expressions", "find it hard to understand", "require a great deal of patience and concentration"],
            phrases: [
              { phrase: "old-fashioned expressions and complex sentences", meaning: "những cách diễn đạt cổ xưa và các câu văn phức tạp", context: "His writing also contains old-fashioned expressions, complex sentences and detailed descriptions of Victorian society.", note: "'old-fashioned' = lỗi thời / cổ xưa." },
              { phrase: "find it hard to understand some historical references", meaning: "thấy khó hiểu một số chi tiết/ám chỉ mang tính lịch sử", context: "In addition, readers may find it hard to understand some historical references and cultural traditions from his time.", note: "'historical reference' = chi tiết nhắc tới/liên hệ lịch sử." },
              { phrase: "require a great deal of patience and concentration", meaning: "đòi hỏi rất nhiều sự kiên nhẫn và tập trung", context: "Therefore, reading his novels may require a great deal of patience and concentration.", note: "Cụm học thuật cực đắt giá trong bài đọc B2." }
            ],
            structures: [
              { pattern: "find it + adj + to V (Tân ngữ giả 'it')", example: "readers may find it hard to understand some historical references", meaning: "độc giả có thể thấy khó để hiểu...", tip: "Cấu trúc 'find it + adj + to V' (thấy việc gì đó như thế nào) xuất hiện cực dày trong APTIS Reading!" },
              { pattern: "N + V3/ed (Rút gọn mệnh đề quan hệ bị động)", example: "one of the places associated with Dickens' life", meaning: "một trong những nơi (mà được) gắn liền với cuộc đời Dickens", tip: "'be associated with' = gắn liền / có liên hệ với." },
              { pattern: "a great deal of + N không đếm được", example: "a great deal of patience and concentration", meaning: "rất nhiều (sự kiên nhẫn và tập trung)", tip: "Giống 'a lot of' nhưng trang trọng hơn và CHỈ đi với danh từ không đếm được." }
            ],
            paraphrases: [
              { exam: "Difficulties for modern readers", text: "nearly 1,900 pages / old-fashioned expressions / find it hard to understand / require a great deal of patience", meaning: "khó khăn cho độc giả hiện đại ⇔ sách quá dài, ngôn từ cổ, khó hiểu bối cảnh, đòi hỏi nhiều kiên nhẫn" }
            ],
            vocab: [
              { word: "old-fashioned expressions", meaning: "cách diễn đạt cổ xưa" },
              { word: "find it hard to understand", meaning: "thấy khó để hiểu" },
              { word: "associated with", meaning: "gắn liền / liên quan với" },
              { word: "a great deal of patience", meaning: "rất nhiều sự kiên nhẫn" }
            ]
          },
          {
            id: "t1_p5_C",
            letter: "C",
            answer: "Keep the reader guessing",
            text: "Charles Dickens was famous for creating exciting stories with unexpected events and surprising endings. In many of his novels, readers are introduced to mysterious characters and complicated situations, but important details are not revealed immediately. Instead, Dickens gradually provides clues to help readers understand what is happening. This storytelling technique encourages people to continue reading because they always want to discover what will happen next. His ability to create suspense makes his novels interesting and engaging.",
            viSummary:
              "Charles Dickens nổi tiếng với việc tạo ra những câu chuyện hấp dẫn có tình tiết bất ngờ và cái kết đầy ngạc nhiên. Trong nhiều tiểu thuyết của ông, độc giả được giới thiệu những nhân vật bí ẩn và tình huống phức tạp, nhưng các chi tiết quan trọng lại không được tiết lộ ngay lập tức. Thay vào đó, Dickens dần dần hé lộ các manh mối để giúp độc giả hiểu chuyện gì đang xảy ra. Kỹ thuật kể chuyện này thúc đẩy mọi người tiếp tục đọc vì họ luôn muốn khám phá xem chuyện gì sẽ xảy ra tiếp theo. Khả năng tạo ra sự hồi hộp kịch tính khiến tiểu thuyết của ông trở nên thú vị và lôi cuốn.",
            explain:
              "Toàn đoạn nói về nghệ thuật tạo kịch tính/bí ẩn: không tiết lộ chi tiết quan trọng ngay ('not revealed immediately'), nhỏ giọt manh mối ('gradually provides clues'), khiến độc giả luôn tò mò đoán chuyện sắp tới ('want to discover what will happen next', 'create suspense') → 'Keep the reader guessing'.",
            tip: "Cặp Paraphrase cực đẹp: 'Keep the reader guessing' (khiến độc giả đoán già đoán non) ⇔ 'not revealed immediately + gradually provides clues + discover what will happen next + create suspense'!",
            keywords: ["unexpected events and surprising endings", "not revealed immediately", "gradually provides clues", "discover what will happen next", "create suspense"],
            phrases: [
              { phrase: "important details are not revealed immediately", meaning: "các chi tiết quan trọng không được tiết lộ ngay lập tức", context: "but important details are not revealed immediately.", note: "'reveal' = tiết lộ / hé lộ." },
              { phrase: "gradually provides clues", meaning: "dần dần cung cấp / hé lộ các manh mối", context: "Instead, Dickens gradually provides clues to help readers understand what is happening.", note: "'clue' = manh mối / gợi ý." },
              { phrase: "ability to create suspense", meaning: "khả năng tạo ra sự hồi hộp, kịch tính", context: "His ability to create suspense makes his novels interesting and engaging.", note: "'suspense' = cảm giác hồi hộp chờ đợi diễn biến tiếp theo (từ khóa vàng của 'Keep the reader guessing'!)." }
            ],
            structures: [
              { pattern: "be introduced to + N  |  make + O + adj", example: "readers are introduced to mysterious characters ... makes his novels interesting and engaging.", meaning: "độc giả được giới thiệu với... / khiến tiểu thuyết trở nên thú vị và lôi cuốn", tip: "'engaging' (tính từ) = lôi cuốn, thu hút sự chú ý (không dịch là đính hôn ở ngữ cảnh sách truyện!)." }
            ],
            paraphrases: [
              { exam: "Keep the reader guessing", text: "not revealed immediately / gradually provides clues / want to discover what will happen next / create suspense", meaning: "khiến người đọc luôn đoán mò ⇔ giấu chi tiết, thả manh mối dần, tạo kịch tính hồi hộp" }
            ],
            vocab: [
              { word: "not revealed immediately", meaning: "không được tiết lộ ngay lập tức" },
              { word: "gradually provides clues", meaning: "dần dần hé lộ manh mối" },
              { word: "create suspense", meaning: "tạo sự hồi hộp, kịch tính" },
              { word: "interesting and engaging", meaning: "thú vị và lôi cuốn" }
            ]
          },
          {
            id: "t1_p5_D",
            letter: "D",
            answer: "The influence of the media",
            text: "Before becoming a successful novelist, Charles Dickens worked as a newspaper reporter and editor. These jobs gave him opportunities to observe everyday life and understand the problems faced by ordinary people. Through his articles and stories, he could share information about poverty, education and social injustice with a wide audience. His experience in journalism strongly influenced his writing style and helped him become one of the most influential writers of his time.",
            viSummary:
              "Trước khi trở thành một tiểu thuyết gia thành công, Charles Dickens từng làm phóng viên và biên tập viên báo chí. Những công việc này mang lại cho ông cơ hội quan sát đời sống thường nhật và thấu hiểu các vấn đề mà người dân bình thường phải đối mặt. Thông qua các bài báo và câu chuyện của mình, ông có thể chia sẻ thông tin về nghèo đói, giáo dục và bất công xã hội đến với đông đảo công chúng. Kinh nghiệm làm báo đã ảnh hưởng mạnh mẽ đến phong cách viết của ông và giúp ông trở thành một trong những nhà văn có tầm ảnh hưởng lớn nhất thời bấy giờ.",
            explain:
              "Đoạn D tập trung hoàn toàn vào nền tảng báo chí/truyền thông của Dickens: 'newspaper reporter and editor' (phóng viên & biên tập báo), 'articles', 'experience in journalism strongly influenced his writing style' → khớp chính xác 'The influence of the media'.",
            tip: "Cặp Paraphrase chốt 2 giây: 'the media' (truyền thông) ⇔ 'newspaper reporter and editor + articles + journalism' + 'strongly influenced his writing style'!",
            keywords: ["newspaper reporter and editor", "articles", "experience in journalism", "strongly influenced his writing style"],
            phrases: [
              { phrase: "worked as a newspaper reporter and editor", meaning: "từng làm phóng viên và biên tập viên báo chí", context: "Before becoming a successful novelist, Charles Dickens worked as a newspaper reporter and editor.", note: "'work as + nghề nghiệp' = làm nghề gì." },
              { phrase: "poverty, education and social injustice", meaning: "nghèo đói, giáo dục và bất công xã hội", context: "he could share information about poverty, education and social injustice with a wide audience.", note: "'social injustice' = sự bất công xã hội; 'a wide audience' = đông đảo công chúng/độc giả." },
              { phrase: "experience in journalism strongly influenced his writing style", meaning: "kinh nghiệm làm báo đã ảnh hưởng mạnh mẽ đến phong cách viết của ông", context: "His experience in journalism strongly influenced his writing style and helped him become one of the most influential writers of his time.", note: "'journalism' = nghề báo / báo chí." }
            ],
            structures: [
              { pattern: "Before + V-ing, S + V  (Rút gọn mệnh đề thời gian)", example: "Before becoming a successful novelist, Charles Dickens worked as a newspaper reporter.", meaning: "Trước khi trở thành một tiểu thuyết gia thành công...", tip: "Sau 'Before/After' không có chủ ngữ thì động từ luôn thêm -ing." },
              { pattern: "the problems faced by ordinary people (Rút gọn MĐQH bị động)", example: "understand the problems faced by ordinary people", meaning: "hiểu những vấn đề (mà) người dân bình thường phải đối mặt", tip: "Đầy đủ là 'the problems which were faced by ordinary people'." }
            ],
            paraphrases: [
              { exam: "The influence of the media", text: "newspaper reporter and editor / articles / experience in journalism strongly influenced his writing style", meaning: "ảnh hưởng của truyền thông ⇔ kinh nghiệm làm báo ảnh hưởng mạnh tới văn phong" }
            ],
            vocab: [
              { word: "newspaper reporter and editor", meaning: "phóng viên và biên tập viên báo chí" },
              { word: "social injustice", meaning: "sự bất công xã hội" },
              { word: "experience in journalism", meaning: "kinh nghiệm trong nghề báo" },
              { word: "a wide audience", meaning: "đông đảo công chúng / độc giả" }
            ]
          },
          {
            id: "t1_p5_E",
            letter: "E",
            answer: "Dickens’s early success",
            text: "Dickens achieved success at a young age. His first novel, The Pickwick Papers, was published when he was only 24 and became a bestseller. His success increased throughout the 1590s. He was honored as a member of the Lord Chamber Men - those lucky enough to perform for the Queen of England on many occasions. Alongside his novels and plays, he also published many poems in his own style.",
            viSummary:
              "Dickens đã đạt được thành công ngay từ khi còn rất trẻ. Cuốn tiểu thuyết đầu tay của ông, The Pickwick Papers, được xuất bản khi ông mới 24 tuổi và đã trở thành sách bán chạy nhất. Thành công của ông tiếp tục tăng lên trong suốt thập niên 1590 (lưu ý: chi tiết lẫn từ bài Shakespeare trong bản phục dựng APTIS SV). Ông được vinh danh là thành viên của đoàn kịch Lord Chamber Men — những người may mắn được biểu diễn trước Nữ hoàng Anh trong nhiều dịp. Bên cạnh tiểu thuyết và kịch, ông cũng xuất bản nhiều bài thơ theo phong cách riêng.",
            explain:
              "Hai câu chủ đề mở đoạn chốt thẳng tiêu đề: 'achieved success at a young age' (đạt thành công khi còn trẻ) và 'His first novel... published when he was only 24 and became a bestseller' → 'Dickens’s early success'.",
            tip: "⚠️ Lưu ý đặc biệt bản APTIS SV: 3 câu sau của đoạn E bị lẫn chi tiết Shakespeare (1590s, Lord Chamber Men, poems), nhưng 2 câu mở đoạn ('achieved success at a young age / first novel / only 24 / bestseller') đã chốt chắc chắn 100% đáp án 'Dickens’s early success'!",
            keywords: ["achieved success at a young age", "His first novel", "only 24", "became a bestseller"],
            phrases: [
              { phrase: "achieved success at a young age", meaning: "đạt được thành công khi còn trẻ tuổi", context: "Dickens achieved success at a young age.", note: "Paraphrase trực tiếp nhất của 'early success'!" },
              { phrase: "became a bestseller", meaning: "trở thành cuốn sách bán chạy nhất", context: "His first novel, The Pickwick Papers, was published when he was only 24 and became a bestseller.", note: "'bestseller' = sách/tác phẩm bán chạy nhất." },
              { phrase: "on many occasions", meaning: "trong nhiều dịp khác nhau", context: "those lucky enough to perform for the Queen of England on many occasions.", note: "Giới từ đi với 'occasion' là 'on' ('on many occasions')." }
            ],
            structures: [
              { pattern: "those + adj + enough + to V (Đại từ 'those' thay cho 'những người')", example: "those lucky enough to perform for the Queen of England", meaning: "những người đủ may mắn để biểu diễn cho Nữ hoàng Anh", tip: "'those' đứng trước tính từ/mệnh đề thường dịch là 'những người mà...'." },
              { pattern: "Alongside + N, S + also + V", example: "Alongside his novels and plays, he also published many poems in his own style.", meaning: "Bên cạnh / Song song với tiểu thuyết và kịch, ông còn xuất bản...", tip: "'Alongside' = cùng với / song song với (hay dùng trong văn học thuật thay cho 'besides')." }
            ],
            paraphrases: [
              { exam: "Dickens’s early success", text: "achieved success at a young age / first novel published when he was only 24 / became a bestseller", meaning: "thành công sớm ⇔ thành công từ khi còn trẻ, tiểu thuyết đầu tay lúc 24 tuổi đã bán chạy nhất" }
            ],
            vocab: [
              { word: "achieved success at a young age", meaning: "đạt thành công từ khi còn trẻ" },
              { word: "bestseller", meaning: "sách bán chạy nhất" },
              { word: "on many occasions", meaning: "trong nhiều dịp" },
              { word: "Alongside + N", meaning: "bên cạnh / song song với" }
            ]
          },
          {
            id: "t1_p5_F",
            letter: "F",
            answer: "Trying to protect his property",
            text: "Charles Dickens faced problems when many booksellers sold unauthorised copies of his novels without his permission. This meant that other people could make money from his literary works while he received no payment. Dickens was unhappy about this situation and tried to protect his legal rights as an author. His experience is similar to that of modern filmmakers, who often complain that their movies are illegally copied and shown online or in other places without permission.",
            viSummary:
              "Charles Dickens gặp rắc rối khi nhiều người bán sách đã bán các bản sao trái phép tiểu thuyết của ông mà không có sự cho phép của ông. Điều này đồng nghĩa với việc người khác có thể kiếm tiền từ các tác phẩm văn học của ông trong khi ông chẳng nhận được đồng thù lao nào. Dickens không hài lòng với tình trạng này và đã cố gắng bảo vệ quyền lợi hợp pháp của mình với tư cách một tác giả. Trải nghiệm của ông tương tự như các nhà làm phim hiện đại, những người thường phàn nàn rằng phim của họ bị sao chép bất hợp pháp và chiếu trực tuyến hoặc ở nơi khác mà không xin phép.",
            explain:
              "Đoạn F nói về nạn in lậu / vi phạm bản quyền ('unauthorised copies without his permission', 'received no payment', 'illegally copied') và việc Dickens nỗ lực 'tried to protect his legal rights as an author' → 'Trying to protect his property' (tài sản trí tuệ/bản quyền!).",
            tip: "⚠️ Bẫy từ vựng: 'property' ở đây KHÔNG chỉ nhà đất, mà là TÀI SẢN TRÍ TUỆ (intellectual property = tác phẩm văn học & bản quyền)! Chốt cụm: 'unauthorised copies + without permission + protect his legal rights' → Trying to protect his property.",
            keywords: ["unauthorised copies", "without his permission", "tried to protect his legal rights as an author", "illegally copied"],
            phrases: [
              { phrase: "sold unauthorised copies ... without his permission", meaning: "bán các bản sao trái phép mà không có sự cho phép của ông", context: "many booksellers sold unauthorised copies of his novels without his permission.", note: "'unauthorised' (Anh-Anh) / 'unauthorized' (Anh-Mỹ) = trái phép, không được ủy quyền." },
              { phrase: "make money from his literary works while he received no payment", meaning: "kiếm tiền từ các tác phẩm văn học của ông trong khi ông không nhận được tiền trả công", context: "other people could make money from his literary works while he received no payment.", note: "'literary works' = các tác phẩm văn học." },
              { phrase: "tried to protect his legal rights as an author", meaning: "đã cố gắng bảo vệ các quyền hợp pháp của mình với tư cách tác giả", context: "Dickens was unhappy about this situation and tried to protect his legal rights as an author.", note: "Paraphrase sát nhất của 'Trying to protect his property'!" }
            ],
            structures: [
              { pattern: "be similar to + that of + N (Đại từ 'that of' thay thế danh từ số ít tránh lặp)", example: "His experience is similar to that of modern filmmakers", meaning: "Trải nghiệm của ông tương tự như (trải nghiệm) của các nhà làm phim hiện đại", tip: "Cấu trúc cực sang trong tiếng Anh học thuật! 'that of' thay cho danh từ số ít 'experience' (nếu số nhiều dùng 'those of')." }
            ],
            paraphrases: [
              { exam: "Trying to protect his property", text: "sold unauthorised copies without permission / tried to protect his legal rights as an author / illegally copied", meaning: "cố bảo vệ tài sản (trí tuệ) ⇔ chống in lậu, bảo vệ quyền hợp pháp tác giả" }
            ],
            vocab: [
              { word: "unauthorised copies", meaning: "các bản sao trái phép / bản in lậu" },
              { word: "without his permission", meaning: "không có sự cho phép của ông" },
              { word: "legal rights as an author", meaning: "quyền lợi hợp pháp với tư cách tác giả" },
              { word: "similar to that of ...", meaning: "tương tự như (cái) của ..." }
            ]
          },
          {
            id: "t1_p5_G",
            letter: "G",
            answer: "Bring the books to life",
            text: "To mark the 400th anniversary of Dickens’ death, there will be a number of events to help readers, and especially students, better understand his works. There will be videos detailing the content of each of his works to help people excitedly explore the pinnacle of language and the meaning his works bring to our daily lives.",
            viSummary:
              "Nhân dịp kỷ niệm 400 năm ngày mất của Dickens (lưu ý: số năm bị lẫn từ đề Shakespeare trong bản phục dựng APTIS SV), sẽ có hàng loạt sự kiện nhằm giúp độc giả — đặc biệt là học sinh, sinh viên — hiểu rõ hơn về các tác phẩm của ông. Sẽ có những video trình bày chi tiết nội dung từng tác phẩm để giúp mọi người hào hứng khám phá đỉnh cao ngôn ngữ và ý nghĩa mà tác phẩm của ông mang lại cho đời sống hằng ngày của chúng ta.",
            explain:
              "Đoạn G nói về việc tổ chức các sự kiện ('a number of events') và làm video sinh động ('videos detailing the content') để giúp độc giả/học sinh hào hứng khám phá ngôn ngữ và gắn tác phẩm với đời sống hằng ngày ('daily lives') → chính là làm cho những trang sách sống động hơn ('Bring the books to life')!",
            tip: "Cụm từ khóa chốt ngay: 'a number of events + videos detailing the content + excitedly explore + daily lives' → 'Bring the books to life' (thổi hồn / đưa sách vào đời sống). Đừng để con số '400th anniversary' làm phân tâm!",
            keywords: ["mark the 400th anniversary", "a number of events", "videos detailing the content", "explore the pinnacle of language", "daily lives"],
            phrases: [
              { phrase: "To mark the anniversary of someone's death", meaning: "Nhân dịp kỷ niệm / đánh dấu ngày mất của ai đó", context: "To mark the 400th anniversary of Dickens’ death, there will be a number of events...", note: "Động từ 'mark' đi với 'anniversary' nghĩa là 'kỷ niệm / đánh dấu một sự kiện quan trọng', KHÔNG phải 'chấm điểm'!" },
              { phrase: "videos detailing the content of each of his works", meaning: "các video trình bày chi tiết nội dung của từng tác phẩm", context: "There will be videos detailing the content of each of his works...", note: "'detail' ở đây là ĐỘNG TỪ (trình bày chi tiết), rút gọn MĐQH chủ động thành 'detailing'." },
              { phrase: "explore the pinnacle of language", meaning: "khám phá đỉnh cao của ngôn ngữ", context: "to help people excitedly explore the pinnacle of language and the meaning his works bring to our daily lives.", note: "'pinnacle' = đỉnh cao / tột đỉnh." }
            ],
            structures: [
              { pattern: "To mark + sự kiện, there will be + a number of + N số nhiều", example: "To mark the 400th anniversary of Dickens’ death, there will be a number of events...", meaning: "Để kỷ niệm..., sẽ có một loạt các sự kiện...", tip: "Cụm mở câu chỉ mục đích 'To mark...' + 'a number of + N số nhiều' (= nhiều, một loạt)." },
              { pattern: "N + V-ing (Rút gọn mệnh đề quan hệ chủ động)", example: "videos detailing the content (= videos which detail the content)", meaning: "những video mà trình bày chi tiết nội dung", tip: "Phân biệt với Đoạn B & D (rút gọn bị động dùng V3/ed: 'places associated', 'problems faced') — ở đây video tự trình bày (chủ động) nên dùng V-ing ('detailing')!" }
            ],
            paraphrases: [
              { exam: "Bring the books to life", text: "a number of events / videos detailing the content / excitedly explore ... meaning his works bring to our daily lives", meaning: "thổi hồn vào trang sách ⇔ tổ chức sự kiện & làm video sinh động gắn tác phẩm với đời sống" }
            ],
            vocab: [
              { word: "mark the anniversary", meaning: "kỷ niệm / đánh dấu dịp kỷ niệm" },
              { word: "a number of events", meaning: "một loạt các sự kiện" },
              { word: "videos detailing the content", meaning: "các video trình bày chi tiết nội dung" },
              { word: "the pinnacle of language", meaning: "đỉnh cao của ngôn ngữ" }
            ]
          }
        ],
        flashcards: [
          {
            id: "t1_p5_fc_1",
            type: "paraphrase",
            tag: "Đoạn A · Paraphrase",
            front: "Dickens for our time  ⇔  ?",
            subFront: "Cụm chứng minh trong Đoạn A",
            back: "still remembered today / continue to attract modern readers / remain popular even today",
            formula: "for our time ⇔ today / modern readers / remain popular",
            context: "Although these stories were written more than a century ago, they continue to attract modern readers.",
            tip: "Cẩn thận bẫy chữ 'modern readers' có ở cả Đoạn A (khen) và Đoạn B (chê khó)!"
          },
          {
            id: "t1_p5_fc_2",
            type: "structure",
            tag: "Đoạn A · Cấu trúc lạ",
            front: "a famous English novelist whose works are still remembered today",
            subFront: "Đại từ quan hệ sở hữu 'whose' + danh từ 'works'",
            back: "một tiểu thuyết gia người Anh nổi tiếng có các tác phẩm vẫn được nhớ tới hôm nay",
            formula: "N (người) + whose + N (sở hữu) + V",
            context: "Charles Dickens was a famous English novelist whose works are still remembered today.",
            tip: "'works' (số nhiều) trong bài văn học nghĩa là 'tác phẩm', KHÔNG dịch là 'công việc'!"
          },
          {
            id: "t1_p5_fc_3",
            type: "structure",
            tag: "Đoạn B · Cấu trúc lạ",
            front: "readers may find it hard to understand ... / require a great deal of patience",
            subFront: "Cấu trúc 'find it + adj + to V' & 'a great deal of'",
            back: "độc giả có thể thấy khó hiểu... / đòi hỏi rất nhiều sự kiên nhẫn",
            formula: "find it + adj + to V  |  a great deal of + N không đếm được",
            context: "readers may find it hard to understand some historical references... Therefore, reading his novels may require a great deal of patience and concentration.",
            tip: "Chốt ngay Heading Đoạn B: 'Difficulties for modern readers'!"
          },
          {
            id: "t1_p5_fc_4",
            type: "paraphrase",
            tag: "Đoạn C · Paraphrase",
            front: "Keep the reader guessing  ⇔  ?",
            subFront: "Chuỗi từ khóa kịch tính trong Đoạn C",
            back: "not revealed immediately / gradually provides clues / discover what will happen next / create suspense",
            formula: "guessing ⇔ clues + what will happen next + suspense",
            context: "important details are not revealed immediately. Instead, Dickens gradually provides clues... His ability to create suspense makes his novels interesting and engaging.",
            tip: "Nhớ từ vàng 'suspense' (sự hồi hộp kịch tính) và 'clues' (manh mối)!"
          },
          {
            id: "t1_p5_fc_5",
            type: "paraphrase",
            tag: "Đoạn D · Paraphrase",
            front: "The influence of the media  ⇔  ?",
            subFront: "Từ đồng nghĩa của 'the media' trong Đoạn D",
            back: "newspaper reporter and editor / articles / experience in journalism strongly influenced his writing style",
            formula: "the media ⇔ newspaper + articles + journalism",
            context: "Before becoming a successful novelist, Charles Dickens worked as a newspaper reporter and editor... His experience in journalism strongly influenced his writing style.",
            tip: "Thấy 'newspaper / reporter / editor / journalism' → chốt liền 'The influence of the media'!"
          },
          {
            id: "t1_p5_fc_6",
            type: "phrase",
            tag: "Đoạn D · Cụm câu",
            front: "understand the problems faced by ordinary people ... poverty, education and social injustice",
            subFront: "Rút gọn bị động 'faced by' + cụm chủ đề xã hội",
            back: "thấu hiểu những vấn đề người dân bình thường phải đối mặt: nghèo đói, giáo dục và bất công xã hội",
            formula: "problems + [which are] faced by + N",
            context: "These jobs gave him opportunities to observe everyday life and understand the problems faced by ordinary people.",
            tip: "Rút gọn mệnh đề quan hệ bị động ('faced by') rất hay dùng trong bài đọc học thuật Part 5."
          },
          {
            id: "t1_p5_fc_7",
            type: "paraphrase",
            tag: "Đoạn E · Paraphrase",
            front: "Dickens’s early success  ⇔  ?",
            subFront: "Cụm mở đoạn chốt Heading Đoạn E",
            back: "achieved success at a young age / first novel published when he was only 24 and became a bestseller",
            formula: "early success ⇔ success at a young age / only 24 / bestseller",
            context: "Dickens achieved success at a young age. His first novel, The Pickwick Papers, was published when he was only 24 and became a bestseller.",
            tip: "Bỏ qua chi tiết nhiễu '1590s / Lord Chamber Men' trong file phục dựng — 2 câu đầu chốt chặt 'early success'!"
          },
          {
            id: "t1_p5_fc_8",
            type: "structure",
            tag: "Đoạn E · Cấu trúc lạ",
            front: "those lucky enough to perform ... / Alongside his novels and plays",
            subFront: "'those + adj + enough to V' & 'Alongside + N'",
            back: "những người đủ may mắn để biểu diễn... / Bên cạnh tiểu thuyết và kịch...",
            formula: "those + adj + enough + to V  |  Alongside + N (= besides)",
            context: "those lucky enough to perform for the Queen of England on many occasions. Alongside his novels and plays, he also published many poems.",
            tip: "'those' ở đây dịch là 'những người mà...'; 'on many occasions' = trong nhiều dịp."
          },
          {
            id: "t1_p5_fc_9",
            type: "paraphrase",
            tag: "Đoạn F · Paraphrase",
            front: "Trying to protect his property  ⇔  ?",
            subFront: "'property' ở đây nghĩa là tài sản trí tuệ!",
            back: "sold unauthorised copies without his permission / tried to protect his legal rights as an author / illegally copied",
            formula: "property (tài sản trí tuệ) ⇔ legal rights as an author / unauthorised copies",
            context: "Charles Dickens faced problems when many booksellers sold unauthorised copies of his novels without his permission... tried to protect his legal rights as an author.",
            tip: "Đừng dịch 'property' là 'bất động sản'! Trong bài nhà văn, 'property' = quyền sở hữu trí tuệ / bản quyền sách."
          },
          {
            id: "t1_p5_fc_10",
            type: "structure",
            tag: "Đoạn F · Cấu trúc lạ",
            front: "His experience is similar to that of modern filmmakers",
            subFront: "Đại từ thay thế tránh lặp 'that of'",
            back: "Trải nghiệm của ông tương tự như (trải nghiệm) của các nhà làm phim hiện đại",
            formula: "A's [N số ít] + be similar to + that of + B",
            context: "His experience is similar to that of modern filmmakers, who often complain that their movies are illegally copied.",
            tip: "'that of' thay thế cho danh từ số ít 'experience' để khỏi phải viết lặp 'similar to the experience of...'."
          },
          {
            id: "t1_p5_fc_11",
            type: "structure",
            tag: "Đoạn G · Cấu trúc lạ",
            front: "To mark the anniversary ... videos detailing the content ... explore the pinnacle of language",
            subFront: "Động từ 'mark' (= kỷ niệm) & rút gọn chủ động 'detailing'",
            back: "Nhân dịp kỷ niệm... các video trình bày chi tiết nội dung... khám phá đỉnh cao ngôn ngữ",
            formula: "To mark + dịp kỷ niệm | N + V-ing (chủ động) | the pinnacle of + N",
            context: "To mark the 400th anniversary of Dickens’ death, there will be a number of events... There will be videos detailing the content of each of his works to help people excitedly explore the pinnacle of language.",
            tip: "Chốt ngay Heading Đoạn G: 'Bring the books to life' (tổ chức sự kiện & video giúp sách sống động trong đời sống hằng ngày)!"
          }
        ]
      }
    }
  ]
};
