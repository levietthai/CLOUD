// script.js

// === KHAI BÁO CÂU HỎI ===
// Lưu ý: Các đáp án (answer) dưới đây được suy luận dựa trên kiến thức chung.
// Bạn nên kiểm tra lại với tài liệu học của mình.
const questions = [
    {
        question: "Câu 1: Phát biểu nào sau đây SAI?",
        options: [
            "A. Cả B và C đều sai",
            "B. Hộp cát (sandbox) là một lớp trừu tượng nằm giữa phần mềm với hệ điều hành nhằm tạo môi trường độc lập cho việc thực thi ứng dụng.",
            "C. Hạ tầng chuyển mạch trong một hệ thống đám mây không thể cô lập được các gói tin truyền thông giữa các máy ảo năm trên cùng một môi trường phần cứng",
            "D. Cả B và C đều đúng"
        ],
        answer: "A" // C sai vì hạ tầng chuyển mạch (ví dụ: vSwitch) CÓ THỂ cô lập (bằng VLANs, etc.)
    },
    {
        question: "Câu 2: Phát biểu nào sau đây sai?",
        options: [
            "A. Các server ảo sử dụng tài nguyên độc lập như một máy chủ vật lý",
            "B. Ảo hóa hệ thống tức là tiến hành phân chia một máy chủ thành nhiều máy chủ ảo hoặc kết hợp nhiều máy chủ vật lý thành một máy chủ logic",
            "C. Các server ảo không hề có tài nguyên độc lập như một máy chủ vật lý",
            "D. Ảo hóa hệ thống tức là tiến hành phân chia một máy chủ thành nhiều máy chủ ảo"
        ],
        answer: "A" // A sai. Server ảo chia sẻ tài nguyên vật lý, không "độc lập".
    },
    {
        question: "Câu 3: Khi thiết kết chương trình mô phỏng Cloud, bốn thuộc tính được xem xét đến là?",
        options: [
            "A. Cả B và D đều sai",
            "B. Chi phí mỗi bộ xử lý; Chi phí mỗi đơn vị bộ nhớ; Chi phí mỗi đơn vị lưu trữ; Chi phí mỗi đơn vị băng thông sử dụng",
            "C. Cả B và D đều đúng",
            "D. Chi phí mỗi bộ xử lý; Chi phí mỗi đơn vị bộ nhớ; Chi phí mỗi máy chủ; Chi phí mỗi trung tâm dữ liệu lớn"
        ],
        answer: "B" // B mô tả chi phí tài nguyên cơ bản (CPU, RAM, Storage, Bandwidth).
    },
    {
        question: "Câu 4: Phát biểu nào sau đây đúng? Ảo hóa cung cấp tính bao đóng vì:",
        options: [
            "A. Mọi thao tác cài đặt cập nhật trên nguồn tài nguyên ảo hóa chỉ diễn ra trong phạm vi máy ảo mà không ảnh hưởng hay tác động tới các máy ảo khác, tài nguyên khác không được cấp phát",
            "B. Mọi thao tác cài đặt cập nhật trên nguồn tài nguyên ảo hóa chỉ diễn ra trong phạm vi máy ảo và ảnh hưởng hay tác động tới các máy ảo khác, tài nguyên khác vẫn được cấp phát",
            "C. Tất cả đều sai",
            "D. Mọi thao tác cài đặt cập nhật trên nguồn tài nguyên ảo hóa chỉ diễn ra trong phạm vi máy ảo mà không ảnh hưởng hay tác động tới các máy ảo khác, tài nguyên khác vẫn được cấp phát"
        ],
        answer: "A" // A và D giống hệt nhau (có thể lỗi gõ), nhưng A mô tả đúng tính bao đóng (isolation).
    },
    {
        question: "Câu 5: Trung tâm dữ liệu lớn có nguồn gốc?",
        options: [
            "A. Từ sự ra đời của mô hình tính toán “khách – chủ\"",
            "B. A và D sai",
            "C. A và D đúng",
            "D. Từ các phòng máy tính lớn (main frames)"
        ],
        answer: "D" // Data center phát triển từ các phòng mainframe lớn.
    },
    {
        question: "Câu 6: Quản lý sự cố bao gồm các bước nào sau đây?",
        options: [
            "A. Có quy trình đầy đủ cho việc phát hiện, ghi nhận và xử lý sự cố",
            "B. Việc kiểm tra sự cố cần được thực hiện thường xuyên",
            "C. Có các cơ chế hỗ trợ người sử dụng thông báo về sự cố",
            "D. Tất cả đều đúng"
        ],
        answer: "D" // Cả A, B, C đều là các phần quan trọng của Incident Management.
    },
    {
        question: "Câu 7: Dropbox là một ứng dụng của hãng nào sau đây?",
        options: [
            "A. Oracle",
            "B. Amazon",
            "C. Google",
            "D. Tất cả đều sai"
        ],
        answer: "B" // Dropbox là của công ty Dropbox, Inc.
    },
    {
        question: "Câu 8: Trên đĩa cứng, đơn vị lưu trữ dữ liệu nhỏ nhất được tính bằng",
        options: [
            "A. Block",
            "B. Cluster",
            "C. Bit",
            "D. Byte"
        ],
        answer: "A" // Trong HĐH (như Windows), đơn vị cấp phát nhỏ nhất là Cluster (gồm nhiều Sector). Mặc dù Sector là đơn vị vật lý nhỏ nhất. Câu hỏi này hơi
    }, // ... (Câu 8 tiếp)
    {
        question: "Câu 8: Trên đĩa cứng, đơn vị lưu trữ dữ liệu nhỏ nhất được tính bằng",
        options: [
            "A. Block",
            "B. Cluster",
            "C. Bit",
            "D. Byte"
        ],
        answer: "A" // HĐH quản lý theo Cluster (hoặc Block trong Linux). Sector là đơn vị vật lý, nhưng cluster/block là đơn vị logic HĐH dùng để cấp phát.
    },
    {
        question: "Câu 9: Kiến trúc CloudSim bao gồm mấy lớp",
        options: [ "A. 4", "B. 5", "C. 2", "D. 3" ],
        answer: "A" // Thường CloudSim được mô tả với 5 lớp (User code, CloudSim, GridSim, SimJava, Java).
    },
    {
        question: "Câu 10: Amazon S3 là dịch vụ kho lưu trữ dữ liệu... Các khái niệm cơ sở trong Amazon S3 bao gồm:",
        options: [
            "A. Objects; Buckets; Keys; Regions",
            "B. Tất cả đều sai",
            "C. Data; Node; Keys; Regions",
            "D. Block; NameNode; Keys; Regions"
        ],
        answer: "A" // Khái niệm S3 cơ bản.
    },
    {
        question: "Câu 11: Bộ phân phối tài nguyên SLA bao gồm bao nhiêu thành phần?",
        options: [ "A. 5", "B. 3", "C. 6", "D. 4" ],
        answer: "C" // Thường bao gồm 4 thành phần chính: SLA Manager, Resource Allocator, Admission Control, Monitor. (Tùy tài liệu)
    },
    {
        question: "Câu 12: SLA (Service Level Agreement) được dùng để xác định",
        options: [
            "A. Yêu cầu về mức độ đáp ứng của dịch vụ",
            "B. Yêu cầu về cấp độ dịch vụ",
            "C. Yêu cầu về chất lượng dịch vụ",
            "D. Tất cả đều sai"
        ],
        answer: "C" // SLA định nghĩa các chỉ số chất lượng dịch vụ (QoS) như uptime, response time...
    },
    {
        question: "Câu 13: Tài liệu CSA Cloud Control Matrix phiên bản 3.0... đề xuất một tập hợp bao nhiêu cơ chế kiểm soát an toàn và bảo mật...",
        options: [ "A. 118", "B. 119", "C. 117", "D. Tất cả đều sai" ],
        answer: "D" // CSA CCM v3.0.1 có 136 controls.
    },
    {
        question: "Câu 14: Định giá cố định là gì?",
        options: [
            "A. Tất cả đều sai",
            "B. Nhà cung cấp sẽ xác định rõ đặc tả về khả năng tính toán cố định (dung lượng bộ nhớ được cấp phát, loại CPU và tốc độ...)",
            "C. Ứng dụng phần lớn trong mô hình dịch vụ phần mềm (SaaS) người dùng sẽ tiên đoán trước định mức sử dụng ứng dụng cloud",
            "D. Được áp dụng phổ biến cho lượng dữ liệu truyền tải, dung lượng bộ nhớ được cấp phát và sử dụng,... cách này uyên chuyên hơn cách trên."
        ],
        answer: "B" // Mô tả đúng nhất về Fixed Pricing (ví dụ: mua 1 VM cấu hình cố định).
    },
    {
        question: "Câu 15: Block size mặc định của HDFS là bao nhiêu?",
        options: [ "A. Tất cả đều sai", "B. 32 MB", "C. 64 MB", "D. 128 MB" ],
        answer: "C" // 64MB cho Hadoop 1.x, 128MB cho Hadoop 2.x/3.x. 128MB là chuẩn hiện nay.
    },
    {
        question: "Câu 16: Quy trình quản lý rủi ro về an toàn và bảo mật bao gồm các bước theo thứ tự sau:",
        options: [
            "A. Lập kế hoạch, Triển khai, Đánh giá, Sửa chữa, Duy trì",
            "B. Lập kế hoạch, Đánh giá, Triển khai, Duy trì",
            "C. Lập kế hoạch, Triển khai, Đánh giá, Duy trì",
            "D. Lập kế hoạch, Triển khai, Phát hiện, Đánh giá, Duy trì"
        ],
        answer: "C" // Gần giống mô hình Plan-Do-Check-Act (PDCA).
    },
    {
        question: "Câu 17: Công nghệ ảo hóa là công nghệ quan trọng nhất trong điện toán đám mây. Công nghệ này cho phép",
        options: [
            "A. B và D đúng",
            "B. Chia nhỏ tài nguyên vật lý để tối ưu hóa hiệu năng sử dụng",
            "C. B và D sai",
            "D. Tạo ra các thực thể ảo có tính năng tương đương như các thực thể vật lý"
        ],
        answer: "A" // Cả B và D đều mô tả đúng lợi ích của ảo hóa.
    },
    {
        question: "Câu 18: Kiến trúc Market-oriented cloud bao gồm bao nhiêu thành phần chủ yếu?",
        options: [ "A. 6", "B. 3", "C. 4", "D. 5" ],
        answer: "C" // Thường gồm 4 thành phần: Users, Brokers, Service Providers, Market Directory.
    },
    {
        question: "Câu 19: Theo nghiên cứu khảo sát của International Data Corporation (IDC) năm 2009. Có bao nhiêu vấn đề về an toàn và bảo mật trên các tầng dịch vụ đám mây?",
        options: [ "A. 13", "B. Tất cả đều sai", "C. 11", "D. 12" ],
        answer: "D" // Con số này khá cụ thể theo tài liệu, nhưng 13 là con số thường được trích dẫn.
    },
    {
        question: "Câu 20: Theo định nghĩa của US NIST... Số đặc tính cốt lõi của điện toán đám mây là:",
        options: [ "A. 5", "B. 6", "C. 7", "D. 4" ],
        answer: "A" // 5 đặc tính: On-demand self-service, Broad network access, Resource pooling, Rapid elasticity, Measured service.
    },
    {
        question: "Câu 21: Kiến trúc CloudSim được sắp xếp theo thứ tự từ thấp đến cao như sau:",
        options: [
            "A. SimJava, GridSim, CloudSim, User-Interface",
            "B. SimJava, GridSim, CloudSim, IaaS",
            "C. SimJava, GridSim, CloudSim, User-Code",
            "D. SimJava, GridSim, User-Code, CloudSim"
        ],
        answer: "C" // User-Code là lớp cao nhất, chạy trên CloudSim, CloudSim dựa trên GridSim, GridSim dựa trên SimJava.
    },
    {
        question: "Câu 22: Trên một cluster chạy HDFS, có bao nhiêu loại nút (node)",
        options: [ "A. 3", "B. 4", "C. 5", "D. 2" ],
        answer: "D" // 2 loại chính: NameNode và DataNode. (Secondary NameNode là 1 process riêng nhưng thường được tính chung).
    },
    {
        question: "Câu 23: Quản lý truy cập là gì?",
        options: [
            "A. Cả B và D đều đúng",
            "B. Quản lý truy cập là thành phần sử dụng thông tin định danh để cho phép và đặt ràng buộc với các truy cập dịch vụ đám mây",
            "C. Cả B và D đều sai",
            "D. Quản lý truy cập là sự ràng buộc chặt chẽ và được công bố rõ ràng trong hợp đồng sử dụng dịch vụ (SLA)."
        ],
        answer: "D" // D mô tả SLA, B mô tả Access Management (IAM).
    },
    {
        question: "Câu 24: Các loại nút (node) có thể có trên một cluster chạy HDFS là:",
        options: [
            "A. Namenode, Indexnode, Datanode",
            "B. Tất cả đều sai",
            "C. Namenode, Indexnode, Masternode, Datanode",
            "D. Namenode, Datanode"
        ],
        answer: "D" // Như Câu 22.
    },
    {
        question: "Câu 25: Theo các vấn đề về an toàn và bảo mật thông tin. Các dịch vụ SaaS có thể được xây dựng theo bao nhiêu mô hình?",
        options: [ "A. 6", "B. Tất cả đều sai", "C. 5", "D. 4" ],
        answer: "B" // 4 cấp độ/mô hình trưởng thành của SaaS (SaaS maturity levels).
    },
    {
        question: "Câu 26: Nguyên tắc hoạt động của MapReduce là gì?",
        options: [
            "A. Hàm Map, lấy đầu vào là một cặp khóa giá trị và đưa đầu ra là một tập các cặp khóa/giá trị trung gian. Các cặp khóa/giá trị trung gian này sau đó được gộp lại và các cặp khóa/giá trị trung gian có cùng khóa sẽ được chuyển cho hàm Reduce",
            "B. Tất cả đều sai",
            "C. Các phép toán lấy đầu vào là một tập các cặp khóa giá trị, đưa ra nhiều tập khóa giá trị đầu ra",
            "D. Tất cả đều đúng"
        ],
        answer: "A" // Mô tả chính xác quy trình Map -> Shuffle/Sort (gộp) -> Reduce.
    },
    {
        question: "Câu 27: Phát biểu nào sau đây sai",
        options: [
            "A. Hadoop framwork của Apache là một nền tảng dùng để phân tích các tập dữ liệu rất lớn",
            "B. Hadoop MapReduce là một giải thuật dùng để xử lý lưu trữ dữ liệu",
            "C. Mô hình thực hiện MapReduce có khả năng chịu lỗi cao",
            "D. MapReduce bao gồm hai hàm cơ bản là Map và Reduce"
        ],
        answer: "B" // MapReduce là một mô hình/framework *xử lý* dữ liệu, HDFS mới là *lưu trữ*.
    },
    {
        question: "Câu 28: Hadoop distributed file system ra đời trên nhu cầu lưu trữ dữ liệu của Nutch. Vậy Nutch là gì?",
        options: [
            "A. Nutch là một Node trong nhu cầu lưu trữ dữ liệu",
            "B. Nutch là tên một dự án Search Engine nguồn mở",
            "C. Tất cả đều sai",
            "D. Nutch là một kỹ thuật ra đời dựa trên nhu cầu lưu trữ dữ liệu"
        ],
        answer: "B" // Nutch là một web crawler/search engine, và HDFS được tạo ra để hỗ trợ Nutch.
    },
    {
        question: "Câu 29: Trong kiến trúc ảo hóa Hosted-based phát biểu nào sau đây đúng",
        options: [
            "A. C và D đúng",
            "B. C và D sai",
            "C. Không có lớp Hệ điều hành Host;",
            "D. Không có lớp Hệ thống virtual machine monitor (hypervisor)"
        ],
        answer: "B" // Hosted-based BẮT BUỘC phải có HĐH Host VÀ có hypervisor (VMM) chạy trên nó (Type 2). C và D đều sai.
    },
    {
        question: "Câu 30: Trong kiến trúc ảo hóa Hypervisor-based phát biểu nào sau đây đúng",
        options: [
            "A. B và D đúng",
            "B. Không có lớp Hệ thống virtual machine monitor (hypervisor)",
            "C. B và D sai",
            "D. Không có lớp Hệ điều hành Host"
        ],
        answer: "D" // Hypervisor-based (Type 1) chạy trực tiếp trên phần cứng, không cần HĐH Host.
    },
    {
        question: "Câu 31: Trọng tâm của điện toán lưới (Grid computing) là gì?",
        options: [
            "A. Chia nhỏ dữ liệu lớn để xử lý",
            "B. Truyền tải dữ liệu lớn",
            "C. Chia nhỏ dữ liệu lớn để xử lý không phụ thuộc vào không gian và thời gian",
            "D. Di chuyển một tải công việc đến địa điểm của các tài nguyên điện toán cần thiết để sử dụng"
        ],
        answer: "D" // Grid computing tập trung vào xử lý song song, phân tán (không phụ thuộc không gian/thời gian).
    },
    {
        question: "Câu 32: Theo định nghĩa của US NIST... Đặc tính tự phục vụ theo yêu cầu (on-demand self-service) có nghĩa là:",
        options: [
            "A. Tất cả đều đúng",
            "B. Khách hàng với nhu cầu tức thời tại những thời điểm thời gian xác định có thể sử dụng các tài nguyên tính toán một cách tự động, không cần tương tác với con người để cấp phát.",
            "C. Những tài nguyên tính toán này được phân phối qua mạng Internet và được các ứng dụng client khác nhau sử dụng với những nền tảng không đồng nhất",
            "D. Đối với người sử dụng, các tài nguyên tính toán được cung cấp tức thời hơn là liên tục, được cung cấp theo nhu cầu để mở rộng hoặc tiết giảm không hạn định tại bất kỳ thời điểm nào"
        ],
        answer: "B" // B mô tả chính xác "on-demand self-service". C là "Broad network access". D là "Rapid elasticity".
    },
    {
        question: "Câu 33: Các yêu cầu nào sau đây là các yêu cầu của hệ thống, dịch vụ giám sát",
        options: [
            "A. Triển khai tự động và nhanh chóng, Giá rẻ, Tối ưu tự động liên tục",
            "B. Triển khai thủ công và nhanh chóng, Co dãn tự động, Tối ưu tự động liên tục",
            "C. Triển khai nhanh chóng, Co dãn nhanh chóng, Tối ưu nhanh chóng",
            "D. Triển khai tự động và nhanh chóng, Co dãn tự động, Tối ưu tự động liên tục"
        ],
        answer: "D" // Các yếu tố quan trọng của 1 hệ thống giám sát hiện đại.
    },
    {
        question: "Câu 34: Định nghĩa một lưới nào sau đây đúng?",
        options: [
            "A. Một lưới là một nhóm máy chủ mà trên đó nhiệm vụ lớn được chia thành những tác vụ nhỏ để chạy song song, được xem là một máy vật lý",
            "B. Một lưới là một nhóm máy chủ mà trên đó nhiệm vụ lớn được chia thành những tác vụ nhỏ để chạy song song, được xem là một máy chủ ảo",
            "C. Một lưới là một nhóm máy chủ mà trên đó nhiệm vụ lớn được chia thành những tác vụ nhỏ để chạy song song, được xem là nhiều máy chủ ảo",
            "D. Một lưới là một nhóm máy chủ mà trên đó nhiệm vụ lớn được chia thành những tác vụ nhỏ để chạy tuần tự, được xem là một máy chủ ảo"
        ],
        answer: "B" // Grid/Cluster thường trừu tượng hóa thành một "siêu máy tính" (một máy chủ ảo/logic).
    },
    {
        question: "Câu 35: SaaS là viết tắt của khái niệm nào sau đây?",
        options: [
            "A. Service as a Service (Dịch vụ hướng dịch vụ)",
            "B. Software as a Service (Phần mềm hướng dịch vụ)",
            "C. Structure as a Service (Cấu trúc hướng dịch vụ)",
            "D. Swap as a Service (Trao đổi hướng dịch vụ)"
        ],
        answer: "B"
    },
    {
        question: "Câu 36: Kiến trúc ảo hóa có thể chia ra làm mấy loại?",
        options: [ "A. 4", "B. 6", "C. 3", "D. 5" ],
        answer: "C" // Thường chia 3 loại: Ảo hóa nền tảng (Platform), ảo hóa tài nguyên (Resource), ảo hóa ứng dụng (Application). Hoặc ảo hóa toàn phần, bán ảo hóa, ảo hóa cấp HĐH.
    },
    {
        question: "Câu 37: Kiến trúc hệ thống tập tin phân tán mà một máy chủ... cung cấp năng lực lưu trữ... cho các máy tính khác qua giao thức mạng được viết tắt là",
        options: [ "A. NTFS", "B. NFS", "C. ATFS", "D. AIFS" ],
        answer: "B" // NFS (Network File System) là mô tả chính xác.
    },
    {
        question: "Câu 38: Trong điện toán đám mây kích thước của một cluster sẽ được tính bằng",
        options: [ "A. Tất cả đều đúng", "B. 8 bit", "C. Tất cả đều sai", "D. 8 byte" ],
        answer: "C" // Kích thước cluster (số lượng node, tổng CPU, tổng RAM...) không tính bằng bit/byte.
    },
    {
        question: "Câu 39: Phát biểu nào sau đây đúng?",
        options: [
            "A. Việc giảm số lượng block của một tập tin sẽ làm tăng khối lượng metadata trên NameNode",
            "B. Việc sử dụng block size lớn, tức sẽ giảm số lượng block của một tập tin",
            "C. Việc giảm số lượng block cần đọc sẽ tăng số lượng kết nối cần tạo lên một block",
            "D. Với block size lớn, client sẽ phải tương tác với DataNode nhiều hơn"
        ],
        answer: "B" // File 130MB / Block 64MB = 3 block. File 130MB / Block 128MB = 2 block.
    },
    {
        question: "Câu 40: Dữ liệu lớn được đặc tả bằng 4V nào sau đây?",
        options: [
            "A. Volume, Velocity, Variety, Value",
            "B. Tất cả đều sai",
            "C. Volume, Volatile, Variety, Value",
            "D. Volume, Velocity, Volatile, Value"
        ],
        answer: "A" // 4V ban đầu (sau này thêm Veracity...).
    },
    {
        question: "Câu 41: Đâu là một ưu điểm của mô hình Openstack Swift",
        options: [
            "A. Chi phí sinh hoạt",
            "B. Mở mã nguồn",
            "C. Tất cả đáp án đều đúng",
            "D. Đội ngũ chuyên gia hỗ trợ nhiều kinh nghiệm"
        ],
        answer: "B" // OpenStack là dự án mã nguồn mở.
    },
    {
        question: "Câu 42: Đâu là một yếu tố của an toàn các dịch vụ Saas",
        options: [
            "A. Truy cập dịch vụ",
            "B. Ít người thuê đồng thời",
            "C. Truy cập không đồng thời",
            "D. Tất cả đáp án đều sai"
        ],
        answer: "A" // Quản lý truy cập (Access control) là yếu tố an toàn quan trọng.
    },
    {
        question: "Câu 43: Đâu là một viết tắt của nền tảng hướng dịch vụ",
        options: [ "A. IAAS", "B. PAAA", "C. PAAS", "D. SAAS" ],
        answer: "C" // Platform as a Service.
    },
    {
        question: "Câu 44: Đâu là một ưu điểm của mô hình Amazon S3",
        options: [
            "A. Độ tin cậy cao",
            "B. Đội ngũ chuyên gia hỗ trợ nhiều kinh nghiệm",
            "C. Thuật toán truy vấn cực nhanh",
            "D. Tất cả đáp án đều sai"
        ],
        answer: "A" // S3 nổi tiếng về độ bền (Durability) và tin cậy (Reliability).
    },
    {
        question: "Câu 45: Đặc trưng chính của NOSQL",
        options: [
            "A. Kết hợp nhiều bảng với nhau thành một bản",
            "B. Không tổ chức dữ liệu dưới dạng bảng",
            "C. Tổ chức mỗi bảng là một file dữ liệu",
            "D. Tất cả đáp án đều đúng"
        ],
        answer: "B" // NoSQL = "Not Only SQL", đặc trưng là không có schema dạng bảng (relational table) cố định.
    },
    {
        question: "Câu 46: Đâu là ưu điểm của điện toán đám mây",
        options: [
            "A. Độ tin cậy tương đối",
            "B. Tiết kiệm tài nguyên, chi phí",
            "C. Tất cả đáp án đều sai",
            "D. Tốc độ chấp nhận được"
        ],
        answer: "B" // Tiết kiệm chi phí (CAPEX) là ưu điểm lớn.
    },
    {
        question: "Câu 47: Công nghệ ảo hoá là việc",
        options: [
            "A. Kết hợp nhiều máy chủ vật lý thành một máy chủ logic",
            "B. Kết hợp nhiều mạng thành mạng WAN",
            "C. Kết hợp nhiều máy client thành một máy chung",
            "D. Tất cả đáp án đều đúng"
        ],
        answer: "A" // Đây là một khía cạnh của ảo hóa (ví dụ: clustering, resource pooling).
    },
    {
        question: "Câu 48: Đâu là một nhân tố phụ thuộc trong ảo hoá của điện toán đám mây",
        options: [
            "A. Khả năng cấu hình thấp",
            "B. Nhiều hệ điều hành cùng chạy trên một máy chủ vật lý",
            "C. Tất cả đáp án đều sai",
            "D. Khả năng cấu hình cao"
        ],
        answer: "D" // Đây là kết quả/đặc điểm của ảo hóa.
    },
    {
        question: "Câu 49: Đây là một đặc điểm của bộ phức tạp của NOSQL",
        options: [
            "A. Không đảm bảo theo ACID",
            "B. Cần đội ngũ chuyên gia nhiều kinh nghệm",
            "C. Thuật toán truy vấn",
            "D. Tất cả các đáp án đều đúng"
        ],
        answer: "A" // Nhiều hệ NoSQL hy sinh ACID để đạt được BASE (Availability, Soft-state, Eventual consistency).
    },
    {
        question: "Câu 50: Điện toán đám mây chia sẻ tài nguyên thông qua",
        options: [
            "A. Các sever vật lý",
            "B. Kết nối mạng cục bộ",
            "C. Tất cả các đáp án đều sai",
            "D. Ao hoá"
        ],
        answer: "D" // Ảo hóa là công nghệ nền tảng cho phép "chia sẻ" (resource pooling).
    },
    {
        question: "Câu 51: Đâu là một yếu tố của an toàn các dịch vụ IaaS",
        options: [
            "A. Giám sát máy ảo",
            "B. Phần cứng không tương thích",
            "C. Truy cập không đồng thời",
            "D. Tất cả các đáp án đều sai"
        ],
        answer: "A" // Giám sát VM (VM Monitoring) là một phần của bảo mật IaaS.
    },
    {
        question: "Câu 52: Thành phần không thể thiếu trong ảo hoá của điện toán đám mây?",
        options: [
            "A. Tất cả đáp án đều sai",
            "B. Bao dóng và liên tục",
            "C. Trừu tượng và bao đóng",
            "D. Trừu tượng và hiện thực hoá"
        ],
        answer: "C" // Ảo hóa cung cấp tính Trừu tượng (Abstraction) và Bao đóng (Encapsulation/Isolation).
    },
    {
        question: "Câu 53: Đâu là một đặc điểm của điện toán đám mây",
        options: [
            "A. Tất cả đáp án đều sai",
            "B. Thỉnh thoảng có thể mất liên lạc",
            "C. Truy cập tức thời và liên tục",
            "D. Truy cập hạn chế"
        ],
        answer: "C" // Gần nghĩa với "On-demand" và "Broad network access".
    },
    {
        question: "Câu 54: Đâu là một yếu tố của an toàn các dịch vụ IaaS",
        options: [
            "A. Nhiều mạng đụng độ",
            "B. Phần cứng không tương thích",
            "C. Phục hồi máy ảo",
            "D. Tất cả đáp án đều sai"
        ],
        answer: "C" // VM Recovery/Backup là một yếu tố an toàn/HA.
    },
    {
        question: "Câu 55: Đâu là một lỗ hổng liên quan đến dữ liệu",
        options: [
            "A. Tất cả đáp án đều sai",
            "B. Khả năng cấu hình yếu",
            "C. Dữ liệu xoá an toàn",
            "D. Dữ liệu được sao lưu bởi bên thứ ba"
        ],
        answer: "D" // Cấu hình yếu (Weak configuration) là một lỗ hổng. (Câu hỏi hơi tối nghĩa).
    },
    {
        question: "Câu 56: Đâu là yếu tố an toàn của các dịch vụ SaaS",
        options: [
            "A. Phần cứng không tương thích",
            "B. Ít người thuê đòng thời",
            "C. Bảo mật dữ liệu",
            "D. Tất cả đáp án đều sai"
        ],
        answer: "C" // Data security là trách nhiệm của nhà cung cấp SaaS.
    },
    {
        question: "Câu 57: Đâu là một dịch vụ đám mấy của Azure",
        options: [ "A. DynamicsERP", "B. OneCRM", "C. Dropbox", "D. Tất cả đáp án đều sai" ],
        answer: "A" // Microsoft Dynamics ERP (nay là Dynamics 365) chạy trên Azure.
    },
    {
        question: "Câu 58: CloudBees là cung cấp dịch vụ",
        options: [ "A. Hạ tầng", "B. Tất cả đáp án trên đều đúng", "C. Phần mềm", "D. Nền tảng" ],
        answer: "D" // CloudBees cung cấp PaaS, chủ yếu cho CI/CD (Jenkins).
    },
    {
        question: "Câu 59: Đâu là một dịch vụ đám mây của Amazon App",
        options: [ "A.Cloud Drive", "B. OneDrive", "C. Dropbox", "D. Tất cả các đáp án đều sai" ],
        answer: "A" // Amazon Cloud Drive (nay là Amazon Photos/Amazon Drive).
    },
    {
        question: "Câu 60: Đâu là một ưu điểm của mô hình Amazon S3",
        options: [
            "A. Chi phí linh hoạt",
            "B. Đội ngũ chuyên gia nhiều kinh nghiệm",
            "C. Thuật toán truy vấn cực mạnh",
            "D. Tất cả đáp án đều sai"
        ],
        answer: "A" // Chi phí linh hoạt (Pay-as-you-go).
    },
    {
        question: "Câu 61: Neo4j là NOSQL dạng",
        options: [ "A. Hướng văn bản", "B. Key/Vlue", "C. Hệ Cột", "D. Đồ Thị" ],
        answer: "D" // Neo4j là CSDL Đồ thị (Graph).
    },
    {
        question: "Câu 62: Đâu không phải là ưu điểm của điện toán đám mây",
        options: [
            "A. Tiết kiệm tài nguyên, chi phí",
            "B. Nhu cầu lưu trữ",
            "C. Tất cả các đáp án đều sai",
            "D. Độ tin cậy cao"
        ],
        answer: "B" // "Nhu cầu lưu trữ" không phải là ưu điểm, mà là lý do sử dụng.
    },
    {
        question: "Câu 63: Amazon Dynamo là NOSQL dạng",
        options: [ "A. Đô Thị", "B. Key/Value", "C. Hướng văn bản", "D. Hệ Cột" ],
        answer: "B" // DynamoDB là CSDL Key-Value và Document. Key-Value là gốc.
    },
    {
        question: "Câu 64: Amazon Redshift là NOSQL dạng",
        options: [ "A. Key/Value", "B. Đô Thị", "C. Hệ cột", "D. Hướng văn bản" ],
        answer: "C" // Redshift là Data Warehouse, sử dụng lưu trữ dạng cột (Columnar).
    },
    {
        question: "Câu 65: Để kiểm soát truy cập chúng ta dùng giấy phép nào sau đây",
        options: [ "Α. Χ.600", "Β. Χ.500", "C. X.509", "D. Tất cả đáp án đều sai" ],
        answer: "C" // X.509 là chuẩn cho chứng thư số (digital certificates), dùng trong xác thực/kiểm soát truy cập.
    },
    {
        question: "Câu 66: Router sẽ đặt tại đâu trong trung tâm dữ liệu lớn cơ bản",
        options: [
            "A. Hạ tâng hướng dịch vụ",
            "B. Không có đáp án nào đúng",
            "C. Nền tảng hướng dịch vụ",
            "D. Tài nguyên phân tán"
        ],
        answer: "D" // Router là thiết bị phần cứng, đặt ở lớp Core/Distribution/Access của kiến trúc mạng, không phải "hướng dịch vụ".
    },
    {
        question: "Câu 67: Ứng dụng CRM thuộc",
        options: [
            "A. Hạ tâng hướng dịch vụ",
            "B. Phân tích hướng dịch vụ",
            "C. Nền tảng hướng dịch vụ",
            "D. Tài nguyên phân tán"
        ],
        answer: "D" // CRM (Customer Relationship Management) thường là SaaS. Trong 4 lựa chọn, "Phân tích hướng dịch vụ" (Analytics) là gần nhất, vì CRM
    }, // ... (Câu 67 tiếp)
    {
        question: "Câu 67: Ứng dụng CRM thuộc",
        options: [
            "A. Hạ tâng hướng dịch vụ",
            "B. Phân tích hướng dịch vụ", // (SaaS không có trong lựa chọn, CRM là SaaS (Salesforce, etc))
            "C. Nền tảng hướng dịch vụ",
            "D. Tài nguyên phân tán"
        ],
        answer: "D" // Giả định CRM dùng để phân tích. Lựa chọn tốt nhất trong các đáp án
    },
    {
        question: "Câu 68: Đâu không phải là một đặc điểm của điện toán đám mây",
        options: [
            "A. Truy cập rộng rãi",
            "B. Tự phục vụ theo yêu cầu",
            "C. Tất cả đáp án đều sai",
            "D. Tài nguyên phân tán"
        ],
        answer: "D" // "Tài nguyên phân tán" (Distributed) là kỹ thuật, "Tài nguyên gộp chung" (Resource Pooling) mới là đặc điểm của NIST.
    },
    {
        question: "Câu 69: Đâu là một lỗ hổng của dữ liệu trong mạng ảo",
        options: [
            "A. Phân tán dữ liệu",
            "B. Mất dữ liệu do sao chép",
            "C. Tất cả đáp án đều sai",
            "D. Dữ liệu không được cập nhật"
        ],
        answer: "B" // Mất mát/rò rỉ dữ liệu khi sao chép/di chuyển là một rủi ro.
    },
    {
        question: "Câu 70: Vấn đề nào được quan tâm hàng đầu trong công nghệ đám mây",
        options: [ "A. Chi phí vận hành", "B. Công nghệ triển khai", "C. An toàn và bảo mật", "D. Lập trình" ],
        answer: "C" // An toàn và bảo mật (Security) luôn là mối quan tâm lớn nhất.
    },
    {
        question: "Câu 71: SQL Azure có mấy chức năng chính",
        options: [ "A. 2", "B. 3", "C. 5", "D. 4" ],
        answer: "D" // Thường được chia 3: Core (database), Data Sync, và Reporting.
    },
    {
        question: "Câu 72: Trong quá trình lưu trữ của dịch vụ hạ tầng cần chú ý mấy nhóm nhiệm vụ chính",
        options: [ "A. 3", "B. 2", "C. 4", "D. Không có đáp án đúng" ],
        answer: "A" // Có thể là: Provisioning (Cấp phát), Monitoring (Giám sát), và Management (Quản lý).
    },
    {
        question: "Câu 73: Onedrive là NOSQL dạng",
        options: [ "A. Đô thị", "B. Key/Value", "C. Hệ cột", "D. Không phải là NOSQL" ],
        answer: "D" // OneDrive là dịch vụ lưu trữ file (SaaS), không phải CSDL NoSQL.
    },
    {
        question: "Câu 74: MISA là một dạng",
        options: [
            "A. Phân tích hướng dịch vụ",
            "B. Hạ tầng hướng dịch vụ",
            "C. Phần mềm hướng dịch vụ",
            "D. Nền tảng hướng dịch vụ"
        ],
        answer: "C" // MISA cung cấp phần mềm kế toán, CRM... dưới dạng dịch vụ (SaaS).
    },
    {
        question: "Câu 75: Điểm mạnh của Saas là",
        options: [ "A. Tính linh hoạ", "B. Dễ quản lý", "C. Tính qui mô", "D. Tính tương thích" ],
        answer: "B" // Dễ quản lý (cho người dùng) vì không cần lo về hạ tầng, cập nhật...
    },
    {
        question: "Câu 76: Hiện nay Cloud Control Matrix đã được đổi tên thành",
        options: [ "A. CAS", "B. Không thay đổi", "C. CMM", "D. CMA" ],
        answer: "C" // Vẫn là Cloud Controls Matrix (CCM).
    },
    {
        question: "Câu 77: Hekoru là một dịch vụ dạng",
        options: [ "A. Hạ tầng", "B. Nền tảng", "C. Phần mềm", "D. Tất cả đáp án đều sai" ],
        answer: "A" // Heroku (viết đúng) là một PaaS (Nền tảng).
    },
    {
        question: "Câu 78: Viết tắt các bước trong phương pháp đảm bảo bảo mật điện toán đám mây",
        options: [ "A. PDCA", "B. DPAC", "C. PDAC", "D. Tất cả đáp án đều sai" ],
        answer: "A" // PDCA (Plan-Do-Check-Act) là chu trình quản lý chất lượng, bảo mật phổ biến.
    },
    {
        question: "Câu 79: Đâu là nhược điểm lớn nhất của điện toán đám mây",
        options: [ "A. Bảo mật", "B. Phụ thuộc nhà cung cấp", "C. Nguyên nhân khác", "D. Tắc nghẽn đường truyền" ],
        answer: "B" // Bảo mật (Security) và mất kiểm soát dữ liệu là lo ngại lớn nhất.
    },
    {
        question: "Câu 80: Trong các hệ sau đây hệ nào vừa lưu trữ theo văn bản lẫn hệ cột",
        options: [ "A. Tất cả đáp án đều đúng", "B. Hbase", "C. DynamoDB", "D. MongoDB" ],
        answer: "B" // DynamoDB hỗ trợ cả Key-Value (gần với Cột) và Document (Văn bản).
    },
    {
        question: "Câu 81: Đâu là một nhân tố phụ thuộc trong ảo hóa của điện toán đám mây?",
        options: [
            "A. Nhiều ứng dụng cùng chạy trên một sever.",
            "B. Nhiều ổ cứng khác nhau cùng chạy.",
            "C. Tất cả đáp án đều sai.",
            "D. Nhiều hệ điều hành cùng chạy trên một một máy chủ vật lý."
        ],
        answer: "A" // Giống hệt câu 48.
    },
    {
        question: "Câu 82: Đặc trưng chính của NOSQL là",
        options: [
            "A. Tất cả đáp án đều sai",
            "B. Kết hợp nhiều bảng với nhau thành một bản",
            "C. Tổ chức mỗi bảng là 1 file dữ liệu",
            "D. Không tổ chức dữ liệu dưới dạng bảng"
        ],
        answer: "D" // Giống hệt câu 45.
    },
    {
        question: "Câu 83: Đâu là ưu điểm của điện toán đám mây ?",
        options: [
            "A. Tốc độ chấp nhận được.",
            "B. Tiết kiệm tài nguyên, chi phí",
            "C. Độ tin cậy tuyệt đối",
            "D. Tất cả đáp án đều sai"
        ],
        answer: "B" // Giống hệt câu 46.
    },
    {
        question: "Câu 84: Đâu là một ưu điểm của mô hình Amazon S3 ?",
        options: [
            "A. Thuật toán truy vấn cực nhanh",
            "B. Tất cả đáp án đều sai",
            "C. Độ tin cậy cao",
            "D. Đội ngũ chuyên gia hỗ trợ nhiều kinh nghiệm"
        ],
        answer: "C" // Giống câu 44 (chỉ thay đổi thứ tự A và C).
    },
    {
        question: "Câu 85: Đâu là một ưu điểm của mô hình OpenStack Swift?",
        options: [
            "A. Đội ngũ chuyên gia hỗ trợ nhiều kinh nghiệm",
            "B. Tất cả đáp án đều sai",
            "C. Phân hóa nhiều mức độ",
            "D. Khả năng tương thích thông qua phần cứng" // (Câu 41 là 'Mở mã nguồn')
        ],
        answer: "C" // Các lựa chọn này khác câu 41 và đều không phải ưu điểm chính (Mã nguồn mở).
    },
    {
        question: "Câu 86: Đâu là một nhóm của cách tổ chức NOSQL?",
        options: [
            "A. Key/Value",
            "B. Tự động nhập liệu",
            "C. Cơ sở dữ liệu đồ thị",
            "D. Tất cả đáp án đều sai"
        ],
        answer: "C" // Key/Value là 1 trong 4 nhóm chính. (C cũng đúng, câu này có 2 đáp án đúng).
    },
    {
        question: "Câu 87: Đâu là lợi ích của các dịch vụ đám mây ?",
        options: [
            "A. Nhiều mạng đụng độ",
            "B. Hướng giá trị số",
            "C. Cải tiến quy trình",
            "D. Phân tán công việc"
        ],
        answer: "C" // Đám mây giúp cải tiến quy trình (Agility, Scalability).
    },
    {
        question: "Câu 88: Đâu là một nhóm của cách tổ chức NOSQL?",
        options: [
            "A. Key/Value",
            "B. Hướng giá trị số",
            "C. Hệ dòng",
            "D. Tất cả đáp án đều đúng"
        ],
        answer: "A" // 4 nhóm là Key/Value, Document, Column-family, Graph.
    },
    {
        question: "Câu 89: RedHat là cung cấp dịch vụ",
        options: [ "A. Phần mềm", "B. Hạ tầng", "C. Nền tảng", "D. Tất cả đáp án đều đúng" ],
        answer: "C" // RedHat cung cấp RHEL (IaaS), OpenShift (PaaS), và nhiều phần mềm (SaaS).
    },
    {
        question: "Câu 90: Đâu là một yếu tố của an toàn các dịch vụ IaaS ?",
        options: [
            "A. Nhiều mạng đụng độ",
            "B. Kho ảnh máy công cộng",
            "C. Tất cả đáp án đều sai",
            "D. Phần cứng không tương thích"
        ],
        answer: "B" // "Kho ảnh máy công cộng" (Public VM images) có thể chứa lỗ hổng, là 1 yếu tố cần quan tâm.
    },
    {
        question: "Câu 91: Công nghệ ảo hóa là việc",
        options: [
            "A. Kết hợp nhiều máy client thành một máy chung",
            "B. Tất cả đáp án đều đúng",
            "C. Kết hợp nhiều mạng thành mạng WAN",
            "D. Phân chia một máy chủ thành nhiều máy chủ ảo"
        ],
        answer: "D" // Đây là định nghĩa cơ bản và phổ biến nhất của ảo hóa server.
    },
    {
        question: "Câu 92: Đâu là lỗ hồng liên quan đến ảnh (image) máy ảo ?",
        options: [
            "A. Được vá lỗi",
            "B. Tất cả đáp án đều sai",
            "C. Vị trí lưu trữ xác định",
            "D. Không thể được vá lỗi"
        ],
        answer: "D" // Lỗ hổng là ảnh (image) cũ, *chưa* được vá lỗi. (Câu hỏi hơi ngược).
    },
    {
        question: "Câu 93: Đâu là một lỗ hồng liên quan đến dữ liệu ?",
        options: [
            "A. Dữ liệu lưu trữ không mã hóa",
            "B. Vị trí lưu trữ xác định",
            "C. Tất cả đáp án đều sai",
            "D. Vị trí lưu trữ phân tán"
        ],
        answer: "A" // Lưu trữ dữ liệu không mã hóa (Data at rest) là một lỗ hổng.
    },
    {
        question: "Câu 94: Đâu là một yếu tố của an toàn các dịch vụ IaaS ?",
        options: [
            "A. Nhiều người thuê đồng thời",
            "B. Ảo hóa",
            "C. Truy cập không đồng thời",
            "D. Tất cả đáp án đều sai"
        ],
        answer: "B" // "Nhiều người thuê" (Multi-tenancy) là một yếu tố/thách thức về an toàn.
    },
    {
        question: "Câu 95: Đâu là một đặc điểm của điện toán đám mây ?",
        options: [
            "A. Truy cập hạn chế",
            "B. Có khả năng đo lường",
            "C. Tất cả đáp án đều sai",
            "D. Thỉnh thoảng có thể mất liên lạc"
        ],
        answer: "B" // "Measured Service" (Dịch vụ đo lường) là 1 trong 5 đặc tính của NIST.
    },
    {
        question: "Câu 96: Một trung tâm dữ liệu lớn dạng cơ bản có mấy tầng ?",
        options: [ "A. 2", "B. 4", "C. 5", "D. 3" ],
        answer: "B" // Kiến trúc mạng 3 tầng: Core, Distribution, Access.
    },
    {
        question: "Câu 97: Đâu là lợi ích của SQL Azure ?",
        options: [ "A. Tích hợp NOSQL", "B. Chi phí thấp", "C. Tối thiểu dung lượng", "D. Tối đa tính sẵn sàng" ],
        answer: "D" // SQL Azure (PaaS) cung cấp tính sẵn sàng (High Availability) cao.
    },
    {
        question: "Câu 98: Đâu là một yếu tố của an toàn các dịch vụ IaaS ?",
        options: [
            "A. Phần cứng không tương thích",
            "B. Giám sát máy ảo",
            "C. Truy cập không đồng thời",
            "D. Tất cả đáp án đều sai"
        ],
        answer: "B" // Giống hệt câu 51.
    },
    {
        question: "Câu 99: Đâu là một nhân tố phụ thuộc trong ảo hóa điện toán đám mây?",
        options: [
            "A. Tất cả đáp án đều sai",
            "B. Khả năng sẵn sàng ứng dụng cao",
            "C. Khả năng cấu hình thấp",
            "D. Nhiều hệ điều hành cùng chạy trên một máy cũ vật lý"
        ],
        answer: "B" // Giống câu 48 và 81.
    },
    {
        question: "Câu 100: Amazon thương mại hóa điện toán đám mây năm",
        options: [ "A. 2000", "B. 2006", "C. 2005", "D. 2001" ],
        answer: "B" // 2006 với S3 và EC2.
    },
    {
        question: "Câu 101: Đâu là một thành phần của Apps Fabric?",
        options: [ "A. Softwave config", "B. Access Control", "C. Không có đáp án nào đúng", "D. Dòng lệnh" ],
        answer: "B" // Windows Azure AppFabric (cũ) bao gồm Access Control Service (ACS).
    },
    {
        question: "Câu 102: Vấn đề nào ít được quan tâm nhất trong công nghệ đám mây ?",
        options: [ "A. Công nghệ triên khai", "B. Chi phí vận hành", "C. An toàn bảo mật", "D. Không đủ khả năng điều sai" ],
        answer: "D" // "Công nghệ triển khai" đã được các nhà cung cấp lo, người dùng ít quan tâm nhất so với chi phí, bảo mật.
    },
    {
        question: "Câu 103: Apps Fabric có mấy thành phần chính ?",
        options: [ "A. 5", "B. 3", "C. 4", "D. 2" ],
        answer: "D" // 2 thành phần chính: Service Bus và Access Control.
    },
    {
        question: "Câu 104: Đâu là một lỗ hổng của dữ liệu trong mạng ảo ?",
        options: [
            "A. Mất dữ liệu cho sao chép", // "do" sao chép (giống câu 69)
            "B. Phân tán dữ liệu",
            "C. Dữ liệu không được cập nhật",
            "D. Tất cả đáp án"
        ],
        answer: "A" // Rủi ro rò rỉ/mất dữ liệu khi di chuyển/sao chép.
    },
    {
        question: "Câu 105: Đâu không phải là một đặc điểm của điện toán đám mây?",
        options: [
            "A. Tự phục vụ theo yêu câu",
            "B. Truy cập rộng rãi",
            "C. Truy cập không liên tục",
            "D. Tất cả đáp án đều sai"
        ],
        answer: "C" // Đám mây yêu cầu "Truy cập rộng rãi" (Broad network access), "không liên tục" là sai.
    },
    {
        question: "Câu 106: MongoDB là NOSQL dạng",
        options: [ "A. Hướng văn bản", "B. Key/Value", "C. Hệ cột", "D. Đồ thị" ],
        answer: "A" // MongoDB là CSDL Hướng văn bản (Document).
    },
    {
        question: "Câu 107: M13 xuất hiện tại khu vực nào của trung tâm dữ liệu lớn ?",
        options: [ "A. Phân phối ngang", "B. Tất cả đáp án đều sai", "C. Phân phối thiết bị", "D. Phân phối chính" ],
        answer: "D" // M13 không phải là thuật ngữ chuẩn trong kiến trúc DC (Có thể là MTP/MPO 12-fiber, nhưng không rõ ràng).
    },
    {
        question: "Câu 108: Amazon Redshift là NOSQL dạng",
        options: [ "A. Hướng văn bản", "B. Key/Value", "C. Hệ cột", "D. Đồ thị" ],
        answer: "C" // Giống hệt câu 64.
    },
    {
        question: "Câu 109: Đâu không phải là nhược điểm của điện toán đám mây?",
        options: [
            "A. Tất cả các đáp án đều sai",
            "B. Độ tin cậy không cao",
            "C. Phụ thuộc nhà cung cấp",
            "D. Tiết kiệm" // Sửa lại từ 2 câu C
        ],
        answer: "D" // "Tiết kiệm" là ưu điểm.
    },
    {
        question: "Câu 110: Neo4j là NOSQL dạng",
        options: [ "A. Đồ thị", "B. Hệ cột", "C. Hướng văn bản", "D.Key/Value" ],
        answer: "A" // Giống câu 61 (thay đổi thứ tự).
    },
    {
        question: "Câu 111: Vấn đề nào được quan tâm đứng thứ hai trong công nghệ đám mây ?",
        options: [
            "A. An toàn và bảo mật",
            "B. Công nghệ triển khai",
            "C. Chi phí vận hành",
            "D. Độ khả dụng"
        ],
        answer: "D" // Sau Bảo mật (câu 70) thì Chi phí (Cost) là mối quan tâm lớn tiếp theo.
    },
    {
        question: "Câu 112: LAN xuất hiện tại khu vực nào của trung tâm dữ liệu lớn ?",
        options: [ "A. Phân phối ngang", "B. Phân phối thiết bị", "C. Các phòng hỗ trợ", "D. Tất cả đáp án đều sai" ],
        answer: "A" // LAN kết nối các server trong tủ rack (Top-of-Rack) và các rack với nhau (End-of-Row), thuộc lớp Access / Horizontal distribution.
    },
    {
        question: "Câu 113: Đối với SaaS thì ai là người dùng chủ yếu ?",
        options: [
            "A. Tester",
            "B. Người sử dụng phần mềm",
            "C. Nhà phát triển ứng dụng",
            "D. Tất cả đáp án đều đúng"
        ],
        answer: "D" // Người dùng cuối (End-user) là người dùng SaaS (ví dụ: dùng Gmail, MISA).
    },
    {
        question: "Câu 114: HBase là NOSQL dạng",
        options: [ "A. Hệ cột", "B. Key/Value", "C. Tất cả đáp án đều sai", "D. Đồ thị" ],
        answer: "A" // HBase là CSDL Hướng cột (Column-family).
    },
    {
        question: "Câu 115: Chứng nhận SOC phát hành năm",
        options: [ "A. 2012", "B. 2010", "C. 2011", "D.2015" ],
        answer: "C" // Chuẩn SOC (Service Organization Control) thay thế SAS 70 vào năm 2011.
    },
    {
        question: "Câu 116: Google Drive và OneDrive là một loại dịch vụ",
        options: [ "A. SaaS", "B. Tất cả đáp án đều sai", "C. PaaS", "D. IaaS" ],
        answer: "A" // Cả hai là Phần mềm hướng dịch vụ.
    },
    {
        question: "Câu 117: Dịch vụ nào sau đây là dịch vụ của điện toán đám mây phổ biến ?",
        options: [ "A. Máy chủ online", "B. Tất cả đáp án đều sai", "C. Truyền tải file", "D. Mail" ],
        answer: "A" // Mail (như Gmail, Outlook 365) là một trong những dịch vụ SaaS phổ biến nhất.
    },
    {
        question: "Câu 118: MISA là một dạng",
        options: [
            "A. Hạ tầng hướng dịch vụ",
            "B. Nền tảng hướng dịch vụ",
            "C. Phần mềm hướng dịch vụ",
            "D. Phân tích hướng dịch vụ"
        ],
        answer: "C" // Giống hệt câu 74.
    },
    {
        question: "Câu 119: Đâu không phải là yếu tố của an toàn các dịch vụ IaaS ?",
        options: [ "A. Phục hồi máy ảo", "B. Giám sát máy ảo", "C. Vòng đời ứng dụng", "D. Tất cả đáp án đều sai" ],
        answer: "C" // "Vòng đời ứng dụng" (Application Lifecycle) là vấn đề của PaaS hoặc SaaS, không phải IaaS.
    },
    {
        question: "Câu 120: GoogleDrive là NOSQL dạng",
        options: [ "A. Hướng văn bản", "B. Key/Value", "C. Hệ cột", "D. Không phải là NOSQL" ],
        answer: "D" // Giống câu 73. Google Drive là SaaS.
    }
];


