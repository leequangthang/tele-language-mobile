/*! Tele Language v5.4.0 Protected Build | Copyright (c) Lee Quang Thang (thang13108@gmail.com) | RSA-2048 Tamper-Sealed */
(() => {
const root =typeof globalThis !=='undefined' ? globalThis :window;
root.TeleCore =root.TeleCore || {};
if (root.TeleCore.__IPA_STUDIO_LOADED__) return;
root.TeleCore.__IPA_STUDIO_LOADED__ =true;
if (root.TeleCore.IpaStudio) return;
const IPA_PHONEMES =[
{sym:'iː',group:'mono',tag:'Nguyên âm dài',word:'sheep',ipa:'/ʃiːp/',vi:'con cừu',examples:['see /siː/','team /tiːm/','believe /bɪˈliːv/'],mouthVi:'Miệng kéo ngang nhẹ như đang mỉm cười, lưỡi nâng cao sát vòm miệng trước, ngân dài âm "i" căng và rõ.',tipVi:'Đừng đọc cụt như chữ "i" tiếng Việt; giữ hơi dài gấp đôi âm /ɪ/.' },
{sym:'ɪ',group:'mono',tag:'Nguyên âm ngắn',word:'ship',ipa:'/ʃɪp/',vi:'con tàu',examples:['sit /sɪt/','live /lɪv/','system /ˈsɪstəm/'],mouthVi:'Môi thả lỏng tự nhiên (không căng ngang), hàm hạ nhẹ, phát âm ngắn, gọn pha giữa "i" và "ê" nhẹ.',tipVi:'Người Việt hay đọc nhầm "ship" thành "sheep" — hãy thả lỏng khoé miệng và dứt âm thật nhanh.' },
{sym:'ʊ',group:'mono',tag:'Nguyên âm ngắn',word:'good',ipa:'/ɡʊd/',vi:'tốt',examples:['book /bʊk/','put /pʊt/','should /ʃʊd/'],mouthVi:'Môi hơi tròn nhẹ và đưa nhẹ về trước, cuống lưỡi nâng vừa phải, phát âm ngắn gọn pha giữa "u" và "ư".',tipVi:'Không chu môi quá chặt như âm /uː/ dài.' },
{sym:'uː',group:'mono',tag:'Nguyên âm dài',word:'shoot',ipa:'/ʃuːt/',vi:'bắn / quay phim',examples:['food /fuːd/','blue /bluː/','through /θruː/'],mouthVi:'Môi chu tròn nhỏ và căng về phía trước, cuống lưỡi nâng cao phía sau, ngân dài âm "u" tròn trịa.',tipVi:'Giữ độ tròn của môi ổn định đến hết âm.' },
{sym:'e',group:'mono',tag:'Nguyên âm ngắn',word:'bed',ipa:'/bed/',vi:'chiếc giường',examples:['pen /pen/','head /hed/','friend /frend/'],mouthVi:'Miệng mở vừa (rộng hơn /ɪ/), lưỡi đặt ở tầm trung phía trước, phát âm ngắn gọn gần giống âm "e" tiếng Việt.',tipVi:'Đừng mở hàm quá rộng kẻo trượt thành âm /æ/.' },
{sym:'ə',group:'mono',tag:'Âm Schwa lướt',word:'teacher',ipa:'/ˈtiːtʃər/',vi:'giáo viên',examples:['about /əˈbaʊt/','support /səˈpɔːrt/','today /təˈdeɪ/'],mouthVi:'Môi, lưỡi và hàm thả lỏng hoàn toàn ở vị trí nghỉ trung tâm; thoát hơi cực nhẹ và ngắn như âm "ơ" lướt.',tipVi:'Đây là âm xuất hiện nhiều nhất trong tiếng Anh ở các âm tiết KHÔNG nhấn trọng âm!' },
{sym:'ɜː',group:'mono',tag:'Nguyên âm dài',word:'bird',ipa:'/bɜːrd/',vi:'con chim',examples:['work /wɜːrk/','learn /lɜːrn/','journey /ˈdʒɜːrni/'],mouthVi:'Môi hơi mở tự nhiên, mặt lưỡi nâng ở giữa khoang miệng; giọng Mỹ cong nhẹ đầu lưỡi lên ở cuối để tạo màu âm /r/.',tipVi:'Chú ý các từ viết "or/ea/ir/ur" như work, learn, first đều đọc là /ɜː/, không đọc là "guộc"!' },
{sym:'ɔː',group:'mono',tag:'Nguyên âm dài',word:'door',ipa:'/dɔːr/',vi:'cánh cửa',examples:['thought /θɔːt/','law /lɔː/','water /ˈwɔːtər/'],mouthVi:'Hàm hạ vừa, môi chu tròn rõ rệt, lưỡi lùi về phía sau và ngân dài âm "o" trầm sâu.',tipVi:'Tránh đọc bẹt miệng như chữ "o" ngắn.' },
{sym:'æ',group:'mono',tag:'Nguyên âm bẹt',word:'cat',ipa:'/kæt/',vi:'con mèo',examples:['plan /plæn/','habit /ˈhæbɪt/','family /ˈfæməli/'],mouthVi:'Hàm dưới hạ thấp tối đa, hai khoé miệng đồng thời căng rộng sang hai bên, đầu lưỡi chạm mặt sau răng cửa dưới; âm phát ra pha 50% "a" và 50% "e".',tipVi:'Mở rộng cả chiều dọc lẫn chiều ngang của miệng để phân biệt rõ "pan" /pæn/ và "pen" /pen/.' },
{sym:'ʌ',group:'mono',tag:'Nguyên âm ngắn',word:'up',ipa:'/ʌp/',vi:'lên trên',examples:['cup /kʌp/','money /ˈmʌni/','enough /ɪˈnʌf/'],mouthVi:'Miệng mở tự nhiên hơi rộng, lưỡi đặt thấp ở giữa khoang miệng, bật âm ngắn và dứt khoát gần giống âm "ă" pha "ớ".',tipVi:'Âm rất gọn và bật hơi nhanh, không kéo dài như /ɑː/.' },
{sym:'ɑː',group:'mono',tag:'Nguyên âm dài',word:'far',ipa:'/fɑːr/',vi:'xa',examples:['start /stɑːrt/','father /ˈfɑːðər/','calm /kɑːm/'],mouthVi:'Miệng mở rộng thoải mái như khi bác sĩ bảo nói "Aaa", lưỡi hạ thấp và lùi về sau, ngân dài âm sâu từ cổ họng.',tipVi:'Giữ âm trầm, sâu và mở họng thoáng.' },
{sym:'ɒ',group:'mono',tag:'Nguyên âm ngắn',word:'on',ipa:'/ɒn/',vi:'ở trên',examples:['hot /hɒt/','coffee /ˈkɒfi/','problem /ˈprɒbləm/'],mouthVi:'Hàm mở khá rộng, môi hơi tròn nhẹ (Anh-Anh đọc tròn gọn /ɒ/, Anh-Mỹ thường mở thành /ɑː/).',tipVi:'Phát âm ngắn, dứt khoát.' },
{sym:'ɪə',group:'diph',tag:'Nguyên âm đôi',word:'here',ipa:'/hɪər/',vi:'ở đây',examples:['near /nɪər/','idea /aɪˈdɪə/','clear /klɪər/'],mouthVi:'Bắt đầu rõ ở vị trí âm /ɪ/ rồi lướt mượt vào giữa khoang miệng sang âm /ə/ (tỷ lệ độ dài 7 phần /ɪ/ - 3 phần /ə/).',tipVi:'Không tách rời thành 2 tiếng riêng biệt.' },
{sym:'eɪ',group:'diph',tag:'Nguyên âm đôi',word:'wait',ipa:'/weɪt/',vi:'chờ đợi',examples:['make /meɪk/','change /tʃeɪndʒ/','great /ɡreɪt/'],mouthVi:'Mở miệng ở âm /e/ rồi khép dần hàm dưới, kéo nhẹ khoé miệng lên âm /ɪ/ ("ê-i" nối liền).',tipVi:'Đừng đọc cụt thành chữ "ê" đơn điệu của tiếng Việt (make ≠ "mếch" — phải có đuôi lướt /ɪ/ trước âm /k/)!' },
{sym:'ʊə',group:'diph',tag:'Nguyên âm đôi',word:'tour',ipa:'/tʊər/',vi:'chuyến tham quan',examples:['sure /ʃʊər/','pure /pjʊər/','curious /ˈkjʊəriəs/'],mouthVi:'Bắt đầu với môi hơi tròn của /ʊ/ rồi thả lỏng nhanh về trung tâm /ə/.',tipVi:'Trong tiếng Anh hiện đại, nhiều từ có thể đọc gần sang /ɔː/ nhưng giữ /ʊə/ giúp nghe rất sang.' },
{sym:'ɔɪ',group:'diph',tag:'Nguyên âm đôi',word:'boy',ipa:'/bɔɪ/',vi:'cậu bé',examples:['choice /tʃɔɪs/','point /pɔɪnt/','enjoy /ɪnˈdʒɔɪ/'],mouthVi:'Môi chu tròn ở âm /ɔː/ rồi dẹt dần sang hai bên lướt lên âm /ɪ/.',tipVi:'Ngân rõ phần đầu /ɔ/ trước khi khép sang /ɪ/.' },
{sym:'əʊ',group:'diph',tag:'Nguyên âm đôi',word:'show',ipa:'/ʃəʊ/',vi:'trình diễn / cho xem',examples:['go /ɡəʊ/','focus /ˈfəʊkəs/','growth /ɡrəʊθ/'],mouthVi:'Bắt đầu với miệng thả lỏng ở âm /ə/ (hoặc /o/ ở Anh-Mỹ) rồi chu tròn môi khép dần về /ʊ/.',tipVi:'Không đọc thẳng đuột là "ô" tiếng Việt ("go" phải có độ lướt khép môi ở cuối).' },
{sym:'eə',group:'diph',tag:'Nguyên âm đôi',word:'hair',ipa:'/heər/',vi:'mái tóc',examples:['care /keər/','share /ʃeər/','where /weər/'],mouthVi:'Mở miệng vừa ở âm /e/ rồi lướt nhẹ lưỡi về trung tâm /ə/ (giọng Mỹ cong nhẹ đầu lưỡi thành /er/).',tipVi:'Giữ âm đầu /e/ rộng và thoáng.' },
{sym:'aɪ',group:'diph',tag:'Nguyên âm đôi',word:'my',ipa:'/maɪ/',vi:'của tôi',examples:['time /taɪm/','right /raɪt/','design /dɪˈzaɪn/'],mouthVi:'Mở rộng hàm ở âm /a/ sáng rồi nâng lưỡi khép dần lên vị trí /ɪ/.',tipVi:'Nhớ phát âm đủ cả phụ âm cuối sau /aɪ/ (ví dụ "time" có khép môi /m/, không đọc thành "tham"!).' },
{sym:'aʊ',group:'diph',tag:'Nguyên âm đôi',word:'now',ipa:'/naʊ/',vi:'bây giờ',examples:['out /aʊt/','power /ˈpaʊər/','around /əˈraʊnd/'],mouthVi:'Hàm mở rộng ở âm /a/ rồi thu tròn môi nhanh về phía trước sang âm /ʊ/.',tipVi:'Chuyển động môi từ mở rộng sang chu tròn rất rõ ràng.' },
{sym:'p',group:'unvoiced',tag:'Vô thanh · Bật hơi',word:'pea',ipa:'/piː/',vi:'hạt đậu',examples:['power /ˈpaʊər/','important /ɪmˈpɔːrtənt/','stop /stɒp/'],mouthVi:'Hai môi mím chặt giữ luồng hơi rồi mở bật mạnh ra ngoài; dây thanh quản KHÔNG rung.',tipVi:'Đặt tờ giấy trước miệng khi đọc "pea" tờ giấy phải bay nhẹ nhờ luồng hơi bật!' },
{sym:'t',group:'unvoiced',tag:'Vô thanh · Bật hơi',word:'tea',ipa:'/tiː/',vi:'trà',examples:['time /taɪm/','better /ˈbetər/','right /raɪt/'],mouthVi:'Đầu lưỡi chạm nướu ngay sau răng cửa trên, nén hơi rồi hạ lưỡi bật luồng hơi sắc gọn (dây thanh không rung).',tipVi:'Khác chữ "t" tiếng Việt: âm /t/ đầu từ tiếng Anh luôn có hơi bật gió nhẹ như chữ "th" nhẹ.' },
{sym:'tʃ',group:'unvoiced',tag:'Vô thanh · Tắc xát',word:'cheese',ipa:'/tʃiːz/',vi:'phô mai',examples:['choice /tʃɔɪs/','future /ˈfjuːtʃər/','watch /wɒtʃ/'],mouthVi:'Môi hơi chu nhẹ về trước, mặt lưỡi nâng chạm vòm cứng rồi bật xát luồng hơi ra ngoài không rung họng.',tipVi:'Ở cuối từ như "watch /wɒtʃ/", nhớ bật nhẹ âm gió /tʃ/ để không nhầm với "wash".' },
{sym:'k',group:'unvoiced',tag:'Vô thanh · Bật hơi',word:'car',ipa:'/kɑːr/',vi:'xe hơi',examples:['keep /kiːp/','skill /skɪl/','think /θɪŋk/'],mouthVi:'Cuống lưỡi nâng chạm vòm miệng mềm phía sau chặn hơi rồi hạ xuống bật luồng hơi không rung cổ họng.',tipVi:'Đừng bỏ quên âm bật nhẹ /k/ ở cuối các từ như "work", "make", "like".' },
{sym:'f',group:'unvoiced',tag:'Vô thanh · Xát môi răng',word:'fly',ipa:'/flaɪ/',vi:'bay',examples:['focus /ˈfəʊkəs/','coffee /ˈkɒfi/','enough /ɪˈnʌf/'],mouthVi:'Hàm răng cửa trên chạm nhẹ vào lòng môi dưới, thổi luồng hơi đều qua khe răng (cổ họng không rung).',tipVi:'Giữ âm gió nhẹ nhàng ở cả cuối từ như "life /laɪf/", "safe /seɪf/".' },
{sym:'θ',group:'unvoiced',tag:'Vô thanh · Khe răng',word:'think',ipa:'/θɪŋk/',vi:'suy nghĩ',examples:['three /θriː/','author /ˈɔːθər/','health /helθ/'],mouthVi:'Đặt nhẹ đầu lưỡi lấp ló GIỮA hai hàm răng cửa trên và dưới, thổi luồng hơi mát qua khe lưỡi-răng, cổ họng KHÔNG rung.',tipVi:'Tuyệt đối không rụt lưỡi vào trong đọc thành chữ "thờ" tiếng Việt! Đầu lưỡi phải chạm nhẹ mép răng cửa trên.' },
{sym:'s',group:'unvoiced',tag:'Vô thanh · Xát nướu',word:'see',ipa:'/siː/',vi:'nhìn thấy',examples:['system /ˈsɪstəm/','focus /ˈfəʊkəs/','price /praɪs/'],mouthVi:'Hai hàm răng khép gần sát nhau, đầu lưỡi đặt gần nướu răng trên, xì luồng hơi mảnh sắc qua kẽ răng cửa.',tipVi:'Luôn phát âm rõ âm xì /s/ ở giữa và cuối từ ("price", "makes", "house").' },
{sym:'ʃ',group:'unvoiced',tag:'Vô thanh · Chu môi',word:'she',ipa:'/ʃiː/',vi:'cô ấy',examples:['share /ʃeər/','nation /ˈneɪʃən/','finish /ˈfɪnɪʃ/'],mouthVi:'Môi chu tròn hướng về trước (như khi ra hiệu giữ im lặng "Suỵt!"), lưỡi lùi nhẹ hơn âm /s/, thổi hơi êm và dày.',tipVi:'Chu môi rõ để tách biệt hoàn toàn "she" /ʃiː/ và "see" /siː/.' },
{sym:'h',group:'unvoiced',tag:'Vô thanh · Hơi họng',word:'hat',ipa:'/hæt/',vi:'chiếc mũ',examples:['habit /ˈhæbɪt/','behind /bɪˈhaɪnd/','who /huː/'],mouthVi:'Miệng mở sẵn theo khẩu hình của nguyên âm đi ngay sau nó, đẩy nhẹ một làn hơi ấm từ họng ra như hà hơi lên mặt kính.',tipVi:'Lưu ý một số từ có chữ "h" câm như hour /ˈaʊər/, honest /ˈɒnɪst/.' },
{sym:'b',group:'voiced',tag:'Hữu thanh · Môi',word:'boat',ipa:'/bəʊt/',vi:'con thuyền',examples:['build /bɪld/','habit /ˈhæbɪt/','job /dʒɒb/'],mouthVi:'Khẩu hình giống hệt âm /p/ (hai môi mím rồi mở), nhưng dây thanh quản ở cổ họng RUNG rõ.',tipVi:'Chạm ngón tay lên cổ họng sẽ thấy rung nhẹ.' },
{sym:'d',group:'voiced',tag:'Hữu thanh · Nướu',word:'dog',ipa:'/dɒɡ/',vi:'chú chó',examples:['daily /ˈdeɪli/','idea /aɪˈdɪə/','need /niːd/'],mouthVi:'Đầu lưỡi chạm nướu răng trên giống âm /t/ nhưng bật âm có RUNG dây thanh quản.',tipVi:'Âm cuối "-ed" sau nguyên âm và phụ âm hữu thanh được đọc là /d/ (ví dụ played /pleɪd/).' },
{sym:'dʒ',group:'voiced',tag:'Hữu thanh · Tắc xát',word:'June',ipa:'/dʒuːn/',vi:'tháng Sáu',examples:['join /dʒɔɪn/','project /ˈprɒdʒekt/','bridge /brɪdʒ/'],mouthVi:'Khẩu hình chu môi và nâng mặt lưỡi giống âm /tʃ/, nhưng phát ra tiếng RUNG mạnh từ cổ họng.',tipVi:'Không đọc nhẹ thành âm "z" hay "gi" tiếng Việt — phải có độ bật tắc đầu lưỡi trước khi xát.' },
{sym:'ɡ',group:'voiced',tag:'Hữu thanh · Ngạc mềm',word:'go',ipa:'/ɡəʊ/',vi:'đi',examples:['goal /ɡəʊl/','again /əˈɡen/','big /bɪɡ/'],mouthVi:'Cuống lưỡi nâng chạm vòm miệng mềm phía sau giống âm /k/, bật ra kèm độ RUNG thanh quản.',tipVi:'Giữ độ nảy nhẹ ở cuối từ như "big", "bag", "dog".' },
{sym:'v',group:'voiced',tag:'Hữu thanh · Môi răng',word:'video',ipa:'/ˈvɪdiəʊ/',vi:'đoạn phim',examples:['value /ˈvæljuː/','level /ˈlevəl/','have /hæv/'],mouthVi:'Răng cửa trên chạm nhẹ lòng môi dưới giống hệt âm /f/, thổi hơi đồng thời làm RUNG dây thanh quản.',tipVi:'Ở cuối từ như "have /hæv/", "love /lʌv/", nhớ đưa răng trên chạm nhẹ môi dưới!' },
{sym:'ð',group:'voiced',tag:'Hữu thanh · Khe răng',word:'this',ipa:'/ðɪs/',vi:'cái này',examples:['they /ðeɪ/','together /təˈɡeðər/','breathe /briːð/'],mouthVi:'Đầu lưỡi đặt nhẹ giữa hai hàm răng cửa giống hệt âm /θ/, đẩy hơi nhẹ kết hợp RUNG dây thanh quản tạo âm êm.',tipVi:'Xuất hiện trong hầu hết các từ chức năng cực quen thuộc: the, this, that, these, those, they, with, mother.' },
{sym:'z',group:'voiced',tag:'Hữu thanh · Xát nướu',word:'zoo',ipa:'/zuː/',vi:'sở thú',examples:['zero /ˈzɪərəʊ/','music /ˈmjuːzɪk/','always /ˈɔːlweɪz/'],mouthVi:'Vị trí răng và lưỡi giống hệt âm /s/, nhưng kích hoạt dây thanh quản RUNG như tiếng ong kêu "zzzz".',tipVi:'Đuôi "-s" sau nguyên âm và phụ âm hữu thanh đọc là /z/ (ví dụ ideas, words, plays).' },
{sym:'ʒ',group:'voiced',tag:'Hữu thanh · Chu môi',word:'vision',ipa:'/ˈvɪʒən/',vi:'tầm nhìn',examples:['measure /ˈmeʒər/','decision /dɪˈsɪʒən/','usually /ˈjuːʒuəli/'],mouthVi:'Chu môi giống âm /ʃ/ ("Suỵt"), nhưng làm RUNG cổ họng mềm mại và sang trọng.',tipVi:'Rất hay gặp trong các từ có đuôi "-sion" hoặc "-sure" như decision, pleasure, usual.' },
{sym:'m',group:'voiced',tag:'Hữu thanh · Âm mũi',word:'man',ipa:'/mæn/',vi:'người đàn ông',examples:['mind /maɪnd/','moment /ˈməʊmənt/','time /taɪm/'],mouthVi:'Hai môi khép kín hoàn toàn, luồng hơi đi lên thoát ra qua khoang mũi và rung dây thanh quản.',tipVi:'Khi âm /m/ đứng cuối từ ("time", "system"), bắt buộc phải khép hai môi lại.' },
{sym:'n',group:'voiced',tag:'Hữu thanh · Âm mũi',word:'now',ipa:'/naʊ/',vi:'bây giờ',examples:['nature /ˈneɪtʃər/','connect /kəˈnekt/','learn /lɜːrn/'],mouthVi:'Miệng hơi hé, đầu lưỡi chạm kín vào nướu răng cửa trên để hơi thoát qua mũi và rung thanh quản.',tipVi:'Giữ đầu lưỡi chạm nướu ở cuối các từ như "can", "plan", "run".' },
{sym:'ŋ',group:'voiced',tag:'Hữu thanh · Mũi sau',word:'sing',ipa:'/sɪŋ/',vi:'ca hát',examples:['think /θɪŋk/','language /ˈlæŋɡwɪdʒ/','learning /ˈlɜːrnɪŋ/'],mouthVi:'Miệng hé tự nhiên (không khép môi!), cuống lưỡi nâng chạm vòm mềm phía sau giống chữ "ng" cuối từ tiếng Việt.',tipVi:'Khi đọc đuôi "-ing" (learning, running), hai môi vẫn hé mở chứ không mím môi như chữ "ng" vùng miền.' },
{sym:'l',group:'voiced',tag:'Hữu thanh · Âm bên',word:'love',ipa:'/lʌv/',vi:'tình yêu',examples:['light /laɪt/','follow /ˈfɒləʊ/','skill /skɪl/'],mouthVi:'Đầu lưỡi cong lên chạm nướu răng cửa trên, luồng hơi thoát qua hai bên rìa lưỡi (ở cuối từ như "skill, full" uốn đầu lưỡi lên tạo Dark L).',tipVi:'Ở cuối từ như "school /skuːl/", "feel /fiːl/", đừng đọc thành âm "n" hay "u" — hãy nâng đầu lưỡi chạm nướu!' },
{sym:'r',group:'voiced',tag:'Hữu thanh · Uốn lưỡi',word:'red',ipa:'/red/',vi:'màu đỏ',examples:['right /raɪt/','around /əˈraʊnd/','try /traɪ/'],mouthVi:'Môi hơi chu tròn về phía trước, đầu lưỡi cong ngược lên giữa vòm miệng nhưng TUYỆT ĐỐI KHÔNG chạm vào vòm miệng và không rung đầu lưỡi.',tipVi:'Âm /r/ tiếng Anh mềm và mượt, không rung lưỡi "rừ rừ" cứng như tiếng Việt.' },
{sym:'w',group:'voiced',tag:'Hữu thanh · Bán nguyên âm',word:'wet',ipa:'/wet/',vi:'ẩm ướt',examples:['world /wɜːrld/','question /ˈkwestʃən/','one /wʌn/'],mouthVi:'Chu tròn chặt hai môi như đang chuẩn bị đọc /uː/ rồi mở bung nhanh sang nguyên âm phía sau kèm rung cổ họng.',tipVi:'Môi dưới KHÔNG chạm răng trên (khác hoàn toàn với âm /v/).' },
{sym:'j',group:'voiced',tag:'Hữu thanh · Bán nguyên âm',word:'yes',ipa:'/jes/',vi:'đồng ý / vâng',examples:['year /jɪər/','future /ˈfjuːtʃər/','university /ˌjuːnɪˈvɜːrsəti/'],mouthVi:'Nâng mặt lưỡi gần sát vòm cứng giống âm /ɪ/ rồi trượt nhanh xuống nguyên âm kế tiếp (giống âm "d" miền Nam trong từ "dạ").',tipVi:'Lưu ý chữ "u" trong university, useful, music bắt đầu bằng âm ẩn /juː/ (nên đi với mạo từ "a university", không dùng "an")!' }
];
const MINIMAL_PAIRS =[
{id:'mp_1',pairLabel:'/iː/ vs /ɪ/',a:{word:'sheep',ipa:'/ʃiːp/',vi:'con cừu' },b:{word:'ship',ipa:'/ʃɪp/',vi:'con tàu' },hintVi:'/iː/ kéo dài và căng miệng cười; /ɪ/ thả lỏng môi và dứt cực ngắn.' },
{id:'mp_2',pairLabel:'/æ/ vs /e/',a:{word:'pan',ipa:'/pæn/',vi:'cái chảo' },b:{word:'pen',ipa:'/pen/',vi:'cây bút' },hintVi:'/æ/ hạ thấp hàm rộng hết cỡ pha a-e; /e/ mở miệng vừa phải.' },
{id:'mp_3',pairLabel:'/θ/ vs /s/',a:{word:'think',ipa:'/θɪŋk/',vi:'suy nghĩ' },b:{word:'sink',ipa:'/sɪŋk/',vi:'bồn rửa / chìm' },hintVi:'/θ/ đặt đầu lưỡi giữa hai hàm răng thổi hơi êm; /s/ khép răng xì sắc.' },
{id:'mp_4',pairLabel:'/ð/ vs /d/',a:{word:'they',ipa:'/ðeɪ/',vi:'họ' },b:{word:'day',ipa:'/deɪ/',vi:'ngày' },hintVi:'/ð/ lưỡi chạm khe răng xát rung êm; /d/ đầu lưỡi bật từ nướu trong.' },
{id:'mp_5',pairLabel:'/ʃ/ vs /s/',a:{word:'she',ipa:'/ʃiː/',vi:'cô ấy' },b:{word:'see',ipa:'/siː/',vi:'nhìn thấy' },hintVi:'/ʃ/ chu tròn môi dày hơi; /s/ môi dẹt âm xì mảnh.' },
{id:'mp_6',pairLabel:'/ʊ/ vs /uː/',a:{word:'full',ipa:'/fʊl/',vi:'đầy' },b:{word:'fool',ipa:'/fuːl/',vi:'kẻ ngốc' },hintVi:'/ʊ/ ngắn, môi hơi lỏng; /uː/ chu tròn môi căng và kéo dài.' },
{id:'mp_7',pairLabel:'/v/ vs /w/',a:{word:'vet',ipa:'/vet/',vi:'bác sĩ thú y' },b:{word:'wet',ipa:'/wet/',vi:'ẩm ướt' },hintVi:'/v/ răng cửa trên chạm môi dưới xát nhẹ; /w/ chu tròn hai môi không chạm răng.' },
{id:'mp_8',pairLabel:'/ʌ/ vs /ɑː/',a:{word:'cup',ipa:'/kʌp/',vi:'chiếc cốc' },b:{word:'carp',ipa:'/kɑːrp/',vi:'cá chép' },hintVi:'/ʌ/ nảy ngắn gọn ở giữa miệng; /ɑː/ mở họng sâu và ngân dài.' },
{id:'mp_9',pairLabel:'/tʃ/ vs /ʃ/',a:{word:'watch',ipa:'/wɒtʃ/',vi:'xem / đồng hồ' },b:{word:'wash',ipa:'/wɒʃ/',vi:'rửa / giặt' },hintVi:'/tʃ/ có nhịp chặn bật đầu lưỡi; /ʃ/ chỉ xát luồng hơi đều.' },
{id:'mp_10',pairLabel:'/p/ vs /b/',a:{word:'pack',ipa:'/pæk/',vi:'đóng gói' },b:{word:'back',ipa:'/bæk/',vi:'phía sau / lưng' },hintVi:'/p/ bật luồng hơi gió mạnh vô thanh; /b/ rung dây thanh quản ngay từ đầu.' }
];

const MULTILANG_PHONETICS = {
  "zh": {
    "unitName": "âm Pinyin",
    "primaryVoiceLabel": "🔊 Giọng Nữ Bắc Kinh (Xiaoxiao)",
    "secondaryVoiceLabel": "🎙 Giọng Nam Phổ Thông (Yunxi)",
    "primaryLocale": "zh-CN",
    "primaryGender": "female",
    "secondaryLocale": "zh-CN",
    "secondaryGender": "male",
    "srLang": "zh-CN",
    "tabs": [
      [
        "all",
        "Tất cả 65 Âm Pinyin"
      ],
      [
        "initials",
        "Thanh mẫu (23 âm)"
      ],
      [
        "finals_oral",
        "Vận mẫu đơn & kép (20 âm)"
      ],
      [
        "finals_nasal",
        "Vận mẫu mũi (16 âm)"
      ],
      [
        "tones",
        "Thanh điệu & Biến điệu (6 thẻ)"
      ],
      [
        "minimal",
        "🎧 Phân biệt cặp âm Pinyin"
      ]
    ],
    "phonemes": [
      {
        "sym": "b",
        "group": "initials",
        "tag": "Thanh mẫu hai môi",
        "word": "爸爸",
        "ipa": "bàba · /p/",
        "vi": "bố, ba",
        "examples": [
          "杯子 bēizi (cái cốc)",
          "包子 bāozi (bánh bao)",
          "本子 běnzi (quyển vở)"
        ],
        "mouthVi": "Khép nhẹ hai môi rồi mở nhanh cho luồng hơi thoát tự nhiên, KHÔNG bật hơi mạnh và dây thanh không rung (gần giống chữ \"p\" nhẹ không bật hơi).",
        "tipVi": "Người Việt hay đọc thành chữ \"b\" rung họng (như \"bò\"); hãy đọc mềm, gọn như chữ \"p\" nhẹ đầu môi."
      },
      {
        "sym": "p",
        "group": "initials",
        "tag": "Hai môi bật hơi",
        "word": "朋友",
        "ipa": "péngyou · /pʰ/",
        "vi": "bạn bè",
        "examples": [
          "苹果 píngguǒ (quả táo)",
          "跑步 pǎobù (chạy bộ)",
          "便宜 piányi (rẻ)"
        ],
        "mouthVi": "Mím hai môi tích nén hơi rồi bật mạnh luồng gió ra ngoài (/pʰ/), đặt tờ giấy mỏng trước miệng phải thấy giấy bay mạnh.",
        "tipVi": "Lỗi phổ biến là bật hơi quá yếu khiến người bản xứ nghe nhầm \"p\" (怕 pà - sợ) thành \"b\" (爸 bà - bố)."
      },
      {
        "sym": "m",
        "group": "initials",
        "tag": "Âm mũi hai môi",
        "word": "妈妈",
        "ipa": "māma · /m/",
        "vi": "mẹ, má",
        "examples": [
          "明天 míngtiān (ngày mai)",
          "米饭 mǐfàn (cơm trắng)",
          "猫 māo (con mèo)"
        ],
        "mouthVi": "Khép hai môi, hạ ngạc mềm cho luồng âm rung êm qua khoang mũi giống phụ âm \"m\" tiếng Việt.",
        "tipVi": "Giữ âm mũi rõ và đều nhịp khi ghép với thanh 1 hoặc thanh 3, không nuốt âm đầu."
      },
      {
        "sym": "f",
        "group": "initials",
        "tag": "Âm môi – răng",
        "word": "飞机",
        "ipa": "fēijī · /f/",
        "vi": "máy bay",
        "examples": [
          "房间 fángjiān (căn phòng)",
          "方法 fāngfǎ (phương pháp)",
          "服务 fúwù (dịch vụ)"
        ],
        "mouthVi": "Hàm răng cửa trên chạm nhẹ mặt trong môi dưới, thổi luồng hơi xát đều qua khe răng – môi giống chữ \"ph\" tiếng Việt.",
        "tipVi": "Không mím chặt hai môi; khi ghép với \"o\" (fo) đọc tròn môi nhẹ như \"phuô\"."
      },
      {
        "sym": "d",
        "group": "initials",
        "tag": "Đầu lưỡi không bật hơi",
        "word": "大学",
        "ipa": "dàxué · /t/",
        "vi": "đại học",
        "examples": [
          "地图 dìtú (bản đồ)",
          "电话 diànhuà (điện thoại)",
          "弟弟 dìdi (em trai)"
        ],
        "mouthVi": "Đầu lưỡi chạm mặt sau nướu răng cửa trên rồi hạ nhanh, KHÔNG bật hơi — âm nghe giống chữ \"t\" tiếng Việt hoàn toàn!",
        "tipVi": "Tuyệt đối KHÔNG đọc \"d\" Pinyin thành chữ \"đ\" hay \"d/gi\" tiếng Việt (大 dà đọc là \"ta\", không đọc \"đa\")."
      },
      {
        "sym": "t",
        "group": "initials",
        "tag": "Đầu lưỡi bật hơi",
        "word": "天气",
        "ipa": "tiānqì · /tʰ/",
        "vi": "thời tiết",
        "examples": [
          "太阳 tàiyáng (Mặt Trời)",
          "同学 tóngxué (bạn học)",
          "特别 tèbié (đặc biệt)"
        ],
        "mouthVi": "Đầu lưỡi chạm nướu trên nén hơi rồi bật luồng hơi mạnh ra ngoài (/tʰ/), gần giống chữ \"th\" tiếng Việt nhưng bật gió dứt khoát hơn.",
        "tipVi": "Luôn bật hơi rõ hơn chữ \"th\" tiếng Việt một bậc để phân biệt dứt điểm với thanh mẫu \"d\" (他 tā vs 搭 dā)."
      },
      {
        "sym": "n",
        "group": "initials",
        "tag": "Âm mũi đầu lưỡi",
        "word": "你好",
        "ipa": "nǐhǎo · /n/",
        "vi": "xin chào",
        "examples": [
          "牛奶 niúnǎi (sữa bò)",
          "努力 nǔlì (nỗ lực)",
          "南方 nánfāng (phương nam)"
        ],
        "mouthVi": "Đầu lưỡi áp sát nướu răng trên, đẩy luồng âm rung qua khoang mũi giống chữ \"n\" chuẩn tiếng Việt.",
        "tipVi": "Người vùng đồng bằng Bắc Bộ cần chú ý tách bạch rõ âm mũi \"n\" (男 nán - nam) với âm biên \"l\" (蓝 lán - màu lam)."
      },
      {
        "sym": "l",
        "group": "initials",
        "tag": "Âm biên đầu lưỡi",
        "word": "老师",
        "ipa": "lǎoshī · /l/",
        "vi": "giáo viên",
        "examples": [
          "旅游 lǚyóu (du lịch)",
          "礼物 lǐwù (món quà)",
          "快乐 kuàilè (vui vẻ)"
        ],
        "mouthVi": "Đầu lưỡi chạm nhẹ điểm giữa nướu trên để luồng hơi thoát tự do qua hai bên rìa lưỡi, không lên mũi.",
        "tipVi": "Khi ghép với ü (lǚ 旅, lǜ 绿), giữ nguyên dấu hai chấm trên chữ ü và chu tròn môi đọc \"luy\" tròn."
      },
      {
        "sym": "g",
        "group": "initials",
        "tag": "Cuống lưỡi không bật hơi",
        "word": "哥哥",
        "ipa": "gēge · /k/",
        "vi": "anh trai",
        "examples": [
          "工作 gōngzuò (công việc)",
          "国家 guójiā (quốc gia)",
          "高兴 gāoxìng (vui mừng)"
        ],
        "mouthVi": "Cuống lưỡi nâng chạm ngạc mềm rồi buông gọn không bật hơi, phát âm giống chữ \"c/k\" tiếng Việt.",
        "tipVi": "Đừng đọc \"g\" Pinyin thành âm xát gồ ghề như chữ \"g/gh\" tiếng Việt (哥 gē đọc gọn như \"cưa\", không đọc \"gưa\")."
      },
      {
        "sym": "k",
        "group": "initials",
        "tag": "Cuống lưỡi bật hơi",
        "word": "咖啡",
        "ipa": "kāfēi · /kʰ/",
        "vi": "cà phê",
        "examples": [
          "开始 kāishǐ (bắt đầu)",
          "考试 kǎoshì (kỳ thi)",
          "快乐 kuàilè (hạnh phúc)"
        ],
        "mouthVi": "Cuống lưỡi chạm ngạc mềm nén hơi rồi bật mạnh luồng gió từ cuống họng ra ngoài (/kʰ/).",
        "tipVi": "Khác chữ \"kh\" tiếng Việt ở chỗ: \"k\" Pinyin là âm TẮC BẬT HƠI (chặn kín rồi bật gió), không xát khàn kéo dài."
      },
      {
        "sym": "h",
        "group": "initials",
        "tag": "Xát cuống lưỡi",
        "word": "喝茶",
        "ipa": "hēchá · /x/",
        "vi": "uống trà",
        "examples": [
          "汉语 Hànyǔ (tiếng Hán)",
          "回答 huídá (trả lời)",
          "环境 huánjìng (môi trường)"
        ],
        "mouthVi": "Cuống lưỡi nâng gần ngạc mềm tạo khe hẹp cho hơi ma xát nhẹ ra ngoài (/x/), nằm giữa chữ \"h\" và chữ \"kh\" nhẹ.",
        "tipVi": "Đọc dày hơn chữ \"h\" tiếng Việt một chút nhưng êm hơn chữ \"kh\", không gằn rát cổ họng."
      },
      {
        "sym": "j",
        "group": "initials",
        "tag": "Mặt lưỡi không bật hơi",
        "word": "家",
        "ipa": "jiā · /tɕ/",
        "vi": "nhà, gia đình",
        "examples": [
          "今天 jīntiān (hôm nay)",
          "机场 jīchǎng (sân bay)",
          "经验 jīngyàn (kinh nghiệm)"
        ],
        "mouthVi": "Đầu lưỡi hạ chạm mặt sau răng cửa dưới, mặt lưỡi nâng phẳng sát vòm cứng phát âm êm không bật hơi (gần \"ch\" nhẹ mặt lưỡi).",
        "tipVi": "Nhớ quy tắc vàng: sau j, q, x chữ \"u\" LUÔN LÀ âm tròn môi \"ü\" đã lược bỏ 2 chấm (居 jū đọc tròn môi \"chuy\", không đọc \"chu\")!"
      },
      {
        "sym": "q",
        "group": "initials",
        "tag": "Mặt lưỡi bật hơi",
        "word": "请",
        "ipa": "qǐng · /tɕʰ/",
        "vi": "mời, xin",
        "examples": [
          "起床 qǐchuáng (thức dậy)",
          "秋天 qiūtiān (mùa thu)",
          "清楚 qīngchu (rõ ràng)"
        ],
        "mouthVi": "Giữ nguyên vị trí mặt lưỡi sát vòm cứng của âm \"j\" (đầu lưỡi tì răng dưới), nhưng BẬT MẠNH luồng hơi qua khe mặt lưỡi (/tɕʰ/).",
        "tipVi": "Tuyệt đối không đọc \"q\" thành \"qu/ku\" như tiếng Anh/Việt — 去 qù đọc bật hơi mặt lưỡi tròn môi, không đọc \"khu\"!"
      },
      {
        "sym": "x",
        "group": "initials",
        "tag": "Mặt lưỡi xát êm",
        "word": "谢谢",
        "ipa": "xièxie · /ɕ/",
        "vi": "cảm ơn",
        "examples": [
          "学习 xuéxí (học tập)",
          "希望 xīwàng (hy vọng)",
          "西瓜 xīguā (dưa hấu)"
        ],
        "mouthVi": "Đầu lưỡi hạ sau răng dưới, mặt lưỡi nâng gần vòm cứng cho luồng hơi xì êm, thanh mảnh (/ɕ/).",
        "tipVi": "Âm \"x\" mượt và phẳng môi hơn \"sh\"; khi đọc 学 xué nhớ chu tròn môi vì u sau x chính là vận mẫu ü!"
      },
      {
        "sym": "zh",
        "group": "initials",
        "tag": "Uốn lưỡi không bật hơi",
        "word": "中国",
        "ipa": "Zhōngguó · /ʈʂ/",
        "vi": "Trung Quốc",
        "examples": [
          "知道 zhīdào (biết)",
          "准备 zhǔnbèi (chuẩn bị)",
          "周末 zhōumò (cuối tuần)"
        ],
        "mouthVi": "Uốn cong đầu lưỡi ngược lên chạm ngạc cứng phía trên, phát âm tắc – xát trầm chắc, KHÔNG bật hơi (gần chữ \"tr\" Bắc Bộ).",
        "tipVi": "Khi đi với chữ \"i\" (知 zhī), giữ nguyên đầu lưỡi uốn cong đọc âm \"ư\" đầu lưỡi, tuyệt đối không đọc thành \"tri/chi\"!"
      },
      {
        "sym": "ch",
        "group": "initials",
        "tag": "Uốn lưỡi bật hơi",
        "word": "吃饭",
        "ipa": "chīfàn · /ʈʂʰ/",
        "vi": "ăn cơm",
        "examples": [
          "城市 chéngshì (thành phố)",
          "超市 chāoshì (siêu thị)",
          "成功 chénggōng (thành công)"
        ],
        "mouthVi": "Uốn cong đầu lưỡi chạm ngạc cứng giống hệt \"zh\", nhưng tống mạnh luồng hơi bật ra dứt khoát (/ʈʂʰ/).",
        "tipVi": "Phân biệt rõ \"ch\" (uốn cong lưỡi + bật hơi mạnh: 吃 chī) với \"q\" (hạ đầu lưỡi sau răng dưới: 七 qī)."
      },
      {
        "sym": "sh",
        "group": "initials",
        "tag": "Uốn lưỡi xát",
        "word": "老师",
        "ipa": "lǎoshī · /ʂ/",
        "vi": "thầy cô giáo",
        "examples": [
          "时间 shíjiān (thời gian)",
          "世界 shìjiè (thế giới)",
          "舒服 shūfu (thoải mái)"
        ],
        "mouthVi": "Đầu lưỡi uốn cong nâng gần ngạc cứng (không chạm kín), thổi luồng hơi xát trầm ấm qua khe cong lưỡi (/ʂ/, gần chữ \"s\" nặng).",
        "tipVi": "Không để thẳng lưỡi biến thành âm \"s\" (十 shí = số 10 uốn lưỡi vs 四 sì = số 4 thẳng lưỡi)."
      },
      {
        "sym": "r",
        "group": "initials",
        "tag": "Uốn lưỡi hữu thanh",
        "word": "日本",
        "ipa": "Rìběn · /ʐ/",
        "vi": "Nhật Bản",
        "examples": [
          "容易 róngyì (dễ dàng)",
          "热情 rèqíng (nhiệt tình)",
          "如果 rúguǒ (nếu như)"
        ],
        "mouthVi": "Giữ vị trí đầu lưỡi uốn cong của \"sh\" nhưng làm RUNG dây thanh quản êm nhẹ, KHÔNG rung bật đầu lưỡi r-r-r như tiếng Ý/Việt.",
        "tipVi": "Tránh đọc thành chữ \"d/gi\" hoặc rung lưỡi quá mạnh; giữ đầu lưỡi cong nhẹ và ngân êm trong khoang miệng."
      },
      {
        "sym": "z",
        "group": "initials",
        "tag": "Đầu lưỡi thẳng không bật hơi",
        "word": "早上",
        "ipa": "zǎoshang · /ts/",
        "vi": "buổi sáng",
        "examples": [
          "自己 zìjǐ (bản thân)",
          "昨天 zuótiān (hôm qua)",
          "字典 zìdiǎn (từ điển)"
        ],
        "mouthVi": "Đầu lưỡi đặt THẲNG chạm mặt sau răng cửa trên rồi lùi nhẹ tạo khe xát ngắn /ts/, KHÔNG bật hơi.",
        "tipVi": "Khi ghép với \"i\" (字 zì), đọc âm \"ư\" rít nhẹ ở đầu răng (\"tzư\"), tuyệt đối không đọc thành \"zi/gi\" tiếng Việt!"
      },
      {
        "sym": "c",
        "group": "initials",
        "tag": "Đầu lưỡi thẳng bật hơi",
        "word": "菜",
        "ipa": "cài · /tsʰ/",
        "vi": "món ăn, rau",
        "examples": [
          "聪明 cōngming (thông minh)",
          "参加 cānjiā (tham gia)",
          "餐厅 cāntīng (nhà hàng)"
        ],
        "mouthVi": "Đầu lưỡi đặt thẳng sau răng cửa giống hệt \"z\", sau đó BẬT LUỒNG HƠI MẠNH xì sắc qua kẽ răng (/tsʰ/).",
        "tipVi": "Người Việt rất dễ đọc \"c\" Pinyin thành chữ \"c/k\" (như \"cá\") — hãy nhớ \"c\" Pinyin luôn là âm đầu lưỡi bật hơi /tsʰ/!"
      },
      {
        "sym": "s",
        "group": "initials",
        "tag": "Đầu lưỡi thẳng xát",
        "word": "四",
        "ipa": "sì · /s/",
        "vi": "số bốn",
        "examples": [
          "司机 sījī (tài xế)",
          "速度 sùdù (tốc độ)",
          "思想 sīxiǎng (tư tưởng)"
        ],
        "mouthVi": "Đầu lưỡi thẳng tiến sát mặt sau răng cửa, hai hàm răng khép gần nhau cho hơi xì mảnh thẳng ra ngoài (/s/).",
        "tipVi": "Khi đọc 四 sì hay 思 sī, giữ răng khép nhẹ ngân âm \"ư\" đầu lưỡi, không kéo miệng đọc thành \"xi\"."
      },
      {
        "sym": "y",
        "group": "initials",
        "tag": "Bán nguyên âm mặt lưỡi",
        "word": "衣服",
        "ipa": "yīfu · /j/",
        "vi": "quần áo",
        "examples": [
          "医生 yīshēng (bác sĩ)",
          "音乐 yīnyuè (âm nhạc)",
          "月亮 yuèliang (Mặt Trăng)"
        ],
        "mouthVi": "Là chữ viết đứng đầu âm tiết của vận mẫu \"i\" hoặc \"ü\": khi đứng trước u (yu, yue, yuan, yun) luôn đọc tròn môi /ɥ/!",
        "tipVi": "Ghi nhớ: 鱼 yú, 月 yuè, 远 yuǎn đều là âm ü tròn môi (viết y thì bỏ 2 chấm trên ü), đừng đọc thành \"du\"!"
      },
      {
        "sym": "w",
        "group": "initials",
        "tag": "Bán nguyên âm tròn môi",
        "word": "我们",
        "ipa": "wǒmen · /w/",
        "vi": "chúng tôi",
        "examples": [
          "文化 wénhuà (văn hóa)",
          "问题 wèntí (vấn đề)",
          "晚饭 wǎnfàn (bữa tối)"
        ],
        "mouthVi": "Chu tròn hai môi về phía trước rồi mở mượt sang nguyên âm sau (/w/), là dạng đứng đầu âm tiết của vận mẫu \"u\".",
        "tipVi": "Đọc bằng hai môi tròn tự nhiên như \"u-ô / u-ân\", không cắn răng vào môi dưới thành chữ \"v\" tiếng Việt."
      },
      {
        "sym": "a",
        "group": "finals_oral",
        "tag": "Vận mẫu đơn mở",
        "word": "妈妈",
        "ipa": "māma · /a/",
        "vi": "mẹ",
        "examples": [
          "大家 dàjiā (mọi người)",
          "茶 chá (trà)",
          "发 fā (phát, gửi)"
        ],
        "mouthVi": "Mở rộng khoang miệng tự nhiên, lưỡi hạ thấp ở giữa, âm vang sáng và đầy đặn giống nguyên âm \"a\" tiếng Việt.",
        "tipVi": "Giữ khẩu hình mở ổn định suốt độ dài thanh điệu, không khép miệng sớm."
      },
      {
        "sym": "o",
        "group": "finals_oral",
        "tag": "Vận mẫu đơn tròn môi",
        "word": "我",
        "ipa": "wǒ · /uɔ/",
        "vi": "tôi",
        "examples": [
          "婆婆 pópo (mẹ chồng/bà)",
          "磨 mó (mài, xay)",
          "播 bō (phát sóng)"
        ],
        "mouthVi": "Khi đi sau b, p, m, f hoặc w (bo, po, mo, fo, wo), môi tròn lướt nhẹ từ \"u\" ngắn sang \"ô\" mở (/uɔ/, nghe gần \"uô\").",
        "tipVi": "Đừng đọc \"bō\" thành \"bo\" dẹt như tiếng Việt; hãy hơi lướt tròn môi thành \"puô\" rất mượt."
      },
      {
        "sym": "e",
        "group": "finals_oral",
        "tag": "Vận mẫu đơn lưng lưỡi",
        "word": "喝",
        "ipa": "hē · /ɤ/",
        "vi": "uống",
        "examples": [
          "哥哥 gēge (anh trai)",
          "车 chē (xe cộ)",
          "快乐 kuàilè (vui vẻ)"
        ],
        "mouthVi": "Miệng mở vừa, hai khóe môi hơi kéo ngang, lưng lưỡi nâng nhẹ về sau phát âm pha giữa \"ơ\" và \"ưa\" (/ɤ/).",
        "tipVi": "Không đọc \"e\" đứng một mình thành chữ \"e\" tiếng Việt! Chữ \"e\" Pinyin độc lập luôn đọc là \"ơ / ưa\" (喝 hē = hưa)."
      },
      {
        "sym": "i",
        "group": "finals_oral",
        "tag": "Vận mẫu đơn hẹp trước",
        "word": "衣服",
        "ipa": "yīfu · /i/ · /ʅ/",
        "vi": "quần áo",
        "examples": [
          "米饭 mǐfàn (cơm)",
          "知道 zhīdào (biết)",
          "自己 zìjǐ (bản thân)"
        ],
        "mouthVi": "Sau b, p, m, d, t, n, l, j, q, x đọc là /i/ rõ nét. Riêng sau 7 âm zh, ch, sh, r và z, c, s thì đọc thành âm \"ư\" đầu lưỡi!",
        "tipVi": "Phân biệt 2 trường hợp của chữ \"i\": 七 qī đọc là \"chi\" (bật hơi), còn 吃 chī và 字 zì đều có nguyên âm nghe như \"ư\"!"
      },
      {
        "sym": "u",
        "group": "finals_oral",
        "tag": "Vận mẫu đơn tròn sau",
        "word": "书",
        "ipa": "shū · /u/",
        "vi": "quyển sách",
        "examples": [
          "路 lù (con đường)",
          "下午 xiàwǔ (buổi chiều)",
          "服务 fúwù (phục vụ)"
        ],
        "mouthVi": "Lưỡi lùi về phía sau, hai môi chu tròn nhỏ hướng ra trước phát âm /u/ trầm tròn.",
        "tipVi": "Nhắc lại ngoại lệ chính tả: chữ \"u\" đứng sau j, q, x, y thực chất là âm \"ü\" tròn môi trước, không phải /u/ sau!"
      },
      {
        "sym": "ü",
        "group": "finals_oral",
        "tag": "Vận mẫu tròn môi trước",
        "word": "旅游",
        "ipa": "lǚyóu · /y/",
        "vi": "du lịch",
        "examples": [
          "女 nǚ (nữ giới)",
          "绿色 lǜsè (màu xanh lá)",
          "鱼 yú (con cá)"
        ],
        "mouthVi": "Đặt lưỡi nâng cao sát vòm trước như đang nói chữ \"i\", đồng thời CHU TRÒN NHỎ HAI MÔI cố định như đang huýt sáo (/y/).",
        "tipVi": "Tuyệt đối không mở loe môi ở cuối âm thành \"uy\" tiếng Việt — môi phải giữ nguyên độ chúm tròn từ đầu tới cuối!"
      },
      {
        "sym": "ai",
        "group": "finals_oral",
        "tag": "Vận mẫu kép",
        "word": "爱",
        "ipa": "ài · /aɪ/",
        "vi": "yêu, thích",
        "examples": [
          "买菜 mǎicài (mua thức ăn)",
          "白色 báisè (màu trắng)",
          "海边 hǎibiān (bờ biển)"
        ],
        "mouthVi": "Bắt đầu bằng âm \"a\" mở sáng, sau đó lướt nhẹ và nhanh lên vị trí chữ \"i\" (/aɪ/).",
        "tipVi": "Âm \"a\" chiếm lực chính, âm \"i\" ở cuối nhẹ và mềm, không gằn cứng."
      },
      {
        "sym": "ei",
        "group": "finals_oral",
        "tag": "Vận mẫu kép",
        "word": "杯子",
        "ipa": "bēizi · /eɪ/",
        "vi": "cái cốc",
        "examples": [
          "北京 Běijīng (Bắc Kinh)",
          "妹妹 mèimei (em gái)",
          "飞机 fēijī (máy bay)"
        ],
        "mouthVi": "Mở miệng nói âm \"ê\" rõ rồi lướt mượt lên \"i\" (/eɪ/), nghe giống vần \"ây\" thanh thoát.",
        "tipVi": "Đọc gần giống \"ây\" (Běijīng → Pẩy-ching), đừng đọc thành \"ê-i\" tách rời 2 tiếng."
      },
      {
        "sym": "ui",
        "group": "finals_oral",
        "tag": "Vận mẫu kép (-uei)",
        "word": "水",
        "ipa": "shuǐ · /weɪ/",
        "vi": "nước",
        "examples": [
          "回答 huídá (trả lời)",
          "贵 guì (đắt, quý)",
          "对不起 duìbuqǐ (xin lỗi)"
        ],
        "mouthVi": "Là dạng viết tắt của \"u + ei\": chu tròn môi \"u\" rồi lướt qua \"ê\" tới \"i\" (/weɪ/, nghe như \"uây\").",
        "tipVi": "Ở thanh 3 và thanh 4 (水 shuǐ, 会 huì), âm \"ê\" ở giữa hiện ra rất rõ (\"shuẩy\", \"khuây\"), không đọc ngắn như \"xui\"!"
      },
      {
        "sym": "ao",
        "group": "finals_oral",
        "tag": "Vận mẫu kép",
        "word": "好",
        "ipa": "hǎo · /aʊ/",
        "vi": "tốt, khỏe",
        "examples": [
          "早上 zǎoshang (buổi sáng)",
          "老师 lǎoshī (thầy cô)",
          "感冒 gǎnmào (cảm cúm)"
        ],
        "mouthVi": "Mở rộng miệng đọc âm \"a\" hơi lùi sau rồi thu tròn môi dần về hướng \"u/ô\" (/aʊ/).",
        "tipVi": "Giữ âm \"a\" vang rộng trước khi khép tròn môi để âm đầy đặn chuẩn giọng Bắc Kinh."
      },
      {
        "sym": "ou",
        "group": "finals_oral",
        "tag": "Vận mẫu kép",
        "word": "走",
        "ipa": "zǒu · /oʊ/",
        "vi": "đi bộ, rời đi",
        "examples": [
          "口语 kǒuyǔ (khẩu ngữ)",
          "周末 zhōumò (cuối tuần)",
          "欧洲 Ōuzhōu (châu Âu)"
        ],
        "mouthVi": "Bắt đầu từ âm \"ô\" mở vừa rồi thu tròn môi khép nhẹ lên \"u\" (/oʊ/, gần giống vần \"âu\").",
        "tipVi": "Đừng đọc \"zǒu\" thành \"zổ\" thiếu đuôi u — hãy khép tròn môi ở cuối âm thành \"tzẩu\"."
      },
      {
        "sym": "iu",
        "group": "finals_oral",
        "tag": "Vận mẫu kép (-iou)",
        "word": "九",
        "ipa": "jiǔ · /joʊ/",
        "vi": "số chín",
        "examples": [
          "牛奶 niúnǎi (sữa bò)",
          "休息 xiūxi (nghỉ ngơi)",
          "秋天 qiūtiān (mùa thu)"
        ],
        "mouthVi": "Là dạng viết tắt của \"i + ou\": bắt đầu từ \"i\", lướt qua âm \"ô/ơ\" ở giữa rồi tròn môi kết ở \"u\" (/joʊ/, nghe như \"iâu\").",
        "tipVi": "Với thanh 3 và 4 (九 jiǔ, 六 liù), phải nghe rõ âm đệm \"ô\" ở giữa (\"chiẩu\", \"liâu\"), đừng đọc cụt thành \"chiu\"!"
      },
      {
        "sym": "ie",
        "group": "finals_oral",
        "tag": "Vận mẫu kép",
        "word": "谢谢",
        "ipa": "xièxie · /jɛ/",
        "vi": "cảm ơn",
        "examples": [
          "姐姐 jiějie (chị gái)",
          "写字 xiězì (viết chữ)",
          "地铁 dìtiě (tàu điện ngầm)"
        ],
        "mouthVi": "Lướt nhanh từ âm \"i\" sang nguyên âm \"e\" mở (/jɛ/, nghe như \"i-e\" liền 1 hơi).",
        "tipVi": "Ở trong vần \"ie\", chữ \"e\" đọc là \"e/ê\" sáng chứ KHÔNG đọc là \"ơ/ưa\" như khi đứng một mình!"
      },
      {
        "sym": "üe",
        "group": "finals_oral",
        "tag": "Vận mẫu kép tròn môi",
        "word": "学习",
        "ipa": "xuéxí · /ɥɛ/",
        "vi": "học tập",
        "examples": [
          "月亮 yuèliang (Mặt Trăng)",
          "觉得 juéde (cảm thấy)",
          "决定 juédìng (quyết định)"
        ],
        "mouthVi": "Chu tròn môi đọc âm \"ü\" (/y/) rồi mở nhẹ môi sang âm \"e\" (/ɥɛ/, gần như \"uyê\" gọn 1 âm tiết).",
        "tipVi": "Khi đi sau j, q, x, y được viết là \"ue\" (xué, jué, què, yuè) nhưng BẮT BUỘC vẫn phải đọc tròn môi là \"ü + e\"!"
      },
      {
        "sym": "er",
        "group": "finals_oral",
        "tag": "Vận mẫu cuốn lưỡi",
        "word": "儿子",
        "ipa": "érzi · /ɑɻ/",
        "vi": "con trai",
        "examples": [
          "耳朵 ěrduo (đôi tai)",
          "二 èr (số hai)",
          "一会儿 yíhuìr (một lát)"
        ],
        "mouthVi": "Mở miệng phát âm \"ơ/a\" đồng thời CUỐN CONG ĐẦU LƯỠI lên phía vòm miệng mà không chạm vào đâu (/ɑɻ/).",
        "tipVi": "Âm đặc sản phương Bắc (nhi hóa 儿): cuốn lưỡi ngay trong lúc ngân nguyên âm chứ không tách thành 2 âm."
      },
      {
        "sym": "ia",
        "group": "finals_oral",
        "tag": "Vận mẫu kép mở",
        "word": "家",
        "ipa": "jiā · /ja/",
        "vi": "gia đình, nhà",
        "examples": [
          "夏天 xiàtiān (mùa hè)",
          "价格 jiàgé (giá cả)",
          "亚洲 Yàzhōu (châu Á)"
        ],
        "mouthVi": "Lướt cực nhanh từ âm đệm \"i\" mở rộng thẳng sang nguyên âm chính \"a\" (/ja/).",
        "tipVi": "Khi đứng đầu âm tiết không có thanh mẫu thì viết thành \"ya\" (亚洲 Yàzhōu)."
      },
      {
        "sym": "ua",
        "group": "finals_oral",
        "tag": "Vận mẫu kép đệm u",
        "word": "花",
        "ipa": "huā · /wa/",
        "vi": "bông hoa",
        "examples": [
          "西瓜 xīguā (dưa hấu)",
          "说话 shuōhuà (nói chuyện)",
          "文化 wénhuà (văn hóa)"
        ],
        "mouthVi": "Chu tròn môi ở âm đệm \"u\" rồi mở bừng khẩu hình sang âm chính \"a\" (/wa/, giống vần \"oa\").",
        "tipVi": "Mở rộng miệng rõ ở nửa sau để không bị lẫn với vận mẫu \"uo\"."
      },
      {
        "sym": "uo",
        "group": "finals_oral",
        "tag": "Vận mẫu kép tròn sau",
        "word": "中国",
        "ipa": "Zhōngguó · /wɔ/",
        "vi": "Trung Quốc",
        "examples": [
          "桌子 zhuōzi (cái bàn)",
          "昨天 zuótiān (hôm qua)",
          "水果 shuǐguǒ (hoa quả)"
        ],
        "mouthVi": "Bắt đầu bằng môi tròn hẹp \"u\" rồi hạ hàm nhẹ sang âm \"ô/o\" tròn (/wɔ/, giống vần \"uô\").",
        "tipVi": "Khi không có thanh mẫu đứng trước thì viết là \"wo\" (我 wǒ)."
      },
      {
        "sym": "iao",
        "group": "finals_oral",
        "tag": "Vận mẫu ba âm",
        "word": "小",
        "ipa": "xiǎo · /jaʊ/",
        "vi": "nhỏ bé",
        "examples": [
          "漂亮 piàoliang (xinh đẹp)",
          "手表 shǒubiǎo (đồng hồ đeo tay)",
          "面条 miàntiáo (mì sợi)"
        ],
        "mouthVi": "Lướt mềm từ \"i\" mở rộng qua \"a\" rồi khép tròn môi ở \"u/o\" cuối (/jaʊ/, giống vần \"iêu / eo\" sáng).",
        "tipVi": "Giữ nguyên âm \"a\" ở giữa rõ nét để không bị bẹt thành \"iu\"."
      },
      {
        "sym": "uai",
        "group": "finals_oral",
        "tag": "Vận mẫu ba âm",
        "word": "快",
        "ipa": "kuài · /waɪ/",
        "vi": "nhanh",
        "examples": [
          "快乐 kuàilè (vui vẻ)",
          "奇怪 qíguài (kỳ lạ)",
          "外语 wàiyǔ (ngoại ngữ)"
        ],
        "mouthVi": "Tròn môi ở âm đệm \"u\", mở rộng sang \"a\" rồi nâng lưỡi kết nhẹ ở \"i\" (/waɪ/, giống vần \"oai\").",
        "tipVi": "Khi đứng đầu âm tiết không có phụ âm đầu thì viết là \"wai\" (外语 wàiyǔ)."
      },
      {
        "sym": "an",
        "group": "finals_nasal",
        "tag": "Mũi trước (-n)",
        "word": "安",
        "ipa": "ān · /an/",
        "vi": "bình an",
        "examples": [
          "面包 miànbāo (bánh mì)",
          "汉字 Hànzì (chữ Hán)",
          "简单 jiǎndān (đơn giản)"
        ],
        "mouthVi": "Mở miệng đọc \"a\" sáng phía trước, kết thúc bằng cách đưa ĐẦU LƯỠI chạm sát nướu răng trên cho hơi ngân mũi /n/.",
        "tipVi": "Kết thúc đầu lưỡi chạm nướu rõ ràng để tách biệt dứt khoát với vận mẫu mũi sau \"ang\" (安 ān vs 昂 áng)."
      },
      {
        "sym": "en",
        "group": "finals_nasal",
        "tag": "Mũi trước (-n)",
        "word": "门",
        "ipa": "mén · /ən/",
        "vi": "cánh cửa",
        "examples": [
          "我们 wǒmen (chúng ta)",
          "本子 běnzi (quyển vở)",
          "认真 rènzhēn (chăm chỉ)"
        ],
        "mouthVi": "Phát âm nguyên âm trung tâm \"ơ\" ngắn (/ə/) rồi nâng đầu lưỡi chạm nướu trên đóng âm mũi /n/ (giống vần \"ân\").",
        "tipVi": "Đừng đọc thành \"en\" tiếng Việt — 门 mén luôn đọc là \"mấn\", 很 hěn đọc là \"khẩn\"!"
      },
      {
        "sym": "in",
        "group": "finals_nasal",
        "tag": "Mũi trước (-n)",
        "word": "心",
        "ipa": "xīn · /in/",
        "vi": "trái tim, tấm lòng",
        "examples": [
          "今天 jīntiān (hôm nay)",
          "音乐 yīnyuè (âm nhạc)",
          "附近 fùjìn (gần đây)"
        ],
        "mouthVi": "Giữ nguyên âm \"i\" cao sáng, sau đó đặt đầu lưỡi chạm nướu răng trên ngân mũi gọn (/in/).",
        "tipVi": "Không lùi cuống lưỡi thành \"ing\"; giữ đầu lưỡi ở sát nướu trước."
      },
      {
        "sym": "un",
        "group": "finals_nasal",
        "tag": "Mũi trước (-uen)",
        "word": "春天",
        "ipa": "chūntiān · /wən/",
        "vi": "mùa xuân",
        "examples": [
          "问题 wèntí (câu hỏi)",
          "准备 zhǔnbèi (chuẩn bị)",
          "困难 kùnnan (khó khăn)"
        ],
        "mouthVi": "Là dạng viết tắt của \"u + en\": tròn môi \"u\" lướt nhẹ qua \"ơ\" rồi đóng đầu lưỡi /n/ (/wən/, giống vần \"uân\").",
        "tipVi": "Khi đi với thanh 3/4 (准 zhǔn, 困 kùn), âm \"ơ\" ở giữa nghe rất rõ (\"truẩn\", \"khuân\"), khác hẳn chữ \"un\" tiếng Việt."
      },
      {
        "sym": "ün",
        "group": "finals_nasal",
        "tag": "Mũi trước tròn môi",
        "word": "云",
        "ipa": "yún · /yn/",
        "vi": "đám mây",
        "examples": [
          "运动 yùndòng (vận động)",
          "裙子 qúnzi (chân váy)",
          "军人 jūnrén (quân nhân)"
        ],
        "mouthVi": "Chu tròn môi giữ âm \"ü\" (/y/) rồi nâng đầu lưỡi chạm nướu trên kết thúc bằng âm mũi /n/ (gần vần \"uyn\" tròn môi).",
        "tipVi": "Lưu ý chính tả: đi sau j, q, x, y luôn bỏ 2 chấm viết là \"un\" (军 jūn, 裙 qún, 云 yún) nhưng BẮT BUỘC đọc tròn môi ün!"
      },
      {
        "sym": "ian",
        "group": "finals_nasal",
        "tag": "Mũi trước đệm i",
        "word": "天",
        "ipa": "tiān · /jɛn/",
        "vi": "bầu trời, ngày",
        "examples": [
          "明天 míngtiān (ngày mai)",
          "见面 jiànmiàn (gặp mặt)",
          "便宜 piányi (rẻ)"
        ],
        "mouthVi": "Lướt từ \"i\" sang nguyên âm \"e\" mở rồi khép đầu lưỡi chạm nướu /n/ — trong tiếng Phổ thông đọc là /jɛn/ (nghe gần \"i-en\")!",
        "tipVi": "Cực kỳ quan trọng: \"ian\" trong tiếng Trung KHÔNG đọc là \"ian/iên\" mở rộng a, mà đọc hẹp hơn là /jɛn/ (天 tiān → thi-en)!"
      },
      {
        "sym": "uan",
        "group": "finals_nasal",
        "tag": "Mũi trước đệm u",
        "word": "喜欢",
        "ipa": "xǐhuan · /wan/",
        "vi": "thích",
        "examples": [
          "欢迎 huānyíng (hoan nghênh)",
          "餐厅馆 cānguǎn (quán ăn)",
          "习惯 xíguàn (thói quen)"
        ],
        "mouthVi": "Tròn môi âm đệm \"u\", mở sáng sang \"a\" rồi chạm đầu lưỡi vào nướu trên đóng âm mũi /n/ (/wan/, giống \"oan\").",
        "tipVi": "CHÚ Ý BẪY LỚN: Nếu đứng sau j, q, x, y (捐 juān, 全 quán, 选 xuǎn, 远 yuǎn) thì nó là vận mẫu \"üan\", KHÔNG phải \"uan\"!"
      },
      {
        "sym": "üan",
        "group": "finals_nasal",
        "tag": "Mũi trước đệm ü",
        "word": "远",
        "ipa": "yuǎn · /ɥɛn/",
        "vi": "xa xôi",
        "examples": [
          "选择 xuǎnzé (lựa chọn)",
          "安全 ānquán (an toàn)",
          "公园 gōngyuán (công viên)"
        ],
        "mouthVi": "Chu tròn môi đọc \"ü\", lướt sang nguyên âm \"e\" mở nhẹ rồi đóng đầu lưỡi /n/ (/ɥɛn/, gần như \"uyên\" tròn môi).",
        "tipVi": "Luôn xuất hiện dưới lớp áo chính tả \"juan, quan, xuan, yuan\" — hãy giữ môi chúm tròn ngay từ đầu âm!"
      },
      {
        "sym": "ang",
        "group": "finals_nasal",
        "tag": "Mũi sau (-ng)",
        "word": "帮忙",
        "ipa": "bāngmáng · /ɑŋ/",
        "vi": "giúp đỡ",
        "examples": [
          "地方 dìfang (địa phương)",
          "健康 jiànkāng (khỏe mạnh)",
          "汤 tāng (canh, súp)"
        ],
        "mouthVi": "Mở rộng khoang miệng sau đọc âm /ɑ/ sâu, hạ đầu lưỡi xuống và nâng cuống lưỡi chạm ngạc mềm ngân vang khoang mũi (/ɑŋ/).",
        "tipVi": "Tuyệt đối KHÔNG ngậm hai môi ở cuối âm như chữ \"-ang/-ong\" tiếng Việt; miệng vẫn mở thoáng khi kết thúc!"
      },
      {
        "sym": "eng",
        "group": "finals_nasal",
        "tag": "Mũi sau (-ng)",
        "word": "朋友",
        "ipa": "péngyou · /əŋ/",
        "vi": "bạn bè",
        "examples": [
          "成功 chénggōng (thành công)",
          "冷 lěng (lạnh)",
          "风 fēng (cơn gió)"
        ],
        "mouthVi": "Mở miệng vừa phát âm \"ơ\" (/ə/) rồi rút cuống lưỡi chạm ngạc mềm ngân vang mũi sau (/əŋ/, giống vần \"âng\" mở miệng).",
        "tipVi": "Riêng 风 fēng (f + eng) trong tiếng Phổ thông thường nghe hơi tròn nhẹ nhưng tuyệt đối không khép phồng hai má ở cuối."
      },
      {
        "sym": "ing",
        "group": "finals_nasal",
        "tag": "Mũi sau (-ng)",
        "word": "北京",
        "ipa": "Běijīng · /iŋ/",
        "vi": "Bắc Kinh",
        "examples": [
          "安静 ānjìng (yên tĩnh)",
          "电影 diànyǐng (điện ảnh)",
          "星期 xīngqī (tuần lễ)"
        ],
        "mouthVi": "Đọc nguyên âm \"i\" cao sáng, sau đó nâng cuống lưỡi mở vang khoang mũi sau /ŋ/ (khác hoàn toàn chữ \"-inh\" khép miệng tiếng Việt).",
        "tipVi": "Đừng bẹt lưỡi đọc \"Běijīng\" thành \"Bẩy-chinh\" tiếng Việt — hãy ngân vang sâu ở họng mũi sau /iŋ/!"
      },
      {
        "sym": "ong",
        "group": "finals_nasal",
        "tag": "Mũi sau tròn (-ng)",
        "word": "中国",
        "ipa": "Zhōngguó · /ʊŋ/",
        "vi": "Trung Quốc",
        "examples": [
          "工作 gōngzuò (công việc)",
          "冬天 dōngtiān (mùa đông)",
          "懂 dǒng (hiểu)"
        ],
        "mouthVi": "Tròn môi vừa phải đọc âm /ʊ/ (giữa u và ô) rồi ngân vang cuống lưỡi ở khoang mũi sau (/ʊŋ/).",
        "tipVi": "KHÔNG ngậm mím hai môi ở cuối âm như chữ \"ông/ung\" tiếng Việt! Hai môi phải giữ nguyên hình tròn hở khi ngân hết âm!"
      },
      {
        "sym": "iang",
        "group": "finals_nasal",
        "tag": "Mũi sau đệm i",
        "word": "想",
        "ipa": "xiǎng · /jɑŋ/",
        "vi": "nhớ, nghĩ, muốn",
        "examples": [
          "漂亮 piàoliang (đẹp)",
          "相信 xiāngxìn (tin tưởng)",
          "影响 yǐngxiǎng (ảnh hưởng)"
        ],
        "mouthVi": "Lướt nhanh từ \"i\" xuống âm \"a\" sâu rồi mở vang mũi sau /ŋ/ (/jɑŋ/).",
        "tipVi": "Miệng mở thoáng ở cuối âm để phân biệt rõ ràng với vận mẫu mũi trước \"ian\" (想 xiǎng vs 现 xiàn)."
      },
      {
        "sym": "uang",
        "group": "finals_nasal",
        "tag": "Mũi sau đệm u",
        "word": "黄色",
        "ipa": "huángsè · /wɑŋ/",
        "vi": "màu vàng",
        "examples": [
          "窗户 chuānghu (cửa sổ)",
          "情况 qíngkuàng (tình hình)",
          "希望 xīwàng (hy vọng)"
        ],
        "mouthVi": "Chu tròn môi ở \"u\", mở rộng sang \"a\" sâu rồi ngân vang khoang mũi sau /ŋ/ (/wɑŋ/, gần vần \"oang\" mở miệng).",
        "tipVi": "Khi không có phụ âm đầu thì viết là \"wang\" (希望 xīwàng, 忘记 wàngjì)."
      },
      {
        "sym": "iong",
        "group": "finals_nasal",
        "tag": "Mũi sau tròn trước",
        "word": "熊猫",
        "ipa": "xióngmāo · /jʊŋ/",
        "vi": "gấu trúc",
        "examples": [
          "兄弟 xiōngdì (anh em)",
          "勇敢 yǒnggǎn (dũng cảm)",
          "使用 shǐyòng (sử dụng)"
        ],
        "mouthVi": "Lướt từ âm mặt lưỡi tròn \"i/ü\" sang /ʊŋ/ vang sâu ở khoang mũi sau, môi giữ tròn hở không mím lại.",
        "tipVi": "Khi đứng độc lập không có thanh mẫu j, q, x thì viết là \"yong\" (使用 shǐyòng, 游泳 yóuyǒng)."
      },
      {
        "sym": "ueng",
        "group": "finals_nasal",
        "tag": "Mũi sau độc lập",
        "word": "老翁",
        "ipa": "lǎowēng · /wəŋ/",
        "vi": "ông lão",
        "examples": [
          "翁婿 wēngxù (bố vợ và con rể)",
          "渔翁 yúwēng (ngư ông)",
          "不倒翁 bùdǎowēng (lật đật)"
        ],
        "mouthVi": "Chỉ đứng độc lập viết dưới dạng \"weng\": chu tròn môi \"u/w\", mở sang \"ơ\" (/ə/) rồi ngân vang mũi sau /ŋ/.",
        "tipVi": "Vận mẫu này không bao giờ đứng sau thanh mẫu (khi ghép thanh mẫu thì dùng vận mẫu \"ong\" như 东 dōng, 同 tóng)."
      },
      {
        "sym": "Thanh 1 (ā)",
        "group": "tones",
        "tag": "Âm bình · 55",
        "word": "妈",
        "ipa": "mā (cao ngang 5→5)",
        "vi": "mẹ",
        "examples": [
          "高 gāo (cao)",
          "天 tiān (bầu trời)",
          "书 shū (sách)"
        ],
        "mouthVi": "Ngân cao, phẳng và đều đặn từ đầu đến cuối ở mức cao độ 5→5 (cao hơn thanh ngang tiếng Việt một bậc).",
        "tipVi": "Người Việt hay đọc Thanh 1 hơi thấp và chùng xuống cuối — hãy giữ giọng treo cao, sáng và thẳng tắp!"
      },
      {
        "sym": "Thanh 2 (á)",
        "group": "tones",
        "tag": "Dương bình · 35",
        "word": "麻",
        "ipa": "má (đi lên 3→5)",
        "vi": "cây gai, tê",
        "examples": [
          "茶 chá (trà)",
          "人 rén (con người)",
          "来 lái (đến)"
        ],
        "mouthVi": "Bắt đầu từ cao độ trung bình rồi kéo vút dứt khoát lên cao (3→5), giống ngữ điệu hỏi \"Hả?\" tự nhiên.",
        "tipVi": "Không võng giọng xuống thấp trước khi đi lên; kéo thẳng một đường chéo từ giữa lên đỉnh giọng."
      },
      {
        "sym": "Thanh 3 (ǎ)",
        "group": "tones",
        "tag": "Thượng thanh · 214",
        "word": "马",
        "ipa": "mǎ (trầm gãy 2→1→4)",
        "vi": "con ngựa",
        "examples": [
          "好 hǎo (tốt)",
          "水 shuǐ (nước)",
          "小 xiǎo (nhỏ)"
        ],
        "mouthVi": "Khi đứng một mình hoặc cuối câu: hạ giọng xuống thấp sát đáy (2→1) rồi mới lượn nhẹ lên (→4). Khi đứng trước thanh 1, 2, 4: chỉ đọc NỬA THANH 3 trầm thấp (2→1)!",
        "tipVi": "Trong giao tiếp thực tế 85% Thanh 3 đọc là \"bán thượng thanh\" (hạ trầm gọn như 老师 lǎoshī), đừng cố uốn vút lên giữa câu gây mệt giọng!"
      },
      {
        "sym": "Thanh 4 (à)",
        "group": "tones",
        "tag": "Khứ thanh · 51",
        "word": "骂",
        "ipa": "mà (rơi mạnh 5→1)",
        "vi": "mắng",
        "examples": [
          "大 dà (to lớn)",
          "去 qù (đi)",
          "看 kàn (xem, nhìn)"
        ],
        "mouthVi": "Bắt đầu từ đỉnh cao nhất (5) và chém dứt khoát rơi thẳng xuống đáy (1), ngắn gọn và mạnh mẽ.",
        "tipVi": "Đừng đọc Thanh 4 giống dấu huyền đều đều hay dấu nặng nghẹn cổ của tiếng Việt; phải bắt đầu từ tông CAO rồi rơi nhanh xuống!"
      },
      {
        "sym": "Thanh nhẹ",
        "group": "tones",
        "tag": "Khinh thanh · 0",
        "word": "妈妈",
        "ipa": "māma (nhẹ ngắn)",
        "vi": "mẹ (âm thứ 2 nhẹ)",
        "examples": [
          "谢谢 xièxie (cảm ơn)",
          "桌子 zhuōzi (cái bàn)",
          "漂亮 piàoliang (xinh đẹp)"
        ],
        "mouthVi": "Đọc cực ngắn, thả lỏng lực hơi, không nhấn trọng âm; cao độ tự động phụ thuộc vào thanh điệu đứng ngay trước nó.",
        "tipVi": "Trợ từ 的 de, 了 le, 吗 ma và âm lặp lại (爸爸 bàba, 哥哥 gēge) luôn lướt nhẹ để câu tiếng Trung có nhịp điệu tự nhiên."
      },
      {
        "sym": "Biến điệu",
        "group": "tones",
        "tag": "Quy tắc 3+3 · 不 · 一",
        "word": "你好",
        "ipa": "nǐ hǎo → ní hǎo",
        "vi": "xin chào",
        "examples": [
          "你好 nǐhǎo (đọc ní hǎo)",
          "不是 bú shì (不 thành bú)",
          "一个 yí gè / 一天 yì tiān"
        ],
        "mouthVi": "1) Hai Thanh 3 đi liền: âm đầu đổi thành Thanh 2 (你好 → ní hǎo). 2) Chữ 不 (bù) trước Thanh 4 đổi thành Thanh 2 (不是 bú shì). 3) Chữ 一 (yī) trước Thanh 4 thành Thanh 2 (一个 yí gè), trước Thanh 1/2/3 thành Thanh 4 (一天 yì tiān).",
        "tipVi": "Chữ viết Pinyin chuẩn sách giáo khoa vẫn in nǐ hǎo, nhưng khi phát âm và nghe thực tế bắt buộc áp dụng biến điệu!"
      }
    ],
    "minimalPairs": [
      {
        "id": "zh_mp1",
        "pairLabel": "j (/tɕ/ mặt lưỡi) vs zh (/ʈʂ/ uốn lưỡi)",
        "a": {
          "word": "知道",
          "ipa": "zhīdào",
          "vi": "biết"
        },
        "b": {
          "word": "鸡蛋",
          "ipa": "jīdàn",
          "vi": "trứng gà"
        },
        "hintVi": "zhī uốn cong đầu lưỡi đọc âm \"ư\" đầu lưỡi; jī hạ đầu lưỡi dưới răng dưới đọc âm \"i\" sáng."
      },
      {
        "id": "zh_mp2",
        "pairLabel": "q (mặt lưỡi bật hơi) vs ch (uốn lưỡi bật hơi)",
        "a": {
          "word": "起床",
          "ipa": "qǐchuáng",
          "vi": "thức dậy"
        },
        "b": {
          "word": "吃饭",
          "ipa": "chīfàn",
          "vi": "ăn cơm"
        },
        "hintVi": "qǐ bật hơi qua mặt lưỡi phẳng sáng; chī uốn cong đầu lưỡi bật hơi dày trầm."
      },
      {
        "id": "zh_mp3",
        "pairLabel": "z (không bật hơi) vs c (bật hơi mạnh)",
        "a": {
          "word": "早上",
          "ipa": "zǎoshang",
          "vi": "buổi sáng"
        },
        "b": {
          "word": "草地",
          "ipa": "cǎodì",
          "vi": "bãi cỏ"
        },
        "hintVi": "zǎo không bật hơi (/ts/); cǎo bật luồng hơi xì mạnh qua kẽ răng (/tsʰ/)."
      },
      {
        "id": "zh_mp4",
        "pairLabel": "an (mũi trước -n) vs ang (mũi sau -ng)",
        "a": {
          "word": "安静",
          "ipa": "ānjìng",
          "vi": "yên tĩnh"
        },
        "b": {
          "word": "帮忙",
          "ipa": "bāngmáng",
          "vi": "giúp đỡ"
        },
        "hintVi": "ān khép đầu lưỡi chạm nướu trước; bāng mở sâu khoang miệng vang cuống họng."
      },
      {
        "id": "zh_mp5",
        "pairLabel": "u (/u/ sau) vs ü (/y/ tròn môi trước)",
        "a": {
          "word": "路",
          "ipa": "lù",
          "vi": "con đường"
        },
        "b": {
          "word": "绿",
          "ipa": "lǜ",
          "vi": "màu xanh lá"
        },
        "hintVi": "lù lùi lưỡi về sau; lǜ nâng lưỡi chữ \"i\" đồng thời giữ hai môi chúm tròn."
      },
      {
        "id": "zh_mp6",
        "pairLabel": "Thanh 1 (cao ngang 55) vs Thanh 4 (rơi mạnh 51)",
        "a": {
          "word": "汤",
          "ipa": "tāng (Thanh 1)",
          "vi": "canh, súp"
        },
        "b": {
          "word": "烫",
          "ipa": "tàng (Thanh 4)",
          "vi": "nóng bỏng"
        },
        "hintVi": "tāng ngân cao phẳng đều; tàng chém dứt khoát từ đỉnh giọng xuống đáy."
      }
    ]
  },
  "ko": {
    "unitName": "âm Hangul",
    "primaryVoiceLabel": "🔊 Giọng Nữ Seoul (SunHi)",
    "secondaryVoiceLabel": "🎙 Giọng Nam Seoul (InJoon)",
    "primaryLocale": "ko-KR",
    "primaryGender": "female",
    "secondaryLocale": "ko-KR",
    "secondaryGender": "male",
    "srLang": "ko-KR",
    "tabs": [
      [
        "all",
        "Tất cả 48 Âm Hangul"
      ],
      [
        "vowels_basic",
        "Nguyên âm cơ bản (10 âm)"
      ],
      [
        "vowels_comp",
        "Nguyên âm đôi/ghép (11 âm)"
      ],
      [
        "cons_basic",
        "Phụ âm cơ bản & Bật hơi (14 âm)"
      ],
      [
        "cons_tense",
        "Phụ âm căng (5 âm)"
      ],
      [
        "batchim",
        "7 Batchim & Nối âm (8 thẻ)"
      ],
      [
        "minimal",
        "🎧 Phân biệt cặp âm Hangul"
      ]
    ],
    "phonemes": [
      {
        "sym": "ㅏ (a)",
        "group": "vowels_basic",
        "tag": "Nguyên âm cơ bản",
        "word": "아이",
        "ipa": "a-i · /a/",
        "vi": "em bé, đứa trẻ",
        "examples": [
          "아버지 a-beo-ji (bố)",
          "사람 sa-ram (con người)",
          "바다 ba-da (biển)"
        ],
        "mouthVi": "Mở khoang miệng sáng và tự nhiên, lưỡi hạ thấp ở trung tâm giống nguyên âm \"a\" tiếng Việt.",
        "tipVi": "Giữ độ dài vừa gọn, không ngân quá dài hay thêm giọng mũi."
      },
      {
        "sym": "ㅑ (ya)",
        "group": "vowels_basic",
        "tag": "Nguyên âm có bán âm y-",
        "word": "야구",
        "ipa": "ya-gu · /ja/",
        "vi": "môn bóng chày",
        "examples": [
          "약국 yak-guk (hiệu thuốc)",
          "이야기 i-ya-gi (câu chuyện)",
          "야채 ya-chae (rau củ)"
        ],
        "mouthVi": "Bắt đầu từ mặt lưỡi nâng cao như \"i\" rồi mở nhanh khẩu hình sang âm \"a\" (/ja/, giống \"ia/da\" sáng).",
        "tipVi": "Lướt liền 1 âm tiết gọn gàng, không tách rời thành 2 tiếng \"i - a\"."
      },
      {
        "sym": "ㅓ (eo)",
        "group": "vowels_basic",
        "tag": "Nguyên âm mở dọc",
        "word": "어머니",
        "ipa": "eo-meo-ni · /ʌ/",
        "vi": "mẹ",
        "examples": [
          "서울 Seo-ul (thủ đô Seoul)",
          "커피 keo-pi (cà phê)",
          "선생님 seon-saeng-nim (giáo viên)"
        ],
        "mouthVi": "Hạ hàm dưới mở theo CHIỀU DỌC, lưỡi hơi lùi về sau, HAI MÔI THẢ LỎNG KHÔNG CHU TRÒN (âm pha giữa \"o\" và \"ơ\" sâu).",
        "tipVi": "Lỗi số 1 của người Việt là đọc ㅓ thành \"ơ\" dẹt hoặc chu môi thành \"ô\" — hãy thả lỏng môi, hạ cằm dọc xuống!"
      },
      {
        "sym": "ㅕ (yeo)",
        "group": "vowels_basic",
        "tag": "Nguyên âm y + eo",
        "word": "여름",
        "ipa": "yeo-reum · /jʌ/",
        "vi": "mùa hè",
        "examples": [
          "여행 yeo-haeng (du lịch)",
          "여자 yeo-ja (phụ nữ)",
          "역 yeok (nhà ga)"
        ],
        "mouthVi": "Lướt nhanh từ bán nguyên âm /j/ sang khẩu hình hạ hàm dọc không tròn môi của âm ㅓ (/jʌ/).",
        "tipVi": "Trong từ 여행 (du lịch), giữ môi không chu tròn ở âm đầu \"yeo\" để tách biệt rõ với 요 (yo)."
      },
      {
        "sym": "ㅗ (o)",
        "group": "vowels_basic",
        "tag": "Nguyên âm tròn môi",
        "word": "오늘",
        "ipa": "o-neul · /o/",
        "vi": "hôm nay",
        "examples": [
          "오후 o-hu (buổi chiều)",
          "고향 go-hyang (quê hương)",
          "모자 mo-ja (cái mũ)"
        ],
        "mouthVi": "Hai môi THU TRÒN RÕ RỆT nhô nhẹ về phía trước phát âm giống chữ \"ô\" tròn ấm của tiếng Việt (/o/).",
        "tipVi": "Chu tròn môi rõ ràng để không bao giờ bị lẫn với âm ㅓ (커피 = cà phê vs 코피 = chảy máu cam)!"
      },
      {
        "sym": "ㅛ (yo)",
        "group": "vowels_basic",
        "tag": "Nguyên âm y + o",
        "word": "요리",
        "ipa": "yo-ri · /jo/",
        "vi": "món ăn, nấu ăn",
        "examples": [
          "교실 gyo-sil (phòng học)",
          "토요일 to-yo-il (thứ Bảy)",
          "학교 hak-gyo (trường học)"
        ],
        "mouthVi": "Lướt nhanh từ mặt lưỡi /j/ sang hai môi chu tròn rõ rệt của âm ㅗ (/jo/).",
        "tipVi": "Xuất hiện ở cuối mọi câu lịch sự thân mật đuôi -아요/-어요 — đọc tròn môi nhẹ nhàng, thân thiện."
      },
      {
        "sym": "ㅜ (u)",
        "group": "vowels_basic",
        "tag": "Nguyên âm tròn cao",
        "word": "우리",
        "ipa": "u-ri · /u/",
        "vi": "chúng ta",
        "examples": [
          "우유 u-yu (sữa)",
          "주말 ju-mal (cuối tuần)",
          "구두 gu-du (giày da)"
        ],
        "mouthVi": "Hai môi chu tròn nhỏ hướng về phía trước, lưỡi nâng cao phía sau giống âm \"u\" tiếng Việt (/u/).",
        "tipVi": "Khác với tiếng Nhật dẹt môi, âm ㅜ của tiếng Hàn chu tròn môi rõ nét."
      },
      {
        "sym": "ㅠ (yu)",
        "group": "vowels_basic",
        "tag": "Nguyên âm y + u",
        "word": "우유",
        "ipa": "u-yu · /ju/",
        "vi": "sữa tươi",
        "examples": [
          "유학생 yu-hak-saeng (du học sinh)",
          "뉴스 nyu-seu (bản tin)",
          "휴일 hyu-il (ngày nghỉ lễ)"
        ],
        "mouthVi": "Lướt từ mặt lưỡi nâng cao /j/ sang đôi môi chu tròn nhỏ của âm ㅜ (/ju/).",
        "tipVi": "Đọc gọn trong 1 nhịp lướt mượt như \"iu/du\" tròn môi."
      },
      {
        "sym": "ㅡ (eu)",
        "group": "vowels_basic",
        "tag": "Nguyên âm dẹt ngang",
        "word": "으뜸",
        "ipa": "eu-tteum · /ɯ/",
        "vi": "hàng đầu, số một",
        "examples": [
          "음식 eum-sik (ẩm thực, thức ăn)",
          "슬프다 seul-peu-da (buồn)",
          "크다 keu-da (to lớn)"
        ],
        "mouthVi": "Hai khóe miệng KÉO DẸT SANG HAI BÊN, hai hàm răng gần khép, lưng lưỡi nâng cao phát âm giống chữ \"ư\" gọn của tiếng Việt (/ɯ/).",
        "tipVi": "Tuyệt đối không tròn môi; thường dùng để chèn vào các từ mượn tiếng Anh kết thúc bằng phụ âm (버스 beo-seu = bus)."
      },
      {
        "sym": "ㅣ (i)",
        "group": "vowels_basic",
        "tag": "Nguyên âm hẹp trước",
        "word": "이름",
        "ipa": "i-reum · /i/",
        "vi": "tên gọi",
        "examples": [
          "시간 si-gan (thời gian)",
          "비 bi (cơn mưa)",
          "시장 si-jang (khu chợ)"
        ],
        "mouthVi": "Mặt lưỡi nâng cao sát vòm cứng phía trước, khóe miệng hơi kéo ngang phát âm /i/ sáng rõ.",
        "tipVi": "Khi phụ âm ㅅ đi trước ㅣ (시간, 시장), âm ㅅ tự động mềm hóa thành \"sh\" (/ɕi-gan/)!"
      },
      {
        "sym": "ㅐ (ae)",
        "group": "vowels_comp",
        "tag": "Nguyên âm ghép mở",
        "word": "내일",
        "ipa": "nae-il · /ɛ/",
        "vi": "ngày mai",
        "examples": [
          "배우다 bae-u-da (học)",
          "노래 no-rae (bài hát)",
          "행복 haeng-bok (hạnh phúc)"
        ],
        "mouthVi": "Miệng mở vừa phát âm /ɛ/ (giống chữ \"e\" tiếng Việt); trong tiếng Hàn Seoul hiện đại phát âm rất gần với ㅔ.",
        "tipVi": "Học chính tả từng từ vựng cụ thể (내일 = ngày mai viết ㅐ, 세계 = thế giới viết ㅔ) để không viết sai lỗi chính tả TOPIK!"
      },
      {
        "sym": "ㅒ (yae)",
        "group": "vowels_comp",
        "tag": "Nguyên âm y + ae",
        "word": "얘기",
        "ipa": "yae-gi · /jɛ/",
        "vi": "chuyện trò (dạng rút gọn của 이야기)",
        "examples": [
          "걔 gyae (cậu ấy/bạn ấy)",
          "얘 yae (đứa bé này)",
          "쟤 jyae (bạn đằng kia)"
        ],
        "mouthVi": "Lướt nhanh từ bán âm /j/ sang nguyên âm /ɛ/ mở (/jɛ/, nghe như \"i-e\" gọn 1 âm tiết).",
        "tipVi": "Chủ yếu xuất hiện trong khẩu ngữ rút gọn (이야기 → 얘기, 이 아이 → 얘)."
      },
      {
        "sym": "ㅔ (e)",
        "group": "vowels_comp",
        "tag": "Nguyên âm ghép giữa",
        "word": "세계",
        "ipa": "se-gye · /e/",
        "vi": "thế giới",
        "examples": [
          "어제 eo-je (hôm qua)",
          "가게 ga-ge (cửa hàng)",
          "베트남 Be-teu-nam (Việt Nam)"
        ],
        "mouthVi": "Khẩu hình hơi khép hơn ㅐ một chút (pha giữa \"ê\" và \"e\" tiếng Việt).",
        "tipVi": "Tên đất nước Việt Nam trong tiếng Hàn được viết chuẩn với ㅔ là 베트남 (Be-teu-nam)!"
      },
      {
        "sym": "ㅖ (ye)",
        "group": "vowels_comp",
        "tag": "Nguyên âm y + e",
        "word": "시계",
        "ipa": "si-gye · /je/",
        "vi": "đồng hồ",
        "examples": [
          "예쁘다 ye-ppeu-da (xinh đẹp)",
          "계획 gye-hoek (kế hoạch)",
          "예약 ye-yak (đặt chỗ trước)"
        ],
        "mouthVi": "Đứng đầu từ hoặc sau ㅇ đọc rõ /je/ (\"yê\"); khi đi sau các phụ âm khác (시계, 계획, 혜택) người Hàn thường đọc giản lược thành /e/ (\"si-gê\", \"kê-huêk\")!",
        "tipVi": "Quy tắc phát âm chuẩn quốc gia Hàn Quốc cho phép đọc 계, 례, 몌, 폐, 혜 thành 게, 레, 메, 페, 헤 rất tự nhiên."
      },
      {
        "sym": "ㅘ (wa)",
        "group": "vowels_comp",
        "tag": "Nguyên âm ghép o + a",
        "word": "과일",
        "ipa": "gwa-il · /wa/",
        "vi": "hoa quả, trái cây",
        "examples": [
          "문화 mun-hwa (văn hóa)",
          "화장실 hwa-jang-sil (nhà vệ sinh)",
          "전화 jeon-hwa (điện thoại)"
        ],
        "mouthVi": "Chu tròn môi ở ㅗ rồi mở nhanh khẩu hình sang ㅏ trong một hơi lướt (/wa/, giống vần \"oa\" tiếng Việt).",
        "tipVi": "Đọc tròn gọn 1 âm tiết, rất phổ biến trong các từ Hán – Hàn vần \"hoa / quá / khoa\"."
      },
      {
        "sym": "ㅙ (wae)",
        "group": "vowels_comp",
        "tag": "Nguyên âm ghép o + ae",
        "word": "왜",
        "ipa": "wae · /wɛ/",
        "vi": "tại sao",
        "examples": [
          "괜찮아요 gwaen-cha-na-yo (không sao đâu)",
          "유쾌하다 yu-kwae-ha-da (sảng khoái)",
          "상쾌하다 sang-kwae-ha-da (tươi mát)"
        ],
        "mouthVi": "Tròn môi nhẹ ở /w/ rồi mở sang nguyên âm /ɛ/ (/wɛ/, giống vần \"oe\" trong \"khỏe\").",
        "tipVi": "Ba nguyên âm ㅙ, ㅚ, ㅞ trong tiếng Hàn hiện đại đều có âm phát ra gần giống nhau là /wɛ/!"
      },
      {
        "sym": "ㅚ (oe)",
        "group": "vowels_comp",
        "tag": "Nguyên âm ghép o + i",
        "word": "회사",
        "ipa": "hoe-sa · /wɛ/",
        "vi": "công ty",
        "examples": [
          "외국어 oe-gu-geo (ngoại ngữ)",
          "회의 hoe-ui (cuộc họp)",
          "최고 choe-go (tuyệt nhất)"
        ],
        "mouthVi": "Trong tiếng Hàn Seoul hiện đại, ㅚ được phát âm lướt tròn môi là /wɛ/ (nghe như \"uê/oe\", công ty 회사 đọc là \"huê-sa\")!",
        "tipVi": "Đừng đọc 회사 thành \"hôi-xa\" theo mặt chữ Latin \"oe\" — người Hàn bản xứ luôn đọc là \"huê-sa\"!"
      },
      {
        "sym": "ㅝ (wo)",
        "group": "vowels_comp",
        "tag": "Nguyên âm ghép u + eo",
        "word": "원",
        "ipa": "won · /wʌ/",
        "vi": "đồng Won Hàn Quốc",
        "examples": [
          "고마워요 go-ma-wo-yo (cảm ơn)",
          "공원 gong-won (công viên)",
          "병원 byeong-won (bệnh viện)"
        ],
        "mouthVi": "Chu tròn môi từ ㅜ rồi hạ hàm dọc mở ngay sang âm ㅓ (/wʌ/, giống vần \"uơ\").",
        "tipVi": "Chú ý quy tắc ghép chữ: ㅜ chỉ ghép được với âm tối ㅓ thành ㅝ (không bao giờ ghép ㅜ với ㅏ)."
      },
      {
        "sym": "ㅞ (we)",
        "group": "vowels_comp",
        "tag": "Nguyên âm ghép u + e",
        "word": "웨이터",
        "ipa": "we-i-teo · /we/",
        "vi": "nhân viên phục vụ",
        "examples": [
          "스웨터 seu-we-teo (áo len)",
          "웹사이트 wep-sa-i-teu (trang web)",
          "궤도 gwe-do (quỹ đạo)"
        ],
        "mouthVi": "Tròn môi ở ㅜ rồi lướt sang nguyên âm ㅔ (/we/, nghe như \"uê\").",
        "tipVi": "Xuất hiện rất nhiều khi phiên âm các từ mượn tiếng Anh bắt đầu bằng \"we-\" (web, wedding, waiter)."
      },
      {
        "sym": "ㅟ (wi)",
        "group": "vowels_comp",
        "tag": "Nguyên âm ghép u + i",
        "word": "위",
        "ipa": "wi · /wi/",
        "vi": "phía trên / dạ dày",
        "examples": [
          "쉬다 swi-da (nghỉ ngơi)",
          "귀 gwi (đôi tai)",
          "취미 chwi-mi (sở thích)"
        ],
        "mouthVi": "Chu tròn môi ở ㅜ rồi kéo nhanh khóe miệng sang nguyên âm cao ㅣ (/wi/, giống vần \"uy\" trong \"quý\").",
        "tipVi": "Khi có phụ âm đi trước (귀, 뒤, 쉬다), lướt môi gọn gàng trong 1 nhịp duy nhất."
      },
      {
        "sym": "ㅢ (ui)",
        "group": "vowels_comp",
        "tag": "Nguyên âm 3 cách đọc",
        "word": "의사",
        "ipa": "ui-sa · /ɰi/",
        "vi": "bác sĩ",
        "examples": [
          "의자 ui-ja (cái ghế — đầu từ đọc \"ưi\")",
          "회의 hoe-ui (giữa/sau phụ âm đọc \"i\")",
          "나의 na-ui (trợ từ sở hữu đọc \"ê\" → 나에)"
        ],
        "mouthVi": "BA QUY TẮC SỐNG CÒN CỦA ㅢ: 1) Đứng đầu từ không phụ âm (의사, 의자): đọc đầy đủ \"ư-i\" nhanh. 2) Có phụ âm đầu hoặc đứng âm tiết thứ 2 (희망, 회의): đọc gọn thành \"i\" (히망, 회이). 3) Làm trợ từ sở hữu \"của\" (나의 책): đọc thành \"ê\" (나에)!",
        "tipVi": "Nắm vững 3 cách đọc của ㅢ giúp bạn phát âm và nghe hiểu tiếng Hàn tự nhiên hơn gấp bội!"
      },
      {
        "sym": "ㄱ (g/k)",
        "group": "cons_basic",
        "tag": "Phụ âm thường ngạc mềm",
        "word": "가방",
        "ipa": "ga-bang · /k~ɡ/",
        "vi": "cặp sách, túi xách",
        "examples": [
          "가족 ga-jok (gia đình)",
          "고기 go-gi (thịt)",
          "학교 hak-gyo (trường học)"
        ],
        "mouthVi": "Đứng ĐẦU TỪ: cuống lưỡi chạm nhẹ ngạc mềm thả lỏng hơi ở TÔNG GIỌNG TRẦM ÊM (vô thanh nhẹ /k/, nghe giữa k và g). Đứng GIỮA hai nguyên âm (고기): rung thanh quản rõ thành /ɡ/!",
        "tipVi": "Bí quyết bản xứ: ㄱ ở đầu từ phân biệt với ㄲ/ㅋ bằng TÔNG TRẦM THẤP và hơi thả lỏng êm ái!"
      },
      {
        "sym": "ㄴ (n)",
        "group": "cons_basic",
        "tag": "Phụ âm mũi đầu lưỡi",
        "word": "나라",
        "ipa": "na-ra · /n/",
        "vi": "đất nước",
        "examples": [
          "누나 nu-na (chị gái)",
          "노래 no-rae (bài hát)",
          "눈 nun (tuyết / đôi mắt)"
        ],
        "mouthVi": "Đầu lưỡi chạm nướu răng cửa trên ngân âm mũi /n/ mềm mại giống tiếng Việt.",
        "tipVi": "Khi ㄴ gặp ㄹ đứng liền nhau (연락 yeon-rak), âm ㄴ bị đồng hóa đọc thành [열락 yeol-lak]!"
      },
      {
        "sym": "ㄷ (d/t)",
        "group": "cons_basic",
        "tag": "Phụ âm thường đầu lưỡi",
        "word": "다리",
        "ipa": "da-ri · /t~d/",
        "vi": "cây cầu / đôi chân",
        "examples": [
          "도서관 do-seo-gwan (thư viện)",
          "도시 do-si (thành phố)",
          "바다 ba-da (biển)"
        ],
        "mouthVi": "Đứng đầu từ: đầu lưỡi chạm nhẹ nướu trên thả lỏng ở TÔNG TRẦM (nghe pha nhẹ giữa t mềm và đ). Đứng giữa hai nguyên âm (바다): hữu thanh hóa êm thành /d/.",
        "tipVi": "Giữ tông giọng đầu từ của 다 (ㄷ) thấp và mềm để không bị nhầm với 따 (ㄸ căng cao) hay 타 (ㅌ bật hơi cao)."
      },
      {
        "sym": "ㄹ (r/l)",
        "group": "cons_basic",
        "tag": "Âm vỗ lưỡi / âm biên",
        "word": "라디오",
        "ipa": "ra-di-o · /ɾ~l/",
        "vi": "đài radio",
        "examples": [
          "나라 na-ra (giữa 2 nguyên âm → vỗ lưỡi r nhẹ)",
          "서울 Seo-ul (cuối âm tiết → cong lưỡi -l)",
          "몰라요 mol-la-yo (ㄹ+ㄹ → âm l rõ)"
        ],
        "mouthVi": "Giữa hai nguyên âm (나라, 요리): đầu lưỡi gõ nhẹ 1 nhịp vào nướu trên (/ɾ/). Ở cuối âm tiết hoặc hai chữ ㄹ đi liền (서울, 빨리): đầu lưỡi uốn áp lên nướu giữ âm /l/!",
        "tipVi": "Tuyệt đối không đọc 서울 (Seoul) kết bằng chữ \"-n\" thành \"Sơ-un\" — hãy giữ đầu lưỡi cong chạm nướu trên ở cuối âm /-l/!"
      },
      {
        "sym": "ㅁ (m)",
        "group": "cons_basic",
        "tag": "Phụ âm mũi hai môi",
        "word": "마음",
        "ipa": "ma-eum · /m/",
        "vi": "tấm lòng, trái tim",
        "examples": [
          "물 mul (nước)",
          "모자 mo-ja (chiếc mũ)",
          "미래 mi-rae (tương lai)"
        ],
        "mouthVi": "Khép hai môi ngân âm mũi /m/ trầm ấm và rõ nét.",
        "tipVi": "Giữ âm mũi tròn trịa kể cả khi đứng đầu từ hay làm Batchim cuối âm tiết."
      },
      {
        "sym": "ㅂ (b/p)",
        "group": "cons_basic",
        "tag": "Phụ âm thường hai môi",
        "word": "바다",
        "ipa": "ba-da · /p~b/",
        "vi": "biển cả",
        "examples": [
          "비빔밥 bi-bim-bap (cơm trộn)",
          "방 bang (căn phòng)",
          "가방 ga-bang (túi xách)"
        ],
        "mouthVi": "Đứng đầu từ: hai môi khép nhẹ mở êm ở TÔNG TRẦM (ít hơi). Đứng giữa hai nguyên âm (가방, 비빔밥): rung thanh quản thành âm /b/ mềm mại.",
        "tipVi": "Trong từ 비빔밥, chữ ㅂ đầu trầm êm, chữ ㅂ thứ hai rung rõ /b/, và Batchim ㅂ cuối mím kín môi [-p]!"
      },
      {
        "sym": "ㅅ (s/sh)",
        "group": "cons_basic",
        "tag": "Phụ âm xát hơi mềm",
        "word": "사랑",
        "ipa": "sa-rang · /s~ɕ/",
        "vi": "tình yêu",
        "examples": [
          "사람 sa-ram (con người)",
          "시간 si-gan (trước ㅣ đọc mềm \"shi\")",
          "식당 sik-dang (nhà hàng)"
        ],
        "mouthVi": "Đầu lưỡi đặt gần răng thoát luồng hơi xì MỀM và THOÁNG ở tông vừa-trầm. Khi đứng trước ㅣ, ㅑ, ㅕ, ㅛ, ㅠ (시간, 식당), tự động mềm hóa thành âm /ɕ/ (\"sh\" nhẹ)!",
        "tipVi": "Khác với ㅆ căng đanh: âm ㅅ thả lỏng cơ họng nên nghe thoáng hơi và dịu hơn hẳn."
      },
      {
        "sym": "ㅇ (câm / -ng)",
        "group": "cons_basic",
        "tag": "Phụ âm rỗng đầu / mũi cuối",
        "word": "아이 · 강",
        "ipa": "a-i · gang /∅ ~ ŋ/",
        "vi": "em bé / dòng sông",
        "examples": [
          "우유 u-yu (đầu âm tiết = âm câm)",
          "방 bang (cuối âm tiết = âm mũi -ng)",
          "공항 gong-hang (sân bay)"
        ],
        "mouthVi": "Đứng ở ĐẦU/TRÊN âm tiết (아, 우): là ký hiệu RỖNG hoàn toàn không có âm (chỉ đọc nguyên âm). Đứng ở DƯỚI làm Batchim (강, 방): ngân âm mũi cuống lưỡi /-ŋ/ (không ngậm môi)!",
        "tipVi": "Vì ㅇ đầu âm tiết là chỗ trống rỗng, mọi Batchim đứng ngay trước nó sẽ nhảy sang nối âm trực tiếp!"
      },
      {
        "sym": "ㅈ (j/ch)",
        "group": "cons_basic",
        "tag": "Tắc – xát mặt lưỡi thường",
        "word": "자연",
        "ipa": "ja-yeon · /tɕ~dʑ/",
        "vi": "thiên nhiên, tự nhiên",
        "examples": [
          "주말 ju-mal (cuối tuần)",
          "지도 ji-do (bản đồ)",
          "모자 mo-ja (cái mũ)"
        ],
        "mouthVi": "Mặt lưỡi chạm nhẹ vòm cứng mở êm ở TÔNG TRẦM (ít hơi, giống \"ch\" nhẹ trầm ở đầu từ; giữa hai nguyên âm như 모자 đọc hữu thanh êm /dʑ/).",
        "tipVi": "Đừng chu môi nặng hay bật hơi mạnh ở đầu từ 자연 — giữ tông giọng trầm thấp để phân biệt với ㅊ (bật hơi cao)!"
      },
      {
        "sym": "ㅊ (ch bật hơi)",
        "group": "cons_basic",
        "tag": "Tắc – xát bật hơi mạnh",
        "word": "친구",
        "ipa": "chin-gu · /tɕʰ/",
        "vi": "người bạn",
        "examples": [
          "차 cha (trà / xe hơi)",
          "천천히 cheon-cheon-hi (chầm chậm)",
          "책 chaek (quyển sách)"
        ],
        "mouthVi": "Mặt lưỡi chạm vòm cứng nén hơi rồi BẬT LUỒNG HƠI MẠNH ở TÔNG GIỌNG CAO (/tɕʰ/).",
        "tipVi": "Thử đặt lòng bàn tay trước miệng: đọc 자 (ㅈ) gần như không thấy gió, còn đọc 차 (ㅊ) thấy luồng gió mát thổi rõ vào tay!"
      },
      {
        "sym": "ㅋ (k bật hơi)",
        "group": "cons_basic",
        "tag": "Ngạc mềm bật hơi mạnh",
        "word": "커피",
        "ipa": "keo-pi · /kʰ/",
        "vi": "cà phê",
        "examples": [
          "크다 keu-da (to lớn)",
          "코 ko (cái mũi)",
          "카메라 ka-me-ra (máy ảnh)"
        ],
        "mouthVi": "Cuống lưỡi chạm ngạc mềm nén hơi rồi BẬT MẠNH LUỒNG GIÓ ra ngoài ở TÔNG CAO (/kʰ/).",
        "tipVi": "Là âm tắc bật hơi dứt khoát (như chữ k tiếng Anh trong \"coffee\"), không kéo xát khàn cổ như chữ \"kh\" tiếng Việt."
      },
      {
        "sym": "ㅌ (t bật hơi)",
        "group": "cons_basic",
        "tag": "Đầu lưỡi bật hơi mạnh",
        "word": "토요일",
        "ipa": "to-yo-il · /tʰ/",
        "vi": "thứ Bảy",
        "examples": [
          "타다 ta-da (lên tàu/xe)",
          "태권도 tae-gwon-do (võ Taekwondo)",
          "노트북 no-teu-buk (máy tính xách tay)"
        ],
        "mouthVi": "Đầu lưỡi chạm nướu răng trên nén hơi rồi bật luồng gió mạnh ở TÔNG CAO (/tʰ/, mạnh hơn chữ \"th\" tiếng Việt).",
        "tipVi": "Chú ý biến âm: khi Batchim ㅌ gặp nguyên âm ㅣ (같이 = cùng nhau), nó biến thành âm ㅊ → đọc là [가치 ga-chi]!"
      },
      {
        "sym": "ㅍ (p bật hơi)",
        "group": "cons_basic",
        "tag": "Hai môi bật hơi mạnh",
        "word": "편지",
        "ipa": "pyeon-ji · /pʰ/",
        "vi": "bức thư",
        "examples": [
          "포도 po-do (quả nho)",
          "필요하다 pi-ryo-ha-da (cần thiết)",
          "프랑스 Peu-rang-seu (nước Pháp)"
        ],
        "mouthVi": "Mím hai môi nén chặt luồng hơi rồi BẬT MẠNH GIÓ qua hai môi ở TÔNG CAO (/pʰ/).",
        "tipVi": "Trong tiếng Hàn không có âm răng-môi /f/, nên mọi từ ngoại lai chữ F (France, coffee) đều được chuyển sang âm hai môi bật hơi ㅍ!"
      },
      {
        "sym": "ㅎ (h)",
        "group": "cons_basic",
        "tag": "Âm xát thanh hầu",
        "word": "한국",
        "ipa": "Han-guk · /h/",
        "vi": "Hàn Quốc",
        "examples": [
          "행복 haeng-bok (hạnh phúc)",
          "학교 hak-gyo (trường học)",
          "좋아요 jo-a-yo (tốt, thích — ㅎ giữa nguyên âm câm nhẹ)"
        ],
        "mouthVi": "Đứng đầu từ: thổi hơi thanh hầu /h/ sáng ở tông khá cao. Đứng giữa hai nguyên âm hoặc Batchim ㅎ trước nguyên âm (좋아요): chữ ㅎ gần như RƠI RỤNG đọc nối mượt thành [조아요]!",
        "tipVi": "Khi ㅎ gặp ㄱ, ㄷ, ㅂ, ㅈ (như 입학, 축하), nó trộn hơi biến phụ âm đó thành âm bật hơi [이팍 i-pak], [추카 chu-ka]!"
      },
      {
        "sym": "ㄲ (kk)",
        "group": "cons_tense",
        "tag": "Ngạc mềm căng",
        "word": "까치",
        "ipa": "kka-chi · /k͈/",
        "vi": "chim ác là",
        "examples": [
          "꾸준히 kku-jun-hi (đều đặn, kiên trì)",
          "깨끗하다 kkae-kkeut-ha-da (sạch sẽ)",
          "함께 ham-kke (cùng nhau)"
        ],
        "mouthVi": "Nén căng cơ thanh quản, cuống lưỡi ép chắc vào ngạc mềm rồi bật âm ĐANH – SẮC – KHÔNG THOÁT HƠI GIÓ ở TÔNG CAO (/k͈/, giống chữ \"c/k\" đanh gọn của tiếng Việt)!",
        "tipVi": "Chữ \"c/k\" tiếng Việt tự nhiên vốn rất gần âm căng ㄲ; chỉ cần đẩy cao độ lên cao và dứt gọn không xì hơi!"
      },
      {
        "sym": "ㄸ (tt)",
        "group": "cons_tense",
        "tag": "Đầu lưỡi căng",
        "word": "따뜻하다",
        "ipa": "tta-tteut-ha-da · /t͈/",
        "vi": "ấm áp",
        "examples": [
          "딸 ttal (con gái)",
          "또 tto (lại nữa)",
          "떡볶이 tteok-bok-ki (bánh gạo cay)"
        ],
        "mouthVi": "Đầu lưỡi ép căng vào nướu trên, nén thanh quản bật âm ĐANH GỌN không gió ở TÔNG CAO (/t͈/, giống chữ \"t\" tiếng Việt phát âm cao và đanh).",
        "tipVi": "Đối chiếu ngay: 달 (ㄷ trầm mềm = Mặt Trăng) vs 딸 (ㄸ cao đanh = con gái) vs 탈 (ㅌ cao bật hơi = mặt nạ)!"
      },
      {
        "sym": "ㅃ (pp)",
        "group": "cons_tense",
        "tag": "Hai môi căng",
        "word": "빠르다",
        "ipa": "ppa-reu-da · /p͈/",
        "vi": "nhanh",
        "examples": [
          "빵 ppang (bánh mì)",
          "기쁘다 gi-ppeu-da (vui sướng)",
          "바쁘다 ba-ppeu-da (bận rộn)"
        ],
        "mouthVi": "Mím căng cứng hai môi, nén thanh quản rồi mở bật âm /p͈/ đanh gọn ở TÔNG CAO mà hoàn toàn không có luồng gió thoát ra.",
        "tipVi": "Từ 바빠요 (bận lắm) có âm đầu 바 (ㅂ trầm mềm) đi ngay trước 빠 (ㅃ cao căng đanh) — hãy bấm nghe và nhại theo 3 lần!"
      },
      {
        "sym": "ㅆ (ss)",
        "group": "cons_tense",
        "tag": "Âm xát căng sắc",
        "word": "쓰다",
        "ipa": "sseu-da · /s͈/",
        "vi": "viết / dùng / đắng",
        "examples": [
          "비싸다 bi-ssa-da (đắt tiền)",
          "쌀 ssal (hạt gạo)",
          "날씨 nal-ssi (thời tiết)"
        ],
        "mouthVi": "Nén căng luồng hơi ép sát qua khe răng hẹp ở TÔNG CAO tạo tiếng xì sắc, đanh và dứt khoát (/s͈/).",
        "tipVi": "Phân biệt 살 (ㅅ hơi xì mềm trầm = tuổi/da thịt) với 쌀 (ㅆ căng sắc tông cao = gạo)!"
      },
      {
        "sym": "ㅉ (jj)",
        "group": "cons_tense",
        "tag": "Tắc – xát mặt lưỡi căng",
        "word": "짧다",
        "ipa": "jjal-tta · /tɕ͈/",
        "vi": "ngắn",
        "examples": [
          "찌개 jji-gae (canh hầm Hàn Quốc)",
          "쪽 jjok (phía, trang)",
          "진짜 jin-jja (thật sự)"
        ],
        "mouthVi": "Mặt lưỡi ép căng sát vòm cứng, nén thanh quản bật âm đanh gọn ở TÔNG CAO không thoát gió (/tɕ͈/, gần chữ \"ch\" tiếng Việt đọc cao đanh).",
        "tipVi": "Từ 진짜! (Thật á!) là ví dụ hoàn hảo: 진 trầm vừa → 짜 cao căng đanh sắc nét."
      },
      {
        "sym": "Batchim [ㄱ] (-k)",
        "group": "batchim",
        "tag": "Nhóm âm đóng ㄱ · ㄲ · ㅋ",
        "word": "책",
        "ipa": "chaek · [-k̚]",
        "vi": "quyển sách",
        "examples": [
          "부엌 bu-eok [-k̚] (nhà bếp)",
          "밖 bak [-k̚] (bên ngoài)",
          "수박 su-bak [-k̚] (dưa hấu)"
        ],
        "mouthVi": "Các chữ ㄱ, ㄲ, ㅋ (và cụm ㄳ, ㄺ trước phụ âm) đứng làm Batchim cuối âm tiết đều thu về âm đóng [-k̚]: nâng cuống lưỡi chạm ngạc mềm CHẶN ĐỨNG HƠI, tuyệt đối không bật tiếng \"kờ\" ra ngoài!",
        "tipVi": "Khi theo sau bởi ㄴ hoặc ㅁ (학년, 국물), Batchim [ㄱ] tự động MŨI HÓA thành [ㅇ] → đọc là [항년 hang-nyeon], [궁물 gung-mul]!"
      },
      {
        "sym": "Batchim [ㄴ] (-n)",
        "group": "batchim",
        "tag": "Nhóm âm mũi ㄴ",
        "word": "산",
        "ipa": "san · [-n]",
        "vi": "ngọn núi",
        "examples": [
          "눈 nun [-n] (đôi mắt / tuyết)",
          "편지 pyeon-ji [-n] (bức thư)",
          "앉다 an-tta [-n] (ngồi — cụm 앉 đọc ㄴ)"
        ],
        "mouthVi": "Batchim ㄴ (và cụm ㄵ, ㄶ trước phụ âm) kết thúc bằng cách áp đầu lưỡi lên nướu răng trên ngân âm mũi [-n] rõ ràng.",
        "tipVi": "Trong động từ 앉다 (ngồi), phụ âm ㅈ câm khi gặp ㄷ → đọc là [안따 an-tta], nhưng khi gặp ㅇ (앉아요) thì nối ㅈ sang thành [안자요]!"
      },
      {
        "sym": "Batchim [ㄷ] (-t)",
        "group": "batchim",
        "tag": "Nhóm 7 chữ thu về [-t]",
        "word": "꽃",
        "ipa": "kkot · [-t̚]",
        "vi": "bông hoa",
        "examples": [
          "옷 ot [-t̚] (quần áo)",
          "있다 it-tta [-t̚] (có, ở)",
          "낮 nat [-t̚] (ban ngày)"
        ],
        "mouthVi": "QUY TẮC VÀNG BATCHIM: Tất cả 7 phụ âm ㄷ, ㅌ, ㅅ, ㅆ, ㅈ, ㅊ, ㅎ khi đứng cuối âm tiết (trước khoảng trắng hoặc phụ âm) ĐỀU ĐỌC GIỐNG HỆT NHAU là âm đóng đầu lưỡi [-t̚]!",
        "tipVi": "Người mới học rất hay đọc 옷 (quần áo) thành \"ốt-sờ\" hay 꽃 (hoa) thành \"kốt-chờ\" — sai! Cả hai đều chặn kín đầu lưỡi ở nướu [-t̚]!"
      },
      {
        "sym": "Batchim [ㄹ] (-l)",
        "group": "batchim",
        "tag": "Nhóm âm biên uốn lưỡi ㄹ",
        "word": "달",
        "ipa": "dal · [-l]",
        "vi": "Mặt Trăng / tháng",
        "examples": [
          "물 mul [-l] (nước)",
          "가을 ga-eul [-l] (mùa thu)",
          "여덟 yeo-deol [-l] (số tám)"
        ],
        "mouthVi": "Đầu lưỡi uốn nhẹ lên áp sát vào mặt sau nướu răng cửa trên giữ âm biên [-l] mềm mại (không thả lưỡi thành -n và không cuộn sâu như r Mỹ)!",
        "tipVi": "Người Việt cực kỳ hay đọc nhầm 물 (mul = nước) thành \"mun\" (문 = cánh cửa)! Hãy tập giữ đầu lưỡi chạm nướu mở hai rìa lưỡi cho âm [-l]!"
      },
      {
        "sym": "Batchim [ㅁ] (-m)",
        "group": "batchim",
        "tag": "Nhóm âm mũi hai môi ㅁ",
        "word": "마음",
        "ipa": "ma-eum · [-m]",
        "vi": "tấm lòng",
        "examples": [
          "봄 bom [-m] (mùa xuân)",
          "밤 bam [-m] (ban đêm / hạt dẻ)",
          "삶 sam [-m] (cuộc sống — cụm ㄻ đọc ㅁ)"
        ],
        "mouthVi": "Batchim ㅁ (và cụm ㄻ trước phụ âm như 삶, 젊다) kết thúc bằng cách khép kín hai môi ngân âm mũi [-m] êm ái.",
        "tipVi": "Trong danh từ 삶 (cuộc sống), chữ ㄹ ẩn đi chỉ đọc âm môi [삼 sam] tròn trịa."
      },
      {
        "sym": "Batchim [ㅂ] (-p)",
        "group": "batchim",
        "tag": "Nhóm âm đóng ㅂ · ㅍ",
        "word": "밥",
        "ipa": "bap · [-p̚]",
        "vi": "cơm",
        "examples": [
          "앞 ap [-p̚] (phía trước)",
          "수업 su-eop [-p̚] (buổi học)",
          "없다 eop-tta [-p̚] (không có — cụm ㅄ đọc ㅂ)"
        ],
        "mouthVi": "Batchim ㅂ và ㅍ (cùng cụm ㅄ, ㄿ trước phụ âm) đều kết thúc bằng cách MÍM KÍN HAI MÔI chặn hơi [-p̚], không bật hơi ra ngoài.",
        "tipVi": "MŨI HÓA CỰC QUAN TRỌNG: Khi Batchim [ㅂ] gặp ㄴ hoặc ㅁ (감사합니다, 입문), nó biến thành [ㅁ] → đọc là [감사함니다 gam-sa-ham-ni-da]!"
      },
      {
        "sym": "Batchim [ㅇ] (-ng)",
        "group": "batchim",
        "tag": "Nhóm âm mũi ngạc mềm ㅇ",
        "word": "강",
        "ipa": "gang · [-ŋ]",
        "vi": "dòng sông",
        "examples": [
          "방 bang [-ŋ] (căn phòng)",
          "공부 gong-bu [-ŋ] (việc học)",
          "사랑 sa-rang [-ŋ] (tình yêu)"
        ],
        "mouthVi": "Cuống lưỡi nâng chạm ngạc mềm ngân vang âm mũi [-ŋ] trong khi HAI MÔI VẪN MỞ TỰ NHIÊN.",
        "tipVi": "Khác tiếng Việt hay ngậm phồng má ở chữ \"-ông/-ung\": khi đọc 공부 (gong-bu) hay 운동 (un-dong), hai môi giữ tròn hở không mím lại!"
      },
      {
        "sym": "Nối âm (연음화)",
        "group": "batchim",
        "tag": "Quy tắc Liên âm hóa",
        "word": "한국어",
        "ipa": "한구거 · [han-gu-geo]",
        "vi": "tiếng Hàn",
        "examples": [
          "먹어요 [머거요 meo-geo-yo] (ăn)",
          "음악 [으막 eu-mak] (âm nhạc)",
          "꽃이 [꼬치 kko-chi] (bông hoa + 이)"
        ],
        "mouthVi": "Khi một âm tiết có Batchim theo sau ngay bởi nguyên âm bắt đầu bằng chữ ㅇ rỗng (이, 을, 에, 어요...), phụ âm Batchim NHẢY SANG làm phụ âm đầu của âm tiết sau theo đúng âm gốc của nó!",
        "tipVi": "Ví dụ: 꽃 đứng lẻ đọc [꼳], nhưng thêm trợ từ 이 (꽃이) thì chữ ㅊ sống dậy nhảy sang đọc là [꼬치 kko-chi], tuyệt đối không đọc [꼬티]!"
      }
    ],
    "minimalPairs": [
      {
        "id": "ko_mp1",
        "pairLabel": "ㅂ (thường trầm) vs ㅍ (bật hơi cao)",
        "a": {
          "word": "불",
          "ipa": "bul (tông trầm êm)",
          "vi": "lửa / ánh đèn"
        },
        "b": {
          "word": "풀",
          "ipa": "pul (tông cao bật hơi)",
          "vi": "cỏ / hồ dán"
        },
        "hintVi": "불 phát âm trầm nhẹ ít hơi; 풀 bật luồng hơi mạnh ở tông cao."
      },
      {
        "id": "ko_mp2",
        "pairLabel": "ㄷ (thường trầm) vs ㄸ (căng đanh)",
        "a": {
          "word": "달",
          "ipa": "dal",
          "vi": "Mặt Trăng / tháng"
        },
        "b": {
          "word": "딸",
          "ipa": "ttal",
          "vi": "con gái"
        },
        "hintVi": "달 trầm nhẹ mềm mại; 딸 nén chặt đầu lưỡi bật đanh gọn ở tông cao."
      },
      {
        "id": "ko_mp3",
        "pairLabel": "ㅓ (mở hàm dọc) vs ㅗ (chu tròn môi)",
        "a": {
          "word": "커피",
          "ipa": "keo-pi",
          "vi": "cà phê"
        },
        "b": {
          "word": "코피",
          "ipa": "ko-pi",
          "vi": "máu cam"
        },
        "hintVi": "커피 hạ hàm dọc không tròn môi (ㅓ); 코피 chu tròn môi rõ rệt (ㅗ)."
      },
      {
        "id": "ko_mp4",
        "pairLabel": "ㅅ (xát hơi mềm) vs ㅆ (xát căng sắc)",
        "a": {
          "word": "살",
          "ipa": "sal",
          "vi": "tuổi / da thịt"
        },
        "b": {
          "word": "쌀",
          "ipa": "ssal",
          "vi": "gạo"
        },
        "hintVi": "살 thoát hơi xì mềm tự nhiên; 쌀 nén căng luồng hơi sắc ở kẽ răng."
      },
      {
        "id": "ko_mp5",
        "pairLabel": "ㄱ (thường trầm) vs ㄲ (căng cao)",
        "a": {
          "word": "굴",
          "ipa": "gul",
          "vi": "con hàu / hang động"
        },
        "b": {
          "word": "꿀",
          "ipa": "kkul",
          "vi": "mật ong"
        },
        "hintVi": "굴 mở êm ở tông trầm; 꿀 nén thanh quản đanh gọn ở tông cao."
      },
      {
        "id": "ko_mp6",
        "pairLabel": "Batchim ㄴ (-n) vs Batchim ㄹ (-l)",
        "a": {
          "word": "문",
          "ipa": "mun [-n]",
          "vi": "cánh cửa"
        },
        "b": {
          "word": "물",
          "ipa": "mul [-l]",
          "vi": "nước"
        },
        "hintVi": "문 áp phẳng lưỡi ngân mũi -n; 물 uốn đầu lưỡi chạm nướu mở hai rìa lưỡi -l."
      }
    ]
  },
  "de": {
    "unitName": "âm Tiếng Đức",
    "primaryVoiceLabel": "🔊 Giọng Nữ Đức (Seraphina)",
    "secondaryVoiceLabel": "🎙 Giọng Nam Đức (Florian)",
    "primaryLocale": "de-DE",
    "primaryGender": "female",
    "secondaryLocale": "de-DE",
    "secondaryGender": "male",
    "srLang": "de-DE",
    "tabs": [
      [
        "all",
        "Tất cả 38 Âm Tiếng Đức"
      ],
      [
        "vowels",
        "Nguyên âm đơn dài & ngắn (12 âm)"
      ],
      [
        "umlaut",
        "Nguyên âm Umlaut (6 âm)"
      ],
      [
        "diphthongs",
        "Nguyên âm đôi (4 âm)"
      ],
      [
        "consonants",
        "Phụ âm đặc trưng (16 âm)"
      ],
      [
        "minimal",
        "🎧 Phân biệt cặp âm Đức"
      ]
    ],
    "phonemes": [
      {
        "sym": "aː (a dài)",
        "group": "vowels",
        "tag": "Nguyên âm dài",
        "word": "Tag",
        "ipa": "/taːk/",
        "vi": "ngày",
        "examples": [
          "Name /ˈnaːmə/ (tên)",
          "fahren /ˈfaːʁən/ (lái xe, đi)",
          "Straße /ˈʃtʁaːsə/ (đường phố)"
        ],
        "mouthVi": "Mở miệng rộng tự nhiên, lưỡi hạ thấp và NGÂN DÀI gấp đôi nguyên âm ngắn (/aː/), thường xuất hiện trước 1 phụ âm, chữ h câm hoặc aa.",
        "tipVi": "Độ dài nguyên âm trong tiếng Đức quyết định nghĩa từ (Staat /ʃtaːt/ = nhà nước vs Stadt /ʃtat/ = thành phố)!"
      },
      {
        "sym": "a (a ngắn)",
        "group": "vowels",
        "tag": "Nguyên âm ngắn",
        "word": "Stadt",
        "ipa": "/ʃtat/",
        "vi": "thành phố",
        "examples": [
          "Wasser /ˈvasɐ/ (nước)",
          "Kaffee /ˈkafe/ (cà phê)",
          "acht /axt/ (số tám)"
        ],
        "mouthVi": "Khẩu hình giống âm a nhưng dứt CỰC NGẮN và gọn (/a/), thường đứng trước 2 phụ âm trở lên (ss, tt, ck, cht).",
        "tipVi": "Đọc gọn, nảy ngay sang phụ âm theo sau mà không kéo ngân đuôi."
      },
      {
        "sym": "eː (e dài khép)",
        "group": "vowels",
        "tag": "Nguyên âm dài khép",
        "word": "Weg",
        "ipa": "/veːk/",
        "vi": "con đường",
        "examples": [
          "lesen /ˈleːzn̩/ (đọc)",
          "Lehrer /ˈleːʁɐ/ (giáo viên)",
          "Tee /teː/ (trà)"
        ],
        "mouthVi": "Khóe miệng hơi kéo ngang, mặt lưỡi nâng cao gần giống chữ \"ê\" tiếng Việt nhưng căng và ngân dài đều đặn (/eː/).",
        "tipVi": "Xuất hiện khi viết \"ee\", \"eh\" hoặc \"e\" đứng trước 1 phụ âm đơn (lesen, geben)."
      },
      {
        "sym": "ɛ (e ngắn mở)",
        "group": "vowels",
        "tag": "Nguyên âm ngắn mở",
        "word": "Bett",
        "ipa": "/bɛt/",
        "vi": "cái giường",
        "examples": [
          "essen /ˈɛsn̩/ (ăn)",
          "helfen /ˈhɛlfn̩/ (giúp đỡ)",
          "Wetter /ˈvɛtɐ/ (thời tiết)"
        ],
        "mouthVi": "Hạ hàm thấp hơn âm /eː/, miệng mở thoáng giống chữ \"e\" tiếng Việt và dứt thật ngắn gọn (/ɛ/).",
        "tipVi": "Phân biệt rõ /eː/ (\"ê\" dài căng trong beten - cầu nguyện) với /ɛ/ (\"e\" ngắn mở trong Betten - những chiếc giường)."
      },
      {
        "sym": "iː (i dài)",
        "group": "vowels",
        "tag": "Nguyên âm dài",
        "word": "wir",
        "ipa": "/viːɐ̯/",
        "vi": "chúng tôi",
        "examples": [
          "Musik /muˈziːk/ (âm nhạc)",
          "ihr /iːɐ̯/ (các bạn)",
          "Kino /ˈkiːno/ (rạp phim)"
        ],
        "mouthVi": "Lưỡi nâng cao sát vòm cứng phía trước, môi hơi dẹt căng và kéo dài âm /iː/ trong trẻo.",
        "tipVi": "Trong tiếng Đức âm /iː/ dài có thể được ghi bằng i, ih, ie hoặc ieh."
      },
      {
        "sym": "ɪ (i ngắn)",
        "group": "vowels",
        "tag": "Nguyên âm ngắn",
        "word": "mit",
        "ipa": "/mɪt/",
        "vi": "cùng với",
        "examples": [
          "bitte /ˈbɪtə/ (xin vui lòng)",
          "Zimmer /ˈtsɪmɐ/ (căn phòng)",
          "finden /ˈfɪndn̩/ (tìm thấy)"
        ],
        "mouthVi": "Lưỡi hơi thấp và thả lỏng hơn âm /iː/ một chút, phát âm thật ngắn gọn (/ɪ/, pha nhẹ giữa i và ê ngắn).",
        "tipVi": "Từ \"bitte\" hay \"immer\" có 2 phụ âm theo sau nên đọc ngắn gọn dứt khoát, không kéo ngân."
      },
      {
        "sym": "oː (o dài khép)",
        "group": "vowels",
        "tag": "Nguyên âm dài",
        "word": "Brot",
        "ipa": "/bʁoːt/",
        "vi": "bánh mì",
        "examples": [
          "groß /ɡʁoːs/ (to lớn)",
          "wohnen /ˈvoːnən/ (sống, cư trú)",
          "Boot /boːt/ (con thuyền)"
        ],
        "mouthVi": "Hai môi thu tròn rõ rệt hướng ra trước giống chữ \"ô\" tiếng Việt, giữ căng môi và ngân dài (/oː/).",
        "tipVi": "Không để môi trượt thành nguyên âm đôi \"ô-u\" (/oʊ/) như tiếng Anh — môi giữ cố định suốt âm!"
      },
      {
        "sym": "ɔ (o ngắn mở)",
        "group": "vowels",
        "tag": "Nguyên âm ngắn",
        "word": "kommen",
        "ipa": "/ˈkɔmən/",
        "vi": "đến",
        "examples": [
          "Sonne /ˈzɔnə/ (Mặt Trời)",
          "morgen /ˈmɔʁɡn̩/ (ngày mai)",
          "Koffer /ˈkɔfɐ/ (va-li)"
        ],
        "mouthVi": "Miệng mở rộng hơn âm /oː/, môi tròn vừa phải giống chữ \"o\" tiếng Việt và đọc dứt cực ngắn (/ɔ/).",
        "tipVi": "Trước hai phụ âm (mm, nn, ff) nguyên âm o luôn đọc mở ngắn là \"o\" chứ không đọc thành \"ô\"."
      },
      {
        "sym": "uː (u dài)",
        "group": "vowels",
        "tag": "Nguyên âm dài",
        "word": "gut",
        "ipa": "/ɡuːt/",
        "vi": "tốt",
        "examples": [
          "Schule /ˈʃuːlə/ (trường học)",
          "Uhr /uːɐ̯/ (đồng hồ, giờ)",
          "Zug /tsuːk/ (tàu hỏa)"
        ],
        "mouthVi": "Lưỡi lùi sau nâng cao, hai môi chu tròn nhỏ và căng, ngân dài âm /uː/ trầm ấm.",
        "tipVi": "Trong từ \"gut\" và \"Schule\" chỉ có 1 phụ âm theo sau nên âm u phải được kéo dài rõ rệt."
      },
      {
        "sym": "ʊ (u ngắn)",
        "group": "vowels",
        "tag": "Nguyên âm ngắn",
        "word": "Mutter",
        "ipa": "/ˈmʊtɐ/",
        "vi": "mẹ",
        "examples": [
          "Hund /hʊnt/ (con chó)",
          "Bus /bʊs/ (xe buýt)",
          "Stunde /ˈʃtʊndə/ (giờ học/tiếng)"
        ],
        "mouthVi": "Môi tròn lỏng hơn /uː/, đọc ngắn và gọn (/ʊ/) trước cụm hai phụ âm.",
        "tipVi": "Giữ âm ngắn dứt khoát để đối lập với /uː/ dài (Mutter /ˈmʊtɐ/ vs Mut /muːt/ = lòng dũng cảm)."
      },
      {
        "sym": "ə (Schwa -e)",
        "group": "vowels",
        "tag": "Âm lướt không nhấn",
        "word": "bitte",
        "ipa": "/ˈbɪtə/",
        "vi": "xin mời, làm ơn",
        "examples": [
          "Name /ˈnaːmə/ (tên)",
          "Schule /ˈʃuːlə/ (trường học)",
          "gefallen /ɡəˈfalən/ (làm hài lòng)"
        ],
        "mouthVi": "Miệng mở hờ hoàn toàn thả lỏng ở vị trí trung tâm, phát âm lướt nhẹ như chữ \"ơ\" cực ngắn không nhấn trọng âm (/ə/).",
        "tipVi": "Mọi chữ \"-e\" ở cuối từ tiếng Đức (bitte, danke, Straße, ich lerne) LUÔN ĐỌC RÕ là /-ə/ (\"ơ\" nhẹ), không bao giờ câm như tiếng Anh/Pháp!"
      },
      {
        "sym": "ɐ (-er cuối)",
        "group": "vowels",
        "tag": "Nguyên âm hóa -er",
        "word": "Lehrer",
        "ipa": "/ˈleːʁɐ/",
        "vi": "giáo viên",
        "examples": [
          "Mutter /ˈmʊtɐ/ (mẹ)",
          "besser /ˈbɛsɐ/ (tốt hơn)",
          "immer /ˈɪmɐ/ (luôn luôn)"
        ],
        "mouthVi": "Đuôi \"-er\" không nhấn trọng âm ở cuối từ hoặc tiền tố ver-/er- được nguyên âm hóa thành âm mở nhẹ /-ɐ/ (pha giữa \"ơ\" và \"a\" ngắn).",
        "tipVi": "Tuyệt đối không cong lưỡi đọc chữ r ở cuối từ \"besser\" hay \"Wasser\" — người Đức buông nhẹ thành âm /-ɐ/ rất êm!"
      },
      {
        "sym": "ä dài (/ɛː/)",
        "group": "umlaut",
        "tag": "Umlaut A dài",
        "word": "spät",
        "ipa": "/ʃpɛːt/",
        "vi": "muộn, trễ",
        "examples": [
          "Mädchen /ˈmɛːtçən/ (cô bé)",
          "wählen /ˈvɛːlən/ (lựa chọn, bầu cử)",
          "Käse /ˈkɛːzə/ (phô mai)"
        ],
        "mouthVi": "Hạ hàm mở vừa giống nguyên âm \"e\" tiếng Việt và NGÂN DÀI (/ɛː/) khi đứng trước 1 phụ âm hoặc chữ h câm.",
        "tipVi": "Khác với /eː/ (\"ê\" khép): chữ ä dài giữ miệng mở thoáng hơn (\"e\" dài)."
      },
      {
        "sym": "ä ngắn (/ɛ/)",
        "group": "umlaut",
        "tag": "Umlaut A ngắn",
        "word": "Äpfel",
        "ipa": "/ˈɛpfl̩/",
        "vi": "những quả táo",
        "examples": [
          "Länder /ˈlɛndɐ/ (các quốc gia)",
          "Hände /ˈhɛndə/ (đôi bàn tay)",
          "Bäcker /ˈbɛkɐ/ (thợ làm bánh)"
        ],
        "mouthVi": "Phát âm giống hệt âm /ɛ/ ngắn (\"e\" mở ngắn gọn), xuất hiện khi chữ ä đứng trước hai phụ âm trở lên.",
        "tipVi": "Luôn viết rõ dấu hai chấm trên ä vì đây là dấu hiệu số nhiều của hàng loạt danh từ gốc a (Apfel → Äpfel, Land → Länder)."
      },
      {
        "sym": "ö dài (/øː/)",
        "group": "umlaut",
        "tag": "Umlaut O dài",
        "word": "schön",
        "ipa": "/ʃøːn/",
        "vi": "đẹp, tuyệt vời",
        "examples": [
          "hören /ˈhøːʁən/ (nghe)",
          "möglich /ˈmøːklɪç/ (có thể)",
          "Öl /øːl/ (dầu ăn)"
        ],
        "mouthVi": "Đặt lưỡi nâng cao ở vị trí nói chữ \"Ê\", đồng thời THU TRÒN CĂNG HAI MÔI về phía trước như đang nói chữ \"Ô\" và ngân dài (/øː/).",
        "tipVi": "Công thức 3 giây: nói chữ \"êêê...\" rồi giữ nguyên lưỡi, từ từ chúm tròn hai môi lại → ra đúng âm /øː/ của schön!"
      },
      {
        "sym": "ö ngắn (/œ/)",
        "group": "umlaut",
        "tag": "Umlaut O ngắn",
        "word": "öffnen",
        "ipa": "/ˈœfnən/",
        "vi": "mở ra",
        "examples": [
          "zwölf /tsvœlf/ (số mười hai)",
          "Löffel /ˈlœfl̩/ (cái thìa)",
          "können /ˈkœnən/ (có thể)"
        ],
        "mouthVi": "Đặt lưỡi ở vị trí nói chữ \"E\" mở, đồng thời thu tròn nhẹ hai môi như nói chữ \"O\" và phát âm thật ngắn gọn (/œ/).",
        "tipVi": "Đừng đọc \"können\" hay \"zwölf\" thành chữ \"ơ\" bẹt môi tiếng Việt; hai môi bắt buộc phải hơi tròn hướng ra trước!"
      },
      {
        "sym": "ü dài (/yː/)",
        "group": "umlaut",
        "tag": "Umlaut U dài",
        "word": "über",
        "ipa": "/ˈyːbɐ/",
        "vi": "về, phía trên",
        "examples": [
          "Bücher /ˈbyːçɐ/ (những cuốn sách)",
          "natürlich /naˈtyːɐ̯lɪç/ (tất nhiên)",
          "grün /ɡʁyːn/ (màu xanh lá)"
        ],
        "mouthVi": "Nâng lưỡi cao sát vòm trước như đang nói chữ \"I\", đồng thời CHU TRÒN NHỎ HAI MÔI như đang huýt sáo (\"U\") và ngân dài (/yː/).",
        "tipVi": "Công thức 3 giây: ngân dài chữ \"iii...\" rồi giữ chặt lưỡi, chu tròn nhỏ hai môi lại → ra chuẩn âm /yː/ của Bücher!"
      },
      {
        "sym": "ü ngắn (/ʏ/)",
        "group": "umlaut",
        "tag": "Umlaut U ngắn",
        "word": "Glück",
        "ipa": "/ɡlʏk/",
        "vi": "hạnh phúc, may mắn",
        "examples": [
          "fünf /fʏnf/ (số năm)",
          "müssen /ˈmʏsn̩/ (phải)",
          "Küche /ˈkʏçə/ (nhà bếp)"
        ],
        "mouthVi": "Lưỡi ở vị trí âm /ɪ/ ngắn kết hợp hai môi chu tròn nhẹ và dứt hơi cực gọn (/ʏ/) trước cụm hai phụ âm.",
        "tipVi": "Tập cặp đối lập: müssen (/ˈmʏsn̩/ - phải, tròn môi trước) vs muss (/mʊs/ - ngôi ich/er, tròn môi sau)."
      },
      {
        "sym": "ei · ai (/aɪ/)",
        "group": "diphthongs",
        "tag": "Nguyên âm đôi /aɪ/",
        "word": "mein",
        "ipa": "/maɪ̯n/",
        "vi": "của tôi",
        "examples": [
          "Zeit /tsaɪ̯t/ (thời gian)",
          "arbeiten /ˈaʁbaɪ̯tn̩/ (làm việc)",
          "Mai /maɪ̯/ (tháng Năm)"
        ],
        "mouthVi": "Cả \"ei\" và \"ai\" trong tiếng Đức ĐỀU ĐỌC LÀ /aɪ/ (\"ai\"): mở miệng sáng ở \"a\" rồi lướt mượt lên \"i\".",
        "tipVi": "Mẹo không bao giờ nhầm với tiếng Anh: nhìn chữ cái ĐỨNG SAU trong \"e-I\" → chữ I nhắc đọc là \"AI\" (mein, eins, Wein)!"
      },
      {
        "sym": "ie (/iː/)",
        "group": "diphthongs",
        "tag": "Ký hiệu âm i dài",
        "word": "Wien",
        "ipa": "/viːn/",
        "vi": "thủ đô Viên (Áo)",
        "examples": [
          "lieben /ˈliːbn̩/ (yêu thương)",
          "spielen /ˈʃpiːlən/ (chơi)",
          "sieben /ˈziːbn̩/ (số bảy)"
        ],
        "mouthVi": "Cụm chữ \"ie\" trong tiếng Đức KHÔNG đọc là nguyên âm đôi mà chữ \"e\" đóng vai trò kéo dài chữ \"i\" thành âm /iː/ ngân dài (\"ii\")!",
        "tipVi": "Nhìn chữ cái đứng trước/sau: \"ei\" đọc là AI (Wein = rượu vang), còn \"ie\" đọc là II dài (Wien = thủ đô Viên)!"
      },
      {
        "sym": "au (/aʊ/)",
        "group": "diphthongs",
        "tag": "Nguyên âm đôi /aʊ/",
        "word": "Haus",
        "ipa": "/haʊ̯s/",
        "vi": "ngôi nhà",
        "examples": [
          "Auto /ˈaʊ̯to/ (xe ô tô)",
          "kaufen /ˈkaʊ̯fn̩/ (mua)",
          "auch /aʊ̯x/ (cũng)"
        ],
        "mouthVi": "Mở rộng miệng đọc âm \"a\" sáng rồi thu tròn hai môi lướt mượt về âm \"u\" (/aʊ/, giống vần \"au\" tiếng Việt).",
        "tipVi": "Trong tiếng Anh \"au\" thường đọc thành /ɔː/ (auto), nhưng trong tiếng Đức \"Auto\" luôn đọc rõ là \"Au-to\"!"
      },
      {
        "sym": "eu · äu (/ɔʏ/)",
        "group": "diphthongs",
        "tag": "Nguyên âm đôi /ɔʏ/",
        "word": "Deutsch",
        "ipa": "/dɔʏ̯tʃ/",
        "vi": "tiếng Đức",
        "examples": [
          "Freund /fʁɔʏ̯nt/ (người bạn)",
          "heute /ˈhɔʏ̯tə/ (hôm nay)",
          "Häuser /ˈhɔʏ̯zɐ/ (những ngôi nhà)"
        ],
        "mouthVi": "Cả \"eu\" và \"äu\" đều phát âm giống hệt nhau là /ɔʏ/: tròn môi ở \"o\" rồi lướt lên âm trước tròn nhẹ (nghe giống vần \"oi\").",
        "tipVi": "Tuyệt đối không đọc Euro hay Europa thành \"Ơ-rô\" — trong tiếng Đức đọc là /ˈɔʏʁo/ (\"Oi-rô\") và /dɔʏtʃ/ (\"Đoi-chờ\")!"
      },
      {
        "sym": "ß (/s/)",
        "group": "consonants",
        "tag": "Phụ âm Eszett",
        "word": "Straße",
        "ipa": "/ˈʃtʁaːsə/",
        "vi": "đường phố",
        "examples": [
          "groß /ɡʁoːs/ (to lớn)",
          "heißen /ˈhaɪ̯sn̩/ (tên là)",
          "Grüße /ˈɡʁyːsə/ (lời chào)"
        ],
        "mouthVi": "Phát âm là âm /s/ vô thanh sắc nét (không rung họng), đồng thời báo hiệu nguyên âm hoặc nguyên âm đôi đứng ngay trước nó LUÔN ĐỌC DÀI.",
        "tipVi": "Quy tắc chính tả chuẩn: sau nguyên âm dài hoặc nguyên âm đôi viết ß (Straße, groß, Fuß); sau nguyên âm ngắn viết ss (essen, Fluss)."
      },
      {
        "sym": "ch (Ich-Laut /ç/)",
        "group": "consonants",
        "tag": "Âm ch mềm vòm trước",
        "word": "ich",
        "ipa": "/ɪç/",
        "vi": "tôi",
        "examples": [
          "sprechen /ˈʃpʁɛçn̩/ (nói)",
          "Milch /mɪlç/ (sữa)",
          "wichtig /ˈvɪçtɪç/ (quan trọng)"
        ],
        "mouthVi": "Xuất hiện sau e, i, ä, ö, ü, ei, eu/äu và sau phụ âm l/n/r (hoặc đuôi -ig): đầu lưỡi tì răng dưới, nâng mặt lưỡi sát vòm cứng thổi hơi êm như tiếng mèo khè nhẹ (/ç/).",
        "tipVi": "Tuyệt đối không chu môi đọc \"ich\" thành \"ích-sờ\" (/ɪʃ/) hay \"ích-kờ\" (/ɪk/) — giữ môi dẹt tự nhiên thổi hơi qua mặt lưỡi!"
      },
      {
        "sym": "ch (Ach-Laut /x/)",
        "group": "consonants",
        "tag": "Âm ch sâu cuống họng",
        "word": "Buch",
        "ipa": "/buːx/",
        "vi": "cuốn sách",
        "examples": [
          "machen /ˈmaxn̩/ (làm)",
          "Nacht /naxt/ (ban đêm)",
          "auch /aʊ̯x/ (cũng)"
        ],
        "mouthVi": "Xuất hiện CHỈ SAU 4 âm sau: a, o, u và au. Nâng cuống lưỡi gần ngạc mềm tạo luồng hơi ma xát sâu ở họng giống chữ \"kh\" tiếng Việt (/x/).",
        "tipVi": "Mẹo nhớ cực nhanh: chỉ sau \"A - O - U - AU\" mới đọc là Ach-Laut (/x/ như \"kh\"); mọi vị trí còn lại đọc mềm Ich-Laut (/ç/)!"
      },
      {
        "sym": "sch (/ʃ/)",
        "group": "consonants",
        "tag": "Âm xát chu môi",
        "word": "Schule",
        "ipa": "/ˈʃuːlə/",
        "vi": "trường học",
        "examples": [
          "Tisch /tɪʃ/ (cái bàn)",
          "schreiben /ˈʃʁaɪ̯bn̩/ (viết)",
          "Fisch /fɪʃ/ (con cá)"
        ],
        "mouthVi": "Ba chữ cái s-c-h ghép lại thành 1 âm duy nhất /ʃ/: chu tròn hai môi rõ về phía trước và thổi luồng hơi dày ấm (như ra hiệu \"Suỵt!\").",
        "tipVi": "Chu môi mạnh và dày hơi hơn chữ \"s\" Bắc Bộ để tách bạch hoàn toàn với âm /s/ và âm Ich-Laut /ç/."
      },
      {
        "sym": "sp- (/ʃp/)",
        "group": "consonants",
        "tag": "Cụm sp- đầu âm tiết",
        "word": "Sprache",
        "ipa": "/ˈʃpʁaːxə/",
        "vi": "ngôn ngữ",
        "examples": [
          "spielen /ˈʃpiːlən/ (chơi)",
          "spät /ʃpɛːt/ (muộn)",
          "Sport /ʃpɔʁt/ (thể thao)"
        ],
        "mouthVi": "Khi \"sp-\" đứng ở ĐẦU TỪ hoặc đầu gốc từ ghép, chữ s tự động chuyển thành âm chu môi /ʃ/ → đọc là /ʃp-/ (\"sh-p\")!",
        "tipVi": "Đừng đọc Sport hay spielen bằng âm s thẳng răng như tiếng Anh; phải chu môi đọc là \"Sh-port\", \"sh-pilen\"!"
      },
      {
        "sym": "st- (/ʃt/)",
        "group": "consonants",
        "tag": "Cụm st- đầu âm tiết",
        "word": "Stadt",
        "ipa": "/ʃtat/",
        "vi": "thành phố",
        "examples": [
          "Straße /ˈʃtʁaːsə/ (đường phố)",
          "Student /ʃtuˈdɛnt/ (sinh viên)",
          "verstehen /fɛɐ̯ˈʃteːən/ (hiểu)"
        ],
        "mouthVi": "Khi \"st-\" đứng ở ĐẦU TỪ hoặc đầu gốc từ (như ver-stehen), chữ s luôn đọc chu môi thành /ʃt-/ (\"sh-t\")! (Ở giữa/cuối từ như gestern vẫn đọc /st/).",
        "tipVi": "Student và Straße bắt đầu bằng âm chu môi /ʃt-/, không đọc \"x-tu-đần\" như tiếng Anh!"
      },
      {
        "sym": "z (/ts/)",
        "group": "consonants",
        "tag": "Âm tắc – xát đầu lưỡi",
        "word": "Zeit",
        "ipa": "/tsaɪ̯t/",
        "vi": "thời gian",
        "examples": [
          "Zimmer /ˈtsɪmɐ/ (căn phòng)",
          "Zug /tsuːk/ (tàu hỏa)",
          "zwei /tsvaɪ̯/ (số hai)"
        ],
        "mouthVi": "Chữ \"z\" trong tiếng Đức LUÔN LUÔN đọc là âm bật xát sắc bén /ts/ (đầu lưỡi chạm răng bật liền âm t+s trong 1 nhịp, vô thanh)!",
        "tipVi": "Bẫy số 1 cho người biết tiếng Anh: chữ \"z\" Đức không bao giờ đọc rung êm /z/ như \"zoo\", mà luôn bật đanh là /ts/ (Zoo → /tsoː/)!"
      },
      {
        "sym": "w (/v/)",
        "group": "consonants",
        "tag": "Âm môi – răng hữu thanh",
        "word": "Wasser",
        "ipa": "/ˈvasɐ/",
        "vi": "nước",
        "examples": [
          "wohnen /ˈvoːnən/ (sống ở)",
          "Welt /vɛlt/ (thế giới)",
          "warum /vaˈʁʊm/ (tại sao)"
        ],
        "mouthVi": "Chữ \"w\" tiếng Đức đọc giống hệt chữ \"v\" tiếng Việt (/v/): răng cửa trên chạm nhẹ môi dưới và làm rung dây thanh quản.",
        "tipVi": "Không chu tròn hai môi đọc thành /w/ như tiếng Anh (\"water\") — Wasser đọc rõ là \"Va-xơ\"!"
      },
      {
        "sym": "v (/f/)",
        "group": "consonants",
        "tag": "Chữ V thuần Đức",
        "word": "Vater",
        "ipa": "/ˈfaːtɐ/",
        "vi": "cha, bố",
        "examples": [
          "vier /fiːɐ̯/ (số bốn)",
          "verstehen /fɛɐ̯ˈʃteːən/ (hiểu)",
          "von /fɔn/ (của, từ)"
        ],
        "mouthVi": "Trong mọi từ thuần Đức và tiền tố \"ver-/vor-\", chữ \"v\" đọc vô thanh là /f/ (giống chữ \"ph\" tiếng Việt)! (Chỉ từ vay mượn Latin như Vase, Universität mới đọc /v/).",
        "tipVi": "Ghi nhớ cặp đổi vai thú vị: chữ W đọc là /v/ (Wasser), còn chữ V thuần Đức lại đọc là /f/ (Vater, vier, viel)!"
      },
      {
        "sym": "j (/j/)",
        "group": "consonants",
        "tag": "Bán nguyên âm mặt lưỡi",
        "word": "ja",
        "ipa": "/jaː/",
        "vi": "vâng, có",
        "examples": [
          "Jahr /jaːɐ̯/ (năm)",
          "jung /jʊŋ/ (trẻ tuổi)",
          "jetzt /jɛtst/ (bây giờ)"
        ],
        "mouthVi": "Mặt lưỡi nâng nhẹ sát vòm cứng phát âm êm mượt /j/, giống chữ \"d/gi\" miền Nam Việt Nam (\"da\", \"dết-x-tờ\").",
        "tipVi": "Đừng đọc chữ \"j\" tiếng Đức thành âm /dʒ/ chu môi như \"job / July\" của tiếng Anh (Jahr = /jaːɐ̯/, Juli = /ˈjuːli/)!"
      },
      {
        "sym": "r (/ʁ/)",
        "group": "consonants",
        "tag": "Âm R lưỡi gà / họng",
        "word": "Reise",
        "ipa": "/ˈʁaɪ̯zə/",
        "vi": "chuyến đi, hành trình",
        "examples": [
          "rot /ʁoːt/ (màu đỏ)",
          "Brot /bʁoːt/ (bánh mì)",
          "sprechen /ˈʃpʁɛçn̩/ (nói)"
        ],
        "mouthVi": "Khi đứng đầu âm tiết hoặc sau phụ âm: đầu lưỡi nằm yên dưới răng dưới, nâng nhẹ cuống lưỡi gần lưỡi gà tạo độ rung xát êm ở họng sau (/ʁ/, như súc miệng nhẹ).",
        "tipVi": "Không cong đầu lưỡi như chữ \"r\" tiếng Mỹ; giữ đầu lưỡi nằm thấp phía trước và rung nhẹ ở cuống họng."
      },
      {
        "sym": "s đầu (/z/)",
        "group": "consonants",
        "tag": "Chữ s hữu thanh trước nguyên âm",
        "word": "Sonne",
        "ipa": "/ˈzɔnə/",
        "vi": "Mặt Trời",
        "examples": [
          "sehen /ˈzeːən/ (nhìn thấy)",
          "sieben /ˈziːbn̩/ (số bảy)",
          "lesen /ˈleːzn̩/ (đọc)"
        ],
        "mouthVi": "Chữ \"s\" đơn đứng TRƯỚC nguyên âm ở đầu từ hoặc giữa hai nguyên âm luôn đọc HỮU THANH rung dây thanh quản là /z/!",
        "tipVi": "Ngược lại, chữ s ở cuối từ (Haus, Bus) hoặc viết đôi \"ss/ß\" thì đọc vô thanh /s/ không rung họng."
      },
      {
        "sym": "ng (/ŋ/)",
        "group": "consonants",
        "tag": "Âm mũi ngạc mềm",
        "word": "Übung",
        "ipa": "/ˈyːbʊŋ/",
        "vi": "bài luyện tập",
        "examples": [
          "singen /ˈzɪŋən/ (ca hát)",
          "lang /laŋ/ (dài)",
          "Wohnung /ˈvoːnʊŋ/ (căn hộ)"
        ],
        "mouthVi": "Cuống lưỡi chạm ngạc mềm ngân âm mũi /ŋ/ giống chữ \"ng\" tiếng Việt, nhưng TUYỆT ĐỐI không bật thêm âm /g/ hay /k/ ở phía sau và không phồng ngậm môi!",
        "tipVi": "Từ \"singen\" đọc mượt là /ˈzɪ-ŋən/ (nối âm mũi luôn), đừng đọc tách thành \"zin-gần\" như chữ \"finger\" tiếng Anh!"
      },
      {
        "sym": "pf (/pf/)",
        "group": "consonants",
        "tag": "Tắc – xát môi răng",
        "word": "Apfel",
        "ipa": "/ˈapfl̩/",
        "vi": "quả táo",
        "examples": [
          "Pferd /pfeːɐ̯t/ (con ngựa)",
          "Pflege /ˈpfleːɡə/ (điều dưỡng, chăm sóc)",
          "Kopf /kɔpf/ (cái đầu)"
        ],
        "mouthVi": "Mím hai môi nén hơi của âm /p/ trong khi răng trên đã chuẩn bị chạm môi dưới, bật mở liền mạch sang luồng hơi /f/ trong 1 nhịp duy nhất (/pf/).",
        "tipVi": "Đừng bỏ mất âm /p/ ở đầu từ Pferd hay Pflege — hãy mím môi bật nhẹ \"p-f\" liền hơi thật gọn."
      },
      {
        "sym": "qu (/kv/)",
        "group": "consonants",
        "tag": "Tổ hợp chữ qu",
        "word": "Quelle",
        "ipa": "/ˈkvɛlə/",
        "vi": "nguồn, suối",
        "examples": [
          "Qualität /kvaliˈtɛːt/ (chất lượng)",
          "bequem /bəˈkveːm/ (thoải mái)",
          "Quadrat /kvaˈdʁaːt/ (hình vuông)"
        ],
        "mouthVi": "Cụm chữ \"qu\" trong tiếng Đức LUÔN phát âm là /kv/ (âm k kết hợp ngay với răng trên chạm môi dưới /v/), KHÔNG đọc chu môi /kw/!",
        "tipVi": "Từ \"bequem\" (thoải mái) đọc là /bəˈkveːm/ (\"bơ-kvêm\"), tuyệt đối không đọc \"bơ-quêm\"!"
      },
      {
        "sym": "tsch (/tʃ/)",
        "group": "consonants",
        "tag": "Âm tắc – xát chu môi",
        "word": "Deutsch",
        "ipa": "/dɔʏ̯tʃ/",
        "vi": "tiếng Đức",
        "examples": [
          "tschüss /tʃʏs/ (tạm biệt nhé)",
          "entschuldigen /ɛntˈʃʊldɪɡn̩/ (xin lỗi)",
          "Kühlschrank → Matsch /matʃ/ (bùn)"
        ],
        "mouthVi": "Đầu lưỡi chạm nướu nén hơi âm /t/ đồng thời chu tròn môi phóng luồng hơi dày sang âm /ʃ/ trong một nhịp bật sắc (/tʃ/).",
        "tipVi": "Chu môi tròn rõ khi bật âm cuối trong \"Deutsch\" và đầu từ \"Tschüss!\" để âm dày chuẩn bản xứ."
      }
    ],
    "minimalPairs": [
      {
        "id": "de_mp1",
        "pairLabel": "ü (/yː/ tròn môi trước) vs u (/uː/ sau)",
        "a": {
          "word": "Bücher",
          "ipa": "/ˈbyːçɐ/",
          "vi": "những cuốn sách"
        },
        "b": {
          "word": "Buchen",
          "ipa": "/ˈbuːxn̩/",
          "vi": "đặt chỗ / cây dẻ gai"
        },
        "hintVi": "Bücher nâng lưỡi chữ \"i\" + tròn môi + Ich-Laut /ç/; Buchen lùi lưỡi chữ \"u\" + Ach-Laut /x/."
      },
      {
        "id": "de_mp2",
        "pairLabel": "ö (/øː/ Umlaut) vs o (/oː/ tròn sau)",
        "a": {
          "word": "schon",
          "ipa": "/ʃoːn/",
          "vi": "đã... rồi"
        },
        "b": {
          "word": "schön",
          "ipa": "/ʃøːn/",
          "vi": "đẹp, tuyệt vời"
        },
        "hintVi": "schon đọc \"ô\" kéo dài; schön nâng lưỡi \"ê\" trong khi môi vẫn giữ tròn \"ô\"."
      },
      {
        "id": "de_mp3",
        "pairLabel": "ei (/aɪ/) vs ie (/iː/)",
        "a": {
          "word": "Wein",
          "ipa": "/vaɪ̯n/",
          "vi": "rượu vang"
        },
        "b": {
          "word": "Wien",
          "ipa": "/viːn/",
          "vi": "thủ đô Viên (Áo)"
        },
        "hintVi": "ei luôn đọc là \"ai\" (/vaɪn/); ie luôn đọc là \"ii\" dài (/viːn/)."
      },
      {
        "id": "de_mp4",
        "pairLabel": "Nguyên âm dài trước ß vs ngắn trước ss",
        "a": {
          "word": "Maße",
          "ipa": "/ˈmaːsə/",
          "vi": "số đo, kích thước"
        },
        "b": {
          "word": "Masse",
          "ipa": "/ˈmasə/",
          "vi": "khối lượng, đám đông"
        },
        "hintVi": "Trước ß nguyên âm a ngân dài gấp đôi (/maːsə/); trước ss nguyên âm a dứt cực ngắn (/masə/)."
      },
      {
        "id": "de_mp5",
        "pairLabel": "Ich-Laut (/ç/) vs Ach-Laut (/x/)",
        "a": {
          "word": "Kirche",
          "ipa": "/ˈkɪʁçə/",
          "vi": "nhà thờ (Ich-Laut)"
        },
        "b": {
          "word": "kochen",
          "ipa": "/ˈkɔxn̩/",
          "vi": "nấu ăn (Ach-Laut)"
        },
        "hintVi": "Sau r/i/e đọc mềm qua mặt lưỡi /ç/; sau a/o/u/au đọc xát sâu ở cuống họng /x/."
      },
      {
        "id": "de_mp6",
        "pairLabel": "Nguyên âm dài /aː/ vs ngắn /a/",
        "a": {
          "word": "Staat",
          "ipa": "/ʃtaːt/",
          "vi": "nhà nước, quốc gia"
        },
        "b": {
          "word": "Stadt",
          "ipa": "/ʃtat/",
          "vi": "thành phố"
        },
        "hintVi": "Staat (aa) ngân dài gấp đôi; Stadt (dt) đọc dứt cực ngắn."
      }
    ]
  },
  "ja": {
    "unitName": "âm Kana",
    "primaryVoiceLabel": "🔊 Giọng Nữ Tokyo (Nanami)",
    "secondaryVoiceLabel": "🎙 Giọng Nam Tokyo (Keita)",
    "primaryLocale": "ja-JP",
    "primaryGender": "female",
    "secondaryLocale": "ja-JP",
    "secondaryGender": "male",
    "srLang": "ja-JP",
    "tabs": [
      [
        "all",
        "Tất cả 108 Âm Kana"
      ],
      [
        "seion",
        "Chữ cơ bản Seion (46 âm)"
      ],
      [
        "dakuon",
        "Âm đục & Bán đục (25 âm)"
      ],
      [
        "yoon",
        "Âm ghép Yōon (33 âm)"
      ],
      [
        "special",
        "Âm đặc biệt & Mora (4 âm)"
      ],
      [
        "minimal",
        "🎧 Phân biệt Trường âm & Xúc âm"
      ]
    ],
    "phonemes": [
      {
        "sym": "あ · ア (a)",
        "group": "seion",
        "tag": "Hàng Nguyên âm",
        "word": "あさ (朝)",
        "ipa": "asa · /a/",
        "vi": "buổi sáng",
        "examples": [
          "あおい aoi (màu xanh)",
          "あめ ame (cơn mưa)",
          "アジア Ajia (châu Á)"
        ],
        "mouthVi": "Mở miệng vừa phải, tự nhiên và gọn 1 phách nhịp Mora, không kéo dài lê thê.",
        "tipVi": "Hiragana あ dùng cho từ thuần Nhật; Katakana ア dùng cho từ ngoại lai."
      },
      {
        "sym": "い · イ (i)",
        "group": "seion",
        "tag": "Hàng Nguyên âm",
        "word": "いえ (家)",
        "ipa": "ie · /i/",
        "vi": "ngôi nhà",
        "examples": [
          "いぬ inu (con chó)",
          "いま ima (bây giờ)",
          "インド Indo (Ấn Độ)"
        ],
        "mouthVi": "Khóe miệng hơi mở ngang tự nhiên, lưỡi nâng cao phía trước, giữ gọn đúng 1 phách.",
        "tipVi": "Không căng kéo dài như âm /iː/ tiếng Anh trừ khi có trường âm đi sau."
      },
      {
        "sym": "う · ウ (u)",
        "group": "seion",
        "tag": "Hàng Nguyên âm",
        "word": "うみ (海)",
        "ipa": "umi · /u/",
        "vi": "biển",
        "examples": [
          "うえ ue (phía trên)",
          "うた uta (bài hát)",
          "ウール uuru (len)"
        ],
        "mouthVi": "ĐẶC TRƯNG NHẬT NGỮ: Hai môi thả lỏng hơi dẹt (KHÔNG chu tròn nhô môi ra trước), âm nghe pha giữa \"u\" và \"ư\" (/ɯ/).",
        "tipVi": "Chu môi quá tròn khi đọc う sẽ làm tất cả các cột く, す, つ, ふ bị lệch giọng khỏi chuẩn Tokyo!"
      },
      {
        "sym": "え · エ (e)",
        "group": "seion",
        "tag": "Hàng Nguyên âm",
        "word": "えき (駅)",
        "ipa": "eki · /e/",
        "vi": "nhà ga",
        "examples": [
          "えんぴつ enpitsu (bút chì)",
          "えいが eiga (bộ phim)",
          "エアコン eakon (điều hòa)"
        ],
        "mouthVi": "Miệng mở vừa nằm giữa chữ \"ê\" và chữ \"e\" tiếng Việt, sáng và gọn 1 phách.",
        "tipVi": "Khi sau cột え có thêm chữ い (えいが, せんせい), kéo dài âm \"êê\" đủ 2 phách nhịp!"
      },
      {
        "sym": "お · オ (o)",
        "group": "seion",
        "tag": "Hàng Nguyên âm",
        "word": "おちゃ (お茶)",
        "ipa": "ocha · /o/",
        "vi": "trà xanh",
        "examples": [
          "おと oto (âm thanh)",
          "おかし okashi (bánh kẹo)",
          "オフィス ofisu (văn phòng)"
        ],
        "mouthVi": "Môi hơi tròn vừa phải, hàm mở hơn chữ \"ô\" tiếng Việt một chút (giữa \"ô\" và \"o\").",
        "tipVi": "Khi sau cột お có chữ う (おう, こうこう), kéo dài âm \"ôô\" đủ 2 phách nhịp."
      },
      {
        "sym": "か · カ (ka)",
        "group": "seion",
        "tag": "Hàng KA",
        "word": "かさ (傘)",
        "ipa": "kasa · /ka/",
        "vi": "cái ô (dù)",
        "examples": [
          "かぞく kazoku (gia đình)",
          "かわ kawa (dòng sông)",
          "カメラ kamera (máy ảnh)"
        ],
        "mouthVi": "Cuống lưỡi chạm nhẹ ngạc mềm bật âm /k/ vừa phải (bật hơi nhẹ hơn k tiếng Anh) ghép gọn với a.",
        "tipVi": "Ở đầu từ hơi bật nhẹ, ở giữa từ đọc rất êm và đều phách."
      },
      {
        "sym": "き · キ (ki)",
        "group": "seion",
        "tag": "Hàng KA",
        "word": "き (木)",
        "ipa": "ki · /ki/",
        "vi": "cái cây",
        "examples": [
          "きのう kinou (hôm qua)",
          "きせつ kisetsu (mùa)",
          "キッチン kitchin (nhà bếp)"
        ],
        "mouthVi": "Mặt lưỡi nâng gần vòm cứng phát âm /kʲi/ thanh sáng, gọn 1 phách.",
        "tipVi": "Trong từ 好き (suki - thích) khi nói nhanh, nguyên âm i sau k trước phụ âm vô thanh thường lướt nhẹ."
      },
      {
        "sym": "く · ク (ku)",
        "group": "seion",
        "tag": "Hàng KA",
        "word": "くつ (靴)",
        "ipa": "kutsu · /ku/",
        "vi": "đôi giày",
        "examples": [
          "くに kuni (đất nước)",
          "くるま kuruma (ô tô)",
          "クラス kurasu (lớp học)"
        ],
        "mouthVi": "Phụ âm /k/ ghép với nguyên âm う KHÔNG tròn môi (nghe giữa \"ku\" và \"kư\" rất nhẹ).",
        "tipVi": "Ở cuối từ ngoại lai Katakana (ミルク miruku, マイク maiku), âm ク lướt cực nhẹ không nhấn mạnh."
      },
      {
        "sym": "け · ケ (ke)",
        "group": "seion",
        "tag": "Hàng KA",
        "word": "けさ (今朝)",
        "ipa": "kesa · /ke/",
        "vi": "sáng nay",
        "examples": [
          "けしき keshiki (phong cảnh)",
          "とけい tokei (đồng hồ)",
          "ケーキ keeki (bánh kem)"
        ],
        "mouthVi": "Phụ âm /k/ ghép với nguyên âm /e/ vừa, đều đặn đúng 1 phách Mora.",
        "tipVi": "Từ 時計 (tokei) có け + い nên đọc ngân dài \"to-kêê\" 3 phách."
      },
      {
        "sym": "こ · コ (ko)",
        "group": "seion",
        "tag": "Hàng KA",
        "word": "こども (子供)",
        "ipa": "kodomo · /ko/",
        "vi": "trẻ em",
        "examples": [
          "こえ koe (giọng nói)",
          "こころ kokoro (trái tim)",
          "コーヒー koohii (cà phê)"
        ],
        "mouthVi": "Phụ âm /k/ ghép với nguyên âm /o/ tròn vừa, gọn gàng.",
        "tipVi": "Chú ý phân biệt nét chữ Katakana コ (góc vuông khép phải) với ユ (yu)."
      },
      {
        "sym": "さ · サ (sa)",
        "group": "seion",
        "tag": "Hàng SA",
        "word": "さくら (桜)",
        "ipa": "sakura · /sa/",
        "vi": "hoa anh đào",
        "examples": [
          "さかな sakana (con cá)",
          "さんぽ sanpo (đi dạo)",
          "サラダ sarada (món xa-lát)"
        ],
        "mouthVi": "Đầu lưỡi tiến gần mặt sau răng cửa tạo âm xát nhẹ /s/ thẳng môi (không uốn cong lưỡi như sh).",
        "tipVi": "Đọc nhẹ nhàng như chữ \"x\" tiếng Việt, không cong lưỡi."
      },
      {
        "sym": "し · シ (shi)",
        "group": "seion",
        "tag": "Hàng SA (Biến âm)",
        "word": "しごと (仕事)",
        "ipa": "shigoto · /shi/",
        "vi": "công việc",
        "examples": [
          "しんぶん shinbun (tờ báo)",
          "しお shio (muối)",
          "シャツ shatsu (áo sơ mi)"
        ],
        "mouthVi": "BIẾN ÂM QUAN TRỌNG: Không đọc \"si\", mà nâng mặt lưỡi xát êm thành /ɕi/ (\"shi\" mềm, không chu môi quá dày).",
        "tipVi": "Mẹo nhớ nét Katakana シ (shi): 2 nét chấm xếp ngang hất từ DƯỚI LÊN (khác ツ tsu sổ từ trên xuống)!"
      },
      {
        "sym": "す · ス (su)",
        "group": "seion",
        "tag": "Hàng SA",
        "word": "すし (寿司)",
        "ipa": "sushi · /su/",
        "vi": "món sushi",
        "examples": [
          "すき suki (yêu thích)",
          "すこし sukoshi (một chút)",
          "スマホ sumaho (điện thoại)"
        ],
        "mouthVi": "Âm xát /s/ ghép với nguyên âm う không tròn môi (nghe pha nhẹ giữa \"su\" và \"xư\").",
        "tipVi": "Ở đuôi câu lịch sự です (desu) và ます (masu), nguyên âm u của す được vô thanh hóa chỉ còn tiếng xì nhẹ /-s/."
      },
      {
        "sym": "せ · セ (se)",
        "group": "seion",
        "tag": "Hàng SA",
        "word": "せかい (世界)",
        "ipa": "sekai · /se/",
        "vi": "thế giới",
        "examples": [
          "せんせい sensei (thầy cô)",
          "せなか senaka (lưng)",
          "セーター seetaa (áo len)"
        ],
        "mouthVi": "Âm /s/ thẳng lưỡi ghép với nguyên âm /e/ sáng gọn 1 phách.",
        "tipVi": "Từ 先生 (sensei) có 4 phách nhịp đều nhau: se - n - se - e."
      },
      {
        "sym": "そ · ソ (so)",
        "group": "seion",
        "tag": "Hàng SA",
        "word": "そら (空)",
        "ipa": "sora · /so/",
        "vi": "bầu trời",
        "examples": [
          "そと soto (bên ngoài)",
          "そうじ souji (dọn dẹp)",
          "ソファ sofa (ghế sofa)"
        ],
        "mouthVi": "Âm /s/ nhẹ ghép với nguyên âm /o/ tròn vừa.",
        "tipVi": "Phân biệt Katakana ソ (so - nét phẩy sổ từ TRÊN XUỐNG) với ン (n - nét hất từ dưới lên)."
      },
      {
        "sym": "た · タ (ta)",
        "group": "seion",
        "tag": "Hàng TA",
        "word": "たべもの (食べ物)",
        "ipa": "tabemono · /ta/",
        "vi": "đồ ăn",
        "examples": [
          "たかい takai (cao, đắt)",
          "たまご tamago (quả trứng)",
          "タクシー takushii (xe taxi)"
        ],
        "mouthVi": "Đầu lưỡi chạm nướu răng trên bật âm /t/ gọn, hơi bật nhẹ hơn tiếng Anh nhưng rõ hơn chữ \"t\" tiếng Việt một chút.",
        "tipVi": "Đừng đọc thành chữ \"th\" quá nhiều gió; giữ âm /t/ sáng và gọn."
      },
      {
        "sym": "ち · チ (chi)",
        "group": "seion",
        "tag": "Hàng TA (Biến âm)",
        "word": "ちかてつ (地下鉄)",
        "ipa": "chikatetsu · /chi/",
        "vi": "tàu điện ngầm",
        "examples": [
          "ちいさい chiisai (nhỏ bé)",
          "ちず chizu (bản đồ)",
          "チーズ chiizu (phô mai)"
        ],
        "mouthVi": "BIẾN ÂM HÀNG TA: Không có âm \"ti\" thuần Nhật — chữ ち đọc là âm tắc xát mặt lưỡi /tɕi/ (gần chữ \"chi\" bật nhẹ hơi).",
        "tipVi": "Môi không chu tròn nặng; nâng mặt lưỡi chạm vòm cứng bật êm \"chi\"."
      },
      {
        "sym": "つ · ツ (tsu)",
        "group": "seion",
        "tag": "Hàng TA (Biến âm)",
        "word": "つくえ (机)",
        "ipa": "tsukue · /tsu/",
        "vi": "cái bàn học",
        "examples": [
          "つき tsuki (Mặt Trăng)",
          "つよい tsuyoi (mạnh mẽ)",
          "ツアー tsuaa (chuyến tour)"
        ],
        "mouthVi": "BIẾN ÂM ĐẶC TRƯNG: Đầu lưỡi chạm mặt sau răng trên nén rồi xì sắc âm /ts/ nối liền với nguyên âm u dẹt môi (/tsɯ/).",
        "tipVi": "Tuyệt đối không đọc つ thành chữ \"chư\" tiếng Việt! Phải khép hai hàm răng có tiếng xì sắc \"ts-ư\" ở đầu lưỡi!"
      },
      {
        "sym": "て · テ (te)",
        "group": "seion",
        "tag": "Hàng TA",
        "word": "てがみ (手紙)",
        "ipa": "tegami · /te/",
        "vi": "bức thư",
        "examples": [
          "てんき tenki (thời tiết)",
          "てつだう tetsudau (giúp đỡ)",
          "テスト tesuto (bài kiểm tra)"
        ],
        "mouthVi": "Đầu lưỡi chạm nướu bật gọn âm /te/ 1 phách.",
        "tipVi": "Trong Katakana ngoại lai, âm \"ti\" tiếng Anh được viết bằng ティ (ti - như パーティー paatii)."
      },
      {
        "sym": "と · ト (to)",
        "group": "seion",
        "tag": "Hàng TA",
        "word": "ともだち (友達)",
        "ipa": "tomodachi · /to/",
        "vi": "bạn bè",
        "examples": [
          "とり tori (con chim)",
          "としょかん toshokan (thư viện)",
          "トイレ toire (nhà vệ sinh)"
        ],
        "mouthVi": "Đầu lưỡi chạm nướu bật âm /to/ gọn gàng, tròn môi vừa.",
        "tipVi": "Khi làm trợ từ と (\"và / cùng với\"), đọc nhẹ lướt nối liền sau danh từ trước."
      },
      {
        "sym": "な · ナ (na)",
        "group": "seion",
        "tag": "Hàng NA",
        "word": "なつ (夏)",
        "ipa": "natsu · /na/",
        "vi": "mùa hè",
        "examples": [
          "なまえ namae (tên)",
          "ならう narau (học)",
          "ナイフ naifu (con dao)"
        ],
        "mouthVi": "Đầu lưỡi chạm nướu trên ngân âm mũi /na/ trong sáng giống tiếng Việt.",
        "tipVi": "Giữ độ dài đúng 1 phách Mora."
      },
      {
        "sym": "に · ニ (ni)",
        "group": "seion",
        "tag": "Hàng NA",
        "word": "にほん (日本)",
        "ipa": "Nihon · /ni/",
        "vi": "Nhật Bản",
        "examples": [
          "にく niku (thịt)",
          "にわ niwa (khu vườn)",
          "ニュース nyuusu (tin tức)"
        ],
        "mouthVi": "Mặt lưỡi nâng sát vòm cứng tạo âm mũi mềm /ɲi/ (gần giữa \"ni\" và \"nhi\" rất nhẹ).",
        "tipVi": "Trợ từ chỉ thời gian/đích đến に luôn đọc êm nhẹ nối ngay sau danh từ."
      },
      {
        "sym": "ぬ · ヌ (nu)",
        "group": "seion",
        "tag": "Hàng NA",
        "word": "いぬ (犬)",
        "ipa": "inu · /nu/",
        "vi": "con chó",
        "examples": [
          "ぬの nuno (tấm vải)",
          "ぬるい nurui (nguội, âm ấm)",
          "カヌー kanuu (xuồng ca-nô)"
        ],
        "mouthVi": "Âm mũi /n/ ghép với nguyên âm う dẹt môi không chu tròn.",
        "tipVi": "Chú ý phân biệt nét chữ Hiragana ぬ (có vòng xoắn đuôi) với め (me - không có vòng xoắn)."
      },
      {
        "sym": "ね · ネ (ne)",
        "group": "seion",
        "tag": "Hàng NA",
        "word": "ねこ (猫)",
        "ipa": "neko · /ne/",
        "vi": "con mèo",
        "examples": [
          "ねる neru (ngủ)",
          "ねだん nedan (giá tiền)",
          "ネクタイ nekutai (cà vạt)"
        ],
        "mouthVi": "Âm mũi /ne/ rõ nét; khi đứng cuối câu làm trợ từ ね thì ngân dịu thể hiện sự đồng cảm.",
        "tipVi": "Phân biệt Hiragana ね (vòng xoắn đuôi) với れ (re - đá móc ra ngoài) và わ (wa)."
      },
      {
        "sym": "の · ノ (no)",
        "group": "seion",
        "tag": "Hàng NA",
        "word": "のみもの (飲み物)",
        "ipa": "nomimono · /no/",
        "vi": "đồ uống",
        "examples": [
          "きのう kinou (hôm qua)",
          "たのしい tanoshii (vui vẻ)",
          "ノート nooto (quyển vở)"
        ],
        "mouthVi": "Âm mũi /no/ tròn vừa, xuất hiện tần suất cực cao làm trợ từ sở hữu の (\"của\").",
        "tipVi": "Đọc liền mạch cụm Danh từ 1 + の + Danh từ 2 không ngắt quãng cứng."
      },
      {
        "sym": "は · ハ (ha)",
        "group": "seion",
        "tag": "Hàng HA",
        "word": "はな (花)",
        "ipa": "hana · /ha/",
        "vi": "bông hoa",
        "examples": [
          "はる haru (mùa xuân)",
          "はは haha (mẹ tôi)",
          "ハンバーガー hanbaagaa (bánh hamburger)"
        ],
        "mouthVi": "Thổi luồng hơi thanh hầu nhẹ nhàng /ha/ từ cổ họng, không khàn rát.",
        "tipVi": "QUY TẮC SỐNG CÒN: Khi は đóng vai trò là TRỢ TỪ chủ đề trong câu (私は...), bắt buộc đọc là \"WA\", không đọc là \"ha\"!"
      },
      {
        "sym": "ひ · ヒ (hi)",
        "group": "seion",
        "tag": "Hàng HA",
        "word": "ひと (人)",
        "ipa": "hito · /hi/",
        "vi": "con người",
        "examples": [
          "ひこうき hikouki (máy bay)",
          "ひるごはん hirugohan (bữa trưa)",
          "ヒント hinto (gợi ý)"
        ],
        "mouthVi": "Mặt lưỡi nâng cao sát vòm cứng tạo luồng hơi ma xát nhẹ /çi/ (giống tiếng gió lướt qua vòm miệng).",
        "tipVi": "Ở từ ひと (hito - người), âm i trước t thường được vô thanh hóa nghe lướt rất nhanh và tự nhiên."
      },
      {
        "sym": "ふ · フ (fu)",
        "group": "seion",
        "tag": "Hàng HA (Biến âm)",
        "word": "ふゆ (冬)",
        "ipa": "fuyu · /fu/",
        "vi": "mùa đông",
        "examples": [
          "ふね fune (con tàu)",
          "ふたつ futatsu (hai cái)",
          "フォーク fooku (cái nĩa)"
        ],
        "mouthVi": "BIẾN ÂM HAI MÔI (/ɸɯ/): Khép hờ HAI MÔI gần nhau rồi thổi luồng hơi nhẹ qua khe hai môi (như thổi nguội thìa súp nóng)!",
        "tipVi": "Răng cửa trên TUYỆT ĐỐI KHÔNG cắn vào môi dưới như chữ \"f/ph\" của tiếng Anh hay tiếng Việt!"
      },
      {
        "sym": "へ · ヘ (he)",
        "group": "seion",
        "tag": "Hàng HA",
        "word": "へや (部屋)",
        "ipa": "heya · /he/",
        "vi": "căn phòng",
        "examples": [
          "へんじ henji (hồi âm)",
          "へいわ heiwa (hòa bình)",
          "ヘルメット herumetto (mũ bảo hiểm)"
        ],
        "mouthVi": "Thổi hơi nhẹ /he/; chữ Hiragana へ và Katakana ヘ có hình dáng gần như giống hệt nhau.",
        "tipVi": "QUY TẮC TRỢ TỪ: Khi へ đứng làm trợ từ chỉ phương hướng (\"hướng tới\" — 日本へ行く), bắt buộc đọc là \"E\", không đọc \"he\"!"
      },
      {
        "sym": "ほ · ホ (ho)",
        "group": "seion",
        "tag": "Hàng HA",
        "word": "ほん (本)",
        "ipa": "hon · /ho/",
        "vi": "quyển sách",
        "examples": [
          "ほし hoshi (ngôi sao)",
          "ほうほう houhou (phương pháp)",
          "ホテル hoteru (khách sạn)"
        ],
        "mouthVi": "Thổi hơi êm /ho/ với môi tròn vừa phải.",
        "tipVi": "Chú ý nét trên cùng của ほ không thò đầu lên trên nét ngang đầu tiên (khác chữ ま ma)."
      },
      {
        "sym": "ま · マ (ma)",
        "group": "seion",
        "tag": "Hàng MA",
        "word": "まち (町)",
        "ipa": "machi · /ma/",
        "vi": "thị trấn, khu phố",
        "examples": [
          "まど mado (cửa sổ)",
          "まいにち mainichi (mỗi ngày)",
          "マスク masuku (khẩu trang)"
        ],
        "mouthVi": "Khép hai môi ngân âm mũi /ma/ ấm và rõ nhịp.",
        "tipVi": "Giữ trường độ mỗi âm tiết đều nhau trong từ まいにち (ma-i-ni-chi = 4 phách)."
      },
      {
        "sym": "み · ミ (mi)",
        "group": "seion",
        "tag": "Hàng MA",
        "word": "みず (水)",
        "ipa": "mizu · /mi/",
        "vi": "nước",
        "examples": [
          "みち michi (con đường)",
          "みみ mimi (đôi tai)",
          "ミルク miruku (sữa)"
        ],
        "mouthVi": "Khép hai môi mở sang nguyên âm /i/ trong trẻo.",
        "tipVi": "Katakana ミ gồm đúng 3 nét gạch ngang hơi nghiêng song song rất dễ nhớ."
      },
      {
        "sym": "む · ム (mu)",
        "group": "seion",
        "tag": "Hàng MA",
        "word": "むら (村)",
        "ipa": "mura · /mu/",
        "vi": "ngôi làng",
        "examples": [
          "むずかしい muzukashii (khó)",
          "むし mushi (côn trùng)",
          "ゲーム geemu (trò chơi)"
        ],
        "mouthVi": "Âm mũi hai môi /m/ mở sang nguyên âm う dẹt môi (/mɯ/).",
        "tipVi": "Trong từ Katakana (ゲーム geemu, チーム chiimu), âm ム cuối đọc nhẹ không kéo ngân."
      },
      {
        "sym": "め · メ (me)",
        "group": "seion",
        "tag": "Hàng MA",
        "word": "め (目)",
        "ipa": "me · /me/",
        "vi": "đôi mắt",
        "examples": [
          "あめ ame (mưa / kẹo)",
          "めがね megane (kính mắt)",
          "メニュー menyuu (thực đơn)"
        ],
        "mouthVi": "Khép hai môi mở sang âm /e/ sáng gọn.",
        "tipVi": "Khác chữ ぬ (nu) ở chỗ phần đuôi め buông cong tròn mượt, không thắt vòng nhỏ."
      },
      {
        "sym": "も · モ (mo)",
        "group": "seion",
        "tag": "Hàng MA",
        "word": "もり (森)",
        "ipa": "mori · /mo/",
        "vi": "khu rừng",
        "examples": [
          "もの mono (đồ vật)",
          "もんだい mondai (vấn đề)",
          "メモ memo (ghi chú)"
        ],
        "mouthVi": "Âm mũi hai môi /mo/ tròn vừa; cũng là trợ từ も (\"cũng\").",
        "tipVi": "Đọc đều phách khi đi liền với âm mũi ん (もんだい = mo-n-da-i 4 phách)."
      },
      {
        "sym": "や · ヤ (ya)",
        "group": "seion",
        "tag": "Hàng YA",
        "word": "やま (山)",
        "ipa": "yama · /ya/",
        "vi": "ngọn núi",
        "examples": [
          "やすみ yasumi (ngày nghỉ)",
          "やさい yasai (rau củ)",
          "タイヤ taiya (lốp xe)"
        ],
        "mouthVi": "Mặt lưỡi nâng sát vòm cứng lướt nhanh sang âm /a/ (/ja/, giống \"ia/da\" nhẹ).",
        "tipVi": "Phân biệt chữ や lớn (1 phách độc lập) với chữ ゃ viết nhỏ dùng để ghép âm Yōon (きゃ kya)!"
      },
      {
        "sym": "ゆ · ユ (yu)",
        "group": "seion",
        "tag": "Hàng YA",
        "word": "ゆき (雪)",
        "ipa": "yuki · /yu/",
        "vi": "tuyết",
        "examples": [
          "ゆめ yume (giấc mơ)",
          "ゆうびんきょく yuubinkyoku (bưu điện)",
          "ユニーク yuniiku (độc đáo)"
        ],
        "mouthVi": "Lướt từ bán nguyên âm /j/ sang nguyên âm う dẹt môi (/jɯ/).",
        "tipVi": "Phân biệt rõ chữ ゆ lớn (じゆう ji-yuu = tự do) với chữ ゅ nhỏ (じゅう juu = số 10)!"
      },
      {
        "sym": "よ · ヨ (yo)",
        "group": "seion",
        "tag": "Hàng YA",
        "word": "よる (夜)",
        "ipa": "yoru · /yo/",
        "vi": "ban đêm",
        "examples": [
          "よむ yomu (đọc)",
          "よやく yoyaku (đặt chỗ trước)",
          "ヨーロッパ Yooroppa (châu Âu)"
        ],
        "mouthVi": "Lướt từ /j/ sang âm /o/ tròn vừa (/jo/); đứng cuối câu làm trợ từ nhấn mạnh thông tin mới よ.",
        "tipVi": "Phân biệt よ lớn (びよういん bi-you-in = thẩm mỹ viện) với ょ nhỏ (びょういん byou-in = bệnh viện)!"
      },
      {
        "sym": "ら · ラ (ra)",
        "group": "seion",
        "tag": "Hàng RA (Âm vỗ lưỡi)",
        "word": "らいねん (来年)",
        "ipa": "rainen · /ra/",
        "vi": "năm sau",
        "examples": [
          "さくら sakura (hoa anh đào)",
          "そら sora (bầu trời)",
          "ラーメン raamen (mì Ramen)"
        ],
        "mouthVi": "ĐẶC TRƯNG HÀNG RA (/ɾa/): Đầu lưỡi BÚNG / GÕ NHẸ ĐÚNG 1 NHỊP lên nướu răng trên rồi hạ xuống ngay — pha giữa chữ \"l\" và chữ \"r\" nhẹ!",
        "tipVi": "Không uốn cong lưỡi sâu như \"r\" tiếng Mỹ và cũng không tì lâu như \"l\" tiếng Việt; chỉ chạm nướu thoáng 1 nhịp!"
      },
      {
        "sym": "り · リ (ri)",
        "group": "seion",
        "tag": "Hàng RA",
        "word": "りんご (林檎)",
        "ipa": "ringo · /ri/",
        "vi": "quả táo",
        "examples": [
          "りょうり ryouri (món ăn/nấu ăn)",
          "くすり kusuri (thuốc)",
          "リスト risuto (danh sách)"
        ],
        "mouthVi": "Đầu lưỡi gõ nhẹ 1 nhịp vào nướu trên rồi mở ngay sang nguyên âm /i/ (/ɾi/).",
        "tipVi": "Hiragana り và Katakana リ rất giống nhau, rất dễ nhận diện trên biển hiệu."
      },
      {
        "sym": "る · ル (ru)",
        "group": "seion",
        "tag": "Hàng RA",
        "word": "くるま (車)",
        "ipa": "kuruma · /ru/",
        "vi": "xe ô tô",
        "examples": [
          "はる haru (mùa xuân)",
          "みる miru (xem, nhìn)",
          "ルール ruuru (quy tắc)"
        ],
        "mouthVi": "Đầu lưỡi vỗ nhẹ 1 nhịp vào nướu rồi mở sang nguyên âm う dẹt môi (/ɾɯ/).",
        "tipVi": "Xuất hiện ở cuối hàng loạt động từ nguyên mẫu tiếng Nhật (食べる taberu, 見る miru)."
      },
      {
        "sym": "れ · レ (re)",
        "group": "seion",
        "tag": "Hàng RA",
        "word": "れきし (歴史)",
        "ipa": "rekishi · /re/",
        "vi": "lịch sử",
        "examples": [
          "れんしゅう renshuu (luyện tập)",
          "これ kore (cái này)",
          "レストラン resutoran (nhà hàng)"
        ],
        "mouthVi": "Đầu lưỡi búng nhẹ 1 nhịp vào nướu trên sang nguyên âm /e/ (/ɾe/).",
        "tipVi": "Đọc thanh thoát không rung lưỡi r-r-r."
      },
      {
        "sym": "ろ · ロ (ro)",
        "group": "seion",
        "tag": "Hàng RA",
        "word": "ろく (六)",
        "ipa": "roku · /ro/",
        "vi": "số sáu",
        "examples": [
          "ひろい hiroi (rộng rãi)",
          "しろい shiroi (màu trắng)",
          "ロビー robii (sảnh chờ)"
        ],
        "mouthVi": "Đầu lưỡi vỗ nhẹ 1 nhịp vào nướu trên sang âm /o/ (/ɾo/).",
        "tipVi": "Katakana ロ là hình vuông khép kín (giống bộ Khẩu 口), khác コ (hở cạnh trái)."
      },
      {
        "sym": "わ · ワ (wa)",
        "group": "seion",
        "tag": "Hàng WA",
        "word": "わたし (私)",
        "ipa": "watashi · /wa/",
        "vi": "tôi",
        "examples": [
          "わかる wakaru (hiểu)",
          "でんわ denwa (điện thoại)",
          "ワイン wain (rượu vang)"
        ],
        "mouthVi": "Môi hơi thu tròn nhẹ rồi mở nhanh sang âm /a/ (/ɰa/), môi mềm hơn chữ \"w\" tiếng Anh.",
        "tipVi": "Không cắn răng vào môi dưới; lướt môi tự nhiên và êm ái."
      },
      {
        "sym": "を · ヲ (wo (o))",
        "group": "seion",
        "tag": "Trợ từ Tân ngữ",
        "word": "ほんをよむ",
        "ipa": "o (hon o yomu) · /wo (o)/",
        "vi": "đọc sách (trợ từ を)",
        "examples": [
          "みずをのむ mizu o nomu (uống nước)",
          "ごはんをたべる gohan o taberu (ăn cơm)",
          "えいがをみる eiga o miru (xem phim)"
        ],
        "mouthVi": "Chữ を ngày nay CHỈ DÙNG LÀM TRỢ TỪ chỉ tân ngữ trực tiếp và phát âm giống hệt nguyên âm お (/o/)!",
        "tipVi": "Khi gõ bàn phím máy tính/điện thoại hãy gõ \"w-o\" để ra chữ を, nhưng khi đọc thành tiếng thì đọc là \"o\"!"
      },
      {
        "sym": "ん · ン (n)",
        "group": "seion",
        "tag": "Âm mũi độc lập",
        "word": "にほん (日本)",
        "ipa": "Nihon · /n/",
        "vi": "Nhật Bản",
        "examples": [
          "せんせい sensei (giáo viên)",
          "さんぽ sanpo (đi dạo)",
          "パン pan (bánh mì)"
        ],
        "mouthVi": "Là âm mũi chiếm TRỌN VẸN 1 PHÁCH NHỊP MORA độc lập: đọc thành [-m] trước b/p/m (さんぽ sampo), [-n] trước t/d/n, [-ŋ] trước k/g!",
        "tipVi": "Người Việt hay nuốt nhanh chữ ん làm thiếu nhịp — hãy ngân âm mũi ん đủ 1 phách bằng độ dài 1 chữ Kana thường!"
      },
      {
        "sym": "が · ガ (ga)",
        "group": "dakuon",
        "tag": "Hàng GA (Âm đục)",
        "word": "がっこう (学校)",
        "ipa": "gakkou · /ga/",
        "vi": "trường học",
        "examples": [
          "がくせい gakusei (học sinh)",
          "えいが eiga (phim ảnh)",
          "ガラス garasu (thủy tinh)"
        ],
        "mouthVi": "Âm đục Dakuon (dấu ゛): giữ vị trí khẩu hình hàng gốc nhưng kích hoạt RUNG DÂY THANH QUẢN rõ nét tạo âm hữu thanh /ga/ (1 phách Mora).",
        "tipVi": "Ở đầu từ phát âm /g/ rõ; ở giữa từ hoặc trợ từ が, người Tokyo bản xứ thường phát âm mềm nhẹ qua mũi."
      },
      {
        "sym": "ぎ · ギ (gi)",
        "group": "dakuon",
        "tag": "Hàng GA (Âm đục)",
        "word": "ぎんこう (銀行)",
        "ipa": "ginkou · /gi/",
        "vi": "ngân hàng",
        "examples": [
          "かぎ kagi (chìa khóa)",
          "みぎ migi (bên phải)",
          "ギター gitaa (đàn guitar)"
        ],
        "mouthVi": "Âm đục Dakuon (dấu ゛): giữ vị trí khẩu hình hàng gốc nhưng kích hoạt RUNG DÂY THANH QUẢN rõ nét tạo âm hữu thanh /gi/ (1 phách Mora).",
        "tipVi": "Ở đầu từ phát âm /g/ rõ; ở giữa từ hoặc trợ từ が, người Tokyo bản xứ thường phát âm mềm nhẹ qua mũi."
      },
      {
        "sym": "ぐ · グ (gu)",
        "group": "dakuon",
        "tag": "Hàng GA (Âm đục)",
        "word": "かぐ (家具)",
        "ipa": "kagu · /gu/",
        "vi": "đồ nội thất",
        "examples": [
          "すぐ sugu (ngay lập tức)",
          "ぐあい guai (tình trạng)",
          "グループ guruupu (nhóm)"
        ],
        "mouthVi": "Âm đục Dakuon (dấu ゛): giữ vị trí khẩu hình hàng gốc nhưng kích hoạt RUNG DÂY THANH QUẢN rõ nét tạo âm hữu thanh /gu/ (1 phách Mora).",
        "tipVi": "Ở đầu từ phát âm /g/ rõ; ở giữa từ hoặc trợ từ が, người Tokyo bản xứ thường phát âm mềm nhẹ qua mũi."
      },
      {
        "sym": "げ · ゲ (ge)",
        "group": "dakuon",
        "tag": "Hàng GA (Âm đục)",
        "word": "げんき (元気)",
        "ipa": "genki · /ge/",
        "vi": "khỏe mạnh",
        "examples": [
          "げつようび getsuyoubi (thứ Hai)",
          "おみやげ omiyage (quà lưu niệm)",
          "ゲーム geemu (trò chơi)"
        ],
        "mouthVi": "Âm đục Dakuon (dấu ゛): giữ vị trí khẩu hình hàng gốc nhưng kích hoạt RUNG DÂY THANH QUẢN rõ nét tạo âm hữu thanh /ge/ (1 phách Mora).",
        "tipVi": "Ở đầu từ phát âm /g/ rõ; ở giữa từ hoặc trợ từ が, người Tokyo bản xứ thường phát âm mềm nhẹ qua mũi."
      },
      {
        "sym": "ご · ゴ (go)",
        "group": "dakuon",
        "tag": "Hàng GA (Âm đục)",
        "word": "ごはん (ご飯)",
        "ipa": "gohan · /go/",
        "vi": "cơm, bữa ăn",
        "examples": [
          "にほんご Nihongo (tiếng Nhật)",
          "ごご gogo (buổi chiều)",
          "ゴルフ gorufu (đánh golf)"
        ],
        "mouthVi": "Âm đục Dakuon (dấu ゛): giữ vị trí khẩu hình hàng gốc nhưng kích hoạt RUNG DÂY THANH QUẢN rõ nét tạo âm hữu thanh /go/ (1 phách Mora).",
        "tipVi": "Ở đầu từ phát âm /g/ rõ; ở giữa từ hoặc trợ từ が, người Tokyo bản xứ thường phát âm mềm nhẹ qua mũi."
      },
      {
        "sym": "ざ · ザ (za)",
        "group": "dakuon",
        "tag": "Hàng ZA (Âm đục)",
        "word": "ざっし (雑誌)",
        "ipa": "zasshi · /za/",
        "vi": "tạp chí",
        "examples": [
          "かざる kazaru (trang trí)",
          "ざんねん zannen (đáng tiếc)",
          "デザイン dezain (thiết kế)"
        ],
        "mouthVi": "Âm đục Dakuon (dấu ゛): giữ vị trí khẩu hình hàng gốc nhưng kích hoạt RUNG DÂY THANH QUẢN rõ nét tạo âm hữu thanh /za/ (1 phách Mora).",
        "tipVi": "Phân biệt rõ độ rung thanh quản giữa âm trong (か・さ・た・は) và âm đục (が・ざ・だ・ば) để không nhầm nghĩa từ."
      },
      {
        "sym": "じ · ジ (ji)",
        "group": "dakuon",
        "tag": "Hàng ZA (Biến âm)",
        "word": "じかん (時間)",
        "ipa": "jikan · /ji/",
        "vi": "thời gian",
        "examples": [
          "じしょ jisho (từ điển)",
          "おなじ onaji (giống nhau)",
          "ジュース juusu (nước ép)"
        ],
        "mouthVi": "Âm đục Dakuon (dấu ゛): giữ vị trí khẩu hình hàng gốc nhưng kích hoạt RUNG DÂY THANH QUẢN rõ nét tạo âm hữu thanh /ji/ (1 phách Mora).",
        "tipVi": "Phân biệt rõ độ rung thanh quản giữa âm trong (か・さ・た・は) và âm đục (が・ざ・だ・ば) để không nhầm nghĩa từ."
      },
      {
        "sym": "ず · ズ (zu)",
        "group": "dakuon",
        "tag": "Hàng ZA (Âm đục)",
        "word": "みず (水)",
        "ipa": "mizu · /zu/",
        "vi": "nước",
        "examples": [
          "ちず chizu (bản đồ)",
          "しずか shizuka (yên tĩnh)",
          "サイズ saizu (kích cỡ)"
        ],
        "mouthVi": "Âm đục Dakuon (dấu ゛): giữ vị trí khẩu hình hàng gốc nhưng kích hoạt RUNG DÂY THANH QUẢN rõ nét tạo âm hữu thanh /zu/ (1 phách Mora).",
        "tipVi": "Phân biệt rõ độ rung thanh quản giữa âm trong (か・さ・た・は) và âm đục (が・ざ・だ・ば) để không nhầm nghĩa từ."
      },
      {
        "sym": "ぜ · ゼ (ze)",
        "group": "dakuon",
        "tag": "Hàng ZA (Âm đục)",
        "word": "かぜ (風)",
        "ipa": "kaze · /ze/",
        "vi": "cơn gió / cảm lạnh",
        "examples": [
          "ぜんぶ zenbu (toàn bộ)",
          "ぜんぜん zenzen (hoàn toàn không)",
          "ゼロ zero (số không)"
        ],
        "mouthVi": "Âm đục Dakuon (dấu ゛): giữ vị trí khẩu hình hàng gốc nhưng kích hoạt RUNG DÂY THANH QUẢN rõ nét tạo âm hữu thanh /ze/ (1 phách Mora).",
        "tipVi": "Phân biệt rõ độ rung thanh quản giữa âm trong (か・さ・た・は) và âm đục (が・ざ・だ・ば) để không nhầm nghĩa từ."
      },
      {
        "sym": "ぞ · ゾ (zo)",
        "group": "dakuon",
        "tag": "Hàng ZA (Âm đục)",
        "word": "かぞく (家族)",
        "ipa": "kazoku · /zo/",
        "vi": "gia đình",
        "examples": [
          "ぞう zou (con voi)",
          "どうぞ douzo (xin mời)",
          "ゾーン zoon (khu vực)"
        ],
        "mouthVi": "Âm đục Dakuon (dấu ゛): giữ vị trí khẩu hình hàng gốc nhưng kích hoạt RUNG DÂY THANH QUẢN rõ nét tạo âm hữu thanh /zo/ (1 phách Mora).",
        "tipVi": "Phân biệt rõ độ rung thanh quản giữa âm trong (か・さ・た・は) và âm đục (が・ざ・だ・ば) để không nhầm nghĩa từ."
      },
      {
        "sym": "だ · ダ (da)",
        "group": "dakuon",
        "tag": "Hàng DA (Âm đục)",
        "word": "だいがく (大学)",
        "ipa": "daigaku · /da/",
        "vi": "trường đại học",
        "examples": [
          "ともだち tomodachi (bạn bè)",
          "からだ karada (cơ thể)",
          "ダンス dansu (khiêu vũ)"
        ],
        "mouthVi": "Âm đục Dakuon (dấu ゛): giữ vị trí khẩu hình hàng gốc nhưng kích hoạt RUNG DÂY THANH QUẢN rõ nét tạo âm hữu thanh /da/ (1 phách Mora).",
        "tipVi": "Phân biệt rõ độ rung thanh quản giữa âm trong (か・さ・た・は) và âm đục (が・ざ・だ・ば) để không nhầm nghĩa từ."
      },
      {
        "sym": "ぢ · ヂ (ji (di))",
        "group": "dakuon",
        "tag": "Hàng DA (Ít gặp)",
        "word": "はなぢ (鼻血)",
        "ipa": "hanaji · /ji (di)/",
        "vi": "máu cam",
        "examples": [
          "ちぢむ chijimu (co lại)",
          "ちかぢか chikajika (sắp tới)",
          "つづき → ぢ (âm đục của ち)"
        ],
        "mouthVi": "Âm đục đặc biệt hàng DA: phát âm giống hệt じ (ji), chỉ xuất hiện trong từ ghép nối âm (Rendaku) hoặc từ lặp âm.",
        "tipVi": "Phân biệt rõ độ rung thanh quản giữa âm trong (か・さ・た・は) và âm đục (が・ざ・だ・ば) để không nhầm nghĩa từ."
      },
      {
        "sym": "づ · ヅ (zu (du))",
        "group": "dakuon",
        "tag": "Hàng DA (Ít gặp)",
        "word": "つづく (続く)",
        "ipa": "tsuzuku · /zu (du)/",
        "vi": "tiếp tục",
        "examples": [
          "かたづける katazukeru (dọn dẹp)",
          "きづく kizuku (nhận ra)",
          "みかづき mikazuki (trăng lưỡi liềm)"
        ],
        "mouthVi": "Âm đục đặc biệt hàng DA: phát âm giống hệt ず (zu), chỉ xuất hiện trong từ ghép nối âm (Rendaku) hoặc từ lặp âm.",
        "tipVi": "Phân biệt rõ độ rung thanh quản giữa âm trong (か・さ・た・は) và âm đục (が・ざ・だ・ば) để không nhầm nghĩa từ."
      },
      {
        "sym": "で · デ (de)",
        "group": "dakuon",
        "tag": "Hàng DA (Âm đục)",
        "word": "でんしゃ (電車)",
        "ipa": "densha · /de/",
        "vi": "tàu điện",
        "examples": [
          "でんわ denwa (điện thoại)",
          "でぐち deguchi (lối ra)",
          "データ deeta (dữ liệu)"
        ],
        "mouthVi": "Âm đục Dakuon (dấu ゛): giữ vị trí khẩu hình hàng gốc nhưng kích hoạt RUNG DÂY THANH QUẢN rõ nét tạo âm hữu thanh /de/ (1 phách Mora).",
        "tipVi": "Phân biệt rõ độ rung thanh quản giữa âm trong (か・さ・た・は) và âm đục (が・ざ・だ・ば) để không nhầm nghĩa từ."
      },
      {
        "sym": "ど · ド (do)",
        "group": "dakuon",
        "tag": "Hàng DA (Âm đục)",
        "word": "まど (窓)",
        "ipa": "mado · /do/",
        "vi": "cửa sổ",
        "examples": [
          "どようび doyoubi (thứ Bảy)",
          "どこ doko (ở đâu)",
          "ドア doa (cánh cửa)"
        ],
        "mouthVi": "Âm đục Dakuon (dấu ゛): giữ vị trí khẩu hình hàng gốc nhưng kích hoạt RUNG DÂY THANH QUẢN rõ nét tạo âm hữu thanh /do/ (1 phách Mora).",
        "tipVi": "Phân biệt rõ độ rung thanh quản giữa âm trong (か・さ・た・は) và âm đục (が・ざ・だ・ば) để không nhầm nghĩa từ."
      },
      {
        "sym": "ば · バ (ba)",
        "group": "dakuon",
        "tag": "Hàng BA (Âm đục)",
        "word": "かばん (鞄)",
        "ipa": "kaban · /ba/",
        "vi": "cặp xách",
        "examples": [
          "ことば kotoba (từ ngữ)",
          "ばんごはん bangohan (bữa tối)",
          "バス basu (xe buýt)"
        ],
        "mouthVi": "Âm đục Dakuon (dấu ゛): giữ vị trí khẩu hình hàng gốc nhưng kích hoạt RUNG DÂY THANH QUẢN rõ nét tạo âm hữu thanh /ba/ (1 phách Mora).",
        "tipVi": "Phân biệt rõ độ rung thanh quản giữa âm trong (か・さ・た・は) và âm đục (が・ざ・だ・ば) để không nhầm nghĩa từ."
      },
      {
        "sym": "び · ビ (bi)",
        "group": "dakuon",
        "tag": "Hàng BA (Âm đục)",
        "word": "びょういん (病院)",
        "ipa": "byouin · /bi/",
        "vi": "bệnh viện",
        "examples": [
          "きんようび kinyoubi (thứ Sáu)",
          "えび ebi (con tôm)",
          "テレビ terebi (tivi)"
        ],
        "mouthVi": "Âm đục Dakuon (dấu ゛): giữ vị trí khẩu hình hàng gốc nhưng kích hoạt RUNG DÂY THANH QUẢN rõ nét tạo âm hữu thanh /bi/ (1 phách Mora).",
        "tipVi": "Phân biệt rõ độ rung thanh quản giữa âm trong (か・さ・た・は) và âm đục (が・ざ・だ・ば) để không nhầm nghĩa từ."
      },
      {
        "sym": "ぶ · ブ (bu)",
        "group": "dakuon",
        "tag": "Hàng BA (Âm đục)",
        "word": "ぶんか (文化)",
        "ipa": "bunka · /bu/",
        "vi": "văn hóa",
        "examples": [
          "あそぶ asobu (vui chơi)",
          "ぜんぶ zenbu (tất cả)",
          "テーブル teeburu (cái bàn)"
        ],
        "mouthVi": "Âm đục Dakuon (dấu ゛): giữ vị trí khẩu hình hàng gốc nhưng kích hoạt RUNG DÂY THANH QUẢN rõ nét tạo âm hữu thanh /bu/ (1 phách Mora).",
        "tipVi": "Phân biệt rõ độ rung thanh quản giữa âm trong (か・さ・た・は) và âm đục (が・ざ・だ・ば) để không nhầm nghĩa từ."
      },
      {
        "sym": "べ · ベ (be)",
        "group": "dakuon",
        "tag": "Hàng BA (Âm đục)",
        "word": "たべる (食べる)",
        "ipa": "taberu · /be/",
        "vi": "ăn",
        "examples": [
          "べんきょう benkyou (học tập)",
          "べんり benri (tiện lợi)",
          "ベッド beddo (chiếc giường)"
        ],
        "mouthVi": "Âm đục Dakuon (dấu ゛): giữ vị trí khẩu hình hàng gốc nhưng kích hoạt RUNG DÂY THANH QUẢN rõ nét tạo âm hữu thanh /be/ (1 phách Mora).",
        "tipVi": "Phân biệt rõ độ rung thanh quản giữa âm trong (か・さ・た・は) và âm đục (が・ざ・だ・ば) để không nhầm nghĩa từ."
      },
      {
        "sym": "ぼ · ボ (bo)",
        "group": "dakuon",
        "tag": "Hàng BA (Âm đục)",
        "word": "ぼうし (帽子)",
        "ipa": "boushi · /bo/",
        "vi": "cái mũ",
        "examples": [
          "おぼえる oboeru (ghi nhớ)",
          "ぼく boku (tôi - nam)",
          "ボタン botan (nút bấm)"
        ],
        "mouthVi": "Âm đục Dakuon (dấu ゛): giữ vị trí khẩu hình hàng gốc nhưng kích hoạt RUNG DÂY THANH QUẢN rõ nét tạo âm hữu thanh /bo/ (1 phách Mora).",
        "tipVi": "Phân biệt rõ độ rung thanh quản giữa âm trong (か・さ・た・は) và âm đục (が・ざ・だ・ば) để không nhầm nghĩa từ."
      },
      {
        "sym": "ぱ · パ (pa)",
        "group": "dakuon",
        "tag": "Hàng PA (Bán đục)",
        "word": "パン",
        "ipa": "pan · /pa/",
        "vi": "bánh mì",
        "examples": [
          "パソコン pasokon (máy tính cá nhân)",
          "パーティー paatii (bữa tiệc)",
          "しんぱい shinpai (lo lắng)"
        ],
        "mouthVi": "Âm bán đục Handakuon (dấu tròn ゜): mím nhẹ hai môi rồi bật gọn âm /pa/ vô thanh đúng 1 phách Mora.",
        "tipVi": "Thường xuất hiện sau xúc âm っ hoặc âm mũi ん (きっぷ kippu, さんぽ sanpo) và trong từ ngoại lai Katakana."
      },
      {
        "sym": "ぴ · ピ (pi)",
        "group": "dakuon",
        "tag": "Hàng PA (Bán đục)",
        "word": "えんぴつ (鉛筆)",
        "ipa": "enpitsu · /pi/",
        "vi": "bút chì",
        "examples": [
          "ぴかぴか pikapika (lấp lánh)",
          "ピアノ piano (đàn dương cầm)",
          "ピンク pinku (màu hồng)"
        ],
        "mouthVi": "Âm bán đục Handakuon (dấu tròn ゜): mím nhẹ hai môi rồi bật gọn âm /pi/ vô thanh đúng 1 phách Mora.",
        "tipVi": "Thường xuất hiện sau xúc âm っ hoặc âm mũi ん (きっぷ kippu, さんぽ sanpo) và trong từ ngoại lai Katakana."
      },
      {
        "sym": "ぷ · プ (pu)",
        "group": "dakuon",
        "tag": "Hàng PA (Bán đục)",
        "word": "きっぷ (切符)",
        "ipa": "kippu · /pu/",
        "vi": "tấm vé",
        "examples": [
          "てんぷら tenpura (món Tempura)",
          "プレゼント purezento (món quà)",
          "プール puuru (hồ bơi)"
        ],
        "mouthVi": "Âm bán đục Handakuon (dấu tròn ゜): mím nhẹ hai môi rồi bật gọn âm /pu/ vô thanh đúng 1 phách Mora.",
        "tipVi": "Thường xuất hiện sau xúc âm っ hoặc âm mũi ん (きっぷ kippu, さんぽ sanpo) và trong từ ngoại lai Katakana."
      },
      {
        "sym": "ぺ · ペ (pe)",
        "group": "dakuon",
        "tag": "Hàng PA (Bán đục)",
        "word": "ペン",
        "ipa": "pen · /pe/",
        "vi": "cây bút mực",
        "examples": [
          "ページ peeji (trang sách)",
          "ペコペコ pekopeko (đói cồn cào)",
          "ペット petto (thú cưng)"
        ],
        "mouthVi": "Âm bán đục Handakuon (dấu tròn ゜): mím nhẹ hai môi rồi bật gọn âm /pe/ vô thanh đúng 1 phách Mora.",
        "tipVi": "Thường xuất hiện sau xúc âm っ hoặc âm mũi ん (きっぷ kippu, さんぽ sanpo) và trong từ ngoại lai Katakana."
      },
      {
        "sym": "ぽ · ポ (po)",
        "group": "dakuon",
        "tag": "Hàng PA (Bán đục)",
        "word": "さんぽ (散歩)",
        "ipa": "sanpo · /po/",
        "vi": "đi dạo bộ",
        "examples": [
          "たんぽぽ tanpopo (bồ công anh)",
          "ポケット poketto (túi áo)",
          "レポート repooto (báo cáo)"
        ],
        "mouthVi": "Âm bán đục Handakuon (dấu tròn ゜): mím nhẹ hai môi rồi bật gọn âm /po/ vô thanh đúng 1 phách Mora.",
        "tipVi": "Thường xuất hiện sau xúc âm っ hoặc âm mũi ん (きっぷ kippu, さんぽ sanpo) và trong từ ngoại lai Katakana."
      },
      {
        "sym": "きゃ (kya)",
        "group": "yoon",
        "tag": "Âm ghép Yōon",
        "word": "きゃく (客)",
        "ipa": "kyaku · /kya/",
        "vi": "khách",
        "examples": [
          "きゃべつ kyabetsu (bắp cải)",
          "おきゃくさん okyakusan (quý khách)",
          "スキャン sukyan (quét ảnh)"
        ],
        "mouthVi": "Ghép chữ cột い với chữ ゃ viết NHỎ tạo thành 1 âm tiết lướt mượt duy nhất dài ĐÚNG 1 PHÁCH NHỊP (khác hoàn toàn chữ lớn đọc tách 2 phách!).",
        "tipVi": "Chú ý kích thước chữ ゃ nhỏ bằng 1/2 chữ thường; nếu theo sau bởi う (như きゃう) thì kéo dài nguyên âm đủ 2 phách."
      },
      {
        "sym": "きゅ (kyu)",
        "group": "yoon",
        "tag": "Âm ghép Yōon",
        "word": "きゅう (九)",
        "ipa": "kyuu · /kyu/",
        "vi": "số chín",
        "examples": [
          "きゅうり kyuuri (dưa chuột)",
          "けんきゅう kenkyuu (nghiên cứu)",
          "きゅうけい kyuukei (nghỉ giải lao)"
        ],
        "mouthVi": "Ghép chữ cột い với chữ ゅ viết NHỎ tạo thành 1 âm tiết lướt mượt duy nhất dài ĐÚNG 1 PHÁCH NHỊP (khác hoàn toàn chữ lớn đọc tách 2 phách!).",
        "tipVi": "Chú ý kích thước chữ ゅ nhỏ bằng 1/2 chữ thường; nếu theo sau bởi う (như きゅう) thì kéo dài nguyên âm đủ 2 phách."
      },
      {
        "sym": "きょ (kyo)",
        "group": "yoon",
        "tag": "Âm ghép Yōon",
        "word": "きょう (今日)",
        "ipa": "kyou · /kyo/",
        "vi": "hôm nay",
        "examples": [
          "きょうと Kyouto (cố đô Kyoto)",
          "きょうしつ kyoushitsu (phòng học)",
          "きょねん kyonen (năm ngoái)"
        ],
        "mouthVi": "Ghép chữ cột い với chữ ょ viết NHỎ tạo thành 1 âm tiết lướt mượt duy nhất dài ĐÚNG 1 PHÁCH NHỊP (khác hoàn toàn chữ lớn đọc tách 2 phách!).",
        "tipVi": "Chú ý kích thước chữ ょ nhỏ bằng 1/2 chữ thường; nếu theo sau bởi う (như きょう) thì kéo dài nguyên âm đủ 2 phách."
      },
      {
        "sym": "しゃ (sha)",
        "group": "yoon",
        "tag": "Âm ghép Yōon",
        "word": "しゃしん (写真)",
        "ipa": "shashin · /sha/",
        "vi": "bức ảnh",
        "examples": [
          "かいしゃ kaisha (công ty)",
          "でんしゃ densha (tàu điện)",
          "いしゃ isha (bác sĩ)"
        ],
        "mouthVi": "Ghép chữ cột い với chữ ゃ viết NHỎ tạo thành 1 âm tiết lướt mượt duy nhất dài ĐÚNG 1 PHÁCH NHỊP (khác hoàn toàn chữ lớn đọc tách 2 phách!).",
        "tipVi": "Chú ý kích thước chữ ゃ nhỏ bằng 1/2 chữ thường; nếu theo sau bởi う (như しゃう) thì kéo dài nguyên âm đủ 2 phách."
      },
      {
        "sym": "しゅ (shu)",
        "group": "yoon",
        "tag": "Âm ghép Yōon",
        "word": "しゅみ (趣味)",
        "ipa": "shumi · /shu/",
        "vi": "sở thích",
        "examples": [
          "しゅくだい shukudai (bài tập về nhà)",
          "しゅうまつ shuumatsu (cuối tuần)",
          "れんしゅう renshuu (luyện tập)"
        ],
        "mouthVi": "Ghép chữ cột い với chữ ゅ viết NHỎ tạo thành 1 âm tiết lướt mượt duy nhất dài ĐÚNG 1 PHÁCH NHỊP (khác hoàn toàn chữ lớn đọc tách 2 phách!).",
        "tipVi": "Chú ý kích thước chữ ゅ nhỏ bằng 1/2 chữ thường; nếu theo sau bởi う (như しゅう) thì kéo dài nguyên âm đủ 2 phách."
      },
      {
        "sym": "しょ (sho)",
        "group": "yoon",
        "tag": "Âm ghép Yōon",
        "word": "としょかん (図書館)",
        "ipa": "toshokan · /sho/",
        "vi": "thư viện",
        "examples": [
          "しょうらい shourai (tương lai)",
          "しょくじ shokuji (bữa ăn)",
          "じしょ jisho (từ điển)"
        ],
        "mouthVi": "Ghép chữ cột い với chữ ょ viết NHỎ tạo thành 1 âm tiết lướt mượt duy nhất dài ĐÚNG 1 PHÁCH NHỊP (khác hoàn toàn chữ lớn đọc tách 2 phách!).",
        "tipVi": "Chú ý kích thước chữ ょ nhỏ bằng 1/2 chữ thường; nếu theo sau bởi う (như しょう) thì kéo dài nguyên âm đủ 2 phách."
      },
      {
        "sym": "ちゃ (cha)",
        "group": "yoon",
        "tag": "Âm ghép Yōon",
        "word": "おちゃ (お茶)",
        "ipa": "ocha · /cha/",
        "vi": "trà",
        "examples": [
          "ちゃいろ chairo (màu nâu)",
          "あかちゃん akachan (em bé)",
          "チャンス chansu (cơ hội)"
        ],
        "mouthVi": "Ghép chữ cột い với chữ ゃ viết NHỎ tạo thành 1 âm tiết lướt mượt duy nhất dài ĐÚNG 1 PHÁCH NHỊP (khác hoàn toàn chữ lớn đọc tách 2 phách!).",
        "tipVi": "Chú ý kích thước chữ ゃ nhỏ bằng 1/2 chữ thường; nếu theo sau bởi う (như ちゃう) thì kéo dài nguyên âm đủ 2 phách."
      },
      {
        "sym": "ちゅ (chu)",
        "group": "yoon",
        "tag": "Âm ghép Yōon",
        "word": "ちゅうごく (中国)",
        "ipa": "Chuugoku · /chu/",
        "vi": "Trung Quốc",
        "examples": [
          "ちゅうい chuui (chú ý)",
          "ちゅうしゃじょう chuushajou (bãi đỗ xe)",
          "うちゅう uchuu (vũ trụ)"
        ],
        "mouthVi": "Ghép chữ cột い với chữ ゅ viết NHỎ tạo thành 1 âm tiết lướt mượt duy nhất dài ĐÚNG 1 PHÁCH NHỊP (khác hoàn toàn chữ lớn đọc tách 2 phách!).",
        "tipVi": "Chú ý kích thước chữ ゅ nhỏ bằng 1/2 chữ thường; nếu theo sau bởi う (như ちゅう) thì kéo dài nguyên âm đủ 2 phách."
      },
      {
        "sym": "ちょ (cho)",
        "group": "yoon",
        "tag": "Âm ghép Yōon",
        "word": "ちょっと",
        "ipa": "chotto · /cho/",
        "vi": "một chút",
        "examples": [
          "ちょうしょく choushoku (bữa sáng)",
          "てちょう techou (sổ tay)",
          "しゃちょう shachou (giám đốc)"
        ],
        "mouthVi": "Ghép chữ cột い với chữ ょ viết NHỎ tạo thành 1 âm tiết lướt mượt duy nhất dài ĐÚNG 1 PHÁCH NHỊP (khác hoàn toàn chữ lớn đọc tách 2 phách!).",
        "tipVi": "Chú ý kích thước chữ ょ nhỏ bằng 1/2 chữ thường; nếu theo sau bởi う (như ちょう) thì kéo dài nguyên âm đủ 2 phách."
      },
      {
        "sym": "にゃ (nya)",
        "group": "yoon",
        "tag": "Âm ghép Yōon",
        "word": "にゃんこ",
        "ipa": "nyanko · /nya/",
        "vi": "chú mèo nhỏ",
        "examples": [
          "こんにゃく konnyaku (thạch nưa)",
          "にゃあ nyaa (tiếng mèo kêu)",
          "ふにゃふにゃ funyafunya (mềm nhũn)"
        ],
        "mouthVi": "Ghép chữ cột い với chữ ゃ viết NHỎ tạo thành 1 âm tiết lướt mượt duy nhất dài ĐÚNG 1 PHÁCH NHỊP (khác hoàn toàn chữ lớn đọc tách 2 phách!).",
        "tipVi": "Chú ý kích thước chữ ゃ nhỏ bằng 1/2 chữ thường; nếu theo sau bởi う (như にゃう) thì kéo dài nguyên âm đủ 2 phách."
      },
      {
        "sym": "にゅ (nyu)",
        "group": "yoon",
        "tag": "Âm ghép Yōon",
        "word": "ぎゅうにゅう (牛乳)",
        "ipa": "gyuunyuu · /nyu/",
        "vi": "sữa bò",
        "examples": [
          "にゅうがく nyuugaku (nhập học)",
          "にゅういん nyuuin (nhập viện)",
          "ニュース nyuusu (bản tin)"
        ],
        "mouthVi": "Ghép chữ cột い với chữ ゅ viết NHỎ tạo thành 1 âm tiết lướt mượt duy nhất dài ĐÚNG 1 PHÁCH NHỊP (khác hoàn toàn chữ lớn đọc tách 2 phách!).",
        "tipVi": "Chú ý kích thước chữ ゅ nhỏ bằng 1/2 chữ thường; nếu theo sau bởi う (như にゅう) thì kéo dài nguyên âm đủ 2 phách."
      },
      {
        "sym": "にょ (nyo)",
        "group": "yoon",
        "tag": "Âm ghép Yōon",
        "word": "にょうぼう (女房)",
        "ipa": "nyoubou · /nyo/",
        "vi": "người vợ",
        "examples": [
          "にんぎょう → にょ (âm mũi mềm + yo)",
          "にょろにょろ nyoronyoro (uốn lượn)",
          "にゅうりょく nyuuryoku (nhập liệu)"
        ],
        "mouthVi": "Ghép chữ cột い với chữ ょ viết NHỎ tạo thành 1 âm tiết lướt mượt duy nhất dài ĐÚNG 1 PHÁCH NHỊP (khác hoàn toàn chữ lớn đọc tách 2 phách!).",
        "tipVi": "Chú ý kích thước chữ ょ nhỏ bằng 1/2 chữ thường; nếu theo sau bởi う (như にょう) thì kéo dài nguyên âm đủ 2 phách."
      },
      {
        "sym": "ひゃ (hya)",
        "group": "yoon",
        "tag": "Âm ghép Yōon",
        "word": "ひゃく (百)",
        "ipa": "hyaku · /hya/",
        "vi": "một trăm",
        "examples": [
          "ひゃっかてん hyakkaten (trung tâm bách hóa)",
          "よんひゃく yonhyaku (bốn trăm)",
          "ひゃくえん hyakuen (100 yên)"
        ],
        "mouthVi": "Ghép chữ cột い với chữ ゃ viết NHỎ tạo thành 1 âm tiết lướt mượt duy nhất dài ĐÚNG 1 PHÁCH NHỊP (khác hoàn toàn chữ lớn đọc tách 2 phách!).",
        "tipVi": "Chú ý kích thước chữ ゃ nhỏ bằng 1/2 chữ thường; nếu theo sau bởi う (như ひゃう) thì kéo dài nguyên âm đủ 2 phách."
      },
      {
        "sym": "ひゅ (hyu)",
        "group": "yoon",
        "tag": "Âm ghép Yōon",
        "word": "ヒューマン",
        "ipa": "hyuuman · /hyu/",
        "vi": "con người (nhân văn)",
        "examples": [
          "ヒューズ hyuuzu (cầu chì)",
          "ひゅうひゅう hyuuhyuu (tiếng gió rít)",
          "レビュー → ヒュー (âm h-yuu)"
        ],
        "mouthVi": "Ghép chữ cột い với chữ ゅ viết NHỎ tạo thành 1 âm tiết lướt mượt duy nhất dài ĐÚNG 1 PHÁCH NHỊP (khác hoàn toàn chữ lớn đọc tách 2 phách!).",
        "tipVi": "Chú ý kích thước chữ ゅ nhỏ bằng 1/2 chữ thường; nếu theo sau bởi う (như ひゅう) thì kéo dài nguyên âm đủ 2 phách."
      },
      {
        "sym": "ひょ (hyo)",
        "group": "yoon",
        "tag": "Âm ghép Yōon",
        "word": "ひょう (表)",
        "ipa": "hyou · /hyo/",
        "vi": "bảng biểu",
        "examples": [
          "もくひょう mokuhyou (mục tiêu)",
          "はっぴょう happyou (phát biểu, thuyết trình)",
          "ひょうか hyouka (đánh giá)"
        ],
        "mouthVi": "Ghép chữ cột い với chữ ょ viết NHỎ tạo thành 1 âm tiết lướt mượt duy nhất dài ĐÚNG 1 PHÁCH NHỊP (khác hoàn toàn chữ lớn đọc tách 2 phách!).",
        "tipVi": "Chú ý kích thước chữ ょ nhỏ bằng 1/2 chữ thường; nếu theo sau bởi う (như ひょう) thì kéo dài nguyên âm đủ 2 phách."
      },
      {
        "sym": "みゃ (mya)",
        "group": "yoon",
        "tag": "Âm ghép Yōon",
        "word": "みゃく (脈)",
        "ipa": "myaku · /mya/",
        "vi": "mạch đập",
        "examples": [
          "さんみゃく sanmyaku (dãy núi)",
          "じんみゃく jinmyaku (mạng lưới quan hệ)",
          "どうみゃく doumyaku (động mạch)"
        ],
        "mouthVi": "Ghép chữ cột い với chữ ゃ viết NHỎ tạo thành 1 âm tiết lướt mượt duy nhất dài ĐÚNG 1 PHÁCH NHỊP (khác hoàn toàn chữ lớn đọc tách 2 phách!).",
        "tipVi": "Chú ý kích thước chữ ゃ nhỏ bằng 1/2 chữ thường; nếu theo sau bởi う (như みゃう) thì kéo dài nguyên âm đủ 2 phách."
      },
      {
        "sym": "みゅ (myu)",
        "group": "yoon",
        "tag": "Âm ghép Yōon",
        "word": "ミュージック",
        "ipa": "myuujikku · /myu/",
        "vi": "âm nhạc (Music)",
        "examples": [
          "ミュージアム myuujiamu (bảo tàng)",
          "ミュージカル myuujikaru (nhạc kịch)",
          "コミュニケーション komyunikeeshon (giao tiếp)"
        ],
        "mouthVi": "Ghép chữ cột い với chữ ゅ viết NHỎ tạo thành 1 âm tiết lướt mượt duy nhất dài ĐÚNG 1 PHÁCH NHỊP (khác hoàn toàn chữ lớn đọc tách 2 phách!).",
        "tipVi": "Chú ý kích thước chữ ゅ nhỏ bằng 1/2 chữ thường; nếu theo sau bởi う (như みゅう) thì kéo dài nguyên âm đủ 2 phách."
      },
      {
        "sym": "みょ (myo)",
        "group": "yoon",
        "tag": "Âm ghép Yōon",
        "word": "みょうじ (名字)",
        "ipa": "myouji · /myo/",
        "vi": "họ (trong họ tên)",
        "examples": [
          "みょうにち myounichi (ngày mai - trang trọng)",
          "きみょう kimyou (kỳ diệu, kỳ lạ)",
          "びみょう bimyou (tinh tế, mơ hồ)"
        ],
        "mouthVi": "Ghép chữ cột い với chữ ょ viết NHỎ tạo thành 1 âm tiết lướt mượt duy nhất dài ĐÚNG 1 PHÁCH NHỊP (khác hoàn toàn chữ lớn đọc tách 2 phách!).",
        "tipVi": "Chú ý kích thước chữ ょ nhỏ bằng 1/2 chữ thường; nếu theo sau bởi う (như みょう) thì kéo dài nguyên âm đủ 2 phách."
      },
      {
        "sym": "りゃ (rya)",
        "group": "yoon",
        "tag": "Âm ghép Yōon",
        "word": "りゃくご (略語)",
        "ipa": "ryakugo · /rya/",
        "vi": "từ viết tắt",
        "examples": [
          "しょうりゃく shouryaku (lược bỏ)",
          "せんりゃく senryaku (chiến lược)",
          "りゃくだつ → せんりゃく (chiến lược)"
        ],
        "mouthVi": "Ghép chữ cột い với chữ ゃ viết NHỎ tạo thành 1 âm tiết lướt mượt duy nhất dài ĐÚNG 1 PHÁCH NHỊP (khác hoàn toàn chữ lớn đọc tách 2 phách!).",
        "tipVi": "Chú ý kích thước chữ ゃ nhỏ bằng 1/2 chữ thường; nếu theo sau bởi う (như りゃう) thì kéo dài nguyên âm đủ 2 phách."
      },
      {
        "sym": "りゅ (ryu)",
        "group": "yoon",
        "tag": "Âm ghép Yōon",
        "word": "りゅうがく (留学)",
        "ipa": "ryuugaku · /ryu/",
        "vi": "du học",
        "examples": [
          "りゅうがくせい ryuugakusei (du học sinh)",
          "こうりゅう kouryuu (giao lưu)",
          "りゅうこう ryuukou (trào lưu)"
        ],
        "mouthVi": "Ghép chữ cột い với chữ ゅ viết NHỎ tạo thành 1 âm tiết lướt mượt duy nhất dài ĐÚNG 1 PHÁCH NHỊP (khác hoàn toàn chữ lớn đọc tách 2 phách!).",
        "tipVi": "Chú ý kích thước chữ ゅ nhỏ bằng 1/2 chữ thường; nếu theo sau bởi う (như りゅう) thì kéo dài nguyên âm đủ 2 phách."
      },
      {
        "sym": "りょ (ryo)",
        "group": "yoon",
        "tag": "Âm ghép Yōon",
        "word": "りょこう (旅行)",
        "ipa": "ryokou · /ryo/",
        "vi": "chuyến du lịch",
        "examples": [
          "りょうり ryouri (nấu ăn, món ăn)",
          "りょうしん ryoushin (bố mẹ)",
          "しりょう shiryou (tài liệu)"
        ],
        "mouthVi": "Ghép chữ cột い với chữ ょ viết NHỎ tạo thành 1 âm tiết lướt mượt duy nhất dài ĐÚNG 1 PHÁCH NHỊP (khác hoàn toàn chữ lớn đọc tách 2 phách!).",
        "tipVi": "Chú ý kích thước chữ ょ nhỏ bằng 1/2 chữ thường; nếu theo sau bởi う (như りょう) thì kéo dài nguyên âm đủ 2 phách."
      },
      {
        "sym": "ぎゃ (gya)",
        "group": "yoon",
        "tag": "Âm ghép Yōon",
        "word": "ぎゃく (逆)",
        "ipa": "gyaku · /gya/",
        "vi": "ngược lại",
        "examples": [
          "ぎゃくてん gyakuten (lội ngược dòng)",
          "ぎゃくこうか gyakukouka (phản tác dụng)",
          "ギャラ gyara (thù lao)"
        ],
        "mouthVi": "Ghép chữ cột い với chữ ゃ viết NHỎ tạo thành 1 âm tiết lướt mượt duy nhất dài ĐÚNG 1 PHÁCH NHỊP (khác hoàn toàn chữ lớn đọc tách 2 phách!).",
        "tipVi": "Chú ý kích thước chữ ゃ nhỏ bằng 1/2 chữ thường; nếu theo sau bởi う (như ぎゃう) thì kéo dài nguyên âm đủ 2 phách."
      },
      {
        "sym": "ぎゅ (gyu)",
        "group": "yoon",
        "tag": "Âm ghép Yōon",
        "word": "ぎゅうにく (牛肉)",
        "ipa": "gyuuniku · /gyu/",
        "vi": "thịt bò",
        "examples": [
          "ぎゅうにゅう gyuunyuu (sữa bò)",
          "ぎゅうどん gyuudon (cơm bò)",
          "ぎゅっと gyutto (ôm/nắm chặt)"
        ],
        "mouthVi": "Ghép chữ cột い với chữ ゅ viết NHỎ tạo thành 1 âm tiết lướt mượt duy nhất dài ĐÚNG 1 PHÁCH NHỊP (khác hoàn toàn chữ lớn đọc tách 2 phách!).",
        "tipVi": "Chú ý kích thước chữ ゅ nhỏ bằng 1/2 chữ thường; nếu theo sau bởi う (như ぎゅう) thì kéo dài nguyên âm đủ 2 phách."
      },
      {
        "sym": "ぎょ (gyo)",
        "group": "yoon",
        "tag": "Âm ghép Yōon",
        "word": "きんぎょ (金魚)",
        "ipa": "kingyo · /gyo/",
        "vi": "cá vàng",
        "examples": [
          "じゅぎょう jugyou (giờ học)",
          "さんぎょう sangyou (ngành công nghiệp)",
          "そつぎょう sotsugyou (tốt nghiệp)"
        ],
        "mouthVi": "Ghép chữ cột い với chữ ょ viết NHỎ tạo thành 1 âm tiết lướt mượt duy nhất dài ĐÚNG 1 PHÁCH NHỊP (khác hoàn toàn chữ lớn đọc tách 2 phách!).",
        "tipVi": "Chú ý kích thước chữ ょ nhỏ bằng 1/2 chữ thường; nếu theo sau bởi う (như ぎょう) thì kéo dài nguyên âm đủ 2 phách."
      },
      {
        "sym": "じゃ (ja)",
        "group": "yoon",
        "tag": "Âm ghép Yōon",
        "word": "じゃがいも",
        "ipa": "jagaimo · /ja/",
        "vi": "củ khoai tây",
        "examples": [
          "じんじゃ jinja (đền Thần đạo)",
          "じゃあまた jaa mata (hẹn gặp lại)",
          "ジャケット jaketto (áo khoác)"
        ],
        "mouthVi": "Ghép chữ cột い với chữ ゃ viết NHỎ tạo thành 1 âm tiết lướt mượt duy nhất dài ĐÚNG 1 PHÁCH NHỊP (khác hoàn toàn chữ lớn đọc tách 2 phách!).",
        "tipVi": "Chú ý kích thước chữ ゃ nhỏ bằng 1/2 chữ thường; nếu theo sau bởi う (như じゃう) thì kéo dài nguyên âm đủ 2 phách."
      },
      {
        "sym": "じゅ (ju)",
        "group": "yoon",
        "tag": "Âm ghép Yōon",
        "word": "じゅう (十)",
        "ipa": "juu · /ju/",
        "vi": "số mười",
        "examples": [
          "じゅんび junbi (chuẩn bị)",
          "じゅうしょ juusho (địa chỉ)",
          "じゅぎょう jugyou (tiết học)"
        ],
        "mouthVi": "Ghép chữ cột い với chữ ゅ viết NHỎ tạo thành 1 âm tiết lướt mượt duy nhất dài ĐÚNG 1 PHÁCH NHỊP (khác hoàn toàn chữ lớn đọc tách 2 phách!).",
        "tipVi": "Chú ý kích thước chữ ゅ nhỏ bằng 1/2 chữ thường; nếu theo sau bởi う (như じゅう) thì kéo dài nguyên âm đủ 2 phách."
      },
      {
        "sym": "じょ (jo)",
        "group": "yoon",
        "tag": "Âm ghép Yōon",
        "word": "じょうず (上手)",
        "ipa": "jouzu · /jo/",
        "vi": "giỏi, khéo léo",
        "examples": [
          "じょせい josei (phụ nữ)",
          "だいじょうぶ daijoubu (ổn, không sao)",
          "たんじょうび tanjoubi (sinh nhật)"
        ],
        "mouthVi": "Ghép chữ cột い với chữ ょ viết NHỎ tạo thành 1 âm tiết lướt mượt duy nhất dài ĐÚNG 1 PHÁCH NHỊP (khác hoàn toàn chữ lớn đọc tách 2 phách!).",
        "tipVi": "Chú ý kích thước chữ ょ nhỏ bằng 1/2 chữ thường; nếu theo sau bởi う (như じょう) thì kéo dài nguyên âm đủ 2 phách."
      },
      {
        "sym": "びゃ (bya)",
        "group": "yoon",
        "tag": "Âm ghép Yōon",
        "word": "さんびゃく (三百)",
        "ipa": "sanbyaku · /bya/",
        "vi": "ba trăm",
        "examples": [
          "びゃくや byakuya (đêm trắng)",
          "なんびゃく nanbyaku (mấy trăm)",
          "さんびゃくえん sanbyakuen (300 yên)"
        ],
        "mouthVi": "Ghép chữ cột い với chữ ゃ viết NHỎ tạo thành 1 âm tiết lướt mượt duy nhất dài ĐÚNG 1 PHÁCH NHỊP (khác hoàn toàn chữ lớn đọc tách 2 phách!).",
        "tipVi": "Chú ý kích thước chữ ゃ nhỏ bằng 1/2 chữ thường; nếu theo sau bởi う (như びゃう) thì kéo dài nguyên âm đủ 2 phách."
      },
      {
        "sym": "びゅ (byu)",
        "group": "yoon",
        "tag": "Âm ghép Yōon",
        "word": "インタビュー",
        "ipa": "intabyuu · /byu/",
        "vi": "phỏng vấn",
        "examples": [
          "レビュー rebyuu (đánh giá)",
          "デビュー debyuu (ra mắt)",
          "ビューティー byuutii (sắc đẹp)"
        ],
        "mouthVi": "Ghép chữ cột い với chữ ゅ viết NHỎ tạo thành 1 âm tiết lướt mượt duy nhất dài ĐÚNG 1 PHÁCH NHỊP (khác hoàn toàn chữ lớn đọc tách 2 phách!).",
        "tipVi": "Chú ý kích thước chữ ゅ nhỏ bằng 1/2 chữ thường; nếu theo sau bởi う (như びゅう) thì kéo dài nguyên âm đủ 2 phách."
      },
      {
        "sym": "びょ (byo)",
        "group": "yoon",
        "tag": "Âm ghép Yōon",
        "word": "びょういん (病院)",
        "ipa": "byouin · /byo/",
        "vi": "bệnh viện",
        "examples": [
          "びょうき byouki (bệnh tật)",
          "びょう byou (giây đồng hồ)",
          "はっぴゃく → びょう (1 phách byo)"
        ],
        "mouthVi": "Ghép chữ cột い với chữ ょ viết NHỎ tạo thành 1 âm tiết lướt mượt duy nhất dài ĐÚNG 1 PHÁCH NHỊP (khác hoàn toàn chữ lớn đọc tách 2 phách!).",
        "tipVi": "Chú ý kích thước chữ ょ nhỏ bằng 1/2 chữ thường; nếu theo sau bởi う (như びょう) thì kéo dài nguyên âm đủ 2 phách."
      },
      {
        "sym": "ぴゃ (pya)",
        "group": "yoon",
        "tag": "Âm ghép Yōon",
        "word": "ろっぴゃく (六百)",
        "ipa": "roppyaku · /pya/",
        "vi": "sáu trăm",
        "examples": [
          "はっぴゃく happyaku (tám trăm)",
          "ろっぴゃくえん roppyakuen (600 yên)",
          "はっぴゃくまん happyakuman (8 triệu)"
        ],
        "mouthVi": "Ghép chữ cột い với chữ ゃ viết NHỎ tạo thành 1 âm tiết lướt mượt duy nhất dài ĐÚNG 1 PHÁCH NHỊP (khác hoàn toàn chữ lớn đọc tách 2 phách!).",
        "tipVi": "Chú ý kích thước chữ ゃ nhỏ bằng 1/2 chữ thường; nếu theo sau bởi う (như ぴゃう) thì kéo dài nguyên âm đủ 2 phách."
      },
      {
        "sym": "ぴゅ (pyu)",
        "group": "yoon",
        "tag": "Âm ghép Yōon",
        "word": "コンピューター",
        "ipa": "konpyuutaa · /pyu/",
        "vi": "máy vi tính",
        "examples": [
          "ピュア pyua (thuần khiết)",
          "ぴゅうぴゅう pyuupyuu (gió thổi vù vù)",
          "ポピュラー popyuraa (phổ biến)"
        ],
        "mouthVi": "Ghép chữ cột い với chữ ゅ viết NHỎ tạo thành 1 âm tiết lướt mượt duy nhất dài ĐÚNG 1 PHÁCH NHỊP (khác hoàn toàn chữ lớn đọc tách 2 phách!).",
        "tipVi": "Chú ý kích thước chữ ゅ nhỏ bằng 1/2 chữ thường; nếu theo sau bởi う (như ぴゅう) thì kéo dài nguyên âm đủ 2 phách."
      },
      {
        "sym": "ぴょ (pyo)",
        "group": "yoon",
        "tag": "Âm ghép Yōon",
        "word": "はっぴょう (発表)",
        "ipa": "happyou · /pyo/",
        "vi": "thuyết trình, công bố",
        "examples": [
          "ぴょんぴょん pyonpyon (nhảy lò cò)",
          "でんぴょう denpyou (phiếu thu chi)",
          "とうひょう → いっぴょう ippyou (một phiếu bầu)"
        ],
        "mouthVi": "Ghép chữ cột い với chữ ょ viết NHỎ tạo thành 1 âm tiết lướt mượt duy nhất dài ĐÚNG 1 PHÁCH NHỊP (khác hoàn toàn chữ lớn đọc tách 2 phách!).",
        "tipVi": "Chú ý kích thước chữ ょ nhỏ bằng 1/2 chữ thường; nếu theo sau bởi う (như ぴょう) thì kéo dài nguyên âm đủ 2 phách."
      },
      {
        "sym": "っ · ッ (Xúc âm)",
        "group": "special",
        "tag": "Sokuon · Nén hơi 1 phách",
        "word": "きっぷ (切符)",
        "ipa": "kippu (3 phách: ki-っ-pu)",
        "vi": "tấm vé",
        "examples": [
          "がっこう gakkou (trường học)",
          "きって kitte (con tem)",
          "ざっし zasshi (tạp chí)"
        ],
        "mouthVi": "Chữ つ/ツ viết NHỎ tạo ra 1 PHÁCH NGHỈ NÉN HƠI hoàn toàn im lặng ở đúng khẩu hình của phụ âm đứng ngay sau nó, rồi mới bật phụ âm đó ra!",
        "tipVi": "Đọc thiếu 1 phách nghỉ của っ sẽ biến thành từ khác hoàn toàn: きて (kite = hãy đến) vs きって (kitte = con tem)!"
      },
      {
        "sym": "ー (Trường âm)",
        "group": "special",
        "tag": "Chōon · Kéo dài 2 phách",
        "word": "おばあさん",
        "ipa": "obaasan · コーヒー koohii",
        "vi": "bà / cà phê",
        "examples": [
          "くうこう kuukou (sân bay)",
          "せんせい sensei (giáo viên)",
          "ケーキ keeki (bánh ngọt)"
        ],
        "mouthVi": "Ngân kéo dài nguyên âm đứng trước thêm ĐÚNG 1 PHÁCH MORA nữa (tổng cộng dài gấp đôi nguyên âm ngắn) mà không đổi cao độ đột ngột.",
        "tipVi": "Trong Hiragana ghi bằng あ/い/う (cột e+い, cột o+う); trong Katakana ghi thống nhất bằng dấu gạch ngang ー!"
      },
      {
        "sym": "ん · ン (Hatsuon)",
        "group": "special",
        "tag": "Âm mũi biến âm 3 kiểu",
        "word": "しんかんせん",
        "ipa": "shinkansen (6 phách)",
        "vi": "tàu cao tốc Shinkansen",
        "examples": [
          "さんぽ sampo (trước p/b/m → -m)",
          "あんない annai (trước t/d/n → -n)",
          "ぎんこう ginkou (trước k/g → -ng)"
        ],
        "mouthVi": "Ngân âm mũi trọn 1 phách nhịp và tự động đồng hóa vị trí môi/lưỡi theo âm đứng sau: mím môi [-m] trước b/p/m, chạm nướu [-n] trước t/d/n/r, ngân cuống họng [-ŋ] trước k/g!",
        "tipVi": "Vỗ tay đếm nhịp: し-ん-か-ん-せ-ん gồm ĐÚNG 6 tiếng vỗ tay đều nhau, mỗi chữ ん chiếm trọn 1 nhịp vỗ!"
      },
      {
        "sym": "Vô thanh hóa i/u",
        "group": "special",
        "tag": "母音の無声化 (Giọng Tokyo)",
        "word": "です · ます",
        "ipa": "des(u) · mas(u)",
        "vi": "đuôi câu lịch sự",
        "examples": [
          "すき s(u)ki (yêu thích)",
          "がくせい gak(u)sei (học sinh)",
          "ひと h(i)to (con người)"
        ],
        "mouthVi": "Khi nguyên âm hẹp い (i) hoặc う (u) kẹp giữa hai phụ âm vô thanh (k, s, sh, t, ch, h, f, p) hoặc đứng ở đuôi です/ます, dây thanh không rung — chỉ lướt nhẹ hơi phụ âm!",
        "tipVi": "Đây là bí quyết giúp tiếng Nhật của bạn nghe tự nhiên chuẩn Tokyo 100% thay vì đọc gằn \"đê-xư\", \"ma-xư\" nặng nề!"
      }
    ],
    "minimalPairs": [
      {
        "id": "ja_mp1",
        "pairLabel": "Nguyên âm ngắn vs Trường âm (1 phách vs 2 phách)",
        "a": {
          "word": "おばさん",
          "ipa": "obasan (4 phách)",
          "vi": "cô / dì / bác gái"
        },
        "b": {
          "word": "おばあさん",
          "ipa": "obaasan (5 phách)",
          "vi": "bà"
        },
        "hintVi": "おばあさん kéo dài âm \"baa\" đủ 2 phách rõ rệt; おばさん đọc gọn 1 phách \"ba\"."
      },
      {
        "id": "ja_mp2",
        "pairLabel": "Không có Xúc âm vs Có Xúc âm nhỏ っ",
        "a": {
          "word": "きて",
          "ipa": "kite (来て)",
          "vi": "hãy đến"
        },
        "b": {
          "word": "きって",
          "ipa": "kitte (切手)",
          "vi": "con tem / hãy cắt"
        },
        "hintVi": "きって có 1 nhịp nghỉ nén hơi rõ ràng giữa き và て!"
      },
      {
        "id": "ja_mp3",
        "pairLabel": "Chữ ゆ lớn vs Âm ghép ゅ nhỏ",
        "a": {
          "word": "じゆう",
          "ipa": "ji-yuu (自由)",
          "vi": "sự tự do"
        },
        "b": {
          "word": "じゅう",
          "ipa": "juu (十)",
          "vi": "số mười"
        },
        "hintVi": "じゆう có chữ ゆ lớn tách rõ 2 âm \"ji - yuu\"; じゅう chữ ゅ nhỏ gộp thành \"juu\"."
      },
      {
        "id": "ja_mp4",
        "pairLabel": "Âm ghép びょう vs Chữ lớn びよう",
        "a": {
          "word": "びょういん",
          "ipa": "byouin (病院)",
          "vi": "bệnh viện"
        },
        "b": {
          "word": "びよういん",
          "ipa": "biyouin (美容院)",
          "vi": "thẩm mỹ viện / tiệm tóc"
        },
        "hintVi": "病院 (bệnh viện) có ょ nhỏ đọc liền \"byou-in\"; 美容院 có よ lớn đọc tách \"bi-you-in\"!"
      },
      {
        "id": "ja_mp5",
        "pairLabel": "し (shi) vs ち (chi) vs つ (tsu)",
        "a": {
          "word": "つき",
          "ipa": "tsuki (月)",
          "vi": "Mặt Trăng"
        },
        "b": {
          "word": "すき",
          "ipa": "suki (好き)",
          "vi": "yêu thích"
        },
        "hintVi": "つき bật xát đầu lưỡi \"ts-ư\"; すき xì nhẹ \"s-ư\" lướt nguyên âm."
      },
      {
        "id": "ja_mp6",
        "pairLabel": "Âm trong か vs Âm đục が",
        "a": {
          "word": "かぎ",
          "ipa": "kagi (鍵)",
          "vi": "chìa khóa"
        },
        "b": {
          "word": "かき",
          "ipa": "kaki (柿)",
          "vi": "quả hồng"
        },
        "hintVi": "かぎ rung thanh quản êm ở âm thứ hai \"gi\"; かき vô thanh nhẹ ở cả hai âm."
      }
    ]
  }
};

const __TELE_BOOL_PROPS = { disabled: 'disabled', checked: 'checked', selected: 'selected', readonly: 'readOnly', readOnly: 'readOnly', multiple: 'multiple', required: 'required', hidden: 'hidden', autofocus: 'autofocus', open: 'open', novalidate: 'noValidate', noValidate: 'noValidate' };
function el(tag, attrs = {}, children = []) {
  const n = document.createElement(tag);
  for (const [k, v] of Object.entries(attrs || {})) {
    if (v === undefined || v === null) continue;
    if (k === 'className') { n.className = v; continue; }
    if (k === 'text') { n.textContent = String(v); continue; }
    if (k === 'value') { n.value = String(v); continue; }
    if (k.startsWith('on') && typeof v === 'function') {
      n.addEventListener(k.slice(2).toLowerCase(), v);
      continue;
    }
    const isStrAttr = k.startsWith('aria-') || k.startsWith('data-') || k === 'draggable' || k === 'spellcheck' || k === 'contenteditable';
    if (!isStrAttr && (Object.prototype.hasOwnProperty.call(__TELE_BOOL_PROPS, k) || typeof v === 'boolean')) {
      const bVal = Boolean(v) && v !== 'false';
      const prop = __TELE_BOOL_PROPS[k] || k;
      const attr = k.toLowerCase();
      if (prop in n) { try { n[prop] = bVal; } catch {} }
      if (bVal) n.setAttribute(attr, ''); else n.removeAttribute(attr);
      continue;
    }
    n.setAttribute(k, String(v));
  }
  const appendSafe = (parent, item) => {
    if (item === null || item === undefined || typeof item === 'boolean' || item === '') return;
    if (Array.isArray(item)) { item.forEach((sub) => appendSafe(parent, sub)); return; }
    if (typeof item === 'string' || typeof item === 'number') {
      parent.appendChild(document.createTextNode(String(item)));
    } else if (typeof Node !== 'undefined' && item instanceof Node) {
      parent.appendChild(item);
    } else if (item && typeof item === 'object' && typeof item.nodeType === 'number') {
      parent.appendChild(item);
    }
  };
  const list = Array.isArray(children) ? children : [children];
  for (const c of list) appendSafe(n, c);
  return n;
}

function cleanSpeakableSample(raw, locale = '') {
  let s = String(raw || '')
    .replace(/\s*\([^)]*\)/g, '')
    .replace(/\[[^\]]*\]/g, '')
    .replace(/\/[^/]+\//g, '')
    .split('→')[0]
    .split('·')[0]
    .trim();
  const loc = String(locale || '').toLowerCase();
  if (loc.startsWith('zh') || loc.startsWith('ja')) {
    const cjkMatch = s.match(/[\u3040-\u30ff\u3400-\u9fff\uff66-\uff9fー々]+/);
    if (cjkMatch) return cjkMatch[0];
  } else if (loc.startsWith('ko')) {
    const koMatch = s.match(/[\uac00-\ud7af\u3131-\u318e]+(?:\s+[\uac00-\ud7af\u3131-\u318e]+)*/);
    if (koMatch) return koMatch[0];
  }
  return s.split('/')[0].trim();
}

function speakAccent(text, locale = 'en-GB', rate = 0.9, gender = undefined) {
  const clean = cleanSpeakableSample(text, locale);
  if (!clean) return;
  if (root.TeleCore?.VoiceStudio?.speak) {
    const opts = { lang: locale, rate, allowHumanDictWord: locale.startsWith('en') };
    if (gender) opts.gender = gender;
    root.TeleCore.VoiceStudio.speak(clean, opts);
  }
}

function createIpaStudioController({ getUserProfile, onAwardXp } = {}) {
  let rootMount = null;
  let activeLang = 'en';
  let activeGroup = 'all';
  let selectedSym = 'iː';
  let masteredByLang = { en: new Set(), zh: new Set(), ko: new Set(), de: new Set(), ja: new Set() };
  let isRecording = false;
  let recognition = null;
  let mediaRecorder = null;
  let audioCtx = null;
  let animFrameId = null;
  let lastAudioUrl = '';
  let micFeedback = null;
  let mpIndex = 0;
  let mpTargetSide = 'a';
  let mpStreak = 0;
  let mpAnswered = null;

  function resolveActiveLang() {
    const p = getUserProfile?.() || {};
    const normFn = root.TeleCore?.LearningTracks?.normalizeLanguageId || root.TeleCore?.Schema?.normalizeStudyLang;
    return typeof normFn === 'function' ? normFn(p.studyLanguage || 'en') : String(p.studyLanguage || 'en').toLowerCase();
  }

  function getLangSpec(langId) {
    if (langId === 'en') {
      return {
        unitName: 'âm IPA',
        primaryVoiceLabel: '🔊 Loa Anh–Anh (UK)',
        secondaryVoiceLabel: '🎙 Loa Anh–Mỹ (US)',
        primaryLocale: 'en-GB',
        primaryGender: undefined,
        secondaryLocale: 'en-US',
        secondaryGender: undefined,
        srLang: 'en-US',
        tabs: [
          ['all', 'Tất cả 44 âm'],
          ['mono', '12 Nguyên âm đơn'],
          ['diph', '8 Nguyên âm đôi'],
          ['unvoiced', '9 Phụ âm vô thanh'],
          ['voiced', '15 Phụ âm hữu thanh'],
          ['minimal', '🎧 Luyện nghe Minimal Pairs']
        ],
        phonemes: IPA_PHONEMES,
        minimalPairs: MINIMAL_PAIRS
      };
    }
    return MULTILANG_PHONETICS[langId] || MULTILANG_PHONETICS.zh;
  }

  async function loadProgress() {
    const st = await root.TeleCore?.Storage?.safeStorageGet?.(['teleIpaProgressV52', 'userLearningProfile']);
    const rawStore = st?.teleIpaProgressV52 || {};
    const prof = st?.userLearningProfile || {};
    if (rawStore.byLang && typeof rawStore.byLang === 'object') {
      for (const lid of ['en', 'zh', 'ko', 'de', 'ja']) {
        masteredByLang[lid] = new Set(Array.isArray(rawStore.byLang[lid]) ? rawStore.byLang[lid] : []);
      }
    } else {
      const legacyEn = Array.isArray(rawStore.mastered) ? rawStore.mastered : (Array.isArray(prof.masteredIpaSymbols) ? prof.masteredIpaSymbols : []);
      masteredByLang.en = new Set(legacyEn);
    }
    if (prof.languageProfiles && typeof prof.languageProfiles === 'object') {
      for (const lid of ['en', 'zh', 'ko', 'de', 'ja']) {
        const slotArr = prof.languageProfiles[lid]?.masteredIpaSymbols;
        if (Array.isArray(slotArr)) {
          slotArr.forEach((s) => masteredByLang[lid].add(s));
        }
      }
    }
  }

  async function saveMastered(sym) {
    const lg = activeLang;
    if (!masteredByLang[lg]) masteredByLang[lg] = new Set();
    masteredByLang[lg].add(sym);
    const byLangObj = {};
    for (const lid of ['en', 'zh', 'ko', 'de', 'ja']) {
      byLangObj[lid] = Array.from(masteredByLang[lid] || []);
    }
    await root.TeleCore?.Storage?.safeStorageSet?.({
      teleIpaProgressV52: {
        mastered: byLangObj.en,
        byLang: byLangObj,
        updatedAt: new Date().toISOString()
      }
    });
    const st = await root.TeleCore?.Storage?.safeStorageGet?.(['userLearningProfile']);
    if (st?.userLearningProfile && root.TeleCore?.Schema?.ensureValidProfile) {
      const p = root.TeleCore.Schema.ensureValidProfile(st.userLearningProfile);
      p.masteredIpaSymbols = byLangObj[lg];
      if (p.languageProfiles?.[lg]) {
        p.languageProfiles[lg].masteredIpaSymbols = byLangObj[lg];
      }
      await root.TeleCore.Storage.safeStorageSet({ userLearningProfile: p });
    }
    root.TeleCore?.Portability?.syncCoreProgressToCloud?.().catch(() => {});
  }

  function stopMicSession() {
    isRecording = false;
    if (recognition) {
      try { recognition.stop(); } catch {}
      recognition = null;
    }
    if (mediaRecorder && mediaRecorder.state !== 'inactive') {
      try { mediaRecorder.stop(); } catch {}
    }
    if (animFrameId) {
      cancelAnimationFrame(animFrameId);
      animFrameId = null;
    }
    if (audioCtx) {
      audioCtx.close().catch(() => {});
      audioCtx = null;
    }
  }

  async function startPhonemeMicCheck(phoneme, waveMountEl, spec) {
    if (isRecording) {
      stopMicSession();
      render();
      return;
    }
    isRecording = true;
    micFeedback = null;
    render();
    let stream = null;
    try {
      stream = await navigator.mediaDevices.getUserMedia({ audio: true });
      const chunks = [];
      mediaRecorder = new MediaRecorder(stream);
      mediaRecorder.ondataavailable = (ev) => { if (ev.data?.size > 0) chunks.push(ev.data); };
      mediaRecorder.onstop = () => {
        stream?.getTracks().forEach((t) => t.stop());
        if (chunks.length > 0) {
          if (lastAudioUrl) URL.revokeObjectURL(lastAudioUrl);
          lastAudioUrl = URL.createObjectURL(new Blob(chunks, { type: 'audio/webm' }));
          render();
        }
      };
      mediaRecorder.start();
      const AC = window.AudioContext || window.webkitAudioContext;
      if (AC && waveMountEl) {
        audioCtx = new AC();
        const src = audioCtx.createMediaStreamSource(stream);
        const analyser = audioCtx.createAnalyser();
        analyser.fftSize = 32;
        src.connect(analyser);
        const dataArr = new Uint8Array(analyser.frequencyBinCount);
        const bars = waveMountEl.querySelectorAll('.tele-ipa-wave-bar');
        const loop = () => {
          if (!isRecording) return;
          analyser.getByteFrequencyData(dataArr);
          bars.forEach((b, idx) => {
            const val = dataArr[idx % dataArr.length] || 10;
            b.style.height = `${Math.max(5, Math.round((val / 255) * 26))}px`;
          });
          animFrameId = requestAnimationFrame(loop);
        };
        loop();
      }
    } catch {}

    const SR = window.SpeechRecognition || window.webkitSpeechRecognition;
    const primaryWord = cleanSpeakableSample(phoneme.word, spec.primaryLocale);
    if (!SR) {
      stopMicSession();
      micFeedback = {
        passed: false,
        spoken: '',
        noteVi: 'Trình duyệt chưa cấp quyền Web Speech API. Bạn vẫn có thể đối chiếu trực tiếp bằng giọng đọc AI Neural bản ngữ phía trên.'
      };
      render();
      return;
    }
    const rec = new SR();
    rec.lang = spec.srLang;
    rec.interimResults = false;
    rec.maxAlternatives = 3;
    recognition = rec;
    const targetWords = [
      primaryWord.toLowerCase(),
      ...phoneme.examples.map((ex) => cleanSpeakableSample(ex, spec.primaryLocale).toLowerCase())
    ].filter(Boolean);

    rec.onresult = async (ev) => {
      const alts = Array.from(ev.results?.[0] || []).map((a) => String(a.transcript || '').toLowerCase());
      const spokenPrimary = ev.results?.[0]?.[0]?.transcript || '';
      const matched = alts.some((transcript) =>
        targetWords.some((tw) => transcript.includes(tw) || transcript.split(/\s+/).some((w) => w.replace(/[^\p{L}\p{N}]/gu, '') === tw.replace(/[^\p{L}\p{N}]/gu, '')))
      );
      stopMicSession();
      if (matched) {
        await saveMastered(phoneme.sym);
        await onAwardXp?.(12);
      }
      micFeedback = {
        passed: matched,
        spoken: spokenPrimary,
        noteVi: matched
          ? `Phát âm chuẩn xác «${phoneme.sym}»! Đã đánh dấu hoàn thành (+12 XP).`
          : `Hệ thống nghe được “${spokenPrimary || '...'}”. Hãy xem lại hướng dẫn khẩu hình và đọc rõ từ “${primaryWord}” thêm 1 lần nhé!`
      };
      render();
    };
    rec.onerror = () => {
      stopMicSession();
      micFeedback = { passed: false, spoken: '', noteVi: 'Không thu được giọng nói rõ ràng. Hãy kiểm tra quyền Micro và thử lại.' };
      render();
    };
    rec.onend = () => {
      if (isRecording) {
        stopMicSession();
        render();
      }
    };
    try { rec.start(); } catch { stopMicSession(); render(); }
  }

  function renderMinimalPairsSection(spec) {
    const pairs = spec.minimalPairs;
    const pair = pairs[mpIndex % pairs.length];
    const playMystery = (useSecondary = false) => {
      const chosenWord = mpTargetSide === 'a' ? pair.a.word : pair.b.word;
      speakAccent(
        chosenWord,
        useSecondary ? spec.secondaryLocale : spec.primaryLocale,
        0.86,
        useSecondary ? spec.secondaryGender : spec.primaryGender
      );
    };
    const pickOption = async (side) => {
      if (mpAnswered) return;
      const correct = side === mpTargetSide;
      mpStreak = correct ? mpStreak + 1 : 0;
      mpAnswered = { chosen: side, correct };
      if (correct) await onAwardXp?.(10);
      render();
    };
    const nextRound = () => {
      mpIndex = (mpIndex + 1) % pairs.length;
      mpTargetSide = Math.random() < 0.5 ? 'a' : 'b';
      mpAnswered = null;
      render();
      setTimeout(() => playMystery(false), 120);
    };
    return el('div', { className: 'tele-panel-card', style: 'padding:22px;display:flex;flex-direction:column;gap:16px;' }, [
      el('div', { style: 'display:flex;justify-content:space-between;align-items:center;gap:12px;flex-wrap:wrap;' }, [
        el('div', {}, [
          el('div', { className: 'tele-card-kicker', text: 'LUYỆN TAI PHÂN BIỆT CẶP ÂM DỄ NHẦM (MINIMAL PAIRS)' }),
          el('h3', { style: 'font-size:19px;margin-top:2px;', text: `Cặp âm ${mpIndex + 1}/${pairs.length}: ${pair.pairLabel}` })
        ]),
        el('span', { className: 'pill-badge emerald', text: `Chuỗi đúng liên tiếp: ${mpStreak}` })
      ]),
      el('div', { style: 'display:flex;gap:10px;align-items:center;flex-wrap:wrap;padding:14px 16px;border-radius:12px;background:var(--bg-elevated);border:1px solid var(--border);' }, [
        el('button', {
          type: 'button',
          className: 'emerald-action-btn',
          text: `${spec.primaryVoiceLabel}`,
          onClick: () => playMystery(false)
        }),
        el('button', {
          type: 'button',
          className: 'outline-action-btn',
          text: `${spec.secondaryVoiceLabel}`,
          onClick: () => playMystery(true)
        }),
        el('span', { style: 'font-size:13px;color:var(--muted);', text: 'Bấm nghe từ bí ẩn rồi chọn đúng từ bạn vừa nghe thấy bên dưới:' })
      ]),
      el('div', { style: 'display:grid;grid-template-columns:repeat(auto-fit,minmax(220px,1fr));gap:14px;' },
        [['a', pair.a], ['b', pair.b]].map(([side, item]) => {
          let borderStyle = 'border:1.5px solid var(--border);';
          if (mpAnswered) {
            if (side === mpTargetSide) borderStyle = 'border:2px solid #10B981;background:rgba(16,185,129,0.08);';
            else if (mpAnswered.chosen === side) borderStyle = 'border:2px solid #EF4444;background:rgba(239,68,68,0.08);';
          }
          return el('div', {
            className: 'tele-panel-card',
            style: `padding:16px;cursor:pointer;display:flex;flex-direction:column;gap:6px;${borderStyle}`,
            onClick: () => pickOption(side)
          }, [
            el('div', { style: 'display:flex;justify-content:space-between;align-items:center;gap:8px;' }, [
              el('strong', { style: 'font-size:20px;color:var(--text);', text: item.word }),
              el('span', { style: 'font-size:13px;color:var(--emerald);font-weight:700;', text: item.ipa })
            ]),
            el('span', { style: 'font-size:13px;color:var(--muted);', text: `Nghĩa: ${item.vi}` }),
            el('div', { style: 'margin-top:6px;display:flex;gap:8px;' }, [
              el('button', {
                type: 'button',
                className: 'outline-action-btn',
                style: 'height:28px;padding:0 10px;font-size:12px;',
                text: '🔊 Nghe mẫu từ này',
                onClick: (ev) => {
                  ev.stopPropagation();
                  speakAccent(item.word, spec.primaryLocale, 0.88, spec.primaryGender);
                }
              })
            ])
          ]);
        })
      ),
      mpAnswered
        ? el('div', {
            style: 'padding:14px 16px;border-radius:12px;background:var(--bg-elevated);border-left:4px solid var(--emerald);display:flex;justify-content:space-between;align-items:center;gap:12px;flex-wrap:wrap;'
          }, [
            el('div', {}, [
              el('strong', {
                style: `color:${mpAnswered.correct ? '#10B981' : '#F59E0B'};font-size:14px;`,
                text: mpAnswered.correct
                  ? `✓ Chính xác! Từ vừa phát là “${mpTargetSide === 'a' ? pair.a.word : pair.b.word}” (+10 XP)`
                  : `Đáp án đúng là “${mpTargetSide === 'a' ? pair.a.word : pair.b.word}”`
              }),
              el('p', { style: 'font-size:13px;color:var(--text-soft);margin-top:4px;', text: `Mẹo phân biệt: ${pair.hintVi}` })
            ]),
            el('button', { type: 'button', className: 'emerald-action-btn', text: 'Cặp âm tiếp theo →', onClick: nextRound })
          ])
        : null
    ]);
  }

  function render() {
    if (!rootMount) return;
    const nextLang = resolveActiveLang();
    if (nextLang !== activeLang) {
      stopMicSession();
      activeLang = nextLang;
      activeGroup = 'all';
      micFeedback = null;
      mpIndex = 0;
      mpAnswered = null;
      selectedSym = getLangSpec(activeLang).phonemes[0]?.sym || '';
    }

    const spec = getLangSpec(activeLang);
    const masteredSet = masteredByLang[activeLang] || new Set();
    if (!spec.tabs.some(([tid]) => tid === activeGroup)) {
      activeGroup = 'all';
    }

    const headerBar = el('div', {
      style: 'display:flex;justify-content:space-between;align-items:center;gap:14px;flex-wrap:wrap;margin-bottom:16px;'
    }, [
      el('div', { style: 'display:flex;gap:8px;flex-wrap:wrap;' },
        spec.tabs.map(([id, lbl]) =>
          el('button', {
            type: 'button',
            className: `tele-filter-pill ${activeGroup === id ? 'active' : ''}`,
            text: lbl,
            onClick: () => {
              stopMicSession();
              activeGroup = id;
              render();
            }
          })
        )
      ),
      el('span', {
        className: 'pill-badge emerald',
        text: `Đã chinh phục: ${masteredSet.size} / ${spec.phonemes.length} ${spec.unitName}`
      })
    ]);

    if (activeGroup === 'minimal') {
      rootMount.replaceChildren(headerBar, renderMinimalPairsSection(spec));
      return;
    }

    const visiblePhonemes = activeGroup === 'all'
      ? spec.phonemes
      : spec.phonemes.filter((p) => p.group === activeGroup);
    const activePhoneme = visiblePhonemes.find((p) => p.sym === selectedSym)
      || spec.phonemes.find((p) => p.sym === selectedSym)
      || visiblePhonemes[0]
      || spec.phonemes[0];

    const waveBarsEl = el('div', {
      style: 'display:inline-flex;align-items:center;gap:3px;height:28px;padding:0 8px;'
    }, Array.from({ length: 12 }, () =>
      el('span', {
        className: 'tele-ipa-wave-bar',
        style: 'width:3px;height:6px;border-radius:99px;background:var(--emerald);transition:height 0.08s ease;'
      })
    ));

    const symDisplay = activeLang === 'en' ? `/${activePhoneme.sym}/` : activePhoneme.sym;
    const primarySpeakWord = cleanSpeakableSample(activePhoneme.word, spec.primaryLocale);

    const detailCoachCard = el('div', {
      className: 'tele-panel-card tele-ipa-detail-split-grid',
      style: 'padding:20px 22px;margin-bottom:18px;'
    }, [
      el('div', {
        style: 'padding:18px;border-radius:14px;background:var(--bg-elevated);border:1px solid var(--border);display:flex;flex-direction:column;align-items:center;text-align:center;gap:8px;'
      }, [
        el('span', { className: 'pill-badge emerald', text: activePhoneme.tag }),
        el('div', { style: `${symDisplay.length > 7 ? 'font-size:24px;' : 'font-size:36px;'}font-weight:800;color:var(--emerald);line-height:1.2;`, text: symDisplay }),
        el('div', { style: 'font-size:16.5px;font-weight:700;color:var(--text);', text: `${activePhoneme.word}` }),
        el('div', { style: 'font-size:12.5px;color:var(--teal, var(--emerald));font-weight:600;', text: activePhoneme.ipa }),
        el('div', { style: 'font-size:13px;color:var(--muted);', text: activePhoneme.vi }),
        el('div', { style: 'display:flex;gap:8px;margin-top:6px;flex-wrap:wrap;justify-content:center;' }, [
          el('button', {
            type: 'button',
            className: 'emerald-action-btn',
            style: 'height:34px;padding:0 12px;font-size:12px;',
            text: spec.primaryVoiceLabel,
            onClick: () => speakAccent(activePhoneme.word, spec.primaryLocale, 0.86, spec.primaryGender)
          }),
          el('button', {
            type: 'button',
            className: 'outline-action-btn',
            style: 'height:34px;padding:0 12px;font-size:12px;',
            text: spec.secondaryVoiceLabel,
            onClick: () => speakAccent(activePhoneme.word, spec.secondaryLocale, 0.86, spec.secondaryGender)
          })
        ])
      ]),
      el('div', { style: 'display:flex;flex-direction:column;gap:12px;' }, [
        el('div', {}, [
          el('strong', { style: 'font-size:14px;color:var(--text);', text: 'Khẩu hình miệng & Quy tắc phát âm (Chuẩn người Việt dễ tập):' }),
          el('p', { style: 'font-size:13.8px;color:var(--text-soft);margin-top:4px;line-height:1.56;', text: activePhoneme.mouthVi })
        ]),
        el('div', {
          style: 'padding:10px 14px;border-radius:10px;background:var(--bg-elevated);border-left:3px solid var(--emerald);font-size:13px;color:var(--text-soft);'
        }, [
          el('strong', { style: 'color:var(--emerald);', text: 'Lưu ý tránh nhầm lẫn: ' }),
          el('span', { text: activePhoneme.tipVi })
        ]),
        el('div', { style: 'display:flex;gap:8px;align-items:center;flex-wrap:wrap;' }, [
          el('span', { style: 'font-size:12.5px;font-weight:700;color:var(--muted);', text: 'Từ mẫu bấm để nghe:' }),
          ...activePhoneme.examples.map((ex) =>
            el('button', {
              type: 'button',
              className: 'outline-action-btn',
              style: 'height:30px;padding:0 11px;font-size:12.5px;',
              text: `🔊 ${ex}`,
              onClick: () => speakAccent(ex, spec.primaryLocale, 0.88, spec.primaryGender)
            })
          )
        ]),
        el('div', { style: 'display:flex;gap:10px;align-items:center;flex-wrap:wrap;padding-top:4px;' }, [
          el('button', {
            type: 'button',
            className: isRecording ? 'outline-action-btn' : 'emerald-action-btn',
            style: isRecording ? 'border-color:#EF4444;color:#EF4444;' : '',
            text: isRecording
              ? '⏹ Đang thu âm... (Đọc to từ mẫu rồi bấm dừng)'
              : `🎙 Thu âm chấm thử “${primarySpeakWord}”`,
            onClick: () => startPhonemeMicCheck(activePhoneme, waveBarsEl, spec)
          }),
          !masteredSet.has(activePhoneme.sym)
            ? el('button', {
                type: 'button',
                className: 'outline-action-btn',
                text: '✓ Đánh dấu đã nắm chắc',
                onClick: async () => {
                  await saveMastered(activePhoneme.sym);
                  render();
                }
              })
            : null,
          isRecording ? waveBarsEl : null,
          lastAudioUrl
            ? el('button', {
                type: 'button',
                className: 'outline-action-btn',
                text: '▶ Nghe đối chiếu giọng bạn',
                onClick: () => {
                  speakAccent(activePhoneme.word, spec.primaryLocale, 0.86, spec.primaryGender);
                  setTimeout(() => {
                    const a = new Audio(lastAudioUrl);
                    a.play().catch(() => {});
                  }, 1050);
                }
              })
            : null
        ]),
        micFeedback
          ? el('div', {
              style: `font-size:13px;font-weight:600;color:${micFeedback.passed ? '#10B981' : '#F59E0B'};`,
              text: micFeedback.noteVi
            })
          : null
      ])
    ]);

    const gridEl = el('div', {
      className: 'tele-ipa-phoneme-cards-grid'
    },
      visiblePhonemes.map((item) => {
        const isSelected = item.sym === activePhoneme.sym;
        const isDone = masteredSet.has(item.sym);
        const cardSym = activeLang === 'en' ? `/${item.sym}/` : item.sym;
        return el('button', {
          type: 'button',
          className: 'tele-panel-card',
          style: `padding:14px 12px;text-align:left;cursor:pointer;display:flex;flex-direction:column;gap:5px;transition:transform 0.14s ease,border-color 0.14s ease;${isSelected ? 'border:2px solid var(--emerald);box-shadow:0 6px 18px rgba(75,107,251,0.16);' : ''}`,
          onClick: () => {
            stopMicSession();
            selectedSym = item.sym;
            micFeedback = null;
            speakAccent(item.word, spec.primaryLocale, 0.88, spec.primaryGender);
            render();
          }
        }, [
          el('div', { style: 'display:flex;justify-content:space-between;align-items:center;gap:6px;' }, [
            el('strong', { style: `${cardSym.length > 8 ? 'font-size:14.5px;' : 'font-size:19px;'}color:var(--emerald);font-weight:800;`, text: cardSym }),
            isDone
              ? el('span', { className: 'pill-badge emerald', style: 'font-size:10px;padding:1px 6px;flex-shrink:0;', text: '✓ Đạt' })
              : el('span', { style: 'font-size:10.5px;color:var(--muted);text-align:right;', text: item.tag })
          ]),
          el('div', { style: 'font-size:13.8px;font-weight:700;color:var(--text);', text: item.word }),
          el('div', { style: 'font-size:11.8px;color:var(--muted);', text: `${item.ipa} · ${item.vi}` })
        ]);
      })
    );

    rootMount.replaceChildren(headerBar, detailCoachCard, gridEl);
  }

  return {
    IPA_PHONEMES,
    MINIMAL_PAIRS,
    MULTILANG_PHONETICS,
    mount: async (container) => {
      rootMount = container;
      activeLang = resolveActiveLang();
      selectedSym = getLangSpec(activeLang).phonemes[0]?.sym || '';
      await loadProgress();
      render();
    },
    render,
    stop: stopMicSession
  };
}

function getPhoneticsDatasetForLang(langId = 'en') {
  const norm = root.TeleCore.LearningTracks?.normalizeLanguageId?.(langId) || String(langId || 'en').toLowerCase();
  const spec = MULTILANG_PHONETICS[norm];
  if (spec) return { items: spec.phonemes || [], pairs: spec.minimalPairs || [], unitName: spec.unitName || '' };
  return { items: IPA_PHONEMES, pairs: MINIMAL_PAIRS, titleVi: 'Bảng 44 Âm IPA Tiếng Anh' };
}

root.TeleCore.IpaStudio = {
  IPA_PHONEMES,
  MINIMAL_PAIRS,
  MULTILANG_PHONETICS,
  getPhoneticsDatasetForLang,
  createIpaStudioController
};
})();
