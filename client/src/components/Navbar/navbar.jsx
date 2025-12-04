import React, { Fragment } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import { useUser } from '../../until/userContext';
import { LoadData } from '../../until/cartactive';

export default function Navbar() {
    const { user, logoutUser } = useUser();
    const navigate = useNavigate();
    const handleLogout = () => {
        logoutUser();
        navigate('/');
        var list = JSON.parse(localStorage.getItem("cart")) || [];
        list = [];
            localStorage.setItem("cart", JSON.stringify(list));
            LoadData();
      };
  return (

      <Fragment>
      <header className="site-header">
        
        <div className="topbar" style={{display: 'block'}}>
            <a href="">Ưu đãi giảm 20% khi đặt comboo đồ ăn từ 200k  </a>
            <a href="Allsanpham.html"> " Mua ngay "</a>

        </div>
        <div className="header">
            <div className="header-inner">

                <div className="header__logo">
                    <Link to="/">
                        <img src="../Images/logoquanan.png" alt="logo-coolmate"/>
                    </Link>

                </div>
                <div className="header__navbar hide-on-mobile-tablet">

                    <ul className="header__navbar-list">

                         <li className="header__navbar-product">
                            <li className="header__navbar-item">
                                <Link to="/product" className="header__navbar-link">
                                Combo đồ ăn<i className="fas fa-chevron-down" style={{ marginLeft: '4px' }}></i>
                                </Link>
                            </li>
                            <div className="header__navbar-product-menu-wrap">
                                <div className="header__navbar-product-menu">

                                <div className="header__navbar-product-col">
                                    <a href="" className="header__navbar-product-heading">Các món chính</a>
                                    <ul>
                                    <li>
                                        <a href="" className="header__navbar-product-item-link">
                                        <p className="header__navbar-product-item-link-name">Gà rán giòn</p>
                                        <p className="header__navbar-product-item-link-content">Siêu giòn, ngon chuẩn vị</p>
                                        </a>
                                    </li>  
                                    <li>
                                        <a href="" className="header__navbar-product-item-link">
                                        <p className="header__navbar-product-item-link-name">Pizza phô mai</p>
                                        <p className="header__navbar-product-item-link-content">Nhiều topping, đậm vị Ý</p>
                                        </a>
                                    </li> 
                                    <li>
                                        <a href="" className="header__navbar-product-item-link">
                                        <p className="header__navbar-product-item-link-name">Mì Ý sốt bò bằm</p>
                                        <p className="header__navbar-product-item-link-content">Đậm đà, nóng hổi</p>
                                        </a>
                                    </li> 
                                    <li>
                                        <a href="" className="header__navbar-product-item-link">
                                        <p className="header__navbar-product-item-link-name">Combo gia đình <span className="hot-tag">HOT</span></p>
                                        <p className="header__navbar-product-item-link-content">Đủ món, giá siêu tiết kiệm</p>
                                        </a>
                                    </li>   
                                    </ul>
                                </div>
                                
                                <div className="header__navbar-product-col">
                                    <a href="" className="header__navbar-product-heading">Danh mục món</a>
                                    <ul>
                                    <li><a href="">Khai vị</a></li>
                                    <li><a href="">Món chính</a></li>
                                    <li><a href="">Tráng miệng</a></li>
                                    <li><a href="">Đồ uống</a></li>
                                    </ul>
                                </div>

                                <div className="header__navbar-product-col">
                                    <a href="" className="header__navbar-product-heading">Xu hướng</a>
                                    <ul>
                                    <li className="header__navbar-product-item">
                                        <a href="" className="header__navbar-product-item-link">
                                        <p className="header__navbar-product-item-link-name">Pizza 4 loại phô mai <span className="new-tag">New</span></p>
                                        </a>
                                    </li>
                                    <li className="header__navbar-product-item">
                                        <a href="" className="header__navbar-product-item-link">
                                        <p className="header__navbar-product-item-link-name">Gà rán cay Hàn Quốc</p>
                                        </a>
                                    </li>
                                    <li className="header__navbar-product-item">
                                        <a href="" className="header__navbar-product-item-link">
                                        <p className="header__navbar-product-item-link-name">Mì Ý kem nấm <span className="sale-tag">Hot</span></p>
                                        </a>
                                    </li>
                                    <li className="header__navbar-product-item">
                                        <a href="" className="header__navbar-product-item-link">
                                        <p className="header__navbar-product-item-link-name">Burger phô mai đặc biệt</p>
                                        </a>
                                    </li>
                                    </ul>
                                </div>

                                <div className="header__navbar-product-col">
                                    <a href="" className="header__navbar-product-heading">Nhu cầu</a>
                                    <ul>
                                    <li className="header__navbar-product-item"><a href="">Combo 1 người</a></li>
                                    <li className="header__navbar-product-item"><a href="">Combo đôi</a></li>
                                    <li className="header__navbar-product-item"><a href="">Combo gia đình</a></li>
                                    <li className="header__navbar-product-item"><a href="">Tiệc sinh nhật</a></li>
                                    </ul>
                                </div>

                                <div className="header__navbar-product-col">
                                    <a href="" className="header__navbar-product-heading">Khuyến mãi</a>
                                    <ul>
                                    <li className="header__navbar-product-item">
                                        <a href="" className="header__navbar-product-item-link">
                                        <p className="header__navbar-product-item-link-name">Giảm 20% pizza</p>
                                        <p className="header__navbar-product-item-link-content">Áp dụng cuối tuần</p>
                                        </a>
                                    </li>
                                    <li className="header__navbar-product-item">
                                        <a href="" className="header__navbar-product-item-link">
                                        <p className="header__navbar-product-item-link-name">Mua 1 tặng 1 gà rán</p>
                                        <p className="header__navbar-product-item-link-content">Duy nhất thứ 4 hàng tuần</p>
                                        </a>
                                    </li>
                                    <li className="header__navbar-product-item">
                                        <a href="" className="header__navbar-product-item-link">
                                        <p className="header__navbar-product-item-link-name">Combo sinh viên <span className="hot-tag">HOT</span></p>
                                        <p className="header__navbar-product-item-link-content">Chỉ từ 59K</p>
                                        </a>
                                    </li>
                                    </ul>
                                </div>
                                </div>
                            </div>
                            </li>

                        <li className="header__navbar-product">
                            <Link to="" className="header__navbar-link">
                                Gà rán
                                <i className="fas fa-chevron-down" style={{ marginLeft: '4px' }}></i>
                            </Link>

                        </li>

                        <li className="header__navbar-item">
                            <Link to="" className="header__navbar-link">
                                Mì ý
                                <i className="fas fa-chevron-down" style={{ marginLeft: '4px' }}></i>
                            </Link>
                        </li>

                            <li className="header__navbar-item navbar-item--about-coolmate">
                                <Link to="/about" className="header__navbar-link">Về chúng tôi <i className="fas fa-chevron-down" style={{ marginLeft: '4px' }}></i></Link>
                               <div className="navbar-item--about-coolmate__menu-wrap">
                                    <div className="about-coolmate__menu-inner">
                                        <a href="index.html">Ẩm Thực Gà & Món Âu</a>
                                        <div className="row">
                                        <div className="col p-3">
                                            <a href="" className="about-motorbike__menu-inner-item">
                                            <p className="about-motorbike__menu-item-name">Món Gà Ngon</p>
                                            <p className="about-motorbike__menu-item-content">
                                                Thưởng thức các món gà hấp dẫn: gà rán giòn tan, gà nướng mật ong, gà sốt cay Hàn Quốc.
                                            </p>
                                            </a>
                                        </div>
                                        <div className="col p-3">
                                            <a href="" className="about-motorbike__menu-inner-item">
                                            <p className="about-motorbike__menu-item-name">Pizza</p>
                                            <p className="about-motorbike__menu-item-content">
                                                Đa dạng hương vị pizza Ý: phô mai bốn loại, hải sản, thịt nguội và pizza gà BBQ đặc biệt.
                                            </p>
                                            </a>
                                        </div>
                                        <div className="col p-3">
                                            <a href="" className="about-motorbike__menu-inner-item">
                                            <p className="about-motorbike__menu-item-name">Mì Ý</p>
                                            <p className="about-motorbike__menu-item-content">
                                                Các loại pasta trứ danh: spaghetti sốt bò bằm, mì Ý hải sản, fettuccine gà sốt kem nấm.
                                            </p>
                                            </a>
                                        </div>
                                        <div className="col p-3">
                                            <a href="" className="about-motorbike__menu-inner-item">
                                            <p className="about-motorbike__menu-item-name">Combo Ưu Đãi</p>
                                            <p className="about-motorbike__menu-item-content">
                                                Combo gà + pizza + mì Ý dành cho gia đình, tiệc sinh nhật và những buổi tụ họp bạn bè.
                                            </p>
                                            </a>
                                        </div>
                                        </div>
                                    </div>
                                    </div>

    
                            </li>

                        <li className="header__navbar-item">
                            <Link to="" className="header__navbar-link">Khuyến Mãi Mới</Link>
                        </li>
                    </ul>

                </div>

                <div className="header__actions">
                    <div className="header__actions-search">
                        <a className="header__actions-link">
                            <i className="fa-solid fa-magnifying-glass fa-xl"></i>
                        </a>
                    </div>
                    <div className="header__actions-account">
                    <Link to="/DangNhap" className="header__actions-link">
                        <i className="fa-solid fa-user fa-xl"></i>
                    </Link>
                    <div className="dropdown-menu">
                        {/* Hiển thị thông tin người dùng hoặc "Tên tài khoản" nếu không có người dùng */}
                        {user ? (
                            <>
                                <a href="" className="dropdown-item">
                                    <i className="fas fa-user"></i> {' '}
                                    {user.name}
                                </a>
                                <Link to="/donhang" className="dropdown-item">
                                    <i className="fas fa-shopping-bag"></i> Đơn hàng
                                </Link>
                                <a href="" className="dropdown-item" onClick={handleLogout}>
                                    <i className="fas fa-sign-out-alt"></i> Đăng xuất
                                </a>
                            </>
                        ) : (
                            <>
                                <Link to="/DangNhap" className="dropdown-item">
                                    <i className="fas fa-sign-in-alt"></i> Đăng nhập
                                </Link>
                            </>
                        )}
                    </div>
                </div>
                    <div className="header__actions-cart-icon">
                        <span className="header__actions-cart-notify">0</span>
                        <Link to="/cart" className="header__actions-link">
                            <i className="fa-solid fa-bag-shopping fa-xl"></i>
                        </Link>
                        <div className="mini-cart-wrap">
                            <div className="mini-cart">
                                <div className="mini-cart-head">
                                    <span><span className="added-product"></span>  sản phẩm</span>
                                    <a href="Cart-page.html">Xem tất cả</a>
                                </div>
                                <ul className="mini-cart__list">
                                    
                                </ul>
                            </div>
                        </div>
                        

                    </div>

                </div>
            </div>
            <div className="search" style= {{ display: 'none'}}>
                <div className="search__inner">
                    <input placeholder="Tìm kiếm sản phẩm..." className="search__input" type="text"/>
                    <img className="search__img" style= {{width: '20px'}}  src="/Images/icon-search.svg" alt=""/>
                </div>
            </div>
        </div>

    </header>
      </Fragment>
  )
}