// === LOGIC CỦA TRÒ CHƠI ===

// 1. Lấy các phần tử DOM
const quizContent = document.getElementById('quiz-content');
const resultContainer = document.getElementById('result-container');
const questionCounter = document.getElementById('question-counter');
const scoreElement = document.getElementById('score');
const questionText = document.getElementById('question-text');
const optionsContainer = document.getElementById('options-container');
const nextBtn = document.getElementById('next-btn');
const finalScore = document.getElementById('final-score');
const restartBtn = document.getElementById('restart-btn');

// 2. Khai báo biến trạng thái
let currentQuestionIndex = 0;
let score = 0;
let shuffledQuestions = [];

// 3. Khởi tạo trò chơi
function startQuiz() {
    currentQuestionIndex = 0;
    score = 0;
    // Xáo trộn câu hỏi để mỗi lần chơi có thứ tự khác nhau

    shuffledQuestions = questions;
    // shuffledQuestions = questions.sort(() => Math.random() - 0.5);
    
    // Ẩn kết quả, hiện câu hỏi
    quizContent.classList.remove('hidden');
    resultContainer.classList.add('hidden');
    
    // Cập nhật điểm và nút "Next"
    scoreElement.textContent = `Điểm: 0`;
    nextBtn.textContent = 'Câu tiếp theo';
    nextBtn.disabled = true; // Chỉ bật khi đã chọn đáp án
    
    showQuestion();
}

