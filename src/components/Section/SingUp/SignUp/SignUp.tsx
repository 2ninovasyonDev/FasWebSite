import { Link } from "react-router-dom";

 

const SignUpForm = () => {
  return (
    <div className="section zubuz-extra-section">
      <div className="container">
        <div className="zubuz-section-title center">
          <h2>Hesap Oluşturun</h2>
        </div>
        <div className="zubuz-account-wrap">
          <form onSubmit={e => e.preventDefault()}>
            <div className="zubuz-account-field">
              <label>Adınız Soyadınız</label>
              <input type="text" placeholder="Ad Soyad" />
            </div>
            <div className="zubuz-account-field">
              <label>E-posta Adresiniz</label>
              <input type="email" placeholder="ornek@sirket.com" />
            </div>
            <div className="zubuz-account-field">
              <label>Şifreniz</label>
              <input type="password" placeholder="Şifrenizi belirleyin" />
            </div>
            <div className="zubuz-account-checkbox">
              <input type="checkbox" id="check" />
              <label htmlFor="check">Okudum ve kabul ediyorum: </label>
            </div>
            <button id="zubuz-account-btn" type="submit">
              <span>Kayıt Ol</span>
            </button>
            <div className="zubuz-or">
              <p>veya</p>
            </div>
            <Link to="#" className="zubuz-connect-login">
              <img src="/assets/images/icon/google.svg" alt="" />
              Google ile Kayıt Ol
            </Link>
            <Link to="#" className="zubuz-connect-login">
              <img src="/assets/images/icon/facebook.svg" alt="" />
              Facebook ile Kayıt Ol
            </Link>

            <div className="zubuz-account-bottom">
              <p>
                Zaten hesabınız var mı? <Link to="/sign-in">Giriş yapın</Link>
              </p>
            </div>
          </form>
        </div>
      </div>
    </div>
  );
};

export default SignUpForm;
