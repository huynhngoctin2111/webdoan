import React, { Fragment } from 'react';

export default function Footer() {
  return (
    <Fragment>
      <footer className="site-footer">
        <div className="container">
          <div className="footer-top">
            <div className="footer-top-left">
              <ul>
                <li className="footer-top-left__heading"><a >Thực đơn nổi bật</a></li>
                <li><a>Gà rán giòn cay</a></li>
                <li><a >Pizza phô mai</a></li>
                <li><a >Pizza hải sản</a></li>
                <li><a >Mì Ý sốt bò bằm</a></li>
                <li><a >Mì Ý hải sản</a></li>
                <li><a >Combo ăn trưa</a></li>
                <li><a >Combo gia đình</a></li>
                <li><a >Đồ uống & tráng miệng</a></li>
              </ul>
              <ul>
                <li className="footer-top-left__heading"><a >Dịch vụ khách hàng</a></li>
                <li><a >Hỏi đáp - FAQs</a></li>
                <li><a >Chính sách đổi trả</a></li>
                <li><a >Liên hệ hỗ trợ</a></li>
                <li><a >Đặt tiệc sinh nhật</a></li>
                <li><a >Ưu đãi hội viên</a></li>
                <li><a >Chính sách giao hàng</a></li>
                <li><a >Chính sách bảo mật</a></li>
                <li className="footer-top-left__heading mg-top30"><a >Tin tức & Ẩm thực</a></li>
                <li><a >Câu chuyện thương hiệu</a></li>
                <li><a >Blog ẩm thực</a></li>
                <li><a >Cộng đồng yêu đồ ăn nhanh</a></li>
              </ul>
              <ul>
                <li className="footer-top-left__heading"><a >Tài liệu - Tuyển dụng</a></li>
                <li><a >Hướng dẫn đặt món online</a></li>
                <li><a >Tuyển dụng nhân viên</a></li>
                <li className="footer-top-left__heading mg-top30"><a >Về Chúng Tôi</a></li>
                <li><a >Giới thiệu thương hiệu</a></li>
                <li><a >Gia nhập đội ngũ</a></li>
                <li><a >Hỗ trợ cộng đồng</a></li>
                <li><a >Hệ thống cửa hàng</a></li>
              </ul>
              <ul>
                <li className="footer-top-left__heading"><a >Địa chỉ liên hệ</a></li>
                <li><a >Đà Nẵng: Số 556, Đường Núi Thành </a></li>
                <li><a >Hải Châu, Đà Nẵng</a></li>
              </ul>
            </div>

            <div className="footer-top-right">
              <h3 className="footer-top-right__heading">Chúng tôi luôn lắng nghe bạn!</h3>
              <p className="footer-top-right__content">
                Chúng tôi luôn trân trọng mọi ý kiến đóng góp để mang đến trải nghiệm thưởng thức gà rán, pizza và mì Ý ngon hơn mỗi ngày.
              </p>
              <div className="btn btn--feedback">Gửi Ý Kiến</div>
              <div className="footer-contact">
                <div className="footer-contact__icon">
                  <img src="../Images/icon-hotline.svg" alt="" />
                </div>
                <a >
                  <p className="footer-conttact__body">
                    Hotline: 1900 1234
                  </p>
                </a>
              </div>
              <div className="footer-contact">
                <div className="footer-contact__icon">
                  <img src="../Images/icon-email.svg" alt="" />
                </div>
                <a >
                  <p className="footer-conttact__body">
                    Email: support@fastfood.vn
                  </p>
                </a>
              </div>
              <div className="footer-society">
                <a ><img src="../Images/icon-facebook.svg" alt="" /></a>
                <a ><img src="../Images/icon-instar.svg" alt="" /></a>
                <a ><img src="../Images/icon-youtube.svg" alt="" /></a>
              </div>
            </div>
          </div>

          <div className="footer-bottom">
            <p>
              @ CÔNG TY TNHH FASTFOOD VIỆT NAM  
              
            </p>
            <div className="footer-certificate">
              <a >
                <img className="footer-certificate__img" src="../Images/handle_cert.png" alt="" />
              </a>
              <a >
                <img className="footer-certificate__img" src="../Images/dmca_protected_15_120.png" alt="" />
              </a>
              <a >
                <img className="footer-certificate__img" src="../Images/bep-info.png" alt="" />
              </a>
              <a >
                <img className="footer-certificate__img" src="../Images/logoSaleNoti.png" alt="" />
              </a>
            </div>
          </div>
        </div>
      </footer>
    </Fragment>
  );
}