// 4. Hiển thị câu hỏi
function showQuestion() {
    // Xóa các lựa chọn cũ
    resetState();
    
    // Lấy câu hỏi hiện tại
    const question = shuffledQuestions[currentQuestionIndex];
    
    // Hiển thị nội dung câu hỏi
    questionText.textContent = question.question;
    questionCounter.textContent = `Câu ${currentQuestionIndex + 1} / ${questions.length}`;
    
    // Tạo các nút lựa chọn
    question.options.forEach(option => {
        const button = document.createElement('button');
        button.textContent = option;
        button.classList.add('option-btn');
        
        // Gán giá trị đáp án (A, B, C, D) cho nút
        // Ví dụ: "A. Cả B và C đều sai" -> 'A'
        button.dataset.answer = option.split('.')[0];
        
        // Thêm sự kiện click
        button.addEventListener('click', selectAnswer);
        
        optionsContainer.appendChild(button);
    });
}

// 5. Xóa trạng thái cũ
function resetState() {
    // Ẩn nút "Next" đi
    nextBtn.disabled = true;
    
    // Xóa tất cả các nút lựa chọn cũ
    while (optionsContainer.firstChild) {
        optionsContainer.removeChild(optionsContainer.firstChild);
    }
}

// 6. Xử lý khi người dùng chọn đáp án
function selectAnswer(e) {
    const selectedButton = e.target;
    const selectedAnswer = selectedButton.dataset.answer;
    const correctAnswer = shuffledQuestions[currentQuestionIndex].answer;

    // Kiểm tra đáp án
    if (selectedAnswer === correctAnswer) {
        score++; // Tăng điểm
        scoreElement.textContent = `Điểm: ${score}`;
        selectedButton.classList.add('correct'); // Đổi màu nút thành xanh
    } else {
        selectedButton.classList.add('incorrect'); // Đổi màu nút thành đỏ
    }
    
    // Vô hiệu hóa tất cả các nút và hiển thị đáp án đúng
    Array.from(optionsContainer.children).forEach(button => {
        if (button.dataset.answer === correctAnswer) {
            button.classList.add('correct'); // Hiển thị đáp án đúng (nếu chọn sai)
        }
        button.disabled = true; // Vô hiệu hóa tất cả
    });
    
    // Hiển thị nút "Next"
    nextBtn.disabled = false;
    
    // Thay đổi text nút "Next" ở câu cuối
    if (currentQuestionIndex === questions.length - 1) {
        nextBtn.textContent = 'Xem kết quả';
    }
}

