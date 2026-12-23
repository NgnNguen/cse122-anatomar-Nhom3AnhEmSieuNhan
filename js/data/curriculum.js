/* Chương trình bổ sung. Giữ ID bài cũ để tiến độ đã lưu vẫn dùng được. */
(function () {
  "use strict";
  const D = window.DATA_LESSONS, Q = window.DATA_QUESTIONS;
  const legacyChapters = D.chapters.slice();
  const chapters = [
    ["c1","Hệ tuần hoàn","Tim, máu, mạch máu và hai vòng tuần hoàn.",["tong-quan","tim","he-dan-truyen","dong-mach","tinh-mach","mao-mach","mau","tuan-hoan-phoi","tuan-hoan-he-thong"]],
    ["c5","Hệ cơ","Các nhóm cơ và vai trò vận động.",["co-tong-quan","co-dau-co-than","co-chi-tren","co-chi-duoi"]],
    ["c6","Hệ xương và khớp","Bộ xương trục, bộ xương treo và các khớp.",["xuong-tong-quan","xuong-dau-cot-song","xuong-chi-tren","xuong-chi-duoi"]],
    ["c7","Hệ hô hấp","Đường dẫn khí, phế nang và thông khí.",["ho-hap-duong-dan","ho-hap-phoi-co"]],
    ["c8","Hệ tiêu hóa","Ống tiêu hóa và các tuyến tiêu hóa.",["tieu-hoa-ong","tieu-hoa-ruot","tieu-hoa-tuyen"]],
    ["c9","Hệ thần kinh","Hệ trung ương, ngoại biên và điều hòa tự chủ.",["than-kinh-trung-uong","than-kinh-nao","than-kinh-tuy-song","than-kinh-ngoai-bien"]],
    ["c11","Hệ tiết niệu","Lọc máu, tạo và dẫn nước tiểu.",["tiet-nieu-than","tiet-nieu-nephron","tiet-nieu-duong-dan"]],
    ["c12","Hệ da","Các lớp da, phần phụ và chức năng bảo vệ.",["da-cau-tao","da-phan-phu","da-chuc-nang"]],
    ["c13","Hệ bạch huyết và miễn dịch","Dẫn lưu bạch huyết, cơ quan lympho và đáp ứng miễn dịch.",["bach-huyet-tong-quan","bach-huyet-hach","mien-dich-dap-ung"]],
    ["c14","Hệ nội tiết","Tuyến nội tiết, hormone và cơ chế phản hồi.",["noi-tiet-tong-quan","noi-tiet-tuyen-giap","noi-tiet-phan-hoi"]]
  ];
  /* Mỗi hàng gồm ID, tên, chương, model, sơ đồ, nội dung và ba cấu trúc. */
  const rows = [
    ["than-kinh-nao","Đại não, tiểu não và thân não","c9","neurology","brain",
      "Não bộ xử lý thông tin cảm giác, vận động và nhiều chức năng điều hòa.",
      "Não nằm trong hộp sọ; thân não nối với tủy sống.",
      "Đại não có hai bán cầu và vỏ chất xám. Tiểu não nằm phía sau thân não. Thân não gồm trung não, cầu não và hành não.",
      "Các vùng phối hợp qua đường dẫn truyền. Tiểu não góp phần hiệu chỉnh vận động; thân não tham gia điều hòa hô hấp và tuần hoàn.",
      "Khi bước trên mặt đất gồ ghề, tiểu não giúp điều chỉnh động tác để giữ thăng bằng.",
      [["Đại não","Phần lớn phía trên não","Xử lý cảm giác, vận động chủ ý và nhiều chức năng nhận thức."],["Tiểu não","Phía sau thân não","Phối hợp vận động và thăng bằng."],["Thân não","Nối não với tủy sống","Dẫn truyền và tham gia điều hòa chức năng sống."]],
      ["Bộ phận nào phối hợp thăng bằng?","Tiểu não","Đại não","Tủy sống","Vỏ sọ","Tiểu não tham gia phối hợp và hiệu chỉnh vận động."]],
    ["than-kinh-tuy-song","Tủy sống và cung phản xạ","c9","neurology","reflex",
      "Tủy sống dẫn truyền tín hiệu giữa não và cơ thể, đồng thời tham gia phản xạ.",
      "Tủy nằm trong ống sống, tiếp nối hành não.",
      "Chất xám ở giữa có dạng chữ H. Chất trắng bao quanh chứa các bó sợi đi lên và đi xuống. Rễ sau mang tín hiệu cảm giác, rễ trước mang tín hiệu vận động.",
      "Trong phản xạ gân xương, tín hiệu cảm giác đến tủy rồi kích hoạt neuron vận động; não vẫn nhận thông tin qua đường đi lên.",
      "Khi gõ nhẹ gân bánh chè trong khám học tập, cung phản xạ có thể làm cơ đùi co.",
      [["Rễ sau","Phía sau tủy","Đưa tín hiệu cảm giác vào tủy."],["Chất xám","Ở trung tâm mặt cắt tủy","Chứa thân neuron và các synapse."],["Rễ trước","Phía trước tủy","Dẫn sợi vận động ra ngoại vi."]],
      ["Rễ nào đưa tín hiệu cảm giác vào tủy?","Rễ sau","Rễ trước","Bó cơ","Dây chằng","Rễ sau chứa các sợi hướng tâm cảm giác."]],
    ["than-kinh-ngoai-bien","Dây thần kinh ngoại biên và hệ tự chủ","c9","neurology","peripheral",
      "Dây thần kinh ngoại biên nối hệ trung ương với các mô và cơ quan.",
      "Các dây sọ và dây sống phân bố từ đầu, cổ đến thân và các chi.",
      "Dây ngoại biên chứa bó sợi thần kinh. Đường vận động thân thể chi phối cơ xương. Hệ tự chủ gồm các đường giao cảm và phó giao cảm.",
      "Tín hiệu hướng tâm đi về trung ương. Tín hiệu ly tâm đi tới cơ hoặc tuyến; hệ tự chủ điều chỉnh nhiều hoạt động nội tạng.",
      "Khi nghỉ ngơi, hoạt động phó giao cảm góp phần điều hòa tiêu hóa.",
      [["Sợi cảm giác","Từ thụ thể ngoại vi","Đưa tín hiệu về hệ trung ương."],["Sợi vận động","Từ trung ương tới cơ","Truyền tín hiệu điều khiển cơ xương."],["Đường tự chủ","Chi phối nội tạng","Điều hòa cơ trơn, cơ tim và tuyến."]],
      ["Đường tự chủ chủ yếu điều hòa cơ quan nào?","Cơ trơn, cơ tim và tuyến","Chỉ cơ xương","Chỉ xương","Chỉ da ngoài","Hệ tự chủ chi phối nhiều cơ quan nội tạng."]],
    ["tiet-nieu-nephron","Nephron và quá trình tạo nước tiểu","c11","kidney","nephron",
      "Nephron thực hiện lọc, tái hấp thu và bài tiết ở thận.",
      "Tiểu thể thận ở vỏ; các đoạn ống kéo dài qua vùng vỏ và tủy.",
      "Tiểu thể gồm cầu thận và bao Bowman. Ống lượn gần nối quai Henle rồi đến ống lượn xa. Dịch tiếp tục vào hệ ống góp.",
      "Dịch lọc đi qua các đoạn ống, nơi nước và chất hòa tan được tái hấp thu có chọn lọc. Ống góp điều chỉnh thêm lượng nước theo tín hiệu hormone.",
      "Glucose được lọc qua cầu thận và thường được tái hấp thu phần lớn ở ống gần.",
      [["Cầu thận","Trong tiểu thể thận","Lọc huyết tương qua hàng rào lọc."],["Ống gần","Sau bao Bowman","Tái hấp thu nhiều nước và chất hòa tan."],["Quai Henle","Kéo xuống vùng tủy","Góp phần tạo chênh lệch thẩm thấu ở tủy thận."]],
      ["Nơi bắt đầu quá trình lọc là đâu?","Cầu thận","Ống góp","Niệu quản","Bàng quang","Hàng rào lọc nằm ở tiểu thể thận."]],
    ["tiet-nieu-duong-dan","Niệu quản, bàng quang và niệu đạo","c11","splanchnology","urinary",
      "Đường tiết niệu dẫn, chứa và đưa nước tiểu ra ngoài.",
      "Niệu quản nối bể thận với bàng quang trong tiểu khung; niệu đạo đi từ bàng quang ra ngoài.",
      "Mỗi thận có một niệu quản. Thành niệu quản có cơ trơn. Bàng quang có cơ detrusor và niêm mạc có thể giãn.",
      "Nhu động niệu quản đưa nước tiểu xuống bàng quang. Khi tiểu, cơ bàng quang co và các cơ thắt phối hợp mở.",
      "Bàng quang giãn dần khi chứa nước tiểu, đồng thời các thụ thể căng gửi tín hiệu về thần kinh.",
      [["Niệu quản","Giữa thận và bàng quang","Dẫn nước tiểu bằng nhu động."],["Bàng quang","Trong tiểu khung","Chứa nước tiểu trước khi bài xuất."],["Niệu đạo","Từ bàng quang ra ngoài","Dẫn nước tiểu ra khỏi cơ thể."]],
      ["Ống nào nối thận với bàng quang?","Niệu quản","Niệu đạo","Ống góp","Thực quản","Niệu quản dẫn nước tiểu từ bể thận xuống bàng quang."]],
    ["da-cau-tao","Cấu tạo các lớp da","c12","skin","skin",
      "Da tạo hàng rào ngăn cách cơ thể với môi trường và tham gia cảm giác.",
      "Da bao phủ bề mặt cơ thể; mô dưới da nằm bên dưới da.",
      "Biểu bì là biểu mô lát tầng sừng hóa. Trung bì là mô liên kết chứa mạch và nhiều cấu trúc phụ. Mô dưới da chứa mô mỡ và mô liên kết.",
      "Tế bào biểu bì liên tục đổi mới và sừng hóa. Mạch ở trung bì cung cấp dưỡng chất khuếch tán đến biểu bì.",
      "Lớp sừng giúp giảm mất nước khi da tiếp xúc không khí khô.",
      [["Biểu bì","Lớp ngoài của da","Tạo hàng rào bảo vệ, không có mạch máu."],["Trung bì","Dưới biểu bì","Chứa mô liên kết, mạch và đầu tận thần kinh."],["Mô dưới da","Bên dưới trung bì","Đệm, cách nhiệt và dự trữ năng lượng."]],
      ["Lớp nào không có mạch máu?","Biểu bì","Trung bì","Mô dưới da","Mạch dưới da","Biểu bì nhận dưỡng chất qua khuếch tán từ trung bì."]],
    ["da-phan-phu","Lông, tuyến bã và tuyến mồ hôi","c12","skin","appendages",
      "Phần phụ của da gồm nang lông và các tuyến da.",
      "Nang lông và nhiều tuyến nằm trong trung bì; một số tuyến mồ hôi xuống mô dưới da.",
      "Nang lông bao quanh chân lông. Tuyến bã thường đổ vào nang lông. Tuyến mồ hôi eccrine có đoạn tiết cuộn và ống dẫn ra bề mặt.",
      "Tuyến bã tiết bã nhờn; tuyến eccrine tiết mồ hôi giúp làm mát khi bay hơi.",
      "Khi vận động, mồ hôi bay hơi trên da và lấy nhiệt khỏi bề mặt.",
      [["Nang lông","Trong trung bì","Tạo và giữ sợi lông."],["Tuyến bã","Cạnh nang lông","Tiết bã nhờn lên da hoặc vào nang."],["Tuyến mồ hôi","Đoạn cuộn sâu trong da","Tiết mồ hôi qua ống dẫn."]],
      ["Tuyến nào thường đổ vào nang lông?","Tuyến bã","Tuyến giáp","Tuyến yên","Tuyến nước bọt","Tuyến bã thường thông với nang lông."]],
    ["da-chuc-nang","Cảm giác và điều hòa nhiệt qua da","c12","skin","thermo",
      "Da góp phần cảm nhận kích thích và điều hòa trao đổi nhiệt.",
      "Thụ thể cảm giác phân bố ở biểu bì, trung bì và mô sâu; mạch máu nằm trong trung bì.",
      "Đầu tận thần kinh tự do tham gia cảm giác đau và nhiệt. Một số tiểu thể cảm nhận lực cơ học. Tuyến mồ hôi và mạch da góp phần điều hòa nhiệt.",
      "Khi nóng, mạch da có thể giãn và tiết mồ hôi tăng. Khi lạnh, co mạch da giúp giảm mất nhiệt.",
      "Da đỏ hơn khi nóng có thể liên quan đến tăng lưu lượng máu qua da.",
      [["Thụ thể cảm giác","Trong da và mô sâu","Tiếp nhận kích thích cơ học, nhiệt hoặc đau."],["Mạch da","Trong trung bì","Điều chỉnh lượng nhiệt trao đổi qua da."],["Tuyến mồ hôi","Trong lớp sâu của da","Tiết mồ hôi làm mát khi bay hơi."]],
      ["Mồ hôi làm mát hiệu quả nhất khi nào?","Khi bay hơi","Khi đông lại","Khi nằm trong tuyến","Khi hòa vào máu","Bay hơi tiêu thụ nhiệt ở bề mặt da."]],
    ["bach-huyet-tong-quan","Mạch bạch huyết và dẫn lưu mô","c13","lymphatic","lymph",
      "Hệ bạch huyết đưa dịch kẽ dư về tuần hoàn và tham gia miễn dịch.",
      "Mao mạch bạch huyết có ở nhiều mô; các mạch lớn dần đổ về hệ tĩnh mạch.",
      "Mao mạch bạch huyết bắt đầu bằng đầu kín. Mạch góp có van một chiều. Ống ngực và ống bạch huyết phải dẫn bạch huyết về các góc tĩnh mạch.",
      "Dịch kẽ đi vào mao mạch bạch huyết trở thành bạch huyết, qua các hạch trước khi trở về máu.",
      "Co cơ và chuyển động hô hấp hỗ trợ dòng bạch huyết đi về trung tâm.",
      [["Mao mạch bạch huyết","Trong nhiều mô ngoại vi","Thu nhận dịch kẽ và đại phân tử."],["Hạch bạch huyết","Dọc đường dẫn bạch huyết","Lọc bạch huyết và tạo nơi gặp của tế bào miễn dịch."],["Ống ngực","Dọc trung thất sau","Dẫn bạch huyết từ phần lớn cơ thể về góc tĩnh mạch trái."]],
      ["Dịch kẽ sau khi vào mao mạch bạch huyết gọi là gì?","Bạch huyết","Huyết tương","Dịch vị","Nước tiểu","Bạch huyết là dịch đi trong hệ mạch bạch huyết."]],
    ["bach-huyet-hach","Hạch, lách và tuyến ức","c13","lymphatic","immuneorgans",
      "Các cơ quan lympho là nơi tế bào miễn dịch phát triển hoặc gặp kháng nguyên.",
      "Hạch nằm dọc mạch bạch huyết, lách ở bụng trên trái, tuyến ức ở trung thất trước.",
      "Hạch có vỏ và tủy. Lách có tủy trắng và tủy đỏ. Tuyến ức có các tiểu thùy với vùng vỏ và tủy.",
      "Hạch lọc bạch huyết; lách giám sát kháng nguyên trong máu. Tế bào T trưởng thành qua các giai đoạn tại tuyến ức.",
      "Hạch vùng có thể to lên khi đáp ứng miễn dịch tăng tại vùng dẫn lưu.",
      [["Hạch","Dọc mạch bạch huyết","Lọc bạch huyết và hỗ trợ đáp ứng miễn dịch."],["Lách","Bụng trên bên trái","Lọc máu và tham gia đáp ứng miễn dịch với kháng nguyên trong máu."],["Tuyến ức","Trung thất trước","Hỗ trợ quá trình trưởng thành và chọn lọc tế bào T."]],
      ["Cơ quan nào lọc máu thay vì bạch huyết?","Lách","Hạch","Ống ngực","Mao mạch bạch huyết","Lách giám sát và lọc các thành phần của máu."]],
    ["mien-dich-dap-ung","Miễn dịch bẩm sinh và thích ứng","c13","lymphatic","immune",
      "Miễn dịch phối hợp hàng rào, tế bào bẩm sinh và tế bào thích ứng.",
      "Tế bào miễn dịch hiện diện trong máu, mô và các cơ quan lympho.",
      "Miễn dịch bẩm sinh gồm hàng rào và các tế bào như đại thực bào. Tế bào B có thể biệt hóa thành tương bào. Tế bào T hỗ trợ hoặc thực hiện các chức năng đáp ứng tế bào.",
      "Tế bào trình diện kháng nguyên giúp hoạt hóa tế bào T phù hợp. Tế bào B và T có thể tạo quần thể nhớ sau đáp ứng.",
      "Sau tiêm chủng, tế bào nhớ có thể giúp đáp ứng nhanh hơn khi gặp lại kháng nguyên.",
      [["Đại thực bào","Trong nhiều mô","Thực bào và tham gia trình diện kháng nguyên."],["Tế bào B","Trong máu và mô lympho","Có thể biệt hóa thành tương bào tiết kháng thể."],["Tế bào T","Trong máu và mô lympho","Điều phối hoặc thực hiện đáp ứng miễn dịch tế bào."]],
      ["Tế bào nào tiết kháng thể sau biệt hóa?","Tương bào","Hồng cầu","Tiểu cầu","Neuron","Tương bào là dạng biệt hóa của tế bào B."]],
    ["noi-tiet-tong-quan","Các tuyến nội tiết chính","c14","endocrine","endocrine",
      "Hệ nội tiết tiết hormone vào dịch cơ thể để điều hòa các mô đích.",
      "Tuyến yên ở nền sọ, tuyến giáp trước cổ, tuyến thượng thận trên thận; tụy nằm ở bụng trên.",
      "Tuyến nội tiết không có ống bài xuất như tuyến ngoại tiết. Tế bào nội tiết nằm gần mạng mao mạch. Một số cơ quan có cả chức năng nội tiết và ngoại tiết.",
      "Hormone đến mô có thụ thể phù hợp và thay đổi hoạt động tế bào đích.",
      "Insulin từ đảo tụy giúp điều hòa đường huyết sau bữa ăn.",
      [["Tuyến yên","Ở nền sọ","Tiết nhiều hormone điều hòa các tuyến và mô khác."],["Tuyến giáp","Phía trước cổ","Tiết hormone giáp tham gia điều hòa chuyển hóa."],["Đảo tụy","Rải trong tụy","Tiết insulin và glucagon điều hòa đường huyết."]],
      ["Đảo tụy tiết hormone nào làm giảm đường huyết?","Insulin","Glucagon","Thyroxine","Melatonin","Insulin hỗ trợ sử dụng và dự trữ glucose."]],
    ["noi-tiet-tuyen-giap","Tuyến giáp và hormone tuyến giáp","c14","endocrine","thyroid",
      "Tuyến giáp sản xuất hormone tham gia điều hòa chuyển hóa.",
      "Tuyến giáp nằm trước và hai bên khí quản đoạn cổ.",
      "Hai thùy giáp nối qua eo giáp. Nang giáp chứa chất keo giàu thyroglobulin. Tế bào nang tổng hợp hormone T3 và T4.",
      "TSH từ tuyến yên kích thích tuyến giáp. Hormone giáp tác động đến nhiều mô và tham gia điều hòa chuyển hóa.",
      "Hormone giáp góp phần điều chỉnh mức tiêu thụ năng lượng của cơ thể.",
      [["Thùy phải","Bên phải khí quản","Chứa các nang sản xuất hormone giáp."],["Eo giáp","Trước khí quản","Nối hai thùy tuyến giáp."],["Thùy trái","Bên trái khí quản","Chứa các nang tuyến giáp."]],
      ["Hormone nào kích thích tuyến giáp?","TSH","Insulin","ADH","Glucagon","TSH từ thùy trước tuyến yên kích thích tuyến giáp."]],
    ["noi-tiet-phan-hoi","Điều hòa hormone và phản hồi âm","c14","endocrine","feedback",
      "Phản hồi âm giúp giữ nồng độ hormone trong khoảng phù hợp.",
      "Trục hạ đồi – tuyến yên – tuyến giáp liên quan não và tuyến giáp ở cổ.",
      "Hạ đồi tiết TRH. Thùy trước tuyến yên tiết TSH. Tuyến giáp tiết T3 và T4.",
      "T3 và T4 tăng làm giảm kích thích TRH và TSH theo cơ chế phản hồi âm.",
      "Có thể hình dung phản hồi âm như bộ điều nhiệt giảm sưởi khi nhiệt độ đạt mức đặt.",
      [["Hạ đồi","Trong não, dưới đồi thị","Tiết TRH trong trục giáp."],["Tuyến yên","Ở nền sọ","Tiết TSH đáp ứng kích thích từ hạ đồi."],["Tuyến giáp","Ở cổ","Tiết T3 và T4, tham gia phản hồi âm."]],
      ["Khi T3 và T4 tăng, phản hồi âm thường làm gì?","Giảm TRH và TSH","Tăng liên tục TSH","Ngừng mọi hormone","Tăng insulin trực tiếp","T3 và T4 ức chế trục hạ đồi – tuyến yên."]]
  ];
  const colors = ["#38bdf8","#fbbf24","#c084fc"];
  const chapterMap = new Map(chapters.map(c => [c[0],c]));
  const added = [];
  rows.forEach((r) => {
    const [id,name,chapterId,model,diagram,short,position,structureText,howItWorks,example,parts,check] = r;
    const diagramParts = parts.map((p,i) => ({ id: "p"+i, name:p[0], pos:p[1], fn:p[2], color:colors[i] }));
    const [q,right,...rest] = check;
    const explanation = rest.pop();
    const questions = [{q,a:[right,...rest],c:0,e:explanation}];
    diagramParts.forEach((p,i) => {
      const opts = [p.name, ...diagramParts.filter(x=>x!==p).map(x=>x.name), "Không cấu trúc nào ở trên"];
      const shift = (i+1)%4;
      const a = opts.slice(shift).concat(opts.slice(0,shift));
      questions.push({q:"Cấu trúc nào có vai trò sau? " + p.fn, a, c:a.indexOf(p.name), e:p.name + " — " + p.fn});
    });
    const lesson = {id,name,chapterId,model,diagram,diagramParts,short,position,
      function:short,structure:structureText.split(". ").map((s,i,arr)=>s.endsWith(".")?s:s+"."),
      howItWorks,example,keywords:parts.map(p=>p[0]),related:[],icon:chapterId==="c9"?"brain":chapterId==="c11"?"kidney":"overview",
      color:colors[0],selfCheck:questions.slice(0,3)};
    added.push(lesson);
    Q.sets.push({id,title:name,lessonId:id,chapterId,questions});
  });
  D.chapters = chapters.map((c,i)=>({id:c[0],title:"Chương "+(i+1)+" · "+c[1],goal:c[2],lessons:c[3]}));
  const membership = new Map(D.chapters.flatMap(c=>c.lessons.map(id=>[id,c.id])));
  D.lessons.push(...added);
  D.lessons.forEach(l => { if(membership.has(l.id)) l.chapterId=membership.get(l.id); });
  Q.sets.forEach(s => { if(membership.has(s.lessonId)) s.chapterId=membership.get(s.lessonId); });
  added.forEach(l => {
    const chapter=chapterMap.get(l.chapterId);
    l.related=chapter[3].filter(id=>id!==l.id);
  });
  const models = [
    ["skin","integumentary_system_1_uga.glb","Hệ da","da-cau-tao","4,2 MB",false,"🖐","Da bao phủ cơ thể. Dùng SVG trong bài để xem các lớp và phần phụ."],
    ["lymphatic","lymphatic_system_an_overview.glb","Hệ bạch huyết","bach-huyet-tong-quan","15,6 MB",false,"🟢","Mô hình tổng quan hệ bạch huyết. Xoay để quan sát sự phân bố các cấu trúc."],
    ["endocrine","endocrine_system.glb","Hệ nội tiết","noi-tiet-tong-quan","5,2 MB",false,"🧬","Mô hình các tuyến nội tiết. Lớp có tên Skeleton được ẩn khi hiển thị."],
    ["pancreas","pancreas.glb","Tuyến tụy","tieu-hoa-tuyen","9,8 MB",false,"🧬","Tụy có phần ngoại tiết tạo dịch tiêu hóa và phần nội tiết tiết hormone."],
    ["neurology","neurology.glb","Hệ thần kinh","than-kinh-nao","87,4 MB",true,"🧠","Mô hình hệ thần kinh toàn thân. Dùng sơ đồ bài học để xem từng cấu trúc."],
    ["splanchnology","splanchnology.glb","Nội tạng","tiet-nieu-duong-dan","49,9 MB",true,"🫁","Mô hình nội tạng toàn thân. Dùng sơ đồ bài học để theo dõi đường đi của dịch."]
  ].map(([key,file,name,lesson,size,heavy,icon,desc])=>({key,file,name,lesson,size,heavy,icon,desc,
    url:"assets/models/"+file,height:4.2,centerY:0,roughness:.62,visible:true,builtin:true,facts:[]}));
  const systems = [
    ["ho-hap","Hệ hô hấp","Respiratory","lungs","#38bdf8","Đường dẫn khí, phổi và trao đổi khí.","ho-hap-duong-dan"],
    ["than-kinh","Hệ thần kinh","Nervous","brain","#fbbf24","Não, tủy sống, dây ngoại biên và hệ tự chủ.","than-kinh-trung-uong"],
    ["tiet-nieu","Hệ tiết niệu","Urinary","kidney","#60a5fa","Thận, nephron và đường dẫn nước tiểu.","tiet-nieu-than"],
    ["da","Hệ da","Integumentary","body","#fb923c","Các lớp da, phần phụ và điều hòa nhiệt.","da-cau-tao"],
    ["bach-huyet","Hệ bạch huyết và miễn dịch","Lymphatic & immune","capillary","#34d399","Dẫn lưu dịch mô, cơ quan lympho và đáp ứng miễn dịch.","bach-huyet-tong-quan"],
    ["noi-tiet","Hệ nội tiết","Endocrine","spark","#c084fc","Các tuyến nội tiết, hormone và phản hồi âm.","noi-tiet-tong-quan"]
  ].map(([id,name,english,icon,color,desc,lesson])=>({id,name,english,icon,color,desc,status:"open",lessonRoute:"#/bai-hoc/"+lesson,builtin:true}));
  window.Curriculum = { added, models, systems, legacyChapters, chapterIds:chapters.map(c=>c[0]) };
})();
