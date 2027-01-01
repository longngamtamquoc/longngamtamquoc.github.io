// Dữ liệu của trang tải game. Sửa tin ở "tin" (tin mới lên đầu), sự kiện ở "su_kien" (giờ Hà Nội); phần "phien_ban", "ngay", "tai" do scripts/tools/trang_tai.py tự ghi lúc phát hành.
window.BAN = {
  "phien_ban": "1.0.3",
  "ngay": "31/12/2026",
  "tai": {
    "android": {
      "url": "https://github.com/longngamtamquoc/longngamtamquoc.github.io/releases/download/v1.0.3/LongNgamTamQuoc-1.0.3.apk",
      "co": 1218410004,
      "sha256": "f51b82c4d8de6f31ce5481688297f428ff0f76e911d06658097088921242941b"
    },
    "windows": {
      "url": "https://github.com/longngamtamquoc/longngamtamquoc.github.io/releases/download/v1.0.3/LongNgamTamQuoc-1.0.3-windows.zip",
      "co": 1165888184,
      "sha256": "e33b4d79b5294c7355294880a3fe31f4838d9856a36d99d940882efffb64ed8d"
    },
    "mac": {
      "url": "https://github.com/longngamtamquoc/longngamtamquoc.github.io/releases/download/v1.0.3/LongNgamTamQuoc-1.0.3-mac.zip",
      "co": 1174795536,
      "sha256": "56d0f2faee33d40623828d30cfa2e9604255e73e8b871a1c658ded4abbb9ba97"
    }
  },
  "fanpage": "https://www.facebook.com/profile.php?id=61598330633150",
  "tin": [
    {
      "loai": "Phiên bản",
      "ngay": "01/01",
      "ten": "Bản 1.0.5: thay áo Tết, tặng VIP3 cho người mới",
      "ds": [
        "Nhân vật mới có sẵn VIP3 ngay khi vào game.",
        "Màn chính, nút bấm, trận đánh và màn chờ đổi sang giao diện Tết tới hết tháng 2.",
        "Giữ nút để nâng cấp nhanh không còn bị ngưng giữa chừng.",
        "Dấu + trên thanh tài nguyên chỉ nơi kiếm từng loại.",
        "Đấu Trường: hai trận cách nhau 30 giây, đối thủ máy mang lính hợp cấp.",
        "Bảng Nạp Vàng ghi riêng số Vàng đã nạp và điểm VIP."
      ],
      "chu": "Mở game rồi bấm Cập nhật, chỉ tải khoảng 24 MB. Không cần cài lại."
    },
    {
      "loai": "Phiên bản",
      "ngay": "31/12",
      "ten": "Có thêm bản cho Windows và máy Mac",
      "chu": "Cùng phiên bản 1.0.3 với Android. Đăng nhập cùng tài khoản thì nhân vật trên điện thoại và máy tính là một. Cách cài ở mục Cài đặt."
    },
    {
      "loai": "Phiên bản",
      "ngay": "31/12",
      "ten": "Mở tải bản 1.0.3 cho Android",
      "chu": "Sửa lỗi đứng khi bấm Bỏ qua và màn hình lệch trên máy màn dài, thêm nhiều sự kiện và chỉnh hình ảnh kỹ năng. Dữ liệu chơi thử đã được làm mới: ai từng chơi bản 1.0.2 hãy gỡ bản cũ, cài bản này rồi đăng ký lại tài khoản."
    },
    {
      "loai": "Tin tức",
      "ngay": "28/12",
      "ten": "Fanpage chính thức của Long Ngâm Tam Quốc đã mở",
      "dan": "https://www.facebook.com/profile.php?id=61598330633150"
    },
    {
      "loai": "Phiên bản",
      "ngay": "28/12",
      "ten": "Mở tải bản 1.0.2",
      "chu": "Từ bản này, mỗi lần cập nhật game chỉ tải phần thay đổi. Game mở nhanh hơn, có hộp thư góp ý gửi kèm ảnh và giữ tay vào vật phẩm để xem thông tin."
    }
  ],
  "ban_moi": "1.0.5",
  "su_kien": {
    "ten": "Mừng Nguyên Đán 2027",
    "chu": "Bấm vào từng hoạt động để xem cách chơi và phần thưởng. Hoạt động mở và đóng lúc 4:00 sáng, giờ Hà Nội. Cập nhật game lên bản 1.0.5 để thấy đủ; một số hoạt động cần đạt cấp Thành Chính mới hiện.",
    "may": [
      {
        "ten": "Song Tuyến",
        "ds": [
          {
            "ten": "Đăng Nhập",
            "chu": "Vào game mỗi ngày để nhận quà mừng năm mới.",
            "tu": "2027-01-01T04:00",
            "den": "2027-01-04T04:00",
            "ma": [
              "qua_ky"
            ],
            "luat": [
              "Mở từ Thành Chính 80, ở màn Hoạt Động.",
              "Quà tính theo số ngày đã vào game trong đợt."
            ]
          },
          {
            "ten": "Hồng Bao Trời Giáng",
            "chu": "Ba đợt hồng bao Vàng trong ngày đầu năm.",
            "tu": "2027-01-01T04:00",
            "den": "2027-01-02T04:00",
            "ma": [
              "hong_bao"
            ],
            "luat": [
              "Mở từ Thành Chính 100.",
              "Mỗi hồng bao nhận một lần, hết phần là thôi nên vào sớm."
            ]
          },
          {
            "ten": "Lễ Hội",
            "chu": "Chơi game hằng ngày tích điểm, đủ điểm mở gói quà và đua hạng.",
            "tu": "2027-01-01T04:00",
            "den": "2027-01-08T04:00",
            "ma": [
              "le_hoi"
            ],
            "luat": [
              "Mở từ Thành Chính 80.",
              "Trưng thu, Xưởng, Phái, đánh phó bản có cơ hội được 1 điểm; phó bản Khó 3 điểm, Đập Bình 5 điểm, Ủy Phái Cực và chăm ngựa 15 điểm.",
              "Đủ điểm thì mở gói quà, mức càng cao càng nhiều gói. Điểm và gói về 0 lúc 4:00 sáng.",
              "Hạng chốt lúc 0:00 mỗi ngày, thưởng gửi qua Thư."
            ]
          },
          {
            "ten": "Hải Sản Thịnh Yến",
            "chu": "Đánh phó bản lấy hải sản, mang sang Đổi Quà.",
            "tu": "2027-01-01T04:00",
            "den": "2027-01-08T04:00",
            "ma": [
              "hai_san",
              "doi_qua"
            ],
            "luat": [
              "Mở từ Thành Chính 170, 12 đạo quân cấp 40 đến 140.",
              "Mỗi trận thắng có 30 đến 40% cơ hội được một món hải sản.",
              "Mang hải sản sang tab Đổi Quà ở màn Hoạt Động."
            ]
          },
          {
            "ten": "Thảo Thuyền Tá Tiễn",
            "chu": "Chèo thuyền vào sương mượn tên. Ngày cuối chỉ còn đổi quà.",
            "tu": "2027-01-01T04:00",
            "den": "2027-01-08T04:00",
            "ma": [
              "thao_thuyen"
            ],
            "luat": [
              "Mở từ Thành Chính 120, mỗi ngày 3 chuyến miễn phí.",
              "Ba đám sương giấu 1, 2 và 5 vạn tên, đổi chỗ sau mỗi lần mượn.",
              "Chở vừa đúng sức thuyền thì điểm gấp đôi. Quá sức thì tên chỉ còn một nửa.",
              "Cuối đợt xếp hạng theo tổng điểm, thưởng gửi qua Thư."
            ]
          },
          {
            "ten": "Đèn Ước Nguyện",
            "chu": "Chọn điều ước, mời chúa công khác trợ lực cho đèn sáng.",
            "tu": "2027-01-01T04:00",
            "den": "2027-01-08T04:00",
            "ma": [
              "den_uoc"
            ],
            "luat": [
              "Mở từ Thành Chính 120, ở màn Rực Rỡ.",
              "Chọn một điều ước rồi thắp đèn, bấm Mời trợ lực. Mỗi người giúp cộng 20 lửa, đủ 100 thì đèn sáng và quà gửi vào Thư.",
              "Ước thường tối đa 4 lần mỗi ngày: lần đầu miễn phí, sau đó 50, 100, 100 Vàng. Ước cao mỗi ngày một lần, tốn 1 Lưu Ly Đăng Trản.",
              "Giúp 5 đèn của người khác mỗi ngày được Vàng và 1 Lưu Ly Đăng Trản."
            ]
          },
          {
            "ten": "Phong Yên Tứ Khởi",
            "chu": "Dùng Vàng dẹp 12 đội phản quân, mỗi đội giữ một món vật tư.",
            "tu": "2027-01-01T04:00",
            "den": "2027-01-08T04:00",
            "ma": [
              "khoi_lua"
            ],
            "luat": [
              "Mở từ Thành Chính 130, ở màn Rực Rỡ.",
              "Mỗi lần dẹp một đội ngẫu nhiên và nhận món đội đó giữ, không trùng."
            ]
          },
          {
            "ten": "Giảm Giá và Chợ Ưu Đãi",
            "chu": "Nhiều món và dịch vụ giảm giá trong đợt.",
            "tu": "2027-01-01T04:00",
            "den": "2027-01-08T04:00",
            "ma": [
              "giam_gia",
              "cho"
            ],
            "luat": [
              "Mở từ Thành Chính 80.",
              "Chợ Ưu Đãi cần Thành Chính 100, bày hàng từ 11:00 ngày 1/1. Số lượng chung cho cả máy chủ, bán hết thì thôi."
            ]
          },
          {
            "ten": "Tiêu Vàng",
            "chu": "Tiêu Vàng trong đợt, đạt mốc nào nhận quà mốc đó.",
            "tu": "2027-01-01T04:00",
            "den": "2027-01-08T04:00",
            "ma": [
              "tieu_vang"
            ],
            "luat": [
              "Mở từ Thành Chính 80.",
              "Tính cộng dồn cả đợt."
            ]
          },
          {
            "ten": "Quà nạp",
            "chu": "Quà nạp tích lũy, nạp mỗi ngày và nạp liên tục.",
            "tu": "2027-01-01T04:00",
            "den": "2027-01-08T04:00",
            "ma": [
              "nap_dot",
              "nap_nho",
              "nap_lien"
            ],
            "luat": [
              "Nạp Vàng ở bảng Nạp Vàng. Vàng tặng thêm và Hồng Bao Vàng không tính vào mốc.",
              "Nạp mỗi ngày tính lại lúc 4:00 sáng."
            ]
          },
          {
            "ten": "Đầu Tư",
            "chu": "Bỏ Ngân Quán một lần, nhận Vàng mỗi ngày.",
            "tu": "2027-01-01T04:00",
            "den": "2027-01-08T04:00",
            "ma": [
              "dau_tu"
            ],
            "luat": [
              "Mở từ Thành Chính 80. Ngân Quán có trong quà nạp tích lũy.",
              "Mỗi gói mua một lần. Hết đợt vẫn nhận Vàng đủ số ngày."
            ]
          },
          {
            "ten": "Bát Trận Đồ",
            "chu": "Ngày có nạp Vàng được phá trận một lần, đủ tám rương nhận quà lớn.",
            "tu": "2026-12-12T04:00",
            "den": "2027-01-12T04:00",
            "ma": [
              "bat_tran_do"
            ],
            "luat": [
              "Mở từ Thành Chính 80.",
              "Mỗi lượt trúng ngẫu nhiên một trong tám trận vị. Trúng cùng trận vị hai lần thì mở rương."
            ]
          }
        ]
      },
      {
        "ten": "Bá Nghiệp",
        "chu": "Nhân vật Bá Nghiệp mới tạo theo lịch hoạt động riêng của những tuần đầu.",
        "ds": [
          {
            "ten": "Lễ Hội",
            "chu": "Chơi game hằng ngày tích điểm, đủ điểm mở gói quà và đua hạng.",
            "tu": "2027-01-01T04:00",
            "den": "2027-01-07T04:00",
            "ma": [
              "le_hoi"
            ],
            "luat": [
              "Mở từ Thành Chính 80.",
              "Trưng thu, Xưởng, Phái, đánh phó bản có cơ hội được 1 điểm; phó bản Khó 3 điểm, Đập Bình 5 điểm, Ủy Phái Cực và chăm ngựa 15 điểm.",
              "Đủ điểm thì mở gói quà, mức càng cao càng nhiều gói. Điểm và gói về 0 lúc 4:00 sáng.",
              "Hạng chốt lúc 0:00 mỗi ngày, thưởng gửi qua Thư."
            ]
          },
          {
            "ten": "Đèn Ước Nguyện",
            "chu": "Chọn điều ước, mời chúa công khác trợ lực cho đèn sáng.",
            "tu": "2027-01-01T04:00",
            "den": "2027-01-03T04:00",
            "ma": [
              "den_uoc"
            ],
            "luat": [
              "Mở từ Thành Chính 120, ở màn Rực Rỡ.",
              "Chọn một điều ước rồi thắp đèn, bấm Mời trợ lực. Mỗi người giúp cộng 20 lửa, đủ 100 thì đèn sáng và quà gửi vào Thư.",
              "Ước thường tối đa 4 lần mỗi ngày: lần đầu miễn phí, sau đó 50, 100, 100 Vàng. Ước cao mỗi ngày một lần, tốn 1 Lưu Ly Đăng Trản.",
              "Giúp 5 đèn của người khác mỗi ngày được Vàng và 1 Lưu Ly Đăng Trản."
            ]
          },
          {
            "ten": "Huy Chương",
            "chu": "Kiếm Ngọa Long Huy Chương để đổi quà.",
            "tu": "2027-01-01T04:00",
            "den": "2027-01-07T04:00",
            "ma": [
              "huy_chuong"
            ],
            "luat": [
              "Mở từ Thành Chính 80.",
              "Huy chương rơi ở phó bản Quân Đoàn, Tháp Võ Khôi và Hổ Lao Quan, tới 4:00 ngày 6/1."
            ]
          },
          {
            "ten": "Thảo Thuyền Tá Tiễn",
            "chu": "Chèo thuyền vào sương mượn tên. Ngày cuối chỉ còn đổi quà.",
            "tu": "2027-01-01T04:00",
            "den": "2027-01-07T04:00",
            "ma": [
              "thao_thuyen"
            ],
            "luat": [
              "Mở từ Thành Chính 120, mỗi ngày 3 chuyến miễn phí.",
              "Ba đám sương giấu 1, 2 và 5 vạn tên, đổi chỗ sau mỗi lần mượn.",
              "Chở vừa đúng sức thuyền thì điểm gấp đôi. Quá sức thì tên chỉ còn một nửa.",
              "Cuối đợt xếp hạng theo tổng điểm, thưởng gửi qua Thư."
            ]
          },
          {
            "ten": "Tiềm Long Chiến",
            "chu": "Đấu trường công bằng: tướng và chỉ số của mọi người như nhau.",
            "tu": "2027-01-01T04:00",
            "den": "2027-01-07T04:00",
            "ma": [
              "tiem_long"
            ],
            "luat": [
              "Mở từ Thành Chính 150.",
              "Chọn 5 tướng, binh chủng và trận pháp. Không giới hạn số trận, hai trận cách nhau 10 giây.",
              "Danh hiệu theo số trận thắng trong kỳ."
            ]
          },
          {
            "ten": "Khách quý Tửu Quán",
            "chu": "Khách quý và thần tiên ghé Tửu Quán trong đợt.",
            "tu": "2027-01-01T04:00",
            "den": "2027-01-07T04:00",
            "ma": [
              "tuu_quan_tien"
            ],
            "luat": [
              "Khách quý Mạnh Công Uy tặng 1.000 Điểm Binh Lực.",
              "Điểm mời thần tiên được giữ lại cho đợt sau."
            ]
          },
          {
            "ten": "Đổi Quà",
            "chu": "Đổi lễ bao trang bị đang dư lấy món khác.",
            "tu": "2027-01-01T04:00",
            "den": "2027-01-07T04:00",
            "ma": [
              "doi_qua"
            ],
            "luat": [
              "Mở từ Thành Chính 80, ở màn Hoạt Động."
            ]
          },
          {
            "ten": "Quà nạp",
            "chu": "Quà nạp tích lũy, nạp một lần, nạp mỗi ngày và nạp liên tục.",
            "tu": "2027-01-01T04:00",
            "den": "2027-01-07T04:00",
            "ma": [
              "nap_dot",
              "nap_don",
              "nap_nho",
              "nap_lien"
            ],
            "luat": [
              "Nạp Vàng ở bảng Nạp Vàng. Vàng tặng thêm và Hồng Bao Vàng không tính vào mốc.",
              "Nạp một lần: mỗi lượt nạp nhận mốc cao nhất nó đạt, nạp lại nhận lại.",
              "Mốc nạp mỗi ngày dưới đây áp dụng từ 4:00 ngày 2/1."
            ]
          }
        ]
      }
    ]
  }
}