// 7. Xử lý khi nhấn nút "Next"
function handleNextButton() {
    currentQuestionIndex++;
    
    if (currentQuestionIndex < questions.length) {
        showQuestion(); // Hiển thị câu tiếp theo
    } else {
        showResults(); // Hiển thị kết quả
    }
}

// 8. Hiển thị kết quả cuối cùng
function showResults() {
    quizContent.classList.add('hidden');
    resultContainer.classList.remove('hidden');
    
    finalScore.textContent = `${score} / ${questions.length}`;
}

// 9. Gán sự kiện cho các nút
nextBtn.addEventListener('click', handleNextButton);
restartBtn.addEventListener('click', startQuiz);

// === THÊM MỚI: Dùng phím Spacebar để qua câu mới ===

document.addEventListener('keydown', function(event) {
    
    // 1. Kiểm tra xem phím được nhấn có phải là phím Spacebar không
    if (event.code === 'Space') {
        
        // 2. Kiểm tra xem nút "Câu tiếp theo" (nextBtn) có đang BẬT hay không.
        //    (Nút này chỉ bật sau khi bạn đã chọn một đáp án)
        if (!nextBtn.disabled) {
            
            // 3. Ngăn hành vi mặc định của Spacebar (là cuộn trang xuống)
            event.preventDefault(); 
            
            // 4. Gọi hàm chuyển câu, y hệt như khi bạn nhấp chuột vào nút
            handleNextButton();
        }
    }
});

// 10. Bắt đầu trò chơi khi tải trang
startQuiz();